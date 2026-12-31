import { Link } from 'react-router'
import CompanyFact from './CompanyFact.jsx'

export default function Cta({ title, text, topic }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="reach">
          <Link className="btn" to={topic ? `/contact?about=${encodeURIComponent(topic)}` : '/contact'}>
            Request a quotation
          </Link>
          <p>or call <CompanyFact field="phone" /></p>
        </div>
      </div>
    </section>
  )
}
