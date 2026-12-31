import Cta from '../components/Cta.jsx'
import { company } from '../data/company.js'

const principles = [
  ['Expertise', 'Hardware, networking, security and software people plan each project together, so the parts work as one system.'],
  ['Reliability', 'We design for the failure that will come one day, with backup power, spare links and tested restores.'],
  ['Scalability', 'Capacity is planned for your growth, so the next stage adds to what you have and does not replace it.'],
  ['Customization', 'We start from how your business works and choose the equipment and software to suit it.'],
]
const promises = [
  ['Itemised quotations', 'Every line has a purpose that we can explain.'],
  ['You own your systems', 'Licences, accounts and passwords are registered to you.'],
  ['Written handover', 'Diagrams, settings and test results come with the project.'],
]

export default function About() {
  return (
    <>
      <section className="title">
        <div className="wrap">
          <h1>About us</h1>
          <p>
            {company.name} is an IT company in {company.country}. We supply servers, storage and
            networks, keep them secure and supported, and develop software for the businesses that use them.
          </p>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <h2>Why one supplier helps</h2>
            <p>When hardware, network and software come from different companies, a fault belongs to nobody. With one team, there is one number to call.</p>
          </div>
          <dl className="principles">
            {principles.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="band ice">
        <div className="wrap">
          <div className="head"><h2>What you can expect</h2></div>
          <ul className="promises">
            {promises.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>
      <Cta title="Meet the team" text="Ask for a visit and we will come to look at your site." topic="Site visit" />
    </>
  )
}
