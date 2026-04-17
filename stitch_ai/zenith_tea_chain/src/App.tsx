import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/Layout'

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })),
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })),
)
const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage })),
)
const PilotsPage = lazy(() =>
  import('./pages/PilotsPage').then((module) => ({ default: module.PilotsPage })),
)
const TechnologyPage = lazy(() =>
  import('./pages/TechnologyPage').then((module) => ({
    default: module.TechnologyPage,
  })),
)
const ValuePage = lazy(() =>
  import('./pages/ValuePage').then((module) => ({ default: module.ValuePage })),
)

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname])

  return null
}

function RouteBoundary({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<div className="route-loading shell">页面加载中...</div>}>
      {children}
    </Suspense>
  )
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<RouteBoundary><HomePage /></RouteBoundary>} />
          <Route
            path="/technology"
            element={
              <RouteBoundary>
                <TechnologyPage />
              </RouteBoundary>
            }
          />
          <Route
            path="/pilots"
            element={
              <RouteBoundary>
                <PilotsPage />
              </RouteBoundary>
            }
          />
          <Route
            path="/value"
            element={
              <RouteBoundary>
                <ValuePage />
              </RouteBoundary>
            }
          />
          <Route
            path="/about"
            element={
              <RouteBoundary>
                <AboutPage />
              </RouteBoundary>
            }
          />
          <Route
            path="/contact"
            element={
              <RouteBoundary>
                <ContactPage />
              </RouteBoundary>
            }
          />
        </Route>
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </HashRouter>
  )
}

export default App
