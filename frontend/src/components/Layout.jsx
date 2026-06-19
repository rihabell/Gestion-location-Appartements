import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Logo from './Logo';
import { BRAND } from '../constants/brand';
import { CONTACT } from '../constants/contact';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container py-4 flex-grow-1">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 site-footer__brand">
              <Logo variant="default" linked={false} size="lg" />
              <p className="mt-3 mb-0 small text-muted">
                Location d&apos;appartements — Maroc
              </p>
            </div>
            <div className="col-lg-4">
              <h6 className="text-uppercase small letter-spacing mb-3 text-muted">Navigation</h6>
              <div className="site-footer__links">
                <Link to="/appartements">Catalogue</Link>
                <Link to="/login">Connexion</Link>
                <Link to="/register">Inscription</Link>
              </div>
            </div>
            <div className="col-lg-4">
              <h6 className="text-uppercase small letter-spacing mb-3 text-muted">Contact</h6>
              <p className="small mb-1 text-muted">{CONTACT.email}</p>
              <p className="small mb-0 text-muted">
                <a href={CONTACT.phoneHref} className="text-decoration-none" style={{ color: 'inherit' }}>
                  {CONTACT.phone}
                </a>
              </p>
            </div>
          </div>
          <div className="site-footer__bottom text-center">
            &copy; {new Date().getFullYear()} {BRAND.copyright}
          </div>
        </div>
      </footer>
    </>
  );
}
