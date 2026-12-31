// Background photos in src/assets/photos, by file name. A service uses the photo named after its slug.
// Sources and licence: src/assets/photos/CREDITS.md
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, import: 'default' })

export const photo = (name) => files[`../assets/photos/${name}.webp`]
