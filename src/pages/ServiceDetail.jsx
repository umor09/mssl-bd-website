import { Link, useParams } from 'react-router'
import Cta from '../components/Cta.jsx'
import Faqs from '../components/Faqs.jsx'
import PageTitle from '../components/PageTitle.jsx'
import ProductList from '../components/ProductList.jsx'
import ServiceList from '../components/ServiceList.jsx'
import Steps from '../components/Steps.jsx'
import { productBySlug } from '../data/products.js'
import { serviceBySlug } from '../data/services.js'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const service = serviceBySlug(useParams().slug)
  if (!service) return <NotFound />

  return (
    <>
      <PageTitle title={service.name} image={service.slug} back={['/services', 'All services']}>
        <p>{service.intro}</p>
        <div className="actions">
          <Link className="btn" to={`/contact?about=${encodeURIComponent(service.name)}`}>Request a quotation</Link>
        </div>
      </PageTitle>
      <section className="band">
        <div className="wrap detail">
          <div>
            <h2>What is included</h2>
            <dl>
              {service.includes.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
          <aside>
            <h2>What you receive</h2>
            <ul>{service.handover.map((h) => <li key={h}>{h}</li>)}</ul>
            <h2>Who it suits</h2>
            <p>{service.fits}</p>
          </aside>
        </div>
      </section>
      <section className="band ice">
        <div className="wrap">
          <div className="head"><h2>How the work goes</h2></div>
          <Steps items={service.steps} />
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <h2>Common questions</h2>
          <Faqs items={service.faqs} />
        </div>
      </section>
      <section className="band ice">
        <div className="wrap">
          <div className="head"><h2>Products used for this service</h2></div>
          <ProductList items={service.products.map(productBySlug)} heading="h3" />
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="head"><h2>Often combined with</h2></div>
          <ServiceList items={service.related.map(serviceBySlug)} />
        </div>
      </section>
      <Cta title={`Ask about ${service.name.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}`} text="Tell us what you have today and what you want to change." topic={service.name} />
    </>
  )
}
