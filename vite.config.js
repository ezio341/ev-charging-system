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

// The Indonesian page at /id/: the built English page with its language, its head copy and share image, and every
// relative path one folder up, so the head is kept in one place (index.html) and the two pages cannot drift apart.
// The app reads <html lang> and picks its strings (src/copy.js).
const ID_HEAD = [
  ['<html lang="en"', '<html lang="id"'],
  ['EVQ: charging queue software for EV stations', 'EVQ: aplikasi antrean pengisian daya untuk SPKLU'],
  ["EVQ runs one charging queue across the driver's phone, the operator's Station App and a public Queue Display.",
    'EVQ menjalankan satu antrean pengisian daya di ponsel pengemudi, Station App milik operator, dan Queue Display publik.'],
  ["One charging queue on the driver's phone, the Station App and the Queue Display.",
    'Satu antrean pengisian daya di ponsel pengemudi, Station App, dan Queue Display.'],
  ['content="share.jpg"', 'content="../share-id.jpg"'],
]
const toIndonesian = (html) => {
  for (const [from, to] of ID_HEAD) {
    if (!html.includes(from)) throw new Error('indonesian-page: the English head no longer has ' + from)
    html = html.replaceAll(from, to)
  }
  return html
}
const indonesian = {
  name: 'indonesian-page',
  enforce: 'post', // after Vite has written the English page into the bundle
  generateBundle(_, bundle) {
    const en = bundle['index.html']
    if (!en) return
    this.emitFile({ type: 'asset', fileName: 'id/index.html', source: toIndonesian(String(en.source).replace(/(href|src)="\.\//g, '$1="../')) })
  },
  // the dev server has no bundle: its HTML fallback hands /id/ the root index.html, whose paths are absolute. 'pre', on
  // the source head, before Vite's own pass turns share.jpg into /share.jpg
  transformIndexHtml: {
    order: 'pre',
    handler(html, ctx) {
      if (ctx.server && /^\/id(\/|\?|$)/.test(ctx.originalUrl || '')) return toIndonesian(html)
    },
  },
}

export default defineConfig({
  base: './',
  plugins: [react(), entryFirst, indonesian],
  // public/assets is the tasteskill kit, served untouched; the app's own bundle lives beside it in dist/app
  build: { assetsDir: 'app' },
})
