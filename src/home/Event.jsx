import { Board } from './Ad.jsx'
import { Insight } from './Bi.jsx'
import { Entry, JOURNAL } from './Core.jsx'
import { RunSheet } from './Space.jsx'
import { hall } from './art.js'
import { Art, Bd, Hd, Kv, Tile } from './ui.jsx'
import { t } from './copy.js'

// one picture a chapter, each made of that product's own screens
const Shot = ({ p, i, children }) => <div className={'q s-root ev-shot ev-shot--' + p} data-sentra={p} role="img" aria-label={t.event.alt[i]}>{children}</div>
const PICS = [
  <Shot p="space" i={0} key="0"><Tile className="ev-card"><Art className="hall" box="16 0 454 224" svg={hall} /><Hd h="Batik Expo 2026"><Bd tone="acc" i="users">Doors open</Bd></Hd><Kv k="Hall A">11:00 to 17:00</Kv><Kv k="Checked in">412 of 550</Kv><div className="s-bar"><i style={{ '--v': 412 / 550 }} /></div></Tile></Shot>,
  <Shot p="space" i={1} key="1"><Tile className="ev-card"><RunSheet on="13:00" /></Tile></Shot>,
  <Shot p="ad" i={2} key="2"><Tile className="ev-card"><Board on={0} /><Hd h="Batik Expo, main sponsor"><Bd tone="ok" i="check">Signed</Bd></Hd><p className="s-muted">Grosir Segar. Stage backdrop, 200 tickets, Facade LED for 13 days</p><ul className="jr"><Entry e={JOURNAL[3]} /></ul></Tile></Shot>,
  <Shot p="bi" i={3} key="3"><Tile className="ev-card"><Insight /></Tile></Shot>,
]

export default function Event() {
  return (
    <section className="section" id="event" style={{ '--h': 2 }} data-moment="pinned-chapters" aria-labelledby="event-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <div className="stack-4 ev-head"><h2 id="event-h">{t.event.h2}</h2><p className="t-lead">{t.event.say}</p></div>
          <ol className="mo-pc__steps">
            {t.event.steps.map(([h, p], i) => (
              <li className="mo-pc__step" key={h}><h3>{h}</h3><p>{p}</p><figure className="mo-pc__visual mo-pc__visual--lit ev-vis">{PICS[i]}</figure></li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  )
}
