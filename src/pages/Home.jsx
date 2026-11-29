import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Newspaper,
  Users,
  FolderOpen,
  PenTool,
  Clock,
  Star,
  Camera,
  Aperture,
  Focus,
  Sun,
  Mountain,
  Wrench,
} from 'lucide-react'
import data from '../data/posts.json'
import { formatDate } from '../utils.js'
import PostCard from '../components/PostCard.jsx'

const { posts, categories } = data

const categoryIcons = {
  'إضاءة': Sun,
  'بورتريه': Focus,
  'مناظر طبيعية': Mountain,
  'تقنيات': Camera,
  'معدات': Wrench,
}

export default function Home() {
  useEffect(() => {
    document.title = 'عدسة - عالم التصوير'
  }, [])

  const featured = posts.filter((p) => p.featured)
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
  const authorsCount = new Set(posts.map((p) => p.author.name)).size

  const stats = [
    { icon: Newspaper, value: `${posts.length}+`, label: 'مقالة' },
    { icon: Users, value: '+10ألف', label: 'قارئ' },
    { icon: FolderOpen, value: String(categories.length), label: 'تصنيفات' },
    { icon: PenTool, value: String(authorsCount), label: 'كاتب' },
  ]

  return (
    <>
      <section className="hero grid-bg">
        <div className="container hero-inner">
          <span className="chip">
            <span className="chip-dot" />
            مرحباً بك في عدسة
          </span>
          <h1 className="hero-title">
            اكتشف <span className="text-gradient">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="hero-sub">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>
          <div className="hero-actions">
            <Link to="/blog" className="btn btn-primary">
              استكشف المقالات
              <ArrowLeft size={17} />
            </Link>
            <Link to="/about" className="btn btn-ghost">
              <Aperture size={17} />
              اعرف المزيد
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <s.icon size={20} className="stat-icon" />
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="chip chip-sm">
                <span className="chip-dot" />
                مميز
              </span>
              <h2 className="section-title">مقالات مختارة</h2>
              <p className="section-sub">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="btn btn-primary btn-sm">
              عرض الكل
              <ArrowLeft size={15} />
            </Link>
          </div>

          <div className="featured-list">
            {featured.map((post) => (
              <article className="featured-card" key={post.id}>
                <Link to={`/blog/${post.slug}`} className="featured-card-link">
                  <div className="featured-body">
                    <div className="post-meta">
                      <span className="chip chip-cat">{post.category}</span>
                      <span className="post-meta-item">
                        <Clock size={14} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="featured-title">{post.title}</h3>
                    <p className="post-excerpt">{post.excerpt}</p>
                    <div className="featured-footer">
                      <div className="post-author">
                        <img src={post.author.avatar} alt={post.author.name} loading="lazy" />
                        <div>
                          <span className="post-author-name">{post.author.name}</span>
                          <span className="post-author-role">{formatDate(post.date)}</span>
                        </div>
                      </div>
                      <span className="read-more">
                        اقرأ المقال
                        <ArrowLeft size={15} />
                      </span>
                    </div>
                  </div>
                  <div className="featured-image">
                    <img src={post.image} alt={post.title} loading="lazy" />
                    <span className="badge badge-featured badge-float">
                      <Star size={12} />
                      مميز
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="chip chip-sm">
                <span className="chip-dot" />
                التصنيفات
              </span>
              <h2 className="section-title">استكشف حسب اهتمامك</h2>
              <p className="section-sub">كل تصنيف يجمع مقالاته في مكان واحد</p>
            </div>
          </div>
          <div className="cat-grid">
            {categories.map((c) => {
              const Icon = categoryIcons[c.name] || Camera
              const count = posts.filter((p) => p.category === c.name).length
              return (
                <Link
                  to={`/blog?category=${encodeURIComponent(c.name)}`}
                  className="cat-card"
                  key={c.name}
                >
                  <span className="cat-icon">
                    <Icon size={22} />
                  </span>
                  <span className="cat-name">{c.name}</span>
                  <span className="cat-count">{count} مقالات</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="chip chip-sm">
                <span className="chip-dot" />
                جديد المدونة
              </span>
              <h2 className="section-title">أحدث المقالات</h2>
              <p className="section-sub">آخر ما نشره كتّاب عدسة</p>
            </div>
            <Link to="/blog" className="btn btn-ghost btn-sm">
              عرض الكل
              <ArrowLeft size={15} />
            </Link>
          </div>
          <div className="posts-grid">
            {latest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
