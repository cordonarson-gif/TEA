import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Icon } from './Icons'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/technology', label: '技术方案' },
  { to: '/pilots', label: '试点案例' },
  { to: '/value', label: '商业价值' },
  { to: '/about', label: '关于我们' },
  { to: '/contact', label: '联系合作' },
]

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <div className="shell site-header-inner">
          <Link className="brand" to="/" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark">
              <Icon name="leaf" />
            </span>
            <span className="brand-copy">
              <strong>云茗慧链</strong>
              <small>The Digital Tea Master</small>
            </span>
          </Link>

          <nav className="site-nav" aria-label="主导航">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-actions">
            <Link className="btn btn-secondary" to="/about">
              团队介绍
            </Link>
            <Link className="btn btn-primary" to="/contact">
              立即咨询
            </Link>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label="打开导航"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <Icon name="menu" />
          </button>
        </div>

        {mobileOpen ? (
          <div className="mobile-nav shell">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `mobile-nav-link${isActive ? ' is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link className="btn btn-primary mobile-cta" to="/contact">
              发起合作沟通
            </Link>
          </div>
        ) : null}
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-branding">
            <div className="brand brand-footer">
              <span className="brand-mark">
                <Icon name="leaf" />
              </span>
              <span className="brand-copy">
                <strong>云茗慧链</strong>
                <small>AI Tea Logistics Platform</small>
              </span>
            </div>
            <p>
              以生物感知、智能调控与质量评估重塑茶叶物流标准，服务茶企、
              物流商与区域产业升级。
            </p>
          </div>

          <div>
            <h3>站点导航</h3>
            <div className="footer-links">
              {navItems.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3>核心能力</h3>
            <div className="footer-links">
              <span>生物传感融合</span>
              <span>AI 动态调控</span>
              <span>ECharts 可视化看板</span>
              <span>标准化试点复制</span>
            </div>
          </div>

          <div>
            <h3>联系渠道</h3>
            <div className="footer-links">
              <a href="tel:400-888-9999">400-888-9999</a>
              <a href="mailto:contact@yunmingchain.com">
                contact@yunmingchain.com
              </a>
              <span>昆明 · 杭州 · 武夷山</span>
              <span>工作日 09:00 - 18:00</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
