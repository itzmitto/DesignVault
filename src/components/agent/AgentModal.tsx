import { useState } from 'react'
import { Check, Copy, Download, FileArchive } from 'lucide-react'
import type { CollectionInfo } from '../../data/collections/stratum'
import { Modal } from '../collection/Modal'
import { copyImage, downloadArchive, downloadBlob } from './files'
import { compilePrompt, stacks } from './prompt'

export function AgentModal({ collection, onClose }: { collection: CollectionInfo; onClose: () => void }) {
  const { project, screens } = collection
  const [brief, setBrief] = useState('')
  const [stack, setStack] = useState<string>(stacks[0])
  const [includeGuide, setIncludeGuide] = useState(true)
  const [selected, setSelected] = useState(() => new Set(screens.map(screen => screen.id)))
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const references = screens.filter(screen => selected.has(screen.id))
  const prompt = compilePrompt(collection, references, brief, stack, includeGuide)

  function toggle(id: string) {
    setSelected(current => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      setCopied(true)
      setStatus('Complete prompt copied.')
    } catch {
      setStatus('Clipboard unavailable. Select the prompt text or download Prompt.md.')
    }
  }

  async function exportZip() {
    setBusy(true)
    setStatus('Preparing screenshot archive…')
    try {
      await downloadArchive(collection, references, includeGuide, prompt, project.id + '-agent.zip')
      setStatus('Prompt archive downloaded.')
    } catch {
      setStatus('Could not package the selected files. Try again or download Prompt.md.')
    } finally { setBusy(false) }
  }

  return <Modal eyebrow="FROM INSPIRATION TO IMPLEMENTATION" title={`Use ${project.name} collection in your agent`} className="dv-dialog dv-agent" onClose={onClose}>
    <div className="dv-agent-main">
      <div className="dv-agent-settings" onChange={() => { setCopied(false); setStatus('') }}>
        <label className="dv-field"><span>What are you building? <small>Optional</small></span><textarea rows={3} maxLength={4000} value={brief} onChange={event => setBrief(event.target.value)} placeholder="Describe the product, audience, or problem you want to solve." /></label>
        <label className="dv-field"><span>Build with</span><select value={stack} onChange={event => setStack(event.target.value)}>{stacks.map(value => <option key={value}>{value}</option>)}</select></label>
        <label className="dv-check"><input type="checkbox" checked={includeGuide} onChange={event => setIncludeGuide(event.target.checked)} /> Include design context and DESIGN.md</label>
        <div className="dv-reference-head">
          <h3>Screenshot references <span>· {references.length} of {screens.length}</span></h3>
          <div className="dv-actions">
            <button type="button" className="dv-text-button" onClick={() => { setSelected(new Set(screens.map(screen => screen.id))); setCopied(false); setStatus('') }}>Select all</button>
            <button type="button" className="dv-text-button" onClick={() => { setSelected(new Set()); setCopied(false); setStatus('') }}>Select none</button>
          </div>
        </div>
        <div className="dv-reference-list" role="group" aria-label="Screenshot references">
          {screens.map(screen => <div className="dv-reference-row" key={screen.id}>
            <label>
              <input type="checkbox" checked={selected.has(screen.id)} onChange={() => toggle(screen.id)} />
              <img src={screen.previews[0].src} alt="" width="58" height="37" />
              <span><strong>{screen.title}</strong><small>{screen.id}</small></span>
            </label>
            <button type="button" className="dv-button dv-icon-button" aria-label={'Copy image: ' + screen.title} title={'Copy image: ' + screen.title} onClick={() => {
              setStatus('Copying image…')
              void copyImage(screen.previews[0].src).then(() => setStatus(screen.title + ' copied.'), () => setStatus('Image copy unavailable. Download the screenshot in the viewer or ZIP.'))
            }}><Copy size={15} /></button>
          </div>)}
        </div>
      </div>
      <div className="dv-agent-output">
        <label className="dv-field"><span>Your prompt</span><small>{references.length} {references.length === 1 ? 'screen' : 'screens'} · {prompt.length.toLocaleString()} characters</small><textarea rows={15} value={prompt} readOnly spellCheck={false} aria-label="Generated Markdown prompt" /></label>
        <p>References use local paths and relative ZIP links. If your agent is outside this workspace, download the ZIP and attach the reference files manually.</p>
      </div>
    </div>
    <footer className="dv-agent-footer">
      <p className="dv-status" role="status">{status || 'Prompt settings stay in this browser.'}</p>
      <div className="dv-actions">
        <button type="button" className="dv-button" onClick={() => {
          downloadBlob(new Blob([prompt], { type: 'text/markdown;charset=utf-8' }), 'Prompt.md')
          setStatus('Prompt.md downloaded.')
        }}><Download size={15} /> Download Prompt.md</button>
        <button type="button" className="dv-button" onClick={() => void exportZip()} disabled={busy}><FileArchive size={16} /> {busy ? 'Preparing ZIP…' : 'Download Prompt + screenshots ZIP'}</button>
        <button type="button" className="dv-button dv-primary" onClick={() => void copyPrompt()}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Prompt copied' : 'Copy complete prompt'}</button>
      </div>
    </footer>
  </Modal>
}
