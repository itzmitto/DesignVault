import { ArrowDownUp, Bookmark, ChevronDown, Search } from 'lucide-react'
import { useRef } from 'react'
import { categories } from '../../data/projects'
import type { Category, Project } from '../../data/projects'
import { ProjectCard } from './ProjectCard'

export type Sort = 'number' | 'reverse' | 'name'

export function ProjectGallery({ projects, category, onCategoryChange, sort, onSortChange, saved, savedOnly, onBookmark, onReset, hasFilters }: {
  projects: Project[]
  category: Category
  onCategoryChange: (category: Category) => void
  sort: Sort
  onSortChange: (sort: Sort) => void
  saved: string[]
  savedOnly: boolean
  onBookmark: (id: string) => void
  onReset: () => void
  hasFilters: boolean
}) {
  const resultsCount = useRef<HTMLParagraphElement>(null)

  return (
    <section className="gallery shell" id="explore" aria-labelledby="gallery-title" tabIndex={-1}>
      <div className="collection-heading" id="collections" tabIndex={-1}>
        <h2 id="gallery-title">{savedOnly ? 'Saved projects' : 'The collection'}</h2>
        <p ref={resultsCount} className="results-count" role="status" tabIndex={-1}>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <div className="gallery-controls" id="categories" tabIndex={-1}>
        <div className="categories" role="group" aria-label="Filter by category">
          {categories.map((item) => (
            <button type="button" key={item} aria-pressed={item === category}
              onClick={() => onCategoryChange(item)}>{item}</button>
          ))}
        </div>
        <label className="sort-control">
          <ArrowDownUp size={15} aria-hidden="true" />
          <span className="sr-only">Sort projects</span>
          <select value={sort} onChange={(event) => onSortChange(event.target.value as Sort)}>
            <option value="number">Project order</option>
            <option value="reverse">Reverse order</option>
            <option value="name">Name A–Z</option>
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </label>
      </div>
      {projects.length > 0 ? (
        <div className="project-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} saved={saved.includes(project.id)} onToggle={() => {
              if (savedOnly) resultsCount.current?.focus({ preventScroll: true })
              onBookmark(project.id)
            }} />
          ))}
        </div>
      ) : (
        <div className="empty-gallery">
          {savedOnly && !hasFilters ? <Bookmark size={24} aria-hidden="true" /> : <Search size={24} aria-hidden="true" />}
          <h3>{savedOnly && !hasFilters ? 'No saved projects yet' : 'No matching projects'}</h3>
          <p>{savedOnly && !hasFilters ? 'Bookmark a project to find it here later.' : 'Try a different search or category.'}</p>
          {hasFilters ? <button type="button" onClick={() => {
            resultsCount.current?.focus()
            onReset()
          }}>Clear filters</button> : <a href="#explore">Explore projects</a>}
        </div>
      )}
    </section>
  )
}
