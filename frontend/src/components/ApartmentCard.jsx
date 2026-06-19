import { Link } from 'react-router-dom';
import { getApartmentImage } from '../utils/apartmentImages';

export default function ApartmentCard({ appartement }) {
  const image = getApartmentImage(appartement);

  return (
    <article className="card card-custom apartment-card overflow-hidden h-100">
      <div className="apartment-card__image-wrap">
        <img
          src={image}
          alt={appartement.titre}
          className="apartment-card__image"
          loading="lazy"
        />
        <div className="apartment-card__overlay">
          <span className="apartment-card__type">{appartement.type}</span>
          <span className={`badge ${appartement.statut_disponible ? 'badge-available' : 'badge-occupied'}`}>
            {appartement.statut_disponible ? 'Disponible' : 'Occupé'}
          </span>
        </div>
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title apartment-card__title">{appartement.titre}</h5>
        <p className="apartment-card__address">{appartement.adresse}</p>
        <p className="card-text text-muted small flex-grow-1">
          {appartement.description?.length > 100
            ? `${appartement.description.substring(0, 100)}...`
            : appartement.description}
        </p>
        <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
          <div>
            <span className="price-tag">{Number(appartement.prix).toLocaleString('fr-FR')} MAD</span>
            <span className="text-muted small"> / mois</span>
          </div>
          <Link to={`/appartements/${appartement.id}`} className="btn btn-primary btn-sm">
            Voir le bien
          </Link>
        </div>
      </div>
    </article>
  );
}
