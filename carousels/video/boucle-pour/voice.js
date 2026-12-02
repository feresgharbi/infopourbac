// Voix off ligne par ligne, puis timeline.js, voix.wav et les .srt.  Usage : node voice.js ["Microsoft Julie"]
const fs = require('fs'), path = require('path'), { execFileSync: x } = require('child_process');
const A = path.join(__dirname, 'audio');
fs.rmSync(A, { recursive: true, force: true }); fs.mkdirSync(A);
const L = require('./script.js');
fs.writeFileSync(A + '/lines.json', JSON.stringify(L.map(l => ({ id: l[0], text: l[3] || l[1] }))));
x('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(__dirname, 'voice.ps1'), ...(process.argv[2] ? ['-Voice', process.argv[2]] : [])], { stdio: 'inherit' });

const R = 48000; let t = .6;
const tl = [], pcm = [Buffer.alloc(Math.round(.6 * R) * 2)];
for (const l of L) {
  // Rogne les silences de la synthèse, puis pose une pause maîtrisée.
  const trim = 'silenceremove=start_periods=1:start_threshold=-50dB';
  const b = x('ffmpeg', ['-v', 'error', '-i', `${A}/${l[0]}.wav`, '-af', `${trim},areverse,${trim},areverse`, '-f', 's16le', '-ac', '1', '-ar', String(R), '-'], { maxBuffer: 1e8 });
  const d = b.length / 2 / R;
  if (d < .4) throw new Error('audio vide : ' + l[0]);
  const g = Buffer.alloc(Math.round((l[4] || .45) * R) * 2);
  tl.push({ id: l[0], fr: l[1], ar: l[2], t, d, end: t + d });
  pcm.push(b, g); t += d + g.length / 2 / R;
}
fs.writeFileSync(A + '/v.raw', Buffer.concat(pcm));
x('ffmpeg', ['-v', 'error', '-y', '-f', 's16le', '-ar', String(R), '-ac', '1', '-i', A + '/v.raw', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', String(R), path.join(__dirname, 'voix.wav')]);
fs.writeFileSync(path.join(__dirname, 'timeline.js'), 'var TL=' + JSON.stringify({ total: t, lines: tl }) + ';if(typeof module!=="undefined")module.exports=TL;');
const f = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
for (const k of ['ar', 'fr']) fs.writeFileSync(path.join(__dirname, `boucle-pour.${k}.srt`), tl.map((l, i) => `${i + 1}\n${f(l.t)} --> ${f(l.end + .25)}\n${l[k]}\n`).join('\n'));
fs.rmSync(A, { recursive: true });
console.log('durée', t.toFixed(1), 's');
