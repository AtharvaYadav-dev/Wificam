import * as THREE from 'three'

export const ROOM_W = 14.0 // x in [-7, 7]
export const ROOM_D = 10.0 // z in [-5, 5]
export const ROOM_H = 5.0  // y in [0, 5]

// Fixed coordinates of Primary Router (SPPL29) and Receiver Laptop
export const ROUTER_POS = new THREE.Vector3(0.0, 1.48, -4.25)
export const LAPTOP_POS = new THREE.Vector3(3.65, 1.30, 1.35)

/**
 * Helper to create an architectural wireframe + faint dark translucent volume block.
 */
function createWireframeBox(w, h, d, wireColor = '#38bdf8', wireOpacity = 0.82, fillOpacity = 0.22) {
  const group = new THREE.Group()
  const boxGeo = new THREE.BoxGeometry(w, h, d)

  if (fillOpacity > 0) {
    const fillMat = new THREE.MeshBasicMaterial({
      color: '#071b30',
      transparent: true,
      opacity: fillOpacity,
      depthWrite: false,
    })
    const fillMesh = new THREE.Mesh(boxGeo, fillMat)
    group.add(fillMesh)
  }

  const edgesGeo = new THREE.EdgesGeometry(boxGeo)
  const edgesMat = new THREE.LineBasicMaterial({
    color: wireColor,
    transparent: true,
    opacity: wireOpacity,
  })
  const lines = new THREE.LineSegments(edgesGeo, edgesMat)
  group.add(lines)

  return group
}

/**
 * Helper to create a cylinder with wireframe edges.
 */
function createWireframeCylinder(rt, rb, h, segs = 12, wireColor = '#38bdf8', wireOpacity = 0.8) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, segs)
  const edgesGeo = new THREE.EdgesGeometry(geo, 18)
  const mat = new THREE.LineBasicMaterial({
    color: wireColor,
    transparent: true,
    opacity: wireOpacity,
  })
  const lines = new THREE.LineSegments(edgesGeo, mat)
  geo.dispose()
  return lines
}

/**
 * Build a line grid on an arbitrary plane (floor or wall) using #1e3a5f subtle lines.
 */
function createArchitecturalGrid(pts, color = '#1e3a5f', opacity = 0.55) {
  const geo = new THREE.BufferGeometry().setFromPoints(pts)
  const mat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
  })
  return new THREE.LineSegments(geo, mat)
}

/**
 * Build the complete 3D Wireframe Architectural Room + Furniture + Router + Laptop.
 */
export function buildArchitecturalRoom() {
  const root = new THREE.Group()
  const halfW = ROOM_W / 2
  const halfD = ROOM_D / 2

  // -------------------------------------------------------------------------
  // 1. Dark Slate Architectural Floor & Walls (#0a192f / #1e3a5f)
  // -------------------------------------------------------------------------
  const floorGeo = new THREE.PlaneGeometry(ROOM_W, ROOM_D)
  floorGeo.rotateX(-Math.PI / 2)
  const floorMat = new THREE.MeshBasicMaterial({
    color: '#071324',
    transparent: true,
    opacity: 0.92,
  })
  const floorMesh = new THREE.Mesh(floorGeo, floorMat)
  floorMesh.position.y = -0.01
  root.add(floorMesh)

  // Floor fine architectural grid (0.5m spacing)
  const floorGridPts = []
  for (let x = -halfW; x <= halfW + 0.001; x += 0.5) {
    floorGridPts.push(new THREE.Vector3(x, 0.005, -halfD), new THREE.Vector3(x, 0.005, halfD))
  }
  for (let z = -halfD; z <= halfD + 0.001; z += 0.5) {
    floorGridPts.push(new THREE.Vector3(-halfW, 0.005, z), new THREE.Vector3(halfW, 0.005, z))
  }
  root.add(createArchitecturalGrid(floorGridPts, '#1e3a5f', 0.52))

  // Translucent dark wall panels (Back, Left, Right cutaway)
  const wallMat = new THREE.MeshBasicMaterial({
    color: '#09182c',
    transparent: true,
    opacity: 0.36,
    side: THREE.DoubleSide,
    depthWrite: false,
  })

  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_H), wallMat)
  backWall.position.set(0, ROOM_H / 2, -halfD)
  root.add(backWall)

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D, ROOM_H), wallMat)
  leftWall.rotation.y = Math.PI / 2
  leftWall.position.set(-halfW, ROOM_H / 2, 0)
  root.add(leftWall)

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D, ROOM_H), wallMat)
  rightWall.rotation.y = -Math.PI / 2
  rightWall.position.set(halfW, ROOM_H / 2, 0)
  root.add(rightWall)

  // Wall subtle #1e3a5f architectural grids
  const wallGridPts = []
  for (let x = -halfW; x <= halfW + 0.001; x += 1.0) {
    wallGridPts.push(new THREE.Vector3(x, 0, -halfD), new THREE.Vector3(x, ROOM_H, -halfD))
  }
  for (let y = 0; y <= ROOM_H + 0.001; y += 1.0) {
    wallGridPts.push(new THREE.Vector3(-halfW, y, -halfD), new THREE.Vector3(halfW, y, -halfD))
    wallGridPts.push(new THREE.Vector3(-halfW, y, -halfD), new THREE.Vector3(-halfW, y, halfD))
    wallGridPts.push(new THREE.Vector3(halfW, y, -halfD), new THREE.Vector3(halfW, y, halfD))
  }
  for (let z = -halfD; z <= halfD + 0.001; z += 1.0) {
    wallGridPts.push(new THREE.Vector3(-halfW, 0, z), new THREE.Vector3(-halfW, ROOM_H, z))
    wallGridPts.push(new THREE.Vector3(halfW, 0, z), new THREE.Vector3(halfW, ROOM_H, z))
  }
  root.add(createArchitecturalGrid(wallGridPts, '#1e3a5f', 0.48))

  // Glowing cyan outer architectural frame edges
  const framePts = [
    // Floor rectangle
    new THREE.Vector3(-halfW, 0.01, -halfD), new THREE.Vector3(halfW, 0.01, -halfD),
    new THREE.Vector3(halfW, 0.01, -halfD), new THREE.Vector3(halfW, 0.01, halfD),
    new THREE.Vector3(halfW, 0.01, halfD), new THREE.Vector3(-halfW, 0.01, halfD),
    new THREE.Vector3(-halfW, 0.01, halfD), new THREE.Vector3(-halfW, 0.01, -halfD),
    // Top cutaway beams
    new THREE.Vector3(-halfW, ROOM_H, -halfD), new THREE.Vector3(halfW, ROOM_H, -halfD),
    new THREE.Vector3(-halfW, ROOM_H, -halfD), new THREE.Vector3(-halfW, ROOM_H, halfD),
    new THREE.Vector3(halfW, ROOM_H, -halfD), new THREE.Vector3(halfW, ROOM_H, halfD),
    // Vertical structural corners
    new THREE.Vector3(-halfW, 0, -halfD), new THREE.Vector3(-halfW, ROOM_H, -halfD),
    new THREE.Vector3(halfW, 0, -halfD), new THREE.Vector3(halfW, ROOM_H, -halfD),
    new THREE.Vector3(-halfW, 0, halfD), new THREE.Vector3(-halfW, 1.1, halfD),
    new THREE.Vector3(halfW, 0, halfD), new THREE.Vector3(halfW, 1.1, halfD),
  ]
  root.add(createArchitecturalGrid(framePts, '#38bdf8', 0.62))

  // Architectural window wireframe on Left Wall
  const windowFrame = createWireframeBox(0.08, 2.1, 3.4, '#38bdf8', 0.55, 0.05)
  windowFrame.position.set(-halfW + 0.04, 2.75, -0.5)
  root.add(windowFrame)

  // -------------------------------------------------------------------------
  // 2. Left Zone: Wireframe Sofa + Low Coffee Table
  // -------------------------------------------------------------------------
  const sofa = new THREE.Group()
  sofa.position.set(-4.9, 0, 0.7)

  // Base frame
  const sofaBase = createWireframeBox(1.55, 0.34, 3.6, '#38bdf8', 0.85, 0.24)
  sofaBase.position.set(0, 0.22, 0)
  sofa.add(sofaBase)

  // 3 seat cushions
  for (let i = -1; i <= 1; i += 1) {
    const cushion = createWireframeBox(1.25, 0.2, 1.05, '#38bdf8', 0.72, 0.16)
    cushion.position.set(0.1, 0.49, i * 1.08)
    sofa.add(cushion)
  }

  // Backrest
  const sofaBack = createWireframeBox(0.32, 0.85, 3.6, '#38bdf8', 0.88, 0.25)
  sofaBack.position.set(-0.62, 0.78, 0)
  sofa.add(sofaBack)

  // Armrests
  for (const side of [-1, 1]) {
    const arm = createWireframeBox(1.55, 0.56, 0.24, '#38bdf8', 0.85, 0.22)
    arm.position.set(0, 0.55, side * 1.72)
    sofa.add(arm)
  }

  // Sofa feet
  for (const lx of [-0.65, 0.65]) {
    for (const lz of [-1.65, 1.65]) {
      const leg = createWireframeBox(0.08, 0.08, 0.08, '#38bdf8', 0.7, 0)
      leg.position.set(lx, 0.04, lz)
      sofa.add(leg)
    }
  }
  root.add(sofa)

  // Low Coffee Table
  const coffeeTable = new THREE.Group()
  coffeeTable.position.set(-2.75, 0, 0.7)
  const ctTop = createWireframeBox(1.05, 0.08, 1.9, '#38bdf8', 0.88, 0.22)
  ctTop.position.set(0, 0.52, 0)
  coffeeTable.add(ctTop)
  for (const lx of [-0.44, 0.44]) {
    for (const lz of [-0.82, 0.82]) {
      const leg = createWireframeBox(0.06, 0.48, 0.06, '#38bdf8', 0.7, 0.1)
      leg.position.set(lx, 0.24, lz)
      coffeeTable.add(leg)
    }
  }
  root.add(coffeeTable)

  // -------------------------------------------------------------------------
  // 3. Back-Right Wall: Tall Wireframe Bookshelf
  // -------------------------------------------------------------------------
  const shelf = new THREE.Group()
  shelf.position.set(4.5, 0, -4.35)
  const shelfFrame = createWireframeBox(2.7, 3.7, 0.75, '#38bdf8', 0.88, 0.14)
  shelfFrame.position.set(0, 1.85, 0)
  shelf.add(shelfFrame)

  // 5 horizontal shelf boards & procedural wireframe books
  const shelfHeights = [0.45, 1.15, 1.85, 2.55, 3.25]
  shelfHeights.forEach((sy, sIdx) => {
    const board = createWireframeBox(2.64, 0.05, 0.7, '#38bdf8', 0.75, 0.18)
    board.position.set(0, sy, 0)
    shelf.add(board)

    // Books cluster on each shelf
    const bookCount = 4 + (sIdx % 3)
    for (let b = 0; b < bookCount; b += 1) {
      const bw = 0.12 + ((b + sIdx) % 2) * 0.05
      const bh = 0.34 + ((b * 3 + sIdx) % 4) * 0.06
      const book = createWireframeBox(bw, bh, 0.44, '#0ea5e9', 0.62, 0.14)
      book.position.set(-1.05 + b * 0.26 + (sIdx % 2) * 0.2, sy + bh / 2 + 0.03, 0.04)
      shelf.add(book)
    }
  })
  root.add(shelf)

  // -------------------------------------------------------------------------
  // 4. Right Zone: Dining / Work Table + Chairs + Open Wireframe Laptop (Receiver)
  // -------------------------------------------------------------------------
  const workZone = new THREE.Group()
  workZone.position.set(3.9, 0, 1.5)

  // Table top & legs
  const deskTop = createWireframeBox(2.3, 0.09, 1.55, '#38bdf8', 0.9, 0.22)
  deskTop.position.set(0, 1.02, 0)
  workZone.add(deskTop)

  for (const lx of [-1.02, 1.02]) {
    for (const lz of [-0.65, 0.65]) {
      const leg = createWireframeBox(0.08, 0.98, 0.08, '#38bdf8', 0.75, 0.1)
      leg.position.set(lx, 0.49, lz)
      workZone.add(leg)
    }
  }

  // Two wireframe chairs
  const chairSpecs = [
    { x: 0.45, z: 1.15, rotY: Math.PI },
    { x: -1.45, z: -0.1, rotY: Math.PI / 2 },
  ]
  chairSpecs.forEach(({ x, z, rotY }) => {
    const chair = new THREE.Group()
    chair.position.set(x, 0, z)
    chair.rotation.y = rotY
    const seat = createWireframeBox(0.62, 0.07, 0.6, '#38bdf8', 0.78, 0.16)
    seat.position.set(0, 0.56, 0)
    chair.add(seat)
    const back = createWireframeBox(0.62, 0.64, 0.07, '#38bdf8', 0.78, 0.16)
    back.position.set(0, 0.9, -0.26)
    chair.add(back)
    for (const cx of [-0.26, 0.26]) {
      for (const cz of [-0.25, 0.25]) {
        const cleg = createWireframeBox(0.05, 0.54, 0.05, '#38bdf8', 0.65, 0)
        cleg.position.set(cx, 0.27, cz)
        chair.add(cleg)
      }
    }
    workZone.add(chair)
  })
  root.add(workZone)

  // Open Wireframe Laptop on Table (Receiver Node at LAPTOP_POS)
  const laptop = new THREE.Group()
  laptop.position.set(LAPTOP_POS.x, 1.07, LAPTOP_POS.z)
  laptop.rotation.y = -0.58 // facing toward router/center

  const laptopBase = createWireframeBox(0.64, 0.035, 0.44, '#00f5d4', 0.95, 0.3)
  laptopBase.position.set(0, 0.02, 0)
  laptop.add(laptopBase)

  const laptopScreenPivot = new THREE.Group()
  laptopScreenPivot.position.set(0, 0.035, -0.21)
  laptopScreenPivot.rotation.x = -0.34
  const laptopScreen = createWireframeBox(0.64, 0.42, 0.025, '#00f5d4', 0.98, 0.25)
  laptopScreen.position.set(0, 0.21, 0)
  laptopScreenPivot.add(laptopScreen)
  laptop.add(laptopScreenPivot)

  // Receiver glowing node & pulsing halo ring
  const rxOrbGeo = new THREE.OctahedronGeometry(0.11, 0)
  const rxOrbMat = new THREE.MeshBasicMaterial({
    color: '#00f5d4',
    transparent: true,
    opacity: 0.95,
  })
  const rxOrb = new THREE.Mesh(rxOrbGeo, rxOrbMat)
  rxOrb.position.set(0, 0.34, 0.02)
  laptop.add(rxOrb)

  const rxHaloGeo = new THREE.RingGeometry(0.24, 0.30, 32)
  rxHaloGeo.rotateX(-Math.PI / 2)
  const rxHaloMat = new THREE.MeshBasicMaterial({
    color: '#00f5d4',
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const rxHalo = new THREE.Mesh(rxHaloGeo, rxHaloMat)
  rxHalo.position.set(0, 0.045, 0.04)
  laptop.add(rxHalo)
  root.add(laptop)

  // -------------------------------------------------------------------------
  // 5. Back-Center Wall: Glowing 3D Wi-Fi Router (SPPL29) + Wave Shells
  // -------------------------------------------------------------------------
  const routerStand = new THREE.Group()
  routerStand.position.set(ROUTER_POS.x, 0, ROUTER_POS.z)

  // Console pedestal stand
  const standTop = createWireframeBox(1.35, 0.07, 0.7, '#38bdf8', 0.85, 0.2)
  standTop.position.set(0, 1.15, 0)
  routerStand.add(standTop)
  for (const sx of [-0.58, 0.58]) {
    for (const sz of [-0.26, 0.26]) {
      const sleg = createWireframeBox(0.06, 1.12, 0.06, '#38bdf8', 0.72, 0.1)
      sleg.position.set(sx, 0.56, sz)
      routerStand.add(sleg)
    }
  }

  // Router body
  const routerBody = createWireframeBox(0.86, 0.14, 0.42, '#00f5d4', 0.98, 0.35)
  routerBody.position.set(0, 1.26, 0)
  routerStand.add(routerBody)

  // 3 Dipole Antennas
  for (const ax of [-0.30, 0, 0.30]) {
    const ant = createWireframeCylinder(0.018, 0.025, 0.42, 8, '#00f5d4', 0.95)
    ant.position.set(ax, 1.52, -0.14)
    routerStand.add(ant)
  }

  // Central RF Emitter Core
  const txCoreGeo = new THREE.SphereGeometry(0.11, 14, 14)
  const txCoreMat = new THREE.MeshBasicMaterial({
    color: '#00f5d4',
    transparent: true,
    opacity: 0.95,
  })
  const txCore = new THREE.Mesh(txCoreGeo, txCoreMat)
  txCore.position.set(0, 1.48, 0)
  routerStand.add(txCore)

  // Concentric Spherical RF Wave Rings radiating from Router
  const routerWaves = []
  const waveRingGeo = new THREE.TorusGeometry(1.0, 0.018, 10, 48)
  for (let i = 0; i < 4; i += 1) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#00f5d4',
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const ring = new THREE.Mesh(waveRingGeo, mat)
    ring.position.set(0, 1.48, 0)
    // Tilt each spherical wave ring at a distinct orbital angle
    ring.rotation.x = i % 2 === 0 ? Math.PI * 0.42 : -Math.PI * 0.25
    ring.rotation.y = (i * Math.PI) / 4
    routerStand.add(ring)
    routerWaves.push({ mesh: ring, mat, phaseOffset: i / 4 })
  }

  root.add(routerStand)

  return {
    group: root,
    rxOrb,
    rxOrbMat,
    rxHalo,
    rxHaloMat,
    txCore,
    txCoreMat,
    routerWaves,
  }
}
