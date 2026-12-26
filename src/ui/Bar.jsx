import { useState } from 'react'
import { isDark, setTheme } from '../theme.js'

// The pieces of the bar and the footer both pages use; each takes its page's strings.
export const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
)
export const Chevron = () => <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
export const MenuButton = ({ t }) => (
  <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.nav.menu}>
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
  </button>
)

// the same page in the other language: a plain link with the target's hreflang and lang (no toggle, nothing stored)
export const LangLink = ({ t, className, long }) => (
  <a className={className} href={t.lang.href} hrefLang={t.lang.hreflang} lang={t.lang.hreflang}>
    {long ? t.lang.long : <>{t.lang.short}<span className="sr-only"> · {t.lang.long}</span></>}
  </a>
)

// the theme switch, the nav's last item: a moon or a sun on a desk (its words for screen readers), its words in the
// phone menu; the words name what a press does
export function ThemeButton({ t }) {
  const [dark, setDark] = useState(isDark)
  const flip = () => { setTheme(dark ? 'light' : 'dark'); setDark(!dark) }
  return (
    <button className="nav__link nav__theme" type="button" onClick={flip}>
      <svg viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {dark
          ? <><circle cx="9" cy="9" r="3.25" /><path d="M9 1.75v1.5M9 14.75v1.5M1.75 9h1.5M14.75 9h1.5M3.87 3.87l1.06 1.06M13.07 13.07l1.06 1.06M3.87 14.13l1.06-1.06M13.07 4.93l1.06-1.06" /></>
          : <path d="M15.25 10.9A6.5 6.5 0 0 1 7.1 2.75a6.5 6.5 0 1 0 8.15 8.15Z" />}
      </svg>
      <span className="nav__theme-label">{t.nav.theme(dark)}</span>
    </button>
  )
}
