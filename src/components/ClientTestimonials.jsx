import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const AUTO_ROTATE_MS = 10000

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 36 : -36,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ClientTestimonials({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''
  const dialogRef = useRef(null)
  const videoRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)
  const [[activeIndex, direction], setSlide] = useState([0, 1])
  const [hasInteracted, setHasInteracted] = useState(false)

  const testimonials = [
    {
      id: 'homemade',
      name: 'Khalan Lalla',
      role: 'Sales, Homemade B.V.',
      company: 'Homemade B.V.',
      duration: '1:03',
      poster: '/video/client-homemade.jpg',
      video: '/video/client-homemade.mp4',
      avatar: '/img/people/khalan-lalla.jpg',
      quote: isNl ? (
        <>
          “Ik zou ze zeker <span className="hl">aanraden</span>… bekijk hun werk.”
        </>
      ) : (
        <>
          “I would definitely <span className="hl">recommend</span>… check them out.”
        </>
      ),
      built: isNl
        ? ['Website', 'CRM Systeem', 'Mobiele App']
        : ['Website', 'CRM System', 'Mobile App'],
      metrics: isNl
        ? [
          { value: '€45K+', label: 'Bespaard per jaar' },
          { value: '1,000+', label: 'Uren bespaard' },
          { value: '5×', label: 'Snellere expansie' },
        ]
        : [
          { value: '€45K+', label: 'Saved per year' },
          { value: '1,000+', label: 'Hours saved' },
          { value: '5×', label: 'Faster expansion' },
        ],
      primaryLink: {
        to: `${prefix}/projects/project-1`,
        label: isNl ? 'Lees de Homemade case' : 'Read the Homemade case',
      },
    },
    {
      id: 'wasmwel',
      name: 'Sasha Nicolaas',
      role: isNl ? "Eigenaar, Was 'm Wel" : "Owner, Was 'm Wel",
      company: "Was 'm Wel",
      duration: '0:44',
      poster: '/video/client-sasha.jpg',
      video: '/video/client-sasha.mp4',
      avatar: '/img/people/sasha-nicolaas.jpg',
      quote: isNl ? (
        <>
          “Ik kan ondertussen gewoon <span className="hl">lekker chillen</span>… terwijl hun dat voor mij doen.”
        </>
      ) : (
        <>
          “Meanwhile I can just <span className="hl">relax</span>… while they handle all of it for me.”
        </>
      ),
      built: isNl
        ? ['Boekingssysteem', 'CRM & Planning', 'Auto-Facturatie']
        : ['Booking System', 'CRM & Planning', 'Auto-Invoicing'],
      metrics: isNl
        ? [
          { value: '0', label: 'Handmatige acties' },
          { value: '24/7', label: 'Auto-planning' },
          { value: '100%', label: 'Maatwerk systeem' },
        ]
        : [
          { value: '0', label: 'Manual actions/day' },
          { value: '24/7', label: 'Auto-booking' },
          { value: '100%', label: 'Custom system' },
        ],
      primaryLink: {
        to: `${prefix}/contact`,
        label: isNl ? 'Plan een gratis audit' : 'Book a free audit',
      },
    },
  ]

  const current = testimonials[activeIndex]

  useEffect(() => {
    if (hasInteracted || isOpen || testimonials.length <= 1) return
    const timer = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % testimonials.length, 1])
    }, AUTO_ROTATE_MS)
    return () => window.clearInterval(timer)
  }, [hasInteracted, isOpen, testimonials.length])

  const paginate = (dir) => {
    setHasInteracted(true)
    setSlide(([prev]) => [(prev + dir + testimonials.length) % testimonials.length, dir])
  }

  const goToSlide = (idx) => {
    if (idx === activeIndex) return
    setHasInteracted(true)
    setSlide([idx, idx > activeIndex ? 1 : -1])
  }

  const openVideo = () => {
    const modal = dialogRef.current
    const mv = videoRef.current
    if (!modal || !mv) return
    setIsOpen(true)
    if (!modal.open) modal.showModal()
    mv.currentTime = 0
    mv.play().catch(() => { })
  }

  const closeVideo = () => {
    videoRef.current?.pause()
    dialogRef.current?.close()
    setIsOpen(false)
  }

  return (
    <section className="af-testimonials-section" id="testimonials">
      <style>{`
        .af-testimonials-section {
          padding: clamp(72px, 8vw, 120px) 24px;
          background: transparent;
          position: relative;
        }
        .af-testimonials-wrap {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
        }
        .af-testimonials-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 24px;
        }
        .af-testimonials-counter {
          display: flex;
          align-items: center;
          gap: 12px;
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
        }
        .af-testimonials-counter b {
          color: #d5c3f3;
          font-weight: 600;
        }
        .af-testimonials-controls {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .af-testimonials-dots {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-right: 4px;
        }
        .af-testimonials-dot {
          width: 18px;
          height: 3px;
          border-radius: 99px;
          border: 0;
          padding: 0;
          background: rgba(255, 255, 255, 0.16);
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease;
        }
        .af-testimonials-dot.is-active {
          width: 34px;
          background: #d5c3f3;
        }
        .af-testimonials-arrow {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.03);
          color: #ffffff;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease, color 0.2s ease;
        }
        .af-testimonials-arrow:hover {
          border-color: #d5c3f3;
          background: rgba(213, 195, 243, 0.12);
          color: #d5c3f3;
          transform: translateY(-1px);
        }
        .af-testimonials-arrow:active {
          transform: scale(0.95);
        }
        .af-testimonials-stage {
          overflow: hidden;
        }
        .af-story {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
          gap: clamp(32px, 5vw, 72px);
          align-items: center;
        }
        .af-film__frame {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 16 / 9;
          padding: 0;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 10px;
          overflow: hidden;
          background: #0a0a0b;
          cursor: pointer;
          color: inherit;
          isolation: isolate;
        }
        .af-film__frame img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .af-film__frame:hover img {
          transform: scale(1.025);
        }
        .af-film__shade {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.62) 100%);
        }
        .af-film__play {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 68px;
          height: 68px;
          margin: -34px 0 0 -34px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #d5c3f3;
          color: #000000;
          box-shadow: 0 0 0 10px rgba(213, 195, 243, 0.18), 0 12px 40px rgba(0, 0, 0, 0.45);
          transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), box-shadow 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
        }
        .af-film__play svg {
          margin-left: 3px;
        }
        .af-film__frame:hover .af-film__play,
        .af-film__frame:focus-visible .af-film__play {
          transform: scale(1.08);
          box-shadow: 0 0 0 14px rgba(213, 195, 243, 0.22), 0 12px 40px rgba(0, 0, 0, 0.45);
        }
        .af-film__meta {
          position: absolute;
          left: 16px;
          bottom: 14px;
          display: flex;
          gap: 8px;
        }
        .af-film__dur {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 10px;
          border-radius: 99px;
          background: rgba(0, 0, 0, 0.6);
          color: #ffffff;
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .af-story__quote {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(2rem, 3.6vw, 3.2rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.03em;
          color: #ffffff;
          margin: 0;
        }
        .af-story__quote .hl {
          color: #d1bbfb;
        }
        .af-story__person {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 28px;
        }
        .af-story__avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          object-fit: cover;
          flex: none;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: #1a1a1d;
        }
        .af-story__person b {
          display: block;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.92);
        }
        .af-story__person small {
          color: rgba(255, 255, 255, 0.42);
          font-size: 13px;
        }
        .af-story__built {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-top: 24px;
        }
        .af-story__built-label {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
        }
        .af-story__tag {
          display: inline-flex;
          align-items: center;
          height: 26px;
          padding: 0 10px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.64);
        }
        .af-story__nums {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0;
          margin: 28px 0 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-story__nums div {
          padding: 18px 12px 0 0;
        }
        .af-story__nums dt {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(1.75rem, 2.5vw, 2.35rem);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 1;
          color: #d1bbfb;
        }
        .af-story__nums dd {
          margin: 6px 0 0;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.64);
        }
        .af-story__links {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 28px;
        }
        .af-story__link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          color: #ffffff;
          text-decoration: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.22);
          padding-bottom: 4px;
          transition: border-color 0.2s ease, color 0.2s ease;
        }
        .af-story__link:hover {
          color: #d5c3f3;
          border-color: #d5c3f3;
        }
        .af-vmodal {
          width: min(1120px, calc(100vw - 32px));
          max-width: none;
          max-height: none;
          margin: auto;
          padding: 0;
          border: 0;
          background: transparent;
          color: #ffffff;
          overflow: visible;
        }
        .af-vmodal::backdrop {
          background: rgba(0, 0, 0, 0.86);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
        }
        .af-vmodal__box {
          display: grid;
          gap: 12px;
        }
        .af-vmodal__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .af-vmodal__title {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 13px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.92);
        }
        .af-vmodal__close {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          flex: none;
          cursor: pointer;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: #121214;
          color: #ffffff;
        }
        .af-vmodal__close:hover {
          background: #1a1a1d;
        }
        .af-vmodal video {
          width: 100%;
          aspect-ratio: 16 / 9;
          max-height: calc(100dvh - 120px);
          background: #000000;
          border-radius: 10px;
          display: block;
        }
        @media (max-width: 960px) {
          .af-testimonials {
            padding: 64px 0;
          }
          .af-testimonials-wrap {
            padding: 0 16px;
          }
          .af-story {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
          }
          .af-story__quote {
            font-size: clamp(1.65rem, 6.5vw, 2.3rem);
            line-height: 1.12;
          }
          .af-story__nums {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
          }
          .af-story__nums dt {
            font-size: clamp(1.35rem, 5.5vw, 1.85rem);
          }
          .af-story__nums dd {
            font-size: 11.5px;
          }
        }
      `}</style>

      <div className="af-testimonials-wrap">
        <div className="af-testimonials-topbar" style={{ justifyContent: 'flex-end' }}>
          <div className="af-testimonials-controls">
            <div className="af-testimonials-dots" role="tablist" aria-label={isNl ? 'Kies klantverhaal' : 'Select testimonial'}>
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={item.name}
                  className={`af-testimonials-dot ${idx === activeIndex ? 'is-active' : ''}`}
                  onClick={() => goToSlide(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              className="af-testimonials-arrow"
              aria-label={isNl ? 'Vorige testimonial' : 'Previous testimonial'}
              onClick={() => paginate(-1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className="af-testimonials-arrow"
              aria-label={isNl ? 'Volgende testimonial' : 'Next testimonial'}
              onClick={() => paginate(1)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="af-testimonials-stage">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="af-story"
            >
              <button
                type="button"
                className="af-film__frame"
                onClick={openVideo}
                aria-label={
                  isNl
                    ? `Bekijk klantverhaal: ${current.name}, ${current.company} (${current.duration})`
                    : `Play client testimonial: ${current.name}, ${current.company} (${current.duration})`
                }
              >
                <img
                  src={current.poster}
                  alt={`${current.name}, ${current.company}`}
                  loading="lazy"
                  decoding="async"
                  width="1280"
                  height="720"
                />
                <span className="af-film__shade" aria-hidden="true"></span>
                <span className="af-film__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className="af-film__meta" aria-hidden="true">
                  <span className="af-film__dur">Play · {current.duration}</span>
                </span>
              </button>

              <div>
                <p className="af-story__quote">{current.quote}</p>
                <div className="af-story__person">
                  <img
                    className="af-story__avatar"
                    src={current.avatar}
                    alt={current.name}
                    width="64"
                    height="64"
                    loading="lazy"
                  />
                  <div>
                    <b>{current.name}</b>
                    <small>{current.role}</small>
                  </div>
                </div>
                <div className="af-story__built">
                  <span className="af-story__built-label">
                    {isNl ? 'Wat we bouwden' : 'What we built'}
                  </span>
                  {current.built.map((b) => (
                    <span className="af-story__tag" key={b}>
                      {b}
                    </span>
                  ))}
                </div>
                <dl className="af-story__nums">
                  {current.metrics.map((m) => (
                    <div key={m.label}>
                      <dt>{m.value}</dt>
                      <dd>{m.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="af-story__links">
                  <Link to={current.primaryLink.to} className="af-story__link">
                    {current.primaryLink.label} <span>→</span>
                  </Link>
                  <Link to={`${prefix}/portfolio`} className="af-story__link">
                    {isNl ? 'Al ons werk' : 'All work'} <span>→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="af-vmodal"
        aria-label="Testimonial video player"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeVideo()
        }}
        onClose={() => {
          videoRef.current?.pause()
          setIsOpen(false)
        }}
      >
        <div className="af-vmodal__box">
          <div className="af-vmodal__head">
            <span className="af-vmodal__title">
              {current.company} — {current.name}
            </span>
            <button
              type="button"
              className="af-vmodal__close"
              aria-label="Close video"
              onClick={closeVideo}
            >
              ✕
            </button>
          </div>
          <video
            ref={videoRef}
            src={isOpen ? current.video : undefined}
            poster={current.poster}
            controls
            playsInline
            preload="none"
          />
        </div>
      </dialog>
    </section>
  )
}
