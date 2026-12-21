import { useState } from 'react'
import Display from './ui/Display.jsx'
import Modes from './ui/Modes.jsx'
import HeroArt from './ui/Hero.jsx'
import Icon, { Badge } from './ui/Icon.jsx'
import { BatteryScene, FaultScene, HoldScene, QueueScene, RoadScene, SceneDefs, SessionScene } from './ui/Scene.jsx'
import { screens } from './ui/Phone.jsx'
import Station from './ui/Station.jsx'
import Trio from './ui/Trio.jsx'
import { actions } from './store.js'
import { t } from './copy.js'
import { isDark, setTheme } from './theme.js'

/* type: software (page type software, site-kind software)
   deal: hero collage (was triptych; re-dealt on the client's feedback), hero ground dots, nav nav-mega, close close-word,
         footer footer-statement, rhythm surface-pairs, buttons tonal, mark stack, lit ground sky (sand was dealt first and
         clashed with the client's cool slate and green), display ground bg-dusk
   palette: the client's own (EVQ design system: slate-50 ground, Midnight ink, green accent) through
            start.mjs brand; pairing manrope. The apps inside the frames keep the system's own Inter.
   effect: grain-gradient in the display's [data-visual] frame
   moments: liquid-type on the statement in #sync; pinned-chapters on #journey
   motion: the queue itself, live from the first screen (in self-service a nozzle returns and the next driver is called
           every 6 s where motion is welcome, one pause control in the hero; a call moves a ticket on every screen at
           once); live values ticking from the store's one clock; the hero card's readouts on each call; the journey's
           chapters; the Attendant mode pair on "Start session"; liquid-type; hover.
   #modes: split-text-left (sections-library), the comparison table in the place of its facts, the lit frame holding
           the two Attendant mode mocks. */

const Logo = () => (
  <a className="nav__logo" href="#top"><span className="mark" data-mark="stack" aria-hidden="true" />EVQ</a>
)
const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
)

// the kit's hub layout: one queue at the centre, the three apps that read it round it (pulsing)
const HUB = {
  layout: 'hub',
  alt: t.operations.hubAlt,
  center: { label: t.operations.hub },
  spokes: [{ label: 'Mobile App' }, { label: 'Station App' }, { label: 'Queue Display' }],
}

// the other language's page: a plain link with the target's hreflang and lang (no toggle, nothing stored)
const LangLink = ({ className, long }) => (
  <a className={className} href={t.lang.href} hrefLang={t.lang.hreflang} lang={t.lang.hreflang}>
    {long ? t.lang.long : <>{t.lang.short}<span className="sr-only"> · {t.lang.long}</span></>}
  </a>
)

// the theme switch, the nav's last item: a moon or a sun on a desk (its words for screen readers), its words in the
// phone menu; the words name what a press does
function ThemeButton() {
  const [dark, setDark] = useState(isDark)
  const flip = () => { setTheme(dark ? 'light' : 'dark'); setDark(!dark) }
  return (
    <button className="nav__link nav__theme" type="button" onClick={flip}>
      <svg viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {dark
          ? <><circle cx="9" cy="9" r="3.25" /><path d="M9 1.75v1.5M9 14.75v1.5M1.75 9h1.5M14.75 9h1.5M3.87 3.87l1.06 1.06M13.07 13.07l1.06 1.06M3.87 14.13l1.06-1.06M13.07 4.93l1.06-1.06" /></>
          : <path d="M15.25 10.9A6.5 6.5 0 0 1 7.1 2.75a6.5 6.5 0 1 0 8.15 8.15Z" />}
      </svg>
      <span className="nav__theme-label">{t.nav.theme(dark)}</span>
    </button>
  )
}

const Card = ({ c: [title, line], children }) => (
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
          <a className="skip-link" href="#top">{t.nav.skip}</a>
          <Logo />
          <nav className="nav__links" aria-label={t.nav.label}>
            <div className="nav__item">
              <a className="nav__link" href="#station">{t.nav.station} <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">{t.nav.apps}</p>
                    <a href="#station">{t.nav.station}<span>{t.nav.stationSub}</span></a>
                    <a href="#journey">{t.nav.drivers}<span>{t.nav.driversSub}</span></a>
                    <a href="#display">{t.nav.display}<span>{t.nav.displaySub}</span></a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">{t.nav.product}</p>
                    <a href="#modes">{t.nav.modes}<span>{t.nav.modesSub}</span></a>
                    <a href="#overview">{t.nav.overview}<span>{t.nav.overviewSub}</span></a>
                    <a href="#questions">{t.nav.questions}<span>{t.nav.questionsSub}</span></a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#sync">
                    <div className="panel">
                      <div className="q q-menu-ticket" data-theme="dark" role="img" aria-label={t.nav.ticket}>
                        <b className="q-num" lang={t.mock}>A-024</b><span lang={t.mock}>3 ahead · ~12 min</span>
                      </div>
                    </div>
                    <span className="t-card">{t.nav.cardTitle}</span>
                    <span className="t-small muted">{t.nav.cardSub}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#journey">{t.nav.drivers}</a></div>
            <div className="nav__item"><a className="nav__link" href="#display">{t.nav.display}</a></div>
            <div className="nav__item"><a className="nav__link" href="#overview">{t.nav.overview}</a></div>
            <div className="nav__item"><a className="nav__link" href="#questions">{t.nav.questions}</a></div>
            <div className="nav__item"><LangLink className="nav__link nav__lang" /></div>
            <div className="nav__item"><ThemeButton /></div>
          </nav>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label={t.nav.menu}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage bg-dots" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">{t.hero.h1}</h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <div className="btn-row">
                <button className="btn btn--primary" type="button" onClick={actions.callNext}>{t.hero.call}</button>
                <a className="link" href="#journey">{t.hero.side}</a>
              </div>
              <p className="hero__proof">{t.hero.proof}</p>
            </div>
            <HeroArt />
          </div></div>
        </section>

        <section className="section" id="journey" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="journey-h">
          <div className="wrap mo-pc__grid">
            <div className="mo-pc__text">
              <h2 id="journey-h">{t.journey.h2}</h2>
              <ol className="mo-pc__steps">
                {t.journey.steps.map(([id, title, text]) => (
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
              <h2 className="span-5" id="station-h">{t.station.h2}</h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">{t.station.lead}</p>
                <p><a className="link" href="#journey">{t.hero.side}</a></p>
              </div>
            </div>
            <Station />
          </div>
        </section>

        <section className="section" id="modes" aria-labelledby="modes-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-5 modes-text">
                <h2 id="modes-h">{t.modes.h2}</h2>
                <p className="t-lead">{t.modes.lead}</p>
                {/* the roles restate the table's own, so it stays a table where a phone lays its rows out as blocks (page.css) */}
                <table className="modes-table" role="table">
                  <thead role="rowgroup"><tr role="row"><td role="cell" /><th scope="col" role="columnheader">{t.modes.cols[0]}</th><th scope="col" role="columnheader">{t.modes.cols[1]}</th></tr></thead>
                  <tbody role="rowgroup">
                    {t.modes.rows.map(([k, a, b]) => <tr key={k} role="row"><th scope="row" role="rowheader">{k}</th><td role="cell">{a}</td><td role="cell">{b}</td></tr>)}
                  </tbody>
                </table>
              </div>
              <div className="frame frame--split span-6 start-7 modes-frame"><Modes /></div>
            </div>
          </div>
        </section>

        <section className="section statement" id="sync" aria-labelledby="sync-h">
          <div className="wrap">
            <div className="section-head sync-head" data-moment="liquid-type">
              <h2 className="mo-lt__type" id="sync-h">{t.sync.h2}</h2>
            </div>
            {/* the line and the queue as cars: the page's split, top-aligned */}
            <div className="grid grid--top sync-sub">
              <div className="span-6 stack-4 sync-lead">
                <p className="t-lead">{t.sync.lead}</p>
                <p><button className="btn btn--primary" type="button" onClick={actions.callNext}>{t.hero.call}</button></p>
              </div>
              <QueueScene />
            </div>
            <Trio />
          </div>
        </section>

        <section className="section ground-surface bg-dusk" id="display" aria-labelledby="display-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 className="span-5" id="display-h">{t.display.h2}</h2>
              <div className="span-6 start-7 stack-4">
                <p className="t-lead">{t.display.lead}</p>
                <p><a className="btn btn--primary" href="#sync">{t.hero.call}</a></p>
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
              <h2 id="overview-h">{t.overview.h2} <span className="muted">{t.overview.muted}</span></h2>
              <p><a className="link" href="#journey">{t.hero.side}</a></p>
            </div>
            <div className="grid">
              <Card c={t.overview.c1}>
                <p className="q q-note-card" lang={t.mock}><span className="q-app__mark" aria-hidden="true"><Icon n="bolt" /></span>We'll notify you at 80% and when it's done.</p>
                <BatteryScene />
              </Card>
              <Card c={t.overview.c2}>
                <div className="ui ui-evq q q-fig q-fig--sheet" role="img" aria-label={t.overview.sheet}>
                  <b lang={t.mock}>Stop charging now?</b>
                  <p lang={t.mock}>You've added <strong className="q-num">23.5 kWh</strong> for <strong className="q-num">Rp 57.975</strong>. <strong className="q-num">Rp 40.705</strong> of your hold goes back to GoPay.</p>
                  <p className="q-fig__btns" lang={t.mock}><span data-btn="danger"><Icon n="stop" />Stop charging</span><span data-btn="s">Keep charging</span></p>
                </div>
              </Card>
              <Card c={t.overview.c3}>
                <div className="ui ui-evq q q-fig q-fig--receipt" data-ly-steps="700" role="img" aria-label={t.overview.receipt}>
                  <p className="q-fig__head" lang={t.mock}><b>Receipt</b><Badge>Completed</Badge></p>
                  <p data-step lang={t.mock}><span>Held</span><b className="q-num">Rp 98.680</b></p>
                  <p data-step lang={t.mock}><span>Charged</span><b className="q-num">Rp 95.226</b></p>
                  <p data-step lang={t.mock}><span>Refunded to GoPay</span><b className="q-num">Rp 3.454</b></p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="section" id="operations" aria-labelledby="operations-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="operations-h">{t.operations.h2} <span className="muted">{t.operations.muted}</span></h2>
              <p><a className="link" href="#station">{t.operations.link}</a></p>
            </div>
            <div className="grid">
              <Card c={t.operations.c1}>
                <HoldScene />
              </Card>
              <Card c={t.operations.c2}>
                <div className="ui ui-evq q q-fig q-fig--fault" role="img" aria-label={t.operations.fault}>
                  <p className="q-alert" lang={t.mock}><Icon n="alert" /><b>Charger 02&nbsp;· handshake failed</b></p>
                  <p className="q-fig__sub" lang={t.mock}>A-019 · B 3056 DEF · E-102 car didn't respond · 2nd try</p>
                  <p className="q-fig__btns" lang={t.mock}><span data-btn="p">Retry handshake</span><span data-btn="s">Guide driver</span><span data-btn="s">Refund hold</span></p>
                </div>
                <FaultScene />
              </Card>
              <Card c={t.operations.c3}>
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
                  <h2 id="questions-h">{t.questions.h2}</h2>
                  <p>{t.questions.lead}</p>
                </div>
                <RoadScene />
              </div>
              <div className="faq span-6 start-7">
                {t.questions.faq.map(([q, a]) => (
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
              <div><h2 id="close-h">{t.close.h2}</h2><p className="t-lead">{t.close.lead}</p></div>
              <a className="btn btn--primary" href="#sync">{t.close.button}<Arrow /></a>
            </div>
            <p className="close__word" aria-hidden="true">EVQ</p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <Logo />
                <p className="footer__lede">{t.close.lede}</p>
              </div>
              <div className="span-3 start-7 footer__col"><h3>{t.nav.apps}</h3><ul><li><a href="#station">{t.nav.station}</a></li><li><a href="#journey">{t.nav.drivers}</a></li><li><a href="#display">{t.nav.display}</a></li></ul></div>
              <div className="span-3 start-10 footer__col"><h3>{t.nav.product}</h3><ul><li><a href="#modes">{t.nav.modes}</a></li><li><a href="#overview">{t.nav.overview}</a></li><li><a href="#questions">{t.nav.questions}</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 EVQ</span>
              <LangLink className="footer__lang" long />
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
