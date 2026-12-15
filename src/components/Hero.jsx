import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PARTNER_AND_TECH_LOGOS = [
  { name: 'Homemade', src: '/images/logos/homemade_new.webp' },
  { name: 'Oceanlove', src: '/images/logos/oceanlove_new.webp' },
  { name: 'Gemini', src: '/images/logos/gemini_new.webp' },
  { name: 'Google AI Studio', src: '/images/logos/google_ai_studio_new.webp' },
  { name: 'Google Cloud', src: '/images/logos/gcloud_new.webp' },
  { name: 'Anthropic', src: '/images/logos/anthropic_new.webp' },
  { name: 'Claude', src: '/images/logos/flower_new.webp' },
  { name: 'ChatGPT', src: '/images/logos/chatgpt_icon_new.webp' },
  { name: 'Mistral', src: '/images/logos/mistral_new.webp' },
  { name: 'Llama', src: '/images/logos/llama_new.webp' },
  { name: 'Meta', src: '/images/logos/meta_new.webp' },
  { name: 'Recraft', src: '/images/logos/recraft_icon_new.webp' },
  { name: 'Vercel', src: '/images/logos/vercel_new.webp' },
  { name: 'Supabase', src: '/images/logos/supabase.webp' },
  { name: 'Stripe', src: '/images/logos/bars_new.webp' },
  { name: 'SendGrid', src: '/images/logos/sendgrid.webp' },
  { name: 'Gmail', src: '/images/logos/gmail_new.webp' },
  { name: 'Google Drive', src: '/images/logos/gdrive_new.webp' },
  { name: 'Google Meet', src: '/images/logos/gmeet_new.webp' },
  { name: 'Google Docs', src: '/images/logos/gdocs_new.webp' },
  { name: 'Google Sheets', src: '/images/logos/gsheets_new.webp' },
]

export default function Hero({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''
  const navigate = useNavigate()
  const trackRef = useRef(null)
  const pausedRef = useRef(false)
  const videoRef = useRef(null)
  const meshCanvasRef = useRef(null)
  const [isMuted, setIsMuted] = useState(true)

  // Animated 3D-wave + mouse-hover bulgy wireframe mesh background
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

      // Draw continuous smooth splines per row & column so ONLY the grid lines emit light near cursor (zero dots)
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

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.defaultMuted = true
    v.muted = true
    v.play().catch(() => {})
  }, [])

  const toggleAudio = () => {
    if (!videoRef.current) return
    const nextMuted = !videoRef.current.muted
    videoRef.current.muted = nextMuted
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {})
    }
    setIsMuted(nextMuted)
  }

  useEffect(() => {
    let rafId
    let offset = 0
    let lastTime = performance.now()
    const speedPxPerSec = 55

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      const el = trackRef.current
      if (el && !pausedRef.current) {
        const halfWidth = el.scrollWidth / 2
        if (halfWidth > 0) {
          offset = (offset + speedPxPerSec * dt) % halfWidth
          el.style.transform = `translate3d(-${offset}px, 0, 0)`
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking'))
  }

  const scrollToTestimonials = () => {
    const el = document.getElementById('testimonials')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`${prefix}/portfolio`)
    }
  }

  return (
    <>
      <style>{`
        .af-wf-hero {
          min-height: 100svh;
          background: radial-gradient(ellipse 75% 55% at 72% 28%, rgba(209, 187, 251, 0.04) 0%, rgba(5, 5, 5, 0) 65%), #050505;
          color: #ffffff;
          padding: clamp(84px, 9.5vh, 108px) clamp(16px, 3vw, 24px) 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .af-wf-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }
        .af-wf-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: clamp(24px, 3.8vw, 60px);
          align-items: center;
          padding: clamp(12px, 2.2vh, 40px) 0 clamp(16px, 2.8vh, 48px);
        }
        .af-wf-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, monospace;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.56);
          margin-bottom: 18px;
        }
        .af-wf-eyebrow-sq {
          width: 8px;
          height: 8px;
          border-radius: 2px;
          background: #d1bbfb;
          box-shadow: 0 0 10px rgba(209, 187, 251, 0.65);
          display: inline-block;
        }
        .af-wf-h1 {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: clamp(2.8rem, min(5.8vw, 9vh), 5.8rem);
          font-weight: 400;
          line-height: 0.96;
          letter-spacing: 0.02em;
          color: #ffffff;
          margin: 0 0 clamp(14px, 2vh, 24px);
        }
        .af-wf-highlight {
          background: #d1bbfb;
          color: #09090b;
          padding: 2px 14px 4px;
          border-radius: 6px;
          display: inline-block;
          line-height: 0.94;
        }
        .af-wf-sub {
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.95rem, min(1.18vw, 2.1vh), 1.22rem);
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.66);
          max-width: 500px;
          margin: 0 0 clamp(18px, 2.5vh, 30px);
        }
        .af-wf-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 10px;
        }
        .af-wf-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: clamp(12px, 1.5vh, 16px) clamp(20px, 2vw, 30px);
          border-radius: 999px;
          background: linear-gradient(135deg, #ffffff, #d1bbfb);
          color: #0b0b10;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.92rem, 1vw, 1rem);
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 30px -10px rgba(209, 187, 251, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .af-wf-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 40px -12px rgba(209, 187, 251, 0.7);
        }
        .af-wf-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: clamp(12px, 1.5vh, 16px) clamp(18px, 1.8vw, 24px);
          border-radius: 999px;
          background: transparent;
          color: #e2e8f0;
          font-family: 'Inter', sans-serif;
          font-size: clamp(0.92rem, 1vw, 1rem);
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.14);
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease;
        }
        .af-wf-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.28);
        }
        .af-wf-micro {
          font-family: 'Inter', sans-serif;
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.45);
          margin: 0 0 clamp(6px, 1.2vh, 22px);
        }
        .af-wf-proof {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px 10px 10px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          text-align: left;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .af-wf-proof:hover {
          border-color: rgba(209, 187, 251, 0.45);
          background: rgba(255, 255, 255, 0.06);
        }
        .af-wf-proof-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
          border: 1px solid rgba(255, 255, 255, 0.18);
        }
        .af-wf-proof-title {
          font-size: 13px;
          font-weight: 600;
          color: #ffffff;
          margin: 0 0 2px;
        }
        .af-wf-proof-sub {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.55);
          margin: 0;
        }

        /* Right: Dark Obsidian Operations Browser Mockup + Overlapping Agent Card */
        .af-wf-visual {
          position: relative;
          padding-bottom: 36px;
        }
        .af-wf-browser {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          box-shadow: 0 28px 70px rgba(0, 0, 0, 0.75);
          overflow: hidden;
        }
        .af-wf-browser-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
        }
        .af-wf-dots {
          display: flex;
          gap: 6px;
        }
        .af-wf-dots span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.16);
        }
        .af-wf-url {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.55);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 3px 12px;
          border-radius: 6px;
        }
        .af-wf-browser-body {
          display: grid;
          grid-template-columns: 44px 1fr;
          min-height: 320px;
        }
        .af-wf-sidebar {
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          padding: 14px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.015);
        }
        .af-wf-side-sq {
          width: 22px;
          height: 22px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.08);
        }
        .af-wf-side-sq.active {
          background: #d1bbfb;
        }
        .af-wf-main {
          padding: 18px 20px;
        }
        .af-wf-main-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .af-wf-main-title {
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
        }
        .af-wf-main-pill {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 3px 8px;
          border-radius: 6px;
        }
        .af-wf-kpis {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 16px;
        }
        .af-wf-kpi {
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 10px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.025);
        }
        .af-wf-kpi--accent {
          background: rgba(209, 187, 251, 0.12);
          border-color: rgba(209, 187, 251, 0.32);
        }
        .af-wf-kpi-label {
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.55);
          margin: 0 0 4px;
        }
        .af-wf-kpi-val {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 2px;
        }
        .af-wf-kpi-note {
          font-size: 10px;
          color: #4ade80;
          margin: 0;
        }
        .af-wf-rows {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .af-wf-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 9px 12px;
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: 8px;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.88);
          background: rgba(255, 255, 255, 0.015);
        }
        .af-wf-badge {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 10px;
          font-weight: 600;
          padding: 3px 7px;
          border-radius: 5px;
          background: rgba(34, 197, 94, 0.15);
          color: #4ade80;
        }
        .af-wf-badge--wait {
          background: rgba(209, 187, 251, 0.18);
          color: #e9ddff;
        }

        /* Overlapping Elevated Agent Card */
        .af-wf-agent-card {
          position: absolute;
          left: -24px;
          bottom: 0;
          width: min(335px, 92%);
          background: #111118;
          color: #ffffff;
          border: 1px solid rgba(209, 187, 251, 0.28);
          border-radius: 14px;
          padding: 16px 18px;
          box-shadow: 0 28px 60px rgba(0, 0, 0, 0.85);
          z-index: 3;
        }
        .af-wf-agent-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 10px;
          color: #ffffff;
        }
        .af-wf-agent-run {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.45);
          font-weight: 400;
        }
        .af-wf-agent-logs {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.82);
          margin-bottom: 14px;
        }
        .af-wf-agent-ok {
          color: #4ade80;
          margin-right: 6px;
        }
        .af-wf-agent-wait {
          color: #d1bbfb;
          margin-right: 6px;
        }
        .af-wf-agent-btns {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .af-wf-agent-approve {
          background: #d1bbfb;
          color: #09090b;
          border: none;
          border-radius: 7px;
          padding: 7px 12px;
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
        }
        .af-wf-agent-edit {
          background: rgba(255, 255, 255, 0.06);
          color: #e4e4e7;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 7px;
          padding: 7px 12px;
          font-size: 11.5px;
          cursor: pointer;
        }

        /* Bottom Partner & Tech Logo Marquee Strip */
        .af-wf-marquee-strip {
          width: 100%;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: clamp(12px, 1.8vh, 20px) 0 clamp(14px, 2vh, 24px);
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .af-wf-marquee-track {
          display: flex;
          align-items: center;
          gap: 16px;
          width: max-content;
          will-change: transform;
        }
        .af-wf-marquee-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 7px 14px 7px 8px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.09);
          flex-shrink: 0;
        }
        .af-wf-marquee-icon-box {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.94);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 3px;
          flex-shrink: 0;
        }
        .af-wf-marquee-icon-box img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .af-wf-marquee-pill span {
          font-family: 'Inter', sans-serif;
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.78);
          white-space: nowrap;
        }
        @keyframes afWfMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .af-wf-hero-video {
          width: 100%;
          height: auto;
          aspect-ratio: 16 / 9;
          max-height: min(56vh, 520px);
          display: block;
          object-fit: cover;
        }
        @media (max-width: 960px) {
          .af-wf-hero {
            min-height: auto;
            padding: 92px 16px 0;
          }
          .af-wf-grid {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 12px 0 24px;
          }
          .af-wf-h1 {
            font-size: clamp(2.75rem, 10vw, 3.8rem);
            line-height: 0.98;
            letter-spacing: 0.02em;
            margin-bottom: 16px;
          }
          .af-wf-highlight {
            padding: 1px 10px 4px;
          }
          .af-wf-sub {
            font-size: 1rem;
            line-height: 1.55;
            margin-bottom: 22px;
          }
          .af-wf-micro {
            margin-bottom: 4px;
          }
          .af-wf-hero-video {
            min-height: 220px;
            aspect-ratio: 16 / 9;
          }
          .af-wf-marquee-strip {
            padding: 16px 0 22px;
          }
          .af-wf-agent-card {
            position: relative;
            left: 0;
            margin-top: 14px;
            width: 100%;
          }
        }
        @media (max-width: 560px) {
          .af-wf-kpis {
            grid-template-columns: 1fr;
          }
          .af-wf-btn-primary,
          .af-wf-btn-secondary {
            padding: 14px 22px;
            font-size: 0.94rem;
          }
        }
      `}</style>

      <section className="af-wf-hero">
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
          }}
        />
        <div className="af-wf-container">
          <div className="af-wf-grid">
            {/* Left Column */}
            <div>
              <h1 className="af-wf-h1">
                {isNl ? (
                  <>Wij bouwen de software waar jouw bedrijf <span className="af-wf-highlight">op draait.</span></>
                ) : (
                  <>We engineer the software your business <span className="af-wf-highlight">runs on.</span></>
                )}
              </h1>

              <p className="af-wf-sub">
                {isNl
                  ? 'Maatwerk CRM’s, portalen, integraties en AI-agents, gebouwd rond jouw team, in code die van jou is.'
                  : 'Custom CRMs, portals, integrations and AI agents, built around how your team works, in code you own.'}
              </p>

              <div className="af-wf-actions">
                <button type="button" onClick={openBooking} className="af-wf-btn-primary">
                  {isNl ? 'Plan een gratis audit →' : 'Book a free audit →'}
                </button>
                <button type="button" onClick={() => navigate(`${prefix}/portfolio`)} className="af-wf-btn-secondary">
                  {isNl ? 'Bekijk ons werk ↓' : 'See our work ↓'}
                </button>
              </div>

              <p className="af-wf-micro">
                {isNl
                  ? 'Spreek direct met de engineer die het bouwt. Vrijblijvend.'
                  : "Talk directly to the engineer who'd build it. No obligation."}
              </p>
            </div>

            {/* Right Column: Showcase Video */}
            <div className="af-wf-visual" style={{ paddingBottom: 0 }}>
              <div style={{
                borderRadius: '18px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                background: '#0a0a0e',
                boxShadow: '0 28px 70px rgba(0, 0, 0, 0.78)',
                position: 'relative',
              }}>
                <video
                  ref={videoRef}
                  src="/video/hero-showcase.mp4"
                  poster="/video/hero-showcase.jpg"
                  preload="auto"
                  autoPlay
                  loop
                  controls
                  muted
                  playsInline
                  className="af-wf-hero-video"
                />
                <button
                  type="button"
                  onClick={toggleAudio}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '9px 14px',
                    borderRadius: '999px',
                    background: 'rgba(10, 10, 14, 0.78)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.18)',
                    color: '#ffffff',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '12.5px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    zIndex: 2,
                  }}
                >
                  <span>{isMuted ? '🔇' : '🔊'}</span>
                  <span>{isMuted ? (isNl ? 'Geluid aan' : 'Unmute') : (isNl ? 'Geluid uit' : 'Mute')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Partners & Tech Stack Marquee Strip */}
          <div
            className="af-wf-marquee-strip"
            onMouseEnter={() => { pausedRef.current = true }}
            onMouseLeave={() => { pausedRef.current = false }}
          >
            <div ref={trackRef} className="af-wf-marquee-track">
              {[...PARTNER_AND_TECH_LOGOS, ...PARTNER_AND_TECH_LOGOS].map((logo, idx) => (
                <div key={`${logo.name}-${idx}`} className="af-wf-marquee-pill">
                  <div className="af-wf-marquee-icon-box">
                    <img src={logo.src} alt={logo.name} />
                  </div>
                  <span>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
