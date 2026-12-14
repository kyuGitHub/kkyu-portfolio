import { F, pressSection } from '../../scripts/lib.mjs';

// 네 번의 다이브: 장마다 회사·직함 머리줄 + 한두 문장 + 그 시기의 칸(성과는 칸에만). fp = 사내 최초 또는 0→1
const chapters = [
  { y: "'03 – '10", co: 'SBI저축은행 · 웹 PM', t: '만들던 사람', d: '만화와 게임에서 디자인으로 왔습니다. 영업직으로 입사해 본사 마케팅으로 옮겼습니다.',
    items: [['03', '디자인 부문 수상', '전국기능경기대회'], ['07', '홈페이지 4&nbsp;→&nbsp;1', '첫 프로젝트', 'seed']] },
  { y: "'10 – '13", co: '알프스드림 · 대표', t: '직접 해 본 사람', d: '퇴직금으로 대출모집·광고대행 회사를 차려, 사람을 뽑고 월급을 줬습니다.',
    items: [['10', `창업, 직원 ${F.career.startupStaff}`, '3년 운영']] },
  { y: "'13 – '21", co: 'NH농협캐피탈 파트장 → 페퍼저축은행 광고팀 리더', t: '채널을 세운 사람', d: '콜센터와 온라인 대출 채널을 세웠고, 페퍼저축은행에서 비대면 채널을 처음부터 만들었습니다.',
    items: [['13', '온라인 대출 0&nbsp;→&nbsp;1', `신용대출 ${F.nh.loan}`, 'fp'], ['18', '광고팀 0&nbsp;→&nbsp;1', `${F.marketing.spend} 직접 집행`, 'fp', '/work/inhouse-marketing.html'], ['18', `대출비교 월 최대 ${F.loan.peak}`, `제휴 ${F.loan.partners}`, '', '/work/loan-comparison.html'], ['19', '모바일뱅킹 0&nbsp;→&nbsp;1', `1년 차 MAU ${F.banking.mau}`, 'fp', '/work/mobile-banking.html']] },
  { y: "'21 – 현재", co: 'CXM팀 리더 → 디지털뱅킹 매니저(팀장)', t: '팀의 일을 바꾸는 사람', d: '데이터와 AI로 팀의 일하는 방식을 바꾸고, 흩어진 시스템을 하나로 합치고 있습니다.',
    items: [['21', '사내 첫 클라우드 분석', `활성 사용률 ${F.data.active}`, 'fp', '/work/data-cx.html'], ['25', "사내 스터디 '아이스'", F.career.studyMembers], ['26', '사내 첫 팀 단위 AI', '세컨브레인', 'fp', '/ai/second-brain.html'], ['26', '시스템 4&nbsp;→&nbsp;1', `예산 ${F.integration.budget}`, 'payoff', '/work/system-integration.html']] },
];

const tile = ([y, t, s, k, href]) => {
  const inner = `<span class="tl-year num">'${y}</span><b class="tl-title">${t}</b><span class="tl-sub">${s}</span>${k === 'fp' ? `<span class="fp-badge" title="First Penguin"${href ? ' aria-hidden="true"' : ''}>FP</span>` : ''}${href ? '<span class="tl-go" aria-hidden="true">→</span>' : ''}`;
  const cls = `tl-item${k === 'payoff' ? ' tl-item--payoff' : ''}${k === 'seed' ? ' tl-item--seed' : ''}${href ? ' tl-item--link' : ''}`;
  return `<li class="${cls}">${href ? `<a href="${href}">${inner}</a>` : inner}</li>`;
};

const story = chapters.map((c, i) => `<li class="story-ch reveal">
        <div class="story-h"><span class="story-n mono">0${i + 1} · ${c.y}</span><h3 class="story-t">${c.t}</h3><span class="story-co">${c.co}</span><p class="story-d">${c.d}</p></div>
        <ol class="timeline story-tiles" role="list">${c.items.map(tile).join('')}</ol>
      </li>`).join('\n      ');

// 일하는 방식: 원칙 한 줄 + 쓰는 도구 + 근거 케이스
const ways = [
  ['실행이 먼저', '실행하지 않은 아이디어는 남지 않습니다.', 'Claude Code · MCP · Obsidian', '/ai.html', 'AI Lab'],
  ['만들어 보인다', '배너·랜딩·프로토타입을 손수 만들어, 요청서 대신 시안으로 이야기합니다.', 'Figma · 광고 소재 · HTML/CSS', '/work/inhouse-marketing.html', '인하우스 광고 케이스'],
  ['같은 숫자를 본다', '이벤트 설계부터 대시보드까지 만들어, 팀이 같은 숫자로 판단하게 합니다.', 'Amplitude · AppsFlyer · Tableau', '/work/data-cx.html', '데이터 케이스'],
];

export default {
  path: 'about.html', nav: 'about', darkHeader: true,
  title: 'About · 김현규, Fintech Pathfinder',
  description: `먼저 뛰어들고, 길을 냅니다. 디자이너로 시작해 창업을 거쳐 비대면 금융 채널을 세워 온 ${F.career.years} 차 디지털금융 PM 김현규.`,
  body: `
<section class="kv-hero about-hero" aria-labelledby="about-title">
  <div class="container about-intro">
    <div class="about-id">
      <figure class="film about-thumb"><img src="/assets/img/profile-portrait.webp" alt="김현규 프로필 사진" width="720" height="1010"></figure>
      <p class="kv-name">김현규</p>
    </div>
    <p class="mono-label about-eyebrow">FIRST PENGUIN · FINTECH PATHFINDER</p>
    <h1 class="about-h1" id="about-title">먼저 뛰어들고,<br>길을 냅니다.</h1>
    <p class="kv-lead">디자이너로 시작해 창업을 거쳐, 비대면 금융 채널을 처음부터 세워 온 ${F.career.years} 차 PM. 지금은 페퍼저축은행에서 팀을 이끕니다.</p>
  </div>
  <figure class="container about-band" aria-hidden="true"><img src="/assets/img/fp/penguin-hero.webp" alt="" width="1536" height="864" loading="eager"><span class="about-band-cap mono">DEPTH 0m · FIRST DIVE</span></figure>
</section>

<section class="section ice" aria-labelledby="tl-title" id="career-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="tl-title">네 번의 다이브</h2><span class="fp-note"><span class="fp-badge">FP</span> 처음</span></div>
    <ol class="story" role="list">
      ${story}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="ways-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="ways-title">일하는 방식</h2></div>
    <ol class="ways" role="list">
      ${ways.map(([t, d, tools, h, l], i) => `<li class="reveal"><span class="ways-n num">0${i + 1}</span><b>${t}</b><p>${d}</p><small class="ways-tools">${tools}</small><a class="text-link" href="${h}">${l} →</a></li>`).join('\n      ')}
    </ol>
    <dl class="learn-line">
      <div><dt class="mono-label">배경 · 배움</dt><dd>한양사이버대 디자인학부 · 한국인터넷진흥원 핀테크비즈니스 과정 · VFX 교육 과정</dd></div>
      <div><dt class="mono-label">배경 · 나눔</dt><dd>사내 디지털마케팅 교육(그래픽 · 광고 · 데이터) · Amplitude · AppsFlyer 데이터 교육</dd></div>
    </dl>
  </div>
</section>

<section class="section section--dark about-deep" aria-labelledby="fall-title">
  <div class="container">
    <h2 class="title1" id="fall-title">빠져 본 적도 있습니다</h2>
    <ol class="falls" role="list">
      <li class="reveal"><span class="tl-year num">'13</span><b>창업을 접었습니다</b><span>그 뒤로 예산은 제 돈처럼 봅니다.</span></li>
      <li class="reveal"><span class="tl-year num">'25</span><b>서비스를 닫았습니다</b><span>1&nbsp;→&nbsp;0. 나오는 판단도 합니다.</span></li>
      <li class="reveal"><span class="tl-year num">'26</span><b>1심 패소를 뒤집었습니다</b><span>회사 대여금 소송. 증적을 직접 준비해 2심 전부 승소에 기여. <a href="/work/regulation.html">규제 대응 케이스</a></span></li>
    </ol>
  </div>
</section>

${pressSection('press-about', true)}
`,
};
