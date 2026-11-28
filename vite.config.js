import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Actions sets BASE_PATH to the repository path.
  // Local development and Vercel use "/".
  base: process.env.BASE_PATH || '/',
})
