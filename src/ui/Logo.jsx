// The supplied logo files (never retyped or redrawn): the ink file on a light ground, its -white file on a dark one
// (site.css shows the one the nearest theme asks for). h is the file box's height; the brand book's least is 24px.
// Each file is about 2x the size it is shown at: set="bar" is the bar's, a -sm file is a phone's (the map's 24px tiles),
// or for a close word a desk's, where it keeps to half the .wrap.
const FILE = import.meta.glob('../logos/*.png', { eager: true, import: 'default' })
const W = { ad: 1019, bi: 958, core: 1215, dine: 1189, ecosystem: 1831, 'ecosystem-lockup': 1750, estate: 1366, rent: 1175, space: 1317, volt: 1148 }
const src = (f) => FILE[`../logos/${f}.png`]

export default function Logo({ n, h = 28, alt = 'sentra ' + n, set = 'sentra', eager }) {
  const img = (cls, f) => {
    const sm = src(f + '-sm')
    const i = <img className={sm ? undefined : cls} src={src(f)} alt={alt} width={W[n]} height="240" loading={eager ? undefined : 'lazy'} decoding="async" />
    return sm ? <picture className={cls}><source media={set === 'word' ? '(min-width: 1280px)' : '(max-width: 639px)'} srcSet={sm} />{i}</picture> : i
  }
  return <span className="s-logo" style={{ '--h': h + 'px', '--w': W[n] }}>{img('lt', `${set}-${n}`)}{img('dk', `${set}-${n}-white`)}</span>
}
