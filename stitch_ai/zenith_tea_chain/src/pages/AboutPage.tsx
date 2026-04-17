import { Icon } from '../components/Icons'

const timeline = [
  {
    date: '2023.09',
    title: '项目立项',
    detail: '依托云南高校创新创业资源启动研发，明确以茶叶物流为核心切入口。',
  },
  {
    date: '2024.03',
    title: 'Alpha 版本上线',
    detail: '完成首版感知面板、试点算法模型和基础硬件接入能力。',
  },
  {
    date: '2024.08',
    title: '首批试点落地',
    detail: '在产区与仓配网络开展联合试点，验证闭环数据链和量化收益。',
  },
  {
    date: '2025.01',
    title: '形成复制方法论',
    detail: '沉淀标准化部署流程，支持跨区域、跨茶类的项目复用。',
  },
]

const team = [
  {
    name: '陈若川',
    role: '产品与产业协同',
    detail: '负责茶企合作、试点设计与项目节奏管理，连接业务需求与交付路径。',
  },
  {
    name: '林知遥',
    role: '算法与数据工程',
    detail: '负责鲜度评价模型、异常预警策略和决策引擎优化。',
  },
  {
    name: '周砚秋',
    role: '硬件与边缘系统',
    detail: '负责生物传感模块、边缘网关与现场部署标准化。',
  },
]

const honors = ['高校重点扶持项目', '智慧农业创新展示项目', '区域供应链数字化样板']

export function AboutPage() {
  return (
    <div className="page">
      <section className="page-hero shell">
        <div className="section-heading">
          <span className="section-kicker">About Us</span>
          <h1>数字赋能古茶新生</h1>
          <p>
            云茗慧链源于对传统茶产业痛点的长期观察。我们希望用适度的技术，
            帮产业建立更透明、更智能、更可信的现代化供应链。
          </p>
        </div>

        <div className="hero-side-card">
          <span className="section-kicker">Project DNA</span>
          <div className="stacked-mini-cards">
            <div>
              <Icon name="award" className="tiny-icon" />
              <span>高校孵化</span>
            </div>
            <div>
              <Icon name="team" className="tiny-icon" />
              <span>跨学科团队</span>
            </div>
            <div>
              <Icon name="shield" className="tiny-icon" />
              <span>面向真实场景交付</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <span className="section-kicker">Timeline</span>
          <h2>发展历程</h2>
          <p>从实验室构想到产业现场，我们用一个个可落地节点推动项目成长。</p>
        </div>

        <div className="timeline">
          {timeline.map((item) => (
            <article key={item.date} className="timeline-item">
              <span className="timeline-date">{item.date}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <span className="section-kicker">Team</span>
          <h2>核心团队</h2>
          <p>产品、算法、硬件协同推进，让项目既能讲清楚，也能真部署、真运转。</p>
        </div>

        <div className="card-grid three">
          {team.map((member) => (
            <article key={member.name} className="feature-card">
              <span className="icon-wrap">
                <Icon name="team" />
              </span>
              <h3>{member.name}</h3>
              <strong className="feature-subtitle">{member.role}</strong>
              <p>{member.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading center">
          <span className="section-kicker">Recognition</span>
          <h2>荣誉与成果</h2>
          <p>围绕真实场景形成项目积累，持续打磨从样板试点到规模复制的能力。</p>
        </div>

        <div className="chip-row center">
          {honors.map((honor) => (
            <span key={honor} className="chip static">
              {honor}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
