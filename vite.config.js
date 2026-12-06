import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // The project is deployed as the GitHub user site, so /assignment3 and
  // /assignment4 are available directly at the domain root.
  base: '/',
})
