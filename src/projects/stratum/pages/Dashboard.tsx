import { useState } from 'react'
import { Activity, ArrowLeft, ChevronDown, Database, GitBranch, LayoutGrid, Search, UserRound } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Modal } from '../../../components/collection/Modal'
import { useStoredState } from '../../../hooks/useStoredState'
import { collectionPath, stratumPath as base, Wordmark } from '../components/Brand'
import { Badge, Field } from '../components/Controls'
import { isProjectList, isResourceList, isWorkspace, namePattern, sources, storageTypes, templates, workspaces } from '../data/demo'
import type { Project, Resource, Workspace } from '../data/demo'
import { ThemeButton } from '../layouts/MarketingLayout'
import { AnalyticsView, DeploymentsView, ProjectsView, StorageView } from './DashboardViews'
import type { CreateMode } from './DashboardViews'

const dash = base + '/dashboard'
const nav = [
  { title: 'Projects', path: '', icon: LayoutGrid },
  { title: 'Deployments', path: '/deployments', icon: GitBranch },
  { title: 'Analytics', path: '/analytics', icon: Activity },
  { title: 'Storage', path: '/storage', icon: Database },
]

function ResourceForm({ kind, submit }: { kind: Resource['kind']; submit: (name: string) => boolean }) {
  const [error,setError] = useState('')
  return <form onSubmit={event => {
    event.preventDefault()
    const name = String(new FormData(event.currentTarget).get('name'))
    if (!submit(name)) setError('That resource name is already in use in this workspace.')
  }} onInput={() => setError('')}>
    <p>Prepare a local {storageTypes.find(type => type.id === kind)?.name.toLowerCase()} record for this workspace.</p>
    <Field label="Resource name"><input name="name" required pattern={namePattern} placeholder="release-cache" title="2–40 lowercase letters, digits or hyphens" /></Field>
    {error && <p className="st-alert" role="alert">{error}</p>}
    <button className="st-button st-primary" type="submit">Create demo resource</button>
  </form>
}

function ProjectForm({ mode, submit }: { mode: CreateMode; submit: (name: string, source: string) => boolean }) {
  const [error,setError] = useState('')
  const choices = mode === 'import' ? sources : templates
  return <form onSubmit={event => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!submit(String(data.get('name')), String(data.get('source')))) setError('That project name is already in use in this workspace.')
  }} onInput={() => setError('')}>
    <p>{mode === 'import' ? 'Select a built-in repository example. This demo never asks for repository access.' : 'Select a template and name the local demo project.'}</p>
    <Field label="Project name"><input name="name" required pattern={namePattern} placeholder="edge-notes" title="2–40 lowercase letters, digits or hyphens" /></Field>
    <Field label={mode === 'import' ? 'Demo repository' : 'Template'}><select name="source">{choices.map(source => <option key={source}>{source}</option>)}</select></Field>
    {error && <p className="st-alert" role="alert">{error}</p>}
    <button className="st-button st-primary" type="submit">{mode === 'import' ? 'Import demo project' : 'Create demo project'}</button>
  </form>
}

export default function Dashboard({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  const location = useLocation()
  const [workspace,setWorkspace] = useStoredState<Workspace>('stratum:workspace', 'Sandbox', isWorkspace)
  const [projects,setProjects] = useStoredState<Project[]>('stratum:projects', [], isProjectList)
  const [resources,setResources] = useStoredState<Resource[]>('stratum:resources', [], isResourceList)
  const [scope,setScope] = useState('')
  const [search,setSearch] = useState('')
  const [dialog,setDialog] = useState<CreateMode | Resource['kind'] | null>(null)
  const [notice,setNotice] = useState('')
  const [account,setAccount] = useState(false)
  const workspaceProjects = projects.filter(project => project.workspace === workspace)
  const workspaceResources = resources.filter(resource => resource.workspace === workspace)
  const visible = workspaceProjects.filter(project => (!scope || project.id === scope) && project.name.includes(search.trim().toLowerCase()))
  const path = location.pathname.replace(/\/$/, '')
  const section = nav.find(item => dash + item.path === path)
  const savedAccount = account && (
    <div className="st-account-popup">
      <strong>Demo account</strong><p>Local workspace session</p>
      <Link to={base + '/signup'}>Signup options</Link><Link to={collectionPath}>Back to collection</Link>
    </div>
  )
  const addProject = (name: string, source: string) => {
    if (workspaceProjects.some(project => project.name === name)) return false
    const next = { id: crypto.randomUUID(), name, source, workspace, createdAt: new Date().toISOString() }
    setProjects(current => [...current, next])
    setScope('')
    setSearch('')
    setDialog(null)
    setNotice(name + ' created with two simulated deployments.')
    return true
  }
  const addResource = (kind: Resource['kind'], name: string) => {
    if (workspaceResources.some(resource => resource.name === name)) return false
    setResources(current => [...current, { id: crypto.randomUUID(), name, kind, workspace }])
    setDialog(null)
    setNotice(name + ' added to this workspace.')
    return true
  }
  return <div className="st-console">
    <aside className="st-console-rail">
      <div className="st-console-brand"><Wordmark /><Badge>CONSOLE</Badge></div>
      <Field label="Workspace"><select value={workspace} onChange={event => {
        if (isWorkspace(event.target.value)) setWorkspace(event.target.value)
        setScope(''); setSearch(''); setNotice('')
      }}>{workspaces.map(name => <option key={name}>{name}</option>)}</select></Field>
      <nav aria-label="Console navigation">{nav.map(({ title, path, icon: Icon }) => <NavLink key={title} to={dash + path} end><Icon size={17} />{title}</NavLink>)}</nav>
      <div className="st-console-return"><Link to={collectionPath}><ArrowLeft size={15} /> Designvault collection</Link></div>
    </aside>
    <main className="st-console-main" id="st-main" tabIndex={-1}>
      <div className="st-console-toolbar">
        <div className="st-console-scope">
          <Field label="Project scope"><select value={scope} onChange={event => setScope(event.target.value)}><option value="">All projects</option>{workspaceProjects.map(project => <option value={project.id} key={project.id}>{project.name}</option>)}</select></Field>
          <div className="st-console-search"><Search size={16} /><Field label="Workspace search"><input type="search" placeholder="Find a project" value={search} onChange={event => setSearch(event.target.value)} /></Field></div>
        </div>
        <div className="st-console-account"><Badge positive>LOCAL DEMO</Badge><ThemeButton dark={dark} toggle={toggle} />
          <div className="st-account-wrap" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setAccount(false) }} onKeyDown={event => { if (event.key === 'Escape') { setAccount(false); event.currentTarget.querySelector('button')?.focus() } }}>
            <button type="button" className="st-button st-secondary" aria-label="Demo account menu" aria-expanded={account} onClick={() => setAccount(!account)}><UserRound size={16} /><ChevronDown size={13} /></button>{savedAccount}
          </div>
        </div>
      </div>
      <div className="st-console-content">
        {notice && <p className="st-success st-console-notice" role="status">{notice}</p>}
        {section?.title === 'Projects' && <ProjectsView projects={visible} create={setDialog} />}
        {section?.title === 'Deployments' && <DeploymentsView projects={visible} create={setDialog} />}
        {section?.title === 'Analytics' && <AnalyticsView projects={visible} create={setDialog} />}
        {section?.title === 'Storage' && <StorageView resources={workspaceResources} create={setDialog} />}
      </div>
    </main>
    {dialog && <Modal className="st-dialog" title={dialog === 'project' ? 'Create a project' : dialog === 'import' ? 'Import a demo project' : 'Create a resource'} onClose={() => setDialog(null)}>
      {dialog === 'project' || dialog === 'import' ? <ProjectForm mode={dialog} submit={addProject} /> : <ResourceForm kind={dialog} submit={name => addResource(dialog, name)} />}
    </Modal>}
  </div>
}
