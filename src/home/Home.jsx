import { Arrow, Chevron, LangLink, MenuButton, ThemeButton } from '../ui/Bar.jsx'
import { SceneDefs } from '../ui/Scene.jsx'
import Logo from '../ui/Logo.jsx'
import Ad from './Ad.jsx'
import Bi from './Bi.jsx'
import Core from './Core.jsx'
import Dine from './Dine.jsx'
import Estate from './Estate.jsx'
import Event from './Event.jsx'
import Gains from './Gains.jsx'
import Property from './Hero.jsx'
import ProductMap from './Map.jsx'
import Rent from './Rent.jsx'
import Space from './Space.jsx'
import Volt from './Volt.jsx'
import { Dot } from './ui.jsx'
import { t } from './copy.js'

/* type: software (page type software, site-kind software). The sentra ecosystem home; the Volt page is src/App.jsx.
   deal: hero centred (after triptych and collage), nav nav-mega, close close-word (the ecosystem logo's own word),
         footer footer-statement, buttons tonal, lit ground sky: the last five kept from the Volt page, one system
   palette: the client's own (sentra ecosystem design system: slate-50 ground, ink #011C3F, orange dot) through start.mjs
            brand, in public/brand.css. pairing: Poppins and Inter, pinned by the brand book over a dealt pairing.
   moments: word-highlight on the map's sentence; pinned-chapters on #event. Left out of the deal: marquee-row (the brand
            book: nothing loops for decoration), iris-opens, line-carries-colour and lines-rise (they hide words until they
            are scrolled to), counter-rolls (the page has no row of proof figures), and the photograph moments (no photographs).
   motion: product screens answer the visitor (one interaction each); the queue runs in #volt and in the hero's figure;
           the map steps until it is picked; the Atrium LED plays its loop. Each has its stop. */

const HomeLink = () => <a className="nav__logo" href="#top"><Logo n="ecosystem" h={32} eager /></a>
const Feats = ({ list }) => <ul className="feats">{list.map((f) => <li key={f}>{f}</li>)}</ul>

// a product's section: its words, then its own screens. row: the words across the top; side: beside the screens on a desk
function Product({ id, side, children, link }) {
  const { h2, say, does } = t[id]
  return (
    <section className="section prod" id={id} data-side={side || undefined} aria-labelledby={id + '-h'}>
      <div className="wrap">
        <div className="grid grid--top prod__head">
          <h2 className="span-5" id={id + '-h'}>{h2}</h2>
          <div className="span-7 start-6 stack-4"><p className="t-lead">{say}</p><Feats list={does} />{link}</div>
        </div>
        {side ? <div className="prod__side">{children}</div> : children}
      </div>
    </section>
  )
}

const MenuItem = ({ p: [id, name, runs] }) => <a href={'#' + id}><b className="menu-p"><span className="q"><Dot p={id} /></span>Sentra {name}</b><span>{runs}</span></a>

export default function Home() {
  const [run, read] = [t.products.slice(0, 6), t.products.slice(6)]
  return (
    <>
      <SceneDefs />
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">{t.nav.skip}</a>
          <HomeLink />
          <nav className="nav__links" aria-label={t.nav.label}>
            <div className="nav__item">
              <a className="nav__link" href="#map">{t.nav.products} <Chevron /></a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-6 menu-col--two"><p className="t-label">{t.nav.run}</p>{run.map((p) => <MenuItem key={p[0]} p={p} />)}</div>
                  <div className="menu-col span-3"><p className="t-label">{t.nav.read}</p>{read.map((p) => <MenuItem key={p[0]} p={p} />)}</div>
                  <a className="menu-card span-3 start-10" href="volt/">
                    <div className="panel"><div className="q q-menu-ticket" data-sentra="volt" data-theme="dark" role="img" aria-label={t.nav.ticket}><b className="q-num" lang={t.mock}>A-024</b><span lang={t.mock}>3 ahead · ~12 min</span></div></div>
                    <span className="t-card">{t.volt.link}</span>
                    <span className="t-small muted">{t.volt.h2}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item"><a className="nav__link" href="#map">{t.nav.connects}</a></div>
            <div className="nav__item"><a className="nav__link" href="#event">{t.nav.event}</a></div>
            <div className="nav__item"><LangLink t={t} className="nav__link nav__lang" /></div>
            <div className="nav__item"><ThemeButton t={t} /></div>
          </nav>
          <MenuButton t={t} />
        </div>
      </header>

      <main id="top">
        <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text">
            <div className="hero__c">
              <h1 id="hero-h">{t.hero.h1}</h1>
              <p className="hero__lead">{t.hero.lead}</p>
              <div className="btn-row"><a className="btn btn--primary" href="#map">{t.hero.go}</a><a className="btn btn--secondary" href="volt/">{t.hero.volt}</a></div>
              <p className="hero__proof">{t.hero.proof}</p>
            </div>
            <Property />
          </div></div>
        </section>

        <section className="section" id="map" data-moment="word-highlight" aria-labelledby="map-h">
          <div className="wrap">
            <div className="section-head map-head">
              <h2 id="map-h">{t.map.h2}</h2>
              <p className="mo-wh__text">{t.map.say[0]}<strong>{t.map.say[1]}</strong>{t.map.say[2]}</p>
            </div>
            <ProductMap />
          </div>
        </section>

        <Product id="dine"><Dine /></Product>
        <Product id="rent" side><Rent /></Product>
        <Product id="volt" link={<p><a className="link" href="volt/">{t.volt.link}</a></p>}><Volt /></Product>
        <Product id="space"><Space /></Product>
        <Product id="ad" side><Ad /></Product>
        <Product id="estate"><Estate /></Product>
        <Product id="bi" side><Bi /></Product>
        <Product id="core" side><Core /></Product>
        <Event />

        <Gains />
      </main>

      <footer className="footer closing footer--statement" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div><h2 id="close-h">{t.close.h2}</h2><p className="t-lead">{t.close.lead}</p></div>
              <a className="btn btn--primary" href="#map">{t.hero.go}<Arrow /></a>
            </div>
            <div className="close__word" aria-hidden="true"><Logo n="ecosystem" set="word" alt="" /></div>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top"><Logo n="ecosystem-lockup" h={48} alt="sentra ecosystem, powered by Stageholder" /></a>
                <p className="footer__lede">{t.close.lede}</p>
              </div>
              <div className="span-3 start-7 footer__col"><h3>{t.nav.products}</h3><ul>{run.map(([id, n]) => <li key={id}><a href={'#' + id}>Sentra {n}</a></li>)}</ul></div>
              <div className="span-3 start-10 footer__col"><h3>{t.close.more}</h3><ul>{read.map(([id, n]) => <li key={id}><a href={'#' + id}>Sentra {n}</a></li>)}<li><a href="#map">{t.nav.connects}</a></li><li><a href="#event">{t.nav.event}</a></li><li><a href="volt/">{t.hero.volt}</a></li></ul></div>
            </div>
            <div className="footer__legal"><span>&copy; 2026 Sentra</span><LangLink t={t} className="footer__lang" long /></div>
          </div>
        </div>
      </footer>
    </>
  )
}
