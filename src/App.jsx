import { useEffect, useState } from 'react'
import { business, pages } from './data.js'
import { Ladoo, Heart, Wave } from './Art.jsx'
import Home from './pages/Home.jsx'
import Menu from './pages/Menu.jsx'
import Orders from './pages/Orders.jsx'
import About from './pages/About.jsx'
import Visit from './pages/Visit.jsx'

// A tiny router that uses the part of the address after "#",
// so every page works on any static host with no server setup.
function currentPath() {
  // Plain names like #menu, so links also work inside page previews.
  const name = window.location.hash.replace(/^#\/?/, '')
  return '/' + name
}

const views = { '/': Home, '/home': Home, '/menu': Menu, '/orders': Orders, '/about': About, '/visit': Visit }

export default function App() {
  const [path, setPath] = useState(currentPath())
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onChange = () => {
      setPath(currentPath())
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const View = views[path] || Home
  const pageLabel = (pages.find((p) => p.path === path) || pages[0]).label
  const isHome = path === '/' || path === '/home'
  useEffect(() => {
    document.title = isHome ? `${business.name} | Brampton` : `${pageLabel} | ${business.name}`
  }, [isHome, pageLabel])

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
      <div className="sample-banner">Sample website: {business.name} is a made-up business.</div>
      <header className="site-header">
        <div className="wrap header-row">
          <a href="#home" className="logo">
            <span className="logo-mark" aria-hidden="true"><Ladoo size={46} /></span>
            <span>
              <strong>Saffron Street</strong>
              <small>Sweets and snacks</small>
            </span>
          </a>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <nav id="site-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main">
            {pages.map((p) => (
              <a key={p.path} href={p.path === '/' ? '#home' : `#${p.path.slice(1)}`} aria-current={p.path === path || (isHome && p.path === '/') ? 'page' : undefined}>
                {p.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        <View />
      </main>

      <Wave color="#4a2c3a" />
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-name">{business.name} <Heart size={18} /></p>
            <p>{business.address}</p>
            <p><a href={business.phoneLink}>{business.phone}</a></p>
          </div>
          <div>
            <p className="footer-head">Hours</p>
            {business.hours.map((h) => (
              <p key={h.days}>{h.days}: {h.time}</p>
            ))}
          </div>
          <div>
            <p className="footer-head">About this site</p>
            <p>A sample website designed and built by Jenisha Patel. The business, address, phone number and prices are made up.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
