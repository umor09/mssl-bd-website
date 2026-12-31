import { createReadStream, existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

const photoFolder = join(fileURLToPath(new URL('.', import.meta.url)), 'dev-photos')
const types = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

// Serves dev-photos/<model slug>.<type> at /dev-photos/<model slug>, only in "npm run dev".
const devPhotos = {
  name: 'dev-photos',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/dev-photos', (req, res) => {
      const slug = /^\/([a-z0-9-]+)(?:\?.*)?$/.exec(req.url)?.[1]
      const type = slug && Object.keys(types).find((t) => existsSync(join(photoFolder, `${slug}.${t}`)))
      if (!type) {
        // An empty answer, so that a missing photo is not reported as an error.
        res.statusCode = 204
        return res.end()
      }
      res.setHeader('Content-Type', types[type])
      res.setHeader('Cache-Control', 'no-cache')
      createReadStream(join(photoFolder, `${slug}.${type}`)).pipe(res)
    })
  },
}

// "preview" mode packs the whole site into one HTML file that can be shared for review.
export default defineConfig(({ mode }) => ({
  plugins: [react(), devPhotos, mode === 'preview' && viteSingleFile()],
}))
