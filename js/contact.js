/* Crimson Prints: contact form (opens the visitor's email app, no server needed). */
(() => {
  'use strict';
  const { $ } = CP;
  const form = $('form'), status = $('formStatus');

  CP.onVisitor(v => { if (!$('fName').value) $('fName').value = v.name; if (!$('fMail').value) $('fMail').value = v.mail; });
  document.querySelectorAll('[data-email]').forEach(a => { a.textContent = CP.email; a.href = 'mailto:' + CP.email; });

  const rules = {
    fName: v => v.trim() ? '' : 'Please enter your name.',
    fMail: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    fMsg: v => v.trim().length >= 10 ? '' : 'Please write a short message (at least 10 characters).'
  };
  function check(id){
    const input = $(id), err = $(id + 'Err'), msg = rules[id](input.value);
    input.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', String(!!msg));
    err.textContent = msg; err.hidden = !msg;
    return !msg;
  }
  Object.keys(rules).forEach(id => $(id).addEventListener('input', () => { if ($(id).classList.contains('is-invalid')) check(id); }));

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(rules).map(check);
    if (results.includes(false)){
      status.hidden = true;
      form.querySelector('.is-invalid').focus();
      return;
    }
    const topic = $('fTopic').value;
    const body = `${$('fMsg').value.trim()}\n\nFrom: ${$('fName').value.trim()} (${$('fMail').value.trim()})`;
    status.hidden = false;
    status.textContent = `Your email app should open with the message ready to send. If nothing happens, email us at ${CP.email}.`;
    location.href = `mailto:${CP.email}?subject=${encodeURIComponent('Website enquiry: ' + topic)}&body=${encodeURIComponent(body)}`;
  });
})();
