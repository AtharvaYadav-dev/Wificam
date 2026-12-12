import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Line2 } from 'three/examples/jsm/lines/Line2.js'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'
import {
  buildArchitecturalRoom,
  LAPTOP_POS,
  ROOM_D,
  ROOM_H,
  ROOM_W,
  ROUTER_POS,
} from '../three/roomBuilders'
import { createHumanTwin } from '../three/humanTwin'
import { hashBssidToAngle } from '../utils/rfMath'

const COLOR_CYAN = new THREE.Color('#00f5d4')
const COLOR_SKY = new THREE.Color('#38bdf8')
const COLOR_CRIMSON = new THREE.Color('#ff2a6d')
const COLOR_AMBER = new THREE.Color('#ff7b3b')

const CAMERA_PRESETS = {
  ISOMETRIC: {
    pos: new THREE.Vector3(-9.4, 8.8, 11.6),
    target: new THREE.Vector3(0.2, 1.15, -0.4),
  },
  TOP_DOWN: {
    pos: new THREE.Vector3(0.0, 17.8, 0.02),
    target: new THREE.Vector3(0.0, 0.0, -0.2),
  },
}

const POINTS_PER_RAY = 26

/**
 * Compute specular reflection bounce point off a vertical/horizontal plane
 * between `start` and `end`.
 */
function mirrorPointOnPlane(p, axis, planeVal) {
  const out = p.clone()
  out[axis] = 2 * planeVal - p[axis]
  return out
}

function intersectRayPlane(a, b, axis, planeVal) {
  const denom = b[axis] - a[axis]
  if (Math.abs(denom) < 1e-5) return a.clone().lerp(b, 0.5)
  const t = Math.max(0.05, Math.min(0.95, (planeVal - a[axis]) / denom))
  return a.clone().lerp(b, t)
}

/**
 * Sample a multi-waypoint ray path into `outPositions` (POINTS_PER_RAY * 3),
 * applying RSSI wave shimmer and human torso multipath scattering/bending.
 */
function sampleMultipathRay(
  waypoints,
  outPositions,
  timeSec,
  rayIndex,
  humanPos,
  scatterStrength,
  shimmerAmp
) {
  // Compute cumulative segment lengths
  const segLens = []
  let totalLen = 0
  for (let i = 0; i < waypoints.length - 1; i += 1) {
    const len = waypoints[i].distanceTo(waypoints[i + 1])
    segLens.push(len)
    totalLen += len
  }

  let closestDistToHuman = 999
  const tmpPt = new THREE.Vector3()
  const away = new THREE.Vector3()

  for (let s = 0; s < POINTS_PER_RAY; s += 1) {
    const u = s / (POINTS_PER_RAY - 1)
    let targetDist = u * totalLen

    // Locate segment
    let segIdx = 0
    while (segIdx < segLens.length - 1 && targetDist > segLens[segIdx]) {
      targetDist -= segLens[segIdx]
      segIdx += 1
    }
    const localT = segLens[segIdx] > 1e-5 ? targetDist / segLens[segIdx] : 0
    tmpPt.copy(waypoints[segIdx]).lerp(waypoints[segIdx + 1], localT)

    // Taper wave/deflection near fixed endpoints (u=0 router, u=1 laptop)
    const endFade = Math.sin(Math.PI * u)

    // Subtle RF phase shimmer driven by live |dRSSI/dt| & RSSI
    const shimmer = Math.sin(u * 14.0 - timeSec * 5.2 + rayIndex * 1.7) * shimmerAmp * endFade
    tmpPt.y += shimmer
    tmpPt.x += Math.cos(u * 10.0 - timeSec * 4.1 + rayIndex) * shimmerAmp * 0.45 * endFade

    // Human torso proximity & multipath deflection
    const dx = tmpPt.x - humanPos.x
    const dy = (tmpPt.y - humanPos.y) * 0.65
    const dz = tmpPt.z - humanPos.z
    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
    if (dist < closestDistToHuman) {
      closestDistToHuman = dist
    }

    const bodyRadius = 1.15
    if (scatterStrength > 0.02 && dist < bodyRadius) {
      const prox = 1.0 - dist / bodyRadius
      away.set(dx, (tmpPt.y - humanPos.y) * 0.35 + 0.18, dz)
      if (away.lengthSq() < 1e-5) away.set(1, 0.3, 0)
      away.normalize()
      const bend = prox * prox * (0.35 + scatterStrength * 0.72) * endFade
      tmpPt.addScaledVector(away, bend)
    }

    outPositions[s * 3] = tmpPt.x
    outPositions[s * 3 + 1] = Math.max(0.03, tmpPt.y)
    outPositions[s * 3 + 2] = tmpPt.z
  }

  return closestDistToHuman
}

/**
 * Map non-primary BSSIDs stably onto room perimeter wall anchor positions.
 */
function getPerimeterAnchor(bssid, rssiDbm) {
  const angle = hashBssidToAngle(bssid)
  const halfW = ROOM_W / 2 - 0.12
  const halfD = ROOM_D / 2 - 0.12
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)

  const tx = Math.abs(cos) > 1e-4 ? halfW / Math.abs(cos) : 999
  const tz = Math.abs(sin) > 1e-4 ? halfD / Math.abs(sin) : 999
  const scale = Math.min(tx, tz)

  const x = cos * scale
  const z = sin * scale
  const signalNorm = Math.max(0, Math.min(1, (rssiDbm + 95) / 65))
  const y = 1.4 + signalNorm * 2.2
  return new THREE.Vector3(x, y, z)
}

export default function RadarScene3D({
  aps = [],
  rfDisturbance = 0,
  threshold = 30,
  isMotionDetected = false,
  selectedBssid = null,
  cinematic = false,
  cameraPreset = 'ISOMETRIC',
  presetTrigger = 0,
  onUserOrbit = null,
  onSelectBssid = null,
}) {
  const mountRef = useRef(null)
  const labelsRef = useRef(null)
  const cameraTransitionRef = useRef({ active: false, preset: 'ISOMETRIC' })

  const stateRef = useRef({
    aps,
    rfDisturbance,
    threshold,
    isMotionDetected,
    selectedBssid,
    cinematic,
    cameraPreset,
    onUserOrbit,
    onSelectBssid,
  })

  useEffect(() => {
    stateRef.current = {
      aps,
      rfDisturbance,
      threshold,
      isMotionDetected,
      selectedBssid,
      cinematic,
      cameraPreset,
      onUserOrbit,
      onSelectBssid,
    }
  }, [
    aps,
    rfDisturbance,
    threshold,
    isMotionDetected,
    selectedBssid,
    cinematic,
    cameraPreset,
    onUserOrbit,
    onSelectBssid,
  ])

  // Trigger smooth camera transition whenever preset changes or user clicks reset
  useEffect(() => {
    if (cameraPreset === 'ISOMETRIC' || cameraPreset === 'TOP_DOWN') {
      cameraTransitionRef.current = { active: true, preset: cameraPreset }
    } else {
      cameraTransitionRef.current.active = false
    }
  }, [cameraPreset, presetTrigger])

  useEffect(() => {
    const container = mountRef.current
    const labelLayer = labelsRef.current
    if (!container || !labelLayer) return

    // -----------------------------------------------------------------------
    // 1. Scene, Camera, Renderer, OrbitControls
    // -----------------------------------------------------------------------
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0a192f')
    scene.fog = new THREE.FogExp2('#0a192f', 0.018)

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 140)
    camera.position.copy(CAMERA_PRESETS.ISOMETRIC.pos)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    container.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.065
    controls.maxPolarAngle = Math.PI * 0.48
    controls.minPolarAngle = 0.04
    controls.minDistance = 6.5
    controls.maxDistance = 30
    controls.target.copy(CAMERA_PRESETS.ISOMETRIC.target)

    const handleControlStart = () => {
      cameraTransitionRef.current.active = false
      if (stateRef.current.cameraPreset !== 'FREE' && stateRef.current.onUserOrbit) {
        stateRef.current.onUserOrbit()
      }
    }
    controls.addEventListener('start', handleControlStart)

    // -----------------------------------------------------------------------
    // 2. Wireframe Architectural Room + Furniture + Router + Laptop
    // -----------------------------------------------------------------------
    const room = buildArchitecturalRoom()
    scene.add(room.group)

    // -----------------------------------------------------------------------
    // 3. Dynamic Fresnel + Wireframe Human Digital Twin
    // -----------------------------------------------------------------------
    const human = createHumanTwin()
    scene.add(human.group)

    // -----------------------------------------------------------------------
    // 4. Multipath Wi-Fi Ray-Tracing Beams (Line2 additive glow beams)
    // -----------------------------------------------------------------------
    const halfW = ROOM_W / 2
    const halfD = ROOM_D / 2

    // Precompute specular wall/furniture bounce waypoints from Router -> Laptop
    const leftImgLaptop = mirrorPointOnPlane(LAPTOP_POS, 'x', -halfW)
    const leftBouncePt = intersectRayPlane(ROUTER_POS, leftImgLaptop, 'x', -halfW)

    const rightImgLaptop = mirrorPointOnPlane(LAPTOP_POS, 'x', halfW)
    const rightBouncePt = intersectRayPlane(ROUTER_POS, rightImgLaptop, 'x', halfW)

    const floorImgLaptop = mirrorPointOnPlane(LAPTOP_POS, 'y', 0.02)
    const floorBouncePt = intersectRayPlane(ROUTER_POS, floorImgLaptop, 'y', 0.02)

    const rayTemplates = [
      // 0: Direct Line-of-Sight ray (passes straight through center human zone)
      {
        waypoints: [ROUTER_POS.clone(), LAPTOP_POS.clone()],
        baseWidth: 2.9,
      },
      // 1: Left-Wall specular reflection
      {
        waypoints: [ROUTER_POS.clone(), leftBouncePt, LAPTOP_POS.clone()],
        baseWidth: 2.1,
      },
      // 2: Right-Wall specular reflection
      {
        waypoints: [ROUTER_POS.clone(), rightBouncePt, LAPTOP_POS.clone()],
        baseWidth: 2.1,
      },
      // 3: Floor Fresnel ground bounce
      {
        waypoints: [ROUTER_POS.clone(), floorBouncePt, LAPTOP_POS.clone()],
        baseWidth: 1.85,
      },
      // 4: Coffee Table / Sofa zone diffraction ray
      {
        waypoints: [
          ROUTER_POS.clone(),
          new THREE.Vector3(-2.75, 0.72, 0.7),
          LAPTOP_POS.clone(),
        ],
        baseWidth: 1.65,
      },
      // 5: Back-Right Bookshelf -> Right Wall double bounce
      {
        waypoints: [
          ROUTER_POS.clone(),
          new THREE.Vector3(4.35, 2.35, -3.95),
          new THREE.Vector3(6.88, 1.9, -1.1),
          LAPTOP_POS.clone(),
        ],
        baseWidth: 1.55,
      },
      // 6: Upper-Back architectural beam scatter
      {
        waypoints: [
          ROUTER_POS.clone(),
          new THREE.Vector3(1.85, ROOM_H - 0.35, -4.85),
          LAPTOP_POS.clone(),
        ],
        baseWidth: 1.45,
      },
    ]

    const allLineMaterials = []
    const rayObjects = rayTemplates.map((tpl) => {
      const positions = new Float32Array(POINTS_PER_RAY * 3)
      const geo = new LineGeometry()
      geo.setPositions(positions)

      const mat = new LineMaterial({
        color: 0x00f5d4,
        linewidth: tpl.baseWidth,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      mat.resolution.set(width, height)
      allLineMaterials.push(mat)

      const line = new Line2(geo, mat)
      scene.add(line)

      return {
        waypoints: tpl.waypoints,
        baseWidth: tpl.baseWidth,
        positions,
        geo,
        mat,
        line,
      }
    })

    // Scattered human-body multipath sub-rays (flare up on motion detection)
    const SCATTER_RAYS = 5
    const scatterTargets = [
      new THREE.Vector3(-6.9, 1.6, -1.2),
      new THREE.Vector3(6.9, 1.8, -0.5),
      new THREE.Vector3(-3.2, 0.6, 0.8),
      LAPTOP_POS.clone(),
      new THREE.Vector3(4.4, 2.5, -4.2),
    ]
    const scatterLines = scatterTargets.map((target) => {
      const geo = new LineGeometry()
      const arr = new Float32Array(6)
      geo.setPositions(arr)
      const mat = new LineMaterial({
        color: 0xff2a6d,
        linewidth: 1.8,
        transparent: true,
        opacity: 0.0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      mat.resolution.set(width, height)
      allLineMaterials.push(mat)
      const line = new Line2(geo, mat)
      scene.add(line)
      return { target, arr, geo, mat, line }
    })

    // -----------------------------------------------------------------------
    // 5. Perimeter BSSID Anchor Nodes + Through-Wall Ambient Rays + Labels
    // -----------------------------------------------------------------------
    const anchors = new Map()
    const anchorSphereGeo = new THREE.OctahedronGeometry(0.16, 0)

    // Fixed Router & Laptop static architectural tags
    const createStaticTag = (text, colorBorder, colorText) => {
      const el = document.createElement('div')
      el.className =
        'absolute left-0 top-0 rounded border px-2 py-0.5 font-mono-tech text-[10px] ' +
        'leading-tight backdrop-blur-sm pointer-events-none select-none whitespace-nowrap'
      el.style.borderColor = colorBorder
      el.style.backgroundColor = 'rgba(7, 19, 36, 0.82)'
      el.style.color = colorText
      el.textContent = text
      labelLayer.appendChild(el)
      return el
    }

    const laptopTagEl = createStaticTag(
      'RX // RTL8188FTV LAPTOP',
      'rgba(0, 245, 212, 0.72)',
      '#a5fff2'
    )

    const createApAnchor = (ap) => {
      const isPrimary = Boolean(ap.connected) || ap.ssid === 'SPPL29'
      const pos = isPrimary
        ? new THREE.Vector3(ROUTER_POS.x, ROUTER_POS.y + 0.45, ROUTER_POS.z)
        : getPerimeterAnchor(ap.bssid, ap.rssi_dbm)

      const meshMat = new THREE.MeshBasicMaterial({
        color: isPrimary ? '#00f5d4' : '#38bdf8',
        transparent: true,
        opacity: isPrimary ? 0.0 : 0.78, // primary uses the 3D router itself
      })
      const mesh = new THREE.Mesh(anchorSphereGeo, meshMat)
      mesh.position.copy(pos)
      scene.add(mesh)

      // Subtle through-wall ray from perimeter AP -> Receiver Laptop
      const rayGeo = new LineGeometry()
      rayGeo.setPositions([pos.x, pos.y, pos.z, LAPTOP_POS.x, LAPTOP_POS.y, LAPTOP_POS.z])
      const rayMat = new LineMaterial({
        color: 0x38bdf8,
        linewidth: 1.15,
        transparent: true,
        opacity: isPrimary ? 0.0 : 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      rayMat.resolution.set(width, height)
      allLineMaterials.push(rayMat)
      const rayLine = new Line2(rayGeo, rayMat)
      scene.add(rayLine)

      const el = document.createElement('button')
      el.type = 'button'
      el.className =
        'absolute left-0 top-0 rounded border px-2 py-0.5 text-left font-mono-tech text-[10px] ' +
        'leading-tight backdrop-blur-sm transition-colors pointer-events-auto cursor-pointer ' +
        'select-none whitespace-nowrap'
      el.addEventListener('click', () => {
        if (stateRef.current.onSelectBssid) {
          stateRef.current.onSelectBssid(ap.bssid)
        }
      })
      labelLayer.appendChild(el)

      return {
        bssid: ap.bssid,
        isPrimary,
        pos,
        mesh,
        meshMat,
        rayGeo,
        rayMat,
        rayLine,
        labelEl: el,
        lastSeen: performance.now(),
        lastAp: ap,
      }
    }

    // -----------------------------------------------------------------------
    // 6. Expanding Ground Sonar Rings around the Human Silhouette
    // -----------------------------------------------------------------------
    const sonarRings = []
    const sharedSonarGeo = new THREE.RingGeometry(0.84, 1.0, 56)
    sharedSonarGeo.rotateX(-Math.PI / 2)

    const spawnGroundSonar = (x, z, colorHex, maxScale = 4.8, duration = 1.5) => {
      const mat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
      const mesh = new THREE.Mesh(sharedSonarGeo, mat)
      mesh.position.set(x, 0.035, z)
      mesh.scale.setScalar(0.35)
      scene.add(mesh)
      sonarRings.push({
        mesh,
        mat,
        startTime: performance.now() / 1000,
        duration,
        maxScale,
      })
    }

    // -----------------------------------------------------------------------
    // 7. 60 FPS Render Loop
    // -----------------------------------------------------------------------
    let rafId = 0
    let prevMs = performance.now()
    let lastSonarMs = 0
    const projVec = new THREE.Vector3()
    const tmpColor = new THREE.Color()

    const animate = (nowMs) => {
      rafId = requestAnimationFrame(animate)
      const dt = Math.min(0.05, (nowMs - prevMs) / 1000)
      prevMs = nowMs
      const t = nowMs / 1000

      const {
        aps: curAps,
        rfDisturbance: curDist,
        threshold: curThresh,
        isMotionDetected: motionActive,
        selectedBssid: curSelected,
        cinematic: isCinematic,
        cameraPreset: curPreset,
      } = stateRef.current

      // Smooth Camera Preset Transition or Cinematic Auto-Orbit
      if (cameraTransitionRef.current.active && CAMERA_PRESETS[cameraTransitionRef.current.preset]) {
        const preset = CAMERA_PRESETS[cameraTransitionRef.current.preset]
        const camLerp = 1 - Math.exp(-5.0 * dt)
        camera.position.lerp(preset.pos, camLerp)
        controls.target.lerp(preset.target, camLerp)
        if (
          camera.position.distanceTo(preset.pos) < 0.04 &&
          controls.target.distanceTo(preset.target) < 0.04
        ) {
          cameraTransitionRef.current.active = false
        }
      }

      controls.autoRotate = isCinematic && curPreset === 'FREE'
      controls.autoRotateSpeed = 0.55
      controls.update()

      // Primary AP telemetry (connected AP / SPPL29)
      const primaryAp =
        curAps.find((a) => a.connected) ||
        curAps.find((a) => a.ssid === 'SPPL29') ||
        curAps[0] ||
        null

      const primaryRssi = primaryAp?.rssi_dbm ?? -62
      const primaryDrssiDt = primaryAp?.drssi_dt ?? 0
      const signalNorm = Math.max(0.1, Math.min(1, (primaryRssi + 95) / 65))
      const motionNorm = Math.max(0, Math.min(1, curDist / 100))

      // 1) Update Router pulsing concentric spherical RF wave rings
      const routerColor = motionActive ? COLOR_CRIMSON : COLOR_CYAN
      room.txCoreMat.color.lerp(routerColor, 0.16)
      room.rxOrbMat.color.lerp(routerColor, 0.16)
      room.rxOrb.rotation.y += dt * 1.8
      room.rxHaloMat.color.lerp(routerColor, 0.16)
      room.rxHalo.scale.setScalar(1 + 0.18 * Math.sin(t * 4.2))

      room.routerWaves.forEach((w) => {
        const cycle = (t * (motionActive ? 0.72 : 0.38) + w.phaseOffset) % 1
        const radius = 0.25 + cycle * (motionActive ? 2.4 : 1.7)
        w.mesh.scale.setScalar(radius)
        w.mat.color.lerp(routerColor, 0.18)
        w.mat.opacity = (1 - cycle) * (motionActive ? 0.75 : 0.45)
      })

      // 2) Update Dynamic Fresnel + Wireframe Human Silhouette
      const humanPos = human.update(t, dt, curDist, curThresh, motionActive)

      // 3) Spawn expanding concentric ground sonar rings around moving human
      if (motionActive && nowMs - lastSonarMs > 340) {
        lastSonarMs = nowMs
        spawnGroundSonar(humanPos.x, humanPos.z, '#ff2a6d', 4.6, 1.55)
        spawnGroundSonar(humanPos.x, humanPos.z, '#00f5d4', 3.9, 1.35)
      }

      for (let i = sonarRings.length - 1; i >= 0; i -= 1) {
        const sr = sonarRings[i]
        const progress = (t - sr.startTime) / sr.duration
        if (progress >= 1) {
          scene.remove(sr.mesh)
          sr.mat.dispose()
          sonarRings.splice(i, 1)
          continue
        }
        const eased = 1 - Math.pow(1 - progress, 2.2)
        sr.mesh.scale.setScalar(0.35 + eased * sr.maxScale)
        sr.mat.opacity = (1 - progress) * 0.85
      }

      // 4) Update Live Multipath Wi-Fi Ray-Tracing Beams (Line2)
      const shimmerAmp = 0.018 + Math.min(0.11, (primaryDrssiDt / 55) * 0.09) + (motionActive ? 0.035 : 0)
      const scatterStrength = motionActive ? 0.45 + motionNorm * 0.55 : 0.0

      rayObjects.forEach((ray, idx) => {
        const minDistToBody = sampleMultipathRay(
          ray.waypoints,
          ray.positions,
          t,
          idx,
          humanPos,
          scatterStrength,
          shimmerAmp
        )
        ray.geo.setPositions(ray.positions)

        // Rays intersecting/passing near the human figure shift crimson/amber on spike
        const bodyHit = Math.max(0, Math.min(1, 1 - (minDistToBody - 0.45) / 1.45))
        const hitAlert = motionActive ? Math.max(0.35, bodyHit) : 0.0

        tmpColor.copy(COLOR_CYAN)
        if (hitAlert > 0.05) {
          tmpColor.lerp(bodyHit > 0.45 ? COLOR_CRIMSON : COLOR_AMBER, hitAlert)
        }
        ray.mat.color.copy(tmpColor)
        ray.mat.linewidth =
          ray.baseWidth * (0.72 + signalNorm * 0.55) +
          (motionActive ? bodyHit * 1.45 : 0)
        ray.mat.opacity =
          (0.34 + signalNorm * 0.42) *
          (motionActive ? 0.8 + bodyHit * 0.25 : 0.82)
      })

      // Update secondary body-scattered sub-rays radiating off human torso
      scatterLines.forEach((sl, idx) => {
        if (!motionActive) {
          sl.mat.opacity = Math.max(0, sl.mat.opacity - dt * 2.5)
          return
        }
        const wobble = Math.sin(t * 9.0 + idx * 2.1) * 0.18
        sl.arr[0] = humanPos.x
        sl.arr[1] = humanPos.y + 0.1 + wobble * 0.3
        sl.arr[2] = humanPos.z
        sl.arr[3] = sl.target.x
        sl.arr[4] = sl.target.y + wobble
        sl.arr[5] = sl.target.z
        sl.geo.setPositions(sl.arr)
        sl.mat.color.copy(idx % 2 === 0 ? COLOR_CRIMSON : COLOR_AMBER)
        sl.mat.opacity = 0.28 + 0.34 * Math.abs(Math.sin(t * 6.5 + idx))
      })

      // 5) Sync detected BSSID perimeter anchors & screen-space labels
      const viewW = container.clientWidth || width
      const viewH = container.clientHeight || height
      const seen = new Set()

      for (const ap of curAps) {
        seen.add(ap.bssid)
        let anchor = anchors.get(ap.bssid)
        if (!anchor) {
          anchor = createApAnchor(ap)
          anchors.set(ap.bssid, anchor)
        }
        anchor.lastSeen = nowMs
        anchor.lastAp = ap
        anchor.isPrimary = Boolean(ap.connected) || ap.ssid === 'SPPL29'

        if (anchor.isPrimary) {
          anchor.pos.set(ROUTER_POS.x, ROUTER_POS.y + 0.65, ROUTER_POS.z)
          anchor.meshMat.opacity = 0
          anchor.rayMat.opacity = 0
        } else {
          const targetPos = getPerimeterAnchor(ap.bssid, ap.rssi_dbm)
          anchor.pos.lerp(targetPos, 0.12)
          anchor.mesh.position.copy(anchor.pos)
          anchor.mesh.rotation.y += dt * 1.4
          anchor.meshMat.opacity = 0.72
          const apDisturbed = motionActive && (ap.disturbance || 0) >= curThresh * 0.65
          anchor.meshMat.color.copy(apDisturbed ? COLOR_CRIMSON : COLOR_SKY)

          anchor.rayGeo.setPositions([
            anchor.pos.x,
            anchor.pos.y,
            anchor.pos.z,
            LAPTOP_POS.x,
            LAPTOP_POS.y,
            LAPTOP_POS.z,
          ])
          anchor.rayMat.color.copy(apDisturbed ? COLOR_CRIMSON : COLOR_SKY)
          anchor.rayMat.opacity = apDisturbed ? 0.38 : 0.14
        }

        // Project anchor label
        projVec.copy(anchor.pos)
        projVec.y += anchor.isPrimary ? 0.32 : 0.26
        projVec.project(camera)

        if (projVec.z < -1 || projVec.z > 1) {
          anchor.labelEl.style.opacity = '0'
        } else {
          const sx = (projVec.x * 0.5 + 0.5) * viewW
          const sy = (-projVec.y * 0.5 + 0.5) * viewH
          const isSelected = curSelected && curSelected === ap.bssid
          const apDisturbed = motionActive && (ap.disturbance || 0) >= curThresh * 0.65

          anchor.labelEl.style.opacity =
            isCinematic && !anchor.isPrimary && !apDisturbed ? '0.42' : '0.96'
          anchor.labelEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(
            1
          )}px, 0) translate(-50%, -100%)`

          if (apDisturbed) {
            anchor.labelEl.style.borderColor = 'rgba(255, 42, 109, 0.85)'
            anchor.labelEl.style.backgroundColor = 'rgba(34, 6, 18, 0.84)'
            anchor.labelEl.style.color = '#ffd6e4'
          } else if (anchor.isPrimary) {
            anchor.labelEl.style.borderColor = 'rgba(0, 245, 212, 0.85)'
            anchor.labelEl.style.backgroundColor = 'rgba(4, 24, 34, 0.86)'
            anchor.labelEl.style.color = '#d9fff9'
          } else if (isSelected) {
            anchor.labelEl.style.borderColor = 'rgba(56, 189, 248, 0.85)'
            anchor.labelEl.style.backgroundColor = 'rgba(8, 22, 42, 0.86)'
            anchor.labelEl.style.color = '#e0f2fe'
          } else {
            anchor.labelEl.style.borderColor = 'rgba(56, 189, 248, 0.32)'
            anchor.labelEl.style.backgroundColor = 'rgba(7, 16, 30, 0.72)'
            anchor.labelEl.style.color = '#cbd5e1'
          }

          const prefix = anchor.isPrimary ? 'TX // ' : ''
          anchor.labelEl.textContent = `${prefix}${ap.ssid} · ${ap.rssi_dbm} dBm`
        }
      }

      // Remove stale AP anchors
      for (const [bssid, anchor] of anchors.entries()) {
        if (!seen.has(bssid) && nowMs - anchor.lastSeen > 12000) {
          scene.remove(anchor.mesh)
          scene.remove(anchor.rayLine)
          anchor.meshMat.dispose()
          anchor.rayGeo.dispose()
          anchor.rayMat.dispose()
          if (anchor.labelEl.parentNode) {
            anchor.labelEl.parentNode.removeChild(anchor.labelEl)
          }
          anchors.delete(bssid)
        }
      }

      // Project Receiver Laptop label
      projVec.set(LAPTOP_POS.x, LAPTOP_POS.y + 0.45, LAPTOP_POS.z)
      projVec.project(camera)
      if (projVec.z < -1 || projVec.z > 1) {
        laptopTagEl.style.opacity = '0'
      } else {
        const sx = (projVec.x * 0.5 + 0.5) * viewW
        const sy = (-projVec.y * 0.5 + 0.5) * viewH
        laptopTagEl.style.opacity = isCinematic ? '0.78' : '0.95'
        laptopTagEl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(
          1
        )}px, 0) translate(-50%, -100%)`
      }

      renderer.render(scene, camera)
    }

    rafId = requestAnimationFrame(animate)

    // -----------------------------------------------------------------------
    // 8. Responsive ResizeObserver & Cleanup
    // -----------------------------------------------------------------------
    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      for (const mat of allLineMaterials) {
        mat.resolution.set(w, h)
      }
    }

    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      controls.removeEventListener('start', handleControlStart)
      controls.dispose()

      for (const anchor of anchors.values()) {
        scene.remove(anchor.mesh)
        scene.remove(anchor.rayLine)
        anchor.meshMat.dispose()
        anchor.rayGeo.dispose()
        anchor.rayMat.dispose()
        if (anchor.labelEl.parentNode) {
          anchor.labelEl.parentNode.removeChild(anchor.labelEl)
        }
      }
      anchors.clear()

      if (laptopTagEl.parentNode) {
        laptopTagEl.parentNode.removeChild(laptopTagEl)
      }

      for (const sr of sonarRings) {
        scene.remove(sr.mesh)
        sr.mat.dispose()
      }
      sonarRings.length = 0

      rayObjects.forEach((r) => {
        scene.remove(r.line)
        r.geo.dispose()
        r.mat.dispose()
      })
      scatterLines.forEach((s) => {
        scene.remove(s.line)
        s.geo.dispose()
        s.mat.dispose()
      })
      anchorSphereGeo.dispose()
      sharedSonarGeo.dispose()

      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div
        ref={labelsRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      />
    </div>
  )
}
