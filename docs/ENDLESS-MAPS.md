# 무한 모드 시크릿 전장

스토리 최종장을 클리어하면 열리는 무한 모드 전용 전장. 오너가 고른 아이디어 11개(우주, 설원, 지옥, 하늘섬, 해저, 시계탑, 사막,
버섯숲, 용의 무덤, 유령선, 거인의 책상) 중 1차로 3곳을 먼저 만든다.

## 1차 3곳을 고른 이유

| | 별바다 회랑 (우주) | 가라앉은 신전 (해저) | 거인의 책상 |
|---|---|---|---|
| map id | `starsea` | `abyss` | `desk` |
| 첫인상 | 가장 "와!" 하는 배경. 판타지 게임에서 우주로 나간다는 반전 | 푸른 빛줄기·물고기·산호. 보기만 해도 시원한 색감 | 캐릭터가 손톱만 해진 듯한 유머. 스크린샷을 친구에게 보내고 싶어지는 전장 |
| 색감 | 남보라·자홍 성운 + 금빛 별 | 청록·하늘색 + 산호 분홍 | 따뜻한 나무색·양피지 크림 + 잉크 남색 |
| 길 구조 | 좌·우 옆면의 문 2개 → 맨 윗줄 가운데서 만나 전장 전체를 지그재그 (39칸) | 해구 위 산호 다리 4개를 건너는 가로 5줄 지그재그 (41칸) | 가로 5줄 긴 길 (43칸) + 왼쪽 서랍 쥐구멍 문 (35칸) |

나머지 후보 중 **설원·사막·지옥**은 스토리 2장(눈 덮인 산길)·5장(사막 오아시스)·7장(화산 첨탑)과 테마가 겹쳐 뒤로 미뤘다.
남은 8곳(설원, 지옥, 하늘섬, 시계탑, 사막, 버섯숲, 용의 무덤, 유령선)은 2차 이후에 만든다.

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
