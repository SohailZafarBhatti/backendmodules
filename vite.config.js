import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allow access via localhost and LAN IP
    port: 5173,
  },
  preview: {
    host: true,
    port: 5173,
  },
})


