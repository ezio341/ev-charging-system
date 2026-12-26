import { useState } from 'react'
import Icon from '../ui/Icon.jsx'
import { Bd, Dot, Hd, Screens, Tile } from './ui.jsx'
import { t } from './copy.js'

const FLOW = [['Request', 'Estate', 'doc'], ['Approval', 'You', 'check'], ['Order', 'Vendor', 'box'], ['Receipt', 'Warehouse', 'store'], ['Invoice', 'Vendor', 'bill'], ['Payment', 'Bank', 'card']]
const LINES = [['Lift door sensor, 2 units', '7.600.000'], ['Hoist cable inspection', '4.200.000'], ['Emergency call-out', '1.850.000'], ['VAT 11%', '1.501.500']]
export const JOURNAL = [
  ['dine', 'Dine', 'Table and delivery sales', '4-1100 F&B revenue', 'Rp 21.168.000'],
  ['volt', 'Volt', 'EV sessions, 47', '4-1300 Charging revenue', 'Rp 4.476.122'],
  ['rent', 'Rent', 'Kopi Pagi, revenue share', '4-1200 Rental income', 'Rp 5.680.000'],
  ['ad', 'Ad', 'Batik Expo sponsorship', '2-2100 Deferred income', 'Rp 120.000.000'],
  ['space', 'Space', 'Melati, 2 h', '4-1400 Venue income', 'Rp 500.000'],
]
export const Entry = ({ e: [p, name, what, account, amount] }) => <li><span className="jr__p"><Dot p={p} /><b>{name}</b></span><span className="jr__w">{what}<small className="q-num">{account}</small></span><b className="q-num">{amount}</b></li>

export default function Core() {
  const [ok, approve] = useState(false)
  const [asked, ask] = useState(false)
  const at = ok ? 2 : 1
  return (
    <Screens p="core" className="scr--core" label={t.core.label}>
      <Tile className="flow-tile">
        <Hd h="Purchase PO-1184"><span className="s-muted s-sm">Raised from Estate work order WO-2217</span></Hd>
        <ol className="fw">{FLOW.map(([n, who, icon], i) => <li key={n} data-s={i < at ? 'd' : i === at ? 'n' : undefined} aria-current={i === at ? 'step' : undefined}><span className="fi"><Icon n={icon} /></span><b>{n}</b><span>{who}</span></li>)}</ol>
        <div className="s-kv flow-foot" aria-live="polite"><span>{ok ? 'Order sent to the vendor. Estate can see it on WO-2217' : 'Waiting for your approval since 14:02'}</span><b>Expected on site 28 Dec</b></div>
      </Tile>
      <Tile className="doc-tile">
        <Hd h="Approve purchase">{ok ? <Bd tone="ok" i="check-circle">Approved</Bd> : <Bd tone="warn" i="clock">Needs you</Bd>}</Hd>
        <div className="doc">
          <div className="s-kv"><b>PT Lift Prima Karya</b><b className="q-num">PO-1184</b></div>
          {LINES.map(([n, v]) => <div className="s-kv doc__l" key={n}><span>{n}</span><b>{v}</b></div>)}
          <div className="s-kv doc__l doc__t"><b>Total</b><b>Rp 15.151.500</b></div>
          <div className="stm" data-on={ok || undefined} aria-hidden="true">Approved</div>
        </div>
        <ul className="cks"><li><Icon n="check-circle" />Within the lift maintenance budget, 62% used</li><li><Icon n="check-circle" />Lowest of 3 quotes by Rp 1.100.000</li></ul>
        <div className="s-row"><button className="s-btn" type="button" disabled={ok} onClick={() => approve(true)}>{ok ? 'Approved' : 'Approve'}</button><button className="s-btn sec" type="button" disabled={ok || asked} onClick={() => ask(true)}>{asked ? 'Question sent' : 'Ask a question'}</button></div>
      </Tile>
      <Tile className="jr-tile">
        <div className="s-hd"><p className="s-t">Journal, posted by the products</p><Bd tone="ok" i="link">No manual entry</Bd></div>
        <ul className="jr">{JOURNAL.map((e) => <Entry key={e[0]} e={e} />)}</ul>
      </Tile>
    </Screens>
  )
}
