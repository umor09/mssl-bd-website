import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Cta from '../components/Cta.jsx'
import ModelList from '../components/ModelList.jsx'
import { makerOf, models } from '../data/models.js'
import { categories, productBySlug, products } from '../data/products.js'
import { findModels } from '../lib/find.js'
import { photos } from '../lib/product-photos.js'

const all = models.map((m) => ({ ...m, category: productBySlug(m.range).category, maker: makerOf(m) }))
const makers = [...new Set(all.map((m) => m.maker))].sort()

export default function Products() {
  const [params, setParams] = useSearchParams()
  const wanted = params.get('category')
  const brand = params.get('brand')
  const [category, setCategory] = useState(null)
  const [maker, setMaker] = useState('')
  const [text, setText] = useState('')

  // Read after mounting, because the prerendered page always lists everything.
  useEffect(() => setCategory(categories.includes(wanted) ? wanted : null), [wanted])
  useEffect(() => setMaker(makers.includes(brand) ? brand : ''), [brand])

  const show = (next) => {
    const wantedNow = Object.entries({ category, brand: maker, ...next }).filter(([, value]) => value)
    setParams(Object.fromEntries(wantedNow), { replace: true, preventScrollReset: true })
  }
  const found = findModels(all, { maker, text })
  const shown = category ? found.filter((m) => m.category === category) : found
  const ranges = products.filter((p) => !category || p.category === category)
  const clear = () => { setText(''); show({ category: null, brand: '' }) }

  return (
    <>
      <section className="title plain">
        <div className="wrap">
          <h1>Products</h1>
          <p>Models we can quote, supply and install, with the maker’s specifications. Prices depend on configuration, so each one is by quotation.</p>
        </div>
      </section>
      <section className="wrap shop">
        <div className="tools">
          <label>Search<input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Name, model or feature" /></label>
          <label>
            Brand
            <select value={maker} onChange={(e) => show({ brand: e.target.value })}>
              <option value="">All brands</option>
              {makers.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
          <div className="filter" role="group" aria-label="Filter by category">
            {[null, ...categories].map((c) => (
              <button key={c ?? 'all'} type="button" aria-pressed={category === c} onClick={() => show({ category: c })}>
                {c ?? 'All categories'} <span>{c ? found.filter((m) => m.category === c).length : found.length}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="count" role="status">{shown.length === 1 ? '1 product' : `${shown.length} products`}</p>
          {shown.length ? <ModelList items={shown} /> : (
            <div className="ready">
              <h2>No product matches</h2>
              <p>We may still be able to supply it. Ask us, or clear the filters.</p>
              <div className="actions">
                <button className="btn dark" type="button" onClick={clear}>Clear filters</button>
                <Link className="more" to="/contact?about=Product%20advice">Ask about a product</Link>
              </div>
            </div>
          )}
          {shown.some((m) => !photos[m.slug]) && <p className="note">Where a photo is not available, a drawing shows the type of product.</p>}
          <h2 className="guides">Buying guides</h2>
          <ul className="also">
            {ranges.map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>)}
          </ul>
        </div>
      </section>
      <Cta title="Not sure which model fits?" text="Describe the workload and we will recommend a configuration." topic="Product advice" />
    </>
  )
}
