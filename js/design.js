/* Crimson Prints: design catalogues page. */
(() => {
  'use strict';
  const { $, CATALOGS } = CP;
  const valid = ['all', ...CATALOGS.map(c => c.id)];
  const fromHash = () => { const h = location.hash.slice(1); return valid.includes(h) ? h : 'all'; };
  let active = fromHash();

  function render(){
    const tabs = [{ id: 'all', title: 'All' }, ...CATALOGS.map(c => ({ id: c.id, title: c.title }))];
    $('catTabs').innerHTML = tabs.map(t =>
      `<button class="cat-tab" type="button" aria-pressed="${active === t.id}" data-cat="${t.id}">${t.title}</button>`).join('');
    const shown = active === 'all' ? CATALOGS : CATALOGS.filter(c => c.id === active);
    $('catalogs').innerHTML = shown.map(cat => `
      <div class="cat-section">
        <div class="cat-section-head"><h2>${cat.title}</h2><p>${cat.desc}</p></div>
        <div class="cat-grid">${cat.designs.map(CP.cardHtml).join('')}</div>
      </div>`).join('');
  }

  $('catTabs').addEventListener('click', e => {
    const btn = e.target.closest('.cat-tab');
    if (!btn) return;
    active = btn.dataset.cat;
    history.replaceState(null, '', active === 'all' ? location.pathname + location.search : '#' + active);
    render();
    $('catTabs').querySelector('[aria-pressed="true"]').focus();
  });
  addEventListener('hashchange', () => { active = fromHash(); render(); });
  /* The page ships with every catalogue already in the HTML; only redraw when a single one is requested */
  if (active !== 'all') render();
})();
