import { useEffect, useState } from 'react';
import api from '../api/client';

const emptyForm = {
  nom: '', prenom: '', email: '', password: '', telephone: '', role: 'locataire',
};

import PageHeader from '../components/PageHeader';

export default function AdminLocataires() {
  const [locataires, setLocataires] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchData = async () => {
    const params = search ? { search } : {};
    const res = await api.get('/locataires', { params });
    setLocataires(res.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      const payload = { ...form };
      if (editing && !payload.password) delete payload.password;
      if (editing) {
        await api.put(`/locataires/${editing}`, payload);
        setMessage({ type: 'success', text: 'Locataire modifié.' });
      } else {
        await api.post('/locataires', payload);
        setMessage({ type: 'success', text: 'Locataire ajouté.' });
      }
      setForm(emptyForm);
      setEditing(null);
      fetchData();
    } catch (err) {
      const errors = err.response?.data?.errors;
      setMessage({ type: 'danger', text: errors ? Object.values(errors).flat().join(' ') : 'Erreur' });
    }
  };

  const handleEdit = (l) => {
    setEditing(l.id);
    setForm({ nom: l.nom, prenom: l.prenom, email: l.email, password: '', telephone: l.telephone || '', role: l.role });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce locataire ?')) return;
    try {
      await api.delete(`/locataires/${id}`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <>
      <PageHeader
        title="Gestion des locataires"
        subtitle="Administration des comptes locataires et administrateurs."
      />

      {message.text && <div className={`alert alert-${message.type}`}>{message.text}</div>}

      <div className="row">
        <div className="col-lg-4">
          <div className="card card-custom mb-4">
            <div className="card-header card-header-custom">
              {editing ? 'Modifier' : 'Ajouter'} un locataire
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <input className="form-control" placeholder="Prénom" value={form.prenom}
                    onChange={(e) => setForm({ ...form, prenom: e.target.value })} required />
                </div>
                <div className="mb-2">
                  <input className="form-control" placeholder="Nom" value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })} required />
                </div>
                <div className="mb-2">
                  <input type="email" className="form-control" placeholder="Email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
                <div className="mb-2">
                  <input className="form-control" placeholder="Téléphone" value={form.telephone}
                    onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
                </div>
                <div className="mb-2">
                  <input type="password" className="form-control"
                    placeholder={editing ? 'Nouveau mot de passe (optionnel)' : 'Mot de passe'}
                    value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                    required={!editing} />
                </div>
                <div className="mb-3">
                  <select className="form-select" value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="locataire">Locataire</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  {editing ? 'Mettre à jour' : 'Ajouter'}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="input-group mb-3">
            <input className="form-control" placeholder="Rechercher..." value={search}
              onChange={(e) => setSearch(e.target.value)} />
            <button className="btn btn-primary" onClick={fetchData}>Rechercher</button>
          </div>
          <div className="table-responsive card card-custom">
            <table className="table table-custom mb-0">
              <thead>
                <tr><th>Nom</th><th>Email</th><th>Téléphone</th><th>Rôle</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {locataires.map((l) => (
                  <tr key={l.id}>
                    <td>{l.prenom} {l.nom}</td>
                    <td>{l.email}</td>
                    <td>{l.telephone || '-'}</td>
                    <td><span className="badge bg-secondary">{l.role}</span></td>
                      <td>
                        <button className="btn btn-sm btn-outline-primary action-btn me-1" onClick={() => handleEdit(l)}>
                          Modifier
                        </button>
                        <button className="btn btn-sm btn-outline-danger action-btn" onClick={() => handleDelete(l.id)}>
                          Supprimer
                        </button>
                      </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
