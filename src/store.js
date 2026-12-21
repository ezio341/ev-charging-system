import { useSyncExternalStore } from 'react'

// One queue for the Station App and the Queue Display: both read this store, so a change made on one
// screen shows on the other in the same frame (the point the product makes).
const eta = (i) => 4 + i * 7
// the page plays the product: where motion is welcome the queue is already running when it opens
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: no-preference)').matches
const PLATES = ['B 8104 RST', 'B 3377 UVW', 'B 1902 CDE', 'B 7745 FGH', 'B 6230 KLM', 'B 4418 NPQ']

let state = {
  clock: 14 * 60 + 8,
  live: false, // true after the first change: only then do numbers roll and rows travel
  running: motion, // the page's own play and pause (the hero's control): the beat runs while it is on
  attendant: false, // the station's mode: self-service by default; with Attendant mode on, staff validate, start and call
  sec: 0, // the one clock every live value ticks from
  pct: 64, // the charging phone's battery (A-018 at Charger 03), advancing every 2 s to its 85% limit
  seq: 25,
  serving: { n: 'A-018', charger: '03' },
  chargers: [
    { id: '01', spec: 'DC 120 kW · CCS2', status: 'charging', plate: 'B 1234 XYZ', pct: 64, rate: 4 },
    { id: '02', spec: 'DC 120 kW · CCS2', status: 'held', n: 'A-019', wait: 2 },
    { id: '03', spec: 'DC 120 kW · CCS2', status: 'assigned', n: 'A-018', plate: 'B 7781 PQR', wait: 2 },
    { id: '04', spec: 'DC 120 kW · CCS2', status: 'charging', plate: 'B 4410 TUV', pct: 88, rate: 4 },
    { id: '05', spec: 'AC 22 kW · Type 2', status: 'failed' },
    { id: '06', spec: 'AC 22 kW · Type 2', status: 'charging', plate: 'B 9032 ABC', pct: 41, rate: 1 },
  ],
  queue: [
    { n: 'A-018', plate: 'B 7781 PQR', status: 'At charger', charger: '03' },
    { n: 'A-019', plate: 'B 3056 DEF', status: 'Notified', charger: '02' },
    { n: 'A-020', plate: 'B 6612 GHI', status: 'Waiting' },
    { n: 'A-021', plate: 'B 2290 JKL', status: 'Waiting' },
    { n: 'A-022', plate: 'B 8104 RST', status: 'Waiting' },
    { n: 'A-023', plate: 'B 3377 UVW', status: 'Waiting' },
    { n: 'A-024', plate: 'B 5521 MNO', status: 'Waiting' },
  ],
}

const subs = new Set()
const emit = () => subs.forEach((f) => f())

const commit = (next) => { state = { ...next, live: true }; emit() }

const patch = (list, key, id, change) => list.map((x) => (x[key] === id ? { ...x, ...change } : x))

function called(s) {
  const free = s.chargers.find((c) => c.status === 'available')
  const next = s.queue.find((t) => t.status === 'Waiting')
  if (!free || !next) return s
  return {
    ...s,
    serving: { n: next.n, charger: free.id },
    chargers: patch(s.chargers, 'id', free.id, { status: 'held', n: next.n, wait: 2 }),
    queue: patch(s.queue, 'n', next.n, { status: 'Notified', charger: free.id }),
  }
}

const refilled = (s) => {
  if (s.queue.filter((t) => t.status === 'Waiting').length >= 4) return s
  const n = 'A-' + String(s.seq).padStart(3, '0')
  return { ...s, seq: s.seq + 1, queue: [...s.queue, { n, plate: PLATES[s.seq % PLATES.length], status: 'Waiting' }] }
}

// shortcut: with no charger free the fullest car is taken as done so a call always has one to offer;
// the product waits for a nozzle to return. Upgrade when this runs on a station's real events.
function freed(s) {
  if (s.chargers.some((c) => c.status === 'available')) return s
  const full = s.chargers.filter((c) => c.status === 'charging').sort((a, b) => b.pct - a.pct)[0]
  return full ? { ...s, chargers: patch(s.chargers, 'id', full.id, { status: 'available', plate: undefined, pct: undefined }) } : s
}

// A call in self-service: the driver at a charger starts from the app, the notified one walks up, and the next is called.
function stepped(s) {
  let next = { ...s, clock: s.clock + 2 }
  for (const c of s.chargers) {
    if (c.status === 'assigned') next = started(next, c.id)
    else if (c.status === 'held') next = arrived(next, c.id)
  }
  return refilled(called(freed(next)))
}

// A call in Attendant mode: staff call the next driver and nothing else (validating and starting are their own taps).
// shortcut: when every charger is held or starting a call would change nothing, so it falls back to a self-service step
// and no button on the page is ever dead. Upgrade when the page shows the staff's queue of pending starts.
function staffCalled(s) {
  const next = refilled(called(freed({ ...s, clock: s.clock + 2 })))
  return next.serving.n === s.serving.n ? stepped(s) : next
}

function arrived(s, id) {
  const c = s.chargers.find((x) => x.id === id)
  const t = s.queue.find((x) => x.n === c.n)
  return {
    ...s,
    chargers: patch(s.chargers, 'id', id, { status: 'assigned', plate: t.plate, wait: 2 }),
    queue: patch(s.queue, 'n', c.n, { status: 'At charger' }),
  }
}

function started(s, id) {
  const c = s.chargers.find((x) => x.id === id)
  return {
    ...s,
    chargers: patch(s.chargers, 'id', id, { status: 'charging', pct: 32, rate: c.spec.startsWith('DC') ? 4 : 1, n: undefined }),
    queue: s.queue.filter((t) => t.n !== c.n),
  }
}

// Every 2 s: the charging phone and the cars on the chargers gain a percent (a car stays under 100%: a charger is
// freed only by a call, as above). The phone runs from 64% to its 85% limit, then starts over.
function charged(s) {
  return {
    ...s,
    pct: s.pct >= 85 ? 64 : s.pct + 1,
    chargers: s.chargers.map((c) => (c.status === 'charging' ? { ...c, pct: Math.min(99, c.pct + 1) } : c)),
  }
}

// One beat a second while the page runs: the hold countdowns every second, the charge every 2 s, and in self-service a
// call every 6 s (a nozzle returns and the next driver is called, the Queue Display's own rhythm). In Attendant mode
// nothing is called by itself. Nothing ticks under reduced motion unless the visitor runs the queue, and nothing while
// the tab is hidden.
let beat = 0
function run() {
  clearInterval(beat)
  beat = 0
  if (typeof document !== 'undefined' && document.hidden) return
  if (!motion && !state.running) return
  beat = setInterval(() => {
    let s = { ...state, sec: state.sec + 1 }
    if (motion && s.sec % 2 === 0) s = charged(s)
    if (s.running && !s.attendant && s.sec % 6 === 0) return commit(stepped(s))
    state = s // a tick is no change of the queue: it leaves live as it was (rows and numbers move only on a call)
    emit()
  }, 1000)
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', run)
  run()
}

export const actions = {
  callNext: () => commit(state.attendant ? staffCalled(state) : stepped(state)),
  validate: (id) => commit(arrived(state, id)),
  start: (id) => commit(started(state, id)),
  setRunning(on) {
    commit({ ...state, running: on })
    run()
  },
  setAttendant: (on) => commit({ ...state, attendant: on }),
}

// the charging phone's figures, all read from its battery %: energy toward the 40 kWh target, cost at Rp 2.467/kWh
export const rp = (n) => 'Rp ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
export function session(s) {
  const kwh = Math.round((23.5 + (s.pct - 64) * 0.719) * 10) / 10
  return { pct: s.pct, kwh: kwh.toFixed(1), cost: rp(Math.round(kwh * 2467)), left: Math.round(((85 - s.pct) * 9) / 21) }
}
// a hold that counts down from `from` seconds every second and starts over (mm:ss)
export function hold(s, from) {
  const t = from - (s.sec % (from + 1))
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')
}

export const time = (m) => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')
// the tickets a display lists after the one being served: notified first, then the waiting line
export const upNext = (s) => [...s.queue.filter((t) => t.status === 'Notified' && t.n !== s.serving.n), ...waiting(s)]
export const waiting = (s) => s.queue.filter((t) => t.status === 'Waiting').map((t, i) => ({ ...t, eta: eta(i) }))

export function useQueue() {
  return useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state)
}

// Self-check of the queue rules: node src/store.js
if (typeof process !== 'undefined' && process.argv[1]?.endsWith('store.js')) {
  const assert = (ok, msg) => { if (!ok) throw new Error(msg) }
  assert(state.running === false && state.attendant === false && beat === 0, 'without a browser nothing runs by itself, and the station starts in self-service')
  let s = started(state, '03')
  assert(!s.queue.some((t) => t.n === 'A-018') && s.chargers[2].status === 'charging', 'a started session leaves the queue')
  assert(called(s) === s, 'nobody is called while no charger is free')
  for (let i = 0; i < 60; i++) {
    s = charged(stepped(s))
    const names = s.queue.map((t) => t.n)
    assert(new Set(names).size === names.length, 'a ticket is in the queue once')
    assert(s.chargers.every((c) => c.status !== 'charging' || (c.pct > 0 && c.pct <= 100)), 'a charge stays within 100%')
    assert(s.chargers.filter((c) => c.n).every((c) => names.includes(c.n)), 'a held charger names a ticket in the queue')
  }
  for (let i = 0; i < 40; i++) {
    const before = s.serving.n
    s = stepped(s)
    assert(s.serving.n !== before, 'every call serves a new ticket')
    assert(s.queue.some((t) => t.n === s.serving.n), 'the ticket being served is in the queue')
  }
  assert(s.seq > 25, 'the queue refills')
  // Attendant mode: a call only calls. Held and assigned chargers keep their ticket until staff validate or start it,
  // unless every charger is taken and the fallback steps the queue; every call still serves a new ticket.
  let a = { ...state, attendant: true }, plain = 0, fell = 0
  for (let i = 0; i < 60; i++) {
    const before = a
    a = charged(staffCalled(a))
    assert(a.serving.n !== before.serving.n, 'every staff call serves a new ticket')
    const kept = before.chargers.filter((c) => c.status === 'held' || c.status === 'assigned')
      .every((c) => { const now = a.chargers.find((x) => x.id === c.id); return now.status === c.status && now.n === c.n })
    if (kept) plain++
    else { fell++; assert(refilled(called(freed({ ...before, clock: before.clock + 2 }))).serving.n === before.serving.n, 'a staff call validates or starts nothing unless the fallback applies') }
    if (i % 3 === 2) for (const c of a.chargers) if (c.status === 'held') a = arrived(a, c.id); else if (c.status === 'assigned') a = started(a, c.id)
  }
  assert(plain > 0 && fell > 0, 'both the plain staff call and its fallback were exercised')
  // the live values: 64% to the 85% limit and over again, the figures the design system prints at 64% and 85%
  const at = (pct) => session({ pct })
  assert(at(64).kwh === '23.5' && at(64).cost === 'Rp 57.975' && at(64).left === 9, 'the phone at 64% reads as the design system draws it')
  assert(at(85).kwh === '38.6' && at(85).left === 0, 'the charge stops at 85% with 38.6 kWh, as the receipt says')
  let c = { ...s, pct: 64 }
  for (let i = 0; i < 22; i++) c = charged(c)
  assert(c.pct === 64, 'the phone runs 64% to 85% and starts over')
  assert(hold({ sec: 0 }, 300) === '05:00' && hold({ sec: 1 }, 300) === '04:59' && hold({ sec: 301 }, 300) === '05:00', 'a hold counts down a second at a time and starts over')
  assert(hold({ sec: 0 }, 192) === '03:12', 'the turn screen starts at 03:12')
  console.log('store ok: 60 calls, ' + (s.seq - 25) + ' new tickets, live values and holds')
}
