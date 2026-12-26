import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Gallery from './pages/Gallery.jsx'
import Projects from './pages/Projects.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import EnquiryDrawer from './components/EnquiryDrawer.jsx'
import { MessageCircle } from 'lucide-react'
import { business } from './data/business'

export default function App() {
  const [enquiry, setEnquiry] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const pageTitle = location.pathname === '/' ? 'Premium Fabrication'
      : location.pathname.startsWith('/products') ? 'Product Catalogue'
      : location.pathname.slice(1).replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase())
    document.title = `Anita Aluminium | ${pageTitle}`
  }, [location.pathname])

  const toggleEnquiry = (product) => {
    setEnquiry((current) => current.some((item) => item.id === product.id)
      ? current.filter((item) => item.id !== product.id)
      : [...current, product])
  }

  return (
    <>
      <Navbar enquiryCount={enquiry.length} onOpenEnquiry={() => setDrawerOpen(true)} />
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products enquiry={enquiry} toggleEnquiry={toggleEnquiry} />} />
            <Route path="/products/:id" element={<ProductDetail enquiry={enquiry} toggleEnquiry={toggleEnquiry} />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
      <EnquiryDrawer open={drawerOpen} items={enquiry} onClose={() => setDrawerOpen(false)} onRemove={toggleEnquiry} />
      <button className="floating-whatsapp" onClick={() => window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hello, I would like to discuss a fabrication project.')}`, '_blank', 'noopener,noreferrer')} aria-label="Chat on WhatsApp"><MessageCircle size={23} /></button>
    </>
  )
}
