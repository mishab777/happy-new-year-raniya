import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works on any host or sub-folder.
export default defineConfig({ base: './', server: { host: '127.0.0.1', port: 2028, open: true }, plugins: [react()] })
