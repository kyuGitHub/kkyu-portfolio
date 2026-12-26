// Shared layout and helpers for src/pages/*.mjs
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const F = JSON.parse(readFileSync(join(root, 'data/facts.json'), 'utf8'));
export const SITE = 'https://kkyu-portfolio.vercel.app';
export const EMAIL = 'hukami6472@gmail.com';
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/kkyu64',
  github: 'https://github.com/kyuGitHub',
  diary: 'https://diary-puce-nine.vercel.app/',
  ab180: 'https://cshub.ab180.co/ko/case-studies/ui-ux',
  zdnet: 'https://zdnet.co.kr/view/?no=20201026151142',
};

export const icon = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
};

// Film date stamps live in HTML (not baked into images) so they never get cropped
export const STAMPS = {
  '/assets/img/thumb/loan-comparison.webp': "'18 LOAN COMPARISON",
  '/assets/img/thumb/toss-webview.webp': "'26 WEB-VIEW-IN TOSS",
  '/assets/img/thumb/inhouse-marketing.webp': "'18 IN-HOUSE MARKETING",
  '/assets/img/thumb/mobile-banking-dark.webp': "'19 MOBILE BANKING 0→1",
  '/assets/img/work/cover-data.webp': "'21 DATA PLATFORM",
  '/assets/img/work/cover-integration.webp': "'26 4→1 SYSTEM",
  '/assets/img/work/cover-regulation.webp': "'25 REGULATION",
  '/assets/img/work/secondbrain-1.webp': "'25 SECOND BRAIN",
  '/assets/img/work/knellgrave-1.webp': "'26 KNELLGRAVE",
  '/assets/img/work/admin-generator.webp': "'26 ADMIN GENERATOR",
  '/assets/img/work/project-hub.webp': "'26 PROJECT HUB",
  '/assets/img/work/process-design.webp': "'26 PROCESS",
};
const SCREENS = new Set([]);
export const stamp = src => STAMPS[src] ? `<span class="stamp${SCREENS.has(src) ? ' stamp--screen' : ''}" aria-hidden="true">${SCREENS.has(src) ? 'SCREEN · ' + STAMPS[src].replace(/^'\d\d /, '') : STAMPS[src]}</span>` : '';
// One picture per case, used by "next project" cards
export const CASE_IMG = {
  '/work/loan-comparison.html': '/assets/img/thumb/loan-comparison.webp',
  '/work/toss-webview.html': '/assets/img/thumb/toss-webview.webp',
  '/work/inhouse-marketing.html': '/assets/img/thumb/inhouse-marketing.webp',
  '/work/mobile-banking.html': '/assets/img/thumb/mobile-banking-dark.webp',
  '/work/system-integration.html': '/assets/img/work/cover-integration.webp',
  '/work/data-cx.html': '/assets/img/work/cover-data.webp',
  '/work/regulation.html': '/assets/img/work/cover-regulation.webp',
  '/ai/second-brain.html': '/assets/img/work/secondbrain-1.webp',
  '/ai/knellgrave.html': '/assets/img/work/knellgrave-1.webp',
  '/ai/admin-generator.html': '/assets/img/work/admin-generator.webp',
  '/ai/project-hub.html': '/assets/img/work/project-hub.webp',
  '/ai/process-design.html': '/assets/img/work/process-design.webp',
};
export const ext = (href, label) => `<a class="text-link" href="${href}" target="_blank" rel="noopener noreferrer">${label}${icon.out}</a>`;

const NAV = [
  { href: '/work.html', label: 'Work', key: 'work' },
  { href: '/ai.html', label: 'AI Lab', key: 'ai' },
  { href: '/about.html', label: 'About', key: 'about' },
];

function header(active, dark) {
  return `<a class="skip" href="#main">본문으로 건너뛰기</a>
<header class="site-header${dark ? ' is-dark' : ''}">
  <div class="container">
    <a class="wordmark" href="/" aria-label="KKYU 홈">KKYU</a>
    <nav class="site-nav" aria-label="주 메뉴">
      ${NAV.map(n => `<a href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a>`).join('\n      ')}
    </nav>
    <a class="header-cta" href="#contact">Contact ${icon.out}</a>
  </div>
</header>`;
}

function footer(size) {
  return `<footer class="close close--${size}" id="contact" aria-labelledby="cta-title">
  <div class="cta-beams" aria-hidden="true"></div>
  <div class="container close-in">
    <div class="close-main">
      <span class="mono-label">CONTACT</span>
      <h2 class="cta-title" id="cta-title">다음 바다로, <br>함께 뛰어들어요</h2>
      <div class="cta-actions">
        <a class="btn-box btn-box--solid" href="mailto:${EMAIL}">메일 보내기 ${icon.out}</a>
        <div class="email-copy">
          <code>${EMAIL}</code>
          <button class="btn-box btn-box--ghost" type="button" data-copy="${EMAIL}" aria-describedby="copy-status">복사</button>
          <span class="copy-status" id="copy-status" role="status" aria-live="polite"></span>
        </div>
      </div>
    </div>
    <div class="close-base">
      <nav class="close-nav" aria-label="푸터 메뉴">
        <a href="/">Home</a>
        ${NAV.map(n => `<a href="${n.href}">${n.label}</a>`).join('\n        ')}
      </nav>
      <div class="close-nav">
        <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn ${icon.out}</a>
        <a href="${LINKS.diary}" target="_blank" rel="noopener noreferrer">에이전트 일기 ${icon.out}</a>
      </div>
      <span class="mono close-meta">© 2026 김현규 · KKYU · <span data-clock-full>SEOUL</span></span>
    </div>
  </div>
  <div class="footer-echo" aria-hidden="true"><span data-fit>FINTECH PATHFINDER</span></div>
</footer>`;
}

export function layout(p) {
  const url = SITE + (p.path === 'index.html' ? '/' : '/' + p.path);
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="color-scheme" content="light">
<title>${p.title}</title>
<meta name="description" content="${p.description}">${p.noindex ? '\n<meta name="robots" content="noindex">' : ''}
${p.noindex ? '' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="KKYU">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.description}">
${p.noindex ? '' : `<meta property="og:url" content="${url}">`}
<meta property="og:image" content="${SITE}/assets/og.jpg">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,900&family=IBM+Plex+Mono:wght@500&display=swap">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css">
<link rel="stylesheet" href="/assets/site.bundle.css">
<script>document.documentElement.classList.add('js')</script>${p.jsonld ? `\n<script type="application/ld+json">${JSON.stringify(p.jsonld)}</script>` : ''}
<script src="/assets/vendor/lenis-1.1.13.min.js" defer></script>
<script src="/assets/site.js" defer onerror="document.documentElement.classList.remove('js')"></script>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}</script>
<script src="/_vercel/insights/script.js" defer></script>
</head>
<body>
<div class="curtain" aria-hidden="true"></div>
${header(p.nav, p.darkHeader)}
<main id="main" tabindex="-1">
${p.body.trim()}
</main>
${footer(p.path === 'index.html' ? 'full' : /^(work|ai)\//.test(p.path) ? 'min' : 'compact')}
</body>
</html>
`;
}

// ---- Shared building blocks for pages ----
export function caseCard(c, i = 9) {
  const load = i === 0 ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  const media = c.image
    ? `<div class="card-media"><img${c.cover ? ' class="is-cover"' : ''} src="${c.image}" alt="${c.imageAlt}" ${load} width="1600" height="1000">${stamp(c.image)}</div>`
    : `<div class="card-media card-media--type${c.dark ? ' card-media--dark' : ''}"><span class="big num">${c.big}</span><span class="cap">${c.cap}</span></div>`;
  const meta = c.fp ? `<span class="fp-badge" title="First Penguin">FP</span><span class="fp-text">${c.fp}</span>` : '';
  return `<a class="card reveal" href="${c.href}">
  ${media}
  <div class="card-body">
    ${c.year ? `<span class="card-eyebrow num">${c.year}</span>` : ''}
    <h3 class="card-title">${c.title}</h3>
    ${c.key || c.desc ? `<p class="card-desc">${c.key || c.desc}</p>` : ''}
    ${meta ? `<span class="card-meta">${meta}</span>` : ''}
  </div>
</a>`;
}

const FOLD = ['화면'];
const strip = h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export function casePage(c) {
  const key = (c.summary.find(([k]) => k === '결과') || c.summary[c.summary.length - 1])[1];
  const all = c.sections.map(s => s.body).join('');
  // Up to three result numbers for the intro, taken from the results block
  const stats = [...all.matchAll(/<div class="v(?: v--long)?">(.*?)<\/div><div class="k">(.*?)<\/div>/g)].slice(0, 3).map(m => [m[1], strip(m[2])]);
  const heroStats = c.heroStat === false ? [] : stats.slice(0, 1);
  // Every image in the case becomes a frame on the horizontal strip
  const seen = new Set([c.cover]);
  const imgs = [...all.matchAll(/<img [^>]*>/g)].map(m => m[0]).filter(im => { const src = (/src="([^"]+)"/.exec(im) || [])[1]; if (seen.has(src)) return false; seen.add(src); return true; }).map(im => im.replace(/ loading="(eager|lazy)"/, ' decoding="async"'));
  const prob = c.sections.find(s => s.h === '문제');
  const first = strip(prob ? prob.body : c.lead).split(/(?<=[.다])\s/).slice(0, 2).join(' ');
  // Screens already run in the strip above; keep only diagrams and charts in the body
  const noShots = b => b.replace(/<figure[^>]*>(?:(?!<\/figure>)[\s\S])*?<img[\s\S]*?<\/figure>/g, '').replace(/<div class="shots">[\s\S]*?<\/div>/g, '');
  const dedupe = b => heroStats.length && !c.keepResults ? b.replace(new RegExp(`<div class="result"><div class="v(?: v--long)?">${heroStats[0][0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</div>[\\s\\S]*?</div></div>`), '') : b;
  const sec = s => `<section class="case-section reveal${s.h === '배운 점' ? ' case-section--lesson' : ''}">
    <h2>${s.h}</h2>
    <div class="case-body">${dedupe(noShots(s.body))}</div>
    ${(() => { if (s.aside) return `<aside class="case-aside" aria-hidden="true"><span class="ca-v">${s.aside[0]}</span><span class="ca-k">${s.aside[1]}</span></aside>`; const b = noShots(s.body); const re = /<strong>([^<]{1,24})<\/strong>/g; let m; while ((m = re.exec(b)) && (!/\d/.test(m[1]) || /[:(]/.test(m[1]))); if (!m || s.h === '배운 점' || b.includes('class="results')) return ''; const before = b.slice(0, m.index); const h = [...before.matchAll(/<h3>(.*?)<\/h3>/g)].pop(); const cap = h ? strip(h[1]).replace(/^\d+\.\s*/, '') : s.h; return `<aside class="case-aside" aria-hidden="true"><span class="ca-v">${m[1]}</span><span class="ca-k">${cap}</span></aside>`; })()}
  </section>`;
  const shown = c.sections.filter(s => !FOLD.includes(s.h) && s.h !== '화면');
  const more = [];
  const frames = imgs.map(im => `<figure class="cg-item">${im.replace('<img ', '<img loading="lazy" ')}</figure>`);
  const capSec = c.sections.find(s => s.h === '화면');
  const cgCap = capSec ? ((/<p class="caption">([\s\S]*?)<\/p>/.exec(capSec.body) || [])[1] || '') : '';
  const gallery = frames.length ? `<section class="cg" aria-label="작업 화면 ${frames.length}장" data-cg>
  <div class="container cg-head">
    <span class="mono-label">작업 화면</span>
    <span class="cg-count mono" aria-hidden="true"><b data-cg-i>01</b> / ${String(frames.length).padStart(2, '0')}</span>
    ${frames.length > 1 ? `<span class="cg-nav"><button type="button" class="cg-btn" data-cg-prev aria-label="이전 화면">←</button><button type="button" class="cg-btn" data-cg-next aria-label="다음 화면">→</button></span>` : ''}
  </div>
  <div class="cg-track" tabindex="0" data-cg-track data-lenis-prevent-horizontal>
    ${frames.join('\n    ')}
  </div>
  ${cgCap ? `<p class="container cg-cap">${cgCap}</p>` : ''}
</section>` : '';
  const credits = c.summary.filter(([k, v]) => k !== '결과' && !(k === '규모' && stats.some(([n]) => strip(v).includes(strip(n)))));
  const restOpen = `<div class="container case-rest">`;
  return `<header class="ch">
  <div class="container">
    <a class="ch-back mono" href="${c.back.href}">← ${c.back.label === 'Work' ? '작업 목록' : c.back.label === 'AI Lab' ? 'AI Lab' : c.back.label}</a>
    <p class="ch-eyebrow">${c.eyebrow}</p>
    <h1 class="ch-title">${c.title}</h1>
  </div>
  ${c.cover ? `<div class="container"><figure class="ch-cover film"><img src="${c.cover}" alt="" width="1600" height="1000" fetchpriority="high">${stamp(c.cover)}</figure></div>` : ''}
  <div class="container ch-info${heroStats.length ? '' : ' ch-info--nostat'}">
    ${heroStats.length ? `<dl class="ch-stat"><dt>${heroStats[0][0]}</dt><dd>${heroStats[0][1]}</dd></dl>` : (!c.cover ? `<p class="case-key ch-key">${key}</p>` : '')}
    ${c.lead ? `<p class="ch-lead">${strip(c.lead).split(/(?<=다\.)\s/).slice(0, 2).join(' ')}</p>` : ''}
    <dl class="ch-credits">
      ${credits.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${v}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</header>
${restOpen}
  ${shown.slice(0, 1).map(sec).join('')}
</div>
${gallery}
${restOpen}
  ${shown.slice(1).map(sec).join('\n  ')}
  ${more.length ? `<details class="case-more">
    <summary><span>요약 · 배운 점</span><i aria-hidden="true"></i></summary>
    <section class="case-section"><h2>요약</h2><div class="case-body"><p>${c.lead}</p></div></section>
    ${more.map(sec).join('\n    ')}
  </details>` : ''}
  ${c.next ? `<a class="next-project" href="${c.next.href}">
    <span class="mono-label">다음 작업</span>
    <span class="np-title">${c.next.title} <span aria-hidden="true">→</span></span>
    ${CASE_IMG[c.next.href] ? `<span class="np-media film"><img src="${CASE_IMG[c.next.href]}" alt="" loading="lazy" width="1600" height="1000">${stamp(CASE_IMG[c.next.href])}</span>` : ''}
  </a>` : ''}
  ${c.prev ? `<a class="prev-project mono" href="${c.prev.href}">← 이전 · ${c.prev.title}</a>` : ''}
</div>`;
}

export const PRESS = [
  { src: 'AB180 CS Hub', kind: '고객 사례', date: '', title: 'Amplitude로 UI/UX와 전환율 개선', desc: '메인화면 개인화로 활성 사용률 30% → 60%, 기능 탐색 2배. 데이터로 앱 화면과 완료율을 개선한 과정이 Amplitude 공식 파트너의 고객 사례로 소개됐습니다.', href: LINKS.ab180 },
  { src: 'ZDNet Korea', kind: '인터뷰', date: '2020.10', title: '성공적인 마케팅, \'고객여정\'을 명확히 이해해라', desc: '"다양한 실험, 빠른 진행, 데이터로 피드백에 집중합니다." 인하우스 마케팅 조직과 고객여정 중심의 그로스 방식을 이야기했습니다.', href: LINKS.zdnet },
  { src: '모바일히어로즈', kind: '마케터 커뮤니티', date: '2020 – 2023', title: '리프트오프 주관 마케터 모임 · 인터뷰 게재', desc: '모바일 앱 마케터 커뮤니티에서 활동하며 인하우스 퍼포먼스 마케팅 경험을 공유했고, 인터뷰가 게재됐습니다.', href: '' },
];

export const pressSection = (id = 'press', minimal = false) => minimal ? `<section class="section" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="sh-row sh-row--minor"><h2 class="title3" id="${id}-title">외부 소개</h2></div>
    <dl class="rows">
      ${PRESS.map(x => `<div class="row reveal"><dt>${x.src}</dt><dd>${x.href ? `<a class="text-link" href="${x.href}" target="_blank" rel="noopener noreferrer">${x.title}${icon.out}</a>` : `<p>${x.title}</p>`}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>` : `<section class="section" id="${id}" aria-labelledby="${id}-title">
  <div class="container">
    <div class="sh-split">
      <div><span class="eyebrow">PRESS</span><h2 class="title1" id="${id}-title">외부에 소개된 일</h2></div>
      <div><p>데이터로 고객경험을 바꾼 사례와 인하우스 마케팅 방식이 업계 매체와 커뮤니티에 소개됐습니다.</p></div>
    </div>
    <div class="grid-3">
      ${PRESS.map(x => `<${x.href ? `a class="card reveal" href="${x.href}" target="_blank" rel="noopener noreferrer"` : 'article class="card reveal"'}>
        <div class="card-body">
          <span class="card-eyebrow">${x.src} · ${x.kind}${x.date ? ' · ' + x.date : ''}</span>
          <h3 class="card-title">${x.title}</h3>
          <p class="card-desc">${x.desc}</p>
          <span class="card-meta">${x.href ? `<span class="text-link">원문 보기${icon.out}</span>` : ''}</span>
        </div>
      </${x.href ? 'a' : 'article'}>`).join('\n      ')}
    </div>
  </div>
</section>`;

export const results = items => `<div class="results results--${Math.min(items.length, 4)}${items.length === 2 ? ' results--pair' : ''}">${items.map(([v, k, tag]) => `<div class="result"><div class="v${/ · | vs /.test(String(v)) ? ' v--long' : ''}">${String(v).replace(/ → /g, ' <span class="arr">→</span> ').replace(/ vs /g, ' <small class="vs">vs</small> ').replace(/ · /g, '<span class="dot"> · </span>')}</div><div class="k">${k}</div>${tag ? `<div class="tag"><span class="badge">${tag}</span></div>` : ''}</div>`).join('')}</div>`;

