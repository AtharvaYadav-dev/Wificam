import * as THREE from 'three'

const FRESNEL_VERT = `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

const FRESNEL_FRAG = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uPower;

  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    float ndotv = abs(dot(normalize(vNormalWorld), normalize(vViewDir)));
    float rim = pow(clamp(1.0 - ndotv, 0.0, 1.0), uPower);
    float core = 0.08;
    float alpha = (core + rim * 0.92) * uOpacity;
    gl_FragColor = vec4(uColor * (0.55 + rim * 1.35), clamp(alpha, 0.0, 1.0));
  }
`

function addBodyPart(parent, geometry, fresnelMat, wireMat, position, rotation) {
  const holder = new THREE.Group()
  if (position) holder.position.set(position[0], position[1], position[2])
  if (rotation) holder.rotation.set(rotation[0], rotation[1], rotation[2])

  const mesh = new THREE.Mesh(geometry, fresnelMat)
  holder.add(mesh)

  const wireGeo = new THREE.WireframeGeometry(geometry)
  const wire = new THREE.LineSegments(wireGeo, wireMat)
  holder.add(wire)

  parent.add(holder)
  return holder
}

/**
 * Create a DensePose-inspired 3D Fresnel + Wireframe Human Silhouette Digital Twin.
 */
export function createHumanTwin() {
  const root = new THREE.Group()
  root.position.set(1.1, 0, -1.2)

  const fresnelMat = new THREE.ShaderMaterial({
    vertexShader: FRESNEL_VERT,
    fragmentShader: FRESNEL_FRAG,
    uniforms: {
      uColor: { value: new THREE.Color('#38bdf8') },
      uOpacity: { value: 0.16 },
      uPower: { value: 1.85 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  })

  const wireMat = new THREE.LineBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.2,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })

  // Pelvis / Hip Root (~0.94m above floor)
  const pelvisPivot = new THREE.Group()
  pelvisPivot.position.set(0, 0.94, 0)
  root.add(pelvisPivot)

  // Pelvis block
  const pelvisGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.18, 10)
  addBodyPart(pelvisPivot, pelvisGeo, fresnelMat, wireMat, [0, 0, 0])

  // Torso / Ribcage
  const torsoPivot = new THREE.Group()
  torsoPivot.position.set(0, 0.1, 0)
  pelvisPivot.add(torsoPivot)

  const torsoGeo = new THREE.CylinderGeometry(0.22, 0.15, 0.48, 10, 2)
  addBodyPart(torsoPivot, torsoGeo, fresnelMat, wireMat, [0, 0.24, 0])

  // Shoulders collar
  const shoulderGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.46, 8)
  shoulderGeo.rotateZ(Math.PI / 2)
  addBodyPart(torsoPivot, shoulderGeo, fresnelMat, wireMat, [0, 0.45, 0])

  // Neck & Head
  const headPivot = new THREE.Group()
  headPivot.position.set(0, 0.50, 0)
  torsoPivot.add(headPivot)

  const neckGeo = new THREE.CylinderGeometry(0.055, 0.065, 0.11, 8)
  addBodyPart(headPivot, neckGeo, fresnelMat, wireMat, [0, 0.05, 0])

  const headGeo = new THREE.IcosahedronGeometry(0.135, 1)
  headGeo.scale(0.88, 1.12, 0.95)
  addBodyPart(headPivot, headGeo, fresnelMat, wireMat, [0, 0.21, 0.01])

  // Arms (Left & Right)
  const createArm = (side) => {
    const shoulder = new THREE.Group()
    shoulder.position.set(side * 0.26, 0.44, 0)
    torsoPivot.add(shoulder)

    const upperGeo = new THREE.CapsuleGeometry(0.052, 0.24, 4, 8)
    addBodyPart(shoulder, upperGeo, fresnelMat, wireMat, [0, -0.15, 0])

    const elbow = new THREE.Group()
    elbow.position.set(0, -0.30, 0)
    shoulder.add(elbow)

    const foreGeo = new THREE.CapsuleGeometry(0.044, 0.23, 4, 8)
    addBodyPart(elbow, foreGeo, fresnelMat, wireMat, [0, -0.14, 0])

    return { shoulder, elbow }
  }

  const leftArm = createArm(-1)
  const rightArm = createArm(1)

  // Legs (Left & Right)
  const createLeg = (side) => {
    const hip = new THREE.Group()
    hip.position.set(side * 0.11, -0.05, 0)
    pelvisPivot.add(hip)

    const thighGeo = new THREE.CapsuleGeometry(0.072, 0.34, 4, 8)
    addBodyPart(hip, thighGeo, fresnelMat, wireMat, [0, -0.21, 0])

    const knee = new THREE.Group()
    knee.position.set(0, -0.43, 0)
    hip.add(knee)

    const shinGeo = new THREE.CapsuleGeometry(0.055, 0.36, 4, 8)
    addBodyPart(knee, shinGeo, fresnelMat, wireMat, [0, -0.22, 0])

    const footGeo = new THREE.BoxGeometry(0.09, 0.06, 0.20)
    addBodyPart(knee, footGeo, fresnelMat, wireMat, [0, -0.43, 0.05])

    return { hip, knee }
  }

  const leftLeg = createLeg(-1)
  const rightLeg = createLeg(1)

  // Expanding Floor Ground Sonar Ring Group centered under human
  const groundHaloGeo = new THREE.RingGeometry(0.32, 0.39, 36)
  groundHaloGeo.rotateX(-Math.PI / 2)
  const groundHaloMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  const groundHalo = new THREE.Mesh(groundHaloGeo, groundHaloMat)
  groundHalo.position.set(0, 0.025, 0)
  root.add(groundHalo)

  // Animation & motion state
  let walkPhase = 0
  let driftPhase = 0.6
  let smoothActivity = 0
  const torsoWorldPos = new THREE.Vector3(1.1, 1.15, -1.2)
  const colorCyan = new THREE.Color('#38bdf8')
  const colorCrimson = new THREE.Color('#ff2a6d')
  const blendedColor = new THREE.Color('#38bdf8')

  const update = (timeSec, dt, disturbancePct, thresholdPct, isMotionDetected) => {
    const targetActivity = isMotionDetected
      ? Math.min(1, 0.55 + Math.max(0, disturbancePct - thresholdPct * 0.5) / 65)
      : Math.min(0.22, (disturbancePct / Math.max(15, thresholdPct)) * 0.16)

    smoothActivity += (targetActivity - smoothActivity) * (1 - Math.exp(-5.5 * dt))

    // Spatial drift inside the central Router -> Laptop RF intersection zone
    const walkSpeed = isMotionDetected ? 0.52 + smoothActivity * 0.55 : 0.04
    driftPhase += dt * walkSpeed
    walkPhase += dt * (isMotionDetected ? 4.8 + smoothActivity * 2.8 : 0.9)

    // Smooth figure-8 patrol across center RF corridor
    const targetX = 0.45 + Math.sin(driftPhase) * 1.95
    const targetZ = -1.25 + Math.sin(driftPhase * 2.0) * 1.25

    const prevX = root.position.x
    const prevZ = root.position.z
    const posLerp = 1 - Math.exp(-(isMotionDetected ? 3.2 : 0.8) * dt)
    root.position.x += (targetX - root.position.x) * posLerp
    root.position.z += (targetZ - root.position.z) * posLerp

    // Face direction of movement smoothly
    const dx = root.position.x - prevX
    const dz = root.position.z - prevZ
    if (dx * dx + dz * dz > 1e-7 && isMotionDetected) {
      const targetYaw = Math.atan2(dx, dz)
      let diff = targetYaw - root.rotation.y
      while (diff > Math.PI) diff -= Math.PI * 2
      while (diff < -Math.PI) diff += Math.PI * 2
      root.rotation.y += diff * (1 - Math.exp(-7 * dt))
    }

    // Articulated walking stride & idle breathing
    const stride = isMotionDetected ? 0.46 * smoothActivity : 0.03
    const swing = Math.sin(walkPhase) * stride
    const bob = isMotionDetected ? Math.abs(Math.cos(walkPhase)) * 0.045 * smoothActivity : Math.sin(timeSec * 1.6) * 0.008

    pelvisPivot.position.y = 0.94 + bob
    torsoPivot.rotation.y = Math.sin(walkPhase) * 0.09 * smoothActivity
    torsoPivot.rotation.x = isMotionDetected ? 0.06 * smoothActivity : 0

    leftLeg.hip.rotation.x = swing
    rightLeg.hip.rotation.x = -swing
    leftLeg.knee.rotation.x = Math.max(0, -swing * 0.85)
    rightLeg.knee.rotation.x = Math.max(0, swing * 0.85)

    leftArm.shoulder.rotation.x = -swing * 0.82
    rightArm.shoulder.rotation.x = swing * 0.82
    leftArm.elbow.rotation.x = -0.22 - Math.max(0, swing * 0.45)
    rightArm.elbow.rotation.x = -0.22 - Math.max(0, -swing * 0.45)

    // Visibility & Fresnel rim glow intensity
    const colorMix = isMotionDetected ? Math.min(1, 0.35 + smoothActivity * 0.65) : 0.0
    blendedColor.copy(colorCyan).lerp(colorCrimson, colorMix)

    fresnelMat.uniforms.uColor.value.copy(blendedColor)
    // Static: faint ~0.15 ghost outline; Motion: bright 0.78..0.96 glow
    fresnelMat.uniforms.uOpacity.value = isMotionDetected
      ? 0.72 + smoothActivity * 0.25
      : 0.14 + smoothActivity * 0.18

    wireMat.color.copy(blendedColor)
    wireMat.opacity = isMotionDetected
      ? 0.62 + smoothActivity * 0.33
      : 0.15 + smoothActivity * 0.14

    groundHaloMat.color.copy(blendedColor)
    groundHaloMat.opacity = isMotionDetected ? 0.78 : 0.18
    groundHalo.scale.setScalar(1 + 0.12 * Math.sin(timeSec * 4.5))

    torsoWorldPos.set(root.position.x, 1.15, root.position.z)
    return torsoWorldPos
  }

  return {
    group: root,
    torsoWorldPos,
    update,
  }
}
