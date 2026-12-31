import { Link } from 'react-router'
import Faceplate from './Faceplate.jsx'

const units = [
  ['firewall', 'Security', 'cybersecurity'],
  ['switch', 'Networking', 'network-management'],
  ['server', 'Servers', 'it-infrastructure-setup'],
  ['server', 'Software', 'software-development'],
  ['storage', 'Storage and backup', 'data-backup-recovery'],
  ['ups', 'Care and support', 'managed-it-services'],
]

export default function Rack() {
  return (
    <nav className="rack" aria-label="What we look after">
      {units.map(([kind, label, slug]) => (
        <Link key={slug} to={`/services/${slug}`}>
          <Faceplate kind={kind} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  )
}
