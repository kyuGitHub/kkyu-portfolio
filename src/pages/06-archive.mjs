import { icon } from '../../scripts/lib.mjs';

const versions = [
  { v: 'v5', date: '2026.11', title: 'Fintec-KKYU 디자인 시스템 리뉴얼', desc: '무채색 디자인 시스템, 케이스 상세 페이지, AI Lab 구성. 2026.12 키 비주얼 개편 전 버전입니다.', href: '/archive/v5/index.html' },
  { v: 'v4', date: '2026.06', title: 'AI Agent 포트폴리오', desc: '블루 브랜드, 에이전트 캐릭터 소개, 포트폴리오 8건.', href: '/archive/v4/index.html' },
  { v: 'v3', date: '2026.05', title: '첫 포트폴리오 사이트', desc: 'KKYU 디자인 시스템 v1로 만든 소개·경력 3페이지.', href: '/archive/v3/index.html' },
];

export default {
  path: 'archive/index.html', nav: '', noindex: true,
  title: '지난 버전 · 김현규',
  description: '김현규 포트폴리오의 지난 버전 모음.',
  body: `
<section class="hero">
  <div class="container">
    <span class="eyebrow">ARCHIVE</span>
    <h1 class="display2">지난 포트폴리오</h1>
    <p class="lead">이전에 운영하던 버전을 그대로 보관했습니다. 숫자와 내용은 당시 기준이라 현재 사이트와 다를 수 있습니다.</p>
  </div>
</section>
<section class="section section--tight">
  <div class="container">
    <dl class="rows">
      ${versions.map(x => `<div class="row"><dt class="num">${x.v} · ${x.date}</dt><dd class="row-body"><h3>${x.title}</h3><p>${x.desc}</p><p><a class="text-link" href="${x.href}">열어 보기 ${icon.chevron}</a></p></dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>
`,
};
