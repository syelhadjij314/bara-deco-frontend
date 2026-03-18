import { useAdminStats } from '../../hooks/useData';
import { Link } from 'react-router-dom';

function StatCard({ icon, label, value, color, to }) {
  const content = (
    <div className="a-stat-card" style={{ '--c': color }}>
      <div className="a-stat-card__icon"><i className={`fas ${icon}`} /></div>
      <div>
        <div className="a-stat-card__value">{value ?? '—'}</div>
        <div className="a-stat-card__label">{label}</div>
      </div>
    </div>
  );
  return to ? <Link to={to} style={{ textDecoration:'none' }}>{content}</Link> : content;
}

export default function AdminDashboard() {
  const { stats, loading } = useAdminStats();

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Tableau de bord</h1>
        <span className="admin-page-date">
          {new Date().toLocaleDateString('fr-FR', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </span>
      </div>

      <div className="a-stats-grid">
        <StatCard icon="fa-images"    label="Réalisations"         value={loading ? '…' : stats?.total ?? '—'}  color="#f8b500" to="/admin/realisations" />
        <StatCard icon="fa-envelope"  label="Messages non lus"     value={loading ? '…' : stats?.unread ?? 0}   color="#ef4444" to="/admin/messages" />
        <StatCard icon="fa-comments"  label="Total messages"       value={loading ? '…' : stats?.total ?? 0}    color="#3b82f6" to="/admin/messages" />
        <StatCard icon="fa-paint-roller" label="Services actifs"   value={4}                                     color="#10b981" to="/admin/services" />
      </div>

      <div className="a-quick-links">
        <h2>Actions rapides</h2>
        <div className="a-quick-grid">
          <Link to="/admin/realisations" className="a-quick-card">
            <i className="fas fa-plus-circle" />
            <span>Ajouter une réalisation</span>
          </Link>
          <Link to="/admin/services" className="a-quick-card">
            <i className="fas fa-edit" />
            <span>Gérer les services</span>
          </Link>
          <Link to="/admin/messages" className="a-quick-card">
            <i className="fas fa-inbox" />
            <span>Voir les messages</span>
            {stats?.unread > 0 && <span className="a-quick-badge">{stats.unread} nouveau{stats.unread > 1 ? 'x' : ''}</span>}
          </Link>
          <a href="/" target="_blank" rel="noreferrer" className="a-quick-card">
            <i className="fas fa-external-link-alt" />
            <span>Voir le site</span>
          </a>
        </div>
      </div>
    </div>
  );
}
