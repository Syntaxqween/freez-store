/* Корзина, избранное и сравнение: страницы, которые читают данные из браузера. */
(() => {
  const Z = window.Zvonko, $ = (s) => document.querySelector(s);
  const empty = (t, p) => `<div class="empty"><strong>${t}</strong><p>${p}</p><a class="btn" href="catalog.html">Открыть каталог</a></div>`;
  const on = (k, fn) => { document.addEventListener('zvonko:change', (e) => { if (e.detail === k) fn(); }); fn(); };

  /* Корзина */
  const cart = $('#cart');
  if (cart) {
    const lines = () => Z.store.cart.map((l, i) => ({ l, i, p: Z.byId(l.id) })).filter((x) => x.p && x.p.colors[x.l.color] && x.p.mem[x.l.mem]);
    on('cart', () => {
      const list = lines(), n = list.reduce((s, x) => s + x.l.qty, 0);
      if (!list.length) { cart.className = ''; cart.innerHTML = empty('Корзина пуста', 'Добавьте телефон из каталога. Корзина сохранится в этом браузере.'); return; }
      const sum = list.reduce((s, { l, p }) => s + (p.price + p.mem[l.mem].add) * l.qty, 0);
      const save = list.reduce((s, { l, p }) => s + (p.old ? p.old - p.price : 0) * l.qty, 0);
      cart.className = 'cart';
      cart.innerHTML = `<div>${list.map(({ l, i, p }) => { const c = p.colors[l.color], m = p.mem[l.mem]; return `<article class="line" data-i="${i}" style="--c:${c.hex}">
          <div class="line__art">${Z.art(p, c.hex)}</div>
          <div><h2><a href="${Z.link(p, l.color)}">${p.name}</a></h2><p>${c.name}, ${m.label}</p><button class="textbtn" type="button" data-q="0">Удалить</button></div>
          <div class="line__end"><span class="price">${Z.rub((p.price + m.add) * l.qty)}</span>
            <div class="qty"><button type="button" data-q="${l.qty - 1}" aria-label="Меньше"${l.qty < 2 ? ' disabled' : ''}>${Z.icon('minus')}</button><output aria-label="Количество">${l.qty}</output><button type="button" data-q="${l.qty + 1}" aria-label="Больше"${l.qty > 8 ? ' disabled' : ''}>${Z.icon('plus')}</button></div></div>
        </article>`; }).join('')}</div>
        <aside class="total" aria-label="Итог"><dl><div><dt>${n} ${Z.plural(n, 'товар', 'товара', 'товаров')}</dt><dd>${Z.rub(sum + save)}</dd></div>${save ? `<div><dt>Скидка</dt><dd>−${Z.rub(save)}</dd></div>` : ''}<div><dt>Итого</dt><dd class="price">${Z.rub(sum)}</dd></div></dl>
          <button class="btn" type="button" id="checkout">Оформить заказ</button><p class="note" id="checkout-note" role="status" hidden>Приём заказов ещё не открыт. Корзина сохранена в этом браузере и дождётся вас.</p></aside>`;
    });
    cart.addEventListener('click', (e) => {
      const b = e.target.closest('[data-q]');
      if (b) Z.store.setQty(+b.closest('[data-i]').dataset.i, +b.dataset.q);
      if (e.target.closest('#checkout')) $('#checkout-note').hidden = false;
    });
  }

  /* Избранное */
  const fav = $('#fav');
  if (fav) on('fav', () => {
    const list = Z.store.fav.map(Z.byId).filter(Boolean);
    fav.innerHTML = list.length ? list.map((p) => Z.tile(p, { h: 'h2' })).join('') : empty('Пока ничего не отложено', 'Нажмите на сердечко у телефона, и он появится здесь.');
  });

  /* Сравнение */
  const cmp = $('#cmp');
  if (cmp) {
    const ids = (new URLSearchParams(location.search).get('ids') || '').split(',').filter(Z.byId).slice(0, Z.store.CMP_MAX);
    if (ids.length) { Z.store.set('cmp', ids); try { history.replaceState(null, '', location.pathname); } catch { /* file:// */ } }
    const add = $('#cmp-add');
    on('cmp', () => {
      const list = Z.store.cmp.map(Z.byId).filter(Boolean), full = list.length >= Z.store.CMP_MAX;
      add.innerHTML = `<option value="">${full ? 'Уже 4 телефона' : 'Выберите телефон'}</option>` + Z.phones.filter((p) => !list.includes(p)).map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
      add.disabled = full;
      if (!list.length) { cmp.className = ''; cmp.innerHTML = `<div class="empty"><strong>Сравнивать пока нечего</strong><p>Выберите телефоны в списке выше или нажмите на столбики у карточки в каталоге.</p></div>`; return; }
      cmp.className = 'table-wrap';
      cmp.tabIndex = 0;
      const rows = [{ label: 'Цена от', get: (p) => p.price, fmt: Z.rub, best: 'min' }, ...Z.specs];
      cmp.innerHTML = `<table class="cmp"><thead><tr><td></td>${list.map((p) => `<th scope="col"><div class="cmp__art" style="--c:${p.colors[0].hex}">${Z.art(p, p.colors[0].hex)}</div><a href="${Z.link(p)}">${p.name}</a><br><button class="textbtn" type="button" data-drop="${p.id}" aria-label="Убрать ${p.name}">Убрать</button></th>`).join('')}</tr></thead>
        <tbody>${rows.map((s) => {
          const v = list.map(s.get).filter((x) => x != null), top = s.best && new Set(v).size > 1 ? Math[s.best](...v) : null;
          return `<tr><th scope="row">${s.label}</th>${list.map((p) => { const t = Z.specText(s, p); return `<td>${top !== null && s.get(p) === top ? `<mark>${t}</mark>` : t}</td>`; }).join('')}</tr>`;
        }).join('')}</tbody></table>`;
    });
    add.addEventListener('change', () => { if (add.value) Z.store.toggle('cmp', add.value); });
    cmp.addEventListener('click', (e) => { const b = e.target.closest('[data-drop]'); if (b) Z.store.toggle('cmp', b.dataset.drop); });
  }
})();
