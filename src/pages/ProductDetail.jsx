import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Check, Plus, X, MessageCircle, ArrowUpRight } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { business } from '../data/business'

export default function ProductDetail({ enquiry, toggleEnquiry }) {
  const { id } = useParams()
  const product = products.find(p => p.id === id) || products[0]
  const [lightbox, setLightbox] = useState(null)
  const selected = enquiry.some(item => item.id === product.id)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0,3)
  const sendEnquiry = () => {
    const message = `Hello, I am interested in:\n\n1. ${product.name} - Model ${product.model}\n\nPlease share the pricing and available designs.`
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="detail-page">
      <div className="detail-breadcrumb"><Link to="/products"><ArrowLeft size={16}/> Back to catalogue</Link><span>{product.category} / {product.model}</span></div>
      <section className="detail-hero">
        <div className="detail-gallery">
          <button className="detail-main-image" onClick={()=>setLightbox(product.images[0])}><img src={product.images[0]} alt={product.name}/></button>
          <div className="detail-thumbs">{product.images.map((image,i)=><button key={image} onClick={()=>setLightbox(image)}><img src={image} alt={`${product.name} variation ${i+1}`} loading="lazy"/></button>)}</div>
        </div>
        <div className="detail-info">
          <span className="eyebrow dark">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="model-number">Model {product.model}</p>
          <p className="detail-description">{product.description}</p>
          <div className="spec-grid">
            <div><span>Material</span><strong>{product.material}</strong></div>
            <div><span>Colour</span><strong>{product.colour}</strong></div>
            <div><span>Finish</span><strong>{product.finish}</strong></div>
            <div><span>Sizes</span><strong>Made to measure</strong></div>
          </div>
          <div className="detail-actions">
            <button className={selected?'button button-dark selected':'button button-dark'} onClick={()=>toggleEnquiry(product)}>{selected?<Check size={18}/>:<Plus size={18}/>} {selected?'Added to enquiry':'Add to enquiry'}</button>
            <button className="button button-whatsapp" onClick={sendEnquiry}><MessageCircle size={18}/> Enquire on WhatsApp</button>
          </div>
        </div>
      </section>
      <section className="detail-content">
        <div><span className="eyebrow dark">Key advantages</span><h2>Designed for lasting performance.</h2><ul className="feature-list">{product.features.map(feature=><li key={feature}><Check size={16}/>{feature}</li>)}</ul></div>
        <div><span className="eyebrow dark">Applications</span><h2>Made for your space.</h2><div className="application-tags">{product.applications.map(app=><span key={app}>{app}</span>)}</div></div>
      </section>
      {related.length>0 && <section className="section related-section"><div className="section-heading"><div><span className="eyebrow dark">Similar options</span><h2>You may also consider</h2></div></div><div className="product-grid">{related.map((item,i)=><ProductCard key={item.id} product={item} selected={enquiry.some(e=>e.id===item.id)} onToggle={toggleEnquiry} index={i}/>)}</div></section>}
      {lightbox && <div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setLightbox(null)}><button aria-label="Close image"><X/></button><img src={lightbox} alt={product.name} onClick={e=>e.stopPropagation()}/></div>}
    </div>
  )
}
