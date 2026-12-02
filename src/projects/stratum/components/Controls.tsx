import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function ActionLink({ quiet, className = '', ...props }: ComponentProps<typeof Link> & { quiet?: boolean }) {
  return <Link className={`st-button ${quiet ? 'st-secondary' : 'st-primary'} ${className}`} {...props} />
}

export function Badge({ children, positive = false }: { children: ReactNode; positive?: boolean }) {
  return <span className={positive ? 'st-badge st-badge-positive' : 'st-badge'}>{children}</span>
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="st-field"><span>{label}</span>{children}</label>
}

export function EmptyState({ icon, title, children, action }: { icon: ReactNode; title: string; children: ReactNode; action?: ReactNode }) {
  return <div className="st-empty"><span className="st-empty-icon">{icon}</span><h2>{title}</h2><p>{children}</p>{action}</div>
}
