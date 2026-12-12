# ETHER-SYNTH // 3D Wi-Fi RF Spatial Radar

Real-time 10 Hz Windows Native WLAN RF multipath radar and cyberpunk 3D spatial visualizer built for **Windows 10/11** and the **Realtek RTL8188FTV** USB Wi-Fi adapter (`"Wi-Fi"`, GUID `{a7faa865-bce2-4c10-8b46-9523293ff3e5}`).

---

## Architecture

1. **`radar_server.py` (Python + `ctypes` + `wlanapi.dll` + `websockets`)**
   - Binds directly to the Windows WLAN interface `"Wi-Fi"` (`a7faa865-bce2-4c10-8b46-9523293ff3e5`) using `wlanapi.dll` (`WlanOpenHandle`, `WlanEnumInterfaces`, `WlanScan`, `WlanGetNetworkBssList`, `WlanQueryInterface`) and `iphlpapi.dll`.
   - Fires non-blocking `WlanScan` pulses and polls `WlanGetNetworkBssList` + `WlanQueryInterface` every **100 ms (10 Hz)**, extracting per-BSSID `lRssi` (dBm), `uLinkQuality` (%), `ulChCenterFrequency` (kHz), and `dot11Bssid`—both when connected to an AP (e.g., `SPPL29`) and when disconnected.
   - Computes a **Multipath RF Disturbance Score (0–100%)** over a **1.5-second sliding window** using linear-detrended RSSI standard deviation (`std_dev`) and first-derivative spike detection (`|dRSSI/dt|`) across the strongest visible APs, filtering slow thermal drift while reacting immediately to human movement through walls.
   - Broadcasts JSON telemetry at 10 Hz over `ws://0.0.0.0:8765` (with `--simulate` support for testing without hardware).

2. **`web/` (React + Three.js + Tailwind CSS)**
   - Connects to `ws://localhost:8765` by default with a configurable **Host IP** input so phones/tablets on the same LAN can connect live.
   - Renders a glowing 3D polar RF wave field (`-30 dBm` center to `-90 dBm` outer perimeter) where each detected BSSID is plotted as a pulsing 3D beacon (angle stably hashed from BSSID MAC).
   - Emits expanding **crimson (`#ff2a6d`)** and **cyan (`#00f5d4`)** 3D shockwave ripples from disturbed AP beacons and flips the HUD banner to **`THROUGH-WALL MOTION DETECTED`** when `rf_disturbance` crosses the calibrated threshold.
   - Includes **CALIBRATE STATIC ROOM (3s)**, **Sensitivity** slider, live **10 Hz RSSI (`dBm`) sparkline chart**, and **CINEMATIC RECORD VIEW** (`C` key toggle) for clean demo capture.

---

## Prerequisites

- **OS:** Windows 10 / 11 (x64) for live `wlanapi.dll` scanning (`--simulate` runs anywhere)
- **Python:** 3.10+
- **Node.js:** 18+ & `npm`
- **Wi-Fi Adapter:** Realtek RTL8188FTV USB Wi-Fi Adapter (`"Wi-Fi"`, GUID `a7faa865-bce2-4c10-8b46-9523293ff3e5`)

> **Windows Location Permission Note:** Windows 10/11 requires Location Services (or administrator privileges / WLAN location access) enabled under **Settings → Privacy & security → Location** for `WlanGetNetworkBssList` / `WlanScan` to return surrounding BSSIDs.

---

## Setup & Installation

### 1. Install Python Dependencies

```powershell
python -m pip install -r requirements.txt
```

### 2. Install Frontend Dependencies

```powershell
cd web
npm install
cd ..
```

---

## Running ETHER-SYNTH

### Option A: Live Hardware Mode (Realtek RTL8188FTV)

Open **Terminal 1** (Backend Telemetry Server):

```powershell
python radar_server.py
```

Optional flags:
- `--interface-name "Wi-Fi"` — Override Windows interface alias
- `--interface-guid "a7faa865-bce2-4c10-8b46-9523293ff3e5"` — Override adapter GUID
- `--port 8765` — Override WebSocket port
- `--interval 0.1` — Poll cadence in seconds (default `0.1` = 10 Hz)
- `--window 1.5` — Multipath sliding window in seconds (default `1.5`)

Open **Terminal 2** (3D Radar Web App):

```powershell
cd web
npm run dev
```

Open **http://localhost:5173** in Chrome/Edge.

### Option B: Simulation Mode (`--simulate`)

To test or demo without live RF movement or hardware:

```powershell
python radar_server.py --simulate
```

Then start the frontend (`cd web && npm run dev`) and open **http://localhost:5173**. Simulation mode produces 7 virtual BSSIDs (including `SPPL29`) with slow baseline drift and periodic through-wall multipath bursts every 10 seconds.

---

## Mobile / LAN Viewing

1. Find your Windows PC's LAN IPv4 address:
   ```powershell
   ipconfig
   ```
2. Allow inbound TCP ports `8765` (WebSocket) and `5173` (Vite UI) through Windows Defender Firewall if prompted.
3. On your phone (connected to the same Wi-Fi/LAN), open `http://<YOUR_PC_LAN_IP>:5173`.
4. The WebSocket host input automatically targets `<YOUR_PC_LAN_IP>` (or enter it manually and click **LINK**).

---

## Calibration & Recording Workflow

1. Clear the room/corridor so the RF field is stationary.
2. Click **`CALIBRATE STATIC ROOM (3s)`** and wait 3 seconds while the noise floor baseline is captured.
3. Adjust the **Sensitivity** slider to position the trigger threshold cleanly above room noise.
4. Click **`CINEMATIC RECORD VIEW`** (or press **`C`**) to hide all configuration panels for clean LinkedIn demo recording; press **`C`** or **`Esc`** to restore controls.
