import { X, Trash2, MessageCircle } from 'lucide-react'
import { business } from '../data/business'

export default function EnquiryDrawer({ open, items, onClose, onRemove }) {
  const sendWhatsApp = () => {
    if (!items.length) return
    const lines = items.map((item, index) => `${index + 1}. ${item.name} - Model ${item.model}`)
    const message = `Hello, I am interested in the following products:\n\n${lines.join('\n')}\n\nPlease share the pricing and available designs.`
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {open && <button className="drawer-backdrop" onClick={onClose} aria-label="Close enquiry list" />}
      <aside className={open ? 'enquiry-drawer open' : 'enquiry-drawer'} aria-hidden={!open}>
        <div className="drawer-head"><div><span>Your selection</span><h3>Enquiry List</h3></div><button onClick={onClose} aria-label="Close"><X /></button></div>
        <div className="drawer-items">
          {items.length === 0 ? <div className="empty-state"><p>No products selected yet.</p><small>Browse the catalogue and add items you like.</small></div> :
            items.map((item) => <div className="drawer-item" key={item.id}>
              <img src={item.image} alt="" />
              <div><strong>{item.name}</strong><small>{item.model}</small></div>
              <button onClick={() => onRemove(item)} aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
            </div>)}
        </div>
        <button className="button button-whatsapp drawer-send" onClick={sendWhatsApp} disabled={!items.length}><MessageCircle size={18} /> Send enquiry on WhatsApp</button>
      </aside>
    </>
  )
}
