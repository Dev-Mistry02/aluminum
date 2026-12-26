export default function ServiceCard({ number, title, text, image }) {
  return (
    <article className="service-card">
      <img src={image} alt="" loading="lazy" />
      <div className="service-overlay" />
      <span>{number}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </article>
  )
}
