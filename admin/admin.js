// ==========================================================================
// PORTFOLIO ADMIN PANEL — Full CRUD Synced with Firebase Firestore
// ==========================================================================
import {
  auth,
  loadPortfolioData,
  savePortfolioData,
  listContactMessages,
  deleteContactMessage,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from '../shared/firebase-config.js';
import { createSkillsManager } from './skills-manager.js';
import { DEFAULT_SKILLS_CONFIG, normalizeSkill } from '../shared/skills-catalog.js';

const str = v => (v == null ? '' : String(v).trim());
const safeArr = v => (Array.isArray(v) ? v.filter(Boolean) : (v && typeof v === 'object' ? Object.values(v).filter(Boolean) : []));
const esc = v => str(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PLACEHOLDER_SVG = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60" fill="none">' +
  '<rect width="80" height="60" rx="6" fill="#1e293b" fill-opacity="0.18"/>' +
  '<rect x="14" y="12" width="52" height="36" rx="4" stroke="#64748b" stroke-width="2" stroke-opacity="0.55"/>' +
  '<circle cx="29" cy="25" r="4" fill="#64748b" fill-opacity="0.5"/>' +
  '<path d="M18 44l14-12 10 9 10-8 10 11" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.55"/>' +
  '</svg>'
);
const previewSrc = v => {
  const s = str(v);
  if (!s) return PLACEHOLDER_SVG;
  return /^(https?:|data:|\/|\.\.\/)/i.test(s) ? s : `../${s}`;
};

// Default seed matching index.html
const DEFAULT_DATA = {
  profile: {
    brand: 'YOUR NAME',
    name: 'Your Name',
    subtitle: 'My story. My skills. My circle.',
    heroDesc: 'A personal space for who I am, what I value, and the people who inspire me — complete with a print-ready A4 bio data, gallery, and direct links to connect.',
    portrait: '',
    stat1Val: '26 yrs', stat1Lbl: 'Born 2000',
    stat2Val: 'India', stat2Lbl: 'Your City',
    stat3Val: '3 Langs', stat3Lbl: 'EN · HI · TE',
    aboutLead: 'Your story, interests and the things that matter to you. I enjoy turning ideas into clean, human-centered experiences while staying grounded in family, culture, and lifelong curiosity.',
    profession: 'Software Engineer & Designer',
    location: 'Your City, India',
    email: 'hello@example.com',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    address: '123 Green Park Avenue',
    mapQuery: 'Hyderabad,India'
  },
  socials: [
    { platform: 'facebook', handle: '@yourname', url: 'https://facebook.com/' },
    { platform: 'instagram', handle: '@yourname', url: 'https://instagram.com/' },
    { platform: 'whatsapp', handle: 'Chat now', url: 'https://wa.me/919876543210' },
    { platform: 'linkedin', handle: 'in/yourname', url: 'https://linkedin.com/' },
    { platform: 'github', handle: '@yourname', url: 'https://github.com/' },
    { platform: 'youtube', handle: '@yourname', url: 'https://youtube.com/' }
  ],
  biodata: {
    personal: [
      { key: 'Full Name', val: 'Your Name' },
      { key: 'Date of Birth', val: '10 November 2000' },
      { key: 'Time of Birth', val: '18:32 IST' },
      { key: 'Place of Birth', val: 'Your City, India' },
      { key: 'Rashi', val: 'Tula (Libra)' },
      { key: 'Nakshatra', val: 'Your Nakshatra' },
      { key: 'Gotra', val: 'Your Gotra' },
      { key: 'Religion / Community', val: 'Indian' },
      { key: 'Marital Status', val: 'Single' },
      { key: 'Height', val: '5 ft 10 in' },
      { key: 'Complexion', val: 'Fair' },
      { key: 'Languages Known', val: 'English, Hindi, Telugu' },
      { key: 'Qualification', val: 'B.Tech / M.Tech' },
      { key: 'Occupation', val: 'Software Developer & Designer' },
      { key: 'Annual Income', val: 'Your Income' }
    ],
    family: [
      { key: "Father's Name", val: 'Mr. Rajesh Sharma' },
      { key: "Father's Occupation", val: 'Business Owner' },
      { key: "Mother's Name", val: 'Mrs. Sunita Sharma' },
      { key: "Mother's Occupation", val: 'Homemaker & Educator' },
      { key: 'Siblings Count', val: '1 Younger Sister' },
      { key: 'Sibling Details', val: 'Maya Sharma (Product Designer)' },
      { key: 'Family Values', val: 'Moderate & Traditional' },
      { key: 'Family Location', val: 'Your City, India' }
    ],
    education: [
      { qual: 'Post Graduation', inst: 'Your University Name', year: '2024', score: '88%' },
      { qual: 'Under Graduation', inst: 'Your Institute of Technology', year: '2022', score: '86%' },
      { qual: 'Intermediate (12th)', inst: 'Central City College', year: '2018', score: '89%' },
      { qual: 'Secondary (10th)', inst: 'Hillside High School', year: '2016', score: '92%' }
    ],
    career: [
      { org: 'Studio Horizon', role: 'Senior Web Developer', period: '2024 – Present', desc: 'Responsive web products & motion systems.' },
      { org: 'PixelCraft Labs', role: 'UI/UX & Frontend Engineer', period: '2022 – 2024', desc: 'Interactive interfaces & design systems.' }
    ],
    contact: [
      { key: 'Contact Person', val: 'Mr. Rajesh Sharma (Father)' },
      { key: 'Mobile Number', val: '+91 98765 43210' },
      { key: 'WhatsApp', val: '+91 98765 43210' },
      { key: 'Email ID', val: 'hello@example.com' },
      { key: 'Residential Address', val: '123 Green Park Avenue, Your City, State – 500001, India', full: true }
    ]
  },
  skills: [
    { icon: 'design', title: 'Design', desc: 'UI/UX systems & visual craft' },
    { icon: 'code', title: 'Development', desc: 'Modern HTML, CSS, JS & motion' },
    { icon: 'photo', title: 'Photography', desc: 'Light, travel & candid stories' },
    { icon: 'chat', title: 'Communication', desc: 'Clear storytelling & teamwork' },
    { icon: 'cube', title: 'Problem Solving', desc: 'Structured, pragmatic thinking' },
    { icon: 'idea', title: 'Creativity', desc: 'Fresh concepts & 3D interaction' }
  ],
  gallery: [
    { src: '', tag: 'Moments', title: 'Festive Lights & Celebration' },
    { src: '', tag: 'Nature', title: 'Golden Sunrise in the Hills' },
    { src: '', tag: 'Heritage', title: 'Timeless Architecture' },
    { src: '', tag: 'Workspace', title: 'Quiet Mornings & Code' }
  ],
  circle: [
    { name: 'Mr. Rajesh Sharma', relation: 'Father', group: 'family', img: '', desc: 'My pillar of strength, guidance, and timeless wisdom in every step of life.' },
    { name: 'Mrs. Sunita Sharma', relation: 'Mother', group: 'family', img: '', desc: 'The heart of our home — bringing warmth, kindness, and endless encouragement.' },
    { name: 'Maya Sharma', relation: 'Sister', group: 'family', img: '', desc: 'Creative spirit, honest critic, and a joyful part of my everyday story.' },
    { name: 'Aarav Verma', relation: 'Best Friend', group: 'friends', img: '', desc: 'Sharing late-night ideas, weekend adventures, and building memories together.' }
  ]
};

let state = structuredClone(DEFAULT_DATA);

// DOM helpers
const $ = id => document.getElementById(id);

// Dark / Light Theme Toggle (shared with main portfolio)
$('themeToggle')?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('portfolio_theme', next); } catch {}
});
const toast = (msg, isError = false) => {
  const el = $('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('is-error', isError);
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 3200);
};
const setBadge = txt => { const b = $('saveBadge'); if (b) b.textContent = txt; };

// Normalize remote data safely against nulls/missing fields
const normalize = raw => {
  const d = raw && typeof raw === 'object' ? raw : {};
  const b = d.biodata && typeof d.biodata === 'object' ? d.biodata : {};
  return {
    profile: { ...DEFAULT_DATA.profile, ...(d.profile || {}) },
    socials: safeArr(d.socials),
    biodata: {
      personal: safeArr(b.personal),
      family: safeArr(b.family),
      education: safeArr(b.education),
      career: safeArr(b.career),
      contact: safeArr(b.contact)
    },
    skills: safeArr(d.skills).map((sk, i) => normalizeSkill(sk, i)),
    skillsConfig: { ...DEFAULT_SKILLS_CONFIG, ...(d.skillsConfig || {}) },
    themeConfig: {
      style: 'classic',
      defaultMode: 'dark',
      allowToggle: true,
      ...(d.themeConfig || {})
    },
    gallery: safeArr(d.gallery),
    circle: safeArr(d.circle)
  };
};

// Profile field map
const PROFILE_MAP = [
  ['fBrand', 'brand'], ['fName', 'name'], ['fSubtitle', 'subtitle'],
  ['fPortrait', 'portrait'], ['fHeroDesc', 'heroDesc'],
  ['fStat1Val', 'stat1Val'], ['fStat1Lbl', 'stat1Lbl'],
  ['fStat2Val', 'stat2Val'], ['fStat2Lbl', 'stat2Lbl'],
  ['fStat3Val', 'stat3Val'], ['fStat3Lbl', 'stat3Lbl'],
  ['fAboutLead', 'aboutLead'], ['fProfession', 'profession'],
  ['fLocation', 'location'], ['fEmail', 'email'], ['fPhone', 'phone'],
  ['fWhatsapp', 'whatsapp'], ['fAddress', 'address'], ['fMapQuery', 'mapQuery']
];

const renderProfile = () => {
  PROFILE_MAP.forEach(([id, key]) => {
    const el = $(id);
    if (el) el.value = str(state.profile?.[key]);
  });
};

const bindProfile = () => {
  PROFILE_MAP.forEach(([id, key]) => {
    $(id)?.addEventListener('input', e => {
      state.profile[key] = e.target.value;
      setBadge('Unsaved changes');
    });
  });
};

// Generic repeater helper
const renderKV = (containerId, arr, emptyMsg) => {
  const el = $(containerId);
  if (!el) return;
  if (!arr.length) { el.innerHTML = `<div class="empty-state">${emptyMsg}</div>`; return; }
  el.innerHTML = arr.map((item, i) => `
    <div class="repeat-item repeat-kv">
      <div class="field"><label>Label</label><input type="text" data-k="key" data-i="${i}" value="${esc(item?.key)}"></div>
      <div class="field"><label>Value</label><input type="text" data-k="val" data-i="${i}" value="${esc(item?.val)}"></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input').forEach(inp => inp.addEventListener('input', e => {
    arr[Number(e.target.dataset.i)][e.target.dataset.k] = e.target.value;
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    arr.splice(Number(btn.dataset.del), 1);
    renderKV(containerId, arr, emptyMsg);
    setBadge('Unsaved changes');
  }));
};

const renderSocials = () => {
  const el = $('socialsList');
  if (!el) return;
  if (!state.socials.length) { el.innerHTML = '<div class="empty-state">No social links — Social widgets are hidden on the site.</div>'; return; }
  const opts = ['facebook', 'instagram', 'whatsapp', 'linkedin', 'github', 'youtube'];
  el.innerHTML = state.socials.map((s, i) => `
    <div class="repeat-item repeat-social">
      <div class="field"><label>Platform</label>
        <select data-k="platform" data-i="${i}">
          ${opts.map(p => `<option value="${p}" ${str(s?.platform).toLowerCase() === p ? 'selected' : ''}>${p[0].toUpperCase() + p.slice(1)}</option>`).join('')}
        </select>
      </div>
      <div class="field"><label>Handle / Label</label><input type="text" data-k="handle" data-i="${i}" value="${esc(s?.handle)}" placeholder="@yourname"></div>
      <div class="field"><label>Profile URL</label><input type="url" data-k="url" data-i="${i}" value="${esc(s?.url)}" placeholder="https://..."></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input, select').forEach(inp => inp.addEventListener('input', e => {
    state.socials[Number(e.target.dataset.i)][e.target.dataset.k] = e.target.value;
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    state.socials.splice(Number(btn.dataset.del), 1);
    renderSocials();
    setBadge('Unsaved changes');
  }));
};

const renderEdu = () => {
  const el = $('educationList');
  if (!el) return;
  if (!state.biodata.education.length) { el.innerHTML = '<div class="empty-state">No education rows.</div>'; return; }
  el.innerHTML = state.biodata.education.map((r, i) => `
    <div class="repeat-item repeat-edu">
      <div class="field"><label>Qualification</label><input type="text" data-k="qual" data-i="${i}" value="${esc(r?.qual)}"></div>
      <div class="field"><label>Institution</label><input type="text" data-k="inst" data-i="${i}" value="${esc(r?.inst)}"></div>
      <div class="field"><label>Year</label><input type="text" data-k="year" data-i="${i}" value="${esc(r?.year)}"></div>
      <div class="field"><label>Score</label><input type="text" data-k="score" data-i="${i}" value="${esc(r?.score)}"></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input').forEach(inp => inp.addEventListener('input', e => {
    state.biodata.education[Number(e.target.dataset.i)][e.target.dataset.k] = e.target.value;
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    state.biodata.education.splice(Number(btn.dataset.del), 1);
    renderEdu();
    setBadge('Unsaved changes');
  }));
};

const renderCareer = () => {
  const el = $('careerList');
  if (!el) return;
  if (!state.biodata.career.length) { el.innerHTML = '<div class="empty-state">No career rows.</div>'; return; }
  el.innerHTML = state.biodata.career.map((r, i) => `
    <div class="repeat-item repeat-edu">
      <div class="field"><label>Organization</label><input type="text" data-k="org" data-i="${i}" value="${esc(r?.org)}"></div>
      <div class="field"><label>Designation</label><input type="text" data-k="role" data-i="${i}" value="${esc(r?.role)}"></div>
      <div class="field"><label>Period</label><input type="text" data-k="period" data-i="${i}" value="${esc(r?.period)}"></div>
      <div class="field"><label>Responsibilities</label><input type="text" data-k="desc" data-i="${i}" value="${esc(r?.desc)}"></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input').forEach(inp => inp.addEventListener('input', e => {
    state.biodata.career[Number(e.target.dataset.i)][e.target.dataset.k] = e.target.value;
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    state.biodata.career.splice(Number(btn.dataset.del), 1);
    renderCareer();
    setBadge('Unsaved changes');
  }));
};

const skillsManager = createSkillsManager({
  getState: () => state,
  setDirty: () => setBadge('Unsaved changes'),
  showToast: (msg, isErr) => toast(msg, isErr)
});

const renderSkills = () => skillsManager.render();

const renderGallery = () => {
  const el = $('galleryList');
  if (!el) return;
  if (!state.gallery.length) { el.innerHTML = '<div class="empty-state">No photos — Gallery section will auto-hide on the site.</div>'; return; }
  el.innerHTML = state.gallery.map((g, i) => `
    <div class="repeat-item repeat-gallery">
      <img class="thumb-preview" src="${esc(previewSrc(g?.src))}" alt="">
      <div class="field"><label>Image URL / Path</label><input type="text" data-k="src" data-i="${i}" value="${esc(g?.src)}"></div>
      <div class="field"><label>Tag</label><input type="text" data-k="tag" data-i="${i}" value="${esc(g?.tag)}"></div>
      <div class="field"><label>Caption Title</label><input type="text" data-k="title" data-i="${i}" value="${esc(g?.title)}"></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input').forEach(inp => inp.addEventListener('input', e => {
    const idx = Number(e.target.dataset.i);
    state.gallery[idx][e.target.dataset.k] = e.target.value;
    if (e.target.dataset.k === 'src') {
      const img = e.target.closest('.repeat-item')?.querySelector('.thumb-preview');
      if (img) img.src = previewSrc(e.target.value);
    }
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    state.gallery.splice(Number(btn.dataset.del), 1);
    renderGallery();
    setBadge('Unsaved changes');
  }));
};

const renderCircle = () => {
  const el = $('circleList');
  if (!el) return;
  if (!state.circle.length) { el.innerHTML = '<div class="empty-state">No people — My Circle section will auto-hide on the site.</div>'; return; }
  el.innerHTML = state.circle.map((c, i) => `
    <div class="repeat-item repeat-circle">
      <img class="thumb-preview" src="${esc(previewSrc(c?.img))}" alt="">
      <div class="field"><label>Name</label><input type="text" data-k="name" data-i="${i}" value="${esc(c?.name)}"></div>
      <div class="field"><label>Relation</label><input type="text" data-k="relation" data-i="${i}" value="${esc(c?.relation)}"></div>
      <div class="field"><label>Group</label>
        <select data-k="group" data-i="${i}">
          <option value="family" ${c?.group !== 'friends' ? 'selected' : ''}>Family</option>
          <option value="friends" ${c?.group === 'friends' ? 'selected' : ''}>Friends</option>
        </select>
      </div>
      <div class="field"><label>Image URL / Path</label><input type="text" data-k="img" data-i="${i}" value="${esc(c?.img)}"></div>
      <div class="field"><label>Short Description</label><input type="text" data-k="desc" data-i="${i}" value="${esc(c?.desc)}"></div>
      <button type="button" class="btn btn-danger btn-sm" data-del="${i}">Delete</button>
    </div>
  `).join('');
  el.querySelectorAll('input, select').forEach(inp => inp.addEventListener('input', e => {
    const idx = Number(e.target.dataset.i);
    state.circle[idx][e.target.dataset.k] = e.target.value;
    if (e.target.dataset.k === 'img') {
      const img = e.target.closest('.repeat-item')?.querySelector('.thumb-preview');
      if (img) img.src = previewSrc(e.target.value);
    }
    setBadge('Unsaved changes');
  }));
  el.querySelectorAll('[data-del]').forEach(btn => btn.addEventListener('click', () => {
    state.circle.splice(Number(btn.dataset.del), 1);
    renderCircle();
    setBadge('Unsaved changes');
  }));
};

const THEME_PRESETS = [
  { id: 'classic', name: 'Classic Brand', mode: 'dark', desc: 'Teal & Navy light or Midnight Cyan dark', bg: '#080F1D', a1: '#27E5EB', a2: '#8B5CF6', bar: '#122035' },
  { id: 'hacker', name: 'Hacker Terminal', mode: 'dark', desc: 'Matrix black & neon phosphor green', bg: '#030A06', a1: '#22FF6E', a2: '#058C3B', bar: '#081A10' },
  { id: 'scifi', name: 'Sci-Fi Holographic', mode: 'dark', desc: 'Deep cosmos, cyan & holographic violet', bg: '#040B1A', a1: '#27E5EB', a2: '#8B5CF6', bar: '#0D1D3B' },
  { id: 'cyberpunk', name: 'Cyberpunk Neon', mode: 'dark', desc: 'Synthwave magenta & electric yellow', bg: '#0D0618', a1: '#FF2E97', a2: '#FFE600', bar: '#1C0F34' },
  { id: 'luxury', name: 'Minimal Luxury', mode: 'light', desc: 'Warm ivory & champagne gold elegance', bg: '#F9F6F0', a1: '#A67C2E', a2: '#1E1A16', bar: '#EFE6D5' },
  { id: 'aurora', name: 'Aurora Glass', mode: 'dark', desc: 'Twilight indigo & glowing teal waves', bg: '#071124', a1: '#2DD4BF', a2: '#6366F1', bar: '#112447' },
  { id: 'brutalist', name: 'Retro Brutalist', mode: 'light', desc: 'Hard ink borders, cream & vermilion', bg: '#F6F0E3', a1: '#FF4D1C', a2: '#1D4ED8', bar: '#111111' }
];
const THEME_DEFAULT_MODES = Object.fromEntries(THEME_PRESETS.map(t => [t.id, t.mode]));

const renderThemePanel = () => {
  if (!state.themeConfig || typeof state.themeConfig !== 'object') {
    state.themeConfig = { style: 'classic', defaultMode: 'dark', allowToggle: true };
  }
  const modeSel = $('thDefaultMode');
  const toggleChk = $('thAllowToggle');
  if (modeSel) modeSel.value = state.themeConfig.defaultMode || 'dark';
  if (toggleChk) toggleChk.checked = state.themeConfig.allowToggle !== false;

  const grid = $('themePickerGrid');
  if (!grid) return;
  const activeStyle = state.themeConfig.style || 'classic';
  grid.innerHTML = THEME_PRESETS.map(t => `
    <button type="button" class="theme-opt-card ${activeStyle === t.id ? 'active' : ''}" data-style="${t.id}">
      <div class="theme-swatch" style="background:${t.bg};">
        <div class="theme-swatch-bar">
          <span class="theme-swatch-dot" style="background:${t.a1};"></span>
          <span class="theme-swatch-dot" style="background:${t.a2};"></span>
          <span class="theme-swatch-dot" style="background:${t.bar};"></span>
        </div>
        <div class="theme-swatch-pill" style="background:linear-gradient(90deg, ${t.a1}, ${t.a2});"></div>
      </div>
      <strong>${t.name} ${activeStyle === t.id ? '<span class="th-check">ACTIVE</span>' : ''}</strong>
      <span class="th-desc">${t.desc}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-style]').forEach(btn => {
    btn.addEventListener('click', () => {
      const styleId = btn.dataset.style;
      const autoMode = THEME_DEFAULT_MODES[styleId] || 'dark';
      state.themeConfig.style = styleId;
      state.themeConfig.defaultMode = autoMode;
      try {
        localStorage.setItem('portfolio_style', styleId);
        localStorage.setItem('portfolio_theme', autoMode);
      } catch {}
      renderThemePanel();
      setBadge('Unsaved changes');
      toast(`Theme set to "${THEME_PRESETS.find(x => x.id === styleId)?.name}" (auto ${autoMode} mode) — click Save All Changes to publish.`);
    });
  });
};

$('thDefaultMode')?.addEventListener('change', e => {
  if (!state.themeConfig) state.themeConfig = { style: 'classic', defaultMode: 'dark', allowToggle: true };
  state.themeConfig.defaultMode = e.target.value;
  setBadge('Unsaved changes');
});
$('thAllowToggle')?.addEventListener('change', e => {
  if (!state.themeConfig) state.themeConfig = { style: 'classic', defaultMode: 'dark', allowToggle: true };
  state.themeConfig.allowToggle = e.target.checked;
  setBadge('Unsaved changes');
});

const renderAll = () => {
  renderProfile();
  renderSocials();
  renderKV('personalList', state.biodata.personal, 'No personal fields.');
  renderKV('familyList', state.biodata.family, 'No family fields.');
  renderEdu();
  renderCareer();
  renderKV('bioContactList', state.biodata.contact, 'No contact fields.');
  renderSkills();
  renderGallery();
  renderCircle();
  renderThemePanel();
};

// Messages loader
const loadMessages = async () => {
  const el = $('messagesList');
  if (!el) return;
  el.innerHTML = '<div class="empty-state">Loading messages...</div>';
  try {
    const msgs = await listContactMessages();
    if (!msgs.length) { el.innerHTML = '<div class="empty-state">No incoming messages yet.</div>'; return; }
    el.innerHTML = msgs.map(m => {
      const dateStr = typeof m.createdAt === 'number'
        ? new Date(m.createdAt).toLocaleString()
        : (m.createdAt?.toDate ? m.createdAt.toDate().toLocaleString() : 'Just now');
      return `
        <div class="msg-card">
          <div>
            <div class="msg-meta">
              <strong>${esc(m.name || 'Visitor')}</strong>
              <span>${esc(m.email || '')}</span>
              <span>${esc(dateStr)}</span>
            </div>
            <p class="msg-body">${esc(m.message || '')}</p>
          </div>
          <button type="button" class="btn btn-danger btn-sm" data-del-msg="${esc(m.id)}">Delete</button>
        </div>
      `;
    }).join('');
    el.querySelectorAll('[data-del-msg]').forEach(btn => btn.addEventListener('click', async () => {
      try {
        await deleteContactMessage(btn.dataset.delMsg);
        toast('Message deleted');
        loadMessages();
      } catch (err) {
        toast('Could not delete message: ' + (err?.message || err), true);
      }
    }));
  } catch (err) {
    el.innerHTML = `<div class="empty-state">Could not load messages (${esc(err?.message || 'check Firestore rules')}).</div>`;
  }
};

// Sidebar tab switching
document.querySelectorAll('.side-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.panel;
    document.querySelectorAll('.side-tab').forEach(t => t.classList.toggle('active', t === tab));
    document.querySelectorAll('.panel').forEach(p => { p.hidden = p.id !== `panel-${id}`; });
    if (id === 'messages') loadMessages();
  });
});

// Add buttons
$('addSocialBtn')?.addEventListener('click', () => { state.socials.push({ platform: 'instagram', handle: '', url: '' }); renderSocials(); setBadge('Unsaved changes'); });
$('addPersonalBtn')?.addEventListener('click', () => { state.biodata.personal.push({ key: '', val: '' }); renderKV('personalList', state.biodata.personal, 'No personal fields.'); setBadge('Unsaved changes'); });
$('addFamilyBtn')?.addEventListener('click', () => { state.biodata.family.push({ key: '', val: '' }); renderKV('familyList', state.biodata.family, 'No family fields.'); setBadge('Unsaved changes'); });
$('addEducationBtn')?.addEventListener('click', () => { state.biodata.education.push({ qual: '', inst: '', year: '', score: '' }); renderEdu(); setBadge('Unsaved changes'); });
$('addCareerBtn')?.addEventListener('click', () => { state.biodata.career.push({ org: '', role: '', period: '', desc: '' }); renderCareer(); setBadge('Unsaved changes'); });
$('addBioContactBtn')?.addEventListener('click', () => { state.biodata.contact.push({ key: '', val: '' }); renderKV('bioContactList', state.biodata.contact, 'No contact fields.'); setBadge('Unsaved changes'); });
$('addGalleryBtn')?.addEventListener('click', () => { state.gallery.push({ src: '', tag: 'Moments', title: '' }); renderGallery(); setBadge('Unsaved changes'); });
$('addCircleBtn')?.addEventListener('click', () => { state.circle.push({ name: '', relation: 'Friend', group: 'friends', img: '', desc: '' }); renderCircle(); setBadge('Unsaved changes'); });
$('refreshMessagesBtn')?.addEventListener('click', loadMessages);

// Save & Reset
$('saveAllBtn')?.addEventListener('click', async () => {
  const btn = $('saveAllBtn');
  btn.disabled = true;
  setBadge('Saving...');
  try {
    await savePortfolioData(state);
    setBadge('All changes saved');
    toast('Saved live to Firebase!');
  } catch (err) {
    setBadge('Save failed');
    toast('Save failed: ' + (err?.message || 'Check Firestore rules & auth'), true);
  } finally {
    btn.disabled = false;
  }
});

// Selective Load Defaults Modal
const defaultsModal = $('defaultsModal');
const defaultsChecklist = $('defaultsChecklist');
const applyDefaultsBtn = $('applyDefaultsBtn');

const DEFAULT_SECTIONS = [
  { key: 'profile', label: 'Profile & Hero', meta: () => 'Fields & highlights', apply: () => { state.profile = structuredClone(DEFAULT_DATA.profile); } },
  { key: 'socials', label: 'Social Media', meta: () => `${state.socials.length} → ${DEFAULT_DATA.socials.length} items`, apply: () => { state.socials = structuredClone(DEFAULT_DATA.socials); } },
  { key: 'bioPersonal', label: 'Bio Data — Personal Details', meta: () => `${state.biodata.personal.length} → ${DEFAULT_DATA.biodata.personal.length} fields`, apply: () => { state.biodata.personal = structuredClone(DEFAULT_DATA.biodata.personal); } },
  { key: 'bioFamily', label: 'Bio Data — Family Details', meta: () => `${state.biodata.family.length} → ${DEFAULT_DATA.biodata.family.length} fields`, apply: () => { state.biodata.family = structuredClone(DEFAULT_DATA.biodata.family); } },
  { key: 'bioEdu', label: 'Bio Data — Education & Career', meta: () => `${state.biodata.education.length + state.biodata.career.length} → ${DEFAULT_DATA.biodata.education.length + DEFAULT_DATA.biodata.career.length} rows`, apply: () => { state.biodata.education = structuredClone(DEFAULT_DATA.biodata.education); state.biodata.career = structuredClone(DEFAULT_DATA.biodata.career); } },
  { key: 'bioContact', label: 'Bio Data — Contact & Address', meta: () => `${state.biodata.contact.length} → ${DEFAULT_DATA.biodata.contact.length} fields`, apply: () => { state.biodata.contact = structuredClone(DEFAULT_DATA.biodata.contact); } },
  { key: 'skills', label: 'Skills & Strengths', meta: () => `${state.skills.length} → ${DEFAULT_DATA.skills.length} items`, apply: () => { state.skills = structuredClone(DEFAULT_DATA.skills); } },
  { key: 'gallery', label: 'Gallery (Life in Pictures)', meta: () => `${state.gallery.length} → ${DEFAULT_DATA.gallery.length} photos`, apply: () => { state.gallery = structuredClone(DEFAULT_DATA.gallery); } },
  { key: 'circle', label: 'My Circle (Friends & Family)', meta: () => `${state.circle.length} → ${DEFAULT_DATA.circle.length} people`, apply: () => { state.circle = structuredClone(DEFAULT_DATA.circle); } }
];

const updateApplyBtn = () => {
  if (!defaultsChecklist || !applyDefaultsBtn) return;
  const count = defaultsChecklist.querySelectorAll('input:checked').length;
  applyDefaultsBtn.disabled = count === 0;
  applyDefaultsBtn.textContent = count > 0 ? `Load Selected (${count})` : 'Load Selected';
};

const openDefaultsModal = () => {
  if (!defaultsModal || !defaultsChecklist) return;
  defaultsChecklist.innerHTML = DEFAULT_SECTIONS.map(sec => `
    <label class="default-opt">
      <span class="default-opt-left">
        <input type="checkbox" value="${sec.key}">
        <span>${sec.label}</span>
      </span>
      <span class="default-opt-meta">${sec.meta()}</span>
    </label>
  `).join('');
  defaultsChecklist.querySelectorAll('input').forEach(cb => cb.addEventListener('change', updateApplyBtn));
  updateApplyBtn();
  defaultsModal.hidden = false;
};

const closeDefaultsModal = () => {
  if (defaultsModal) defaultsModal.hidden = true;
};

$('resetBtn')?.addEventListener('click', openDefaultsModal);
$('closeDefaultsModal')?.addEventListener('click', closeDefaultsModal);
$('cancelDefaultsBtn')?.addEventListener('click', closeDefaultsModal);
defaultsModal?.addEventListener('click', e => { if (e.target === defaultsModal) closeDefaultsModal(); });

$('defaultsSelectAll')?.addEventListener('click', () => {
  defaultsChecklist?.querySelectorAll('input').forEach(cb => { cb.checked = true; });
  updateApplyBtn();
});
$('defaultsSelectNone')?.addEventListener('click', () => {
  defaultsChecklist?.querySelectorAll('input').forEach(cb => { cb.checked = false; });
  updateApplyBtn();
});

applyDefaultsBtn?.addEventListener('click', () => {
  const checked = Array.from(defaultsChecklist.querySelectorAll('input:checked')).map(cb => cb.value);
  if (!checked.length) return;
  checked.forEach(key => {
    const sec = DEFAULT_SECTIONS.find(s => s.key === key);
    if (sec) sec.apply();
  });
  renderAll();
  closeDefaultsModal();
  setBadge('Unsaved changes');
  toast(`Loaded defaults for ${checked.length} selected section${checked.length > 1 ? 's' : ''} — click Save All Changes to publish.`);
});

// Authorized Admin Allowlist (add more admin emails here if needed)
const ADMIN_EMAILS = ['rajdeep@bera.com'];

// Password Show / Hide Toggle
$('pwToggle')?.addEventListener('click', () => {
  const inp = $('loginPassword');
  if (!inp) return;
  const show = inp.type === 'password';
  inp.type = show ? 'text' : 'password';
  $('pwToggle').setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

// Auth handling
$('loginForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const errEl = $('authError');
  const email = $('loginEmail').value.trim().toLowerCase();
  errEl.textContent = '';

  if (ADMIN_EMAILS.length && !ADMIN_EMAILS.includes(email)) {
    errEl.textContent = 'Access denied: this email is not an authorized admin.';
    return;
  }

  $('loginBtn').disabled = true;
  try {
    await signInWithEmailAndPassword(auth, email, $('loginPassword').value);
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      errEl.textContent = 'Incorrect email or password. Please try again.';
    } else if (code === 'auth/operation-not-allowed') {
      errEl.textContent = 'Enable Email/Password sign-in in Firebase Console → Authentication.';
    } else {
      errEl.textContent = err?.message || 'Sign-in failed. Please check your connection.';
    }
  } finally {
    $('loginBtn').disabled = false;
  }
});

$('logoutBtn')?.addEventListener('click', () => signOut(auth));

bindProfile();

// Replace any broken admin thumbnail preview with neutral inline SVG placeholder
document.addEventListener('error', e => {
  const el = e.target;
  if (el && el.tagName === 'IMG' && el.dataset.fb !== '1') {
    el.dataset.fb = '1';
    el.src = PLACEHOLDER_SVG;
  }
}, true);

onAuthStateChanged(auth, async user => {
  const email = (user?.email || '').toLowerCase();
  if (!user || (ADMIN_EMAILS.length && !ADMIN_EMAILS.includes(email))) {
    if (user) {
      await signOut(auth);
      $('authError').textContent = 'Access denied: unauthorized account.';
    }
    $('authScreen').hidden = false;
    $('adminShell').hidden = true;
    return;
  }
  $('authScreen').hidden = true;
  $('adminShell').hidden = false;
  setBadge(`Signed in: ${email}`);
  try {
    const remote = await loadPortfolioData();
    state = remote ? normalize(remote) : structuredClone(DEFAULT_DATA);
    renderAll();
    setBadge(remote ? 'Synced with Firebase' : 'Using defaults (not saved yet)');
  } catch (err) {
    state = structuredClone(DEFAULT_DATA);
    renderAll();
    setBadge('Offline / check rules');
    toast('Loaded defaults: ' + (err?.message || err), true);
  }
});
