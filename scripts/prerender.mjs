// Writes one static HTML file per page, so search engines and link previews
// see real content and any static host can serve the site.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { render, paths, metaFor } = await import(
  pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href
)
const template = await readFile(join(root, 'dist/index.html'), 'utf8')
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function page(path) {
  const { title, description } = metaFor(path)
  const tags = [
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
  ].join('\n    ')
  const html = render(path)
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace('<!--page-meta-->', () => tags)
    .replace('<!--page-html-->', () => html)
}

for (const path of paths) {
  const file = join(root, 'dist', path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(path))
}
await writeFile(join(root, 'dist/404.html'), page('/404'))
await rm(join(root, 'dist-ssr'), { recursive: true })
console.log(`Prerendered ${paths.length} pages and 404.html`)
