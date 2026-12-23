import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // The root of verozroke.vercel.app, or a subfolder on GitHub Pages
  base: process.env.VERCEL ? '/' : '/askatti-bugatti/'
})
