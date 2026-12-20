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

export default defineConfig({
  base: './',
  plugins: [react(), entryFirst],
  // public/assets is the tasteskill kit, served untouched; the app's own bundle lives beside it in dist/app
  build: { assetsDir: 'app' },
})
