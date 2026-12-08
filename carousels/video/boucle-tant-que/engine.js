// Outils de dessin. Toute image est une fonction pure de t (rendu déterministe).
const W = 1080, H = 1920, CX = 505; // CX décalé à gauche : les boutons TikTok couvrent le bord droit
const cv = document.getElementById('c'), g = cv.getContext('2d', { willReadFrequently: true });
const L = Object.fromEntries(TL.lines.map(l => [l.id, l]));
const T0 = k => L[k].t, cl = x => Math.min(1, Math.max(0, x));
const pr = (t, a, d) => cl((t - a) / d);
const out = x => 1 - (1 - x) ** 3, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
const mix = (a, b, p) => a + (b - a) * p;
const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const RED = '#c8102e', INK = '#171a1f', PAPER = '#fbfaf6', GREEN = '#1f8a4c', YEL = '#ffc93c', BLUE = '#1f5fa8', DARK = '#1d2128';

function at(x, y, s, r, fn, a = 1) {
  if (s <= 0 || a <= 0) return;
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.globalAlpha *= a; fn(); g.restore();
}
function rr(x, y, w, h, r, fill, stroke, lw = 5) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function txt(s, x, y, size, color = INK, w = 600, font = 'Lexend', align = 'center') {
  g.direction = 'ltr'; g.font = `${w} ${size}px "${font}"`; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = color; g.fillText(s, x, y);
}
const mono = (s, x, y, size, color, align = 'center') => txt(s, x, y, size, color, 600, 'IBM Plex Mono', align);
// Titre : les mots jaillissent l'un après l'autre
function title(words, t, t0, y, size = 84, base = INK, hot = RED) {
  g.font = `700 ${size}px Lexend`;
  const ws = words.split(' ').map(w => ({ s: w.replace(/\*/g, ''), hot: w[0] === '*' })), sp = size * .27;
  const tot = ws.reduce((a, w) => a + (w.w = g.measureText(w.s).width), 0) + sp * (ws.length - 1);
  const k = Math.min(1, 900 / tot); let x = CX - tot * k / 2;
  ws.forEach((w, i) => {
    const p = pr(t, t0 + i * .09, .4), xx = x + w.w * k / 2;
    at(xx, y + (1 - out(p)) * 40, back(p) * k, (1 - p) * -.2, () => txt(w.s, 0, 0, size, w.hot ? hot : base, 700));
    x += (w.w + sp) * k;
  });
}
// Code : segments balisés k|mot-clé, b|fonction, n|nombre
function code(lines, x, y, size, { w = 890, reveal = 1e9, hl = -1, light = false, name = 'Python', h, glow = 0 } = {}) {
  const lh = size * 1.6, hh = h || 84 + lines.length * lh + 30;
  const C = light ? { k: '#a3123a', b: INK, n: '#a34f06', d: INK } : { k: '#d6a2ff', b: '#8ab4ff', n: '#ffab70', d: '#e6e8ec' };
  g.save(); g.shadowColor = glow ? `rgba(255,201,60,${glow})` : 'rgba(0,0,0,.28)'; g.shadowBlur = glow ? 70 : 34; g.shadowOffsetY = glow ? 0 : 14;
  rr(x, y, w, hh, 30, light ? '#fff' : DARK); g.restore();
  ['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x + 40 + i * 34, y + 40, 11, 0, 7); g.fill(); });
  txt(name, x + w - 36, y + 41, 30, light ? '#6a707a' : '#a3abb8', 500, 'Lexend', 'right');
  if (hl >= 0) { const hy = y + 84 + hl * lh; g.fillStyle = 'rgba(255,60,90,.36)'; g.fillRect(x, hy, w, lh); g.fillStyle = '#ff5c72'; g.fillRect(x, hy, 10, lh); }
  g.font = `600 ${size}px "IBM Plex Mono"`; const cw = g.measureText('0').width;
  let n = 0;
  lines.forEach((ln, i) => {
    let cx = x + 38;
    for (const [c, s] of ln) {
      const vis = s.slice(0, Math.max(0, Math.floor(reveal - n)));
      if (vis) mono(vis, cx, y + 84 + (i + .5) * lh, size, C[c], 'left');
      n += s.length; cx += s.length * cw;
      if (n > reveal && vis.length && reveal < 900) { g.fillStyle = YEL; g.fillRect(cx - (s.length - vis.length) * cw + 4, y + 84 + (i + .15) * lh, 6, lh * .7); }
    }
  });
  return { cw, lh, hh, pos: (li, ch) => [x + 38 + (ch + .5) * cw, y + 84 + (li + .5) * lh] };
}
// Python tokenisé : mots-clés, fonctions, nombres
const KW = /^(while|for|in|if|else|and|or|not|print|range|int|input)$/;
const py = s => s.split(/(\w+)/).filter(Boolean).map(w => [KW.test(w) ? (/^(print|range|int|input)$/.test(w) ? 'b' : 'k') : /^\d+$/.test(w) ? 'n' : 'd', w]);
const FOR = (...a) => [['k', 'for'], ['d', ' i '], ['k', 'in'], ['d', ' '], ['b', 'range'], ['d', '('], ...a.flatMap((n, i) => [...(i ? [['d', ', ']] : []), ['n', String(n)]]), ['d', '):']];
const PRI = s => [['d', '    '], ['b', 'print'], ['d', `(${s})`]];

// Mascotte : le logo InfoPourBac devenu personnage (yeux < >), bouche calée sur la voix
function bot(x, y, s, t, { mood = 'ok', rot = 0, run = 0, sq = 0, label, flip = 1, arms } = {}) {
  const env = TL.env[Math.floor(t * 30)] || 0, bl = (t % 3.1) < .13, bob = Math.sin(t * 5) * 4;
  at(x, y, s, rot, () => {
    g.scale(flip * (1 + sq * .5), 1 - sq); g.lineCap = g.lineJoin = 'round';
    const sw = run ? Math.sin(t * 18) * 26 * run : 0;
    g.strokeStyle = INK; g.lineWidth = 13;
    g.beginPath(); g.moveTo(-32, -6); g.lineTo(-32 + sw, 38 - Math.max(0, sw) * .5); g.moveTo(32, -6); g.lineTo(32 - sw, 38 - Math.max(0, -sw) * .5); g.stroke();
    const up = arms ?? (run ? .1 + .3 * Math.sin(t * 18) : Math.sin(t * 4) * .15);
    g.beginPath(); g.moveTo(-84, -70 + bob); g.lineTo(-124, -50 - up * 90 + bob); g.moveTo(84, -70 + bob); g.lineTo(124, -50 - (arms !== undefined ? up : -up) * 90 + bob); g.stroke();
    g.translate(0, bob * .6);
    g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, -165); g.lineTo(0, -196); g.stroke();
    g.fillStyle = YEL; g.beginPath(); g.arc(0, -202, 14 + env * 7, 0, 7); g.fill();
    rr(-90, -168, 180, 166, 46, RED); rr(-90, -168, 180, 80, 46, 'rgba(255,255,255,.10)');
    g.strokeStyle = '#fff'; g.lineWidth = 13;
    g.beginPath();
    if (bl) { g.moveTo(-56, -106); g.lineTo(-26, -106); g.moveTo(26, -106); g.lineTo(56, -106); }
    else if (mood === 'bad') { g.moveTo(-54, -124); g.lineTo(-30, -92); g.moveTo(-30, -124); g.lineTo(-54, -92); g.moveTo(54, -124); g.lineTo(30, -92); g.moveTo(30, -124); g.lineTo(54, -92); }
    else if (mood === 'joy') { g.moveTo(-58, -96); g.lineTo(-42, -118); g.lineTo(-26, -96); g.moveTo(26, -96); g.lineTo(42, -118); g.lineTo(58, -96); }
    else { g.moveTo(-32, -126); g.lineTo(-56, -106); g.lineTo(-32, -86); g.moveTo(32, -126); g.lineTo(56, -106); g.lineTo(32, -86); }
    g.stroke();
    g.fillStyle = '#5c0413'; g.beginPath();
    if (mood === 'bad') g.ellipse(0, -44, 20, 10 + env * 10, 0, 0, 7); else g.ellipse(0, -48, 22 + env * 6, 6 + env * 20, 0, 0, 7);
    g.fill();
    if (label !== undefined) { g.scale(flip, 1); rr(-40, -290, 80, 76, 22, YEL); mono(String(label), 0, -250, 52, INK); }
    if (mood === 'bad') { g.fillStyle = '#7ec8ff'; g.beginPath(); g.ellipse(86, -150 + (t * 120) % 60, 9, 15, 0, 0, 7); g.fill(); }
  });
}
function tile(x, y, n, p, { on = 0, bad = 0, s = 96, dy = 0 } = {}) {
  at(x, y + dy, back(p), 0, () => {
    rr(-s / 2, -s / 2 + 9, s, s, 24, bad ? '#8f0a20' : on ? '#12602f' : '#d3d0c7');
    rr(-s / 2, -s / 2, s, s, 24, bad ? '#ffdfe4' : on ? GREEN : '#fff');
    mono(String(n), 0, 2, s * .5, bad ? RED : on ? '#fff' : INK);
    if (bad) { g.strokeStyle = 'rgba(200,16,46,.4)'; g.lineWidth = 10; g.lineCap = 'round'; const q = s * .36 * bad; g.beginPath(); g.moveTo(-q, -q); g.lineTo(q, q); g.moveTo(q, -q); g.lineTo(-q, q); g.stroke(); }
  });
}
function card(y, n, s, t, t0, bg = '#fff') {
  const p = pr(t, t0, .5);
  at(CX + (1 - out(p)) * (n % 2 ? -700 : 700), y, 1, (1 - out(p)) * (n % 2 ? -.15 : .15), () => {
    g.save(); g.shadowColor = 'rgba(0,0,0,.18)'; g.shadowBlur = 26; g.shadowOffsetY = 10; rr(-445, -58, 890, 116, 34, bg); g.restore();
    const b = 1 + .12 * Math.sin(t * 6) * (1 - pr(t, t0 + 2, 1)); at(-365, 0, b, 0, () => { g.fillStyle = RED; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); txt(n, 0, 3, 42, '#fff', 700); });
    g.font = '600 46px Lexend'; const k = Math.min(1, 700 / g.measureText(s).width);
    txt(s, -295, 2, 46 * k, INK, 600, 'Lexend', 'left');
  }, p > 0 ? 1 : 0);
}
function confetti(t, t0, n = 130) {
  const d = t - t0; if (d < 0 || d > 4) return;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * (.1 + .8 * rnd(i)), v = 700 + 1100 * rnd(i + 500);
    const x = CX + Math.cos(a) * v * d * .7, y = 950 + Math.sin(a) * v * d + 900 * d * d;
    at(x, y, 1, d * 8 * (rnd(i + 9) - .5), () => { g.fillStyle = [RED, YEL, GREEN, BLUE, '#ff7ab6'][i % 5]; g.fillRect(-13, -8, 26, 16 * Math.abs(Math.cos(d * 7 + i))); }, cl(4 - d));
  }
}
function ring(x, y, t, t0, c = YEL) {
  const p = pr(t, t0, .6); if (p <= 0 || p >= 1) return;
  g.save(); g.globalAlpha = 1 - p; g.strokeStyle = c; g.lineWidth = 22 * (1 - p) + 1; g.beginPath(); g.arc(x, y, 40 + 240 * out(p), 0, 7); g.stroke(); g.restore();
}
// Sous-titre arabe : découpé en mots, le code reste un bloc de gauche à droite
// Bloc gauche-à-droite : code, et suites de mots latins (« la boucle Tant que ») gardées ensemble
const RX = /Tant que n < 1000 Faire|while n < 1000|n = \d+|\d+ [<≠] \d+|[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*(?:\.com)?(?: [A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'-]*(?:\.com)?)*/g;
function words(s) {
  const o = []; let i = 0;
  const ar = x => { for (const m of x.matchAll(/(\s*)(\S+)(?=(\s*))/g)) o.push({ s: m[2], gap: m[1].length > 0 || (o.length > 0 && o[o.length - 1].sp), sp: false }); if (/\s$/.test(x) && o.length) o[o.length - 1].sp = true; };
  for (const m of s.matchAll(RX)) { ar(s.slice(i, m.index)); o.push({ s: m[0], code: 1, gap: !!(o.length && o[o.length - 1].sp) }); i = m.index + m[0].length; }
  ar(s.slice(i)); return o;
}
function subtitle(t) {
  const l = TL.lines.findLast(l => t >= l.t - .08); if (!l || t > l.end + .5) return;
  const F = 54, ws = words(l.ar), font = w => `600 ${F}px "IBM Plex Sans Arabic", Lexend`;
  g.font = font(); const sp = 17, lines = [[]]; let cur = 0;
  for (const w of ws) w.w = g.measureText(w.s).width;
  for (const [i, w] of ws.entries()) {
    // on ne coupe qu'entre deux mots séparés par une espace : « بالـ » + « algorithme » forment un seul bloc
    let grp = w.w; for (let j = i + 1; j < ws.length && !ws[j].gap; j++) grp += ws[j].w;
    const a = w.gap ? sp : 0;
    if (w.gap && cur + a + grp > 800) { lines.push([]); cur = 0; w.gap = false; }
    cur += (w.gap ? sp : 0) + w.w; lines.at(-1).push(w);
  }
  const lh = 80, ww = lines.map(a => a.reduce((s, w) => s + w.w + (w.gap ? sp : 0), 0)), bw = Math.max(...ww) + 90, bh = lines.length * lh + 44, cy = 1285 + bh / 2;
  const p = pr(t, l.t - .08, .25);
  at(CX, cy, .85 + .15 * back(p), 0, () => {
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; rr(-bw / 2, -bh / 2, bw, bh, 34, '#14161a'); g.restore();
    let n = 0;
    lines.forEach((ln, k) => {
      let x = ww[k] / 2;
      for (const w of ln) {
        if (w.gap) x -= sp;
        const q = pr(t, l.t - .04 + n++ * Math.min(.12, l.d * .5 / ws.length), .2);
        at(x - w.w / 2, -bh / 2 + 22 + (k + .5) * lh + (1 - out(q)) * 26, 1, 0, () => {
          g.font = font(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = w.code ? 'ltr' : 'rtl'; g.fillStyle = w.code ? YEL : '#fff'; g.fillText(w.s, 0, 2);
        }, q);
        x -= w.w;
      }
    });
  }, p);
}
