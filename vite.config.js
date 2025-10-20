import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ngrok kullanıyorsan bu değişkeni doldur, yoksa boş bırak
const NGROK_HOST = ''; // 'a406b41e9cfc.ngrok-free.app'

// Ngrok aktifse özel ayarlar, değilse basit localhost ayarları
const serverConfig = NGROK_HOST
    ? {
          host: true,
          port: 5173,
          allowedHosts: [NGROK_HOST],
          origin: `https://${NGROK_HOST}`,
          hmr: {
              host: NGROK_HOST,
              protocol: 'wss',
              clientPort: 443,
          },
      }
    : {
          host: true,
          port: 5173,
      };

export default defineConfig({
    plugins: [react()],
    server: serverConfig,
});
