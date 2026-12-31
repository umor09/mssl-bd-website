import { Link } from 'react-router'
import { company } from '../data/company.js'
import { services } from '../data/services.js'
import CompanyFact from './CompanyFact.jsx'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Logo />
          <p>IT hardware, networks, security, support and software for businesses in {company.country}.</p>
          {company.social.map((s) => <a key={s.url} href={s.url}>{s.name}</a>)}
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul className="two">
            {services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            {['phone', 'email', 'address', 'hours'].map((f) => <li key={f}><CompanyFact field={f} /></li>)}
          </ul>
        </div>
      </div>
      <p className="wrap legal">
        © {company.name} Product names and trademarks belong to their owners.
      </p>
    </footer>
  )
}
