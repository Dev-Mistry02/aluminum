import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ShoppingBag, ArrowUpRight } from 'lucide-react'

const links = [
  ['Home', '/'], ['Products', '/products'], ['Designs Gallery', '/gallery'],
  ['Our Projects', '/projects'], ['About Us', '/about'], ['Contact', '/contact']
]

export default function Navbar({ enquiryCount, onOpenEnquiry }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isInnerPage = location.pathname !== '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled || isInnerPage ? 'nav-scrolled' : ''}`}>
      <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Anita Aluminium home">
        <span className="brand-mark">AA</span>
        <span><strong>ANITA</strong><small>ALUMINIUM</small></span>
      </Link>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, path]) => (
          <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="enquiry-icon" onClick={onOpenEnquiry} aria-label="Open enquiry list">
          <ShoppingBag size={19} />
          {enquiryCount > 0 && <span>{enquiryCount}</span>}
        </button>
        <Link className="button button-gold nav-quote" to="/contact">Get a Quote <ArrowUpRight size={17} /></Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
