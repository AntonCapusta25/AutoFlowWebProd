import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projectsData'
import { getT } from '../i18n/translations'
import ClientTestimonials from '../components/ClientTestimonials'
import CTASection from '../components/CTASection'

export default function Portfolio({ lang = 'en' }) {
  useEffect(() => {
    document.title = 'Portfolio - AutoFlow Studio'
    window.scrollTo(0, 0)
  }, [lang])

  const t = getT(lang).portfolio
  const isNl = lang === 'nl'

  // Pick 6 headline metrics from AutoFlowWebProd's existing PROJECTS stats
  const metricPicks = [
    [4, 0], // VeloTrans Logistics
    [3, 0], // Outreach
    [1, 0], // AI Support
    [2, 0], // Lead Engine
    [0, 0], // Homemade B.V.
    [4, 1], // VeloTrans Logistics
  ]
    .map(([pi, si]) => {
      const proj = PROJECTS[pi]
      if (!proj) return null
      const stats = isNl && proj.statsNL ? proj.statsNL : proj.stats
      const stat = stats?.[si]
      if (!stat) return null
      return { value: stat.value, label: stat.label, client: proj.client, slug: proj.slug }
    })
    .filter(Boolean)

  return (
    <main className="main-content af-work-page">
      <style>{`
        .af-work-page {
          background: #000000;
          color: rgba(255, 255, 255, 0.92);
        }
        .af-work-wrap {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .af-work-phero {
          padding: clamp(128px, 14vw, 176px) 0 clamp(48px, 6vw, 72px);
          position: relative;
        }
        .af-work-fig {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11.5px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }
        .af-work-fig b {
          color: rgba(255, 255, 255, 0.64);
          font-weight: 500;
        }
        .af-work-fig::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.08);
        }
        .af-work-h1 {
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif !important;
          font-weight: 400 !important;
          font-size: clamp(56px, 8.4vw, 120px) !important;
          line-height: 0.9 !important;
          letter-spacing: 0.005em;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0 0 24px;
          max-width: 16ch;
        }
        .af-work-h2 {
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif !important;
          font-weight: 400 !important;
          font-size: clamp(44px, 6vw, 88px) !important;
          line-height: 0.92 !important;
          letter-spacing: 0.005em;
          text-transform: uppercase;
          color: #ffffff;
          margin: 0;
        }
        .af-work-lead {
          font-size: clamp(17px, 1.45vw, 20px);
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.64);
          max-width: 60ch;
          letter-spacing: -0.01em;
          margin: 0;
        }
        .af-work-sec {
          padding: clamp(64px, 8vw, 112px) 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-work-sec--flush {
          padding-top: 0;
          border-top: 0;
        }

        /* Metrics wall */
        .af-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-left: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-metric {
          padding: clamp(24px, 3vw, 40px);
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: grid;
          gap: 10px;
          align-content: start;
          text-decoration: none;
          color: inherit;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .af-metric:hover {
          background: rgba(213, 195, 243, 0.05);
        }
        .af-metric:hover .af-metric__c {
          color: #d5c3f3;
        }
        .af-metric__v {
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif;
          font-size: clamp(50px, 5.5vw, 84px);
          line-height: 0.9;
          color: #d5c3f3;
        }
        .af-metric__v sup {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.42);
          vertical-align: super;
          margin-left: 4px;
        }
        .af-metric__l {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.92);
          font-weight: 500;
        }
        .af-metric__c {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.42);
        }
        .af-metrics__note {
          margin-top: 16px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.42);
        }
        .af-metrics__note sup {
          color: #d5c3f3;
        }

        /* Case cards grid */
        .af-cases {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
          margin-top: clamp(36px, 4vw, 56px);
        }
        .af-case {
          display: grid;
          gap: 18px;
          align-content: start;
          padding: 32px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: #0a0a0b;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .af-case:hover {
          border-color: rgba(213, 195, 243, 0.35);
          transform: translateY(-2px);
        }
        .af-case--big {
          grid-column: span 2;
        }
        .af-case__head {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11.5px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .af-case__fig {
          color: #d5c3f3;
        }
        .af-case__sector {
          color: rgba(255, 255, 255, 0.42);
        }
        .af-case__title {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
          font-weight: 600 !important;
          font-size: clamp(20px, 2vw, 24px);
          line-height: 1.25;
          letter-spacing: -0.015em;
          color: #ffffff;
          margin: 0;
        }
        .af-case__client {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.42);
          margin: -8px 0 0;
        }
        .af-case__sum {
          font-size: 15px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.64);
          max-width: 68ch;
          margin: 0;
        }
        .af-case__metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
          padding: 18px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-case__metrics b {
          display: block;
          font-family: 'Bebas Neue', 'Impact', 'Arial Narrow', sans-serif;
          font-size: 32px;
          line-height: 1;
          color: #d5c3f3;
          font-weight: 400;
        }
        .af-case__metrics span {
          display: block;
          margin-top: 4px;
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.64);
        }
        .af-case__foot {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
        }
        .af-case__tag {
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
        .af-case__link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          color: #ffffff;
          text-decoration: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.22);
          padding-bottom: 4px;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .af-case__link:hover {
          color: #d5c3f3;
          border-color: #d5c3f3;
        }

        @media (max-width: 900px) {
          .af-metrics {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .af-cases {
            grid-template-columns: 1fr;
          }
          .af-case--big {
            grid-column: span 1;
          }
        }
        @media (max-width: 560px) {
          .af-metrics {
            grid-template-columns: 1fr;
          }
          .af-case__metrics {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="af-work-phero">
        <div className="af-work-wrap">
          <div className="af-work-fig">
            <b>FIG. 00</b> {t.badge}
          </div>
          <h1 className="af-work-h1">{t.title}</h1>
          <p className="af-work-lead">{t.subtitle}</p>
        </div>
      </section>

      {/* Metric Wall */}
      <section className="af-work-sec af-work-sec--flush">
        <div className="af-work-wrap">
          <div className="af-metrics">
            {metricPicks.map((m, i) => (
              <Link
                className="af-metric"
                key={i}
                to={isNl ? `/nl/projects/${m.slug}` : `/projects/${m.slug}`}
              >
                <div className="af-metric__v">{m.value}</div>
                <div className="af-metric__l">{m.label}</div>
                <div className="af-metric__c">{m.client} →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial */}
      <ClientTestimonials lang={lang} />

      {/* Case Studies */}
      <section className="af-work-sec">
        <div className="af-work-wrap">
          <div className="af-work-fig">
            <b>FIG. 01</b> {t.caseStudy}
          </div>
          <h2 className="af-work-h2">{t.badge}</h2>

          <div className="af-cases">
            {PROJECTS.map((p, i) => {
              const projectTitle = isNl && p.titleNL ? p.titleNL : p.title
              const projectSubtitle = isNl && p.subtitleNL ? p.subtitleNL : p.subtitle
              const projectStats = isNl && p.statsNL ? p.statsNL : p.stats
              const projectSlug = isNl ? `/nl/projects/${p.slug}` : `/projects/${p.slug}`

              return (
                <article
                  key={p.slug}
                  id={p.slug}
                  className={`af-case${i === 0 ? ' af-case--big' : ''}`}
                >
                  <div className="af-case__head">
                    <span className="af-case__fig">
                      {t.caseStudy} {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="af-case__sector">{p.category}</span>
                  </div>
                  <h3 className="af-case__title">{projectTitle}</h3>
                  <p className="af-case__client">{p.client}</p>
                  <p className="af-case__sum">{projectSubtitle}</p>

                  <div className="af-case__metrics">
                    {projectStats.slice(0, 3).map((s, j) => (
                      <div key={j}>
                        <b>{s.value}</b>
                        <span>{s.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="af-case__foot">
                    <span className="af-case__tag">{p.category}</span>
                    <Link to={projectSlug} className="af-case__link">
                      {t.viewCase} <span>→</span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection lang={lang} />
    </main>
  )
}
