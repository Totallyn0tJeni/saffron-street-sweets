import { menu } from '../data.js'
import { artFor, Wave } from '../Art.jsx'

export default function Menu() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="hand">everything is made in our own little kitchen</p>
          <h1>Our menu</h1>
          <p className="lead">Prices are in Canadian dollars. What's in the case changes with the season, so call ahead for a favourite.</p>
          <nav className="chips" aria-label="Menu sections">
            {menu.map((m) => (
              <a key={m.category} href="#menu" onClick={(e) => {
                e.preventDefault()
                document.getElementById(m.category)?.scrollIntoView({ behavior: 'smooth' })
              }}>{m.category}</a>
            ))}
          </nav>
        </div>
      </section>
      <Wave color="#fffaf3" />

      <div className="wrap section">
        {menu.map((m, i) => {
          const Art = artFor[m.art]
          return (
            <section className={`menu-section tone${i % 4}`} id={m.category} key={m.category}>
              <div className="menu-head">
                <div className="menu-art"><Art size={88} /></div>
                <div>
                  <h2>{m.category}</h2>
                  <p className="muted">{m.note}</p>
                </div>
              </div>
              <ul className="menu-list">
                {m.items.map((item) => (
                  <li key={item.name}>
                    <div className="item-top">
                      <h3>{item.name}</h3>
                      <span className="dots" aria-hidden="true" />
                      <span className="price">{item.price}</span>
                    </div>
                    <p>{item.desc}</p>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
        <div className="callout">
          <p>Feeding a crowd? Trays and boxes for 10 to 100 people are on the party orders page.</p>
          <a className="button primary" href="#orders">Start a party order</a>
        </div>
      </div>
    </>
  )
}
