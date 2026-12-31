/* Crimson Prints: shared behaviour for every page (theme, menu, entry details, reveal-on-scroll). */
(() => {
  'use strict';

  const CP = window.CP = {
    // Replace with your real address. Used by the contact form and the "Request this card" button.
    email: 'hello@example.com',
    visitor: null
  };
  const $ = CP.$ = id => document.getElementById(id);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k){ try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v){ try { localStorage.setItem(k, v); } catch {} }
  };

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeBtn = $('theme');
  function paintTheme(){
    const dark = root.dataset.theme === 'dark';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    $('themeIcon').textContent = dark ? '☀️' : '🌙';
    $('themeLabel').textContent = dark ? 'Light' : 'Dark';
  }
  paintTheme();
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
    paintTheme();
  });

  /* ---------- Mobile dropdown menu ---------- */
  const menuBtn = $('menuBtn'), links = $('navLinks');
  if (menuBtn && links){
    const set = open => {
      links.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    menuBtn.addEventListener('click', () => set(!links.classList.contains('open')));
    links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', e => { if (!menuBtn.contains(e.target) && !links.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && links.classList.contains('open')){ set(false); menuBtn.focus(); } });
    matchMedia('(min-width: 701px)').addEventListener('change', () => set(false));
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- Reveal sections as they scroll into view ---------- */
  if ('IntersectionObserver' in window && !reduceMotion){
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .08, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('main > section').forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---------- Entry details (required once, remembered on this device) ---------- */
  const GATE_KEY = 'cp_visitor';
  const gate = $('gate');
  const listeners = [];
  CP.onVisitor = fn => { listeners.push(fn); if (CP.visitor) fn(CP.visitor); };

  const lockTargets = () => [document.querySelector('.skip-link'), document.querySelector('.site-nav'), document.querySelector('main'), document.querySelector('.site-footer')];

  function loadVisitor(){
    try {
      const v = JSON.parse(store.get(GATE_KEY) || 'null');
      if (v && v.name && v.role && v.mail && v.phone) return v;
    } catch {}
    return null;
  }
  function fillGate(v){
    $('gName').value = v.name; $('gRole').value = v.role; $('gMail').value = v.mail; $('gPhone').value = v.phone;
  }
  function lockGate(){
    gate.hidden = false;
    document.body.classList.add('locked');
    lockTargets().forEach(el => { if (el) el.inert = true; });
    setTimeout(() => $('gName').focus(), 0);
  }
  function unlockGate(){
    gate.hidden = true;
    document.body.classList.remove('locked');
    lockTargets().forEach(el => { if (el) el.inert = false; });
    window.dispatchEvent(new Event('cp:unlock'));
  }

  ['gName', 'gRole', 'gMail', 'gPhone'].forEach(id => {
    $(id).addEventListener('input', () => {
      $(id).classList.remove('is-invalid');
      if (!document.querySelector('#gateForm .is-invalid')) $('gErr').hidden = true;
    });
  });

  $('gateForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = { name: $('gName').value.trim(), role: $('gRole').value.trim(), mail: $('gMail').value.trim(), phone: $('gPhone').value.trim() };
    const errors = [];
    let firstBad = null;
    const mark = (id, msg) => { $(id).classList.add('is-invalid'); errors.push(msg); if (!firstBad) firstBad = $(id); };
    ['gName', 'gRole', 'gMail', 'gPhone'].forEach(id => $(id).classList.remove('is-invalid'));
    if (!v.name) mark('gName', 'full name');
    if (!v.role) mark('gRole', 'role or business');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.mail)) mark('gMail', 'valid email address');
    if (v.phone.replace(/\D/g, '').length < 6) mark('gPhone', 'valid phone number');
    if (errors.length){
      $('gErr').textContent = 'Please enter your ' + errors.join(', ') + ' to continue.';
      $('gErr').hidden = false;
      firstBad.focus();
      return;
    }
    $('gErr').hidden = true;
    store.set(GATE_KEY, JSON.stringify(v));
    CP.visitor = v;
    listeners.forEach(fn => fn(v));
    unlockGate();
  });

  const edit = $('editDetails');
  if (edit) edit.addEventListener('click', () => { if (CP.visitor) fillGate(CP.visitor); lockGate(); });

  CP.visitor = loadVisitor();
  if (CP.visitor){ fillGate(CP.visitor); unlockGate(); } else { lockGate(); }
})();
