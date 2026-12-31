import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// "preview" mode packs the whole site into one HTML file that can be shared for review.
export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === 'preview' && viteSingleFile()],
}))
