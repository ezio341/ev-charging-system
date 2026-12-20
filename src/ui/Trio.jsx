import Icon, { Badge } from './Icon.jsx'
import { Roll, useFlip } from './motion.jsx'
import { actions, time, useQueue } from '../store.js'

// The same ticket on all three screens at once: press the Station App's own "Call next" and the
// display and the driver's phone change with it.
export default function Trio() {
  const s = useQueue()
  const { n, charger } = s.serving
  const rows = useFlip(s.queue)
  return (
    <div className="grid q-trio" data-live={s.live || undefined}>
      <div className="ui ui-evq q q-piece span-4" role="group" aria-label="Station App queue">
        <div className="q-pane__head">
          <div><p className="q-h">Queue</p><p className="q-sub">EVQ Station · <span className="q-num">{s.queue.length}</span> in queue</p></div>
          <button className="q-btn q-btn--p" type="button" onClick={actions.callNext}><Icon n="bell" />Call next</button>
        </div>
        <ul className="q-rows" ref={rows}>
          {s.queue.slice(0, 3).map((t) => (
            <li className="q-row" key={t.n} data-flip={t.n} data-status={t.status}>
              <b className="q-row__n q-num">{t.n}</b>
              <span className="q-row__who"><span className="q-plate q-num">{t.plate}</span></span>
              <Badge>{t.status}</Badge>
            </li>
          ))}
        </ul>
      </div>
      <div className="ui ui-evq q q-piece q-piece--display span-4" data-theme="dark" role="img" aria-label={`Queue Display: now serving ${n}, go to Charger ${charger}`}>
        <p className="q-piece__top"><span>SPKLU Senayan</span><time className="q-num">{time(s.clock)}</time></p>
        <span className="q-d__label">Now serving</span>
        <b className="q-piece__hero q-num"><Roll>{n}</Roll></b>
        <p className="q-piece__go">Go to <i className="q-num"><Roll>{`Charger ${charger}`}</Roll></i></p>
      </div>
      <div className="ui ui-evq q q-piece q-piece--phone span-4" role="img" aria-label={`Mobile App notification: ${n}, it's your turn, go to Charger ${charger}`}>
        <p className="q-piece__top"><span><span className="q-app__mark" aria-hidden="true"><Icon n="bolt" /></span>EVQ</span><span>now</span></p>
        <b className="q-piece__title"><span className="q-num"><Roll>{n}</Roll></span> · It's your turn</b>
        <p className="q-piece__body">Go to <b className="q-num"><Roll>{`Charger ${charger}`}</Roll></b>. We'll hold it for you for 5 minutes.</p>
        <p className="q-piece__hold"><Icon n="clock" /><span className="q-num">05:00</span><span>Navigate</span></p>
      </div>
    </div>
  )
}
