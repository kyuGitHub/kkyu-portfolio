import { F, pressSection } from '../../scripts/lib.mjs';

// 4장 이야기: 장마다 한 문장 + 그 시기의 연대기 칸. fp = 사내 최초 또는 0→1
const chapters = [
  { y: "'03 – '10", t: '만들던 사람', d: '만화와 게임을 좋아하다 코딩과 디자인을 독학했고, 디자인을 전공했습니다. 첫 회사는 영업직으로 들어가 홈페이지 통합을 맡았습니다.',
    items: [['03', '디자인 부문 수상', '전국기능경기대회'], ['07', '첫 프로젝트, 홈페이지 4&nbsp;→&nbsp;1', 'SBI저축은행', 'seed']] },
  { y: "'10 – '13", t: '직접 해 본 사람', d: '퇴직금으로 VFX를 배운 뒤 대출모집·광고대행 회사를 차렸습니다. 사람을 뽑고 월급을 주는 일을 먼저 겪었습니다.',
    items: [['10', `창업, 직원 ${F.career.startupStaff}`, '알프스드림']] },
  { y: "'13 – '21", t: '채널을 세운 사람', d: `콜센터와 온라인 대출 채널을 세워 신용대출을 ${F.nh.loan}으로 키웠고, 페퍼저축은행에서 광고팀과 모바일뱅킹을 처음부터 만들었습니다.`,
    items: [['13', '온라인 대출 채널 0&nbsp;→&nbsp;1', 'NH농협캐피탈', 'fp'], ['18', '광고 운영팀 0&nbsp;→&nbsp;1', '페퍼저축은행', 'fp'], ['19', '모바일뱅킹 0&nbsp;→&nbsp;1', `예산 ${F.banking.budget}`, 'fp'], ['21', '사내 첫 클라우드 분석', 'CXM팀 신설', 'fp']] },
  { y: "'25 –", t: '일하는 방식을 바꾸는 사람', d: '스터디와 AI로 팀이 일하는 방식을 바꾸고, 네 개로 흩어진 시스템을 하나로 합치고 있습니다.',
    items: [['25', "사내 스터디 '아이스'", F.career.studyMembers], ['26', '사내 첫 팀 단위 AI', '세컨브레인', 'fp'], ['26', '시스템 4&nbsp;→&nbsp;1', `예산 ${F.integration.budget}`, 'payoff']] },
];

const tile = ([y, t, s, k]) => {
  const inner = `<span class="tl-year num">'${y}</span><b class="tl-title">${t}</b><span class="tl-sub">${s}</span>${k === 'fp' ? '<span class="fp-badge" title="First Penguin">FP</span>' : ''}`;
  return k === 'payoff'
    ? `<li class="tl-item tl-item--payoff"><a href="/work/system-integration.html">${inner}</a></li>`
    : `<li class="tl-item${k === 'seed' ? ' tl-item--seed' : ''}">${inner}</li>`;
};

const story = chapters.map((c, i) => `<li class="story-ch reveal">
        <div class="story-h"><span class="story-n mono">0${i + 1} · ${c.y}</span><h3 class="story-t">${c.t}</h3><p class="story-d">${c.d}</p></div>
        <ol class="timeline story-tiles" role="list">${c.items.map(tile).join('')}</ol>
      </li>`).join('\n      ');

// 일하는 방식: 원칙 한 줄 + 근거 케이스
const ways = [
  ['실행이 먼저', '실행하지 않은 아이디어는 남지 않습니다. 작게 만들어 먼저 써 봅니다.', '/ai.html', 'AI Lab'],
  ['직접 만든다', '배너·랜딩·프로토타입을 직접 만들 줄 알아서, 요청서 대신 시안으로 이야기합니다.', '/work/inhouse-marketing.html', '인하우스 광고 케이스'],
  ['같은 숫자를 본다', '이벤트 설계부터 대시보드까지 만들어, 팀이 같은 숫자로 판단하게 합니다.', '/work/data-cx.html', '데이터 케이스'],
];

// 할 수 있는 일: 3묶음, 도구는 각 묶음 아래
const can = [
  ['설계하고 설득한다', '사업계획 · 제안서 · RFP · 화면설계 · 프로세스 정의', 'Figma · WBS · RFP'],
  ['직접 만든다', '광고 소재 · 랜딩 · 영상 · 프로토타입 · 간단한 HTML/CSS', 'Claude Code · MCP · Obsidian'],
  ['측정한다', '이벤트·딥링크 설계 · 택소노미 · 대시보드', 'Amplitude · AppsFlyer · Tableau'],
];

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
    <p class="kv-lead">디자이너로 시작해 창업을 거쳐, 비대면 금융 채널을 처음부터 세워 온 ${F.career.years} 차 PM. 지금은 페퍼저축은행 디지털뱅킹 매니저(팀장)로 일합니다.</p>
  </div>
  <figure class="container about-band" aria-hidden="true"><img src="/assets/img/fp/penguin-hero.webp" alt="" width="1536" height="864" loading="eager"><span class="about-band-cap mono">DEPTH 0m · FIRST DIVE</span></figure>
</section>

<section class="section ice" aria-labelledby="tl-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="tl-title">먼저 뛰어든 기록</h2><span class="fp-note"><span class="fp-badge">FP</span> 처음</span></div>
    <ol class="story" role="list">
      ${story}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="ways-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="ways-title">일하는 방식</h2></div>
    <ol class="ways" role="list">
      ${ways.map(([t, d, h, l], i) => `<li class="reveal"><span class="ways-n num">0${i + 1}</span><b>${t}</b><p>${d}</p><a class="text-link" href="${h}">${l} →</a></li>`).join('\n      ')}
    </ol>
  </div>
</section>



<section class="section" aria-labelledby="career-title">
  <div class="container">
    <div class="sh-row"><h2 class="title1" id="career-title">경력</h2></div>
    <div class="wl-list" role="list">
      <div class="wl-row wl-row--head mono" aria-hidden="true"><span>회사</span><span>직무</span><span>유형</span><span>기간</span></div>
      ${[['페퍼저축은행', '디지털뱅킹 매니저(팀장)', '저축은행', "'18 – 현재"], ['NH농협캐피탈', '다이렉트금융팀 파트장', '캐피탈', "'13 – '18"], ['알프스드림', '대표 (창업)', '창업', "'10 – '13"], ['SBI저축은행', '웹 PM', '저축은행', "'07 – '10"]].map(([c, r, t, y]) => `<div class="wl-row" role="listitem"><b class="wl-c">${c}</b><span class="wl-p">${r}</span><span class="wl-t">${t}</span><span class="wl-y num">${y}</span></div>`).join('\n      ')}
    </div>
    <h3 class="can-h title3">할 수 있는 일</h3>
    <ul class="can" role="list">${can.map(([t, d, tools]) => `<li><b>${t}</b><span>${d}</span><small>${tools}</small></li>`).join('')}</ul>
    <div class="learn">
      <div><h3 class="mono-label">배움</h3><ul role="list"><li><b>한양사이버대학교 디자인학부</b><span class="num">'09 – '14</span></li><li><b>한국인터넷진흥원 핀테크비즈니스 과정</b><span class="num">'18</span></li><li><b>VFX 교육 과정 (CG·특수영상)</b><span class="num">'10 – '11</span></li></ul></div>
      <div><h3 class="mono-label">나눔</h3><ul role="list"><li><b>사내 디지털마케팅 교육 운영</b><span>그래픽 · 광고 · 데이터</span></li><li><b>행동 데이터 교육</b><span>Amplitude · AppsFlyer</span></li><li><b>사내 스터디 '아이스'</b><span>${F.career.studyMembers}</span></li></ul></div>
    </div>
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
