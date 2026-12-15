// Galería: lee galeria/galeria.json y arma la grilla y el visor.
{
  const G = [
    {id: 'simulaciones', t: 'Algunos modelos de la materia', d: 'Generadas con simulaciones; el código está en galeria/codigo/generar_galeria.py.'},
    {id: 'sincronizacion', t: 'Sincronización en grafos geométricos aleatorios', d: ''},
    {id: 'paper', t: 'Deformación armónica de triangulaciones de Delaunay aleatorias', d: ''},
    {id: 'holroyd', t: 'Misceláneas', d: ''}
  ];
  const $ = id => document.getElementById(id);
  const lb = $('lb');
  let items = [], cur = 0;
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach(k => e.append(k)); return e; };

  function show(i) {
    cur = (i + items.length) % items.length;
    const x = items[cur];
    $('lbimg').src = x.grande; $('lbimg').alt = x.titulo;
    $('lbt').textContent = x.titulo;
    $('lbd').textContent = x.descripcion || '';
    $('lbr').textContent = x.referencia || '';
    if (!lb.open) lb.showModal();
  }

  Promise.resolve(window.GALERIA || []).then(data => {
    const box = $('grupos'); box.textContent = '';
    for (const g of G) {
      const its = data.filter(x => x.grupo === g.id);
      if (!its.length) continue;
      const grid = el('div', {className: 'gal'});
      for (const x of its) {
        const i = items.push(x) - 1;
        const b = el('button', {type: 'button'}, [el('img', {src: x.mini, alt: x.titulo, loading: 'lazy'}), el('span', {textContent: x.titulo})]);
        b.addEventListener('click', () => show(i));
        grid.append(b);
      }
      box.append(el('section', {}, [el('h2', {textContent: g.t}), ...(g.d ? [el('p', {className: 'intro', textContent: g.d})] : []), grid]));
    }
  }).catch(() => { $('grupos').textContent = 'No se pudo cargar la galería.'; });

  $('prev').addEventListener('click', () => show(cur - 1));
  $('next').addEventListener('click', () => show(cur + 1));
  $('cerrar').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  document.addEventListener('keydown', e => {
    if (!lb.open) return;
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}
