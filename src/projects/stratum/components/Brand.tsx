import { Link } from 'react-router-dom'

export const stratumPath = '/projects/stratum'
export const collectionPath = '/collections/stratum'

export function StratumMark({ size = 27 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 2 30 9 16 16 2 9Z" fill="currentColor" />
      <path d="m3 15 13 6.5 13-6.5M3 22l13 6.5L29 22" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

export function Wordmark() {
  return <Link className="st-brand" to={stratumPath}><StratumMark />Stratum</Link>
}
