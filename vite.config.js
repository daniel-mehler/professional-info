import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Served from the root of daniel-mehler.com, not the /professional-info/
  // subfolder github.io used. public/CNAME is what tells Pages to keep the
  // custom domain on each deploy.
  base: '/',
  plugins: [react()],
  build: {
    // Vite inlines small assets as data: URIs. For fonts that would put them
    // outside the Content-Security-Policy's font-src 'self' (see index.html),
    // and the browser blocks them. Emitting every font as a file keeps them
    // same-origin; everything else keeps the default 4 KiB inline limit.
    assetsInlineLimit: (filePath) => (/\.woff2?$/.test(filePath) ? false : undefined),
  },
  server: { port: Number(process.env.PORT) || 5173 },
})
