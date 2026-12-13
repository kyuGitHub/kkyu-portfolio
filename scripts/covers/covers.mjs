// Renders monochrome case cover art (1600x1000) with Playwright.
// Usage: node scripts/covers/covers.mjs <outDir>   (needs playwright; output PNGs are converted to webp separately)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const out = process.argv[2] || '.';
const grain = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const base = (inner, label, sub) => `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css">
<style>
*{box-sizing:border-box;margin:0}
body{width:1600px;height:1000px;background:#171719;color:#f7f7f8;font-family:Pretendard,sans-serif;position:relative;overflow:hidden}
body:after{content:"";position:absolute;inset:0;background-image:${grain};opacity:.09}
.lab{position:absolute;left:88px;bottom:80px;font:900 64px/1 Archivo;font-stretch:125%;letter-spacing:-.02em;text-transform:uppercase}
.sub{position:absolute;left:92px;bottom:168px;font:600 26px/1 Pretendard;color:#989ba2;letter-spacing:.02em}
.mk{position:absolute;right:88px;top:80px;font:900 22px/1 Archivo;font-stretch:125%;color:#5a5c63}
svg{position:absolute;inset:0}
</style></head><body>${inner}<div class="sub">${sub}</div><div class="lab">${label}</div><div class="mk">KKYU</div></body></html>`;

const covers = {
  // 4 systems merge into 1
  integration: base(`<svg width="1600" height="1000" viewBox="0 0 1600 1000" fill="none">
    ${[[640,150],[820,150],[640,330],[820,330]].map(([x,y])=>`<rect x="${x}" y="${y}" width="150" height="150" stroke="#f7f7f8" stroke-width="3"/>`).join('')}
    <path d="M1010 305 H1120" stroke="#f7f7f8" stroke-width="3"/><path d="M1104 289 L1122 305 L1104 321" stroke="#f7f7f8" stroke-width="3"/>
    <rect x="1160" y="150" width="330" height="330" fill="#f7f7f8"/>
    <text x="1325" y="330" text-anchor="middle" font-family="Archivo" font-stretch="125%" font-weight="900" font-size="64" fill="#171719">ONE</text>
  </svg>`, 'ONE SYSTEM', '통합시스템 구축 총괄 PM'),
  // in-house team: spend bars growing over time
  inhouse: base(`<svg width="1600" height="1000" viewBox="0 0 1600 1000" fill="none">
    ${Array.from({length:12},(_,i)=>{const h=40+Math.round(Math.pow(i/11,1.6)*330);return `<rect x="${620+i*72}" y="${560-h}" width="44" height="${h}" fill="${i>8?'#f7f7f8':'#5a5c63'}"/>`}).join('')}
    <path d="M600 560 H1500" stroke="#46474c" stroke-width="2"/>
  </svg>`, 'IN-HOUSE GROWTH', '대행사 없이 직접 운영한 광고 운영팀'),
  // behaviour events as a dot matrix
  data: base(`<svg width="1600" height="1000" viewBox="0 0 1600 1000">
    ${Array.from({length:24*18},(_,k)=>{const c=k%24,r=Math.floor(k/24);const on=((c*7+r*13)%11)<4;const x=640+c*36,y=120+r*24;return `<circle cx="${x}" cy="${y}" r="${on?7:4}" fill="${on?'#f7f7f8':'#3a3b40'}"/>`}).join('')}
  </svg>`, '432 EVENTS', '데이터 파이프라인 구축과 고객경험 개선'),
  // compliance: stacked documents with a check
  regulation: base(`<svg width="1600" height="1000" viewBox="0 0 1600 1000" fill="none">
    <rect x="860" y="190" width="380" height="460" stroke="#5a5c63" stroke-width="3"/>
    <rect x="820" y="150" width="380" height="460" fill="#171719" stroke="#989ba2" stroke-width="3"/>
    <rect x="780" y="110" width="380" height="460" fill="#f7f7f8"/>
    ${[170,220,270,320,370].map(y=>`<rect x="830" y="${y}" width="${y===370?160:280}" height="14" fill="#c2c4c8"/>`).join('')}
    <circle cx="1100" cy="480" r="62" fill="#171719"/><path d="M1072 480 L1092 500 L1130 460" stroke="#f7f7f8" stroke-width="10" stroke-linecap="square"/>
  </svg>`, 'BY DESIGN', '규제를 화면과 프로세스에 녹이기'),
};

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
for (const [name, html] of Object.entries(covers)) {
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/cover-${name}.png` });
  console.log('cover', name);
}
await b.close();
