import { Link } from 'react-router-dom'

export default function NotFound() {
  return <section className="not-found"><span>404</span><h1>Page not found.</h1><p>The page may have moved or the address is incomplete.</p><Link className="button button-dark" to="/">Return home</Link></section>
}
