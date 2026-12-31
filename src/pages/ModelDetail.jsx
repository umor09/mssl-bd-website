import { Link, useParams } from 'react-router'
import CompanyFact from '../components/CompanyFact.jsx'
import Cta from '../components/Cta.jsx'
import ModelList from '../components/ModelList.jsx'
import ProductArt from '../components/ProductArt.jsx'
import { fullName, makerOf, modelBySlug, modelsIn } from '../data/models.js'
import { productBySlug } from '../data/products.js'
import NotFound from './NotFound.jsx'

export default function ModelDetail() {
  const { slug, model: modelSlug } = useParams()
  const model = modelBySlug(slug, modelSlug)
  if (!model) return <NotFound />
  const range = productBySlug(model.range)
  const others = modelsIn(model.range).filter((m) => m !== model)
  const topic = fullName(model)

  return (
    <>
      <section className="title plain product-title model">
        <div className="wrap">
          <nav className="trail" aria-label="Breadcrumb">
            <Link to="/products">Products</Link>
            <Link to={`/products?category=${encodeURIComponent(range.category)}`}>{range.category}</Link>
            <Link to={`/products/${range.slug}`}>{range.name}</Link>
          </nav>
          <div><ProductArt item={model} credit /></div>
          <div>
            <h1>{model.name}</h1>
            <p>{model.summary}</p>
            <dl className="keys">
              <div><dt>Model</dt><dd>{model.model}</dd></div>
              <div><dt>Brand</dt><dd>{makerOf(model)}</dd></div>
              {model.specs.slice(0, 2).map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
            <div className="actions">
              <Link className="btn" to={`/contact?about=${encodeURIComponent(topic)}`}>Request a price</Link>
              <span className="call">or call <CompanyFact field="phone" /></span>
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap detail">
          <div>
            <h2>Specifications</h2>
            <dl className="facts one">
              {model.specs.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
            <p className="note">
              From the <a href={model.source}>maker’s published information</a>, December 2026. Maximum figures
              depend on the configuration. Your quotation lists the exact part numbers.
            </p>
          </div>
          <aside>
            <h2>What to send us for a price</h2>
            <ul>{range.ask.map((a) => <li key={a}>{a}</li>)}</ul>
          </aside>
        </div>
      </section>
      {others.length > 0 && (
        <section className="band ice">
          <div className="wrap">
            <div className="head">
              <h2>Compare with</h2>
              <p><Link to={`/products/${range.slug}`}>How to choose in this range</Link></p>
            </div>
            <ModelList items={others} heading="h3" />
          </div>
        </section>
      )}
      <Cta title="Is this the right model?" text="Tell us the workload and we will check the size and options with you." topic={topic} />
    </>
  )
}
