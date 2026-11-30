(async () => {
  const $ = id => document.getElementById(id);
  let cfg, days;
  try { ({ config: cfg, days } = await (await fetch('data.json')).json()); }
  catch { $('subtitle').textContent = 'Non riesco a caricare data.json. Pubblica il sito (es. GitHub Pages) o avvia un server locale: aprendo il file direttamente non funziona.'; return; }

  $('title').textContent = document.title = cfg.title;
  $('subtitle').textContent = cfg.subtitle || '';

  // Giorno “di oggi” (data del dispositivo). ?preview=N serve solo per i test.
  const now = new Date(), y = now.getFullYear(), q = new URLSearchParams(location.search).get('preview');
  let today = y > cfg.year ? 24 : (y < cfg.year || now.getMonth() < 11) ? 0 : Math.min(now.getDate(), 24);
  if (cfg.preview && q) today = q === 'all' ? 24 : Math.min(+q || 0, 24);

  // Giorni già aperti (salvati sul telefono)
  const KEY = 'avvento-' + cfg.year; let seen = [];
  try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch {}

  // Ordine sparso ma sempre uguale (generatore pseudo-casuale con seme = anno)
  const order = Array.from({ length: 24 }, (_, i) => i + 1);
  if (cfg.shuffle) {
    let s = cfg.year; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let k = 23; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
  }

  const btn = {}, paint = i => {
    btn[i].classList.toggle('lit', seen.includes(i));
    btn[i].classList.toggle('today', i === today);
    btn[i].classList.toggle('locked', i > today);
  };
  order.forEach(i => {
    const b = document.createElement('button');
    b.className = 'win'; b.innerHTML = `<span>${i}</span>`; b.setAttribute('aria-label', 'Finestra ' + i);
    b.onclick = () => i > today ? toast(i - today === 1 && today ? 'Pazienza, si apre domani.' : today ? `Ancora ${i - today} giorni: si apre il ${i} dicembre.` : `Si apre il ${i} dicembre.`) : show(i);
    btn[i] = b; $('grid').append(b); paint(i);
  });

  let tt; function toast(m) {
    const t = $('toast'); t.textContent = m; t.classList.add('show');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600);
  }

  let cur = 0;
  function show(i) {
    const first = !seen.includes(i);
    if (first) { seen.push(i); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch {} paint(i); }
    cur = i;
    // La prima volta la finestra si accende, poi si apre il contenuto
    setTimeout(() => {
      render(i); $('viewer').hidden = false;
      $('prev').style.visibility = i > 1 ? 'visible' : 'hidden';
      $('next').style.visibility = i < today ? 'visible' : 'hidden';
      if (i === 24) hearts();
    }, first ? 550 : 0);
  }

  function render(i) {
    const d = days.find(x => x.day === i) || {}, m = $('media'); m.innerHTML = '';
    (d.gallery || [d.src || `images/${i}.jpg`]).forEach(s => {
      const v = /\.(mp4|mov|m4v|webm)$/i.test(s), el = document.createElement(v ? 'video' : 'img');
      if (v) { el.controls = el.playsInline = true; el.preload = 'metadata'; if (d.poster) el.poster = d.poster; el.src = s + '#t=0.1'; }
      else { el.src = s; el.alt = d.alt || 'Foto del giorno ' + i; el.decoding = 'async'; }
      m.append(el);
    });
    if (d.audio) { const a = document.createElement('audio'); a.controls = true; a.preload = 'none'; a.src = d.audio; m.append(a); }
    $('vtitle').textContent = d.title || ''; $('vtext').textContent = d.text || ''; $('vday').textContent = i + ' dicembre';
    if (i < today) { const n = days.find(x => x.day === i + 1); if (n && !n.gallery && !/\.(mp4|mov|m4v|webm)$/i.test(n.src || '')) new Image().src = n.src || `images/${i + 1}.jpg`; }
  }

  const close = () => { $('viewer').hidden = true; $('media').innerHTML = ''; }; // svuotare ferma video e audio
  const go = s => { const n = cur + s; if (n >= 1 && n <= today) show(n); };
  $('close').onclick = close; $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  $('viewer').onclick = e => { if (e.target === $('viewer')) close(); };
  addEventListener('keydown', e => { if ($('viewer').hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });

  let x0 = null; // swipe, ma non sopra i controlli di video/audio
  $('viewer').addEventListener('touchstart', e => { x0 = e.target.closest('video,audio') ? null : e.touches[0].clientX; }, { passive: true });
  $('viewer').addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 70) go(dx < 0 ? 1 : -1); });

  function hearts() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    for (let k = 0; k < 24; k++) {
      const h = document.createElement('i'); h.className = 'heart'; h.textContent = '♥';
      h.style.cssText = `left:${Math.random() * 100}vw;font-size:${14 + Math.random() * 26}px;animation-delay:${Math.random() * 1.5}s;animation-duration:${3 + Math.random() * 2}s`;
      document.body.append(h); setTimeout(() => h.remove(), 6500);
    }
  }
})();
