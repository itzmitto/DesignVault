import { ArrowDownUp, ChevronDown } from 'lucide-react'
import { useRef } from 'react'
import { categories, plannedProjects } from '../../data/projects'
import type { Category, PublishedProject } from '../../data/projects'
import { ProjectCard } from './ProjectCard'
import { ReservedProjectCard } from './ReservedProjectCard'

export type Sort = 'number' | 'reverse' | 'name'

export function ProjectGallery({ projects, title, category, onCategoryChange, sort, onSortChange, saved, savedOnly, showReservedSlots, onBookmark }: {
  projects: PublishedProject[]
  title: string
  category: Category
  onCategoryChange: (category: Category) => void
  sort: Sort
  onSortChange: (sort: Sort) => void
  saved: string[]
  savedOnly: boolean
  showReservedSlots: boolean
  onBookmark: (id: string) => void
}) {
  const resultsCount = useRef<HTMLParagraphElement>(null)
  const reservedCount = showReservedSlots ? Math.max(0, plannedProjects - projects.length) : 0

  return (
    <section className="gallery shell" id="explore" aria-labelledby="gallery-title" tabIndex={-1}>
      <h2 className="sr-only" id="gallery-title">{title}</h2>
      <div className="gallery-controls" id="collections" tabIndex={-1}>
        <div className="categories" id="categories" role="group" aria-label="Filter by category" tabIndex={-1}>
          {categories.map((item) => (
            <button type="button" key={item} aria-pressed={item === category}
              onClick={() => onCategoryChange(item)}>{item}</button>
          ))}
        </div>
        {projects.length > 1 && <label className="sort-control">
          <ArrowDownUp size={15} aria-hidden="true" />
          <span className="sr-only">Sort projects</span>
          <select value={sort} onChange={(event) => onSortChange(event.target.value as Sort)}>
            <option value="number">Project order</option>
            <option value="reverse">Reverse order</option>
            <option value="name">Name A–Z</option>
          </select>
          <ChevronDown size={14} aria-hidden="true" />
        </label>}
        <p ref={resultsCount} className="results-count" role="status" tabIndex={-1}>
          {projects.length} {savedOnly ? 'saved' : 'published'}
        </p>
      </div>
      {(projects.length > 0 || reservedCount > 0) && (
        <div className="project-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} saved={saved.includes(project.id)} onToggle={() => {
              if (savedOnly) resultsCount.current?.focus({ preventScroll: true })
              onBookmark(project.id)
            }} />
          ))}
          {Array.from({ length: reservedCount }, (_, index) => <ReservedProjectCard key={index} />)}
        </div>
      )}
    </section>
  )
}
