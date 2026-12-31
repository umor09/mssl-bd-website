import { Link } from 'react-router'
import logo from '../assets/mssl-logo.webp'

// Trimmed from mssl-logo.jpg in the project folder. It has a white background, so on dark
// areas it sits on a white plate (see .foot .logo img).
export default function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Motion System and Solution Ltd., home">
      <img src={logo} alt="" width="480" height="300" />
      <span>Motion System <br />and Solution Ltd.</span>
    </Link>
  )
}
