import Icon, { Badge } from './Icon.jsx'
import { useFlip } from './motion.jsx'
import { actions, hold, time, useQueue, waiting } from '../store.js'
import { t } from '../copy.js'

// a setting that is on, drawn read-only (self-service: the design system's settings row)
export const NozzleCall = () => <p className="q-setting"><i aria-hidden="true" />Call the next driver when the nozzle is returned</p>

// Staff actions only in Attendant mode; in self-service the same moments read as lines (README, Station modes)
function Charger({ c, clock, s }) {
  const head = (status) => (
    <div className="q-chg__head">
      <b className="q-num">{c.id}</b>
      <span>{c.spec.split(' · ')[0]}</span>
      <Badge>{status}</Badge>
    </div>
  )
  if (c.status === 'charging') {
    const left = Math.ceil((100 - c.pct) / c.rate)
    return (
      <article className="q-chg" data-status="charging">
        {head('Charging')}
        <p className="q-chg__line"><span className="q-plate q-num">{c.plate}</span><span className="q-num">{c.pct}% · done {time(clock + left)}</span></p>
        <div className="q-bar"><i style={{ transform: `scaleX(${c.pct / 100})` }} /></div>
      </article>
    )
  }
  if (c.status === 'held') {
    return (
      <article className="q-chg" data-status="held">
        {head('Available')}
        <p className="q-chg__line">Held for <b className="q-num">{c.n}</b> · notified</p>
        {s.attendant
          ? <button className="q-btn q-btn--s q-btn--sm" type="button" onClick={() => actions.validate(c.id)}><Icon n="qr" />Validate {c.n}</button>
          : <p className="q-chg__ro"><Icon n="clock" />Hold expires <span className="q-num">{hold(s, 300)}</span></p>}
      </article>
    )
  }
  if (c.status === 'assigned') {
    return (
      <article className="q-chg" data-status="assigned">
        {head('Assigned')}
        <p className="q-chg__line"><span className="q-plate q-num">{c.plate}</span><span><b className="q-num">{c.n}</b> · plugged in · payment OK</span></p>
        {s.attendant
          ? <button className="q-btn q-btn--p q-btn--sm" type="button" onClick={() => actions.start(c.id)}><Icon n="bolt" />Start session</button>
          : <p className="q-chg__ro"><Icon n="users" />Driver starts from the app</p>}
      </article>
    )
  }
  if (c.status === 'failed') {
    return (
      <article className="q-chg" data-status="failed">
        {head('Failed')}
        <p className="q-chg__line q-chg__line--danger">Connector fault since 13:52</p>
        <p className="q-chg__code">Code E-217</p>
      </article>
    )
  }
  return (
    <article className="q-chg" data-status="available">
      {head('Available')}
      <p className="q-chg__line">Nozzle back in its holster</p>
      <p className="q-chg__code">Ready for the next driver</p>
    </article>
  )
}

// The Station App, live: the operator's queue beside the charger grid, its mode in the top bar. Every button works on
// the shared queue.
export function StationApp() {
  const s = useQueue()
  const wait = waiting(s)
  const free = s.chargers.filter((c) => c.status === 'available' || c.status === 'held').length
  const charging = s.chargers.filter((c) => c.status === 'charging').length
  const rows = useFlip(s.queue)
  return (
    <div className="ui ui-evq q q-app" data-live={s.live || undefined}>
      <header className="q-app__bar" lang={t.mock}>
        <span className="q-app__brand"><span className="q-app__mark" aria-hidden="true"><Icon n="bolt" /></span>EVQ Station</span>
        <span className="q-app__site">SPKLU Senayan · <span className="q-num">{time(s.clock)}</span></span>
        <label className="q-switch q-mode" data-on={s.attendant || undefined}>
          <input type="checkbox" role="switch" checked={s.attendant} onChange={(e) => actions.setAttendant(e.target.checked)} />
          <span className="q-switch__track" aria-hidden="true" />
          Attendant mode
        </label>
      </header>
      <div className="q-app__body">
        <div className="q-pane q-pane--queue" role="group" aria-label={t.station.queue}>
          <div className="q-pane__head" lang={t.mock}>
            <div>
              <p className="q-h">Queue</p>
              <p className="q-sub"><span className="q-num">{s.queue.length}</span> in queue · next wait ~<span className="q-num">{wait[0] ? wait[0].eta : 0} min</span></p>
            </div>
            {s.attendant ? <button className="q-btn q-btn--p" type="button" onClick={actions.callNext}><Icon n="bell" />Call next</button> : <NozzleCall />}
          </div>
          <ul className="q-rows" ref={rows} lang={t.mock}>
            {s.queue.map((t) => (
              <li className="q-row" key={t.n} data-status={t.status} data-flip={t.n}>
                <b className="q-row__n q-num">{t.n}</b>
                <span className="q-row__who">
                  <span className="q-plate q-num">{t.plate}</span>
                  <span className="q-row__sub q-num">{t.charger ? 'Charger ' + t.charger : '~' + (wait.find((w) => w.n === t.n)?.eta ?? 0) + ' min'}</span>
                </span>
                <Badge>{t.status}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className="q-pane q-pane--chargers" role="group" aria-label={t.station.chargers}>
          <dl className="q-kpis" lang={t.mock}>
            <div className="q-kpi q-kpi--lead"><dt>In queue</dt><dd className="q-num">{s.queue.length}</dd></div>
            <div className="q-kpi"><dt>Free</dt><dd className="q-num">{free}<small>/ 6</small></dd></div>
            <div className="q-kpi"><dt>Charging</dt><dd className="q-num">{charging}</dd></div>
          </dl>
          <p className="q-alert" lang={t.mock}><Icon n="alert" /><span><b>Charger 05 stopped: connector fault.</b> Session for B 2201 KLM ended at 31%.</span></p>
          <div className="q-grid" lang={t.mock}>
            {s.chargers.map((c) => <Charger c={c} clock={s.clock} s={s} key={c.id + c.status} />)}
          </div>
        </div>
      </div>
    </div>
  )
}

// #station: the window in its crop frame (page.css .q-crop)
export default function Station() {
  return <div className="q q-crop fill" data-visual><StationApp /></div>
}
