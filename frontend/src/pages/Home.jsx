import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HERO_IMAGE } from '../utils/apartmentImages';

function FeatureIcon({ children }) {
  return (
    <div className="feature-card__icon">
      <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
    </div>
  );
}

export default function Home() {
  const { user } = useAuth();

  return (
    <>
      <section className="hero-section">
        <div
          className="hero-section__bg"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="hero-section__overlay" />
        <div className="container hero-section__content py-5">
          <h1>Gestion de location d&apos;appartements</h1>
          <p className="lead">
            Consultez, filtrez et réservez des biens immobiliers. Les administrateurs
            pilotent l&apos;ensemble du parc locatif depuis un tableau de bord centralisé.
          </p>
          {!user ? (
            <div className="d-flex flex-wrap gap-2">
              <Link to="/appartements" className="btn btn-light btn-lg">Explorer le catalogue</Link>
              <Link to="/register" className="btn btn-outline-light btn-lg">Créer un compte</Link>
            </div>
          ) : (
            <Link to="/appartements" className="btn btn-light btn-lg">Accéder au catalogue</Link>
          )}
        </div>
      </section>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card card-custom feature-card">
            <FeatureIcon>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </FeatureIcon>
            <h4>Recherche avancée</h4>
            <p className="text-muted mb-0">
              Filtrez par type, prix et disponibilité pour identifier rapidement le bien adapté à vos besoins.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom feature-card">
            <FeatureIcon>
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </FeatureIcon>
            <h4>Réservations en ligne</h4>
            <p className="text-muted mb-0">
              Créez et suivez vos réservations en temps réel, avec un statut clair à chaque étape.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom feature-card">
            <FeatureIcon>
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </FeatureIcon>
            <h4>Paiements simulés</h4>
            <p className="text-muted mb-0">
              Validez vos réservations via un module de paiement simulé, sans transaction bancaire réelle.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
