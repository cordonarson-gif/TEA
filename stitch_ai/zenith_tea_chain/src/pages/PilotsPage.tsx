import { useState } from 'react'
import { Icon } from '../components/Icons'

const caseStudies = {
  green: {
    label: '绿茶',
    company: '龙井问茶集团',
    region: '杭州西湖龙井核心区',
    challenge: [
      '春茶窗口期短，采后集货与冷藏协调压力大。',
      '高端礼茶对鲜度波动敏感，品牌口碑受交付稳定性影响明显。',
    ],
    solution: [
      '部署采后感知节点与车载调控模块，覆盖采摘点到冷库的首段流程。',
      '建立高价值批次优先调度规则，确保重点订单获得更稳定的保鲜资源。',
    ],
    metrics: [
      { label: '鲜叶损耗下降', value: '34%' },
      { label: '异常处理效率提升', value: '61%' },
      { label: '订单鲜度达标率', value: '96%' },
    ],
    rollout: ['西湖龙井核心产区', '杭州鲜叶分拣中心', '上海高端客户仓'],
  },
  rock: {
    label: '岩茶',
    company: '武夷山茶仓网络',
    region: '福建武夷山岩茶带',
    challenge: [
      '山区运输路况复杂，中转环节多，微环境波动难以稳定控制。',
      '传统仓配依赖经验判断，异常往往在到仓后才被发现。',
    ],
    solution: [
      '使用边缘网关对多段运输过程进行实时缓存和回传，补齐山区链路空白。',
      '在关键中转点启用 AI 预警阈值，提前拦截高风险批次。',
    ],
    metrics: [
      { label: '在途波动缩小', value: '42%' },
      { label: '预警提前时长', value: '30 min' },
      { label: '中转复检通过率', value: '93%' },
    ],
    rollout: ['武夷山茶厂集散点', '南平干线中转', '福州城市配送仓'],
  },
  puer: {
    label: '普洱',
    company: '滇南陈香供应链',
    region: '云南普洱仓配一体网络',
    challenge: [
      '多仓协同、拼配加工和成品分发之间数据断层明显。',
      '仓内环境管理标准不统一，影响不同批次的稳定表现。',
    ],
    solution: [
      '统一多仓监测面板与批次评分体系，为拼配、入仓、发货提供同一数据语言。',
      '建立仓内环境评分和运维节奏，实现跨仓复制。',
    ],
    metrics: [
      { label: '仓内评分一致性', value: '95%' },
      { label: '跨仓调度效率', value: '+38%' },
      { label: '客户投诉下降', value: '27%' },
    ],
    rollout: ['昆明中心仓', '普洱加工仓', '广州成品仓'],
  },
} as const

type CaseKey = keyof typeof caseStudies

const teaKeys = Object.keys(caseStudies) as CaseKey[]

const mapNodes = [
  { left: '72%', top: '34%', label: '杭州', tone: 'tea' },
  { left: '62%', top: '40%', label: '武夷山', tone: 'sky' },
  { left: '44%', top: '61%', label: '昆明', tone: 'soil' },
]

export function PilotsPage() {
  const [activeCase, setActiveCase] = useState<CaseKey>('green')
  const currentCase = caseStudies[activeCase]

  return (
    <div className="page">
      <section className="page-hero shell">
        <div className="section-heading">
          <span className="section-kicker">Pilot Deployments</span>
          <h1>数字赋能，茶香跨越产区与城市</h1>
          <p>
            从产地样板点到区域仓配网络，试点案例不仅展示系统能力，
            也验证了项目复制路径和量化收益。
          </p>
        </div>

        <div className="map-card">
          <div className="map-surface" />
          {mapNodes.map((node) => (
            <button
              key={node.label}
              type="button"
              className={`map-node tone-${node.tone}`}
              style={{ left: node.left, top: node.top }}
            >
              <span />
              <em>{node.label}</em>
            </button>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="chip-row">
          {teaKeys.map((key) => (
            <button
              key={key}
              type="button"
              className={`chip${activeCase === key ? ' is-active' : ''}`}
              onClick={() => setActiveCase(key)}
            >
              {caseStudies[key].label}
            </button>
          ))}
        </div>

        <div className="case-study-grid">
          <article className="case-overview">
            <div className="overview-head">
              <div>
                <span className="tag">{currentCase.label}</span>
                <h2>{currentCase.company}</h2>
                <p>{currentCase.region}</p>
              </div>
              <span className="icon-wrap subtle">
                <Icon name="globe" />
              </span>
            </div>

            <div className="overview-columns">
              <div>
                <h3>痛点分析</h3>
                <ul className="data-list">
                  {currentCase.challenge.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>解决方案</h3>
                <ul className="data-list">
                  {currentCase.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <div className="score-grid">
            {currentCase.metrics.map((metric) => (
              <article key={metric.label} className="score-card">
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <span className="section-kicker">Rollout Path</span>
          <h2>试点复制路径</h2>
          <p>围绕一条代表性供应链做深做透，再复制到区域节点网络，降低扩张不确定性。</p>
        </div>

        <div className="route-preview-grid">
          {currentCase.rollout.map((item, index) => (
            <article key={item} className="preview-card">
              <span className="metric-pill">{`0${index + 1}`}</span>
              <h3>{item}</h3>
              <p>
                {index === 0
                  ? '建立核心产区样板标准。'
                  : index === 1
                    ? '验证中转协同与数据回传。'
                    : '完成下游交付与质量复盘。'}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
