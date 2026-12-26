import Icon from '../ui/Icon.jsx'
import { LAYER } from './Map.jsx'
import { Bd, Dot, Hd, Kv, Tile, rp } from './ui.jsx'
import { t } from './copy.js'

// the five gains as named terms, and beside them the lines of the products' screens they come from (the Ad, Estate, Rent
// and BI cards and the map)
export default function Gains() {
  return (
    <section className="section" id="gains" aria-labelledby="gains-h">
      <div className="wrap">
        <div className="grid grid--top gains">
          <div className="span-5 gains__text">
            <h2 id="gains-h">{t.gains.h2}</h2>
            <dl className="gains__list">{t.gains.list.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div className="span-7 start-6 panel gains__pic" data-visual>
            <div className="q s-root gn-set" role="img" aria-label={t.gains.alt}>
              <div className="gn-pair">
                <div className="q gn-t" data-sentra="estate"><Tile><Hd h="Lift lobby screen 3 is dark" /><Bd tone="info" i="screen">From Ad</Bd><Kv k="WO-2215, assigned to">Dewi</Kv></Tile></div>
                <div className="q gn-t" data-sentra="rent"><Tile><Hd h="Kopi Pagi"><span className="s-muted s-sm">L1-07, F&B</span></Hd><Kv k="Sales to date">{rp(164e6)}</Kv><Kv k="8% share due" className="due">{rp(568e4)}</Kv></Tile></div>
              </div>
              <div className="q gn-t" data-sentra="bi"><Tile><Hd h="Dine earns 31% more on event days" /><Kv k="Event days, 9 in December">Rp 27.8 m a day</Kv><div className="s-bar"><i style={{ '--v': 0.92 }} /></div><Kv k="Other days, 17">Rp 21.3 m a day</Kv><div className="s-bar" data-low=""><i style={{ '--v': 0.7 }} /></div></Tile></div>
              <Tile className="gn-layer" data-theme="dark"><ul className="gn-list">{t.products.map(([p, n]) => <li key={p}><Dot p={p} />Sentra {n}</li>)}</ul><ul className="gn-list">{LAYER.map(([i, n]) => <li key={n}><Icon n={i} />{n}</li>)}</ul></Tile>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
