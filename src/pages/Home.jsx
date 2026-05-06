import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-greeting">你好，我是</span>
          <h1 className="hero-name">
            <span className="name-highlight">毛佳</span>
          </h1>
          <h2 className="hero-title">全栈开发者 / 设计师</h2>
          <p className="hero-description">
            热爱创造优雅的数字体验，专注于用户友好的界面设计和高效的代码实现。
            用技术解决问题，用设计传递价值。
          </p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">查看作品</Link>
            <Link to="/contact" className="btn btn-secondary">联系我</Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-shape shape-1"></div>
          <div className="hero-shape shape-2"></div>
          <div className="hero-shape shape-3"></div>
          <div className="hero-avatar">
            <div className="avatar-placeholder">
              <svg viewBox="0 0 24 24" fill="currentColor" width="80" height="80">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title">我能做什么</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40">
                <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
              </svg>
            </div>
            <h3>前端开发</h3>
            <p>使用 React、Vue 等现代框架构建响应式、高性能的 Web 应用</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40">
                <path d="M20 3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-9 14H5v-2h6v2zm8-4H5v-2h14v2zm0-4H5V7h14v2z"/>
              </svg>
            </div>
            <h3>后端开发</h3>
            <p>使用 Node.js、Python 构建稳定可靠的 API 和服务端应用</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="40" height="40">
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
              </svg>
            </div>
            <h3>UI/UX 设计</h3>
            <p>设计直观美观的用户界面，注重用户体验和交互细节</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-content">
          <h2>有项目想法？</h2>
          <p>让我们一起将它变为现实</p>
          <Link to="/contact" className="btn btn-primary">开始合作</Link>
        </div>
      </section>
    </div>
  )
}

export default Home