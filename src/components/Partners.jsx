import { partners, partnersHeading } from '../data/partners.js'

export default function Partners() {
  return (
    <section className="band ice">
      <div className="wrap">
        <div className="head">
          <h2>{partnersHeading}</h2>
          <p>Hardware and software from makers your team already knows.</p>
        </div>
        <ul className="partners">
          {partners.map((p) => (
            <li key={p.name}>
              <div><img src={p.logo} alt="" style={{ width: p.width }} /></div>
              <span>{p.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
