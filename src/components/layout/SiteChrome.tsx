import { Bookmark, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { topics } from '../../data/projects'

export type Theme = 'light' | 'dark'

const githubUrl = 'https://github.com/itzmitto/DesignVault'

const navigation = [
  { label: 'Explore', href: '#explore' },
  { label: 'Categories', href: '#categories' },
  ...Object.entries(topics).map(([href, label]) => ({ href, label })),
  { label: 'Collections', href: '#collections' },
  { label: 'Saved', href: '#saved' },
]

function Wordmark({ homePrefix = "" }: { homePrefix?: string }) {
  return (
    <a className="wordmark" href={homePrefix + "#top"}>
      <img src="/favicon.svg" width="30" height="30" alt="" />
      <span>Designvault<span className="brand-period">.</span></span>
    </a>
  )
}

export function Header({ view, savedCount, homePrefix = "" }: { view: string; savedCount: number; homePrefix?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    if (menuOpen) nav.current?.querySelector('a')?.focus()
  }, [menuOpen])

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="shell header-layout">
        <Wordmark homePrefix={homePrefix} />
        <nav ref={nav} id="primary-nav" aria-label="Primary" className="primary-nav" data-open={menuOpen}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={homePrefix + href} onClick={() => {
                if (menuOpen && window.location.hash === href) menuButton.current?.focus()
                setMenuOpen(false)
              }}
              aria-current={view === href || (['', '#top', '#main'].includes(view) && href === '#explore') ? 'location' : undefined}>
              {label === 'Saved' && <Bookmark size={14} aria-hidden="true" />}
              {label}
              {label === 'Saved' && savedCount > 0 && <span className="nav-count">{savedCount}</span>}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <span className="brand-statement">Designs worth exploring</span>
          <button type="button" ref={menuButton} className="menu-button" aria-controls="primary-nav"
            aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            Menu
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer({ theme, onThemeChange, homePrefix = "" }: { theme: Theme; onThemeChange: () => void; homePrefix?: string }) {
  return (
    <footer className="site-footer" id="about" tabIndex={-1}>
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark homePrefix={homePrefix} />
            <p>A personal collection of original websites and an ongoing exploration of design and frontend engineering.</p>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <a href={homePrefix + "#explore"}>All projects</a>
            <a href={homePrefix + "#categories"}>Categories</a>
          </div>
          <div className="footer-links">
            <h2>Collection</h2>
            <a href={homePrefix + "#collections"}>The collection</a>
            <a href={homePrefix + "#saved"}>Saved projects</a>
          </div>
          <div className="footer-links">
            <h2>Elsewhere</h2>
            <a href={githubUrl}>GitHub</a>
            <button type="button" className="icon-button theme-button" onClick={onThemeChange}
              aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
              {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Designvault</p>
          <p>Designed and developed with care.</p>
        </div>
      </div>
    </footer>
  )
}
