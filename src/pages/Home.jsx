import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ShieldCheck, Ruler, Wrench, MessageCircle } from 'lucide-react'
import { products } from '../data/products'
import DoorCard from '../components/doors/DoorCard'
import WindowCard from '../components/windows/WindowCard'
import RailingCard from '../components/railings/RailingCard'
import ServiceCard from '../components/services/ServiceCard'

const services = [
  { title:'Custom Doors', text:'PVC, WPC and aluminium systems made to fit.', image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85' },
  { title:'Architectural Windows', text:'Slim profiles, secure hardware and premium finishes.', image:'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85' },
  { title:'Glass & Railings', text:'Minimal safety solutions for modern architecture.', image:'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=85' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-shade" />
        <motion.div className="hero-content" initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:.8 }}>
          <span className="eyebrow">Architectural fabrication</span>
          <h1>Transforming Spaces with Premium <em>Doors, Windows & Glass Solutions.</em></h1>
          <p>Made-to-measure fabrication with exacting finishes, engineered durability and a refined architectural perspective.</p>
          <div className="hero-actions">
            <Link className="button button-gold" to="/products">Explore Our Products <ArrowRight size={18} /></Link>
            <Link className="button button-glass" to="/contact">Get a Free Quote <ArrowUpRight size={18} /></Link>
          </div>
        </motion.div>
        <div className="hero-proof">
          <div><strong>Custom</strong><span>Made to measure</span></div>
          <div><strong>Premium</strong><span>Selected materials</span></div>
          <div><strong>Expert</strong><span>Professional fitting</span></div>
        </div>
      </section>

      <section className="section category-section">
        <div className="section-heading"><div><span className="eyebrow dark">What we create</span><h2>Fabrication, refined.</h2></div><Link className="text-link" to="/products">View all products <ArrowUpRight size={16} /></Link></div>
        <div className="services-grid">
          {services.map((service, i) => <motion.div key={service.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.1}}><ServiceCard number={`0${i+1}`} {...service} /></motion.div>)}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading"><div><span className="eyebrow dark">Curated catalogue</span><h2>Featured products</h2></div><Link className="text-link" to="/products">Browse catalogue <ArrowUpRight size={16} /></Link></div>
        <div className="product-grid">
          {products.filter(p => p.featured).slice(0,6).map((product,i) => {
            if (product.category === 'Aluminium Windows') return <WindowCard key={product.id} product={product} selected={false} onToggle={()=>{}} index={i} />
            if (product.category.includes('Railing')) return <RailingCard key={product.id} product={product} selected={false} onToggle={()=>{}} index={i} />
            return <DoorCard key={product.id} product={product} selected={false} onToggle={()=>{}} index={i} />
          })}
        </div>
      </section>

      <section className="why-section">
        <div className="why-image"><img src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=88" alt="Premium modern interior fabrication" loading="lazy" /></div>
        <div className="why-content">
          <span className="eyebrow">The Anita standard</span>
          <h2>Built with precision.<br/>Finished with care.</h2>
          <p>Every project is treated as a tailored architectural element, from first measurement to final installation.</p>
          <div className="why-list">
            <div><ShieldCheck /><span><strong>Quality assurance</strong><small>Materials and finishes selected for lasting performance.</small></span></div>
            <div><Ruler /><span><strong>Made to measure</strong><small>Fabricated around your exact spaces and requirements.</small></span></div>
            <div><Wrench /><span><strong>Complete installation</strong><small>Professional fitting with attentive after-sales support.</small></span></div>
          </div>
        </div>
      </section>

      <section className="section project-teaser">
        <div className="section-heading"><div><span className="eyebrow dark">Selected work</span><h2>Projects with presence.</h2></div><Link className="text-link" to="/projects">View projects <ArrowUpRight size={16} /></Link></div>
        <div className="project-grid">
          {[
            ['Modern Residence','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85','Aluminium & glass'],
            ['Contemporary Villa','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85','Doors & windows'],
            ['Luxury Apartment','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85','Interior fabrication']
          ].map(([title,image,category]) => <article className="project-card" key={title}><img src={image} alt={`${title} project inspiration`} loading="lazy" /><div><span>{category}</span><h3>{title}</h3></div></article>)}
        </div>
      </section>

      <section className="quote-band">
        <div><span className="eyebrow">Start a conversation</span><h2>Planning a new space or upgrade?</h2><p>Share your measurements or inspiration. Our team can help you select the right system and finish.</p></div>
        <Link className="button button-white" to="/contact">Request a quotation <MessageCircle size={18} /></Link>
      </section>
    </>
  )
}
