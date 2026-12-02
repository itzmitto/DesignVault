export const workspaces = ['Sandbox', 'Studio'] as const
export type Workspace = (typeof workspaces)[number]

export const templates = ['React starter', 'Next.js application', 'Astro site', 'Node.js service'] as const
export const sources = ['demo/stream-lab', 'demo/atlas-web', 'demo/edge-notes'] as const

export const storageTypes = [
  { id: 'blob', name: 'Blob storage', provider: 'Stratum Objects', description: 'Object storage for uploads, exports, and static assets.' },
  { id: 'kv', name: 'Key-value store', provider: 'Stratum KV', description: 'A simple data surface for flags, settings, and cached values.' },
  { id: 'postgres', name: 'PostgreSQL database', provider: 'Local SQL adapter', description: 'A relational schema for application records and queries.' },
  { id: 'sqlite', name: 'SQLite database', provider: 'Local file adapter', description: 'An embedded relational database for small, single-region workloads.' },
] as const

export type Project = { id: string; name: string; source: string; workspace: Workspace; createdAt: string }
export type Resource = { id: string; name: string; kind: (typeof storageTypes)[number]['id']; workspace: Workspace }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null
export const isWorkspace = (value: unknown): value is Workspace => value === 'Sandbox' || value === 'Studio'

export function isProjectList(value: unknown): value is Project[] {
  return Array.isArray(value) && value.every(item => isRecord(item) && isWorkspace(item.workspace)
    && typeof item.id === 'string' && typeof item.name === 'string' && typeof item.source === 'string'
    && typeof item.createdAt === 'string' && Number.isFinite(Date.parse(item.createdAt)))
}

export function isResourceList(value: unknown): value is Resource[] {
  return Array.isArray(value) && value.every(item => isRecord(item) && isWorkspace(item.workspace)
    && typeof item.id === 'string' && typeof item.name === 'string' && storageTypes.some(kind => kind.id === item.kind))
}

export const namePattern = '[a-z0-9][a-z0-9\\-]{1,39}'
