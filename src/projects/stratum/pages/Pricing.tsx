import { useState } from 'react'
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react'
import { ActionLink, Badge, Field } from '../components/Controls'
import { stratumPath as base } from '../components/Brand'
import { comparison, faqs, plans } from '../data/pricing'

export default function Pricing() {
  const [yearly, setYearly] = useState(false)
  const [filter, setFilter] = useState('')
  const [differences, setDifferences] = useState(false)
  return <>
    <section className="st-container st-marketing-intro">
      <p className="st-kicker">STRATUM PRICING</p>
      <h1>Room to grow.<br />A plan you can read.</h1>
      <p>Start with a small project or plan a larger workspace. Prices and allocations are illustrative.</p>
    </section>
    <section className="st-container st-plan-section" aria-label="Plans" data-capture>
      <div className="st-plan-controls">
        <Badge>ILLUSTRATIVE PRICING</Badge>
        <div className="st-segment" role="group" aria-label="Billing period">
          <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
          <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly</button>
        </div>
      </div>
      <div className="st-plan-grid">{plans.map((plan) => {
        const rate = yearly ? plan.yearly : plan.monthly
        return <article className={plan.name === 'Pro' ? 'st-recommended' : undefined} key={plan.name}>
          <div className="st-plan-name"><h2>{plan.name}</h2>{plan.name === 'Pro' && <Badge positive>TEAM PLAN</Badge>}</div>
          <p>{plan.description}</p>
          <p className="st-price">{rate === null ? 'Custom' : <>${rate}<small> / month</small></>}</p>
          <p className="st-term">{plan.name === 'Pro' ? (yearly ? `$${plan.yearly * 12} per year` : 'Billed monthly') : plan.name === 'Starter' ? 'Free in this concept' : 'Illustrative quote'}</p>
          <ActionLink quiet={plan.name !== 'Pro'} to={base + (plan.name === 'Enterprise' ? '/enterprise#contact' : '/signup')}>{plan.name === 'Enterprise' ? 'Talk to sales' : 'Explore demo'} <ArrowUpRight size={14} /></ActionLink>
          <ul>{plan.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
        </article>
      })}</div>
    </section>
    <section className="st-container st-section" id="compare" data-capture>
      <div className="st-section-heading"><div><p className="st-kicker">PLAN DETAILS</p><h2>Compare what’s included.</h2></div>
        <div className="st-compare-controls"><Field label="Feature group"><select value={filter} onChange={(event) => setFilter(event.target.value)}><option value="">All features</option>{comparison.map(group => <option key={group.title}>{group.title}</option>)}</select></Field>
        <label><input type="checkbox" checked={differences} onChange={(event) => setDifferences(event.target.checked)} /> Differences only</label></div>
      </div>
      <div className="st-comparison">
        {comparison.filter(group => !filter || group.title === filter).map(({ title, rows }) => <div className="st-table-wrap" key={title} tabIndex={0} role="region" aria-label={title + ' plan comparison'}>
          <table className="st-table"><thead><tr><th scope="col">{title}</th>{plans.map(plan => <th scope="col" key={plan.name}>{plan.name}</th>)}</tr></thead>
          <tbody>{rows.filter(([,a,b,c]) => !differences || a !== b || b !== c).map(([name,...values]) => <tr key={name}><th scope="row">{name}</th>{values.map((value, index) => <td key={plans[index].name}>{value}</td>)}</tr>)}</tbody></table>
        </div>)}
      </div>
    </section>
    <section className="st-container st-section st-faq" id="faq" data-capture>
      <div><p className="st-kicker">BEFORE YOU START</p><h2>Frequently asked questions.</h2></div>
      <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={17} /></summary><p>{answer}</p></details>)}</div>
    </section>
    <section className="st-container st-final" data-capture><h2>Take the console for a spin.</h2><p>Try the same local workspace from any plan.</p><ActionLink to={base + '/signup'}>Open demo signup</ActionLink></section>
  </>
}
