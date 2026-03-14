<template>
  <div ref="containerRef" class="gift-box-3d" aria-hidden="true" />
</template>

<script setup lang="ts">
defineOptions({ name: 'GiftBox3D' })

const containerRef = ref<HTMLDivElement | null>(null)

let scene: import('three').Scene
let camera: import('three').PerspectiveCamera
let renderer: import('three').WebGLRenderer
let animationId: number
let lidMesh: import('three').Mesh
let cloudGroup: import('three').Group
let confettiMeshes: import('three').Mesh[] = []
let clock: import('three').Clock
let lidOpenCurrent = 0

const BURST_DURATION = 2.2
const LOOP_DURATION = 8

const PASTELS = [
  '#ffd6e8', '#c5e3ff', '#fff4c5', '#d4f0d4', '#e8d5e0',
  '#ffb6c1', '#b8d4e3', '#d5e0e8', '#e0d5e8', '#d4f0e8',
  '#ff9ebb', '#c5a8d4', '#a8d4c5', '#d4b8e0',
]

onMounted(async () => {
  if (!containerRef.value) return

  const THREE = await import('three')

  const width = containerRef.value.offsetWidth
  const height = containerRef.value.offsetHeight

  scene = new THREE.Scene()
  scene.background = null

  // Вид сверху и спереди, как на референсе (смотрим на коробку сверху-спереди)
  camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
  camera.position.set(0, 2.4, 5)
  camera.lookAt(0, 0.35, 0)

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  containerRef.value.appendChild(renderer.domElement)

  clock = new THREE.Clock()

  // Lights
  const ambient = new THREE.AmbientLight(0xffffff, 0.7)
  scene.add(ambient)
  const dir = new THREE.DirectionalLight(0xffffff, 0.9)
  dir.position.set(3, 5, 4)
  dir.castShadow = true
  dir.shadow.mapSize.set(1024, 1024)
  scene.add(dir)
  const fill = new THREE.DirectionalLight(0xe8d5f0, 0.3)
  fill.position.set(-2, 2, 2)
  scene.add(fill)

  // Ground shadow
  const shadowMat = new THREE.ShadowMaterial({ opacity: 0.15 })
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 8),
    shadowMat
  )
  shadowPlane.rotation.x = -Math.PI / 2
  shadowPlane.position.y = -0.5
  shadowPlane.receiveShadow = true
  scene.add(shadowPlane)

  // Группа коробки: наклон для вида «сверху-спереди» (задняя часть чуть приподнята)
  const boxGroup = new THREE.Group()
  boxGroup.rotation.x = -0.28
  boxGroup.position.y = 0.1

  const boxGeom = new THREE.BoxGeometry(1.2, 0.9, 1.2)
  const boxMat = new THREE.MeshStandardMaterial({
    color: 0xb8d8e8,
    roughness: 0.35,
    metalness: 0.06,
  })
  const boxBase = new THREE.Mesh(boxGeom, boxMat)
  boxBase.position.y = 0.45
  boxBase.castShadow = true
  boxBase.receiveShadow = true
  boxGroup.add(boxBase)

  const lidGeom = new THREE.BoxGeometry(1.22, 0.25, 1.22)
  lidMesh = new THREE.Mesh(lidGeom, boxMat.clone())
  lidMesh.position.set(0, 0.9 + 0.125, 0)
  lidMesh.rotation.x = 0
  lidMesh.castShadow = true
  boxGroup.add(lidMesh)

  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xd4b8e0, roughness: 0.5 })
  const ribbonV = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.9, 0.02),
    ribbonMat
  )
  ribbonV.position.set(0, 0.45, 0.61)
  boxGroup.add(ribbonV)
  const ribbonH = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.15, 1.22),
    ribbonMat
  )
  ribbonH.position.set(0, 0.45, 0)
  boxGroup.add(ribbonH)

  const bowMat = new THREE.MeshStandardMaterial({ color: 0xd4b8e0, roughness: 0.4 })
  const bowL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.2, 0.15), bowMat)
  bowL.position.set(-0.2, 0.95, 0.62)
  bowL.rotation.z = 0.3
  boxGroup.add(bowL)
  const bowR = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.2, 0.15), bowMat)
  bowR.position.set(0.2, 0.95, 0.62)
  bowR.rotation.z = -0.3
  boxGroup.add(bowR)

  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#b8d8e8'
  ctx.fillRect(0, 0, 256, 128)
  ctx.fillStyle = '#a88bb8'
  ctx.font = 'bold 40px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('FOR YOU!', 128, 64)
  const textTex = new THREE.CanvasTexture(canvas)
  const frontMat = new THREE.MeshStandardMaterial({
    map: textTex,
    roughness: 0.4,
    metalness: 0.05,
  })
  const frontFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.0, 0.5),
    frontMat
  )
  frontFace.position.set(0, 0.45, 0.62)
  frontFace.rotation.y = 0
  boxGroup.add(frontFace)

  scene.add(boxGroup)

  // Cloud character — мягкий объём, как на референсе (руки в стороны, улыбка с язычком)
  const cloudMat = new THREE.MeshStandardMaterial({
    color: 0xfffef9,
    roughness: 0.85,
    metalness: 0,
  })
  cloudGroup = new THREE.Group()
  const cloudPositions = [
    [0, 0, 0], [0.25, 0.05, 0], [-0.2, 0.02, 0.15], [0.15, -0.05, 0.2],
    [-0.15, 0, -0.1], [0.22, 0.08, -0.1],
  ]
  const cloudRadii = [0.22, 0.2, 0.18, 0.16, 0.17, 0.15]
  cloudPositions.forEach((pos, i) => {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(cloudRadii[i], 16, 12),
      cloudMat
    )
    s.position.set(pos[0], pos[1], pos[2])
    s.castShadow = true
    cloudGroup.add(s)
  })
  const faceMat = new THREE.MeshBasicMaterial({ color: 0x333333 })
  const eyeGeom = new THREE.SphereGeometry(0.04, 8, 6)
  const eyeL = new THREE.Mesh(eyeGeom, faceMat)
  eyeL.position.set(-0.08, 0.02, 0.25)
  cloudGroup.add(eyeL)
  const eyeR = new THREE.Mesh(eyeGeom, faceMat)
  eyeR.position.set(0.08, 0.02, 0.25)
  cloudGroup.add(eyeR)
  const blushMat = new THREE.MeshBasicMaterial({ color: 0xffb6c1 })
  const blushGeom = new THREE.SphereGeometry(0.05, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2)
  const blushL = new THREE.Mesh(blushGeom, blushMat)
  blushL.position.set(-0.2, -0.02, 0.2)
  cloudGroup.add(blushL)
  const blushR = new THREE.Mesh(blushGeom, blushMat)
  blushR.position.set(0.2, -0.02, 0.2)
  cloudGroup.add(blushR)
  // Рот открытый с язычком
  const mouthMat = new THREE.MeshBasicMaterial({ color: 0x333333 })
  const mouthGeom = new THREE.SphereGeometry(0.035, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.5)
  const mouth = new THREE.Mesh(mouthGeom, mouthMat)
  mouth.position.set(0, -0.05, 0.24)
  mouth.rotation.x = 0.2
  cloudGroup.add(mouth)
  const tongueMat = new THREE.MeshBasicMaterial({ color: 0xff9eb5 })
  const tongue = new THREE.Mesh(
    new THREE.SphereGeometry(0.028, 8, 6),
    tongueMat
  )
  tongue.position.set(0, -0.08, 0.26)
  cloudGroup.add(tongue)
  // Руки в стороны (капсулы)
  const armMat = new THREE.MeshStandardMaterial({ color: 0xfffef9, roughness: 0.9 })
  const armGeom = new THREE.CylinderGeometry(0.04, 0.035, 0.2, 8)
  const armL = new THREE.Mesh(armGeom, armMat)
  armL.position.set(-0.32, 0.02, 0.05)
  armL.rotation.z = 0.4
  armL.rotation.y = -0.2
  cloudGroup.add(armL)
  const armR = new THREE.Mesh(armGeom, armMat)
  armR.position.set(0.32, 0.02, 0.05)
  armR.rotation.z = -0.4
  armR.rotation.y = 0.2
  cloudGroup.add(armR)
  // Шляпа-котелок
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xb89ac9, roughness: 0.45 })
  const hatCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.14, 0.2, 16),
    hatMat
  )
  hatCyl.position.set(0, 0.35, 0)
  cloudGroup.add(hatCyl)
  const hatTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.12, 0.06, 16),
    hatMat
  )
  hatTop.position.set(0, 0.46, 0)
  cloudGroup.add(hatTop)
  cloudGroup.position.set(0, 0.75, 0)
  cloudGroup.scale.setScalar(0)
  scene.add(cloudGroup)

  // Ease-out back for bouncy pop
  const easeOutBack = (x: number) => {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2
  }
  const easeOutCubic = (x: number) => 1 - (1 - x) ** 3

  // Hearts — start inside box, burst to final positions
  const heartGeom = new THREE.SphereGeometry(0.06, 8, 6)
  for (let i = 0; i < 12; i++) {
    const c = PASTELS[i % PASTELS.length]
    const mat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })
    const heart = new THREE.Mesh(heartGeom, mat)
    const endX = (Math.random() - 0.5) * 2
    const endY = 0.8 + Math.random() * 0.6
    const endZ = (Math.random() - 0.5) * 2
    heart.userData = {
      startX: 0, startY: 0.6, startZ: 0,
      endX, endY, endZ,
      speed: 0.3 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      burstDelay: Math.random() * 0.4,
    }
    heart.position.set(0, 0.6, 0)
    heart.scale.setScalar(0)
    confettiMeshes.push(heart)
    scene.add(heart)
  }

  // Stars
  const starGeom = new THREE.OctahedronGeometry(0.06, 0)
  for (let i = 0; i < 10; i++) {
    const c = PASTELS[(i + 5) % PASTELS.length]
    const mat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })
    const star = new THREE.Mesh(starGeom, mat)
    const endX = (Math.random() - 0.5) * 2.2
    const endY = 0.7 + Math.random() * 0.8
    const endZ = (Math.random() - 0.5) * 2.2
    star.userData = {
      startX: 0, startY: 0.6, startZ: 0,
      endX, endY, endZ,
      speed: 0.25 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      burstDelay: 0.15 + Math.random() * 0.45,
    }
    star.position.set(0, 0.6, 0)
    star.scale.setScalar(0)
    confettiMeshes.push(star)
    scene.add(star)
  }

  // Confetti strips
  const stripGeom = new THREE.BoxGeometry(0.04, 0.15, 0.005)
  for (let i = 0; i < 25; i++) {
    const c = PASTELS[i % PASTELS.length]
    const mat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.7 })
    const strip = new THREE.Mesh(stripGeom, mat)
    const endX = (Math.random() - 0.5) * 2.5
    const endY = 0.6 + Math.random() * 1
    const endZ = (Math.random() - 0.5) * 2.5
    strip.userData = {
      startX: 0, startY: 0.6, startZ: 0,
      endX, endY, endZ,
      speed: 0.2 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 2,
      burstDelay: 0.2 + Math.random() * 0.5,
    }
    strip.rotation.z = Math.random() * Math.PI * 2
    strip.position.set(0, 0.6, 0)
    strip.scale.setScalar(0)
    confettiMeshes.push(strip)
    scene.add(strip)
  }

  function animate() {
    animationId = requestAnimationFrame(animate)
    const dt = clock.getDelta()
    const rawT = clock.getElapsedTime()
    const t = rawT % LOOP_DURATION
    const inBurst = t < BURST_DURATION

    if (inBurst) {
      const lidProgress = Math.min(1, t / 0.7)
      lidOpenCurrent = easeOutBack(lidProgress)
      lidMesh.rotation.x = -lidOpenCurrent * Math.PI * 0.5
      lidMesh.position.x = -lidOpenCurrent * 0.35
      lidMesh.position.y = 0.9 + 0.125 + lidOpenCurrent * 0.2

      const cloudProgress = Math.max(0, (t - 0.25) / 1.0)
      const cloudP = easeOutBack(Math.min(1, cloudProgress))
      if (cloudGroup) {
        cloudGroup.position.y = 0.75 + cloudP * 0.75
        cloudGroup.scale.setScalar(cloudP * 0.9)
        cloudGroup.rotation.y = cloudP * 0.5
      }

      confettiMeshes.forEach((mesh) => {
        const d = mesh.userData as {
          startX: number
          startY: number
          startZ: number
          endX: number
          endY: number
          endZ: number
          burstDelay: number
          speed: number
          phase: number
          rotSpeed?: number
        }
        const burstStart = d.burstDelay
        const burstLen = 1.2
        const progress = Math.max(0, (t - burstStart) / burstLen)
        const p = easeOutCubic(Math.min(1, progress))
        mesh.position.x = d.startX + (d.endX - d.startX) * p
        mesh.position.y = d.startY + (d.endY - d.startY) * p
        mesh.position.z = d.startZ + (d.endZ - d.startZ) * p
        mesh.scale.setScalar(p)
        if (d.rotSpeed) mesh.rotation.z = p * Math.PI * 2
      })
    } else {
      lidOpenCurrent = 1
      lidMesh.rotation.x = -Math.PI * 0.5
      lidMesh.position.x = -0.35
      lidMesh.position.y = 0.9 + 0.125 + 0.2

      if (cloudGroup) {
        cloudGroup.position.y = 1.5 + Math.sin(rawT * 1.2) * 0.06
        cloudGroup.scale.setScalar(0.9)
        cloudGroup.rotation.y = rawT * 0.15
      }

      const idleT = rawT
      confettiMeshes.forEach((mesh) => {
        const d = mesh.userData as {
          endX: number
          endY: number
          endZ: number
          speed: number
          phase: number
          rotSpeed?: number
        }
        mesh.position.x = d.endX + Math.sin(idleT * 0.5 + d.phase * 0.7) * 0.05
        mesh.position.y = d.endY + Math.sin(idleT * d.speed + d.phase) * 0.08
        mesh.position.z = d.endZ + Math.cos(idleT * 0.6 + d.phase * 0.5) * 0.05
        mesh.scale.setScalar(1)
        mesh.rotation.y += 0.01
        if (d.rotSpeed) mesh.rotation.z += d.rotSpeed * 0.01
      })
    }

    renderer.render(scene, camera)
  }

  animate()

  function onResize() {
    if (!containerRef.value || !camera || !renderer) return
    const w = containerRef.value.offsetWidth
    const h = containerRef.value.offsetHeight
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  }

  window.addEventListener('resize', onResize)

  onUnmounted(() => {
    window.removeEventListener('resize', onResize)
    if (typeof animationId === 'number') cancelAnimationFrame(animationId)
    if (renderer?.domElement && containerRef.value?.contains(renderer.domElement)) {
      containerRef.value.removeChild(renderer.domElement)
    }
    renderer?.dispose()
  })
})
</script>

<style lang="scss" scoped>
.gift-box-3d {
  width: 100%;
  max-width: 320px;
  aspect-ratio: 220 / 240;
  max-height: 320px;
  border-radius: 12px;
  overflow: hidden;
  background: transparent;
}
</style>
