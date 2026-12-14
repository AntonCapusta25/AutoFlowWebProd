import { useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { PROJECTS } from '../data/projectsData'
import { getT } from '../i18n/translations'
import CTASection from '../components/CTASection'

export default function ProjectDetail({ lang = 'en' }) {
  const { slug } = useParams()
  const project = useMemo(() => PROJECTS.find(p => p.slug === slug), [slug])

  const trans = getT(lang)
  const isNl = lang === 'nl'
  const t = trans.common

  // Get translated fields with fallback to English
  const title = isNl && project?.titleNL ? project.titleNL : project?.title
  const subtitle = isNl && project?.subtitleNL ? project.subtitleNL : project?.subtitle
  const stats = isNl && project?.statsNL ? project.statsNL : project?.stats
  const content = isNl && project?.contentNL ? project.contentNL : project?.content
  const backLink = isNl ? '/nl/portfolio' : '/portfolio'

  useEffect(() => {
    if (project) {
      document.title = `${title} - AutoFlow Studio`
      window.scrollTo(0, 0)
    }
  }, [project, title])

  if (!project) return (
    <div style={{ minHeight: '100vh', background: '#050505', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {isNl ? 'Project niet gevonden' : 'Project not found'}
    </div>
  )

  const glassStyle = {
    background: '#0a0a0e',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '32px'
  }

  return (
    <main style={{ background: '#050505', color: '#F8FAFC', minHeight: '100vh', padding: '120px 20px 80px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Navigation */}
        <Link to={backLink} style={{ display: 'inline-flex', alignItems: 'center', color: '#94A3B8', textDecoration: 'none', marginBottom: '40px', fontSize: '0.9rem', transition: 'color 0.2s' }}
          onMouseOver={e => e.currentTarget.style.color = '#d1bbfb'}
          onMouseOut={e => e.currentTarget.style.color = '#94A3B8'}>
          {t.backToPortfolio}
        </Link>

        {/* Header */}
        <header style={{ marginBottom: '56px', maxWidth: '1000px' }}>
          <div style={{ display: 'inline-block', padding: '6px 14px', borderRadius: '999px', background: 'rgba(209, 187, 251, 0.1)', border: '1px solid rgba(209, 187, 251, 0.28)', color: '#d1bbfb', fontFamily: "ui-monospace, 'SF Mono', monospace", fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', marginBottom: '24px' }}>
            {project.category.toUpperCase()}
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif", fontSize: 'clamp(2.4rem, 4.8vw, 4rem)', fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.06, marginBottom: '24px', color: '#ffffff' }}>
            {title}
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 'clamp(1.05rem, 1.25vw, 1.2rem)', color: 'rgba(255, 255, 255, 0.66)', lineHeight: 1.65, maxWidth: '800px' }}>
            {subtitle}
          </p>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px', marginTop: '36px', padding: '24px 0', borderTop: '1px solid rgba(255, 255, 255, 0.08)', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div>
              <div style={{ fontFamily: "ui-monospace, 'SF Mono', monospace", color: 'rgba(255, 255, 255, 0.45)', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '6px' }}>{t.client}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: '#ffffff' }}>{project.client}</div>
            </div>
            <div>
              <div style={{ fontFamily: "ui-monospace, 'SF Mono', monospace", color: 'rgba(255, 255, 255, 0.45)', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '6px' }}>{t.industry}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: '#ffffff' }}>{project.industry}</div>
            </div>
            <div>
              <div style={{ fontFamily: "ui-monospace, 'SF Mono', monospace", color: 'rgba(255, 255, 255, 0.45)', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '6px' }}>{t.location}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, color: '#ffffff' }}>{project.location}</div>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <style>{`
          .af-case-detail-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 360px;
            gap: 48px;
          }
          @media (max-width: 960px) {
            .af-case-detail-grid {
              grid-template-columns: 1fr;
              gap: 32px;
            }
          }
        `}</style>
        <div className="af-case-detail-grid">
          
          {/* Article Body */}
          <div style={{ background: '#0a0a0e', padding: 'clamp(28px, 4vw, 52px)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <div style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255, 255, 255, 0.78)', lineHeight: 1.75, fontSize: '1.05rem' }}>
              {content ? content.map((block, i) => {
                switch(block.type) {
                  case 'heading':
                    const Tag = block.level === 3 ? 'h3' : 'h2'
                    return <Tag key={i} style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif", color: '#ffffff', fontSize: block.level === 3 ? '1.35rem' : '1.9rem', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.15, marginTop: i === 0 ? '0' : '44px', marginBottom: '18px' }} dangerouslySetInnerHTML={{ __html: block.text }} />
                  case 'paragraph':
                    return <p key={i} style={{ marginBottom: '22px', color: 'rgba(255, 255, 255, 0.74)', lineHeight: 1.75 }} dangerouslySetInnerHTML={{ __html: block.text }} />
                  case 'list':
                    return (
                      <ul key={i} style={{ marginBottom: '32px', paddingLeft: '20px', listStyleType: 'none' }}>
                        {block.items.map((item, j) => (
                          <li key={j} style={{ marginBottom: '12px', position: 'relative', paddingLeft: '24px' }}>
                            <span style={{ position: 'absolute', left: 0, color: '#d1bbfb', fontWeight: 900 }}>•</span>
                            <span dangerouslySetInnerHTML={{ __html: item }} />
                          </li>
                        ))}
                      </ul>
                    )
                  case 'box':
                    return (
                      <div key={i} style={{ background: 'rgba(209, 187, 251, 0.05)', borderLeft: '4px solid #d1bbfb', padding: '32px', borderRadius: '0 16px 16px 0', margin: '40px 0' }}>
                        <h4 style={{ color: '#F8FAFC', fontSize: '1.25rem', fontWeight: 700, marginBottom: '12px' }} dangerouslySetInnerHTML={{ __html: block.title }} />
                        <p style={{ margin: 0, fontSize: '1.05rem', color: '#CBD5E1' }} dangerouslySetInnerHTML={{ __html: block.content }} />
                      </div>
                    )
                  case 'testimonial':
                    return (
                      <blockquote key={i} style={{ margin: '60px 0', padding: '48px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.08)', position: 'relative', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>
                        <div style={{ position: 'absolute', top: '20px', left: '20px', fontSize: '6rem', color: '#d1bbfb', opacity: 0.1, fontFamily: 'serif', lineHeight: 1 }}>"</div>
                        <p style={{ fontStyle: 'italic', fontSize: '1.4rem', color: '#F8FAFC', marginBottom: '24px', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>{block.quote}</p>
                        <cite style={{ display: 'block', fontWeight: 700, color: '#94A3B8', fontStyle: 'normal', fontSize: '1.1rem' }}>— {block.author}</cite>
                      </blockquote>
                    )
                  default: return null
                }
              }) : <p>{isNl ? 'Gedetailleerde case study volgt binnenkort...' : 'Detailed case study content coming soon...'}</p>}
            </div>

          </div>

          {/* Sidebar - Stats & Info */}
          <aside style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
            <div style={glassStyle}>
              <h3 style={{ color: '#F8FAFC', fontSize: '1.25rem', fontWeight: 800, marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '1.5rem' }}>📊</span> {t.keyResults}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {stats.map((s, i) => (
                  <div key={i}>
                    <div style={{ color: '#d1bbfb', fontWeight: 900, fontSize: '1.75rem', lineHeight: 1.2 }}>{s.value}</div>
                    <div style={{ color: '#CBD5E1', fontSize: '0.95rem', fontWeight: 700, marginTop: '4px' }}>{s.label}</div>
                    <div style={{ color: '#64748B', fontSize: '0.85rem', marginTop: '4px', lineHeight: 1.4 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...glassStyle, marginTop: '30px' }}>
              <h3 style={{ color: '#F8FAFC', fontSize: '1.25rem', fontWeight: 800, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '1.5rem' }}>🛠️</span> {t.coreStack}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {project.tools.map((t, i) => (
                  <span key={i} style={{ padding: '8px 16px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '50px', fontSize: '0.8rem', color: '#CBD5E1', border: '1px solid rgba(255, 255, 255, 0.1)', fontWeight: 600 }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ ...glassStyle, marginTop: '24px', padding: '28px', background: 'rgba(209, 187, 251, 0.05)', border: '1px solid rgba(209, 187, 251, 0.18)', textAlign: 'center' }}>
              <h4 style={{ color: 'white', marginBottom: '12px', fontSize: '1rem' }}>{t.questions}</h4>
              <p style={{ color: '#94A3B8', fontSize: '0.85rem', marginBottom: '20px' }}>{t.helpText}</p>
              <Link to={isNl ? '/nl/contact' : '/contact'} style={{ color: '#d1bbfb', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>{t.contactUs}</Link>
            </div>
          </aside>

        </div>
      </div>
      <CTASection lang={lang} />
    </main>
  )
}
