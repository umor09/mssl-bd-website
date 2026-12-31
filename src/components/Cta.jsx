import { Link } from 'react-router'

export default function Cta({ title, text, topic }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn dark" to={topic ? `/contact?about=${encodeURIComponent(topic)}` : '/contact'}>
          Request a quotation
        </Link>
      </div>
    </section>
  )
}
