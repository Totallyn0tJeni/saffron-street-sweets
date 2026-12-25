import { business, occasions } from '../data.js'
import { Ladoo, Katli, Jamun, Samosa, Spiral, Sparkle, Heart, Wave } from '../Art.jsx'

const loves = [
  { title: 'Made fresh daily', text: 'Sweets are cooked every morning in the kitchen behind the counter. Snacks come out hot at noon.', tone: 'butter' },
  { title: 'Boxes in every size', text: 'Half pound, one pound and two pound boxes. Mix up to three sweets in each one.', tone: 'mint' },
  { title: 'Order ahead', text: "Tell us your date and guest count, and we'll have it packed and ready with a bow.", tone: 'lilac' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="hand">hello from Brampton <Heart size={18} /></p>
            <h1>Little sweets, made fresh every morning</h1>
            <p className="lead">
              Soft ladoos, kaju katli, syrupy jalebi and hot samosas, made in small batches
              with real ghee and fresh milk. Pop in, or order ahead for your next celebration.
            </p>
            <div className="button-row">
              <a className="button primary" href="#orders">Order for a party</a>
              <a className="button" href="#menu">Peek at the menu</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="blob" />
            <Sparkle className="float s1" size={30} />
            <Sparkle className="float s2" size={20} color="#ff8fb1" />
            <Heart className="float s3" size={22} color="#b9a3ff" />
            <div className="sweet big"><Ladoo size={190} /></div>
            <div className="sweet k"><Katli size={120} /></div>
            <div className="sweet j"><Jamun size={120} /></div>
            <div className="sweet sa"><Samosa size={110} /></div>
            <span className="sticker">hand rolled!</span>
          </div>
        </div>
      </section>
      <Wave color="#fffaf3" />

      <section className="wrap section">
        <h2 className="section-title">Why our neighbours love us</h2>
        <div className="notes">
          {loves.map((l) => (
            <div className={`note ${l.tone}`} key={l.title}>
              <span className="tape" aria-hidden="true" />
              <h3>{l.title}</h3>
              <p>{l.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Wave color="#ffe3ec" />
      <section className="band pink">
        <div className="wrap section">
          <h2 className="section-title">Festivals and celebrations</h2>
          <p className="hand center">we'll make your big day a little sweeter</p>
          <div className="badges">
            {occasions.map((o, i) => (
              <div className={`badge b${i}`} key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <div className="center">
            <a className="button primary" href="#orders">Plan a festival order</a>
          </div>
        </div>
      </section>
      <Wave color="#ffe3ec" flip />

      <section className="wrap section">
        <div className="placeholder-box">
          <div className="placeholder-art" aria-hidden="true"><Spiral size={70} /></div>
          <h2>Customer reviews go here</h2>
          <p>
            On a real client's site, this space shows a few reviews from their actual customers,
            shared with permission or pulled from their Google business profile.
          </p>
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>Come say hello</h2>
          <p>{business.address}</p>
          <p>Free parking in the plaza. Call us at <a href={business.phoneLink}>{business.phone}</a>.</p>
          <a className="button" href="#visit">Hours and directions</a>
        </div>
        <div className="shop-sign">
          <span className="string" aria-hidden="true" />
          <div className="hours-card">
            <h3>We're open!</h3>
            <dl>
              {business.hours.map((h) => (
                <div key={h.days} className="hours-row">
                  <dt>{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  )
}
