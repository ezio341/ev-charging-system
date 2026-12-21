// The page's theme is <html data-theme>, set before the first paint by index.html's head script (the stored choice,
// else the device's setting). A switch stores the choice, so it holds across reloads and the other language's page.
const root = document.documentElement
const BAR = { light: '#f4f7fa', dark: '#101820' }

export const isDark = () => root.dataset.theme === 'dark'

export function setTheme(next) {
  root.dataset.theme = next
  try { localStorage.setItem('evq-theme', next) } catch { /* storage off: this visit only */ }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BAR[next])
  // the kit's pieces that read the palette when they mounted, refreshed the kit's own way:
  // backgrounds.js (data-mode and the grounds' strength) through its own detect()
  window.tasteBackgrounds?.detect()
  // system.js lit each effect's frame with the ground at load (data-fx-palette and the frame's colour; the page sets no
  // palette of its own): the new ground on each, then the kit's ui.grounds() draws every ground again in it ("call it
  // again after a theme change"); one still waiting to scroll into view mounts in it (the display's grain-gradient)
  const cs = getComputedStyle(root), g = (k) => cs.getPropertyValue(`--ground-${k}`).trim()
  const ground = { bg: g('bg'), surface: g('surface'), ink: g('ink'), muted: g('muted'), accent: g('accent') }
  const lit = document.querySelectorAll('[data-fx][data-fx-palette]')
  lit.forEach((el) => {
    el.dataset.fxPalette = JSON.stringify(ground)
    el.style.backgroundColor = ground.bg
  })
  const kit = document.querySelector('script[src*="assets/system.js"]')
  if (lit.length && kit) {
    const at = (f) => new URL(f, kit.src).href
    Promise.all([import(/* @vite-ignore */ at('ui/ui.js')), import(/* @vite-ignore */ at('effects/fx.js'))])
      .then(([ui, fx]) => ui.default.grounds(document, fx.default))
      .catch((e) => console.warn('theme: grounds', e))
  }
  // diagram.js marks its ground dark or light from its ink when it builds (darkGround): the same test on the new ink
  document.querySelectorAll('.dg[data-ground]').forEach((el) => {
    const [r, gr, b] = (getComputedStyle(el).color.match(/[\d.]+/g) || [0, 0, 0]).map(Number)
    el.dataset.ground = (0.2126 * r + 0.7152 * gr + 0.0722 * b) / 255 > 0.5 ? 'dark' : 'light'
  })
}
