import Display from '../ui/Display.jsx'
import Icon from '../ui/Icon.jsx'
import { StationApp } from '../ui/Station.jsx'
import { actions, useQueue } from '../store.js'
import { t } from './copy.js'

// the Volt page's own screens on the one store: a call on the Station App changes the Queue Display beside it
export default function Volt() {
  const { running } = useQueue()
  return (
    <div className="scr scr--volt" data-sentra="volt" data-visual>
      <div className="q q-crop"><StationApp /></div>
      <div className="volt-side panel">
        <Display />
        <div className="btn-row">
          <button className="btn btn--primary" type="button" onClick={actions.callNext}>{t.volt.call}</button>
          <button className="q-pause" type="button" aria-pressed={!running} onClick={() => actions.setRunning(!running)}>
            <Icon n={running ? 'pause' : 'play'} />{running ? t.volt.pause : t.volt.run}
          </button>
        </div>
      </div>
    </div>
  )
}
