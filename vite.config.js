import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative asset paths so the same build works on GitHub Pages
// for a user site (username.github.io) and a project site
// (username.github.io/repository).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
