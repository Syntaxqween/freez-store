/* Общий слой: хранилище, шапка, подвал, уведомления.
   Подключается в <head> без defer, чтобы шапка появлялась сразу вместе со страницей. */
(() => {
  const Z = (window.Zvonko = window.Zvonko || {});

  /* ---------- Корзина, избранное, сравнение: хранятся в браузере ---------- */
  const read = (k) => { try { const v = JSON.parse(localStorage.getItem('zvonko:' + k)); return Array.isArray(v) ? v : []; } catch { return []; } };
  const mem = { cart: read('cart'), fav: read('fav'), cmp: read('cmp') };
  const save = (k) => {
    try { localStorage.setItem('zvonko:' + k, JSON.stringify(mem[k])); } catch { /* приватный режим: живём до перезагрузки */ }
    document.dispatchEvent(new CustomEvent('zvonko:change', { detail: k }));
  };
  const same = (a, b) => a.id === b.id && a.color === b.color && a.mem === b.mem;
  const CMP_MAX = 4;

  Z.store = {
    get cart() { return mem.cart; },
    get fav() { return mem.fav; },
    get cmp() { return mem.cmp; },
    count: () => mem.cart.reduce((s, l) => s + l.qty, 0),
    add(line) {
      const hit = mem.cart.find((l) => same(l, line));
      if (hit) hit.qty = Math.min(hit.qty + 1, 9); else mem.cart.push({ ...line, qty: 1 });
      save('cart');
    },
    setQty(i, qty) { if (qty < 1) mem.cart.splice(i, 1); else mem.cart[i].qty = Math.min(qty, 9); save('cart'); },
    clear() { mem.cart = []; save('cart'); },
    has: (k, id) => mem[k].includes(id),
    toggle(k, id) {
      const on = !mem[k].includes(id);
      if (on && k === 'cmp' && mem.cmp.length >= CMP_MAX) return null;
      mem[k] = on ? [...mem[k], id] : mem[k].filter((x) => x !== id);
      save(k);
      return on;
    },
    set(k, ids) { mem[k] = ids; save(k); },
    CMP_MAX,
  };
  addEventListener('storage', (e) => {
    const k = (e.key || '').replace('zvonko:', '');
    if (k in mem) { mem[k] = read(k); document.dispatchEvent(new CustomEvent('zvonko:change', { detail: k })); }
  });

  /* ---------- Иконки ---------- */
  const paths = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    heart: '<path d="M12 20S3.5 15 3.5 8.9A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.5 2.7C20.5 15 12 20 12 20Z"/>',
    cart: '<path d="M5.5 8h13l1 12.5h-15ZM8.5 8a3.5 3.5 0 0 1 7 0"/>',
    scales: '<path d="M6 20V10M12 20V4M18 20v-7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    minus: '<path d="M6 12h12"/>',
    plus: '<path d="M6 12h12M12 6v12"/>',
  };
  Z.icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n]}</svg>`;

  // Знак: золотая монограмма F. Надпись набрана Cormorant Garamond (OFL) и переведена в контуры.
  // id градиента у каждой копии свой: иначе копия в закрытом меню ломает остальные
  let marks = 0;
  const logo = () => { const id = `au${++marks}`; return `<svg class="logo__mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8e7b0"/><stop offset=".45" stop-color="#d4a94f"/><stop offset=".7" stop-color="#f3dc98"/><stop offset="1" stop-color="#a87b2b"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="#14120e"/><rect x="3" y="3" width="34" height="34" rx="8.5" fill="none" stroke="url(#${id})" stroke-width="1"/><path d="M11.2 31Q11.1 31 11.1 30.8Q11.1 30.6 11.2 30.6Q12.4 30.6 13 30.4Q13.6 30.2 13.8 29.7Q14 29.2 14 28.1V11.9Q14 10.8 13.8 10.3Q13.6 9.8 13.1 9.6Q12.5 9.4 11.5 9.4Q11.4 9.4 11.4 9.2Q11.4 9 11.5 9H26.4Q26.7 9 26.7 9.3L26.8 14Q26.8 14.1 26.6 14.1Q26.5 14.1 26.4 14Q25.8 12 24.5 11Q23.1 10 21 10H19.9Q18.8 10 18.4 10.5Q17.9 10.9 17.9 11.9V28Q17.9 29.1 18.1 29.6Q18.4 30.2 19.2 30.4Q20 30.6 21.6 30.6Q21.7 30.6 21.7 30.8Q21.7 31 21.6 31Q20.4 31 19 31Q17.7 30.9 15.8 30.9Q14.5 30.9 13.3 31Q12.1 31 11.2 31ZM24.6 23.5Q24.6 22.1 23.5 21.3Q22.4 20.5 20.4 20.5H16V19.5H20.4Q22.5 19.5 23.5 18.8Q24.6 18 24.6 16.8Q24.6 16.7 24.8 16.7Q25 16.7 25 16.8Q25 18 25 18.6Q25 19.3 25 20Q25 20.9 25 21.7Q25 22.6 25 23.5Q25 23.6 24.8 23.6Q24.6 23.6 24.6 23.5Z" fill="url(#${id})"/><path d="M30 7q.6 3.400 4 4-3.400.6-4 4-.6-3.400-4-4 3.400-.6 4-4Z" fill="url(#${id})"/></svg><svg class="logo__word" viewBox="-1 -1 105 38" aria-hidden="true"><path d="M1.1 21Q1 21 1 20.8Q1 20.6 1.1 20.6Q2.2 20.6 2.7 20.5Q3.2 20.3 3.4 19.8Q3.6 19.3 3.6 18.4V3.6Q3.6 2.7 3.4 2.2Q3.3 1.7 2.8 1.6Q2.3 1.4 1.3 1.4Q1.2 1.4 1.2 1.2Q1.2 1 1.3 1H14.9Q15.2 1 15.2 1.3L15.3 5.5Q15.3 5.6 15.1 5.6Q14.9 5.7 14.9 5.6Q14.4 3.7 13.2 2.8Q11.9 1.9 10 1.9H9Q8 1.9 7.6 2.3Q7.1 2.8 7.1 3.6V18.3Q7.1 19.2 7.4 19.7Q7.6 20.2 8.4 20.4Q9.1 20.6 10.6 20.6Q10.6 20.6 10.6 20.8Q10.6 21 10.6 21Q9.5 21 8.2 21Q6.9 20.9 5.2 20.9Q4.1 20.9 3 21Q1.9 21 1.1 21ZM13.3 14.2Q13.3 12.9 12.3 12.2Q11.3 11.4 9.4 11.4H5.4V10.5H9.4Q11.3 10.5 12.3 9.9Q13.2 9.2 13.2 8.1Q13.2 8 13.4 8Q13.6 8 13.6 8.1Q13.6 9.2 13.6 9.8Q13.6 10.3 13.6 11Q13.6 11.8 13.6 12.6Q13.7 13.3 13.7 14.2Q13.7 14.3 13.5 14.3Q13.3 14.3 13.3 14.2ZM36.1 21Q35.6 21 34.5 19.8Q33.4 18.6 31.9 16.3Q30.4 14.1 28.5 10.9L31.5 10Q34 13.9 35.9 16.2Q37.7 18.5 39.1 19.6Q40.5 20.6 41.8 20.6Q41.8 20.6 41.8 20.8Q41.8 21 41.8 21Q39.5 21 38.1 21Q36.7 21 36.1 21ZM29.2 0.9Q32.1 0.9 33.7 2Q35.3 3 35.3 5Q35.3 6.9 34.2 8.3Q33.2 9.8 31.5 10.6Q29.9 11.4 28.1 11.4Q27.6 11.4 27.2 11.4Q26.7 11.4 26.3 11.3V18.4Q26.3 19.3 26.5 19.8Q26.6 20.3 27.1 20.5Q27.6 20.6 28.6 20.6Q28.6 20.6 28.6 20.8Q28.6 21 28.6 21Q27.7 21 26.7 21Q25.7 20.9 24.5 20.9Q23.3 20.9 22.3 21Q21.2 21 20.4 21Q20.3 21 20.3 20.8Q20.3 20.6 20.4 20.6Q21.4 20.6 21.9 20.5Q22.4 20.3 22.5 19.8Q22.7 19.3 22.7 18.4V3.6Q22.7 2.7 22.6 2.2Q22.4 1.7 21.9 1.6Q21.4 1.4 20.4 1.4Q20.4 1.4 20.4 1.2Q20.4 1 20.4 1Q21.3 1 22.3 1Q23.3 1.1 24.5 1.1Q25.5 1.1 26.8 1Q28.1 0.9 29.2 0.9ZM31.6 6.2Q31.6 4.3 31.3 3.3Q30.9 2.3 30.2 1.9Q29.5 1.6 28.7 1.6Q27.4 1.6 26.8 2.1Q26.3 2.5 26.3 3.7V10.4Q26.8 10.5 27.3 10.5Q27.8 10.6 28.2 10.6Q30 10.6 30.8 9.5Q31.6 8.5 31.6 6.2ZM59.3 21H45.2Q45.1 21 45.1 20.8Q45.1 20.6 45.2 20.6Q46.1 20.6 46.6 20.5Q47.1 20.3 47.3 19.8Q47.4 19.3 47.4 18.4V3.6Q47.4 2.7 47.3 2.2Q47.1 1.7 46.6 1.6Q46.1 1.4 45.2 1.4Q45.1 1.4 45.1 1.2Q45.1 1 45.2 1H58.7Q59 1 59 1.3L59.1 5.5Q59.1 5.6 58.9 5.6Q58.8 5.7 58.7 5.6Q58.2 3.7 57 2.8Q55.8 1.9 53.8 1.9H52.8Q52.2 1.9 51.8 2.1Q51.4 2.3 51.2 2.7Q51 3 51 3.6V18.3Q51 18.9 51.1 19.3Q51.3 19.7 51.6 19.9Q51.9 20.1 52.4 20.1H53.5Q56 20.1 57.5 19.1Q59 18.1 59.7 15.9Q59.7 15.8 59.9 15.9Q60.1 15.9 60.1 16Q60 16.9 59.9 18.2Q59.8 19.4 59.8 20.5Q59.8 21 59.3 21ZM57.5 13.9Q57.5 12.6 56.5 11.8Q55.5 11 53.6 11H49.3V10.2H53.6Q55.5 10.2 56.5 9.5Q57.5 8.8 57.5 7.7Q57.5 7.6 57.6 7.6Q57.8 7.6 57.8 7.7Q57.8 8.8 57.8 9.4Q57.8 10 57.8 10.6Q57.8 11.4 57.8 12.2Q57.9 12.9 57.9 13.9Q57.9 13.9 57.7 13.9Q57.5 13.9 57.5 13.9ZM79.4 21H65.2Q65.1 21 65.1 20.8Q65.1 20.6 65.2 20.6Q66.2 20.6 66.7 20.5Q67.2 20.3 67.3 19.8Q67.5 19.3 67.5 18.4V3.6Q67.5 2.7 67.3 2.2Q67.2 1.7 66.7 1.6Q66.2 1.4 65.2 1.4Q65.1 1.4 65.1 1.2Q65.1 1 65.2 1H78.8Q79.1 1 79.1 1.3L79.2 5.5Q79.2 5.6 79 5.6Q78.8 5.7 78.8 5.6Q78.3 3.7 77.1 2.8Q75.8 1.9 73.9 1.9H72.9Q72.3 1.9 71.8 2.1Q71.4 2.3 71.2 2.7Q71 3 71 3.6V18.3Q71 18.9 71.2 19.3Q71.4 19.7 71.7 19.9Q72 20.1 72.5 20.1H73.6Q76.1 20.1 77.6 19.1Q79.1 18.1 79.8 15.9Q79.8 15.8 80 15.9Q80.2 15.9 80.2 16Q80 16.9 79.9 18.2Q79.8 19.4 79.8 20.5Q79.8 21 79.4 21ZM77.6 13.9Q77.6 12.6 76.6 11.8Q75.6 11 73.7 11H69.3V10.2H73.7Q75.6 10.2 76.6 9.5Q77.5 8.8 77.5 7.7Q77.5 7.6 77.7 7.6Q77.9 7.6 77.9 7.7Q77.9 8.8 77.9 9.4Q77.9 10 77.9 10.6Q77.9 11.4 77.9 12.2Q78 12.9 78 13.9Q78 13.9 77.8 13.9Q77.6 13.9 77.6 13.9ZM85.9 20.6 97.1 1.8Q97.2 1.6 97.2 1.6Q97.2 1.5 97 1.5Q95 1.5 93.5 1.6Q91.9 1.7 90.8 1.9Q89.7 2.2 88.8 2.6Q88 3.1 87.4 3.8Q86.7 4.6 86.2 5.7Q86.1 5.8 86 5.7Q85.8 5.7 85.8 5.6L87.1 0Q87.1 -0 87.3 0Q87.5 0 87.5 0.1Q87.4 0.7 87.7 0.8Q88.1 1 89.3 1Q91.2 1 94 1Q96.8 1 101 1Q101.1 1 101.2 1.2Q101.3 1.3 101.2 1.4L90.1 20.1Q90 20.3 90 20.3Q90 20.4 90.2 20.4Q92.3 20.4 94 20.4Q95.7 20.4 96.7 20.4Q97.9 20.4 99 19.8Q100 19.2 100.8 18.2Q101.6 17.3 101.8 16.1Q101.8 16 102 16Q102.1 16 102.1 16.1L101.7 20.7Q101.7 20.8 101.6 21Q101.5 21.1 101.4 21.1Q99 21 96.4 21Q93.7 21 91.1 21Q88.4 21 86 21Q85.9 21 85.9 20.9Q85.8 20.7 85.9 20.6ZM26.7 28.7Q26.7 29.2 26.9 29.5Q27.2 29.9 27.6 30.1Q27.9 30.4 28.4 30.7Q28.8 31 29.2 31.3Q29.6 31.6 29.9 32Q30.2 32.4 30.2 33Q30.2 33.6 29.8 34.1Q29.5 34.6 28.9 34.9Q28.3 35.1 27.6 35.1Q27.2 35.1 26.8 35.1Q26.4 35 26.1 34.9Q25.8 34.8 25.7 34.7Q25.6 34.6 25.6 34.6Q25.5 34.5 25.5 34.4L25.5 32.5Q25.5 32.5 25.6 32.5Q25.6 32.5 25.6 32.5Q25.8 32.9 26 33.3Q26.3 33.7 26.5 34.1Q26.8 34.4 27.1 34.6Q27.5 34.8 27.9 34.8Q28.2 34.8 28.4 34.7Q28.7 34.7 28.8 34.4Q29 34.1 29 33.7Q29 33.1 28.7 32.7Q28.5 32.3 28.1 32Q27.7 31.7 27.3 31.4Q26.9 31.2 26.5 30.9Q26.1 30.6 25.8 30.2Q25.6 29.8 25.6 29.3Q25.6 28.6 26 28.2Q26.4 27.8 26.9 27.6Q27.5 27.4 28.1 27.4Q28.6 27.4 29 27.4Q29.4 27.5 29.7 27.6Q29.8 27.7 29.8 27.7Q29.9 27.8 29.9 27.9V29.6Q29.9 29.7 29.8 29.7Q29.7 29.7 29.7 29.7Q29.6 29.5 29.5 29.2Q29.4 28.9 29.2 28.5Q29 28.1 28.6 27.9Q28.3 27.6 27.8 27.6Q27.5 27.6 27.3 27.8Q27 27.9 26.9 28.1Q26.7 28.3 26.7 28.7ZM37.5 27.8Q36.7 27.8 36.2 28.3Q35.7 28.7 35.4 29.6Q35.4 29.7 35.3 29.7Q35.3 29.7 35.3 29.6Q35.3 29.5 35.3 29.1Q35.4 28.8 35.4 28.5Q35.4 28.1 35.4 27.8Q35.4 27.5 35.4 27.2Q35.4 27.2 35.5 27.2Q35.6 27.2 35.6 27.2Q35.6 27.4 35.7 27.4Q35.8 27.5 36 27.5Q36.2 27.5 36.3 27.5Q37.3 27.5 38.7 27.5Q39.5 27.5 40 27.5Q40.5 27.5 41 27.5Q41.4 27.5 41.6 27.4Q41.9 27.4 41.9 27.2Q41.9 27.2 42 27.2Q42.1 27.2 42.1 27.2Q42 27.4 42 27.7Q42 28.1 42 28.5Q42 28.8 42 29.1Q42 29.5 42 29.6Q42 29.7 41.9 29.7Q41.8 29.7 41.8 29.6Q41.6 28.7 41.1 28.2Q40.6 27.8 39.9 27.8Q39.7 27.8 39.6 27.8Q39.4 27.9 39.4 28.1Q39.4 28.2 39.4 28.5V34Q39.4 34.4 39.4 34.6Q39.5 34.7 39.7 34.8Q39.9 34.9 40.4 34.9Q40.4 34.9 40.4 34.9Q40.4 35 40.4 35Q40 35 39.6 35Q39.2 35 38.7 35Q38.2 35 37.8 35Q37.4 35 37 35Q37 35 37 34.9Q37 34.9 37 34.9Q37.4 34.9 37.6 34.8Q37.9 34.7 37.9 34.6Q38 34.4 38 34V28.5Q38 28.2 38 28.1Q37.9 27.9 37.8 27.8Q37.7 27.8 37.5 27.8ZM50.9 35.1Q50 35.1 49.3 34.8Q48.6 34.5 48.1 34Q47.6 33.5 47.4 32.8Q47.1 32 47.1 31.3Q47.1 30.3 47.5 29.6Q47.9 28.8 48.5 28.3Q49.1 27.8 49.9 27.6Q50.6 27.4 51.3 27.4Q52.2 27.4 52.9 27.7Q53.6 28 54.1 28.5Q54.6 29.1 54.9 29.8Q55.1 30.5 55.1 31.2Q55.1 32 54.8 32.7Q54.4 33.5 53.9 34Q53.3 34.5 52.5 34.8Q51.8 35.1 50.9 35.1ZM51.3 34.8Q52 34.8 52.5 34.5Q53 34.1 53.3 33.3Q53.6 32.6 53.6 31.5Q53.6 30.4 53.3 29.6Q53 28.7 52.3 28.2Q51.7 27.7 50.8 27.7Q49.8 27.7 49.2 28.5Q48.6 29.3 48.6 30.8Q48.6 31.7 48.8 32.4Q49 33.2 49.4 33.7Q49.7 34.3 50.2 34.5Q50.7 34.8 51.3 34.8ZM66.1 35Q65.9 35 65.5 34.5Q65.1 34.1 64.5 33.2Q64 32.4 63.2 31.2L64.4 30.9Q65.3 32.3 66 33.2Q66.7 34.1 67.2 34.5Q67.7 34.9 68.2 34.9Q68.2 34.9 68.2 34.9Q68.2 35 68.2 35Q67.4 35 66.8 35Q66.3 35 66.1 35ZM63.5 27.5Q64.6 27.5 65.2 27.9Q65.8 28.3 65.8 29Q65.8 29.7 65.4 30.2Q65 30.8 64.4 31.1Q63.8 31.4 63.1 31.4Q62.9 31.4 62.7 31.4Q62.6 31.4 62.4 31.4V34Q62.4 34.4 62.5 34.6Q62.5 34.7 62.7 34.8Q62.9 34.9 63.3 34.9Q63.3 34.9 63.3 34.9Q63.3 35 63.3 35Q62.9 35 62.6 35Q62.2 35 61.7 35Q61.3 35 60.9 35Q60.5 35 60.2 35Q60.2 35 60.2 34.9Q60.2 34.9 60.2 34.9Q60.6 34.9 60.8 34.8Q60.9 34.7 61 34.6Q61.1 34.4 61.1 34V28.5Q61.1 28.1 61 27.9Q60.9 27.8 60.8 27.7Q60.6 27.6 60.2 27.6Q60.2 27.6 60.2 27.6Q60.2 27.5 60.2 27.5Q60.5 27.5 60.9 27.5Q61.3 27.5 61.7 27.5Q62.1 27.5 62.6 27.5Q63.1 27.5 63.5 27.5ZM64.4 29.4Q64.4 28.7 64.3 28.4Q64.1 28 63.9 27.9Q63.6 27.7 63.3 27.7Q62.8 27.7 62.6 27.9Q62.4 28.1 62.4 28.5V31Q62.6 31.1 62.8 31.1Q63 31.1 63.1 31.1Q63.8 31.1 64.1 30.7Q64.4 30.3 64.4 29.4ZM77.9 35H72.6Q72.5 35 72.5 34.9Q72.5 34.9 72.6 34.9Q72.9 34.9 73.1 34.8Q73.3 34.7 73.4 34.6Q73.4 34.4 73.4 34V28.5Q73.4 28.1 73.4 27.9Q73.3 27.8 73.1 27.7Q72.9 27.6 72.6 27.6Q72.5 27.6 72.5 27.6Q72.5 27.5 72.6 27.5H77.7Q77.8 27.5 77.8 27.6L77.8 29.2Q77.8 29.2 77.7 29.2Q77.7 29.3 77.7 29.2Q77.5 28.5 77 28.2Q76.6 27.8 75.8 27.8H75.5Q75.2 27.8 75.1 27.9Q74.9 28 74.8 28.1Q74.8 28.3 74.8 28.5V34Q74.8 34.2 74.8 34.4Q74.9 34.5 75 34.6Q75.1 34.7 75.3 34.7H75.7Q76.6 34.7 77.2 34.3Q77.8 33.9 78 33.1Q78 33.1 78.1 33.1Q78.2 33.1 78.2 33.1Q78.1 33.5 78.1 33.9Q78.1 34.4 78.1 34.8Q78.1 35 77.9 35ZM77.2 32.3Q77.2 31.8 76.8 31.6Q76.5 31.3 75.7 31.3H74.1V30.9H75.8Q76.5 30.9 76.8 30.7Q77.2 30.4 77.2 30Q77.2 30 77.3 30Q77.3 30 77.3 30Q77.3 30.4 77.3 30.6Q77.3 30.9 77.3 31.1Q77.3 31.4 77.3 31.7Q77.4 32 77.4 32.3Q77.4 32.3 77.3 32.3Q77.2 32.3 77.2 32.3Z" fill="currentColor"/></svg>`; };

  const nav = [
    ['catalog.html', 'Каталог'],
    ['catalog.html?task=fold', 'Складные'],
    ['catalog.html?max=7500000', 'До 7,5 млн сум'],
    ['compare.html', 'Сравнение'],
    ['help.html', 'Доставка и гарантия'],
  ];
  const page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  const here = (href) => {
    const [f, q] = href.split('?');
    if (f.replace('.html', '') !== page) return '';
    const s = decodeURIComponent(location.search.slice(1));
    return (q ? s === q : !nav.some(([h]) => h.split('?')[1] && h.split('?')[1] === s)) ? ' aria-current="page"' : '';
  };
  const links = () => nav.map(([h, t]) => `<a href="${h}"${here(h)}>${t}</a>`).join('');
  const search = (id) => `<form class="search" role="search" action="catalog.html" method="get">
      <label class="sr" for="${id}">Поиск по каталогу</label>${Z.icon('search')}
      <input id="${id}" name="q" type="search" placeholder="Найти телефон" autocomplete="off" enterkeyhint="search"></form>`;
  const tool = (href, icon, label, count, cls = '') =>
    `<a class="tool ${cls}" href="${href}" aria-label="${label}" title="${label}">${Z.icon(icon)}${count ? `<b data-count="${count}" hidden></b>` : ''}</a>`;

  // Вошедшему вместо «Войти» показываем имя и выход. Без сервера шапка остаётся как была
  async function showUser(root) {
    let user;
    try { user = (await (await fetch('/api/auth/me')).json()).user; } catch { return; }
    if (!user) return;
    const out = async () => {
      try { if (!(await fetch('/api/auth/logout', { method: 'POST' })).ok) throw new Error(); location.reload(); }
      catch { Z.toast('Не получилось выйти. Попробуйте ещё раз.'); }
    };
    const button = (cls, text) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.addEventListener('click', out); return b; };
    const login = root.querySelector('.bar__login');
    const exit = button('btn btn--small btn--ghost bar__login', 'Выйти');
    exit.title = user.email;
    const name = document.createElement('span');
    name.className = 'bar__user';
    name.textContent = user.name;
    login.replaceWith(name, exit);
    const hello = document.createElement('p');
    hello.textContent = user.name;
    root.querySelector('.menu__auth').replaceChildren(hello, button('btn btn--ghost', 'Выйти'));
  }

  customElements.define('site-header', class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<a class="skip" href="#main">К содержанию</a>
        <header class="bar">
          <a class="logo" href="index.html" aria-label="Freez Store, на главную">${logo()}</a>
          <nav class="bar__nav" aria-label="Разделы">${links()}</nav>
          ${search('q-top')}
          <div class="bar__tools">
            ${tool('compare.html', 'scales', 'Сравнение', 'cmp', 'tool--wide')}
            ${tool('favorites.html', 'heart', 'Избранное', 'fav', 'tool--wide')}
            ${tool('cart.html', 'cart', 'Корзина', 'cart')}
            <a class="btn btn--small bar__login" href="login.html">Войти</a>
            <button class="tool bar__burger" type="button" aria-label="Открыть меню" aria-expanded="false">${Z.icon('menu')}</button>
          </div>
        </header>
        <dialog class="menu" aria-label="Меню">
          <div class="menu__top"><a class="logo" href="index.html">${logo()}</a><button class="tool" type="button" data-close aria-label="Закрыть меню">${Z.icon('close')}</button></div>
          ${search('q-menu')}
          <nav class="menu__nav" aria-label="Разделы">${links()}<a href="favorites.html">Избранное</a></nav>
          <div class="menu__auth"><a class="btn" href="login.html">Войти</a><a class="btn btn--ghost" href="register.html">Регистрация</a></div>
        </dialog>`;
      const dlg = this.querySelector('dialog'), burger = this.querySelector('.bar__burger');
      burger.addEventListener('click', () => { dlg.showModal(); burger.setAttribute('aria-expanded', 'true'); });
      dlg.addEventListener('close', () => burger.setAttribute('aria-expanded', 'false'));
      dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
      const sync = () => {
        const n = { cart: Z.store.count(), fav: mem.fav.length, cmp: mem.cmp.length };
        this.querySelectorAll('[data-count]').forEach((b) => { const v = n[b.dataset.count]; b.textContent = v; b.hidden = !v; });
      };
      document.addEventListener('zvonko:change', sync);
      sync();
      showUser(this);
    }
  });

  customElements.define('site-footer', class extends HTMLElement {
    connectedCallback() {
      const col = (t, items) => `<nav aria-label="${t}"><h2>${t}</h2><ul>${items.map(([h, x]) => `<li><a href="${h}">${x}</a></li>`).join('')}</ul></nav>`;
      this.innerHTML = `<footer class="foot"><div class="wrap foot__in">
        <div class="foot__brand"><a class="logo" href="index.html" aria-label="Freez Store, на главную">${logo()}</a><p>Магазин телефонов. Цены и характеристики на сайте показаны для примера.</p></div>
        ${col('Телефоны', [['catalog.html', 'Весь каталог'], ['catalog.html?task=photo', 'Для фото'], ['catalog.html?task=game', 'Для игр'], ['catalog.html?task=fold', 'Складные'], ['catalog.html?task=simple', 'Кнопочные']])}
        ${col('Покупателям', [['help.html#delivery', 'Доставка'], ['help.html#payment', 'Оплата'], ['help.html#warranty', 'Гарантия'], ['help.html#return', 'Возврат'], ['help.html#tradein', 'Обмен старого'], ['help.html#repair', 'Ремонт']])}
        ${col('Аккаунт', [['login.html', 'Вход'], ['register.html', 'Регистрация'], ['cart.html', 'Корзина'], ['favorites.html', 'Избранное'], ['compare.html', 'Сравнение']])}
      </div></footer>`;
    }
  });

  /* ---------- Уведомление ---------- */
  let timer;
  Z.toast = (text, href, link) => {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.innerHTML = `<span>${text}</span>${href ? `<a href="${href}">${link}</a>` : ''}`;
    requestAnimationFrame(() => el.classList.add('is-on'));
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove('is-on'), 3600);
  };

  // Если сайт открыт не на Netlify, Image CDN недоступен: берём исходный файл
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && img.dataset.src) { img.removeAttribute('srcset'); img.src = img.dataset.src; delete img.dataset.src; }
  }, true);
})();
