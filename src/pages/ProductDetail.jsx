import { Link, useParams } from 'react-router'
import Cta from '../components/Cta.jsx'
import Faceplate from '../components/Faceplate.jsx'
import ModelList from '../components/ModelList.jsx'
import ProductList from '../components/ProductList.jsx'
import ServiceList from '../components/ServiceList.jsx'
import { modelsIn } from '../data/models.js'
import { productBySlug, products } from '../data/products.js'
import { serviceBySlug } from '../data/services.js'
import NotFound from './NotFound.jsx'

export default function ProductDetail() {
  const product = productBySlug(useParams().slug)
  if (!product) return <NotFound />
  const others = products.filter((p) => p.category === product.category && p !== product)

  return (
    <>
      <section className="title product-title">
        <div className="wrap">
          <div>
            <Link className="back" to="/products">All products</Link>
            <h1>{product.name}</h1>
            <p>{product.intro}</p>
            <div className="actions">
              <Link className="btn" to={`/contact?about=${encodeURIComponent(product.name)}`}>Request a price</Link>
            </div>
          </div>
          <div>
            <Faceplate kind={product.art} />
            <p className="note">Illustration of the product type.</p>
          </div>
        </div>
      </section>
      <section className="band ice">
        <div className="wrap">
          <div className="head"><h2>Models</h2><p>Common choices. Ask us about others in the range.</p></div>
          <ModelList items={modelsIn(product.slug)} heading="h3" />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>At a glance</h2></div>
          <dl className="facts">
            {product.facts.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
          <p className="note">Options vary by model and change over time. The quotation lists the exact specification.</p>
        </div>
      </section>
      <section className="band ice">
        <div className="wrap detail">
          <div>
            <h2>Choosing the right one</h2>
            <dl>
              {product.choosing.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
          <aside>
            <h2>What to send us for a price</h2>
            <ul>{product.ask.map((a) => <li key={a}>{a}</li>)}</ul>
          </aside>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Services that go with it</h2></div>
          <ServiceList items={product.services.map(serviceBySlug)} />
        </div>
      </section>
      {others.length > 0 && (
        <section className="band ice">
          <div className="wrap">
            <div className="head"><h2>Also in {product.category.toLowerCase()}</h2></div>
            <ProductList items={others} heading="h3" />
          </div>
        </section>
      )}
      <Cta title={`Ask about ${product.name}`} text="Tell us the workload and we will recommend a configuration." topic={product.name} />
    </>
  )
}
