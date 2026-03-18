import { useState } from 'react';
import { useAdminContacts } from '../../hooks/useData';
import { contactService } from '../../services';

const STATUS = {
  new:     { label:'Nouveau',  cls:'a-pill--yellow' },
  read:    { label:'Lu',       cls:'a-pill--blue' },
  replied: { label:'Répondu',  cls:'a-pill--green' },
};

const SERVICES = {
  'peinture-interieur': 'Peinture intérieure',
  'peinture-exterieur': 'Peinture extérieure',
  'faux-plafond':       'Faux plafond',
  'decoration':         'Décoration',
  'autre':              'Autre',
};

function MessageModal({ contact, onClose, onUpdated }) {
  const [marking, setMarking] = useState(false);
  const s = STATUS[contact.status] || STATUS.new;

  const markReplied = async () => {
    setMarking(true);
    await contactService.adminMarkReply(contact.id);
    onUpdated();
    setMarking(false);
  };

  return (
    <div className="a-modal-overlay" onClick={onClose}>
      <div className="a-modal a-modal--lg" onClick={e => e.stopPropagation()}>
        <div className="a-modal__header">
          <div>
            <h2>{contact.name}</h2>
            <span className={`a-pill ${s.cls}`}>{s.label}</span>
          </div>
          <button onClick={onClose} className="a-modal__close">✕</button>
        </div>
        <div className="a-modal__body">
          <div className="a-msg-meta">
            <div><i className="fas fa-phone" /> <a href={`tel:${contact.phone}`}>{contact.phone}</a></div>
            <div><i className="fas fa-envelope" /> <a href={`mailto:${contact.email}`}>{contact.email}</a></div>
            <div><i className="fas fa-paint-roller" /> {SERVICES[contact.service] || contact.service}</div>
            <div><i className="fas fa-clock" /> {new Date(contact.created_at).toLocaleDateString('fr-FR', { year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' })}</div>
          </div>
          <div className="a-msg-body">
            <h4>Message :</h4>
            <p>{contact.message}</p>
          </div>
          <div className="a-modal__actions">
            <a href={`tel:${contact.phone}`} className="a-btn a-btn--primary">
              <i className="fas fa-phone" /> Appeler
            </a>
            <a href={`https://wa.me/${contact.phone.replace(/\s/g,'')}`} className="a-btn a-btn--whatsapp" target="_blank" rel="noreferrer">
              <i className="fab fa-whatsapp" /> WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="a-btn a-btn--ghost">
              <i className="fas fa-envelope" /> Email
            </a>
            {contact.status !== 'replied' && (
              <button className="a-btn a-btn--ghost" onClick={markReplied} disabled={marking}>
                <i className="fas fa-check" /> Marquer répondu
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminContacts() {
  const [filters, setFilters] = useState({ status:'', search:'' });
  const { data, loading, refetch } = useAdminContacts(filters);
  const [selected, setSelected] = useState(null);

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ce message ?')) return;
    await contactService.adminDelete(id);
    refetch();
  };

  const openMessage = async (contact) => {
    setSelected(contact);
    // If new, refresh list after opening (will be marked read server-side)
    if (contact.status === 'new') setTimeout(refetch, 500);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1>Messages reçus</h1>
      </div>

      <div className="admin-toolbar">
        <input className="a-search" placeholder="Rechercher par nom, email…" value={filters.search}
          onChange={e => setFilters(f => ({...f, search: e.target.value}))} />
        <select value={filters.status} onChange={e => setFilters(f => ({...f, status: e.target.value}))}>
          <option value="">Tous les statuts</option>
          <option value="new">Nouveau</option>
          <option value="read">Lu</option>
          <option value="replied">Répondu</option>
        </select>
      </div>

      {loading ? <div className="admin-loading">Chargement…</div> : (
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr><th>Statut</th><th>Nom</th><th>Téléphone</th><th>Service</th><th>Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {data?.data?.map(c => {
                const s = STATUS[c.status] || STATUS.new;
                return (
                  <tr key={c.id} className={c.status === 'new' ? 'a-table-row--bold' : ''}>
                    <td><span className={`a-pill ${s.cls}`}>{s.label}</span></td>
                    <td>
                      <button className="a-link-btn" onClick={() => openMessage(c)}>{c.name}</button>
                    </td>
                    <td><a href={`tel:${c.phone}`}>{c.phone}</a></td>
                    <td>{SERVICES[c.service] || c.service}</td>
                    <td>{new Date(c.created_at).toLocaleDateString('fr-FR')}</td>
                    <td>
                      <div className="a-table-actions">
                        <button className="a-btn a-btn--ghost a-btn--sm" onClick={() => openMessage(c)}>
                          Voir
                        </button>
                        <button className="a-btn a-btn--danger a-btn--sm" onClick={() => handleDelete(c.id)}>
                          <i className="fas fa-trash" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <MessageModal
          contact={selected}
          onClose={() => setSelected(null)}
          onUpdated={() => { setSelected(null); refetch(); }}
        />
      )}
    </div>
  );
}
