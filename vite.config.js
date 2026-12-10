import { env } from 'node:process'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const siteOrigin = (
  env.URL ||
  env.DEPLOY_PRIME_URL ||
  'http://localhost:5173'
).replace(/\/+$/, '')

const siteOriginPlugin = {
  name: 'forma-site-origin',
  transformIndexHtml(html) {
    return html.replace(/__SITE_ORIGIN__/g, siteOrigin)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteOriginPlugin],
})
