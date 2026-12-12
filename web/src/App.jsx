import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  Camera,
  CheckCircle2,
  ChevronDown,
  Crosshair,
  EyeOff,
  Radio,
  RefreshCw,
  ShieldAlert,
  Sliders,
  Video,
  Wifi,
  WifiOff,
} from 'lucide-react'
import RadarScene3D from './components/RadarScene3D'
import RssiSparkline from './components/RssiSparkline'
import { computeMotionThreshold } from './utils/rfMath'

const MAX_SPARKLINE_SAMPLES = 150 // 15 seconds at 10 Hz
const CALIBRATION_DURATION_MS = 3000
const ALERT_HOLD_MS = 950

function getDefaultWsHost() {
  if (typeof window === 'undefined') return 'localhost'
  const saved = window.localStorage.getItem('ether_synth_ws_host')
  if (saved && saved.trim()) return saved.trim()
  return window.location.hostname || 'localhost'
}

export default function App() {
  const [wsHost, setWsHost] = useState(getDefaultWsHost)
  const [hostDraft, setHostDraft] = useState(getDefaultWsHost)
  const [wsPort, setWsPort] = useState('8765')
  const [wsStatus, setWsStatus] = useState('connecting') // connecting | connected | disconnected
  const [connectSeq, setConnectSeq] = useState(0)

  const [telemetry, setTelemetry] = useState(null)
  const [selectedBssid, setSelectedBssid] = useState(null)
  const [sparklineHistory, setSparklineHistory] = useState([])

  // Calibration & sensitivity state
  const [sensitivity, setSensitivity] = useState(68)
  const [calibration, setCalibration] = useState({
    calibrated: false,
    mean: 10.0,
    peak: 14.0,
    samples: 0,
  })
  const [calibrating, setCalibrating] = useState(false)
  const [calibProgress, setCalibProgress] = useState(0)
  const calibSamplesRef = useRef([])
  const calibStartRef = useRef(0)

  // Alert hold state to avoid rapid flickering on borderline spikes
  const [alertHoldUntil, setAlertHoldUntil] = useState(0)
  const [nowTick, setNowTick] = useState(() => Date.now())

  // Clean LinkedIn demo capture toggle & camera presets
  const [cinematicView, setCinematicView] = useState(false)
  const [cameraPreset, setCameraPreset] = useState('ISOMETRIC') // ISOMETRIC | TOP_DOWN | FREE
  const [presetTrigger, setPresetTrigger] = useState(0)
  const [viewMenuOpen, setViewMenuOpen] = useState(false)

  const CAMERA_OPTIONS = [
    { id: 'ISOMETRIC', label: 'ISOMETRIC ROOM' },
    { id: 'TOP_DOWN', label: 'TOP-DOWN FLOORPLAN' },
    { id: 'FREE', label: 'FREE ORBIT' },
  ]
  const activePresetLabel =
    CAMERA_OPTIONS.find((o) => o.id === cameraPreset)?.label || 'ISOMETRIC ROOM'

  const wsRef = useRef(null)
  const reconnectTimerRef = useRef(null)

  const threshold = useMemo(
    () => computeMotionThreshold(calibration, sensitivity),
    [calibration, sensitivity]
  )

  const rfDisturbance = telemetry?.rf_disturbance ?? 0
  const aps = telemetry?.access_points ?? []
  const iface = telemetry?.interface ?? null
  const metrics = telemetry?.disturbance_metrics ?? null

  // Determine active target AP for the sparkline (selected -> connected -> primary)
  const activeAp = useMemo(() => {
    if (!aps.length) return null
    if (selectedBssid) {
      const found = aps.find((a) => a.bssid === selectedBssid)
      if (found) return found
    }
    return aps.find((a) => a.connected) || aps[0]
  }, [aps, selectedBssid])

  // Keyboard shortcuts: 'c' toggles Cinematic Record View, 'Escape' exits
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea') return
      if (e.key === 'c' || e.key === 'C') {
        setCinematicView((v) => !v)
      } else if (e.key === 'Escape') {
        setCinematicView(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Periodic tick to release alert hold smoothly
  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 120)
    return () => clearInterval(id)
  }, [])

  // WebSocket lifecycle with auto-reconnect
  useEffect(() => {
    let disposed = false

    const connect = () => {
      if (disposed) return
      const cleanHost = (wsHost || 'localhost').replace(/^wss?:\/\//i, '').split('/')[0].trim()
      const cleanPort = (wsPort || '8765').trim()
      const url = `ws://${cleanHost}:${cleanPort}`

      setWsStatus('connecting')
      const ws = new WebSocket(url)
      wsRef.current = ws

      ws.onopen = () => {
        if (disposed) return
        setWsStatus('connected')
      }

      ws.onmessage = (evt) => {
        if (disposed) return
        try {
          const data = JSON.parse(evt.data)
          setTelemetry(data)
        } catch {
          // ignore malformed frame
        }
      }

      ws.onerror = () => {
        if (disposed) return
        ws.close()
      }

      ws.onclose = () => {
        if (disposed) return
        setWsStatus('disconnected')
        reconnectTimerRef.current = setTimeout(connect, 1800)
      }
    }

    connect()

    return () => {
      disposed = true
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current)
      if (wsRef.current) {
        wsRef.current.onclose = null
        wsRef.current.close()
      }
    }
  }, [wsHost, wsPort, connectSeq])

  // Update sparkline history & 3-second static room calibration sampler
  useEffect(() => {
    if (!telemetry) return

    const apList = telemetry.access_points || []
    const target =
      (selectedBssid && apList.find((a) => a.bssid === selectedBssid)) ||
      apList.find((a) => a.connected) ||
      apList[0]

    if (target) {
      setSparklineHistory((prev) => {
        const next = [
          ...prev,
          {
            t: telemetry.timestamp,
            rssi: target.rssi_dbm,
            disturbance: telemetry.rf_disturbance ?? 0,
          },
        ]
        return next.length > MAX_SPARKLINE_SAMPLES
          ? next.slice(next.length - MAX_SPARKLINE_SAMPLES)
          : next
      })
    }

    if ((telemetry.rf_disturbance ?? 0) >= threshold && !calibrating) {
      setAlertHoldUntil(Date.now() + ALERT_HOLD_MS)
    }

    if (calibrating) {
      const elapsed = performance.now() - calibStartRef.current
      calibSamplesRef.current.push(telemetry.rf_disturbance ?? 0)
      const pct = Math.min(100, (elapsed / CALIBRATION_DURATION_MS) * 100)
      setCalibProgress(pct)

      if (elapsed >= CALIBRATION_DURATION_MS) {
        const vals = calibSamplesRef.current
        const mean = vals.length
          ? vals.reduce((acc, v) => acc + v, 0) / vals.length
          : 10.0
        const peak = vals.length ? Math.max(...vals) : 14.0
        setCalibration({
          calibrated: true,
          mean: Math.round(mean * 10) / 10,
          peak: Math.round(peak * 10) / 10,
          samples: vals.length,
        })
        setCalibrating(false)
        setCalibProgress(100)
      }
    }
  }, [telemetry, selectedBssid, threshold, calibrating])

  const startCalibration = useCallback(() => {
    calibSamplesRef.current = []
    calibStartRef.current = performance.now()
    setCalibProgress(0)
    setCalibrating(true)
    setAlertHoldUntil(0)
  }, [])

  const applyHostConnection = (e) => {
    e.preventDefault()
    const trimmed = hostDraft.trim() || 'localhost'
    window.localStorage.setItem('ether_synth_ws_host', trimmed)
    setWsHost(trimmed)
    setConnectSeq((s) => s + 1)
  }

  const handleSelectBssid = useCallback((bssid) => {
    setSelectedBssid(bssid)
    setSparklineHistory([])
  }, [])

  const isMotionDetected =
    !calibrating &&
    wsStatus === 'connected' &&
    (rfDisturbance >= threshold || nowTick < alertHoldUntil)

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#04070d] text-slate-100 select-none">
      {/* Full-bleed Three.js 3D Architectural Room & RF Digital Twin */}
      <div className="absolute inset-0 z-0">
        <RadarScene3D
          aps={aps}
          rfDisturbance={rfDisturbance}
          threshold={threshold}
          isMotionDetected={isMotionDetected}
          selectedBssid={activeAp?.bssid ?? null}
          cinematic={cinematicView}
          cameraPreset={cameraPreset}
          presetTrigger={presetTrigger}
          onUserOrbit={() => setCameraPreset('FREE')}
          onSelectBssid={handleSelectBssid}
        />
      </div>

      {/* Subtle Cyberpunk Scanline & Vignette Overlay */}
      <div className="cyber-scanlines pointer-events-none absolute inset-0 z-10" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(2,5,12,0.72)_100%)]" />

      {/* =================================================================== */}
      {/* TOP HUD BAR                                                         */}
      {/* =================================================================== */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
        {/* Left Brand Identity */}
        <div className="pointer-events-auto flex items-center gap-3 rounded-lg border border-cyan-500/25 bg-[#060d18]/80 px-3.5 py-2 backdrop-blur-md">
          <div className="relative flex h-8 w-8 items-center justify-center rounded border border-[#00f5d4]/40 bg-[#00f5d4]/10 text-[#00f5d4]">
            <Radio className="h-4 w-4" />
            <span
              className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full ${
                wsStatus === 'connected'
                  ? 'bg-[#00f5d4] shadow-[0_0_8px_#00f5d4]'
                  : 'bg-rose-500'
              }`}
            />
          </div>
          <div>
            <div className="font-display text-xs font-extrabold tracking-[0.22em] text-slate-100 sm:text-sm">
              ETHER-SYNTH
            </div>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] text-cyan-300/75">
              WI-FI CSI DIGITAL TWIN // {telemetry?.mode === 'simulate' ? 'SIMULATION' : 'RTL8188FTV LIVE'}
            </div>
          </div>
        </div>

        {/* Center Dynamic Motion Alert Banner */}
        <div
          className={`pointer-events-auto flex items-center gap-2.5 rounded-lg border px-4 py-2 backdrop-blur-md transition-all duration-200 ${
            calibrating
              ? 'border-amber-400/60 bg-amber-950/60 text-amber-200'
              : isMotionDetected
              ? 'alert-glow border-[#ff2a6d] bg-[#2a0616]/90 text-[#ffd6e4]'
              : 'border-[#00f5d4]/45 bg-[#041820]/80 text-[#a5fff2]'
          }`}
        >
          {calibrating ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin text-amber-300" />
              <span className="font-display text-xs font-bold tracking-[0.2em] sm:text-sm">
                CALIBRATING STATIC ROOM ({((100 - calibProgress) * 0.03).toFixed(1)}S)
              </span>
            </>
          ) : isMotionDetected ? (
            <>
              <ShieldAlert className="h-5 w-5 animate-pulse text-[#ff2a6d]" />
              <span className="font-display text-xs font-black tracking-[0.2em] text-[#ff2a6d] sm:text-sm">
                THROUGH-WALL MOTION DETECTED
              </span>
              <span className="rounded bg-[#ff2a6d]/25 px-1.5 py-0.5 font-mono-tech text-[11px] font-bold text-[#ff709d]">
                {rfDisturbance.toFixed(0)}%
              </span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4 text-[#00f5d4]" />
              <span className="font-display text-xs font-bold tracking-[0.2em] sm:text-sm">
                {wsStatus === 'connected' ? 'RF FIELD NOMINAL' : 'AWAITING TELEMETRY'}
              </span>
              <span className="font-mono-tech text-[11px] text-[#00f5d4]">
                {rfDisturbance.toFixed(1)}%
              </span>
            </>
          )}
        </div>

        {/* Right Quick Actions */}
        <div className="pointer-events-auto flex items-center gap-2">
          {!cinematicView && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setViewMenuOpen((o) => !o)}
                title="Camera Angle Presets"
                className="flex items-center gap-1.5 rounded-lg border border-cyan-500/25 bg-[#060d18]/80 px-2.5 py-2 font-mono-tech text-[11px] text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-[#00f5d4]"
              >
                <Video className="h-3.5 w-3.5 text-[#00f5d4]" />
                <span>VIEW: {activePresetLabel}</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {viewMenuOpen && (
                <div className="absolute right-0 top-full z-30 mt-1.5 w-48 overflow-hidden rounded-lg border border-cyan-500/35 bg-[#06101f]/95 py-1 shadow-xl backdrop-blur-md">
                  {CAMERA_OPTIONS.map((opt) => {
                    const active = cameraPreset === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setCameraPreset(opt.id)
                          setPresetTrigger((n) => n + 1)
                          setViewMenuOpen(false)
                        }}
                        className={`flex w-full items-center justify-between px-3 py-1.5 text-left font-mono-tech text-[11px] transition ${
                          active
                            ? 'bg-cyan-500/20 text-[#00f5d4]'
                            : 'text-slate-300 hover:bg-cyan-500/10 hover:text-white'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#00f5d4] shadow-[0_0_6px_#00f5d4]" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={() => setCinematicView((v) => !v)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 font-mono-tech text-[11px] font-semibold tracking-wider backdrop-blur-md transition ${
              cinematicView
                ? 'border-[#ff2a6d]/60 bg-[#230816]/75 text-[#ff8cb0] opacity-75 hover:opacity-100'
                : 'border-cyan-400/40 bg-cyan-950/50 text-[#00f5d4] hover:border-[#00f5d4] hover:bg-cyan-900/50'
            }`}
          >
            {cinematicView ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>EXIT CINEMATIC [C]</span>
              </>
            ) : (
              <>
                <Camera className="h-3.5 w-3.5" />
                <span>CINEMATIC RECORD VIEW</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* =================================================================== */}
      {/* FULL HUD PANELS (Hidden cleanly in Cinematic Record View)           */}
      {/* =================================================================== */}
      {!cinematicView && (
        <>
          {/* LEFT CONTROL DECK */}
          <aside className="pointer-events-auto absolute bottom-3 left-3 right-3 z-20 flex max-h-[46vh] flex-col gap-2.5 overflow-y-auto md:bottom-5 md:left-5 md:right-auto md:top-20 md:max-h-none md:w-[340px]">
            {/* WebSocket Connection & LAN Host Input */}
            <form
              onSubmit={applyHostConnection}
              className="rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase">
                  TELEMETRY SOCKET (WS)
                </span>
                <span
                  className={`flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold ${
                    wsStatus === 'connected'
                      ? 'text-[#00f5d4]'
                      : wsStatus === 'connecting'
                      ? 'text-amber-300'
                      : 'text-rose-400'
                  }`}
                >
                  {wsStatus === 'connected' ? (
                    <Wifi className="h-3 w-3" />
                  ) : (
                    <WifiOff className="h-3 w-3" />
                  )}
                  {wsStatus.toUpperCase()}
                  {telemetry?.tick_hz ? ` · ${telemetry.tick_hz.toFixed(1)} Hz` : ''}
                </span>
              </div>

              <div className="flex gap-1.5">
                <div className="flex flex-1 items-center rounded border border-cyan-500/25 bg-[#03070f] px-2 font-mono-tech text-xs">
                  <span className="mr-1 text-slate-500">ws://</span>
                  <input
                    type="text"
                    value={hostDraft}
                    onChange={(e) => setHostDraft(e.target.value)}
                    placeholder="localhost or LAN IP"
                    aria-label="WebSocket Host IP"
                    className="w-full bg-transparent py-1.5 text-slate-100 outline-none placeholder:text-slate-600"
                  />
                  <span className="mx-1 text-slate-500">:</span>
                  <input
                    type="text"
                    value={wsPort}
                    onChange={(e) => setWsPort(e.target.value)}
                    aria-label="WebSocket Port"
                    className="w-12 bg-transparent py-1.5 text-right text-cyan-300 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded border border-[#00f5d4]/45 bg-[#00f5d4]/15 px-3 py-1.5 font-mono-tech text-[11px] font-semibold text-[#00f5d4] transition hover:bg-[#00f5d4]/25"
                >
                  LINK
                </button>
              </div>
              <div className="mt-1.5 font-mono-tech text-[10px] text-slate-400">
                Adapter:{' '}
                <span className="text-slate-200">
                  {iface?.name || 'Wi-Fi'} ({iface?.state || 'offline'})
                </span>
                {iface?.connected_ssid ? (
                  <span className="text-[#00f5d4]"> · {iface.connected_ssid}</span>
                ) : null}
              </div>
            </form>

            {/* Multipath Disturbance & Calibration Panel */}
            <div className="rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase">
                  <Activity className="h-3.5 w-3.5 text-[#00f5d4]" />
                  <span>MULTIPATH RF DISTURBANCE</span>
                </div>
                <span className="font-mono-tech text-[10px] text-slate-400">
                  WIN {metrics?.window_sec ?? 1.5}s
                </span>
              </div>

              {/* Disturbance Readout + Threshold Bar */}
              <div className="mb-2.5 flex items-baseline justify-between">
                <div
                  className={`font-display text-3xl font-black tracking-tight ${
                    isMotionDetected ? 'text-[#ff2a6d]' : 'text-[#00f5d4]'
                  }`}
                >
                  {rfDisturbance.toFixed(1)}
                  <span className="ml-0.5 text-base font-semibold">%</span>
                </div>
                <div className="text-right font-mono-tech text-[10px] text-slate-400">
                  <div>
                    σ:{' '}
                    <span className="text-slate-200">
                      {(metrics?.weighted_std_dev ?? 0).toFixed(2)} dBm
                    </span>
                  </div>
                  <div>
                    |dRSSI/dt|:{' '}
                    <span className="text-slate-200">
                      {(metrics?.max_drssi_dt ?? 0).toFixed(1)} dB/s
                    </span>
                  </div>
                </div>
              </div>

              {/* Meter Bar with Active Threshold Marker */}
              <div className="relative mb-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-900">
                <div
                  className={`h-full transition-all duration-100 ${
                    isMotionDetected
                      ? 'bg-gradient-to-r from-[#00f5d4] via-amber-400 to-[#ff2a6d]'
                      : 'bg-gradient-to-r from-cyan-600 to-[#00f5d4]'
                  }`}
                  style={{ width: `${Math.min(100, rfDisturbance)}%` }}
                />
                <div
                  className="absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_6px_#fff]"
                  style={{ left: `${Math.min(99, threshold)}%` }}
                  title={`Trigger Threshold: ${threshold}%`}
                />
              </div>

              {/* Calibrate Static Room Button */}
              <button
                type="button"
                disabled={calibrating || wsStatus !== 'connected'}
                onClick={startCalibration}
                className={`relative mb-3 flex w-full items-center justify-center gap-2 overflow-hidden rounded border px-3 py-2 font-mono-tech text-xs font-bold tracking-wider transition ${
                  calibrating
                    ? 'border-amber-400/60 bg-amber-950/40 text-amber-200'
                    : wsStatus !== 'connected'
                    ? 'cursor-not-allowed border-slate-700 bg-slate-900/50 text-slate-500'
                    : 'border-[#00f5d4]/50 bg-[#00f5d4]/10 text-[#00f5d4] hover:border-[#00f5d4] hover:bg-[#00f5d4]/20'
                }`}
              >
                {calibrating && (
                  <div
                    className="absolute inset-y-0 left-0 bg-amber-400/20 transition-all duration-100"
                    style={{ width: `${calibProgress}%` }}
                  />
                )}
                <Crosshair className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10">
                  {calibrating
                    ? `CAPTURING BASELINE... ${Math.round(calibProgress)}%`
                    : 'CALIBRATE STATIC ROOM (3s)'}
                </span>
              </button>

              {/* Sensitivity Slider */}
              <div>
                <div className="mb-1 flex items-center justify-between font-mono-tech text-[10px]">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Sliders className="h-3 w-3 text-cyan-400" />
                    SENSITIVITY ({sensitivity}%)
                  </span>
                  <span className="text-slate-400">
                    BASE {calibration.calibrated ? `${calibration.mean}%` : 'AUTO'} · TRIG{' '}
                    <span className="text-[#ff709d]">{threshold.toFixed(1)}%</span>
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={100}
                  value={sensitivity}
                  onChange={(e) => setSensitivity(Number(e.target.value))}
                  aria-label="Motion Sensitivity"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-[#00f5d4]"
                />
              </div>
            </div>

            {/* Live RSSI Sparkline */}
            <RssiSparkline
              samples={sparklineHistory}
              apLabel={
                activeAp
                  ? `${activeAp.ssid} (${activeAp.bssid})`
                  : 'AWAITING AP TELEMETRY'
              }
              currentRssi={activeAp ? activeAp.rssi_dbm : null}
              disturbance={rfDisturbance}
              threshold={threshold}
              isAlert={isMotionDetected}
            />
          </aside>

          {/* RIGHT ACCESS POINT TELEMETRY ROSTER (Desktop) */}
          <aside className="pointer-events-auto absolute bottom-5 right-5 top-20 z-20 hidden w-[300px] flex-col overflow-hidden rounded-lg border border-cyan-500/20 bg-[#070d18]/88 backdrop-blur-md lg:flex">
            <div className="flex items-center justify-between border-b border-cyan-500/15 px-3.5 py-2.5">
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/80 uppercase">
                  DETECTED RF BEACONS
                </div>
                <div className="font-mono-tech text-[11px] text-slate-400">
                  {aps.length} BSSIDs · RAY-TRACE ANCHORS
                </div>
              </div>
              <span className="rounded border border-cyan-500/25 bg-cyan-950/50 px-2 py-0.5 font-mono-tech text-[10px] text-[#00f5d4]">
                CH {activeAp?.channel ?? '--'}
              </span>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
              {aps.length === 0 && (
                <div className="py-12 text-center font-mono-tech text-xs text-slate-500">
                  Waiting for 10 Hz WLAN scan telemetry...
                </div>
              )}

              {aps.map((ap) => {
                const isSelected = activeAp?.bssid === ap.bssid
                const apDisturbed =
                  isMotionDetected && (ap.disturbance || 0) >= threshold * 0.65

                return (
                  <button
                    key={ap.bssid}
                    type="button"
                    onClick={() => handleSelectBssid(ap.bssid)}
                    className={`w-full rounded-md border p-2 text-left transition ${
                      apDisturbed
                        ? 'border-[#ff2a6d]/70 bg-[#2a0717]/75'
                        : isSelected
                        ? 'border-[#00f5d4]/65 bg-cyan-950/45'
                        : 'border-cyan-500/15 bg-[#040a14]/75 hover:border-cyan-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold tracking-wide text-slate-100">
                        {ap.ssid}
                        {ap.connected && (
                          <span className="ml-1.5 rounded bg-[#00f5d4]/20 px-1 py-0.5 font-mono-tech text-[9px] text-[#00f5d4]">
                            LINKED
                          </span>
                        )}
                      </span>
                      <span
                        className={`font-mono-tech text-xs font-bold ${
                          apDisturbed ? 'text-[#ff2a6d]' : 'text-[#00f5d4]'
                        }`}
                      >
                        {ap.rssi_dbm} dBm
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between font-mono-tech text-[10px] text-slate-400">
                      <span>{ap.bssid}</span>
                      <span>
                        CH {ap.channel || '?'} · {ap.link_quality}% LQ
                      </span>
                    </div>

                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-slate-900">
                      <div
                        className={`h-full transition-all duration-100 ${
                          apDisturbed ? 'bg-[#ff2a6d]' : 'bg-cyan-400/80'
                        }`}
                        style={{ width: `${Math.min(100, ap.disturbance || 0)}%` }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </aside>
        </>
      )}

      {/* =================================================================== */}
      {/* CINEMATIC RECORD VIEW WATERMARK FOOTER                              */}
      {/* =================================================================== */}
      {cinematicView && (
        <div className="pointer-events-none absolute bottom-5 left-6 right-6 z-20 flex items-end justify-between">
          <div className="rounded-lg border border-cyan-500/25 bg-[#050b16]/75 px-4 py-2.5 backdrop-blur-md">
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-cyan-400/80">
              PRIMARY RF CARRIER // {activeAp?.ssid || 'SCANNING'} ({activeAp?.bssid || '--'})
            </div>
            <div className="mt-0.5 flex items-baseline gap-4 font-mono-tech">
              <span className="text-lg font-bold text-[#00f5d4]">
                {activeAp ? `${activeAp.rssi_dbm} dBm` : '-- dBm'}
              </span>
              <span
                className={`text-sm font-semibold ${
                  isMotionDetected ? 'text-[#ff2a6d]' : 'text-slate-300'
                }`}
              >
                DISTURBANCE {rfDisturbance.toFixed(1)}%
              </span>
              <span className="text-xs text-slate-400">
                {aps.length} BEACONS · {telemetry?.tick_hz?.toFixed(1) ?? '10.0'} Hz
              </span>
            </div>
          </div>

          <div className="hidden rounded border border-cyan-500/20 bg-[#050b16]/65 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.2em] text-slate-400 backdrop-blur-md sm:block">
            GUID {iface?.guid || 'a7faa865-bce2-4c10-8b46-9523293ff3e5'}
          </div>
        </div>
      )}
    </div>
  )
}
