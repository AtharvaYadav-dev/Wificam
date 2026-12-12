import React, { useMemo } from 'react'

/**
 * Live high-precision SVG sparkline chart for per-AP RSSI (dBm) & RF Disturbance (%).
 */
export default function RssiSparkline({
  samples = [],
  apLabel = 'PRIMARY AP',
  currentRssi = null,
  disturbance = 0,
  threshold = 30,
  isAlert = false,
}) {
  const width = 340
  const height = 108
  const padX = 8
  const padY = 12

  const chartData = useMemo(() => {
    if (!samples.length) {
      return {
        rssiPath: '',
        areaPath: '',
        distPath: '',
        minRssi: -90,
        maxRssi: -30,
        latestX: width - padX,
        latestY: height / 2,
      }
    }

    const rssiValues = samples.map((s) => s.rssi)
    const rawMin = Math.min(...rssiValues)
    const rawMax = Math.max(...rssiValues)
    const span = Math.max(8, rawMax - rawMin + 4)
    const yMin = Math.max(-96, rawMin - 2)
    const yMax = Math.min(-24, yMin + span)

    const plotW = width - padX * 2
    const plotH = height - padY * 2
    const denom = Math.max(1, samples.length - 1)

    const rssiPts = samples.map((s, idx) => {
      const x = padX + (idx / denom) * plotW
      const norm = (s.rssi - yMin) / Math.max(1, yMax - yMin)
      const y = padY + (1 - Math.max(0, Math.min(1, norm))) * plotH
      return [x, y]
    })

    const distPts = samples.map((s, idx) => {
      const x = padX + (idx / denom) * plotW
      const norm = Math.max(0, Math.min(1, (s.disturbance || 0) / 100))
      const y = padY + (1 - norm) * plotH
      return [x, y]
    })

    const rssiPath = rssiPts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ')

    const areaPath =
      `${rssiPath} L${rssiPts[rssiPts.length - 1][0].toFixed(1)},${height - padY} ` +
      `L${rssiPts[0][0].toFixed(1)},${height - padY} Z`

    const distPath = distPts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`)
      .join(' ')

    const [latestX, latestY] = rssiPts[rssiPts.length - 1]
    return {
      rssiPath,
      areaPath,
      distPath,
      minRssi: rawMin,
      maxRssi: rawMax,
      latestX,
      latestY,
    }
  }, [samples])

  const thresholdY =
    padY + (1 - Math.max(0, Math.min(1, threshold / 100))) * (height - padY * 2)

  return (
    <div className="rounded-lg border border-cyan-500/20 bg-[#070d18]/90 p-3 backdrop-blur-md">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-mono-tech text-[10px] tracking-[0.18em] text-cyan-400/75 uppercase">
            LIVE RSSI WAVEFORM (10 Hz)
          </div>
          <div className="truncate text-sm font-semibold tracking-wide text-slate-100">
            {apLabel}
          </div>
        </div>
        <div className="text-right font-mono-tech">
          <div
            className={`text-base font-bold leading-tight ${
              isAlert ? 'text-[#ff2a6d]' : 'text-[#00f5d4]'
            }`}
          >
            {currentRssi !== null ? `${currentRssi} dBm` : '-- dBm'}
          </div>
          <div className="text-[10px] text-slate-400">
            {samples.length ? `${chartData.minRssi}..${chartData.maxRssi} dBm` : 'Awaiting stream'}
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded border border-cyan-500/15 bg-[#03070f]">
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-24 w-full">
          <defs>
            <linearGradient id="rssiFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isAlert ? '#ff2a6d' : '#00f5d4'} stopOpacity="0.34" />
              <stop offset="100%" stopColor={isAlert ? '#ff2a6d' : '#00f5d4'} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal grid */}
          {[0.25, 0.5, 0.75].map((ratio) => {
            const gy = padY + ratio * (height - padY * 2)
            return (
              <line
                key={ratio}
                x1={padX}
                y1={gy}
                x2={width - padX}
                y2={gy}
                stroke="rgba(0,245,212,0.09)"
                strokeDasharray="3 3"
              />
            )
          })}

          {/* Threshold reference line for disturbance */}
          <line
            x1={padX}
            y1={thresholdY}
            x2={width - padX}
            y2={thresholdY}
            stroke="rgba(255,42,109,0.38)"
            strokeWidth="1"
            strokeDasharray="4 3"
          />

          {/* Disturbance secondary trace */}
          {chartData.distPath && (
            <path
              d={chartData.distPath}
              fill="none"
              stroke="rgba(255,42,109,0.55)"
              strokeWidth="1.25"
            />
          )}

          {/* RSSI area & primary line */}
          {chartData.areaPath && <path d={chartData.areaPath} fill="url(#rssiFill)" />}
          {chartData.rssiPath && (
            <path
              d={chartData.rssiPath}
              fill="none"
              stroke={isAlert ? '#ff2a6d' : '#00f5d4'}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {/* Live pulse head */}
          {samples.length > 0 && (
            <g>
              <circle
                cx={chartData.latestX}
                cy={chartData.latestY}
                r="5"
                fill={isAlert ? 'rgba(255,42,109,0.3)' : 'rgba(0,245,212,0.28)'}
              />
              <circle
                cx={chartData.latestX}
                cy={chartData.latestY}
                r="2.4"
                fill={isAlert ? '#ff2a6d' : '#00f5d4'}
              />
            </g>
          )}
        </svg>

        <div className="flex items-center justify-between border-t border-cyan-500/10 bg-[#050a14]/80 px-2 py-1 font-mono-tech text-[10px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-3 rounded-full bg-[#00f5d4]" />
            RSSI (dBm)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-1.5 w-3 rounded-full bg-[#ff2a6d]" />
            DISTURB ({disturbance.toFixed(1)}%)
          </span>
        </div>
      </div>
    </div>
  )
}
