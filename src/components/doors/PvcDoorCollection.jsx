import { Link } from 'react-router-dom'
import { Check, ArrowUpRight } from 'lucide-react'

export default function PvcDoorCollection({ products, enquiry, toggleEnquiry }) {
  return (
    <section className="pvc-door-layout">
      <div className="pvc-door-intro">
        <div className="pvc-door-copy">
          <span className="eyebrow dark">Premium PVC doors</span>
          <h2>Doors that work well<br />and stay strong.</h2>
          <p>
            Moisture-resistant, lightweight and low-maintenance doors designed for bathrooms,
            bedrooms, kitchens and high-use interior spaces.
          </p>
          <Link className="text-link" to="/contact">
            Discuss a custom door <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="pvc-door-visuals">
          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=88"
            alt="Modern interior with PVC door"
            loading="lazy"
          />
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=88"
            alt="Premium door finish detail"
            loading="lazy"
          />
        </div>
      </div>

      <div className="pvc-benefits">
        {[
          ['01', 'Water resistant', 'Designed for humid bathrooms and kitchens.'],
          ['02', 'Low maintenance', 'Easy-clean surfaces with lasting finishes.'],
          ['03', 'Made to measure', 'Custom heights, widths and styles.'],
          ['04', 'End-to-end support', 'From model selection to installation.'],
        ].map(([number, title, text]) => (
          <article key={title}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="door-collection-heading">
        <div>
          <span className="eyebrow dark">Explore the collection</span>
          <h2>Find your perfect door.</h2>
        </div>
        <span>{products.length} designs</span>
      </div>

      <div className="door-model-grid">
        {products.map((product) => (
          <article className="door-model-card" key={product.id}>
            <Link className="door-model-image" to={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} loading="lazy" />
              <span className="door-model-view"><ArrowUpRight size={16} /></span>
            </Link>
            <div className="door-model-info">
              <div>
                <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
                <span>{product.model}</span>
              </div>
              <button
                className={enquiry.some((item) => item.id === product.id) ? 'door-model-select selected' : 'door-model-select'}
                onClick={() => toggleEnquiry(product)}
                aria-label={`Add ${product.name} to enquiry`}
              >
                {enquiry.some((item) => item.id === product.id) ? <Check size={15} /> : <span>+</span>}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
