import { useEffect, useRef, useState } from 'react'
import { getT } from '../i18n/translations'

const STEP_OUTPUTS = {
  en: ['Audit + roadmap', 'Custom system', 'Live + tested', 'Monitoring + care'],
  nl: ['Audit + roadmap', 'Maatwerksysteem', 'Live + getest', 'Monitoring + zorg'],
}

export default function HowItWorks({ lang = 'en' }) {
  const t = getT(lang).timeline
  const isNl = lang === 'nl'
  const outputs = STEP_OUTPUTS[isNl ? 'nl' : 'en']

  const hwRef = useRef(null)
  const trackRef = useRef(null)
  const viewRef = useRef(null)

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const hw = hwRef.current
    const track = trackRef.current
    const view = viewRef.current
    if (!hw || !track || !view) return

    const wide = window.matchMedia('(min-width: 861px)')
    let dist = 0
    let scrollRunway = 0
    let rafId = 0

    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
    const smooth = (a, b, tVal) => {
      const u = clamp((tVal - a) / (b - a))
      return u * u * (3 - 2 * u)
    }

    const measure = () => {
      if (!wide.matches) {
        hw.style.height = ''
        hw.classList.remove('is-h')
        track.style.transform = ''
        dist = 0
        scrollRunway = 0
        return
      }
      hw.classList.add('is-h')
      dist = Math.max(0, track.scrollWidth - view.clientWidth)
      // Deliberate, slower scroll pace: generous vertical runway per step
      scrollRunway = Math.max(dist * 2.4, window.innerHeight * 2.4)
      hw.style.height = `${scrollRunway + window.innerHeight}px`
    }

    const update = () => {
      const rect = hw.getBoundingClientRect()

      if (!wide.matches) {
        const q = clamp((window.innerHeight * 0.65 - rect.top) / Math.max(rect.height, 1))
        hw.style.setProperty('--p', q.toFixed(4))
        const cards = track.querySelectorAll('.af-hw__card')
        let lastOn = 0
        cards.forEach((c, idx) => {
          if (c.getBoundingClientRect().top < window.innerHeight * 0.7) {
            lastOn = idx
          }
        })
        setActiveIndex((prev) => (prev === lastOn ? prev : lastOn))
        return
      }

      const maxScroll = Math.max(hw.offsetHeight - window.innerHeight, 1)
      const p = clamp(-rect.top / maxScroll)
      const q = smooth(0.06, 0.94, p)
      track.style.transform = `translate3d(${-q * dist}px, 0, 0)`
      hw.style.setProperty('--p', q.toFixed(4))
      const nextIdx = Math.min(t.steps.length - 1, Math.round(q * (t.steps.length - 1)))
      setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx))
    }

    const onScroll = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        update()
      })
    }

    const onResize = () => {
      measure()
      update()
    }

    measure()
    update()

    const ro = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null
    ro?.observe(track)
    ro?.observe(view)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    wide.addEventListener('change', onResize)
    if (document.fonts?.ready) {
      document.fonts.ready.then(onResize).catch(() => {})
    }

    return () => {
      ro?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      wide.removeEventListener('change', onResize)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [t.steps.length])

  const words = t.title.trim().split(' ')
  const lastWord = words.length > 1 ? words.pop() : ''
  const firstPart = words.join(' ')

  return (
    <section
      ref={hwRef}
      id="how-it-works"
      className="af-hw"
      aria-labelledby="af-hw-title"
    >
      <style>{`
        .af-hw {
          --p: 0;
          position: relative;
          background: #050505;
        }
        .af-hw__sticky {
          padding-block: clamp(72px, 9vw, 120px);
        }
        .af-hw.is-h .af-hw__sticky {
          position: sticky;
          top: 0;
          height: 100svh;
          overflow: hidden;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto auto;
          align-content: center;
          gap: clamp(24px, 3.6vh, 56px);
          padding-top: clamp(72px, 8vh, 84px);
          padding-bottom: clamp(24px, 3vh, 40px);
        }
        .af-hw__wrap {
          width: 100%;
          max-width: 1240px;
          margin-inline: auto;
          padding-inline: 24px;
        }
        .af-hw__head {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 40px;
          flex-wrap: wrap;
        }
        .af-hw__step {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
        }
        .af-hw__step b {
          display: inline-grid;
          place-items: center;
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: rgba(255, 255, 255, 0.92);
          font-weight: 500;
          font-size: 10.5px;
          letter-spacing: 0;
        }
        .af-hw__h2 {
          font-family: 'Bebas Neue', 'Inter', sans-serif !important;
          font-weight: 400 !important;
          font-size: clamp(2.2rem, min(4vw, 6.2vh), 3.6rem) !important;
          line-height: 1.06 !important;
          letter-spacing: 0.02em;
          color: #ffffff;
          margin: 0;
        }
        .af-hw__h2 .hl {
          color: #d1bbfb;
        }
        .af-hw__rail {
          position: relative;
          display: flex;
          gap: 0;
          width: min(520px, 100%);
          justify-content: space-between;
          padding-top: 16px;
        }
        .af-hw__rail > i {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          height: 2px;
          border-radius: 2px;
          background: rgba(255, 255, 255, 0.12);
          overflow: hidden;
        }
        .af-hw__rail > i b {
          display: block;
          height: 100%;
          background: #d1bbfb;
          transform-origin: left;
          transform: scaleX(var(--p));
          box-shadow: 0 0 14px rgba(209, 187, 251, 0.75);
        }
        .af-hw__rail span {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 10.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.35);
          transition: color 0.35s ease;
        }
        .af-hw__rail span.is-on {
          color: #d1bbfb;
        }
        .af-hw__viewport {
          overflow: visible;
          min-height: 0;
        }
        .af-hw__track {
          display: flex;
          gap: 24px;
          width: max-content;
          will-change: transform;
          padding-left: max(24px, calc((100vw - 1240px) / 2 + 24px));
          padding-right: max(24px, calc((100vw - 1240px) / 2 + 24px));
          list-style: none;
          margin: 0;
        }
        .af-hw__card {
          flex: none;
          width: clamp(320px, 32vw, 430px);
          min-height: clamp(270px, 34vh, 340px);
          border-radius: 20px;
          padding: 32px;
          display: grid;
          grid-template-rows: auto auto 1fr auto;
          gap: 12px;
          background: linear-gradient(180deg, #111115 0%, #0b0b0e 100%);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: background 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
                      border-color 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
                      box-shadow 0.45s cubic-bezier(0.2, 0.7, 0.2, 1),
                      transform 0.45s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .af-hw__card.is-on {
          border-color: rgba(209, 187, 251, 0.28);
        }
        .af-hw__card.is-current {
          background: #d1bbfb;
          border-color: #d1bbfb;
          color: #09090b;
          transform: translateY(-6px);
          box-shadow: 0 28px 70px -24px rgba(209, 187, 251, 0.45);
        }
        .af-hw__num {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-weight: 700;
          font-size: clamp(2.5rem, 3.8vw, 3.75rem);
          line-height: 0.9;
          letter-spacing: 0.02em;
          color: rgba(255, 255, 255, 0.08);
          transition: color 0.45s ease;
        }
        .af-hw__card.is-current .af-hw__num {
          color: rgba(0, 0, 0, 0.16);
        }
        .af-hw__card-title {
          font-family: 'Bebas Neue', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: clamp(1.35rem, 2vw, 1.75rem) !important;
          line-height: 1.15 !important;
          letter-spacing: 0.02em;
          color: #ffffff;
          margin: 4px 0 0;
        }
        .af-hw__card.is-current .af-hw__card-title {
          color: #000000;
        }
        .af-hw__card p {
          color: rgba(255, 255, 255, 0.66);
          font-size: 15.5px;
          line-height: 1.55;
          max-width: 30ch;
          margin: 0;
        }
        .af-hw__card.is-current p {
          color: rgba(0, 0, 0, 0.75);
        }
        .af-hw__out {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #d5c3f3;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-hw__card.is-current .af-hw__out {
          color: #000000;
          border-top-color: rgba(0, 0, 0, 0.14);
        }
        @media (max-width: 860px) {
          .af-hw__sticky {
            padding-block: 56px;
          }
          .af-hw__wrap {
            padding-inline: 16px;
          }
          .af-hw__h2 {
            font-size: clamp(1.85rem, 6.8vw, 2.5rem) !important;
            line-height: 1.08 !important;
          }
          .af-hw__track {
            flex-direction: column;
            width: auto;
            padding: 24px 16px 0;
            gap: 14px;
          }
          .af-hw__card {
            width: auto;
            min-height: 0;
            grid-template-rows: auto;
            padding: 22px;
          }
          .af-hw__num {
            font-size: 2.2rem;
          }
          .af-hw__rail {
            display: none;
          }
        }
      `}</style>

      <div className="af-hw__sticky">
        <div className="af-hw__wrap af-hw__head">
          <div>
            <h2 className="af-hw__h2" id="af-hw-title">
              {firstPart} {lastWord && <span className="hl">{lastWord}</span>}
            </h2>
          </div>
          <div className="af-hw__rail" aria-hidden="true">
            <i>
              <b></b>
            </i>
            {t.steps.map((s, i) => (
              <span key={s.title} className={i <= activeIndex ? 'is-on' : ''}>
                {s.title}
              </span>
            ))}
          </div>
        </div>

        <div ref={viewRef} className="af-hw__viewport">
          <ol ref={trackRef} className="af-hw__track">
            {t.steps.map((s, i) => {
              const isOn = i <= activeIndex
              const isCurrent = i === activeIndex
              return (
                <li
                  key={s.title}
                  className={`af-hw__card${isOn ? ' is-on' : ''}${isCurrent ? ' is-current' : ''}`}
                >
                  <span className="af-hw__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="af-hw__card-title">{s.title}</h3>
                  <p>{s.desc}</p>
                  <span className="af-hw__out">→ {outputs[i] || s.title}</span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
