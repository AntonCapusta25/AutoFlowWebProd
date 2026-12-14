import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { solutions, categories } from '../data/claudeSolutions'
import { PROJECTS } from '../data/projectsData'
import CTASection from '../components/CTASection'

const PROOF_MAP = {
  'ai-agents': [5, 0],
  'custom-crm': [6, 0],
  'lead-generation': [7, 0],
  'workflow-automation': [1, 0],
  'api-integrations': [3, 0],
  'custom-software': [2, 0],
}

export default function Solutions({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''

  useEffect(() => {
    document.title = 'Solutions - AutoFlow Studio'
    window.scrollTo(0, 0)
  }, [lang])

  const catName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
  const openBooking = () => window.dispatchEvent(new CustomEvent('open-booking'))

  return (
    <main className="main-content af-sol-page">
      <style>{`
        .af-sol-page {
          background: #050505;
          color: #ffffff;
        }
        .af-sol-wrap {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .af-sol-hero {
          padding: clamp(132px, 14vw, 180px) 0 clamp(64px, 7vw, 96px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: radial-gradient(ellipse 70% 50% at 75% 20%, rgba(209, 187, 251, 0.08) 0%, transparent 65%), #050505;
        }
        .af-sol-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }
        .af-sol-h1 {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(2.5rem, 4.8vw, 4.2rem);
          font-weight: 700;
          line-height: 1.04;
          letter-spacing: -0.03em;
          margin: 0 0 20px;
          color: #ffffff;
        }
        .af-sol-lead {
          font-family: 'Inter', sans-serif;
          font-size: clamp(1rem, 1.15vw, 1.14rem);
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.65);
          max-width: 52ch;
          margin: 0 0 32px;
        }
        .af-sol-btn-row {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          align-items: center;
        }
        .af-btn-primary {
          font-family: 'Inter', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          color: #0b0b10;
          cursor: pointer;
          background: linear-gradient(135deg, #ffffff, #d1bbfb);
          border: none;
          border-radius: 999px;
          padding: 16px 30px;
          box-shadow: 0 10px 30px -10px rgba(209, 187, 251, 0.55);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .af-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 16px 40px -12px rgba(209, 187, 251, 0.7);
        }
        .af-btn-ghost {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 1rem;
          color: #e2e8f0;
          text-decoration: none;
          padding: 16px 24px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: transparent;
          cursor: pointer;
          transition: background 0.25s ease, border-color 0.25s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .af-btn-ghost:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.28);
        }

        .af-sol-toc {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 24px;
        }
        .af-sol-figcap {
          display: block;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
          margin-bottom: 16px;
        }
        .af-sol-toc ol {
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .af-sol-toc li a {
          display: grid;
          grid-template-columns: 36px 1fr auto;
          align-items: center;
          gap: 12px;
          padding: 13px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-decoration: none;
          color: #ffffff;
          transition: color 0.2s ease;
        }
        .af-sol-toc li a:hover {
          color: #d1bbfb;
        }
        .af-sol-toc-n {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: #d1bbfb;
        }
        .af-sol-toc-name {
          font-weight: 600;
          font-size: 15px;
        }
        .af-sol-toc-t {
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.48);
        }

        .af-sol-sec {
          padding: clamp(72px, 8vw, 112px) 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-sol-step {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.48);
          display: inline-block;
          margin-bottom: 14px;
        }
        .af-sol-step b {
          color: #d1bbfb;
          margin-right: 8px;
        }
        .af-sol-h2 {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(2rem, 3.8vw, 3.2rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          line-height: 1.08;
          margin: 0 0 16px;
        }
        .af-sol-hl {
          color: #d1bbfb;
        }
        .af-sol-shead {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 44px;
        }
        .af-sol-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .af-sol-chips li {
          font-size: 12.5px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.78);
        }

        .af-sol-list {
          display: flex;
          flex-direction: column;
        }
        .af-sol-row {
          display: grid;
          grid-template-columns: 56px 1.4fr 0.9fr 36px;
          gap: 24px;
          align-items: center;
          padding: 28px 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-decoration: none;
          color: #ffffff;
          transition: background 0.2s ease, border-color 0.2s ease;
        }
        .af-sol-row:last-child {
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-sol-row:hover {
          background: rgba(255, 255, 255, 0.03);
        }
        .af-sol-row-n {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 13px;
          color: #d1bbfb;
        }
        .af-sol-row-cat {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
          display: block;
          margin-bottom: 6px;
        }
        .af-sol-row-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0 0 6px;
        }
        .af-sol-row-short {
          font-size: 14.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.62);
          margin: 0;
        }
        .af-sol-proof {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .af-sol-proof b {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #d1bbfb;
          white-space: nowrap;
        }
        .af-sol-proof span {
          font-size: 12.5px;
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.6);
        }
        .af-sol-proof em {
          font-style: normal;
          color: rgba(255, 255, 255, 0.4);
        }
        .af-sol-go {
          font-size: 20px;
          color: rgba(255, 255, 255, 0.45);
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .af-sol-row:hover .af-sol-go {
          transform: translateX(4px);
          color: #d1bbfb;
        }

        .af-fit-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .af-fit-col {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 20px;
          padding: 32px;
        }
        .af-fit-col--us {
          border-color: rgba(209, 187, 251, 0.35);
          background: linear-gradient(160deg, rgba(209, 187, 251, 0.08) 0%, #0a0a0e 65%);
        }
        .af-fit-col h3 {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.65);
          margin: 0 0 20px;
        }
        .af-fit-col ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .af-fit-col li {
          display: flex;
          gap: 10px;
          font-size: 15px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.78);
        }

        .af-paths-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }
        .af-path-card {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .af-path-t {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          color: #d1bbfb;
        }
        .af-path-card h3 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          margin: 0;
        }
        .af-path-card p {
          font-size: 14.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.65);
          margin: 0;
          flex: 1;
        }
        .af-link-arrow {
          color: #d1bbfb;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          margin-top: 8px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        @media (max-width: 960px) {
          .af-sol-hero-grid, .af-fit-grid, .af-paths-grid {
            grid-template-columns: 1fr;
          }
          .af-sol-row {
            grid-template-columns: 36px 1fr;
            gap: 12px;
          }
          .af-sol-proof, .af-sol-go {
            grid-column: 2;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="af-sol-hero">
        <div className="af-sol-wrap af-sol-hero-grid">
          <div>
            <h1 className="af-sol-h1">
              Business infrastructure,<br />engineered around you.
            </h1>
            <p className="af-sol-lead">
              AI agents, CRMs, automations, integrations and custom software. Explained in plain language, built in real code, owned by you.
            </p>
            <div className="af-sol-btn-row">
              <button type="button" onClick={openBooking} className="af-btn-primary">
                Book a free audit <span>→</span>
              </button>
              <a href="#all" className="af-btn-ghost">
                Browse solutions
              </a>
            </div>
          </div>

          <nav className="af-sol-toc" aria-label="Solutions">
            <span className="af-sol-figcap">Contents — six things we build, and how long they take</span>
            <ol>
              {solutions.map((x, i) => (
                <li key={x.slug}>
                  <Link to={`${prefix}/solutions/${x.slug}`}>
                    <span className="af-sol-toc-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="af-sol-toc-name">{x.name}</span>
                    <span className="af-sol-toc-t">{x.timeline}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* 01 All solutions */}
      <section className="af-sol-sec" id="all">
        <div className="af-sol-wrap">
          <div className="af-sol-shead">
            <div>
              <span className="af-sol-step"><b>01</b> What we build</span>
              <h2 className="af-sol-h2">
                Pick the problem. <span className="af-sol-hl">We’ll engineer the fix.</span>
              </h2>
            </div>
            <ul className="af-sol-chips">
              {categories.map((c) => <li key={c.id}>{c.name}</li>)}
            </ul>
          </div>

          <div className="af-sol-list">
            {solutions.map((s, i) => {
              const [pi, si] = PROOF_MAP[s.slug] ?? [0, 0]
              const proj = PROJECTS[pi] || PROJECTS[0]
              const stat = (isNl && proj.statsNL ? proj.statsNL : proj.stats)[si] || proj.stats[0]
              return (
                <Link key={s.slug} to={`${prefix}/solutions/${s.slug}`} className="af-sol-row">
                  <span className="af-sol-row-n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <span className="af-sol-row-cat">{catName[s.category]}</span>
                    <h3 className="af-sol-row-name">{s.name}</h3>
                    <p className="af-sol-row-short">{s.short}</p>
                  </div>
                  <div className="af-sol-proof">
                    <b>{stat.value}</b>
                    <span>{stat.label}<br /><em>{proj.client}</em></span>
                  </div>
                  <span className="af-sol-go" aria-hidden="true">→</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* 02 Honest fit */}
      <section className="af-sol-sec">
        <div className="af-sol-wrap">
          <div className="af-sol-shead">
            <div>
              <span className="af-sol-step"><b>02</b> Honest fit</span>
              <h2 className="af-sol-h2">
                Platform or custom? <span className="af-sol-hl">We’ll tell you.</span>
              </h2>
            </div>
            <p className="af-sol-lead" style={{ margin: 0 }}>
              Custom isn’t always the answer. We’ll say so in the audit, even when the answer isn’t us.
            </p>
          </div>

          <div className="af-fit-grid">
            <div className="af-fit-col">
              <h3>An off-the-shelf tool is enough when</h3>
              <ul>
                <li><span>✕</span><span>The process is standard and rarely changes</span></li>
                <li><span>✕</span><span>Volume is low, so per-task fees stay small</span></li>
                <li><span>✕</span><span>Nothing breaks if it fails for a day</span></li>
                <li><span>✕</span><span>You just need a simple CRM out of the box</span></li>
              </ul>
            </div>
            <div className="af-fit-col af-fit-col--us">
              <h3>Custom pays for itself when</h3>
              <ul>
                <li><span>✓</span><span><b>Your process is your edge</b>, and tools force you to change it</span></li>
                <li><span>✓</span><span><b>Volume is high</b>, so subscriptions keep climbing</span></li>
                <li><span>✓</span><span><b>It’s business-critical</b> and needs tests, monitoring and alerts</span></li>
                <li><span>✓</span><span><b>Data spans many systems</b> that must agree</span></li>
                <li><span>✓</span><span><b>AI needs your data</b> and clear guardrails to be trusted</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Ways to start */}
      <section className="af-sol-sec">
        <div className="af-sol-wrap">
          <div className="af-sol-shead">
            <div>
              <span className="af-sol-step"><b>03</b> Ways to start</span>
              <h2 className="af-sol-h2">Three ways in.</h2>
            </div>
          </div>

          <div className="af-paths-grid">
            <div className="af-path-card">
              <span className="af-path-t">01 · Free · 30 min</span>
              <h3>Audit</h3>
              <p>We map your workflows and hand you a written roadmap: what to automate first, what it saves, what it costs.</p>
              <button type="button" onClick={openBooking} className="af-link-arrow" style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>
                Book the audit <span>→</span>
              </button>
            </div>
            <div className="af-path-card">
              <span className="af-path-t">02 · Fixed price · 3 days to 4 weeks</span>
              <h3>Build</h3>
              <p>Prototype, build and deploy one system end to end. Weekly demos, a fixed quote, code you own.</p>
              <Link to={`${prefix}/portfolio`} className="af-link-arrow">
                See past builds <span>→</span>
              </Link>
            </div>
            <div className="af-path-card">
              <span className="af-path-t">03 · Monthly · optional</span>
              <h3>Care</h3>
              <p>We monitor, fix and keep improving your systems. A direct line to the engineers who built them.</p>
              <Link to={`${prefix}/pricing`} className="af-link-arrow">
                How pricing works <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection lang={lang} />
    </main>
  )
}
