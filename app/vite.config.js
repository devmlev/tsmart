import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Proxy /shelly-api/* → https://<server>/
      // Usage: set serverUri to "shelly-api" in the form and pass the real host via X-Shelly-Host header.
      // Alternatively, deploy with CORS headers on the Shelly Cloud side (they support it).
    },
  },
})
