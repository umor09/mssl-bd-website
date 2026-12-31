import { company } from '../data/company.js'

const labels = { phone: 'Phone number', email: 'Email address', address: 'Office address', hours: 'Office hours' }
const href = { phone: (v) => `tel:${v.replace(/[^+\d]/g, '')}`, email: (v) => `mailto:${v}` }

export default function CompanyFact({ field }) {
  const value = company[field]
  if (!value) return <span className="tba">{labels[field]} to be added</span>
  return href[field] ? <a href={href[field](value)}>{value}</a> : <span>{value}</span>
}
