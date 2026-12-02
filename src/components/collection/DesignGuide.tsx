import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

export function DesignGuide({ url }: { url: string }) {
  const [text, setText] = useState('')
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    void fetch(url, { signal: controller.signal }).then(response => {
      if (!response.ok) throw new Error('Guide is unavailable')
      return response.text()
    }).then(setText, () => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [url])

  return <section className="dv-guide">
    <div className="dv-guide-header"><h2>Design guide</h2><a href={url} download="DESIGN.md" className="dv-button"><Download size={16} /> DESIGN.md</a></div>
    {failed ? <p role="status">The guide could not be displayed. Try the download link.</p>
      : !text ? <p role="status">Loading the design guide…</p>
        : <div className="dv-guide-content">{text.trim().split(/\n\n+/).map(block => {
          if (block.startsWith('## ')) return <h3 key={block}>{block.slice(3)}</h3>
          if (block.startsWith('# ')) return null
          if (block.startsWith('- ')) return <ul key={block}>{block.split('\n').map(line => <li key={line}>{line.slice(2)}</li>)}</ul>
          return <p key={block}>{block}</p>
        })}</div>}
  </section>
}
