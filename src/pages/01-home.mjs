import { F, icon, LINKS } from '../../scripts/lib.mjs';

// FP = First Penguin: marks things done first (사내·업계 최초, 0→1)
const featured = [
  { href: '/work/loan-comparison.html', org: '페퍼저축은행', type: 'Growth', big: '대출비교서비스', bigWord: true, image: '/assets/img/thumb/loan-comparison.webp', imageAlt: '토스에서 페퍼저축은행 대출로 이어지는 화면', title: '대출비교 신사업', desc: `월 ${F.loan.start}에서 ${F.loan.peak}으로`, fp: '0→1' },
  { href: '/work/mobile-banking.html', org: '페퍼저축은행', type: '0→1', big: F.banking.mau, unit: '1년 차 MAU', image: '/assets/img/thumb/mobile-banking.webp', imageAlt: '페퍼저축은행 모바일뱅킹 앱 화면', title: '차세대 모바일뱅킹', desc: '비대면 채널 0→1', fp: '0→1' },
  { href: '/work/data-cx.html', org: '페퍼저축은행', type: 'Data', big: '432', unit: '행동 이벤트 설계', image: '/assets/img/work/cover-data.webp', imageAlt: '행동 데이터 이벤트를 점으로 표현한 커버', cover: true, title: '데이터 파이프라인', desc: '사내 첫 클라우드 분석', fp: '사내 최초' },
  { href: '/work/system-integration.html', org: '페퍼저축은행', type: 'System', big: '4→1', unit: '시스템 통합', image: '/assets/img/work/cover-integration.webp', imageAlt: '시스템 4개가 하나로 합쳐지는 커버', cover: true, title: '통합시스템 PM', desc: `${F.integration.budget} · ${F.integration.people} · 진행 중` },
  { href: '/ai/second-brain.html', org: 'AI Lab', type: 'AI', image: '/assets/img/work/secondbrain-1.webp', imageAlt: '세컨브레인 지식 그래프 화면', shot: true, title: '세컨브레인', desc: '사내 첫 팀 단위 AI', fp: '사내 최초' },
  { href: '/ai/admin-generator.html', org: 'AI Lab', type: 'AI', image: '/assets/img/work/admin-generator.webp', imageAlt: '어드민 화면 제너레이터 화면 목록', shot: true, title: '어드민 화면 제너레이터', desc: '요구사항에서 화면까지' },
];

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
    <ul class="kv-roles kv-proof" role="list" aria-label="대표 성과">
      <li><b class="num">${F.loan.peak}</b><span>대출비교 월 최대</span></li>
      <li><b class="num">${F.banking.mau}</b><span>모바일뱅킹 1년 차 MAU</span></li>
      <li><b class="num">4→1</b><span>통합시스템 PM</span></li>
    </ul>
  </div>
  <div class="kv" aria-hidden="true">
    ${[0, 1].map(i => `<div class="kv-half kv-half--${i ? 'bottom' : 'top'}"><span class="kv-word"><span class="kv-full"><span class="kv-a">FIRST PENGUIN</span><span class="kv-b">FINTECH PATHFINDER</span></span><span class="kv-short">FP</span></span></div>`).join(`
    `)}
  </div>
  <div class="container kv-foot">
    <span><span data-clock>SEOUL</span></span>
    <span class="kv-step num">FP 01<i class="kv-step-bar"></i>02</span>
    <span>FP · PORTFOLIO 2026</span>
  </div>
</section>
</div>

<figure class="fp-photo" aria-labelledby="fp-photo-cap">
  <span class="stamp" aria-hidden="true">'26 12</span>
  <img src="/assets/img/fp/penguin-hero.webp" srcset="/assets/img/fp/penguin-hero-960.webp 960w, /assets/img/fp/penguin-hero.webp 1536w" sizes="100vw" alt="빙벽 끝에서 바다로 뛰어들려는 황제펭귄" width="1536" height="864" loading="lazy">
  <figcaption class="container" id="fp-photo-cap"><span class="fp-badge">FP</span> 모두가 망설일 때, 먼저.</figcaption>
</figure>

<section class="feat" id="work" aria-labelledby="work-title">
  <div class="container">
    <div class="feat-head">
      <h2 class="statement" id="work-title">금융의 새 채널을<br>먼저 열어 온 기록.</h2>
      <span class="mono-label">FEATURED WORK</span>
    </div>
    <div class="feat-grid">
      ${featured.map((c, i) => `<a class="feat-item feat-item--${i % 4}" href="${c.href}">
        <figure class="feat-media${c.cover ? ' is-cover' : ''}${c.shot ? ' is-shot' : ''}">
          <img src="${c.image}" alt="${c.imageAlt}" loading="lazy" width="1600" height="1000">
          ${c.big ? `<span class="feat-num num${c.bigWord ? " feat-num--word" : ""}">${c.big}${c.unit ? `<small>${c.unit}</small>` : ''}</span>` : ''}
        </figure>
        <span class="feat-cap"><span class="feat-client">${c.org}</span><b class="feat-title">${c.title}</b><span class="feat-type">${c.type} <span aria-hidden="true">↗</span></span></span>
      </a>`).join('\n      ')}
    </div>
    <div class="feat-more">
      <div>
        <p class="statement">더 많은<br>먼저 뛰어든 일</p>
        <a class="btn-box" href="/work.html">전체 보기 ${icon.out}</a>
      </div>
      <span class="feat-count num" aria-label="케이스 7건">(7)</span>
    </div>
  </div>
</section>

<section class="ice philo" aria-labelledby="philo-title">
  <div class="container">
    <div class="philo-top mono"><span class="mono-label">PHILOSOPHY</span><span>FIRST PENGUIN</span><span>SEOUL</span></div>
    <h2 class="philo-word" id="philo-title">0&nbsp;→&nbsp;1</h2>
    <div class="philo-grid">
      <div class="philo-side">
        <figure class="film philo-photo"><img src="/assets/img/work/cover-data.webp" alt="" width="1600" height="1000" loading="lazy"><span class="stamp" aria-hidden="true">'21 03</span></figure>
        <p>길이 증명되기 전에 먼저 해 보고, 뒤따를 길을 냅니다.</p>
        <a class="btn-box btn-box--dark" href="/about.html">김현규 소개 ${icon.out}</a>
      </div>
      <div class="philo-main">
        <p class="statement">아무도 하지 않은 일은<br>숫자로 증명합니다.</p>
        <dl class="philo-hl">
          <dt>FP HIGHLIGHTS</dt>
          <dd><b class="num">${F.loan.peak}</b> 대출비교 월 최대</dd>
          <dd><b class="num">${F.banking.mau}</b> 모바일뱅킹 1년 차 MAU</dd>
          <dd><b class="num">20→35%</b> 제품 Retention</dd>
          <dd><b>사내 최초</b> 클라우드 분석 · 팀 단위 AI</dd>
        </dl>
      </div>
    </div>
    <div class="proof">
      <a class="proof-item proof-item--big" href="/work/loan-comparison.html" aria-label="대출비교 신사업, 월 최대 ${F.loan.peak}"><img src="/assets/img/work/loan-toss.webp" alt="" loading="lazy" width="1600" height="1000"><span class="proof-nums"><span><b class="num">${F.loan.peak}</b>월 최대 대출</span><span><b class="num">10</b>제휴사</span></span></a>
      <a class="proof-item" href="/work/mobile-banking.html" aria-label="차세대 모바일뱅킹, 1년 차 MAU ${F.banking.mau}"><img src="/assets/img/work/banking-app.webp" alt="" loading="lazy" width="1600" height="1000"><span class="proof-nums"><span><b class="num">${F.banking.mau}</b>1년 차 MAU</span></span></a>
    </div>
  </div>
</section>
`,
};
