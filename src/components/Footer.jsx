import { Link } from 'react-router-dom'
import { Aperture, Twitter, Github, Linkedin, Youtube, Mail } from 'lucide-react'
import data from '../data/posts.json'

const { categories, siteInfo } = data

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="brand">
            <span className="brand-text">
              <span className="brand-name">عدسة</span>
              <span className="brand-tagline">{siteInfo.tagline}</span>
            </span>
            <span className="brand-icon">
              <Aperture size={24} strokeWidth={1.8} />
            </span>
          </div>
          <p className="footer-desc">{siteInfo.description}</p>
          <div className="footer-social">
            <a href={siteInfo.social.twitter} target="_blank" rel="noreferrer" aria-label="تويتر">
              <Twitter size={16} />
            </a>
            <a href={siteInfo.social.github} target="_blank" rel="noreferrer" aria-label="جيت هب">
              <Github size={16} />
            </a>
            <a href={siteInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="لينكد إن">
              <Linkedin size={16} />
            </a>
            <a href={siteInfo.social.youtube} target="_blank" rel="noreferrer" aria-label="يوتيوب">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">استكشف</h4>
          <ul>
            <li><Link to="/">الرئيسية</Link></li>
            <li><Link to="/blog">المدونة</Link></li>
            <li><Link to="/about">من نحن</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">التصنيفات</h4>
          <ul>
            {categories.map((c) => (
              <li key={c.name}>
                <Link to={`/blog?category=${encodeURIComponent(c.name)}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">ابقَ على اطلاع</h4>
          <p className="footer-desc">
            جديد المقالات والدروس يصل أولاً على بريدنا. راسلنا على:
          </p>
          <a className="footer-mail" href={`mailto:${siteInfo.email}`}>
            <Mail size={15} />
            <span dir="ltr">{siteInfo.email}</span>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© ٢٠٢٦ عدسة. جميع الحقوق محفوظة.</span>
          <span>صُنع بشغف للتصوير</span>
        </div>
      </div>
    </footer>
  )
}
