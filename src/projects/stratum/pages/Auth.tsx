import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Globe, Code2, Mail, Monitor, ShieldCheck } from 'lucide-react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { collectionPath, stratumPath as base, Wordmark } from '../components/Brand'
import { Badge, Field } from '../components/Controls'

function useDemoEntry() {
  const navigate = useNavigate()
  const [pending,setPending] = useState(false)
  const timer = useRef<number | null>(null)
  useEffect(() => () => { if (timer.current !== null) window.clearTimeout(timer.current) }, [])
  return { pending, enter() {
    if (timer.current !== null) return
    setPending(true)
    timer.current = window.setTimeout(() => navigate(base + '/dashboard'), 450)
  } }
}

function MethodForm({ login }: { login: boolean }) {
  const { pending,enter } = useDemoEntry()
  return <>
    <Badge positive>LOCAL DEMO</Badge>
    <h1>{login ? 'Open your workspace.' : 'Create your demo workspace.'}</h1>
    <p>Choose a simulated signup method. No provider session or credentials are required.</p>
    <div className="st-auth-actions">
      <button className="st-button st-primary" onClick={enter} disabled={pending} type="button"><Monitor size={17} />{pending ? 'Opening workspace…' : 'Enter with demo account'}</button>
      <button className="st-button st-secondary" onClick={enter} disabled={pending} type="button"><Code2 size={17} /> Simulate GitHub sign-in</button>
      <button className="st-button st-secondary" onClick={enter} disabled={pending} type="button"><Globe size={17} /> Simulate Google sign-in</button>
      <details className="st-auth-options"><summary>Additional options</summary><button className="st-button st-secondary" onClick={enter} disabled={pending} type="button"><BriefcaseBusiness size={17} /> Simulate team SSO</button></details>
    </div>
    <Link className="st-link st-auth-email-link" to={base + '/signup/email'}><Mail size={16} /> Try demo email signup <ArrowUpRight size={14} /></Link>
    {pending && <p role="status">Preparing your local workspace…</p>}
  </>
}

function EmailForm({ showError }: { showError: boolean }) {
  const [email,setEmail] = useState(showError ? 'unavailable@example.com' : '')
  const [error,setError] = useState(showError ? 'This demo address is unavailable. Try demo@example.com or choose another signup method.' : '')
  const { pending,enter } = useDemoEntry()
  return <>
    <Badge positive>LOCAL DEMO</Badge>
    <h1>Use a demo email.</h1>
    <p>Try <code>demo@example.com</code> to continue or <code>unavailable@example.com</code> to see the error state.</p>
    <form className="st-auth-actions" noValidate onSubmit={event => {
      event.preventDefault()
      const address = email.toLowerCase().trim()
      if (!/^[^\s@]+@example\.com$/.test(address)) setError('Enter an example.com address, such as demo@example.com.')
      else if (address === 'unavailable@example.com') setError('This demo address is unavailable. Try demo@example.com or choose another signup method.')
      else { setError(''); enter() }
    }}>
      {error && <p className="st-alert" id="st-email-error" role="alert">{error}</p>}
      <Field label="Demo email"><input type="email" autoComplete="off" placeholder="demo@example.com" value={email} required
        aria-invalid={Boolean(error)} aria-describedby={error ? 'st-email-error' : undefined}
        onChange={event => { setEmail(event.target.value); setError('') }} /></Field>
      <button className="st-button st-primary" type="submit" disabled={pending}>{pending ? 'Opening workspace…' : 'Continue with demo email'}</button>
    </form>
    <Link className="st-link st-auth-email-link" to={base + '/signup'}><ArrowLeft size={15} /> All signup options</Link>
  </>
}

export default function Auth() {
  const location = useLocation()
  const [params] = useSearchParams()
  const email = location.pathname.replace(/\/$/, '').endsWith('/email')
  return <>
    <header className="st-auth-header st-container"><Wordmark /><Link className="st-button st-secondary" to={collectionPath}><ArrowLeft size={15} /> Collection</Link></header>
    <main className="st-auth-main" id="st-main" tabIndex={-1}>
      <div className="st-auth-card">
        {email ? <EmailForm key={location.search} showError={params.get('state') === 'error'} /> : <MethodForm login={params.get('mode') === 'login'} />}
      </div>
      <p className="st-auth-note"><ShieldCheck size={17} /> Signup runs in this browser. No email or provider data is sent.</p>
    </main>
  </>
}
