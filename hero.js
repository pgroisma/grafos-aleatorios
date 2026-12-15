// Grafo geométrico aleatorio animado para la portada.
// Puntos que se mueven lentamente en el rectángulo; se unen si están a distancia < r.
// La componente conexa más grande se pinta en celeste.
{
  const cv = document.getElementById('rgg');
  const ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, pts = [], r = 0;

  const N = 150;
  function init() {
    const dpr = devicePixelRatio || 1;
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // radio cerca del umbral de percolación: área media por punto * constante
    r = Math.sqrt((W * H) / N) * 1.05;
    if (pts.length !== N) pts = Array.from({length: N}, () => ({
      x: Math.random(), y: Math.random(),
      a: Math.random() * 2 * Math.PI, s: 0.00004 + Math.random() * 0.00008
    }));
  }

  function largest(edges) {
    const p = Array.from({length: N}, (_, i) => i);
    const f = i => { while (p[i] !== i) { p[i] = p[p[i]]; i = p[i]; } return i; };
    for (const [i, j] of edges) p[f(i)] = f(j);
    const cnt = new Map();
    for (let i = 0; i < N; i++) { const k = f(i); cnt.set(k, (cnt.get(k) || 0) + 1); }
    let best = 0, bk = -1;
    for (const [k, c] of cnt) if (c > best) { best = c; bk = k; }
    return i => f(i) === bk;
  }

  function frame(t) {
    const ink = getComputedStyle(cv).color || '#111';
    const red = '#1f4e79';
    for (const q of pts) {
      if (!still) {
        q.a += (Math.random() - 0.5) * 0.08;
        q.x += Math.cos(q.a) * q.s * 8; q.y += Math.sin(q.a) * q.s * 8;
        if (q.x < 0 || q.x > 1) { q.a = Math.PI - q.a; q.x = Math.min(1, Math.max(0, q.x)); }
        if (q.y < 0 || q.y > 1) { q.a = -q.a; q.y = Math.min(1, Math.max(0, q.y)); }
      }
    }
    const P = pts.map(q => [q.x * W, q.y * H]);
    const edges = [];
    const r2 = r * r;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const dx = P[i][0] - P[j][0], dy = P[i][1] - P[j][1];
      if (dx * dx + dy * dy < r2) edges.push([i, j]);
    }
    const inG = largest(edges);
    ctx.clearRect(0, 0, W, H);
    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
      const g = inG(i);
      ctx.strokeStyle = g ? red : ink;
      ctx.globalAlpha = g ? 0.9 : 0.22;
      ctx.beginPath(); ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[j][0], P[j][1]); ctx.stroke();
    }
    for (let i = 0; i < N; i++) {
      const g = inG(i);
      ctx.globalAlpha = g ? 1 : 0.4;
      ctx.fillStyle = g ? red : ink;
      ctx.beginPath(); ctx.arc(P[i][0], P[i][1], g ? 3.2 : 2.4, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!still) requestAnimationFrame(frame);
  }

  const ro = new ResizeObserver(() => { init(); if (still) frame(); });
  ro.observe(cv);
  init();
  requestAnimationFrame(frame);
}
