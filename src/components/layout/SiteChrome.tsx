import { Bookmark, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export type Theme = 'light' | 'dark'

const githubUrl = 'https://github.com/itzmitto/DesignVault'

const navigation = [
  { label: 'Explore', href: '#explore' },
  { label: 'Categories', href: '#categories' },
  { label: 'Collections', href: '#collections' },
  { label: 'Saved', href: '#saved' },
  { label: 'About', href: '#about' },
]

function Wordmark() {
  return (
    <a className="wordmark" href="#top">
      <img src="/favicon.svg" width="32" height="32" alt="" />
      <span>Designvault<span className="brand-period">.</span></span>
    </a>
  )
}

export function Header({ theme, onThemeChange, view, savedCount }: {
  theme: Theme
  onThemeChange: () => void
  view: string
  savedCount: number
}) {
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
        <Wordmark />
        <nav ref={nav} id="primary-nav" aria-label="Primary" className="primary-nav" data-open={menuOpen}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              aria-current={view === href || (view === '' && href === '#explore') ? 'location' : undefined}>
              {label === 'Saved' && <Bookmark size={14} aria-hidden="true" />}
              {label}
              {label === 'Saved' && savedCount > 0 && <span className="nav-count">{savedCount}</span>}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="icon-button" href={githubUrl} aria-label="Designvault on GitHub">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.64 1.22 3.28.93.1-.73.39-1.22.71-1.5-2.5-.29-5.12-1.25-5.12-5.57 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.15 3.1-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.8 1.15 3.03 0 4.33-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.09v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
            </svg>
          </a>
          <button type="button" className="icon-button theme-button" onClick={onThemeChange}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>
            {theme === 'light' ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
          </button>
          <button type="button" ref={menuButton} className="icon-button menu-button" aria-controls="primary-nav"
            aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer" id="about" tabIndex={-1}>
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>A personal collection of original websites and an ongoing exploration of design and frontend engineering.</p>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <a href="#explore">All projects</a>
            <a href="#categories">Categories</a>
          </div>
          <div className="footer-links">
            <h2>Collection</h2>
            <a href="#collections">The collection</a>
            <a href="#saved">Saved projects</a>
          </div>
          <div className="footer-links">
            <h2>Elsewhere</h2>
            <a href={githubUrl}>GitHub</a>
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
