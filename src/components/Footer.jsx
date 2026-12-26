import { Link } from 'react-router-dom'
import { ArrowUpRight, Camera, Share2, MapPin, Phone } from 'lucide-react'
import { business } from '../data/business'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link className="brand brand-light" to="/"><span className="brand-mark">AA</span><span><strong>ANITA</strong><small>ALUMINIUM</small></span></Link>
          <p>Custom aluminium, PVC, WPC and glass solutions crafted for modern homes and commercial spaces.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/products">Product catalogue</Link>
          <Link to="/gallery">Design gallery</Link>
          <Link to="/projects">Completed projects</Link>
        </div>
        <div>
          <h4>Services</h4>
          <Link to="/products?category=Aluminium%20Windows">Windows</Link>
          <Link to="/products?category=PVC%20Doors">Doors</Link>
          <Link to="/products?category=Glass%20Railings">Glass railings</Link>
        </div>
        <div>
          <h4>Visit / Contact</h4>
          <p><MapPin size={16} /> {business.address}</p>
          <a href={`tel:+91${business.phones[0]}`}><Phone size={16} /> {business.phones.join(' / ')}</a>
          <div className="socials" aria-label="Social media"><Camera size={18} /><Share2 size={18} /></div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Anita Aluminium. All rights reserved.</span>
        <Link to="/contact">Start a project <ArrowUpRight size={15} /></Link>
      </div>
    </footer>
  )
}
