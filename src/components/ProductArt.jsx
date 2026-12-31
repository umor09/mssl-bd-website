import { useCallback, useState } from 'react'
import { photoCredits } from '../data/photo-credits.js'
import { backdropStyle, readCorners } from '../lib/backdrop.js'
import Faceplate from './Faceplate.jsx'

const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)
// In development only, a missing photo is looked up in dev-photos/<slug>.
const photoFor = (slug) => photos[slug] ?? (import.meta.env.DEV ? `/dev-photos/${slug}` : null)

// A white frame of one fixed shape. Photos of any size fit inside it whole, and their own
// background is matched to the frame. A drawing stands in when there is no photo.
function Frame({ item, src }) {
  const [look, setLook] = useState(null)
  const ready = useCallback((img) => img?.complete && img.naturalWidth && setLook(backdropStyle(readCorners(img))), [])
  // A cleared photo is always there. A development photo is hidden until it has loaded.
  const shown = src && (look || photos[item.slug])
  return (
    <div className="frame" style={look?.frame}>
      {src && (
        <img
          className="photo" ref={ready} hidden={!shown} src={src} alt={item.name} style={look?.photo}
          onLoad={(e) => ready(e.currentTarget)}
        />
      )}
      {!shown && <Faceplate kind={item.art} />}
    </div>
  )
}

// "credit" shows the line the maker asks for under its photo.
export default function ProductArt({ item, credit }) {
  return (
    <>
      <Frame key={item.slug} item={item} src={photoFor(item.slug)} />
      {credit && photos[item.slug] && photoCredits[item.slug] && <p className="note">{photoCredits[item.slug]}</p>}
    </>
  )
}
