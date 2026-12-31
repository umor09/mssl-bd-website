import Cta from '../components/Cta.jsx'
import PageTitle from '../components/PageTitle.jsx'
import ServiceList from '../components/ServiceList.jsx'
import { serviceBySlug } from '../data/services.js'

const groups = [
  ['Build', 'Put the right foundation in place.', ['it-infrastructure-setup', 'cloud-services', 'software-development', 'it-consulting']],
  ['Protect', 'Keep attackers out and data recoverable.', ['cybersecurity', 'data-backup-recovery']],
  ['Run', 'Keep systems healthy and people working.', ['network-management', 'managed-it-services', 'help-desk-support']],
]

export default function Services() {
  return (
    <>
      <PageTitle title="Services" image="network-management">
        <p>Nine services that cover the life of an IT system. Each page lists what is included and what you receive at the end.</p>
      </PageTitle>
      {groups.map(([name, text, slugs], i) => (
        <section key={name} className={i % 2 ? 'band ice' : 'band'}>
          <div className="wrap split">
            <div><h2>{name}</h2><p>{text}</p></div>
            <ServiceList items={slugs.map(serviceBySlug)} />
          </div>
        </section>
      ))}
      <Cta title="Need more than one?" text="We can quote several services as a single project with one point of contact." />
    </>
  )
}
