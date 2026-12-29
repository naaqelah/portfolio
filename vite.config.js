import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './', // relative paths, so the site also works in a subfolder such as github.io/portfolio/
  plugins: [react(), tailwindcss()],
})
