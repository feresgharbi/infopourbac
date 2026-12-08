// Scènes : zone utile x 60–950, y 240–1230 ; sous-titres vers 1370 ; le bas est réservé à l'interface TikTok.
const hop = (p, h) => -4 * h * p * (1 - p);
const P = (...ls) => ls.map(py);
const al = s => s.split(/(Fin Tant que|Tant que|Faire|←|\d+)/).filter(Boolean).map(w => [/^\d+$/.test(w) ? 'n' : /^(Fin Tant que|Tant que|Faire|←)$/.test(w) ? 'k' : 'd', w]);
function arrow(x1, y1, x2, y2, col = INK) {
  g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 7; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1);
  g.beginPath(); g.moveTo(x2 + 6 * Math.cos(a), y2 + 6 * Math.sin(a));
  g.lineTo(x2 - 24 * Math.cos(a - .45), y2 - 24 * Math.sin(a - .45)); g.lineTo(x2 - 24 * Math.cos(a + .45), y2 - 24 * Math.sin(a + .45)); g.fill();
}
// point à la fraction f d'une ligne brisée ; renvoie [x, y, dx]
function along(pts, f) {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b, 0);
  let d = cl(f) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) { const q = cl(d / seg[i]); return [mix(pts[i][0], pts[i + 1][0], q), mix(pts[i][1], pts[i + 1][1], q), pts[i + 1][0] - pts[i][0]]; }
    d -= seg[i];
  }
}
const big = (v, x, y, col, k = 1) => { const s = String(v); mono(s, x, y, (s.length <= 2 ? 150 : s.length === 3 ? 120 : 96) * k, col); };

// État de la trace « doubler n » (scène pas à pas)
function trace(t) {
  const id = ['t1', 't2', 't3', 't4', 't5'].findLast(k => t >= T0(k));
  if (!id) return { n: 1, hl: t > T0('t0') + .6 ? 0 : -1, tours: 0 };
  const l = L[id], u = t - l.t, half = u > l.d * .55, ch = l.t + l.d * .55;
  if (id === 't1') return { n: half ? 2 : 1, c: 1, ok: 1, hl: half ? 2 : 1, tours: half ? 1 : 0, ch };
  if (id === 't2') return { n: half ? 4 : 2, c: 2, ok: 1, hl: half ? 2 : 1, tours: half ? 2 : 1, ch };
  if (id === 't3') { const i = Math.min(7, Math.floor(u / (l.d / 7.6))), n = 4 * 2 ** i; return { n, c: n / 2, ok: 1, hl: 2, tours: 2 + i, ch: l.t + i * l.d / 7.6 }; }
  if (id === 't4') return { n: half ? 1024 : 512, c: 512, ok: 1, hl: half ? 2 : 1, tours: half ? 10 : 9, ch };
  return { n: 1024, c: 1024, ok: 0, hl: u > l.d * .5 ? 3 : 1, tours: 10, stop: l.t };
}

const SC = [
['h1', PAPER, t => { // accroche : on double sans savoir combien de fois
  const a = T0('h1'), b = T0('h2'), c = T0('h3'), d = T0('h4');
  if (t < c) {
    title('Doubler *1', t, -.3, 330, 110); title('pour dépasser *1000 ?', t, .1, 460, 84);
    [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024].forEach((v, i) => {
      const t0 = a + .9 + i * .32, p = pr(t, t0, .35); if (!p) return;
      const r = Math.floor(i / 4), x = 150 + (i % 4) * 235 + (r === 2 ? 117 : 0), y = 640 + r * 150, hot = v > 1000;
      at(x, y, back(p) * (hot ? 1 + .05 * Math.sin(t * 9) : 1), 0, () => { rr(-100, -55, 200, 110, 28, hot ? RED : '#fff', hot ? null : '#d3d0c7', 4); mono(String(v), 0, 3, v > 999 ? 54 : 60, hot ? '#fff' : INK); });
      if (hot) ring(x, y, t, t0, RED);
    });
    if (t > b) at(CX, 1100, back(pr(t, b, .4)), -.03, () => { rr(-330, -52, 660, 104, 52, INK); txt('Combien de tours ?', 0, 3, 52, '#fff', 600); });
    bot(880 + (t > b ? Math.sin(t * 40) * 5 : 0), 1245, .55, t, { mood: t > b ? 'bad' : 'ok', arms: t > b ? 1 : undefined });
  } else {
    const p = pr(t, c, .5), shake = (1 - p) * 26;
    at(Math.sin(t * 70) * shake, Math.cos(t * 60) * shake, 1, 0, () => {
      at(CX, 330, back(p), 0, () => txt('Tant que', 0, 0, 124, RED, 700));
      code(P('n = 1', 'while n < 1000:', '    n = n * 2', 'print(n)'), 60, 430, 50, { reveal: (t - c) * 30, glow: .5 + .3 * Math.sin(t * 5) });
      if (t > d) at(CX, 960, back(pr(t, d, .4)), 0, () => { rr(-400, -50, 800, 100, 50, INK); txt('La boucle Tant que · Algo + Python', 0, 3, 42, '#fff', 600); });
      bot(CX, 1240 - Math.abs(Math.sin(t * 7)) * 40, .8, t, { mood: 'joy', arms: 1 });
    });
    ring(CX, 330, t, c); confetti(t, c + 2.4, 60);
  }
}],
['d1', '#e8f1fc', t => { // organigramme : la condition, le bloc, le retour ; puis la sortie
  title('Tant *que ?', t, T0('d1') - .1, 285, 96);
  const DX = CX - 170, DY = 600, BX = CX + 250, TY = DY - 140, FY = 830, k = T0('d1') + .5, e = T0('d3') + .4;
  const blink = t > T0('d2') && t < T0('d3') ? .5 + .5 * Math.sin(t * 10) : 0;
  at(0, 0, 1, 0, () => {
    arrow(DX + 150, DY, BX - 128, DY, GREEN); txt('Vrai', (DX + BX) / 2 + 10, DY - 32, 36, GREEN, 600);
    g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(BX, DY - 60); g.lineTo(BX, TY); g.lineTo(DX, TY); g.stroke(); arrow(DX, TY, DX, DY - 100);
    arrow(DX, DY + 95, DX, FY - 56, RED); txt('Faux', DX + 26, (DY + FY) / 2 + 20, 36, RED, 600, 'Lexend', 'left');
    g.beginPath(); g.moveTo(DX, DY - 95); g.lineTo(DX + 150, DY); g.lineTo(DX, DY + 95); g.lineTo(DX - 150, DY); g.closePath();
    g.fillStyle = '#fff'; g.fill(); g.strokeStyle = blink ? `rgba(255,201,60,${.4 + .6 * blink})` : BLUE; g.lineWidth = blink ? 12 : 6; g.stroke();
    txt('condition ?', DX, DY + 2, 34, INK, 600);
    rr(BX - 120, DY - 60, 240, 120, 24, BLUE); txt('bloc', BX, DY + 2, 50, '#fff', 700);
    rr(DX - 100, FY - 50, 200, 100, 50, INK); txt('Fin', DX, FY + 2, 44, '#fff', 700);
  }, pr(t, T0('d1'), .5));
  const [x, y, dx] = t < e ? along([[DX, DY], [BX, DY], [BX, TY], [DX, TY], [DX, DY]], ((Math.max(0, t - k)) / 2) % 1) : along([[DX, DY], [DX, FY - 50]], (t - e) / .7);
  bot(x, y + 8, .3, t, { run: t < e + .7 ? 1 : 0, flip: dx < 0 ? -1 : 1, mood: t > e + .7 ? 'joy' : 'ok' });
  if (t > T0('d3') + .9) at(DX + 290, FY, back(pr(t, T0('d3') + .9, .4)), .05, () => { rr(-115, -40, 230, 80, 40, RED); txt('0 tour', 0, 3, 42, '#fff', 700); });
  card(985, 1, 'Répète tant que la condition est vraie', t, T0('d1') + .2);
  card(1105, 2, 'Condition testée avant chaque tour', t, T0('d2'));
  card(1225, 3, 'Fausse au départ → 0 tour', t, T0('d3'));
}],
['s1', '#fff3d6', t => { // syntaxe, code tapé
  title('La *syntaxe', t, T0('s1') - .1, 300, 100);
  const a = T0('s1'), p = out(pr(t, a, .5));
  at(0, (1 - p) * -300, 1, 0, () => code(['Tant que n < 1000 Faire', '    n ← n * 2', 'Fin Tant que'].map(al), 60, 390, 48,
    { light: true, name: 'Algorithme', reveal: t < T0('s2') ? Math.min(23, (t - a) * 12) : 23 + (t - T0('s2')) * 12 }), p);
  if (t > T0('s3') - .3) {
    at(CX, 782, back(pr(t, T0('s3') - .3, .4)), 0, () => { g.fillStyle = RED; const y = Math.sin(t * 8) * 8; g.beginPath(); g.moveTo(-40, y - 20); g.lineTo(40, y - 20); g.lineTo(0, y + 30); g.fill(); });
    const q = out(pr(t, T0('s3') - .2, .5));
    at(0, (1 - q) * 300, 1, 0, () => {
      const k = code(P('while n < 1000:', '    n = n * 2'), 60, 830, 52, { reveal: (t - T0('s3')) * 12 });
      const u = t - T0('s4');
      if (u > 0) {
        const [x, y] = k.pos(0, 14), r = 44 + 8 * Math.sin(t * 10);
        g.strokeStyle = YEL; g.lineWidth = 9; g.beginPath(); g.arc(x, y, r * back(cl(u / .3)), 0, 7); g.stroke();
        if (u > 1) { const [x0, y0] = k.pos(1, 0), w = k.cw * 4 * out(cl((u - 1) / .4)); rr(x0 - k.cw / 2, y0 - 32, Math.max(1, w - 8), 64, 12, 'rgba(255,201,60,.85)'); if (u > 1.4) txt('4 espaces', x0 - k.cw / 2 + w / 2 - 4, y0, 22, INK, 600); }
      }
    }, q);
  }
  bot(860, 1262 - Math.abs(Math.sin(t * 3)) * 14, .6, t, { arms: t > T0('s4') ? .8 : undefined });
}],
['t0', '#e6f6ec', t => { // exécution pas à pas : n double jusqu'à dépasser 1000
  title('Pas à *pas', t, T0('t0') - .1, 300, 100);
  const s = trace(t);
  code(P('n = 1', 'while n < 1000:', '    n = n * 2', 'print(n)'), 60, 380, 48, { hl: s.hl });
  const pu = s.ch ? 1 + .14 * Math.max(0, 1 - Math.abs(t - s.ch - .08) * 6) : 1;
  at(240, 1020, pu, 0, () => { rr(-150, -150, 300, 300, 40, '#fff', GREEN, 8); txt('n', 0, -105, 50, '#6a707a', 500); big(s.n, 0, 25, s.stop ? INK : RED); });
  if (s.ch) ring(240, 1020, t, s.ch, GREEN);
  if (s.c) {
    at(690, 930, 1, 0, () => { rr(-235, -60, 470, 120, 30, '#fff', INK, 5); mono(`${s.c} < 1000 ?`, 0, 3, s.c > 999 ? 46 : 52, INK); });
    at(690, 1062, back(pr(t, (s.stop || T0('t1')) + .3, .3)), 0, () => { rr(-140, -44, 280, 88, 44, s.ok ? GREEN : RED); txt(s.ok ? 'VRAI' : 'FAUX', 0, 3, 50, '#fff', 700); });
  }
  if (s.tours) at(690, 1168, 1, 0, () => txt(`tours : ${s.tours}`, 0, 0, 46, INK, 600));
  if (s.stop) {
    at(CX, 600, back(pr(t, s.stop + 1.3, .4)), -.04, () => { rr(-360, -78, 720, 156, 40, RED); txt('STOP · affiche 1024', 0, 4, 58, '#fff', 700); });
    confetti(t, s.stop + 1.5, 80);
  }
  bot(905, 1240, .42, t, { mood: s.stop ? 'joy' : 'ok', arms: s.stop ? 1 : undefined });
}],
['p1', '#ffe3e7', t => { // le piège : boucle infinie
  const sh = Math.max(0, 1 - (t - T0('p1'))) * 12;
  at(Math.sin(t * 60) * sh, 0, 1, 0, () => title('Boucle *infinie !', t, T0('p1') - .1, 300, 104));
  const a = T0('p2'), r4 = pr(t, T0('p4'), .5);
  const k = code(P('n = 1', 'while n < 1000:', '    print(n)'), 60, 380, 50, { hl: t > a ? 1 : -1, h: 434 });
  if (t > T0('p3')) { // la ligne qui manque
    const [x0, y0] = k.pos(3, 4), p = back(pr(t, T0('p3'), .4));
    at(x0 - k.cw / 2, y0, p, 0, () => {
      g.setLineDash([14, 10]); rr(-12, -32, k.cw * 9 + 24, 64, 12, 'rgba(255,201,60,.15)', YEL, 4); g.setLineDash([]);
      mono('n = n * 2', 0, 2, 50, YEL, 'left'); txt('← oubli !', k.cw * 9 + 40, 2, 40, '#ff8b9b', 700, 'Lexend', 'left');
    });
  }
  if (t > a) at(0, 0, 1, 0, () => {
    rr(60, 850, 450, 330, 34, DARK); txt('Écran', 100, 892, 32, '#a3abb8', 500, 'Lexend', 'left');
    g.save(); g.beginPath(); g.rect(60, 925, 450, 245); g.clip();
    const o = ((t - a) * 600) % 56; for (let i = 0; i < 6; i++) mono('1', 110, 950 + i * 56 - o, 46, '#a8db8f', 'left');
    g.restore();
    const n = Math.floor(((t - a) * 9) ** 2.6);
    at(760, 945, 1, t * 5, () => { g.strokeStyle = RED; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 95, 0, 5.2); g.stroke(); arrow(95 * Math.cos(5.0), 95 * Math.sin(5.0), 95 * Math.cos(5.25), 95 * Math.sin(5.25), RED); });
    txt('∞', 760, 950, 110, RED, 700);
    txt('tours : ' + (n > 99999 ? '99 999+' : n), 760, 1100, 40, INK, 600);
  }, 1 - r4);
  at(CX, 1015, back(r4) * (1 + .02 * Math.sin(t * 7)), 0, () => { rr(-445, -95, 890, 190, 36, INK); txt('La boucle doit modifier', 0, -36, 48, '#fff', 600); txt('la variable de la condition', 0, 36, 48, YEL, 700); });
  bot(800, 1250, .48, t, { mood: r4 ? 'ok' : t > a ? 'bad' : 'ok', arms: r4 ? .8 : undefined });
}],
['a1', '#e8f1fc', t => { // compter les chiffres : chaque tour retire le dernier chiffre
  title('Compter les *chiffres', t, T0('a1') - .1, 300, 92);
  const id = ['a2', 'a3', 'a4', 'a5', 'a6'].findLast(k => t >= T0(k)), l = id && L[id], u = l ? t - l.t : 0;
  const hl = !id ? -1 : id === 'a2' ? 0 : id === 'a6' ? 1 : u < l.d * .3 ? 1 : u < l.d * .55 ? 2 : 3;
  code(P('nb = 0', 'while n != 0:', '    nb = nb + 1', '    n = n // 10'), 60, 380, 46, { hl });
  if (!id) return bot(880, 1245, .5, t);
  const xs = [150, 265, 380], steps = ['a5', 'a4', 'a3'];
  txt('n', 265, 862, 40, '#6a707a', 500);
  ['3', '5', '2'].forEach((dg, i) => {
    const s = L[steps[i]], td = s.t + s.d * .55, f = t > td ? t - td : 0, p = pr(t, T0('a2') + i * .12, .3);
    if (f < 1.2) at(xs[i] + f * 160, 960 + 900 * f * f, 1, f * 3, () => tile(0, 0, dg, p, { s: 105 }), cl(1 - f * 1.4));
  });
  const z = L.a5.t + L.a5.d * .55 + .35; if (t > z) tile(xs[0], 960, 0, pr(t, z, .3), { s: 105, bad: 0 });
  let nb = 0, lt = -9; for (const k of ['a3', 'a4', 'a5']) { const ti = T0(k) + L[k].d * .3; if (t > ti) { nb++; lt = ti; } }
  txt('nb =', 650, 960, 64, INK, 600);
  at(810, 960, 1 + .35 * Math.max(0, 1 - Math.abs(t - lt - .1) * 5), 0, () => txt(nb, 0, 0, 150, RED, 700));
  if (id === 'a6') at(CX, 1125, back(pr(t, T0('a6') + 1, .4)), -.03, () => { rr(-330, -55, 660, 110, 34, GREEN); txt('352 → 3 chiffres', 0, 3, 54, '#fff', 700); });
  bot(880, 1245 - (id === 'a6' ? Math.abs(Math.sin(t * 8)) * 24 : 0), .5, t, { mood: id === 'a6' ? 'joy' : 'ok', arms: id === 'a6' ? 1 : undefined, label: nb || undefined });
}],
['c1', PAPER, t => { // Pour ou Tant que
  title('Pour ou *Tant que ?', t, T0('c1') - .1, 300, 92);
  const panel = (x, col, t0, h, l1, l2, cd, cdc) => {
    const on = t > t0, p = pr(t, T0('c1'), .5), q = back(pr(t, t0, .45));
    at(x, 690, p * (on ? 1 + .06 * q * (1 - pr(t, t0 + .45, .4)) : .94), 0, () => {
      rr(-205, -210, 410, 420, 40, on ? col : '#e4e2db');
      if (!on) return txt('?', 0, 0, 150, '#b9b5aa', 700);
      at(0, 0, q, 0, () => {
        txt(h, 0, -128, 72, '#fff', 700); txt(l1, 0, -30, 38, '#fff', 500); txt(l2, 0, 20, 38, '#fff', 500);
        rr(-180, 82, 360, 84, 20, DARK); mono(cd, 0, 125, cd.length > 14 ? 30 : 38, cdc);
      });
    }, p);
  };
  panel(285, BLUE, T0('c2'), 'Pour', 'nombre de tours', 'connu', 'for i in range(n):', '#8ab4ff');
  panel(725, RED, T0('c3'), 'Tant que', 'dépend d’une', 'condition', 'while cond:', '#ffd766');
  at(505, 690, back(pr(t, T0('c1') + .3, .4)), 0, () => { g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); txt('ou', 0, 2, 40, '#fff', 700); });
  const look = t > T0('c3') ? 1 : t > T0('c2') ? -1 : Math.sign(Math.sin(t * 2)) || 1;
  bot(CX, 1225 - Math.abs(Math.sin(t * 4)) * 12, .62, t, { flip: look, mood: t > T0('c3') + 1 ? 'joy' : 'ok' });
}],
['q1', '#fff3d6', t => { // quiz
  title('À toi de *jouer !', t, T0('q1') - .1, 290, 104);
  code(P('n = 50', 'while n > 5:', '    n = n // 2', 'print(n)'), 60, 360, 46);
  const a = L.q2.end, b = T0('q3'), x = CX, y = 975;
  if (t < b) {
    const left = t > a ? b - t : 5, n = Math.max(1, Math.min(5, Math.ceil(left))), f = left - Math.floor(left);
    const col = n <= 2 ? RED : n === 3 ? '#f08c00' : GREEN;
    at(x, y, back(pr(t, T0('q1') + .4, .5)), 0, () => {
      g.lineWidth = 30; g.strokeStyle = '#f0dfb4'; g.beginPath(); g.arc(0, 0, 145, 0, 7); g.stroke();
      g.lineCap = 'round'; g.strokeStyle = col; g.beginPath(); g.arc(0, 0, 145, -Math.PI / 2, -Math.PI / 2 + cl(left / 5) * 2 * Math.PI); g.stroke();
      at(0, 0, t > a ? 1 + .3 * Math.max(0, f - .7) : 1 + .05 * Math.sin(t * 6), 0, () => txt(t > a ? n : '?', 0, 8, 170, col, 700));
    });
    bot(CX + Math.sin(t * 1.5) * 300, 1245, .5, t, { run: 1, flip: Math.cos(t * 1.5) > 0 ? 1 : -1 });
  } else {
    const xs = [150, 325, 500, 675, 850];
    [50, 25, 12, 6, 3].forEach((n, i) => {
      const t0 = i === 4 ? b + .15 : T0('q4') + .1 + i * .45;
      tile(xs[i], 900 - (i === 4 ? Math.abs(Math.sin(t * 6)) * 12 : 0), n, pr(t, t0, .4), { on: i === 4, s: 130 });
      if (i) at((xs[i] + xs[i - 1]) / 2, 790, back(pr(t, T0('q4') + .1 + i * .45, .4)), 0, () => txt('÷2', 0, 0, 40, BLUE, 700));
    });
    at(CX, 1065, back(pr(t, T0('q4') + 2.6, .4)), 0, () => { rr(-390, -52, 780, 104, 34, '#ffdfe4', RED, 6); txt('3 > 5 ? faux → stop', 0, 4, 52, RED, 700); });
    bot(CX, 1250 - Math.abs(Math.sin(t * 8)) * 30, .55, t, { mood: 'joy', arms: 1 });
    confetti(t, b, 160);
  }
}],
['z1', PAPER, t => { // résumé
  title('À *retenir', t, T0('z1') - .1, 300, 112);
  const e = T0('z4'), m = io(pr(t, e - .1, .5));
  at(0, -m * 900, 1, 0, () => {
    card(480, 1, 'Répète tant que la condition est vraie', t, T0('z1'));
    card(650, 2, 'Condition testée avant chaque tour', t, T0('z2'));
    card(820, 3, 'Modifier la condition, sinon ∞', t, T0('z3'));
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
  const sy = ['while', '{ }', 'n', '( )', '< >', '!=', ':', '∞', '1000', '01'];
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
