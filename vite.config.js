import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/mi-web-trading/', // SUSTITUYE 'mi-web-trading' por el nombre exacto de tu repositorio en GitHub
})