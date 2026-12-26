/* Рисует телефон в SVG: спинка, экран или пара. Цвет корпуса — любой hex. */
(() => {
  const Z = (window.Zvonko = window.Zvonko || {});
  let uid = 0;

  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => {
    const A = rgb(a), B = rgb(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  Z.mix = mix;

  const W = 210, H = 440;

  const lens = (x, y, r) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ring)"/>
     <circle cx="${x}" cy="${y}" r="${r * 0.86}" fill="#0d1013"/>
     <circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="url(#glass)"/>
     <circle cx="${x}" cy="${y}" r="${r * 0.26}" fill="#06080a"/>
     <ellipse cx="${x - r * 0.28}" cy="${y - r * 0.32}" rx="${r * 0.2}" ry="${r * 0.12}" fill="#fff" opacity=".55" transform="rotate(-38 ${x - r * 0.28} ${y - r * 0.32})"/>`;
  const flash = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff3d6"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="#ffdf9a"/>`;
  const plate = (x, y, w, h, r, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#isl)" stroke="url(#islEdge)" stroke-width="1.5" opacity="${o}"/>`;

  const cams = {
    plateau: () => plate(9, 12, 192, 98, 34) + lens(44, 40, 21) + lens(44, 84, 21) + lens(89, 62, 21) + flash(176, 38, 7) + `<circle cx="176" cy="84" r="6" fill="#16181b"/>`,
    plateau1: () => plate(9, 14, 192, 58, 29) + lens(42, 43, 22) + flash(174, 43, 7),
    pill2: () => plate(16, 16, 54, 108, 27) + lens(43, 44, 21) + lens(43, 95, 21) + flash(88, 70, 6),
    pill3: () => plate(16, 16, 48, 132, 24) + lens(40, 40, 18) + lens(40, 82, 18) + lens(40, 124, 15) + flash(80, 40, 5),
    pillH: () => plate(20, 22, 100, 48, 24, 0.55) + lens(46, 46, 18) + lens(92, 46, 18) + flash(140, 46, 6),
    single: () => lens(42, 44, 23) + flash(80, 44, 6),
    ultra: () => lens(40, 42, 21) + lens(40, 94, 21) + lens(40, 146, 21) + lens(84, 58, 12) + lens(84, 114, 14) + flash(84, 86, 5),
    stack3: () => lens(38, 40, 20) + lens(38, 88, 20) + lens(38, 136, 20) + flash(74, 40, 5),
    stack2: () => plate(15, 16, 48, 100, 24) + lens(39, 41, 20) + lens(39, 91, 20) + flash(80, 66, 5),
    circle: () => `<circle cx="105" cy="92" r="76" fill="url(#ring)"/><circle cx="105" cy="92" r="70" fill="#15181b"/>` + lens(105, 60, 24) + lens(71, 98, 20) + lens(139, 98, 20) + lens(105, 130, 17) + flash(152, 64, 5),
    square: () => plate(14, 14, 104, 104, 26) + lens(42, 42, 21) + lens(90, 42, 21) + lens(42, 90, 21) + flash(90, 90, 8),
    squircle: () => plate(45, 22, 120, 116, 48) + lens(80, 56, 20) + lens(130, 56, 20) + lens(80, 104, 20) + flash(130, 104, 8),
    round: () => plate(14, 14, 104, 104, 52) + lens(66, 42, 19) + lens(44, 82, 18) + lens(88, 82, 18),
    visor: () => plate(12, 62, 186, 56, 28) + `<rect x="20" y="69" width="136" height="42" rx="21" fill="#121518"/>` + lens(43, 90, 17) + lens(86, 90, 17) + lens(130, 90, 15) + flash(177, 90, 7),
    triangle: () => `<path d="M105 18c12 0 20 6 26 16l42 70c12 21-1 42-25 42H62c-24 0-37-21-25-42l42-70c6-10 14-16 26-16Z" fill="url(#isl)" stroke="url(#islEdge)" stroke-width="2"/>` + lens(105, 56, 21) + lens(70, 114, 18) + lens(140, 114, 23) + flash(105, 98, 5),
    strip: () => plate(20, 28, 42, 142, 21) + lens(41, 52, 16) + lens(41, 98, 16) + lens(41, 144, 16) + flash(41, 188, 5),
    nothing: () => `<g fill="none" stroke="#000" stroke-opacity=".16" stroke-width="2"><path d="M22 176h166M105 176v232M22 300h83"/><circle cx="105" cy="282" r="58"/><rect x="22" y="190" width="58" height="84" rx="10"/><rect x="130" y="352" width="58" height="52" rx="10"/></g>
      <circle cx="164" cy="48" r="25" fill="#16181b"/><g fill="#eef0ea">${[[-10, 0], [-5, -8], [-5, 0], [-5, 8], [0, -12], [0, 0], [0, 12], [5, -8], [5, 8], [10, 0]].map(([x, y]) => `<circle cx="${164 + x}" cy="${48 + y}" r="2"/>`).join('')}</g>
      <circle cx="184" cy="232" r="5" fill="#d8402f"/>` + lens(46, 48, 21) + lens(46, 102, 21) + lens(100, 48, 21) + flash(98, 100, 6),
    nokia: (p) => (p.mp ? lens(105, 64, 15) + flash(140, 64, 5) : '') + `<g fill="#000" opacity=".28">${[0, 1, 2, 3, 4].map((i) => `<rect x="${79 + i * 12}" y="368" width="5" height="16" rx="2.5"/>`).join('')}</g>`,
  };

  // id в <defs> должны быть уникальны на странице
  const scope = (svg, k) => svg.replace(/id="(\w+)"/g, `id="$1-${k}"`).replace(/url\(#(\w+)\)/g, `url(#$1-${k})`);

  const defs = (hex) => {
    const lum = rgb(hex).reduce((s, v) => s + v, 0) / 765;
    const edge = mix(hex, '#ffffff', 0.45), deep = mix(hex, '#0c1214', lum > 0.8 ? 0.2 : 0.34);
    return `<defs>
      <linearGradient id="body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(hex, '#ffffff', 0.24)}"/><stop offset=".42" stop-color="${hex}"/><stop offset="1" stop-color="${mix(hex, '#0c1214', 0.2)}"/></linearGradient>
      <linearGradient id="frame" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${edge}"/><stop offset=".08" stop-color="${deep}"/><stop offset=".5" stop-color="${edge}"/><stop offset=".93" stop-color="${deep}"/><stop offset="1" stop-color="${edge}"/></linearGradient>
      <linearGradient id="isl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(hex, '#ffffff', 0.34)}"/><stop offset="1" stop-color="${mix(hex, '#0c1214', 0.1)}"/></linearGradient>
      <linearGradient id="islEdge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
      <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5f5"/><stop offset=".45" stop-color="${mix(hex, '#70777c', 0.55)}"/><stop offset="1" stop-color="#2a2e31"/></linearGradient>
      <radialGradient id="glass" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#5a7f9c"/><stop offset=".45" stop-color="#23384a"/><stop offset="1" stop-color="#0b1116"/></radialGradient>
      <linearGradient id="wall" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${mix(hex, '#ffffff', 0.5)}"/><stop offset="1" stop-color="${mix(hex, '#10201c', 0.35)}"/></linearGradient>
      <linearGradient id="sheen" x1="0" y1="0" x2="1" y2=".55"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".31" stop-color="#fff" stop-opacity=".16"/><stop offset=".56" stop-color="#fff" stop-opacity=".03"/><stop offset=".57" stop-color="#fff" stop-opacity="0"/></linearGradient>
    </defs>`;
  };

  const shell = (w, h, r) => `<rect width="${w}" height="${h}" rx="${r}" fill="url(#frame)"/>`;
  const back = (p) => {
    const r = p.square ? 14 : 38;
    if (p.shape === 'flip')
      return `<g>${shell(W, 226, 30)}<rect x="4" y="4" width="${W - 8}" height="218" rx="26" fill="#101416"/>
        <rect x="10" y="10" width="${W - 20}" height="198" rx="21" fill="url(#wall)"/><rect x="10" y="10" width="${W - 20}" height="198" rx="21" fill="url(#sheen)"/>
        <text x="105" y="92" text-anchor="middle" class="art-time" font-size="68" fill="#fff">12:26</text>${lens(48, 172, 20)}${lens(96, 172, 20)}</g>`;
    if (p.shape === 'keys')
      return `<g>${shell(W, H, 54)}<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="49" fill="url(#body)"/>${cams.nokia(p)}</g>`;
    return `<g>${shell(W, H, r)}<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="${r - 4}" fill="url(#body)"/>
      <rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="${r - 4}" fill="url(#sheen)"/>${cams[p.art]()}</g>`;
  };

  const wall = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#wall)"/>
    <svg x="${x}" y="${y}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="none"/><g fill="none" stroke="#fff" stroke-width="26" opacity=".2"><circle cx="${w * 0.5}" cy="${h * 1.02}" r="${w * 0.34}"/><circle cx="${w * 0.5}" cy="${h * 1.02}" r="${w * 0.72}"/><circle cx="${w * 0.5}" cy="${h * 1.02}" r="${w * 1.1}"/></g></svg>`;

  const front = (p, time = true) => {
    const r = p.square ? 14 : 38;
    if (p.shape === 'keys') {
      const keys = '123456789*0#'.split('').map((k, i) => {
        const x = 26 + (i % 3) * 55, y = 262 + Math.floor(i / 3) * 40;
        return `<rect x="${x}" y="${y}" width="48" height="31" rx="14" fill="url(#isl)" stroke="#000" stroke-opacity=".2"/><text x="${x + 24}" y="${y + 23}" text-anchor="middle" class="art-time" font-size="22" fill="#10201c">${k}</text>`;
      }).join('');
      return `<g>${shell(W, H, 54)}<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="49" fill="url(#body)"/>
        <rect x="24" y="36" width="162" height="146" rx="18" fill="#12171a"/><rect x="34" y="46" width="142" height="126" rx="8" fill="#cfe0b8"/>
        <text x="105" y="122" text-anchor="middle" class="art-time" font-size="60" fill="#22301d">12:26</text>
        <rect x="68" y="196" width="74" height="50" rx="25" fill="url(#isl)" stroke="#000" stroke-opacity=".2"/><rect x="88" y="208" width="34" height="26" rx="13" fill="none" stroke="#10201c" stroke-opacity=".5" stroke-width="2"/>
        <rect x="26" y="206" width="34" height="28" rx="14" fill="#4f9a63"/><rect x="150" y="206" width="34" height="28" rx="14" fill="#c9503f"/>${keys}</g>`;
    }
    if (p.shape === 'fold')
      return `<g>${shell(390, H, 16)}<rect x="4" y="4" width="382" height="${H - 8}" rx="13" fill="#0e1214"/>${wall(11, 11, 368, H - 22, 8)}
        <rect x="189" y="11" width="12" height="${H - 22}" fill="#000" opacity=".1"/><rect x="194" y="11" width="1.5" height="${H - 22}" fill="#fff" opacity=".25"/>
        <text x="290" y="112" text-anchor="middle" class="art-time" font-size="82" fill="#fff">12:26</text><circle cx="290" cy="28" r="6" fill="#0e1214"/></g>`;
    const isle = p.brand === 'Apple' && p.art !== 'single' ? `<rect x="75" y="19" width="60" height="18" rx="9" fill="#0b0e10"/>` : p.art === 'single' ? `<path d="M66 9h78v10a10 10 0 0 1-10 10H76a10 10 0 0 1-10-10Z" fill="#0e1214"/>` : p.brand === 'Sony' ? '' : `<circle cx="105" cy="26" r="6" fill="#0b0e10"/>`;
    return `<g>${shell(W, H, r)}<rect x="3.5" y="3.5" width="${W - 7}" height="${H - 7}" rx="${r - 3}" fill="#0e1214"/>${wall(9, 9, W - 18, H - 18, Math.max(r - 9, 6))}${isle}
      ${time ? '<text x="105" y="122" text-anchor="middle" class="art-time" font-size="84" fill="#fff">12:26</text>' : ''}
      ${p.shape === 'flip' ? `<rect x="9" y="214" width="${W - 18}" height="10" fill="#000" opacity=".1"/>` : ''}<rect x="75" y="420" width="60" height="4" rx="2" fill="#fff" opacity=".85"/></g>`;
  };

  /* view: 'back' | 'front' | 'pair' */
  Z.art = (p, hex, view = 'pair', title = '') => {
    const k = ++uid, fold = p.shape === 'fold', fw = fold ? 390 : W;
    let vb, body;
    if (view === 'back') { vb = p.shape === 'flip' ? [W, 226] : [W, H]; body = back(p); }
    else if (view === 'front') { vb = [fw, H]; body = front(p); }
    else {
      // У кнопочных впереди клавиатура, у остальных — спинка с камерой
      const keys = p.shape === 'keys', flip = p.shape === 'flip', dx = fold ? 128 : 126;
      const shade = flip ? '' : `<rect x="8" y="6" width="${W}" height="${H - 6}" rx="${keys ? 54 : p.square ? 14 : 38}" fill="#000" opacity=".16"/>`;
      vb = [dx + fw, H + 26];
      body = `<g transform="translate(${dx} 0)"><g class="art-far">${keys ? back(p) : front(p, flip)}</g></g>
        <g transform="translate(0 ${flip ? 240 : 26})"><g class="art-near">${shade}${keys ? front(p) : back(p)}</g></g>`;
    }
    return scope(`<svg class="art" viewBox="0 0 ${vb[0]} ${vb[1]}" ${title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"'}>${defs(hex)}${body}</svg>`, k);
  };
})();
