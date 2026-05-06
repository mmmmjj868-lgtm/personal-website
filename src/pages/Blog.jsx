import { useState } from 'react'
import './Blog.css'

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('全部')

  const categories = ['全部', '技术', '生活', '教程', '思考']

  const posts = [
    {
      id: 1,
      title: 'React 18 新特性详解',
      excerpt: '深入探讨 React 18 的新特性，包括并发渲染、自动批处理、Suspense 改进等...',
      category: '技术',
      date: '2024-01-15',
      readTime: '8 分钟'
    },
    {
      id: 2,
      title: '如何高效学习编程',
      excerpt: '分享我的编程学习方法和心得，帮助你更快地掌握新技术...',
      category: '教程',
      date: '2024-01-10',
      readTime: '5 分钟'
    },
    {
      id: 3,
      title: '我的年度总结',
      excerpt: '回顾过去一年的成长和收获，展望未来的目标和计划...',
      category: '生活',
      date: '2023-12-31',
      readTime: '10 分钟'
    },
    {
      id: 4,
      title: 'TypeScript 最佳实践',
      excerpt: '介绍 TypeScript 在实际项目中的最佳实践和常见陷阱...',
      category: '技术',
      date: '2023-12-20',
      readTime: '12 分钟'
    },
    {
      id: 5,
      title: '关于代码重构的思考',
      excerpt: '探讨何时进行重构、如何重构，以及重构的风险和收益...',
      category: '思考',
      date: '2023-12-15',
      readTime: '6 分钟'
    },
    {
      id: 6,
      title: 'Vue 3 组合式 API 入门',
      excerpt: 'Vue 3 组合式 API 的基础概念和实际应用案例...',
      category: '教程',
      date: '2023-12-10',
      readTime: '15 分钟'
    }
  ]

  const filteredPosts = selectedCategory === '全部'
    ? posts
    : posts.filter(post => post.category === selectedCategory)

  return (
    <div className="blog">
      <section className="blog-hero">
        <h1 className="page-title">博客文章</h1>
        <p className="page-subtitle">记录学习心得，分享技术经验</p>
      </section>

      <section className="blog-content">
        <div className="blog-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <div className="blog-card-header">
                <span className="blog-category">{post.category}</span>
                <span className="blog-date">{post.date}</span>
              </div>
              <h2 className="blog-title">{post.title}</h2>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-card-footer">
                <span className="read-time">{post.readTime}阅读</span>
                <a href="#" className="read-more">
                  阅读全文 →
                </a>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="no-posts">
            <p>暂无相关文章</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default Blog