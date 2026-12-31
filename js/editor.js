/* Crimson Prints: card editor with live front and back previews. */
(() => {
  'use strict';
  const { $ } = CP;
  let logo = null;

  function setPattern(pat){
    $('dPat').value = pat;
    document.querySelectorAll('.pat-btn').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.pat === pat)));
  }

  function paint(id){
    const c = $(id).getContext('2d'), ink = $('dInk').value, pat = $('dPat').value;
    c.fillStyle = $('dBg').value; c.fillRect(0, 0, 1012, 638);
    c.save(); c.globalAlpha = .15; c.strokeStyle = ink; c.lineWidth = 24;
    if (pat === 'stripe') for (let x = -640; x < 1012; x += 90){ c.beginPath(); c.moveTo(x, 638); c.lineTo(x + 638, 0); c.stroke(); }
    if (pat === 'rings') for (let r = 80; r < 700; r += 90){ c.beginPath(); c.arc(1012, 0, r, 0, 7); c.stroke(); }
    c.restore();
    c.fillStyle = ink;
    return c;
  }
  const FONT = 'Trebuchet MS, Verdana, sans-serif';
  function drawBack(){
    const c = paint('cvB');
    c.textAlign = 'left';
    c.font = `bold 52px ${FONT}`; c.fillText($('dName').value, 70, 110, 870);
    c.textAlign = 'right';
    c.font = `40px ${FONT}`;
    [['dPhone', '+000 000 0000'], ['dEmail', 'you@example.com'], ['dWeb', 'example.com']]
      .forEach(([id, alt], i) => c.fillText($(id).value || alt, 942, 418 + i * 75, 870));
    c.textAlign = 'left';
  }
  function draw(){
    drawBack();
    const c = paint('cv');
    c.font = `bold 64px ${FONT}`; c.fillText($('dName').value, 70, 500, 870);
    c.font = `40px ${FONT}`; c.fillText($('dRole').value, 70, 565, 870);
    c.fillText(')))', 890, 100);
    if (logo){
      const k = Math.min(260 / logo.width, 160 / logo.height);
      c.drawImage(logo, 70, 60, logo.width * k, logo.height * k);
    }
  }
  function clearLogo(){
    logo = null; $('dLogo').value = ''; $('dLogoDel').hidden = true; draw();
  }

  /* Start from a catalogue design when the link carries ?design=... */
  let design = CP.findDesign(new URLSearchParams(location.search).get('design'));
  if (design){
    $('dBg').value = design.bg; $('dInk').value = design.ink; setPattern(design.pat);
    $('selectedTpl').innerHTML = `<i style="background:${design.bg}"></i> Template: ${design.name}`;
    $('selectedTpl').hidden = false;
    document.title = `Customise ${design.name} | Crimson Prints`;
  } else {
    setPattern('none');
  }

  CP.onVisitor(v => { $('dName').value = v.name; $('dRole').value = v.role; $('dEmail').value = v.mail; $('dPhone').value = v.phone; draw(); });

  ['dName', 'dRole', 'dPhone', 'dEmail', 'dWeb', 'dBg', 'dInk'].forEach(id => $(id).addEventListener('input', draw));
  document.querySelectorAll('.pat-btn').forEach(btn => btn.addEventListener('click', () => { setPattern(btn.dataset.pat); draw(); }));

  $('dLogo').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return clearLogo();
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { logo = img; $('dLogoDel').hidden = false; draw(); URL.revokeObjectURL(url); };
    img.onerror = () => { URL.revokeObjectURL(url); clearLogo(); };
    img.src = url;
  });
  $('dLogoDel').addEventListener('click', clearLogo);

  $('save').addEventListener('click', () => {
    [['cv', 'card-front.png'], ['cvB', 'card-back.png']].forEach(([id, file]) => {
      const a = document.createElement('a');
      a.download = file; a.href = $(id).toDataURL('image/png'); a.click();
    });
  });

  $('request').addEventListener('click', () => {
    const lines = [
      'Hi Crimson Prints,', '', 'I would like to request this card:', '',
      design ? `Template: ${design.name}` : 'Template: Blank',
      `Name: ${$('dName').value}`, `Title or business: ${$('dRole').value}`,
      `Phone: ${$('dPhone').value}`, `Email: ${$('dEmail').value}`, `Website: ${$('dWeb').value}`,
      `Card colour: ${$('dBg').value}`, `Text colour: ${$('dInk').value}`, `Pattern: ${CP.PAT_LABELS[$('dPat').value]}`,
      logo ? 'Logo: I will attach it' : 'Logo: none', '',
      'I will attach my downloaded front and back images.'
    ];
    location.href = `mailto:${CP.email}?subject=${encodeURIComponent('Card request' + (design ? ': ' + design.name : ''))}&body=${encodeURIComponent(lines.join('\n'))}`;
  });

  draw();
})();
