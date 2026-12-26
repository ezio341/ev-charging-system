import { useRef, useState } from 'react'
import Icon from '../ui/Icon.jsx'
import { useQueue } from '../store.js'
import { dishes } from './art.js'
import { Bd, Hd, Kv, Screens, Tile, mmss, rp } from './ui.jsx'
import { t } from './copy.js'

const PRICE = Object.fromEntries(dishes.map(([n, p]) => [n, p]))
const START = [['Nasi goreng', 2], ['Sate ayam', 1], ['Es teh', 3]]
const TICKETS = [
  { id: 'T12', by: 'Dine in', icon: 'fork', at: 372, lines: [['Nasi goreng', 2], ['Sate ayam', 1]] },
  { id: 'D-48', by: 'Delivery', icon: 'bike', at: 641, tone: 'w', lines: [['Ikan bakar', 1], ['Es jeruk', 2]] },
  { id: 'C-07', by: 'Catering, Hall B', icon: 'box', due: '20:00', tone: 'due', lines: [['Nasi box', 40], ['Es teh', 40]] },
]

export default function Dine() {
  const { sec } = useQueue()
  const from = useRef(sec)
  const [order, set] = useState(START)
  const [last, setLast] = useState(null)
  const [sent, setSent] = useState(null) // the order the kitchen got, and when
  const [ready, setReady] = useState([])
  const sum = order.reduce((a, [n, k]) => a + PRICE[n] * k, 0)
  const add = (n) => {
    const base = sent?.now ? [] : order // a new order once the last one is with the kitchen
    if (sent?.now) setSent({ ...sent, now: false })
    set(base.some((l) => l[0] === n) ? base.map((l) => (l[0] === n ? [n, l[1] + 1] : l)) : [...base, [n, 1]])
    setLast(n)
  }
  const send = () => { setSent({ now: true, lines: order, at: sec }); setReady(ready.filter((x) => x !== 'T12')) }
  return (
    <Screens p="dine" className="scr--dine" label={t.dine.label}>
      <Tile className="s-flush pos-tile">
        <div className="s-top"><p className="s-t">Table 12</p><span className="s-muted">4 guests · Nadia</span><span className="s-end"><Bd tone="acc" i="fork">Dine in</Bd></span><b className="q-num">19:12</b></div>
        <div className="pos">
          <div className="mn">
            <div className="cat" aria-hidden="true"><span className="on">Popular</span><span>Mains</span><span>Sides</span><span>Drinks</span></div>
            <div className="mg">
              {dishes.map(([n, p, art]) => (
                <button className="mi" type="button" key={n} onClick={() => add(n)}>
                  <svg viewBox="0 0 44 44" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art }} />
                  <b>{n}</b><span className="q-num">{rp(p).slice(3)}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="ord">
            <div className="s-hd"><b>Order</b><span className="s-muted s-sm">Tap a dish to add</span></div>
            <div className="lines">
              {order.map(([n, k]) => (
                <div className="ln" key={n + k} data-new={n === last || undefined}><span className="ln__k q-num">{k}</span><span>{n}</span><b className="q-num">{rp(PRICE[n] * k).slice(3)}</b></div>
              ))}
            </div>
            <div className="tot" aria-live="polite">
              <Kv k="Subtotal">{rp(sum)}</Kv>
              <Kv k="Service 5% + tax 10%">{rp(Math.round(sum * 0.15))}</Kv>
              <Kv k="Total" className="gt">{rp(Math.round(sum * 1.15))}</Kv>
              <button className="s-btn" type="button" disabled={sent?.now} onClick={send}>{sent?.now ? 'Sent, ~8 min' : 'Send to kitchen'}</button>
            </div>
          </div>
        </div>
      </Tile>
      <Tile dark className="s-dark kds">
        <Hd h="Kitchen display"><Bd tone="info" i="clock">Target 12 min</Bd></Hd>
        <div className="tks">
          {TICKETS.map((k) => {
            const mine = k.id === 'T12' && sent
            const gone = ready.includes(k.id)
            const run = mine ? sec - sent.at : k.at + sec - from.current
            return (
              <div className="tk" key={k.id} data-tone={mine ? undefined : k.tone} data-gone={gone || undefined}>
                <div className="tk-h"><b>{k.id}</b><span className="q-num tm">{k.due || (gone ? 'Up' : mmss(Math.max(0, run)))}</span></div>
                <span className="tk-s"><Icon n={k.icon} />{k.by}</span>
                <ul>{(mine ? sent.lines : k.lines).slice(0, 5).map(([n, c]) => <li key={n}><b className="q-num">{c}</b>{n}</li>)}</ul>
                <button className="s-btn sec sm" type="button" disabled={gone} onClick={() => setReady([...ready, k.id])}>{gone ? 'Runner called' : 'Ready'}</button>
              </div>
            )
          })}
        </div>
      </Tile>
    </Screens>
  )
}
