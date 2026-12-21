import { useLayoutEffect, useRef } from 'react'

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(.22,1,.36,1)'

// FLIP for a keyed list: rows that changed place travel there by transform (compositor only), rows that
// are new, or were hidden by a narrow layout, rise in. Returns the ref for the list; each child carries data-flip="<key>".
export function useFlip(dep) {
  const ref = useRef(null)
  const seen = useRef(null)
  useLayoutEffect(() => {
    const box = ref.current
    if (!box) return
    // a hidden row (display: none) reads offsetTop 0, so it has no place to travel from
    const now = new Map([...box.children].filter((el) => el.offsetParent).map((el) => [el.dataset.flip, el.offsetTop]))
    const was = seen.current
    seen.current = now
    if (!was || still()) return
    // a new row rises by as much as the list moved up, so it travels in step with the row above and never under it
    let rise = 12
    for (const [k, top] of now) if (was.has(k)) rise = Math.max(rise, was.get(k) - top)
    for (const el of box.children) {
      if (!el.offsetParent) continue
      const top = was.get(el.dataset.flip)
      if (top === undefined) el.animate([{ opacity: 0, transform: `translateY(${rise}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, easing: EASE })
      else if (top !== now.get(el.dataset.flip)) el.animate([{ transform: `translateY(${top - now.get(el.dataset.flip)}px)` }, { transform: 'none' }], { duration: 420, easing: EASE })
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
