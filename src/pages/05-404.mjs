import { icon } from '../../scripts/lib.mjs';

export default {
  path: '404.html', nav: '', noindex: true,
  title: '페이지를 찾을 수 없습니다 · 김현규',
  description: '요청한 페이지를 찾을 수 없습니다.',
  body: `
<section class="hero">
  <div class="container">
    <span class="eyebrow">404</span>
    <h1 class="display2">이미 뛰어든 자리입니다</h1>
    <p class="lead">찾는 페이지가 없습니다. 다른 길로 오세요.</p>
    <div class="btn-row">
      <a class="btn" href="/">홈으로 ${icon.arrow}</a>
      <a class="btn btn--secondary" href="/work.html">작업 보기</a>
    </div>
  </div>
</section>
`,
};
