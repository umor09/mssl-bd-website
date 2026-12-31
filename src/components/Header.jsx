import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import CompanyFact from './CompanyFact.jsx'
import Logo from './Logo.jsx'

const links = [['/products', 'Products'], ['/services', 'Services'], ['/about', 'About us']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', close)
    return () => removeEventListener('keydown', close)
  }, [])

  return (
    <>
      <div className="bar">
        <div className="wrap">
          {['phone', 'email', 'hours'].map((f) => <CompanyFact key={f} field={f} />)}
        </div>
      </div>
      <header className="top">
        <div className="wrap">
          <Logo />
          <button className="menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
            {open ? 'Close' : 'Menu'}
          </button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
            {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
            <Link className="btn" to="/contact">Contact us</Link>
          </nav>
        </div>
      </header>
    </>
  )
}
