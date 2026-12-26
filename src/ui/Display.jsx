import Icon from './Icon.jsx'
import Logo from './Logo.jsx'
import { Roll, useFlip } from './motion.jsx'
import { time, upNext, useQueue } from '../store.js'
import { t } from '../copy.js'

const TILE = {
  charging: ['Charging', 'bolt'], available: ['Free', 'check-circle'], failed: ['Service', 'wrench'],
}

// The Queue Display: built on a 1920 x 1080 canvas in signage sizes and drawn at the frame's width (every
// length is a share of the canvas, so the picture is the same at any size). Always dark.
export default function Display() {
  const s = useQueue()
  const rows = useFlip(s.queue)
  const next = upNext(s).slice(0, 3)
  return (
    <div className="ui ui-evq q q-display" data-theme="dark" role="img" data-live={s.live || undefined}
      aria-label={t.display.label(s.serving.n, s.serving.charger)}>
      <div className="q-display__canvas" lang={t.mock}>
        <header className="q-d__head">
          <Logo n="volt" />
          <b>SPKLU Sagara</b>
          <span>6 chargers · DC 120 kW & AC 22 kW</span>
          <time className="q-num">{time(s.clock)}</time>
        </header>
        <div className="q-d__now">
          <span className="q-d__label">Now serving</span>
          <b className="q-d__hero q-num"><Roll>{s.serving.n}</Roll></b>
          <p className="q-d__go">Go to <i className="q-num"><Roll>{`Charger ${s.serving.charger}`}</Roll></i></p>
        </div>
        <div className="q-d__next">
          <span className="q-d__label">Up next</span>
          <div className="q-d__rows" ref={rows}>
          {next.map((t) => (
            <div className="q-d__row" key={t.n} data-flip={t.n}>
              <b className="q-num">{t.n}</b>
              <span className="q-num">{t.eta ? '~' + t.eta + ' min' : 'Charger ' + t.charger}</span>
            </div>
          ))}
          </div>
        </div>
        <div className="q-d__tiles">
          {s.chargers.map((c) => {
            const [word, icon] = TILE[c.status] || [c.n, 'user-check']
            return (
              <div className="q-d__tile" key={c.id} data-status={c.status}>
                <b className="q-num">{c.id}</b>
                <span><Icon n={icon} />{word}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
