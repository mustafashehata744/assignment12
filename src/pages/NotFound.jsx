import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Home, BookOpen, Frown } from 'lucide-react'

export default function NotFound() {
  useEffect(() => {
    document.title = 'الصفحة غير موجودة - عدسة'
  }, [])

  return (
    <section className="notfound grid-bg">
      <div className="container notfound-inner">
        <span className="notfound-code">404</span>
        <span className="notfound-face">
          <Frown size={34} />
        </span>
        <h1>عفواً! الصفحة غير موجودة</h1>
        <p>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار
          الصحيح.
        </p>
        <div className="hero-actions">
          <Link to="/" className="btn btn-primary">
            <Home size={16} />
            الذهاب للرئيسية
          </Link>
          <Link to="/blog" className="btn btn-ghost">
            <BookOpen size={16} />
            تصفح المقالات
          </Link>
        </div>
        <div className="notfound-links">
          <span>قد تجد هذه مفيدة:</span>
          <Link to="/blog">المدونة</Link>
          <i>·</i>
          <Link to="/about">من نحن</Link>
        </div>
      </div>
    </section>
  )
}
