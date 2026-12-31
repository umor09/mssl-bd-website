import { partners, partnersHeading } from '../data/partners.js'

export default function Partners() {
  return (
    <section className="band ice">
      <div className="wrap">
        <div className="head">
          <h2>{partnersHeading}</h2>
          <p>Companies behind the hardware, software and online services we work with.</p>
        </div>
        <ul className="partners">
          {partners.map((p) => (
            <li key={p.name}>
              {p.logo ? (
                <>
                  <div><img src={p.logo} alt="" style={{ width: p.width }} /></div>
                  <span>{p.name}</span>
                </>
              ) : (
                <strong>{p.name}</strong>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
