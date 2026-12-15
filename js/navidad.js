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
