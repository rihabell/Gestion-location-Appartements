import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light navbar-custom">
      <div className="container">
        <Logo variant="default" size="md" />

        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-label="Menu"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-lg-auto gap-lg-1">
            <li className="nav-item">
              <NavLink className="nav-link" to="/appartements">Appartements</NavLink>
            </li>

            {user && (
              <>
                <li className="nav-item nav-divider d-none d-lg-block" aria-hidden="true" />
                <li className="nav-item">
                  <NavLink className="nav-link" to="/reservations">
                    {isAdmin() ? 'Réservations' : 'Mes réservations'}
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/paiements">Paiements</NavLink>
                </li>
              </>
            )}

            {user && isAdmin() && (
              <>
                <li className="nav-item nav-divider d-none d-lg-block" aria-hidden="true" />
                <li className="nav-item dropdown">
                  <button
                    className="nav-link dropdown-toggle admin-menu-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Administration
                  </button>
                  <ul className="dropdown-menu dropdown-menu-custom">
                    <li>
                      <NavLink className="dropdown-item" to="/admin/dashboard">
                        Tableau de bord
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className="dropdown-item" to="/admin/appartements">
                        Biens immobiliers
                      </NavLink>
                    </li>
                    <li>
                      <NavLink className="dropdown-item" to="/admin/locataires">
                        Locataires
                      </NavLink>
                    </li>
                  </ul>
                </li>
              </>
            )}
          </ul>

          <ul className="navbar-nav align-items-lg-center ms-lg-3">
            {user ? (
              <li className="nav-item">
                <div className="user-menu">
                  <span className="user-menu__name">{user.prenom} {user.nom}</span>
                  <button type="button" className="btn btn-sm btn-nav-logout" onClick={handleLogout}>
                    Déconnexion
                  </button>
                </div>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Connexion</NavLink>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link to="/register" className="btn btn-sm btn-nav-cta">Créer un compte</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
