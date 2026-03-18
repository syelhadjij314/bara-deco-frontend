import { useState, useEffect, useRef } from 'react';
import { useProjects, useServices } from '../hooks/useData';
import { contactService } from '../services';

// ─── Animated Counter ─────────────────────────────────────────────────────────
function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const step = Math.ceil(target / 80);
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            setCount(current);
            if (current >= target) clearInterval(timer);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ item, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose}>
      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>✕</button>
        <img src={item.image} alt={item.title} className="lightbox-img" />
        <div className="lightbox-info">
          <h3 className="lightbox-title">{item.title}</h3>
          <p className="lightbox-desc">{item.description}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeSection, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
      const sections = ['home','about','services','portfolio','contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(id); break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const links = [
    { id: 'home',      label: 'Accueil' },
    { id: 'about',     label: 'À propos' },
    { id: 'services',  label: 'Services' },
    { id: 'portfolio', label: 'Réalisations' },
    { id: 'contact',   label: 'Contact' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a href="#home" className="logo" onClick={e => { e.preventDefault(); scrollTo('home'); }}>
          BARA<span>DECO</span>
        </a>
        <nav className="nav">
          <button className={`nav-toggle ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(v => !v)}>
            <span className="hamburger" />
          </button>
          <ul className={`nav-list ${menuOpen ? 'active' : ''}`}>
            {links.map(l => (
              <li key={l.id}>
                <button
                  className={`nav-link ${activeSection === l.id ? 'active' : ''}`}
                  onClick={() => scrollTo(l.id)}
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <span className="hero-subtitle">Artisan Professionnel</span>
          <h1 className="hero-title">
            Peinture & Décoration<br />
            <span className="highlight">Haute Qualité</span>
          </h1>
          <p className="hero-description">
            Spécialiste en peinture intérieure/extérieure, faux plafonds plâtre et décoration.<br />
            Des finitions impeccables pour transformer vos espaces.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              <i className="fas fa-file-alt" /> Demander un devis
            </button>
            <button className="btn btn-secondary" onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
              <i className="fas fa-images" /> Voir nos réalisations
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number"><AnimatedCounter target={10} suffix="+" /></span>
              <span className="stat-label">Années d'expérience</span>
            </div>
            <div className="stat">
              <span className="stat-number"><AnimatedCounter target={250} suffix="+" /></span>
              <span className="stat-label">Projets réalisés</span>
            </div>
            <div className="stat">
              <span className="stat-number"><AnimatedCounter target={200} suffix="+" /></span>
              <span className="stat-label">Clients satisfaits</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/hero-banner.jpeg" alt="Artisan BARA DECO en travail" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Notre expertise</span>
          <h2 className="section-title">À propos de <span className="highlight">BARA DECO</span></h2>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              <strong>BARA POUYE</strong>, artisan passionné connu sous le nom de <strong>BARA DECO</strong>,
              apporte plus de 10 ans d'expertise dans la peinture et la décoration.
            </p>
            <p>
              Notre philosophie : des finitions soignées, des matériaux de qualité et un respect
              scrupuleux des délais. Chaque projet est unique et mérite une attention particulière.
            </p>
            <div className="about-features">
              {['Devis gratuit et détaillé','Matériaux de qualité','Respect des délais','Garantie satisfaction'].map(f => (
                <div className="feature" key={f}>
                  <i className="fas fa-check-circle" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-image">
            <img src="/images/about-profile.jpeg" alt="BARA POUYE - Artisan" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────
function Services() {
  const { services, loading } = useServices();

  // Fallback static if API not loaded
  const fallback = [
    { id:1, title:'Peinture Intérieure', description:'Revitalisation complète de vos intérieurs avec des finitions impeccables.', icon:'fa-paint-roller', items:['Appartements & Maisons','Bureaux & Commerces','Travaux de rénovation'] },
    { id:2, title:'Peinture Extérieure', description:'Protection et embellissement durable de vos façades.', icon:'fa-home', items:['Façades & Murs extérieurs','Portails & Clôtures','Terrasses & Balcons'] },
    { id:3, title:'Faux Plafonds', description:'Conception et pose de faux plafonds en plâtre avec éclairage intégré.', icon:'fa-border-all', items:['Plafonds simples','Plafonds décoratifs','Éclairage intégré LED'] },
    { id:4, title:'Décoration Intérieure', description:'Harmonisation complète de vos espaces.', icon:'fa-palette', items:['Conseil couleurs','Agencement d\'espace','Finitions décoratives'] },
  ];

  const list = services.length > 0 ? services : fallback;

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Ce que nous offrons</span>
          <h2 className="section-title">Nos <span className="highlight">Services</span></h2>
        </div>
        <div className="services-grid">
          {loading
            ? [...Array(4)].map((_, i) => <div key={i} className="service-skeleton" />)
            : list.map(s => (
              <div className="service-card" key={s.id}>
                <div className="service-icon"><i className={`fas ${s.icon}`} /></div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-description">{s.description}</p>
                <ul className="service-list">
                  {(s.items || []).map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio ────────────────────────────────────────────────────────────────
const FILTERS = [
  { val: 'all',        label: 'Tous les projets' },
  { val: 'interieur',  label: 'Intérieur' },
  { val: 'exterieur',  label: 'Extérieur' },
  { val: 'plafond',    label: 'Faux plafonds' },
  { val: 'commercial', label: 'Commercial' },
];

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxItem, setLightboxItem] = useState(null);
  const { projects, loading } = useProjects(activeFilter);

  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Notre travail</span>
          <h2 className="section-title">Nos <span className="highlight">Réalisations</span></h2>
        </div>
        <div className="portfolio-filters">
          {FILTERS.map(f => (
            <button
              key={f.val}
              className={`filter-btn ${activeFilter === f.val ? 'active' : ''}`}
              onClick={() => setActiveFilter(f.val)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="portfolio-grid">
          {loading
            ? [...Array(6)].map((_, i) => <div key={i} className="portfolio-skeleton" />)
            : projects.map(p => (
              <div className="portfolio-item" key={p.id}>
                <div className="portfolio-img">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <div className="portfolio-overlay">
                    <button className="portfolio-view" onClick={() => setLightboxItem(p)}>
                      <i className="fas fa-search-plus" />
                    </button>
                  </div>
                </div>
                <div className="portfolio-info">
                  <span className="portfolio-category">{p.category_label || p.category}</span>
                  <h3 className="portfolio-title">{p.title}</h3>
                  <p className="portfolio-desc">{p.description}</p>
                </div>
              </div>
            ))
          }
        </div>
      </div>
      {lightboxItem && <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />}
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm]     = useState({ name:'', phone:'', email:'', service:'', message:'' });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]   = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await contactService.submit(form);
      setSuccess(true);
      setForm({ name:'', phone:'', email:'', service:'', message:'' });
    } catch (e) {
      const errs = e.response?.data?.errors;
      setError(errs ? Object.values(errs).flat().join(' ') : 'Erreur lors de l\'envoi. Réessayez.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <div className="section-header" style={{ textAlign:'left' }}>
              <span className="section-subtitle">Contactez-nous</span>
              <h2 className="section-title">Travaillons <span className="highlight">ensemble</span></h2>
            </div>
            <p className="contact-description">
              Prêt à transformer votre espace ? Contactez-nous pour un devis gratuit
              et personnalisé selon vos besoins.
            </p>
            <div className="contact-details">
              {[
                { icon:'fa-phone', label:'Téléphone', value:'+221 77 728 75 48', href:'tel:+221777287548' },
                { icon:'fa-envelope', label:'Email', value:'pouyebara48@gmail.com', href:'mailto:pouyebara48@gmail.com' },
                { icon:'fa-map-marker-alt', label:"Zone d'intervention", value:'Dakar et régions environnantes', href:null },
              ].map(c => (
                <div className="contact-item" key={c.label}>
                  <div className="contact-icon"><i className={`fas ${c.icon}`} /></div>
                  <div className="contact-text">
                    <h4>{c.label}</h4>
                    {c.href ? <a href={c.href}>{c.value}</a> : <span>{c.value}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="social-links">
              <a href="https://wa.me/+221777287548" className="social-link whatsapp" target="_blank" rel="noreferrer">
                <i className="fab fa-whatsapp" /> WhatsApp
              </a>
              <a href="https://www.facebook.com/share/1BvsfSz4LQ/" className="social-link facebook" target="_blank" rel="noreferrer">
                <i className="fab fa-facebook-f" /> Facebook
              </a>
              <a href="https://www.instagram.com/decorbara" className="social-link instagram" target="_blank" rel="noreferrer">
                <i className="fab fa-instagram" /> Instagram
              </a>
            </div>
          </div>
          <div className="contact-form">
            {success ? (
              <div className="form-success">
                <i className="fas fa-check-circle" />
                <h3>Message envoyé !</h3>
                <p>Merci ! Nous vous répondrons dans les plus brefs délais.</p>
                <button className="btn btn-primary" onClick={() => setSuccess(false)}>Envoyer un autre message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && <div className="form-error-msg">{error}</div>}
                <div className="form-group">
                  <input name="name" type="text" placeholder="Votre nom complet" value={form.name}
                    onChange={e => setForm(f => ({...f, name: e.target.value}))} required />
                </div>
                <div className="form-group">
                  <input name="phone" type="tel" placeholder="Votre téléphone" value={form.phone}
                    onChange={e => setForm(f => ({...f, phone: e.target.value}))} required />
                </div>
                <div className="form-group">
                  <input name="email" type="email" placeholder="Votre email" value={form.email}
                    onChange={e => setForm(f => ({...f, email: e.target.value}))} required />
                </div>
                <div className="form-group">
                  <select name="service" value={form.service} onChange={e => setForm(f => ({...f, service: e.target.value}))} required>
                    <option value="" disabled>Service souhaité</option>
                    <option value="peinture-interieur">Peinture intérieure</option>
                    <option value="peinture-exterieur">Peinture extérieure</option>
                    <option value="faux-plafond">Faux plafond</option>
                    <option value="decoration">Décoration</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea name="message" placeholder="Décrivez votre projet..." rows={5} value={form.message}
                    onChange={e => setForm(f => ({...f, message: e.target.value}))} required />
                </div>
                <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
                  {sending
                    ? <><i className="fas fa-spinner fa-spin" /> Envoi en cours...</>
                    : <><i className="fas fa-paper-plane" /> Envoyer la demande</>
                  }
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <a href="#" className="footer-logo" onClick={e => { e.preventDefault(); scrollTo('home'); }}>
              BARA<span>DECO</span>
            </a>
            <p className="footer-description">
              Artisan professionnel spécialisé en peinture, faux plafonds et décoration intérieure.
              Qualité, fiabilité et satisfaction garantie.
            </p>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">Services</h4>
            <ul className="footer-links">
              {['Peinture intérieure','Peinture extérieure','Faux plafonds plâtre','Décoration intérieure'].map(s => (
                <li key={s}><button onClick={() => scrollTo('services')}>{s}</button></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">Liens rapides</h4>
            <ul className="footer-links">
              {[['home','Accueil'],['about','À propos'],['portfolio','Réalisations'],['contact','Contact']].map(([id,label]) => (
                <li key={id}><button onClick={() => scrollTo(id)}>{label}</button></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="footer-title">Contact</h4>
            <div className="footer-contact">
              <p><i className="fas fa-phone" /> +221 77 728 75 48</p>
              <p><i className="fas fa-envelope" /> pouyebara48@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} BARA DECO. Tous droits réservés.</p>
          <p>Conception moderne par KOUREL DEV</p>
        </div>
      </div>
      <button
        className={`back-to-top ${visible ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fas fa-arrow-up" />
      </button>
    </footer>
  );
}

// ─── Page principale ─────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}
