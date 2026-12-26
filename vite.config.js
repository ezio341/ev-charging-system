import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vite appends the built entry to the end of <head>, after the kit's modules. Module scripts run in document
// order and the kit reads the markup React renders, so the entry goes back in front of them.
const entryFirst = {
  name: 'entry-before-kit',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      const entry = html.match(/\s*<script type="module" crossorigin src="[^"]*\/app\/[^"]+"><\/script>/)
      if (!entry) return html
      return html.replace(entry[0], '').replace(/<script type="module" src="[^"]*assets\/system\.js">/, (kit) => entry[0].trim() + '\n' + kit)
    },
  },
}

// The Indonesian pages at /id/ and /id/volt/: each built English page with its language, its head copy and share image,
// and every relative path one folder up, so each head is kept in one place (index.html, volt/index.html) and the two
// languages cannot drift apart. The app reads <html lang> and picks its strings (src/copy.js, src/home/copy.js).
const ID_HEAD = {
  'index.html': [
    ['Sentra ecosystem: property management software in eight products', 'Sentra ecosystem: software manajemen properti dalam delapan produk'],
    ['Sentra runs one property with eight products: food and beverage, tenants, EV charging, events, advertising, facilities, analytics and finance, on one shared data layer.',
      'Sentra menjalankan satu properti dengan delapan produk: makanan dan minuman, tenant, charging EV, acara, iklan, fasilitas, analitik, dan keuangan, di satu data layer bersama.'],
    ['Eight products run one property and share one data and integration layer.', 'Delapan produk menjalankan satu properti di atas satu data layer bersama.'],
    ['share.jpg"', 'share-id.jpg"'],
  ],
  'volt/index.html': [
    ['Sentra Volt: charging queue software for EV stations', 'Sentra Volt: aplikasi antrean charging untuk SPKLU'],
    ["Sentra Volt runs one charging queue across the driver's phone, the operator's Station App and a public Queue Display.",
      'Sentra Volt menjalankan satu antrean charging di ponsel pengemudi, Station App milik operator, dan Queue Display publik.'],
    ["One charging queue on the driver's phone, the Station App and the Queue Display.",
      'Satu antrean charging di ponsel pengemudi, Station App, dan Queue Display.'],
    ['share-volt.jpg"', 'share-volt-id.jpg"'],
  ],
}
const toIndonesian = (html, page) => {
  for (const [from, to] of [['<html lang="en"', '<html lang="id"'], ...ID_HEAD[page]]) {
    if (!html.includes(from)) throw new Error(`indonesian-page: ${page} no longer has ${from}`)
    html = html.replaceAll(from, to)
  }
  return html
}
const isId = /^\/id(\/volt)?\/(index\.html)?(\?|$)/
const indonesian = {
  name: 'indonesian-page',
  enforce: 'post', // after Vite has written the English pages into the bundle
  generateBundle(_, bundle) {
    for (const page of Object.keys(ID_HEAD)) {
      const up = page.includes('/') ? '../' : './'
      const html = String(bundle[page].source).replaceAll(`="${up}`, up === './' ? '="../' : '="../../')
      this.emitFile({ type: 'asset', fileName: 'id/' + page, source: toIndonesian(html, page) })
    }
  },
  // the dev server has no bundle: it serves the English file at the Indonesian address (the page's own links are relative,
  // so an address without its last slash is sent to the one with it)
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (/^\/(volt|id|id\/volt)(\?|$)/.test(req.url)) return res.writeHead(302, { location: req.url.replace(/(?=\?|$)/, '/') }).end()
      if (isId.test(req.url)) req.url = req.url.replace(/^\/id\/(volt\/)?(index\.html)?/, '/$1index.html')
      next()
    })
  },
  // 'pre', on the source head, before Vite's own pass rewrites its paths
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      if (ctx.server && isId.test(ctx.originalUrl || '')) return toIndonesian(html, ctx.path.includes('volt') ? 'volt/index.html' : 'index.html')
    },
  },
}

export default defineConfig({
  base: './',
  plugins: [react(), entryFirst, indonesian],
  // public/assets is the tasteskill kit, served untouched; the app's own bundle lives beside it in dist/app
  build: { assetsDir: 'app', rolldownOptions: { input: { home: 'index.html', volt: 'volt/index.html' } } },
})
