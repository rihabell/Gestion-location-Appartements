import { useEffect, useState } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

import PageHeader from '../components/PageHeader';

export default function Payments() {
  const [paiements, setPaiements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [cardForm, setCardForm] = useState({ numero_carte: '', date_expiration: '', cvv: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const { isAdmin } = useAuth();

  const fetchPaiements = async () => {
    setLoading(true);
    try {
      const res = await api.get('/paiements');
      setPaiements(res.data);
    } catch {
      setPaiements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaiements();
  }, []);

  const handleSimulate = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      await api.post(`/paiements/${selected.id}/simulate`, cardForm);
      setMessage({ type: 'success', text: 'Paiement simulé avec succès !' });
      setSelected(null);
      setCardForm({ numero_carte: '', date_expiration: '', cvv: '' });
      fetchPaiements();
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Erreur de paiement' });
    }
  };

  const handleStatusToggle = async (id, statut) => {
    try {
      await api.put(`/paiements/${id}/status`, { statut });
      fetchPaiements();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <>
      <PageHeader
        title={isAdmin() ? 'Gestion des paiements' : 'Mes paiements'}
        subtitle="Suivi et simulation des paiements — aucune transaction bancaire réelle."
      />

      {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      {loading ? (
        <div className="text-center py-5"><div className="spinner-border" /></div>
      ) : (
        <div className="table-responsive card card-custom">
          <table className="table table-custom mb-0">
            <thead>
              <tr>
                <th>Appartement</th>
                {isAdmin() && <th>Locataire</th>}
                <th>Montant</th>
                <th>Statut</th>
                <th>Date paiement</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paiements.map((p) => (
                <tr key={p.id}>
                  <td>{p.reservation?.appartement?.titre}</td>
                  {isAdmin() && (
                    <td>{p.reservation?.locataire?.prenom} {p.reservation?.locataire?.nom}</td>
                  )}
                  <td><strong>{p.montant} €</strong></td>
                  <td>
                    <span className={`badge ${p.statut === 'paye' ? 'badge-available' : 'badge-occupied'}`}>
                      {p.statut === 'paye' ? 'Payé' : 'Impayé'}
                    </span>
                  </td>
                  <td>{p.date_paiement ? new Date(p.date_paiement).toLocaleDateString('fr-FR') : '-'}</td>
                  <td>
                    {p.statut === 'impaye' && !isAdmin() && (
                      <button className="btn btn-sm btn-primary" onClick={() => setSelected(p)}>
                        Payer
                      </button>
                    )}
                    {isAdmin() && (
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleStatusToggle(p.id, p.statut === 'paye' ? 'impaye' : 'paye')}
                      >
                        {p.statut === 'paye' ? 'Marquer impayé' : 'Marquer payé'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content card-custom">
              <div className="modal-header card-header-custom">
                <h5 className="modal-title">Paiement simulé — {selected.montant} €</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelected(null)} />
              </div>
              <form onSubmit={handleSimulate}>
                <div className="modal-body">
                  <div className="alert alert-warning small mb-0">
                    Module de simulation — aucune donnée bancaire réelle n&apos;est transmise ni stockée.
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Numéro de carte (16 chiffres)</label>
                    <input
                      className="form-control"
                      value={cardForm.numero_carte}
                      onChange={(e) => setCardForm({ ...cardForm, numero_carte: e.target.value.replace(/\D/g, '').slice(0, 16) })}
                      placeholder="4242424242424242"
                      required
                      maxLength={16}
                    />
                  </div>
                  <div className="row">
                    <div className="col-6 mb-3">
                      <label className="form-label">Expiration (MM/AA)</label>
                      <input
                        className="form-control"
                        value={cardForm.date_expiration}
                        onChange={(e) => setCardForm({ ...cardForm, date_expiration: e.target.value })}
                        placeholder="12/28"
                        required
                        pattern="\d{2}/\d{2}"
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label className="form-label">CVV</label>
                      <input
                        className="form-control"
                        value={cardForm.cvv}
                        onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })}
                        placeholder="123"
                        required
                        maxLength={3}
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setSelected(null)}>Annuler</button>
                  <button type="submit" className="btn btn-primary">Confirmer le paiement</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
