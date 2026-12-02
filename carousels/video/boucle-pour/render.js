// node render.js → boucle-pour.mp4   |   node render.js --shots dossier → une image par ligne de narration
// Prérequis : Chrome, ffmpeg, puppeteer-core (ou PUPPETEER_PATH). Lancer voice.js avant.
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const pp = require(process.env.PUPPETEER_PATH || 'puppeteer-core'), TL = require('./timeline.js');
const FPS = 30, N = Math.ceil(TL.total * FPS), si = process.argv.indexOf('--shots');
(async () => {
  const b = await pp.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const open = async () => {
    const p = await b.newPage();
    p.on('pageerror', e => { console.error(e); process.exit(1); });
    await p.setViewport({ width: 1920, height: 1080 });
    await p.goto(require('url').pathToFileURL(path.join(__dirname, 'video.html')).href, { waitUntil: 'load' });
    const ko = await p.evaluate(async () => {
      for (const f of ['500 54px "IBM Plex Sans Arabic"', '400 44px Lexend', '600 44px Lexend', '700 44px Lexend', '500 44px "IBM Plex Mono"', '600 44px "IBM Plex Mono"'])
        if (!(await document.fonts.load(f, 'aه')).length) return f;
    });
    if (ko) throw new Error('police absente : ' + ko);
    return p;
  };
  if (si > -1) {
    const p = await open(), d = process.argv[si + 1];
    fs.mkdirSync(d, { recursive: true });
    for (const [i, l] of TL.lines.entries()) {
      await p.evaluate(t => seek(t), l.end);
      const over = await p.evaluate(() => [...document.querySelectorAll('.sc')].filter(s => s.style.display === 'flex' && (s.scrollHeight > s.clientHeight + 2 || s.scrollWidth > s.clientWidth + 2)).length);
      if (over) console.log('débordement :', l.id);
      await p.screenshot({ path: `${d}/${String(i).padStart(2, '0')}.png` });
    }
    return b.close();
  }
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-i', path.join(__dirname, 'voix.wav'),
    '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', path.join(__dirname, 'boucle-pour.mp4')], { stdio: ['pipe', 'inherit', 'inherit'] });
  const p = await open();
  for (let f = 0; f < N; f++) {
    await p.evaluate(t => seek(t), f / FPS);
    const im = await p.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(im)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 600 === 0) console.log(f, '/', N);
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on('close', c => c ? j(new Error('ffmpeg ' + c)) : r()));
  await b.close(); console.log('OK');
})().catch(e => { console.error(e); process.exit(1); });
