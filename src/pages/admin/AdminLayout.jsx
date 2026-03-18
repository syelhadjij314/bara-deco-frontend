import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAdminStats } from '../../hooks/useData';

const NAV = [
  { to: '/admin',                label: 'Tableau de bord', icon: 'fa-chart-bar',    end: true },
  { to: '/admin/realisations',   label: 'Réalisations',    icon: 'fa-images' },
  { to: '/admin/services',       label: 'Services',        icon: 'fa-paint-roller' },
  { to: '/admin/messages',       label: 'Messages',        icon: 'fa-envelope',    badge: true },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { stats } = useAdminStats();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">BARA<span>DECO</span></div>

        <nav className="admin-sidebar__nav">
          {NAV.map(({ to, label, icon, end, badge }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
            >
              <i className={`fas ${icon}`} />
              <span>{label}</span>
              {badge && stats?.unread > 0 && (
                <span className="admin-badge">{stats.unread}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <div className="admin-sidebar__user">
            <div className="admin-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <div className="admin-sidebar__user-name">{user?.name}</div>
              <div className="admin-sidebar__user-role">Administrateur</div>
            </div>
          </div>
          <button
            className="admin-sidebar__logout"
            onClick={async () => { await logout(); navigate('/'); }}
          >
            <i className="fas fa-sign-out-alt" /> Déconnexion
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
