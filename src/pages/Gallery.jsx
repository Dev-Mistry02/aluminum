import { useState } from 'react'
import { X } from 'lucide-react'
import { glassRailings } from '../data/glassRailings'

const gallery = [
  ['PVC doors','https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85','tall'],
  ['Aluminium windows','https://images.unsplash.com/photo-1600585154526-990dced4db0c?auto=format&fit=crop&w=1000&q=85','wide'],
  ['Glass railings','https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=85','tall'],
  ['Wall panels','https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85',''],
  ['Sliding doors','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85','wide'],
  ['Staircase railings','https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1000&q=85',''],
  ['WPC doors','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85','tall'],
  ['Interior glazing','https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85','wide'],
  ['Architectural facade','https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85','']
]

export default function Gallery() {
  const [filter,setFilter] = useState('All')
  const [preview,setPreview] = useState(null)
  const filters=['All','Doors','Windows','Railings','Wall panels','Glass']
  const railingGallery = glassRailings.map((product) => ['Glass railings', product.image, 'wide'])
  const visible =
    filter === 'All'
      ? [...gallery, ...railingGallery]
      : filter === 'Railings'
        ? railingGallery
        : gallery.filter(([category]) => {
            if (filter === 'Doors') return category.includes('doors')
            if (filter === 'Windows') return category.includes('windows')
            if (filter === 'Wall panels') return category.includes('panels')
            return category.includes('Glass') || category.includes('glazing')
          })
  return (
    <div className="gallery-page">
      <header className="page-hero"><div><span className="eyebrow">Design gallery</span><h1>Ideas, details & finishes.</h1><p>Explore combinations of profiles, glass, textures and architectural lines.</p></div></header>
      <section className="gallery-section">
        <div className="gallery-filters">{filters.map(f=> <button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
        <div className="masonry-gallery">{visible.map(([title,image,size])=><button key={title} className={`gallery-item ${size}`} onClick={()=>setPreview({title,image})}><img src={image} alt={title} loading="lazy"/><div><span>{title}</span><small>View image</small></div></button>)}</div>
      </section>
      {preview && <div className="lightbox" onClick={()=>setPreview(null)}><button aria-label="Close"><X/></button><img src={preview.image} alt={preview.title} onClick={e=>e.stopPropagation()}/></div>}
    </div>
  )
}
