import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, ChevronDown, Plus, Check } from 'lucide-react'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import PvcDoorCollection from '../components/doors/PvcDoorCollection'

export default function Products({ enquiry, toggleEnquiry }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All'
  const [category, setCategory] = useState(initialCategory)
  const [search, setSearch] = useState('')
  const [material, setMaterial] = useState('All')
  const [colour, setColour] = useState('All')
  const [sort, setSort] = useState('Featured')

  const materials = ['All', ...new Set(products.map(p => p.material))]
  const colours = ['All', ...new Set(products.map(p => p.colour))]

  const filtered = useMemo(() => {
    const result = products.filter(p =>
      (category === 'All' || p.category === category) &&
      (material === 'All' || p.material === material) &&
      (colour === 'All' || p.colour === colour) &&
      (`${p.name} ${p.model} ${p.category}`.toLowerCase().includes(search.toLowerCase()))
    )
    return [...result].sort((a,b) => sort === 'Name' ? a.name.localeCompare(b.name) : sort === 'Model' ? a.model.localeCompare(b.model) : Number(b.featured)-Number(a.featured))
  }, [category, material, colour, search, sort])

  const chooseCategory = (value) => {
    setCategory(value)
    setSearchParams(value === 'All' ? {} : { category:value })
  }

  return (
    <div className="catalogue-page">
      <header className="page-hero compact"><div><span className="eyebrow">Product catalogue</span><h1>Find the right fit.</h1><p>Explore models, finishes and fabrication systems for every space.</p></div></header>
      <section className="catalogue-layout">
        <aside className="filter-panel">
          <div className="filter-title"><span><SlidersHorizontal size={17} /> Filters</span><button onClick={()=>{chooseCategory('All');setMaterial('All');setColour('All')}}>Reset</button></div>
          <label className="filter-group">Category
            <div className="select-wrap"><select value={category} onChange={e=>chooseCategory(e.target.value)}>{categories.map(c=> <option key={c}>{c}</option>)}</select><ChevronDown size={15}/></div>
          </label>
          <label className="filter-group">Material
            <div className="select-wrap"><select value={material} onChange={e=>setMaterial(e.target.value)}>{materials.map(m=> <option key={m}>{m}</option>)}</select><ChevronDown size={15}/></div>
          </label>
          <label className="filter-group">Colour / Finish
            <div className="select-wrap"><select value={colour} onChange={e=>setColour(e.target.value)}>{colours.map(c=> <option key={c}>{c}</option>)}</select><ChevronDown size={15}/></div>
          </label>
        </aside>
        <div className="catalogue-main">
          <div className="catalogue-toolbar">
            <div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products or models" /></div>
            <label className="sort-box">Sort
              <select value={sort} onChange={e=>setSort(e.target.value)}><option>Featured</option><option>Name</option><option>Model</option></select>
            </label>
          </div>
          <div className="category-pills">
            {categories.map(c => <button key={c} className={category===c?'active':''} onClick={()=>chooseCategory(c)}>{c}</button>)}
          </div>
          <div className="results-count"><strong>{filtered.length}</strong> products found</div>
          {category.includes('Doors') && filtered.length ? (
            <PvcDoorCollection products={filtered} enquiry={enquiry} toggleEnquiry={toggleEnquiry} />
          ) : filtered.length ? <div className="product-grid catalogue-grid">{filtered.map((product,i)=><ProductCard key={product.id} product={product} selected={enquiry.some(e=>e.id===product.id)} onToggle={toggleEnquiry} index={i}/>)}</div> :
            <div className="empty-results"><h3>No matching products</h3><p>Try another search or reset the filters.</p></div>}
        </div>
      </section>
    </div>
  )
}
