/* Каталог: фильтры, поиск, сортировка. Состояние живёт в адресе страницы. */
(() => {
  const Z = window.Zvonko, $ = (s) => document.querySelector(s);
  const form = $('#filters'), sort = $('#sort'), out = $('#list'), q = new URLSearchParams(location.search);
  let query = (q.get('q') || '').trim();
  const PRICE_MAX = 24000000;

  const check = (name, v, t, n) => `<label class="check"><input type="checkbox" name="${name}" value="${v}"${(q.get(name) || '').split(',').includes(v) ? ' checked' : ''}>${t}<small>${n}</small></label>`;
  const tally = (f) => Z.phones.filter(f).length;
  $('#f-task').innerHTML = Object.entries(Z.tasks).map(([k, t]) => check('task', k, t, tally((p) => p.tags.includes(k)))).join('');
  $('#f-brand').innerHTML = Object.keys(Z.brands).map((b) => check('brand', b, b, tally((p) => p.brand === b))).join('');
  $('#f-os').innerHTML = [...new Set(Z.phones.map(Z.os))].map((o) => check('os', o, o, tally((p) => Z.os(p) === o))).join('');
  form.max.value = +q.get('max') || PRICE_MAX;
  if ([...sort.options].some((o) => o.value === q.get('sort'))) sort.value = q.get('sort');
  const box = form.closest('details'), wide = matchMedia('(min-width: 941px)');
  const fit = () => { box.open = wide.matches; };
  wide.addEventListener('change', fit); fit();

  // «айфон 17», «самсунг ультра», «редми» — ищем и по русским названиям
  const hay = (p) => `${p.name} ${p.brand} ${Z.brands[p.brand]} ${p.chip} ${p.colors.map((c) => c.name).join(' ')}`.toLowerCase();
  const ru = { про: 'pro', ультра: 'ultra', макс: 'max', эйр: 'air', фолд: 'fold', флип: 'flip', плюс: '+', эдж: 'edge', нот: 'note' };
  const found = (p) => query.toLowerCase().split(/\s+/).every((w) => (ru[w] ? p.name.toLowerCase().includes(ru[w]) : hay(p).includes(w)));
  const sorts = { price: (a, b) => a.price - b.price, '-price': (a, b) => b.price - a.price, battery: (a, b) => b.mah - a.mah, light: (a, b) => a.g - b.g };

  const render = () => {
    const f = new FormData(form), max = +f.get('max'), sel = { task: f.getAll('task'), brand: f.getAll('brand'), os: f.getAll('os') };
    let list = Z.phones.filter((p) => p.price <= max && found(p)
      && (!sel.task.length || sel.task.every((t) => p.tags.includes(t)))
      && (!sel.brand.length || sel.brand.includes(p.brand))
      && (!sel.os.length || sel.os.includes(Z.os(p))));
    if (sorts[sort.value]) list = [...list].sort(sorts[sort.value]);

    $('#max-out').textContent = 'до ' + Z.rub(max);
    $('#count').textContent = `${list.length} ${Z.plural(list.length, 'модель', 'модели', 'моделей')}`;
    $('h1').textContent = query ? `Поиск: ${query}` : sel.brand.length === 1 && !sel.task.length ? sel.brand[0] : sel.task.length === 1 && !sel.brand.length ? Z.tasks[sel.task[0]] : 'Каталог';
    out.innerHTML = list.length ? list.map((p) => Z.tile(p, { h: 'h2' })).join('')
      : `<div class="empty"><strong>Ничего не нашлось</strong><p>Снимите часть фильтров или проверьте запрос. Искать можно и по-русски: «айфон», «самсунг ультра».</p><button class="btn" type="button" data-reset>Сбросить всё</button></div>`;

    const u = new URLSearchParams();
    if (query) u.set('q', query);
    for (const k in sel) if (sel[k].length) u.set(k, sel[k].join(','));
    if (max < PRICE_MAX) u.set('max', max);
    if (sort.value) u.set('sort', sort.value);
    const s = u.toString();
    try { history.replaceState(null, '', s ? '?' + s : location.pathname); } catch { /* file:// */ }
  };
  const reset = () => { query = ''; form.querySelectorAll(':checked').forEach((i) => { i.checked = false; }); form.max.value = PRICE_MAX; sort.value = ''; document.querySelectorAll('input[name=q]').forEach((i) => { i.value = ''; }); render(); };
  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => e.preventDefault());
  sort.addEventListener('change', render);
  document.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) reset(); });
  if (query) document.querySelectorAll('input[name=q]').forEach((i) => { i.value = query; });
  render();
})();
