import { Link } from 'react-router'

export default function NotFound() {
  return (
    <section className="title tall">
      <div className="wrap">
        <h1>Page not found</h1>
        <p>The address may have changed. Try the services list or go back to the home page.</p>
        <div className="actions">
          <Link className="btn" to="/">Home page</Link>
          <Link className="more" to="/services">Services</Link>
        </div>
      </div>
    </section>
  )
}
