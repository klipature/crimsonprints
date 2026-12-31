/* Crimson Prints: about page. */
(() => {
  'use strict';
  const { $ } = CP;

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

  /* Sample QR drawing (decorative, not scannable) */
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

  /* The phone shows the visitor's own name and role */
  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || 'YN';
  CP.onVisitor(v => { $('lAv').textContent = initials(v.name); $('lName').textContent = v.name; $('lRole').textContent = v.role; });

  /* Phone animation: plays each time the phone scrolls into view; tap the phone to replay */
  const box = document.querySelector('.pres-visual');
  if (box && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    box.classList.add('armed');
    const play = () => { box.classList.remove('play'); void box.offsetWidth; box.classList.add('play'); };
    new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else box.classList.remove('play'); }, { threshold: .35 }).observe(box);
    box.addEventListener('click', play);
  }
})();
