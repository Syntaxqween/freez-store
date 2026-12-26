/* Карточка товара и все действия с ней (цвет, корзина, избранное, сравнение). */
(() => {
  const Z = window.Zvonko;
  const facts = (p) => [Z.num(p.screen) + '″', p.mp && Z.num(p.mp) + ' Мп', p.mah.toLocaleString('ru-RU') + ' мА·ч'].filter(Boolean).join(', ');
  Z.link = (p, color = 0) => `product.html?id=${p.id}${color ? '&color=' + color : ''}`;
  Z.price = (p, add = 0) => `<span class="price">${Z.rub(p.price + add)}</span>${p.old ? ` <s class="price-old">${Z.rub(p.old + add)}</s>` : ''}`;

  const toggleBtn = (k, id, icon, off, on) => {
    const act = Z.store.has(k, id);
    return `<button class="round" type="button" data-toggle="${k}" data-off="${off}" data-on="${on}" aria-pressed="${act}" aria-label="${act ? on : off}" title="${act ? on : off}">${Z.icon(icon)}</button>`;
  };
  Z.toggles = (id) => toggleBtn('fav', id, 'heart', 'В избранное', 'Убрать из избранного') + toggleBtn('cmp', id, 'scales', 'Сравнить', 'Убрать из сравнения');

  Z.tile = (p, { big = false, h = 'h3' } = {}) => `<article class="tile${big ? ' tile--big' : ''}" data-id="${p.id}" data-color="0" style="--c:${p.colors[0].hex}">
    <div class="tile__stage">${p.badge ? `<span class="badge">${p.badge}</span>` : ''}<div class="tile__art">${Z.art(p, p.colors[0].hex)}</div><div class="tile__acts">${Z.toggles(p.id)}</div></div>
    <div class="tile__body">
      <${h} class="tile__name"><a href="${Z.link(p)}">${p.name}</a></${h}>
      <p class="tile__facts">${facts(p)}</p>${big ? `<p class="tile__note">${p.note}</p>` : ''}
      <div class="swatches" role="group" aria-label="Цвет ${p.name}">${p.colors.map((c, i) => `<button type="button" data-swatch="${i}" aria-pressed="${!i}" aria-label="${c.name}" title="${c.name}" style="--s:${c.hex}"></button>`).join('')}</div>
      <div class="tile__buy"><p>${Z.price(p)}</p><button class="btn btn--small" type="button" data-add>В корзину</button></div>
    </div></article>`;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-swatch],[data-add],[data-toggle]');
    const host = btn && btn.closest('[data-id]');
    if (!host) return;
    const p = Z.byId(host.dataset.id);

    if (btn.dataset.toggle) {
      const k = btn.dataset.toggle, on = Z.store.toggle(k, p.id);
      if (on === null) return Z.toast(`В сравнении уже ${Z.store.CMP_MAX} телефона`, 'compare.html', 'Открыть');
      if (on) Z.toast(k === 'fav' ? `${p.name} в избранном` : `${p.name} в сравнении`, k === 'fav' ? 'favorites.html' : 'compare.html', 'Открыть');
      return;
    }
    if (!host.classList.contains('tile')) return; // страница товара обрабатывает остальное сама
    if (btn.dataset.swatch) {
      const i = +btn.dataset.swatch;
      host.dataset.color = i;
      host.style.setProperty('--c', p.colors[i].hex);
      host.querySelector('.tile__art').innerHTML = Z.art(p, p.colors[i].hex);
      host.querySelector('.tile__name a').href = Z.link(p, i);
      host.querySelectorAll('[data-swatch]').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    } else {
      Z.store.add({ id: p.id, color: +host.dataset.color, mem: 0 });
      Z.toast(`${p.name} в корзине`, 'cart.html', 'Оформить');
    }
  });

  document.addEventListener('zvonko:change', () => {
    document.querySelectorAll('[data-toggle]').forEach((b) => {
      const on = Z.store.has(b.dataset.toggle, b.closest('[data-id]').dataset.id), t = on ? b.dataset.on : b.dataset.off;
      b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', t); b.title = t;
    });
  });
})();
