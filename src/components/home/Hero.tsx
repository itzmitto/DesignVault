import { Search, X } from 'lucide-react'
import type { RefObject } from 'react'
import { plannedProjects } from '../../data/projects'

export function Hero({ query, onQueryChange, searchRef, shortcut, onSearch }: {
  query: string
  onQueryChange: (value: string) => void
  searchRef: RefObject<HTMLInputElement | null>
  shortcut: string
  onSearch: () => void
}) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <p className="eyebrow"><span aria-hidden="true" />The digital design collection<span aria-hidden="true" /></p>
      <h1 id="hero-title">Different ideas. <em>Exceptional interfaces.</em></h1>
      <p className="hero-description">
        A curated collection of {plannedProjects} handcrafted digital experiences, exploring the intersection of design, creativity, and frontend engineering.
      </p>
      <form className="project-search" role="search" aria-label="Project search" onSubmit={(event) => {
        event.preventDefault()
        onSearch()
      }}>
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <Search size={20} aria-hidden="true" />
        <input ref={searchRef} id="project-search" type="search" placeholder="Search projects, categories…" aria-keyshortcuts="Control+K Meta+K"
          value={query} onChange={(event) => onQueryChange(event.target.value)} />
        {query && <button className="icon-button clear-search" aria-label="Clear search" type="button" onClick={() => {
          onQueryChange('')
          searchRef.current?.focus()
        }}><X size={16} aria-hidden="true" /></button>}
        <kbd aria-label={shortcut === '⌘ K' ? 'Command K' : 'Control K'}>{shortcut}</kbd>
      </form>
      <dl className="statistics">
        <div><dt>Planned Websites</dt><dd>{plannedProjects}</dd></div>
        <div><dt>Unique Identities</dt><dd>{plannedProjects}</dd></div>
        <div><dt>Design Collection</dt><dd>1</dd></div>
      </dl>
    </section>
  )
}
