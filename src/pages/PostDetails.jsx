import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Home as HomeIcon,
  ChevronLeft,
  Clock,
  Calendar,
  Camera,
  Tag,
  ListTree,
  MailOpen,
  ArrowLeft,
} from 'lucide-react'
import data from '../data/posts.json'
import { formatDate, toArabicDigits } from '../utils.js'
import NotFound from './NotFound.jsx'

const { posts } = data

// Turn the raw "content" field into sections: paragraphs plus "##" headings.
function parseContent(content) {
  const blocks = content.split('\n\n').filter(Boolean)
  const sections = []
  let current = { heading: null, paragraphs: [] }
  blocks.forEach((block) => {
    if (block.startsWith('## ')) {
      sections.push(current)
      current = { heading: block.replace(/^##\s+/, ''), paragraphs: [] }
    } else {
      current.paragraphs.push(block)
    }
  })
  sections.push(current)
  return sections.filter((s) => s.heading || s.paragraphs.length)
}

export default function PostDetails() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  const sections = useMemo(() => (post ? parseContent(post.content) : []), [post])
  const headings = sections.filter((s) => s.heading)
  const related = post
    ? posts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3)
    : []

  useEffect(() => {
    document.title = post ? `${post.title} - عدسة` : 'الصفحة غير موجودة - عدسة'
  }, [post])

  if (!post) {
    return <NotFound />
  }

  return (
    <article className="post-page">
      <header className="post-hero">
        <img src={post.image} alt={post.title} className="post-hero-image" />
        <div className="post-hero-overlay" />
        <div className="container post-hero-inner">
          <nav className="breadcrumb" aria-label="مسار التصفح">
            <Link to="/">
              <HomeIcon size={14} />
            </Link>
            <ChevronLeft size={13} />
            <Link to="/blog">المدونة</Link>
            <ChevronLeft size={13} />
            <span>{post.category}</span>
          </nav>
          <div className="post-hero-meta">
            <span className="chip chip-cat">{post.category}</span>
            <span className="post-meta-item">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            <span className="post-meta-item">
              <Clock size={14} />
              {post.readTime}
            </span>
          </div>
          <h1 className="post-hero-title">{post.title}</h1>
          <div className="post-hero-author">
            <div>
              <span className="post-author-name">{post.author.name}</span>
              <span className="post-author-role">{post.author.role}</span>
            </div>
            <img src={post.author.avatar} alt={post.author.name} />
          </div>
        </div>
      </header>

      <div className="container post-layout">
        <aside className="post-aside">
          {headings.length > 0 && (
            <div className="aside-card">
              <h4 className="aside-title">
                محتويات المقال
                <ListTree size={17} className="aside-title-icon" />
              </h4>
              <ol className="toc">
                {headings.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#section-${i}`}>
                      <span>{s.heading}</span>
                      <span className="toc-num">{toArabicDigits(i + 1)}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="aside-card aside-meta">
            <div className="aside-meta-item">
              <Clock size={18} className="aside-meta-icon" />
              <span className="aside-meta-value">{post.readTime.replace(' للقراءة', '')}</span>
              <span className="aside-meta-label">وقت القراءة</span>
            </div>
            <div className="aside-meta-item">
              <Calendar size={18} className="aside-meta-icon" />
              <span className="aside-meta-value">{formatDate(post.date)}</span>
              <span className="aside-meta-label">تاريخ النشر</span>
            </div>
          </div>

          <div className="aside-card aside-cta">
            <span className="aside-cta-icon">
              <MailOpen size={20} />
            </span>
            <h4>لا تفوّت جديدنا</h4>
            <p>تصفح أحدث المقالات والدروس في المدونة.</p>
            <Link to="/blog" className="btn btn-primary btn-sm">
              تصفح المزيد
            </Link>
          </div>
        </aside>

        <div className="post-content">
          <blockquote className="post-lead">“{post.excerpt}”</blockquote>

          {sections.map((section, i) => (
            <section key={i} id={section.heading ? `section-${headings.indexOf(section)}` : undefined}>
              {section.heading && (
                <h2 className="post-h2">
                  <Camera size={20} className="post-h2-icon" />
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((para, j) => (
                <p key={j}>{para}</p>
              ))}
            </section>
          ))}

          <div className="post-tags">
            <span className="post-tags-label">
              <Tag size={15} />
              الوسوم
            </span>
            {post.tags.map((t) => (
              <Link key={t} to={`/blog?q=${encodeURIComponent(t)}`} className="tag-chip">
                {t}
              </Link>
            ))}
          </div>

          <div className="author-card">
            <img src={post.author.avatar} alt={post.author.name} />
            <div>
              <span className="author-card-label">كاتب المقال</span>
              <h3>{post.author.name}</h3>
              <span className="post-author-role">{post.author.role}</span>
              <p>
                مصور محترف، شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-head">
              <div>
                <h2 className="section-title section-title-sm">مقالات قد تعجبك</h2>
                <p className="section-sub">استكشف المزيد من المحتوى المميز</p>
              </div>
              <Link to="/blog" className="read-more">
                عرض الكل
                <ArrowLeft size={15} />
              </Link>
            </div>
            <div className="related-grid">
              {related.map((p) => (
                <Link to={`/blog/${p.slug}`} className="related-card" key={p.id}>
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="badge">{p.category}</span>
                  <div className="related-overlay">
                    <h3>{p.title}</h3>
                    <div className="post-meta">
                      <span className="post-meta-item">
                        <img className="related-avatar" src={p.author.avatar} alt="" loading="lazy" />
                        {p.author.name}
                      </span>
                      <span className="post-meta-item">
                        <Clock size={13} />
                        {p.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
