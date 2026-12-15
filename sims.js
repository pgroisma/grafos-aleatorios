// Componente gigante de G(n, c/n).
// Muestreo exacto de G(n,p) con saltos geométricos (Batagelj–Brandes) y union-find.
{
  const $ = id => document.getElementById(id);
  const nI = $('n'), cI = $('c'), svg = $('plot');
  const pts = [];   // simulaciones acumuladas {c, f, n}
  let last = null;

  const N = () => Math.round(10 ** +nI.value);
  const zeta = c => { if (c <= 1) return 0; let z = 1; for (let k = 0; k < 200; k++) z = 1 - Math.exp(-c * z); return z; };

  function sample(n, c) {
    const p = Math.min(1, c / n);
    const par = new Int32Array(n).map((_, i) => i), sz = new Int32Array(n).fill(1);
    const f = i => { while (par[i] !== i) { par[i] = par[par[i]]; i = par[i]; } return i; };
    const join = (a, b) => { a = f(a); b = f(b); if (a === b) return; if (sz[a] < sz[b]) [a, b] = [b, a]; par[b] = a; sz[a] += sz[b]; };
    if (p > 0) {
      const lq = Math.log(1 - p);
      let v = 1, w = -1;
      while (v < n) {
        w += 1 + (p === 1 ? 0 : Math.floor(Math.log(1 - Math.random()) / lq));
        while (w >= v && v < n) { w -= v; v++; }
        if (v < n) join(v, w);
      }
    }
    const sizes = [];
    for (let i = 0; i < n; i++) if (par[i] === i) sizes.push(sz[i]);
    sizes.sort((a, b) => b - a);
    return sizes;
  }

  function run(c, n) {
    const s = sample(n, c);
    pts.push({c, f: s[0] / n, n});
    last = {c, n, s};
  }

  function draw() {
    const W = svg.clientWidth, H = svg.clientHeight, m = {l: 44, r: 12, t: 12, b: 36};
    const x = c => m.l + (c / 4) * (W - m.l - m.r), y = f => H - m.b - f * (H - m.t - m.b);
    let h = '';
    for (const t of [0, 1, 2, 3, 4]) h += `<line x1="${x(t)}" x2="${x(t)}" y1="${m.t}" y2="${H - m.b}" stroke="currentColor" opacity=".12"/><text x="${x(t)}" y="${H - m.b + 18}" text-anchor="middle" font-size="13" fill="currentColor">${t}</text>`;
    for (const t of [0, .5, 1]) h += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(t)}" y2="${y(t)}" stroke="currentColor" opacity=".12"/><text x="${m.l - 8}" y="${y(t) + 4}" text-anchor="end" font-size="13" fill="currentColor">${t}</text>`;
    h += `<text x="${W - m.r}" y="${H - 4}" text-anchor="end" font-size="13" fill="currentColor">c</text>`;
    let d = '';
    for (let k = 0; k <= 400; k++) { const c = k / 100; d += (k ? 'L' : 'M') + x(c).toFixed(1) + ',' + y(zeta(c)).toFixed(1); }
    h += `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    h += `<text x="${x(3.1)}" y="${y(zeta(3.1)) + 20}" font-size="13" fill="currentColor">ζ(c)</text>`;
    for (const p of pts) h += `<circle cx="${x(p.c)}" cy="${y(p.f)}" r="3.5" fill="#1f4e79" opacity=".55"/>`;
    if (last) h += `<circle cx="${x(last.c)}" cy="${y(last.s[0] / last.n)}" r="7" fill="none" stroke="#9a3b26" stroke-width="2.5"/>`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = h;

    if (last) {
      $('s1').textContent = (last.s[0] / last.n).toFixed(3);
      $('s2').textContent = zeta(last.c).toFixed(3);
      $('s3').textContent = last.s[1] ?? 0;
      const top = last.s.slice(0, 40), mx = top[0];
      $('comps').innerHTML = top.map(v => `<i style="height:${(100 * v / mx).toFixed(1)}%" title="${v}"></i>`).join('');
    }
  }

  function labels() { $('nv').textContent = N().toLocaleString('es-AR'); $('cv').textContent = (+cI.value).toFixed(2); }

  function one() { labels(); run(+cI.value, N()); draw(); }
  nI.addEventListener('input', labels);
  cI.addEventListener('input', one);
  nI.addEventListener('change', one);
  $('go').addEventListener('click', one);
  $('clr').addEventListener('click', () => { pts.length = 0; draw(); });
  $('sweep').addEventListener('click', () => {
    const n = N();
    for (let k = 0; k <= 80; k++) run(k / 20, n);
    run(+cI.value, n);
    draw();
  });
  const ro = new ResizeObserver(draw);
  ro.observe(svg);
  one();
}
