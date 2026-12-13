import { F, pressSection } from '../../scripts/lib.mjs';

// FP 연대기: 한 줄씩만. fp = 사내 최초 또는 0→1
const timeline = [
  ['03', '디자인 부문 수상', '전국기능경기대회'],
  ['07', '첫 프로젝트, 홈페이지 4&nbsp;→&nbsp;1', 'SBI저축은행', 'seed'],
  ['10', `창업, 직원 ${F.career.startupStaff}`, '알프스드림'],
  ['13', '온라인 대출 채널 0&nbsp;→&nbsp;1', 'NH농협캐피탈', 'fp'],
  ['18', '광고 운영팀 0&nbsp;→&nbsp;1', '페퍼저축은행', 'fp'],
  ['19', '모바일뱅킹 0&nbsp;→&nbsp;1', `예산 ${F.banking.budget}`, 'fp'],
  ['21', '사내 첫 클라우드 분석', 'CXM팀 신설', 'fp'],
  ['25', "사내 스터디 '아이스'", F.career.studyMembers],
  ['26', '사내 첫 팀 단위 AI', '세컨브레인', 'fp'],
  ['26', '시스템 4&nbsp;→&nbsp;1', `예산 ${F.integration.budget}`, 'payoff'],
];

const tl = timeline.map(([y, t, s, k]) => {
  const inner = `<span class="tl-year num">'${y}</span><b class="tl-title">${t}</b><span class="tl-sub">${s}</span>${k === 'fp' ? '<span class="fp-badge" title="First Penguin">FP</span>' : ''}`;
  return k === 'payoff'
    ? `<li class="tl-item tl-item--payoff reveal"><a href="/work/system-integration.html">${inner}</a></li>`
    : `<li class="tl-item${k === 'seed' ? ' tl-item--seed' : ''} reveal">${inner}</li>`;
}).join('\n      ');

export default {
  path: 'about.html', nav: 'about', darkHeader: true,
  title: 'About · 김현규, Fintech Pathfinder',
  description: `먼저 뛰어들고, 길을 냅니다. First Penguin이자 Fintech Pathfinder, ${F.career.years} 차 디지털금융 PM 김현규.`,
  body: `
<section class="kv-hero about-hero" aria-labelledby="about-title">
  <div class="container about-intro">
    <div class="about-id">
      <figure class="film about-thumb"><img src="/assets/img/profile-portrait.webp" alt="김현규 프로필 사진" width="720" height="1010"></figure>
      <p class="kv-name">김현규</p>
    </div>
    <p class="mono-label about-eyebrow">FIRST PENGUIN · FINTECH PATHFINDER</p>
    <h1 class="about-h1" id="about-title">먼저 뛰어들고,<br>길을 냅니다.</h1>
    <p class="kv-lead">${F.career.years} 차 디지털금융 PM. 지금은 페퍼저축은행 디지털뱅킹 매니저(팀장)로 일합니다.</p>
  </div>
  <figure class="container about-band" aria-hidden="true"><img src="/assets/img/fp/penguin-hero.webp" alt="" width="1536" height="864" loading="eager"><span class="about-band-cap mono">DEPTH 0m · 2007 → 2026</span></figure>
</section>

<section class="section ice" aria-labelledby="tl-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="tl-title">먼저 뛰어든 기록</h2><span class="fp-note"><span class="fp-badge">FP</span> 처음</span></div>
    <ol class="timeline" role="list">
      ${tl}
    </ol>
  </div>
</section>



<section class="section" aria-labelledby="career-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="career-title">경력</h2></div>
    <div class="wl-list" role="list">
      <div class="wl-row wl-row--head mono" aria-hidden="true"><span>Company</span><span>Role</span><span>Type</span><span>Years</span></div>
      ${[['페퍼저축은행', '디지털뱅킹 매니저(팀장)', 'Savings bank', "'18 – Now"], ['NH농협캐피탈', '다이렉트금융팀 파트장', 'Capital', "'13 – '18"], ['알프스드림', '대표 (창업)', 'Startup', "'10 – '13"], ['SBI저축은행', '웹 PM', 'Savings bank', "'07 – '10"]].map(([c, r, t, y]) => `<div class="wl-row" role="listitem"><b class="wl-c">${c}</b><span class="wl-p">${r}</span><span class="wl-t">${t}</span><span class="wl-y num">${y}</span></div>`).join('\n      ')}
    </div>
    <h3 class="tools-h mono-label">도구</h3>
    <ul class="tools" aria-label="도구">${["Figma","Amplitude","AppsFlyer","Tableau","Claude Code","MCP","Obsidian","WBS","RFP"].map(t => `<li>${t}</li>`).join("")}</ul>
  </div>
</section>

<section class="section section--dark about-deep" aria-labelledby="fall-title">
  <div class="container">
    <h2 class="title1" id="fall-title">빠져 본 적도 있습니다</h2>
    <ol class="falls" role="list">
      <li class="reveal"><span class="tl-year num">'13</span><b>창업을 접었습니다</b><span>그 뒤로 예산은 제 돈처럼 봅니다.</span></li>
      <li class="reveal"><span class="tl-year num">'25</span><b>서비스를 닫았습니다</b><span>1&nbsp;→&nbsp;0. 나오는 판단도 합니다.</span></li>
      <li class="reveal"><span class="tl-year num">'26</span><b>1심에서 졌습니다</b><span>대여금 소송. 증적을 직접 준비해 2심 전부 승소에 기여. <a href="/work/regulation.html">규제 대응 케이스</a></span></li>
    </ol>
  </div>
</section>

${pressSection('press-about', true)}
`,
};
