import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { Frame, Top } from './Phone.jsx'
import { useQueue } from '../store.js'
import { t } from '../copy.js'

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
const CHECKS = [
  ['Ticket QR validated', 'Scanned at the bay by Rina A.'],
  ['Payment held · Rp 98.680 · GoPay'],
  ['Cable connected · CCS2'],
  ['Target 40 kWh · est. done 14:29'],
]
const since = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
// a step of the design system's checklist: done, the one happening now, or still to come
const Step = ({ s, children }) => <li data-s={s}><span aria-hidden="true">{s === 'ok' && <Icon n="check" />}</span><div>{children}</div></li>

// Attendant mode, as the design system draws it: the driver's phone waits for staff while the Station App panel holds
// "Start session" until all four checks pass. Pressing it switches the phone to step 5; 5 s later the next request
// arrives and its checks pass one a second (all at once under reduced motion). Only that press moves anything.
export default function Modes() {
  const { sec } = useQueue()
  const now = useRef(sec)
  now.current = sec
  const [p, set] = useState({ on: false, k: 4, from: sec - 24 }) // at rest: all four passed, waiting 0:24
  useEffect(() => {
    if (p.on) {
      const id = setTimeout(() => set({ on: false, k: reduced() ? 4 : 0, from: now.current }), 5000)
      return () => clearTimeout(id)
    }
    if (p.k < 4) {
      const id = setTimeout(() => set((q) => ({ ...q, k: q.k + 1 })), 1000)
      return () => clearTimeout(id)
    }
  }, [p])
  const ready = !p.on && p.k === 4
  return (
    <div className="modes-pair" data-on={p.on || undefined}>
      <div className="modes-phone">
        {p.on ? (
          <Frame at="14:07" label={t.modes.phone(true)}>
            <Top>Charger 03</Top>
            <p className="q-ttl">Connecting to your car</p>
            <ul className="q-chk">
              <Step s="ok"><span className="q-num">Payment held · Rp 98.680</span></Step>
              <Step s="ok">Cable connected</Step>
              <Step s="now">Talking to your car<small>Usually 10–30 seconds</small></Step>
              <Step s="up">Port locks, power flows</Step>
            </ul>
            <p className="q-warn"><Icon n="alert" />Don't unplug. You'll hear a click when the port locks.</p>
          </Frame>
        ) : (
          <Frame at="14:07" label={t.modes.phone(false)}>
            <Top>Charger 03</Top>
            <span className="q-mode-b q-mode-b--c"><Icon n="user-check" />Staffed station</span>
            <p className="q-ttl">Waiting for staff to start</p>
            <div className="q-staff"><span><Icon n="user-check" /></span><div><b>Station staff have your request</b><small>Usually under 1 minute</small></div></div>
            <ul className="q-chk">
              <Step s="ok"><span className="q-num">Payment held · Rp 98.680</span></Step>
              <Step s="ok">Cable connected</Step>
              <Step s="now">Staff start your session</Step>
              <Step s="up">Port locks, power flows</Step>
            </ul>
            <p className="q-warn"><Icon n="alert" />Stay near your car and keep the cable plugged in.</p>
            <div className="q-cta q-cta--s"><Icon n="bell" />Call staff</div>
          </Frame>
        )}
      </div>
      <div className="ui ui-evq q q-sap" role="group" aria-label={t.modes.panel(p.on, p.k)}>
        <div className="q-sap__top" lang={t.mock}><b>Charger 03 · ready to start</b><span className="q-mode-b"><Icon n="user-check" />Attendant mode</span></div>
        <div className="q-sap__body" lang={t.mock}>
          <div className="q-sap__cust">
            <b className="q-num">A-018</b>
            <div><span className="q-plate q-num">B 7781 PQR</span><small className="q-num">Requested 14:07 · waiting {since(Math.max(0, sec - p.from))}</small></div>
          </div>
          <ul className="q-chk">
            {CHECKS.map(([line, sub], i) => (
              <Step key={line} s={p.on || i < p.k ? 'ok' : i === p.k ? 'now' : 'up'}>{line}{sub && <small>{sub}</small>}</Step>
            ))}
          </ul>
          <div className="q-sap__act">
            <button className="q-btn q-btn--p" type="button" disabled={!ready} onClick={() => set((q) => ({ ...q, on: true }))}><Icon n="play" />Start session</button>
            <button className="q-btn q-btn--s" type="button" disabled>Ask to replug</button>
          </div>
        </div>
      </div>
    </div>
  )
}
