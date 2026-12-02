import { ArrowRight, Search, X } from 'lucide-react'
import type { RefObject } from 'react'
import { plannedProjects } from '../../data/projects'

export function Hero({ query, onQueryChange, searchRef, shortcut, onSearch, publishedCount }: {
  query: string
  onQueryChange: (value: string) => void
  searchRef: RefObject<HTMLInputElement | null>
  shortcut: string
  onSearch: () => void
  publishedCount: number
}) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <a className="announcement" href="#collections">
        <span className="announcement-edge" aria-hidden="true" />
        <span className="announcement-light" aria-hidden="true" />
        <span className="announcement-dot" aria-hidden="true" />
        <span className="announcement-badge">New</span>
        <span>{plannedProjects} unique digital experiences</span>
        <span className="announcement-cta">Explore collection <ArrowRight size={13} aria-hidden="true" /></span>
      </a>
      <h1 id="hero-title">Different ideas, exceptional interfaces.</h1>
      <p className="hero-description">
        A curated collection of handcrafted websites exploring design, creativity, and frontend engineering.
      </p>
      <form className="project-search" role="search" aria-label="Project search" onSubmit={(event) => {
        event.preventDefault()
        onSearch()
      }}>
        <label className="sr-only" htmlFor="project-search">Search websites</label>
        <Search size={18} aria-hidden="true" />
        <input ref={searchRef} id="project-search" type="search" placeholder="Search websites, styles, categories..."
          aria-keyshortcuts="Control+K Meta+K" enterKeyHint="search" value={query} onChange={(event) => onQueryChange(event.target.value)} />
        {query && <button className="icon-button clear-search" aria-label="Clear search" type="button" onClick={() => {
          onQueryChange('')
          searchRef.current?.focus()
        }}><X size={16} aria-hidden="true" /></button>}
        <kbd aria-label={shortcut === '⌘ K' ? 'Command K' : 'Control K'}>{shortcut}</kbd>
      </form>
      <p className="statistics">
        <span><strong>{plannedProjects}</strong> planned websites</span>
        <span aria-hidden="true">·</span>
        <span><strong>{publishedCount}</strong> published</span>
        <span aria-hidden="true">·</span>
        <span><strong>1</strong> design collection</span>
      </p>
    </section>
  )
}
