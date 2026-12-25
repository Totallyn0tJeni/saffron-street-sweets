import { Spiral, Ladoo, Wave } from '../Art.jsx'

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="hand">a family recipe book, one batch at a time</p>
          <h1>About us</h1>
          <p className="lead">A small family kitchen with a big sweet tooth.</p>
        </div>
      </section>
      <Wave color="#fffaf3" />

      <div className="wrap section split">
        <div className="prose">
          <h2>Our story</h2>
          <p>
            Saffron Street Sweets started in a home kitchen, with one family making ladoos
            for neighbours during Diwali. Every year the orders grew, until the dining table
            couldn't hold them all.
          </p>
          <p>
            Today we cook in a small shop in Brampton, using the same recipes. We still make
            every batch by hand, and we still taste every tray before it goes in the case.
          </p>
          <h2>How we make our sweets</h2>
          <ul>
            <li>Fresh milk, cooked down slowly in the morning</li>
            <li>Real ghee and whole nuts, never shortcuts</li>
            <li>Small batches, so nothing sits for days</li>
            <li>Vegetarian kitchen. Ask us about eggless and nut-free choices.</li>
          </ul>
        </div>
        <div className="about-art" aria-hidden="true">
          <div className="polaroid tilt-l"><Spiral size={150} /><span>weekend jalebi</span></div>
          <div className="polaroid tilt-r"><Ladoo size={150} /><span>our very first ladoo recipe</span></div>
        </div>
      </div>

      <section className="wrap section">
        <div className="placeholder-box">
          <h2>Photos of the shop and team go here</h2>
          <p>On a real client's site, this section shows the owners, the kitchen and the shop front.</p>
        </div>
      </section>
    </>
  )
}
