/* =========================================================
   NAVIDAD · Nieve suave. Solo funciona con la clase "xmas"
   en <html> (del 1 de diciembre al 6 de enero), y no se
   activa si la persona pidió reducir las animaciones.
   ========================================================= */
(function () {
  if (!document.documentElement.classList.contains('xmas')) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Santa Claus y sus renos
  const sl = document.createElement('div');
  sl.className = 'xm-sleigh';
  sl.setAttribute('aria-hidden', 'true');
  sl.innerHTML = '<img src="assets/navidad/trineo.svg" alt="" width="330" height="100">';
  document.body.appendChild(sl);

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
