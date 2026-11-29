import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, LayoutGrid, List, BookOpen, CameraOff } from 'lucide-react'
import data from '../data/posts.json'
import PostCard from '../components/PostCard.jsx'
import Pagination from '../components/Pagination.jsx'

const { posts, categories } = data
const PAGE_SIZE = 6
const ALL = 'جميع المقالات'

export default function Blog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(searchParams.get('category') || ALL)
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)

  useEffect(() => {
    document.title = 'المدونة - عدسة'
    const q = searchParams.get('q')
    if (q) setQuery(q)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep the category in the URL so a filtered view can be shared or deep-linked.
  useEffect(() => {
    const fromUrl = searchParams.get('category')
    if (fromUrl && fromUrl !== category && categories.some((c) => c.name === fromUrl)) {
      setCategory(fromUrl)
      setPage(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const filtered = useMemo(() => {
    const q = query.trim()
    return [...posts]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((p) => category === ALL || p.category === category)
      .filter((p) => {
        if (!q) return true
        const haystack = [p.title, p.excerpt, p.content, p.category, p.author.name, ...p.tags]
          .join(' ')
        return haystack.includes(q)
      })
  }, [query, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const pickCategory = (name) => {
    setCategory(name)
    setPage(1)
    if (name === ALL) {
      searchParams.delete('category')
    } else {
      searchParams.set('category', name)
    }
    setSearchParams(searchParams, { replace: true })
  }

  return (
    <>
      <section className="page-hero grid-bg">
        <div className="container page-hero-inner">
          <span className="chip">
            <BookOpen size={14} />
            مدونتنا
          </span>
          <h1 className="page-title">
            استكشف <span className="text-gradient">مقالاتنا</span>
          </h1>
          <p className="page-sub">
            اكتشف الدروس والرؤى وأفضل الممارسات لتطوير الحديث في التصوير
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="blog-controls">
            <div className="search-box">
              <Search size={17} className="search-icon" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setPage(1)
                }}
                placeholder="ابحث في المقالات..."
                aria-label="ابحث في المقالات"
              />
            </div>
            <div className="cat-pills">
              {[ALL, ...categories.map((c) => c.name)].map((name) => (
                <button
                  key={name}
                  className={`pill ${category === name ? 'pill-active' : ''}`}
                  onClick={() => pickCategory(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="blog-toolbar">
            <span className="results-count">عرض {filtered.length} مقالات</span>
            <div className="view-toggle">
              <button
                className={view === 'list' ? 'view-btn view-btn-active' : 'view-btn'}
                onClick={() => setView('list')}
                aria-label="عرض كقائمة"
              >
                <List size={17} />
              </button>
              <button
                className={view === 'grid' ? 'view-btn view-btn-active' : 'view-btn'}
                onClick={() => setView('grid')}
                aria-label="عرض كشبكة"
              >
                <LayoutGrid size={17} />
              </button>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="empty-state">
              <CameraOff size={44} strokeWidth={1.4} />
              <h3>لا توجد نتائج مطابقة</h3>
              <p>جرّب كلمة بحث مختلفة أو غيّر التصنيف.</p>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuery('')
                  pickCategory(ALL)
                }}
              >
                مسح البحث والتصنيف
              </button>
            </div>
          ) : view === 'grid' ? (
            <div className="posts-grid">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} view="grid" />
              ))}
            </div>
          ) : (
            <div className="posts-list">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} view="list" />
              ))}
            </div>
          )}

          <Pagination page={safePage} totalPages={totalPages} onChange={setPage} />
        </div>
      </section>
    </>
  )
}
