import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: '电商平台',
      description: '一个功能完整的在线购物平台，包含商品展示、购物车、订单管理等功能。采用 React + Node.js + MongoDB 架构。',
      tags: ['React', 'Node.js', 'MongoDB'],
      image: null,
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: '任务管理系统',
      description: '团队协作任务管理工具，支持任务分配、进度跟踪、实时通知等功能。使用 Vue.js + Express 构建。',
      tags: ['Vue.js', 'Express', 'PostgreSQL'],
      image: null,
      link: '#',
      github: '#'
    },
    {
      id: 3,
      title: '个人博客系统',
      description: '支持 Markdown 编辑的个人博客平台，包含文章管理、分类标签、评论系统等功能。',
      tags: ['React', 'MDX', 'Tailwind'],
      image: null,
      link: '#',
      github: '#'
    },
    {
      id: 4,
      title: '数据可视化仪表盘',
      description: '企业数据分析仪表盘，支持多种图表类型和数据导出功能，实时数据更新展示。',
      tags: ['React', 'D3.js', 'Charts'],
      image: null,
      link: '#',
      github: '#'
    },
    {
      id: 5,
      title: '天气预报应用',
      description: '基于地理位置的天气应用，提供实时天气信息、天气预报和生活建议。',
      tags: ['React', 'API', 'Geolocation'],
      image: null,
      link: '#',
      github: '#'
    },
    {
      id: 6,
      title: '在线教育平台',
      description: '支持视频课程、测验系统的在线学习平台，包含用户进度跟踪和证书生成。',
      tags: ['Vue.js', 'Node.js', 'Video'],
      image: null,
      link: '#',
      github: '#'
    }
  ]

  return (
    <div className="projects">
      <section className="projects-hero">
        <h1 className="page-title">项目作品</h1>
        <p className="page-subtitle">展示我的开发作品和实践项目</p>
      </section>

      <section className="projects-content">
        <div className="projects-filter">
          <button className="filter-btn active">全部</button>
          <button className="filter-btn">前端</button>
          <button className="filter-btn">全栈</button>
          <button className="filter-btn">工具</button>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="50" height="50">
                    <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zM5 15h14v3H5z"/>
                  </svg>
                </div>
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                    查看详情
                  </a>
                  <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Projects