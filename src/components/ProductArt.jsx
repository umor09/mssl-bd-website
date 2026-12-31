import { photoCredits } from '../data/photo-credits.js'
import Faceplate from './Faceplate.jsx'

const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)

// Shows the photo when there is one, and the drawing when there is not.
export default function ProductArt({ item, note }) {
  const photo = photos[item.slug]
  const caption = photo ? photoCredits[item.slug] : note
  return (
    <>
      {photo ? <img className="photo" src={photo} alt={item.name} /> : <Faceplate kind={item.art} />}
      {caption && <p className="note">{caption}</p>}
    </>
  )
}
