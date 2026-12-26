import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './evq-tokens.css'
import './evq.css'
import './site.css'

// Committed synchronously: the kit's modules (system.js, motion.js, layout.js) run right after this one
// and read the finished markup. No StrictMode: its double mount would hand them a second DOM.
export const boot = (App) => flushSync(() => createRoot(document.body).render(<App />))

// An in-page link a visitor clicks (or presses Enter on) glides to its section. Scoped to that activation: html keeps
// the kit's scroll-behavior: auto, so every scripted scroll stays instant. It lands where the jump lands
// (scrollIntoView keeps the same scroll margins), keeps the hash and Back, and moves the focus to the section; under
// reduced motion, or with a modifier key, the browser's own jump runs.
const still = matchMedia('(prefers-reduced-motion: reduce)')
document.addEventListener('click', (e) => {
  const a = e.target.closest?.('a[href^="#"]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || still.matches) return
  const t = a.hash && document.getElementById(decodeURIComponent(a.hash.slice(1)))
  if (!t) return
  e.preventDefault()
  if (location.hash !== a.hash) history.pushState(null, '', a.hash)
  t.scrollIntoView({ behavior: 'smooth', block: 'start' })
  if (!t.hasAttribute('tabindex')) { t.setAttribute('tabindex', '-1'); t.addEventListener('blur', () => t.removeAttribute('tabindex'), { once: true }) }
  t.focus({ preventScroll: true })
})
