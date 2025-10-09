function qs(sel, el = document) { return el.querySelector(sel); }
function qsa(sel, el = document) { return Array.from(el.querySelectorAll(sel)); }
function el(tag, opts = {}) { const n = document.createElement(tag); Object.assign(n, opts); return n; }

const fallbackConfig = {
  site: {
    name: "BlueArc Photo",
    colors: { primary: "#00BAEB", background: "#000000", text: "#E6F5F5", surface: "#0b0d0f" },
    meta: {
      title: "BlueArc Photo — Editorial, Sports & Lifestyle Photography",
      description: "A boutique photo agency crafting editorial, sports and lifestyle stories."
    },
    nav: [
      { label: "Work", target: "#work" },
      { label: "Services", target: "#services" },
      { label: "About", target: "#about" },
      { label: "Clients", target: "#clients" },
      { label: "Contact", target: "#contact" }
    ]
  },
  hero: {
    headline: "Images that move people.",
    subheadline: "We create bold, story‑first visuals for brands and athletes.",
    primaryCta: { label: "See Work", target: "#work" },
    secondaryCta: { label: "Book a Call", target: "#contact" },
    backgroundImage: ""
  },
  portfolio: {
    categories: ["All", "Editorial", "Sports", "Lifestyle", "Portraits"],
    items: [
      { title: "Desert Sprint", category: "Sports", image: "https://images.unsplash.com/photo-1549660942-bbb3b8b60e2d?auto=format&fit=crop&w=1600&q=60", url: "#" },
      { title: "City Shadows", category: "Editorial", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=60", url: "#" },
      { title: "Golden Hour", category: "Lifestyle", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=60", url: "#" },
      { title: "Game Face", category: "Portraits", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=60", url: "#" },
      { title: "Court Vision", category: "Sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=60", url: "#" },
      { title: "Coastal Run", category: "Lifestyle", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1600&q=60", url: "#" }
    ]
  },
  services: [
    { title: "Editorial & Features", description: "Long-form visual storytelling for print and digital." },
    { title: "Commercial Campaigns", description: "Full-service production for brand shoots." },
    { title: "Athlete & Team Coverage", description: "On-site coverage, media days, and season packages." }
  ],
  clients: [ { name: "Adidas" }, { name: "Red Bull" }, { name: "ESPN" }, { name: "Nike" }, { name: "Strava" }, { name: "Gatorade" } ],
  testimonials: [
    { quote: "They delivered under impossible timelines.", author: "Creative Director, Red Bull" },
    { quote: "Sharp eye and seamless process.", author: "Brand Lead, Adidas" }
  ],
  about: {
    blurb: "We are a photo agency specializing in narrative-driven imagery across sport, editorial and lifestyle.",
    photo: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1600&q=60"
  },
  team: [
    { name: "Alex Rivera", role: "Founder / Photographer", photo: "https://images.unsplash.com/photo-1544006659-f0b21884ce1d?auto=format&fit=crop&w=1200&q=60" },
    { name: "Maya Chen", role: "Producer", photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=1200&q=60" },
    { name: "Sam Patel", role: "Post-Production Lead", photo: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=1200&q=60" },
    { name: "Jordan Lee", role: "Assistant", photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=60" }
  ],
  contact: {
    email: "hello@bluearc.photo",
    phone: "+1 (555) 123-4567",
    location: "Los Angeles, CA",
    form: { type: "mailto", endpoint: "hello@bluearc.photo" },
    social: [
      { label: "Instagram", url: "https://instagram.com/youragency" },
      { label: "X", url: "https://x.com/youragency" },
      { label: "LinkedIn", url: "https://linkedin.com/company/youragency" }
    ]
  }
};

async function loadConfig() {
  try {
    const res = await fetch('./config.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Config not found');
    return await res.json();
  } catch (e) {
    return fallbackConfig;
  }
}

function applyThemeColors(colors) {
  if (!colors) return;
  const root = document.documentElement;
  if (colors.primary) root.style.setProperty('--color-primary', colors.primary);
  if (colors.background) root.style.setProperty('--color-bg', colors.background);
  if (colors.text) root.style.setProperty('--color-text', colors.text);
  if (colors.surface) root.style.setProperty('--color-surface', colors.surface);
  const theme = qs('meta[name="theme-color"]');
  if (theme && colors.primary) theme.setAttribute('content', colors.primary);
}

function updateHeadMeta(site) {
  if (!site) return;
  document.title = site.meta?.title || site.name || document.title;
  const desc = qs('meta[name="description"]');
  if (desc && site.meta?.description) desc.setAttribute('content', site.meta.description);
  const ogt = qs('meta[property="og:title"]');
  if (ogt) ogt.setAttribute('content', site.meta?.title || site.name || '');
  const ogd = qs('meta[property="og:description"]');
  if (ogd && site.meta?.description) ogd.setAttribute('content', site.meta.description);
}

function buildNav(site) {
  qs('#brandName').textContent = site?.name || 'Your Agency';
  const nav = qs('#navLinks');
  nav.innerHTML = '';
  (site?.nav || []).forEach((item, idx) => {
    const a = el('a', { href: item.target, textContent: item.label });
    if (idx === 0) a.setAttribute('aria-current', 'page');
    nav.appendChild(a);
  });
}

function setupMobileNav() {
  const toggle = qs('#navToggle');
  const links = qs('#navLinks');
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!links.contains(e.target) && !toggle.contains(e.target)) {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function renderHero(hero) {
  qs('#heroHeadline').textContent = hero?.headline || '';
  qs('#heroSubheadline').textContent = hero?.subheadline || '';
  const p = qs('#heroPrimaryCta');
  const s = qs('#heroSecondaryCta');
  if (hero?.primaryCta) { p.textContent = hero.primaryCta.label; p.href = hero.primaryCta.target; }
  if (hero?.secondaryCta) { s.textContent = hero.secondaryCta.label; s.href = hero.secondaryCta.target; }
  const media = qs('#heroMedia');
  if (hero?.backgroundImage) {
    media.style.background = `url(${hero.backgroundImage}) center/cover no-repeat, radial-gradient(1200px 600px at 10% 0%, rgba(0,186,235,0.22), transparent 60%), radial-gradient(1000px 600px at 90% 30%, rgba(0,186,235,0.18), transparent 70%)`;
    media.style.opacity = '0.25';
  }
}

function renderWork(portfolio) {
  const allCats = Array.from(new Set(['All', ...(portfolio?.categories || [])]));
  const filters = qs('#workFilters');
  const grid = qs('#workGrid');
  filters.innerHTML = '';
  grid.innerHTML = '';

  let active = 'All';

  function applyFilter(cat) {
    active = cat;
    qsa('button', filters).forEach(btn => btn.setAttribute('aria-selected', String(btn.dataset.cat === cat)));
    qsa('.work-card', grid).forEach(card => {
      const c = card.dataset.cat;
      const show = cat === 'All' || c === cat;
      card.style.display = show ? '' : 'none';
    });
  }

  allCats.forEach((cat, i) => {
    const b = el('button');
    b.textContent = cat;
    b.dataset.cat = cat;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-selected', String(i === 0));
    b.addEventListener('click', () => applyFilter(cat));
    filters.appendChild(b);
  });

  const tpl = qs('#workCardTemplate');
  (portfolio?.items || []).forEach(item => {
    const clone = tpl.content.cloneNode(true);
    const card = clone.querySelector('.work-card');
    const link = clone.querySelector('.work-link');
    const img = clone.querySelector('img');
    const title = clone.querySelector('.work-title');
    const tag = clone.querySelector('.work-tag');

    card.dataset.cat = item.category;
    link.href = item.url || '#';
    img.src = item.image; img.alt = item.title;
    title.textContent = item.title;
    tag.textContent = item.category;
    grid.appendChild(clone);
  });

  applyFilter('All');
}

function renderServices(services) {
  const grid = qs('#servicesGrid');
  grid.innerHTML = '';
  (services || []).forEach(svc => {
    const card = el('div', { className: 'card' });
    const h = el('h3', { textContent: svc.title });
    const p = el('p', { textContent: svc.description });
    card.append(h, p);
    grid.appendChild(card);
  });
}

function renderAbout(about) {
  const blurb = qs('#aboutBlurb');
  const photo = qs('#aboutPhoto');
  if (about?.blurb) blurb.textContent = about.blurb;
  if (about?.photo) { photo.src = about.photo; photo.alt = 'Our team'; }
}

function renderClients(clients) {
  const grid = qs('#clientsGrid');
  grid.innerHTML = '';
  (clients || []).forEach(c => {
    const div = el('div', { className: 'client', textContent: c.name });
    grid.appendChild(div);
  });
}

function renderTestimonials(testimonials) {
  const track = qs('#testTrack');
  const prev = qs('#testPrev');
  const next = qs('#testNext');
  track.innerHTML = '';
  (testimonials || []).forEach(t => {
    const card = el('div', { className: 'testimonial' });
    const quote = el('blockquote', { textContent: `“${t.quote}”` });
    const cite = el('cite', { textContent: t.author });
    card.append(quote, cite);
    track.appendChild(card);
  });
  prev.addEventListener('click', () => track.scrollBy({ left: -400, behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: 400, behavior: 'smooth' }));
}

function renderTeam(team) {
  const grid = qs('#teamGrid');
  grid.innerHTML = '';
  (team || []).forEach(m => {
    const wrap = el('div', { className: 'member' });
    const media = el('div', { className: 'media' });
    const img = el('img', { src: m.photo, alt: m.name, loading: 'lazy' });
    const meta = el('div', { className: 'meta' });
    const name = el('p', { className: 'name', textContent: m.name });
    const role = el('p', { className: 'role', textContent: m.role });
    media.appendChild(img);
    meta.append(name, role);
    wrap.append(media, meta);
    grid.appendChild(wrap);
  });
}

function renderContact(contact, siteName) {
  const list = qs('#contactList');
  const socials = qs('#socialLinks');
  const form = qs('#contactForm');
  const note = qs('#formNote');

  list.innerHTML = '';
  socials.innerHTML = '';
  qs('#footerBrand').textContent = siteName || '';
  qs('#year').textContent = new Date().getFullYear();

  const items = [];
  if (contact?.email) items.push({ label: 'Email', value: contact.email });
  if (contact?.phone) items.push({ label: 'Phone', value: contact.phone });
  if (contact?.location) items.push({ label: 'Location', value: contact.location });

  items.forEach(it => {
    const li = el('li');
    li.textContent = `${it.label}: ${it.value}`;
    list.appendChild(li);
  });

  (contact?.social || []).forEach(s => {
    const a = el('a', { href: s.url, textContent: s.label, target: '_blank', rel: 'noopener' });
    socials.appendChild(a);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const { type, endpoint } = contact?.form || {};
    note.textContent = '';

    if (type === 'formspree' && endpoint) {
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) });
        if (res.ok) { note.textContent = 'Thanks! We\'ll be in touch shortly.'; form.reset(); }
        else { note.textContent = 'Sorry, something went wrong. Please email us directly.'; }
      } catch (err) {
        note.textContent = 'Network error. Please try again or email us directly.';
      }
      return;
    }

    if (type === 'mailto' && endpoint) {
      const subject = encodeURIComponent(`Inquiry — ${siteName || 'Photo Agency'}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
      window.location.href = `mailto:${endpoint}?subject=${subject}&body=${body}`;
      return;
    }

    note.textContent = 'Form not configured. Please email us.';
  });
}

function setupUIBehaviors() {
  const toTop = qs('#toTop');
  const header = qs('#header');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 600;
    toTop.classList.toggle('show', scrolled);
    header.style.boxShadow = window.scrollY > 4 ? '0 4px 20px rgba(0,0,0,0.25)' : 'none';
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

async function init() {
  const cfg = await loadConfig();
  applyThemeColors(cfg.site?.colors);
  updateHeadMeta(cfg.site);
  buildNav(cfg.site);
  setupMobileNav();
  renderHero(cfg.hero);
  renderWork(cfg.portfolio);
  renderServices(cfg.services);
  renderAbout(cfg.about);
  renderClients(cfg.clients);
  renderTestimonials(cfg.testimonials);
  renderTeam(cfg.team);
  renderContact(cfg.contact, cfg.site?.name);
  setupUIBehaviors();
}

document.addEventListener('DOMContentLoaded', init);
