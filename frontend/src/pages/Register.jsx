import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';
import { HERO_IMAGE } from '../utils/apartmentImages';

function getErrorMessage(err) {
  const data = err.response?.data;
  if (data?.errors) {
    return Object.values(data.errors).flat().join(' ');
  }
  if (data?.message) {
    return data.message;
  }
  if (err.code === 'ERR_NETWORK') {
    return 'Impossible de contacter le serveur. Vérifiez que l\'API Laravel est démarrée (port 8001).';
  }
  return 'Une erreur est survenue lors de l\'inscription.';
}

export default function Register() {
  const [form, setForm] = useState({
    nom: '', prenom: '', email: '', password: '', password_confirmation: '', telephone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.password_confirmation) {
      setError('La confirmation du mot de passe ne correspond pas.');
      return;
    }

    setLoading(true);
    try {
      await register({
        nom: form.nom.trim(),
        prenom: form.prenom.trim(),
        email: form.email.trim(),
        password: form.password,
        password_confirmation: form.password_confirmation,
        telephone: form.telephone.trim() || null,
      });
      navigate('/appartements');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div
        className="login-page__visual d-none d-lg-block"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      >
        <div className="login-page__visual-overlay">
          <Logo variant="light" linked={false} size="lg" />
          <p className="mt-4 lead mb-0 opacity-90">
            Rejoignez la plateforme pour consulter les biens et effectuer vos réservations en ligne.
          </p>
        </div>
      </div>

      <div className="login-page__form">
        <div className="login-card" style={{ maxWidth: '480px' }}>
          <div className="d-lg-none mb-4">
            <Logo variant="default" linked={false} />
          </div>
          <div className="card card-custom p-4">
            <h2 className="h4 mb-1 page-title">Inscription locataire</h2>
            <p className="text-muted small mb-4">Créez votre compte pour accéder aux services de location.</p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Prénom</label>
                  <input name="prenom" className="form-control" value={form.prenom} onChange={handleChange} required />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Nom</label>
                  <input name="nom" className="form-control" value={form.nom} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Adresse e-mail</label>
                  <input name="email" type="text" className="form-control" value={form.email} onChange={handleChange} required />
                </div>
                <div className="col-12">
                  <label className="form-label">Téléphone</label>
                  <input name="telephone" className="form-control" value={form.telephone} onChange={handleChange} placeholder="+212 6..." />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Mot de passe</label>
                  <input name="password" type="password" className="form-control" value={form.password} onChange={handleChange} required minLength={6} />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Confirmation</label>
                  <input name="password_confirmation" type="password" className="form-control" value={form.password_confirmation} onChange={handleChange} required minLength={6} />
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100 mt-4" disabled={loading}>
                {loading ? 'Inscription en cours...' : 'Créer mon compte'}
              </button>
            </form>

            <p className="text-center mt-4 mb-0 small">
              <Link to="/login">Déjà inscrit ? Se connecter</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
