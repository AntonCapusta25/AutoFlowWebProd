import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getT } from '../i18n/translations'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [onLightBg, setOnLightBg] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const closeTimerRef = useRef(null)

  const openSolutions = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setSolutionsOpen(true)
  }

  const scheduleCloseSolutions = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    closeTimerRef.current = setTimeout(() => {
      setSolutionsOpen(false)
    }, 220)
  }

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current)
    }
  }, [])
  
  const location = useLocation()
  const navigate = useNavigate()

  // Detect current language from URL prefix
  const isNl = location.pathname.startsWith('/nl')
  const lang = isNl ? 'nl' : 'en'
  const prefix = isNl ? '/nl' : ''

  useEffect(() => {
    const checkNavTheme = () => {
      setScrolled(window.scrollY > 20)
      const stack = document.elementsFromPoint(window.innerWidth / 2, 56)
      let isLight = false
      for (const el of stack) {
        if (el.closest('nav.navbar')) continue
        const themed = el.getAttribute?.('data-nav-theme')
          ? el
          : el.closest?.('[data-nav-theme]')
        if (themed) {
          isLight = themed.getAttribute('data-nav-theme') === 'light'
          break
        }
      }
      setOnLightBg(isLight)
    }
    checkNavTheme()
    window.addEventListener('scroll', checkNavTheme, { passive: true })
    window.addEventListener('resize', checkNavTheme, { passive: true })
    return () => {
      window.removeEventListener('scroll', checkNavTheme)
      window.removeEventListener('resize', checkNavTheme)
    }
  }, [location.pathname])

  // Close menu and dropdown on route change
  useEffect(() => { 
    setMenuOpen(false) 
    setSolutionsOpen(false)
  }, [location.pathname])

  // Close dropdown on Escape key or click outside
  useEffect(() => {
    if (!solutionsOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSolutionsOpen(false)
    }
    const onClickOutside = (e) => {
      if (!e.target.closest('.nav-dropdown-item')) {
        setSolutionsOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [solutionsOpen])

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const switchLang = (toLang) => {
    const currentPath = location.pathname
    if (toLang === 'nl') {
      if (!currentPath.startsWith('/nl')) {
        navigate('/nl' + (currentPath === '/' ? '' : currentPath))
      }
    } else {
      if (currentPath.startsWith('/nl')) {
        const rest = currentPath.slice(3) || '/'
        navigate(rest)
      }
    }
  }

  const t = getT(lang)

  const solutionsList = [
    {
      to: prefix + '/solutions/ai-agents',
      label: isNl ? 'AI Agents' : 'AI Agents',
      desc: isNl
        ? 'Agents die klanten helpen, onderzoek doen en eerst goedkeuring vragen.'
        : 'Agents that answer, research and act, with human approval guardrails.',
      iconSrc: '/images/clay/chat.png',
    },
    {
      to: prefix + '/solutions/custom-crm',
      label: isNl ? 'Maatwerk CRM' : 'Custom CRM Systems',
      desc: isNl
        ? 'Pipelines, klantbeheer en planning op maat — zonder per-seat kosten.'
        : 'Pipelines, client portals and scheduling built around your team.',
      iconSrc: '/images/clay/dashboard.png',
    },
    {
      to: prefix + '/solutions/lead-generation',
      label: isNl ? 'Leadgeneratie' : 'Lead Generation',
      desc: isNl
        ? 'Geverifieerde B2B-prospects, verrijking en geautomatiseerde outreach.'
        : 'Verified prospect discovery, enrichment and outbound pipelines.',
      iconSrc: '/images/clay/contacts.png',
    },
    {
      to: prefix + '/solutions/workflow-automation',
      label: isNl ? 'Workflow Automatisering' : 'Workflow Automation',
      desc: isNl
        ? 'Handmatige stappen tussen je tools volledig geautomatiseerd.'
        : 'Repetitive steps between your tools handled reliably in code.',
      iconSrc: '/images/clay/lightning.png',
    },
    {
      to: prefix + '/solutions/api-integrations',
      label: isNl ? 'API & Data Integraties' : 'API & Data Integrations',
      desc: isNl
        ? 'Realtime webhooks en koppelingen zodat systemen direct data delen.'
        : 'Real-time webhooks and sync pipelines replacing copy-paste work.',
      iconSrc: '/images/clay/chart.png',
    },
    {
      to: prefix + '/solutions/custom-software',
      label: isNl ? 'Maatwerk Software' : 'Custom Software',
      desc: isNl
        ? 'Webapps, mobiele apps en interne tools volledig in eigen eigendom.'
        : 'Web apps, portals, mobile apps and internal tools you own outright.',
      iconSrc: '/images/clay/docs.png',
    },
  ]
  const allSolutionsLink = {
    to: prefix + '/solutions',
    label: isNl ? 'Alle Oplossingen' : 'All Solutions',
  }

  const isSolutionsPage = false
  const isPricingPage = location.pathname === '/pricing' || location.pathname === '/nl/pricing'
  const isB2bPage = false
  const isHorecaOrMarketing = false

  let logoSrc = '/images/logo.webp'
  if (isB2bPage) {
    logoSrc = '/images/logo_blue.png'
  } else if (isHorecaOrMarketing) {
    logoSrc = '/images/logo_red.png'
  }

  const activeColor = isB2bPage ? '#1d4ed8' : (isHorecaOrMarketing ? '#be123c' : 'var(--primary-color)')
  const activeBg = isB2bPage ? 'rgba(59, 130, 246, 0.12)' : (isHorecaOrMarketing ? 'rgba(244, 63, 94, 0.12)' : 'rgba(255, 255, 255, 0.2)')

  return (
    <>
      <style>{`
        .nav-links.desktop-nav {
            position: static;
        }
        .nav-dropdown-item {
            position: static;
        }
        .dropdown-toggle-btn:hover,
        .dropdown-toggle-btn.active {
            background: rgba(255, 255, 255, 0.16) !important;
            transform: translateY(-1px);
        }
        .dropdown-arrow {
            display: inline-block;
            transition: transform 0.3s ease;
        }
        .dropdown-arrow.open {
            transform: rotate(180deg);
        }
        .nav-dropdown-menu {
            position: absolute;
            top: calc(100% + 10px);
            left: 0;
            right: 0;
            width: 100%;
            transform: translateY(-6px);
            border-radius: 28px !important;
            background: linear-gradient(
              135deg,
              rgba(18, 17, 26, 0.96) 0%,
              rgba(12, 11, 18, 0.98) 60%,
              rgba(8, 8, 12, 0.99) 100%
            ) !important;
            backdrop-filter: blur(36px) saturate(160%) !important;
            -webkit-backdrop-filter: blur(36px) saturate(160%) !important;
            border: 1px solid rgba(255, 255, 255, 0.16) !important;
            padding: 18px !important;
            box-shadow:
              inset 0 1px 0 rgba(255, 255, 255, 0.2),
              inset 0 -1px 0 rgba(255, 255, 255, 0.06),
              0 30px 70px rgba(0, 0, 0, 0.82) !important;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.22s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.22s ease;
            z-index: 10000;
        }
        .nav-dropdown-menu::before {
            content: '';
            position: absolute;
            top: -28px;
            left: 0;
            right: 0;
            height: 28px;
            background: transparent;
        }
        .nav-dropdown-menu.show {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
        }
        .nav-mega-inner {
            max-width: 1200px;
            margin: 0 auto;
        }
        .nav-mega-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
        }
        .nav-mega-card {
            display: flex !important;
            align-items: flex-start !important;
            gap: 14px;
            padding: 15px 16px !important;
            border-radius: 10px !important;
            background: rgba(255, 255, 255, 0.04) !important;
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1) !important;
            text-decoration: none !important;
            white-space: normal !important;
            text-align: left !important;
            text-shadow: none !important;
            transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease !important;
        }
        .nav-mega-card:hover {
            background: rgba(255, 255, 255, 0.12) !important;
            border-color: rgba(209, 187, 251, 0.5) !important;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 12px 28px rgba(0, 0, 0, 0.28) !important;
            transform: translateY(-2px) !important;
        }
        .nav-mega-card.sub-active {
            background: rgba(209, 187, 251, 0.14) !important;
            border-color: rgba(209, 187, 251, 0.55) !important;
        }
        .nav-mega-icon {
            width: 50px;
            height: 50px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            position: relative;
        }
        .nav-mega-clay-img {
            width: 46px;
            height: 46px;
            object-fit: contain;
            display: block;
            filter: drop-shadow(0 6px 14px rgba(209, 187, 251, 0.25));
            transition: transform 0.2s ease;
        }
        .nav-mega-card:hover .nav-mega-clay-img {
            transform: scale(1.08) translateY(-1px);
        }
        .nav-mega-text {
            display: flex;
            flex-direction: column;
            gap: 4px;
            min-width: 0;
        }
        .nav-mega-title {
            font-family: 'Bebas Neue', 'Inter', sans-serif;
            font-size: 1.25rem;
            font-weight: 400;
            letter-spacing: 0.02em;
            line-height: 1.05;
            color: #ffffff;
        }
        .nav-mega-desc {
            font-family: 'Inter', sans-serif;
            font-size: 0.81rem;
            font-weight: 400;
            line-height: 1.45;
            color: rgba(255, 255, 255, 0.56);
        }
        .nav-mega-footer {
            margin-top: 14px;
            padding-top: 12px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .nav-mega-all {
            font-family: 'Bebas Neue', 'Inter', sans-serif !important;
            font-size: 1.1rem !important;
            font-weight: 400 !important;
            letter-spacing: 0.02em !important;
            color: #d1bbfb !important;
            padding: 6px 12px !important;
            border-radius: 999px !important;
            display: inline-flex !important;
            align-items: center;
            gap: 6px;
            text-shadow: none !important;
        }
        .nav-mega-all:hover {
            background: rgba(209, 187, 251, 0.12) !important;
            transform: none !important;
        }

        /* Solutions light page overrides */
        ${isSolutionsPage ? `
          nav.navbar {
            background: rgba(255, 255, 255, 0.88) !important;
            backdrop-filter: blur(20px) !important;
            -webkit-backdrop-filter: blur(20px) !important;
            border: 1px solid rgba(15, 23, 42, 0.1) !important;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04) !important;
          }
          nav.navbar.scrolled {
            background: rgba(255, 255, 255, 0.96) !important;
            border-color: rgba(15, 23, 42, 0.15) !important;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08) !important;
          }
          .nav-links a {
            color: #0f172a !important;
            text-shadow: none !important;
          }
          .nav-links a:hover,
          .nav-links a.active {
            background: ${activeBg} !important;
            color: ${activeColor} !important;
          }
          .dropdown-toggle-btn {
            color: #0f172a !important;
            text-shadow: none !important;
          }
          .dropdown-toggle-btn.active {
            background: ${activeBg} !important;
            color: ${activeColor} !important;
          }
          .language-switch {
            background: rgba(15, 23, 42, 0.06) !important;
            border: 1px solid rgba(15, 23, 42, 0.1) !important;
          }
          .lang-btn {
            color: #475569 !important;
          }
          .lang-btn:hover {
            color: #0f172a !important;
            background: rgba(15, 23, 42, 0.05) !important;
          }
          .lang-btn.active {
            background: ${activeColor} !important;
            color: #ffffff !important;
            box-shadow: 0 4px 12px ${isB2bPage ? 'rgba(59, 130, 246, 0.3)' : 'rgba(244, 63, 94, 0.3)'} !important;
          }
          .mobile-menu-btn {
            color: #0f172a !important;
          }
        ` : ''}

        nav.navbar:hover:not(.menu-open),
        nav.navbar.dropdown-open:not(.menu-open) {
            background: linear-gradient(
              135deg,
              rgba(18, 17, 26, 0.94) 0%,
              rgba(10, 10, 16, 0.97) 100%
            ) !important;
            backdrop-filter: blur(28px) saturate(160%) !important;
            -webkit-backdrop-filter: blur(28px) saturate(160%) !important;
            border: 1px solid rgba(255, 255, 255, 0.18) !important;
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 14px 36px rgba(0, 0, 0, 0.55) !important;
        }

        @media (max-width: 960px) {
            .desktop-nav {
                display: none !important;
            }
        }
        nav.navbar.on-light,
        nav.navbar.scrolled.on-light {
            background: rgba(255, 255, 255, 0.9) !important;
            border: 1px solid rgba(11, 11, 16, 0.12) !important;
            box-shadow: 0 12px 36px rgba(11, 11, 16, 0.08) !important;
        }
        nav.navbar.on-light .nav-links a,
        nav.navbar.on-light .dropdown-toggle-btn,
        nav.navbar.on-light .nav-login-btn,
        nav.navbar.on-light .lang-btn {
            color: #0b0b10 !important;
        }
        nav.navbar.on-light .nav-links a:hover,
        nav.navbar.on-light .dropdown-toggle-btn:hover {
            background: rgba(11, 11, 16, 0.06) !important;
            color: #0b0b10 !important;
        }
        nav.navbar.on-light .nav-links a.active,
        nav.navbar.on-light .dropdown-toggle-btn.active {
            background: rgba(11, 11, 16, 0.08) !important;
            color: #7c5cc4 !important;
        }
        nav.navbar.on-light .nav-login-btn {
            background: rgba(11, 11, 16, 0.06) !important;
            border: 1px solid rgba(11, 11, 16, 0.14) !important;
        }
        nav.navbar.on-light .language-switch {
            background: rgba(11, 11, 16, 0.06) !important;
            border: 1px solid rgba(11, 11, 16, 0.12) !important;
        }
        nav.navbar.on-light .lang-btn.active {
            background: #0b0b10 !important;
            color: #ffffff !important;
        }
        nav.navbar.on-light .hamburger-line {
            background-color: #0b0b10 !important;
        }
        ${isPricingPage ? `
          .navbar {
            background: rgba(5, 5, 8, 0.94) !important;
            backdrop-filter: blur(18px) !important;
            -webkit-backdrop-filter: blur(18px) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
          }
        ` : ''}
      `}</style>

      <nav className={`navbar${scrolled ? ' scrolled' : ''}${onLightBg && !solutionsOpen ? ' on-light' : ''}${menuOpen ? ' menu-open' : ''}${solutionsOpen ? ' dropdown-open' : ''}`}>
        <div className="nav-container">
          <Link to={prefix || '/'} className="logo" aria-label="AutoFlow Studio Home">
            <img src={logoSrc} alt="AutoFlow Studio" width="36" height="36" style={{ height: '36px', width: 'auto', display: 'block', borderRadius: isSolutionsPage ? '50%' : '0' }} />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="nav-links desktop-nav">
            <li 
              className="nav-dropdown-item"
              onMouseEnter={openSolutions}
              onMouseLeave={scheduleCloseSolutions}
            >
              <button 
                type="button"
                onClick={() => setSolutionsOpen(o => !o)}
                className={`dropdown-toggle-btn ${location.pathname.includes('/solutions') ? 'active' : ''}`}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  lineHeight: 1.2,
                  padding: '10px 14px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.25s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                <span>{t.nav.solutions}</span>
                <span className={`dropdown-arrow ${solutionsOpen ? 'open' : ''}`} style={{ fontSize: '0.75rem', lineHeight: 1 }}>▾</span>
              </button>

              <div
                className={`nav-dropdown-menu ${solutionsOpen ? 'show' : ''}`}
                onMouseEnter={openSolutions}
                onMouseLeave={scheduleCloseSolutions}
              >
                <div className="nav-mega-inner">
                  <div className="nav-mega-grid">
                    {solutionsList.map(s => (
                      <Link
                        key={s.to}
                        to={s.to}
                        className={`nav-mega-card ${location.pathname === s.to ? 'sub-active' : ''}`}
                        onClick={() => setSolutionsOpen(false)}
                      >
                        <span className="nav-mega-icon" aria-hidden="true">
                          <img src={s.iconSrc} alt="" className="nav-mega-clay-img" width="46" height="46" />
                        </span>
                        <span className="nav-mega-text">
                          <span className="nav-mega-title">{s.label}</span>
                          <span className="nav-mega-desc">{s.desc}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="nav-mega-footer">
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.45)' }}>
                      {isNl ? 'Maatwerk systemen in eigen beheer' : 'Custom systems built in code you own'}
                    </span>
                    <Link
                      to={allSolutionsLink.to}
                      className="nav-mega-all"
                      onClick={() => setSolutionsOpen(false)}
                    >
                      <span>{allSolutionsLink.label}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <Link to={prefix + '/pricing'} className={location.pathname === (prefix + '/pricing') ? 'active' : ''}>
                {isNl ? 'Prijzen' : 'Pricing'}
              </Link>
            </li>
            <li>
              <Link to={prefix + '/portfolio'} className={location.pathname.startsWith(prefix + '/portfolio') ? 'active' : ''}>
                {t.nav.portfolio}
              </Link>
            </li>
            <li>
              <Link to={prefix + '/about'} className={location.pathname === (prefix + '/about') ? 'active' : ''}>
                {t.nav.about}
              </Link>
            </li>
            <li>
              <Link to={prefix + '/blog'} className={location.pathname.startsWith(prefix + '/blog') ? 'active' : ''}>
                {t.nav.blog}
              </Link>
            </li>
            <li>
              <Link to={prefix + '/contact'} className={location.pathname === (prefix + '/contact') ? 'active' : ''}>
                {t.nav.contact}
              </Link>
            </li>
          </ul>

          <div className="nav-right">
            <a
              href="https://crm.autoflowstudio.net/"
              className="nav-login-btn desktop-only"
            >
              {t.nav.login}
            </a>
            <div className="language-switch desktop-only">
              <button
                className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                onClick={() => switchLang('en')}
              >
                EN
              </button>
              <button
                className={`lang-btn${lang === 'nl' ? ' active' : ''}`}
                onClick={() => switchLang('nl')}
              >
                NL
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(o => !o)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay${menuOpen ? ' active' : ''}`}>
        <ul className="mobile-nav-links">
          <li className="mobile-dropdown-item" style={{ width: '100%', borderBottom: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <button 
              type="button"
              className="mobile-dropdown-btn" 
              onClick={() => setSolutionsOpen(o => !o)}
              style={{
                background: 'transparent',
                border: 'none',
                color: location.pathname.includes('/solutions') ? '#d1bbfb' : '#ffffff',
                fontFamily: "'Bebas Neue', 'Inter', sans-serif",
                fontSize: 'clamp(1.35rem, 5.5vw, 1.65rem)',
                fontWeight: 700,
                letterSpacing: '0.02em',
                width: '100%',
                textAlign: 'left',
                padding: '13px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <span>{t.nav.solutions}</span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.55)', transform: solutionsOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}>▾</span>
            </button>
            
            <div 
              style={{
                maxHeight: solutionsOpen ? '420px' : '0px',
                overflow: 'hidden',
                transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                paddingLeft: '12px',
                paddingBottom: solutionsOpen ? '10px' : '0px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px'
              }}
            >
              {[allSolutionsLink, ...solutionsList].map(s => (
                <Link
                  key={s.to}
                  to={s.to}
                  className={`mobile-sub-link ${location.pathname === s.to ? 'active' : ''}`}
                  onClick={() => { setSolutionsOpen(false); setMenuOpen(false); }}
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    color: location.pathname === s.to ? '#d1bbfb' : 'rgba(255, 255, 255, 0.68)',
                    fontSize: '0.98rem',
                    fontWeight: location.pathname === s.to ? 600 : 500,
                    textDecoration: 'none',
                    padding: '9px 12px',
                    textAlign: 'left',
                    display: 'block'
                  }}
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </li>

          <li>
            <Link to={prefix + '/pricing'} className={location.pathname === (prefix + '/pricing') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
              {isNl ? 'Prijzen' : 'Pricing'}
            </Link>
          </li>
          <li>
            <Link to={prefix + '/portfolio'} className={location.pathname.startsWith(prefix + '/portfolio') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
              {t.nav.portfolio}
            </Link>
          </li>
          <li>
            <Link to={prefix + '/about'} className={location.pathname === (prefix + '/about') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
              {t.nav.about}
            </Link>
          </li>
          <li>
            <Link to={prefix + '/blog'} className={location.pathname.startsWith(prefix + '/blog') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
              {t.nav.blog}
            </Link>
          </li>
          <li>
            <Link to={prefix + '/contact'} className={location.pathname === (prefix + '/contact') ? 'active' : ''} onClick={() => setMenuOpen(false)}>
              {t.nav.contact}
            </Link>
          </li>
          <li>
            <a href="https://crm.autoflowstudio.net/" className="mobile-login-link" onClick={() => setMenuOpen(false)}>
              {t.nav.login} →
            </a>
          </li>
          <li className="mobile-lang-li">
            <div className="mobile-lang-switch">
              <button
                className={lang === 'en' ? 'active' : ''}
                onClick={() => { switchLang('en'); setMenuOpen(false); }}
              >
                EN
              </button>
              <div className="divider"></div>
              <button
                className={lang === 'nl' ? 'active' : ''}
                onClick={() => { switchLang('nl'); setMenuOpen(false); }}
              >
                NL
              </button>
            </div>
          </li>
        </ul>
      </div>
    </>
  )
}
