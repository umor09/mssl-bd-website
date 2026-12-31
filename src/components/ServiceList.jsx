import { Link } from 'react-router'

export default function ServiceList({ items }) {
  return (
    <ul className="services">
      {items.map((s) => (
        <li key={s.slug}>
          <h3><Link to={`/services/${s.slug}`}>{s.name}</Link></h3>
          <p>{s.short}</p>
        </li>
      ))}
    </ul>
  )
}
