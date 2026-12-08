// node voice.js && python mix.py && node render.js    |   node render.js --shots dossier
// Prérequis : Chrome, ffmpeg, numpy, puppeteer-core (ou PUPPETEER_PATH).
const path = require('path'), fs = require('fs'), { spawn, execFileSync } = require('child_process');
const pp = require(process.env.PUPPETEER_PATH || 'puppeteer-core'), TL = require('./timeline.json');
// --tn : sous-titres en dialecte tunisien (tn.js) au lieu de l'arabe standard
const TN = process.argv.includes('--tn') ? require('./tn.js') : null;
if (TN) for (const l of TL.lines) { if (!TN[l.id]) throw new Error('sous-titre tunisien manquant : ' + l.id); l.ar = TN[l.id]; }
const FPS = 30, N = Math.ceil(TL.total * FPS), W = 3, si = process.argv.indexOf('--shots'), OUT = path.join(__dirname, TN ? 'boucle-tant-que-tn.mp4' : 'boucle-tant-que.mp4');
if (TN) { const f = s => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace('.', ',');
  fs.writeFileSync(path.join(__dirname, 'boucle-tant-que.tn.srt'), TL.lines.map((l, i) => `${i + 1}\n${f(l.t)} --> ${f(l.end + .25)}\n${l.ar}\n`).join('\n')); }
(async () => {
  const bs = [];
  const open = async () => {
    const b = await pp.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true }); bs.push(b);
    const p = await b.newPage();
    p.on('pageerror', e => { console.error(e); process.exit(1); });
    await p.goto(require('url').pathToFileURL(path.join(__dirname, 'video.html')).href, { waitUntil: 'load' });
    const ko = await p.evaluate(async () => { for (const f of ['600 54px "IBM Plex Sans Arabic"', '500 44px Lexend', '600 44px Lexend', '700 44px Lexend', '600 44px "IBM Plex Mono"']) if (!(await document.fonts.load(f, 'aه→×')).length) return f; });
    if (ko) throw new Error('police absente : ' + ko);
    if (TN) await p.evaluate(ar => TL.lines.forEach((l, i) => { l.ar = ar[i]; }), TL.lines.map(l => l.ar));
    return p;
  };
  const shot = async (p, t) => Buffer.from(await p.evaluate(t => { seek(t); return cv.toDataURL('image/jpeg', .94).slice(23); }, t), 'base64');
  if (si > -1) {
    const p = await open(), d = process.argv[si + 1]; fs.mkdirSync(d, { recursive: true });
    for (const [i, l] of TL.lines.entries()) fs.writeFileSync(`${d}/${String(i).padStart(2, '0')}.jpg`, await shot(p, l.end - .05));
    return bs[0].close();
  }
  // Rendu en W tranches parallèles, puis assemblage avec le son
  await Promise.all([...Array(W).keys()].map(async k => {
    const a = Math.floor(N * k / W), z = Math.floor(N * (k + 1) / W), p = await open();
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', `${__dirname}/part${k}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = a; f < z; f++) {
      if (!ff.stdin.write(await shot(p, f / FPS))) await new Promise(r => ff.stdin.once('drain', r));
      if (f % 400 === 0) console.log(f, '/', N);
    }
    ff.stdin.end(); await new Promise((r, j) => ff.on('close', c => c ? j(new Error('ffmpeg ' + c)) : r()));
  }));
  for (const b of bs) await b.close();
  const list = path.join(__dirname, 'parts.txt'); fs.writeFileSync(list, [...Array(W).keys()].map(k => `file part${k}.mp4`).join('\n'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', list, '-i', path.join(__dirname, 'mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
  fs.rmSync(list); for (let k = 0; k < W; k++) fs.rmSync(`${__dirname}/part${k}.mp4`);
  console.log('OK');
})().catch(e => { console.error(e); process.exit(1); });
