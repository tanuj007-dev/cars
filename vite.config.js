import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // If the site lives in a subfolder, set e.g. base: '/myapp/'
  base: '/',
  build: {
    // Large vendor bundle (framer-motion, etc.); not an error — silences CLI noise
    chunkSizeWarningLimit: 1200,
  },
})
