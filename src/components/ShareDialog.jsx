import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function ShareDialog({ text, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const previousFocus = document.activeElement
    const field = dialog.current?.querySelector('textarea')
    field?.focus(); field?.select()
    return () => previousFocus?.focus?.({ preventScroll: true })
  }, [])
  const keydown = (event) => {
    if (event.key === 'Escape') onClose()
    if (event.key !== 'Tab') return
    const focusable = [...dialog.current.querySelectorAll('button, textarea')]
    const first = focusable[0], last = focusable.at(-1)
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }
  return <div className="share-overlay" onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div ref={dialog} className="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title" onKeyDown={keydown}>
      <button className="share-close" aria-label="Close share invitation" onClick={onClose}><X /></button>
      <h2 id="share-title">Share a little joy</h2><p>Copy this invitation to send to your loved ones.</p>
      <textarea aria-label="Invitation text and link" readOnly value={text} onFocus={(event) => event.target.select()} />
      <button className="button button-maroon" onClick={onClose}>Done</button>
    </div>
  </div>
}
