// Carrousel simple « كيفاش تراجع l'Info » (texte : reviser-contenu.js). Usage : node make-reviser.js
const path = require('path'), fs = require('fs');
const puppeteer = require(process.env.PUPPETEER_PATH || 'puppeteer-core');
const S = require('./reviser-contenu.js'), ID = '2-comment-reviser';
const FORMATS = { instagram: [1080, 1080, '60px 80px 50px'] }; // carré, pour Instagram et TikTok
const lt = s => s.replace(/(?:[0-9]+ )?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ’]*(?: [A-Za-zÀ-ÿ’]+)*/g, '<bdi dir="ltr">$&</bdi>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/ ؟/g, '&nbsp;؟');
const LOGO = '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#c8102e"/><path d="M15 12l-6 8 6 8M25 12l6 8-6 8" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const bot = (mood, red) => { const body = red ? '#fff' : '#c8102e', face = red ? '#c8102e' : '#fff'; return `<svg class="bot" viewBox="-140 -230 280 290" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#171a1f" stroke-width="13"><path d="M-32-6V44M32-6V44"/><path d="${mood === 'joy' ? 'M-84-70L-124-140M84-70L124-140' : 'M-84-70L-124-50M84-70L124-100'}"/><path d="M0-165V-196" stroke-width="8"/></g><circle cy="-202" r="17" fill="#ffc93c"/><rect x="-90" y="-168" width="180" height="166" rx="46" fill="${body}"/><path stroke="${face}" stroke-width="13" d="${mood === 'joy' ? 'M-58-96L-42-118L-26-96M26-96L42-118L58-96' : 'M-32-126L-56-106L-32-86M32-126L56-106L32-86'}"/><ellipse cy="-46" rx="25" ry="17" fill="#5c0413"/></svg>`; };
const page = (s, i, [w, h, pad]) => `<!doctype html><html lang="ar-TN" dir="rtl"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;600;700&family=Lexend:wght@500;600;700&display=swap"><style>
*{box-sizing:border-box;margin:0}body{width:${w}px;height:${h}px;overflow:hidden;padding:${pad};display:flex;flex-direction:column;background:${s.bg};color:${s.red ? '#fff' : '#171a1f'};font:500 54px/1.4 "IBM Plex Sans Arabic",Lexend}
bdi{font-family:Lexend;white-space:nowrap}.brand{direction:ltr;align-self:flex-end;display:flex;gap:16px;align-items:center;font:600 36px Lexend;color:#171a1f;background:#fff;border-radius:18px;padding:8px 22px 8px 10px}.brand svg{width:48px}.brand b{color:#c8102e}
main{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:24px}
h1{font-size:${i ? 104 : 136}px;line-height:1.25;font-weight:700;text-wrap:balance}em{font-style:normal;color:${s.red ? '#ffd766' : '#c8102e'}}p{text-wrap:balance}
.num{width:108px;height:108px;border-radius:50%;background:#171a1f;color:#fff;font:700 60px/108px Lexend;text-align:center}
.url{direction:ltr;background:#fff;color:#c8102e;font:700 88px/1 Lexend;letter-spacing:-.03em;border-radius:32px;padding:32px 38px 40px}
.bot{width:${i % 4 ? 220 : 270}px;align-self:flex-end}footer{display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:600}.dots{display:flex;gap:12px}.dots i{width:16px;height:16px;border-radius:8px;background:currentColor;opacity:.25}.dots .on{width:46px;opacity:1}
</style><body><div class="brand">${LOGO}<span>InfoPour<b>Bac</b></span></div><main>${s.num ? `<div class="num">${s.num}</div>` : ''}<h1>${lt(s.title)}</h1>${s.url ? `<div class="url">${s.url}</div>` : ''}<p>${lt(s.text)}</p>${bot(s.mood, s.red)}</main><footer><div class="dots">${S.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div><span>${i < S.length - 1 ? 'اسحب ←' : ''}</span></footer></body></html>`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); let ko = 0;
  for (const [fmt, F] of Object.entries(FORMATS)) {
    const dir = path.join(__dirname, fmt, ID); fs.mkdirSync(dir, { recursive: true });
    await p.setViewport({ width: F[0], height: F[1] });
    for (const [i, s] of S.entries()) {
      await p.setContent(page(s, i, F), { waitUntil: 'load' });
      const bad = await p.evaluate(async () => {
        for (const f of ['500 40px "IBM Plex Sans Arabic"', '600 40px "IBM Plex Sans Arabic"', '700 40px "IBM Plex Sans Arabic"', '500 40px Lexend', '600 40px Lexend', '700 40px Lexend']) if (!(await document.fonts.load(f, 'aه')).length) return 'police ' + f;
        await document.fonts.ready; const m = document.querySelector('main'), r = m.getBoundingClientRect();
        for (const e of m.children) { const q = e.getBoundingClientRect(); if (q.top < r.top || q.bottom > r.bottom || q.left < r.left - 2 || q.right > r.right + 2) return 'débordement ' + e.tagName; }
      });
      if (bad) { ko++; console.log(fmt, i + 1, bad); }
      await p.screenshot({ path: path.join(dir, `0${i + 1}.png`) });
    }
  }
  console.log(ko ? ko + ' slide(s) à revoir' : 'OK');
  await Promise.race([b.close(), new Promise(r => setTimeout(r, 5000))]); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
