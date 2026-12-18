import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: ['frontend_app', 'full-nominated-teaches-easily.trycloudflare.com'],
    watch: {
      usePolling: true, // Obligatoire sur Windows + Docker pour détecter les changements
    },
  },
})