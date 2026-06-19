import { useCallback, useEffect, useState } from 'react';
import api from '../api/client';
import ApartmentCard from '../components/ApartmentCard';
import PageHeader from '../components/PageHeader';

const EMPTY_FILTERS = {
  search: '', type: '', disponible: '', prix_min: '', prix_max: '',
};

export default function ApartmentList() {
  const [appartements, setAppartements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const fetchAppartements = useCallback(async (activeFilters = filters) => {
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(activeFilters).filter(([, v]) => v !== '')
      );
      const res = await api.get('/appartements', { params });
      setAppartements(res.data);
    } catch {
      setAppartements([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAppartements(filters);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters, fetchAppartements]);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchAppartements(filters);
  };

  const resetFilters = () => {
    setFilters(EMPTY_FILTERS);
    fetchAppartements(EMPTY_FILTERS);
  };

  return (
    <>
      <PageHeader title="Catalogue des appartements" />

      <div className="filter-panel">
        <div className="filter-panel__title">Filtres de recherche</div>
        <form onSubmit={handleFilter} className="row g-3 align-items-end">
          <div className="col-md-3">
            <label className="form-label small text-muted">Recherche libre</label>
            <input
              className="form-control"
              placeholder="Ex : Casablanca, T2, balcon, 7500..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small text-muted">Type</label>
            <select
              className="form-select"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option value="">Tous</option>
              <option value="Studio">Studio</option>
              <option value="T1">T1</option>
              <option value="T2">T2</option>
              <option value="T3">T3</option>
              <option value="Loft">Loft</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small text-muted">Disponibilité</label>
            <select
              className="form-select"
              value={filters.disponible}
              onChange={(e) => setFilters({ ...filters, disponible: e.target.value })}
            >
              <option value="">Tous</option>
              <option value="true">Disponible</option>
              <option value="false">Occupé</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small text-muted">Prix min.</label>
            <input
              type="number"
              className="form-control"
              placeholder="MAD"
              value={filters.prix_min}
              onChange={(e) => setFilters({ ...filters, prix_min: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small text-muted">Prix max.</label>
            <input
              type="number"
              className="form-control"
              placeholder="MAD"
              value={filters.prix_max}
              onChange={(e) => setFilters({ ...filters, prix_max: e.target.value })}
            />
          </div>
          <div className="col-md-1">
            <button type="submit" className="btn btn-primary w-100">Filtrer</button>
          </div>
        </form>
        <button type="button" className="btn btn-link btn-sm text-muted px-0 mt-2" onClick={resetFilters}>
          Réinitialiser les filtres
        </button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-secondary" role="status" />
          <p className="text-muted mt-3 mb-0">Recherche en cours...</p>
        </div>
      ) : appartements.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          Aucun appartement ne correspond à votre recherche. Essayez d&apos;autres mots-clés (ville, type, prix).
        </div>
      ) : (
        <>
          <p className="text-muted small mb-3">{appartements.length} bien(s) trouvé(s)</p>
          <div className="row g-4">
            {appartements.map((apt) => (
              <div key={apt.id} className="col-md-6 col-lg-4">
                <ApartmentCard appartement={apt} />
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
