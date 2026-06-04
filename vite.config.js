import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'




// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    //StaleWhileRevalidate
    VitePWA({
      
      registerType: 'autoUpdate',
      manifest: false,
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /https:\/\/donnees\.montreal\.ca\/api/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'api-alertes',
            },
          },
        ],
      },
    }),
  ],
})