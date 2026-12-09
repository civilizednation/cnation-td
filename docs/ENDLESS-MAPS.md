# 무한 모드 시크릿 전장

스토리 최종장을 클리어하면 열리는 무한 모드 전용 전장. 오너가 고른 아이디어 11개(우주, 설원, 지옥, 하늘섬, 해저, 시계탑, 사막,
버섯숲, 용의 무덤, 유령선, 거인의 책상) 중 1차로 3곳을 먼저 만든다.

> 1.9.7: 1차 3곳(별바다 회랑 · 가라앉은 신전 · 거인의 책상) 출시 — 몬스터 체력 ×1.1. 모든 전장의 배치·상태 요약은 `docs/BATTLEFIELDS.md`.

## 1차 3곳을 고른 이유

| | 별바다 회랑 (우주) | 가라앉은 신전 (해저) | 거인의 책상 |
|---|---|---|---|
| map id | `starsea` | `abyss` | `desk` |
| 첫인상 | 가장 "와!" 하는 배경. 판타지 게임에서 우주로 나간다는 반전 | 푸른 빛줄기·물고기·산호. 보기만 해도 시원한 색감 | 캐릭터가 손톱만 해진 듯한 유머. 스크린샷을 친구에게 보내고 싶어지는 전장 |
| 색감 | 남보라·자홍 성운 + 금빛 별 | 청록·하늘색 + 산호 분홍 | 따뜻한 나무색·양피지 크림 + 잉크 남색 |
| 길 구조 | 좌·우 옆면의 문 2개 → 맨 윗줄 가운데서 만나 전장 전체를 지그재그 (39칸) | 해구 위 산호 다리 4개를 건너는 가로 5줄 지그재그 (41칸) | 가로 5줄 긴 길 (43칸) + 왼쪽 서랍 쥐구멍 문 (35칸) |

나머지 후보 중 **설원·사막·지옥**은 스토리 2장(눈 덮인 산길)·5장(사막 오아시스)·7장(화산 첨탑)과 테마가 겹쳐 뒤로 미뤘다.
남은 8곳(설원, 지옥, 하늘섬, 시계탑, 사막, 버섯숲, 용의 무덤, 유령선)은 2차 이후에 만든다.

## 출시 준비 완료 (1.9.7 이후) — 8곳 모두 그림 설치·칸 맞춤·난이도 조정 끝, 숨김 상태

| 전장 | id | 그림 맞춤 | 그림에 맞춘 발판 이동 | 몬스터 체력 배율 |
|---|---|---|---|---|
| 얼어붙은 설원 | `frost` | 자동 | — | ×1.16 |
| 지옥의 나선 | `inferno` | 자동 (용암 호수는 반 칸 아래로 그려짐, 지형 표시만) | — | ×0.97 |
| 떠도는 하늘섬 | `skyisle` | 그림 전체 | (2,2)→(2,1), (6,2)→(6,3) | ×1.2 |
| 멈춘 시계탑 | `clock` | 그림 전체 | — | ×1.34 |
| 반딧불 버섯숲 | `mushroom` | 그림 전체 | (8,9)→(8,8) | ×1.29 |
| 용의 무덤 | `dragon` | 그림 전체 | (2,11)→(2,13) | ×0.96 |
| 유령선 | `ghostship` | 그림 전체 | — | ×1.3 |
| 신기루 사막 | `dune` | 그림 전체 | — (밑그림 단계에서 (1,2)→(5,2)) | ×1.07 |

난이도: 고수 봇 20~24판씩 여러 배율로 돌려 기존 전장(도시 17.9~18.4웨이브, 첫 바퀴 40~50%)에 맞춘 값. 판마다 ±1.5웨이브 흔들리므로 출시 후 오너 플레이로 다시 본다.

출시: `python3 tools/release-secret.py <id> [<id> …]` → 커밋 · main 병합. (ENDLESS.secret 추가, `added` 버전, 버전 올림,
revisions 두 파일, 폰트, BATTLEFIELDS.md · SECRET-LAYOUTS.md 다시 만들기까지 한 번에.) 원본 그림은 `art/pending/<id>.png`.

## 출시 계획 (오너, 1.9.7 이후)

- 출시: 별바다 회랑 · 가라앉은 신전 · 거인의 책상 3곳만.
- 나머지 8곳은 지금 그림만 그려 두고(칸 맞춤까지 끝낸 뒤 게임 파일에 넣되 숨김), 한 곳씩 차례로 출시한다.
- 한 곳 출시 = `ENDLESS.secret` 에 추가 + `ENDLESS_INFO[id].added` 를 그 버전으로 → 「새 전장 도착!」 알림과 NEW 표시가 자동으로 뜬다.

> 출시 전 전장들의 길·발판·특수 지형 위치(칸 좌표 + 이미지 %)와 프롬프트에 붙일 영어 위치 블록: `docs/SECRET-LAYOUTS.md`
> (`python3 tools/layout-text.py --pending > docs/SECRET-LAYOUTS.md` 로 다시 만든다).

## 길을 잘못 그릴 때 — 평면 배치도 (plan)

3D 밑그림은 나무·바위·그림자 때문에 이미지 도구가 길을 잘못 읽을 수 있다(하늘섬: 아래쪽 하늘 틈을 3칸 아래로 옮기고 다리·길을 더 그림).
그럴 때는 `python3 tools/plan-guide.py <id>` 로 만든 평면 배치도를 쓴다(1080×1920, 3D 밑그림과 똑같은 틀·칸 위치).
- `art/guides/<id>-plan.png` — 색만으로 구분한 깨끗한 배치도: 풀(초록) · 길(모래색 + 갈색 테두리) · 하늘 틈/물(하늘색) · 다리(갈색 판자) ·
  감속 길(흰 안개) · 발판(흰 사각형 + 회색 앞면) · 바위(회색 원) · 문(빨강) · 수정(청록). **이 그림을 참고 이미지로 넣는다.**
- `art/guides/<id>-plan-key.png` — 같은 그림에 길 순서 화살표(①②③…)와 칸 번호를 얹은 것. 사람이 읽는 용도(그리기용으로 넣으면 숫자·화살표가 그림에 남을 수 있다).
- 새 대화에서 시작한다(같은 대화에서 고쳐 달라고 하면 앞의 잘못된 그림을 계속 따라간다).
- 위쪽은 맞고 아래만 틀렸으면, 틀린 부분만 선택해 고치는 편집(부분 수정)이 더 잘 된다.

## 공통 규칙 (게임 데이터)

- 세 곳 모두 9×14칸 전체를 쓰는 긴 길(입구→수정 35~43칸, 기존 무한 전장 31~39칸), 원거리 발판 6개, 무한 모드 규칙 그대로(적·보스·카드·점수 동일). 전장마다 이 기기 TOP 5.
- `js/data.js` 의 `MAPS.starsea / abyss / desk` + `SCENES.space / sea / desk`(그림이 없을 때의 대체 색). 그림이 들어오면
  `ENDLESS.secret` 에 id를 넣어 연다.
- 밑그림: `art/guides/<id>.png` (1080×1920). 다시 만들기: `node tools/make-guides.js starsea abyss desk`.
- 고수 봇 16판: 별바다 20.4웨이브 (첫 바퀴 10/16) · 해저 20.4 (8/16) · 책상 20.8 (9/16). 기존 전장 18.7웨이브 · 40~50% →
  길이 길어진 만큼 조금 쉽다(최종장을 깬 플레이어용 보상 전장으로 두고, 오너 플레이 후 필요하면 전장별 HP 배율을 넣는다).

## 그림 그리는 순서

1. 이미지 생성 도구에 `art/guides/<id>.png` 를 **참고 이미지**로 넣고, 아래 해당 전장의 프롬프트 한 덩어리를 통째로 붙여 넣는다.
2. 결과는 9:16 세로, 가로 1080px 이상 PNG.
3. 받은 그림을 보내 주면 `python3 tools/fit-art.py <id> <파일>` 로 칸을 맞춰 `art/check/<id>.png` 확인 그림을 만든다.
   발판(하늘색 칸)·길·문·수정 위치가 맞으면 `--apply` 로 넣고, 어긋나면 수정 프롬프트를 드린다.

각 프롬프트는 docs/ART.md 의 공통 프롬프트를 전장 테마에 맞게 고쳐 하나로 합친 것이다(그대로 붙여 넣으면 된다).

---

## 1. 별바다 회랑 (Starsea Corridor) — `starsea`

**설정** — 아르카 수정의 힘이 하늘을 찢고 열어 버린 별바다. 무너진 천문대의 돌 회랑이 우주 한가운데 떠 있고, 몬스터는 양쪽
차원의 틈에서 쏟아져 나온다. 위쪽 두 길 사이에는 작은 블랙홀이 소용돌이치고, 아래쪽 길 위에는 중력장이 걸려 적이 느려진다.

**배치 (밑그림 기준)**
- 문 2개: 왼쪽·오른쪽 가장자리, 위에서 둘째 줄 → 두 길이 맨 윗줄을 따라 가운데로 와서 만나고, 하나의 길로 전장 전체를
  지그재그로 내려간다(39칸).
- 블랙홀(물 칸): 왼쪽 위, 둘째·셋째 가로길 사이의 빈 곳. 작은 공허(물 칸): 오른쪽 아래, 수정 옆.
- 중력장(늪 칸): 왼쪽 세로길이 넷째 가로길로 꺾이는 모퉁이 4칸 — 보랏빛 중력 왜곡.
- 수정: 왼쪽 아래 끝.
- 발판 6개: 떠 있는 천문대 돌 받침.

**전장 소개 문구(게임 카드용 후보)** — 「양쪽 차원의 틈에서 쏟아지는 적 — 블랙홀 곁 별길을 지켜라」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Starsea Corridor": the broken stone walkways of a ruined fantasy observatory floating in deep space.
The ground is a set of floating slabs of pale moonstone and dark slate, edged with thin gold trim, hanging over an endless starfield
with violet and magenta nebulae, distant planets and soft gold stars. Small floating rock islands with glowing purple and white
crystals fill the outer border. Faint constellation lines and star dust drift in the background.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a smooth pale silver-lavender
  stone walkway with darker carved borders and tiny inlaid star glyphs, clearly readable against the dark space.
- Two monster gates, exactly where the reference has them: on the LEFT edge and the RIGHT edge, second row from the top. Both roads run along the top row and meet in the middle.
  Paint each as a jagged glowing red-violet dimensional rift framed by broken dark stone pillars.
- The dark water area on the upper left, in the open pocket between the second and third roads, is a small BLACK HOLE: a swirling
  black disc with a bright thin orange-violet accretion ring, light bending around it. It must stay inside those same cells and never
  cover the road.
- The smaller dark water area at the bottom right, next to the crystal's row, is a patch of empty void (a hole in the floating floor
  showing stars far below).
- The purple-green stretch at the lower-left bend of the road is a GRAVITY FIELD on the road: the same walkway, covered by a faint
  violet ripple and floating pebbles. It stays part of the road, never a wall or a gap.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a
  raised square observatory plinth of white marble with a gold rim and a small brass star-dial on top: light flat top, visible
  darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are floating asteroid boulders with no flat top, clearly different from the platforms.
- The glowing crystal on its stepped round dais (bottom left end of the road) stays in place: a large cyan Arca crystal on a
  round stepped moonstone dais with a soft beam of light.
- Keep a faint square tile grid visible on the walkable slabs so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Light from the upper left (a bright distant star), shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast — mid-dark slate slabs, not pure black — so small
  characters, red health bars and spell effects stand out. Put the richest detail (nebulae, planets, crystal islands) in the outer border.
- No characters, no monsters, no people, no animals, no spaceships, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 2. 가라앉은 신전 (The Sunken Temple) — `abyss`

**설정** — 바다 밑에 가라앉은 고대 아르카 신전. 위에서 햇빛 기둥이 내려오고, 산호와 해초 사이로 물고기 떼가 지나간다.
전장 한가운데를 깊은 해구가 세로로 가르고, 길은 산호 아치 다리 4개로 해구를 넘나든다. 다시마 숲 구간에서 적이 느려진다.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 왼편. 길은 전장 폭을 꽉 채우는 가로 5줄로 지그재그하며 내려오고(41칸), 수정은 아래 가운데 끝.
- 해구(물 칸): 가운데 세로 한 줄, 위 끝부터 수정 바로 위까지. 다리 4개(가로 길이 해구를 건너는 곳).
- 다시마 숲(늪 칸): 셋째 다리 양옆의 길 2칸.
- 발판 6개: 가라앉은 신전 기둥 받침.

**전장 소개 문구(후보)** — 「해구를 가르는 네 개의 산호 다리 — 다리목을 지켜라」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "The Sunken Temple": the ruins of an ancient crystal temple at the bottom of a clear tropical sea.
Soft teal and aquamarine water light, god rays falling from the surface above, caustic light patterns dancing on pale sand and
mossy temple flagstones. Coral reefs in pink, orange and violet, sea fans, anemones, giant clams, broken columns and sunken statues
fill the outer border. Tiny bubbles rise here and there. Everything is underwater but clear and bright, not murky.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a path of worn cream-white temple
  flagstones half covered with sand, with darker stone borders, clearly readable.
- The vertical dark water channel down the middle is a DEEP OCEAN TRENCH: a sharp drop into dark blue depths with faint glowing
  jellyfish far below. It stays in exactly the same cells.
- Where the road crosses the trench (4 places) paint natural CORAL ARCH BRIDGES with flat stone decks: the road continues over them
  at the same width, with no rails that block the path.
- The green stretches on the road next to the third bridge are a KELP FOREST on the road: the same flagstone road with tall swaying
  kelp and sea grass on both sides and over it. They stay part of the road, never a wall.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised
  square platform on top of a broken temple column base, carved white stone with a turquoise inlay ring and a little coral on the
  sides: light flat top, visible darker front face, a soft shadow to the lower right. They must read instantly.
- Tall rock blocks in the reference are coral-crusted rock outcrops with no flat top, clearly different from the platforms.
- The monster gate (top left, where the road enters) is a sunken temple archway, dark stone covered in barnacles, with glowing red
  eyes of carved sea serpents on both pillars.
- The glowing crystal on its stepped round dais (bottom centre end of the road, just below the end of the trench) stays in place:
  a large cyan Arca crystal on a round stepped temple dais inside an open giant clam shell, with a soft beam of light.
- Keep a faint square tile grid visible on the sand and flagstones so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Light from the upper left (sun rays through the water), shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (coral, statues, fish shadows) in the outer border outside the road area.
- No characters, no monsters, no people, no fish or animals on the play area, no divers, no text, no letters, no UI, no arrows,
  no numbers, no watermark. (A few tiny distant fish silhouettes in the outer border are fine.)
```

---

## 3. 거인의 책상 (The Giant's Desk) — `desk`

**설정** — 잠든 거인 마법사의 책상 위. 영웅도 몬스터도 손가락만 한 크기다. 양피지 두루마리가 길이 되고, 성냥갑·책 더미·
주사위가 발판이 된다. 쓰러진 잉크병에서 잉크가 쏟아져 웅덩이가 생겼고, 꿀단지에서 흘러나온 꿀 위에서는 적이 느려진다.
몬스터는 책 사이 틈(오른쪽 위 문)과 서랍 속 쥐구멍(왼쪽 문)에서 기어 나온다.

**배치 (밑그림 기준)**
- 문 2개: 오른쪽 위(전장 폭을 꽉 채우는 가로 5줄 긴 길의 시작, 43칸) + 왼쪽 가장자리 위에서 셋째 줄(쥐구멍, 바로 아래 세로길에
  합류해도 수정까지 35칸).
- 잉크 웅덩이(물 칸): 위쪽 가운데, 첫째·둘째 가로길 사이.
- 꿀(모래 칸): 넷째 가로길 왼쪽 끝 3칸.
- 수정: 아래 가운데 끝.
- 발판 6개: 책상 위 작은 물건들(성냥갑, 책 더미, 주사위, 지우개).

**전장 소개 문구(후보)** — 「거인이 잠든 사이 — 책상 위의 작은 방어전」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "The Giant's Desk": the top of a giant wizard's wooden writing desk, seen as if the battlefield were only a few centimetres
tall. Warm polished oak with visible wood grain and a few scratches, lit by a big candle off-screen at the upper left.
In the outer border: the edge of an open spell book, a huge quill pen, a brass pocket watch, scattered gold coins, a pair of
round spectacles, crumpled paper balls, a pencil, sealing wax and a few herbs — all enormous compared with the tile grid.
Cosy, whimsical and warm.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a long unrolled strip of cream
  parchment lying flat on the desk, with faint handwritten-looking scribbles (unreadable, no real letters) and slightly darker edges.
- The dark water area at the top middle is a SPILLED INK POOL: glossy deep blue-black ink from a tipped-over glass inkwell lying
  next to it (the inkwell stays off the road and off the platforms). The ink stays inside those same cells.
- The orange-yellow stretch at the left end of the fourth horizontal road is SPILLED HONEY on the parchment road, glossy and sticky with a tipped
  honey pot beside the road. It stays part of the road, never a wall.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a small
  square desk object with a flat top — a matchbox, a short stack of tiny books, a wooden die, a square eraser, a sugar cube, a
  thimble-sized wooden block (vary them): light flat top, visible darker front face, a soft shadow to the lower right.
  Archers and mages stand on them, so they must read instantly as raised standing spots.
- Tall rock blocks in the reference are tall objects with no flat standing top (an upright crumpled paper ball, a chess knight,
  a toppled spool of thread), clearly different from the platforms.
- Two monster gates, exactly where the reference has them: top right — a dark gap between two leaning giant books with red ribbon
  bookmarks hanging like banners; LEFT edge, third row from the top — a small arched mouse hole in the side of a half-open wooden
  drawer, glowing red inside.
- The glowing crystal on its stepped round dais (bottom centre end of the road) stays in place: a large cyan Arca crystal standing
  on a round stepped brass candle holder used as a dais, with a soft beam of light.
- Keep a faint square tile grid visible on the desk (like faint pencil guide lines) so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Warm candle light from the upper left, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (book, quill, watch, coins) in the outer border outside the road area.
- No characters, no monsters, no people, no hands, no animals, no readable text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 수정 프롬프트 (그림이 어긋났을 때 덧붙이기)

```
Keep everything else exactly the same. Only fix: [발판 / 길 / 문 / 수정] — it must sit on exactly the same cells as in the
reference image: [어긋난 곳 설명]. Do not add or remove any raised platform.
```

---

## 새 전장이 "도착"하는 방식 (1.9.6)

가끔 새 전장이 추가되고, 플레이어가 그 전장에 먼저 도전해 보는 맛을 주는 장치.

- **NEW 표시** — 열린 시크릿 전장 중 아직 들어가 보지 않은 곳: 타이틀 「♾ 무한 모드」 버튼에 「NEW 전장」, 전장 카드에 금테 +
  NEW 리본 + 「첫 기록에 도전하세요」. 그 전장 화면을 한 번 열면 사라진다(`cnation-td-endless-seen-v1`).
- **새 전장 도착!** — 새 전장이 생긴 뒤 무한 모드에 처음 들어오면 한 번만 뜨는 창: 새 전장 카드(그림 + 소개 한 줄) ·
  「바로 도전」 / 「전장 선택」 (`cnation-td-endless-news-v1`). 시크릿 전장이 열리는 순간(최종장 클리어)에도 같은 창이 뜬다.
- **전장 정복 메달** — 전장마다 최고 웨이브로 🥉 10 · 🥈 20(첫 바퀴) · 🥇 30. 카드 아래에 세 개(못 딴 것은 흐리게),
  전장 화면에 「다음 메달 · 웨이브 n」, 결과 화면에 「🥈 ○○ 정복 메달 획득!」 (`cnation-td-endless-medal-v1` = {map: wave}).
- 새 전장은 목록에서 기본 3곳 다음, **최신 추가 순**으로 놓인다(`ENDLESS_INFO[id].added`).
- 잠긴 상태(최종장 전)의 카드는 「🔒 시크릿 전장 n곳」으로 기다리는 전장 수를 보여 준다.

### 새 전장을 넣는 절차
1. `MAPS` 에 배치(`name`, `scene`, `seed`, `paths`, `highAt` …) — 입구→수정 35칸 이상, 9×14 전체 사용.
2. `node tools/make-guides.js <id>` → 밑그림, 프롬프트 작성(이 문서) → 오너가 그림.
3. `python3 tools/fit-art.py <id> <그림> --apply` → `MAP_ART` 등록.
4. `ENDLESS_INFO[id] = {blurb: T('소개 한 줄'), added: '<출시 버전>'}` + 영어 번역, `ENDLESS.secret` 에 id 추가.
5. `MAP=<id> node tools/endless.js 16` 으로 기존 전장과 난이도 비교 → 출시. NEW 표시와 도착 창은 저절로 뜬다.

---

# 2차 시크릿 전장 8곳 (밑그림 · 프롬프트 초안)

오너 요청: 그림을 미리 다 그려 둔다. 배치는 1차 3곳과 같은 기준(9×14 전체, 입구→수정 35칸 이상, 발판 6개)이고, 전장마다 길 구조가
다르다(세로 3줄 · 나선 · 하늘 틈 다리 · 자기 교차 · 옆구리 입구 · 양 구석 합류 · 갑판 U턴 · 왼쪽 입구 가로 지그재그).
밑그림: `art/guides/<id>.png`. 그리는 방법은 위의 「그림 그리는 순서」와 같다. 그림이 들어오는 대로 하나씩(또는 몇 곳씩 묶어) 출시한다.

| # | 전장 | id | 길 구조 | 길이 |
|---|---|---|---|---|
| 4 | 얼어붙은 설원 (설원) | `frost` | 세로 3줄 지그재그 | 43칸 |
| 5 | 지옥의 나선 (지옥) | `inferno` | 바깥을 돌아 한가운데로 감기는 나선 | 38칸 |
| 6 | 떠도는 하늘섬 (하늘섬) | `skyisle` | 세로 4줄 + 하늘 틈 다리 6개 | 41칸 |
| 7 | 멈춘 시계탑 (시계탑) | `clock` | 한가운데를 내려가 크게 돌아 자기 교차 | 42칸 |
| 8 | 반딧불 버섯숲 (버섯숲) | `mushroom` | 왼쪽 옆구리 입구 → 숲 전체 휘감기 | 40칸 |
| 9 | 용의 무덤 (용의 무덤) | `dragon` | 위 양 구석 문 2개 → 합류 후 지그재그 | 36칸 |
| 10 | 유령선 (유령선) | `ghostship` | 왼쪽 갑판 ↓ · 오른쪽 갑판 ↑ · 가운데 수정 (양옆 바다) | 39칸 |
| 11 | 신기루 사막 (사막) | `dune` | 왼쪽 위 입구, 가로 4줄 지그재그 + 오아시스 2곳 | 39칸 |

초안 난이도(고수 봇 10판, 웨이브 평균 · 첫 바퀴 완주; 기존 전장 18.7 · 약 45%): 설원 21.8 · 6/10, 지옥 15.2 · 1/10, 하늘섬 23.0 · 8/10,
시계탑 24.4 · 10/10, 버섯숲 24.4 · 10/10, 용의 무덤 19.0 · 2/10, 유령선 23.6 · 9/10, 사막 21.2 · 6/10.
→ 출시할 때 전장별 몬스터 체력 배율로 맞춘다(길 배치는 그림이 따라가므로 바꾸지 않는다).

---

## 4. 얼어붙은 설원 (Frozen Wastes) — `frost`

**설정** — 오로라가 일렁이는 북쪽 끝 설원. 눈에 반쯤 묻힌 옛 감시탑과 얼어붙은 연못 사이로, 적은 세 줄기의 긴 눈길을 따라 내려온다. 가운데 길에는 눈더미가 쌓여 적이 느려진다.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 왼편(왼쪽에서 둘째 칸). 길은 왼쪽 세로길로 맨 아래까지 → 가운데 세로길로 맨 위까지 → 오른쪽 세로길로 다시 맨 아래까지 내려오는 세로 3줄 지그재그(43칸).
- 얼어붙은 연못(물 칸): 문 오른쪽 위(왼쪽·가운데 길 사이 맨 위), 수정 왼쪽 아래(가운데·오른쪽 길 사이 맨 아래).
- 눈더미(모래 칸): 가운데 세로길 한가운데 4칸.
- 수정: 오른쪽 아래 끝.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「세 줄기 눈길을 따라 길게 내려오는 적 · 눈더미에 발이 묶인다」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Frozen Wastes": a vast snowfield at the northern end of the world under a faint green-violet aurora.
Soft white and pale-blue snow, wind-carved drifts, snow-laden pine trees, blue ice crystals, the half-buried ruins of old stone
watchtowers and a broken wooden sled in the outer border. Crisp, quiet and bright.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a trampled snow trail with a darker packed-snow surface and low stone kerbs half buried in snow, clearly readable against the white ground.
- The road is three long vertical lanes: down the left side, up the middle, down the right side.
- The monster gate (top left, where the road enters) is the mouth of an ice cave framed by jagged blue ice, glowing red inside, with torn red banners.
- The two small dark water areas (top, right of the gate; bottom, left of the crystal) are FROZEN PONDS: glossy blue ice with cracks and snow on the edges.
- The yellow-dotted stretch on the middle lane is a SNOWDRIFT on the road: the same trail buried under deep soft snow. It stays part of the road, never a wall.
- The glowing crystal on its stepped round dais (bottom right end of the road) stays in place: a large cyan Arca crystal on a round stepped stone dais rimmed with frost.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform of carved grey stone with a thin cap of snow and icicles on the front edge.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are jagged ice and rock spires, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Cold light from the upper left (low winter sun), shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (pine trees, ruins, ice crystals, aurora glow) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 5. 지옥의 나선 (Spiral of Hell) — `inferno`

**설정** — 세계 밑바닥의 지옥문 너머. 용암 호수와 검은 현무암 절벽 사이로 길이 나선을 그리며 안쪽으로 감겨 들고, 그 한가운데에 아르카 수정이 갇혀 있다. 바닥 길에는 끓는 유황이 흘러 적이 느려진다.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 가운데. 길은 왼쪽으로 꺾어 전장 바깥을 시계 반대 방향으로 한 바퀴(왼쪽 → 아래 → 오른쪽) 돈 뒤 안쪽으로 들어와 **전장 한가운데의 수정**에서 끝나는 나선(38칸).
- 용암 웅덩이(물 칸): 오른쪽 위 구석, 나선 바깥.
- 유황 늪(늪 칸): 맨 아래 가로길 4칸.
- 수정: 전장 한가운데(위에서 열째 줄) — 다른 전장과 달리 아래 끝이 아니다.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「용암 호수를 감도는 나선 끝, 한가운데의 수정을 지켜라」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Spiral of Hell": the floor of an underworld cavern beyond the gates of hell. Dark basalt and obsidian ground with thin
glowing ember cracks, rivers and falls of bright lava in the outer border, jagged black rock spires, chains, rusted iron cages,
horned skulls carved into the rock and drifting sparks. Hot red-orange light against deep shadow — dramatic but not muddy.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a path of cracked warm-grey basalt flagstones with dark iron-rimmed borders. Keep it clearly lighter than the ground around it so it reads instantly (not black).
- The road is a spiral: from the gate at the top centre it turns left, runs down the whole left side, along the bottom, up the right side, back left, then down into the CENTRE of the field where it ends.
- The monster gate (top centre) is a towering horned demonic archway of black stone, red fire burning inside.
- The dark water area in the top right corner (outside the spiral) is a pool of glowing molten LAVA with a crust of dark rock at its edge.
- The swampy stretch on the bottom road is BOILING BRIMSTONE on the road: the same flagstones covered with bubbling yellow-orange sulphur mud. It stays part of the road, never a wall.
- The glowing crystal on its stepped round dais IN THE MIDDLE OF THE FIELD (the end of the spiral) stays in place: a large cyan Arca crystal on a round stepped obsidian dais, its cool blue light pushing back the red glow around it.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square obsidian plinth with a glowing orange rune rim.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are jagged black basalt spires, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Glowing light from the upper left (a distant lava fall), shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (lava falls, chains, skull carvings) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 6. 떠도는 하늘섬 (Drifting Sky Isles) — `skyisle`

**설정** — 구름바다 위에 떠 있는 세 개의 풀빛 섬. 섬과 섬 사이는 끝없는 하늘로 뚫려 있고, 길은 여섯 개의 밧줄 다리로 그 틈을 건너다닌다. 둘째 세로길에는 짙은 구름이 내려앉아 적이 느려진다.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 왼편. 길은 세로 4줄 지그재그(왼쪽부터 아래 → 위 → 아래 → 아래), 41칸.
- 하늘 틈(물 칸): 위에서 다섯째 줄과 아홉째 줄을 가로로 꽉 채우는 두 줄 — 전장을 세 섬으로 나눈다. 길이 틈을 건너는 곳 6군데가 밧줄 다리.
- 구름(늪 칸): 둘째 세로길 가운데 섬 구간 3칸.
- 수정: 오른쪽 아래 끝.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「구름 위 세 섬을 잇는 여섯 개의 밧줄 다리」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Drifting Sky Isles": three floating grassy islands high above a sea of white clouds on a bright sunny day.
Lush green grass with small flowers, little waterfalls spilling off the island edges into the clouds, wooden windmills, prayer flags,
small white stone shrines and floating rocks in the outer border. Clear blue sky between the islands. Light, airy and cheerful.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a sandy dirt path lined with small white stones, clearly readable against the grass.
- The road is four vertical lanes joined at their ends: down, up, down, then down to the crystal.
- The two full-width horizontal bands of dark water cells (fifth and ninth rows) are GAPS BETWEEN THE ISLANDS: open sky with clouds far below and the rocky undersides of the islands visible at their edges. They stay exactly those cells.
- Where the road crosses a gap (six places) paint a ROPE-AND-PLANK BRIDGE at the same width as the road, with no rails blocking the path.
- The swampy stretch on the second lane (on the middle island) is LOW CLOUD on the road: the same path veiled by soft white mist. It stays part of the road.
- The monster gate (top left) is a weathered stone archway with red wind-torn banners.
- The glowing crystal on its stepped round dais (bottom right end of the road) stays in place: a large cyan Arca crystal on a round stepped white stone dais.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform of white stone with a gold-trimmed edge and a tiny weather vane on one corner.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are mossy floating boulders, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Bright sunlight from the upper left, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (windmills, waterfalls off the edges, shrines, clouds) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

**완성 그림 (1.9.7 이후, 출시 대기)** — 두 번째 시도(엄격한 프롬프트)로 길 · 하늘 틈 · 다리 6 · 구름 길 · 문 · 수정 · 발판 6개가 모두 맞았다.
위쪽 발판 둘만 반 칸씩 어긋나 그려져 그림에 맞게 게임 쪽을 옮겼다: `highAt` (2,2)→(2,1), (6,2)→(6,3) (나머지 칸은 그대로).
원본은 `art/pending/skyisle.png`; 넣을 때는 그림 전체를 틀로 쓴다(rect [0,0,1,1] — 자동 맞춤은 살짝 오른쪽으로 밀린다).

**길을 계속 잘못 그릴 때 — 엄격한 프롬프트 (1.9.7, `art/guides/skyisle-plan.png` 를 첨부)**

첫 시도에서 GPT가 아래쪽 하늘 틈을 약 3칸 아래(이미지 높이 70~78%)로 옮기고, 아래쪽 꺾임·다리 한 개·발판 한 개를 더 그렸다.
위쪽 절반(문, 첫 하늘 틈, 위쪽 U자 길, 발판 둘)은 맞았다. 아래 프롬프트는 위치를 이미지 비율(%)로 못 박는다.

```
Paint a polished mobile tower-defense battlefield background, 9:16 portrait (1080x1920), by repainting the attached FLAT LAYOUT PLAN.
The plan is a colour-coded map. Every coloured shape must stay EXACTLY where it is, at the same size. Only the style changes.

COLOUR KEY of the plan:
- green = grass island ground
- sand colour with brown outline = the road (dirt path)
- light blue bands = open sky gaps between the islands
- brown planks = wooden rope bridges (part of the road)
- white misty cells = low cloud lying on the road (still road)
- white squares with grey front = raised stone platforms (exactly 6)
- grey circles = mossy boulders (not platforms)
- red block = the monster gate; cyan diamond on a white disc = the crystal

THE ROAD — one single path, no branches, no loops, no dead ends, no extra bridges. Percent = position in the image (x from left, y from top):
1. It enters at the top edge at x 15–25%, passes the gate (y 16–20%), and runs STRAIGHT DOWN in the column x 15–25% to y 72%.
2. At y 67–72% it turns RIGHT and goes to the column x 35–45%.
3. It goes STRAIGHT UP in the column x 35–45% from y 72% to y 21%.
4. At y 21–26% it turns RIGHT to the column x 55–65% (a narrow upside-down U at the top).
5. It goes STRAIGHT DOWN in the column x 55–65% from y 21% to y 72%.
6. At y 67–72% it turns RIGHT to the column x 75–85%.
7. It goes DOWN in the column x 75–85% to the crystal at y about 78%, and continues below the crystal to the bottom edge.
So there are four long vertical lanes (down, up, down, down). Lanes 1–3 and 3–5 are joined only at their ends.
Nothing of the road exists below y 72% except the last lane (x 75–85%). There is NO road at the bottom-left.

SKY GAPS — exactly two full-width horizontal bands of open sky, edge to edge:
- upper gap: y 35–40%
- lower gap: y 53–58%   (NOT lower than 58%; the ground from y 58% to the bottom is one island)
Each gap is crossed by exactly three bridges, in the columns x 15–25%, 35–45% and 55–65%. Six bridges in total. No bridge at x 75–85%.

LOW CLOUD on the road: the lane x 35–45% between the two gaps (y 40–53%).

RAISED PLATFORMS — exactly 6, on these spots only (centre x, centre y): (30%, 27%), (70%, 27%), (10%, 45%), (50%, 45%), (70%, 63%), (30%, 74%).
None anywhere else.

GATE at the top of lane 1 (x 15–25%, y 15–20%). CRYSTAL at x 80%, y 78%.

THEME — "Drifting Sky Isles": three floating grassy islands high above a sea of white clouds on a bright sunny day. Lush grass with small
flowers, little waterfalls spilling off the island edges into the sky gaps, rocky undersides of the islands visible at the gap edges.
Road = sandy dirt path lined with small white stones. Bridges = rope-and-plank, same width as the road. Gate = weathered stone archway
with red wind-torn banners, glowing red inside. Crystal = large cyan Arca crystal on a round stepped white stone dais. Platforms = white
stone, gold-trimmed edge, tiny weather vane on one corner, light flat top, darker front face. Windmills, prayer flags, shrines and floating
rocks only in the outer border, never on the road, a platform, or a gap.

STYLE: stylized low-poly diorama, soft hand-painted textures, bright sunlight from the upper left, shadows to the lower right, calm
medium-contrast play area, faint square tile grid on open ground. Same straight top-down tilted view as the plan; no perspective change,
no crop, no zoom. No characters, no text, no letters, no numbers, no arrows, no UI, no watermark.
```

**지금 그림의 아래쪽만 고칠 때 (부분 수정 — 이미지 높이 55% 아래를 선택하고)**
```
Fix only the selected lower part. Keep the art style. The lower sky gap must be at y 53–58% of the image (move it up).
Below it, the road is: the left lane (x 15–25%) and the second lane (x 35–45%) both come down through the gap on bridges and join
each other with a short horizontal piece at y 67–72%; the third lane (x 55–65%) comes down through the gap on a bridge and turns right at
y 67–72% to the fourth lane (x 75–85%), which goes down to the crystal at y 78%. Remove every other road piece, loop, bridge and
platform in this area. Platforms here only at (70%, 63%) and (30%, 74%). Everything below y 72% except the last lane and the crystal is
grass island with its edge, waterfalls and clouds.
```

---

## 7. 멈춘 시계탑 (The Stopped Clocktower) — `clock`

**설정** — 시간이 멈춘 거대한 시계탑의 기계실. 바닥은 낡은 나무판과 황동판, 사방에 멈춘 톱니바퀴. 길은 시곗바늘처럼 한가운데를 곧게 내려간 뒤 크게 돌아 **자기 자신을 가로지른다** — 교차로를 두 번 지나는 적을 노려라.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 가운데. 길은 한가운데를 곧장 아래로 → 오른쪽 → 오른쪽 세로길로 위로 → 넷째 줄을 가로로 왼쪽 끝까지(문 바로 아래에서 처음 길과 **교차**) → 왼쪽 세로길로 아래 → 맨 아래 가로길 → 수정(42칸).
- 톱니 구덩이(물 칸): 왼쪽 위 · 오른쪽 위 구석.
- 기름 웅덩이(늪 칸): 교차로 바로 아래 왼쪽 세로길 3칸.
- 수정: 오른쪽 아래 끝.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「시곗바늘 길이 스스로를 가로지르는 교차로」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "The Stopped Clocktower": the machine floor inside a colossal clocktower where time has stopped.
Old dark oak floorboards and riveted brass plates, enormous still gears and cogs, a huge pendulum, coiled springs, pipes and a round
clock-face window glowing with warm dusk light in the outer border. Floating dust motes. Warm amber and bronze tones.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a walkway of polished lighter planks framed by brass rails set flush with the floor (no raised rails), clearly readable.
- The road runs straight down the middle like a clock hand, loops right and up, then crosses the whole field on the fourth row, CROSSING ITSELF just below the gate. Paint the crossing as a round brass hub plate in the walkway — still an open crossroads, nothing blocks it.
- The monster gate (top centre) is an arched iron door set in a wall of gears, a red glowing clock face above it.
- The dark water areas in the top left and top right corners are GEAR PITS: open holes in the floor showing huge turning gears far below.
- The swampy stretch on the left lane just below the crossing is SPILLED MACHINE OIL and loose cogs on the road. It stays part of the road.
- The glowing crystal on its stepped round dais (bottom right end of the road) stays in place: a large cyan Arca crystal on a round stepped brass dais.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform made of a flat brass clockwork drum or gear hub, engraved with tick marks.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are stacks of giant cogs and iron pistons, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Warm dusk light from the upper left (the clock window), shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (giant gears, pendulum, clock window) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 8. 반딧불 버섯숲 (Glowshroom Forest) — `mushroom`

**설정** — 밤이 끝나지 않는 숲. 집채만 한 버섯이 푸르고 보랏빛으로 빛나고 반딧불이 떠다닌다. 적은 숲 **왼쪽 옆구리**에서 들어와 위로 올라간 뒤 숲 전체를 휘감으며 내려온다. 가운데 짧은 길에는 포자가 흩날려 적이 느려진다.

**배치 (밑그림 기준)**
- 문 1개: **왼쪽 가장자리, 위에서 일곱째 줄**(다른 전장처럼 위가 아니다). 길은 위로 올라가 맨 위 가로길 → 오른쪽 아래 → 가운데로 들어와 지그재그 → 맨 아래 가로길 → 왼쪽 아래 수정(40칸).
- 빛나는 연못(물 칸): 가운데 오른쪽, 길로 둘러싸인 빈터.
- 포자 늪(늪 칸): 가운데 짧은 세로길 3칸.
- 수정: 왼쪽 아래 끝.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「옆구리로 들어와 숲 전체를 휘감는 포자의 길」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Glowshroom Forest": an enchanted forest in endless night. Giant bioluminescent mushrooms glowing cyan, teal and violet,
mossy logs, ferns, hanging vines, floating fireflies and tiny glowing spores. Deep teal ground with soft glowing moss.
Magical and calm, lit mostly by the mushrooms themselves.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a soft moss-and-earth path paved with round pale stepping stones, slightly lighter than the forest floor so it reads instantly.
- The monster gate is on the LEFT EDGE, seventh row from the top: a hollow giant tree trunk with roots like an arch, two red glowing eyes inside.
- The dark water area in the middle right (the clearing enclosed by the road) is a GLOWING POND with luminous blue water and lily pads.
- The swampy stretch on the short middle vertical road is a SPORE BOG on the road: the same path under a haze of floating purple spores. It stays part of the road.
- The glowing crystal on its stepped round dais (bottom left end of the road) stays in place: a large cyan Arca crystal on a round stepped mossy stone dais.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform: a flat-topped cut tree stump or a wide flat mushroom cap with glowing rings.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are clusters of tall glowing mushrooms and mossy boulders, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Soft moonlight from the upper left plus the glow of the mushrooms, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (giant glowing mushrooms, vines, fireflies) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 9. 용의 무덤 (Dragon's Grave) — `dragon`

**설정** — 태고의 용이 잠든 거대한 무덤 골짜기. 하얗게 바랜 갈비뼈가 아치처럼 솟아 있고, 녹색 영혼불이 깜박인다. 적은 위쪽 양 구석의 무덤길에서 나와 첫 갈비뼈 아래에서 만난 뒤, 용의 등뼈를 따라 길게 내려온다. 뼛가루가 쌓인 곳에서 느려진다.

**배치 (밑그림 기준)**
- 문 2개: 위쪽 왼편과 오른편(양 구석). 두 길은 셋째 줄 가운데에서 만나 하나로 → 지그재그로 아래까지(36칸).
- 타르 웅덩이(물 칸): 왼쪽 위, 다섯째·여섯째 줄 — 용의 해골이 있는 자리.
- 뼛가루(모래 칸): 여덟째 가로길 왼쪽 3칸.
- 수정: 아래 가운데 끝.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「두 무덤길이 용의 갈비뼈 아래에서 만난다」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Dragon's Grave": a vast valley where an ancient dragon lies dead. Ash-grey earth, bleached giant dragon bones —
a huge skull, curved ribs and a spine — rusted swords and shields stuck in the ground, faint green soul-fire lanterns and wisps,
withered trees and drifting ash. Solemn, mysterious, desaturated with green highlights.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as an old path of worn pale flagstones, clearly readable against the grey ground.
- Two monster gates, top left and top right corners: each a crypt entrance cut into dark rock with red glowing runes. The two roads meet in the middle of the third row.
- Paint the dragon's skull in the upper left area around the small dark water cells, which are a pool of black TAR inside the skull's open jaw. Its ribs may arch in the outer border but never over the road or a platform.
- The yellow-dotted stretch on the left end of the eighth row is BONE DUST on the road. It stays part of the road.
- The glowing crystal on its stepped round dais (bottom centre end of the road) stays in place: a large cyan Arca crystal on a round stepped stone dais.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform of carved grey stone, like an old grave slab, with a small green soul-fire lantern at one corner.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are giant dragon vertebrae and rib fragments, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Pale light from the upper left through drifting ash, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (dragon skull, ribs, spine, soul-fire) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 10. 유령선 (The Ghost Ship) — `ghostship`

**설정** — 초록 안개 낀 밤바다를 떠도는 거대한 유령 해적선의 갑판. 적은 뱃머리에서 왼쪽 갑판을 따라 고물까지 내려간 뒤 오른쪽 갑판으로 올라와, 한가운데 주갑판의 수정으로 향한다. 양옆은 바다라 아무도 설 수 없다. 고물 쪽 썩은 판자에서 느려진다.

**배치 (밑그림 기준)**
- 문 1개: 위쪽 왼편(셋째 칸). 길은 왼쪽 갑판을 따라 맨 아래 → 고물을 가로질러 → 오른쪽 갑판으로 맨 위 → 왼쪽으로 조금 → 가운데로 내려가 **배 한가운데(위에서 열한째 줄)의 수정**(39칸).
- 바다(물 칸): 맨 왼쪽 · 맨 오른쪽 세로 줄 전체 — 배의 양 옆.
- 썩은 판자(늪 칸): 맨 아래(고물) 가로길 3칸.
- 수정: 가운데, 아래에서 넷째 줄.
- 발판 6개.

**전장 소개 문구(게임 카드)** — 「갑판을 한 바퀴 돌아 선실의 수정으로 — 바다엔 설 곳이 없다」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "The Ghost Ship": the main deck of an enormous haunted pirate galleon drifting on a dark night sea, seen from above.
Dark weathered deck planks, masts, coiled ropes, cannons, barrels, tattered sails and rigging shadows; ghostly green lanterns,
thin green fog curling over the deck and the water. The sea glows faintly green. Eerie but readable.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as a walkway of lighter, newer planks running along the deck with iron nail rows on its edges, clearly readable against the dark deck.
- The leftmost and rightmost columns of dark water cells are the SEA on both sides of the ship: dark green-glowing water with fog, waves breaking against the hull. Paint the ship's hull rails along the inner edge of those columns.
- The monster gate (top, third column) is the ship's bow hatch / a broken gangplank rising from the sea, glowing red with ghost-lights.
- The swampy stretch on the bottom road (the stern) is ROTTEN SAGGING PLANKS on the road. It stays part of the road.
- The glowing crystal on its stepped round dais IN THE MIDDLE OF THE DECK (the end of the road, fourth row from the bottom) stays in place: a large cyan Arca crystal on a round stepped dais built on the main hatch.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square platform: a large flat-lidded cargo crate or a square hatch cover with iron corners.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are mast bases with coiled ropes and stacked barrels, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Cold moonlight from the upper left plus green lantern glow, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (masts, sails, cannons, ropes) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```

---

## 11. 신기루 사막 (Mirage Desert) — `dune`

**설정** — 뜨거운 바람이 부는 황금빛 사막. 모래 언덕 사이 두 개의 오아시스와 반쯤 묻힌 사암 유적, 캐러밴 천막. 적은 **왼쪽 위 가장자리**에서 들어와 긴 캐러밴 길을 지그재그로 내려온다. 흐르는 모래(유사)에서 발이 묶인다.

**배치 (밑그림 기준)**
- 문 1개: 왼쪽 가장자리, 위에서 둘째 줄. 길은 가로 4줄 지그재그(오른쪽 → 왼쪽 → 오른쪽 → 왼쪽) → 왼쪽 아래 수정(39칸).
- 오아시스(물 칸): 첫째·둘째 가로길 사이 가운데, 둘째·셋째 가로길 사이 가운데 — 두 곳.
- 유사(모래 칸): 셋째 가로길 왼쪽 3칸.
- 수정: 왼쪽 아래 끝.
- 발판 6개. (오너 요청: 문 바로 옆 (1,2) 발판을 오아시스 옆 (5,2)로 옮김 — 밑그림·평면 배치도 다시 만듦)

**전장 소개 문구(게임 카드)** — 「오아시스 사이 긴 모래길 · 흐르는 모래 주의」

**프롬프트**
```
Repaint the attached reference image as a polished game background for a mobile tower-defense game.
The reference is a 3D render of the battlefield seen from a fixed, tilted top-down camera. Treat it as an exact layout guide.
Use the reference ONLY for layout. Ignore its colours and decorations: paint a completely new place in the theme below.

THEME — "Mirage Desert": a golden desert under a hot afternoon sun. Rolling dunes with wind ripples, two turquoise oases ringed by
palm trees and reeds, half-buried sandstone ruins and statues, a striped caravan tent, cacti, pottery and a heat shimmer on the horizon.
Warm and sunny — different from the story's desert oasis: more dunes, ruins and caravan life.

LAYOUT — must match the reference exactly:
- Same framing, same camera angle, same 9:16 portrait size. Do not crop, zoom, rotate or extend the scene.
- The road follows exactly the same cells and turns, same width, no new branches. Paint it as an old caravan road of worn sandstone pavers partly covered by drifting sand, with darker edges, clearly readable.
- The monster gate is on the LEFT EDGE, second row from the top: a crumbling sandstone arch with red cloth banners and a dark glowing doorway.
- The two dark water areas in the middle (between the first and second roads, and between the second and third roads) are OASIS POOLS of clear turquoise water with palm trees on their banks (trees off the road and off the platforms).
- The yellow-dotted stretch on the left part of the third road is QUICKSAND on the road: the same road sinking into a swirl of soft sand. It stays part of the road.
- The glowing crystal on its stepped round dais (bottom left end of the road) stays in place: a large cyan Arca crystal on a round stepped sandstone dais.
- Every raised square platform stays on exactly the same cell: same number (6), none added, removed or moved. Paint each as a raised square sandstone block, like the base of a ruined pillar, with carved patterns on its front face.
  Light flat top, visible darker front face, a soft shadow to the lower right. Archers and mages stand there, so they must read instantly.
- Tall rock blocks in the reference are weathered sandstone rock pillars, with no flat standing top, clearly different from the platforms.
- Trees, rocks and props may change freely, but never on the road or on a raised platform.
- Keep a faint square tile grid visible on open ground so players can see the cells.

STYLE:
- Stylized low-poly diorama, soft hand-painted textures, gentle ambient occlusion, clean shapes, like a premium mobile strategy game.
- Strong sunlight from the upper left, shadows fall to the lower right.
- The play area (the road and the cells next to it) stays calm and medium-contrast so small characters, red health bars and spell
  effects stand out. Put the richest detail (dunes, palms, ruins, caravan tent) in the outer border outside the road area.
- No characters, no monsters, no people, no animals, no text, no letters, no UI, no arrows, no numbers, no watermark.
```
