import { useState } from 'react'
import { units } from './art.js'
import { Bd, Kv, Screens, Tile, rp } from './ui.jsx'
import { t } from './copy.js'

const STATE = {
  o: ['ok', 'check-circle', 'Leased, paid up', 'Add to December invoice', 'Added to the invoice'],
  e: ['warn', 'clock', 'Expires in 26 days', 'Start renewal', 'Renewal started'],
  l: ['bad', 'alert', '14 days overdue', 'Send reminder', 'Reminder sent'],
  v: ['', 'door', 'Vacant', 'List this unit', 'Unit listed'],
}

export default function Rent() {
  const [i, pick] = useState(6)
  const [done, setDone] = useState([])
  const [id, name, trade, area, st, sales, end] = units[i]
  const [tone, icon, word, act, acted] = STATE[st]
  const vacant = st === 'v'
  const limit = area * 1.5e6, over = Math.max(0, sales * 1e6 - limit)
  const key = (e, k) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(k) } }
  return (
    <Screens p="rent" className="scr--rent" label={t.rent.label}>
      <Tile className="s-flush plan-tile">
        <div className="s-top"><p className="s-t">Level 1</p><span className="s-muted q-num">12 units · 1,294 m²</span>
          <div className="lg"><span><i data-k="o" />Leased</span><span><i data-k="e" />Expiring</span><span><i data-k="l" />Overdue</span><span><i data-k="v" />Vacant</span></div>
        </div>
        <div className="pl">
          <svg className="plan" viewBox="0 0 484 388" role="group" aria-label={t.rent.plan}>
            {units.map(([u, n, , , s, , , x, y, w, h], k) => (
              <g className="u" key={u} data-k={s} data-sel={k === i || undefined} tabIndex="0" role="button" aria-pressed={k === i} aria-label={`${u} ${n || 'Vacant'}`} onClick={() => pick(k)} onKeyDown={(e) => key(e, k)}>
                <rect x={x} y={y} width={w} height={h} rx="6" />
                <text x={x + 10} y={y + 20} className="un">{u}</text><text x={x + 10} y={y + h - 12} className="ut">{n || 'Vacant'}</text>
              </g>
            ))}
            <text x="242" y="205" textAnchor="middle" className="ut atrium">Atrium</text><path className="a-line" d="M212 226h60M212 236h60M212 246h60" opacity=".25" />
          </svg>
          <div className="det" aria-live="polite">
            <div><b className="dn">{vacant ? 'Vacant unit' : name}</b><div className="s-muted s-sm">{id}{vacant ? ', ready to lease' : ', ' + trade}</div></div>
            <div><Bd tone={tone} i={icon}>{word}</Bd></div>
            <div className="s-stack"><Kv k="Area">{area} m²</Kv><Kv k="Base rent">{rp(area * 385000)}</Kv><Kv k="Contract ends">{end || 'None'}</Kv></div>
            <div className="shr" data-off={vacant || undefined}>
              <b className="s-sm">December revenue share</b>
              <Kv k="Sales to date">{rp(sales * 1e6)}</Kv><Kv k="Threshold">{rp(limit)}</Kv><Kv k="Above threshold">{rp(over)}</Kv><Kv k="8% share due" className="due">{rp(Math.round(over * 0.08))}</Kv>
            </div>
            <button className="s-btn" type="button" disabled={done.includes(id)} onClick={() => setDone([...done, id])}>{done.includes(id) ? acted : act}</button>
          </div>
        </div>
      </Tile>
    </Screens>
  )
}
