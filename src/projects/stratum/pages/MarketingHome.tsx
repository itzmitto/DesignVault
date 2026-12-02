import { ArrowDown, ArrowUpRight, Activity, Box, Braces, CloudUpload, Database, GitBranch, Globe2, Radio, Shield, Terminal, Workflow } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ActionLink, Badge } from '../components/Controls'
import { InfrastructureDiagram, RegionDiagram, RoutingDiagram, SignalChart } from '../components/Diagrams'
import { stratumPath as base } from '../components/Brand'

const services = [
  [Globe2, 'Edge delivery', 'Serve static assets and cacheable responses near your visitors.'],
  [Database, 'Storage', 'Give applications object, key-value, and relational data surfaces.'],
  [Activity, 'Analytics', 'Read privacy-conscious traffic patterns and release activity.'],
  [Radio, 'Observability', 'Trace requests from arrival through execution.'],
  [Shield, 'Security', 'Set environment boundaries and define access policies.'],
  [Terminal, 'Developer tooling', 'Use templates and preview builds to make releases repeatable.'],
] as const

const updates = [
  { title: 'Route models by intent', text: 'Define a primary model and a fallback in one routing policy.', type: 'AI routing', path: '/#ai', icon: Workflow },
  { title: 'Inspect every preview', text: 'Group production and preview runs by project and environment.', type: 'Deployments', path: '/dashboard/deployments', icon: GitBranch },
  { title: 'Provision a data surface', text: 'Choose a storage type in the demo console and see it in your workspace.', type: 'Storage', path: '/dashboard/storage', icon: Database },
]

export default function MarketingHome() {
  return (
    <>
      <section className="st-container st-hero">
        <div className="st-hero-copy">
          <span className="st-kicker"><i /> STRATUM CLOUD PLATFORM</span>
          <h1>Infrastructure for what comes next.</h1>
          <p>Build, deploy, and scale modern applications on a platform designed for developers.</p>
          <div className="st-actions">
            <ActionLink to={base + '/signup'}>Start building <ArrowUpRight size={16} /></ActionLink>
            <ActionLink quiet to={base + '/#platform'}>Explore the platform <ArrowDown size={16} /></ActionLink>
          </div>
        </div>
        <InfrastructureDiagram />
      </section>
      <section className="st-container st-ecosystem" id="platform" data-capture>
        <p className="st-kicker">FRAMEWORKS IN THE DEMO TEMPLATES</p>
        <div><span><Braces size={20} /> React</span><span><Box size={20} /> Next.js</span><span><Workflow size={20} /> Astro</span><span><Terminal size={20} /> Node.js</span></div>
      </section>
      <section className="st-container st-section" id="ai" data-capture>
        <div className="st-section-heading"><div><p className="st-kicker">AI INFRASTRUCTURE</p><h2>One request. A defined path.</h2></div><p>Choose how requests reach models, where tools run, and when tokens reach the client.</p></div>
        <div className="st-feature-split">
          <RoutingDiagram />
          <div className="st-feature-panel"><Badge positive>ILLUSTRATIVE REQUEST</Badge><h3>Keep the response moving.</h3>
            <p>A model router selects an execution path. Sandboxed tools handle workload steps while the application streams responses back to the caller.</p>
            <ul><li>Route by model capability and fallback policy</li><li>Stream partial responses over an open connection</li><li>Separate runtimes for tools and application code</li></ul>
          </div>
        </div>
      </section>
      <section className="st-container st-section" id="deploy" data-capture>
        <div className="st-section-heading"><div><p className="st-kicker">DEPLOY AND SCALE</p><h2>From branch to runtime.</h2></div><p>Follow a change from a pull request preview to the edge, with the build steps visible along the way.</p></div>
        <div className="st-feature-split">
          <div className="st-feature-panel">
            <Badge positive><GitBranch size={13} /> release/aurora</Badge>
            <h3>A preview for every change.</h3>
            <div className="st-build-steps st-mono"><span><i /> Source selected</span><span><i /> Dependencies resolved</span><span><i /> Build output verified</span><span><i /> Preview ready</span></div>
            <ActionLink quiet to={base + '/dashboard/deployments'}>Inspect demo deployments</ActionLink>
          </div>
          <div className="st-feature-panel st-region-panel"><span className="st-kicker">ILLUSTRATIVE EDGE TOPOLOGY</span><RegionDiagram /><p>Requests follow the available edge path.</p></div>
        </div>
        <div className="st-performance"><div><p className="st-kicker">SIMULATED SIGNAL</p><h3>Build duration across revisions</h3></div><SignalChart label="Illustrative build duration trend across eleven revisions" points={[15,16,14,20,18,16,12,14,11,8,10]} /></div>
      </section>
      <section className="st-container st-section" id="services" data-capture>
        <div className="st-section-heading"><div><p className="st-kicker">PLATFORM SERVICES</p><h2>The pieces of a release.</h2></div><p>Each service has its own job, with a single workspace to see how they fit together.</p></div>
        <div className="st-service-grid">{services.map(([Icon, title, copy]) => <article key={title}><Icon size={21} /><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="st-container st-section" id="updates" data-capture>
        <div className="st-section-heading"><div><p className="st-kicker">CONCEPT RELEASE NOTES</p><h2>Recently shipped.</h2></div><p>Fictional announcements from the Stratum product concept.</p></div>
        <div className="st-update-grid">{updates.map(({ title, text, type, path, icon: Icon }) => <article key={title}><div className="st-update-art"><Icon size={42} strokeWidth={1.2} /></div><div className="st-update-copy"><Badge>{type}</Badge><h3><Link to={base + path}>{title} <ArrowUpRight size={16} /></Link></h3><p>{text}</p></div></article>)}</div>
      </section>
      <section className="st-container st-final" data-capture><CloudUpload size={30} /><h2>See your first release take shape.</h2><p>Open the console with a local demo account.</p><ActionLink to={base + '/signup'}>Start building</ActionLink></section>
    </>
  )
}
