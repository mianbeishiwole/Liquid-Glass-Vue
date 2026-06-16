import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/liquid-glass-vue/',
  server: {
    port: 3000
  }
})
