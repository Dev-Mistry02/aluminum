import { Link } from 'react-router-dom'
import { MapPin, ArrowUpRight } from 'lucide-react'

const projects = [
  { title:'Modern Residence', category:'Aluminium Windows & Doors', location:'Sardar Market Road, Bilimora', image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85', description:'A coordinated window and door system with slim profiles and consistent dark finishes.' },
  { title:'Contemporary Villa', category:'Glass Railings & Glazing', location:'Sardar Market Road, Bilimora', image:'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85', description:'Minimal glass installations planned to preserve views and complement the façade.' },
  { title:'Luxury Apartment', category:'Interior Fabrication', location:'Sardar Market Road, Bilimora', image:'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85', description:'A complete interior package including feature doors, panels and partition elements.' }
]

export default function Projects() {
  return (
    <div className="projects-page">
      <header className="page-hero"><div><span className="eyebrow">Completed work</span><h1>Fabrication in context.</h1><p>Demonstration project layouts for showcasing real installations once project photography is available.</p></div></header>
      <section className="project-list">
        {projects.map((project,i)=><article className={i%2?'project-row reverse':'project-row'} key={project.title}>
          <div className="project-row-image"><img src={project.image} alt={`${project.title} demonstration project`} loading="lazy"/></div>
          <div className="project-row-copy"><span>0{i+1} · {project.category}</span><h2>{project.title}</h2><p className="project-location"><MapPin size={16}/> {project.location}</p><p>{project.description}</p><Link className="text-link" to="/contact">Plan a similar project <ArrowUpRight size={16}/></Link></div>
        </article>)}
      </section>
    </div>
  )
}
