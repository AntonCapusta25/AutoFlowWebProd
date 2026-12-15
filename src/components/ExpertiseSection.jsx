import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { categories } from '../data/claudeSolutions'

const CAP_LINKS = {
  ai: [{ slug: 'ai-agents', label: 'AI Agents' }],
  software: [{ slug: 'custom-crm', label: 'Custom CRM Systems' }],
  automation: [{ slug: 'workflow-automation', label: 'Workflow Automation' }],
  data: [
    { slug: 'api-integrations', label: 'API & Data Integrations' },
    { slug: 'lead-generation', label: 'Lead Generation' },
  ],
  apps: [{ slug: 'custom-software', label: 'Custom Software' }],
}

function VisualScene({ activeIdx, isNl }) {
  if (activeIdx === 0) {
    // 01 AI Systems — silky staggered entrance + gentle breathing approval
    const ease = [0.22, 1, 0.36, 1]
    return (
      <div className="af-exp-scene">
        <div className="af-exp-ai-card">
          <motion.div
            className="af-exp-ai-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease }}
          >
            <span className="af-exp-tag-dark">WhatsApp</span>
            <span>&quot;Where is order #3482?&quot;</span>
          </motion.div>
          <motion.div
            className="af-exp-ai-line"
            animate={{ opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="af-exp-ai-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease }}
          >
            <span className="af-exp-tag-lilac">AI Agent</span>
            <span>Tracking looked up · Reply drafted</span>
          </motion.div>
          <motion.div
            className="af-exp-ai-line"
            animate={{ opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: 0.5, ease: 'easeInOut' }}
          />
          <motion.div
            className="af-exp-ai-row"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.24, ease }}
          >
            <span>✓ {isNl ? 'Wacht op jouw akkoord' : 'Waiting for your approval'}</span>
            <motion.span
              className="af-exp-pill-btn"
              animate={{ scale: [1, 1.045, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              {isNl ? 'Goedkeuren' : 'Approve'}
            </motion.span>
          </motion.div>
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'AI DIE ECHT WERK DOET, MET MENSELIJK TOEZICHT' : 'AI THAT DOES REAL WORK, WITH HUMAN GUARDRAILS'}
        </p>
      </div>
    )
  }

  if (activeIdx === 1) {
    // 02 Business Software — spring bar chart + gentle breathing active column
    const barHeights = [38, 52, 46, 68, 58, 74, 66, 84, 79, 95]
    return (
      <div className="af-exp-scene">
        <div className="af-exp-crm-card">
          <div className="af-exp-crm-kpis">
            <div>
              <small>Pipeline</small>
              <strong>€148k</strong>
            </div>
            <div>
              <small>Won</small>
              <strong>23</strong>
            </div>
            <div>
              <small>Win rate</small>
              <strong>38%</strong>
            </div>
          </div>
          <div className="af-exp-crm-bars">
            {barHeights.map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: '10%' }}
                animate={{
                  height: i === 9 ? [`${h - 8}%`, `${h}%`, `${h - 8}%`] : `${h}%`,
                }}
                transition={
                  i === 9
                    ? { duration: 3, repeat: Infinity, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 110, damping: 18, delay: i * 0.04 }
                }
                style={{
                  background: i === 9 ? '#d1bbfb' : 'rgba(209, 187, 251, 0.22)',
                }}
              />
            ))}
          </div>
          <p className="af-exp-crm-foot">
            {isNl ? 'JOUW PROCES, JOUW VELDEN, JOUW RAPPORTEN' : 'YOUR PROCESS, YOUR FIELDS, YOUR REPORTS'}
          </p>
        </div>
      </div>
    )
  }

  if (activeIdx === 2) {
    // 03 Workflow Automation — seamless one-way packet glide with fade at ends
    const nodes = ['Inbox', 'Read', 'Match', 'Book']
    return (
      <div className="af-exp-scene">
        <div className="af-exp-flow-wrap">
          <motion.div
            className="af-exp-flow-packet"
            animate={{
              left: ['4%', '96%'],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{
              duration: 3.4,
              repeat: Infinity,
              ease: 'linear',
              times: [0, 0.1, 0.5, 0.9, 1],
            }}
          />
          <div className="af-exp-flow-row">
            {nodes.map((label, idx) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                <motion.span
                  className="af-exp-flow-node"
                  animate={{
                    backgroundColor: ['#ffffff', '#141418', '#ffffff'],
                    color: ['#09090b', '#ffffff', '#09090b'],
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.65,
                    repeatDelay: 0.8,
                  }}
                >
                  {label}
                </motion.span>
                {idx < nodes.length - 1 && <span className="af-exp-flow-line" />}
              </div>
            ))}
          </div>
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'DRAAIT ELKE KEER DAT EEN FACTUUR BINNENKOMT' : 'RUNS EVERY TIME AN INVOICE LANDS'}
        </p>
      </div>
    )
  }

  if (activeIdx === 3) {
    // 04 Data & Integrations — gentle continuous float
    const targets = ['CRM', 'Accounting', 'Stock']
    return (
      <div className="af-exp-scene">
        <div className="af-exp-hook-wrap">
          <motion.div
            className="af-exp-hook-top"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            POST /webhooks/order.paid
          </motion.div>
          <motion.div
            className="af-exp-hook-branch"
            animate={{ opacity: [0.45, 0.95, 0.45] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="af-exp-hook-targets">
            {targets.map((name, idx) => (
              <motion.span
                key={name}
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, delay: idx * 0.35, ease: 'easeInOut' }}
              >
                {name} <b>✓</b>
              </motion.span>
            ))}
          </div>
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'ÉÉN EVENT, ELK SYSTEEM BIJGEWERKT' : 'ONE EVENT, EVERY SYSTEM UPDATED'}
        </p>
      </div>
    )
  }

  // 05 Custom Applications
  const rows = [
    ['iOS · Android · Web', '● Live'],
    ['24-Market EU Scraper', '● 24/7'],
    ['Native Kotlin POS', '● Synced'],
  ]
  const ease = [0.22, 1, 0.36, 1]
  return (
    <div className="af-exp-scene">
      <div className="af-exp-apps-card">
        {rows.map(([label, status], idx) => (
          <motion.div
            key={label}
            className="af-exp-apps-row"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.09, ease }}
          >
            <span>{label}</span>
            <motion.span
              className="af-exp-live-dot"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.35, ease: 'easeInOut' }}
            >
              {status}
            </motion.span>
          </motion.div>
        ))}
      </div>
      <p className="af-exp-scene-cap">
        {isNl ? 'MAATWERK APPLICATIES IN VOLLEDIG EIGENDOM' : 'CUSTOM APPLICATIONS IN CODE YOU OWN'}
      </p>
    </div>
  )
}

export default function ExpertiseSection({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const prefix = isNl ? '/nl' : ''
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section id="services" className="af-exp-sec">
      <style>{`
        .af-exp-sec {
          background: #050505;
          color: #ffffff;
          padding: clamp(60px, 7.5vh, 130px) clamp(16px, 3vw, 24px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .af-exp-wrap {
          max-width: 1240px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.02fr 0.98fr;
          gap: clamp(36px, 5vw, 72px);
          align-items: start;
        }
        .af-exp-eyebrow {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 11.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.5);
          display: block;
          margin-bottom: 14px;
        }
        .af-exp-h2 {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: clamp(2.1rem, min(4.2vw, 6.4vh), 3.8rem);
          font-weight: 400;
          line-height: 1.02;
          letter-spacing: 0.02em;
          margin: 0 0 clamp(22px, 3vh, 36px);
          color: #ffffff;
        }
        .af-exp-dim {
          color: rgba(255, 255, 255, 0.42);
        }
        .af-exp-list {
          list-style: none;
          margin: 0;
          padding: 0;
          min-height: 440px;
        }
        .af-exp-stage {
          min-height: 440px;
          display: flex;
          align-items: center;
        }
        .af-exp-item {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .af-exp-item:last-child {
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        .af-exp-btn {
          width: 100%;
          background: transparent;
          border: none;
          padding: clamp(14px, 1.9vh, 22px) 4px;
          display: grid;
          grid-template-columns: 40px 1fr 24px;
          align-items: center;
          text-align: left;
          cursor: pointer;
          color: rgba(255, 255, 255, 0.58);
          transition: color 0.2s ease;
        }
        .af-exp-item.is-on .af-exp-btn,
        .af-exp-btn:hover {
          color: #ffffff;
        }
        .af-exp-num {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          color: #d1bbfb;
        }
        .af-exp-name {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: clamp(1.35rem, 2vw, 1.75rem);
          font-weight: 400;
          letter-spacing: 0.02em;
        }
        .af-exp-sign {
          font-size: 20px;
          font-weight: 400;
          text-align: right;
          color: rgba(255, 255, 255, 0.5);
        }
        .af-exp-body {
          padding: 0 0 22px 40px;
        }
        .af-exp-body p {
          margin: 0 0 12px;
          font-size: 14.5px;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.68);
          max-width: 44ch;
        }
        .af-exp-links {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }
        .af-exp-link {
          font-size: 13.5px;
          font-weight: 600;
          color: #d1bbfb;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .af-exp-link:hover {
          text-decoration: underline;
        }

        /* Right Visual Card (Lavender Glass Stage like reference video) */
        .af-exp-stage {
          background: linear-gradient(145deg, #eee6ff 0%, #dfd0ff 100%);
          border-radius: 24px;
          min-height: clamp(320px, 44vh, 440px);
          padding: clamp(24px, 3vw, 36px);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0, 0, 0, 0.65);
        }
        .af-exp-scene {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .af-exp-scene-cap {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 10.5px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #4c1d95;
          margin: 0;
          text-align: center;
        }

        /* Flow scene */
        .af-exp-flow-wrap {
          position: relative;
          padding: 10px 0;
        }
        .af-exp-flow-packet {
          position: absolute;
          top: 50%;
          width: 12px;
          height: 12px;
          margin-top: -6px;
          border-radius: 50%;
          background: #d1bbfb;
          box-shadow: 0 0 14px rgba(209, 187, 251, 0.75);
          z-index: 3;
          pointer-events: none;
        }
        .af-exp-flow-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0;
          flex-wrap: wrap;
          position: relative;
          z-index: 2;
        }
        .af-exp-flow-node {
          background: #ffffff;
          color: #09090b;
          font-family: 'Inter', sans-serif;
          font-size: 13.5px;
          font-weight: 600;
          padding: 12px 18px;
          border-radius: 10px;
          box-shadow: 0 10px 24px rgba(76, 29, 149, 0.12);
        }
        .af-exp-flow-node--active {
          background: #141418;
          color: #ffffff;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.28);
        }
        .af-exp-flow-line {
          width: 24px;
          height: 2px;
          background: rgba(109, 40, 217, 0.35);
        }

        /* CRM scene */
        .af-exp-crm-card {
          width: 100%;
          max-width: 400px;
          background: #ffffff;
          color: #09090b;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 20px 50px rgba(76, 29, 149, 0.16);
        }
        .af-exp-crm-kpis {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }
        .af-exp-crm-kpis small {
          display: block;
          font-size: 11px;
          color: #71717a;
          margin-bottom: 4px;
        }
        .af-exp-crm-kpis strong {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.55rem;
          color: #09090b;
        }
        .af-exp-crm-bars {
          height: 76px;
          display: grid;
          grid-template-columns: repeat(10, 1fr);
          gap: 6px;
          align-items: end;
          margin-bottom: 14px;
        }
        .af-exp-crm-bars span {
          border-radius: 4px;
          display: block;
        }
        .af-exp-crm-foot {
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.12em;
          color: #6d28d9;
          margin: 0;
          text-align: center;
        }

        /* Webhook scene */
        .af-exp-hook-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
        }
        .af-exp-hook-top {
          background: #111115;
          color: #ffffff;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 12px;
          padding: 12px 20px;
          border-radius: 10px;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
        }
        .af-exp-hook-branch {
          width: 66%;
          height: 24px;
          border-left: 1.5px solid rgba(109, 40, 217, 0.35);
          border-right: 1.5px solid rgba(109, 40, 217, 0.35);
          border-top: 1.5px solid rgba(109, 40, 217, 0.35);
          margin-top: 14px;
          border-radius: 8px 8px 0 0;
        }
        .af-exp-hook-targets {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          justify-content: center;
        }
        .af-exp-hook-targets span {
          background: #ffffff;
          color: #09090b;
          font-size: 13px;
          font-weight: 600;
          padding: 11px 16px;
          border-radius: 10px;
          box-shadow: 0 10px 24px rgba(76, 29, 149, 0.12);
        }
        .af-exp-hook-targets b {
          color: #16a34a;
          margin-left: 4px;
        }

        /* AI & Apps scenes */
        .af-exp-ai-card, .af-exp-apps-card {
          width: 100%;
          max-width: 390px;
          background: #ffffff;
          color: #09090b;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 20px 50px rgba(76, 29, 149, 0.16);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .af-exp-ai-row, .af-exp-apps-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-size: 13px;
          padding: 10px 12px;
          border-radius: 10px;
          background: #f8f7fc;
        }
        .af-exp-ai-line {
          width: 2px;
          height: 10px;
          background: #ddd6fe;
          margin: 0 auto;
        }
        .af-exp-tag-dark {
          background: #141418;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 6px;
        }
        .af-exp-tag-lilac {
          background: #ede9fe;
          color: #6d28d9;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 6px;
        }
        .af-exp-pill-btn {
          background: #141418;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          padding: 5px 10px;
          border-radius: 999px;
        }
        .af-exp-live-dot {
          font-family: ui-monospace, monospace;
          font-size: 11.5px;
          color: #16a34a;
          font-weight: 600;
        }

        @media (max-width: 960px) {
          .af-exp {
            padding: 64px 16px;
          }
          .af-exp-wrap {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .af-exp-h2 {
            font-size: clamp(1.85rem, 6.8vw, 2.5rem);
            line-height: 1.08;
            margin-bottom: 28px;
          }
          .af-exp-btn {
            padding: 18px 0;
            grid-template-columns: 32px 1fr 24px;
            gap: 10px;
          }
          .af-exp-body {
            padding: 0 0 20px 42px;
          }
          .af-exp-stage {
            min-height: 290px;
            padding: 20px;
          }
        }
      `}</style>

      <div className="af-exp-wrap">
        <div>
          <h2 className="af-exp-h2">
            {isNl ? (
              <>Vijf dingen die we het meest bouwen. <span className="af-exp-dim">Elk begint bij jouw proces.</span></>
            ) : (
              <>Five things we build most. <span className="af-exp-dim">Each one starts from your process.</span></>
            )}
          </h2>

          <ol className="af-exp-list">
            {categories.map((c, i) => {
              const isOn = activeIdx === i
              return (
                <li
                  key={c.id}
                  className={`af-exp-item${isOn ? ' is-on' : ''}`}
                  onMouseEnter={() => setActiveIdx(i)}
                >
                  <button
                    type="button"
                    className="af-exp-btn"
                    aria-expanded={isOn}
                    onClick={() => setActiveIdx(i)}
                  >
                    <span className="af-exp-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="af-exp-name">{c.name}</span>
                    <span className="af-exp-sign">{isOn ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOn && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="af-exp-body">
                          <p>{c.blurb}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="af-exp-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%' }}
            >
              <VisualScene activeIdx={activeIdx} isNl={isNl} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
