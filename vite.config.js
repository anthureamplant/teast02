import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: 'https://github.com/anthureamplant/website.git',
  plugins: 
  [
    react(),
    tailwindcss(), // 2. Add it here
  ],
})

