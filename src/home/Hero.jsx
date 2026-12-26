import { useQueue } from '../store.js'
import { building } from './art.js'
import { Art, Dot, Tile } from './ui.jsx'
import { t } from './copy.js'

// the street runs on past the drawing, to the frame's edge
const ROAD = '<rect class="a-ink2" x="795" y="300" width="3000" height="30"/>'

// The property in section, and today's six figures: the Volt one is the live store's
export default function Property() {
  const s = useQueue()
  const k = s.chargers.filter((c) => c.status === 'charging').length
  const now = [['rent', 'Rent', 'Occupancy', '94%'], ['dine', 'Dine', 'Orders today', '386'], ['volt', 'Volt', 'Cars charging', `${k} of 6`], ['space', 'Space', 'Checked in, Hall A', '412'], ['ad', 'Ad', 'Slots sold', '21 of 30'], ['estate', 'Estate', 'Open work orders', '4']]
  return (
    <div className="hero__window q s-root" role="img" aria-label={t.hero.art(k)}>
      <Art className="property" box="0 0 796 330" svg={building + ROAD} />
      <Tile className="today">
        <div className="s-hd"><p className="s-t">Plaza Sagara, today</p><b className="q-num">14:06</b></div>
        <div className="dy2">{now.map(([p, name, what, v]) => <div key={p}><Dot p={p} /><b>{name}</b><span className="dy2__w">{what}</span><strong className="q-num">{v}</strong></div>)}</div>
      </Tile>
    </div>
  )
}
