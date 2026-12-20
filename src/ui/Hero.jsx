import Icon from './Icon.jsx'
import { ChargeScene } from './Scene.jsx'
import { StationApp } from './Station.jsx'
import { actions, useQueue } from '../store.js'

// The hero's lit frame (hero--collage): the live Station App cut by the frame's right and bottom edges, and one
// small card, a car charging, whose readouts arrive again each time the queue calls a driver (a real event, so
// the card is still whenever the queue is). One control pauses the queue, and with it everything in the frame.
export default function HeroArt() {
  const s = useQueue()
  return (
    <div className="hero__art span-6 start-7" data-run={s.auto || undefined} data-live={s.live || undefined}>
      <div className="ly-piece ly-piece--main" role="img"
        aria-label={`The EVQ Station App at SPKLU Senayan, live: ${s.serving.n} called to Charger ${s.serving.charger}, ${s.queue.length} in queue`}>
        <div inert><StationApp /></div>
      </div>
      <div className="ly-piece ly-piece--note q hero-card" aria-hidden="true">
        <div className="hero-card__scene"><ChargeScene n={s.serving.n} /></div>
      </div>
      <button className="q-pause" type="button" aria-pressed={!s.auto} onClick={() => actions.setAuto(!s.auto)}>
        <Icon n={s.auto ? 'pause' : 'play'} />{s.auto ? 'Pause the queue' : 'Run the queue'}
      </button>
    </div>
  )
}
