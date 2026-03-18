import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Site vitrine (single page)
import HomePage from './pages/HomePage';

// Admin
import AdminLogin     from './pages/admin/AdminLogin';
import AdminLayout    from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProjects  from './pages/admin/AdminProjects';
import AdminServices  from './pages/admin/AdminServices';
import AdminContacts  from './pages/admin/AdminContacts';

function RequireAdmin({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'#1a1a1a', color:'#f8b500', fontFamily:'Poppins,sans-serif', fontSize:'1.1rem' }}>
      Chargement…
    </div>
  );
  if (!user?.is_admin) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Site vitrine – une seule page */}
          <Route path="/" element={<HomePage />} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
            <Route index              element={<AdminDashboard />} />
            <Route path="realisations" element={<AdminProjects />} />
            <Route path="services"    element={<AdminServices />} />
            <Route path="messages"    element={<AdminContacts />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
