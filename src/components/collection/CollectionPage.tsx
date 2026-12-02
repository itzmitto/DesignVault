import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Code2, Download, Layers } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { Header, Footer } from '../layout/SiteChrome'
import { useSavedProjects, useVaultTheme } from '../../hooks/useVaultSettings'
import { stratumCollection } from '../../data/collections/stratum'
import type { CollectionScreen, ScreenGroup } from '../../data/collections/stratum'
import { stratumPath } from '../../projects/stratum/components/Brand'
import { publishedProjects } from '../../data/projects'
import { DesignGuide } from './DesignGuide'
import { ScreenshotViewer } from './ScreenshotViewer'
import { AgentModal } from '../agent/AgentModal'
import { downloadArchive } from '../agent/files'
import { compilePrompt } from '../agent/prompt'
import './collection.css'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'product', label: 'Product' },
  { id: 'flow', label: 'User flows' },
  { id: 'guide', label: 'Design guide' },
] as const
type Tab = (typeof tabs)[number]['id']

const overviewLinks = [
  { id: 'product', label: 'INSIDE THE PRODUCT', title: 'Explore the product dashboard.', copy: 'Projects, releases, analytics, and storage.' },
  { id: 'flow', label: 'FOLLOW THE JOURNEY', title: 'From signup to your first project.', copy: 'Three captured states from the local demo.' },
  { id: 'guide', label: 'MAKE IT YOUR OWN', title: 'A style guide for your agent.', copy: 'Typography, components, and behavior.' },
] as const

function ScreenTile({ screen, open }: { screen: CollectionScreen; open: () => void }) {
  const capture = screen.previews[0]
  return <button type="button" className="dv-screen-tile" onClick={open}>
    <div className="dv-screen-art"><img src={capture.src} alt="" width={capture.width} height={capture.height} loading="lazy" decoding="async" /></div>
    <div className="dv-screen-copy"><strong>{screen.title}</strong><ArrowUpRight size={17} aria-hidden="true" /><p>{screen.description}</p></div>
  </button>
}

export default function CollectionPage() {
  const { project, screens, guideUrl } = stratumCollection
  const { saved, toggleBookmark } = useSavedProjects()
  const { theme, toggleTheme } = useVaultTheme()
  const [params, setParams] = useSearchParams()
  const [viewer, setViewer] = useState<string | null>(null)
  const [agent, setAgent] = useState(false)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const tab = tabs.find(item => item.id === params.get('tab'))?.id ?? 'overview'
  const isSaved = saved.includes(project.id)
  const byGroup = (group: ScreenGroup) => screens.filter(screen => screen.group === group)
  const featured = screens[0]
  const selectTab = (next: Tab) => setParams(next === 'overview' ? {} : { tab: next })

  async function exportCollection() {
    setBusy(true)
    setStatus('')
    try {
      await downloadArchive(stratumCollection, screens, true, compilePrompt(stratumCollection, screens, '', 'My project’s existing stack', true), 'stratum-collection.zip', true)
      setStatus('Collection downloaded.')
    } catch {
      setStatus('The collection could not be downloaded. Try again.')
    } finally { setBusy(false) }
  }

  return <div id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header view="#collections" homePrefix="/" savedCount={publishedProjects.filter(item => saved.includes(item.id)).length} />
    <main className="dv-collection shell" id="main" tabIndex={-1}>
      <Link to="/#collections" className="dv-back"><ArrowLeft size={16} /> Back to all collections</Link>
      <div className="dv-collection-header">
        <div className="dv-identity">
          <span className="dv-project-mark"><project.icon size={39} /></span>
          <div>
            <p className="dv-kicker">THE PROJECT COLLECTION</p>
            <h1>{project.name}</h1>
            <p>{project.description}</p>
            <div className="dv-meta"><span>Project {String(project.number).padStart(2, '0')}</span><span>{screens.length} screenshots</span><span>{project.category}</span></div>
          </div>
        </div>
        <div className="dv-collection-actions">
          <div className="dv-actions">
            <button type="button" className="dv-button dv-primary" onClick={() => setAgent(true)}><Code2 size={16} /> Use in agent</button>
            <Link to={stratumPath} className="dv-button">Live website <ArrowUpRight size={15} /></Link>
            <button type="button" className="dv-button" onClick={() => void exportCollection()} disabled={busy}><Download size={15} /> {busy ? 'Preparing…' : 'Download collection'}</button>
            <button type="button" className="dv-button dv-icon-button" aria-label="Bookmark Stratum" aria-pressed={isSaved} onClick={() => toggleBookmark(project.id)}><Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} /></button>
          </div>
          {status && <p className="dv-status" role="status">{status}</p>}
        </div>
      </div>
      <div className="dv-tabs" id="collection-tabs" role="tablist" aria-label="Collection content" onKeyDown={event => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
        event.preventDefault()
        const index = tabs.findIndex(item => item.id === tab)
        const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[tabs.length - 1] : tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]
        selectTab(next.id)
        document.getElementById('tab-' + next.id)?.focus()
      }}>
        {tabs.map(({ id, label }) => <button key={id} type="button" id={'tab-' + id} role="tab" tabIndex={tab === id ? 0 : -1}
          aria-selected={tab === id} aria-controls="collection-panel" onClick={() => selectTab(id)}>
          {label}{id !== 'overview' && id !== 'guide' && <> <span>·</span> {byGroup(id).length}</>}
        </button>)}
      </div>
      <div className="dv-tab-body" id="collection-panel" role="tabpanel" aria-labelledby={'tab-' + tab} tabIndex={0}>
        {tab === 'overview' && <>
          <div className="dv-overview">
            <button type="button" className="dv-featured" onClick={() => setViewer(featured.id)}><img src={featured.previews[0].src} alt="Stratum’s marketing homepage" width="1440" height="900" /><strong>Explore the homepage <ArrowUpRight size={16} /></strong></button>
            <div className="dv-overview-links">
              {overviewLinks.map(({ id, label, title, copy }, index) => <button type="button" key={id} onClick={() => {
                selectTab(id)
                document.getElementById('collection-tabs')?.scrollIntoView()
                document.getElementById('tab-' + id)?.focus()
              }}><p className="dv-kicker">0{index + 1} / {label}</p><strong>{title}</strong><p>{copy}</p><ArrowUpRight size={18} /></button>)}
            </div>
          </div>
          <section className="dv-section">
            <div className="dv-section-head"><h2>Marketing pages</h2><button className="dv-button" type="button" onClick={() => selectTab('marketing')}>View all <ArrowRight size={15} /></button></div>
            <div className="dv-screen-grid">{byGroup('marketing').map(screen => <ScreenTile key={screen.id} screen={screen} open={() => setViewer(screen.id)} />)}</div>
          </section>
        </>}
        {tab === 'guide' && <DesignGuide url={guideUrl} />}
        {tab !== 'overview' && tab !== 'guide' && <section className="dv-section">
          <div className="dv-section-head"><div><h2>{tab === 'marketing' ? 'Marketing pages' : tab === 'product' ? 'Product screens' : 'Signup journey'}</h2><p>{byGroup(tab).length} captured screens</p></div><Layers size={20} /></div>
          <div className="dv-screen-grid">{byGroup(tab).map(screen => <ScreenTile key={screen.id} screen={screen} open={() => setViewer(screen.id)} />)}</div>
        </section>}
      </div>
    </main>
    <Footer theme={theme} onThemeChange={toggleTheme} homePrefix="/" />
    {viewer && <ScreenshotViewer screens={tab === 'overview' || tab === 'guide' ? screens : byGroup(tab)} initial={viewer} onClose={() => setViewer(null)} />}
    {agent && <AgentModal collection={stratumCollection} onClose={() => setAgent(false)} />}
  </div>
}
