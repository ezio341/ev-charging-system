import { useEffect, useState } from 'react'
import Icon from '../ui/Icon.jsx'
import Logo from '../ui/Logo.jsx'
import { Dot, still } from './ui.jsx'
import { t } from './copy.js'

const SENDS = [
  ['dine', 'Dine', 'Food and beverage', ['POS and ordering', 'Reservation', 'Catering and delivery', 'Menu management'], 'orders, covers, stock used'],
  ['rent', 'Rent', 'Tenant and lease', ['Tenant management', 'Contract and billing', 'Revenue sharing', 'Occupancy analytics'], 'invoices, contracts, occupancy'],
  ['volt', 'Volt', 'EV charging', ['Charging monitoring', 'Transactions and billing', 'Membership and fleet', 'Station management'], 'sessions, kWh, payments'],
  ['space', 'Space', 'Event and space', ['Booking and scheduling', 'Event management', 'Meeting room', 'Community space'], 'bookings, attendance, deposits'],
  ['ad', 'Ad', 'Advertising', ['Media inventory', 'Campaign management', 'Sponsorship', 'Digital signage'], 'plays, campaigns, sponsor income'],
  ['estate', 'Estate', 'Property and facility', ['Asset management', 'Maintenance', 'Utilities and SLA', 'Facility operations'], 'work orders, energy, asset health'],
]
const READS = [
  ['bi', 'BI', 'Business intelligence and decision support', 'Analytics dashboard, KPI, forecasting, AI insight'],
  ['core', 'Core', 'Enterprise resource planning', 'Finance, procurement, asset management'],
]
export const LAYER = [['api', 'API'], ['db', 'Database'], ['card', 'Payment gateway'], ['users', 'CRM'], ['wifi', 'IoT'], ['link', 'External systems']]
const See = ({ p, n }) => <a className="pm__see" href={'#' + p} lang={document.documentElement.lang}>{t.map.see(n)}</a>

// The client's chart: BI and Core on top, the layer in the middle, six products under it. It steps through the products
// every 3.2 s until someone picks one (the pick stops it for good); under reduced motion it rests on the first.
export default function ProductMap() {
  const [at, go] = useState(0)
  const [auto, setAuto] = useState(() => !still())
  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => { if (!document.hidden) go((i) => (i + 1) % SENDS.length) }, 3200)
    return () => clearInterval(id)
  }, [auto])
  const [p, name, , , list] = SENDS[at]
  return (
    <div className="ui ui-evq q s-root mp" data-visual role="group" aria-label={t.map.label} lang={t.mock}>
      <div className="tp">
        {READS.map(([k, n, what, does]) => (
          <div className="tb2" key={k}><Logo n={k} h={34} /><div><b>{what}</b><span>{does}</span></div><See p={k} n={n} /><svg className="up" viewBox="0 0 12 30" aria-hidden="true"><path d="M6 30V4M1 9l5-5 5 5" /></svg></div>
        ))}
      </div>
      <div className="ly"><b>Data and integration layer</b>{LAYER.map(([i, n]) => <span key={n}><Icon n={i} />{n}</span>)}</div>
      <div className="pms">
        {SENDS.map(([k, n, what, does], i) => (
          <div className="pm" key={k} data-on={i === at || undefined} style={{ '--ct': `var(--q-${k}-text)`, '--cs': `var(--q-${k}-soft)` }}>
            <svg className="fl2" viewBox="0 0 6 34" aria-hidden="true"><path d="M3 34V2" /></svg>
            <button type="button" aria-pressed={i === at} onClick={() => { setAuto(false); go(i) }}>
              <Logo n={k} h={28} /><span className="pk">{what}</span>
              <ul>{does.map((d) => <li key={d}><Icon n="check" />{d}</li>)}</ul>
            </button>
            <See p={k} n={n} />
          </div>
        ))}
      </div>
      <p className="msg" aria-live={auto ? 'off' : 'polite'}><Dot p={p} /><span><b>{name} sends</b> {list} up to the data layer. BI reads it for analytics, Core posts it to the books.</span></p>
    </div>
  )
}
