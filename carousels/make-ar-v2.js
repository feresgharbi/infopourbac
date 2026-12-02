// Carrousel « bellech » — design v2 (nuit / sombre), même contenu que make-ar.js.
// Illustrations générées avec Swai (assets/bellech-*.png) ; texte rendu en HTML pour rester exact.
// Usage : node make-ar-v2.js   (puppeteer-core + Chrome installé ; PUPPETEER_PATH optionnel)
const path = require('path');
const fs = require('fs');
const puppeteer = require(process.env.PUPPETEER_PATH || 'puppeteer-core');

const SITE = 'infopourbac.com';
const OUT = __dirname;
const L = s => `<span class="lt">${s}</span>`;
const img = f => 'data:image/png;base64,' + fs.readFileSync(path.join(OUT, 'assets', f)).toString('base64');
const ASSETS = { bg: img('bellech-bg.png'), hero: img('bellech-hero.png'), phone: img('bellech-phone.png') };

// ------------------------------------------------------------ contenu (identique à make-ar.js / 1-bellech)
const CAROUSELS = [
  {
    id: '1-bellech-v2',
    slides: [
      { type: 'free', kicker: `Bac scientifique · Informatique`,
        price: `100% Gratuit`,
        title: `كل ${L("l'Info")} متاع الـ${L('Bac scientifique')}…<br><em>بلاش.</em>`,
        sub: `لا ${L('abonnement')}، لا تسجيل، لا كارت. تحلّ ${L('infopourbac.com')} و تقرا.` },
      { title: `« ${L('Gratuit')} » عندنا يعني <em>بلاش بالحق</em>`, body: `<div class="list check">
          <div><i>✓</i><div><b>${L('11 cours')} كاملين</b><span>كل برنامج الـ${L('Info')} متاع الـ${L('Bac scientifique')}، من أول ${L('cours')} حتى للآخر.</span></div></div>
          <div><i>✓</i><div><b>الخوارزميات و الأمثلة</b><span>${L('Algorithme')} و ${L('Python')} جنب بعضهم، مع الحلول.</span></div></div>
          <div><i>✓</i><div><b>قاموس المصطلحات</b><span>كل كلمة بالفرنسية مشروحة بالدارجة.</span></div></div>
          <div><i>✓</i><div><b>ما فيهاش ${L('version premium')}</b><span>ما تلقاش ${L('cours')} مسكّر ولّا « ادفع باش تكمّل ».</span></div></div></div>` },
      { title: `كيفاش تقرا على ${L('InfoPourBac')} ؟`, body: `<div class="cards3">
          <div><b>💰 الثمن : ${L('100% Gratuit')}</b><span>ما تخلّص شي، لا توّا لا بعد. الموقع بلاش لكل الناس.</span></div>
          <div><b>🕐 الوقت : ${L('24h/24')}</b><span>تقرا وقت ما تحب، الليل ولّا النهار، بالسرعة اللي تريّحك.</span></div>
          <div><b>📱 البلاصة : تليفونك ولّا ${L('PC')}</b><span>تحلّ الموقع وين ما كنت، في الدار ولّا في الكار.</span></div>
          <div><b>📚 البرنامج : كل برنامج الـ${L('Bac')}</b><span>${L('11 cours')} بنفس ترتيب البرنامج الرسمي، من أول ${L('cours')} حتى للآخر.</span></div></div>` },
      { title: `علاش الموقع ${L('Gratuit')} ؟`, body: `<p>خاطر الـ<b>${L('Info')}</b> ماهيش صعيبة، أما غالية باش تتعلّمها. تلميذ في تونس ما يلزمش <b>يطيح في الـ${L('Bac')}</b> خاطر ما عندوش فلوس باش يعمل ${L("étude")}.</p>
          <p>الموقع معمول من تونسي، لتلامذة تونس. <b>لا إشهار، لا بيع ${L('cours')}، لا جمع معلومات.</b></p>
          <div class="tipline"><b>الهدف :</b> أي تلميذ ${L('Bac scientifique')}، في أي ولاية، عندو نفس الـ${L('cours')} المشروحة بالساهل.</div>` },
      { type: 'cta', title: `${L('Gratuit')}. توّا. <em>لكل تلامذة الـ${L('Bac scientifique')}.</em>`,
        sub: `حلّ الموقع من التليفون و ابدا من أوّل ${L('cours')}. ما تخلّص شي، ما تسجّل شي.`,
        chips: [L('100% Gratuit'), L('Bac scientifique'), 'بلا تسجيل', 'بلا إشهار', L('11 cours')],
        save: `عندك صاحبك يقرا ${L('Bac scientifique')} و يخمّم في الـ${L("étude")} ؟ ابعثلو الموقع 🎓` },
    ],
  },
];

// ------------------------------------------------------------ gabarit
const FORMATS = {
  instagram: { w: 1080, h: 1350, pad: '72px 84px 70px 84px', scale: 1 },
  tiktok: { w: 1080, h: 1920, pad: '180px 84px 390px 84px', scale: 1.05 },
};
const LOGO = '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#e11d3c"/><path d="M15 12l-6 8 6 8M25 12l6 8-6 8" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function page(slide, i, n, fmt) {
  const F = FORMATS[fmt];
  const last = i === n - 1;
  const tk = fmt === 'tiktok';
  let main, art = '';
  if (slide.type === 'free') {
    art = `<img class="art hero" src="${ASSETS.hero}">`;
    main = `<div class="cover"><p class="kicker"><span class="flag"></span>${L(slide.kicker)}</p>
      <div class="price"><b>${slide.price}</b>${slide.label ? `<span>${slide.label}</span>` : ''}</div>
      <h1>${slide.title}</h1><p class="sub">${slide.sub}</p></div>`;
  } else if (slide.type === 'cta') {
    art = `<img class="art phone" src="${ASSETS.phone}">`;
    main = `<div class="cta"><h2>${slide.title}</h2><p class="sub">${slide.sub}</p>
      <div class="url">${SITE}</div><div class="chips">${slide.chips.map(c => `<span>${c}</span>`).join('')}</div>
      <p class="save">${slide.save}</p></div>`;
  } else {
    main = `<h2><span class="num">${String(i + 1).padStart(2, '0')}</span><span>${slide.title}</span></h2><div class="body">${slide.body}</div>`;
  }
  return `<!doctype html><html lang="ar-TN" dir="rtl"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Lexend:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap">
<style>
*{box-sizing:border-box}
html,body{margin:0}
body{width:${F.w}px;height:${F.h}px;overflow:hidden;font-family:"IBM Plex Sans Arabic",Lexend,sans-serif;color:#f4f1ea;background:#0b1120 url(${ASSETS.bg}) center/cover no-repeat;
 position:relative;font-size:${38 * F.scale}px;line-height:1.6}
body::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,17,32,.35),rgba(11,17,32,.1) 35%,rgba(11,17,32,.55));pointer-events:none}
.frame{position:absolute;inset:0;padding:${F.pad};display:flex;flex-direction:column;z-index:2}
.art{position:absolute;z-index:1;pointer-events:none;mix-blend-mode:lighten;
 -webkit-mask-image:linear-gradient(90deg,#000 50%,transparent 96%),linear-gradient(180deg,transparent 0,#000 18%,#000 88%,transparent 100%);-webkit-mask-composite:source-in;mask-composite:intersect}
.art.hero{left:-30px;bottom:${tk ? 400 : 60}px;width:${tk ? 500 : 500}px}
.art.phone{left:-50px;bottom:${tk ? 230 : 110}px;width:${tk ? 560 : 520}px}
.lt{direction:ltr;unicode-bidi:isolate;font-family:Lexend,sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:${tk ? 70 : 44}px}
.brand{display:flex;align-items:center;gap:18px;font-weight:600;font-size:38px;direction:ltr;font-family:Lexend;color:#fff}
.brand svg{width:56px;height:56px}.brand b{color:#ff4d6a;font-weight:600}
.count{font-family:"IBM Plex Mono";font-size:30px;color:#c9d1e3;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.14);border-radius:999px;padding:6px 22px;direction:ltr}
.main{flex:1;display:flex;flex-direction:column;justify-content:${slide.type || tk ? 'center' : 'flex-start'};min-height:0;position:relative}
.cover,.cta{display:flex;flex-direction:column;align-items:flex-start;${slide.type && !tk ? 'margin-bottom:60px' : ''}}
h1{font-size:${tk ? 84 : 92}px;line-height:1.22;margin:0 0 36px;font-weight:700;color:#fff;text-shadow:0 10px 40px rgba(11,17,32,.9)}
h1 em,h2 em{font-style:normal;color:#ff4d6a}
h2{font-size:${56 * F.scale}px;line-height:1.3;margin:0 0 32px;font-weight:600;color:#fff;display:flex;gap:24px;align-items:flex-start}
h2>span:last-child{text-wrap:balance}
.num{direction:ltr;font:600 ${30 * F.scale}px/1 "IBM Plex Mono";color:#ffb547;border:2px solid rgba(255,181,71,.5);border-radius:12px;padding:12px 14px;margin-top:14px;flex:none}
.kicker{display:inline-flex;align-items:center;gap:16px;font-size:30px;font-weight:500;color:#e6e9f2;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.16);border-radius:999px;padding:10px 14px 10px 28px;margin:0 0 40px;backdrop-filter:blur(8px)}
.flag{width:44px;height:30px;border-radius:6px;background:#e11d3c;position:relative}.flag::after{content:"";position:absolute;left:13px;top:6px;width:18px;height:18px;border-radius:50%;background:#fff}
.sub{font-size:${40 * F.scale}px;color:#c9d1e3;font-weight:300;margin:0;text-shadow:0 6px 30px rgba(11,17,32,.95)}
.cover .sub{max-width:${tk ? 700 : 700}px}
.body p{margin:0 0 30px;color:#d5dbe8;font-weight:300}
.body b,.sub b,.tipline b{font-weight:600;color:#fff}
.tipline{background:rgba(225,29,60,.14);border:2px solid rgba(255,77,106,.4);border-right:8px solid #ff4d6a;border-radius:16px;padding:22px 28px;font-size:${34 * F.scale}px;margin-top:10px;color:#f4f1ea}
.cards3{display:flex;flex-direction:column;gap:18px;margin-bottom:20px}
.cards3 div{background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.12);border-radius:22px;padding:20px 30px;backdrop-filter:blur(10px)}
.cards3 b{display:block;font-size:38px;color:#ffb547;margin-bottom:4px}
.cards3 span{font-size:${32 * F.scale}px;color:#d5dbe8;font-weight:300}
.list{display:flex;flex-direction:column;gap:${tk ? 30 : 20}px}
.list>div{display:flex;gap:22px;align-items:flex-start;background:rgba(255,255,255,.06);border:2px solid rgba(255,255,255,.12);border-radius:22px;padding:20px 24px;backdrop-filter:blur(10px)}
.list i{flex:none;width:58px;height:58px;border-radius:50%;background:#e11d3c;color:#fff;font:600 30px/58px Lexend;text-align:center;font-style:normal;direction:ltr}
.list b{display:block;font-size:36px;color:#fff;margin-bottom:2px}
.list span{font-size:${30 * F.scale}px;color:#d5dbe8;font-weight:300}
.list.check i{background:#22c55e;color:#06130b;font-size:34px}
.price~h1{font-size:${tk ? 78 : 84}px;margin-bottom:30px;max-width:910px}
.price{display:flex;align-items:center;gap:30px;margin:0 0 40px}
.price b{direction:ltr;font:700 ${tk ? 104 : 100}px/1 Lexend;color:#0b1120;background:#ffb547;border-radius:28px;padding:22px 40px 30px;letter-spacing:-.02em;box-shadow:0 0 0 10px rgba(255,181,71,.18),0 30px 60px -20px rgba(255,181,71,.6);transform:rotate(-3deg)}
.price span{font-size:34px;font-weight:500;color:#e6e9f2;max-width:300px;line-height:1.4}
h1 .lt,h2 .lt{white-space:nowrap}
.price span .lt,.chips span .lt{background:none;border:0;padding:0;font-size:inherit;color:inherit}
.price strong .lt{font:inherit;color:inherit}
.price strong{display:block;font:700 64px/1.1 Lexend;color:#ffb547;letter-spacing:.02em;margin-bottom:6px}
.cta{gap:32px}
.cta h2{font-size:${80 * F.scale}px;margin:0;display:block}
.cta .sub{max-width:${tk ? 820 : 720}px}
.url{direction:ltr;font:600 ${46 * F.scale}px "IBM Plex Mono";background:#e11d3c;color:#fff;border-radius:20px;padding:24px 36px;box-shadow:0 0 0 10px rgba(225,29,60,.18),0 20px 40px -14px #e11d3c}
.chips{display:flex;flex-wrap:wrap;gap:16px;max-width:${tk ? 760 : 800}px}
.chips span{background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.18);border-radius:999px;padding:10px 26px;font-size:30px;font-weight:500;color:#f4f1ea}
.save{font-size:32px;color:#aeb7cb;margin:0;max-width:${tk ? 760 : 660}px}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:36px;font-size:30px;color:#aeb7cb}
.dots{display:flex;gap:12px}.dots i{width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,.22)}.dots i.on{background:#ffb547;width:44px;border-radius:8px}
.swipe{font-weight:500;color:#ffb547}
.site{direction:ltr;font-family:Lexend}
</style></head><body>${art}<div class="frame">
<div class="top"><div class="brand">${LOGO}<span>Info<b>Pour</b>Bac</span></div><div class="count">${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</div></div>
<div class="main">${main}</div>
<div class="foot"><div class="dots">${Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
<span class="${last ? 'site' : 'swipe'}">${last ? SITE : '👈 اسحب'}</span></div>
</div></body></html>`;
}

(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
  const p = await b.newPage();
  const problems = [];
  await p.setViewport({ width: 1080, height: 1350, deviceScaleFactor: 1 });
  await p.setContent(page(CAROUSELS[0].slides[0], 0, 5, 'instagram'), { waitUntil: 'domcontentloaded' });
  await p.evaluate(() => new Promise(r => setTimeout(r, 4000)));
  for (const fmt of Object.keys(FORMATS)) {
    const F = FORMATS[fmt];
    await p.setViewport({ width: F.w, height: F.h, deviceScaleFactor: 1 });
    for (const c of CAROUSELS) {
      const dir = path.join(OUT, fmt, c.id);
      fs.mkdirSync(dir, { recursive: true });
      for (let i = 0; i < c.slides.length; i++) {
        await p.setContent(page(c.slides[i], i, c.slides.length, fmt), { waitUntil: 'domcontentloaded' });
        await p.evaluate(() => Promise.race([Promise.all([
          document.fonts.load('700 40px "IBM Plex Sans Arabic"'), document.fonts.load('600 40px "IBM Plex Sans Arabic"'),
          document.fonts.load('300 40px "IBM Plex Sans Arabic"'), document.fonts.load('400 40px "IBM Plex Sans Arabic"'),
          document.fonts.load('600 40px Lexend'), document.fonts.load('500 40px Lexend'), document.fonts.load('400 40px Lexend'),
          document.fonts.load('600 40px "IBM Plex Mono"'), document.fonts.load('500 40px "IBM Plex Mono"'),
        ]).then(() => document.fonts.ready), new Promise(r => setTimeout(r, 8000))]));
        const over = await p.evaluate(() => {
          const m = document.querySelector('.main'), f = document.querySelector('.foot');
          const wide = [...document.querySelectorAll('.main *')].some(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth - 40 || r.left < 40; });
          return m.scrollHeight > m.clientHeight + 2 || wide || f.getBoundingClientRect().bottom > innerHeight;
        });
        if (over) problems.push(`${fmt}/${c.id}/${i + 1}`);
        await p.screenshot({ path: path.join(dir, String(i + 1).padStart(2, '0') + '.png') });
      }
    }
  }
  console.log('débordements :', problems.length ? problems : 'aucun');
  await b.close();
})();
