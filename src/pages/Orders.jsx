import { useEffect, useState } from 'react'
import { business } from '../data.js'
import { Wave } from '../Art.jsx'

const empty = { name: '', phone: '', email: '', date: '', guests: '', pickup: 'Pickup', items: '', notes: '' }

export default function Orders() {
  // In a page preview, keep what was typed if the page reloads.
  const saved = window.claude?.hot?.data?.order
  const [form, setForm] = useState(saved || empty)
  const [sent, setSent] = useState(false)
  useEffect(() => { window.claude?.hot?.snapshot?.(() => ({ order: sent ? empty : form })) }, [form, sent])

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Sample site: nothing is sent anywhere. On a client's site this would
    // go to their email through a form service.
    setSent(true)
  }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="hand">birthdays, weddings, Diwali and everything in between</p>
          <h1>Party and festival orders</h1>
          <p className="lead">
            Tell us what you're celebrating and we'll put together boxes or trays to fit.
            Please order at least three days ahead, or two weeks ahead for Diwali.
          </p>
        </div>
      </section>
      <Wave color="#fffaf3" />

      <div className="wrap section split wide-left">
        <div>
          {sent ? (
            <div className="thanks" role="status">
              <h2>Thank you, {form.name.split(' ')[0] || 'friend'}!</h2>
              <p>
                On a real site, the shop would now get your request and call you within one day
                to confirm the order and price.
              </p>
              <p className="muted">This is a sample website, so your request was not sent anywhere.</p>
              <button className="button" onClick={() => { setForm(empty); setSent(false) }}>Start another order</button>
            </div>
          ) : (
            <form className="order-form" onSubmit={submit}>
              <p className="muted">This is a sample form. Nothing you type is sent or saved.</p>
              <div className="field-row">
                <label>Your name<input required value={form.name} onChange={update('name')} autoComplete="name" /></label>
                <label>Phone number<input required type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" /></label>
              </div>
              <label>Email (optional)<input type="email" value={form.email} onChange={update('email')} autoComplete="email" /></label>
              <div className="field-row">
                <label>Date you need it<input required type="date" value={form.date} onChange={update('date')} /></label>
                <label>Number of guests<input type="number" min="1" value={form.guests} onChange={update('guests')} /></label>
              </div>
              <fieldset>
                <legend>Pickup or delivery</legend>
                {['Pickup', 'Delivery in Brampton'].map((option) => (
                  <label className="radio" key={option}>
                    <input type="radio" name="pickup" value={option} checked={form.pickup === option} onChange={update('pickup')} />
                    {option}
                  </label>
                ))}
              </fieldset>
              <label>What would you like?
                <textarea required rows="4" value={form.items} onChange={update('items')}
                  placeholder="For example: 5 pounds of motichoor ladoo, 40 samosas" />
              </label>
              <label>Anything else we should know?
                <textarea rows="3" value={form.notes} onChange={update('notes')}
                  placeholder="Allergies, labels for the boxes, delivery time" />
              </label>
              <button className="button primary" type="submit">Send my order request</button>
            </form>
          )}
        </div>

        <aside className="side-notes">
          <div className="card">
            <h2>How ordering works</h2>
            <ol>
              <li>Send us your request with the date and what you'd like.</li>
              <li>We call you to confirm the order and the price.</li>
              <li>Pay when you pick up, or when we deliver.</li>
            </ol>
          </div>
          <div className="card">
            <h2>Rather call?</h2>
            <p>We take orders by phone during opening hours.</p>
            <p><a className="big-link" href={business.phoneLink}>{business.phone}</a></p>
          </div>
        </aside>
      </div>
    </>
  )
}
