import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const CRM_URL = 'https://crm.autoflowstudio.net/'

const openBooking = () => {
  window.dispatchEvent(new CustomEvent('open-booking'))
}

const copy = {
  en: {
    metaTitle: 'Pricing · AutoFlow Studio',
    heroTitleA: 'Free where it can be.',
    heroTitleB: 'Fixed where it can’t.',
    heroLead:
      'No per-seat tax, no hourly surprises. The CRM costs nothing, and custom work is quoted at a fixed price before we start.',
    freeTag: 'Product',
    freeSub: 'For every business',
    freeName: 'AutoFlow CRM',
    freePrice: '€0',
    freePer: 'forever\nwhole team',
    freeDesc:
      'Proper software from day one. Contacts, deals, pipeline, tasks and your business overview.',
    freeChecks: [
      'Contacts, companies & deals',
      'Visual sales pipeline',
      'Tasks, reminders & follow-ups',
      'Business overview dashboard',
      'Team workspace',
      'Import & export anytime',
    ],
    freeCta: 'Start free',
    freeReassure: ['No credit card', 'No expiry'],
    studioTag: 'Studio',
    studioSub: 'For specific problems',
    studioName: 'Custom systems',
    studioPrice: 'Fixed',
    studioPer: 'quote after\nfree audit',
    studioDesc:
      'AI agents, automations, integrations and custom software, engineered around your process.',
    engage: [
      {
        step: '01 · Free',
        title: 'Audit',
        desc: '30 min call + written roadmap of what to automate first.',
      },
      {
        step: '02 · Fixed price',
        title: 'Build',
        desc: 'Prototype, build, deploy. Typically 3 days to 4 weeks.',
      },
      {
        step: '03 · Monthly, optional',
        title: 'Care',
        desc: 'Monitoring, fixes and improvements by the people who built it.',
      },
    ],
    studioCta: 'Book a free audit',
    studioReassure: ['You own the code', 'No lock-in'],
    compareStep: 'Compare',
    compareTitleA: 'The real cost of ',
    compareTitleB: '“cheap” software.',
    compareLead:
      'Per-seat CRMs and per-task automation platforms look cheap at the start. Here’s how the models compare as you grow.',
    compareHeaders: ['', 'Typical SaaS CRM', 'No-code automation', 'AutoFlow'],
    compareRows: [
      ['Entry price', 'Trial, then per seat', 'Free tier, then per task', 'CRM free forever'],
      ['Cost as you grow', 'Rises with every hire', 'Rises with every run', 'Hosting at cost'],
      ['Fits your process', 'You adapt to it', 'Within platform limits', 'Built around it'],
      ['Who owns it', 'The vendor', 'The vendor', 'You: code, data, repo'],
      ['When it breaks', 'Support ticket', 'Often silently', 'Monitored and alerted'],
    ],
    faqStep: 'Questions',
    faqTitleA: 'Money ',
    faqTitleB: 'questions.',
    faqs: [
      [
        'Why don’t you publish prices for custom work?',
        'Because a fair price depends on scope. A focused automation and a full client portal are different projects. After the free audit you get a fixed quote, in writing, before any production work starts.',
      ],
      [
        'What does a typical project cost and take?',
        'Focused automations usually go live in 3–5 days; complex custom systems in 2–4 weeks. The audit tells you exactly where your project sits, along with the expected payback.',
      ],
      [
        'Do we pay for Zapier, Make or other platforms?',
        'Usually not. We write code that runs on infrastructure you own, so you avoid per-task bills. Hosting and AI model usage are billed at cost, and we show you the numbers up front.',
      ],
      [
        'Is there a paid version of the CRM?',
        'Not today. The CRM is free. When you need more than it does, the studio extends it for you, as a custom project.',
      ],
      [
        'What’s in a care plan?',
        'Monitoring, fixes, small improvements and a direct line to the engineers who built your system, for a fixed monthly fee agreed per project.',
      ],
    ],
    ctaEyebrow: 'Free audit · 30 minutes',
    ctaTitleA: 'Your business deserves',
    ctaTitleB: 'better software.',
    ctaLead:
      'Book a free 30-minute audit. We’ll map where your hours go and show you exactly what we’d build first, whether or not you hire us.',
    ctaPrimary: 'Book a free audit',
    ctaSecondary: 'Or start the free CRM',
    ctaReassure: ['30 minutes', 'No commitment', 'You keep the roadmap'],
  },
  nl: {
    metaTitle: 'Prijzen · AutoFlow Studio',
    heroTitleA: 'Gratis waar het kan.',
    heroTitleB: 'Vast waar het moet.',
    heroLead:
      'Geen per-seat belasting, geen uurtje-factuurtje verrassingen. Het CRM kost niets en maatwerk krijgt vooraf een vaste prijs.',
    freeTag: 'Product',
    freeSub: 'Voor elk bedrijf',
    freeName: 'AutoFlow CRM',
    freePrice: '€0',
    freePer: 'altijd\nhele team',
    freeDesc:
      'Degelijke software vanaf dag één. Contacten, deals, pipeline, taken en je bedrijfsoverzicht.',
    freeChecks: [
      'Contacten, bedrijven & deals',
      'Visuele sales pipeline',
      'Taken, herinneringen & opvolging',
      'Bedrijfsoverzicht dashboard',
      'Teamwerkruimte',
      'Altijd importeren & exporteren',
    ],
    freeCta: 'Start gratis',
    freeReassure: ['Geen creditcard', 'Verloopt nooit'],
    studioTag: 'Studio',
    studioSub: 'Voor specifieke knelpunten',
    studioName: 'Maatwerk systemen',
    studioPrice: 'Vast',
    studioPer: 'offerte na\ngratis audit',
    studioDesc:
      'AI-agents, automatiseringen, koppelingen en maatwerk software, gebouwd rondom jouw proces.',
    engage: [
      {
        step: '01 · Gratis',
        title: 'Audit',
        desc: '30 min call + schriftelijk plan wat je als eerste automatiseert.',
      },
      {
        step: '02 · Vaste prijs',
        title: 'Bouwen',
        desc: 'Prototype, bouwen, live zetten. Meestal 3 dagen tot 4 weken.',
      },
      {
        step: '03 · Maandelijks, optioneel',
        title: 'Beheer',
        desc: 'Monitoring, fixes en doorontwikkeling door de bouwers zelf.',
      },
    ],
    studioCta: 'Plan een gratis audit',
    studioReassure: ['Code blijft van jou', 'Geen lock-in'],
    compareStep: 'Vergelijk',
    compareTitleA: 'De echte prijs van ',
    compareTitleB: '“goedkope” software.',
    compareLead:
      'SaaS-CRM’s per gebruiker en no-code tools per taak lijken goedkoop. Dit gebeurt er zodra je groeit.',
    compareHeaders: ['', 'Standaard SaaS CRM', 'No-code automatisering', 'AutoFlow'],
    compareRows: [
      ['Instapprijs', 'Proef, daarna per seat', 'Gratis tier, daarna per taak', 'CRM altijd gratis'],
      ['Kosten bij groei', 'Stijgt per medewerker', 'Stijgt bij elke run', 'Hosting tegen kostprijs'],
      ['Past bij je proces', 'Jij past je aan', 'Binnen platformlimieten', 'Eromheen gebouwd'],
      ['Wie is eigenaar', 'De leverancier', 'De leverancier', 'Jij: code, data, repo'],
      ['Als het stukgaat', 'Supportticket', 'Vaak ongemerkt', 'Gemonitord met alerts'],
    ],
    faqStep: 'Vragen',
    faqTitleA: 'Vragen over ',
    faqTitleB: 'kosten.',
    faqs: [
      [
        'Waarom publiceren jullie geen vaste prijzen voor maatwerk?',
        'Omdat een eerlijke prijs afhangt van de scope. Een gerichte automatisering en een volledig klantportaal zijn heel verschillende projecten. Na de gratis audit krijg je vooraf schriftelijk een vaste offerte.',
      ],
      [
        'Wat kost en duurt een gemiddeld project?',
        'Gerichte automatiseringen staan meestal binnen 3–5 dagen live; uitgebreide maatwerksystemen in 2–4 weken. De audit laat precies zien waar jouw project valt inclusief de terugverdientijd.',
      ],
      [
        'Betalen we voor Zapier, Make of andere platformen?',
        'Meestal niet. We schrijven code die draait op infrastructuur die van jou is, zodat je per-taak kosten voorkomt. Hosting en AI-gebruik gaan tegen kostprijs en zijn vooraf inzichtelijk.',
      ],
      [
        'Komt er een betaalde versie van het CRM?',
        'Vandaag niet. Het CRM is gratis. Heb je meer nodig dan standaard, dan breidt de studio het voor je uit als maatwerkproject.',
      ],
      [
        'Wat zit er in een beheerplan?',
        'Monitoring, bugfixes, kleine verbeteringen en direct contact met de engineers die je systeem bouwden, voor een vast maandbedrag per project.',
      ],
    ],
    ctaEyebrow: 'Gratis audit · 30 minuten',
    ctaTitleA: 'Jouw bedrijf verdient',
    ctaTitleB: 'betere software.',
    ctaLead:
      'Plan een gratis audit van 30 minuten. We brengen in kaart waar je uren weglekken en wat we als eerste zouden bouwen.',
    ctaPrimary: 'Plan een gratis audit',
    ctaSecondary: 'Of start het gratis CRM',
    ctaReassure: ['30 minuten', 'Vrijblijvend', 'Plan blijft van jou'],
  },
}

export default function Pricing({ lang = 'en' }) {
  const t = copy[lang] || copy.en

  useEffect(() => {
    document.title = t.metaTitle
  }, [t.metaTitle])

  return (
    <main className="cw-pricing">
      <style>{styles}</style>

      {/* ── PageHero ── */}
      <section className="ph paper" data-tone="light">
        <div className="wrap ph__grid">
          <div className="ph__copy">
            <h1 className="ph__title">
              {t.heroTitleA} <mark className="mk is-in">{t.heroTitleB}</mark>
            </h1>
            <p className="lead ph__lead">{t.heroLead}</p>
          </div>
        </div>
      </section>

      {/* ── Plans ── */}
      <section className="sec paper plans-sec" data-tone="light">
        <div className="wrap">
          <div className="plans">
            <div className="plan plan--free">
              <div className="plan__top">
                <span className="tag tag--lilac">{t.freeTag}</span>
                <span className="mono small">{t.freeSub}</span>
              </div>
              <h2 className="plan__name">{t.freeName}</h2>
              <div className="plan__price">
                <b>{t.freePrice}</b>
                <span>
                  {t.freePer.split('\n').map((line, i) => (
                    <span key={i} style={{ display: 'block', padding: 0 }}>
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <p className="body">{t.freeDesc}</p>
              <ul className="checks">
                {t.freeChecks.map((item) => (
                  <li key={item}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="plan__cta">
                <a href={CRM_URL} className="btn btn--primary btn--lg" rel="noopener noreferrer">
                  {t.freeCta} <span className="arr">→</span>
                </a>
                <div className="reassure">
                  {t.freeReassure.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="plan dark-card">
              <div className="plan__top">
                <span className="tag">{t.studioTag}</span>
                <span className="mono small">{t.studioSub}</span>
              </div>
              <h2 className="plan__name">{t.studioName}</h2>
              <div className="plan__price">
                <b>{t.studioPrice}</b>
                <span>
                  {t.studioPer.split('\n').map((line, i) => (
                    <span key={i} style={{ display: 'block', padding: 0 }}>
                      {line}
                    </span>
                  ))}
                </span>
              </div>
              <p className="body">{t.studioDesc}</p>
              <ol className="engage">
                {t.engage.map((e) => (
                  <li key={e.title}>
                    <span className="mono">{e.step}</span>
                    <b>{e.title}</b>
                    <small>{e.desc}</small>
                  </li>
                ))}
              </ol>
              <div className="plan__cta">
                <button type="button" onClick={openBooking} className="btn btn--white btn--lg">
                  {t.studioCta} <span className="arr">→</span>
                </button>
                <div className="reassure">
                  {t.studioReassure.map((r) => (
                    <span key={r}>{r}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Compare ── */}
      <section className="sec tone-dark">
        <div className="wrap">
          <div className="shead">
            <div>
              <span className="mono step">
                <b>01</b> {t.compareStep}
              </span>
              <h2 className="h2">
                {t.compareTitleA}
                <span className="hl">{t.compareTitleB}</span>
              </h2>
            </div>
            <p className="lead">{t.compareLead}</p>
          </div>
          <div className="tbl-wrap compare">
            <table className="ctbl">
              <thead>
                <tr>
                  {t.compareHeaders.map((h, i) => (
                    <th key={i} className={i === 3 ? 'is-us' : undefined}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.compareRows.map(([label, saas, nocode, us]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{saas}</td>
                    <td>{nocode}</td>
                    <td className="is-us">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="sec paper paper--lilac" data-tone="light">
        <div className="wrap split">
          <div>
            <span className="mono step">
              <b>02</b> {t.faqStep}
            </span>
            <h2 className="h2" style={{ marginTop: '20px' }}>
              {t.faqTitleA}
              <span className="hl">{t.faqTitleB}</span>
            </h2>
          </div>
          <div>
            <div className="faq">
              {t.faqs.map(([q, a]) => (
                <details className="faq__item" key={q}>
                  <summary>
                    <span>{q}</span>
                    <i aria-hidden="true"></i>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="end end--cta">
        <div className="wrap end__inner">
          <span className="sx">{t.ctaEyebrow}</span>
          <h2 className="hx hx--xl">
            {t.ctaTitleA} <span className="hx__dim">{t.ctaTitleB}</span>
          </h2>
          <p className="lead end__lead">{t.ctaLead}</p>
          <div className="btn-row">
            <button type="button" onClick={openBooking} className="btn btn--primary btn--lg">
              {t.ctaPrimary} <span className="arr">→</span>
            </button>
            <a href={CRM_URL} className="btn btn--ghost btn--lg" rel="noopener noreferrer">
              {t.ctaSecondary}
            </a>
          </div>
          <div className="reassure">
            {t.ctaReassure.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

const styles = `
  .cw-pricing {
    --black: #000;
    --ink-1: #0a0a0b;
    --ink-2: #121214;
    --ink-3: #1a1a1d;
    --line: rgba(255, 255, 255, 0.08);
    --line-2: rgba(255, 255, 255, 0.14);
    --line-3: rgba(255, 255, 255, 0.22);
    --white: #fff;
    --text-1: rgba(255, 255, 255, 0.92);
    --text-2: rgba(255, 255, 255, 0.64);
    --text-3: rgba(255, 255, 255, 0.42);
    --lilac: #d1bbfb;
    --lilac-2: #e6dbf8;
    --lilac-deep: #8b6fd1;
    --accent: #d1bbfb;
    --lilac-a10: rgba(209, 187, 251, 0.1);
    --font-display: 'Space Grotesk', 'Inter', sans-serif;
    --font-body: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: ui-monospace, 'SF Mono', SFMono-Regular, Menlo, Consolas, monospace;
    --wrap: 1240px;
    --gutter: 24px;
    --radius: 10px;
    --radius-sm: 6px;
    --ease: cubic-bezier(0.2, 0.7, 0.2, 1);

    background: #000;
    color: var(--text-1);
    font-family: var(--font-body);
    font-size: 15px;
    line-height: 1.6;
    padding-top: 76px;
  }

  .cw-pricing ul, .cw-pricing ol { padding: 0; list-style: none; margin: 0; }
  .cw-pricing h1, .cw-pricing h2, .cw-pricing p, .cw-pricing dl, .cw-pricing dd { margin: 0; }
  .cw-pricing a { color: inherit; text-decoration: none; }
  .cw-pricing button { cursor: pointer; font: inherit; }

  .cw-pricing .wrap {
    width: 100%;
    max-width: calc(var(--wrap) + var(--gutter) * 2);
    margin-inline: auto;
    padding-inline: var(--gutter);
  }

  .cw-pricing .sec { padding-block: clamp(80px, 9vw, 128px); position: relative; border-top: 1px solid var(--line); }
  .cw-pricing .tone-dark.sec, .cw-pricing .ph + .sec { border-top: 0; }

  .cw-pricing .paper {
    background: #fff;
    color: #0b0b0c;
    --head: #000;
    --white: #0b0b0c;
    --accent: #7a5cc9;
    --lilac-a10: rgba(139, 111, 209, 0.1);
    --ink-1: #f5f5f4;
    --ink-2: #fff;
    --ink-3: #ebebea;
    --text-1: #0b0b0c;
    --text-2: rgba(0, 0, 0, 0.62);
    --text-3: rgba(0, 0, 0, 0.45);
    --line: rgba(0, 0, 0, 0.1);
    --line-2: rgba(0, 0, 0, 0.18);
    --line-3: rgba(0, 0, 0, 0.3);
  }
  .cw-pricing .paper + .paper, .cw-pricing .paper--lilac { border-top: 1px solid rgba(0, 0, 0, 0.1); }
  .cw-pricing .paper--lilac { background: #fff; }

  .cw-pricing .tone-dark,
  .cw-pricing .paper .dark-card {
    --white: #fff;
    --head: #fff;
    --accent: #d5c3f3;
    --ink-1: #0a0a0b;
    --ink-2: #121214;
    --ink-3: #1a1a1d;
    --text-1: rgba(255, 255, 255, 0.92);
    --text-2: rgba(255, 255, 255, 0.64);
    --text-3: rgba(255, 255, 255, 0.42);
    --line: rgba(255, 255, 255, 0.08);
    --line-2: rgba(255, 255, 255, 0.14);
    --line-3: rgba(255, 255, 255, 0.22);
    --lilac-a10: rgba(213, 195, 243, 0.1);
  }
  .cw-pricing .tone-dark { background: #000; color: var(--text-1); }
  .cw-pricing .paper .dark-card { background: #0b0b0c; color: var(--text-1); }
  .cw-pricing .paper .dark-card .btn--white { --bg: #fff; --fg: #000; --bd: #fff; }
  .cw-pricing .paper .dark-card .btn--white:hover { --bg: var(--lilac); --bd: var(--lilac); }

  /* Hero */
  .cw-pricing .ph {
    background: #fff;
    position: relative;
    overflow: hidden;
    padding: clamp(32px, 5vw, 64px) 0 clamp(64px, 7vw, 104px);
  }
  .cw-pricing .ph__grid { margin-top: clamp(24px, 4vw, 56px); display: grid; grid-template-columns: minmax(0, 1fr); gap: 48px; align-items: center; }
  .cw-pricing .ph__copy { display: grid; gap: 24px; justify-items: start; }
  .cw-pricing .ph__title {
    font-family: var(--font-display);
    font-weight: 700;
    color: #000;
    font-size: clamp(40px, 4.8vw, 74px);
    line-height: 1.02;
    letter-spacing: -0.035em;
    max-width: 16ch;
    text-wrap: balance;
  }
  .cw-pricing .mk {
    color: inherit;
    padding: 0 0.04em;
    background: linear-gradient(var(--lilac), var(--lilac)) no-repeat 0 86% / 100% 0.6em;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
  .cw-pricing .lead {
    font-size: clamp(17px, 1.45vw, 20px);
    line-height: 1.55;
    color: var(--text-2);
    max-width: 54ch;
    letter-spacing: -0.01em;
  }
  .cw-pricing .body { color: var(--text-2); max-width: 62ch; }
  .cw-pricing .small { font-size: 13px; color: var(--text-3); }
  .cw-pricing .mono { font-family: var(--font-mono); font-size: 11.5px; letter-spacing: 0.12em; text-transform: uppercase; }
  .cw-pricing .sx, .cw-pricing .step {
    display: block;
    font-family: var(--font-body);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: -0.01em;
    text-transform: none;
    color: var(--text-3);
  }
  .cw-pricing .step b { display: none; }

  .cw-pricing .h2 {
    font-family: var(--font-display);
    font-weight: 700;
    text-transform: none;
    font-size: clamp(30px, 3.4vw, 50px);
    line-height: 1.06;
    letter-spacing: -0.03em;
    color: var(--head, var(--white));
    text-wrap: balance;
  }
  .cw-pricing .paper .h2 { color: #000; }
  .cw-pricing .hl, .cw-pricing .paper .hl { color: var(--text-3); }

  /* Buttons & Tags */
  .cw-pricing .btn {
    --bg: transparent; --fg: var(--white); --bd: var(--line-3);
    display: inline-flex; align-items: center; justify-content: center; gap: 10px;
    height: 46px; padding: 0 20px; border-radius: var(--radius-sm);
    background: var(--bg); color: var(--fg); border: 1px solid var(--bd);
    font-size: 14.5px; font-weight: 550; letter-spacing: -0.005em; white-space: nowrap;
    transition: background .18s var(--ease), border-color .18s var(--ease), color .18s var(--ease), transform .18s var(--ease);
  }
  .cw-pricing .btn .arr { transition: transform .2s var(--ease); }
  .cw-pricing .btn:hover .arr { transform: translateX(3px); }
  .cw-pricing .btn:active { transform: translateY(1px); }
  .cw-pricing .btn--primary { --bg: var(--lilac); --fg: #000; --bd: var(--lilac); }
  .cw-pricing .btn--primary:hover { --bg: var(--lilac-2); --bd: var(--lilac-2); }
  .cw-pricing .btn--ghost:hover { --bd: var(--white); --bg: rgba(255, 255, 255, 0.04); }
  .cw-pricing .btn--lg { height: 54px; padding: 0 26px; font-size: 15.5px; }
  .cw-pricing .paper .btn--primary { --bg: #000; --fg: #fff; --bd: #000; }
  .cw-pricing .paper .btn--primary:hover { --bg: var(--lilac-deep); --bd: var(--lilac-deep); }
  .cw-pricing .btn-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }

  .cw-pricing .reassure {
    margin-top: 14px; font-size: 13px; color: var(--text-3);
    display: flex; flex-wrap: wrap; gap: 6px 16px;
  }
  .cw-pricing .reassure span { display: inline-flex; align-items: center; gap: 6px; }
  .cw-pricing .reassure span::before { content: '✓'; color: var(--lilac); font-size: 11px; }
  .cw-pricing .paper .reassure span::before { color: #000; }
  .cw-pricing .paper .dark-card .reassure span::before { color: var(--lilac); }

  .cw-pricing .tag {
    display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 9px;
    border: 1px solid var(--line-2); border-radius: 4px;
    font-family: var(--font-mono); font-size: 10.5px; letter-spacing: 0.08em; text-transform: uppercase;
    color: var(--text-2);
  }
  .cw-pricing .tag--lilac { color: #000; background: var(--lilac); border-color: var(--lilac); }

  /* Plans */
  .cw-pricing .plans-sec { padding-top: 0; }
  .cw-pricing .plans { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .cw-pricing .plan {
    border: 1px solid var(--line-2); border-radius: 12px; padding: clamp(24px, 3.4vw, 40px);
    display: flex; flex-direction: column; gap: 20px; background: var(--ink-1);
  }
  .cw-pricing .paper .plan--free { background: #fff; border-color: #000; }
  .cw-pricing .plan.dark-card { border-color: transparent; }
  .cw-pricing .plan__top { display: flex; justify-content: space-between; align-items: center; }
  .cw-pricing .plan__name { font-size: 22px; font-weight: 600; color: var(--white); letter-spacing: -0.02em; }
  .cw-pricing .plan__price { display: flex; align-items: flex-end; gap: 14px; padding-bottom: 20px; border-bottom: 1px solid var(--line); }
  .cw-pricing .plan__price b { font-family: var(--font-display); font-weight: 700; letter-spacing: -0.04em; font-size: clamp(56px, 6.5vw, 88px); line-height: 0.9; color: var(--white); }
  .cw-pricing .paper .plan--free .plan__price b { color: #000; }
  .cw-pricing .plan__price > span { font-size: 13px; color: var(--text-3); line-height: 1.35; padding-bottom: 6px; }
  .cw-pricing .plan__cta { margin-top: auto; padding-top: 12px; }

  .cw-pricing .checks { display: grid; gap: 12px; }
  .cw-pricing .checks li { display: grid; grid-template-columns: 20px 1fr; gap: 10px; color: var(--text-2); font-size: 15px; }
  .cw-pricing .checks li::before { content: '✓'; color: var(--lilac-deep); font-size: 13px; padding-top: 2px; }

  .cw-pricing .engage { display: grid; gap: 0; border-top: 1px solid var(--line); }
  .cw-pricing .engage li { display: grid; grid-template-columns: 130px 1fr; gap: 2px 16px; padding: 14px 0; border-bottom: 1px solid var(--line); }
  .cw-pricing .engage .mono { color: var(--accent); font-size: 10px; grid-row: span 2; padding-top: 4px; }
  .cw-pricing .engage b { color: var(--white); font-weight: 600; }
  .cw-pricing .engage small { color: var(--text-2); font-size: 13.5px; }

  /* Compare Table */
  .cw-pricing .shead {
    display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 20px 48px; align-items: end;
    margin-bottom: clamp(40px, 5vw, 64px);
  }
  .cw-pricing .shead > div:first-child { display: grid; gap: 22px; justify-items: start; }
  .cw-pricing .shead .lead { max-width: 46ch; }
  .cw-pricing .tbl-wrap { overflow-x: auto; border: 1px solid var(--line-2); border-radius: var(--radius); }
  .cw-pricing .ctbl { width: 100%; border-collapse: collapse; min-width: 640px; font-size: 14.5px; }
  .cw-pricing .ctbl th, .cw-pricing .ctbl td { text-align: left; padding: 18px 20px; border-bottom: 1px solid var(--line); vertical-align: top; }
  .cw-pricing .ctbl thead th { font-family: var(--font-mono); font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-3); font-weight: 400; }
  .cw-pricing .ctbl tbody th { font-weight: 600; color: var(--text-1); width: 22%; }
  .cw-pricing .ctbl td { color: var(--text-2); }
  .cw-pricing .ctbl tr:last-child th, .cw-pricing .ctbl tr:last-child td { border-bottom: 0; }
  .cw-pricing .tone-dark .ctbl .is-us { background: rgba(213, 195, 243, 0.1); color: #fff; font-weight: 550; }
  .cw-pricing .tone-dark .ctbl thead .is-us { color: var(--lilac); }

  /* FAQ */
  .cw-pricing .split { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: 64px; }
  .cw-pricing .faq { border-top: 1px solid var(--line); }
  .cw-pricing .faq__item { border-bottom: 1px solid var(--line); }
  .cw-pricing .faq__item summary {
    list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 24px;
    padding: 22px 0; font-size: 17px; font-weight: 550; color: var(--text-1); letter-spacing: -0.01em;
    transition: color .15s;
  }
  .cw-pricing .faq__item summary::-webkit-details-marker { display: none; }
  .cw-pricing .faq__item summary:hover { color: var(--lilac-deep); }
  .cw-pricing .faq__item summary i { width: 14px; height: 14px; position: relative; flex-shrink: 0; }
  .cw-pricing .faq__item summary i::before, .cw-pricing .faq__item summary i::after {
    content: ''; position: absolute; left: 0; right: 0; top: 6.5px; height: 1.5px; background: currentColor; transition: transform .25s var(--ease);
  }
  .cw-pricing .faq__item summary i::after { transform: rotate(90deg); }
  .cw-pricing .faq__item[open] summary i::after { transform: rotate(0); }
  .cw-pricing .faq__item p { padding: 0 48px 24px 0; color: var(--text-2); max-width: 72ch; }

  /* Closing CTA */
  .cw-pricing .end { background: #000; padding-block: clamp(96px, 11vw, 160px); }
  .cw-pricing .end__inner { display: grid; justify-items: start; text-align: left; gap: 26px; }
  .cw-pricing .end__inner .sx { color: rgba(255, 255, 255, 0.45); }
  .cw-pricing .hx {
    font-family: var(--font-display); font-weight: 700; color: #fff;
    font-size: clamp(42px, 5.5vw, 80px); line-height: 1.02; letter-spacing: -0.035em; max-width: 14ch; text-wrap: balance;
  }
  .cw-pricing .hx__dim { color: var(--text-3); }
  .cw-pricing .end--cta .end__lead { max-width: 56ch; text-align: left; }
  .cw-pricing .end--cta .btn-row, .cw-pricing .end--cta .reassure { justify-content: flex-start; margin-top: 0; }

  @media (max-width: 860px) {
    .cw-pricing .plans, .cw-pricing .shead, .cw-pricing .split { grid-template-columns: 1fr; gap: 32px; }
  }
  @media (max-width: 480px) {
    .cw-pricing .engage li { grid-template-columns: 1fr; }
    .cw-pricing .engage .mono { grid-row: auto; }
  }
`
