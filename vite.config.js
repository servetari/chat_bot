// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Rezerve ngrok alan adını compose/.env ile geçebilirsin:
// NGROK_DOMAIN=my-chat.ngrok-free.app
const NGROK_HOST = process.env.NGROK_DOMAIN || process.env.VITE_NGROK_DOMAIN || undefined

export default defineConfig({
  plugins: [
    react(), // enable React fast refresh + automatic JSX runtime
  ],
  server: {
    host: true,
    port: 5173,

    // Dış host’u beyaz listeye al (ngrok ve lokal)
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '.ngrok-free.app',
      '.ngrok-free.dev',
      // Rezerve bir subdomain’in varsa onu da ekle:
      // (undefined ise eklenmez)
      ...(NGROK_HOST ? [NGROK_HOST] : []),
    ],

    // HMR’ı ngrok üzerinden sorunsuz çalıştır
    // (rezerve domain yoksa bırak Vite varsayılanı kullansın)
    hmr: NGROK_HOST
      ? {
          host: NGROK_HOST,
          protocol: 'wss',
          clientPort: 443,
        }
      : undefined,
  },
})
