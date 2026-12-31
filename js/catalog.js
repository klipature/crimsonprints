/* Crimson Prints: card design catalogue shared by the home and design pages. */
(() => {
  'use strict';
  const CATALOGS = [
    { id: 'classic', title: 'Classic', desc: 'Timeless layouts built for everyday introductions.', designs: [
      { id: 'crimson-sig', name: 'Crimson Signature', bg: '#9e1b32', ink: '#ffffff', pat: 'none', sampleName: 'Your Name', sampleRole: 'Founder' },
      { id: 'ivory-press', name: 'Ivory Press', bg: '#f8f5f0', ink: '#14213d', pat: 'none', sampleName: 'Maya Chen', sampleRole: 'Consultant' },
      { id: 'royal-slate', name: 'Royal Slate', bg: '#1f2f4d', ink: '#f8fafc', pat: 'stripe', sampleName: 'Daniel Okoye', sampleRole: 'Director' }
    ]},
    { id: 'executive', title: 'Executive', desc: 'Rich, understated palettes for leadership and luxury brands.', designs: [
      { id: 'midnight-gold', name: 'Midnight Gold', bg: '#111827', ink: '#ffb703', pat: 'rings', sampleName: 'Elena Brooks', sampleRole: 'Managing Partner' },
      { id: 'obsidian-stripe', name: 'Obsidian Stripe', bg: '#0b0f14', ink: '#e5e7eb', pat: 'stripe', sampleName: 'Marcus Reed', sampleRole: 'Architect' },
      { id: 'forest-velvet', name: 'Forest Velvet', bg: '#163832', ink: '#f5e6c8', pat: 'none', sampleName: 'Nadia Patel', sampleRole: 'Creative Lead' }
    ]},
    { id: 'modern', title: 'Modern', desc: 'Clean geometric energy for tech, startups, and studios.', designs: [
      { id: 'electric-cobalt', name: 'Electric Cobalt', bg: '#1d4ed8', ink: '#ffffff', pat: 'rings', sampleName: 'Liam Novak', sampleRole: 'Product Designer' },
      { id: 'graphite-signal', name: 'Graphite Signal', bg: '#334155', ink: '#38bdf8', pat: 'stripe', sampleName: 'Sora Takahashi', sampleRole: 'Engineer' },
      { id: 'sandstone', name: 'Sandstone Minimal', bg: '#d6c7b2', ink: '#1f2937', pat: 'rings', sampleName: 'Chloe Martin', sampleRole: 'Strategist' }
    ]},
    { id: 'creative', title: 'Creative', desc: 'Bold colour pairings that stand out at first tap.', designs: [
      { id: 'amber-pulse', name: 'Amber Pulse', bg: '#ffb703', ink: '#14213d', pat: 'rings', sampleName: 'Tobi Adeyemi', sampleRole: 'Photographer' },
      { id: 'plum-studio', name: 'Plum Studio', bg: '#581c87', ink: '#fde68a', pat: 'stripe', sampleName: 'Aria Gomez', sampleRole: 'Art Director' },
      { id: 'coral-wave', name: 'Coral Wave', bg: '#be123c', ink: '#fff1f2', pat: 'rings', sampleName: 'Noah Bennett', sampleRole: 'Illustrator' }
    ]}
  ];
  const PAT_LABELS = { none: 'None', stripe: 'Stripes', rings: 'Rings' };
  const ALL = CATALOGS.flatMap(c => c.designs);

  function patternSvg(pat, ink){
    const wrap = inner => `<svg viewBox="0 0 1012 638" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="${ink}" stroke-width="24" stroke-opacity=".16" fill="none">${inner}</g></svg>`;
    if (pat === 'stripe'){
      let lines = '';
      for (let x = -640; x < 1012; x += 90) lines += `<line x1="${x}" y1="638" x2="${x + 638}" y2="0"/>`;
      return wrap(lines);
    }
    if (pat === 'rings'){
      let circles = '';
      for (let r = 80; r < 700; r += 90) circles += `<circle cx="1012" cy="0" r="${r}"/>`;
      return wrap(circles);
    }
    return '';
  }

  function cardHtml(d){
    const svg = patternSvg(d.pat, d.ink);
    return `
      <a class="cat-card" href="editor.html?design=${d.id}" aria-label="${d.name}, ${PAT_LABELS[d.pat]} pattern. Customise this design">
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
          <span class="cat-cta" aria-hidden="true">Customise →</span>
        </div>
      </a>`;
  }

  window.CP = window.CP || {};
  Object.assign(window.CP, {
    CATALOGS, PAT_LABELS,
    findDesign: id => ALL.find(d => d.id === id) || null,
    renderDesigns(host, ids){
      host.innerHTML = ids.map(id => ALL.find(d => d.id === id)).filter(Boolean).map(cardHtml).join('');
    },
    cardHtml
  });
})();
