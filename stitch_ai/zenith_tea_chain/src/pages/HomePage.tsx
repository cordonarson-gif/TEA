import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icons'

const ChartPanel = lazy(() =>
  import('../components/ChartPanel').then((module) => ({ default: module.ChartPanel })),
)

const painPoints = [
  {
    title: '高损耗率',
    stat: '15%+',
    description:
      '传统冷链难以精细覆盖采后到交付各节点，鲜叶在温湿波动中损耗高、价值折损快。',
    icon: 'trend' as const,
    tone: 'tea',
  },
  {
    title: '标准缺失',
    stat: '78%',
    description:
      '茶叶物流过程缺少统一的鲜度与保鲜评价标准，品质波动难以被及时识别与纠偏。',
    icon: 'alert' as const,
    tone: 'soil',
  },
  {
    title: '评价断层',
    stat: '45%',
    description:
      '消费者端体验与产地数据脱节，品牌方无法形成稳定的质量闭环和复购口碑。',
    icon: 'chart' as const,
    tone: 'sky',
  },
]

const solutions = [
  {
    title: '生物传感',
    description:
      '采集茶多酚氧化率、水分活度、挥发性风味分子，构建更贴近真实鲜度的感知底座。',
    icon: 'sensor' as const,
  },
  {
    title: 'AI 动态调控',
    description:
      '依据茶类、天气、时段与运输距离自动下发调控策略，实现一茶一策的动态保鲜。',
    icon: 'spark' as const,
  },
  {
    title: '模块化硬件',
    description:
      '传感节点、边缘网关和执行模块快速拼装，便于冷库、干线车辆与仓内灵活部署。',
    icon: 'cube' as const,
  },
  {
    title: '科学评价',
    description:
      '将主观口感与客观数据打通，形成试点可复制、可度量、可审计的评价体系。',
    icon: 'shield' as const,
  },
]

const previewSites = [
  {
    region: '杭州龙井核心区',
    tag: '绿茶',
    detail: '以高价值春茶为先导，验证采后 12 小时内的鲜度守护能力。',
  },
  {
    region: '武夷山岩茶带',
    tag: '岩茶',
    detail: '针对多级中转和山区路况，优化干线运输中的微环境波动控制。',
  },
  {
    region: '普洱加工仓配网',
    tag: '普洱',
    detail: '打通原料仓、拼配工厂、成品仓三段式仓配数据链，提升调度效率。',
  },
]

export function HomePage() {
  return (
    <div className="page">
      <section className="hero hero-home shell">
        <div className="hero-copy">
          <span className="eyebrow">
            <Icon name="spark" />
            The Digital Tea Master
          </span>
          <h1 className="hero-display">
            AI 守护每一片茶叶的
            <span className="gradient-text"> 新鲜与纯粹</span>
          </h1>
          <p className="hero-lead">
            云茗慧链围绕茶叶物流全链路构建感知、调控、执行、评价四位一体平台，
            让鲜叶、成品茶和高端礼茶都能拥有更稳定、可解释的品质保障。
          </p>
          <div className="action-row">
            <Link className="btn btn-primary" to="/contact">
              开启合作评估
            </Link>
            <Link className="btn btn-secondary" to="/technology">
              <Icon name="play" />
              查看方案
            </Link>
          </div>
          <div className="metric-strip">
            <div>
              <strong>34%</strong>
              <span>鲜叶损耗下降</span>
            </div>
            <div>
              <strong>95%+</strong>
              <span>品质一致性</span>
            </div>
            <div>
              <strong>7x24</strong>
              <span>节点在线监测</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orb hero-orb-primary" />
          <div className="hero-orb hero-orb-secondary" />
          <div className="glass-panel status-panel">
            <div className="panel-header">
              <div>
                <span className="panel-label">实时监测状态</span>
                <h2>龙井核心产区</h2>
              </div>
              <span className="status-badge">
                <span className="status-dot" />
                正常流转
              </span>
            </div>

            <div className="status-grid">
              <article className="soft-card">
                <span>环境温度</span>
                <strong>4.2°C</strong>
                <div className="meter">
                  <i style={{ width: '74%' }} />
                </div>
              </article>
              <article className="soft-card">
                <span>湿度控制</span>
                <strong className="secondary-text">65%</strong>
                <div className="meter meter-secondary">
                  <i style={{ width: '66%' }} />
                </div>
              </article>
            </div>

            <div className="signal-list">
              <div>
                <span>风味活性</span>
                <strong>89.4</strong>
              </div>
              <div>
                <span>调控建议</span>
                <strong>降低 0.6°C</strong>
              </div>
              <div>
                <span>异常响应</span>
                <strong>2.4 min</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <span className="section-kicker">Industry Pain Points</span>
          <h2>产业破局点</h2>
          <p>
            从采后保鲜、在途调控到消费端反馈，茶叶物流的核心问题不在单点，
            而在于缺少统一的数字化闭环。
          </p>
        </div>

        <div className="card-grid three">
          {painPoints.map((item) => (
            <article key={item.title} className={`feature-card tone-${item.tone}`}>
              <span className="icon-wrap">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <strong className="feature-stat">{item.stat}</strong>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading center">
          <span className="section-kicker">Core Solutions</span>
          <h2>四维一体解决方案</h2>
          <p>
            以新中式科技风为基底，将自然感与数字精度结合，形成完整、可复制的项目交付模型。
          </p>
        </div>

        <div className="card-grid four">
          {solutions.map((item) => (
            <article key={item.title} className="solution-card">
              <span className="icon-wrap subtle">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell dashboard-section">
        <div className="dashboard-card">
          <div className="section-heading compact">
            <span className="section-kicker">ECharts Dashboard</span>
            <h2>茶叶物流鲜度看板</h2>
            <p>
              将鲜度指数和环境偏差事件放进同一个决策视图，帮助运营团队快速定位关键节点。
            </p>
          </div>
          <Suspense fallback={<div className="chart-canvas chart-loading">数据看板加载中...</div>}>
            <ChartPanel />
          </Suspense>
        </div>

        <div className="dashboard-side">
          <article className="insight-card">
            <span className="section-kicker">AI Insight</span>
            <h3>高风险节点已前移识别</h3>
            <p>系统将在中转前 30 分钟主动发出微环境调控建议，降低后续波动放大风险。</p>
            <ul className="data-list">
              <li>异常预测准确率 92%</li>
              <li>建议执行率 88%</li>
              <li>温湿波动缩小 41%</li>
            </ul>
          </article>

          <article className="insight-card surface-low">
            <span className="section-kicker">Deployment</span>
            <h3>试点扩展节奏</h3>
            <div className="step-stack">
              <div>
                <strong>01</strong>
                <span>核心产区样板点</span>
              </div>
              <div>
                <strong>02</strong>
                <span>仓配一体复制</span>
              </div>
              <div>
                <strong>03</strong>
                <span>区域级网络联动</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <span className="section-kicker">Pilot Preview</span>
          <h2>试点预览</h2>
          <p>先在高价值、高波动、高口碑敏感度的茶类中落地，再逐步复制到区域供应链。</p>
        </div>

        <div className="route-preview-grid">
          {previewSites.map((item) => (
            <article key={item.region} className="preview-card">
              <div className="preview-top">
                <span className="tag">{item.tag}</span>
                <Icon name="map-pin" className="tiny-icon" />
              </div>
              <h3>{item.region}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell cta-banner">
        <div>
          <span className="section-kicker">Ready To Collaborate</span>
          <h2>从一条茶路开始，做出可复制的区域样板</h2>
        </div>
        <Link className="btn btn-primary" to="/contact">
          发起合作沟通
        </Link>
      </section>
    </div>
  )
}
