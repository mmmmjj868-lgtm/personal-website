import './About.css'

function About() {
  const experiences = [
    {
      year: '2023 - 至今',
      title: '高级前端工程师',
      company: '某科技公司',
      description: '负责公司核心产品的前端架构设计和团队管理'
    },
    {
      year: '2021 - 2023',
      title: '全栈开发工程师',
      company: '某互联网公司',
      description: '参与多个项目的前后端开发，优化系统性能'
    },
    {
      year: '2019 - 2021',
      title: '前端开发工程师',
      company: '某创业公司',
      description: '从零搭建公司前端技术栈，建立开发规范'
    }
  ]

  const education = [
    {
      year: '2015 - 2019',
      degree: '计算机科学学士',
      school: '某某大学'
    }
  ]

  return (
    <div className="about">
      <section className="about-hero">
        <h1 className="page-title">关于我</h1>
        <p className="page-subtitle">了解我的故事和经历</p>
      </section>

      <section className="about-content">
        <div className="about-intro">
          <div className="about-image">
            <div className="image-placeholder">
              <svg viewBox="0 0 24 24" fill="currentColor" width="60" height="60">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
              </svg>
            </div>
          </div>
          <div className="about-text">
            <h2>你好！</h2>
            <p>
              我是一名充满热情的全栈开发者，专注于创造优雅且高效的数字解决方案。
              拥有多年的开发经验，我擅长将复杂的技术挑战转化为简洁、用户友好的产品。
            </p>
            <p>
              我相信好的代码不仅仅是能运行的代码，更是可读、可维护、可扩展的代码。
              在业余时间，我喜欢探索新技术、阅读技术书籍，以及分享自己的学习心得。
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">年经验</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">完成项目</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">30+</span>
                <span className="stat-label">满意客户</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-details">
          <div className="timeline-section">
            <h3 className="section-heading">
              <span className="heading-icon">💼</span>
              工作经历
            </h3>
            <div className="timeline">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <span className="timeline-year">{exp.year}</span>
                    <h4 className="timeline-title">{exp.title}</h4>
                    <p className="timeline-company">{exp.company}</p>
                    <p className="timeline-description">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="timeline-section">
            <h3 className="section-heading">
              <span className="heading-icon">🎓</span>
              教育背景
            </h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <span className="timeline-year">{edu.year}</span>
                    <h4 className="timeline-title">{edu.degree}</h4>
                    <p className="timeline-company">{edu.school}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="interests-section">
            <h3 className="section-heading">
              <span className="heading-icon">❤️</span>
              兴趣爱好
            </h3>
            <div className="interests-grid">
              <span className="interest-tag">阅读</span>
              <span className="interest-tag">编程</span>
              <span className="interest-tag">摄影</span>
              <span className="interest-tag">旅行</span>
              <span className="interest-tag">音乐</span>
              <span className="interest-tag">咖啡</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About