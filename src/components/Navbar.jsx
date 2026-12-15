import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getT } from '../i18n/translations'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  
  const location = useLocation()
  const navigate = useNavigate()

  // Detect current language from URL prefix
  const isNl = location.pathname.startsWith('/nl')
  const lang = isNl ? 'nl' : 'en'
  const prefix = isNl ? '/nl' : ''

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu and dropdown on route change
  useEffect(() => { 
    setMenuOpen(false) 
    setSolutionsOpen(false)
  }, [location.pathname])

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
    { to: prefix + '/solutions', label: isNl ? 'Alle Oplossingen' : 'All Solutions' },
    { to: prefix + '/solutions/ai-agents', label: 'AI Agents' },
    { to: prefix + '/solutions/custom-crm', label: 'Custom CRM Systems' },
    { to: prefix + '/solutions/lead-generation', label: 'Lead Generation' },
    { to: prefix + '/solutions/workflow-automation', label: 'Workflow Automation' },
    { to: prefix + '/solutions/api-integrations', label: 'API & Data Integrations' },
    { to: prefix + '/solutions/custom-software', label: 'Custom Software' },
  ]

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
        .nav-dropdown-item {
            position: relative;
        }
        .dropdown-toggle-btn:hover,
        .dropdown-toggle-btn.active {
            background: ${isSolutionsPage ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.16)'} !important;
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
            top: calc(100% + 12px);
            left: 50%;
            transform: translateX(-50%) translateY(10px);
            background: ${isSolutionsPage ? 'rgba(255, 255, 255, 0.98)' : 'rgba(10, 10, 15, 0.95)'};
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid ${isSolutionsPage ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.08)'};
            border-radius: 18px;
            padding: 10px;
            min-width: 260px;
            display: flex;
            flex-direction: column;
            gap: 4px;
            box-shadow: ${isSolutionsPage ? '0 20px 40px -15px rgba(0, 0, 0, 0.12)' : '0 20px 40px -15px rgba(0, 0, 0, 0.6)'};
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: all 0.3s cubic-bezier(0.32, 0.72, 0, 1);
            z-index: 10000;
        }
        .nav-dropdown-menu::before {
            content: '';
            position: absolute;
            top: -16px;
            left: 0;
            right: 0;
            height: 16px;
            background: transparent;
        }
        .nav-dropdown-menu.show {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateX(-50%) translateY(0);
        }
        .dropdown-sub-link {
            padding: 12px 16px;
            border-radius: 10px;
            color: ${isSolutionsPage ? '#475569' : '#cbd5e1'};
            text-decoration: none;
            font-size: 0.9rem;
            font-weight: 500;
            transition: all 0.2s ease;
            white-space: nowrap;
            text-align: left;
            display: block;
        }
        .dropdown-sub-link:hover {
            background: ${isSolutionsPage ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.06)'};
            color: ${isSolutionsPage ? '#0f172a' : 'white'};
            padding-left: 20px;
        }
        .dropdown-sub-link.sub-active {
            background: ${activeBg};
            color: ${activeColor};
            font-weight: 700;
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

        @media (max-width: 960px) {
            .desktop-nav {
                display: none !important;
            }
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

      <nav className={`navbar${scrolled ? ' scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}>
        <div className="nav-container">
          <Link to={prefix || '/'} className="logo" aria-label="AutoFlow Studio Home">
            <img src={logoSrc} alt="AutoFlow Studio" width="36" height="36" style={{ height: '36px', width: 'auto', display: 'block', borderRadius: isSolutionsPage ? '50%' : '0' }} />
          </Link>

          {/* Desktop Nav Links */}
          <ul className="nav-links desktop-nav">
            <li 
              className="nav-dropdown-item"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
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

              <div className={`nav-dropdown-menu ${solutionsOpen ? 'show' : ''}`}>
                {solutionsList.map(s => (
                  <Link 
                    key={s.to}
                    to={s.to}
                    className={`dropdown-sub-link ${location.pathname === s.to ? 'sub-active' : ''}`}
                    onClick={() => setSolutionsOpen(false)}
                  >
                    {s.label}
                  </Link>
                ))}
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
              {solutionsList.map(s => (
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
