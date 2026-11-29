import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Info, Newspaper, FolderOpen, PenTool, ArrowLeft } from 'lucide-react'
import data from '../data/posts.json'

const { posts, categories, siteInfo } = data

export default function About() {
  useEffect(() => {
    document.title = 'من نحن - عدسة'
  }, [])

  const authors = []
  const seen = new Set()
  posts.forEach((p) => {
    if (!seen.has(p.author.name)) {
      seen.add(p.author.name)
      authors.push(p.author)
    }
  })

  const stats = [
    { icon: Newspaper, value: String(posts.length), label: 'مقالة منشورة' },
    { icon: FolderOpen, value: String(categories.length), label: 'تصنيفات' },
    { icon: PenTool, value: String(authors.length), label: 'كاتب' },
  ]

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="container page-hero-inner">
          <span className="chip">
            <Info size={14} />
            تعرف علينا
          </span>
          <h1 className="page-title">
            من <span className="text-gradient">نحن</span>
          </h1>
          <p className="page-sub">{siteInfo.description}</p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container about-grid">
          <div className="about-text">
            <h2 className="section-title section-title-sm">قصة عدسة</h2>
            <p>
              بدأت عدسة من فكرة بسيطة: المعرفة في التصوير الفوتوغرافي يجب أن تكون
              متاحة لكل من يحمل كاميرا أو حتى هاتفاً. ما يجمع كتّابنا هو الشغف
              نفسه، ملاحظة الضوء واللحظة قبل أي شيء آخر.
            </p>
            <p>
              نكتب بالعربية عن الإضاءة والتكوين والمعدات والتقنيات، بلغة عملية
              بعيدة عن التعقيد. كل مقال يخرج من تجربة حقيقية خلف الكاميرا، لا من
              كتالوج مواصفات.
            </p>
            <div className="about-stats">
              {stats.map((s) => (
                <div className="stat-card" key={s.label}>
                  <s.icon size={20} className="stat-icon" />
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title section-title-sm">كتّابنا</h2>
            <div className="authors-grid">
              {authors.map((a) => (
                <div className="author-mini" key={a.name}>
                  <img src={a.avatar} alt={a.name} loading="lazy" />
                  <span className="post-author-name">{a.name}</span>
                  <span className="post-author-role">{a.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container about-cta-wrap">
          <div className="aside-card aside-cta about-cta">
            <h3>جاهز تبدأ القراءة؟</h3>
            <p>تصفح المدونة واختر ما يناسب مستواك واهتمامك.</p>
            <Link to="/blog" className="btn btn-primary">
              استكشف المقالات
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
