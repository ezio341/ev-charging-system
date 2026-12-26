import { useState } from 'react'
import { Bd, Dot, Hd, Screens, Tile } from './ui.jsx'
import { t } from './copy.js'

const S = [['rent', 'Rent', [1690, 1720, 1735, 1760, 1790, 1840]], ['space', 'Space', [142, 188, 160, 205, 176, 214]], ['ad', 'Ad', [210, 224, 240, 262, 290, 328]], ['dine', 'Dine', [498, 522, 510, 540, 566, 612]], ['volt', 'Volt', [41, 52, 60, 71, 84, 96]]]
const M = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const money = (v) => (v >= 1000 ? [(v / 1000).toFixed(2), 'billion'] : [v, 'million'])

// the insight: one sentence, its evidence, how it was worked out, one action (also the event's last chapter)
export function Insight({ children }) {
  return (
    <>
      <div className="ins-a"><Hd h="What changed"><Bd tone="acc" i="trend">AI insight</Bd></Hd><p className="ins">Dine earns <b>31% more</b> on days when Hall A has an event.</p>{children}</div>
      <div className="ins-b">
        <div className="s-kv s-sm"><span>Event days, 9 in December</span><b>Rp 27.8 m a day</b></div><div className="s-bar"><i style={{ '--v': 0.92 }} /></div>
        <div className="s-kv s-sm"><span>Other days, 17</span><b>Rp 21.3 m a day</b></div><div className="s-bar" data-low=""><i style={{ '--v': 0.7 }} /></div>
        <p className="s-sm s-muted">Based on 26 days from Space bookings and Dine orders. Walk-ins were flat, so events are the likely cause.</p>
      </div>
    </>
  )
}

export default function Bi() {
  const [off, setOff] = useState([])
  const [sel, pick] = useState(5)
  const [sent, send] = useState(false)
  const on = S.filter((s) => !off.includes(s[0]))
  const total = M.map((_, i) => on.reduce((a, s) => a + s[2][i], 0))
  const top = Math.max(...total)
  const [big, unit] = money(total[sel])
  const change = sel ? (total[sel] / total[sel - 1] - 1) * 100 : null
  const flip = (k) => setOff(off.includes(k) ? off.filter((x) => x !== k) : on.length === 1 ? off : [...off, k])
  return (
    <Screens p="bi" className="scr--bi" label={t.bi.label}>
      <Tile className="rev-tile">
        <div className="s-hd rev-hd"><p className="s-t">Revenue by product</p><span className="s-muted s-sm">Plaza Sagara, Rp million</span>
          <div className="sg2" role="group" aria-label="Show">{S.map(([k, n]) => <button type="button" key={k} aria-pressed={!off.includes(k)} onClick={() => flip(k)}><Dot p={k} />{n}</button>)}</div>
        </div>
        <div className="rvh"><div className="s-big">Rp {big}<small>{unit}</small></div><span className="s-muted q-num">{M[sel]}{sel === 5 ? ' to date' : ''}{change === null ? '' : `, ${change >= 0 ? '+' : ''}${change.toFixed(1)}% on ${M[sel - 1]}`}</span></div>
        <div className="rv">
          {M.map((m, i) => (
            <button type="button" className="rv__c" key={m} aria-pressed={i === sel} aria-label={`${m}: Rp ${total[i].toLocaleString('en')} million`} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}>
              <span className="rv__s" style={{ '--v': total[i] / top }}><span className="rv__t q-num">{total[i].toLocaleString('en')}</span>{[...on].reverse().map((s) => <i key={s[0]} style={{ '--c': `var(--q-${s[0]})`, flexGrow: s[2][i] }} />)}</span>
              <span className="rv__m">{m}</span>
            </button>
          ))}
        </div>
      </Tile>
      <Tile className="ins-tile">
        <Insight><button className="s-btn" type="button" disabled={sent} onClick={() => send(true)}>{sent ? 'Shift plan sent to Dine' : 'Plan staff for 6 event days'}</button></Insight>
      </Tile>
    </Screens>
  )
}
