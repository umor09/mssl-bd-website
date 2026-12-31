import { Link } from 'react-router'
import { photo } from '../lib/photos.js'

// The dark opening of a page. "image" is a file name in src/assets/photos.
export default function PageTitle({ title, image, back, children }) {
  return (
    <section className={image ? 'title pictured' : 'title'}>
      {image && <img src={photo(image)} alt="" />}
      <div className="wrap">
        {back && <Link className="back" to={back[0]}>{back[1]}</Link>}
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  )
}
