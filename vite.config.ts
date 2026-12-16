import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base './' keeps asset paths portable across GitHub Pages user sites (<user>.github.io)
// and project subpaths (<user>.github.io/<repo>/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
