import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' keeps file paths relative so the built site works on any host
export default defineConfig({
  plugins: [react()],
  base: './',
})
