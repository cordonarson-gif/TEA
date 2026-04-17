import { useState } from 'react'
import type { FormEvent } from 'react'
import { Icon } from '../components/Icons'

const offices = [
  { city: '昆明', role: '项目运营中心', detail: '面向产区协同、试点交付与项目管理。' },
  { city: '杭州', role: '品牌与销售支持', detail: '面向高端茶企合作、市场拓展与联合方案设计。' },
  { city: '武夷山', role: '产区服务节点', detail: '面向山地运输、岩茶场景与区域复制支持。' },
]

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    company: '',
    contact: '',
    phone: '',
    requirement: '',
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="page">
      <section className="page-hero shell">
        <div className="section-heading">
          <span className="section-kicker">Contact & Collaboration</span>
          <h1>开启您的数字茶业之旅</h1>
          <p>
            无论您是茶企、物流商还是区域产业服务机构，我们都可以一起评估试点可行性、
            场景适配方式与阶段性目标。
          </p>
        </div>

        <div className="hero-side-card">
          <span className="section-kicker">Direct Channel</span>
          <div className="contact-mini-list">
            <div>
              <Icon name="phone" className="tiny-icon" />
              <span>400-888-9999</span>
            </div>
            <div>
              <Icon name="mail" className="tiny-icon" />
              <span>contact@yunmingchain.com</span>
            </div>
            <div>
              <Icon name="map-pin" className="tiny-icon" />
              <span>昆明 · 杭州 · 武夷山</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell contact-grid">
        <article className="form-card">
          <div className="section-heading compact">
            <span className="section-kicker">Inquiry Form</span>
            <h2>在线留言</h2>
            <p>提交基础信息后，我们会在 1 个工作日内与您联系。</p>
          </div>

          <form className="inquiry-form" onSubmit={handleSubmit}>
            <div className="field-grid">
              <label className="field">
                <span>企业名称</span>
                <input
                  value={form.company}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, company: event.target.value }))
                  }
                  required
                />
              </label>
              <label className="field">
                <span>联系人</span>
                <input
                  value={form.contact}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, contact: event.target.value }))
                  }
                  required
                />
              </label>
            </div>

            <label className="field">
              <span>联系电话</span>
              <input
                value={form.phone}
                onChange={(event) =>
                  setForm((current) => ({ ...current, phone: event.target.value }))
                }
                required
              />
            </label>

            <label className="field">
              <span>需求描述</span>
              <textarea
                rows={5}
                value={form.requirement}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    requirement: event.target.value,
                  }))
                }
                required
              />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                提交需求
              </button>
              {submitted ? (
                <p className="success-note">
                  <Icon name="check" className="tiny-icon" />
                  已记录演示请求，当前为前端静态提交示例。
                </p>
              ) : null}
            </div>
          </form>
        </article>

        <div className="contact-side">
          <article className="insight-card">
            <span className="section-kicker">Office Network</span>
            <h3>服务网点分布</h3>
            <div className="office-list">
              {offices.map((office) => (
                <div key={office.city} className="office-card">
                  <strong>{office.city}</strong>
                  <span>{office.role}</span>
                  <p>{office.detail}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="insight-card surface-low">
            <span className="section-kicker">合作流程</span>
            <h3>从沟通到试点的 3 个步骤</h3>
            <div className="step-stack">
              <div>
                <strong>01</strong>
                <span>业务访谈与场景诊断</span>
              </div>
              <div>
                <strong>02</strong>
                <span>方案配置与试点测算</span>
              </div>
              <div>
                <strong>03</strong>
                <span>样板部署与效果复盘</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
