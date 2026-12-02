// Scènes : zone utile x 60–950, y 240–1230 ; sous-titres vers 1370 ; le bas est réservé à l'interface TikTok.
const hop = (p, h) => -4 * h * p * (1 - p);
// Mascotte sautant de case en case ; renvoie l'indice atteint (-1 avant le départ)
function hopper(xs, y, t, t0, step, scale, o = {}) {
  const q = (t - t0) / step, i = Math.min(xs.length - 1, Math.floor(q));
  const from = i <= 0 ? xs[0] - 150 : xs[i - 1], p = q < 0 ? 0 : i === xs.length - 1 && q >= xs.length ? 1 : cl((q - i) * 1.5);
  const x = q < 0 ? from : mix(from, xs[i], p);
  bot(x, y + hop(p, 90), scale, t, { sq: p >= 1 ? .12 * Math.max(0, 1 - (q - i - .67) * 6) * (q < xs.length ? 1 : 0) : 0, ...o });
  return q < 0 ? -1 : p > .75 ? i : i - 1;
}

const SC = [
['h1', PAPER, t => { // accroche
  const a = T0('h1'), b = T0('h2'), c = T0('h3'), d = T0('h4');
  if (t < c) {
    title('Afficher', t, -.3, 350, 110); title('« Bonjour »', t, 0, 480, 120);
    at(CX, 640, back(pr(t, a + .7, .4)) * (1 + .04 * Math.sin(t * 12)), -.04, () => { rr(-290, -75, 580, 150, 40, RED); txt('100 fois ?!', 0, 4, 96, '#fff', 700); });
    if (t > b) { // avalanche de print
      const n = Math.floor((t - b) * 14);
      for (let i = 0; i < n; i++) {
        const age = t - b - i / 14, p = out(cl(age / .3));
        at(mix(150, 860, rnd(i)), mix(-100, 320 + 800 * rnd(i + 60), p), .9 + .4 * rnd(i + 7), (rnd(i + 3) - .5) * .5, () => { rr(-210, -36, 420, 72, 18, DARK); mono('print("Bonjour")', 0, 2, 40, '#8ab4ff'); });
      }
    }
    bot(CX + (t > b ? Math.sin(t * 45) * 7 : 0), 1150, 1.5, t, { mood: t > b ? 'bad' : 'ok', arms: t > b ? 1 + .2 * Math.sin(t * 30) : undefined });
  } else {
    const p = pr(t, c, .5), shake = (1 - p) * 26;
    at(Math.sin(t * 70) * shake, Math.cos(t * 60) * shake, 1, 0, () => {
      at(CX, 340, back(p), 0, () => txt('2 lignes !', 0, 0, 120, RED, 700));
      code([FOR(100), PRI('"Bonjour"')], 60, 450, 52, { reveal: (t - c) * 34, glow: .5 + .3 * Math.sin(t * 5) });
      const n = Math.min(100, Math.floor(pr(t, c + .9, 2) * 100));
      at(CX + 220, 980, 1 + .04 * Math.sin(t * 30) * (n < 100), 0, () => { txt('× ' + n, 0, 0, 120, GREEN, 700); txt('Bonjour', 0, 100, 56, INK, 500); });
      bot(CX - 190, 1240 - Math.abs(Math.sin(t * 7)) * 50, 1.35, t, { mood: 'joy', arms: 1 });
      if (t > d) at(CX, 820, back(pr(t, d, .4)), 0, () => { rr(-400, -50, 800, 100, 50, INK); txt('La boucle Pour · Algo + Python', 0, 3, 46, '#fff', 600); });
    });
    ring(CX, 560, t, c); confetti(t, c + 2.7, 70);
  }
}],
['d1', '#e8f1fc', t => { // piste circulaire : un tour = une répétition
  title('Une *boucle ?', t, T0('d1') - .1, 285, 96);
  const x = CX, y = 650, R0 = 165, k = T0('d1') + .4, lap = (t - k) / 1.5, an = -Math.PI / 2 + Math.max(0, lap) * 2 * Math.PI;
  at(x, y, back(pr(t, k - .4, .6)), 0, () => {
    g.lineWidth = 74; g.strokeStyle = '#c3d8f2'; g.beginPath(); g.arc(0, 0, R0, 0, 7); g.stroke();
    g.lineWidth = 5; g.strokeStyle = '#fff'; g.setLineDash([24, 22]); g.lineDashOffset = -t * 80; g.beginPath(); g.arc(0, 0, R0, 0, 7); g.stroke(); g.setLineDash([]);
    g.lineWidth = 20; g.lineCap = 'round'; g.strokeStyle = BLUE; g.beginPath(); g.arc(0, 0, R0 + 56, -Math.PI / 2, -Math.PI / 2 + cl(lap - Math.floor(lap)) * 2 * Math.PI); g.stroke();
  });
  const tour = Math.max(1, Math.min(5, Math.floor(lap) + 1)), f = lap - Math.floor(lap);
  at(x, y, 1 + .25 * Math.max(0, 1 - f * 5), 0, () => { txt('tour', 0, -52, 42, '#4a5a70', 500); txt(Math.max(1, Math.floor(lap) % 5 + 1), 0, 28, 130, BLUE, 700); });
  bot(x + Math.cos(an) * R0, y + Math.sin(an) * R0 + 34, .62, t, { run: 1, flip: Math.sin(an) < 0 ? 1 : -1, label: t > T0('d3') ? Math.max(1, Math.floor(lap) % 5 + 1) : undefined });
  card(955, 1, 'Répète un bloc d’instructions', t, T0('d1') + .2);
  card(1083, 2, 'Nombre de tours connu', t, T0('d2'));
  card(1211, 3, 'Le compteur i change seul', t, T0('d3'));
}],
['s1', '#fff3d6', t => { // syntaxe, code tapé
  title('La *syntaxe', t, T0('s1') - .1, 300, 100);
  const a = T0('s1'), p = out(pr(t, a, .5));
  at(0, (1 - p) * -300, 1, 0, () => code([[['k', 'Pour'], ['d', ' i '], ['k', 'de'], ['n', ' 1 '], ['k', 'à'], ['n', ' 5 '], ['k', 'Faire']], [['d', '    Écrire(i)']], [['k', 'Fin Pour']]], 60, 390, 50,
    { light: true, name: 'Algorithme', reveal: t < T0('s2') ? Math.min(21, (t - a) * 10) : 21 + (t - T0('s2')) * 12 }), p);
  if (t > T0('s3') - .3) {
    at(CX, 792, back(pr(t, T0('s3') - .3, .4)), 0, () => { g.fillStyle = RED; const y = Math.sin(t * 8) * 8; g.beginPath(); g.moveTo(-40, y - 20); g.lineTo(40, y - 20); g.lineTo(0, y + 30); g.fill(); });
    const q = out(pr(t, T0('s3') - .2, .5));
    at(0, (1 - q) * 300, 1, 0, () => {
      const k = code([FOR(1, 6), PRI('i')], 60, 840, 54, { reveal: (t - T0('s3')) * 12 });
      const u = t - T0('s4');
      if (u > 0) {
        const [x, y] = k.pos(0, 20), r = 46 + 8 * Math.sin(t * 10);
        g.strokeStyle = YEL; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r * back(cl(u / .3)), 0, 7); g.stroke();
        if (u > 1) { const [x0, y0] = k.pos(1, 0), w = k.cw * 4 * out(cl((u - 1) / .4)); g.fillStyle = 'rgba(255,201,60,.85)'; rr(x0 - k.cw / 2, y0 - 34, Math.max(1, w - 8), 68, 12, 'rgba(255,201,60,.85)'); if (u > 1.4) txt('4 espaces', x0 - k.cw / 2 + w / 2 - 4, y0, 24, INK, 600); }
      }
    }, q);
  }
  bot(840, 1262 - Math.abs(Math.sin(t * 3)) * 14, .62, t, { arms: t > T0('s4') ? .8 : undefined });
}],
['t0', '#e6f6ec', t => { // exécution : la boule i saute dans la case puis à l'écran
  title('Pas à *pas', t, T0('t0') - .1, 300, 100);
  let n = 0; for (let i = 1; i <= 5; i++) if (t >= T0('t' + i)) n = i;
  const l = n ? L['t' + n] : null, u = l ? t - l.t : 0, half = l && u > l.d * .5, done = t > T0('t6');
  const prev = n && half ? 0 : 1, hlp = n ? (half ? out(cl((u - l.d * .5) / .18)) : n > 1 ? 1 - out(cl(u / .18)) : 0) : -1;
  code([FOR(1, 6), PRI('i')], 60, 390, 54, { hl: n ? (done ? 0 : hlp) : -1 });
  for (let i = 1; i <= 5; i++) { // file d'attente
    const x0 = 140 + (i - 1) * 110, y0 = 740, f = i < n || done ? 1 : i === n ? out(cl(u / .4)) : 0;
    if (f < 1) at(mix(x0, 245, f), mix(y0, 980, f) + hop(f, 120) + (f ? 0 : Math.sin(t * 4 + i) * 6), back(pr(t, T0('t0') + i * .1, .4)), 0, () => { g.fillStyle = YEL; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); mono(String(i), 0, 2, 50, INK); });
  }
  at(245, 980, 1 + (n && u < .7 && u > .35 ? .08 * Math.sin((u - .35) / .35 * Math.PI) : 0), 0, () => { rr(-150, -150, 300, 300, 40, '#fff', GREEN, 8); txt('i', 0, -105, 52, '#6a707a', 500); if (n && (u > .35 || n > 1)) mono(String(u > .35 || done ? n : n - 1), 0, 25, 150, done ? '#a9aeb6' : RED); });
  rr(470, 830, 400, 400, 34, DARK); txt('Écran', 510, 872, 34, '#a3abb8', 500, 'Lexend', 'left');
  for (let i = 1; i <= n; i++) {
    const li = L['t' + i], f = io(pr(t, li.t + li.d * .55, .4)); if (!f) continue;
    const ty = 928 + (i - 1) * 66; at(mix(245, 530, f), mix(1000, ty, f) + hop(f, 150), mix(2, 1, f), 0, () => mono(String(i), 0, 0, 58, f < 1 ? RED : '#a8db8f'));
  }
  ring(245, 980, t, l ? l.t + .35 : 1e9, GREEN);
  const q = pr(t, T0('t6'), .4); if (q) at(390, 750, back(q) * .85, -.05, () => { rr(-300, -62, 600, 124, 36, RED); txt('STOP : boucle finie', 0, 4, 58, '#fff', 700); });
  bot(800, 800, .52, t, { mood: done ? 'joy' : 'ok', arms: done ? 1 : undefined, label: n || undefined });
}],
['p1', '#ffe3e7', t => { // le piège
  const sh = Math.max(0, 1 - (t - T0('p1'))) * 12;
  at(Math.sin(t * 60) * sh, 0, 1, 0, () => title('Le *piège !', t, T0('p1') - .1, 300, 120));
  const rows = [['p2', 'Pour i de 1 à 5', 5, 0], ['p3', 'range(1, 5)', 4, 5], ['p4', 'range(1, 6)', 5, 6]];
  rows.forEach(([k, s, n, bad], r) => {
    const a = T0(k), y = 560 + r * 225; if (t < a - .1) return;
    const act = t < (r < 2 ? T0(rows[r + 1][0]) : T0('p5'));
    const p = out(pr(t, a - .1, .4));
    at(60 + (1 - p) * -300, y - 132, 1, 0, () => mono(s, 0, 0, 46, act ? INK : '#8b6a70', 'left'), p);
    if (bad === 5) at(795, y - 132, back(pr(t, a + 1.7, .4)), .05, () => { rr(-165, -40, 330, 80, 24, RED); txt('5 exclu !', 0, 3, 48, '#fff', 700); });
    if (bad === 6) at(795, y - 132, back(pr(t, a + 1.9, .4)), -.05, () => { rr(-165, -40, 330, 80, 24, GREEN); txt('1 à 5 ✓', 0, 3, 48, '#fff', 700); });
    if (bad === 0) at(795, y - 132, back(pr(t, a + 1.7, .4)), .04, () => { rr(-165, -40, 330, 80, 24, GREEN); txt('5 inclus', 0, 3, 48, '#fff', 700); });
    const xs = Array.from({ length: n }, (_, i) => 120 + i * 105), st = a + .15;
    for (let i = 0; i < n; i++) tile(xs[i], y, i + 1, pr(t, a + i * .04, .3), { on: t > st + (i + .6) * .28 });
    if (bad) { const b = pr(t, st + n * .28, .3); tile(120 + n * 105, y + 0, n + 1, pr(t, a + .2, .3), { bad: b, dy: 0 }); }
    if (act) { const c = t > st + n * .28 && bad === 5; hopper(xs, y - 40, t, st, .28, .5, { mood: c ? 'bad' : t > st + n * .28 ? 'joy' : 'ok', label: undefined }); }
  });
  const q = pr(t, T0('p5'), .5);
  at(CX, 1165, back(q) * (1 + .025 * Math.sin(t * 7)), 0, () => { rr(-445, -72, 890, 144, 36, INK); mono('Pour i de d à f', 0, -30, 44, '#fff'); mono('→ range(d, f + 1)', 0, 34, 52, YEL); });
}],
['r1', '#efe8fd', t => { // formes de range
  title('Les formes de *range', t, T0('r1') - .1, 300, 88);
  [['r1', 'range(5)', [0, 1, 2, 3, 4], '1 valeur'], ['r2', 'range(1, 6)', [1, 2, 3, 4, 5], 'début'], ['r3', 'range(0, 11, 2)', [0, 2, 4, 6, 8, 10], 'pas = 2'], ['r4', 'range(5, 0, -1)', [5, 4, 3, 2, 1], 'pas = −1']].forEach(([k, s, v, tag], r, all) => {
    const a = T0(k), y = 510 + r * 222; if (t < a - .1) return;
    const act = r === 3 || t < T0(all[r + 1][0]), p = out(pr(t, a - .1, .4)), pulse = act ? 1 + .02 * Math.sin(t * 8) : 1;
    at(CX, y - 38, p * pulse, 0, () => rr(-460, -92, 920, 202, 34, act ? '#fff' : 'rgba(255,255,255,.5)'), p);
    at((1 - p) * 300, 0, 1, 0, () => { mono(s, 85, y - 92, 48, INK, 'left'); }, p);
    at(800, y - 92, back(pr(t, a + .5, .4)), 0, () => { rr(-115, -32, 230, 64, 32, act ? YEL : '#ddd3f0'); txt(tag, 0, 2, 36, INK, 600); });
    const xs = v.map((_, i) => 130 + i * 100);
    v.forEach((n, i) => tile(xs[i], y + 12, n, pr(t, a + i * .05, .3), { on: t > a + .15 + (i + .6) * .3, s: 84 }));
    if (act) hopper(xs, y - 24, t, a + .15, .3, .42, { mood: t > a + .15 + v.length * .3 ? 'joy' : 'ok' });
  });
}],
['a1', '#e8f1fc', t => { // somme : les blocs s'empilent
  title(t > T0('a7') ? '1 + 2 + 3 + 4 = *10' : '1 + 2 + 3 + 4 = *?', t, T0('a1') - .1, 300, 92);
  let k = 0; for (let i = 1; i <= 7; i++) if (t >= T0('a' + i)) k = i;
  const u = k ? t - T0('a' + k) : 0, d = k ? L['a' + k].d : 1;
  code([[['d', 's = '], ['n', '0']], FOR(1, 5), [['d', '    s = s + i']], [['b', 'print'], ['d', '(s)']]], 60, 380, 48, { hl: k === 2 ? 0 : k === 7 ? 3 : k > 2 ? (u > d * .35 ? 2 : 1) : -1 });
  const unit = 36, bx = 250, by = 1250, cols = ['#ff7ab6', YEL, '#4dabf7', '#51cf66'];
  rr(bx - 160, by - 410, 320, 418, 24, 'rgba(255,255,255,.7)', BLUE, 8);
  let h = 0, s = 0, inst = k >= 2 ? 0 : null;
  for (let i = 1; i <= 4; i++) {
    const id = 'a' + (i + 2), hh = i * unit, lt = T0(id) + L[id].d * .4;
    if (t > T0(id)) {
      const f = pr(t, lt, .35), yf = by - 6 - h - hh / 2, y = f ? mix(760, yf, f * f) : 760 + Math.sin(t * 10) * 8, sq = f >= 1 ? Math.max(0, 1 - (t - lt - .35) * 5) * .25 : 0;
      at(bx, y, back(pr(t, T0(id), .3)), 0, () => { g.scale(1 + sq * .4, 1 - sq); rr(-138, -hh / 2 + 2, 276, hh - 4, 10, cols[i - 1]); txt('+' + i, 0, 1, Math.min(46, hh * .85), INK, 700); });
      if (f >= 1) { s += i; inst = s; }
      ring(bx, yf, t, lt + .35, cols[i - 1]);
    }
    h += hh;
  }
  const li = k > 2 && k < 7 ? L['a' + k].t + d * .4 + .35 : -9, pu = 1 + .35 * Math.max(0, 1 - Math.abs(t - li - .1) * 5);
  txt('s =', 560, 900, 70, INK, 600); if (inst !== null) at(740, 900, pu, 0, () => txt(inst, 0, 0, 170, RED, 700));
  const z = k === 7 ? back(pr(t, T0('a7') + .3, .4)) : 0;
  at(650, 1045, z, -.04, () => { rr(-230, -55, 460, 110, 30, DARK); mono('>>> 10', 0, 2, 64, '#a8db8f'); });
  bot(720, 1240 - (k === 7 ? Math.abs(Math.sin(t * 8)) * 26 : 0), k === 7 ? .55 : .72, t, { mood: k === 7 ? 'joy' : 'ok', arms: k === 7 ? 1 : undefined, label: k > 2 && k < 7 ? k - 2 : undefined, flip: 1 });
}],
['q1', '#fff3d6', t => { // quiz
  title('À toi de *jouer !', t, T0('q1') - .1, 300, 108);
  const w = .012 * Math.sin(t * 3);
  at(CX, 520, 1, w, () => code([FOR(2, 10, 3), PRI('i')], -445, -130, 54));
  const a = L.q2.end, b = T0('q3'), x = CX, y = 900;
  if (t < b) {
    const left = t > a ? b - t : 5, n = Math.max(1, Math.min(5, Math.ceil(left))), f = left - Math.floor(left);
    const col = n <= 2 ? RED : n === 3 ? '#f08c00' : GREEN;
    at(x, y, back(pr(t, T0('q1') + .4, .5)), 0, () => {
      g.lineWidth = 34; g.strokeStyle = '#f0dfb4'; g.beginPath(); g.arc(0, 0, 165, 0, 7); g.stroke();
      g.lineCap = 'round'; g.strokeStyle = col; g.beginPath(); g.arc(0, 0, 165, -Math.PI / 2, -Math.PI / 2 + cl(left / 5) * 2 * Math.PI); g.stroke();
      at(0, 0, t > a ? 1 + .3 * Math.max(0, f - .7) : 1 + .05 * Math.sin(t * 6), 0, () => txt(t > a ? n : '?', 0, 8, 190, col, 700));
    });
    for (let i = 0; i < 5; i++) at(130 + i * 190, 1130 + Math.sin(t * 3 + i) * 14, 1, Math.sin(t * 2 + i) * .3, () => txt('?', 0, 0, 80, 'rgba(200,16,46,.25)', 700));
    bot(CX + Math.sin(t * 1.5) * 260, 1225, .6, t, { run: 1, flip: Math.cos(t * 1.5) > 0 ? 1 : -1 });
  } else {
    [2, 5, 8].forEach((n, i) => { const p = pr(t, b + .3 + i * .35, .4); tile(230 + i * 275, 830 - Math.abs(Math.sin(t * 6 + i)) * 14, n, p, { on: 1, s: 190 }); });
    [0, 1].forEach(i => { const p = pr(t, T0('q4') + .7 + i * .4, .4); at(367 + i * 275, 713, back(p), 0, () => txt('+3', 0, 0, 48, BLUE, 700)); });
    const p = pr(t, T0('q4') + 2.4, .4);
    at(CX, 1010, back(p), 0, () => { rr(-400, -56, 800, 112, 34, '#ffdfe4', RED, 6); txt('8 + 3 = 11 → trop loin !', 0, 4, 56, RED, 700); });
    bot(CX, 1260 - Math.abs(Math.sin(t * 8)) * 34, .7, t, { mood: 'joy', arms: 1 });
    confetti(t, b, 170);
  }
}],
['z1', PAPER, t => { // résumé
  title('À *retenir', t, T0('z1') - .1, 300, 112);
  const e = T0('z4'), m = io(pr(t, e - .1, .5));
  at(0, -m * 900, 1, 0, () => {
    card(480, 1, 'Nombre de tours connu → Pour', t, T0('z1'));
    card(650, 2, 'range(d, f + 1) : fin exclue', t, T0('z2'));
    card(820, 3, 'Somme : 0   ·   Produit : 1', t, T0('z3'));
  }, 1 - m);
  if (t > e) {
    at(CX, 560, back(pr(t, e, .5)) * (1 + .02 * Math.sin(t * 6)), 0, () => { rr(-440, -95, 880, 190, 50, RED); txt('infopourbac.com', 0, 5, 96, '#fff', 700); });
    at(CX, 730, back(pr(t, e + .9, .4)), 0, () => txt('Cours complet, gratuit', 0, 0, 62, INK, 600));
    confetti(t, e + .2, 150);
  }
  bot(CX, 1180 - Math.abs(Math.sin(t * (t > e ? 7 : 3))) * (t > e ? 90 : 16), mix(1, 1.6, m), t, { mood: t > e ? 'joy' : 'ok', arms: t > e ? 1 + .3 * Math.sin(t * 20) : undefined });
}],
];
const ST = SC.map((s, i) => i ? T0(s[0]) - .2 : 0);
function backdrop(c, t) {
  g.fillStyle = c; g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(31,95,168,.07)'; g.lineWidth = 2; g.beginPath(); const o = (t * 12) % 54;
  for (let x = -54 + o; x < W; x += 54) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = -54 + o; y < H; y += 54) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  const sy = ['for', '{ }', 'i', '( )', '< >', '+1', ':', 'range', '10', '01'];
  for (let i = 0; i < 18; i++) { const y = H + 100 - ((t * (26 + 34 * rnd(i)) + rnd(i + 40) * 2200) % 2200); at(60 + rnd(i + 80) * 960 + Math.sin(t + i) * 30, y, 1, Math.sin(t * .7 + i) * .4, () => mono(sy[i % 10], 0, 0, 40 + 50 * rnd(i + 5), 'rgba(23,26,31,.06)')); }
}
window.seek = t => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  let c = 0; ST.forEach((x, i) => { if (t >= x) c = i; });
  backdrop(SC[c][1], t);
  const l = TL.lines.findLast(l => t >= l.t), z = l ? 1 + .012 * (1 - out(pr(t, l.t, .5))) : 1; // léger coup de zoom à chaque phrase
  g.save(); g.translate(CX, 760); g.scale(z, z); g.translate(-CX, -760); SC[c][2](t); g.restore();
  txt('InfoPour', CX - 4, 190, 40, INK, 600, 'Lexend', 'right'); txt('Bac', CX - 4, 190, 40, RED, 600, 'Lexend', 'left');
  SC.forEach((_, i) => { const w = 92, x = 60 + i * 100, e = ST[i + 1] ?? TL.total; rr(x, 130, w, 12, 6, 'rgba(23,26,31,.15)'); const p = cl((t - ST[i]) / (e - ST[i])); if (p > .05) rr(x, 130, w * p, 12, 6, RED); });
  subtitle(t);
  // transition : trois bandes diagonales qui balaient l'écran
  for (const s of ST.slice(1)) { const u = t - s; if (u > -.36 && u < .36) [RED, YEL, INK].forEach((col, i) => {
    const v = (u + .36 - i * .05) / .62, x = mix(-1900, 1900, cl(v));
    g.fillStyle = col; g.beginPath(); g.moveTo(x - 500 + i * 70, 0); g.lineTo(x + 900 + i * 70, 0); g.lineTo(x + 400 + i * 70, H); g.lineTo(x - 1000 + i * 70, H); g.fill(); }); }
};
