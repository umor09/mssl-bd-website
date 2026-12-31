import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import Cta from '../components/Cta.jsx'
import ModelList from '../components/ModelList.jsx'
import { models } from '../data/models.js'
import { categories, productBySlug } from '../data/products.js'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const wanted = params.get('category')
  const [category, setCategory] = useState(null)

  // Read after mounting, because the prerendered page always lists everything.
  useEffect(() => setCategory(categories.includes(wanted) ? wanted : null), [wanted])

  const choose = (c) => setParams(c ? { category: c } : {}, { replace: true, preventScrollReset: true })
  const shown = category ? models.filter((m) => productBySlug(m.range).category === category) : models

  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>Products</h1>
          <p>Models we can quote, supply and install, with the maker’s specifications. Prices depend on configuration, so each one is by quotation.</p>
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
          <p className="count" role="status">{shown.length} products</p>
          <ModelList items={shown} />
          <p className="note">Illustrations show the product type, not the exact model.</p>
        </div>
      </section>
      <Cta title="Not sure which model fits?" text="Describe the workload and we will recommend a configuration." topic="Product advice" />
    </>
  )
}
