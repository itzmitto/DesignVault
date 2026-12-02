import { useState } from 'react'
import { Fingerprint, Headphones, KeyRound, ListChecks, LockKeyhole, Network, ShieldCheck, UsersRound } from 'lucide-react'
import { ActionLink, Badge, Field } from '../components/Controls'
import { InfrastructureDiagram, RegionDiagram, RoutingDiagram } from '../components/Diagrams'
import { stratumPath as base } from '../components/Brand'

const controls = [
  [UsersRound, 'Governance', 'Apply deployment policy by workspace and track who changed it.'],
  [Fingerprint, 'Access management', 'Define scoped team roles and review access to sensitive environments.'],
  [LockKeyhole, 'Security architecture', 'Separate build, execution, and delivery boundaries.'],
  [ListChecks, 'Audit history', 'Review the sequence of changes affecting an environment.'],
] as const

export default function Enterprise() {
  const [submitted, setSubmitted] = useState(false)
  return <>
    <section className="st-container st-hero st-enterprise-hero">
      <div className="st-hero-copy"><span className="st-kicker"><i /> STRATUM ENTERPRISE</span><h1>Shared infrastructure. Clear boundaries.</h1><p>Give teams a consistent release path while keeping control over access, environments, and execution.</p>
        <div className="st-actions"><ActionLink to={base + '/enterprise#contact'}>Contact sales</ActionLink><ActionLink quiet to={base + '/enterprise#governance'}>Explore governance</ActionLink></div>
      </div>
      <InfrastructureDiagram compact />
    </section>
    <section className="st-container st-section" id="governance" data-capture>
      <div className="st-section-heading"><div><p className="st-kicker">GOVERNANCE AND SECURITY</p><h2>Policy belongs in the path.</h2></div><p>Decide who can promote a build, which environments can run it, and how the change can be reviewed.</p></div>
      <div className="st-feature-split"><RoutingDiagram governance /><div className="st-governance">{controls.map(([Icon, title, body]) => <article key={title}><Icon size={20} /><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></div>
    </section>
    <section className="st-container st-section" id="reliability" data-capture>
      <div className="st-section-heading"><div><p className="st-kicker">PERFORMANCE AND RELIABILITY</p><h2>See where a request goes.</h2></div><p>Inspect a conceptual delivery topology and see how teams could plan isolation and recovery.</p></div>
      <div className="st-feature-split"><div className="st-feature-panel st-region-panel"><Badge>ILLUSTRATIVE TOPOLOGY</Badge><RegionDiagram /></div><div className="st-governance">
        <article><Network size={20} /><div><h3>Edge-aware delivery</h3><p>Route requests through controlled entry points and reason about regional fallbacks.</p></div></article>
        <article><ShieldCheck size={20} /><div><h3>Release isolation</h3><p>Plan separate preview and production environments for experiments and reviews.</p></div></article>
        <article><Headphones size={20} /><div><h3>Support planning</h3><p>Describe onboarding, escalation, and launch-review needs in the demo form.</p></div></article>
      </div></div>
    </section>
    <section className="st-container st-section st-contact" id="contact" data-capture>
      <div><p className="st-kicker">CONTACT SALES</p><h2>Plan a workspace.</h2><p>Use fictional details to try the form. Submitting validates the fields in your browser and displays a local confirmation.</p></div>
      <form className="st-contact-form" onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); setSubmitted(true) }} onInput={() => setSubmitted(false)}>
        <Field label="Demo name"><input required name="name" placeholder="Alex Example" maxLength={70} /></Field>
        <Field label="Demo work email"><input required type="email" name="email" placeholder="alex@example.com" /></Field>
        <Field label="Organization"><input required name="organization" placeholder="Example Studio" maxLength={90} /></Field>
        <Field label="Team size"><select name="size" required defaultValue=""><option value="" disabled>Select a range</option><option>1–10</option><option>11–50</option><option>51–200</option><option>201+</option></select></Field>
        <div className="st-contact-wide"><Field label="What are you building?"><textarea name="brief" rows={4} maxLength={1000} required placeholder="Describe a fictional application or release workflow." /></Field></div>
        <button className="st-button st-primary" type="submit">Submit demo request</button>
        {submitted && <p className="st-success st-contact-wide" role="status">Demo request validated. No message was sent and the fields were cleared.</p>}
      </form>
    </section>
  </>
}
