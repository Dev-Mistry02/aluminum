import { Link } from 'react-router-dom'
import { Plus, Check, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProductCard({ product, selected, onToggle, index = 0 }) {
  return (
    <motion.article className="product-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once:true, amount:.15 }} transition={{ duration:.45, delay:(index%4)*.06 }}>
      <Link className="product-image" to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.featured && <span className="featured-tag">Featured</span>}
        <span className="view-product"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-info">
        <div>
          <span>{product.category} · {product.model}</span>
          <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
        </div>
        <button className={selected ? 'add-product selected' : 'add-product'} onClick={() => onToggle(product)} aria-label={`${selected ? 'Remove' : 'Add'} ${product.name} ${selected ? 'from' : 'to'} enquiry`}>
          {selected ? <Check size={18} /> : <Plus size={18} />}
        </button>
      </div>
      <div className="product-meta"><span>{product.material}</span><span>{product.finish}</span></div>
    </motion.article>
  )
}
