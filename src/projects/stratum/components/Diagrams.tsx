import { ArrowDown, Box, Braces, Radio, Server, ShieldCheck } from 'lucide-react'
import { useId } from 'react'

export function InfrastructureDiagram({ compact = false }: { compact?: boolean }) {
  const id = useId()
  const planes = [
    { y: 318, shade: '#192a44', edge: '#637eaa', title: 'DELIVERY' },
    { y: 255, shade: '#203c67', edge: '#739bcf', title: 'EXECUTION' },
    { y: 192, shade: '#2858a1', edge: '#9fccff', title: 'BUILD' },
  ]
  return (
    <figure className={`st-blueprint ${compact ? 'st-blueprint-compact' : ''}`}>
      <figcaption className="st-mono"><span>STRATUM CONTROL PLANE</span><span>SYS / 01</span></figcaption>
      <svg viewBox="0 0 640 480" role="img" aria-label="Three connected infrastructure layers for build, execution, and delivery">
        <defs>
          <pattern id={id + '-grid'} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#bfd5ff" strokeOpacity=".13" /></pattern>
          <radialGradient id={id + '-glow'}><stop stopColor="#285ab2" stopOpacity=".33" /><stop offset="1" stopColor="#0d162a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="640" height="480" fill={`url(#${id}-grid)`} />
        <rect width="640" height="480" fill={`url(#${id}-glow)`} />
        <path d="M320 45v390M48 241h544M114 66h48m-48 0v48m412-48h-48m48 0v48M114 410h48m-48 0v-48m412 48h-48m48 0v-48"
          fill="none" stroke="#7491be" strokeOpacity=".55" strokeDasharray="4 5" />
        {planes.map(({ y, shade, edge, title }) => (
          <g key={title}>
            <path d={`M135 ${y}v17l185 96 185-96v-17L320 ${y + 96}Z`} fill="#0c1527" stroke={edge} strokeOpacity=".8" />
            <path d={`M135 ${y}l185-96 185 96-185 96Z`} fill={shade} stroke={edge} />
            <path d={`M181 ${y - 24}l185 96M227 ${y - 48}l185 96M273 ${y - 72}l185 96M181 ${y + 24}l185-96m-139 120 185-96m-139 120 185-96`} fill="none" stroke={edge} strokeOpacity=".45" />
            <path d={`M505 ${y}h38l22-12h31`} fill="none" stroke={edge} strokeOpacity=".65" />
            <text x="592" y={y - 21} textAnchor="end" fill="#c6d9fc" fontSize="10" fontFamily="monospace">{title}</text>
          </g>
        ))}
        <path d="M227 192l93-48 92 48-92 48Z" fill="#3077e5" stroke="#bce2ff" />
        <path d="M250 192l70-36 70 36-70 36Z" fill="none" stroke="#a9d8ff" strokeDasharray="4 4" />
        <path d="M320 192V76m-93 116-54-29h-58m205 29 66-34 61-1" fill="none" stroke="#89c5ff" strokeDasharray="5 6" className="st-signal-line" />
        <circle cx="320" cy="76" r="5" fill="#afdaff" /><circle cx="115" cy="163" r="4" fill="#79bdff" /><circle cx="447" cy="157" r="4" fill="#79bdff" />
      </svg>
      <div className="st-blueprint-foot st-mono"><span><i /> READY FOR REQUESTS</span><span>BUILD → RUN → DELIVER</span></div>
    </figure>
  )
}

export function RoutingDiagram({ governance = false }: { governance?: boolean }) {
  const nodes = governance
    ? [[ShieldCheck, 'Access policy'], [Braces, 'Project scopes'], [Server, 'Isolated runtime'], [Radio, 'Audit event']] as const
    : [[Braces, 'Application'], [Radio, 'Model router'], [Box, 'Execution sandbox'], [Server, 'Streaming response']] as const
  return <div className="st-routing" aria-label={governance ? 'Governance architecture' : 'Model request path'}>
    {nodes.map(([Icon, name], index) => <div key={name}><span className="st-routing-node"><Icon size={17} />{name}</span>{index < nodes.length - 1 && <ArrowDown size={15} aria-hidden="true" />}</div>)}
  </div>
}

export function SignalChart({ points, label }: { points: number[]; label: string }) {
  const max = Math.max(...points, 1)
  const id = useId()
  const coordinates = points.map((point, index) => `${12 + index * 456 / Math.max(1, points.length - 1)},${155 - point * 126 / max}`).join(' ')
  return <svg className="st-chart" viewBox="0 0 480 178" role="img" aria-label={label} preserveAspectRatio="none">
    <defs><linearGradient id={id} x2="0" y2="1"><stop stopColor="#0072f5" stopOpacity=".21" /><stop offset="100%" stopColor="#0072f5" stopOpacity=".01" /></linearGradient></defs>
    <path d="M12 30h456M12 70h456M12 110h456M12 155h456" fill="none" stroke="currentColor" strokeOpacity=".15" strokeDasharray="3 4" />
    <polygon points={`12,155 ${coordinates} 468,155`} fill={`url(#${id})`} />
    <polyline points={coordinates} fill="none" stroke="#0072f5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
  </svg>
}

export function RegionDiagram() {
  const nodes = [[82, 98, 'PDX'], [145, 130, 'DFW'], [178, 77, 'IAD'], [263, 93, 'AMS'], [259, 151, 'MAD'], [339, 127, 'DXB'], [402, 151, 'SIN'], [439, 102, 'NRT']]
  return <svg className="st-region" viewBox="0 0 520 230" role="img" aria-label="Illustrative edge routing between eight region nodes">
    <path d="M54 63h416M54 111h416M54 159h416M85 35v156m70-156v156m70-156v156m70-156v156m70-156v156m70-156v156" stroke="currentColor" strokeOpacity=".13" strokeDasharray="4 5" />
    <path d="M82 98 145 130 178 77 263 93 259 151 339 127 402 151 439 102M82 98Q260-32 439 102M145 130Q210 205 402 151M178 77Q265 155 339 127" fill="none" stroke="#478fee" strokeOpacity=".69" />
    {nodes.map(([x, y, name]) => <g key={name}><circle cx={x} cy={y} r="5" fill="#0072f5" /><text x={x} y={Number(y) + 22} textAnchor="middle" fill="currentColor" fontFamily="monospace" fontSize="11">{name}</text></g>)}
  </svg>
}
