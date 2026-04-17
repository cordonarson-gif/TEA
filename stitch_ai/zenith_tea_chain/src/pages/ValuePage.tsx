import { useState } from 'react'
import { Icon } from '../components/Icons'

const stakeholderCards = [
  {
    title: '茶企收益',
    icon: 'leaf' as const,
    items: ['损耗率下降 15-20%', '品质一致性提升到 95%+', '高端产品溢价空间扩大 10-15%'],
  },
  {
    title: '物流商增值',
    icon: 'route' as const,
    items: ['异常处理效率提升 60%', '新增质量服务收入', '沉淀行业差异化能力'],
  },
  {
    title: '社会价值',
    icon: 'globe' as const,
    items: ['减少浪费和重复运输', '推动区域茶产业数字化升级', '提升消费者对产地与品牌的信任'],
  },
]

const money = new Intl.NumberFormat('zh-CN', {
  style: 'currency',
  currency: 'CNY',
  maximumFractionDigits: 0,
})

export function ValuePage() {
  const [shipments, setShipments] = useState(1200)
  const [unitValue, setUnitValue] = useState(4200)
  const [lossRate, setLossRate] = useState(15)

  const currentLoss = shipments * unitValue * (lossRate / 100)
  const savedLoss = currentLoss * 0.34
  const premiumGain = shipments * unitValue * 0.09
  const serviceGain = shipments * 220
  const annualBenefit = savedLoss + premiumGain + serviceGain
  const annualCost = 480000 + shipments * 60
  const paybackMonths = Math.max(1, annualCost / (annualBenefit / 12))

  return (
    <div className="page">
      <section className="page-hero shell">
        <div className="section-heading">
          <span className="section-kicker">Business Value</span>
          <h1>把鲜度能力，转化为可量化的业务回报</h1>
          <p>
            云茗慧链不只是做监测，更围绕 ROI、服务收入和行业示范效应，
            为茶企和物流商建立可持续的商业模型。
          </p>
        </div>

        <div className="hero-side-card">
          <span className="section-kicker">Annual Benefit Snapshot</span>
          <strong className="hero-side-number">{money.format(annualBenefit)}</strong>
          <p>基于默认参数估算的年化综合收益，涵盖损耗降低、溢价提升与服务增收。</p>
        </div>
      </section>

      <section className="section shell">
        <div className="card-grid three">
          {stakeholderCards.map((card) => (
            <article key={card.title} className="feature-card">
              <span className="icon-wrap">
                <Icon name={card.icon} />
              </span>
              <h3>{card.title}</h3>
              <ul className="data-list">
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell roi-grid">
        <article className="roi-card">
          <div className="section-heading compact">
            <span className="section-kicker">ROI Calculator</span>
            <h2>成本收益测算</h2>
            <p>拖动关键参数，快速估算项目对年化收益和回本周期的影响。</p>
          </div>

          <div className="range-stack">
            <label className="range-card">
              <span>年出货批次</span>
              <strong>{shipments} 批</strong>
              <input
                type="range"
                min="300"
                max="3000"
                step="100"
                value={shipments}
                onChange={(event) => setShipments(Number(event.target.value))}
              />
            </label>

            <label className="range-card">
              <span>单批货值</span>
              <strong>{money.format(unitValue)}</strong>
              <input
                type="range"
                min="1000"
                max="12000"
                step="100"
                value={unitValue}
                onChange={(event) => setUnitValue(Number(event.target.value))}
              />
            </label>

            <label className="range-card">
              <span>现有损耗率</span>
              <strong>{lossRate}%</strong>
              <input
                type="range"
                min="5"
                max="30"
                step="1"
                value={lossRate}
                onChange={(event) => setLossRate(Number(event.target.value))}
              />
            </label>
          </div>
        </article>

        <article className="roi-results">
          <div className="score-grid two">
            <div className="score-card">
              <span>当前损耗额</span>
              <strong>{money.format(currentLoss)}</strong>
            </div>
            <div className="score-card">
              <span>年化损耗挽回</span>
              <strong>{money.format(savedLoss)}</strong>
            </div>
            <div className="score-card">
              <span>品质溢价提升</span>
              <strong>{money.format(premiumGain)}</strong>
            </div>
            <div className="score-card">
              <span>增值服务收入</span>
              <strong>{money.format(serviceGain)}</strong>
            </div>
          </div>

          <div className="benefit-summary">
            <div>
              <span>预计年化综合收益</span>
              <strong>{money.format(annualBenefit)}</strong>
            </div>
            <div>
              <span>预估建设成本</span>
              <strong>{money.format(annualCost)}</strong>
            </div>
            <div>
              <span>回本周期</span>
              <strong>{paybackMonths.toFixed(1)} 个月</strong>
            </div>
          </div>
        </article>
      </section>
    </div>
  )
}
