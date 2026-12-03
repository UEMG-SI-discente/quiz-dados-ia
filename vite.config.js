import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' faz o site funcionar em qualquer endereço do GitHub Pages
// (ex.: https://organizacao.github.io/quiz-dados-ia/) sem configurar nada.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
