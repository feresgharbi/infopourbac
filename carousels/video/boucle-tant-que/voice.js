// Voix off ligne par ligne (voix Windows hors ligne), puis voix.wav, timeline.js/.json (avec l'enveloppe pour la bouche
// de la mascotte) et les sous-titres .srt.   Usage : node voice.js ["Microsoft Julie"]
const fs = require('fs'), path = require('path'), { execFileSync: x } = require('child_process');
const A = path.join(__dirname, 'audio'), TEMPO = 1.07, R = 48000;
const L = require('./script.js');
fs.rmSync(A, { recursive: true, force: true }); fs.mkdirSync(A);
fs.writeFileSync(A + '/lines.json', JSON.stringify(L.map(l => ({ id: l[0], text: l[3] || l[1] }))));
x('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'voice.ps1'), ...(process.argv[2] ? ['-Voice', process.argv[2]] : [])], { stdio: 'inherit' });
let t = .25;
const tl = [], pcm = [Buffer.alloc(Math.round(t * R) * 2)];
for (const l of L) {
  const trim = 'silenceremove=start_periods=1:start_threshold=-50dB';
  const b = x('ffmpeg', ['-v', 'error', '-i', `${A}/${l[0]}.wav`, '-af', `${trim},areverse,${trim},areverse,atempo=${TEMPO}`, '-f', 's16le', '-ac', '1', '-ar', String(R), '-'], { maxBuffer: 1e8 });
  const d = b.length / 2 / R;
  if (d < .4) throw new Error('audio vide : ' + l[0]);
  const gap = l[4] >= 2 ? l[4] : l[4] ? .6 : .26;
  const g = Buffer.alloc(Math.round(gap * R) * 2);
  tl.push({ id: l[0], fr: l[1], ar: l[2], t, d, end: t + d });
  pcm.push(b, g); t += d + g.length / 2 / R;
}
const all = Buffer.concat(pcm), env = [];
for (let f = 0; f < Math.ceil(t * 30); f++) {
  let s = 0, n = 0;
  for (let i = f * 1600; i < (f + 1) * 1600 && i * 2 + 1 < all.length; i += 4) { const v = all.readInt16LE(i * 2) / 32768; s += v * v; n++; }
  env.push(+Math.min(1, Math.sqrt(s / (n || 1)) * 7).toFixed(2));
}
fs.writeFileSync(A + '/v.raw', all);
x('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(R), '-ac', '1', '-i', A + '/v.raw', '-af', 'loudnorm=I=-15:TP=-1.5', '-ar', String(R), __dirname + '/voix.wav']);
const data = { total: t, lines: tl, env };
fs.writeFileSync(__dirname + '/timeline.json', JSON.stringify(data));
fs.writeFileSync(__dirname + '/timeline.js', 'var TL=' + JSON.stringify(data) + ';');
const f = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
for (const k of ['ar', 'fr']) fs.writeFileSync(path.join(__dirname, `boucle-tant-que.${k}.srt`), tl.map((l, i) => `${i + 1}\n${f(l.t)} --> ${f(l.end + .25)}\n${l[k]}\n`).join('\n'));
fs.rmSync(A, { recursive: true });
console.log('durée', t.toFixed(1), 's');
