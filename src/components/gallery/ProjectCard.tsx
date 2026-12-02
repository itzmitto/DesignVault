import { Bookmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PublishedProject } from '../../data/projects'

export function ProjectCard({ project, saved, onToggle }: { project: PublishedProject; saved: boolean; onToggle: () => void }) {
  const { icon: ProjectIcon, id, name, discipline, description, preview } = project

  return (
    <article className="project-card" aria-labelledby={id + '-title'}>
      <Link to={'/collections/' + id} className="project-card-link" aria-labelledby={id + '-title'}>
        <div className="card-preview" data-layered={Boolean(preview.layers?.length)}>
          {preview.layers?.map(src => <img className="project-shot project-shot-back" key={src} src={src} alt="" loading="lazy" decoding="async" />)}
          <img className="project-shot project-shot-front" src={preview.src} alt={preview.alt} loading="lazy" decoding="async" />
        </div>
        <div className="card-content">
          <div className="card-heading">
            <span className="project-icon"><ProjectIcon size={20} /></span>
            <div><h3 id={id + '-title'}>{name}</h3><p className="project-discipline">{discipline}</p></div>
          </div>
          <p className="project-description">{description}</p>
        </div>
      </Link>
      <button className="bookmark-button" type="button" aria-label={`Bookmark ${name}`} aria-pressed={saved} onClick={onToggle}>
        <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      </button>
    </article>
  )
}
