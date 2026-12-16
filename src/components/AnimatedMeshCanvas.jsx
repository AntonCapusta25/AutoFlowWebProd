import { useEffect, useRef } from 'react'

/**
 * Shared animated undulating wireframe mesh canvas with mouse-hover glow.
 */
export default function AnimatedMeshCanvas({ style = {} }) {
  const meshCanvasRef = useRef(null)

  useEffect(() => {
    const canvas = meshCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const section = canvas.parentElement

    let rafId
    let width = 0
    let height = 0

    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, strength: 0, targetStrength: 0 }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = section ? section.clientWidth : window.innerWidth
      height = section ? section.clientHeight : window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMouseMove = (e) => {
      if (!section) return
      const rect = section.getBoundingClientRect()
      mouse.tx = e.clientX - rect.left
      mouse.ty = e.clientY - rect.top
      if (mouse.x < -1000) {
        mouse.x = mouse.tx
        mouse.y = mouse.ty
      }
      mouse.targetStrength = 1
    }

    const onMouseLeave = () => {
      mouse.targetStrength = 0
    }

    resize()
    window.addEventListener('resize', resize)
    if (section) {
      section.addEventListener('mousemove', onMouseMove)
      section.addEventListener('mouseleave', onMouseLeave)
    }

    const draw = (now) => {
      const t = now * 0.0006
      mouse.x += (mouse.tx - mouse.x) * 0.14
      mouse.y += (mouse.ty - mouse.y) * 0.14
      mouse.strength += (mouse.targetStrength - mouse.strength) * 0.1

      ctx.clearRect(0, 0, width, height)

      const cellSize = 48
      const padX = cellSize * 2
      const padY = cellSize * 2
      const cols = Math.max(12, Math.ceil((width + padX * 2) / cellSize) + 1)
      const rows = Math.max(10, Math.ceil((height + padY * 2) / cellSize) + 1)
      const stepX = (width + padX * 2) / (cols - 1)
      const stepY = (height + padY * 2) / (rows - 1)
      const sigma = 175
      const twoSigmaSq = 2 * sigma * sigma

      const pts = []
      for (let r = 0; r < rows; r++) {
        const rowPts = []
        for (let c = 0; c < cols; c++) {
          const baseX = -padX + c * stepX
          const baseY = -padY + r * stepY
          const wave1 = Math.sin(c * 0.24 + t) * Math.cos(r * 0.22 - t * 0.7)
          const wave2 = Math.sin((c + r) * 0.16 - t * 0.85)
          let dispX = wave1 * 10 + wave2 * 6
          let dispY = Math.cos(c * 0.2 - t * 0.6) * 12 + wave2 * 10

          if (mouse.strength > 0.01) {
            const dx = baseX - mouse.x
            const dy = baseY - mouse.y
            const distSq = dx * dx + dy * dy
            const falloff = Math.exp(-distSq / twoSigmaSq) * mouse.strength
            const dist = Math.sqrt(distSq) || 1
            const push = falloff * 24
            dispX += (dx / dist) * push
            dispY += (dy / dist) * push - falloff * 14
          }

          rowPts.push({ x: baseX + dispX, y: baseY + dispY })
        }
        pts.push(rowPts)
      }

      ctx.lineWidth = 1.15
      let rowStroke = 'rgba(255, 255, 255, 0.14)'
      let colStroke = 'rgba(209, 187, 251, 0.12)'

      if (mouse.strength > 0.01) {
        const s = mouse.strength
        const rowGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240)
        rowGrad.addColorStop(0, `rgba(255, 255, 255, ${(0.14 + 0.52 * s).toFixed(3)})`)
        rowGrad.addColorStop(0.5, `rgba(226, 222, 238, ${(0.14 + 0.22 * s).toFixed(3)})`)
        rowGrad.addColorStop(1, 'rgba(255, 255, 255, 0.14)')
        rowStroke = rowGrad

        const colGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240)
        colGrad.addColorStop(0, `rgba(240, 235, 250, ${(0.12 + 0.48 * s).toFixed(3)})`)
        colGrad.addColorStop(0.5, `rgba(209, 187, 251, ${(0.12 + 0.16 * s).toFixed(3)})`)
        colGrad.addColorStop(1, 'rgba(255, 255, 255, 0.12)')
        colStroke = colGrad
      }

      ctx.strokeStyle = rowStroke
      for (let r = 0; r < rows; r++) {
        ctx.beginPath()
        ctx.moveTo(pts[r][0].x, pts[r][0].y)
        for (let c = 1; c < cols - 1; c++) {
          const xc = (pts[r][c].x + pts[r][c + 1].x) * 0.5
          const yc = (pts[r][c].y + pts[r][c + 1].y) * 0.5
          ctx.quadraticCurveTo(pts[r][c].x, pts[r][c].y, xc, yc)
        }
        ctx.lineTo(pts[r][cols - 1].x, pts[r][cols - 1].y)
        ctx.stroke()
      }

      ctx.strokeStyle = colStroke
      for (let c = 0; c < cols; c++) {
        ctx.beginPath()
        ctx.moveTo(pts[0][c].x, pts[0][c].y)
        for (let r = 1; r < rows - 1; r++) {
          const xc = (pts[r][c].x + pts[r + 1][c].x) * 0.5
          const yc = (pts[r][c].y + pts[r + 1][c].y) * 0.5
          ctx.quadraticCurveTo(pts[r][c].x, pts[r][c].y, xc, yc)
        }
        ctx.lineTo(pts[rows - 1][c].x, pts[rows - 1][c].y)
        ctx.stroke()
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      if (section) {
        section.removeEventListener('mousemove', onMouseMove)
        section.removeEventListener('mouseleave', onMouseLeave)
      }
    }
  }, [])

  return (
    <canvas
      ref={meshCanvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        maskImage: 'radial-gradient(ellipse 90% 85% at 50% 45%, #000 35%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at 50% 45%, #000 35%, transparent 100%)',
        ...style,
      }}
    />
  )
}
