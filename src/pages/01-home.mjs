import { F, icon, caseCard, LINKS, pressSection } from '../../scripts/lib.mjs';

// FP = First Penguin: marks things done first (사내·업계 최초, 0→1)
const featured = [
  { href: '/work/loan-comparison.html', image: '/assets/img/work/loan-toss.webp', imageAlt: '토스에서 페퍼저축은행 대출로 이어지는 화면', title: '대출비교 신사업', desc: `월 ${F.loan.start}에서 ${F.loan.peak}으로`, fp: '0→1' },
  { href: '/work/mobile-banking.html', image: '/assets/img/work/banking-app.webp', imageAlt: '페퍼저축은행 모바일뱅킹 앱 화면', title: '차세대 모바일뱅킹', desc: '비대면 채널 0→1', fp: '0→1' },
  { href: '/work/data-cx.html', image: '/assets/img/work/cover-data.webp', imageAlt: '행동 데이터 이벤트를 점으로 표현한 커버', cover: true, title: '데이터 파이프라인', desc: '사내 첫 클라우드 분석', fp: '사내 최초' },
  { href: '/work/system-integration.html', image: '/assets/img/work/cover-integration.webp', imageAlt: '시스템 4개가 하나로 합쳐지는 커버', cover: true, title: '통합시스템 PM', desc: `${F.integration.budget} · ${F.integration.people} · 진행 중` },
  { href: '/ai/second-brain.html', image: '/assets/img/work/secondbrain-1.webp', imageAlt: '세컨브레인 지식 그래프 화면', title: '세컨브레인', desc: '사내 첫 팀 단위 AI', fp: '사내 최초' },
  { href: '/ai/admin-generator.html', image: '/assets/img/work/admin-generator.webp', imageAlt: '어드민 화면 제너레이터 화면 목록', title: '어드민 화면 제너레이터', desc: '요구사항에서 화면까지' },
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
  <div class="container kv-top">
    <div class="kv-intro">
      <p class="kv-name">김현규</p>
      <h1 class="kv-title" id="hero-title">먼저 뛰어드는<br>디지털금융 PM</h1>
      <p class="kv-sub" aria-label="First Penguin, Fintech Pathfinder"><span class="kv-sub-a" aria-hidden="true">First Penguin</span><span class="kv-sub-b" aria-hidden="true">Fintech Pathfinder</span></p>
    </div>
    <ul class="kv-roles" role="list" aria-label="역할">
      <li><b>Fintech</b></li>
      <li><b>Planner</b></li>
      <li><b>Designer</b></li>
    </ul>
  </div>
  <div class="kv" aria-hidden="true">
    ${[0, 1].map(i => `<div class="kv-half kv-half--${i ? 'bottom' : 'top'}"><span class="kv-word"><span class="kv-full"><span class="kv-a">FIRST PENGUIN</span><span class="kv-b">FINTECH PATHFINDER</span></span><span class="kv-short">FP</span></span></div>`).join(`
    <div class="kv-band"><div class="kv-track">${'<span>FINTECH</span><i>×</i><span>PLANNING</span><i>×</i><span>DESIGN</span><i>×</i><span>AI AGENTS</span><i>×</i>'.repeat(4)}</div></div>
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

<section class="section section--tight" aria-labelledby="numbers-title">
  <div class="container">
    <h2 class="sr-only" id="numbers-title">대표 숫자</h2>
    <div class="numbers">
      <a class="stat reveal" href="/work/loan-comparison.html"><span class="stat-value">${F.loan.peak}</span><span class="stat-label">대출비교 월 최대</span></a>
      <a class="stat reveal" href="/work/mobile-banking.html"><span class="stat-value">${F.banking.mau}</span><span class="stat-label">모바일뱅킹 1년 차 MAU</span></a>
      <a class="stat reveal" href="/work/data-cx.html"><span class="stat-value">20→35<small>%</small></span><span class="stat-label">제품 Retention</span></a>
    </div>
  </div>
</section>

<section class="section" id="work" aria-labelledby="work-title">
  <div class="container">
    <div class="sh-row">
      <h2 class="title1" id="work-title">먼저 뛰어든 일</h2>
      <a class="text-link" href="/work.html">전체 보기 ${icon.chevron}</a>
    </div>
    <div class="grid-3">
      ${featured.map(caseCard).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="ai-title">
  <div class="container">
    <a class="ai-teaser reveal" href="/ai.html">
      <span class="fp-badge">FP</span>
      <h2 class="title1" id="ai-title">AI도 먼저 씁니다</h2>
      <span class="ai-teaser-sub">에이전트 ${F.agents.count} ${icon.arrow}</span>
    </a>
  </div>
</section>

${pressSection('press', true)}
`,
};
