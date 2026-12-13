# 썸네일 프롬프트 · Midjourney

레퍼런스(서울 90년대 스트리트 필름 13장, 무드 4장)에서 가져온 공통 규칙:
- 연출 없는 35mm 스냅. 자연광이고 따뜻하게 바랜 색, 굵은 그레인, 약한 라이트릭.
- 실제 서울 골목, 상가, 사무실, 은행 지점. 행인은 데님·트렌치·니트 차림.
- 초현실 포인트는 **한 장에 하나**. 홀로그램이나 네온 CG가 아니라 **물리적으로 존재하는 이상한 것**으로 한다(돼지 타는 아이처럼).
- 본인 얼굴은 쓰지 않는다. 사람은 행인이거나 뒷모습. 텍스트와 로고는 넣지 않는다.
- 작업물 화면은 합성 단계에서 **작게** 넣는다(모서리 인화지, 장면 속 화면 등).

공통 꼬리말(모든 프롬프트 끝에 붙임):

```
candid 35mm film snapshot, Seoul mid-1990s, documentary street photography, natural light, Kodak Portra 400, warm faded colors, heavy grain, slight light leak, no text, no logo --ar 3:2 --style raw --v 7
```

| # | 작업 | 초현실 포인트 | 프롬프트 (꼬리말 앞) |
|---|---|---|---|
| W1 | 대출 비교 (토스) | 은행 10곳이 포장마차처럼 늘어선 골목 | a narrow Seoul market alley where ten tiny bank counters stand in a row like street food stalls, each clerk holding up a handwritten paper sign, a young woman in a denim jacket walking past glancing between them, afternoon sun |
| W2 | 토스 웹뷰인 | 공중전화 부스 안에 은행 창구 하나 | a single public phone booth on a busy Seoul sidewalk, inside it an entire tiny bank counter with a clerk stamping papers, a man in a trench coat seen from behind leaning in to sign, pedestrians passing by |
| W3 | 인하우스 마케팅 | 손으로 그리는 광고판의 그래프 선이 하늘까지 이어짐 | five sign painters on wooden scaffolding hand-painting a giant rising line graph on a street billboard, the painted line continues off the edge of the billboard into the open sky, people on the street looking up |
| W4 | 모바일 뱅킹 | 지점 대기줄이 거대한 휴대폰 안으로 들어감 | a long queue of people outside an old Korean savings bank branch, the line ends at a giant phone the size of a phone booth standing on the sidewalk, people calmly stepping into its glowing screen one by one |
| W5 | 시스템 통합 | 모니터 네 대의 케이블을 밧줄처럼 땋기 | a cluttered 1990s Korean office, four beige CRT monitors on separate desks, their cables braided together into one thick rope held by an office worker in a cardigan seen from behind, sunlight through venetian blinds |
| W6 | 데이터 CX | 반딧불이 사람들이 걸어간 길을 따라 떠 있음 | a crowded Seoul crosswalk at dusk, thousands of fireflies hovering in the air tracing the exact paths people walked, pedestrians in long coats crossing, neon signs blurred in the background |
| W7 | 규제 대응 | 법전을 쌓아 만든 계단 | thick law books stacked into a staircase on a sidewalk in front of a red brick building, leading up to an open second-floor window, a man in a grey suit seen from behind climbing it, people walking past not noticing |
| A1 | 세컨드브레인 | 카세트테이프가 풀려 천장에 지식 그물을 만듦 | a cramped Seoul cafe, a cassette recorder on a table, its tape unspooling upward and spreading across the ceiling into a web of connected loops, two people talking out of focus |
| A2 | Knellgrave | 도시 위에 걸린 거대한 청동 종 | a teenager seen from behind sitting on a Seoul rooftop playing a handheld game console, a gigantic bronze temple bell hanging in the sky above the city from nothing, red dusk |
| A3 | 어드민 제너레이터 | 와이어프레임 출력물이 스스로 접혀 종이 모니터가 됨 | a planner's desk covered in printed wireframe sheets, one stack of sheets folding itself like origami into a paper computer monitor, coffee cup and pens, warm window light |

## 작업물 화면을 넣는 방식
- 생성한 이미지 → 1600×1000으로 크롭 → 오른쪽 아래에 작업물 화면을 **18% 크기** 인화지처럼 넣는다(흰 테두리, 약간 기울임, 날짜 스탬프 '94 03 같은 형식).
- W2와 W4는 장면 속 화면(부스 유리, 휴대폰 화면)에 아주 옅게 겹친다.
- 결과물: `assets/img/thumb/<slug>.webp`
