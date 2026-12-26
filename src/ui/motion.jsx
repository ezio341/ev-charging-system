import { useLayoutEffect, useRef } from 'react'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(.22,1,.36,1)'

// FLIP for a keyed list: rows that changed place travel there by transform (compositor only), rows that
// are new, or were hidden by a narrow layout, fade in on their own place once the slide has cleared it.
// Returns the ref for the list; each child carries data-flip="<key>".
export function useFlip(dep) {
  const ref = useRef(null)
  const seen = useRef(null)
  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return
    // a hidden row (display: none) reads offsetTop 0, so it has no place to travel from; places count from the
    // first row, so a list that moved on the page since the last change does not send its rows from elsewhere
    const shown = [...box.children].filter((el) => el.offsetParent)
    const now = new Map(shown.map((el) => [el.dataset.flip, el.offsetTop - shown[0].offsetTop]))
    const was = seen.current
    seen.current = now
    if (!was || still()) return
    for (const el of shown) {
      const top = was.get(el.dataset.flip)
      if (top === undefined) el.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 130, duration: 120, fill: 'backwards', easing: 'ease-out' })
      else if (top !== now.get(el.dataset.flip)) el.animate([{ transform: `translateY(${top - now.get(el.dataset.flip)}px)` }, { transform: 'none' }], { duration: 250, easing: EASE })
    }
  }, [dep])
  return ref
}

// A number whose changed characters roll in from below; the ones that stay, stay (a queue number turning).
export function Roll({ children }) {
  return (
    <span className="q-roll">
      {[...String(children)].map((ch, i) => <span className="q-roll__c" key={i + ch}>{ch}</span>)}
    </span>
  )
}
