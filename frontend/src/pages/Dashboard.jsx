import { useEffect, useState } from 'react';
import api from '../api/client';
import PageHeader from '../components/PageHeader';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then((res) => setStats(res.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-secondary" role="status" />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Tableau de bord administrateur"
        subtitle="Statistiques du parc immobilier, des locataires et du chiffre d'affaires simulé."
      />

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="stat-card">
            <h6 className="text-uppercase small opacity-75 mb-2">Appartements libres</h6>
            <h2 className="mb-0">{stats?.appartements_libres}</h2>
            <small className="opacity-75">sur {stats?.total_appartements} biens au total</small>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card secondary">
            <h6 className="text-uppercase small opacity-75 mb-2">Appartements occupés</h6>
            <h2 className="mb-0">{stats?.appartements_occupes}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="stat-card tertiary">
            <h6 className="text-uppercase small opacity-75 mb-2">Locataires inscrits</h6>
            <h2 className="mb-0">{stats?.total_locataires}</h2>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card card-custom p-4 h-100">
            <h6 className="text-uppercase small text-muted mb-2">Revenu simulé</h6>
            <h3 className="price-tag mb-0">{stats?.revenu_simule?.toLocaleString('fr-FR')} €</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom p-4 h-100">
            <h6 className="text-uppercase small text-muted mb-2">Réservations actives</h6>
            <h3 className="mb-0 fw-semibold">{stats?.reservations_actives}</h3>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card card-custom p-4 h-100">
            <h6 className="text-uppercase small text-muted mb-2">Paiements en attente</h6>
            <h3 className="mb-0 fw-semibold">{stats?.paiements_en_attente}</h3>
          </div>
        </div>
      </div>
    </>
  );
}
