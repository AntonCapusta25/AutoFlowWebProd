import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ExpertiseThreeCanvas({ activeIdx }) {
  const mountRef = useRef(null)
  const activeIdxRef = useRef(activeIdx)

  useEffect(() => {
    activeIdxRef.current = activeIdx
  }, [activeIdx])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 520
    const height = container.clientHeight || 440

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100)
    camera.position.set(0, 0.4, 6.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    // Soft studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85)
    scene.add(ambient)
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35)
    keyLight.position.set(4, 6, 5)
    scene.add(keyLight)
    const rimLight = new THREE.PointLight(0x7c3aed, 2.2, 18)
    rimLight.position.set(-3, -2, 3)
    scene.add(rimLight)

    const matDark = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.25, metalness: 0.65 })
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.1 })
    const matViolet = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.3,
    })
    const matWire = new THREE.MeshBasicMaterial({ color: 0x6d28d9, wireframe: true, transparent: true, opacity: 0.35 })

    // Create 5 distinct 3D groups
    const groups = [new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group(), new THREE.Group()]
    groups.forEach((g) => scene.add(g))

    // ── 0: AI Systems (Neural core + orbiting rings & nodes) ──
    const aiCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), matViolet)
    const aiShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.18, 1), matWire)
    const aiRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.025, 12, 64), matDark)
    aiRing1.rotation.x = Math.PI * 0.35
    const aiRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.02, 12, 64), matViolet)
    aiRing2.rotation.y = Math.PI * 0.3
    const aiSat = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), matWhite)
    groups[0].add(aiCore, aiShell, aiRing1, aiRing2, aiSat)

    // ── 1: Business Software (3D isometric analytics bars) ──
    const bars = []
    const barCount = 7
    for (let i = 0; i < barCount; i++) {
      const h = 0.7 + i * 0.28
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, h, 0.38),
        i === barCount - 1 ? matViolet : i % 2 === 0 ? matWhite : matDark
      )
      bar.position.set((i - (barCount - 1) / 2) * 0.62, -1.0 + h / 2, 0)
      bar.userData.baseH = h
      bar.userData.idx = i
      bars.push(bar)
      groups[1].add(bar)
    }
    groups[1].rotation.x = 0.22
    groups[1].rotation.y = -0.35

    // ── 2: Workflow Automation (4 stages + glowing traveling packet) ──
    const wfNodes = []
    for (let i = 0; i < 4; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.28), matWhite.clone())
      box.position.set((i - 1.5) * 1.25, 0, 0)
      wfNodes.push(box)
      groups[2].add(box)
    }
    const wfRail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.8, 12), matDark)
    wfRail.rotation.z = Math.PI / 2
    const wfPacket = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 20), matViolet)
    groups[2].add(wfRail, wfPacket)

    // ── 3: Data & Integrations (Webhook hub fanning to 3 nodes) ──
    const hub = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), matDark)
    hub.position.set(0, 1.0, 0)
    groups[3].add(hub)
    const targets = []
    const pulses = []
    for (let i = 0; i < 3; i++) {
      const tx = (i - 1) * 1.6
      const target = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.55, 0.35), matWhite)
      target.position.set(tx, -0.9, 0)
      targets.push(target)
      groups[3].add(target)

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0, 0.7, 0),
        new THREE.Vector3(tx * 0.55, 0.1, 0.25),
        new THREE.Vector3(tx, -0.65, 0)
      )
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.022, 8, false), matWire)
      groups[3].add(tube)

      const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), matViolet)
      pulse.userData.curve = curve
      pulse.userData.offset = i * 0.33
      pulses.push(pulse)
      groups[3].add(pulse)
    }

    // ── 4: Custom Applications (Stacked 3D platform layers) ──
    const layers = []
    for (let i = 0; i < 3; i++) {
      const plane = new THREE.Mesh(
        new THREE.BoxGeometry(2.5 - i * 0.25, 0.16, 1.65 - i * 0.18),
        i === 1 ? matViolet : i === 0 ? matDark : matWhite
      )
      plane.position.y = (i - 1) * 0.72
      layers.push(plane)
      groups[4].add(plane)
    }
    groups[4].rotation.x = 0.38
    groups[4].rotation.y = -0.35

    // Smooth pointer parallax
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onPointerLeave = () => {
      mouse.tx = 0
      mouse.ty = 0
    }
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerleave', onPointerLeave)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 520
      const h = container.clientHeight || 440
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let rafId
    const clock = new THREE.Clock()

    const animate = () => {
      const t = clock.getElapsedTime()
      const curIdx = activeIdxRef.current

      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08

      groups.forEach((g, idx) => {
        const isCurrent = idx === curIdx
        g.visible = isCurrent || g.scale.x > 0.02
        const targetScale = isCurrent ? 1 : 0.001
        g.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14)
        g.rotation.y += (mouse.x * 0.35 - (g.rotation.y - (idx === 1 || idx === 4 ? -0.35 : 0))) * 0.05
        g.rotation.x += (-mouse.y * 0.22 - (g.rotation.x - (idx === 1 ? 0.22 : idx === 4 ? 0.38 : 0))) * 0.05
      })

      // Animate scene 0: AI Systems
      aiCore.rotation.y = t * 0.55
      aiCore.rotation.x = t * 0.3
      aiShell.rotation.y = -t * 0.35
      aiRing1.rotation.z = t * 0.45
      aiRing2.rotation.x = t * 0.35
      aiSat.position.set(Math.cos(t * 1.4) * 1.75, Math.sin(t * 1.4) * 0.9, Math.sin(t * 1.4) * 1.1)

      // Animate scene 1: Business Software bars
      bars.forEach((bar) => {
        const wave = 1 + Math.sin(t * 2.2 - bar.userData.idx * 0.55) * 0.16
        bar.scale.y = wave
        bar.position.y = -1.0 + (bar.userData.baseH * wave) / 2
      })

      // Animate scene 2: Workflow packet
      const progress = (Math.sin(t * 1.35) + 1) * 0.5 // 0..1 smooth back & forth
      wfPacket.position.x = -1.875 + progress * 3.75
      wfPacket.position.z = 0.28
      wfNodes.forEach((n, idx) => {
        const dist = Math.abs(wfPacket.position.x - n.position.x)
        const active = Math.max(0, 1 - dist / 0.7)
        n.scale.setScalar(1 + active * 0.14)
        n.material.color.setHex(active > 0.45 ? 0x141418 : 0xffffff)
      })

      // Animate scene 3: Integrations hub & curve pulses
      hub.rotation.y = t * 0.8
      hub.rotation.z = Math.sin(t) * 0.2
      pulses.forEach((p) => {
        const u = (t * 0.55 + p.userData.offset) % 1
        p.position.copy(p.userData.curve.getPointAt(u))
      })

      // Animate scene 4: Custom App layers
      layers.forEach((layer, i) => {
        layer.position.y = (i - 1) * 0.72 + Math.sin(t * 1.6 + i * 0.8) * 0.08
      })

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '360px',
        position: 'relative',
      }}
    />
  )
}
