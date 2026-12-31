import { Link } from 'react-router'
import { photo } from '../lib/photos.js'

export default function ServiceList({ items }) {
  return (
    <ul className="services">
      {items.map((s) => (
        <li key={s.slug}>
          <div className="view"><img src={photo(s.slug)} alt="" loading="lazy" width="1200" height="800" /></div>
          <h3><Link to={`/services/${s.slug}`}>{s.name}</Link></h3>
          <p>{s.short}</p>
        </li>
      ))}
    </ul>
  )
}
