/* Главная: марки, стартовая подборка, подбор, полка до 50 000, сравнение двух. */
(() => {
  const Z = window.Zvonko, $ = (s) => document.querySelector(s);

  $('#brands').innerHTML = Object.keys(Z.brands).map((b) => {
    const n = Z.phones.filter((p) => p.brand === b).length;
    return `<li><a href="catalog.html?brand=${b}">${b}<sup><span class="sr">, моделей: </span>${n}</sup></a></li>`;
  }).join('');

  $('#start').innerHTML = ['iphone-17-pro', 'galaxy-s25-ultra', 'pixel-10-pro', 'poco-x7-pro', 'nothing-phone-3'].map((id, i) => Z.tile(Z.byId(id), { big: !i })).join('');

  const flip = Z.byId('galaxy-z-flip7'), fold = Z.byId('galaxy-z-fold7');
  $('#folds').innerHTML = [fold, flip].map((p) => `<a href="${Z.link(p)}">${Z.art(p, p.colors[0].hex)}<strong>${p.name}</strong><small>${Z.rub(p.price)}</small></a>`).join('');

  $('#budget').innerHTML = Z.phones.filter((p) => p.price <= 7500000 && p.shape !== 'keys').sort((a, b) => a.price - b.price).map((p) => Z.tile(p)).join('');

  /* Подбор */
  const form = $('#pick'), out = $('#pick-out');
  $('#pick-tasks').innerHTML = Object.entries(Z.tasks).map(([k, t], i) => `<label class="chip"><input type="radio" name="task" value="${k}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('');
  const score = { photo: (p) => p.mp * 0.2 + p.price / 147600, game: (p) => p.hz + p.ram * 4, battery: (p) => p.mah / 10, compact: (p) => 400 - p.g, fold: (p) => p.price / 1000, simple: (p) => p.price / 1000 };
  const pick = () => {
    const f = new FormData(form), max = +f.get('max'), task = f.get('task'), os = f.get('os');
    $('#pick-max').textContent = 'до ' + Z.rub(max);
    const list = Z.phones.filter((p) => p.price <= max && p.tags.includes(task) && (!os || Z.os(p) === os || (os === 'Android' && Z.os(p) !== 'iOS'))).sort((a, b) => score[task](b) - score[task](a));
    out.innerHTML = list.length
      ? list.slice(0, 3).map((p) => Z.tile(p)).join('')
      : `<div class="empty"><strong>За эти деньги такого нет</strong><p>Поднимите бюджет или выберите другую систему.</p></div>`;
    $('#pick-status').textContent = list.length ? `Подходит ${list.length} ${Z.plural(list.length, 'модель', 'модели', 'моделей')}` : 'Ничего не подошло';
  };
  form.addEventListener('input', pick);
  form.addEventListener('submit', (e) => e.preventDefault());
  pick();

  /* Дуэль */
  const a = Z.byId('iphone-17-pro-max'), b = Z.byId('galaxy-s25-ultra');
  const phone = (p) => `<div class="duel__phone" style="--c:${p.colors[0].hex}">${Z.art(p, p.colors[0].hex, 'back')}</div>`;
  $('#duel').innerHTML = phone(a) + `<div class="duel__mid"><p class="duel__names"><span>${a.name}</span><span>${b.name}</span></p><dl>` +
    [...Z.specs.filter((s) => s.best), { label: 'Цена от', get: (p) => p.price, fmt: Z.rub, best: 'min' }].map((s) => {
      const x = s.get(a), y = s.get(b), win = x === y ? 0 : (x > y) === (s.best === 'max') ? 1 : 2;
      return `<div class="duel__row"><dt>${s.label}</dt><dd${win === 1 ? ' class="is-best"' : ''}>${Z.specText(s, a)}</dd><dd${win === 2 ? ' class="is-best"' : ''}>${Z.specText(s, b)}</dd></div>`;
    }).join('') + `</dl><a class="btn" href="compare.html?ids=${a.id},${b.id}">Сравнить целиком</a></div>` + phone(b);
})();
