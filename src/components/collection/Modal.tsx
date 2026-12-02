import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import type { KeyboardEventHandler, ReactNode } from 'react'

export function Modal({ title, eyebrow, onClose, onKeyDown, className, children }: {
  title: string
  eyebrow?: string
  onClose: () => void
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>
  className: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    const overflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={className}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.key !== 'Tab' || event.defaultPrevented) return
        const controls = [...event.currentTarget.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, summary, [tabindex]',
        )].filter(element => element.tabIndex >= 0 && !element.matches(':disabled') && element.getClientRects().length > 0)
        const first = controls[0]
        const last = controls.at(-1)
        if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
          event.preventDefault()
          const target = event.shiftKey ? last : first
          target?.focus()
        }
      }}
    >
      <div className="modal-frame">
        <header className="modal-heading">
          <div>{eyebrow && <p>{eyebrow}</p>}<h2 id={titleId}>{title}</h2></div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close dialog" autoFocus><X size={20} /></button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
