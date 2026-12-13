# 이미지 제작 가이드: 포트폴리오 단위별 미장센

- 작성일: 2026-12-13
- 원칙
  1. **한 이미지 = 한 포트폴리오 단위.** 이미지마다 해당 작업의 이야기를 담는다. 이미지끼리 이어지는 큰 줄거리는 없어도 된다.
  2. **실사 + 초현실 포인트 하나.** 사진 전체는 90년대 필름 실사, 말이 안 되는 요소는 하나만.
  3. **90년대 + 초자연적 미래.** 장소·소품·색은 90년대 서울(CRT, 공중전화, 지점 창구, 블라인드 사무실). 초현실 포인트는 빛, 부유, 투명 화면처럼 미래적이고 초자연적인 것.
  4. **화면 텍스트는 최소.** 이미지가 설명을 대신한다. 사이트에는 제목 한 줄만 얹는다.
- 이 문서가 `docs/narrative-direction` 8장(이미지 목록)과 `docs/reference-moodboard` 4장(프롬프트)을 대체한다.

---

## 1. 공통 미장센 규칙

| 요소 | 규칙 |
|---|---|
| 필름 | 35mm 또는 중형. Kodak Portra 400, Fuji Superia 400. 그레인, 약한 할레이션, 바랜 색 |
| 시대 | 1990년대 서울. CRT 모니터, 공중전화, 지점 창구, 블라인드, 형광등, 벽돌 골목 |
| 초현실 포인트 | **하나만**, 화면의 10~30%. 빛·부유·투명 화면·입자 등 미래적이고 초자연적인 것 |
| 주변 인물 | 놀라지 않는다. 초현실을 일상처럼 받아들이는 태도가 실사감을 만든다 |
| 본인 등장 | **최소화.** 얼굴이 보이는 컷은 쓰지 않는다. 필요하면 뒷모습, 실루엣, 손만 작게. `--oref`는 쓰지 않는다 |
| 글자 | 이미지 안에 읽히는 글자는 넣지 않는다(`--no text, letters, logo`). 간판은 초점 밖 |
| 날짜 각인 | 사이트에서 CSS로 얹는다. 해당 작업의 실제 연도 사용. 이미지에는 넣지 않는다 |
| 비율 | 케이스 커버 16:10, 메인·섹션 배경 21:9, 인물 4:5 |

---

## 2. 단위별 이미지

### WORK

#### W1. 대출비교 신사업 · 제휴 10개사 (`work/loan-comparison`)
- **이야기:** 월 10억 채널이 10개 제휴사로 넓어지며 월 최대 1,200억이 됐다.
- **장면:** 90년대 서울 밤 골목. 똑같이 생긴 작은 점포 창문 10개가 나란히 불을 켜고 있다.
- **초현실 포인트:** 10개의 창문에서 흘러나온 가느다란 빛줄기가 골목 한가운데로 모여 하나의 굵은 빛기둥이 되어 하늘로 오른다.
- **미장센:** 소실점 중앙, 빛기둥이 화면 중심축. 창문은 좌우 대칭. 따뜻한 텅스텐 + 빛기둥만 차가운 흰빛.
- **날짜 각인:** '18 08
```
1990s night street photograph in a narrow seoul alley, ten identical small shop windows lit in a row on both sides, thin threads of light flowing out of each window and merging into a single tall column of white light rising into the sky at the center of the alley, a few passersby walking calmly, realistic, kodak portra 400 film, grain, symmetrical composition, out-of-focus signage --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W2. 웹뷰인토스 대출신청 (`work/toss-webview`)
- **이야기:** 고객이 앱을 떠나지 않고 신청부터 약정까지 끝낸다.
- **장면:** 90년대 골목의 공중전화 부스 하나.
- **초현실 포인트:** 부스 안이 작은 은행 창구 전체로 되어 있다. 창구 직원, 도장, 서류함까지 부스 크기 안에 완벽하게 들어가 있고, 손님 한 명이 부스 안에서 서류에 서명 중이다.
- **미장센:** 부스는 화면 중앙, 정면. 밖은 해 질 녘 푸른빛, 부스 안만 따뜻한 형광등. 안과 밖의 온도 대비.
- **날짜 각인:** '26 03
```
1990s film photograph of a single public phone booth on a quiet seoul street at dusk, inside the booth is an entire miniature bank counter with a clerk, stamps and file cabinets impossibly fitted inside, a customer standing in the booth signing a document, warm fluorescent light inside, cool blue dusk outside, realistic, kodak portra 400, grain, centered frontal composition --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W3. 인하우스 광고 운영팀 0→1 (`work/inhouse-marketing`)
- **이야기:** 대행사 없이 5명이 직접 매체를 다루며 배웠다.
- **장면:** 밤, 건물 옥상의 거대한 수작업 광고판. 비계 위에서 다섯 명이 붓과 롤러로 칠하고 있다.
- **초현실 포인트:** 손으로 칠하는 광고판 위의 그래프와 숫자가 실시간으로 움직이며 빛난다. 붓이 닿는 자리마다 데이터가 살아난다.
- **미장센:** 광고판이 화면 상단 2/3, 다섯 명은 작게. 거리 아래 불빛은 보케.
- **날짜 각인:** '18 08
```
1990s night film photograph of a giant rooftop billboard in seoul being hand painted by five workers on scaffolding with brushes and rollers, the painted graphs and charts on the billboard glow and move like a live digital display wherever the brushes touch, city lights blurred below, realistic, fuji superia 400, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W4. 차세대 모바일뱅킹 0→1 (`work/mobile-banking`)
- **이야기:** 지점 중심 저축은행에 비대면 채널을 처음 만들었다. 출시 1년 MAU 20만.
- **장면:** 셔터가 반쯤 내려간 90년대 저축은행 지점. 대기 의자와 번호표 기계.
- **초현실 포인트:** 창구 위에 휴대폰 한 대가 놓여 있고, 대기 줄에 선 사람들의 몸이 발끝부터 빛 입자로 풀려 휴대폰 화면 속으로 흘러 들어간다.
- **미장센:** 낮은 앵글, 휴대폰이 전경 초점, 줄 선 사람들은 후경 보케. 차가운 형광등 지점 + 휴대폰의 따뜻한 빛.
- **날짜 각인:** '19 10
```
1990s film photograph inside an old korean savings bank branch with the shutter half closed, waiting chairs and a queue ticket machine, a single smartphone lying on the counter in the foreground, the people waiting in line slowly dissolving from their feet into glowing particles that stream into the phone screen, low angle, shallow depth of field, cold fluorescent light, warm glow from the phone, realistic, kodak portra 400, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W5. 통합시스템 구축 총괄 PM (`work/system-integration`)
- **이야기:** 부서마다 따로 쓰던 시스템 4개를 하나로 묶자고 직접 제안했다. 19년 전 첫 프로젝트도 4개를 1개로.
- **장면:** 90년대 사무실, 블라인드 사이로 들어오는 오후 빛. 서로 떨어진 책상 4개에 CRT 모니터가 하나씩.
- **초현실 포인트:** 4대 모니터의 케이블이 공중으로 떠올라 천천히 꼬이며 한 가닥의 빛나는 케이블이 되어, 방 한가운데 떠 있는 하나의 투명한 화면으로 이어진다. 그 앞에 뒷모습의 사람 한 명이 작게 서 있다.
- **미장센:** 대칭 구도, 투명 화면이 중앙. 블라인드 그림자 줄무늬가 바닥에. 웜톤.
- **날짜 각인:** '26 06 (선택: 같은 구도의 '07 07 버전을 About에 배치)
```
1990s office film photograph, afternoon light through venetian blinds, four separate desks each with an old crt monitor, the cables from the four monitors float up into the air and slowly braid together into one glowing cable leading to a single translucent floating screen in the middle of the room, a small figure seen from behind standing in front of it, symmetrical composition, warm tones, kodak portra 400, grain, realistic --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W6. 데이터 파이프라인과 고객경험 개선 (`work/data-cx`)
- **이야기:** 현업이 데이터를 직접 볼 수 없던 금융사에 이벤트 432개를 설계하고 사내 첫 클라우드 분석을 도입했다.
- **장면:** 불 꺼진 90년대 사무실. 책상 위 CRT 하나만 켜져 있다.
- **초현실 포인트:** 방 안 공중에 수백 개의 작은 빛점(이벤트)이 반딧불처럼 떠 있고, 일부가 줄지어 이어지며 고객 여정 같은 빛의 길을 그린다. 그 길의 대부분이 한 방향으로 흐른다.
- **미장센:** 어두운 방, 빛점만이 광원. 사람은 작은 실루엣. 블루 계열 + 빛점은 따뜻한 노랑.
- **날짜 각인:** '21 03
```
1990s film photograph of a dark office at night, only one crt monitor glowing on a desk, hundreds of tiny warm points of light floating in the air like fireflies, some of them connected in lines forming flowing paths across the room like customer journeys, a silhouette of a man in a suit watching them, deep blue shadows, realistic, kodak portra 800, heavy grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### W7. 규제를 설계로 풀기 (`work/regulation`)
- **이야기:** 준법과 운영이 다른 답을 낼 때 양쪽이 받아들일 안을 만들어 화면과 프로세스에 녹였다. 1심 패소를 2심 전부 승소로.
- **장면:** 90년대 관공서 같은 서류실. 철제 책장에 법전과 서류철이 빼곡하다.
- **초현실 포인트:** 책상 위에 펼쳐진 법전의 글줄들이 종이에서 떠올라, 공중에서 정돈되며 투명한 앱 화면 설계도로 다시 조립된다.
- **미장센:** 책상 위 스탠드 조명 하나, 위에서 내려다보는 하이앵글. 종이는 웜, 떠오른 설계도는 쿨 화이트.
- **날짜 각인:** '25 01
```
1990s film photograph of a cramped records room with steel shelves full of law books and binders, an open law book on a desk under a single desk lamp, lines of text lifting off the pages and rearranging in mid-air into a translucent glowing app screen blueprint, high angle, warm paper tones, cool white glowing blueprint, realistic, kodak portra 400, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

### AI LAB

#### A1. 세컨브레인 (`ai/second-brain`)
- **이야기:** 휘발되던 회의와 결정을 추적 가능한 자산(요구사항 약 700건, 의사결정 약 370건)으로.
- **장면:** 90년대 회의실, 블라인드, 긴 테이블. 테이블 위에 작은 녹음기 하나.
- **초현실 포인트:** 회의하는 사람들의 입에서 나온 말이 가느다란 빛의 실이 되어 녹음기로 흘러 들어가고, 천장 아래에 수백 개의 점과 선으로 된 별자리 같은 지식 그래프가 떠 있다.
- **미장센:** 녹음기가 전경 초점, 사람들은 보케. 그래프는 천장 쪽 상단 1/3.
- **날짜 각인:** '25 02
```
1990s film photograph of a meeting room with venetian blinds and a long table, a small voice recorder on the table in sharp focus in the foreground, thin threads of light flowing from the mouths of the people talking into the recorder, above them near the ceiling a floating constellation-like knowledge graph made of hundreds of glowing dots and lines, people blurred, realistic, kodak portra 400, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### A2. 넬그레이브 (`ai/knellgrave`)
- **이야기:** 개발자가 아닌 PM이 AI 에이전트와 만든 다크판타지 종지기 게임.
- **장면:** 90년대 서울 옥상, 해 질 녘. 한 사람이 휴대용 게임기를 한 손에 들고 앉아 있다.
- **초현실 포인트:** 도시 위 하늘에 거대하고 반투명한 낡은 종이 떠 있고, 게임기 화면의 빛과 종의 윤곽이 같은 색으로 이어진다.
- **미장센:** 인물은 작게 화면 하단, 종은 상단 대부분. 붉은 노을 + 푸른 그림자.
- **날짜 각인:** '26 08
```
1990s film photograph on a seoul rooftop at dusk, a person sitting and playing a handheld game console with one hand, above the city a gigantic translucent ancient bronze bell floating in the sky, the glow of the game screen matching the color of the bell outline, figure small at the bottom of the frame, red sunset and deep blue shadows, realistic, fuji superia 400, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### A3. 어드민 화면 제너레이터 (`ai/admin-generator`)
- **이야기:** PPT 화면설계서 대신 동작하는 화면을 넘긴다.
- **장면:** 90년대 기획자의 책상. 종이 와이어프레임 출력물이 흩어져 있다.
- **초현실 포인트:** 종이 와이어프레임 한 장이 책상 위로 일어서며 접힌 자리가 펴지고, 진짜로 동작하는 투명한 3D 화면으로 변하는 중이다. 절반은 종이, 절반은 빛.
- **미장센:** 책상 높이의 로우앵글 매크로. 종이는 웜, 빛 화면은 쿨.
- **날짜 각인:** '26 10
```
1990s film macro photograph of a planner's desk scattered with printed paper wireframe sketches, one paper wireframe sheet standing up from the desk and unfolding into a working translucent 3d glowing interface, half paper and half light, low angle at desk height, warm paper, cool glowing screen, realistic, kodak portra 400, shallow depth of field, grain --no text, letters, logo --ar 16:10 --v 7 --style raw
```

#### A4. 업무용 AI 에이전트 5개 (`ai` 페이지 에이전트 섹션)
- **이야기:** 역할과 권한을 나눈 에이전트 5개와 일한다.
- **장면:** 90년대 네온 골목, 플라스틱 의자 위에 켜진 노트북 한 대. 사람은 화면 밖에 있다.
- **초현실 포인트:** 노트북 화면 빛이 벽에 만든 그림자가 다섯 개의 사람 그림자로 갈라져 각자 다른 일을 한다(전화, 서류, 계산기, 망원경, 체크리스트).
- **미장센:** 노트북은 화면 왼쪽 1/3, 그림자 벽이 오른쪽 2/3. 마젠타·시안 네온.
- **날짜 각인:** '25 09
```
1990s night film photograph in a seoul back alley lit by pink and cyan neon, an open glowing laptop on a plastic stool on the left third of the frame, no person visible, on the wall to the right the laptop light casts five separate human shadows each doing a different task, one on a phone, one reading documents, one with a calculator, one with a telescope, one checking a list, realistic, film grain, out-of-focus signage --no text, letters, logo --ar 16:10 --v 7 --style raw
```

### 페이지 대표 이미지

| 위치 | 장면 | 초현실 포인트 | 각인 |
|---|---|---|---|
| 홈 메인 | 빙벽 끝의 펭귄 (현재 사용 중) | 유지 | '26 12 |
| About | 여름 거리, 사람 없는 횡단보도 | 횡단보도 한 칸만 빙판, 그 위에 발자국 | '26 09 |
| 문의 섹션 | 눈 덮인 블루아워 골목 | 골목 끝 문이 햇살 가득한 여름 바다로 열려 있다 | 없음 |

문의 섹션은 `docs/reference-moodboard` 4-2의 6번 프롬프트를 쓴다. 본인 얼굴이 나오는 1, 5번은 쓰지 않는다. 본인 사진은 About의 작은 흑백 썸네일 한 장으로만 쓴다.

---

## 3. 제작 순서 제안

1. **케이스 커버 7장(W1~W7)**: 사이트에서 가장 많이 보이는 이미지
2. **AI Lab 4장(A1~A4)**
3. **페이지 대표 3장**

받으면 날짜 각인과 그레인을 맞춰 사이트에 넣는다. 각 케이스 페이지 첫 화면은 이 이미지를 크게 쓰고, 화면 텍스트는 제목 한 줄과 핵심 숫자 하나만 남긴다.
