import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import svgr from "vite-plugin-svgr"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    svgr(),
  ],
  // Duas páginas: o portfólio e o currículo (/curriculo/)
  build: {
    rollupOptions: {
      input: ['index.html', 'curriculo/index.html'],
    },
  },
})
