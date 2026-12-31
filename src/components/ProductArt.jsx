import { useState } from 'react'
import { photoCredits } from '../data/photo-credits.js'
import Faceplate from './Faceplate.jsx'

const files = import.meta.glob('../assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const photos = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]),
)

function Drawing({ item, note }) {
  return (
    <>
      <Faceplate kind={item.art} />
      {note && <p className="note">{note}</p>}
    </>
  )
}

// Development only: tries dev-photos/<slug> and keeps the drawing when there is no file.
function DevPhoto({ item, note }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <>
      <img
        className="photo" hidden={!loaded} src={`/dev-photos/${item.slug}`} alt={item.name}
        onLoad={() => setLoaded(true)} onError={() => setLoaded(false)}
      />
      {loaded ? note && <p className="note">Development photo. Not cleared for the public site.</p> : <Drawing item={item} note={note} />}
    </>
  )
}

// Shows the cleared photo when there is one, and the drawing when there is not.
export default function ProductArt({ item, note }) {
  const photo = photos[item.slug]
  if (photo) {
    const credit = photoCredits[item.slug]
    return (
      <>
        <img className="photo" src={photo} alt={item.name} />
        {credit && <p className="note">{credit}</p>}
      </>
    )
  }
  return import.meta.env.DEV ? <DevPhoto key={item.slug} item={item} note={note} /> : <Drawing item={item} note={note} />
}
