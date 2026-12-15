// Erdős–Rényi: construcción del grafo y sincronización de Kuramoto.
// Igual que en la charla de la UNLP: cada par de vértices tiene un U uniforme en [0, 1] y se conecta
// cuando p > U (el grafo se va llenando a medida que p crece). Los vértices se acomodan con un layout
// de fuerzas. Después, sobre el mismo grafo, osciladores de Kuramoto que parten de fases al azar;
// cada uno "destella" cuando su fase pasa por 0.
{
  const $ = id => document.getElementById(id);
  const cv = $('ercv'), ctx = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = {edge: '#a7b0ba', node: '#1f4e79', hi: '#9a3b26', flash: '#e0912a', ring: '#c9ced4', text: '#1d1d1f', mute: '#5d6166'};

  // layout en las unidades del script original (caja de radio 290 centrada en 0)
  const R0 = 290, REP = 40, K = 0.05, LARGO = 80, GRAV = 0.022, AMORT = 0.7, VMAX = 2.2;
  let n, I, J, U, pos, vel, th, deg, nbr, p = 0, modo = 'construir', anim = null, tSync = 0, seed = 1;

  function rng(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function nuevo() {
    n = +$('ern').value; const r = rng(seed++ * 7919 + 13);
    const pares = [];
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j, r()]);
    pares.sort((a, b) => a[2] - b[2]);
    I = pares.map(x => x[0]); J = pares.map(x => x[1]); U = pares.map(x => x[2]);
    pos = Array.from({length: n}, () => [r() * 520 - 260, r() * 520 - 260]);
    vel = Array.from({length: n}, () => [0, 0]);
    th = null; modo = 'construir'; p = 0; $('erp').value = 0;
    relajar(0, 150); ui(); dibujar();
  }

  const kDe = q => { let lo = 0, hi = U.length; while (lo < hi) { const m = (lo + hi) >> 1; if (U[m] < q) lo = m + 1; else hi = m; } return lo; };

  function relajar(k, pasos) {
    for (let s = 0; s < pasos; s++) {
      const F = pos.map(([x, y]) => [-GRAV * x, -GRAV * y]);
      for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) {
        const dx = pos[a][0] - pos[b][0], dy = pos[a][1] - pos[b][1], d2 = dx * dx + dy * dy + 25;
        const fx = REP * dx / d2, fy = REP * dy / d2;
        F[a][0] += fx; F[a][1] += fy; F[b][0] -= fx; F[b][1] -= fy;
      }
      for (let e = 0; e < k; e++) {
        const a = I[e], b = J[e], ex = pos[b][0] - pos[a][0], ey = pos[b][1] - pos[a][1];
        const L = Math.hypot(ex, ey) + 1e-9, f = K * (L - LARGO) / L;
        F[a][0] += f * ex; F[a][1] += f * ey; F[b][0] -= f * ex; F[b][1] -= f * ey;
      }
      for (let v = 0; v < n; v++) {
        let vx = AMORT * (vel[v][0] + F[v][0]), vy = AMORT * (vel[v][1] + F[v][1]);
        const sp = Math.hypot(vx, vy); if (sp > VMAX) { vx *= VMAX / sp; vy *= VMAX / sp; }
        vel[v] = [vx, vy];
        pos[v] = [Math.max(-R0, Math.min(R0, pos[v][0] + vx)), Math.max(-R0, Math.min(R0, pos[v][1] + vy))];
      }
    }
  }

  function grupos(k) {
    const par = Array.from({length: n}, (_, i) => i);
    const f = a => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
    let g = n;
    for (let e = 0; e < k; e++) { const ra = f(I[e]), rb = f(J[e]); if (ra !== rb) { par[ra] = rb; g--; } }
    return g;
  }

  function prepararSync() {
    const k = kDe(p); deg = new Array(n).fill(0); nbr = Array.from({length: n}, () => []);
    for (let e = 0; e < k; e++) { nbr[I[e]].push(J[e]); nbr[J[e]].push(I[e]); deg[I[e]]++; deg[J[e]]++; }
    const r = rng(seed * 104729 + 7); th = Array.from({length: n}, () => r() * 2 * Math.PI); tSync = 0;
  }

  function pasoKuramoto(dt) {
    const d = th.map((t, i) => deg[i] ? nbr[i].reduce((s, j) => s + Math.sin(th[j] - t), 0) / deg[i] : 0);
    th = th.map((t, i) => t + dt * d[i]);
  }

  const orden = () => { let x = 0, y = 0; for (const t of th) { x += Math.cos(t); y += Math.sin(t); } return Math.hypot(x, y) / n; };

  function dibujar() {
    const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const ancho = W < 560;
    const gw = ancho ? W : W * 0.62, s = Math.min(gw, H) * 0.46 / R0, cx = gw / 2, cy = H / 2;
    const X = v => cx + pos[v][0] * s, Y = v => cy + pos[v][1] * s;
    const k = kDe(p), sync = modo === 'sincronizar';
    ctx.lineWidth = 1;
    for (let e = 0; e < k; e++) {
      const hi = !sync && (I[e] === 0 || J[e] === 0);
      ctx.strokeStyle = hi ? C.hi : C.edge; ctx.globalAlpha = hi ? 0.95 : 0.6; ctx.lineWidth = hi ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(X(I[e]), Y(I[e])); ctx.lineTo(X(J[e]), Y(J[e])); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const giro = 2 * Math.PI * 0.5 * tSync;
    for (let v = 0; v < n; v++) {
      if (sync) {
        const q = Math.max(0, Math.cos(th[v] + giro)) ** 6;
        if (q > 0.03) {
          ctx.globalAlpha = 0.25 * q; ctx.fillStyle = C.flash;
          ctx.beginPath(); ctx.arc(X(v), Y(v), 6 + 11 * q, 0, 7); ctx.fill();
          ctx.globalAlpha = 0.4 + 0.6 * q;
          ctx.beginPath(); ctx.arc(X(v), Y(v), 3.5 + 2 * q, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        } else { ctx.fillStyle = C.node; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(X(v), Y(v), 3.5, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      } else {
        ctx.fillStyle = v === 0 ? C.hi : C.node;
        ctx.beginPath(); ctx.arc(X(v), Y(v), v === 0 ? 5 : 4, 0, 7); ctx.fill();
      }
    }
    if (!sync && !ancho) {
      const tx = gw + 10, g = grupos(k);
      ctx.textAlign = 'left'; ctx.fillStyle = C.mute; ctx.font = '16px "Source Serif 4", Georgia, serif';
      ctx.fillText('probabilidad de conexión', tx, H * 0.3);
      ctx.fillText('grupos sin conexión entre sí', tx, H * 0.56);
      ctx.fillStyle = C.text; ctx.font = '600 38px "Source Serif 4", Georgia, serif';
      ctx.fillText('p = ' + p.toFixed(3).replace('.', ','), tx, H * 0.3 + 44);
      ctx.fillText(String(g), tx, H * 0.56 + 44);
      if (g === 1) { ctx.fillStyle = C.hi; ctx.font = '16px "Source Serif 4", Georgia, serif'; ctx.fillText('¡todas conectadas!', tx, H * 0.56 + 76); }
    }
    if (sync && !ancho) {
      const fx = gw + (W - gw) / 2, fy = H / 2, fr = Math.min((W - gw) * 0.36, H * 0.3);
      ctx.strokeStyle = C.ring; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(fx, fy, fr, 0, 7); ctx.stroke();
      ctx.fillStyle = C.flash; ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.arc(fx, fy - fr, 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      for (const t of th) {
        const f = t + giro, q = Math.max(0, Math.cos(f)) ** 6;
        ctx.fillStyle = C.flash; ctx.globalAlpha = 0.5 + 0.5 * q;
        ctx.beginPath(); ctx.arc(fx + fr * Math.sin(f), fy - fr * Math.cos(f), 4.5, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.fillStyle = C.mute; ctx.font = '15px "Source Serif 4", Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('las fases', fx, fy - fr - 22);
    }
  }

  function ui() {
    const k = kDe(p), g = grupos(k);
    $('erpv').textContent = p.toFixed(3).replace('.', ',');
    $('erg').textContent = g;
    $('ere').textContent = k;
    $('erum').textContent = (Math.log(n) / n).toFixed(3).replace('.', ',');
    $('ers').textContent = modo === 'sincronizar' ? orden().toFixed(3).replace('.', ',') : '–';
    $('ermsg').textContent = modo === 'sincronizar'
      ? (orden() > 0.995 ? '¡Todas destellan juntas!' : (g > 1 ? 'El grafo no es conexo: cada grupo se sincroniza por su cuenta.' : ''))
      : (g === 1 ? '¡Todas conectadas!' : '');
    $('ersync').disabled = k === 0;
  }

  function parar() { if (anim) cancelAnimationFrame(anim); anim = null; }

  function construir() {
    parar(); modo = 'construir'; th = null;
    const pmax = +$('erp').max * 0.6, T = still ? 1 : 12000, t0 = performance.now();
    const go = now => {
      const s = Math.min(1, (now - t0) / T); p = pmax * (0.5 - 0.5 * Math.cos(Math.PI * s)); $('erp').value = p;
      relajar(kDe(p), 3); ui(); dibujar();
      anim = s < 1 ? requestAnimationFrame(go) : (asentar(), null);
    };
    anim = requestAnimationFrame(go);
  }

  function asentar(cuadros = 90) {
    let c = 0; const go = () => { relajar(kDe(p), 3); dibujar(); if (++c < cuadros && modo === 'construir') anim = requestAnimationFrame(go); else anim = null; };
    anim = requestAnimationFrame(go);
  }

  function sincronizar() {
    parar(); modo = 'sincronizar'; prepararSync();
    const t0 = performance.now(); let last = t0;
    const go = now => {
      const dts = Math.min(0.05, (now - last) / 1000); last = now; tSync += dts;
      if (now - t0 < 20000) for (let i = 0; i < 3; i++) pasoKuramoto(0.02);
      ui(); dibujar(); anim = requestAnimationFrame(go);
    };
    anim = requestAnimationFrame(go);
  }

  $('erbuild').addEventListener('click', construir);
  $('ersync').addEventListener('click', sincronizar);
  $('ernew').addEventListener('click', () => { parar(); nuevo(); });
  $('ern').addEventListener('change', () => { parar(); nuevo(); });
  $('erp').addEventListener('input', () => { parar(); modo = 'construir'; th = null; p = +$('erp').value; relajar(kDe(p), 6); ui(); dibujar(); asentar(60); });
  const ro = new ResizeObserver(dibujar); ro.observe(cv);
  nuevo();
}
