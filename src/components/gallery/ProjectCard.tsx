import { Bookmark } from 'lucide-react'
import type { PublishedProject } from '../../data/projects'

export function ProjectCard({ project, saved, onToggle }: { project: PublishedProject; saved: boolean; onToggle: () => void }) {
  const { icon: ProjectIcon, id, name, number, discipline, category, description, preview } = project

  return (
    <article className="project-card" aria-labelledby={id + '-title'}>
      <div className="card-preview">
        <img src={preview.src} alt={preview.alt} loading="lazy" decoding="async" />
        <span className="project-number"><span className="sr-only">Project </span>{String(number).padStart(2, '0')}</span>
        <button className="bookmark-button" type="button" aria-label={`Bookmark ${name}`} aria-pressed={saved} onClick={onToggle}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </div>
      <div className="card-content">
        <div className="card-heading">
          <span className="project-icon"><ProjectIcon size={20} aria-hidden="true" /></span>
          <div>
            <h3 id={id + '-title'}>{name}</h3>
            <p className="project-discipline">{discipline}</p>
          </div>
        </div>
        <p className="project-description">{description}</p>
        <div className="card-meta">{category}</div>
      </div>
    </article>
  )
}
