import { iconPaths } from './Icon.jsx'
import { useRef, useSyncExternalStore } from 'react'
import { hold, session, upNext, useQueue } from '../store.js'
import { t } from '../copy.js'

// The design system's illustration kit: flat scenes drawn only from tokens, moving only when the station
// does (energy along the cable, cars arriving and leaving, the queue moving up). Every continuous loop sits
// in the kit's [data-m-loop], which gives it a pause button and rests it off screen and under reduced motion;
// the hero's scene is the one exception: its energy runs while the queue runs, under the hero's own pause control.

// The two symbols every scene draws from; rendered once per page.
export const SceneDefs = () => (
  <svg className="q" width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
    <symbol id="il-car" viewBox="0 0 320 130">
      <ellipse className="il-shadow" cx="164" cy="121" rx="146" ry="7" />
      <path className="il-body" d="M18 92 C18 78 26 70 44 67 L96 60 C116 42 138 32 168 32 L206 32 C230 32 248 44 266 60 L290 65 C304 68 310 76 310 86 L310 96 C310 100 307 103 303 103 L26 103 C21 103 18 100 18 96Z" />
      <path className="il-low" d="M18 88 L310 88 L310 96 C310 100 307 103 303 103 L26 103 C21 103 18 100 18 96Z" />
      <path className="il-glass" d="M108 60 C124 46 142 38 168 38 L180 38 L180 60Z" />
      <path className="il-glass" d="M188 38 L204 38 C224 38 239 46 254 60 L188 60Z" />
      <path className="il-glint" d="M122 58 L144 42 L156 42 L134 58Z" />
      <path className="il-line" d="M184 62 V94 M112 64 V94 M250 64 V92" />
      <rect className="il-head" x="290" y="70" width="18" height="5" rx="2.5" />
      <rect className="il-tail" x="18" y="72" width="10" height="5" rx="2.5" />
      <rect className="il-port" x="38" y="66" width="11" height="9" rx="2" />
      <circle className="il-arch" cx="78" cy="100" r="24" /><circle className="il-tire" cx="78" cy="100" r="20" /><circle className="il-rim" cx="78" cy="100" r="11" /><circle className="il-hub" cx="78" cy="100" r="4" />
      <circle className="il-arch" cx="254" cy="100" r="24" /><circle className="il-tire" cx="254" cy="100" r="20" /><circle className="il-rim" cx="254" cy="100" r="11" /><circle className="il-hub" cx="254" cy="100" r="4" />
    </symbol>
    <symbol id="il-charger" viewBox="-10 0 80 172">
      <rect className="il-pillar" x="0" y="0" width="60" height="160" rx="14" />
      <path className="il-pside" d="M46 1.5 H46 C53 1.5 58.5 7 58.5 14 V146 C58.5 153 53 158.5 46 158.5Z" />
      <rect className="il-screen" x="9" y="14" width="34" height="42" rx="6" />
      <path className="il-bolt" d="M28 21 L18 37 H25 L23 49 L33 33 H26Z" />
      <rect className="il-led" x="9" y="64" width="34" height="4" rx="2" />
      <rect className="il-holster" x="12" y="80" width="26" height="36" rx="8" />
      <rect className="il-base" x="-8" y="158" width="76" height="10" rx="5" />
    </symbol>
  </defs></svg>
)

// A readout: a chip on the raised surface with a dotted leader to the thing it measures. k sizes the chip and
// its type in the scene's own units, set per scene so its smallest line renders at 11px or more where it shows.
// A status chip carries its icon before the word (the design system's icon-and-word rule).
export const Chip = ({ x, y, w: least = 118, to, title, unit, sub, icon, k = 1 }) => {
  // a longer second line (the Indonesian ones) widens the chip: about 5.4 units a character at its 10.5 size, plus padding
  const w = Math.max(least, sub ? (String(sub).length * 5.4 + 24) * k : 0)
  const h = (sub ? 42 : 30) * k, p = 12 * k, ic = icon ? 21 * k : 0
  return (
    <g className="il-readout">
      <path className="il-lead" d={`M${to[0]} ${y + h} L${to[0]} ${to[1] - 4}`} /><circle className="il-pin" cx={to[0]} cy={to[1]} r="3" />
      <rect className="il-chip-sh" x={x + 2} y={y + 4} width={w} height={h} rx={11 * k} /><rect className="il-chip" x={x} y={y} width={w} height={h} rx={11 * k} />
      {icon && <svg className="il-chip-i" x={x + p} y={y + 7.5 * k} width={15 * k} height={15 * k} viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: iconPaths[icon] }} />}
      <text className="il-chip-t" x={x + p + ic} y={y + (sub ? 21 : 20) * k} style={{ fontSize: 15 * k }}>{title}{unit && <tspan className="il-chip-g"> {unit}</tspan>}</text>
      {sub && <text className="il-chip-s" x={x + p} y={y + 35 * k} style={{ fontSize: 10.5 * k }}>{sub}</text>}
    </g>
  )
}

// The hero card's scene: one car on Charger 03, energy running along the cable. It bleeds off the right edge.
const ChargeParts = () => (
  <>
    <ellipse className="il-ground" cx="250" cy="272" rx="200" ry="22" />
    <path className="il-bay" d="M150 290 L176 254 M392 290 L370 254" />
    <ellipse className="il-glow" cx="270" cy="268" rx="150" ry="12" />
    <use href="#il-charger" x="56" y="102" width="80" height="172" />
    <path className="il-cable" d="M124 206 C 132 268, 156 266, 162 222" />
    <path className="il-flow" d="M124 206 C 132 268, 156 266, 162 222" />
    <use href="#il-car" x="120" y="148" width="320" height="130" />
  </>
)
// The hero card: the same car, its three readouts on the scene (Plugged in, 108 kW, 64%), each with its leader;
// they are keyed by the ticket served, so each call re-mounts them and they arrive again (page.css).
export const ChargeScene = ({ n }) => (
  <svg className="il" viewBox="20 24 420 260" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
    <ChargeParts />
    <g key={n}>
      <g className="hc-r" style={{ '--i': 1 }}><Chip k={1.3} x={28} y={42} w={100} to={[92, 128]} title="108 kW" /></g>
      <g className="hc-r" style={{ '--i': 0 }}><Chip k={1.3} x={140} y={42} w={168} to={[160, 214]} title={t.hero.plugged} icon="plug" /></g>
      <g className="hc-r" style={{ '--i': 2 }}><Chip k={1.3} x={320} y={42} w={76} to={[340, 172]} title="64%" /></g>
    </g>
  </svg>
)

// Overview: the car charging, its battery filling toward 80% (the store's 2 s beat), a readout on the car.
export function BatteryScene() {
  const { pct } = session(useQueue())
  return (
    <div className="q il-scene il-scene--card" data-m-loop aria-hidden="true">
      <svg className="il" viewBox="20 20 420 280" preserveAspectRatio="xMinYMax meet">
        <ChargeParts />
        <g className="il-batt">
          <rect className="il-batt__t" x="226" y="26" width="190" height="12" rx="6" />
          <rect className="il-batt__p" x="226" y="26" width="190" height="12" rx="6" style={{ transform: `scaleX(${pct / 100})` }} />
          <path className="il-batt__m" d="M378 20 V44" />
        </g>
        <Chip k={1.7} x={226} y={50} w={190} to={[330, 172]} title={pct + '%'} sub={t.overview.battery} />
      </svg>
    </div>
  )
}

// Overview: an empty bay under the canopy, held for the called driver, its readout counting down from 05:00.
export function HoldScene() {
  const left = hold(useQueue(), 300)
  return (
    <div className="q il-scene il-scene--card" aria-hidden="true">
      <svg className="il" viewBox="0 0 420 280" preserveAspectRatio="xMinYMax meet">
        <rect className="il-sky" x="300" y="96" width="44" height="150" rx="3" /><rect className="il-sky2" x="350" y="70" width="34" height="176" rx="3" />
        <rect className="il-road" x="0" y="246" width="420" height="34" />
        <rect className="il-canopy" x="30" y="28" width="420" height="14" rx="7" /><rect className="il-led" x="44" y="42" width="406" height="3" rx="1.5" />
        <rect className="il-pside" x="44" y="42" width="7" height="204" />
        <use href="#il-charger" x="74" y="86" width="74" height="160" />
        <path className="il-bay" d="M166 280 L188 248 M410 280 L392 248" />
        <rect className="il-hold" x="200" y="252" width="180" height="20" rx="4" />
        <Chip k={1.7} x={200} y={84} w={190} to={[290, 252]} title={left} sub={t.operations.held} />
      </svg>
    </div>
  )
}

// Overview: Charger 02 in its fault state (its LED and screen in the danger tone), standing whole beside its alert.
export const FaultScene = () => (
  <svg className="q il il-fault" viewBox="-10 0 80 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <use href="#il-charger" x="-10" y="0" width="80" height="172" />
  </svg>
)

// The queue as cars, driven by the same store as the three screens: call the next ticket and the car at the
// charger leaves, the line moves up and a new car joins it. Cars are keyed by ticket, so each one travels.
// It holds no loop: it moves only when the queue does (no pause disc, so it fits beside the line).
export function QueueScene() {
  const s = useQueue()
  const seen = useRef({ n: s.serving.n })
  if (seen.current.n !== s.serving.n) seen.current = { n: s.serving.n, left: seen.current.n }
  const line = [s.serving.n, ...upNext(s).map((t) => t.n)].slice(0, 3)
  // sorted by ticket so the DOM order never changes: a node that is moved loses its transition
  const cars = [[seen.current.left, 'out'], ...line.map((n, i) => [n, i])].filter(([n]) => n).sort(([a], [b]) => (a < b ? -1 : 1))
  return (
    <div className="q il-scene il-scene--queue span-6 start-7" role="img"
      aria-label={t.sync.scene(s.serving.n, s.serving.charger, line.length - 1)}>
      <svg className="il" viewBox="0 -8 400 128" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
        <rect className="il-sky" x="8" y="34" width="34" height="70" rx="3" /><rect className="il-sky2" x="46" y="18" width="26" height="86" rx="3" />
        <circle className="il-tree" cx="88" cy="88" r="14" /><circle className="il-tree" cx="186" cy="92" r="10" />
        <rect className="il-road" x="0" y="104" width="400" height="16" />
        <path className="il-lane" d="M0 112 H400" />
        <rect className="il-canopy" x="214" y="18" width="104" height="10" rx="5" /><rect className="il-led" x="224" y="28" width="84" height="2" rx="1" />
        <rect className="il-pside" x="222" y="28" width="4" height="76" /><rect className="il-pside" x="306" y="28" width="4" height="76" />
        <use href="#il-charger" x="236" y="48" width="26" height="56" />
        <g className="il-plug" key={s.serving.n}>
          <path className="il-cable" d="M262 82 C 268 102, 276 100, 278 90" style={{ strokeWidth: 2.5 }} />
          <path className="il-flow" d="M262 82 C 268 102, 276 100, 278 90" style={{ strokeWidth: 1.5 }} />
        </g>
        {cars.map(([n, slot]) => <g className="il-qcar" key={n} data-slot={slot}><use href="#il-car" x="262" y="66" width="98" height="40" /></g>)}
        <Chip k={1.2} x={310} y={-6} w={88} to={[340, 74]} title={s.serving.n} />
      </svg>
    </div>
  )
}

// One session at Charger 03, one step per #journey chapter (the step is fixed per picture): the car waits at the
// edge, rolls into the held bay, charges with energy along the cable, and drives off. In the live chapters the
// step's event plays as its picture comes in (evq.css); at rest each picture shows its finished frame.
// A phone draws each step closer (its own viewBox: the car, and the charger when the step has one, whole) and its
// readout larger, so in a picture beside the phone the readout still renders at 11px or more.
const phoneQ = typeof matchMedia === 'function' ? matchMedia('(max-width: 639px)') : null
const onPhone = (f) => { phoneQ?.addEventListener('change', f); return () => phoneQ?.removeEventListener('change', f) }
const usePhone = () => useSyncExternalStore(onPhone, () => !!phoneQ?.matches, () => false)
const STEP = {
  desk: { box: '0 -52 456 216', k: 1.3, join: [14, -6, 118, [72, 78]], turn: [104, -50, 150, [178, 12]], charge: [280, -12, 152, [334, 76]], receipt: [104, -50, 146, [178, 12]] },
  phone: { k: 2.1, join: [44, -76, 182, [120, 90]], turn: [150, -76, 232, [182, 18]], charge: [214, -76, 234, [334, 76]], receipt: [150, -76, 225, [182, 18]],
    box: { join: '36 -80 270 244', turn: '146 -80 304 244', charge: '146 -80 304 244', receipt: '146 -80 304 244' } },
}
export function SessionScene({ step }) {
  const s = useQueue()
  const c = session(s)
  const v = STEP[usePhone() ? 'phone' : 'desk']
  const chip = (at, title, sub, unit) => { const [x, y, w, to] = v[at]; return <g className="il-s-on" data-at={at}><Chip k={v.k} x={x} y={y} w={w} to={to} title={title} unit={unit} sub={sub} /></g> }
  return (
    <div className="q il-scene il-scene--session" data-step={step} data-m-loop={step === 'charge' || undefined} aria-hidden="true">
      <svg className="il" viewBox={typeof v.box === 'string' ? v.box : v.box[step]} preserveAspectRatio="xMinYMax meet">
        <ellipse className="il-ground" cx="240" cy="150" rx="220" ry="12" />
        <ellipse className="il-glow il-s-on" data-at="charge" cx="320" cy="148" rx="120" ry="9" />
        <use className="il-s-post" href="#il-charger" x="150" y="14" width="64" height="138" />
        <rect className="il-nozzle il-s-on" data-at="join turn receipt" x="172" y="84" width="10" height="17" rx="3.5" />
        <g className="il-s-on" data-at="charge">
          <path className="il-cable" d="M196 92 C 204 150, 222 148, 229 110" style={{ strokeWidth: 4 }} />
          <path className="il-flow" d="M196 92 C 204 150, 222 148, 229 110" />
        </g>
        <g className="il-s-car" data-passing={step === 'receipt' || undefined}><use href="#il-car" x="196" y="52" width="250" height="101.5" /></g>
        <g className="il-s-on" data-at="receipt"><circle className="il-ok" cx="236" cy="34" r="11" /><path className="il-okc" d="M231 34 l3.6 3.6 l6.4-7.4" /></g>
        {chip('join', '~14', t.journey.inQueue, t.journey.min)}
        {chip('turn', 'Charger 03', t.journey.held(hold(s, 192)))}
        {chip('charge', c.pct + '%', t.journey.battery)}
        {chip('receipt', 'Rp 95.226', t.journey.paid)}
      </svg>
    </div>
  )
}

// The design system's road strip (ChargingFlowHighlight's rail), cropped to a column: a car arriving, one
// charging under the canopy, one leaving. The cars stand still; only the cable energy and the LED loop.
export const RoadScene = () => (
  <div className="panel road-panel split-col__end">
  <div className="q il-scene il-scene--road" data-m-loop role="img"
    aria-label={t.questions.road}>
    {/* cropped to the canopy, its charging car and the car leaving; it slices to the panel and bleeds off the right */}
    <svg className="il" viewBox="460 0 390 150" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <rect className="il-sky" x="98" y="52" width="40" height="58" rx="3" /><rect className="il-sky2" x="230" y="30" width="30" height="80" rx="3" /><rect className="il-sky" x="264" y="60" width="50" height="50" rx="3" />
      <rect className="il-sky" x="820" y="44" width="40" height="66" rx="3" /><rect className="il-sky2" x="864" y="20" width="30" height="90" rx="3" /><rect className="il-sky" x="898" y="56" width="44" height="54" rx="3" />
      <circle className="il-tree" cx="160" cy="98" r="14" /><circle className="il-tree" cx="186" cy="100" r="10" /><circle className="il-tree" cx="372" cy="100" r="12" />
      <rect className="il-road" x="60" y="110" width="900" height="40" />
      <path className="il-lane" d="M60 132 H960" />
      <path className="il-motion" d="M70 92 H100 M60 102 H96 M78 82 H104" />
      <use href="#il-car" x="104" y="64" width="150" height="61" data-passing />
      <rect className="il-canopy" x="470" y="20" width="300" height="12" rx="6" /><rect className="il-led" x="484" y="32" width="272" height="3" rx="1.5" />
      <rect className="il-pside" x="482" y="32" width="6" height="78" /><rect className="il-pside" x="752" y="32" width="6" height="78" />
      <use href="#il-charger" x="512" y="50" width="30" height="64" />
      <use href="#il-charger" x="610" y="50" width="30" height="64" />
      <path className="il-cable" d="M541 89 C 548 112, 558 110, 562 95" style={{ strokeWidth: 3 }} />
      <path className="il-flow" d="M541 89 C 548 112, 558 110, 562 95" style={{ strokeWidth: 2 }} />
      <ellipse className="il-glow" cx="625" cy="112" rx="120" ry="6" />
      <use href="#il-car" x="545" y="64" width="150" height="61" />
      <path className="il-motion" d="M770 92 H800 M762 102 H796 M778 82 H804" />
      <use href="#il-car" x="806" y="64" width="150" height="61" data-passing />
    </svg>
  </div>
  </div>
)
