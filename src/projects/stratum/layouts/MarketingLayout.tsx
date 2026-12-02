import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { collectionPath, stratumPath as base, Wordmark } from '../components/Brand'
import { ActionLink } from '../components/Controls'

const groups = [
  { title: 'Products', links: [['AI routing', '/#ai'], ['Deploy and scale', '/#deploy'], ['Platform services', '/#services']] },
  { title: 'Solutions', links: [['Web applications', '/#deploy'], ['AI applications', '/#ai'], ['Enterprise teams', '/enterprise']] },
  { title: 'Developers', links: [['Console', '/dashboard'], ['Storage', '/dashboard/storage'], ['Build workflow', '/#deploy']] },
  { title: 'Resources', links: [['Release notes', '/#updates'], ['Pricing FAQ', '/pricing#faq'], ['About this project', collectionPath]] },
] as const

export function ThemeButton({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return <button className="st-button st-secondary st-icon-button" type="button" onClick={toggle}
    aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
}

function MarketingHeader() {
  const location = useLocation()
  const [menuKey, setMenuKey] = useState('')
  const [open, setOpen] = useState<string | null>(null)
  const mobileOpen = menuKey === location.key
  const activeMenu = open?.startsWith(location.key + ':') ? open : null
  return (
    <header className="st-site-header" onKeyDown={(event) => {
      if (event.key === 'Escape') {
        setOpen(null)
        setMenuKey('')
        const trigger = event.currentTarget.querySelector<HTMLButtonElement>('[aria-expanded="true"]')
        trigger?.focus()
      }
    }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null) }}>
      <div className="st-container st-header-inner">
        <Wordmark />
        <button type="button" className="st-button st-secondary st-mobile-toggle" aria-expanded={mobileOpen} aria-controls="st-marketing-nav"
          aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuKey(mobileOpen ? '' : location.key)}>
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className="st-marketing-nav" id="st-marketing-nav" aria-label="Stratum navigation" data-open={mobileOpen}>
          <div className="st-nav-links">
            {groups.map(({ title, links }) => {
              const key = location.key + ':' + title
              return <div className="st-nav-group" key={title}>
                <button type="button" aria-expanded={activeMenu === key} onClick={() => setOpen(activeMenu === key ? null : key)}>{title}<ChevronDown size={13} /></button>
                {activeMenu === key && <div className="st-dropdown">
                  {links.map(([label, path]) => <Link key={label} onClick={() => { setOpen(null); setMenuKey('') }}
                    to={path.startsWith('/collections') ? path : base + path}>{label}<ArrowUpRight size={13} /></Link>)}
                </div>}
              </div>
            })}
            <NavLink to={base + '/pricing'}>Pricing</NavLink>
            <NavLink to={base + '/enterprise'}>Enterprise</NavLink>
          </div>
          <div className="st-nav-actions"><ActionLink quiet to={base + '/signup?mode=login'}>Log in</ActionLink><ActionLink to={base + '/signup'}>Sign up</ActionLink></div>
        </nav>
      </div>
    </header>
  )
}

function MarketingFooter({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const groups = [
    ['Platform', [['AI infrastructure', base + '/#ai'], ['Deploy', base + '/#deploy'], ['Storage', base + '/dashboard/storage']]],
    ['Resources', [['Release notes', base + '/#updates'], ['Pricing FAQ', base + '/pricing#faq'], ['Demo console', base + '/dashboard']]],
    ['Company', [['Enterprise', base + '/enterprise'], ['Contact sales', base + '/enterprise#contact'], ['Designvault collection', collectionPath]]],
  ] as const
  return <footer className="st-footer st-container">
    <div className="st-footer-grid">
      <div><Wordmark /><p>Cloud infrastructure concept</p></div>
      {groups.map(([group, links]) => <div key={group}><h2>{group}</h2>{links.map(([text, path]) => <Link key={path} to={path}>{text}</Link>)}</div>)}
    </div>
    <div className="st-footer-bottom"><span className="st-mono st-status"><i /> Local demo available</span><ThemeButton dark={dark} toggle={toggle} /></div>
  </footer>
}

export function MarketingLayout({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return <><MarketingHeader /><main id="st-main" tabIndex={-1}><Outlet /></main><MarketingFooter dark={dark} toggle={toggle} /></>
}
