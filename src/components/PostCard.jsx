import { Link } from 'react-router-dom'
import { Clock, Star, ChevronLeft } from 'lucide-react'
import { formatDate } from '../utils.js'

export default function PostCard({ post, view = 'grid' }) {
  if (view === 'list') {
    return (
      <article className="post-row">
        <Link to={`/blog/${post.slug}`} className="post-row-link">
          <div className="post-row-image">
            <img src={post.image} alt={post.title} loading="lazy" />
            <span className="badge">{post.category}</span>
          </div>
          <div className="post-row-body">
            <div className="post-meta">
              <span className="post-meta-item">
                <Clock size={14} />
                {post.readTime}
              </span>
              <span className="post-meta-dot">•</span>
              <span>{formatDate(post.date)}</span>
            </div>
            <h3 className="post-row-title">{post.title}</h3>
            <p className="post-excerpt">{post.excerpt}</p>
            <div className="post-author">
              <img src={post.author.avatar} alt={post.author.name} loading="lazy" />
              <div>
                <span className="post-author-name">{post.author.name}</span>
                <span className="post-author-role">{post.author.role}</span>
              </div>
            </div>
          </div>
          <span className="post-arrow">
            <ChevronLeft size={18} />
          </span>
        </Link>
      </article>
    )
  }

  return (
    <article className="post-card">
      <Link to={`/blog/${post.slug}`} className="post-card-link">
        <div className="post-card-image">
          <img src={post.image} alt={post.title} loading="lazy" />
          <span className="badge">{post.category}</span>
          {post.featured && (
            <span className="badge badge-featured">
              <Star size={12} />
              مميز
            </span>
          )}
        </div>
        <div className="post-card-body">
          <div className="post-meta">
            <span className="post-meta-item">
              <Clock size={14} />
              {post.readTime}
            </span>
            <span className="post-meta-dot">•</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <h3 className="post-card-title">{post.title}</h3>
          <p className="post-excerpt">{post.excerpt}</p>
          <div className="post-card-footer">
            <div className="post-author">
              <img src={post.author.avatar} alt={post.author.name} loading="lazy" />
              <div>
                <span className="post-author-name">{post.author.name}</span>
                <span className="post-author-role">{post.author.role}</span>
              </div>
            </div>
            <span className="post-arrow">
              <ChevronLeft size={18} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
