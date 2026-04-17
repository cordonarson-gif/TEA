import { Icon } from '../components/Icons'

const layers = [
  {
    index: '01',
    title: '感知层：双模生物传感',
    summary:
      '突破单一温湿度监测，通过电子鼻与环境传感组合感知茶多酚氧化率、水分活度与挥发性风味分子变化。',
    points: ['茶多酚氧化率误差控制在 ±0.2%', 'LoRa + 蓝牙混合组网', '支持仓内、车载、冷柜多场景部署'],
    icon: 'sensor' as const,
  },
  {
    index: '02',
    title: '调控层：一茶一策引擎',
    summary:
      '基于茶类、批次、运输距离和外部天气自动生成调控策略，在不同物流节点下发最优执行建议。',
    points: ['支持绿茶、岩茶、普洱等多茶类模板', '动态调节温度、湿度与通风策略', '异常预警前移到问题发生前'],
    icon: 'spark' as const,
  },
  {
    index: '03',
    title: '硬件层：模块化边缘设备',
    summary:
      '传感节点、网关、控制模块可按业务场景灵活拼装，降低试点部署和后续复制的门槛。',
    points: ['边缘网关支持断网缓存与补传', '车载与仓储模块统一运维', '设备接入标准化，便于快速扩点'],
    icon: 'cube' as const,
  },
  {
    index: '04',
    title: '评估层：科学鲜度评价',
    summary:
      '将客观指标和主观口感结合，构建可解释、可追溯、可对比的鲜度评价体系，服务业务决策和品牌传播。',
    points: ['建立质量评分与批次画像', '支持试点评估与投资回报复盘', '打通消费反馈形成闭环'],
    icon: 'shield' as const,
  },
]

const loopSteps = [
  '采后感知',
  '智能判定',
  '执行调控',
  '质量复盘',
]

export function TechnologyPage() {
  return (
    <div className="page">
      <section className="page-hero shell">
        <div className="section-heading">
          <span className="section-kicker">Technology Blueprint</span>
          <h1>从感知到评估，构建茶叶物流的数字底盘</h1>
          <p>
            技术方案不是堆叠设备，而是围绕茶叶鲜度构建一条闭环数据链，
            让采后每一次调控都有依据、每一个结果都能复盘。
          </p>
        </div>

        <div className="hero-side-card">
          <span className="section-kicker">Architecture Snapshot</span>
          <div className="loop-grid">
            {loopSteps.map((item, index) => (
              <div key={item} className="loop-node">
                <strong>{`0${index + 1}`}</strong>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="layer-stack">
          {layers.map((layer, index) => (
            <article
              key={layer.title}
              className={`layer-card${index % 2 === 1 ? ' reversed' : ''}`}
            >
              <div className="layer-copy">
                <span className="layer-index">{layer.index}</span>
                <h2>{layer.title}</h2>
                <p>{layer.summary}</p>
                <ul className="data-list">
                  {layer.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="layer-visual">
                <span className="icon-wrap large">
                  <Icon name={layer.icon} />
                </span>
                <div className="visual-grid">
                  <div>
                    <span>部署方式</span>
                    <strong>{index < 2 ? '软件 + 算法' : '硬件 + 运维'}</strong>
                  </div>
                  <div>
                    <span>价值目标</span>
                    <strong>{index === 3 ? '标准复制' : '精细保鲜'}</strong>
                  </div>
                  <div>
                    <span>落地周期</span>
                    <strong>{index === 0 ? '2-3 周' : '4-6 周'}</strong>
                  </div>
                  <div>
                    <span>试点角色</span>
                    <strong>{index % 2 === 0 ? '茶企 / 仓配' : '运营 / 品控'}</strong>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading center">
          <span className="section-kicker">Closed Loop</span>
          <h2>四步递进的项目方法论</h2>
          <p>先做监测可信，再做策略可用，最后让结果可量化、可复制、可交付。</p>
        </div>

        <div className="card-grid four">
          {loopSteps.map((item, index) => (
            <article key={item} className="solution-card">
              <span className="metric-pill">{`0${index + 1}`}</span>
              <h3>{item}</h3>
              <p>
                {index === 0
                  ? '建立现场基础数据面与茶类画像。'
                  : index === 1
                    ? '借助 AI 引擎生成差异化调控策略。'
                    : index === 2
                      ? '通过硬件执行与异常响应完成闭环。'
                      : '结合品控和销售反馈做复盘评估。'}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
