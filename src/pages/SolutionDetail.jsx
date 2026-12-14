import { useEffect, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { solutions, categories } from '../data/claudeSolutions'
import { PROJECTS } from '../data/projectsData'
import CTASection from '../components/CTASection'

const CASE_INDEX_MAP = {
  homemade: 0,
  support: 5,
  logistics: 6,
  leadgen: 7,
  outreach: 9,
}

export default function SolutionDetail({ lang = 'en' }) {
  const { slug } = useParams()
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''
  const [openFaq, setOpenFaq] = useState(0)

  useEffect(() => {
    window.scrollTo(0, 0)
    setOpenFaq(0)
  }, [slug, lang])

  const s = solutions.find((x) => x.slug === slug)
  if (!s) return <Navigate to={`${prefix}/solutions`} replace />

  useEffect(() => {
    document.title = `${s.name} - AutoFlow Studio`
  }, [s.name])

  const cat = categories.find((c) => c.id === s.category)
  const idx = solutions.indexOf(s)
  const related = [1, 2, 3].map((k) => solutions[(idx + k) % solutions.length])
  const proj = PROJECTS[CASE_INDEX_MAP[s.caseId] ?? 0] || PROJECTS[0]
  const projStats = (isNl && proj.statsNL ? proj.statsNL : proj.stats).slice(0, 3)

  const openBooking = () => window.dispatchEvent(new CustomEvent('open-booking'))

  let stepNum = 0
  const nextStep = () => String(++stepNum).padStart(2, '0')

  return (
    <main className="main-content af-sd-page">
      <style>{`
        .af-sd-page {
          background: #050505;
          color: #ffffff;
        }
        .af-sd-wrap {
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .af-sd-hero {
          padding: clamp(128px, 14vw, 176px) 0 clamp(56px, 6vw, 84px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: radial-gradient(ellipse 70% 50% at 75% 20%, rgba(209, 187, 251, 0.08) 0%, transparent 65%), #050505;
        }
        .af-sd-crumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.45);
          margin-bottom: 20px;
        }
        .af-sd-crumb a {
          color: rgba(255, 255, 255, 0.65);
          text-decoration: none;
        }
        .af-sd-crumb a:hover {
          color: #d1bbfb;
        }
        .af-sd-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(32px, 5vw, 60px);
          align-items: center;
        }
        .af-sd-eyebrow {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #d1bbfb;
          margin-bottom: 14px;
          display: block;
        }
        .af-sd-h1 {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(2.5rem, 4.8vw, 4.2rem);
          font-weight: 700;
          line-height: 1.04;
          letter-spacing: -0.03em;
          margin: 0 0 20px;
        }
        .af-sd-lead {
          font-family: 'Inter', sans-serif;
          font-size: clamp(1rem, 1.15vw, 1.12rem);
          line-height: 1.65;
          color: rgba(255, 255, 255, 0.66);
          margin: 0 0 32px;
          max-width: 54ch;
        }
        .af-btn-row {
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
          display: inline-flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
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

        .af-run-box {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
        }
        .af-run-label {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: rgba(255, 255, 255, 0.45);
          display: block;
          margin-bottom: 12px;
        }
        .af-run-title {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12.5px;
          color: #d1bbfb;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 12px;
        }
        .af-run-steps {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
        }
        .af-run-step {
          display: grid;
          grid-template-columns: 64px 130px 1fr;
          gap: 10px;
          padding: 6px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
        }
        .af-run-time { color: rgba(255, 255, 255, 0.4); }
        .af-run-act { color: #ffffff; font-weight: 600; }
        .af-run-det { color: rgba(255, 255, 255, 0.65); }
        .af-run-done {
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: #4ade80;
        }

        .af-sd-meta {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-top: 40px;
          padding-top: 28px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-sd-meta dt {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
          margin-bottom: 6px;
        }
        .af-sd-meta dd {
          margin: 0;
          font-size: 14.5px;
          color: #ffffff;
        }

        .af-sd-sec {
          padding: clamp(68px, 7.5vw, 104px) 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-sd-step {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.48);
          display: inline-block;
          margin-bottom: 12px;
        }
        .af-sd-step b { color: #d1bbfb; margin-right: 8px; }
        .af-sd-h2 {
          font-family: 'Space Grotesk', 'Inter', sans-serif;
          font-size: clamp(1.9rem, 3.6vw, 3rem);
          font-weight: 700;
          letter-spacing: -0.025em;
          line-height: 1.08;
          margin: 0 0 28px;
        }

        .af-pgrid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        .af-pgrid li {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 16px;
          padding: 24px;
        }
        .af-pgrid li span {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: #d1bbfb;
          display: block;
          margin-bottom: 10px;
        }
        .af-pgrid li p {
          margin: 0;
          font-size: 15px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.8);
        }

        .af-jobs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 24px;
        }
        .af-job-card {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 24px;
        }
        .af-job-card h3 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.3rem;
          margin: 6px 0 16px;
        }
        .af-job-card dl {
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .af-job-card dt {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
        }
        .af-job-card dd {
          margin: 2px 0 0;
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.82);
        }
        .af-guard-box {
          background: #0a0a0e;
          border: 1px solid rgba(209, 187, 251, 0.25);
          border-radius: 18px;
          padding: 24px;
        }
        .af-guard-head {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.65);
        }
        .af-guard-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 14px;
        }
        .af-guard-lvl {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          padding: 3px 10px;
          border-radius: 999px;
          background: rgba(209, 187, 251, 0.14);
          color: #e9ddff;
        }

        .af-how-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .af-how-card {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 16px;
          padding: 22px;
        }
        .af-how-dot {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(209, 187, 251, 0.16);
          color: #d1bbfb;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .af-how-card h3 {
          font-size: 1.08rem;
          margin: 0 0 8px;
        }
        .af-how-card p {
          font-size: 13.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.65);
          margin: 0;
        }

        .af-proof-card {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 32px;
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 28px;
          align-items: center;
        }
        .af-proof-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }
        .af-proof-stat {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 14px;
        }
        .af-proof-stat b {
          display: block;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.6rem;
          color: #d1bbfb;
        }
        .af-proof-stat span {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }

        .af-faq-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .af-faq-item {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 14px;
          overflow: hidden;
        }
        .af-faq-q {
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          color: #ffffff;
          padding: 18px 20px;
          font-size: 15.5px;
          font-weight: 600;
          display: flex;
          justify-content: space-between;
          cursor: pointer;
        }
        .af-faq-a {
          padding: 0 20px 18px;
          font-size: 14.5px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.68);
        }

        .af-related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
          margin-top: 20px;
        }
        .af-related-card {
          background: #0a0a0e;
          border: 1px solid rgba(255, 255, 255, 0.09);
          border-radius: 16px;
          padding: 22px;
          text-decoration: none;
          color: #ffffff;
          transition: border-color 0.2s ease;
        }
        .af-related-card:hover {
          border-color: rgba(209, 187, 251, 0.45);
        }
        .af-related-card h3 {
          font-size: 1.15rem;
          margin: 8px 0;
        }
        .af-related-card p {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.62);
          margin: 0;
        }

        @media (max-width: 960px) {
          .af-sd-hero-grid, .af-sd-meta, .af-pgrid, .af-jobs-grid, .af-how-grid, .af-proof-card, .af-related-grid {
            grid-template-columns: 1fr;
          }
          .af-run-step {
            grid-template-columns: 1fr;
            gap: 2px;
          }
        }
      `}</style>

      {/* Hero */}
      <section className="af-sd-hero">
        <div className="af-sd-wrap">
          <nav className="af-sd-crumb" aria-label="Breadcrumb">
            <Link to={`${prefix}/solutions`}>Solutions</Link>
            <span>/</span>
            <span>{s.name}</span>
          </nav>

          <div className="af-sd-hero-grid">
            <div>
              <span className="af-sd-eyebrow">{cat?.name}</span>
              <h1 className="af-sd-h1">
                {s.headline[0]}<br />{s.headline[1]}
              </h1>
              <p className="af-sd-lead">{s.lead}</p>
              <div className="af-btn-row">
                <button type="button" onClick={openBooking} className="af-btn-primary">
                  Book a free audit <span>→</span>
                </button>
                <a href="#proof" className="af-btn-ghost">
                  See the results
                </a>
              </div>
            </div>

            <div className="af-run-box">
              <span className="af-run-label">What it looks like running</span>
              <div className="af-run-title">{s.run.title}</div>
              <div className="af-run-steps">
                {s.run.steps.map(([time, act, det], i) => (
                  <div key={i} className="af-run-step">
                    <span className="af-run-time">{time}</span>
                    <span className="af-run-act">{act}</span>
                    <span className="af-run-det">{det}</span>
                  </div>
                ))}
              </div>
              <div className="af-run-done">✓ {s.run.done}</div>
            </div>
          </div>

          <dl className="af-sd-meta">
            <div><dt>Timeline</dt><dd>{s.timeline}</dd></div>
            <div><dt>Typical stack</dt><dd>{s.stack.join(' · ')}</dd></div>
            <div><dt>Ownership</dt><dd>Your code, your data, your repo</dd></div>
          </dl>
        </div>
      </section>

      {/* Problem */}
      <section className="af-sd-sec">
        <div className="af-sd-wrap">
          <span className="af-sd-step"><b>{nextStep()}</b> The problem</span>
          <h2 className="af-sd-h2">{s.problem.title}</h2>
          <ol className="af-pgrid">
            {s.problem.points.map((p, i) => (
              <li key={i}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Optional Job Descriptions + Guardrails */}
      {s.jobs && (
        <section className="af-sd-sec">
          <div className="af-sd-wrap">
            <span className="af-sd-step"><b>{nextStep()}</b> Job descriptions</span>
            <h2 className="af-sd-h2">Every agent gets <span style={{ color: '#d1bbfb' }}>a job description.</span></h2>
            <div className="af-jobs-grid">
              {s.jobs.map((j) => (
                <article key={j.role} className="af-job-card">
                  <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#d1bbfb' }}>ROLE</span>
                  <h3>{j.role}</h3>
                  <dl>
                    <div><dt>Runs</dt><dd>{j.runs}</dd></div>
                    <div><dt>Works in</dt><dd>{j.touches}</dd></div>
                    <div><dt>Asks first</dt><dd>{j.approval}</dd></div>
                    <div><dt>First job</dt><dd>{j.first}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
            <div className="af-guard-box">
              <div className="af-guard-head">
                <span>Permissions · support agent</span>
                <span>You set these. You can change them anytime.</span>
              </div>
              {s.guardrails.map(([action, level]) => (
                <div key={action} className="af-guard-row">
                  <span>{action}</span>
                  <span className="af-guard-lvl">{level}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How we build it */}
      <section className="af-sd-sec">
        <div className="af-sd-wrap">
          <span className="af-sd-step"><b>{nextStep()}</b> How we build it</span>
          <h2 className="af-sd-h2">Engineered, <span style={{ color: '#d1bbfb' }}>not assembled.</span></h2>
          <div className="af-how-grid">
            {s.how.map((h, i) => (
              <div key={h.title} className="af-how-card">
                <span className="af-how-dot">{i + 1}</span>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="af-sd-sec" id="proof">
        <div className="af-sd-wrap">
          <span className="af-sd-step"><b>{nextStep()}</b> Proof</span>
          <h2 className="af-sd-h2">Built before. <span style={{ color: '#d1bbfb' }}>Measured after.</span></h2>
          <div className="af-proof-card">
            <div>
              <span style={{ fontFamily: 'monospace', fontSize: '11.5px', color: '#d1bbfb' }}>{proj.category}</span>
              <h3 style={{ fontSize: '1.6rem', margin: '8px 0' }}>
                {isNl && proj.titleNL ? proj.titleNL : proj.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, margin: '0 0 20px' }}>
                {isNl && proj.subtitleNL ? proj.subtitleNL : proj.subtitle}
              </p>
              <Link to={`${prefix}/projects/${proj.slug}`} className="af-btn-ghost">
                Read case study →
              </Link>
            </div>
            <div className="af-proof-stats">
              {projStats.map((st) => (
                <div key={st.label} className="af-proof-stat">
                  <b>{st.value}</b>
                  <span>{st.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Related */}
      <section className="af-sd-sec">
        <div className="af-sd-wrap">
          <span className="af-sd-step"><b>{nextStep()}</b> FAQ</span>
          <h2 className="af-sd-h2">Good <span style={{ color: '#d1bbfb' }}>questions.</span></h2>
          <div className="af-faq-list">
            {s.faq.map(([q, a], i) => (
              <div key={q} className="af-faq-item">
                <button type="button" className="af-faq-q" onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{q}</span>
                  <span style={{ color: '#d1bbfb' }}>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div className="af-faq-a">{a}</div>}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '64px' }}>
            <span className="af-sd-step">Often built together</span>
            <div className="af-related-grid">
              {related.map((r) => (
                <Link key={r.slug} to={`${prefix}/solutions/${r.slug}`} className="af-related-card">
                  <span style={{ fontFamily: 'monospace', fontSize: '11px', color: '#d1bbfb' }}>
                    {categories.find((x) => x.id === r.category)?.name}
                  </span>
                  <h3>{r.name}</h3>
                  <p>{r.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection lang={lang} />
    </main>
  )
}
