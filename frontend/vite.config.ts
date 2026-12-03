/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Fixed dev port from the machine-wide port plan: Vite's default 5173 belongs to
    // another local app. strictPort makes `npm run dev` fail if 5500 is taken, instead
    // of silently moving to the next free port and opening the wrong app.
    port: 5500,
    strictPort: true,
  },
  test: {
    // jsdom gives tests a fake browser (document, window) to render components into.
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
  },
})
