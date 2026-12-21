import Icon, { Badge } from './Icon.jsx'
import { hold, session, useQueue } from '../store.js'
import { t } from '../copy.js'

// One driver's session, as the design system tells it: A-018, B 7781 PQR, Charger 03, SPKLU Senayan.
export function Frame({ at, label, children }) {
  return (
    <div className="ui ui-evq q q-phone" role="img" aria-label={label}>
      <div className="q-scr" lang={t.mock}>
        <div className="q-sb"><span className="q-num">{at}</span><span aria-hidden="true">● ● ▮</span></div>
        {children}
      </div>
    </div>
  )
}
export const Top = ({ children }) => (
  <div className="q-ph-top"><span><Icon n="chevron-left" /></span><b>{children}</b><span><Icon n="more" /></span></div>
)
const Stat = ({ k, v, unit }) => <div className="q-stat"><span>{k}</span><b className="q-num">{v}{unit && <small>{unit}</small>}</b></div>
export const Cta = ({ icon, children }) => <div className="q-cta">{icon && <Icon n={icon} />}{children}</div>

// the hold counts down every second, as on the design system's own screen
function Turn() {
  const left = hold(useQueue(), 192)
  return (
    <Frame at="14:05" label={t.phone.turn}>
      <Top>Your ticket</Top>
      <div className="q-ticket">
        <span>A-018 · It's your turn</span>
        <b className="q-num">Charger 03</b>
        <p>Held for you. Plug in within</p>
        <strong className="q-num">{left}</strong>
      </div>
      <ul className="q-checks">
        <li><Icon n="check" />Park close to the post</li>
        <li><Icon n="check" />Shift to P, switch off</li>
        <li><Icon n="check" />Unlock the charging port flap</li>
      </ul>
      <Cta icon="check-circle">I'm parked</Cta>
    </Frame>
  )
}

// battery %, energy, cost and the ring advance every 2 s from the store's one clock
function Charge() {
  const c = session(useQueue())
  return (
    <Frame at="14:20" label={t.phone.charge}>
      <Top>Charger 03</Top>
      <div className="q-ring">
        <svg viewBox="0 0 196 196" aria-hidden="true"><circle className="q-ring__t" cx="98" cy="98" r="84" /><path className="q-ring__p" d="M98 14 A84 84 0 1 1 98 182 A84 84 0 1 1 98 14" strokeDasharray="527.8" strokeDashoffset={(527.8 * (1 - c.pct / 100)).toFixed(1)} /></svg>
        <div className="q-ring__c"><b className="q-num">{c.pct}<small>%</small></b><span><Icon n="bolt" />Charging · 108 kW</span></div>
      </div>
      <div className="q-stats">
        <Stat k="Energy" v={c.kwh} unit="/ 40 kWh" />
        <Stat k="Time left" v={'~' + c.left} unit="min" />
        <Stat k="Done at" v="~14:29" />
        <Stat k="Cost so far" v={c.cost} />
      </div>
      <Cta icon="stop">Stop charging</Cta>
    </Frame>
  )
}

export const screens = {
  join: (
    <Frame at="14:02" label={t.phone.join}>
      <Top>SPKLU Senayan</Top>
      <p className="q-ph-meta"><Icon n="pin" />1.2 km · Open 24 h<Badge>Available</Badge></p>
      <div className="q-stats">
        <Stat k="In queue" v="7" />
        <Stat k="Est. wait" v="14" unit="min" />
        <Stat k="Price per kWh" v="Rp 2.467" />
        <Stat k="DC fast" v="120" unit="kW" />
      </div>
      <div className="q-list">
        <p><b>CCS2 · DC</b><span className="q-num">120 kW · 4 units</span></p>
        <p><b>Type 2 · AC</b><span className="q-num">22 kW · 2 units</span></p>
      </div>
      <Cta icon="users">Join queue · ~14 min</Cta>
    </Frame>
  ),
  turn: <Turn />,
  charge: <Charge />,
  receipt: (
    <Frame at="14:31" label={t.phone.receipt}>
      <Top>Receipt</Top>
      <div className="q-ticket q-ticket--paid">
        <span>A-018 · You paid</span>
        <b className="q-num">Rp 95.226</b>
        <p><Badge>Completed</Badge></p>
      </div>
      <div className="q-list">
        <p><b>Time</b><span className="q-num">14:07–14:29 · 22 min</span></p>
        <p><b>Energy</b><span className="q-num">38.6 kWh</span></p>
        <p><b>Held</b><span className="q-num">Rp 98.680</span></p>
        <p><b>Refunded to GoPay</b><span className="q-num">Rp 3.454</span></p>
      </div>
      <Cta>Done</Cta>
    </Frame>
  ),
}
