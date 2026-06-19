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
  return 'Identifiants incorrects.';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email.trim(), password);
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/appartements');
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
            Accédez à votre espace pour consulter les biens et gérer vos réservations.
          </p>
        </div>
      </div>

      <div className="login-page__form">
        <div className="login-card">
          <div className="d-lg-none mb-4">
            <Logo variant="default" linked={false} />
          </div>
          <div className="card card-custom login-card">
            <h2 className="h4 mb-1 page-title">Connexion</h2>
            <p className="text-muted small mb-4">Identifiez-vous pour accéder à la plateforme.</p>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Adresse e-mail</label>
                <input
                  type="text"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="votre@email.com"
                />
              </div>
              <div className="mb-4">
                <label className="form-label">Mot de passe</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? 'Connexion en cours...' : 'Se connecter'}
              </button>
            </form>

            <p className="text-center mt-4 mb-0 small">
              <Link to="/register">Créer un compte locataire</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
