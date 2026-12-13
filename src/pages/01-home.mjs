import { F, icon, LINKS, stamp } from '../../scripts/lib.mjs';

// FP = First Penguin: marks things done first (사내·업계 최초, 0→1)
const featured = [
  { href: '/work/loan-comparison.html', org: '페퍼저축은행', type: '성장', big: '대출비교', bigWord: true, unit: `제휴 ${F.loan.partners} 계약·운영`, image: '/assets/img/thumb/loan-comparison.webp', imageAlt: '토스에서 페퍼저축은행 대출로 이어지는 화면', title: '대출비교 신사업', desc: `월 ${F.loan.start}에서 ${F.loan.peak}으로`, fp: '0→1' },
  { href: '/work/data-cx.html', org: '페퍼저축은행', type: '데이터', big: '데이터 CX', bigWord: true, unit: `활성 사용률 ${F.data.active}`, image: '/assets/img/work/cover-data.webp', imageAlt: '행동 데이터 이벤트를 점으로 표현한 커버', cover: true, title: '데이터 파이프라인', desc: '사내 첫 클라우드 분석', fp: '사내 최초' },
  { href: '/work/system-integration.html', org: '페퍼저축은행', type: '구축', big: '통합시스템', bigWord: true, unit: `예산 ${F.integration.budget} 확보`, image: '/assets/img/work/cover-integration.webp', imageAlt: '시스템 4개가 하나로 합쳐지는 커버', cover: true, title: '통합시스템 PM', desc: `${F.integration.budget} · ${F.integration.people} · 진행 중` },
  { href: '/work/regulation.html', org: '페퍼저축은행', type: '규제', big: '규제 대응', bigWord: true, unit: `1:1 문의 인력 ${F.regulation.csStaff}`, image: '/assets/img/work/cover-regulation.webp', imageAlt: '규제 대응 케이스 커버', cover: true, title: '규제를 설계로 풀기', desc: `1:1 문의 인력 ${F.regulation.csStaff} · 2심 승소` },
  { href: '/work/toss-webview.html', org: '페퍼저축은행 × 토스', type: '성장', unit: `신청→약정 ${F.toss.steps} 설계·개발 완료`, image: '/assets/img/thumb/toss-webview.webp', imageAlt: '토스 앱 안에서 열리는 페퍼저축은행 대출 신청 화면', title: '웹뷰인토스 대출신청' },
  { href: '/work/inhouse-marketing.html', org: '페퍼저축은행', type: '성장', unit: `${F.marketing.spend} 직접 집행`, image: '/assets/img/thumb/inhouse-marketing.webp', imageAlt: '네온 골목에 선 젊은 마케팅 팀', title: '인하우스 광고 운영팀 0→1', fp: '0→1' },
];

const aiTeaser = [
  { href: '/ai/project-hub.html', title: '프로젝트 허브', desc: '세컨브레인 · 프로세스 · 화면을 한 앱으로', image: '/assets/img/work/project-hub.webp' },
  { href: '/ai/second-brain.html', title: '세컨브레인', desc: '사내 첫 팀 단위 AI', image: '/assets/img/work/secondbrain-1.webp' },
  { href: '/ai/knellgrave.html', title: '넬그레이브', desc: 'PM × AI 에이전트 게임', image: '/assets/img/work/knellgrave-1.webp' },
];
// Manifesto: every word fills grey -> ice as it scrolls past
const manifesto = '아무도 하지 않은 일은 숫자로 증명합니다. 길이 증명되기 전에 먼저 해 보고, 뒤따를 길을 냅니다.';

export default {
  path: 'index.html',
  jsonld: { '@context': 'https://schema.org', '@type': 'Person', name: '김현규', alternateName: ['Kim Hyunkyu', 'First Penguin'], jobTitle: '디지털금융 PM', worksFor: { '@type': 'Organization', name: '페퍼저축은행' }, url: 'https://kkyu-portfolio.vercel.app/', email: 'mailto:hukami6472@gmail.com', sameAs: [LINKS.linkedin] },
  nav: 'home',
  darkHeader: true,
  title: '김현규 · First Penguin, 먼저 뛰어드는 디지털금융 PM',
  description: `동료들이 퍼스트펭귄이라 부르는 디지털금융 PM 김현규. 대출비교 월 최대 ${F.loan.peak}, 모바일뱅킹 0→1, 사내 첫 클라우드 분석과 팀 단위 AI.`,
  body: `
<div class="kv-pin" data-kv-pin>
<section class="kv-hero" aria-labelledby="hero-title">
  <img class="kv-bg" src="/assets/img/fp/penguin-hero-960.webp" srcset="/assets/img/fp/penguin-hero-960.webp 960w, /assets/img/fp/penguin-hero.webp 1536w" sizes="100vw" alt="" width="1536" height="864" fetchpriority="high">
  <div class="kv-water" aria-hidden="true"></div><div class="kv-scrim" aria-hidden="true"></div>
  <div class="container kv-top">
    <div class="kv-intro">
      <p class="kv-name">김현규 <span>· ${F.career.years} 차 · ${F.role}</span></p>
      <h1 class="kv-title" id="hero-title">먼저 뛰어드는<br>디지털금융 PM</h1>
      <p class="kv-sub">대출·수신·모바일뱅킹, 토스·카카오 제휴 채널을 기획하고 운영합니다.</p>
      <div class="kv-ctas"><a class="btn-box kv-cta" href="#work">대표 작업 보기 ↓</a><a class="btn-box kv-cta kv-cta--ghost" href="mailto:hukami6472@gmail.com">메일 보내기 ↗</a></div>
    </div>
  </div>
  <div class="kv" aria-hidden="true">
    ${[0, 1].map(i => `<div class="kv-half kv-half--${i ? 'bottom' : 'top'}"><span class="kv-word"><span class="kv-full"><span class="kv-a">FIRST PENGUIN</span><span class="kv-b">FINTECH PATHFINDER</span></span><span class="kv-short"><span class="kv-a">FIRST PENGUIN</span><span class="kv-b">PATHFINDER</span></span></span></div>`).join(`
    `)}
  </div>
  <div class="container kv-foot">
    <ul class="kv-proof" role="list" aria-label="대표 성과">
      <li><a href="/work/loan-comparison.html"><i class="kv-y mono">'18 –</i><b class="num">${F.loan.peak}</b><span>대출비교 월 최대<br>제휴 ${F.loan.partners} 총괄</span></a></li>
      <li><a href="/work/mobile-banking.html"><i class="kv-y mono">'19 – '21</i><b class="num">${F.banking.mau}</b><span>모바일뱅킹<br>1년 차 MAU</span></a></li>
      <li><a href="/work/system-integration.html"><i class="kv-y mono">'26</i><b class="num">${F.integration.budget}</b><span>통합시스템 예산<br>${F.integration.people} 총괄</span></a></li>
    </ul>
  </div>
</section>
</div>


<section class="feat" id="work" aria-labelledby="work-title">
  <div class="container">
    <div class="feat-head">
      <h2 class="statement" id="work-title">금융의 새 채널을<br>먼저 열어 온 기록.</h2>
      <a class="feat-all" href="/work.html"><span class="mono-label">FEATURED WORK</span><span class="feat-all-t">Work 전체 7건 보기 ${icon.out}</span></a>
    </div>
    <div class="feat-grid">
      ${featured.map((c, i) => `<a class="feat-item feat-item--${i % 4}" href="${c.href}">
        <figure class="feat-media${c.cover ? ' is-cover' : ''}${c.shot ? ' is-shot' : ''}">
          <img src="${c.image}" alt="${c.imageAlt}" loading="lazy" width="1600" height="1000">${stamp(c.image)}
          ${c.unit ? `<span class="feat-num feat-num--metric">${c.unit}</span>` : ''}
        </figure>
        <span class="feat-cap"><span class="feat-client">${c.org}</span><b class="feat-title">${c.title}</b><span class="feat-type">${c.type} <span aria-hidden="true">↗</span></span></span>
      </a>`).join('\n      ')}
    </div>
    <div class="feat-more feat-more--slim"><a class="text-more" href="/work.html">모바일뱅킹 0→1까지 Work 전체 보기 →</a></div>
  </div>
</section>

<section class="ice philo" aria-labelledby="philo-title">
  <div class="container">
    <div class="philo-top mono"><span class="mono-label">PHILOSOPHY</span><span>0 → 1</span></div>
    <h2 class="manifesto" id="philo-title" data-fill>${manifesto.split(' ').map(w => `<span class="mw">${w}</span>`).join(' ')}</h2>
    <a class="about-line" href="/about.html">
      <span class="al-t">${F.career.years} 차 디지털금융 PM, 김현규</span>
      <span class="al-s">메인 개인화 후 활성 사용률 ${F.data.active} · 대출비교 제휴 ${F.loan.partners} · 사내 첫 클라우드 분석과 팀 단위 AI</span>
      <span class="al-go">김현규 소개 ${icon.out}</span>
    </a>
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
