import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { useStoredState } from '../../hooks/useStoredState'
import { collectionPath } from './components/Brand'
import { MarketingLayout } from './layouts/MarketingLayout'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './styles/base.css'
import './styles/marketing.css'
import './styles/console.css'

const MarketingHome = lazy(() => import('./pages/MarketingHome'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Enterprise = lazy(() => import('./pages/Enterprise'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Auth = lazy(() => import('./pages/Auth'))

function PagePosition() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
      else if (navigationType !== 'POP') window.scrollTo(0, 0)
    })
    document.title = 'Stratum — Cloud infrastructure concept'
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, navigationType])
  return null
}

export default function StratumSite() {
  const [theme, setTheme] = useStoredState<'light' | 'dark'>('stratum:theme', 'light', (value): value is 'light' | 'dark' => value === 'light' || value === 'dark')
  const themeProps = { dark: theme === 'dark', toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
  return <div className="st" data-theme={theme}>
    <a className="skip-link st-skip" href="#st-main">Skip to content</a>
    <Suspense fallback={<p className="st-container" role="status">Loading Stratum…</p>}>
      <Routes>
        <Route element={<MarketingLayout {...themeProps} />}>
          <Route index element={<MarketingHome />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="enterprise" element={<Enterprise />} />
        </Route>
        <Route path="dashboard" element={<Dashboard {...themeProps} />} />
        <Route path="dashboard/deployments" element={<Dashboard {...themeProps} />} />
        <Route path="dashboard/analytics" element={<Dashboard {...themeProps} />} />
        <Route path="dashboard/storage" element={<Dashboard {...themeProps} />} />
        <Route path="signup" element={<Auth />} />
        <Route path="signup/email" element={<Auth />} />
        <Route path="*" element={<main className="st-container" id="st-main"><h1>Page unavailable</h1><Link className="st-link" to={collectionPath}>Back to the collection</Link></main>} />
      </Routes>
      <PagePosition />
    </Suspense>
  </div>
}
