import { Link } from 'react-router'

export default function Logo() {
  return (
    <Link className="logo" to="/" aria-label="Motion System and Solution Ltd., home">
      <svg viewBox="0 0 40 28" width="44" height="31" aria-hidden="true">
        <path d="M12 0h28l-4 8H8zM8 10h28l-4 8H4z" fill="currentColor" />
        <path d="M12 20h28l-4 8H8z" fill="var(--coral)" />
      </svg>
      <span>Motion System <br />and Solution Ltd.</span>
    </Link>
  )
}
