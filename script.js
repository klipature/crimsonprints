const $ = id => document.getElementById(id);

function setTheme(theme){
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('theme').setAttribute('aria-pressed', String(dark));
  $('theme').setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  $('themeIcon').textContent = dark ? '☀️' : '🌙';
  $('themeLabel').textContent = dark ? 'Light' : 'Dark';
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('theme') || 'light'; } catch {}
setTheme(savedTheme);
$('theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

function update(){
  const name = $('name').value.trim() || 'Your Name';
  const role = $('role').value.trim() || 'Your role';
  const initials = name.split(/\s+/).map(w => w[0]).slice(0,2).join('').toUpperCase();
  $('cName').textContent = $('pName').textContent = $('tName').textContent = name;
  $('cRole').textContent = $('pRole').textContent = $('tRole').textContent = role;
  $('pMail').textContent = $('mail').value.trim() || 'you@example.com';
  $('av').textContent = $('tAv').textContent = $('lAv').textContent = initials;
  $('lName').textContent = name;
  $('lRole').textContent = role;
}
['name','role','mail'].forEach(id => $(id).addEventListener('input', update));
function tap(){
  $('profile').classList.remove('show');
  setTimeout(() => {
    $('profile').classList.add('show');
    $('profile').scrollIntoView({block:'nearest'});
  }, 150);
}
$('card').onclick = $('tap').onclick = tap;
$('year').textContent = new Date().getFullYear();

const CATALOGS = [
  {
    id: 'classic',
    title: 'Classic',
    desc: 'Timeless layouts built for everyday introductions.',
    designs: [
      { id: 'crimson-sig', name: 'Crimson Signature', bg: '#9e1b32', ink: '#ffffff', pat: 'none', sampleName: 'Your Name', sampleRole: 'Founder' },
      { id: 'ivory-press', name: 'Ivory Press', bg: '#f8f5f0', ink: '#14213d', pat: 'none', sampleName: 'Maya Chen', sampleRole: 'Consultant' },
      { id: 'royal-slate', name: 'Royal Slate', bg: '#1f2f4d', ink: '#f8fafc', pat: 'stripe', sampleName: 'Daniel Okoye', sampleRole: 'Director' }
    ]
  },
  {
    id: 'executive',
    title: 'Executive',
    desc: 'Rich, understated palettes for leadership and luxury brands.',
    designs: [
      { id: 'midnight-gold', name: 'Midnight Gold', bg: '#111827', ink: '#ffb703', pat: 'rings', sampleName: 'Elena Brooks', sampleRole: 'Managing Partner' },
      { id: 'obsidian-stripe', name: 'Obsidian Stripe', bg: '#0b0f14', ink: '#e5e7eb', pat: 'stripe', sampleName: 'Marcus Reed', sampleRole: 'Architect' },
      { id: 'forest-velvet', name: 'Forest Velvet', bg: '#163832', ink: '#f5e6c8', pat: 'none', sampleName: 'Nadia Patel', sampleRole: 'Creative Lead' }
    ]
  },
  {
    id: 'modern',
    title: 'Modern',
    desc: 'Clean geometric energy for tech, startups, and studios.',
    designs: [
      { id: 'electric-cobalt', name: 'Electric Cobalt', bg: '#1d4ed8', ink: '#ffffff', pat: 'rings', sampleName: 'Liam Novak', sampleRole: 'Product Designer' },
      { id: 'graphite-signal', name: 'Graphite Signal', bg: '#334155', ink: '#38bdf8', pat: 'stripe', sampleName: 'Sora Takahashi', sampleRole: 'Engineer' },
      { id: 'sandstone', name: 'Sandstone Minimal', bg: '#d6c7b2', ink: '#1f2937', pat: 'rings', sampleName: 'Chloe Martin', sampleRole: 'Strategist' }
    ]
  },
  {
    id: 'creative',
    title: 'Creative',
    desc: 'Bold colour pairings that stand out at first tap.',
    designs: [
      { id: 'amber-pulse', name: 'Amber Pulse', bg: '#ffb703', ink: '#14213d', pat: 'rings', sampleName: 'Tobi Adeyemi', sampleRole: 'Photographer' },
      { id: 'plum-studio', name: 'Plum Studio', bg: '#581c87', ink: '#fde68a', pat: 'stripe', sampleName: 'Aria Gomez', sampleRole: 'Art Director' },
      { id: 'coral-wave', name: 'Coral Wave', bg: '#be123c', ink: '#fff1f2', pat: 'rings', sampleName: 'Noah Bennett', sampleRole: 'Illustrator' }
    ]
  }
];
const PAT_LABELS = { none: 'None', stripe: 'Stripes', rings: 'Rings' };
let activeCatalog = 'all';

function patternSvg(pat, ink){
  if (pat === 'stripe'){
    let lines = '';
    for (let x = -640; x < 1012; x += 90) lines += `<line x1="${x}" y1="638" x2="${x+638}" y2="0" />`;
    return `<svg viewBox="0 0 1012 638" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="${ink}" stroke-width="24" stroke-opacity=".16" fill="none">${lines}</g></svg>`;
  }
  if (pat === 'rings'){
    let circles = '';
    for (let r = 80; r < 700; r += 90) circles += `<circle cx="1012" cy="0" r="${r}" />`;
    return `<svg viewBox="0 0 1012 638" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="${ink}" stroke-width="24" stroke-opacity=".16" fill="none">${circles}</g></svg>`;
  }
  return '';
}

function setPattern(pat){
  $('dPat').value = pat;
  document.querySelectorAll('.pat-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.pat === pat));
  });
}

function selectDesign(design){
  if (design){
    $('dBg').value = design.bg;
    $('dInk').value = design.ink;
    setPattern(design.pat);
    $('selectedTpl').innerHTML = `<i style="background:${design.bg}"></i> Template: ${design.name}`;
    $('selectedTpl').hidden = false;
  } else {
    $('selectedTpl').hidden = true;
    setPattern($('dPat').value || 'none');
  }
  draw();
  location.hash = '#editor';
}

function renderCatalogs(){
  const tabsEl = $('catTabs');
  const tabs = [{ id: 'all', title: 'All' }, ...CATALOGS.map(c => ({ id: c.id, title: c.title }))];
  tabsEl.innerHTML = tabs.map(t =>
    `<button class="cat-tab" type="button" role="tab" aria-selected="${activeCatalog === t.id}" data-cat="${t.id}">${t.title}</button>`
  ).join('');
  tabsEl.querySelectorAll('.cat-tab').forEach(btn => {
    btn.onclick = () => { activeCatalog = btn.dataset.cat; renderCatalogs(); };
  });

  const shown = activeCatalog === 'all' ? CATALOGS : CATALOGS.filter(c => c.id === activeCatalog);
  const host = $('catalogs');
  host.innerHTML = shown.map(cat => `
    <div class="cat-section">
      <div class="cat-section-head">
        <h2>${cat.title}</h2>
        <p>${cat.desc}</p>
      </div>
      <div class="cat-grid">
        ${cat.designs.map(d => {
          const svg = patternSvg(d.pat, d.ink);
          return `
            <button class="cat-card" type="button" data-design="${d.id}" aria-label="${d.name} (${PAT_LABELS[d.pat]}) — click to add your details">
              <div class="cat-preview">
                <div class="cat-flip">
                  <div class="cat-face cat-front" style="background:${d.bg};color:${d.ink}">
                    ${svg}
                    <div class="cat-front-top"><span>Crimson Prints</span><span>)))</span></div>
                    <div class="cat-front-bottom"><strong>${d.sampleName}</strong><span>${d.sampleRole}</span></div>
                  </div>
                  <div class="cat-face cat-back" style="background:${d.bg};color:${d.ink}">
                    ${svg}
                    <div class="cat-back-top"><strong>${d.sampleName}</strong><span class="cat-peek-tag">Back peek</span></div>
                    <div class="cat-back-info">+000 000 0000<br>you@example.com<br>example.com</div>
                  </div>
                </div>
              </div>
              <div class="cat-meta">
                <div class="cat-meta-info">
                  <strong>${d.name}</strong>
                  <span class="cat-meta-sub"><span class="cat-dot" style="background:${d.bg}"></span><span class="cat-dot" style="background:${d.ink}"></span> ${PAT_LABELS[d.pat]}</span>
                </div>
                <span class="cat-cta">Customize →</span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  host.querySelectorAll('.cat-card').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.design;
      const found = CATALOGS.flatMap(c => c.designs).find(d => d.id === id);
      if (found) selectDesign(found);
    };
  });
}

$('startBlank').onclick = () => selectDesign(null);
$('backToCatalog').onclick = () => { location.hash = '#design'; };
renderCatalogs();

/* About page: feature grid and sample QR */
const FEATURES = [
  ['WhatsApp button', 'Let visitors message you on WhatsApp with one tap. Switch it off whenever you like.', 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 20l1.1-4.9A8.4 8.4 0 1 1 21 11.5z'],
  ['Photo gallery', 'Show your products or your work with photos right on the card.', 'M3 5h18v14H3zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 16l-5-5-8 8'],
  ['Services', 'List what you offer, each with a picture and a short description.', 'M3 8h18v12H3zM8 8V5h8v3M3 13h18'],
  ['Payment details', 'Share the payment methods you accept so customers know before they ask.', 'M2 6h20v12H2zM2 10h20M6 15h4'],
  ['Business hours', 'Post your opening hours so people know when to reach you.', 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2'],
  ['YouTube video', 'Add a YouTube link and let visitors watch your latest video from the card.', 'M3 6h12v12H3zM15 10l6-3v10l-6-3'],
  ['Google Maps', 'Pin your shop or office on a map so visitors can find you.', 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z'],
  ['Social links', 'Gather all your social profiles in one place and keep customers close.', 'M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4'],
  ['Works on every screen', 'Your card adjusts to phones, tablets and computers.', 'M7 2h10v20H7zM11 18h2'],
  ['Clean layout', 'A simple, tidy design keeps attention on your details.', 'M3 3h18v18H3zM3 9h18M9 21V9'],
  ['Fast loading', 'Light pages that open quickly, even on a slow connection.', 'M13 2L4 14h7l-1 8 9-12h-7z'],
  ['Your own link', 'Choose the address of your card, based on your name or business.', 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1']
];
$('featureGrid').innerHTML = FEATURES.map(([title, text, icon]) => `
  <div class="feature">
    <span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icon}"/></svg></span>
    <h3>${title}</h3>
    <p>${text}</p>
  </div>`).join('');

(function drawSampleQr(){
  const n = 21, cells = [];
  const finder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  const ring = (x, y) => {
    const fx = x > 13 ? x - 14 : x, fy = y > 13 ? y - 14 : y;
    const d = Math.max(Math.abs(fx - 3), Math.abs(fy - 3));
    return d === 3 || d <= 1;
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++){
    const on = finder(x, y) ? ring(x, y) : ((x * 7 + y * 13 + x * y * 5) % 11) % 3 === 0;
    if (on) cells.push(`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`);
  }
  $('qr').innerHTML = `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true">${cells.join('')}</svg>`;
})();

/* About phone animation: plays each time the phone scrolls into view; tap the phone to replay */
(function animatePhone(){
  const box = document.querySelector('.pres-visual');
  if (!box || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  box.classList.add('armed');
  const play = () => { box.classList.remove('play'); void box.offsetWidth; box.classList.add('play'); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else box.classList.remove('play'); }, {threshold: .35}).observe(box);
  box.addEventListener('click', play);
})();

/* Mobile dropdown menu */
(function mobileMenu(){
  const btn = $('menuBtn'), links = $('navLinks');
  if (!btn || !links) return;
  const set = open => {
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', e => { if (!btn.contains(e.target) && !links.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width: 701px)').addEventListener('change', () => set(false));
})();

/* Home card animation: plays once the card has scrolled into main view (and again each time it comes back) */
let stageVisible = false, stageTimer = 0;
function stageCheck(){
  const stage = document.querySelector('.card-stage');
  if (!stage) return;
  clearTimeout(stageTimer);
  if (stageVisible && !document.body.classList.contains('locked')) {
    stageTimer = setTimeout(() => stage.classList.add('in-view'), 350);
  } else {
    stage.classList.remove('in-view');
  }
}
(function watchStage(){
  const stage = document.querySelector('.card-stage');
  if (!stage || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => { stageVisible = e.isIntersecting; stageCheck(); }, {threshold: .7}).observe(stage);
})();

function route(){
  const hash = location.hash.slice(1);
  const page = ['design','editor','about','contact'].includes(hash) ? hash : 'home';
  document.querySelectorAll('main').forEach(m => m.hidden = m.id !== page);
  document.querySelectorAll('.nav-links a').forEach(a => a.getAttribute('href') === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (hash === 'make' || hash === 'how') $(hash).scrollIntoView();
  else window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const body = `${$('fMsg').value}\n\nFrom: ${$('fName').value} (${$('fMail').value})`;
  location.href = `mailto:hello@example.com?subject=Website enquiry&body=${encodeURIComponent(body)}`;
});

let logo = null;
function paint(id){
  const c = $(id).getContext('2d'), ink = $('dInk').value, pat = $('dPat').value;
  c.fillStyle = $('dBg').value; c.fillRect(0,0,1012,638);
  c.save(); c.globalAlpha = .15; c.strokeStyle = ink; c.lineWidth = 24;
  if (pat === 'stripe') for (let x = -640; x < 1012; x += 90){ c.beginPath(); c.moveTo(x,638); c.lineTo(x+638,0); c.stroke(); }
  if (pat === 'rings') for (let r = 80; r < 700; r += 90){ c.beginPath(); c.arc(1012,0,r,0,7); c.stroke(); }
  c.restore();
  c.fillStyle = ink;
  return c;
}
function drawBack(){
  const c = paint('cvB');
  c.textAlign = 'left';
  c.font = 'bold 52px Trebuchet MS, sans-serif'; c.fillText($('dName').value, 70, 110, 870);
  c.textAlign = 'right';
  c.font = '40px Trebuchet MS, sans-serif';
  [['dPhone','+000 000 0000'],['dEmail','you@example.com'],['dWeb','example.com']]
    .forEach(([id, alt], i) => c.fillText($(id).value || alt, 942, 418 + i*75, 870));
  c.textAlign = 'left';
}
function draw(){
  drawBack();
  const c = paint('cv');
  c.font = 'bold 64px Trebuchet MS, sans-serif'; c.fillText($('dName').value, 70, 500, 870);
  c.font = '40px Trebuchet MS, sans-serif'; c.fillText($('dRole').value, 70, 565, 870);
  c.fillText(')))', 890, 100);
  if (logo){
    const k = Math.min(260/logo.width, 160/logo.height);
    c.drawImage(logo, 70, 60, logo.width*k, logo.height*k);
  }
}
function clearLogo(){
  logo = null;
  $('dLogo').value = '';
  $('dLogoDel').hidden = true;
  draw();
}
['dName','dRole','dPhone','dEmail','dWeb','dBg','dInk'].forEach(id => $(id).addEventListener('input', draw));
document.querySelectorAll('.pat-btn').forEach(btn => {
  btn.onclick = () => { setPattern(btn.dataset.pat); draw(); };
});
setPattern($('dPat').value || 'none');
$('dLogo').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return clearLogo();
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    logo = img;
    $('dLogoDel').hidden = false;
    draw();
    URL.revokeObjectURL(url);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    clearLogo();
  };
  img.src = url;
});
$('dLogoDel').onclick = clearLogo;
$('save').onclick = () => {
  [['cv','card-front.png'],['cvB','card-back.png']].forEach(([id, file]) => {
    const a = document.createElement('a');
    a.download = file; a.href = $(id).toDataURL('image/png'); a.click();
  });
};
draw();

/* Required entry details gate */
const GATE_KEY = 'cp_visitor';
const gateTargets = () => [document.querySelector('nav'), ...document.querySelectorAll('main'), document.querySelector('footer')];

function applyVisitorDetails(v){
  $('name').value = v.name;
  $('role').value = v.role;
  $('mail').value = v.mail;
  $('dName').value = v.name;
  $('dRole').value = v.role;
  $('dEmail').value = v.mail;
  $('dPhone').value = v.phone;
  $('fName').value = v.name;
  $('fMail').value = v.mail;
  $('gName').value = v.name;
  $('gRole').value = v.role;
  $('gMail').value = v.mail;
  $('gPhone').value = v.phone;
  update();
  draw();
}

function lockGate(){
  $('gate').hidden = false;
  document.body.classList.add('locked');
  gateTargets().forEach(el => { if (el) el.inert = true; });
  setTimeout(() => $('gName').focus(), 0);
}

function unlockGate(){
  $('gate').hidden = true;
  document.body.classList.remove('locked');
  stageCheck();
  gateTargets().forEach(el => { if (el) el.inert = false; });
}

function loadVisitor(){
  try {
    const raw = localStorage.getItem(GATE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (v && v.name && v.role && v.mail && v.phone) return v;
  } catch {}
  return null;
}

['gName','gRole','gMail','gPhone'].forEach(id => {
  $(id).addEventListener('input', () => {
    $(id).classList.remove('is-invalid');
    if (!document.querySelector('#gateForm .is-invalid')) $('gErr').hidden = true;
  });
});

$('gateForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('gName').value.trim();
  const role = $('gRole').value.trim();
  const mail = $('gMail').value.trim();
  const phone = $('gPhone').value.trim();

  const errors = [];
  let firstBad = null;
  const mark = (id, msg) => {
    $(id).classList.add('is-invalid');
    errors.push(msg);
    if (!firstBad) firstBad = $(id);
  };
  ['gName','gRole','gMail','gPhone'].forEach(id => $(id).classList.remove('is-invalid'));

  if (!name) mark('gName', 'full name');
  if (!role) mark('gRole', 'role or business');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) mark('gMail', 'valid email address');
  if (phone.replace(/\D/g, '').length < 6) mark('gPhone', 'valid phone number');

  if (errors.length){
    $('gErr').textContent = 'Please enter your ' + errors.join(', ') + ' to continue.';
    $('gErr').hidden = false;
    firstBad.focus();
    return;
  }

  $('gErr').hidden = true;
  const visitor = { name, role, mail, phone };
  try { localStorage.setItem(GATE_KEY, JSON.stringify(visitor)); } catch {}
  applyVisitorDetails(visitor);
  unlockGate();
});

$('editDetails').onclick = () => {
  const saved = loadVisitor();
  if (saved) applyVisitorDetails(saved);
  lockGate();
};

const savedVisitor = loadVisitor();
if (savedVisitor){
  applyVisitorDetails(savedVisitor);
  unlockGate();
} else {
  lockGate();
}
