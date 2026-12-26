import { ShieldCheck, Ruler, Wrench, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="about-page">
      <header className="page-hero"><div><span className="eyebrow">About us</span><h1>Precision made personal.</h1><p>Custom fabrication, thoughtful design and dependable installation.</p></div></header>
      <section className="about-intro">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85" alt="Architectural fabrication environment"/></div>
        <div><span className="eyebrow dark">Our approach</span><h2>Fabrication for real spaces, made around the way you live.</h2><p>Add your business introduction here. This section is prepared as an editable placeholder, ready to describe your experience, workshop capabilities and commitment to quality.</p><p>From measurement and material selection to fabrication and final fitting, our process is designed to keep each detail aligned with the project vision.</p></div>
      </section>
      <section className="about-values">
        {[
          [ShieldCheck,'Quality control','Careful material selection and finish checks throughout fabrication.'],
          [Ruler,'Custom capability','Made-to-measure systems for irregular spaces and bespoke requirements.'],
          [Wrench,'Installation support','Professional fitting and practical after-sales assistance.'],
          [Layers,'Complete solutions','Doors, windows, railings, panels and interior products from one team.']
        ].map(([Icon,title,text])=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}
      </section>
      <section className="about-cta"><h2>Let’s build something exceptional.</h2><Link className="button button-gold" to="/contact">Discuss your project</Link></section>
    </div>
  )
}
