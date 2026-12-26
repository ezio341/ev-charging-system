import Icon, { Badge } from './Icon.jsx'
import { NozzleCall } from './Station.jsx'
import { Roll, useFlip } from './motion.jsx'
import { actions, time, useQueue } from '../store.js'
import { t } from '../copy.js'

// The same ticket on all three screens at once: a call (the section's button, or the Station App's own "Call next" in
// Attendant mode) changes the display and the driver's phone with it.
export default function Trio() {
  const s = useQueue()
  const { n, charger } = s.serving
  const rows = useFlip(s.queue)
  return (
    <div className="grid q-trio" data-live={s.live || undefined}>
      <div className="ui ui-evq q q-piece span-4" role="group" aria-label={t.sync.trioQueue}>
        <div className="q-pane__head" lang={t.mock}>
          <div><p className="q-h">Queue</p><p className="q-sub">SPKLU Sagara · <span className="q-num">{s.queue.length}</span> in queue</p></div>
          {s.attendant ? <button className="q-btn q-btn--p" type="button" onClick={actions.callNext}><Icon n="bell" />Call next</button> : <NozzleCall />}
        </div>
        <ul className="q-rows" ref={rows} lang={t.mock}>
          {s.queue.slice(0, 3).map((t) => (
            <li className="q-row" key={t.n} data-flip={t.n} data-status={t.status}>
              <b className="q-row__n q-num">{t.n}</b>
              <span className="q-row__who"><span className="q-plate q-num">{t.plate}</span></span>
              <Badge>{t.status}</Badge>
            </li>
          ))}
        </ul>
      </div>
      <div className="ui ui-evq q q-piece q-piece--display span-4" data-theme="dark" role="img" aria-label={t.sync.trioDisplay(n, charger)}>
        <p className="q-piece__top" lang={t.mock}><span>SPKLU Sagara</span><time className="q-num">{time(s.clock)}</time></p>
        <span className="q-d__label" lang={t.mock}>Now serving</span>
        <b className="q-piece__hero q-num" lang={t.mock}><Roll>{n}</Roll></b>
        <p className="q-piece__go" lang={t.mock}>Go to <i className="q-num"><Roll>{`Charger ${charger}`}</Roll></i></p>
      </div>
      <div className="ui ui-evq q q-piece q-piece--phone span-4" role="img" aria-label={t.sync.trioPhone(n, charger)}>
        <p className="q-piece__top" lang={t.mock}><span><span className="q-app__mark" aria-hidden="true"><Icon n="bolt" /></span>Sentra Volt</span><span>now</span></p>
        <b className="q-piece__title" lang={t.mock}><span className="q-num"><Roll>{n}</Roll></span> · It's your turn</b>
        <p className="q-piece__body" lang={t.mock}>Go to <b className="q-num"><Roll>{`Charger ${charger}`}</Roll></b>. We'll hold it for you for 5 minutes.</p>
        <p className="q-piece__hold" lang={t.mock}><Icon n="clock" /><span className="q-num">05:00</span><span>Navigate</span></p>
      </div>
    </div>
  )
}
