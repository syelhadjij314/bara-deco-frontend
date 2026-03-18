import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(form);
      navigate('/admin', { replace: true });
    } catch (e) {
      setError(e.response?.data?.message || 'Identifiants incorrects.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">BARA<span>DECO</span></div>
        <h2>Administration</h2>
        <p>Connectez-vous pour gérer votre site</p>

        {error && <div className="admin-alert admin-alert--error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="a-form-group">
            <label>Email</label>
            <input type="email" value={form.email}
              onChange={e => setForm(f => ({...f, email: e.target.value}))}
              placeholder="admin@bara-deco.sn" required autoFocus />
          </div>
          <div className="a-form-group">
            <label>Mot de passe</label>
            <input type="password" value={form.password}
              onChange={e => setForm(f => ({...f, password: e.target.value}))}
              placeholder="••••••••" required />
          </div>
          <button type="submit" className="a-btn a-btn--primary a-btn--full" disabled={loading}>
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}
