import Display from './ui/Display.jsx'
import HeroArt from './ui/Hero.jsx'
import Icon, { Badge } from './ui/Icon.jsx'
import { BatteryScene, FaultScene, HoldScene, QueueScene, RoadScene, SceneDefs, SessionScene } from './ui/Scene.jsx'
import { screens } from './ui/Phone.jsx'
import Station from './ui/Station.jsx'
import Trio from './ui/Trio.jsx'
import { actions } from './store.js'

/* type: software (page type software, site-kind software)
   deal: hero collage (was triptych; re-dealt on the client's feedback), hero ground dots, nav nav-mega, close close-word,
         footer footer-statement, rhythm surface-pairs, buttons tonal, mark stack, lit ground sky (sand was dealt first and
         clashed with the client's cool slate and green), display ground bg-dusk
   palette: the client's own (EVQ design system: slate-50 ground, Midnight ink, green accent) through
            start.mjs brand; pairing manrope. The apps inside the frames keep the system's own Inter.
   effect: grain-gradient in the display's [data-visual] frame
   moments: liquid-type on the statement in #sync; pinned-chapters on #journey
   motion: the queue itself, live from the first screen (Auto-call every 6 s where motion is welcome, one pause
           control in the hero; a call moves a ticket on every screen at once); live values ticking from the
           store's one clock; the hero card's readouts on each call; the journey's chapters; liquid-type; hover. */

const Logo = () => (
  <a className="nav__logo" href="#top"><span className="mark" data-mark="stack" aria-hidden="true" />EVQ</a>
)
const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
)

const JOURNEY = [
  ['join', 'Join the queue from the phone', 'See the wait before joining: 7 in queue, about 14 min. The ticket pairs a position with a time.'],
  ['turn', 'Take the turn at a held charger', 'The phone says when it is your turn. The charger is held for 5 minutes while you park.'],
  ['charge', 'Pay once, then start charging', 'Pay by QRIS, an e-wallet, a card or EVQ balance and see the cost first. The app notifies you at 80% and when the charge is done.'],
  ['receipt', 'Leave the station with the receipt', 'The car stopped at its 85% limit, so Rp 3.454 went back to GoPay. Refunds are automatic and stated in Rupiah.'],
]

// the kit's hub layout: one queue at the centre, the three apps that read it round it (pulsing)
const HUB = {
  layout: 'hub',
  alt: 'One queue at the centre, read by the Mobile App, the Station App and the Queue Display.',
  center: { label: 'Queue' },
  spokes: [{ label: 'Mobile App' }, { label: 'Station App' }, { label: 'Queue Display' }],
}

const FAQ = [
  ['Which apps does EVQ include?', 'Three. The Mobile App is for EV owners, the Station App for operators, and the Queue Display for public signage. All three read one queue.'],
  ['How does a driver pay for charging?', 'By QRIS, an e-wallet, a card or EVQ balance. The app holds the amount before charging, and anything unused is refunded automatically, in Rupiah.'],
  ['What does the Station App show when a charger fails?', 'A plain message with the error code under it, and three ways out: retry the session, guide the driver or refund the hold.'],
  ['Can charging be stopped by mistake?', 'No. Stopping a charge, cancelling a ticket and refunding each go through a confirmation that shows the energy, the cost and the refund first.'],
]

const Card = ({ title, line, children }) => (
  <article className="card card--row card--open span-4">
    <h3>{title}</h3>
    <p>{line}</p>
    <div className="panel">{children}</div>
  </article>
)

export default function App() {
  return (
    <>
      <SceneDefs />
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <Logo />
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#station">Station <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Apps</p>
                    <a href="#station">Station<span>Runs the queue and chargers</span></a>
                    <a href="#journey">Drivers<span>Queue, charge and pay</span></a>
                    <a href="#display">Display<span>Shows who is up next</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Product</p>
                    <a href="#overview">Overview<span>What drivers and stations get</span></a>
                    <a href="#questions">Questions<span>Payment, faults, refunds</span></a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#sync">
                    <div className="panel">
                      <div className="q q-menu-ticket" data-theme="dark" role="img" aria-label="Queue ticket A-024, 3 ahead, about 12 minutes">
                        <b className="q-num">A-024</b><span>3 ahead · ~12 min</span>
                      </div>
                    </div>
                    <span className="t-card">One queue, three screens</span>
                    <span className="t-small muted">One number on every screen</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#journey">Drivers</a></div>
            <div className="nav__item"><a className="nav__link" href="#display">Display</a></div>
            <div className="nav__item"><a className="nav__link" href="#overview">Overview</a></div>
            <div className="nav__item"><a className="nav__link" href="#questions">Questions</a></div>
          </nav>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage bg-dots" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">EV charging queue software</h1>
              <p className="hero__lead">Drivers join the queue from their phone. Operators call the next car from the Station App, and the Queue Display shows whose turn it is. One queue runs all three.</p>
              <div className="btn-row">
                <button className="btn btn--primary" type="button" onClick={actions.callNext}>Call the next driver</button>
                <a className="link" href="#journey">See the driver's side</a>
              </div>
              <p className="hero__proof">A called driver's charger is held for 5 minutes.</p>
            </div>
            <HeroArt />
          </div></div>
        </section>

        <section className="section" id="journey" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="journey-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="journey-h">A charge from queue ticket to receipt</h2>
              <ol className="mo-pc__steps">
                {JOURNEY.map(([id, title, text]) => (
                  <li className="mo-pc__step" key={id}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <figure className="mo-pc__visual mo-pc__visual--lit jr-vis" data-ui-pause-host>
                      <div className="jr-phone">{screens[id]}</div>
                      <SessionScene step={id} />
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals frame" />
          </div>
        </section>

        <section className="section" id="station" aria-labelledby="station-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 className="span-5" id="station-h">The Station App runs the queue</h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">Call the next driver, validate a ticket and start a session from one screen. Switch on Auto-call and this queue runs by itself.</p>
                <p><a className="link" href="#journey">See the driver's side</a></p>
              </div>
            </div>
            <Station />
          </div>
        </section>

        <section className="section statement" id="sync" aria-labelledby="sync-h">
          <div className="wrap">
            <div className="section-head sync-head" data-moment="liquid-type">
              <h2 className="mo-lt__type" id="sync-h">One queue, three screens</h2>
            </div>
            {/* the line and the queue as cars: the page's split, top-aligned */}
            <div className="grid grid--top sync-sub">
              <p className="span-6 t-lead">Press Call next. The Station App, the Queue Display and the driver's phone change in the same moment.</p>
              <QueueScene />
            </div>
            <Trio />
          </div>
        </section>

        <section className="section ground-surface bg-dusk" id="display" aria-labelledby="display-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 className="span-5" id="display-h">The Queue Display calls each driver by number</h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">The number being served, the charger to drive to and who is next, on one public screen. It calls the next driver when the nozzle is back in its holder.</p>
                <p><a className="btn btn--primary" href="#sync">Call the next driver</a></p>
              </div>
            </div>
            <div className="frame frame--hero display-frame" data-visual data-fx="grain-gradient" data-fx-seed="18">
              <Display />
            </div>
          </div>
        </section>

        <section className="section" id="overview" aria-labelledby="overview-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="overview-h">What a driver gets with EVQ. <span className="muted">Every amount is shown before the driver pays.</span></h2>
              <p><a className="link" href="#journey">See the driver's side</a></p>
            </div>
            <div className="grid">
              <Card title="Tells the driver at 80% and when it is done" line="Nobody waits beside the car to see the battery.">
                <p className="q q-note-card"><span className="q-app__mark" aria-hidden="true"><Icon n="bolt" /></span>We'll notify you at 80% and when it's done.</p>
                <BatteryScene />
              </Card>
              <Card title="Confirms before charging stops" line="The sheet states the energy, the cost and the refund first.">
                <div className="ui ui-evq q q-fig q-fig--sheet" role="img" aria-label="Stop charging confirmation: 23.5 kWh for Rp 57.975, Rp 40.705 goes back to GoPay">
                  <b>Stop charging now?</b>
                  <p>You've added <strong className="q-num">23.5 kWh</strong> for <strong className="q-num">Rp 57.975</strong>. <strong className="q-num">Rp 40.705</strong> of your hold goes back to GoPay.</p>
                  <p className="q-fig__btns"><span data-btn="danger"><Icon n="stop" />Stop charging</span><span data-btn="s">Keep charging</span></p>
                </div>
              </Card>
              <Card title="Refunds the unused charging hold automatically" line="Held Rp 98.680, charged Rp 95.226, Rp 3.454 back to GoPay.">
                <div className="ui ui-evq q q-fig q-fig--receipt" data-ly-steps="700" role="img" aria-label="Receipt: held Rp 98.680, charged Rp 95.226, Rp 3.454 refunded to GoPay">
                  <p className="q-fig__head"><b>Receipt</b><Badge>Completed</Badge></p>
                  <p data-step><span>Held</span><b className="q-num">Rp 98.680</b></p>
                  <p data-step><span>Charged</span><b className="q-num">Rp 95.226</b></p>
                  <p data-step><span>Refunded to GoPay</span><b className="q-num">Rp 3.454</b></p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="section" id="operations" aria-labelledby="operations-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="operations-h">What a station gets with EVQ. <span className="muted">One queue sits behind all three apps.</span></h2>
              <p><a className="link" href="#station">See the Station App</a></p>
            </div>
            <div className="grid">
              <Card title="Holds the charger for 5 minutes" line="A called driver has time to park before the turn passes.">
                <HoldScene />
              </Card>
              <Card title="Recovers a failed charger 3 ways" line="Retry the session, guide the driver or refund the hold.">
                <div className="ui ui-evq q q-fig q-fig--fault" role="img" aria-label="Station App alert: Charger 02, handshake failed, with Retry handshake, Guide driver and Refund hold">
                  <p className="q-alert"><Icon n="alert" /><b>Charger 02&nbsp;· handshake failed</b></p>
                  <p className="q-fig__sub">A-019 · B 3056 DEF · E-102 car didn't respond · 2nd try</p>
                  <p className="q-fig__btns"><span data-btn="p">Retry handshake</span><span data-btn="s">Guide driver</span><span data-btn="s">Refund hold</span></p>
                </div>
                <FaultScene />
              </Card>
              <Card title="Runs three apps on one queue" line="Mobile App, Station App and Queue Display read the same tickets.">
                <div className="dg" data-diagram={JSON.stringify(HUB)} />
              </Card>
            </div>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 split-col">
                <div className="section-head">
                  <h2 id="questions-h">Questions</h2>
                  <p>What operators and drivers ask before a station runs on EVQ.</p>
                </div>
                <RoadScene />
              </div>
              <div className="faq span-6 start-7">
                {FAQ.map(([q, a]) => (
                  <div className="faq__item" key={q}><h3>{q}</h3><p>{a}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--statement" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div><h2 id="close-h">One EVQ queue, from arrival to drive-off</h2><p className="t-lead">Go back up and call the next driver yourself.</p></div>
              <a className="btn btn--primary" href="#sync">Replay the live queue<Arrow /></a>
            </div>
            <p className="close__word" aria-hidden="true">EVQ</p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <Logo />
                <p className="footer__lede">Charging queue software for EV stations: one queue for drivers, operators and the public display.</p>
              </div>
              <div className="span-3 start-7 footer__col"><h3>Apps</h3><ul><li><a href="#station">Station</a></li><li><a href="#journey">Drivers</a></li><li><a href="#display">Display</a></li></ul></div>
              <div className="span-3 start-10 footer__col"><h3>Product</h3><ul><li><a href="#overview">Overview</a></li><li><a href="#questions">Questions</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 EVQ</span>
              <div className="socials" />
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
