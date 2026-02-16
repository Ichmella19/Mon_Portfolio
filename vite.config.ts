import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
    host: true, // ✅ Écoute sur toutes les interfaces
    port: 5173,
    allowedHosts: [
      'mon-portfolio-sruy.onrender.com', // ✅ Votre domaine Render
      '.onrender.com', // ✅ Tous les sous-domaines Render
    ],
    // ✅ Optionnel : Configuration CORS si nécessaire
    cors: true,
  },
})
