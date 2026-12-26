import { useState } from 'react'
import { Bd, Hd, Screens, Tile } from './ui.jsx'
import { t } from './copy.js'

// [from, to, name, kind]: a filled event, b booked inside, s setup time
const ROOMS = [
  ['Hall A', '600 seats', [[8, 11, 'Setup', 's'], [11, 17, 'Batik Expo 2026', 'a'], [18, 21, 'Teardown', 's']]],
  ['Hall B', '300 seats', [[9, 13, 'Wedding, Sari + Bima', 'a'], [15, 20, 'Company dinner', 'a']]],
  ['Melati', '20 seats', [[9, 11, 'Board review', 'b'], [13, 16, 'Hiring day', 'b']]],
  ['Kenanga', '12 seats', [[8, 10, 'Rent team', 'b'], [14, 16, 'Vendor call', 'b']]],
  ['Community', '80 seats', [[10, 12, 'Yoga class', 'a'], [16, 19, 'Coding club', 'a']]],
]
const HOURS = Array.from({ length: 14 }, (_, i) => 8 + i)
const hh = (h) => String(h).padStart(2, '0')

export const RUN = [
  ['08:00', 'Doors to vendors', 'Estate: power 63 A, lift 2 held', 'ok'],
  ['10:30', 'Sound check', 'Stage crew, 4 people', 'ok'],
  ['11:00', 'Doors open', '412 of 550 checked in', 'n'],
  ['13:00', 'Lunch, 550 boxes', 'Dine: catering order C-05', ''],
  ['17:00', 'Close and teardown', 'Estate: cleaning at 18:00', ''],
]
export const RunSheet = ({ on = '11:00' }) => (
  <>
    <Hd h="Run sheet: Batik Expo"><Bd tone="acc" i="users">412 checked in</Bd></Hd>
    <ul className="rs">{RUN.map(([at, what, who, s]) => <li key={at} data-s={at === on ? 'n' : s === 'n' ? '' : s}><b className="q-num">{at}</b><span>{what}</span><em>{who}</em></li>)}</ul>
  </>
)

export default function Space() {
  const [mine, book] = useState([])
  const last = mine[mine.length - 1]
  return (
    <Screens p="space" className="scr--space" label={t.space.label}>
      <Tile className="cal-tile">
        <Hd h="Saturday 26 December"><span className="s-muted s-sm" aria-live="polite">{last ? `${last[0]} booked, ${hh(last[1])}:00 for 1 h` : 'Click any free hour to book it'}</span></Hd>
        <div className="cal">
          <div className="hh q-num" aria-hidden="true">{HOURS.map((h) => <span key={h} data-h={h} style={{ '--at': h }}>{hh(h)}</span>)}</div>
          {ROOMS.map(([room, seats, events]) => {
            const own = mine.filter((m) => m[0] === room).map((m) => m[1])
            const free = HOURS.filter((h) => !own.includes(h) && !events.some(([a, b]) => h >= a && h < b))
            return (
              <div className="rr" key={room}>
                <div className="rn"><b>{room}</b><span>{seats}</span></div>
                <div className="rl">
                  {free.map((h) => <button className="fr" type="button" key={h} data-h={h} style={{ '--at': h, '--len': 1 }} aria-label={`Book ${room} at ${h}:00`} onClick={() => book([...mine, [room, h]])} />)}
                  {events.map(([a, b, name, k]) => <div className="ev" key={name} data-k={k} data-to={b} style={{ '--at': a, '--len': b - a }}><span>{name}</span></div>)}
                  {own.map((h) => <div className="ev" key={'me' + h} data-k="b" data-new="" style={{ '--at': h, '--len': 1 }}><span>You</span></div>)}
                </div>
              </div>
            )
          })}
          <div className="nw" aria-hidden="true"><i /></div>
        </div>
      </Tile>
      <Tile className="run-tile"><RunSheet /></Tile>
    </Screens>
  )
}
