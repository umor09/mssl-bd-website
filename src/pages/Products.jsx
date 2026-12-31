import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Cta from '../components/Cta.jsx'
import Faceplate from '../components/Faceplate.jsx'
import { categories, products } from '../data/products.js'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const wanted = params.get('category')
  const [category, setCategory] = useState(null)

  // Read after mounting, because the prerendered page always lists everything.
  useEffect(() => setCategory(categories.includes(wanted) ? wanted : null), [wanted])

  const choose = (c) => setParams(c ? { category: c } : {}, { replace: true, preventScrollReset: true })
  const shown = category ? products.filter((p) => p.category === category) : products

  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>Products</h1>
          <p>Product ranges we can quote, supply and install. Prices depend on configuration, so each one is by quotation.</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="filter" role="group" aria-label="Filter by category">
            <button type="button" aria-pressed={!category} onClick={() => choose(null)}>All</button>
            {categories.map((c) => (
              <button key={c} type="button" aria-pressed={category === c} onClick={() => choose(c)}>{c}</button>
            ))}
          </div>
          <p className="count" role="status">{shown.length} product ranges</p>
          <ul className="products">
            {shown.map((p) => (
              <li key={p.name}>
                <div className="art"><Faceplate kind={p.art} /></div>
                <h2>{p.name}</h2>
                <p className="maker">{p.maker} · {p.category}</p>
                <p>{p.use}</p>
                <Link className="more" to={`/contact?about=${encodeURIComponent(p.name)}`} aria-label={`Request a price for ${p.name}`}>
                  Request a price
                </Link>
              </li>
            ))}
          </ul>
          <p className="note">Drawings show the type of equipment, not the exact model.</p>
        </div>
      </section>
      <Cta title="Not sure which model fits?" text="Describe the workload and we will recommend a configuration." topic="Product advice" />
    </>
  )
}
