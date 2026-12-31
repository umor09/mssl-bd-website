import extra from './extra-photos.js'

const cleared = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

// Photo addresses by model slug. A photo in src/assets/products wins over one in dev-photos.
export const photos = Object.fromEntries(
  [extra, cleared].flatMap(Object.entries).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)
