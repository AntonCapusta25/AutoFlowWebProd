import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion'

const CRM_URL = 'https://crm.autoflowstudio.net/'

function CrmVisualScene({ activeIdx, isNl }) {
  const ease = [0.22, 1, 0.36, 1]

  if (activeIdx === 0) {
    // 01 Contacts, Companies & Deals
    const rows = [
      ['Homemade B.V.', 'Active Deal', '#d1bbfb'],
      ["Was 'm Wel", 'Won · Live', '#22c55e'],
      ['Rijschool Teez', 'Onboarding', '#94a3b8'],
    ]
    return (
      <div className="af-exp-scene">
        <div className="af-exp-apps-card">
          {rows.map(([company, badge, dot], idx) => (
            <motion.div
              key={company}
              className="af-exp-apps-row"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease }}
            >
              <span>{company}</span>
              <span style={{ color: dot, fontFamily: "ui-monospace, 'SF Mono', monospace", fontSize: '11.5px' }}>
                ● {badge}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'KLANTEN, BEDRIJVEN & DEALS OP ÉÉN PLEK' : 'CONTACTS, COMPANIES & DEALS IN ONE PLACE'}
        </p>
      </div>
    )
  }

  if (activeIdx === 1) {
    // 02 Visual Sales Pipeline
    const cols = [
      { stage: isNl ? 'Nieuw' : 'New', count: '12', active: false },
      { stage: isNl ? 'Offerte' : 'Proposal', count: '6', active: true },
      { stage: isNl ? 'Akkoord' : 'Won', count: '9', active: false },
    ]
    return (
      <div className="af-exp-scene">
        <div className="af-crm-kanban">
          {cols.map((col, idx) => (
            <motion.div
              key={col.stage}
              className={`af-crm-col${col.active ? ' is-accent' : ''}`}
              animate={{ y: col.active ? [0, -5, 0] : 0 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: idx * 0.25 }}
            >
              <div className="af-crm-col-top">
                <span>{col.stage}</span>
                <b>{col.count}</b>
              </div>
              <div className="af-crm-card-sk" />
              <div className="af-crm-card-sk short" />
            </motion.div>
          ))}
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'SLEEP DEALS DOOR JE EIGEN VERKOOPFASES' : 'VISUAL PIPELINE BUILT FOR FAST FOLLOW-UPS'}
        </p>
      </div>
    )
  }

  if (activeIdx === 2) {
    // 03 Tasks, Reminders & Follow-Ups
    const tasks = [
      isNl ? 'Offerte opvolgen · 14:00' : 'Follow up proposal · 14:00',
      isNl ? 'Onboarding call plannen' : 'Schedule onboarding call',
      isNl ? 'Factuur automatisch verstuurd ✓' : 'Invoice dispatched automatically ✓',
    ]
    return (
      <div className="af-exp-scene">
        <div className="af-exp-ai-card">
          {tasks.map((task, idx) => (
            <motion.div
              key={task}
              className="af-exp-ai-row"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.1, ease }}
            >
              <span>{task}</span>
              <span className={idx === 2 ? 'af-exp-tag-lilac' : 'af-exp-tag-dark'}>
                {idx === 2 ? (isNl ? 'Klaar' : 'Done') : (isNl ? 'Vandaag' : 'Today')}
              </span>
            </motion.div>
          ))}
        </div>
        <p className="af-exp-scene-cap">
          {isNl ? 'NOOIT MEER EEN LEAD OF OPVOLGING VERGETEN' : 'ZERO DROPPED LEADS OR MISSED FOLLOW-UPS'}
        </p>
      </div>
    )
  }

  if (activeIdx === 3) {
    // 04 Business Overview Dashboard
    const bars = [32, 46, 40, 58, 52, 74, 68, 86, 80, 96]
    return (
      <div className="af-exp-scene">
        <div className="af-exp-crm-card">
          <div className="af-exp-crm-top">
            <div>
              <span className="af-exp-crm-label">{isNl ? 'DEZE MAAND' : 'THIS MONTH'}</span>
              <strong className="af-exp-crm-val">€48,200</strong>
            </div>
            <span className="af-exp-crm-pill">Live</span>
          </div>
          <div className="af-exp-crm-bars">
            {bars.map((h, i) => (
              <motion.span
                key={i}
                initial={{ height: '12%' }}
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
            {isNl ? 'DIRECT INZICHT IN OMZET, DEALS & TEAM' : 'REAL-TIME REVENUE, PIPELINE & TEAM METRICS'}
          </p>
        </div>
      </div>
    )
  }

  // 05 €0 Forever · Whole Team
  return (
    <div className="af-exp-scene">
      <motion.div
        className="af-crm-free-card"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="af-exp-tag-lilac">{isNl ? 'GEEN PER-SEAT KOSTEN' : 'NO PER-SEAT TAX'}</span>
        <div className="af-crm-free-price">€0</div>
        <p className="af-crm-free-sub">
          {isNl
            ? 'Voor je hele team · Import & export altijd mogelijk'
            : 'Free forever for your whole team · No credit card'}
        </p>
      </motion.div>
      <p className="af-exp-scene-cap">
        {isNl ? 'PROPER SOFTWARE VANAF DAG ÉÉN' : 'PROPER SOFTWARE FROM DAY ONE'}
      </p>
    </div>
  )
}

export default function FreeCrmSection({ lang = 'en' }) {
  const isNl = lang === 'nl'
  const [activeIdx, setActiveIdx] = useState(0)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 24,
    restDelta: 0.001,
  })
  const wrapScale = useTransform(smooth, [0.05, 0.36, 0.74, 0.96], [0.72, 1, 1, 0.92])
  const wrapOpacity = useTransform(smooth, [0.05, 0.28, 0.76, 0.95], [0, 1, 1, 0.2])
  const wrapY = useTransform(smooth, [0.05, 0.36, 0.74, 0.96], [48, 0, 0, -24])

  const benefits = isNl
    ? [
      {
        id: 'contacts',
        name: 'Contacten, Bedrijven & Deals',
        blurb: 'Al je klantgeschiedenis, notities, contactpersonen en actieve deals overzichtelijk op één plek.',
      },
      {
        id: 'pipeline',
        name: 'Visuele Verkooppipeline',
        blurb: 'Sleep deals door jouw eigen fases en zie direct waar elke kans staat zonder spreadsheets.',
      },
      {
        id: 'tasks',
        name: 'Taken, Herinneringen & Opvolging',
        blurb: 'Automatische herinneringen en duidelijke dagelijkse taken zodat geen enkele lead wegzakt.',
      },
      {
        id: 'overview',
        name: 'Bedrijfsoverzicht Dashboard',
        blurb: 'Direct zicht op verwachte omzet, conversieratio en teamprestaties in één live overzicht.',
      },
      {
        id: 'free',
        name: '€0 Voor Altijd · Hele Team',
        blurb: 'Geen per-seat belasting en geen verplichte upgrades. Nodig je hele team gratis uit en exporteer altijd.',
      },
    ]
    : [
      {
        id: 'contacts',
        name: 'Contacts, Companies & Deals',
        blurb: 'Keep every client record, conversation note, and active deal organized in one fast workspace.',
      },
      {
        id: 'pipeline',
        name: 'Visual Sales Pipeline',
        blurb: 'Track every opportunity from first inquiry to signed deal with zero spreadsheet clutter.',
      },
      {
        id: 'tasks',
        name: 'Tasks, Reminders & Follow-Ups',
        blurb: 'Clear daily follow-up queues and automated reminders so no warm lead ever slips through.',
      },
      {
        id: 'overview',
        name: 'Business Overview Dashboard',
        blurb: 'Instant visibility into pipeline value, win rates, and team activity without manual reports.',
      },
      {
        id: 'free',
        name: '€0 Forever · Whole Team',
        blurb: 'No per-seat tax, no credit card, and no expiry. Invite your entire team and export anytime.',
      },
    ]

  return (
    <section ref={sectionRef} className="af-crm-sec" id="free-crm" data-nav-theme="light">
      <style>{`
        .af-crm-sec {
          position: relative;
          overflow-x: clip;
          background: transparent;
          color: #0b0b10;
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: clamp(96px, 11vh, 136px) clamp(20px, 4vw, 48px) clamp(72px, 9vh, 110px);
          border-top: none;
        }
        .af-crm-sec .af-exp-h2 {
          color: #0b0b10;
        }
        .af-crm-sec .af-exp-dim {
          color: #6b7280;
        }
        .af-crm-sec .af-exp-item {
          border-top: 1px solid rgba(11, 11, 16, 0.12);
        }
        .af-crm-sec .af-exp-item:last-child {
          border-bottom: 1px solid rgba(11, 11, 16, 0.12);
        }
        .af-crm-sec .af-exp-btn {
          color: rgba(11, 11, 16, 0.58);
        }
        .af-crm-sec .af-exp-btn:hover,
        .af-crm-sec .af-exp-item.is-on .af-exp-btn {
          color: #0b0b10;
        }
        .af-crm-sec .af-exp-num {
          color: #7c5cc4;
        }
        .af-crm-sec .af-exp-sign {
          color: rgba(11, 11, 16, 0.45);
        }
        .af-crm-sec .af-exp-item.is-on .af-exp-sign {
          color: #0b0b10;
        }
        .af-crm-sec .af-exp-body p {
          color: #4b5563;
        }
        .af-crm-sec .af-exp-stage {
          background: #0b0b10;
          border: 1px solid rgba(11, 11, 16, 0.12);
          box-shadow: 0 24px 60px -15px rgba(11, 11, 16, 0.22);
        }
        .af-crm-wrap {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(40px, 6vw, 88px);
          align-items: center;
        }
        .af-crm-cta-row {
          margin-top: 28px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }
        .af-crm-cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 26px;
          border-radius: 999px;
          background: #0b0b10;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
          font-size: 0.95rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 12px 28px -10px rgba(11, 11, 16, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .af-crm-cta-btn:hover {
          transform: translateY(-2px);
          background: #1a1a24;
          box-shadow: 0 18px 36px -12px rgba(11, 11, 16, 0.45);
        }
        .af-crm-kanban {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          width: 100%;
          max-width: 390px;
        }
        .af-crm-col {
          background: #141418;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .af-crm-col.is-accent {
          border-color: rgba(209, 187, 251, 0.45);
          background: rgba(209, 187, 251, 0.08);
        }
        .af-crm-col-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: ui-monospace, 'SF Mono', monospace;
          font-size: 10.5px;
          color: rgba(255, 255, 255, 0.65);
          text-transform: uppercase;
        }
        .af-crm-col-top b {
          color: #d1bbfb;
          font-weight: 700;
        }
        .af-crm-card-sk {
          height: 24px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.08);
        }
        .af-crm-card-sk.short {
          height: 16px;
          width: 72%;
          opacity: 0.65;
        }
        .af-crm-free-card {
          background: #141418;
          border: 1px solid rgba(209, 187, 251, 0.28);
          border-radius: 16px;
          padding: 28px 24px;
          text-align: center;
          width: 100%;
          max-width: 320px;
        }
        .af-crm-free-price {
          font-family: 'Bebas Neue', 'Inter', sans-serif;
          font-size: 4.5rem;
          line-height: 0.95;
          letter-spacing: 0.02em;
          color: #ffffff;
          margin: 14px 0 8px;
        }
        .af-crm-free-sub {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.65);
          margin: 0;
          line-height: 1.5;
        }
        @media (max-width: 960px) {
          .af-crm-sec {
            min-height: auto;
            padding: 84px 16px 72px;
          }
          .af-crm-wrap {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .af-crm-stage-col {
            order: 2;
          }
          .af-crm-acc-col {
            order: 1;
          }
        }
      `}</style>

      <motion.div
        className="af-crm-wrap"
        style={{
          scale: wrapScale,
          opacity: wrapOpacity,
          y: wrapY,
          transformOrigin: 'center center',
          willChange: 'transform, opacity',
        }}
      >
        {/* Left: Animation Stage Box */}
        <div className="af-exp-stage af-crm-stage-col">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              style={{ width: '100%' }}
            >
              <CrmVisualScene activeIdx={activeIdx} isNl={isNl} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Free CRM Benefits Accordion (Opens on Hover) */}
        <div className="af-crm-acc-col">
          <h2 className="af-exp-h2">
            {isNl ? (
              <>AutoFlow CRM. <span className="af-exp-dim">Gratis voor je hele team.</span></>
            ) : (
              <>AutoFlow CRM. <span className="af-exp-dim">Free for your whole team.</span></>
            )}
          </h2>

          <ol className="af-exp-list" style={{ minHeight: '440px' }}>
            {benefits.map((b, i) => {
              const isOn = activeIdx === i
              return (
                <li
                  key={b.id}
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
                    <span className="af-exp-name">{b.name}</span>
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
                          <p>{b.blurb}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ol>

          <div className="af-crm-cta-row">
            <a href={CRM_URL} className="af-crm-cta-btn" rel="noopener noreferrer">
              {isNl ? 'Start gratis CRM →' : 'Start free CRM →'}
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
