import { F, icon, caseCard, casePage, results, LINKS, ext , stamp } from '../../scripts/lib.mjs';

const back = { href: '/ai.html', label: 'AI Lab' };
const T = {
  sb: { href: '/ai/second-brain.html', title: '세컨브레인' },
  kg: { href: '/ai/knellgrave.html', title: '넬그레이브' },
  ad: { href: '/ai/admin-generator.html', title: '어드민 화면 제너레이터' },
  hub: { href: '/ai/project-hub.html', title: '프로젝트 허브' },
  pd: { href: '/ai/process-design.html', title: '프로세스설계' },
};

const cards = [
  { ...T.sb, year: "'25 – 현재", key: `회의록 ${F.secondBrain.minutes}`, image: '/assets/img/work/secondbrain-1.webp', imageAlt: '세컨브레인 지식 그래프 화면 (샘플 데이터)', eyebrow: '2025.02 – 현재 · 운영 중', title: '세컨브레인', desc: `Plaud 녹음 → Claude 변환 → 옵시디언 위키로 이어지는 팀 지식 시스템. 30억 통합 프로젝트 팀에 사내 최초로 적용해 요구사항 ${F.secondBrain.requirements}, 의사결정 ${F.secondBrain.decisions}을 쌓았습니다.`, badges: ['사내 최초 팀 적용', '운영 중'] },
  { ...T.kg, year: "'26", key: 'PM × AI 에이전트 게임', image: '/assets/img/work/knellgrave-1.webp', imageAlt: '넬그레이브 게임 화면', eyebrow: `개인 프로젝트 · 프로토타입 ${F.knellgrave.version}`, title: '넬그레이브', desc: '세로형 다크판타지 서바이버 슈팅 게임. 기획·플레이 피드백·아트 디렉팅은 사람이, 코드·테스트·픽셀 아트 생성은 AI가 맡아 1인 개발했습니다.', badges: ['게임', '프로토타입'] },
  { ...T.ad, year: "'26", key: 'PPT 대신 동작하는 화면', image: '/assets/img/work/admin-studio.webp', imageAlt: '어드민 화면 제너레이터의 편집 화면 (재현 화면)',  eyebrow: '개인 프로젝트 · 2026.10 · 약 4주', title: '어드민 화면 제너레이터', desc: '요구사항을 넣으면 디자인 시스템 규격대로 어드민 화면과 화면정의서를 만드는 도구. PPT 화면설계서를 대체하는 것이 목표입니다.', badges: ['업무 도구', '사내 파일럿 제안'] },
  { ...T.hub, year: "'26 – 현재", key: `회의 전 화면 한 장 ${F.hub.screen}`, image: '/assets/img/work/project-hub.webp', imageAlt: '프로젝트 허브 운영 구조도: 사용자, 지식관리, 클라우드, 외부 서비스 4개 영역', eyebrow: '2026.11 – 현재 · 개발 중', title: '프로젝트 허브', desc: '세컨브레인, 프로세스설계, 화면설계 세 축을 한 앱으로 합치고, 세 축의 산출물을 AI로 서로 대조합니다.', badges: ['팀 단위 AI', '개발 중'] },
];

const makes = [
  { href: LINKS.diary, ext: true, year: "'26 – 현재", title: '에이전트 일기', desc: '빌더 에이전트 누렁이가 만들고 매일 갱신하는 사이트. 에이전트들이 하루 동안 한 일을 일기로 남깁니다', tag: '웹 · 매일 갱신', image: '/assets/img/work/agent-diary.webp' },
  { href: '/ai/second-brain.html', year: "'26", title: '지식 그래프 뷰어', desc: '세컨브레인 노트 사이의 관계를 2D·3D 그래프와 요구사항 표로 보여 주는 웹 뷰어. Claude Code와 함께 이틀 만에 만들었습니다', tag: '웹 · 보기 6가지', image: '/assets/img/work/secondbrain-2.webp' },
  { href: T.kg.href, year: "'26", title: '넬그레이브', desc: '기획·플레이 피드백·아트 디렉팅은 사람이, 코드·테스트·픽셀 아트는 AI가 맡아 1인 개발한 세로형 다크판타지 서바이버 슈팅 게임', tag: `게임 · ${F.knellgrave.version}`, image: '/assets/img/work/knellgrave-1.webp' },
];

const agents = [
  { id: 'kkyu', name: '김현규', role: '본인 · 방향과 결정', img: null, layer: 'person',
    lead: '큰 그림을 정하고 최종 결정을 내립니다. 에이전트는 초안과 근거를 만들고, 결정은 언제나 사람이 합니다.',
    rows: [['맡는 일', '방향 설정, 우선순위, 최종 검수와 결재'], ['원칙', '실수하면 안 되는 일일수록 원문과 대조해 직접 검증합니다']] },
  { id: 'bobbi', name: '뽀삐', role: '매니저', img: 'bobbi', layer: 'manager',
    lead: '요청을 받아 해석하고, 실무 에이전트 셋에게 일을 나눠 맡긴 뒤 결과를 모아 1차 검수합니다.',
    rows: [['맡는 일', '요청 해석, 업무 분배, 초안 작성, 산출물 통합과 1차 검수'], ['산출물', '업무 초안, 리서치 요약, 검토 의견'], ['실행 환경', 'OpenClaw (작업 실행)']] },
  { id: 'neukggu', name: '늑뀨', role: '리서처', img: 'neukggu', layer: 'worker',
    lead: '자료와 근거를 찾고 문서로 정리합니다. 한 번 맡은 단서는 끝까지 추적합니다.',
    rows: [['맡는 일', '조사, 문서화, 로그 추적, 경쟁사 조사'], ['산출물', '리서치 문서, 법률 검토용 원문 대조 자료 (법제처 데이터 MCP 연동)']] },
  { id: 'nuleongi', name: '누렁이', role: '빌더', img: 'nuleongi', layer: 'worker',
    lead: '코드로 만들고 배포합니다. 예쁜 코드보다 돌아가는 코드가 먼저입니다.',
    rows: [['맡는 일', '개발, 자동화, 배포, 예약 작업과 인프라 관리'], ['산출물', '자동화 스크립트, 웹 도구, 매일 갱신되는 에이전트 일기 사이트']] },
  { id: 'kkukku', name: '꾸꾸', role: '디자이너', img: 'kkukku', layer: 'worker',
    lead: 'PRD, 화면, 문구를 한 번에 묶어 정리합니다.',
    rows: [['맡는 일', 'PRD, 화면 설계, 마이크로카피'], ['산출물', '요구사항 초안, 화면 프로토타입, 테스트케이스 초안']] },
  { id: 'duggu', name: '덕구', role: '아카이비스트', img: 'duggu', layer: 'archive',
    lead: '팀이 만든 작업, 결정, 사건을 놓치지 않고 기록해 옵시디언 지식 저장소로 묶습니다. 이 기록이 다음 작업의 맥락이 됩니다.',
    rows: [['맡는 일', '기록, 아카이브, 검색, 요약, 태깅'], ['실행 환경', 'Hermes (지식 자산화) · 옵시디언']] },
];

const node = a => `<button type="button" class="agent-node" data-agent="${a.id}" aria-pressed="false" aria-controls="agent-${a.id}">
            ${a.img ? `<img src="/assets/img/agents/${a.img}.webp" alt="" width="44" height="44">` : '<span class="an-avatar" aria-hidden="true">김</span>'}
            <span class="an-text"><span class="an-name">${a.name}</span><span class="an-role">${a.role}</span></span>
          </button>`;
const by = layer => agents.filter(a => a.layer === layer);

const list = {
  path: 'ai.html', nav: 'ai', darkHeader: true,
  title: 'AI Lab · 김현규',
  description: `팀이 함께 쓰는 프로젝트 허브(세컨브레인·프로세스설계·화면설계)와 역할을 나눠 일하는 업무용 AI 에이전트 ${F.agents.count}, 그리고 AI와 함께 만든 제작물.`,
  body: `
<section class="lab-hero" aria-labelledby="lab-title">
  <svg class="lab-wave" viewBox="0 0 1600 600" preserveAspectRatio="none" aria-hidden="true">
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path class="lw lw-${i}" d="M-400 ${300 + i * 14} C -200 ${180 + i * 22}, 0 ${420 - i * 18}, 200 ${300 + i * 14} S 600 ${180 + i * 22}, 800 ${300 + i * 14} S 1200 ${420 - i * 18}, 1400 ${300 + i * 14} S 1800 ${180 + i * 22}, 2000 ${300 + i * 14}"/>`).join('')}
  </svg>
  <div class="container lab-hero-in">
    <span class="mono-label">AI LAB · 2025 –</span>
    <h1 class="lab-title" id="lab-title">AI도<br><em>먼저</em> 씁니다.</h1>
    <p class="lab-lede">PM의 일을 AI로 다시 짭니다. 팀이 함께 쓰는 프로젝트 허브, 역할을 나눠 일하는 에이전트, 그리고 그 둘로 만든 제작물입니다.</p>
    <nav class="lab-index" aria-label="AI Lab 목차">
      <a href="#hub"><span class="mono">01</span>프로젝트 허브</a>
      <a href="#agents"><span class="mono">02</span>에이전트 구조</a>
      <a href="#makes"><span class="mono">03</span>제작물</a>
    </nav>
  </div>
  <div class="container">
    <dl class="lab-stats">
      <div><dt>${F.secondBrain.minutes}</dt><dd>회의록 작성 시간</dd></div>
      <div><dt>${F.secondBrain.requirements}</dt><dd>통합시스템 프로젝트 요구사항 추적</dd></div>
      <div><dt>${F.hub.effort}</dt><dd>화면설계 공수 · 과거 방식 대비</dd></div>
    </dl>
  </div>
</section>

<section class="lab-ch" id="hub" aria-labelledby="hub-title">
  <div class="container">
    <header class="lab-ch-head">
      <span class="lab-ch-num mono">01 / PROJECT HUB</span>
      <h2 class="lab-ch-title" id="hub-title">팀이 함께 쓰는<br>프로젝트 허브</h2>
      <p class="lab-ch-lede">흩어져 있던 AI 도구를 한 앱, 한 계정으로 합쳤습니다. 요구사항, 프로세스, 화면을 기능 ${F.hub.featureUnits} 단위로 묶고, 세 축이 서로 맞는지 AI로 대조해 감리·검수 증적으로 남깁니다.</p>
    </header>
    <a class="lab-hub-cover reveal" href="${T.hub.href}">
      <figure class="film"><img src="/assets/img/work/project-hub.webp" alt="프로젝트 허브 운영 구조도: 사용자, 지식관리, 클라우드, 외부 서비스 4개 영역" loading="lazy" width="1600" height="1000">${stamp('/assets/img/work/project-hub.webp')}</figure>
      <span class="lab-hub-cap"><span><span class="mono-label">2026.11 – 현재 · 개발 중</span><b>프로젝트 허브 케이스 보기</b></span><span aria-hidden="true">↗</span></span>
    </a>
    <a class="lab-zoom" href="/assets/img/work/project-hub.webp" target="_blank" rel="noopener">구조도 크게 보기 ↗</a>
    <ol class="lab-axes" role="list">
      <li class="reveal"><a href="${T.sb.href}">
        <figure class="lab-ax-media"><img src="/assets/img/work/secondbrain-1.webp" alt="세컨브레인 3D 지식 그래프 (샘플 데이터)" loading="lazy" width="1600" height="1000"></figure>
        <span class="lab-ax-num mono">① 세컨브레인</span>
        <b class="lab-ax-title">회의에서 요구사항과 결정까지</b>
        <span class="lab-ax-desc">회의 녹음을 회의록으로 바꾸고 요구사항 ${F.secondBrain.requirements}, 의사결정 ${F.secondBrain.decisions}을 서로 이어 추적합니다.</span>
        <span class="lab-ax-key">회의록 ${F.secondBrain.minutes} ↗</span>
      </a></li>
      <li class="reveal"><a href="${T.pd.href}">
        <figure class="lab-ax-media"><img src="/assets/img/work/process-design.webp" alt="요구사항, 업무 흐름, 화면설계가 이어지는 구조도" loading="lazy" width="1600" height="1000"></figure>
        <span class="lab-ax-num mono">② 프로세스설계</span>
        <b class="lab-ax-title">요구사항을 업무 흐름으로</b>
        <span class="lab-ax-desc">외부 문서를 기능 단위 MD로 바꾸고 흐름도 웹페이지로 정리해, 요구사항·화면과 나란히 대조합니다.</span>
        <span class="lab-ax-key">정의서 ${F.hub.processDocs} 배포 ↗</span>
      </a></li>
      <li class="reveal"><a href="${T.ad.href}">
        <figure class="lab-ax-media"><img src="/assets/img/work/hub-screens-detail.webp" alt="AI가 만든 한도조회 화면 흐름 3단계 (재현 화면)" loading="lazy" width="1600" height="1000"></figure>
        <span class="lab-ax-num mono">③ 화면설계 · 어드민 화면 제너레이터</span>
        <b class="lab-ax-title">프로세스를 동작하는 화면으로</b>
        <span class="lab-ax-desc">원하는 화면을 말하면 디자인 시스템 규격대로 AI가 화면과 화면정의서를 만들고, Figma로 배포합니다.</span>
        <span class="lab-ax-key">AI 화면 초안 ${F.hub.screen} ↗</span>
      </a></li>
    </ol>
    <div class="lab-bento reveal" aria-label="프로젝트 허브 재현 화면">
      <figure class="lab-bento-a"><img src="/assets/img/work/hub-verify.webp" alt="요구사항, 프로세스, 화면의 연결을 한 표로 보는 추적 매트릭스 (재현 화면)" loading="lazy" width="1600" height="1000"><figcaption><span class="mono-label">VERIFY</span>추적 매트릭스 · 발견사항</figcaption></figure>
      <figure class="lab-bento-b"><img src="/assets/img/work/hub-knowledge.webp" alt="요구사항, 회의록, 의사결정을 잇는 지식 그래프 (재현 화면)" loading="lazy" width="1600" height="1000"><figcaption><span class="mono-label">KNOWLEDGE</span>지식 그래프</figcaption></figure>
      <figure class="lab-bento-c"><img src="/assets/img/work/hub-screens.webp" alt="AI 화면 생성과 운영 화면 대조 (재현 화면)" loading="lazy" width="1600" height="1000"><figcaption><span class="mono-label">SCREENS</span>화면 생성 · 운영 대조</figcaption></figure>
      <p class="lab-bento-note">허브 디자인 시스템으로 다시 그린 재현 화면입니다. 데이터와 명칭은 예시로 바꿨습니다.</p>
    </div>
    <div class="lab-goals reveal" aria-label="프로젝트 허브 도입 목표">
      <p class="lab-goals-h"><span class="mono-label">GOALS</span>도입 목표 · 2026.11 개발 중이라 아직 실측 전입니다</p>
      <dl>
        <div><dt>${F.hub.adoptGoal}</dt><dd>AI 발견사항 채택률</dd></div>
        <div><dt>${F.hub.reportGoal}</dt><dd>감리·검수 증적 보고서 생성</dd></div>
        <div><dt>${F.hub.pmGoal}</dt><dd>산출물 1종 검증에 드는 PM 시간</dd></div>
      </dl>
    </div>
    <p class="lab-verify reveal"><span class="mono-label">CROSS-CHECK</span>요구사항에 없는 화면, 화면에 빠진 프로세스처럼 세 축 사이에 어긋난 곳을 AI가 찾아냅니다. 이 기록이 감리·검수 증적이 됩니다.</p>
  </div>
</section>

<section class="section ice principles" aria-labelledby="principles-title">
  <div class="container">
    <div class="sh-split">
      <div><span class="eyebrow">PRINCIPLES</span><h2 class="title1" id="principles-title">금융 회사에서<br>AI를 쓰는 원칙</h2></div>
    </div>
    <dl class="rows">
      <div class="row reveal"><dt>경계</dt><dd class="row-body"><h3>외부망 전용, 개인정보 미취급</h3></dd></div>
      <div class="row reveal"><dt>검증</dt><dd class="row-body"><h3>실수하면 안 되는 일일수록 원문 대조</h3></dd></div>
      <div class="row reveal"><dt>권한</dt><dd class="row-body"><h3>역할별 권한과 금지 규칙을 문서로</h3></dd></div>
      <div class="row reveal"><dt>확산</dt><dd class="row-body"><h3>혼자 쓰지 않고 팀에 퍼뜨리기</h3></dd></div>
      <div class="row reveal"><dt>체험</dt><dd class="row-body"><h3>사용법 교육보다 바로 쓰는 환경을 먼저</h3></dd></div>
    </dl>
  </div>
</section>

<section class="lab-ch lab-ch--agents" id="agents" aria-labelledby="agents-title">
  <div class="container">
    <header class="lab-ch-head">
      <span class="lab-ch-num mono">02 / AGENTS</span>
      <h2 class="lab-ch-title" id="agents-title">역할을 나눠 일하는<br>에이전트 ${F.agents.count}</h2>
      <p class="lab-ch-lede">한 명의 만능 AI 대신, 사람 팀처럼 역할을 나눴습니다. 매니저가 요청을 받아 실무 에이전트 셋에게 나눠 맡기고, 기록 담당이 결과를 지식으로 쌓습니다. 결정은 언제나 사람이 합니다.</p>
    </header>
    <ol class="lab-steps reveal" role="list" aria-label="에이전트 작업 흐름">
      <li><span class="mono">01</span><b>요청</b><span>사람이 방향과 우선순위를 정해 매니저에게 맡깁니다</span></li>
      <li><span class="mono">02</span><b>분배</b><span>매니저 뽀삐가 요청을 해석해 리서처·빌더·디자이너에게 나눕니다</span></li>
      <li><span class="mono">03</span><b>실행</b><span>각자 조사, 개발·배포, 화면·문구 초안을 만듭니다</span></li>
      <li><span class="mono">04</span><b>검수</b><span>매니저가 1차 검수하고, 사람이 원문과 대조해 최종 결정합니다</span></li>
      <li><span class="mono">05</span><b>기록</b><span>아카이비스트 덕구가 작업과 결정을 옵시디언에 남겨 다음 작업의 맥락으로 씁니다</span></li>
    </ol>
    <div data-agent-map data-default="bobbi">
      <div class="agent-map">
        <div class="agent-col"><span class="agent-layer-label">사람</span>
          ${by('person').map(node).join('')}
        </div>
        <div class="agent-col"><span class="agent-layer-label">매니저 · OpenClaw</span>
          ${by('manager').map(node).join('')}
        </div>
        <div class="agent-col"><span class="agent-layer-label">실무 에이전트</span>
          ${by('worker').map(node).join('\n          ')}
        </div>
      </div>
      <div class="agent-archive">
        <div><span class="agent-layer-label">기록 · Hermes</span>${by('archive').map(node).join('')}</div>
      </div>
    </div>
    <div class="agent-detail">
      ${agents.map(a => `<article id="agent-${a.id}" data-agent-panel="${a.id}">
        <div><span class="eyebrow">${a.role}</span><h3>${a.name}</h3></div>
        <div class="stack"><p>${a.lead}</p><dl>${a.rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="lab-ch" id="makes" aria-labelledby="makes-title">
  <div class="container">
    <header class="lab-ch-head">
      <span class="lab-ch-num mono">03 / MAKES</span>
      <h2 class="lab-ch-title" id="makes-title">허브와 에이전트로<br>만든 것들</h2>
    </header>
    <ul class="lab-makes" role="list">
      ${makes.map(m => `<li class="reveal"><a href="${m.href}"${m.ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>
        <span class="lm-year mono">${m.year}</span>
        ${m.image ? `<span class="lm-media"><img src="${m.image}" alt="" loading="lazy" width="320" height="200"></span>` : '<span class="lm-media lm-media--none" aria-hidden="true"></span>'}
        <span class="lm-text"><b>${m.title}</b><span>${m.desc}</span></span>
        <span class="lm-tag">${m.tag} ${m.ext ? icon.out : '<span aria-hidden="true">↗</span>'}</span>
      </a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

`,
};

const sb = {
  path: 'ai/second-brain.html', nav: 'ai',
  title: '세컨브레인 · 김현규',
  description: `회의록·요구사항·의사결정을 연결된 지식으로 쌓는 팀 단위 AI 시스템. 회의록 작성 ${F.secondBrain.minutes}, 요구사항 ${F.secondBrain.requirements} 축적.`,
  body: casePage({
    cover: '/assets/img/work/secondbrain-1.webp',
    back, eyebrow: '프로젝트 허브 ① 세컨브레인 · 2025.02 – 현재 · 운영 중',
    title: '휘발되던 회의와 결정을<br>추적 가능한 자산으로',
    lead: `회의록, 요구사항, 의사결정이 사람의 기억과 메신저에 흩어져 사라지던 문제를 풀기 위해 만든 시스템입니다. 30억 규모 통합시스템 프로젝트 팀에 사내 최초로 팀 단위로 적용했습니다.`,
    summary: [['역할', '설계 · 구축 · 팀 전파'], ['기간', '2025.02 – 현재'], ['팀 적용', '2026.07 – 현재 · 통합시스템 PMO 5명'], ['결과', `회의록 ${F.secondBrain.minutes}`]],
    sections: [
      { h: '문제', body: '<p>큰 프로젝트일수록 "이 요구사항은 어느 회의에서 나왔지?", "이 결정은 누가 왜 했지?"를 찾는 데 시간이 많이 듭니다. 회의록은 작성에 1시간씩 걸렸고, 써 둔 기록도 서로 연결되지 않아 다시 찾기 어려웠습니다.</p>' },
      { h: '구조', body: `<figure class="figure"><div class="frame"><ol class="flow"><li><b>수집</b><span>Plaud(AI 녹음기) 회의 녹음, 문서, 외부 데이터</span></li><li><b>변환</b><span>Claude Code가 회의록·요구사항 초안 작성</span></li><li><b>전처리</b><span>옵시디언 규칙 검사(린팅)</span></li><li><b>분류</b><span>태그와 백링크로 연결</span></li><li><b>위키</b><span>회의 → 요구사항 → 결정 추적</span></li></ol></div><figcaption>데이터 수집부터 위키 구축까지 5단계</figcaption></figure><ul><li>회의록 작성 규칙을 표준화해 팀에 전파했습니다. 팀원은 문서화 대신 회의에 집중합니다.</li><li>요구사항, 프로세스 정의, 화면 프로토타입 템플릿을 표준화하고 AI가 초안을 채우게 했습니다.</li><li>운영 원칙은 외부망 전용, 개인정보 미취급, 비식별 자료만 사용입니다.</li></ul><h3>그래프 뷰어를 웹으로</h3><p>쌓인 노트를 한눈에 보도록 노트 간 관계를 2D·3D 지식 그래프와 요구사항 표로 보여 주는 웹 뷰어를 Claude Code와 함께 이틀 만에 만들었습니다(커밋 21회). 근거 회의가 없는 요구사항과 바뀐 요구사항이 바로 보입니다.</p><ul><li>보기 6가지: 표, 3D 브레인, 자유, 별자리, 계층, 타임라인</li><li>데이터는 GitHub에 올리지 않고 비공개 저장소(Supabase)에 두며, 열람 명단에 있는 사람만 로그인해 봅니다.</li><li>비식별 노트 중 바뀐 것만 60분마다 자동으로 올리고, 마지막 업로드 시각을 화면에 표시합니다.</li></ul>` },
      { h: '화면', body: '<div class="shots shots--2"><img src="/assets/img/work/secondbrain-1.webp" alt="3D 지식 그래프 보기" loading="lazy" width="1600" height="1000"><img src="/assets/img/work/secondbrain-2.webp" alt="별자리 보기: 핵심 주장 노트를 원 위에 고정한 그래프" loading="lazy" width="1600" height="1000"></div><p class="caption">샘플 데이터로 만든 화면입니다. 실제 프로젝트 데이터는 공개하지 않습니다.</p>' },
      { h: '결과', body: results([[F.secondBrain.minutes, '회의록 작성 시간'], [F.secondBrain.weekly, '주간보고 작성 시간 (도입 초기)'], [F.secondBrain.requirements, '요구사항 축적'], [F.secondBrain.decisions, '의사결정 축적']]) + '<p>흩어지던 업무 지식을 팀 자산으로 운영한 사내 첫 사례입니다.</p>' },
      { h: '배운 점', body: '<p>AI를 팀에 들이는 데 가장 중요했던 것은 규칙이었습니다. 작성 규칙과 템플릿을 먼저 정하니 사람마다 다른 기록이 같은 모양으로 쌓였고, 그래야 연결이 생겼습니다.</p>' },
    ],
    prev: T.hub, next: T.pd,
  }),
};

const kg = {
  path: 'ai/knellgrave.html', nav: 'ai',
  title: '넬그레이브 · 김현규',
  description: 'AI 에이전트와 1인 개발한 세로형 다크판타지 서바이버 슈팅 게임. 기획과 품질 기준은 사람이, 개발은 AI가.',
  body: casePage({
    cover: '/assets/img/work/knellgrave-1.webp',
    back, eyebrow: `개인 프로젝트 · 프로토타입 ${F.knellgrave.version}`,
    title: '개발 전문가가 아닌 PM이<br>AI 에이전트와 게임 만들기',
    lead: '『넬그레이브: 마지막 종지기』는 한 손으로 15분 한 판을 즐기는 세로형 다크판타지 서바이버 슈팅 게임입니다. PM이 AI 에이전트만으로 실제 제품을 어디까지 만들 수 있는지 확인하려고 시작했습니다.',
    summary: [['역할', '기획 · 플레이 피드백 · 아트 디렉팅'], ['AI가 맡은 일', '코드 · 테스트 · 픽셀 아트'], ['상태', `프로토타입 ${F.knellgrave.version}`], ['버전', `${F.knellgrave.versions} 반복`]],
    sections: [
      { h: '화면', body: '<div class="shots"><img src="/assets/img/work/knellgrave-1.webp" alt="넬그레이브 타이틀 화면" loading="eager" width="780" height="1688"><img src="/assets/img/work/knellgrave-2.webp" alt="캐릭터 선택 화면: 마지막 종지기, 도자기 마녀 노아, 그림자 기사 오르윈" loading="eager" width="780" height="1688"><img src="/assets/img/work/knellgrave-3.webp" alt="전투 화면: 적에게 둘러싸인 플레이어와 HUD" loading="eager" width="780" height="1688"><img src="/assets/img/work/knellgrave-4.webp" alt="보스전 화면: 거종 장군 바르함" loading="eager" width="780" height="1688"></div>' },
      { h: '만든 것', body: '<ul><li>기획서에는 KPI 가설, 수익 모델, 리스크 표, IP·상표 점검, 출시 체크리스트까지 담았습니다.</li><li>조작은 이동만 하고 공격은 자동, 레벨업 때 카드 3장 중 1장을 고르는 로그라이트 구조</li><li>고유 공격과 엔딩을 가진 캐릭터 3종, 페이즈가 3단계인 보스 5종, 스테이지 4개와 적 16종 이상</li><li>무기·패시브 진화 9종과 궁극기, 피난처 영구 강화, 유물 8종, 동료, 도감, 회차 모드</li><li>튜토리얼, 쉬운 난이도 모드, 저장 데이터 손상 복구</li></ul>' },
      { h: '사람과 AI의 역할 분담', body: `<dl class="rows"><div class="row"><dt>사람</dt><dd class="row-body"><p>기획, 플레이 피드백, 아트 디렉팅, 일러스트 리터칭. "처음 하는 사람이 한 손으로 폰을 들고 할 때"를 기준으로 모든 결정을 점검했습니다.</p></dd></div><div class="row"><dt>Claude</dt><dd class="row-body"><p>코드 전체(Phaser 3), 테스트, 시나리오 초안. 픽셀 스프라이트와 모션은 Claude가 PixelLab을 MCP(AI와 외부 도구를 잇는 규격)로 연결해 직접 생성했습니다.</p></dd></div><div class="row"><dt>리뷰 에이전트</dt><dd class="row-body"><p>UX, UI, 레벨디자인 관점의 에이전트들이 직접 플레이하고 리뷰했습니다(v1.9에서 5명, v2.2에서 3명).</p></dd></div><div class="row"><dt>일러스트</dt><dd class="row-body"><p>Morphic으로 생성하고 사람이 리터칭했습니다.</p></dd></div></dl>` },
      { h: '품질을 지킨 방법', body: `<p>AI가 빠르게 만드는 만큼 깨지는 것도 빨랐습니다. 그래서 배포 조건을 먼저 정했습니다.</p><ul><li>배포 전마다 회귀 테스트 <strong>${F.knellgrave.regression}</strong>과 봇 자동 플레이 검증을 돌립니다.</li><li>회고에서 작업 규칙 <strong>${F.knellgrave.rules}</strong>를 만들고, 하나라도 빠지면 배포하지 않습니다. 예: 두 가지 폰 크기(390×844, 360×640)에서 캡처해 눈으로 확인, 자주 누르는 버튼은 엄지 영역에 44px 이상, 일괄 치환 금지, 흐름을 바꾸면 테스트도 같은 수정에서 고치기.</li><li>성능: ${F.knellgrave.perf}, 6판 연속 플레이에서 메모리 누수 0.</li><li>페이지 용량이 16.2MB로 한도를 넘자 96색 양자화로 14.9MB까지 줄였습니다.</li></ul>` },
      { h: '배운 점', body: '<ol class="case-list"><li><strong>"완료"의 기준은 실제 폰 화면입니다.</strong> 화면에서 확인하기 전에 완료로 넘긴 일이 반복돼, 두 화면 크기 캡처를 배포 조건으로 삼았습니다.</li><li><strong>한 곳을 고치면 다른 곳이 깨집니다.</strong> 일괄 치환으로 1.5초가 1.5ms로 바뀐 사고 이후, 흐름 변경과 테스트 수정을 한 묶음으로 처리합니다.</li><li><strong>만든 사람과 하는 사람의 기준은 다릅니다.</strong> 플레이어 피드백 5건이 모두 이 차이에서 나왔고, 이후 결정은 처음 하는 사람 기준으로 점검합니다.</li></ol>' },
    ],
    prev: T.ad,
  }),
};

const ad = {
  path: 'ai/admin-generator.html', nav: 'ai',
  title: '어드민 화면 제너레이터 · 김현규',
  description: '요구사항을 넣으면 디자인 시스템 규격대로 어드민 화면과 화면정의서를 만드는 AI 도구. PPT 화면설계서를 대체하는 것이 목표.',
  body: casePage({
    cover: '/assets/img/work/admin-studio.webp',
    back, eyebrow: '프로젝트 허브 ③ 화면설계 · 2026.10 – 현재',
    title: 'PPT 화면설계서 대신<br>동작하는 화면을 넘기기',
    lead: 'PM이 요구사항을 넣으면 디자인 시스템 규격대로 동작하는 어드민 화면을 AI가 만들고, PM은 클릭으로 고친 뒤 화면정의서와 함께 개발자에게 넘깁니다. 문제 정의, PRD, 구현까지 약 4주 동안 직접 진행했습니다.',
    summary: [['역할', '문제 정의 · PRD · 구현 지휘'], ['기간', '2026.10 · 약 4주'], ['상태', '프로젝트 허브 화면설계 축으로 통합'], ['목표', `PM 수정 포함 화면 완성 ${F.admin.goal}`]],
    sections: [
      { h: '문제', body: '<p>어드민 화면 하나가 현업 → PM → 디자이너 → 퍼블리셔 → 개발자 5단계를 거쳤고, PM이 PPT로 목업을 그리는 단계가 병목이었습니다. 화면 하나에 30분~1시간, 정보가 많으면 2~3시간이 걸렸습니다.</p><ul><li>상태·권한별 케이스를 미리 볼 시간이 없었습니다.</li><li>개발 중에 항목·버튼 추가 요청이 화면마다 생겨 수정 개발로 돌아갔습니다.</li><li>전달 단계마다 기획 의도가 조금씩 빠졌습니다.</li></ul><p>PM 인터뷰(5라운드, 25문항)로 이 병목을 확인했습니다.</p>' },
      { h: '만든 것', body: `<figure class="figure"><div class="frame"><ol class="flow"><li><b>요청서</b><span>화면명, 패턴, 항목, 버튼 동작, 상태별 케이스</span></li><li><b>AI 생성</b><span>Claude가 JSON 화면 스키마 생성, 검증 실패 시 자동 재시도</span></li><li><b>렌더링</b><span>디자인 시스템 컴포넌트로 그리고 샘플 데이터 채움</span></li><li><b>클릭 편집</b><span>속성 패널, 자연어 수정, 케이스용 화면 복제</span></li><li><b>내보내기</b><span>미리보기 URL, 화면정의서, HTML, PNG, JSON</span></li></ol></div><figcaption>요청서에서 개발 전달까지 PM 혼자 끝내는 흐름</figcaption></figure><h3>AI를 제약된 시스템으로 설계</h3><ul><li>AI가 자유롭게 HTML을 쓰지 않고 <strong>정해진 JSON 스키마만</strong> 출력하게 했습니다. 디자인 규격을 강제할 수 있고, 같은 입력에서 결과가 흔들리는 것도 줄었습니다.</li><li>시스템 프롬프트와 참고 화면은 프롬프트 캐싱으로 재사용하고, 사용자별 일일 한도와 호출별 비용 로그를 둡니다. 화면당 비용은 약 350~650원으로 추정했습니다.</li><li>실제 고객 정보는 쓰지 않고 샘플 데이터를 자동으로 채웁니다.</li></ul><p class="caption">React 19 · TypeScript · Vite · Supabase · Vercel · Anthropic SDK</p><p class="caption">맨 위 화면은 허브 디자인 시스템으로 다시 그린 재현 화면입니다. 데이터와 명칭은 예시로 바꿨습니다.</p>` },
      { h: '화면', body: '<figure class="figure"><div class="frame frame--img"><img src="/assets/img/work/admin-studio.webp" alt="어드민 화면을 클릭과 말로 고치는 편집 화면 (재현 화면)" loading="lazy" width="1600" height="1000"></div><figcaption>AI가 만든 초안을 클릭과 말로 고치는 단계. 다시 그린 재현 화면이며 데이터와 명칭은 예시입니다</figcaption></figure>' },
      { h: '목표 지표', body: results([[F.admin.goal, `PM 수정까지 포함한 화면 완성 (현재 ${F.admin.now}, AI 초안 자체는 ${F.hub.screen})`, '목표'], [F.admin.concepts, '1시간에 만드는 화면 컨셉', '목표'], [F.admin.asks, '개발자가 되묻는 항목', '목표']]) + '<p class="caption">파일럿 전이라 모두 목표치입니다. 결과가 나오면 업데이트합니다.</p>' },
      { h: '배운 점', body: '<p>AI에게 자유를 줄수록 결과를 믿기 어려웠습니다. 출력 형식을 스키마로 묶고 검증과 재시도를 붙이자, 현업에 넘길 수 있는 수준으로 결과가 안정됐습니다.</p><p>이 도구는 지금 <a href="/ai/project-hub.html">프로젝트 허브</a>의 세 번째 축인 화면설계로 들어가, <a href="/ai/process-design.html">프로세스설계</a>에서 넘어온 정의서를 화면으로 바꾸는 역할을 맡습니다.</p>' },
    ],
    prev: T.pd, next: T.kg,
  }),
};

const hub = {
  path: 'ai/project-hub.html', nav: 'ai',
  title: '프로젝트 허브 · 김현규',
  description: `세컨브레인, 프로세스설계, 화면설계 세 축을 한 앱으로 합친 팀 단위 AI 허브. 팀원은 회의 전에 화면 한 장을 ${F.hub.screen}에 만들어 갑니다.`,
  body: casePage({
    cover: '/assets/img/work/project-hub.webp', heroStat: false,
    back, eyebrow: 'AI Lab 01 · 2026.11 – 현재 · 개발 중',
    title: '세컨브레인 · 프로세스 · 화면<br>세 축을 허브 하나로',
    lead: '세컨브레인, 프로세스설계, 화면설계 세 축을 한 앱으로 합치고 있습니다. 세 축의 산출물을 한곳에서 관리하고 AI로 서로 대조해, 감리·검수 증적과 PM 품질관리에 씁니다.',
    summary: [['역할', '기획 · 설계 · 개발 지휘 · 운영 관리'], ['기간', '2026.11 – 현재'], ['사용자', '팀원 5명 · 관리자'], ['결과', `화면설계 공수 ${F.hub.effort}`]],
    sections: [
      { h: '문제', body: `<p>통합시스템 프로젝트는 ${F.integration.vendor}이 함께 움직입니다. 내부 직원이 원하는 기능을 개발사에 설명하고 확인받는 일이 매일 반복됩니다. 말과 문서로 설명하면 서로 다르게 이해해, 같은 설명을 몇 번씩 되풀이하는 일이 많았습니다.</p><p>팀원들도 AI를 써 보고 싶어 했습니다. 하지만 회의, 보고, 문서 작업에 하루가 다 가서 새 도구를 배울 시간을 낼 수 없었습니다.</p><h3>목표 두 가지</h3><ol class="case-list"><li>개발사에 원하는 걸 빠르고 정확하게 전달합니다.</li><li>팀원이 따로 시간을 내지 않아도 AI 덕을 보게 합니다.</li></ol>` },
      { h: '구조', body: `<p>운영 구조를 사용자, 지식관리, 클라우드, 외부 서비스 4개 영역으로 나눴습니다. 위 그림이 그 구조도입니다.</p><dl class="rows"><div class="row"><dt>사용자</dt><dd class="row-body"><p>팀원은 요청하고 결과를 받아 봅니다. 관리자는 지식, 허브 계정, 허브 개발을 맡습니다. 외부 개발사는 허브 소스를 받아 별도로 운영합니다.</p></dd></div><div class="row"><dt>지식관리</dt><dd class="row-body"><p>Claude Code가 작업의 중심입니다. 회의 녹음을 전사해 옵시디언 위키로 쌓고, 보고서와 회의록을 쓰고, 정기 작업은 크론잡으로 돌립니다.</p></dd></div><div class="row"><dt>클라우드</dt><dd class="row-body"><p>세 축을 담은 프로젝트 허브와 디자인 시스템 3종(어드민, APP/WEB, 문서)을 둡니다. 허브는 Claude 데스크탑으로 개발합니다.</p></dd></div><div class="row"><dt>외부 서비스</dt><dd class="row-body"><p>Plaud(회의 녹음), Notion(운영 페이지), Figma(화면설계), GitHub·Vercel·Supabase(허브 코드, 배포, 로그인과 DB)</p></dd></div></dl><h3>접근의 경계</h3><ul><li>밖에서 가입할 수 없고, 관리자가 계정을 직접 등록한 사람만 허브에 들어옵니다.</li><li>외부 개발사는 소스를 받아 별도로 운영하고, 팀 지식이 있는 지식관리 영역에는 접근하지 않습니다.</li></ul>` },
      { h: '허브가 하는 일', body: `<p>요구사항, 프로세스정의서, 화면설계는 엑셀·워드·PPT, 옵시디언 문서, 웹페이지, 화면 제너레이터로 흩어져 나옵니다. 어느 것이 최신인지, 서로 맞는지, 검토한 결과가 해소됐는지 보여 줄 곳이 없었습니다. 허브는 이 일을 네 단계로 묶습니다.</p><figure class="figure"><div class="frame"><ol class="flow"><li><b>수집</b><span>단계별 산출물과 버전을 한곳에 등록하고 지문(해시)을 남김</span></li><li><b>검증</b><span>규칙과 AI로 산출물 하나를 검사하고, 요구사항↔프로세스↔화면을 교차 검사</span></li><li><b>개선사항</b><span>발견사항을 기능별로 묶어 근거·영향·우선순위와 함께 정리</span></li><li><b>증적</b><span>버전마다 다시 검증해 해소 여부를 추적하고 감리·검수 보고서로 발행</span></li></ol></div><figcaption>허브의 4단계. 각 단계가 끝날 때마다 바로 쓸 수 있게 순서를 짰습니다</figcaption></figure><p>요구사항은 기능 단위로 묶어 <strong>기능 ${F.hub.featureUnits}</strong>의 기능 카드로 봅니다. 카드 한 장에 요구사항, 근거 회의, 프로세스, 화면, 발견사항이 함께 붙습니다.</p>` },
      { h: '화면', body: '<div class="shots shots--2"><img src="/assets/img/work/hub-knowledge.webp" alt="지식 그래프: 요구사항에서 근거 회의, 결정, 화면까지 이동" loading="lazy" width="1600" height="1000"><img src="/assets/img/work/hub-screens.webp" alt="AI 화면 생성과 운영 화면 대조" loading="lazy" width="1600" height="1000"><img src="/assets/img/work/hub-verify.webp" alt="추적 매트릭스와 발견사항" loading="lazy" width="1600" height="1000"></div><p class="caption">허브 디자인 시스템으로 다시 그린 재현 화면입니다. 데이터와 명칭은 예시로 바꿨습니다.</p>' },
      { h: '세 가지 축', body: `<dl class="rows"><div class="row"><dt>① 세컨브레인</dt><dd class="row-body"><h3>회의에서 요구사항과 결정까지</h3><p>회의 녹음을 전사해 회의록을 만들고, 회의 → 요구사항 → 결정을 서로 이어 추적합니다. 지금까지 요구사항 ${F.secondBrain.requirements}, 의사결정 ${F.secondBrain.decisions}이 쌓였습니다. <a href="/ai/second-brain.html">세컨브레인 케이스</a></p></dd></div><div class="row"><dt>② 프로세스설계</dt><dd class="row-body"><h3>요구사항을 업무 흐름으로</h3><p>외부 프로세스 문서를 Claude Code가 기능 단위 MD로 나누고, archify 스킬로 흐름도 웹페이지를 만듭니다. 지금까지 정의서 ${F.hub.processDocs}을 허브에 배포했습니다. <a href="/ai/process-design.html">프로세스설계 케이스</a></p></dd></div><div class="row"><dt>③ 화면설계</dt><dd class="row-body"><h3>프로세스를 동작하는 화면으로</h3><p>원하는 화면을 말하면 디자인 시스템 3종(어드민, APP/WEB, 문서) 규격대로 AI가 화면을 만들고, 완성한 화면은 Figma로 배포합니다. <a href="/ai/admin-generator.html">어드민 화면 제너레이터 케이스</a></p></dd></div><div class="row"><dt>교차 검증</dt><dd class="row-body"><h3>세 축이 서로 맞는지 AI로 대조</h3><p>요구사항에 없는 화면, 화면에 빠진 프로세스처럼 축 사이에 어긋난 곳을 AI가 찾아냅니다. 이 기록이 감리·검수 증적이 됩니다.</p></dd></div></dl><p class="caption">Claude API · Supabase · Vercel · GitHub</p>` },
      { h: '검증 규칙', body: `<p>검증의 기본 단위는 기능입니다. 기능 카드 하나에 대해 아래를 확인합니다.</p><dl class="rows"><div class="row"><dt>완결성</dt><dd class="row-body"><p>요구사항이 목적, 기능 설명, 예외 처리, 수용 기준을 갖췄는가</p></dd></div><div class="row"><dt>구조</dt><dd class="row-body"><p>상하위 연결, 분류와 속성이 일관된가</p></dd></div><div class="row"><dt>프로세스 정합</dt><dd class="row-body"><p>요구사항이 프로세스 단계로 빠짐없이 구현되는가, 요구사항에 없는 단계는 없는가</p></dd></div><div class="row"><dt>화면 정합</dt><dd class="row-body"><p>요구사항이 화면 요소로 구현되는가, 근거 없는 항목이나 버튼은 없는가</p></dd></div><div class="row"><dt>프로세스↔화면</dt><dd class="row-body"><p>단계명, 상태값, 분기가 화면 상태와 버튼 동작과 맞는가</p></dd></div><div class="row"><dt>근거 정합</dt><dd class="row-body"><p>요구사항이 최신 결정, 회의, 정책과 맞는가</p></dd></div></dl><h3>AI는 제안, 확정은 사람</h3><p>AI가 낸 발견사항은 모두 <strong>제안</strong>으로 들어오고, PM이 채택·조치요청·해소확인·기각·보류를 정합니다. 기각에는 사유가 필수입니다. 사람이 확정한 것만 증적과 보고서에 들어갑니다. AI 요약에서 추정이 확인으로 바뀌어 버린 사례를 겪은 뒤 정한 원칙입니다.</p><p>규칙마다 채택률을 기록하고, 채택률이 2회 연속 ${F.admin.ruleOff}인 규칙은 끕니다. 같은 발견사항은 다시 만들지 않고, 사람이 정한 상태는 덮어쓰지 않습니다.</p>` },
      { h: '지금까지의 결과', body: results([[F.hub.effort, '화면설계 공수 (디자이너 투입 0.7MM)'], [F.hub.period, '화면설계 기간'], [F.hub.screens, `AI로 만든 화면 (${F.hub.screensDetail})`], [F.hub.improvements, '착수 후 2.5주 동안 반영한 개선']]) + `<p>화면설계나 디자인 툴을 몰라도 요구사항과 프로세스정의서만 있으면 누구나 화면을 만들어 볼 수 있습니다. 개발사 요구사항정의서도 AI로 검토해 기능 ${F.hub.reviewed}에서 의견 ${F.hub.opinions}을 냈고, 빠진 요구사항 ${F.hub.missing}은 하나씩 판정했습니다.</p><p class="caption">공수와 기간의 현재 값은 실적(기획 10MM + 디자인 0.7MM), 과거 값은 직접 겪은 이전 방식 기준입니다.</p>` },
      { h: '목표 지표', body: results([[F.hub.adoptGoal, 'AI 발견사항 채택률', '목표'], [F.hub.reportGoal, '감리·검수 증적 보고서 생성', '목표'], [F.hub.pmGoal, '산출물 1종 검증에 드는 PM 시간', '목표']]) + '<p class="caption">허브의 성패는 "PM이 문제를 빨리 찾고 판정했는가"로 잽니다. 수행사가 고쳐야 오르는 해소율 같은 수치는 참고 지표로만 봅니다.</p>' },
      { h: '달라진 것', body: `<p>예전에는 원하는 화면을 말과 문서로 설명했습니다. 지금은 팀원이 회의 전에 AI로 화면을 먼저 만들어 갑니다. 한 장에 <strong>${F.hub.screen}</strong>이면 됩니다. 화면을 띄워 놓고 "이렇게 만들어 주세요" 하면 설명이 끝납니다.</p><p>팀원이 하는 일은 두 가지뿐입니다. 필요한 걸 요청하고, 허브에서 결과를 받아 봅니다. 회의록 정리, 자료 연결, 계정 관리 같은 뒷일은 관리자가 맡습니다.</p>` + results([[F.hub.axes, '세컨브레인 · 프로세스설계 · 화면설계'], [F.hub.designSystems, '디자인 시스템']]) },
      { h: '배운 점', body: '<p>사용법부터 가르치지 않았습니다. 원하는 화면을 말하면 AI가 바로 만들어 주는 환경을 먼저 만들어 줬습니다. 한 번 써 보고 "이거 되네" 싶으니, 그다음부터는 알아서 씁니다. AI 도입이 더디다면 교육 일정부터 잡기보다 팀원이 오늘 바로 시간을 줄일 수 있는 일 하나를 먼저 찾는 게 빠릅니다.</p>' },
    ],
    next: T.sb,
  }),
};

const pd = {
  path: 'ai/process-design.html', nav: 'ai',
  title: '프로세스설계 · 김현규',
  description: '세컨브레인에 쌓인 요구사항을 업무 프로세스 정의서로 옮기고, 그 정의서를 화면설계로 넘기는 프로젝트 허브의 두 번째 축.',
  body: casePage({
    cover: '/assets/img/work/process-design.webp', heroStat: false,
    back, eyebrow: '프로젝트 허브 ② 프로세스설계 · 2026 – 현재',
    title: '요구사항을<br>업무 흐름으로 옮기기',
    lead: '요구사항이 쌓여도 그 요구사항이 업무 흐름의 어디에 들어가는지 정리되지 않으면 화면도 개발도 흔들립니다. 프로젝트 허브의 두 번째 축은 세컨브레인에 쌓인 요구사항을 업무 프로세스 정의서로 옮기고, 그 정의서를 화면설계로 넘기는 다리입니다.',
    summary: [['역할', '워크플로 설계 · 문서 스킬 운영'], ['위치', '프로젝트 허브 ② 축'], ['입력', '세컨브레인의 요구사항과 근거 회의'], ['결과', `정의서 ${F.hub.processDocs} 배포`]],
    sections: [
      { h: '문제', body: `<p>통합시스템 프로젝트는 부서마다 따로 쓰던 시스템 ${F.integration.systems}로 합치는 일입니다. 같은 업무라도 부서마다 처리 순서와 예외가 다릅니다.</p><p>요구사항 목록만으로는 "이 요구사항이 업무 흐름의 어느 단계에서 필요한가"가 보이지 않습니다. 흐름을 먼저 그려 두지 않으면 승인, 반려, 오류 같은 분기가 화면을 그리는 단계에서야 드러납니다.</p>` },
      { h: '방법', body: `<figure class="figure"><div class="frame"><ol class="flow"><li><b>① 등록</b><span>외부 문서(docx·pptx·pdf·xlsx)를 프로세스정의서의 새 버전으로 올림</span></li><li><b>② MD 변환</b><span>Claude Code가 문서를 읽어 기능 단위 MD로 나눔</span></li><li><b>③ archify</b><span>archify 스킬로 MD를 흐름도가 있는 웹페이지로 정리</span></li><li><b>④ 허브에서 보기</b><span>기능 카드의 프로세스 탭에 요구사항·화면·발견사항과 나란히 표시</span></li></ol></div><figcaption>외부 문서에서 기능별 프로세스 웹페이지까지 4단계</figcaption></figure><h3>MD 한 장에 담는 것</h3><ul><li><strong>프로세스 ID와 기능</strong>: 허브의 기능 키에 그대로 붙음</li><li><strong>요구사항 ID · 화면 ID</strong>: 이 흐름이 어떤 요구사항을 구현하고 어떤 화면으로 이어지는지</li><li><strong>단계 목록</strong>: 단계마다 입력, 출력, 분기, 상태값</li><li><strong>출처</strong>: 원본 문서의 버전과 쪽·슬라이드</li><li><strong>상태</strong>: 초안 · 검토중 · 확정</li></ul><h3>버전이 어긋나지 않게</h3><p>원본 문서 → MD → 웹페이지 단계마다 지문(해시)을 이어 둡니다. 원본이 바뀌면 그 원본으로 만든 MD와 웹페이지에 <strong>재변환 필요</strong>가 뜹니다. 확정한 정의서는 저장소 폴더 하나에 문서 하나로 넣어, 병합하면 업로드 없이 허브에 바로 반영됩니다. 지금까지 <strong>${F.hub.processDocs}</strong>을 이렇게 배포했습니다.</p>` },
      { h: '세 축과의 연결', body: `<dl class="rows"><div class="row"><dt>앞 · 세컨브레인</dt><dd class="row-body"><p>요구사항마다 근거 회의와 결정이 연결돼 있어, 정의서의 각 단계가 어디서 나왔는지 되짚을 수 있습니다. <a href="/ai/second-brain.html">세컨브레인</a></p></dd></div><div class="row"><dt>뒤 · 화면설계</dt><dd class="row-body"><p>MD 안의 화면 ID로 프로세스와 화면이 이어집니다. 단계명, 상태값, 분기가 화면의 상태와 버튼 동작과 맞는지 교차 검증이 확인합니다. <a href="/ai/admin-generator.html">어드민 화면 제너레이터</a></p></dd></div><div class="row"><dt>교차 검증</dt><dd class="row-body"><p>요구사항이 프로세스 단계로 빠짐없이 구현되는지, 요구사항에 없는 단계는 없는지 확인합니다. MD의 요구사항 ID가 비어 있으면 바로 잡아냅니다. archify와 MD 안의 요구사항 ID를 누르면 세컨브레인의 해당 요구사항으로 이동합니다.</p></dd></div></dl>` },
      { h: '화면', body: '<div class="shots"><img src="/assets/img/work/hub-verify.webp" alt="요구사항, 프로세스, 화면의 연결 상태를 보는 추적 매트릭스" loading="lazy" width="1600" height="1000"></div><p class="caption">프로세스가 요구사항·화면과 이어졌는지 보는 추적 매트릭스입니다. 허브 디자인 시스템으로 다시 그린 재현 화면입니다. 데이터와 명칭은 예시로 바꿨습니다.</p>' },
      { h: '배운 점', body: '<p>흐름이 맞는지는 실제 업무를 아는 사람만 판단할 수 있습니다. 그래서 AI에게는 문서를 기능 단위로 나누고 형식을 맞추는 일까지만 맡기고, 흐름의 옳고 그름은 사람이 정하게 나눴습니다. ID와 지문으로 산출물을 서로 묶어 두니, 사람은 어긋난 곳만 골라 보면 됩니다.</p>' },
    ],
    prev: T.sb, next: T.ad,
  }),
};

export default [list, sb, pd, kg, ad, hub];
