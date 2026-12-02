import { Bookmark } from 'lucide-react'
import type { Project } from '../../data/projects'

const compositions: Partial<Record<string, { headline: string; caption: string; detail: string }>> = {
  keystream: { headline: 'Keystream', caption: 'Productivity software', detail: 'Find your flow.' },
  repflow: { headline: 'REPFLOW', caption: 'Strength & conditioning', detail: 'Make it count.' },
  arcline: { headline: 'Arcline', caption: 'Architecture studio', detail: 'Studies in form.' },
  monetra: { headline: 'Monetra', caption: 'Personal finance', detail: 'Clarity in numbers.' },
  frequency: { headline: 'frequency', caption: 'Audio equipment', detail: 'Made for listening.' },
  aether: { headline: 'AETHER', caption: 'World-building concept', detail: 'Beyond the known.' },
}

export function ProjectCard({ project, saved, onToggle }: { project: Project; saved: boolean; onToggle: () => void }) {
  const { icon: ProjectIcon, id, name, number, discipline, category, description, status } = project
  const composition = compositions[id]

  return (
    <article className="project-card" aria-labelledby={id + '-title'}>
      <div className={`card-preview art-${id}`}>
        <span className="project-number"><span className="sr-only">Project </span>{String(number).padStart(2, '0')}</span>
        <button className="bookmark-button" type="button" aria-label={`Bookmark ${name}`} aria-pressed={saved} onClick={onToggle}>
          <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
        <div className="poster" aria-hidden="true">
          <div className="poster-shape"><i /><i /><i /><i /><i /></div>
          <div className="poster-copy">
            <span>{composition?.caption ?? discipline}</span>
            <strong>{composition?.headline ?? name}</strong>
            {composition && <small>{composition.detail}</small>}
          </div>
        </div>
      </div>
      <div className="card-content">
        <div className="card-heading">
          <span className={`project-icon icon-${id}`}><ProjectIcon size={20} aria-hidden="true" /></span>
          <div>
            <h3 id={id + '-title'}>{name}</h3>
            <p className="project-discipline">{discipline}</p>
          </div>
        </div>
        <p className="project-description">{description}</p>
        <div className="card-meta">
          <span>{category}</span>
          <span className="status"><span aria-hidden="true" />{status}</span>
        </div>
      </div>
    </article>
  )
}
