import { useState } from 'react'
import { MapPin, Phone, Clock, MessageCircle, Send } from 'lucide-react'
import { business } from '../data/business'

export default function Contact() {
  const [sent,setSent] = useState(false)
  const submit = (e) => { e.preventDefault(); setSent(true); e.currentTarget.reset() }
  return (
    <div className="contact-page">
      <header className="page-hero compact"><div><span className="eyebrow">Contact</span><h1>Start your project.</h1><p>Tell us what you need and receive a tailored quotation.</p></div></header>
      <section className="contact-layout">
        <div className="contact-details">
          <h2>Let’s discuss your requirement.</h2>
          <p>For faster support, send us a WhatsApp enquiry or call during business hours.</p>
          <div className="contact-items">
            <div><MapPin/><span><strong>Business address</strong><small>{business.address}</small></span></div>
            <div><Phone/><span><strong>Phone</strong><small><a href={`tel:+91${business.phones[0]}`}>{business.phones.join(' / ')}</a></small></span></div>
            <div><Clock/><span><strong>Working hours</strong><small>{business.workingHours}</small></span></div>
          </div>
          <button className="button button-whatsapp" onClick={()=>window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hello, I would like to discuss a fabrication project.')}`, '_blank', 'noopener,noreferrer')}><MessageCircle size={18}/> Chat on WhatsApp</button>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row"><label>Full name<input required name="name" placeholder="Your name"/></label><label>Phone number<input required name="phone" placeholder="Your phone number"/></label></div>
          <label>Interested in<select name="service"><option>Aluminium doors</option><option>Aluminium windows</option><option>PVC / WPC doors</option><option>Glass railings</option><option>Wall panels</option><option>Other service</option></select></label>
          <label>Project details<textarea required name="message" rows="5" placeholder="Site location, approximate size, preferred finish or any other details"/></label>
          <button className="button button-dark" type="submit">Send enquiry <Send size={17}/></button>
          {sent && <p className="form-success" role="status">Thank you. This demo form is ready to connect to your preferred form service.</p>}
        </form>
      </section>
      <section className="map-section" aria-label="Google Maps location">
        <iframe
          title="Sardar Market Road, Bilimora map"
          src="https://www.google.com/maps?q=Sardar%20Market%20Road%2C%20Bilimora&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>
    </div>
  )
}
