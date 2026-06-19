import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

import PageHeader from '../components/PageHeader';

const statutLabels = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  annulee: 'Annulée',
  terminee: 'Terminée',
};

export default function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const { isAdmin } = useAuth();

  const fetchReservations = async () => {
    setLoading(true);
    try {
      const params = filter ? { statut: filter } : {};
      const res = await api.get('/reservations', { params });
      setReservations(res.data);
    } catch {
      setReservations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, [filter]);

  const handleCancel = async (id) => {
    if (!window.confirm('Annuler cette réservation ?')) return;
    try {
      await api.delete(`/reservations/${id}`);
      fetchReservations();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur');
    }
  };

  const handleStatusChange = async (id, statut) => {
    try {
      await api.put(`/reservations/${id}`, { statut });
      fetchReservations();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <>
      <PageHeader
        title={isAdmin() ? 'Gestion des réservations' : 'Mes réservations'}
        subtitle="Consultation et suivi des demandes de location."
        action={
          <select className="form-select w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">Tous les statuts</option>
            {Object.entries(statutLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        }
      />

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border" /></div>
      ) : (
        <div className="table-responsive card card-custom">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th>Appartement</th>
                {isAdmin() && <th>Locataire</th>}
                <th>Début</th>
                <th>Fin</th>
                <th>Statut</th>
                <th>Montant</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id}>
                  <td>{r.appartement?.titre}</td>
                  {isAdmin() && <td>{r.locataire?.prenom} {r.locataire?.nom}</td>}
                  <td>{new Date(r.date_debut).toLocaleDateString('fr-FR')}</td>
                  <td>{new Date(r.date_fin).toLocaleDateString('fr-FR')}</td>
                  <td><span className="badge bg-secondary">{statutLabels[r.statut]}</span></td>
                  <td>{r.paiement?.montant} €</td>
                  <td>
                    {r.statut !== 'annulee' && r.statut !== 'terminee' && (
                      <button className="btn btn-sm btn-outline-danger me-1" onClick={() => handleCancel(r.id)}>
                        Annuler
                      </button>
                    )}
                    {isAdmin() && r.statut === 'en_attente' && (
                      <button className="btn btn-sm btn-primary" onClick={() => handleStatusChange(r.id, 'confirmee')}>
                        Confirmer
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {reservations.length === 0 && (
            <p className="text-center py-4 text-muted">Aucune réservation.</p>
          )}
        </div>
      )}
    </>
  );
}
