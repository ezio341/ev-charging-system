import Icon from './Icon.jsx'
import { ChargeScene } from './Scene.jsx'
import { StationApp } from './Station.jsx'
import { actions, useQueue } from '../store.js'
import { t } from '../copy.js'

// The hero's lit frame (hero--collage): the live Station App cut by the frame's right and bottom edges, and one
// small card, a car charging, whose readouts arrive again each time the queue calls a driver (a real event, so
// the card is still whenever the queue is). One control pauses the queue, and with it everything in the frame.
export default function HeroArt() {
  const s = useQueue()
  return (
    <div className="hero__art span-6 start-7" data-run={s.running || undefined} data-live={s.live || undefined}>
      <div className="ly-piece ly-piece--main" role="img"
        aria-label={t.hero.art(s.serving.n, s.serving.charger, s.queue.length, s.attendant)}>
        <div inert lang={t.mock}><StationApp /></div>
      </div>
      <div className="ly-piece ly-piece--note q hero-card" aria-hidden="true">
        <div className="hero-card__scene"><ChargeScene n={s.serving.n} /></div>
      </div>
      <button className="q-pause" type="button" aria-pressed={!s.running} onClick={() => actions.setRunning(!s.running)}>
        <Icon n={s.running ? 'pause' : 'play'} />{s.running ? t.hero.pause : t.hero.run}
      </button>
    </div>
  )
}
