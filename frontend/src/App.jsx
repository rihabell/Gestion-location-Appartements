import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ApartmentList from './pages/ApartmentList';
import ApartmentDetail from './pages/ApartmentDetail';
import Reservations from './pages/Reservations';
import Payments from './pages/Payments';
import Dashboard from './pages/Dashboard';
import AdminApartments from './pages/AdminApartments';
import AdminLocataires from './pages/AdminLocataires';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/appartements" element={<ApartmentList />} />
            <Route path="/appartements/:id" element={<ApartmentDetail />} />
            <Route path="/reservations" element={
              <ProtectedRoute><Reservations /></ProtectedRoute>
            } />
            <Route path="/paiements" element={
              <ProtectedRoute><Payments /></ProtectedRoute>
            } />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute adminOnly><Dashboard /></ProtectedRoute>
            } />
            <Route path="/admin/appartements" element={
              <ProtectedRoute adminOnly><AdminApartments /></ProtectedRoute>
            } />
            <Route path="/admin/locataires" element={
              <ProtectedRoute adminOnly><AdminLocataires /></ProtectedRoute>
            } />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
