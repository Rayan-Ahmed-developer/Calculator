import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // <-- Sahi naam yeh hai
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})