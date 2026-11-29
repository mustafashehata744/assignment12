import { ChevronRight, ChevronLeft } from 'lucide-react'
import { toArabicDigits } from '../utils.js'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const go = (p) => {
    if (p >= 1 && p <= totalPages && p !== page) {
      onChange(p)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav className="pagination" aria-label="التنقل بين الصفحات">
      <button
        className="page-btn"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label="الصفحة السابقة"
      >
        <ChevronRight size={16} />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          className={`page-btn ${p === page ? 'page-btn-active' : ''}`}
          onClick={() => go(p)}
        >
          {toArabicDigits(p)}
        </button>
      ))}

      <button
        className="page-btn"
        onClick={() => go(page + 1)}
        disabled={page === totalPages}
        aria-label="الصفحة التالية"
      >
        <ChevronLeft size={16} />
      </button>

      <span className="page-info">
        صفحة {toArabicDigits(page)} من {toArabicDigits(totalPages)}
      </span>
    </nav>
  )
}
