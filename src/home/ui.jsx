import Icon from '../ui/Icon.jsx'
import { t } from './copy.js'

export { rp } from '../store.js'
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const mmss = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')

// a product's own screens: the root carries the product, so its one colour (evq-tokens.css) reaches everything inside
export const Screens = ({ p, className = '', label, children }) => (
  <div className={`q s-root scr ${className}`} data-sentra={p} data-visual role="group" aria-label={label}>{children}</div>
)
export const Tile = ({ className = '', dark, children, ...rest }) => (
  <div className={`ui ui-evq s-tile ${className}`} data-theme={dark ? 'dark' : undefined} {...rest} lang={t.mock}>{children}</div>
)
// a tile's title is a line of the product's screen, not a heading of the page
export const Hd = ({ h, children }) => <div className="s-hd"><p className="s-t">{h}</p>{children}</div>
export const Bd = ({ tone, i, children }) => <span className={'s-badge' + (tone ? ' ' + tone : '')}><Icon n={i} />{children}</span>
export const Kv = ({ k, children, className = '' }) => <div className={'s-kv ' + className}><span>{k}</span><b>{children}</b></div>
export const Dot = ({ p }) => <span className="s-dot" style={{ '--c': `var(--q-${p})` }} aria-hidden="true" />
export const Art = ({ svg, box, className = '' }) => (
  <svg className={'s-art ' + className} viewBox={box} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />
)
