import { business } from '../data.js'
import { Wave } from '../Art.jsx'

const questions = [
  { q: 'Is there parking?', a: 'Yes, free parking in the plaza right outside the door.' },
  { q: 'Do you deliver?', a: 'We deliver party orders anywhere in Brampton. Walk-in orders are pickup only.' },
  { q: 'Can I pay by card?', a: 'Yes, we take debit, credit and cash.' },
  { q: 'Are your sweets vegetarian?', a: 'Everything we make is vegetarian. Please tell us about any allergies when you order.' },
]

export default function Visit() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="hand">we can't wait to see you</p>
          <h1>Visit us</h1>
          <p className="lead">{business.address}</p>
        </div>
      </section>
      <Wave color="#fffaf3" />

      <div className="wrap section split">
        <div>
          <div className="map-placeholder" role="img" aria-label="Map placeholder">
            <span>Map goes here</span>
            <small>On a real site, this shows the shop on a map with a directions link.</small>
          </div>
          <p className="contact-line">Phone: <a href={business.phoneLink}>{business.phone}</a></p>
          <p className="contact-line">Email: <a href={`mailto:${business.email}`}>{business.email}</a></p>
        </div>
        <div className="shop-sign">
          <span className="string" aria-hidden="true" />
          <div className="hours-card">
          <h2>Opening hours</h2>
          <dl>
            {business.hours.map((h) => (
              <div key={h.days} className="hours-row">
                <dt>{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <p className="muted">Holiday hours change around Diwali, Christmas and New Year's Day.</p>
          </div>
        </div>
      </div>

      <Wave color="#e3f5ec" />
      <section className="band mint">
        <div className="wrap section">
          <h2 className="section-title">Questions people ask</h2>
          <div className="questions">
            {questions.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Wave color="#e3f5ec" flip />
    </>
  )
}
