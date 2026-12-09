import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export default function ClientTestimonials({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''
  const dialogRef = useRef(null)
  const videoRef = useRef(null)
  const [isOpen, setIsOpen] = useState(false)

  const openVideo = () => {
    const modal = dialogRef.current
    const mv = videoRef.current
    if (!modal || !mv) return
    setIsOpen(true)
    if (!modal.open) modal.showModal()
    mv.currentTime = 0
    mv.play().catch(() => {})
  }

  const closeVideo = () => {
    videoRef.current?.pause()
    dialogRef.current?.close()
    setIsOpen(false)
  }

  const built = isNl
    ? ['Website', 'CRM Systeem', 'Mobiele App']
    : ['Website', 'CRM System', 'Mobile App']

  const metrics = isNl
    ? [
        { value: '€45K+', label: 'Bespaard per jaar' },
        { value: '1,000+', label: 'Uren bespaard' },
        { value: '5×', label: 'Snellere expansie' },
      ]
    : [
        { value: '€45K+', label: 'Saved per year' },
        { value: '1,000+', label: 'Hours saved' },
        { value: '5×', label: 'Faster expansion' },
      ]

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
        .af-story__fig {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .af-story__fig b {
          color: rgba(255, 255, 255, 0.64);
          font-weight: 500;
        }
        .af-story__fig::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
        }
        .af-story__quote {
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif;
          font-size: clamp(40px, 4.6vw, 68px);
          line-height: 0.95;
          letter-spacing: 0.005em;
          color: #ffffff;
          text-transform: uppercase;
          margin: 28px 0 0;
        }
        .af-story__quote .hl {
          color: #d5c3f3;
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
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif;
          font-size: 40px;
          line-height: 1;
          color: #d5c3f3;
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
          .af-story {
            grid-template-columns: minmax(0, 1fr);
          }
        }
      `}</style>

      <div className="af-testimonials-wrap">
        <div className="af-story">
          <button
            type="button"
            className="af-film__frame"
            onClick={openVideo}
            aria-label={isNl ? 'Bekijk klantverhaal: Khalan Lalla, Homemade B.V. (1:03)' : 'Play client testimonial: Khalan Lalla, Homemade B.V. (1:03)'}
          >
            <img
              src="/video/client-homemade.jpg"
              alt="Khalan Lalla, Homemade B.V."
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
              <span className="af-film__dur">Play · 1:03</span>
            </span>
          </button>

          <div>
            <div className="af-story__fig">
              <b>{isNl ? 'OP CAMERA' : 'ON CAMERA'}</b> {isNl ? 'Testimonials' : 'Testimonials'}
            </div>
            <p className="af-story__quote">
              {isNl ? (
                <>
                  “Ik zou ze zeker <span className="hl">aanraden</span>… bekijk hun werk.”
                </>
              ) : (
                <>
                  “I would definitely <span className="hl">recommend</span>… check them out.”
                </>
              )}
            </p>
            <div className="af-story__person">
              <img
                className="af-story__avatar"
                src="/img/people/khalan-lalla.jpg"
                alt="Khalan Lalla"
                width="64"
                height="64"
                loading="lazy"
              />
              <div>
                <b>Khalan Lalla</b>
                <small>Sales, Homemade B.V.</small>
              </div>
            </div>
            <div className="af-story__built">
              <span className="af-story__built-label">
                {isNl ? 'Wat we bouwden' : 'What we built'}
              </span>
              {built.map((b) => (
                <span className="af-story__tag" key={b}>
                  {b}
                </span>
              ))}
            </div>
            <dl className="af-story__nums">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.value}</dt>
                  <dd>{m.label}</dd>
                </div>
              ))}
            </dl>
            <div className="af-story__links">
              <Link to={`${prefix}/projects/project-1`} className="af-story__link">
                {isNl ? 'Lees de Homemade case' : 'Read the Homemade case'} <span>→</span>
              </Link>
              <Link to={`${prefix}/portfolio`} className="af-story__link">
                {isNl ? 'Al ons werk' : 'All work'} <span>→</span>
              </Link>
            </div>
          </div>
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
            <span className="af-vmodal__title">Homemade B.V. — Khalan Lalla</span>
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
            src={isOpen ? '/video/client-homemade.mp4' : undefined}
            poster="/video/client-homemade.jpg"
            controls
            playsInline
            preload="none"
          />
        </div>
      </dialog>
    </section>
  )
}
