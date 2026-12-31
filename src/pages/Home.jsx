import { Link } from 'react-router'
import Cta from '../components/Cta.jsx'
import ModelList from '../components/ModelList.jsx'
import Partners from '../components/Partners.jsx'
import Steps from '../components/Steps.jsx'
import { featured, models } from '../data/models.js'
import { categories, productBySlug } from '../data/products.js'
import { serviceBySlug, services } from '../data/services.js'
import { photo } from '../lib/photos.js'

const count = (c) => models.filter((m) => productBySlug(m.range).category === c).length
const lead = ['it-infrastructure-setup', 'cybersecurity', 'software-development', 'network-management']
const steps = [
  ['Survey', 'We look at your site, your systems and the problem you want solved.'],
  ['Design and quotation', 'You get a design, an itemised price and the reason for each item.'],
  ['Installation', 'Equipment is installed, configured and tested with your team present.'],
  ['Handover and support', 'You receive the documents and passwords, and a contact for help.'],
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 720px)" srcSet={photo('hero-small')} />
          <img src={photo('hero')} alt="" fetchPriority="high" />
        </picture>
        <div className="wrap">
          <h1>The servers, networks and software your business runs on</h1>
          <p>
            Motion System and Solution Ltd. supplies the hardware, installs it, secures it and
            supports it, and builds the software that runs on top.
          </p>
          <div className="actions">
            <Link className="btn" to="/contact">Request a quotation</Link>
            <Link className="btn line" to="/products">Browse products</Link>
          </div>
        </div>
      </section>

      <nav className="wrap ranges" aria-label="Product categories">
        {categories.map((c) => (
          <Link key={c} to={`/products?category=${encodeURIComponent(c)}`}>
            <strong>{c}</strong>
            <span>{count(c)} products</span>
          </Link>
        ))}
      </nav>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>One team for the whole system</h2>
            <p>Take a single service, or hand us everything from the cabling to the help desk.</p>
          </div>
          <ul className="tiles">
            {lead.map(serviceBySlug).map((s) => (
              <li key={s.slug}>
                <img src={photo(s.slug)} alt="" loading="lazy" width="1200" height="800" />
                <h3><Link to={`/services/${s.slug}`}>{s.name}</Link></h3>
                <p>{s.short}</p>
              </li>
            ))}
          </ul>
          <ul className="also">
            {services.filter((s) => !lead.includes(s.slug)).map((s) => (
              <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band ice">
        <div className="wrap">
          <div className="head">
            <h2>Hardware and licences</h2>
            <p>We quote for the workload, so you buy the size you need.</p>
          </div>
          <ModelList items={featured} heading="h3" />
          <p className="after"><Link className="btn dark" to="/products">See all {models.length} products</Link></p>
        </div>
      </section>

      <section className="band">
        <div className="wrap run">
          <img src={photo('it-consulting')} alt="" loading="lazy" width="1200" height="800" />
          <div>
            <h2>How a project runs</h2>
            <p>The same four steps for a single server or a complete office.</p>
            <Steps items={steps} />
          </div>
        </div>
      </section>

      <Partners />

      <Cta title="Tell us what you need to run" text="Send the number of users, the applications and any deadline. We will come back with questions or a price." />
    </>
  )
}
