import { useEffect, useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { BLOG_POSTS, getBlogBySlug } from '../data/blogPosts'
import { NL_BLOG_POSTS, getNlBlogBySlug } from '../data/blogPostsNl'
import { getT } from '../i18n/translations'
import CTASection from '../components/CTASection'
import { supabase } from '../lib/supabase'

export default function BlogPost({ lang = 'en' }) {
  const { slug } = useParams()
  const t = getT(lang)
  const isNl = lang === 'nl'
  const base = isNl ? '/nl/blog' : '/blog'

  const [posts, setPosts] = useState([])
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      setLoading(true)
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('lang', lang)
          .order('created_at', { ascending: false })

        if (error) throw error

        const staticPosts = isNl ? NL_BLOG_POSTS : BLOG_POSTS
        const supabaseSlugs = new Set((data || []).map(p => p.slug))
        const filteredStatic = staticPosts.filter(p => !supabaseSlugs.has(p.slug))

        const formattedSupabase = (data || []).map(p => ({
          slug: p.slug,
          title: p.title,
          desc: p.desc_text,
          date: p.publish_date,
          body: p.body,
          faqs: p.faqs || []
        }))

        const combined = [...formattedSupabase, ...filteredStatic]
        setPosts(combined)
        
        const current = combined.find(p => p.slug === slug)
        setPost(current || null)
      } catch (err) {
        console.error('Error loading blog post:', err)
        const staticPosts = isNl ? NL_BLOG_POSTS : BLOG_POSTS
        setPosts(staticPosts)
        setPost(staticPosts.find(p => p.slug === slug) || null)
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [slug, lang])

  useEffect(() => {
    if (!post) return
    document.title = `${post.title} - AutoFlow Studio`
    document.documentElement.lang = lang
    window.scrollTo(0, 0)

    const schemaId = 'blog-jsonld-schema'
    let scriptEl = document.getElementById(schemaId)
    if (!scriptEl) {
      scriptEl = document.createElement('script')
      scriptEl.id = schemaId
      scriptEl.type = 'application/ld+json'
      document.head.appendChild(scriptEl)
    }

    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': post.title,
      'description': post.desc,
      'datePublished': '2026-07-20T09:00:00+02:00',
      'dateModified': '2026-07-20T09:00:00+02:00',
      'author': {
        '@type': 'Organization',
        'name': 'AutoFlow Studio',
        'url': 'https://autoflow.studio'
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'AutoFlow Studio',
        'url': 'https://autoflow.studio',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://autoflow.studio/images/logo.webp'
        }
      },
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': window.location.href
      }
    }

    if (post.faqs && post.faqs.length > 0) {
      const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': post.faqs.map(faq => ({
          '@type': 'Question',
          'name': faq.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a
          }
        }))
      }
      scriptEl.textContent = JSON.stringify([articleSchema, faqSchema])
    } else {
      scriptEl.textContent = JSON.stringify(articleSchema)
    }

    return () => {
      const el = document.getElementById(schemaId)
      if (el) el.remove()
    }
  }, [slug, post, lang])

  if (loading) return <div style={{ minHeight: '100vh', background: '#050505' }} />

  if (!post) return <Navigate to={base} replace />

  const idx = posts.findIndex(p => p.slug === slug)
  const prev = posts[idx - 1]
  const next = posts[idx + 1]

  const relatedPosts = posts
    .filter(p => p.slug !== slug)
    .slice(0, 3)

  return (
    <main className="main-content" style={{ background: '#050505' }}>
      <section style={{ paddingTop:'130px',paddingBottom:'50px',background:'linear-gradient(180deg,#050505 0%,#0a0a0a 100%)',borderBottom:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth:'800px',margin:'0 auto',padding:'0 24px' }}>
          <Link to={base} style={{ display:'inline-flex',alignItems:'center',gap:'6px',color:'#94A3B8',fontSize:'0.875rem',textDecoration:'none',marginBottom:'28px',transition:'color 0.2s' }}
            onMouseOver={e=>e.currentTarget.style.color='#d1bbfb'} onMouseOut={e=>e.currentTarget.style.color='#94A3B8'}>
            {t.blog.backToBlog}
          </Link>
          <div style={{ display:'inline-block',background:'rgba(209, 187, 251,0.12)',border:'1px solid rgba(209, 187, 251,0.3)',color:'#d1bbfb',padding:'4px 14px',borderRadius:'20px',fontSize:'0.75rem',fontWeight:700,letterSpacing:'0.1em',textTransform:'uppercase',marginBottom:'20px' }}>
            {post.date}
          </div>
          <h1 style={{ fontFamily:"'Space Grotesk', 'Inter', sans-serif", color:'#FFFFFF', fontSize:'clamp(2rem, 4.2vw, 3.2rem)', fontWeight:700, letterSpacing:'-0.03em', lineHeight:1.1, marginBottom:'16px' }}>{post.title}</h1>
          <p style={{ fontFamily:"'Inter', sans-serif", color:'rgba(255, 255, 255, 0.66)', fontSize:'1.05rem', lineHeight:1.65 }}>{post.desc}</p>
        </div>
      </section>

      <section style={{ padding:'60px 24px 80px',background:'#050505' }}>
        <div style={{ maxWidth:'800px',margin:'0 auto' }}>
          <div className="blog-body" dangerouslySetInnerHTML={{ __html: post.body }} />

          {/* Prev/Next */}
          <div style={{ display:'flex',justifyContent:'space-between',gap:'16px',marginTop:'60px',paddingTop:'32px',borderTop:'1px solid rgba(255,255,255,0.08)',flexWrap:'wrap' }}>
            {prev ? (
              <Link to={`${base}/${prev.slug}`} style={{ flex:1,minWidth:'220px',background:'#0a0a0a',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'16px',padding:'20px',textDecoration:'none',transition:'all 0.2s',boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 2px 10px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5)' }}
                onMouseOver={e=>{e.currentTarget.style.borderColor='rgba(209, 187, 251,0.3)';e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,0.1), inset 0 2px 10px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.6)'}}
                onMouseOut={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.1)';e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 2px 10px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5)'}}>
                <div style={{ color:'#64748B',fontSize:'0.75rem',fontWeight:600,marginBottom:'6px' }}>{t.blog.prev}</div>
                <div style={{ color:'#F8FAFC',fontSize:'0.875rem',fontWeight:600,lineHeight:1.4 }}>{prev.title}</div>
              </Link>
            ) : <div style={{flex:1}} />}
            {next ? (
              <Link to={`${base}/${next.slug}`} style={{ flex:1,minWidth:'220px',background:'#0a0a0a',border:'1px solid rgba(255,255,255,0.1)',borderRadius:'16px',padding:'20px',textDecoration:'none',textAlign:'right',transition:'all 0.2s',boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 2px 10px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5)' }}
                onMouseOver={e=>{e.currentTarget.style.borderColor='rgba(209, 187, 251,0.3)';e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,0.1), inset 0 2px 10px rgba(255,255,255,0.2), 0 20px 40px rgba(0,0,0,0.6)'}}
                onMouseOut={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.1)';e.currentTarget.style.transform='none';e.currentTarget.style.boxShadow='inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 2px 10px rgba(255,255,255,0.1), 0 10px 30px rgba(0,0,0,0.5)'}}>
                <div style={{ color:'#64748B',fontSize:'0.75rem',fontWeight:600,marginBottom:'6px' }}>{t.blog.next}</div>
                <div style={{ color:'#F8FAFC',fontSize:'0.875rem',fontWeight:600,lineHeight:1.4 }}>{next.title}</div>
              </Link>
            ) : <div style={{flex:1}} />}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: "'Space Grotesk', 'Inter', sans-serif", color: '#ffffff', fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.025em', marginBottom: '32px', textAlign: 'left' }}>
            {isNl ? 'Gerelateerde Artikelen' : 'Related Articles'}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {relatedPosts.map(p => (
              <Link 
                key={p.slug}
                to={`${base}/${p.slug}`}
                style={{ 
                  background: '#050505', 
                  border: '1px solid rgba(255,255,255,0.06)', 
                  borderRadius: '16px', 
                  padding: '24px', 
                  textDecoration: 'none', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.borderColor = 'rgba(209, 187, 251, 0.3)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(191, 163, 255, 0.08)'
                }}
                onMouseOut={e => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)'
                }}
              >
                <div style={{ color: '#d1bbfb', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {p.date}
                </div>
                <h3 style={{ color: 'white', fontSize: '1.1rem', fontWeight: 700, lineHeight: 1.4, marginBottom: '8px', fontFamily: 'inherit', textTransform: 'none' }}>
                  {p.title}
                </h3>
                <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '16px' }}>
                  {p.desc.length > 90 ? `${p.desc.slice(0, 87)}...` : p.desc}
                </p>
                <div style={{ color: '#d1bbfb', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px', marginTop: 'auto' }}>
                  {isNl ? 'Lees Artikel' : 'Read Article'} 
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection lang={lang} />

      <style>{`
        .blog-body { color: #CBD5E1; font-size: 1rem; line-height: 1.8; }
        .blog-body h1,.blog-body h2,.blog-body h3,.blog-body h4 { color: #F8FAFC; margin: 2em 0 0.75em; font-weight: 700; line-height: 1.3; }
        .blog-body h1 { font-size: 2rem; } .blog-body h2 { font-size: 1.5rem; } .blog-body h3 { font-size: 1.2rem; }
        .blog-body p { margin-bottom: 1.4em; }
        .blog-body ul,.blog-body ol { margin: 1em 0 1.4em 1.5em; }
        .blog-body li { margin-bottom: 0.5em; }
        .blog-body strong { color: #F8FAFC; font-weight: 700; }
        .blog-body a { color: #d1bbfb; text-decoration: underline; }
        .blog-body blockquote { border-left: 3px solid #d1bbfb; padding-left: 1.25em; margin: 1.5em 0; color: #94A3B8; font-style: italic; }
        .blog-body code { background: rgba(255,255,255,0.06); border-radius: 4px; padding: 2px 6px; font-size: 0.9em; color: #d1bbfb; }
        .blog-body table {
          display: block !important;
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: auto !important;
          -webkit-overflow-scrolling: touch;
          border-collapse: collapse !important;
          margin: 1.5em 0 !important;
          background: #0a0a0e !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 12px !important;
        }
        .blog-body thead, .blog-body tbody, .blog-body tr {
          background: transparent !important;
        }
        .blog-body th {
          background: rgba(209, 187, 251, 0.14) !important;
          color: #ffffff !important;
          font-family: 'Space Grotesk', 'Inter', sans-serif !important;
          font-weight: 700 !important;
          padding: 12px 14px !important;
          text-align: left !important;
          border: 1px solid rgba(255,255,255,0.08) !important;
          white-space: nowrap;
        }
        .blog-body td {
          background: transparent !important;
          padding: 12px 14px !important;
          border: 1px solid rgba(255,255,255,0.08) !important;
          color: rgba(255,255,255,0.78) !important;
          min-width: 130px;
        }
        .blog-body img { max-width: 100%; border-radius: 12px; margin: 1.5em 0; }
        .blog-body nav,.blog-body .navbar,.blog-body header,.blog-body .loading-screen { display: none !important; }
      `}</style>
    </main>
  )
}
