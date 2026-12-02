import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import App from './App.tsx'

const StratumSite = lazy(() => import('./projects/stratum/StratumSite'))
const CollectionPage = lazy(() => import('./components/collection/CollectionPage'))

function RoutePosition() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  useEffect(() => {
    if (pathname.startsWith('/projects/stratum')) return
    document.title = 'Designvault — The Digital Design Collection'
    const frame = requestAnimationFrame(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
      else if (navigationType !== 'POP') window.scrollTo(0, 0)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, navigationType])
  return null
}

export default function Router() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p className="shell" role="status">Loading…</p>}>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/collections/stratum" element={<CollectionPage />} />
          <Route path="/projects/stratum/*" element={<StratumSite />} />
          <Route path="*" element={<main className="shell"><h1>Page unavailable</h1><Link to="/">Back to Designvault</Link></main>} />
        </Routes>
        <RoutePosition />
      </Suspense>
    </BrowserRouter>
  )
}
