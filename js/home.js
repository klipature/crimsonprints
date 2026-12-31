/* Crimson Prints: home page. */
(() => {
  'use strict';
  const { $ } = CP;

  /* Live preview in the hero card and the "Try it yourself" phone */
  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'YN';
  function update(){
    const name = $('name').value.trim() || 'Your Name';
    const role = $('role').value.trim() || 'Your role';
    $('cName').textContent = $('pName').textContent = $('tName').textContent = name;
    $('cRole').textContent = $('pRole').textContent = $('tRole').textContent = role;
    $('pMail').textContent = $('mail').value.trim() || 'you@example.com';
    $('av').textContent = $('tAv').textContent = initials(name);
  }
  ['name', 'role', 'mail'].forEach(id => $(id).addEventListener('input', update));

  function tap(){
    const p = $('profile');
    p.classList.remove('show');
    setTimeout(() => { p.classList.add('show'); p.scrollIntoView({ block: 'nearest' }); }, 150);
  }
  $('card').addEventListener('click', tap);
  $('tap').addEventListener('click', tap);

  CP.onVisitor(v => { $('name').value = v.name; $('role').value = v.role; $('mail').value = v.mail; update(); });
  update();
  $('profile').classList.add('show');

  /* The hero card taps the phone once it has scrolled into main view (and again each time it comes back) */
  const stage = document.querySelector('.card-stage');
  let visible = false, timer = 0;
  function check(){
    clearTimeout(timer);
    if (visible && !document.body.classList.contains('locked')) timer = setTimeout(() => stage.classList.add('in-view'), 350);
    else stage.classList.remove('in-view');
  }
  if ('IntersectionObserver' in window){
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; check(); }, { threshold: .7 }).observe(stage);
    window.addEventListener('cp:unlock', check);
  }

})();
