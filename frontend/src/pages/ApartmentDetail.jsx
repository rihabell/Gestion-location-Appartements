import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { getApartmentImage } from '../utils/apartmentImages';
import PageHeader from '../components/PageHeader';

export default function ApartmentDetail() {
  const { id } = useParams();
  const [appartement, setAppartement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reservation, setReservation] = useState({ date_debut: '', date_fin: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/appartements/${id}`)
      .then((res) => setAppartement(res.data))
      .catch(() => setAppartement(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleReserve = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setSubmitting(true);
    setMessage({ type: '', text: '' });
    try {
      await api.post('/reservations', {
        appartement_id: parseInt(id, 10),
        ...reservation,
      });
      setMessage({ type: 'success', text: 'Réservation enregistrée. Vous pouvez procéder au paiement.' });
      setTimeout(() => navigate('/paiements'), 1500);
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Erreur lors de la réservation.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-secondary" role="status" />
      </div>
    );
  }

  if (!appartement) {
    return <div className="alert alert-danger">Ce bien immobilier est introuvable.</div>;
  }

  const image = getApartmentImage(appartement);

  return (
    <>
      <Link to="/appartements" className="btn btn-outline-primary btn-sm mb-4">
        Retour au catalogue
      </Link>

      <div className="detail-gallery">
        <img src={image} alt={appartement.titre} className="detail-gallery__image" />
      </div>

      <div className="row g-4">
        <div className="col-lg-7">
          <PageHeader title={appartement.titre} subtitle={appartement.adresse} />

          <div className="detail-meta">
            <div className="detail-meta__item">
              <div className="detail-meta__label">Type</div>
              <strong>{appartement.type}</strong>
            </div>
            <div className="detail-meta__item">
              <div className="detail-meta__label">Loyer mensuel</div>
              <span className="price-tag">{Number(appartement.prix).toLocaleString('fr-FR')} MAD</span>
            </div>
            <div className="detail-meta__item">
              <div className="detail-meta__label">Statut</div>
              <span className={`badge ${appartement.statut_disponible ? 'badge-available' : 'badge-occupied'}`}>
                {appartement.statut_disponible ? 'Disponible' : 'Occupé'}
              </span>
            </div>
          </div>

          <div className="card card-custom">
            <div className="card-body p-4">
              <h5 className="mb-3">Description</h5>
              <p className="text-muted mb-0">{appartement.description}</p>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          {appartement.statut_disponible ? (
            <div className="card card-custom sticky-top" style={{ top: '1rem' }}>
              <div className="card-header card-header-custom">Formulaire de réservation</div>
              <div className="card-body p-4">
                {message.text && (
                  <div className={`alert alert-${message.type}`}>{message.text}</div>
                )}
                {!user ? (
                  <div className="text-center py-3">
                    <p className="text-muted">Connectez-vous pour effectuer une réservation.</p>
                    <Link to="/login" className="btn btn-primary">Se connecter</Link>
                  </div>
                ) : (
                  <form onSubmit={handleReserve}>
                    <div className="mb-3">
                      <label className="form-label">Date de début</label>
                      <input
                        type="date"
                        className="form-control"
                        value={reservation.date_debut}
                        onChange={(e) => setReservation({ ...reservation, date_debut: e.target.value })}
                        required
                      />
                    </div>
                    <div className="mb-4">
                      <label className="form-label">Date de fin</label>
                      <input
                        type="date"
                        className="form-control"
                        value={reservation.date_fin}
                        onChange={(e) => setReservation({ ...reservation, date_fin: e.target.value })}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                      {submitting ? 'Traitement en cours...' : 'Confirmer la réservation'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <div className="alert alert-light border">
              Ce bien n&apos;est pas disponible pour le moment.
            </div>
          )}
        </div>
      </div>
    </>
  );
}
