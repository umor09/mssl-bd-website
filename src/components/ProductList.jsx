import { Link } from 'react-router'
import Faceplate from './Faceplate.jsx'

export default function ProductList({ items, heading: Heading = 'h2' }) {
  return (
    <ul className="products">
      {items.map((p) => (
        <li key={p.slug}>
          <div className="art"><Faceplate kind={p.art} /></div>
          <Heading><Link to={`/products/${p.slug}`}>{p.name}</Link></Heading>
          <p className="maker">{p.maker} · {p.category}</p>
          <p>{p.use}</p>
        </li>
      ))}
    </ul>
  )
}
