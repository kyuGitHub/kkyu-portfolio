import { F, icon, LINKS, stamp } from '../../scripts/lib.mjs';

// FP = First Penguin: marks things done first (사내·업계 최초, 0→1)
const featured = [
  { href: '/work/loan-comparison.html', org: '페퍼저축은행', type: 'Growth', big: '대출비교', bigWord: true, unit: `월 ${F.loan.start} → ${F.loan.peak}`, image: '/assets/img/thumb/loan-comparison.webp', imageAlt: '토스에서 페퍼저축은행 대출로 이어지는 화면', title: '대출비교 신사업', desc: `월 ${F.loan.start}에서 ${F.loan.peak}으로`, fp: '0→1' },
  { href: '/work/data-cx.html', org: '페퍼저축은행', type: 'Data', big: '데이터 CX', bigWord: true, unit: `행동 이벤트 ${F.data.events}개 설계`, image: '/assets/img/work/cover-data.webp', imageAlt: '행동 데이터 이벤트를 점으로 표현한 커버', cover: true, title: '데이터 파이프라인', desc: '사내 첫 클라우드 분석', fp: '사내 최초' },
  { href: '/work/system-integration.html', org: '페퍼저축은행', type: 'System', big: '통합시스템', bigWord: true, unit: '4개 시스템 → 1', image: '/assets/img/work/cover-integration.webp', imageAlt: '시스템 4개가 하나로 합쳐지는 커버', cover: true, title: '통합시스템 PM', desc: `${F.integration.budget} · ${F.integration.people} · 진행 중` },
  { href: '/work/mobile-banking.html', org: '페퍼저축은행', type: '0→1', big: '모바일뱅킹', bigWord: true, unit: '비대면 채널 0→1', image: '/assets/img/thumb/mobile-banking.webp', imageAlt: '페퍼저축은행 모바일뱅킹 앱 화면', title: '차세대 모바일뱅킹', desc: '비대면 채널 0→1', fp: '0→1' },
];

const aiTeaser = [
  { href: '/ai/second-brain.html', title: '세컨브레인', desc: '사내 첫 팀 단위 AI', image: '/assets/img/work/secondbrain-1.webp' },
  { href: '/ai/knellgrave.html', title: '넬그레이브', desc: 'PM × AI 에이전트 게임', image: '/assets/img/work/knellgrave-1.webp' },
  { href: '/ai/admin-generator.html', title: '어드민 화면 제너레이터', desc: '요구사항에서 화면까지', image: '/assets/img/work/admin-generator.webp' },
];
// Manifesto: every word fills grey -> ice as it scrolls past
const manifesto = '아무도 하지 않은 일은 숫자로 증명합니다. 길이 증명되기 전에 먼저 해 보고, 뒤따를 길을 냅니다.';

export default {
  path: 'index.html',
  jsonld: { '@context': 'https://schema.org', '@type': 'Person', name: '김현규', alternateName: ['Kim Hyunkyu', 'First Penguin'], jobTitle: '디지털금융 PM', worksFor: { '@type': 'Organization', name: '페퍼저축은행' }, url: 'https://kkyu-portfolio.vercel.app/', email: 'mailto:hukami6472@gmail.com', sameAs: [LINKS.linkedin, LINKS.github] },
  nav: 'home',
  darkHeader: true,
  title: '김현규 · First Penguin, 먼저 뛰어드는 디지털금융 PM',
  description: `동료들이 퍼스트펭귄이라 부르는 디지털금융 PM 김현규. 대출비교 월 최대 ${F.loan.peak}, 모바일뱅킹 0→1, 사내 첫 클라우드 분석과 팀 단위 AI.`,
  body: `
<div class="kv-pin" data-kv-pin>
<section class="kv-hero" aria-labelledby="hero-title">
  <img class="kv-bg" src="/assets/img/fp/penguin-hero-960.webp" srcset="/assets/img/fp/penguin-hero-960.webp 960w, /assets/img/fp/penguin-hero.webp 1536w" sizes="100vw" alt="" width="1536" height="864" fetchpriority="high">
  <div class="container kv-top">
    <div class="kv-intro">
      <p class="kv-name">김현규</p>
      <h1 class="kv-title" id="hero-title">먼저 뛰어드는<br>디지털금융 PM</h1>
      <a class="btn-box kv-cta" href="#work">대표 작업 보기 ↓</a>
    </div>
  </div>
  <div class="kv" aria-hidden="true">
    ${[0, 1].map(i => `<div class="kv-half kv-half--${i ? 'bottom' : 'top'}"><span class="kv-word"><span class="kv-full"><span class="kv-a">FIRST PENGUIN</span><span class="kv-b">FINTECH PATHFINDER</span></span><span class="kv-short">FIRST PENGUIN</span></span></div>`).join(`
    `)}
  </div>
  <div class="container kv-foot">
    <ul class="kv-proof" role="list" aria-label="대표 성과">
      <li><b class="num">${F.loan.peak}</b><span>대출비교 월 최대</span></li>
      <li><b class="num">${F.banking.mau}</b><span>모바일뱅킹 1년 차 MAU</span></li>
      <li><b class="num">4→1</b><span>통합시스템 PM</span></li>
    </ul>
    <span class="kv-step num">FP 01<i class="kv-step-bar"></i>02</span>
  </div>
</section>
</div>


<section class="feat" id="work" aria-labelledby="work-title">
  <div class="container">
    <div class="feat-head">
      <h2 class="statement" id="work-title">금융의 새 채널을<br>먼저 열어 온 기록.</h2>
      <a class="feat-all" href="/work.html"><span class="mono-label">FEATURED WORK</span><span class="feat-all-t">케이스 7건 · Work 전체 보기 ${icon.out}</span></a>
    </div>
    <div class="feat-grid">
      ${featured.map((c, i) => `<a class="feat-item feat-item--${i % 4}" href="${c.href}">
        <figure class="feat-media${c.cover ? ' is-cover' : ''}${c.shot ? ' is-shot' : ''}">
          <img src="${c.image}" alt="${c.imageAlt}" loading="lazy" width="1600" height="1000">${stamp(c.image)}
          ${c.big ? `<span class="feat-num num${c.bigWord ? " feat-num--word" : ""}">${c.big}${c.unit ? `<small>${c.unit}</small>` : ''}</span>` : ''}
        </figure>
        <span class="feat-cap"><span class="feat-client">${c.org}</span><b class="feat-title">${c.title}</b><span class="feat-type">${c.type} <span aria-hidden="true">↗</span></span></span>
      </a>`).join('\n      ')}
    </div>
    <div class="feat-more feat-more--slim"><a class="text-more" href="/work.html">나머지 케이스 3건 더 보기 →</a></div>
  </div>
</section>

<section class="ice philo" aria-labelledby="philo-title">
  <div class="container">
    <div class="philo-top mono"><span class="mono-label">PHILOSOPHY</span><span>0 → 1</span></div>
    <h2 class="manifesto" id="philo-title" data-fill>${manifesto.split(' ').map(w => `<span class="mw">${w}</span>`).join(' ')}</h2>
    <div class="philo-grid about-teaser">
      <p class="at-line">${F.career.years} 차 디지털금융 PM, 김현규</p>
      <dl class="philo-facts">
        <div><dt class="num">20→35%</dt><dd>제품 전체 Retention</dd></div>
        <div><dt class="num">10</dt><dd>대출비교 제휴사</dd></div>
        <div><dt class="num">1st</dt><dd>사내 첫 클라우드 분석 · 팀 단위 AI</dd></div>
      </dl>
      <a class="btn-box btn-box--dark" href="/about.html">김현규 소개 ${icon.out}</a>
    </div>
  </div>
</section>

<section class="container ai-sec" aria-label="AI Lab">
    <div class="ai-teaser">
      <div class="ai-teaser-head"><span class="mono-label">AI LAB</span><a class="text-more" href="/ai.html">AI Lab (3) →</a></div>
      <div class="ai-teaser-row">
        ${aiTeaser.map(c => `<a class="ai-card" href="${c.href}"><span class="ai-card-media film"><img src="${c.image}" alt="" loading="lazy" width="1600" height="1000">${stamp(c.image)}</span><b>${c.title}</b><span>${c.desc}</span></a>`).join('\n        ')}
      </div>
    </div>
</section>
`,
};
