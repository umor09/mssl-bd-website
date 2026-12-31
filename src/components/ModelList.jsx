import { Link } from 'react-router'
import { makerOf } from '../data/models.js'
import ProductArt from './ProductArt.jsx'

export default function ModelList({ items, heading: Heading = 'h2' }) {
  return (
    <ul className="products">
      {items.map((m) => (
        <li key={m.slug}>
          <ProductArt item={m} />
          <div className="text">
            <p className="maker">{makerOf(m)}</p>
            <Heading><Link to={`/products/${m.range}/${m.slug}`}>{m.name}</Link></Heading>
            <p>{m.summary}</p>
            <dl>
              {m.specs.slice(0, 2).map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
        </li>
      ))}
    </ul>
  )
}
