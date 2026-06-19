import { useEffect, useState } from 'react';
import api from '../api/client';
import PageHeader from '../components/PageHeader';
import { getApartmentImage } from '../utils/apartmentImages';

const emptyForm = {
  titre: '', adresse: '', type: 'T2', prix: '', statut_disponible: true, description: '', image_url: '',
};

export default function AdminApartments() {
  const [appartements, setAppartements] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get('/appartements');
      setAppartements(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    const payload = {
      ...form,
      prix: parseFloat(form.prix),
      statut_disponible: !!form.statut_disponible,
      image_url: form.image_url || null,
    };
    try {
      if (editing) {
        await api.put(`/appartements/${editing}`, payload);
        setMessage({ type: 'success', text: 'Bien immobilier mis à jour.' });
      } else {
        await api.post('/appartements', payload);
        setMessage({ type: 'success', text: 'Bien immobilier ajouté.' });
      }
      setForm(emptyForm);
      setEditing(null);
      fetchData();
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Une erreur est survenue.' });
    }
  };

  const handleEdit = (apt) => {
    setEditing(apt.id);
    setForm({
      titre: apt.titre,
      adresse: apt.adresse,
      type: apt.type,
      prix: apt.prix,
      statut_disponible: apt.statut_disponible,
      description: apt.description || '',
      image_url: apt.image_url || '',
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression de ce bien ?')) return;
    try {
      await api.delete(`/appartements/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <>
      <PageHeader
        title="Gestion des biens immobiliers"
        subtitle="Création, modification et suppression des appartements du parc locatif."
      />

      {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card card-custom">
            <div className="card-header card-header-custom">
              {editing ? 'Modifier le bien' : 'Ajouter un bien'}
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small">Titre</label>
                  <input className="form-control" value={form.titre}
                    onChange={(e) => setForm({ ...form, titre: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small">Adresse</label>
                  <input className="form-control" value={form.adresse}
                    onChange={(e) => setForm({ ...form, adresse: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small">Type</label>
                  <select className="form-select" value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    <option>Studio</option><option>T1</option><option>T2</option><option>T3</option><option>Loft</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label small">Loyer mensuel (€)</label>
                  <input type="number" className="form-control" value={form.prix}
                    onChange={(e) => setForm({ ...form, prix: e.target.value })} required />
                </div>
                <div className="mb-3">
                  <label className="form-label small">URL de la photo</label>
                  <input type="url" className="form-control" value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    placeholder="https://..." />
                </div>
                <div className="mb-3">
                  <label className="form-label small">Description</label>
                  <textarea className="form-control" rows={3} value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="form-check mb-4">
                  <input type="checkbox" className="form-check-input" id="dispo" checked={form.statut_disponible}
                    onChange={(e) => setForm({ ...form, statut_disponible: e.target.checked })} />
                  <label className="form-check-label" htmlFor="dispo">Disponible à la location</label>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  {editing ? 'Enregistrer les modifications' : 'Ajouter le bien'}
                </button>
                {editing && (
                  <button type="button" className="btn btn-outline-secondary w-100 mt-2"
                    onClick={() => { setEditing(null); setForm(emptyForm); }}>
                    Annuler
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-secondary" /></div>
          ) : (
            <div className="table-responsive card card-custom">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Titre</th>
                    <th>Type</th>
                    <th>Prix</th>
                    <th>Statut</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appartements.map((a) => (
                    <tr key={a.id}>
                      <td>
                        <img
                          src={getApartmentImage(a)}
                          alt=""
                          style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 6 }}
                        />
                      </td>
                      <td>{a.titre}</td>
                      <td>{a.type}</td>
                      <td>{Number(a.prix).toLocaleString('fr-FR')} €</td>
                      <td>
                        <span className={`badge ${a.statut_disponible ? 'badge-available' : 'badge-occupied'}`}>
                          {a.statut_disponible ? 'Disponible' : 'Occupé'}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary action-btn me-1" onClick={() => handleEdit(a)}>
                          Modifier
                        </button>
                        <button className="btn btn-sm btn-outline-danger action-btn" onClick={() => handleDelete(a.id)}>
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
