import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Aperture, Menu, X, Search } from 'lucide-react'

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/blog', label: 'المدونة' },
  { to: '/about', label: 'من نحن' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-text">
            <span className="brand-name">عدسة</span>
            <span className="brand-tagline">عالم التصوير الفوتوغرافي</span>
          </span>
          <span className="brand-icon">
            <Aperture size={26} strokeWidth={1.8} />
          </span>
        </Link>

        <nav className="nav-pill">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-pill-link">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link to="/blog" className="icon-btn" aria-label="ابحث في المقالات">
            <Search size={18} />
          </Link>
          <Link to="/blog" className="btn btn-primary btn-sm navbar-cta">
            ابدأ القراءة
          </Link>
          <button
            className="icon-btn nav-menu-btn"
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="nav-mobile container">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className="nav-mobile-link">
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
