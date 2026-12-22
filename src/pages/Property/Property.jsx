import { useParams, Navigate } from 'react-router-dom'
import Gallery from '../../components/Gallery/Gallery'
import Tags from '../../components/Tags/Tags'
import Host from '../../components/Host/Host'
import Rating from '../../components/Rating/Rating'
import Collapse from '../../components/Collapse/Collapse'
import logements from '../../data/logements.json'
import './Property.scss'

function Property() {
  const { id } = useParams()
  const logement = logements.find((l) => l.id === id)

  if (!logement) {
    return <Navigate to="/404" replace />
  }

  return (
    <main className="property">
      <Gallery pictures={logement.pictures} />

      <div className="property__header">
        <div className="property__info">
          <h1 className="property__title">{logement.title}</h1>
          <p className="property__location">{logement.location}</p>
          <Tags tags={logement.tags} />
        </div>
        <div className="property__host-section">
          <Host name={logement.host.name} picture={logement.host.picture} />
          <Rating rating={logement.rating} />
        </div>
      </div>

      <div className="property__collapses">
        <Collapse title="Description">
          <p>{logement.description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul className="property__equipments-list">
            {logement.equipments.map((equipment, index) => (
              <li key={index}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </main>
  )
}

export default Property
