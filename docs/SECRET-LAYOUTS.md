# 시크릿 전장 위치 정보 (출시 전)

`python3 tools/layout-text.py --pending > docs/SECRET-LAYOUTS.md` 로 만든 문서. 길·발판을 옮기면 `node tools/make-guides.js <id>` → `python3 tools/plan-guide.py <id>` → 이 명령을 다시 실행한다.

그림 그리는 법: 평면 배치도 `art/guides/<id>-plan.png` 를 첨부하고, docs/ENDLESS-MAPS.md 의 그 전장 프롬프트 뒤에 아래 「영어 위치 블록」을 붙여 넣는다. 받은 그림은 이 표의 % 로 검사한다.

## 멈춘 시계탑 — `clock`

밑그림 `art/guides/clock.png` · 평면 배치도 `art/guides/clock-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 (x = 왼쪽에서, y = 위에서).

### 길

| 길 | 구간 | 방향 | 칸 | 이미지 위치 |
|---|---|---|---|---|
| 1 | 1 | 아래 | (4,0)→(4,9) | x 45–55%, y 19% → 60% |
| 1 | 2 | 오른쪽 | (4,9)→(7,9) | y 58–63%, x 50% → 80% |
| 1 | 3 | 위 | (7,9)→(7,3) | x 75–85%, y 60% → 33% |
| 1 | 4 | 왼쪽 | (7,3)→(1,3) | y 31–35%, x 80% → 20% |
| 1 | 5 | 아래 | (1,3)→(1,12) | x 15–25%, y 33% → 74% |
| 1 | 6 | 오른쪽 | (1,12)→(7,12) | y 72–76%, x 20% → 80% |
| 1 | 7 | 아래 | (7,12)→(7,13) | x 75–85%, y 74% → 78% |

문: (4,0) (50%, 19%) · 수정: (7,13) (80%, 78%)

### 특수 지형

| 종류 | 칸 | 칸 중심 위치 |
|---|---|---|
| 물 칸 (테마: 연못·틈 등) | 9칸: (2,0) (6,0) (7,0) (1,1) (2,1) (6,1) (7,1) (1,2) (7,2) | (30%, 19%) (70%, 19%) (80%, 19%) (20%, 24%) (30%, 24%) (70%, 24%) (80%, 24%) (20%, 28%) (80%, 28%) |
| 감속 길 | 3칸: (1,4) (1,5) (1,6) | (20%, 37%) (20%, 42%) (20%, 47%) |

### 발판 (6개)

| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |
|---|---|---|---|
| 1 | (3,1) | (40%, 22%) | x 35–45% · y 22–26% |
| 2 | (5,6) | (60%, 45%) | x 55–65% · y 44–49% |
| 3 | (8,6) | (90%, 45%) | x 85–95% · y 44–49% |
| 4 | (2,7) | (30%, 50%) | x 25–35% · y 49–53% |
| 5 | (0,11) | (10%, 68%) | x 5–15% · y 67–72% |
| 6 | (4,11) | (50%, 68%) | x 45–55% · y 67–72% |

서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): (0,0) (1,0) (8,0) (0,1) (8,1)

**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)
```
THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops, no dead ends:
Road 1 enters from the top edge at the gate (50%, 19%).
1. DOWN in the column x 45–55% from y 19% to y 60%.
2. RIGHT along the row y 58–63% from x 50% to x 80%.
3. UP in the column x 75–85% from y 60% to y 33%.
4. LEFT along the row y 31–35% from x 80% to x 20%.
5. DOWN in the column x 15–25% from y 33% to y 74%.
6. RIGHT along the row y 72–76% from x 20% to x 80%.
7. DOWN in the column x 75–85% from y 74% to y 78%.
The crystal is at (80%, 78%), at the end of the road; the road continues past it to the image edge.
WATER / GAP cells — 9, centred at: (30%, 19%), (70%, 19%), (80%, 19%), (20%, 24%), (30%, 24%), (70%, 24%), (80%, 24%), (20%, 28%), (80%, 28%).
SLOW ROAD cells (still road) — 3, centred at: (20%, 37%), (20%, 42%), (20%, 47%).
RAISED PLATFORMS — exactly 6, top-face centres at: (40%, 22%), (60%, 45%), (90%, 45%), (30%, 50%), (10%, 68%), (50%, 68%). None anywhere else.
```

## 반딧불 버섯숲 — `mushroom`

밑그림 `art/guides/mushroom.png` · 평면 배치도 `art/guides/mushroom-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 (x = 왼쪽에서, y = 위에서).

### 길

| 길 | 구간 | 방향 | 칸 | 이미지 위치 |
|---|---|---|---|---|
| 1 | 1 | 오른쪽 | (0,6)→(1,6) | y 44–49%, x 10% → 20% |
| 1 | 2 | 위 | (1,6)→(1,1) | x 15–25%, y 47% → 24% |
| 1 | 3 | 오른쪽 | (1,1)→(7,1) | y 22–26%, x 20% → 80% |
| 1 | 4 | 아래 | (7,1)→(7,4) | x 75–85%, y 24% → 37% |
| 1 | 5 | 왼쪽 | (7,4)→(3,4) | y 35–40%, x 80% → 40% |
| 1 | 6 | 아래 | (3,4)→(3,8) | x 35–45%, y 37% → 56% |
| 1 | 7 | 오른쪽 | (3,8)→(7,8) | y 53–58%, x 40% → 80% |
| 1 | 8 | 아래 | (7,8)→(7,11) | x 75–85%, y 56% → 69% |
| 1 | 9 | 왼쪽 | (7,11)→(1,11) | y 67–72%, x 80% → 20% |
| 1 | 10 | 아래 | (1,11)→(1,13) | x 15–25%, y 69% → 78% |

문: (0,6) (10%, 47%) · 수정: (1,13) (20%, 78%)

### 특수 지형

| 종류 | 칸 | 칸 중심 위치 |
|---|---|---|
| 감속 길 | 3칸: (3,5) (3,6) (3,7) | (40%, 42%) (40%, 47%) (40%, 51%) |
| 물 칸 (테마: 연못·틈 등) | 2칸: (4,6) (5,6) | (50%, 47%) (60%, 47%) |

### 발판 (6개)

| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |
|---|---|---|---|
| 1 | (4,2) | (50%, 27%) | x 45–55% · y 26–31% |
| 2 | (0,3) | (10%, 31%) | x 5–15% · y 31–35% |
| 3 | (2,7) | (30%, 50%) | x 25–35% · y 49–53% |
| 4 | (8,8) | (90%, 54%) | x 85–95% · y 53–58% |
| 5 | (5,10) | (60%, 63%) | x 55–65% · y 63–67% |
| 6 | (2,13) | (30%, 77%) | x 25–35% · y 76–81% |

서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): (6,6) (7,6) (8,6) (1,8) (0,9) (1,9) (4,13) (6,13) (7,13)

**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)
```
THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops, no dead ends:
Road 1 enters from the left edge at the gate (10%, 47%).
1. RIGHT along the row y 44–49% from x 10% to x 20%.
2. UP in the column x 15–25% from y 47% to y 24%.
3. RIGHT along the row y 22–26% from x 20% to x 80%.
4. DOWN in the column x 75–85% from y 24% to y 37%.
5. LEFT along the row y 35–40% from x 80% to x 40%.
6. DOWN in the column x 35–45% from y 37% to y 56%.
7. RIGHT along the row y 53–58% from x 40% to x 80%.
8. DOWN in the column x 75–85% from y 56% to y 69%.
9. LEFT along the row y 67–72% from x 80% to x 20%.
10. DOWN in the column x 15–25% from y 69% to y 78%.
The crystal is at (20%, 78%), at the end of the road; the road continues past it to the image edge.
SLOW ROAD cells (still road) — 3, centred at: (40%, 42%), (40%, 47%), (40%, 51%).
WATER / GAP cells — 2, centred at: (50%, 47%), (60%, 47%).
RAISED PLATFORMS — exactly 6, top-face centres at: (50%, 27%), (10%, 31%), (30%, 50%), (90%, 54%), (60%, 63%), (30%, 77%). None anywhere else.
```

## 용의 무덤 — `dragon`

밑그림 `art/guides/dragon.png` · 평면 배치도 `art/guides/dragon-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 (x = 왼쪽에서, y = 위에서).

### 길

| 길 | 구간 | 방향 | 칸 | 이미지 위치 |
|---|---|---|---|---|
| 1 | 1 | 아래 | (1,0)→(1,2) | x 15–25%, y 19% → 28% |
| 1 | 2 | 오른쪽 | (1,2)→(4,2) | y 26–31%, x 20% → 50% |
| 1 | 3 | 아래 | (4,2)→(4,4) | x 45–55%, y 28% → 37% |
| 1 | 4 | 오른쪽 | (4,4)→(7,4) | y 35–40%, x 50% → 80% |
| 1 | 5 | 아래 | (7,4)→(7,7) | x 75–85%, y 37% → 51% |
| 1 | 6 | 왼쪽 | (7,7)→(1,7) | y 49–53%, x 80% → 20% |
| 1 | 7 | 아래 | (1,7)→(1,10) | x 15–25%, y 51% → 65% |
| 1 | 8 | 오른쪽 | (1,10)→(7,10) | y 63–67%, x 20% → 80% |
| 1 | 9 | 아래 | (7,10)→(7,13) | x 75–85%, y 65% → 78% |
| 1 | 10 | 왼쪽 | (7,13)→(4,13) | y 76–81%, x 80% → 50% |
| 2 | 1 | 아래 | (7,0)→(7,2) | x 75–85%, y 19% → 28% |
| 2 | 2 | 왼쪽 | (7,2)→(4,2) | y 26–31%, x 80% → 50% |
| 2 | 3 | 아래 | (4,2)→(4,4) | x 45–55%, y 28% → 37% |
| 2 | 4 | 오른쪽 | (4,4)→(7,4) | y 35–40%, x 50% → 80% |
| 2 | 5 | 아래 | (7,4)→(7,7) | x 75–85%, y 37% → 51% |
| 2 | 6 | 왼쪽 | (7,7)→(1,7) | y 49–53%, x 80% → 20% |
| 2 | 7 | 아래 | (1,7)→(1,10) | x 15–25%, y 51% → 65% |
| 2 | 8 | 오른쪽 | (1,10)→(7,10) | y 63–67%, x 20% → 80% |
| 2 | 9 | 아래 | (7,10)→(7,13) | x 75–85%, y 65% → 78% |
| 2 | 10 | 왼쪽 | (7,13)→(4,13) | y 76–81%, x 80% → 50% |

문: (1,0) (20%, 19%), (7,0) (80%, 19%) · 수정: (4,13) (50%, 78%)

### 특수 지형

| 종류 | 칸 | 칸 중심 위치 |
|---|---|---|
| 물 칸 (테마: 연못·틈 등) | 3칸: (1,4) (2,4) (2,5) | (20%, 37%) (30%, 37%) (30%, 42%) |
| 감속 길 | 3칸: (1,7) (2,7) (1,8) | (20%, 51%) (30%, 51%) (20%, 56%) |

### 발판 (6개)

| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |
|---|---|---|---|
| 1 | (3,3) | (40%, 31%) | x 35–45% · y 31–35% |
| 2 | (8,5) | (90%, 41%) | x 85–95% · y 40–44% |
| 3 | (4,8) | (50%, 54%) | x 45–55% · y 53–58% |
| 4 | (0,9) | (10%, 59%) | x 5–15% · y 58–63% |
| 5 | (5,12) | (60%, 72%) | x 55–65% · y 72–76% |
| 6 | (2,13) | (30%, 77%) | x 25–35% · y 76–81% |

서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): (3,0) (4,0) (5,0) (0,4) (0,5) (1,5) (0,12) (1,12) (2,12) (0,13) (1,13)

**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)
```
THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops, no dead ends:
Road 1 enters from the top edge at the gate (20%, 19%).
1. DOWN in the column x 15–25% from y 19% to y 28%.
2. RIGHT along the row y 26–31% from x 20% to x 50%.
3. DOWN in the column x 45–55% from y 28% to y 37%.
4. RIGHT along the row y 35–40% from x 50% to x 80%.
5. DOWN in the column x 75–85% from y 37% to y 51%.
6. LEFT along the row y 49–53% from x 80% to x 20%.
7. DOWN in the column x 15–25% from y 51% to y 65%.
8. RIGHT along the row y 63–67% from x 20% to x 80%.
9. DOWN in the column x 75–85% from y 65% to y 78%.
10. LEFT along the row y 76–81% from x 80% to x 50%.
Road 2 enters from the top edge at the gate (80%, 19%).
1. DOWN in the column x 75–85% from y 19% to y 28%.
2. LEFT along the row y 26–31% from x 80% to x 50%.
3. DOWN in the column x 45–55% from y 28% to y 37%.
4. RIGHT along the row y 35–40% from x 50% to x 80%.
5. DOWN in the column x 75–85% from y 37% to y 51%.
6. LEFT along the row y 49–53% from x 80% to x 20%.
7. DOWN in the column x 15–25% from y 51% to y 65%.
8. RIGHT along the row y 63–67% from x 20% to x 80%.
9. DOWN in the column x 75–85% from y 65% to y 78%.
10. LEFT along the row y 76–81% from x 80% to x 50%.
The crystal is at (50%, 78%), at the end of the road; the road continues past it to the image edge.
WATER / GAP cells — 3, centred at: (20%, 37%), (30%, 37%), (30%, 42%).
SLOW ROAD cells (still road) — 3, centred at: (20%, 51%), (30%, 51%), (20%, 56%).
RAISED PLATFORMS — exactly 6, top-face centres at: (40%, 31%), (90%, 41%), (50%, 54%), (10%, 59%), (60%, 72%), (30%, 77%). None anywhere else.
```

## 유령선 — `ghostship`

밑그림 `art/guides/ghostship.png` · 평면 배치도 `art/guides/ghostship-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 (x = 왼쪽에서, y = 위에서).

### 길

| 길 | 구간 | 방향 | 칸 | 이미지 위치 |
|---|---|---|---|---|
| 1 | 1 | 아래 | (2,0)→(2,12) | x 25–35%, y 19% → 74% |
| 1 | 2 | 오른쪽 | (2,12)→(6,12) | y 72–76%, x 30% → 70% |
| 1 | 3 | 위 | (6,12)→(6,1) | x 65–75%, y 74% → 24% |
| 1 | 4 | 왼쪽 | (6,1)→(4,1) | y 22–26%, x 70% → 50% |
| 1 | 5 | 아래 | (4,1)→(4,10) | x 45–55%, y 24% → 65% |

문: (2,0) (30%, 19%) · 수정: (4,10) (50%, 65%)

### 특수 지형

| 종류 | 칸 | 칸 중심 위치 |
|---|---|---|
| 물 칸 (테마: 연못·틈 등) | 28칸: (0,0) (8,0) (0,1) (8,1) (0,2) (8,2) (0,3) (8,3) (0,4) (8,4) (0,5) (8,5) (0,6) (8,6) (0,7) (8,7) (0,8) (8,8) (0,9) (8,9) (0,10) (8,10) (0,11) (8,11) (0,12) (8,12) (0,13) (8,13) | (10%, 19%) (90%, 19%) (10%, 24%) (90%, 24%) (10%, 28%) (90%, 28%) (10%, 33%) (90%, 33%) (10%, 37%) (90%, 37%) (10%, 42%) (90%, 42%) (10%, 47%) (90%, 47%) (10%, 51%) (90%, 51%) (10%, 56%) (90%, 56%) (10%, 60%) (90%, 60%) (10%, 65%) (90%, 65%) (10%, 69%) (90%, 69%) (10%, 74%) (90%, 74%) (10%, 78%) (90%, 78%) |
| 감속 길 | 3칸: (3,12) (4,12) (5,12) | (40%, 74%) (50%, 74%) (60%, 74%) |

### 발판 (6개)

| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |
|---|---|---|---|
| 1 | (1,3) | (20%, 31%) | x 15–25% · y 31–35% |
| 2 | (5,3) | (60%, 31%) | x 55–65% · y 31–35% |
| 3 | (3,6) | (40%, 45%) | x 35–45% · y 44–49% |
| 4 | (7,8) | (80%, 54%) | x 75–85% · y 53–58% |
| 5 | (5,9) | (60%, 59%) | x 55–65% · y 58–63% |
| 6 | (1,10) | (20%, 63%) | x 15–25% · y 63–67% |

서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): 

**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)
```
THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops, no dead ends:
Road 1 enters from the top edge at the gate (30%, 19%).
1. DOWN in the column x 25–35% from y 19% to y 74%.
2. RIGHT along the row y 72–76% from x 30% to x 70%.
3. UP in the column x 65–75% from y 74% to y 24%.
4. LEFT along the row y 22–26% from x 70% to x 50%.
5. DOWN in the column x 45–55% from y 24% to y 65%.
The crystal is at (50%, 65%), at the end of the road.
WATER / GAP cells — 28, centred at: (10%, 19%), (90%, 19%), (10%, 24%), (90%, 24%), (10%, 28%), (90%, 28%), (10%, 33%), (90%, 33%), (10%, 37%), (90%, 37%), (10%, 42%), (90%, 42%), (10%, 47%), (90%, 47%), (10%, 51%), (90%, 51%), (10%, 56%), (90%, 56%), (10%, 60%), (90%, 60%), (10%, 65%), (90%, 65%), (10%, 69%), (90%, 69%), (10%, 74%), (90%, 74%), (10%, 78%), (90%, 78%).
SLOW ROAD cells (still road) — 3, centred at: (40%, 74%), (50%, 74%), (60%, 74%).
RAISED PLATFORMS — exactly 6, top-face centres at: (20%, 31%), (60%, 31%), (40%, 45%), (80%, 54%), (60%, 59%), (20%, 63%). None anywhere else.
```

## 신기루 사막 — `dune`

밑그림 `art/guides/dune.png` · 평면 배치도 `art/guides/dune-plan.png` (1080×1920). 칸 좌표 (가로 열, 세로 줄), 위치는 이미지 비율 (x = 왼쪽에서, y = 위에서).

### 길

| 길 | 구간 | 방향 | 칸 | 이미지 위치 |
|---|---|---|---|---|
| 1 | 1 | 오른쪽 | (0,1)→(7,1) | y 22–26%, x 10% → 80% |
| 1 | 2 | 아래 | (7,1)→(7,5) | x 75–85%, y 24% → 42% |
| 1 | 3 | 왼쪽 | (7,5)→(1,5) | y 40–44%, x 80% → 20% |
| 1 | 4 | 아래 | (1,5)→(1,9) | x 15–25%, y 42% → 60% |
| 1 | 5 | 오른쪽 | (1,9)→(7,9) | y 58–63%, x 20% → 80% |
| 1 | 6 | 아래 | (7,9)→(7,12) | x 75–85%, y 60% → 74% |
| 1 | 7 | 왼쪽 | (7,12)→(1,12) | y 72–76%, x 80% → 20% |
| 1 | 8 | 아래 | (1,12)→(1,13) | x 15–25%, y 74% → 78% |

문: (0,1) (10%, 24%) · 수정: (1,13) (20%, 78%)

### 특수 지형

| 종류 | 칸 | 칸 중심 위치 |
|---|---|---|
| 물 칸 (테마: 연못·틈 등) | 8칸: (4,2) (4,3) (5,3) (4,6) (3,7) (4,7) (5,7) (4,8) | (50%, 28%) (50%, 33%) (60%, 33%) (50%, 47%) (40%, 51%) (50%, 51%) (60%, 51%) (50%, 56%) |
| 감속 길 | 3칸: (2,9) (3,9) (4,9) | (30%, 60%) (40%, 60%) (50%, 60%) |

### 발판 (6개)

| # | 칸 | 윗면 중심 위치 | 칸 범위 (x · y) |
|---|---|---|---|
| 1 | (5,2) | (60%, 27%) | x 55–65% · y 26–31% |
| 2 | (8,3) | (90%, 31%) | x 85–95% · y 31–35% |
| 3 | (2,7) | (30%, 50%) | x 25–35% · y 49–53% |
| 4 | (6,8) | (70%, 54%) | x 65–75% · y 53–58% |
| 5 | (4,11) | (50%, 68%) | x 45–55% · y 67–72% |
| 6 | (8,11) | (90%, 68%) | x 85–95% · y 67–72% |

서지 못하는 칸(바위·절벽·건물 자리, 발판으로 그리면 안 됨): (0,3) (1,3) (2,3) (3,3) (6,7) (7,7) (8,7)

**영어 위치 블록** (테마 프롬프트 뒤에 붙여 넣기)
```
THE ROAD — exact positions (percent of the image; x from the left, y from the top). One road per gate, no branches, no loops, no dead ends:
Road 1 enters from the left edge at the gate (10%, 24%).
1. RIGHT along the row y 22–26% from x 10% to x 80%.
2. DOWN in the column x 75–85% from y 24% to y 42%.
3. LEFT along the row y 40–44% from x 80% to x 20%.
4. DOWN in the column x 15–25% from y 42% to y 60%.
5. RIGHT along the row y 58–63% from x 20% to x 80%.
6. DOWN in the column x 75–85% from y 60% to y 74%.
7. LEFT along the row y 72–76% from x 80% to x 20%.
8. DOWN in the column x 15–25% from y 74% to y 78%.
The crystal is at (20%, 78%), at the end of the road; the road continues past it to the image edge.
WATER / GAP cells — 8, centred at: (50%, 28%), (50%, 33%), (60%, 33%), (50%, 47%), (40%, 51%), (50%, 51%), (60%, 51%), (50%, 56%).
SLOW ROAD cells (still road) — 3, centred at: (30%, 60%), (40%, 60%), (50%, 60%).
RAISED PLATFORMS — exactly 6, top-face centres at: (60%, 27%), (90%, 31%), (30%, 50%), (70%, 54%), (50%, 68%), (90%, 68%). None anywhere else.
```

