import { Link } from 'react-router'
import { modelsIn } from '../data/models.js'
import ProductArt from './ProductArt.jsx'

// Product ranges, each pictured by its first model.
export default function ProductList({ items, heading: Heading = 'h2' }) {
  return (
    <ul className="products">
      {items.map((p) => (
        <li key={p.slug}>
          <ProductArt item={modelsIn(p.slug)[0]} />
          <div className="text">
            <p className="maker">{p.category}</p>
            <Heading><Link to={`/products/${p.slug}`}>{p.name}</Link></Heading>
            <p>{p.use}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
