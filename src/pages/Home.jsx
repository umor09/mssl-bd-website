import { Link } from 'react-router'
import Cta from '../components/Cta.jsx'
import Faceplate from '../components/Faceplate.jsx'
import Partners from '../components/Partners.jsx'
import Rack from '../components/Rack.jsx'
import ServiceList from '../components/ServiceList.jsx'
import Steps from '../components/Steps.jsx'
import { categories, products } from '../data/products.js'
import { services } from '../data/services.js'

const artFor = (category) => products.find((p) => p.category === category).art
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
        <div className="wrap">
          <div className="lead">
            <h1>The servers, networks and software your business runs on</h1>
            <p>
              Motion System and Solution Ltd. supplies the hardware, installs it, secures it and
              supports it, and builds the software that runs on top.
            </p>
            <div className="actions">
              <Link className="btn" to="/contact">Request a quotation</Link>
              <Link className="more" to="/services">See all services</Link>
            </div>
          </div>
          <Rack />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>One team for the whole system</h2>
            <p>Take a single service, or hand us everything from the cabling to the help desk.</p>
          </div>
          <ServiceList items={services} />
        </div>
      </section>

      <section className="band ice">
        <div className="wrap">
          <div className="head">
            <h2>Hardware and licences</h2>
            <p>We quote for the workload, so you buy the size you need.</p>
          </div>
          <ul className="cats">
            {categories.map((c) => (
              <li key={c}>
                <Link to={`/products?category=${encodeURIComponent(c)}`}>
                  <Faceplate kind={artFor(c)} />
                  <strong>{c}</strong>
                  <span>{products.filter((p) => p.category === c).map((p) => p.name).join(', ')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="head">
            <h2>How a project runs</h2>
            <p>The same four steps for a single server or a complete office.</p>
          </div>
          <Steps items={steps} />
        </div>
      </section>

      <Partners />

      <Cta title="Tell us what you need to run" text="Send the number of users, the applications and any deadline. We will come back with questions or a price." />
    </>
  )
}
