/* Страница телефона */
(() => {
  const Z = window.Zvonko, $ = (s) => document.querySelector(s), main = $('#main');
  const q = new URLSearchParams(location.search), p = Z.byId(q.get('id'));
  if (!p) {
    main.innerHTML = `<div class="wrap page"><div class="empty"><strong>Такого телефона нет</strong><p>Возможно, ссылка устарела. Все модели собраны в каталоге.</p><a class="btn" href="catalog.html">Открыть каталог</a></div></div>`;
    return;
  }
  const st = { color: Math.min(Math.max(+q.get('color') || 0, 0), p.colors.length - 1), mem: 0, view: 'pair' };
  document.title = `${p.name}: цена и характеристики | Freez Store`;

  const radio = (name, v, on, text) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${on ? ' checked' : ''}><span>${text}</span></label>`;
  main.innerHTML = `<section class="item" data-id="${p.id}"><div class="wrap item__in">
      <div class="item__stage"><div class="item__art"></div>
        <div class="item__views" role="group" aria-label="Вид">${[['pair', 'Вместе'], ['back', 'Сзади'], ['front', 'Спереди']].map(([v, t], i) => radio('view', v, !i, t)).join('')}</div></div>
      <div><nav class="crumbs" aria-label="Путь"><a href="catalog.html">Каталог</a> / <a href="catalog.html?brand=${p.brand}">${p.brand}</a></nav>
        <h1>${p.name}</h1><p class="item__note">${p.note}</p>
        <fieldset><legend>Цвет: <span id="color-name"></span></legend><div class="swatches">${p.colors.map((c, i) => `<button type="button" data-color="${i}" aria-label="${c.name}" title="${c.name}" style="--s:${c.hex}"></button>`).join('')}</div></fieldset>
        <fieldset><legend>Память</legend><div class="chips">${p.mem.map((m, i) => radio('mem', i, !i, m.label)).join('')}</div></fieldset>
        <p class="item__price" aria-live="polite"></p>
        <div class="item__buy"><button class="btn" type="button" id="buy">В корзину</button>${Z.toggles(p.id)}</div>
      </div></div></section>
    <section class="sec wrap"><div class="spec"><h2>Характеристики</h2><dl>${Z.specs.map((s) => `<div><dt>${s.label}</dt><dd>${Z.specText(s, p)}</dd></div>`).join('')}</dl></div></section>
    <section class="sec wrap"><div class="sec__head"><h2>Рядом по цене</h2><a class="btn btn--ghost" href="catalog.html">Весь каталог</a></div><div class="grid" id="near"></div></section>`;

  const root = $('.item');
  const draw = () => {
    const c = p.colors[st.color];
    root.style.setProperty('--c', c.hex);
    $('.item__art').innerHTML = Z.art(p, c.hex, st.view, `${p.name}, ${c.name.toLowerCase()}`);
    $('#color-name').textContent = c.name.toLowerCase();
    $('.item__price').innerHTML = Z.price(p, p.mem[st.mem].add);
    root.querySelectorAll('[data-color]').forEach((b, i) => b.setAttribute('aria-pressed', i === st.color));
  };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-color]');
    if (b) { st.color = +b.dataset.color; draw(); try { history.replaceState(null, '', Z.link(p, st.color)); } catch { /* file:// */ } }
  });
  root.addEventListener('change', (e) => { if (e.target.name === 'view') st.view = e.target.value; if (e.target.name === 'mem') st.mem = +e.target.value; draw(); });
  $('#buy').addEventListener('click', () => { Z.store.add({ id: p.id, color: st.color, mem: st.mem }); Z.toast(`${p.name} в корзине`, 'cart.html', 'Оформить'); });
  draw();

  $('#near').innerHTML = Z.phones.filter((x) => x !== p).sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price)).slice(0, 4).map((x) => Z.tile(x)).join('');
})();
