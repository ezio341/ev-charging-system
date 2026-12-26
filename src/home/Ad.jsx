import { useEffect, useState } from 'react'
import Icon from '../ui/Icon.jsx'
import { board } from './art.js'
import { Hd, Screens, Tile, still } from './ui.jsx'
import { t } from './copy.js'

const PLAYS = [['Batik Expo', 'Sentra Space'], ['Kopi Pagi', 'Tenant, L1-07'], ['Charge while you shop', 'Sentra Volt'], ['Gadget Hub', 'Tenant, L1-12']]
const SCREENS = [
  ['Atrium LED', '6 × 3 m', '111110', '41k'],
  ['Facade LED', '12 × 6 m', '111111', '68k'],
  ['Lift lobby, 8 screens', '55 in', '110100', '22k'],
  ['Car park totems, 4', '75 in', '111000', '9k'],
  ['Food court, 6 screens', '65 in', '111100', '27k'],
]
const PROOF = [78, 82, 80, 83, 76, 82, 83, 80, 37, 75, 82, 83]

// the Atrium LED: its four spots in turn. The drawing is the card's; which spot shows is an attribute (home.css).
export const Board = ({ on }) => <svg className="s-art board" viewBox="0 0 412 310" data-on={on} aria-hidden="true" dangerouslySetInnerHTML={{ __html: board }} />

export default function Ad() {
  const [on, next] = useState(0)
  const [run, setRun] = useState(() => !still())
  const [loops, sell] = useState(SCREENS.map((s) => [...s[2]].map(Number)))
  useEffect(() => {
    if (!run) return
    const id = setInterval(() => next((i) => (i + 1) % PLAYS.length), 5000)
    return () => clearInterval(id)
  }, [run])
  const all = loops.flat(), sold = all.filter(Boolean).length
  return (
    <Screens p="ad" className="scr--ad" label={t.ad.label}>
      <Tile className="board-tile">
        <Board on={on} />
        <div className="now-on">
          <span className="s-muted s-sm">Playing on Atrium LED</span>
          <b>{PLAYS[on][0]}</b><span className="s-muted s-sm">{PLAYS[on][1]}</span>
        <button className="q-pause" type="button" aria-pressed={!run} onClick={() => setRun(!run)} lang={document.documentElement.lang}><Icon n={run ? 'pause' : 'play'} />{run ? t.ad.pause : t.ad.run}</button>
        </div>
      </Tile>
      <Tile className="inv-tile">
        <Hd h="Media inventory"><span className="s-muted s-sm" aria-live="polite"><b className="q-num s-acc">{sold} of {all.length}</b> slots sold</span></Hd>
        <div className="iv">
          <div className="iv__r iv__h" aria-hidden="true"><span>Screen</span><span>Loop of six 10 s slots</span><span>Views/day</span></div>
          {SCREENS.map(([name, size, , views], r) => (
            <div className="iv__r" key={name}>
              <div><b>{name}</b><span className="s-muted s-sm">{size}</span></div>
              <div className="lp">
                {loops[r].map((f, i) => (
                  <button type="button" key={i} data-sold={f || undefined} data-now={i === on || undefined} aria-label={`${name}, slot ${i + 1}, ${f ? 'sold' : 'open'}${i === on ? ', playing now' : ''}`}
                    onClick={() => sell(loops.map((l, a) => (a === r ? l.map((x, b) => (b === i ? 1 - x : x)) : l)))} />
                ))}
              </div>
              <b className="q-num iv__v">{views}</b>
            </div>
          ))}
        </div>
      </Tile>
      <Tile className="proof-tile">
        <Hd h="Proof of play"><span className="s-muted s-sm">Last 12 hours</span></Hd>
        <div className="pp" role="img" aria-label="Plays delivered by hour, one dip to 72% at 13:00">{PROOF.map((v, i) => <i key={i} data-low={v < 50 || undefined} style={{ '--v': v / 83 }} />)}</div>
        <div className="s-kv s-sm"><span><b className="s-bad">72% at 13:00:</b> lift lobby 3 dark</span><b className="s-acc">Sent to Estate</b></div>
      </Tile>
    </Screens>
  )
}
