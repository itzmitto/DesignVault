import { useState } from 'react'
import { Activity, ArrowUpRight, Box, CloudUpload, Database, GitBranch, Layers, ListFilter, Plus, Search, Server, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'
import { stratumPath as base } from '../components/Brand'
import { Badge, EmptyState, Field } from '../components/Controls'
import { SignalChart } from '../components/Diagrams'
import { storageTypes } from '../data/demo'
import type { Project, Resource } from '../data/demo'

const dash = base + '/dashboard'
export type CreateMode = 'project' | 'import'
export function DashboardHeading({ label, title, caption, action }: { label: string; title: string; caption: string; action?: React.ReactNode }) {
  return <div className="st-console-heading"><div><p className="st-kicker">{label}</p><h1>{title}</h1><p>{caption}</p></div>{action}</div>
}

export function ProjectsView({ projects, create }: { projects: Project[]; create: (type: CreateMode) => void }) {
  return <>
    <DashboardHeading label="BUILD & RELEASE" title="Projects" caption="Create applications and inspect the release history of your local workspace."
      action={<div className="st-actions">
        {projects.length > 0 && <button className="st-button st-secondary" type="button" onClick={() => create('import')}>Import demo project</button>}
        <button className="st-button st-primary" type="button" onClick={() => create('project')}><Plus size={16} /> New project</button>
      </div>} />
    <div className="st-project-overview">
      <div className="st-console-sidecards">
        <article className="st-console-panel"><div className="st-panel-head"><h2>Workspace usage</h2><Badge>LOCAL</Badge></div><div className="st-metric-row"><span>Projects</span><strong>{projects.length}</strong></div><div className="st-metric-row"><span>Simulated deploys</span><strong>{projects.length * 2}</strong></div></article>
        <article className="st-console-panel"><div className="st-panel-head"><h2>Workspace activity</h2><Activity size={17} /></div><p className="st-panel-note">{projects.length ? 'Projects in view have simulated deployments ready to inspect.' : 'Activity appears here after you add your first demo project.'}</p><Link className="st-link" to={dash + '/deployments'}>Inspect deployments</Link></article>
      </div>
      <div className="st-console-panel st-project-list">
        {projects.length ? <><div className="st-panel-head"><h2>Projects in view</h2><Badge>{projects.length} TOTAL</Badge></div>{projects.map(project => <article className="st-console-row" key={project.id}><span className="st-console-row-icon"><Box size={18} /></span><div><h3>{project.name}</h3><p>{project.source}</p></div><Link className="st-button st-secondary st-icon-button" to={dash + '/deployments'} aria-label={'Open deployments for ' + project.name}><ArrowUpRight size={16} /></Link></article>)}</> :
          <EmptyState icon={<CloudUpload size={23} />} title="Start with a project" action={<div className="st-actions"><button className="st-button st-primary" type="button" onClick={() => create('project')}>Choose a template</button><button className="st-button st-secondary" type="button" onClick={() => create('import')}>Import demo project</button></div>}>Choose a starting template or import a built-in repository example. Both create local demo data.</EmptyState>}
      </div>
    </div>
  </>
}

export function DeploymentsView({ projects, create }: { projects: Project[]; create: (type: CreateMode) => void }) {
  const [query, setQuery] = useState('')
  const [environment, setEnvironment] = useState('')
  const [status, setStatus] = useState('')
  const deployments = projects.flatMap(project => [
    { project, environment: 'Production', status: 'Ready', branch: 'main' },
    { project, environment: 'Preview', status: 'Queued', branch: 'preview/setup' },
  ]).filter(deploy => (!environment || deploy.environment === environment) && (!status || deploy.status === status)
    && (deploy.project.name + ' ' + deploy.branch).toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <DashboardHeading label="BUILD & RELEASE" title="Deployments" caption="Inspect simulated builds by environment, status, or branch." />
    <div className="st-console-filters"><Search size={17} /><Field label="Search deployments"><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Project or branch" /></Field>
      <Field label="Environment"><select value={environment} onChange={(event) => setEnvironment(event.target.value)}><option value="">All environments</option><option>Production</option><option>Preview</option></select></Field>
      <Field label="Status"><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option><option>Ready</option><option>Queued</option></select></Field></div>
    <div className="st-console-panel st-deploy-panel">
      {deployments.length ? <div className="st-table-wrap" tabIndex={0} role="region" aria-label="Simulated deployments"><table className="st-table"><thead><tr>{['Project', 'Branch', 'Environment', 'Status', 'Created'].map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead><tbody>
        {deployments.map(deploy => <tr key={deploy.project.id + deploy.environment}><th scope="row">{deploy.project.name}</th><td className="st-mono">{deploy.branch}</td><td>{deploy.environment}</td><td><Badge positive={deploy.status === 'Ready'}>{deploy.status}</Badge></td><td>{new Date(deploy.project.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</td></tr>)}</tbody></table></div> :
        <EmptyState icon={<GitBranch size={21} />} title={projects.length ? 'No deployments match' : 'No deployments yet'}
          action={projects.length ? <button className="st-button st-secondary" type="button" onClick={() => { setQuery(''); setEnvironment(''); setStatus('') }}>Clear filters</button>
            : <button className="st-button st-secondary" type="button" onClick={() => create('project')}>Create demo project</button>}>
          {projects.length ? 'Try another environment, status, or search term.' : 'Creating a demo project adds a production run and a preview run.'}
        </EmptyState>}
    </div>
  </>
}

export function AnalyticsView({ projects, create }: { projects: Project[]; create: (type: CreateMode) => void }) {
  const [selectedId, setSelectedId] = useState('')
  const [range, setRange] = useState('7')
  const selected = projects.find(project => project.id === selectedId)
  const points = range === '7' ? [21,34,26,60,45,58,77] : [21,18,34,24,44,37,49,32,55,49,69,55,77,76,88]
  return <>
    <DashboardHeading label="TRAFFIC & SIGNAL" title="Analytics" caption="View illustrative traffic patterns for a demo project." />
    <div className="st-console-panel st-analytics-panel">
      <div className="st-console-filters"><Activity size={17} /><Field label="Project"><select value={selected?.id ?? ''} onChange={(event) => setSelectedId(event.target.value)}><option value="">Choose a project</option>{projects.map(project => <option value={project.id} key={project.id}>{project.name}</option>)}</select></Field>
        <Field label="Date range"><select value={range} onChange={(event) => setRange(event.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option></select></Field></div>
      {selected ? <div className="st-analytics-body"><div className="st-panel-head"><h2>{selected.name} traffic</h2><Badge>SIMULATED</Badge></div>
        <div className="st-analytics-metrics"><span><small>Visitors</small><strong>{range === '7' ? '1,248' : '5,684'}</strong></span><span><small>Views</small><strong>{range === '7' ? '3,487' : '15,912'}</strong></span></div>
        <SignalChart label={'Simulated traffic trend over the last ' + range + ' days'} points={points} /><p className="st-mono">LAST {range} DAYS · ILLUSTRATIVE DATA</p></div> :
        <EmptyState icon={<Activity size={21} />} title={projects.length ? 'Select a project to continue' : 'Analytics starts with a project'}
          action={projects.length ? undefined : <button className="st-button st-secondary" type="button" onClick={() => create('project')}>Create demo project</button>}>Choose a project to view a simulated traffic report.</EmptyState>}
    </div>
  </>
}

export function StorageView({ resources, create }: { resources: Resource[]; create: (kind: Resource['kind']) => void }) {
  const icons = [Box, Layers, Database, Server]
  return <>
    <DashboardHeading label="DATA SERVICES" title="Storage" caption="Choose a data surface to see how resources would be organized in your workspace." />
    {resources.length > 0 && <div className="st-console-panel st-storage-created"><div className="st-panel-head"><h2>Your resources</h2><Badge>LOCAL</Badge></div>
      {resources.map(resource => <div className="st-console-row" key={resource.id}><span className="st-console-row-icon"><Database size={16} /></span><div><h3>{resource.name}</h3><p>{storageTypes.find(type => type.id === resource.kind)?.name}</p></div><Badge positive>Created</Badge></div>)}</div>}
    <div className="st-console-panel st-storage-list"><div className="st-panel-head"><h2>Service catalog</h2><Terminal size={17} /></div>
      {storageTypes.map((type,index) => {const Icon=icons[index];return <article className="st-console-row" key={type.id}>
        <span className="st-console-row-icon"><Icon size={20} /></span><div><h3>{type.name} <small>{type.provider}</small></h3><p>{type.description}</p></div>
        <button className="st-button st-secondary" type="button" aria-label={'Create ' + type.name} onClick={() => create(type.id)}>Create</button></article>})}</div>
    <p className="st-panel-note st-storage-note"><ListFilter size={15} /> Providers and resources are simulated locally.</p>
  </>
}
