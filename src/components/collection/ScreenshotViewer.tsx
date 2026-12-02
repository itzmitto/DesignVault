import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Copy, Download, ZoomIn, ZoomOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { CollectionScreen } from '../../data/collections/stratum'
import { copyImage } from '../agent/files'
import { Modal } from './Modal'

export function ScreenshotViewer({ screens, initial, onClose }: {
  screens: readonly CollectionScreen[]
  initial: string
  onClose: () => void
}) {
  const [index, setIndex] = useState(Math.max(0, screens.findIndex(screen => screen.id === initial)))
  const [captureIndex, setCaptureIndex] = useState(0)
  const [zoom, setZoom] = useState(1)
  const [message, setMessage] = useState('')
  const stage = useRef<HTMLDivElement>(null)
  const screen = screens[index]
  const capture = screen.previews[captureIndex]
  const reset = () => { setZoom(1); setMessage(''); stage.current?.scrollTo(0, 0) }
  const go = (direction: number) => {
    setIndex(current => (current + direction + screens.length) % screens.length)
    setCaptureIndex(0)
    reset()
  }

  return <Modal title={screen.title} eyebrow={`SCREEN ${index + 1} OF ${screens.length}`} className="dv-dialog dv-viewer" onClose={onClose}
    onKeyDown={event => {
      if (event.target instanceof HTMLSelectElement || screens.length < 2) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        go(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }}>
    <div className="dv-viewer-body">
      <div className="dv-viewer-details"><p>{screen.description}</p><span>{capture.width} × {capture.height} px</span></div>
      <div className="dv-viewer-tools">
        <div className="dv-actions">
          <button type="button" className="dv-button dv-icon-button" onClick={() => go(-1)} disabled={screens.length < 2} aria-label="Previous screenshot"><ArrowLeft size={17} /></button>
          <button type="button" className="dv-button dv-icon-button" onClick={() => go(1)} disabled={screens.length < 2} aria-label="Next screenshot"><ArrowRight size={17} /></button>
          {screen.previews.length > 1 && <select aria-label="Capture view" value={captureIndex} onChange={event => { setCaptureIndex(Number(event.target.value)); reset() }}>
            {screen.previews.map((view, position) => <option value={position} key={view.file}>{view.name}</option>)}
          </select>}
        </div>
        <div className="dv-actions">
          <button type="button" className="dv-button dv-icon-button" onClick={() => setZoom(value => Math.max(1, value - .25))} disabled={zoom === 1} aria-label="Zoom out"><ZoomOut size={17} /></button>
          <button type="button" className="dv-button" onClick={reset} aria-label="Reset zoom">{zoom === 1 ? 'Fit' : Math.round(zoom * 100) + '%'}</button>
          <button type="button" className="dv-button dv-icon-button" onClick={() => setZoom(value => Math.min(3, value + .25))} disabled={zoom === 3} aria-label="Zoom in"><ZoomIn size={17} /></button>
        </div>
      </div>
      <div className="dv-viewer-stage" ref={stage} tabIndex={0} role="region" aria-label="Scrollable screenshot">
        <img src={capture.src} alt={screen.title + ' — ' + capture.name} width={capture.width} height={capture.height} style={{ width: zoom * 100 + '%' }} />
      </div>
      <div className="dv-viewer-tools dv-viewer-footer">
        <p role="status">{message}</p>
        <div className="dv-actions">
          <button type="button" className="dv-button" onClick={() => {
            setMessage('Copying image…')
            void copyImage(capture.src).then(() => setMessage('Image copied.'), () => setMessage('Image copy unavailable. Download the capture instead.'))
          }}><Copy size={15} /> Copy image</button>
          <a className="dv-button" href={capture.src} download={capture.file}><Download size={15} /> Download image</a>
          <Link className="dv-button dv-primary" to={screen.route}>Open live page <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </div>
  </Modal>
}
