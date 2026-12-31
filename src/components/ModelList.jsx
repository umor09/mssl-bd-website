import { Link } from 'react-router'
import { productBySlug } from '../data/products.js'
import ProductArt from './ProductArt.jsx'

export default function ModelList({ items, heading: Heading = 'h2' }) {
  return (
    <ul className="products">
      {items.map((m) => (
        <li key={m.slug}>
          <div className="art"><ProductArt item={m} /></div>
          <Heading><Link to={`/products/${m.range}/${m.slug}`}>{m.name}</Link></Heading>
          <p className="maker">{productBySlug(m.range).category} · Model {m.model}</p>
          <p>{m.summary}</p>
        </li>
      ))}
    </ul>
  )
}
