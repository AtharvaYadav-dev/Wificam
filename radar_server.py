#!/usr/bin/env python3
"""
ETHER-SYNTH // 3D Wi-Fi RF Spatial Radar — High-Speed Windows Native WLAN Scanner

Uses Python ctypes + Windows native wlanapi.dll (WlanOpenHandle, WlanEnumInterfaces,
WlanScan, WlanGetNetworkBssList, WlanQueryInterface) and iphlpapi.dll to bind
specifically to the Realtek RTL8188FTV USB Wi-Fi adapter ("Wi-Fi",
GUID {a7faa865-bce2-4c10-8b46-9523293ff3e5}), poll BSS telemetry at 10 Hz (100 ms),
compute a 1.5-second sliding-window Multipath RF Disturbance Score (0-100%), and
broadcast JSON telemetry over WebSocket (ws://0.0.0.0:8765).
"""

from __future__ import annotations

import argparse
import asyncio
from collections import deque
import ctypes
from datetime import datetime
import json
import logging
import math
import os
import random
import signal
import sys
import time
from typing import Any
import uuid

import websockets
from websockets.exceptions import ConnectionClosed

# ---------------------------------------------------------------------------
# Target Adapter Defaults (Realtek RTL8188FTV)
# ---------------------------------------------------------------------------
DEFAULT_INTERFACE_NAME = "Wi-Fi"
DEFAULT_INTERFACE_GUID = "a7faa865-bce2-4c10-8b46-9523293ff3e5"
DEFAULT_HOST = "0.0.0.0"
DEFAULT_PORT = 8765
DEFAULT_POLL_INTERVAL = 0.100  # 100 ms -> 10 Hz
DEFAULT_WINDOW_SEC = 1.5

# Windows WLAN API constants
WLAN_API_VERSION_2 = 2
DOT11_BSS_TYPE_ANY = 3
WLAN_INTF_OPCODE_INTERFACE_STATE = 6
WLAN_INTF_OPCODE_CURRENT_CONNECTION = 7
WLAN_INTF_OPCODE_CHANNEL_NUMBER = 8
WLAN_INTF_OPCODE_RSSI = 0x10000102

ERROR_SUCCESS = 0
ERROR_INVALID_STATE = 5023

WLAN_INTERFACE_STATES = {
    0: "not_ready",
    1: "connected",
    2: "ad_hoc_network_formed",
    3: "disconnecting",
    4: "disconnected",
    5: "associating",
    6: "discovering",
    7: "authenticating",
}

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%H:%M:%S",
)
log = logging.getLogger("ether-synth")


# ---------------------------------------------------------------------------
# Windows Native ctypes Structures (64-bit & 32-bit compatible MSVC layout)
# ---------------------------------------------------------------------------
class GUID(ctypes.Structure):
    _fields_ = [
        ("Data1", ctypes.c_uint32),
        ("Data2", ctypes.c_uint16),
        ("Data3", ctypes.c_uint16),
        ("Data4", ctypes.c_ubyte * 8),
    ]

    @classmethod
    def from_uuid(cls, u: uuid.UUID) -> "GUID":
        return cls.from_buffer_copy(u.bytes_le)

    def to_uuid(self) -> uuid.UUID:
        return uuid.UUID(bytes_le=bytes(self))


class DOT11_SSID(ctypes.Structure):
    _fields_ = [
        ("uSSIDLength", ctypes.c_uint32),
        ("ucSSID", ctypes.c_ubyte * 32),
    ]

    def decode_ssid(self) -> str:
        length = min(int(self.uSSIDLength), 32)
        if length <= 0:
            return "<HIDDEN>"
        raw = bytes(self.ucSSID[:length])
        text = raw.decode("utf-8", errors="replace").strip("\x00")
        return text if text else "<HIDDEN>"


class WLAN_INTERFACE_INFO(ctypes.Structure):
    _fields_ = [
        ("InterfaceGuid", GUID),
        ("strInterfaceDescription", ctypes.c_wchar * 256),
        ("isState", ctypes.c_uint32),
    ]


class WLAN_INTERFACE_INFO_LIST(ctypes.Structure):
    _fields_ = [
        ("dwNumberOfItems", ctypes.c_uint32),
        ("dwIndex", ctypes.c_uint32),
        ("InterfaceInfo", WLAN_INTERFACE_INFO * 1),
    ]


class WLAN_RATE_SET(ctypes.Structure):
    _fields_ = [
        ("uRateSetLength", ctypes.c_uint32),
        ("usRateSet", ctypes.c_uint16 * 126),
    ]


class WLAN_BSS_ENTRY(ctypes.Structure):
    _fields_ = [
        ("dot11Ssid", DOT11_SSID),
        ("uPhyId", ctypes.c_uint32),
        ("dot11Bssid", ctypes.c_ubyte * 6),
        ("dot11BssType", ctypes.c_uint32),
        ("dot11BssPhyType", ctypes.c_uint32),
        ("lRssi", ctypes.c_int32),
        ("uLinkQuality", ctypes.c_uint32),
        ("bInRegDomain", ctypes.c_ubyte),
        ("usBeaconPeriod", ctypes.c_uint16),
        ("ullTimestamp", ctypes.c_uint64),
        ("ullHostTimestamp", ctypes.c_uint64),
        ("usCapabilityInformation", ctypes.c_uint16),
        ("ulChCenterFrequency", ctypes.c_uint32),
        ("wlanRateSet", WLAN_RATE_SET),
        ("ulIeOffset", ctypes.c_uint32),
        ("ulIeSize", ctypes.c_uint32),
    ]


class WLAN_BSS_LIST(ctypes.Structure):
    _fields_ = [
        ("dwTotalSize", ctypes.c_uint32),
        ("dwNumberOfItems", ctypes.c_uint32),
        ("wlanBssEntries", WLAN_BSS_ENTRY * 1),
    ]


class WLAN_ASSOCIATION_ATTRIBUTES(ctypes.Structure):
    _fields_ = [
        ("dot11Ssid", DOT11_SSID),
        ("dot11BssType", ctypes.c_uint32),
        ("dot11Bssid", ctypes.c_ubyte * 6),
        ("dot11PhyType", ctypes.c_uint32),
        ("uDot11PhyIndex", ctypes.c_uint32),
        ("wlanSignalQuality", ctypes.c_uint32),
        ("ulRxRate", ctypes.c_uint32),
        ("ulTxRate", ctypes.c_uint32),
    ]


class WLAN_SECURITY_ATTRIBUTES(ctypes.Structure):
    _fields_ = [
        ("bSecurityEnabled", ctypes.c_int32),
        ("bOneXEnabled", ctypes.c_int32),
        ("dot11AuthAlgorithm", ctypes.c_uint32),
        ("dot11CipherAlgorithm", ctypes.c_uint32),
    ]


class WLAN_CONNECTION_ATTRIBUTES(ctypes.Structure):
    _fields_ = [
        ("isState", ctypes.c_uint32),
        ("wlanConnectionMode", ctypes.c_uint32),
        ("strProfileName", ctypes.c_wchar * 256),
        ("wlanAssociationAttributes", WLAN_ASSOCIATION_ATTRIBUTES),
        ("wlanSecurityAttributes", WLAN_SECURITY_ATTRIBUTES),
    ]


def freq_khz_to_channel(freq_khz: int) -> tuple[int, str]:
    """Convert center frequency in kHz to (channel, band_label)."""
    mhz = freq_khz // 1000
    if mhz == 2484:
        return 14, "2.4 GHz"
    if 2412 <= mhz <= 2472:
        return (mhz - 2407) // 5, "2.4 GHz"
    if 5180 <= mhz <= 5885:
        return (mhz - 5000) // 5, "5 GHz"
    if 5955 <= mhz <= 7115:
        return (mhz - 5950) // 5, "6 GHz"
    return 0, f"{mhz} MHz"


def format_mac(mac_bytes: Any) -> str:
    return ":".join(f"{int(b):02x}" for b in mac_bytes)


# ---------------------------------------------------------------------------
# Windows Native WLAN Scanner (wlanapi.dll + iphlpapi.dll)
# ---------------------------------------------------------------------------
class WindowsWlanScanner:
    """Interfaces directly with wlanapi.dll for 10 Hz RF telemetry."""

    def __init__(self, target_name: str, target_guid: str) -> None:
        if os.name != "nt":
            raise RuntimeError(
                "Windows native wlanapi.dll scanner requires Windows 10/11. "
                "Use --simulate to run cross-platform synthetic RF telemetry."
            )

        self.target_name = target_name
        self.target_uuid = uuid.UUID(target_guid.strip("{}"))
        self.target_guid_struct = GUID.from_uuid(self.target_uuid)

        self.wlanapi = ctypes.WinDLL("wlanapi.dll")
        self.iphlpapi = ctypes.WinDLL("iphlpapi.dll")
        self._configure_prototypes()

        self.handle = ctypes.c_void_p()
        negotiated = ctypes.c_uint32()
        rc = self.wlanapi.WlanOpenHandle(
            WLAN_API_VERSION_2, None, ctypes.byref(negotiated), ctypes.byref(self.handle)
        )
        if rc != ERROR_SUCCESS:
            raise OSError(f"WlanOpenHandle failed with Win32 error {rc}")

        self.interface_description = "Realtek RTL8188FTV"
        self.resolved_name = target_name
        self._bind_interface()
        self._last_scan_warn_ts = 0.0

    def _configure_prototypes(self) -> None:
        w = self.wlanapi
        w.WlanOpenHandle.argtypes = [
            ctypes.c_uint32,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.c_uint32),
            ctypes.POINTER(ctypes.c_void_p),
        ]
        w.WlanOpenHandle.restype = ctypes.c_uint32

        w.WlanCloseHandle.argtypes = [ctypes.c_void_p, ctypes.c_void_p]
        w.WlanCloseHandle.restype = ctypes.c_uint32

        w.WlanEnumInterfaces.argtypes = [
            ctypes.c_void_p,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.POINTER(WLAN_INTERFACE_INFO_LIST)),
        ]
        w.WlanEnumInterfaces.restype = ctypes.c_uint32

        w.WlanScan.argtypes = [
            ctypes.c_void_p,
            ctypes.POINTER(GUID),
            ctypes.POINTER(DOT11_SSID),
            ctypes.c_void_p,
            ctypes.c_void_p,
        ]
        w.WlanScan.restype = ctypes.c_uint32

        w.WlanGetNetworkBssList.argtypes = [
            ctypes.c_void_p,
            ctypes.POINTER(GUID),
            ctypes.POINTER(DOT11_SSID),
            ctypes.c_uint32,
            ctypes.c_int32,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.POINTER(WLAN_BSS_LIST)),
        ]
        w.WlanGetNetworkBssList.restype = ctypes.c_uint32

        w.WlanQueryInterface.argtypes = [
            ctypes.c_void_p,
            ctypes.POINTER(GUID),
            ctypes.c_uint32,
            ctypes.c_void_p,
            ctypes.POINTER(ctypes.c_uint32),
            ctypes.POINTER(ctypes.c_void_p),
            ctypes.POINTER(ctypes.c_uint32),
        ]
        w.WlanQueryInterface.restype = ctypes.c_uint32

        w.WlanFreeMemory.argtypes = [ctypes.c_void_p]
        w.WlanFreeMemory.restype = None

        ip = self.iphlpapi
        ip.ConvertInterfaceGuidToLuid.argtypes = [
            ctypes.POINTER(GUID),
            ctypes.POINTER(ctypes.c_uint64),
        ]
        ip.ConvertInterfaceGuidToLuid.restype = ctypes.c_uint32

        ip.ConvertInterfaceLuidToAlias.argtypes = [
            ctypes.POINTER(ctypes.c_uint64),
            ctypes.c_wchar_p,
            ctypes.c_size_t,
        ]
        ip.ConvertInterfaceLuidToAlias.restype = ctypes.c_uint32

    def _get_interface_alias(self, guid: GUID) -> str:
        luid = ctypes.c_uint64()
        if self.iphlpapi.ConvertInterfaceGuidToLuid(ctypes.byref(guid), ctypes.byref(luid)) != 0:
            return ""
        buf = ctypes.create_unicode_buffer(257)
        if self.iphlpapi.ConvertInterfaceLuidToAlias(ctypes.byref(luid), buf, 257) != 0:
            return ""
        return buf.value

    def _bind_interface(self) -> None:
        plist = ctypes.POINTER(WLAN_INTERFACE_INFO_LIST)()
        rc = self.wlanapi.WlanEnumInterfaces(self.handle, None, ctypes.byref(plist))
        if rc != ERROR_SUCCESS:
            raise OSError(f"WlanEnumInterfaces failed with Win32 error {rc}")

        try:
            count = plist.contents.dwNumberOfItems
            if count == 0:
                raise RuntimeError("No WLAN interfaces detected by Windows wlanapi.dll.")

            base_addr = ctypes.addressof(plist.contents.InterfaceInfo)
            elem_size = ctypes.sizeof(WLAN_INTERFACE_INFO)

            matched = None
            available = []
            for idx in range(count):
                info = WLAN_INTERFACE_INFO.from_address(base_addr + idx * elem_size)
                if_uuid = info.InterfaceGuid.to_uuid()
                alias = self._get_interface_alias(info.InterfaceGuid)
                desc = info.strInterfaceDescription
                available.append((alias, str(if_uuid), desc, info.isState))

                if if_uuid == self.target_uuid:
                    matched = (info.InterfaceGuid, alias or self.target_name, desc)
                    break
                if alias and alias.lower() == self.target_name.lower():
                    matched = (info.InterfaceGuid, alias, desc)

            if matched is None:
                details = ", ".join(
                    f"name={a!r} guid={g} desc={d!r}" for a, g, d, _ in available
                )
                raise RuntimeError(
                    f"Target WLAN interface {self.target_name!r} "
                    f"({self.target_uuid}) not found. Available: [{details}]"
                )

            guid_struct, alias, desc = matched
            self.target_guid_struct = GUID.from_buffer_copy(guid_struct)
            self.target_uuid = self.target_guid_struct.to_uuid()
            self.resolved_name = alias
            self.interface_description = desc
            log.info(
                "Bound to WLAN interface %r | GUID={%s} | %s",
                self.resolved_name,
                self.target_uuid,
                self.interface_description,
            )
        finally:
            self.wlanapi.WlanFreeMemory(plist)

    def _query_interface_state(self) -> tuple[str, dict[str, Any]]:
        """Query current interface state, connection attributes, and live driver RSSI."""
        state_str = "disconnected"
        conn_info: dict[str, Any] = {
            "connected_ssid": None,
            "connected_bssid": None,
            "link_quality": None,
            "rx_rate_kbps": None,
            "tx_rate_kbps": None,
            "live_rssi_dbm": None,
        }

        sz = ctypes.c_uint32()
        pdata = ctypes.c_void_p()
        vtype = ctypes.c_uint32()

        # 1. Interface operational state
        rc_state = self.wlanapi.WlanQueryInterface(
            self.handle,
            ctypes.byref(self.target_guid_struct),
            WLAN_INTF_OPCODE_INTERFACE_STATE,
            None,
            ctypes.byref(sz),
            ctypes.byref(pdata),
            ctypes.byref(vtype),
        )
        if rc_state == ERROR_SUCCESS and pdata:
            try:
                state_code = ctypes.c_uint32.from_address(pdata.value).value
                state_str = WLAN_INTERFACE_STATES.get(state_code, f"state_{state_code}")
            finally:
                self.wlanapi.WlanFreeMemory(pdata)

        # 2. Current connection attributes (gracefully skipped when disconnected)
        pdata = ctypes.c_void_p()
        rc_conn = self.wlanapi.WlanQueryInterface(
            self.handle,
            ctypes.byref(self.target_guid_struct),
            WLAN_INTF_OPCODE_CURRENT_CONNECTION,
            None,
            ctypes.byref(sz),
            ctypes.byref(pdata),
            ctypes.byref(vtype),
        )
        if rc_conn == ERROR_SUCCESS and pdata:
            try:
                conn = WLAN_CONNECTION_ATTRIBUTES.from_address(pdata.value)
                assoc = conn.wlanAssociationAttributes
                state_str = WLAN_INTERFACE_STATES.get(conn.isState, state_str)
                conn_info["connected_ssid"] = assoc.dot11Ssid.decode_ssid()
                conn_info["connected_bssid"] = format_mac(assoc.dot11Bssid)
                conn_info["link_quality"] = int(assoc.wlanSignalQuality)
                conn_info["rx_rate_kbps"] = int(assoc.ulRxRate)
                conn_info["tx_rate_kbps"] = int(assoc.ulTxRate)
            finally:
                self.wlanapi.WlanFreeMemory(pdata)

        # 3. Direct driver RSSI for associated AP (valid only when connected)
        pdata = ctypes.c_void_p()
        rc_rssi = self.wlanapi.WlanQueryInterface(
            self.handle,
            ctypes.byref(self.target_guid_struct),
            WLAN_INTF_OPCODE_RSSI,
            None,
            ctypes.byref(sz),
            ctypes.byref(pdata),
            ctypes.byref(vtype),
        )
        if rc_rssi == ERROR_SUCCESS and pdata:
            try:
                conn_info["live_rssi_dbm"] = int(ctypes.c_int32.from_address(pdata.value).value)
            finally:
                self.wlanapi.WlanFreeMemory(pdata)

        return state_str, conn_info

    def poll(self) -> tuple[dict[str, Any], list[dict[str, Any]]]:
        """Trigger a non-blocking WlanScan pulse and read WlanGetNetworkBssList."""
        # Non-blocking asynchronous scan pulse
        rc_scan = self.wlanapi.WlanScan(
            self.handle, ctypes.byref(self.target_guid_struct), None, None, None
        )
        if rc_scan != ERROR_SUCCESS:
            now = time.monotonic()
            if now - self._last_scan_warn_ts > 5.0:
                log.warning("WlanScan returned code %d (continuing BSS cache poll)", rc_scan)
                self._last_scan_warn_ts = now

        state_str, conn_info = self._query_interface_state()

        pbss = ctypes.POINTER(WLAN_BSS_LIST)()
        rc_bss = self.wlanapi.WlanGetNetworkBssList(
            self.handle,
            ctypes.byref(self.target_guid_struct),
            None,
            DOT11_BSS_TYPE_ANY,
            False,
            None,
            ctypes.byref(pbss),
        )

        aps: list[dict[str, Any]] = []
        if rc_bss == ERROR_SUCCESS and pbss:
            try:
                num_items = pbss.contents.dwNumberOfItems
                base_addr = ctypes.addressof(pbss.contents.wlanBssEntries)
                elem_size = ctypes.sizeof(WLAN_BSS_ENTRY)
                connected_bssid = conn_info.get("connected_bssid")
                live_rssi = conn_info.get("live_rssi_dbm")

                for idx in range(num_items):
                    entry = WLAN_BSS_ENTRY.from_address(base_addr + idx * elem_size)
                    bssid = format_mac(entry.dot11Bssid)
                    ssid = entry.dot11Ssid.decode_ssid()
                    freq_khz = int(entry.ulChCenterFrequency)
                    channel, band = freq_khz_to_channel(freq_khz)
                    is_connected = bool(connected_bssid and bssid == connected_bssid)

                    # Extract exact per-BSSID lRssi; fuse live driver RSSI for the
                    # connected AP when available for instantaneous 10 Hz responsiveness.
                    bss_rssi = int(entry.lRssi)
                    effective_rssi = (
                        int(live_rssi)
                        if (is_connected and live_rssi is not None)
                        else bss_rssi
                    )

                    aps.append(
                        {
                            "bssid": bssid,
                            "ssid": ssid,
                            "rssi_dbm": effective_rssi,
                            "bss_rssi_dbm": bss_rssi,
                            "link_quality": int(entry.uLinkQuality),
                            "freq_khz": freq_khz,
                            "channel": channel,
                            "band": band,
                            "connected": is_connected,
                            "host_timestamp": int(entry.ullHostTimestamp),
                        }
                    )
            finally:
                self.wlanapi.WlanFreeMemory(pbss)
        elif rc_bss != ERROR_SUCCESS:
            now = time.monotonic()
            if now - self._last_scan_warn_ts > 5.0:
                log.warning("WlanGetNetworkBssList returned code %d", rc_bss)
                self._last_scan_warn_ts = now

        interface_payload = {
            "name": self.resolved_name,
            "guid": str(self.target_uuid),
            "description": self.interface_description,
            "state": state_str,
            **conn_info,
        }
        return interface_payload, aps

    def close(self) -> None:
        if self.handle:
            self.wlanapi.WlanCloseHandle(self.handle, None)
            self.handle = ctypes.c_void_p()


# ---------------------------------------------------------------------------
# Synthetic RF Simulator (--simulate)
# ---------------------------------------------------------------------------
class SimulatedWlanScanner:
    """Produces realistic 10 Hz multi-AP RF telemetry with multipath motion events."""

    def __init__(self, target_name: str, target_guid: str) -> None:
        self.target_name = target_name
        self.target_guid = str(uuid.UUID(target_guid.strip("{}")))
        self.start_time = time.monotonic()
        self.rng = random.Random(42)

        self.aps = [
            {
                "bssid": "ac:a7:f1:7b:c2:92",
                "ssid": "SPPL29",
                "base_rssi": -56.0,
                "freq_khz": 2452000,
                "connected": True,
                "motion_gain": 1.0,
            },
            {
                "bssid": "5a:23:e0:cb:0a:44",
                "ssid": "PMS1996",
                "base_rssi": -53.0,
                "freq_khz": 2437000,
                "connected": False,
                "motion_gain": 0.85,
            },
            {
                "bssid": "30:de:4b:1b:95:e6",
                "ssid": "BANE JB",
                "base_rssi": -74.0,
                "freq_khz": 2457000,
                "connected": False,
                "motion_gain": 0.45,
            },
            {
                "bssid": "50:fa:cb:d1:83:35",
                "ssid": "Adarsh Gold",
                "base_rssi": -79.0,
                "freq_khz": 2412000,
                "connected": False,
                "motion_gain": 0.35,
            },
            {
                "bssid": "d4:6e:0e:91:4a:10",
                "ssid": "NEXUS_5G_LAB",
                "base_rssi": -64.0,
                "freq_khz": 5180000,
                "connected": False,
                "motion_gain": 0.90,
            },
            {
                "bssid": "88:c3:97:4f:21:b8",
                "ssid": "AETHER_MESH",
                "base_rssi": -70.0,
                "freq_khz": 2462000,
                "connected": False,
                "motion_gain": 0.55,
            },
            {
                "bssid": "b0:be:76:19:c4:03",
                "ssid": "<HIDDEN>",
                "base_rssi": -84.0,
                "freq_khz": 2427000,
                "connected": False,
                "motion_gain": 0.25,
            },
        ]

    def poll(self) -> tuple[dict[str, Any], list[dict[str, Any]]]:
        t = time.monotonic() - self.start_time

        # Slow thermal drift (~0.03 Hz) — should be filtered out by our detrending
        slow_drift = 1.6 * math.sin(2.0 * math.pi * 0.025 * t)

        # Periodic simulated through-wall human movement bursts every 10s (active 3.2s)
        cycle = t % 10.0
        motion_envelope = 0.0
        if 4.0 <= cycle <= 7.2:
            phase = (cycle - 4.0) / 3.2
            motion_envelope = math.sin(math.pi * phase)

        out_aps: list[dict[str, Any]] = []
        primary_rssi = -56
        primary_lq = 84

        for idx, ap in enumerate(self.aps):
            # Baseline hardware jitter (~0.35 dBm)
            jitter = self.rng.gauss(0.0, 0.35)
            multipath = 0.0
            if motion_envelope > 0.0:
                # Rapid Fresnel multipath oscillation (1.8 - 3.2 Hz) + fading dips
                multipath = motion_envelope * ap["motion_gain"] * (
                    4.5 * math.sin(2.0 * math.pi * (1.9 + 0.3 * idx) * t + idx)
                    + 2.4 * math.cos(2.0 * math.pi * 3.1 * t)
                    + self.rng.gauss(0.0, 1.1)
                )

            rssi = int(round(max(-95.0, min(-25.0, ap["base_rssi"] + slow_drift + jitter + multipath))))
            lq = int(max(5, min(100, (rssi + 100) * 1.9)))
            channel, band = freq_khz_to_channel(ap["freq_khz"])

            if ap["connected"]:
                primary_rssi = rssi
                primary_lq = lq

            out_aps.append(
                {
                    "bssid": ap["bssid"],
                    "ssid": ap["ssid"],
                    "rssi_dbm": rssi,
                    "bss_rssi_dbm": rssi,
                    "link_quality": lq,
                    "freq_khz": ap["freq_khz"],
                    "channel": channel,
                    "band": band,
                    "connected": ap["connected"],
                    "host_timestamp": int(time.time() * 1e7),
                }
            )

        interface_payload = {
            "name": self.target_name,
            "guid": self.target_guid,
            "description": "Realtek RTL8188FTV Wireless LAN 802.11n USB 2.0 Network Adapter #2 [SIMULATED]",
            "state": "connected",
            "connected_ssid": "SPPL29",
            "connected_bssid": "ac:a7:f1:7b:c2:92",
            "link_quality": primary_lq,
            "rx_rate_kbps": 72200,
            "tx_rate_kbps": 72200,
            "live_rssi_dbm": primary_rssi,
        }
        return interface_payload, out_aps

    def close(self) -> None:
        pass


# ---------------------------------------------------------------------------
# Multipath RF Disturbance Engine (1.5s Sliding Window + Derivative Spike)
# ---------------------------------------------------------------------------
class MultipathDisturbanceAnalyzer:
    """
    Computes per-BSSID and aggregate Multipath RF Disturbance Score (0-100%)
    across a 1.5-second sliding window.

    Uses linear detrending inside the window to reject slow thermal/baseline drift
    while preserving rapid multipath standard deviation (std_dev) and first-
    derivative spikes (|dRSSI/dt|).
    """

    def __init__(self, window_sec: float = DEFAULT_WINDOW_SEC, top_k_aps: int = 5) -> None:
        self.window_sec = window_sec
        self.top_k_aps = top_k_aps
        self.history: dict[str, deque[tuple[float, float]]] = {}
        self.last_seen: dict[str, float] = {}

    def _analyze_series(self, samples: deque[tuple[float, float]]) -> tuple[float, float, float]:
        """Return (detrended_std_dev, max_abs_drssi_dt, disturbance_pct)."""
        n = len(samples)
        if n < 3:
            return 0.0, 0.0, 0.0

        t0 = samples[0][0]
        ts = [t - t0 for t, _ in samples]
        ys = [y for _, y in samples]

        # Linear regression y = a + b*t inside the 1.5s window to filter slow drift
        t_mean = sum(ts) / n
        y_mean = sum(ys) / n
        denom = sum((t - t_mean) ** 2 for t in ts)
        if denom > 1e-6:
            slope = sum((t - t_mean) * (y - y_mean) for t, y in zip(ts, ys)) / denom
        else:
            slope = 0.0
        intercept = y_mean - slope * t_mean

        residuals = [y - (intercept + slope * t) for t, y in zip(ts, ys)]
        var = sum(r * r for r in residuals) / max(1, n - 1)
        std_dev = math.sqrt(var)

        # First-derivative spike detection |dRSSI/dt| (dBm/sec)
        max_deriv = 0.0
        for i in range(1, n):
            dt = max(ts[i] - ts[i - 1], 0.10)  # floor at 100ms poll step
            deriv = abs(ys[i] - ys[i - 1]) / dt
            if deriv > max_deriv:
                max_deriv = deriv

        # Deadband for +/- 1 dBm quantization noise on static links
        effective_std = max(0.0, std_dev - 0.35)
        effective_deriv = max(0.0, max_deriv - 6.0)

        # Map physical RF turbulence into calibrated 0-100% score
        # Typical human through-wall motion: std_dev ~ 1.4-4.5 dBm, |dRSSI/dt| ~ 15-55 dBm/s
        energy = (effective_std / 1.65) * 0.60 + (effective_deriv / 26.0) * 0.40
        disturbance = 100.0 * (1.0 - math.exp(-1.15 * energy))
        disturbance = max(0.0, min(100.0, disturbance))
        return round(std_dev, 3), round(max_deriv, 2), round(disturbance, 2)

    def update(
        self, now: float, aps: list[dict[str, Any]]
    ) -> tuple[float, dict[str, Any], list[dict[str, Any]]]:
        cutoff = now - self.window_sec

        # Append fresh observations
        for ap in aps:
            bssid = ap["bssid"]
            buf = self.history.setdefault(bssid, deque())
            buf.append((now, float(ap["rssi_dbm"])))
            self.last_seen[bssid] = now
            while buf and buf[0][0] < cutoff:
                buf.popleft()

        # Expire stale BSSIDs absent for > 10s
        stale = [k for k, ts in self.last_seen.items() if now - ts > 10.0]
        for k in stale:
            self.history.pop(k, None)
            self.last_seen.pop(k, None)

        # Rank strongest visible APs (connected AP always prioritized, then RSSI desc)
        sorted_aps = sorted(
            aps,
            key=lambda a: (1 if a["connected"] else 0, a["rssi_dbm"]),
            reverse=True,
        )
        monitored_bssids = {a["bssid"] for a in sorted_aps[: self.top_k_aps]}

        enriched_aps: list[dict[str, Any]] = []
        weighted_sum = 0.0
        weight_total = 0.0
        peak_disturbance = 0.0
        weighted_std_sum = 0.0
        overall_max_deriv = 0.0

        for ap in sorted_aps:
            bssid = ap["bssid"]
            buf = self.history.get(bssid, deque())
            std_dev, max_deriv, ap_disturbance = self._analyze_series(buf)
            is_monitored = bssid in monitored_bssids

            enriched = dict(ap)
            enriched["std_dev"] = std_dev
            enriched["drssi_dt"] = max_deriv
            enriched["disturbance"] = ap_disturbance
            enriched["monitored"] = is_monitored
            enriched_aps.append(enriched)

            if is_monitored:
                # Signal strength SNR weight + connected AP boost
                snr_weight = max(0.20, (ap["rssi_dbm"] + 95.0) / 65.0)
                if ap["connected"]:
                    snr_weight *= 1.35

                weighted_sum += ap_disturbance * snr_weight
                weighted_std_sum += std_dev * snr_weight
                weight_total += snr_weight
                if ap_disturbance > peak_disturbance:
                    peak_disturbance = ap_disturbance
                if max_deriv > overall_max_deriv:
                    overall_max_deriv = max_deriv

        if weight_total > 0.0:
            avg_disturbance = weighted_sum / weight_total
            weighted_std = weighted_std_sum / weight_total
            # Blend weighted mean with strongest single-AP multipath spike
            rf_disturbance = round(min(100.0, 0.55 * avg_disturbance + 0.45 * peak_disturbance), 2)
        else:
            rf_disturbance = 0.0
            weighted_std = 0.0

        primary = sorted_aps[0] if sorted_aps else None
        metrics = {
            "window_sec": self.window_sec,
            "weighted_std_dev": round(weighted_std, 3),
            "max_drssi_dt": round(overall_max_deriv, 2),
            "monitored_ap_count": len(monitored_bssids),
            "primary_ap_bssid": primary["bssid"] if primary else None,
            "primary_ap_ssid": primary["ssid"] if primary else None,
            "primary_rssi_dbm": primary["rssi_dbm"] if primary else None,
        }
        return rf_disturbance, metrics, enriched_aps


# ---------------------------------------------------------------------------
# Asyncio WebSocket Telemetry Broadcaster
# ---------------------------------------------------------------------------
class RadarServer:
    def __init__(
        self,
        scanner: WindowsWlanScanner | SimulatedWlanScanner,
        mode: str,
        poll_interval: float,
        window_sec: float,
    ) -> None:
        self.scanner = scanner
        self.mode = mode
        self.poll_interval = poll_interval
        self.analyzer = MultipathDisturbanceAnalyzer(window_sec=window_sec)
        self.clients: set[Any] = set()
        self._stop_event = asyncio.Event()

    async def ws_handler(self, websocket: Any) -> None:
        peer = getattr(websocket, "remote_address", "unknown")
        self.clients.add(websocket)
        log.info("Client connected: %s (total=%d)", peer, len(self.clients))
        try:
            async for _ in websocket:
                # Keep connection open; ignore incoming ping/control frames
                pass
        except ConnectionClosed:
            pass
        finally:
            self.clients.discard(websocket)
            log.info("Client disconnected: %s (total=%d)", peer, len(self.clients))

    async def broadcast_loop(self) -> None:
        next_tick = time.monotonic()
        actual_hz = 1.0 / self.poll_interval
        last_tick_time = next_tick

        while not self._stop_event.is_set():
            now_mono = time.monotonic()
            dt = now_mono - last_tick_time
            if dt > 0:
                actual_hz = 0.85 * actual_hz + 0.15 * (1.0 / dt)
            last_tick_time = now_mono

            interface_info, raw_aps = self.scanner.poll()
            rf_disturbance, metrics, enriched_aps = self.analyzer.update(now_mono, raw_aps)

            payload = {
                "timestamp": time.time(),
                "iso_time": datetime.now().astimezone().isoformat(timespec="milliseconds"),
                "mode": self.mode,
                "tick_hz": round(actual_hz, 1),
                "interface": interface_info,
                "rf_disturbance": rf_disturbance,
                "disturbance_metrics": metrics,
                "access_points": enriched_aps,
            }

            if self.clients:
                message = json.dumps(payload, separators=(",", ":"))
                websockets.broadcast(self.clients, message)

            next_tick += self.poll_interval
            sleep_for = next_tick - time.monotonic()
            if sleep_for < 0:
                # Re-sync cadence if driver scan call slipped behind
                next_tick = time.monotonic()
                sleep_for = 0.005
            await asyncio.sleep(sleep_for)

    def request_stop(self) -> None:
        self._stop_event.set()


async def run_server(args: argparse.Namespace) -> None:
    if args.simulate:
        scanner: WindowsWlanScanner | SimulatedWlanScanner = SimulatedWlanScanner(
            target_name=args.interface_name,
            target_guid=args.interface_guid,
        )
        mode = "simulate"
        log.info("Starting ETHER-SYNTH in --simulate mode (10 Hz synthetic RF)")
    else:
        scanner = WindowsWlanScanner(
            target_name=args.interface_name,
            target_guid=args.interface_guid,
        )
        mode = "live"

    server = RadarServer(
        scanner=scanner,
        mode=mode,
        poll_interval=args.interval,
        window_sec=args.window,
    )

    loop = asyncio.get_running_loop()
    for sig_name in ("SIGINT", "SIGTERM"):
        sig = getattr(signal, sig_name, None)
        if sig is not None:
            try:
                loop.add_signal_handler(sig, server.request_stop)
            except NotImplementedError:
                pass

    try:
        async with websockets.serve(server.ws_handler, args.host, args.port):
            log.info("WebSocket telemetry live on ws://%s:%d", args.host, args.port)
            await server.broadcast_loop()
    finally:
        scanner.close()
        log.info("WLAN scanner handle closed.")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="ETHER-SYNTH // 3D Wi-Fi RF Spatial Radar Telemetry Server"
    )
    parser.add_argument(
        "--simulate",
        action="store_true",
        help="Generate synthetic multi-AP RF telemetry with simulated through-wall motion bursts",
    )
    parser.add_argument("--host", default=DEFAULT_HOST, help="WebSocket bind host (default: 0.0.0.0)")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT, help="WebSocket port (default: 8765)")
    parser.add_argument(
        "--interface-name",
        default=DEFAULT_INTERFACE_NAME,
        help='Windows WLAN interface alias (default: "Wi-Fi")',
    )
    parser.add_argument(
        "--interface-guid",
        default=DEFAULT_INTERFACE_GUID,
        help="Windows WLAN interface GUID",
    )
    parser.add_argument(
        "--interval",
        type=float,
        default=DEFAULT_POLL_INTERVAL,
        help="Polling interval in seconds (default: 0.1 = 10 Hz)",
    )
    parser.add_argument(
        "--window",
        type=float,
        default=DEFAULT_WINDOW_SEC,
        help="Multipath sliding window in seconds (default: 1.5)",
    )
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    try:
        asyncio.run(run_server(args))
    except KeyboardInterrupt:
        log.info("Shutting down ETHER-SYNTH server.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
