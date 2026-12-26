import { useRef, useState } from 'react'
import { iconPaths } from '../ui/Icon.jsx'
import { useQueue } from '../store.js'
import { estate } from './art.js'
import { Bd, Hd, Screens, Tile, mmss } from './ui.jsx'
import { t } from './copy.js'

const ASSETS = [
  ['Chiller 2', 'roof', 'Healthy. 0.61 kW per ton, next service 9 Jan', 'ok', 'snow', 136, 42],
  ['Water tank A', 'roof', '78% full, refill tonight at 23:00', 'ok', 'drop', 417, 26],
  ['Lift 2', 'core shaft', 'Stopped at level 2 since 13:48. Rizky is on site', 'bad', 'lift', 291, 206],
  ['Main panel', 'basement', 'Load 88% of contract at 13:30. Shed one chiller to stay under', 'warn', 'bolt', 323, 408],
  ['Fire pump', 'level 2 riser', 'Weekly test passed on 24 Dec', 'ok', 'fire', 460, 232],
]
const WORD = { ok: ['check-circle', 'Healthy'], bad: ['alert', 'Stopped'], warn: ['alert', 'Near limit'] }
const ORDERS = [
  ['WO-2217', 'Lift 2 stuck at level 2', 'Rizky', ['bad', 'lift', 'Critical'], 1080, 3600],
  ['WO-2215', 'Lift lobby screen 3 is dark', 'Dewi', ['info', 'screen', 'From Ad'], 5400, 14400],
  ['WO-2214', 'AC leak above Batik Nara', 'Agus', ['warn', 'snow', 'From Rent'], 9000, 14400],
  ['WO-2209', 'Charger 05 connector fault', 'Vendor', ['info', 'bolt', 'From Volt'], 16200, 28800],
]
const left = (s) => (s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min` : mmss(s))

export default function Estate() {
  const { sec } = useQueue()
  const from = useRef(sec)
  const [i, pick] = useState(2)
  const [done, close] = useState([])
  const [name, where, says, st] = ASSETS[i]
  return (
    <Screens p="estate" className="scr--estate" label={t.estate.label}>
      <Tile className="s-flush bld-tile">
        <svg className="s-art bld" viewBox="0 0 564 430" role="group" aria-label={t.estate.building}>
          <g dangerouslySetInnerHTML={{ __html: estate }} />
          {ASSETS.map(([n, , , s, icon, x, y], k) => (
            <g className="pn" key={n} data-s={s} data-sel={k === i || undefined} tabIndex="0" role="button" aria-pressed={k === i} aria-label={`${n}, ${WORD[s][1].toLowerCase()}`} transform={`translate(${x} ${y})`}
              onClick={() => pick(k)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(k) } }}>
              <circle className="hit" r="38" /><circle className="hal" r="17" /><circle className="pin" r="17" /><g transform="translate(-9 -9) scale(.75)" dangerouslySetInnerHTML={{ __html: iconPaths[icon] }} />
            </g>
          ))}
        </svg>
        <div className="ast" aria-live="polite"><b>{name}, {where}</b><Bd tone={st} i={WORD[st][0]}>{WORD[st][1]}</Bd><p>{says}</p></div>
      </Tile>
      <Tile className="wo-tile">
        <Hd h="Work orders"><span className="s-muted s-sm">Sorted by time left on the SLA</span></Hd>
        <ul className="wo">
          {ORDERS.map(([id, what, who, [tone, icon, word], at, of], k) => {
            const z = done.includes(id), s = Math.max(0, at - (sec - from.current))
            return (
              <li key={id} data-c={k === 0 || undefined} data-z={z || undefined}>
                <svg className="rg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" /><circle className="p" cx="24" cy="24" r="20" pathLength="100" strokeDashoffset={100 - (s / of) * 100} /></svg>
                <div className="wt"><b>{what}</b><span>{id}, assigned to {who}</span></div>
                <Bd tone={tone} i={icon}>{word}</Bd>
                <b className="q-num lf">{z ? 'Done' : left(s)}</b>
                <button className="s-btn sec sm" type="button" disabled={z} onClick={() => close([...done, id])}>{z ? 'Closed' : 'Mark done'}</button>
              </li>
            )
          })}
        </ul>
      </Tile>
    </Screens>
  )
}
