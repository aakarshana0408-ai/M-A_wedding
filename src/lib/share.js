export async function shareInvitation({ title, text, url = globalThis.location?.href || '' } = {}) {
  const api = globalThis.navigator
  if (typeof api?.share === 'function') {
    try { await api.share({ title, text, url }); return { status: 'shared' } }
    catch (error) { if (error?.name === 'AbortError') return { status: 'cancelled' } }
  }
  if (typeof api?.clipboard?.writeText === 'function') {
    try { await api.clipboard.writeText(url); return { status: 'copied' } } catch { /* Try the older copy API below. */ }
  }
  const content = [text, url].filter(Boolean).join('\n')
  if (typeof document !== 'undefined' && document.body) {
    const previousFocus = document.activeElement, textarea = document.createElement('textarea')
    textarea.value = url
    textarea.readOnly = true
    textarea.setAttribute('aria-hidden', 'true')
    textarea.style.cssText = 'position:fixed;left:0;top:0;opacity:0'
    try {
      document.body.append(textarea); textarea.select(); textarea.setSelectionRange(0, url.length)
      if (document.execCommand?.('copy')) return { status: 'copied' }
    } catch { /* Return share text for a manual selection if copying is unavailable. */ }
    finally { textarea.remove(); previousFocus?.focus?.({ preventScroll: true }) }
  }
  return { status: 'unavailable', text: content }
}
