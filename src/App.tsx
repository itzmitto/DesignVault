import { useEffect, useRef, useState } from 'react'
import { ProjectGallery } from './components/gallery/ProjectGallery'
import type { Sort } from './components/gallery/ProjectGallery'
import { Hero } from './components/home/Hero'
import { Footer, Header } from './components/layout/SiteChrome'
import type { Theme } from './components/layout/SiteChrome'
import { projects } from './data/projects'
import type { Category } from './data/projects'
import { useStoredState } from './hooks/useStoredState'
import './styles/home.css'
import './styles/gallery.css'
import './styles/posters.css'

const filters = (project: (typeof projects)[number]) =>
  [project.name, project.discipline, project.category, project.description, project.status, String(project.number).padStart(2, '0')].join(' ').toLowerCase()

function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('All Projects')
  const [sort, setSort] = useState<Sort>('number')
  const [view, setView] = useState(window.location.hash)
  const [saved, setSaved] = useStoredState<string[]>('designvault:saved', [],
    (value): value is string[] => Array.isArray(value) && value.every((item) => typeof item === 'string'))
  const [theme, setTheme] = useStoredState<Theme>('designvault:theme', 'light',
    (value): value is Theme => value === 'light' || value === 'dark')
  const searchRef = useRef<HTMLInputElement>(null)
  const savedOnly = view === '#saved'
  const hasFilters = category !== 'All Projects' || query.trim() !== ''

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    const updateView = () => {
      const hash = window.location.hash
      setView(hash)
      if (hash === '#saved' || hash === '#explore') {
        setQuery('')
        setCategory('All Projects')
      }
      if (hash === '#saved') document.getElementById('explore')?.focus()
    }

    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select()
      }
    }
    if (window.location.hash === '#saved') document.getElementById('explore')?.focus()
    window.addEventListener('hashchange', updateView)
    window.addEventListener('keydown', onShortcut)
    return () => {
      window.removeEventListener('hashchange', updateView)
      window.removeEventListener('keydown', onShortcut)
    }
  }, [])

  const terms = query.toLowerCase().trim().split(/\s+/)
  const matchingProjects = projects.filter((project) =>
    (!savedOnly || saved.includes(project.id)) &&
    (category === 'All Projects' || project.category === category) &&
    terms.every((term) => filters(project).includes(term)),
  )
  if (sort === 'name') matchingProjects.sort((a, b) => a.name.localeCompare(b.name))
  if (sort === 'reverse') matchingProjects.reverse()

  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header theme={theme} onThemeChange={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        view={view} savedCount={projects.filter((project) => saved.includes(project.id)).length} />
      <main id="main" tabIndex={-1}>
        <Hero query={query} onQueryChange={setQuery} searchRef={searchRef}
          shortcut={/Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘ K' : 'Ctrl K'}
          onSearch={() => document.getElementById('explore')?.focus()} />
        <ProjectGallery projects={matchingProjects} category={category} onCategoryChange={setCategory}
          sort={sort} onSortChange={setSort} saved={saved} savedOnly={savedOnly} hasFilters={hasFilters}
          onReset={() => { setQuery(''); setCategory('All Projects') }}
          onBookmark={(id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])} />
      </main>
      <Footer />
    </div>
  )
}

export default App
