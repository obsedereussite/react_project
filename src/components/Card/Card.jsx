import { Link } from 'react-router-dom'
import './Card.scss'

function Card({ id, cover, title, location }) {
  return (
    <Link to={`/logement/${id}`} className="card">
      <img src={cover} alt={title} className="card__image" />
      <div className="card__overlay" />
      <div className="card__content">
        <h2 className="card__title">{title}</h2>
        <p className="card__location">{location}</p>
      </div>
    </Link>
  )
}

export default Card
