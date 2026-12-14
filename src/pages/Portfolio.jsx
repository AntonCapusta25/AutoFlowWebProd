import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projectsData'
import { SHIPPED_SOFTWARE, SOFTWARE_CATEGORIES } from '../data/shippedSoftware'
import { getT } from '../i18n/translations'
import ClientTestimonials from '../components/ClientTestimonials'
import CTASection from '../components/CTASection'

export default function Portfolio({ lang = 'en' }) {
  const [activeCat, setActiveCat] = useState('all')

  useEffect(() => {
    document.title = 'Portfolio - AutoFlow Studio'
    window.scrollTo(0, 0)
  }, [lang])

  const t = getT(lang).portfolio
  const isNl = lang === 'nl'

  const filteredSoftware = activeCat === 'all'
    ? SHIPPED_SOFTWARE
    : SHIPPED_SOFTWARE.filter((item) => item.cat === activeCat)

  // Pick 6 headline metrics from real PROJECTS stats
  const metricPicks = [
    [0, 0], // Homemade B.V. AI Photo
    [2, 0], // Homemade Thuisbezorgd-Scale Platform
    [3, 0], // Car Listing Monitor
    [4, 0], // Spoonful POS
    [5, 0], // Rijschool Teez
    [8, 0], // MCP & WhatsApp AI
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
          background: #050505;
          color: rgba(255, 255, 255, 0.92);
          overflow-x: clip;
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
          font-family: 'Space Grotesk', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: clamp(2.6rem, 5.2vw, 4.5rem) !important;
          line-height: 1.02 !important;
          letter-spacing: -0.035em;
          color: #ffffff;
          margin: 0 0 24px;
          max-width: 18ch;
        }
        .af-work-h2 {
          font-family: 'Space Grotesk', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: clamp(2rem, 3.8vw, 3.1rem) !important;
          line-height: 1.08 !important;
          letter-spacing: -0.025em;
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
          color: #d1bbfb;
        }
        .af-metric__v {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-weight: 700;
          letter-spacing: -0.03em;
          font-size: clamp(2.25rem, 4vw, 3.5rem);
          line-height: 1;
          color: #d1bbfb;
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
          min-width: 0;
          overflow: hidden;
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
          color: #d1bbfb;
        }
        .af-case__sector {
          color: rgba(255, 255, 255, 0.42);
        }
        .af-case__title {
          font-family: 'Space Grotesk', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          font-size: clamp(1.25rem, 2vw, 1.55rem);
          line-height: 1.2;
          letter-spacing: -0.02em;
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
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: 1.75rem;
          line-height: 1.05;
          letter-spacing: -0.025em;
          color: #d1bbfb;
          font-weight: 700;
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
        @media (max-width: 600px) {
          .af-work-wrap {
            padding: 0 16px;
          }
          .af-case {
            padding: 22px;
          }
          .af-metrics {
            grid-template-columns: 1fr;
          }
          .af-case__metrics {
            grid-template-columns: 1fr;
            gap: 14px;
          }
          .af-case__metrics b {
            font-size: 1.5rem;
          }
          .af-case__head {
            flex-wrap: wrap;
            gap: 6px;
          }
          .af-case__foot {
            flex-wrap: wrap;
            gap: 12px;
          }
        }
        .af-ship-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 28px 0 32px;
        }
        .af-ship-pill {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: rgba(255, 255, 255, 0.72);
          padding: 9px 16px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .af-ship-pill:hover {
          border-color: rgba(209, 187, 251, 0.45);
          color: #ffffff;
        }
        .af-ship-pill.active {
          background: rgba(209, 187, 251, 0.14);
          border-color: #d1bbfb;
          color: #ffffff;
        }
        .af-ship-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .af-ship-card {
          background: #08080a;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .af-ship-card:hover {
          border-color: rgba(209, 187, 251, 0.35);
          transform: translateY(-2px);
        }
        .af-ship-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .af-ship-type {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #d1bbfb;
        }
        .af-ship-org {
          font-family: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.42);
        }
        .af-ship-name {
          font-size: 17px;
          font-weight: 600;
          color: #ffffff;
          margin: 0;
          word-break: break-word;
        }
        .af-ship-desc {
          font-size: 13.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.62);
          margin: 0;
        }
        @media (max-width: 980px) {
          .af-ship-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 600px) {
          .af-ship-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="af-work-phero">
        <div className="af-work-wrap">
          <h1 className="af-work-h1">{t.title}</h1>
          <p className="af-work-lead">{t.sub || t.subtitle}</p>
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

      {/* Complete Shipped Software & Tools Index */}
      <section className="af-work-sec">
        <div className="af-work-wrap">
          <div className="af-work-fig">
            <b>FIG. 02</b> {isNl ? 'VOLLEDIGE SOFTWARE-INDEX' : 'COMPLETE ENGINEERING INDEX'}
          </div>
          <h2 className="af-work-h2">
            {isNl ? 'ALLE OPGELEVERDE REPO’S & TOOLS' : 'ALL SHIPPED SOFTWARE & TOOLS'}
          </h2>
          <p className="af-work-lead" style={{ marginTop: '14px' }}>
            {isNl
              ? `Elke applicatie, MCP-server, scraper, POS-terminalapp en productie-CRM die we hebben gebouwd — ${SHIPPED_SOFTWARE.length} opgeleverde systemen en repositories.`
              : `Every application, MCP server, scraper, POS terminal app, and production CRM we shipped — ${SHIPPED_SOFTWARE.length} production systems and repositories.`}
          </p>

          <div className="af-ship-filters">
            {SOFTWARE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`af-ship-pill${activeCat === cat.id ? ' active' : ''}`}
                onClick={() => setActiveCat(cat.id)}
              >
                {isNl ? cat.labelNL : cat.labelEN}
              </button>
            ))}
          </div>

          <div className="af-ship-grid">
            {filteredSoftware.map((item) => (
              <article key={`${item.org}-${item.name}`} className="af-ship-card">
                <div className="af-ship-top">
                  <span className="af-ship-type">{item.type}</span>
                  <span className="af-ship-org">{item.org}</span>
                </div>
                <h3 className="af-ship-name">{item.name}</h3>
                <p className="af-ship-desc">{isNl ? item.descNL : item.descEN}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection lang={lang} />
    </main>
  )
}
