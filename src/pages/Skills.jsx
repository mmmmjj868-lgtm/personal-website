import './Skills.css'

function Skills() {
  const skillCategories = [
    {
      title: '前端技术',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Vue.js', level: 85 },
        { name: 'JavaScript', level: 95 },
        { name: 'TypeScript', level: 80 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'Tailwind CSS', level: 85 },
      ]
    },
    {
      title: '后端技术',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Python', level: 75 },
        { name: 'Express', level: 80 },
        { name: 'MongoDB', level: 70 },
        { name: 'PostgreSQL', level: 65 },
        { name: 'REST API', level: 90 },
      ]
    },
    {
      title: '工具与其他',
      skills: [
        { name: 'Git', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Webpack', level: 70 },
        { name: 'Docker', level: 60 },
        { name: 'Linux', level: 65 },
        { name: 'Figma', level: 75 },
      ]
    }
  ]

  return (
    <div className="skills">
      <section className="skills-hero">
        <h1 className="page-title">技能专长</h1>
        <p className="page-subtitle">我的技术栈和专业能力</p>
      </section>

      <section className="skills-content">
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h2 className="category-title">{category.title}</h2>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="certificates-section">
          <h2 className="section-heading">证书与认证</h2>
          <div className="certificates-grid">
            <div className="certificate-card">
              <div className="cert-icon">📜</div>
              <h3>前端开发认证</h3>
              <p>某某机构认证</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🏆</div>
              <h3>全栈开发认证</h3>
              <p>某某平台认证</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">✨</div>
              <h3>云计算基础认证</h3>
              <p>AWS Cloud Practitioner</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Skills