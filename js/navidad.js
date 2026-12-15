/* =========================================================
   NAVIDAD · Nieve suave. Solo funciona con la clase "xmas"
   en <html> (del 1 de diciembre al 6 de enero), y no se
   activa si la persona pidió reducir las animaciones.
   ========================================================= */
(function () {
  if (!document.documentElement.classList.contains('xmas')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Santa Claus y sus renos, con un mensaje según la página y regalos que caen
  const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
  const AGUA = [
    ['Esta Navidad regala agua pura', 'Ver purificadores', 'waterdrop.html#ofertas'],
    ['Pide tu Waterdrop para Navidad', 'Elegir el mío', 'waterdrop.html#ofertas'],
    ['¡Adiós botellones en 2027!', 'Ver purificadores', 'waterdrop.html#ofertas']
  ];
  const SOL = [
    ['Empieza 2027 ahorrando con energía solar', 'Calcular mi ahorro', 'nasfeco.html#calculadora'],
    ['Regálale a tu empresa energía solar', 'Cotizar proyecto', 'nasfeco.html#contacto']
  ];
  const QUIM = [['Protege tus calderas en 2027 con Kurita', 'Solicitar diagnóstico', 'tratamiento-quimico.html#contacto']];
  const MSGS = page === 'nasfeco' ? SOL : page === 'tratamiento-quimico' ? QUIM : page === 'index' ? [AGUA[0], SOL[0], AGUA[1], SOL[1]] : AGUA;
  let mi = 0;
  const sl = document.createElement('div');
  sl.className = 'xm-sleigh';
  sl.innerHTML = '<a class="xm-say" tabindex="-1"><b>¡Jo, jo, jo!</b><span></span><em></em></a><img src="assets/navidad/trineo.svg" alt="" width="330" height="100">';
  document.body.appendChild(sl);
  const say = sl.querySelector('.xm-say');
  const setMsg = () => {
    const [t, cta, href] = MSGS[mi++ % MSGS.length];
    say.querySelector('span').textContent = t;
    say.querySelector('em').textContent = cta + ' →';
    say.href = href;
  };
  setMsg();
  sl.addEventListener('animationiteration', e => { if (e.target === sl) setMsg(); });

  // Regalos que caen del saco mientras Santa cruza la pantalla
  setInterval(() => {
    if (document.hidden) return;
    const r = sl.getBoundingClientRect();
    const gx = r.left + r.width * .84, gy = r.top + r.height * .55;
    if (gx < 20 || gx > innerWidth - 20) return;
    const g = document.createElement('img');
    g.src = 'assets/navidad/regalo.svg';
    g.alt = '';
    g.className = 'xm-gift';
    g.style.left = gx + 'px';
    g.style.top = gy + 'px';
    g.style.setProperty('--rot', (Math.random() * 120 - 60) + 'deg');
    g.style.setProperty('--dx', (Math.random() * 60 - 10) + 'px');
    document.body.appendChild(g);
    setTimeout(() => g.remove(), 3200);
  }, 1500);

  // Elfos traviesos: uno se roba un purificador en el recuadro de compra
  // y otro lleva al carrito lo que agregas
  const ELF = '<svg class="xm-elf" viewBox="0 0 64 72" aria-hidden="true">'
    + '<g class="xm-leg xm-leg1"><path d="M29 50l-5 13" stroke="#D62839" stroke-width="5" stroke-linecap="round"/><path d="M29 50l-5 13" stroke="#fff" stroke-width="5" stroke-dasharray="2 3" stroke-linecap="round"/><path d="M24 63c-4 0-7 1-7 3h9z" fill="#14683B"/></g>'
    + '<g class="xm-leg xm-leg2"><path d="M35 50l5 13" stroke="#D62839" stroke-width="5" stroke-linecap="round"/><path d="M35 50l5 13" stroke="#fff" stroke-width="5" stroke-dasharray="2 3" stroke-linecap="round"/><path d="M40 63c4 0 8 1 8 3h-10z" fill="#14683B"/></g>'
    + '<path d="M25 31h15l3 19H22z" fill="#1E9E5A"/><path d="M22 42h21v4H22z" fill="#1A1A1A"/><rect x="30" y="41.5" width="5" height="5" rx="1" fill="#F5C542"/>'
    + '<path d="M24 31l3 4 3-4 3 4 3-4 3 4 3-4z" fill="#D62839"/>'
    + '<circle cx="32" cy="23" r="8.5" fill="#F2C7A5"/><path d="M39 21l7-5-4 8z" fill="#F2C7A5"/>'
    + '<circle cx="35.5" cy="22.5" r="1.2" fill="#1A1A1A"/><circle cx="37" cy="26" r="1.8" fill="#F28B82" opacity=".6"/><path d="M31 27c2 1.6 4 1.6 5.5 0" stroke="#8A3B2A" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
    + '<path d="M23 18h18c-3-9-15-15-28-11 7 2 10 6 10 11z" fill="#1E9E5A"/><rect x="22.5" y="15.5" width="19" height="4" rx="2" fill="#D62839"/><circle cx="12.5" cy="7.5" r="3" fill="#F5C542"/>'
    + '<g class="xm-arm"><path d="M37 34l8 3" stroke="#1E9E5A" stroke-width="4.5" stroke-linecap="round"/></g>'
    + '<rect x="42" y="26" width="15" height="22" rx="2.5" fill="#fff" stroke="#C9D3DC" stroke-width="1.2"/><rect x="42" y="26" width="15" height="5" rx="2" fill="#E7EEF4"/><path d="M49.5 35c2.4 2.6 3.4 4.4 3.4 5.8a3.4 3.4 0 01-6.8 0c0-1.4 1-3.2 3.4-5.8z" fill="#2B8DD8"/>'
    + '<circle cx="45" cy="37.5" r="2.4" fill="#F2C7A5"/>'
    + '</svg>';

  // 1. El ladrón del recuadro de compra (páginas de producto)
  document.querySelectorAll('.x-pinfo .x-req-btn').forEach(btn => {
    const track = document.createElement('div');
    track.className = 'xm-thief';
    track.setAttribute('aria-hidden', 'true');
    track.innerHTML = '<div class="xm-thief-run"><span class="xm-shh">¡Shhh!</span><span class="xm-bod">' + ELF + '</span></div>';
    btn.insertAdjacentElement('afterend', track);
  });

  // 2. El elfo que lleva tu purificador al carrito
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const r = b.getBoundingClientRect();
    const cart = [...document.querySelectorAll('[data-open-cart]')].map(c => c.getBoundingClientRect()).find(c => c.width && c.bottom > 0 && c.top < innerHeight);
    const sx = r.left + r.width / 2, sy = r.top - 6;
    const tx = cart ? cart.left + cart.width / 2 : innerWidth - 40, ty = cart ? cart.top + cart.height / 2 : 36;
    const el = document.createElement('div');
    el.className = 'xm-runner';
    el.innerHTML = ELF;
    el.style.left = sx + 'px';
    el.style.top = sy + 'px';
    document.body.appendChild(el);
    const flip = tx < sx ? -1 : 1, dx = tx - sx, dy = ty - sy, steps = 7, frames = [];
    for (let i = 0; i <= steps; i++) {
      const k = i / steps, hop = i % 2 ? -26 : 0;
      frames.push({ transform: `translate(${dx * k}px,${dy * k + hop * (1 - k * .6)}px) scaleX(${flip}) scale(${1 - k * .35})` });
    }
    const dur = Math.min(1500, Math.max(800, Math.hypot(dx, dy) * 1.3));
    el.animate(frames, { duration: dur, easing: 'linear', fill: 'forwards' }).onfinish = () => {
      el.remove();
      document.querySelectorAll('[data-open-cart]').forEach(c => { c.classList.remove('xm-bump'); void c.offsetWidth; c.classList.add('xm-bump'); });
    };
  }, true);

  // Etiqueta de regalo junto al precio en el recuadro de compra y en las tarjetas de ofertas
  const tag = t => { const d = document.createElement('div'); d.className = 'xm-gifttag'; d.innerHTML = '<img src="assets/navidad/regalo.svg" alt="">' + t; return d; };
  document.querySelectorAll('.x-pinfo .x-price').forEach(pr => pr.insertAdjacentElement('beforebegin', tag('El regalo perfecto para esta Navidad')));
  document.querySelectorAll('.x-of .x-of-b .x-price').forEach(pr => pr.insertAdjacentElement('beforebegin', tag('Ideal para regalar')));

  const c = document.createElement('canvas');
  c.className = 'xm-snow';
  c.setAttribute('aria-hidden', 'true');
  document.body.appendChild(c);
  const x = c.getContext('2d');
  let W, H, dpr, flakes = [], run = true, last = 0;
  const count = () => Math.round(Math.min(70, Math.max(24, innerWidth / 22)));
  const make = top => ({ x: Math.random() * W, y: top ? -10 : Math.random() * H, r: .8 + Math.random() * 2.2, s: .25 + Math.random() * .7, w: Math.random() * Math.PI * 2, o: .35 + Math.random() * .5 });
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = count();
    while (flakes.length < n) flakes.push(make(false));
    flakes.length = n;
  }
  function frame(t) {
    if (!run) return;
    const dt = Math.min(50, t - (last || t)) / 16.7; last = t;
    x.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.s * dt; f.w += .012 * dt; f.x += Math.sin(f.w) * .35 * dt;
      if (f.y > H + 10) Object.assign(f, make(true));
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      x.fillStyle = `rgba(255,255,255,${f.o})`;
      x.shadowColor = 'rgba(120,150,190,.5)'; x.shadowBlur = 3;
      x.fill();
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => { run = !document.hidden; if (run) { last = 0; requestAnimationFrame(frame); } });
  size();
  requestAnimationFrame(frame);
})();
