import { useState, useEffect } from 'react';
import { serviceService } from '../../services';

const ICONS = [
  'fa-paint-roller','fa-home','fa-border-all','fa-palette',
  'fa-hard-hat','fa-tools','fa-ruler','fa-brush',
];

function ServiceModal({ service, onClose, onSaved }) {
  const [form, setForm] = useState(service || {
    title:'', description:'', icon:'fa-paint-roller', items:[], is_active:true, sort_order:0,
  });
  const [itemsText, setItemsText] = useState((service?.items || []).join('\n'));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const items = itemsText.split('\n').map(s => s.trim()).filter(Boolean);
    try {
      if (service?.id) {
        await serviceService.adminUpdate(service.id, { ...form, items });
      } else {
        await serviceService.adminCreate({ ...form, items });
      }
      onSaved();
    } finally { setSaving(false); }
  };

  return (
    <div className="a-modal-overlay" onClick={onClose}>
      <div className="a-modal" onClick={e => e.stopPropagation()}>
        <div className="a-modal__header">
          <h2>{service ? 'Modifier le service' : 'Nouveau service'}</h2>
          <button onClick={onClose} className="a-modal__close">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="a-modal__body">
          <div className="a-form-group">
            <label>Titre *</label>
            <input value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} required />
          </div>
          <div className="a-form-group">
            <label>Description *</label>
            <textarea rows={2} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} required />
          </div>
          <div className="a-form-row">
            <div className="a-form-group">
              <label>Icône FontAwesome</label>
              <select value={form.icon} onChange={e => setForm(f => ({...f, icon: e.target.value}))}>
                {ICONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
              </select>
            </div>
            <div className="a-form-group">
              <label>Ordre</label>
              <input type="number" min="0" value={form.sort_order}
                onChange={e => setForm(f => ({...f, sort_order: +e.target.value}))} />
            </div>
          </div>
          <div className="a-form-group">
            <label>Prestations (une par ligne)</label>
            <textarea rows={4} value={itemsText} onChange={e => setItemsText(e.target.value)}
              placeholder="Appartements & Maisons&#10;Bureaux & Commerces&#10;Travaux de rénovation" />
          </div>
          <div className="a-form-group a-form-group--check">
            <label>
              <input type="checkbox" checked={form.is_active}
                onChange={e => setForm(f => ({...f, is_active: e.target.checked}))} />
              Actif
            </label>
          </div>
          <div className="a-modal__actions">
            <button type="button" onClick={onClose} className="a-btn a-btn--ghost">Annuler</button>
            <button type="submit" className="a-btn a-btn--primary" disabled={saving}>
              {saving ? 'Sauvegarde…' : 'Sauvegarder'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [modal, setModal]       = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const r = await serviceService.adminGetAll();
      setServices(r.data.data);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce service ?')) return;
    await serviceService.adminDelete(id);
    load();
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Services</h1>
        <button className="a-btn a-btn--primary" onClick={() => setModal('new')}>
          <i className="fas fa-plus" /> Ajouter
        </button>
      </div>

      {loading ? <div className="admin-loading">Chargement…</div> : (
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr><th>Icône</th><th>Titre</th><th>Prestations</th><th>Statut</th><th>Ordre</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {services.map(s => (
                <tr key={s.id}>
                  <td><i className={`fas ${s.icon} a-table-icon`} /></td>
                  <td><strong>{s.title}</strong></td>
                  <td>{(s.items || []).length} éléments</td>
                  <td>
                    <span className={`a-pill ${s.is_active ? 'a-pill--green' : 'a-pill--grey'}`}>
                      {s.is_active ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>{s.sort_order}</td>
                  <td>
                    <div className="a-table-actions">
                      <button className="a-btn a-btn--ghost a-btn--sm" onClick={() => setModal(s)}>
                        <i className="fas fa-edit" />
                      </button>
                      <button className="a-btn a-btn--danger a-btn--sm" onClick={() => handleDelete(s.id)}>
                        <i className="fas fa-trash" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <ServiceModal
          service={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load(); }}
        />
      )}
    </div>
  );
}
