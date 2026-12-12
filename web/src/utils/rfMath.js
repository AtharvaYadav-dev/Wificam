/**
 * Deterministic math & RF spatial mapping utilities for ETHER-SYNTH.
 */

/**
 * FNV-1a 32-bit hash mapping a BSSID MAC string stably to [0, 2*PI).
 * Ensures every physical AP keeps a consistent angular bearing across scans.
 */
export function hashBssidToAngle(bssid) {
  const clean = String(bssid || '00:00:00:00:00:00').toLowerCase().trim()
  let hash = 0x811c9dc5
  for (let i = 0; i < clean.length; i += 1) {
    hash ^= clean.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  const normalized = (hash >>> 0) / 0xffffffff
  return normalized * Math.PI * 2
}

/**
 * Map RSSI from [-30 dBm (center) .. -90 dBm (outer edge)] into 3D polar radius.
 */
export function rssiToRadius(rssiDbm, minRadius = 0.85, maxRadius = 11.5) {
  const clamped = Math.max(-90, Math.min(-30, Number(rssiDbm) || -90))
  const t = (-30 - clamped) / 60 // 0.0 at -30 dBm, 1.0 at -90 dBm
  return minRadius + t * (maxRadius - minRadius)
}

/**
 * Compute active RF disturbance alert threshold (0-100%) from
 * calibrated static room baseline and user sensitivity (1-100).
 */
export function computeMotionThreshold(calibration, sensitivity) {
  const baseline = calibration?.calibrated
    ? Math.max(calibration.mean + 3.5, calibration.peak * 0.92)
    : 12.0

  // Higher sensitivity -> smaller margin above static room noise floor
  const s = Math.max(1, Math.min(100, Number(sensitivity) || 65))
  const margin = 38.0 - (s / 100.0) * 32.0 // +38% (low sens) down to +6% (max sens)
  return Math.round(Math.max(8.0, Math.min(94.0, baseline + margin)) * 10) / 10
}
