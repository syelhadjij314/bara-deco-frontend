import { useState } from 'react';
import { useAdminProjects } from '../../hooks/useData';
import { projectService } from '../../services';

const CATEGORIES = [
  { val:'interieur',  label:'Intérieur' },
  { val:'exterieur',  label:'Extérieur' },
  { val:'plafond',    label:'Faux plafond' },
  { val:'commercial', label:'Commercial' },
];

function ProjectModal({ project, onClose, onSaved }) {
  const [form, setForm] = useState(project || {
    title:'', description:'', category:'interieur', is_active:true,
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview]     = useState(project?.image || null);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('title',       form.title);
      fd.append('description', form.description);
      fd.append('category',    form.category);
      fd.append('is_active',   form.is_active ? 1 : 0);
      if (imageFile) fd.append('image', imageFile);

      if (project?.id) {
        await projectService.adminUpdate(project.id, fd);
      } else {
        await projectService.adminCreate(fd);
      }
      onSaved();
    } catch (e) {
      const errs = e.response?.data?.errors;
      setError(errs ? Object.values(errs).flat().join(' ') : 'Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="a-modal-overlay" onClick={onClose}>
      <div className="a-modal" onClick={e => e.stopPropagation()}>
        <div className="a-modal__header">
          <h2>{project ? 'Modifier la réalisation' : 'Nouvelle réalisation'}</h2>
          <button onClick={onClose} className="a-modal__close">✕</button>
        </div>
        <form onSubmit={handleSubmit} className="a-modal__body">
          {error && <div className="admin-alert admin-alert--error">{error}</div>}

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
              <label>Catégorie *</label>
              <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}>
                {CATEGORIES.map(c => <option key={c.val} value={c.val}>{c.label}</option>)}
              </select>
            </div>
            <div className="a-form-group a-form-group--check">
              <label>
                <input type="checkbox" checked={form.is_active}
                  onChange={e => setForm(f => ({...f, is_active: e.target.checked}))} />
                Visible sur le site
              </label>
            </div>
          </div>
          <div className="a-form-group">
            <label>{project ? 'Remplacer l\'image' : 'Image *'}</label>
            <input type="file" accept="image/*" onChange={handleImage} required={!project} />
            {preview && <img src={preview} alt="Aperçu" className="a-img-preview" />}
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

export default function AdminProjects() {
  const [filters, setFilters] = useState({ search:'', category:'' });
  const { data, loading, refetch } = useAdminProjects(filters);
  const [modal, setModal] = useState(null);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer cette réalisation ?')) return;
    await projectService.adminDelete(id);
    refetch();
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Réalisations</h1>
        <button className="a-btn a-btn--primary" onClick={() => setModal('new')}>
          <i className="fas fa-plus" /> Ajouter
        </button>
      </div>

      <div className="admin-toolbar">
        <input className="a-search" placeholder="Rechercher…" value={filters.search}
          onChange={e => setFilters(f => ({...f, search: e.target.value}))} />
        <select value={filters.category} onChange={e => setFilters(f => ({...f, category: e.target.value}))}>
          <option value="">Toutes les catégories</option>
          {CATEGORIES.map(c => <option key={c.val} value={c.val}>{c.label}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="admin-loading">Chargement…</div>
      ) : (
        <div className="a-projects-grid">
          {data?.data?.map(p => (
            <div key={p.id} className={`a-project-card ${!p.is_active ? 'a-project-card--inactive' : ''}`}>
              <div className="a-project-card__img">
                <img src={p.image} alt={p.title} loading="lazy" />
                {!p.is_active && <span className="a-project-card__hidden">Masqué</span>}
              </div>
              <div className="a-project-card__body">
                <span className="a-project-card__cat">{CATEGORIES.find(c => c.val === p.category)?.label}</span>
                <h3 className="a-project-card__title">{p.title}</h3>
                <p className="a-project-card__desc">{p.description}</p>
              </div>
              <div className="a-project-card__actions">
                <button className="a-btn a-btn--ghost a-btn--sm" onClick={() => setModal(p)}>
                  <i className="fas fa-edit" /> Modifier
                </button>
                <button className="a-btn a-btn--danger a-btn--sm" onClick={() => handleDelete(p.id)}>
                  <i className="fas fa-trash" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modal && (
        <ProjectModal
          project={modal === 'new' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); refetch(); }}
        />
      )}
    </div>
  );
}
