# cnation TD (아르카 방어전)

Mobile-first portrait tower defence (Korean) built on the characters, monsters and terrain of cnation TACTICS
(`civilizednation/cnation-ft`). Static site: no build step, no server code. Design document: `docs/GDD.md`.

## Communication
Always write every message to the user in Korean (한국어).

## Releasing
Unless the owner says otherwise, every finished change is committed, pushed to the working branch and fast-forward merged to
`main` (Vercel deploys main).

## Files
- `index.html` — shell, all CSS, script tags with `?v=` cache-busting.
  `#app` is `position:fixed` to all four edges (not `100dvh`) and the page is pinned at 0,0 (`pinPage`/`settle` in game.js): iOS
  home-screen apps could leave the page offset by the status bar, pushing the dock off screen.
- Versioning (from 1.0.0, the first complete release): bump the third digit (1.6.8 → 1.6.9) for every release by default. Bump the
  second digit (1.7.0) only when the owner says the change is a big one. On every release update together: `GAME_VERSION` (js/game.js), the `?v=` tags in index.html, `VERSION` in `sw.js`,
  README, and BOTH `revisions.html` (Korean) and `revisions-en.html` (English, 1.8.2) — add a new `<section class="rev" id="vX.Y.Z">` at
  the top of each (date, 수정/변경/밸런스 bullets in Korean; Fixes/Changes/Balance in English; player-facing words only) and move the
  `현재` / `Current` tag to it. The two files keep the same sections in the same order. The title screen shows `ver.X.Y.Z (rev. history)` at the bottom; the link
  opens revisions.html inside the game (`showRevisions`, iframe; its back link posts `td:close-revisions`).
- Landscape (`orientation:landscape` and ≥640px wide): grid with the battlefield left and `#side` (strip, panel, dock) right; portrait
  phones keep the single column (`#side{display:contents}`). Painted maps also fill empty space with a blurred copy (`#artBlur`).
- `manifest.webmanifest`, `sw.js`, `icons/` — home screen install (PWA). The service worker is network-first (music cache-first). `icons/*.png` are the owner's final
  icon (1.7.31: Kyle with sword, shield and crystal tower; 512/192/180/64, 256-colour PNG; maskable = same full-bleed art). `tools/icon.html`
  + `node tools/make-icons.js` made the old placeholder and are no longer used. Bump the `?v=` on the icon links in index.html when replacing.
- `helpTips()` in js/game.js builds the detailed tips under 「게임 방법」 from the data tables; update its hand-written parts when rules change.
  Heroes use `heroTips(id)` (1.7.7): 필살기 block (power/area/reach/charge/element choices from ult+basic+rank skills, imprint additions),
  per-rank skills (`skillOf`), and each ★3 imprint with the skill it gives and the 필살기 element it adds; `heroGuideIntro` explains units.
- `js/data.js` — data tables (`SKILLS`, `UNITS`, `MONSTERS`, `MAPS`, `CHAPTERS`, `BOSSES`, `BLESSINGS`). Numbers come from TACTICS where one exists.
- `js/sim.js` — the rules. No DOM; deterministic per seed. Commands: `deploy`, `rankUp`, `withdraw`, `ult`, `startBattle`,
  `chooseBlessing`; it reports through `drain()` events. Shared by the screen and the bot — keep rendering out of it.
- `js/game.js` — three.js battlefield (fixed tilted orthographic top view, so `proj`/`unproj` are plain formulas), 2D overlay canvas
  for bars/ranges/effects, dock, unit panel, modals, saves (`cnation-td-save-v1` = `sim.snapshot()` taken when a battle starts).
- `js/models.js` — model code copied from TACTICS `game.js` (`bake` … `figure`, `makeWaterSurface`) with hooks `u.pal`, `u.hpal`, `u.scale`. Do not hand-edit the copied part.
- Owner's standing request: whenever bot results are reported, give not only wins but life left (mean, min–max) and stars (mean and
  ★3/★2/★1/fail counts, same rule as the clear screen: no leak ★3, life ≥ 75% of base ★2, clear ★1) — `tools/bot.js` prints them per
  chapter (`└` line) and in total (합계); `tools/strategy.js` adds 별 평균.
- `tools/survey.js [runs=30] [chapters]` (1.7.32; `BOTS=고수,중수` picks bots): 고수 (STRAT `ult:'expert'` — densest-cluster meteor, holds 필살기 for
  crowds / elites / leak threats and chains them), 중수 (sound placement but 필살기 at once, first element, ignores 명당/수정 조각) and 초보 (bad
  habits) × every chapter, 4 processes; prints wins, life and stars. Owner's targets (1.7.45, after the owner's full playthrough found it too
  easy): expert ★3 rate 65 (1.7.49, owner: the prologue must never be hard — now ~80%, diff [.38,1.9,1.84], novice wins 100%), 45, 40, 36 (1.7.50, owner: 3장 a bit harder — diff [1.34,1.88,.95] gives expert ★3 30% / win 80%, middle 37%; very steep: ×1.08 HP
  dropped expert ★3 to 0%), 32, 28, 24, 20, 15, 10% (5·6장 = the "barely made it" reference, later chapters a little harder each);
  middle bot ~70% wins (not reached late: 7–8장/FINAL 7–50%). Monster attack is fixed first so one ordinary hit on kyle ★3 rises ≈30% → ~50%
  (late chapters ×.9 of the 55% plan to keep wins), then HP (`diff[0]`) is fitted with `tools/tune-hp.js` (MODE=hp: boss HP held; MODE=boss:
  boss HP for the expert win rate WIN). Bosses (1.7.45; 1.7.53 owner: march INSIDE the last group — front escort, boss, back escort on path 0, escort ×1.5 via `bossAt` in
  buildChapter) with a BOSS banner, cost 5 life on reaching the crystal (was
  instant defeat), basic hit ≈50% (1장) → 75% (FINAL) of kyle ★3 HP via `BOSSES[].atk` (beam power raised to 5.95 to keep 6장's one-shot; 1.7.54 beam every 15 s, was 9 — with the 1.7.53 escort the boss lingered and fired too often),
  boss HP ≈ 6–16× an escort monster (the expert bot cannot carry more late). Final battle (1.7.46, owner: more dramatic): `battle.final`, escort all elites
  (a third as many), everything at `slow` .7 speed, monster HP × `FINAL_HP` .44 (1.7.57; was .55) (env FINAL_HP for tests), FINAL boss mult .75; screen: 「최종 보스」
  banner + `#app.dread` darkening + shake, boss bar prefix, footstep shake, rage toasts at 50%/25%. Expert FINAL 80% wins ★3 17%, middle 37%. Results: docs/survey-1.7.45.txt.
  `tools/tune.js` fits `diff` (HP for the expert target, attack for the middle-bot target, HP again; `DIFF` env multiplies diffs in bot.js).
  Results are noisy (±10–15%p per chapter at 30 runs; the tuner's 20-run fits did not hold up, so finish by hand from full surveys) and
  ★3 flips on single leaks — inspect leaks with `-v` (a structural leak = fix the cause, not HP). Results: docs/survey-1.7.31.txt,
  docs/survey-1.7.32.txt (life 20), docs/survey-1.7.33.txt (life 10). Elites appear from the 4th battle (1.7.32).
- `tools/bot.js` — headless balance bot: `node tools/bot.js <chapter|all> <runs> [-v]`. Run it after any balance-relevant change;
  an ordinary build should clear every chapter (life is 10 since 1.7.33; 수정 강화 legacy +2, 수정의 가호 blessing +3). `node tools/bot.js calibrate [chapter]` searches
  `diff` = [monster HP, monster attack, boss HP] for each chapter in `CHAPTER_DEFS` (js/data.js); copy the result in by hand.
- Chapters are generated from `CHAPTER_DEFS` by `buildChapter` (waves from `POOLS`, roster from `JOIN_AT`). Maps in `MAPS` are grown
  around the road by `sim.buildMap` from each map's seed, so the same map always comes out the same.
- Melee characters do not stop monsters: a monster inside a melee unit's tile (up to `block` at once) moves at `ENGAGE_SLOW` (2/3) and hits it.
  Melee units on the road must stand at least `MELEE_GAP` (5) tiles apart counted ALONG the road (`roadGap` in sim.js: difference of
  distance along a shared path, else BFS over road tiles; 1.7.5 — a straight-line radius blocked the parallel bends); the screen marks the
  forbidden road tiles with X while placing (no circle).
- Hit timing (1.7.12): damage lands when the visual arrives — `later(delay,fn)` queues it in `S.pending` (cleared at prep): `FLIGHT`
  meteor .5 s, bolt .12, blast/shot .14 (area victims are picked at impact), ranged basic attacks `SHOT_FLIGHT` .17, monster shots .2.
  The screen therefore needs no bar hold; the meteor's visual delay is divided by the game speed so it stays in step.
- 필살기 (1.7.0, the core of play): power arcaslash 8, meteor 7.2, eclipse 9.6, hawk 19 (×1.6 of 1.2.0); bosses take full damage. Ult damage events
  carry `ult`/`pct`/`aff` (the affinity share, shown as a second number) / `element` / `chain`; the screen shows a landing reticle, impact,
  an element flourish (`elemfx`), hit stop and big popping numbers.
- Melee basic attacks (1.7.1) are drawn as effects, not animation: `meleeSwing` per unit (kyle alternating crescents + every 3rd an X `mcross`,
  bran hop + `msmash` shockwave, nero double `mstab` + red `xmark` on 암습, militia spear `mstab`, shield short arc), coloured by the ★3 imprint;
  the model dashes, leans (`rotation.order='YXZ'`) and squashes (`o.strike`, `o.heavy`).
- Soldier attack and magic are multiplied by `SOLDIER_POWER` (3.2, in `legacyScale`, so sim and the clear summary agree); soldiers have
  no extra abilities by the owner's choice. Target: a soldier deals ~20–30% of a damage hero's damage.
- Soldiers use their own models (`model:{soldierId}` → `soldierParts` in models.js, a TD-only hook), not recoloured heroes.
- Every hero has a 필살기 (`UNITS[id].ult`) from ★1. Charge time = `SKILLS[ult].cd` (`S.ultTime(u)`: sera 32, kyle 38, nero 40, ria 45, bran/luna 48;
  ★5 `ultBoost` −15%, legacy ultCdr). Charges only while deployed and only in `battle` phase; starts at 0, carries over between battles
  (snapshot keeps `ultCd`), withdraw resets, going down keeps half. Rate ×1.5 on a vantage tile, ×2 while `u.shardT` > 0.
  `S.ult(id,x,y,element)`: element must be in `S.ultElements(u)` (ult/basic/skill elements; [] for heal/fortress) and adds `ULT_STATUS`
  (fire burn, ice/water freeze, wind slow, thunder stun, dark poison) or light +20%. 연계: within `CHAIN_WINDOW` 3 s of the last 필살기 → +15%/+30%.
  The screen (1.7.1): a charged hero has no ring — its body glows in `HERO_COLOR` (`readyGlow`, per-unit emissive copy of `M.sharedMat`), a halo +
  rising motes and a diamond crest (`drawReady`), and a one-time `readyburst` beam when it fills. A ready card glows and casts on tap; more than one element opens `#elPick` (weak/resist counts); `#chainBar` + 「N 연계!」.
  A ranged hero's 필살기 ignores range (1.7.6: `range=99` in tryCast for ults of non-melee units).
  Call it 필살기 in all player-facing text.
- 명당 (1.7.48, owner: the chapter's luck element): `pickVantage` at chapter start draws one pedestal and one road tile at random from the
  better half of the candidates (pedestals by road cover, road tiles by crossings + nearby pedestals; road path fraction .25–.75), never
  within 3.5 tiles of a gate or the crystal, and gives each a kind from `D.VANTAGE_TYPES` (pools `VANTAGE_HIGH` fire/awake/hawk/gold,
  `VANTAGE_ROAD` fire/awake/guard/gold, two different kinds): fire 피해 ×1.4, awake 필살기 충전 ×2, guard 받는 피해 ×.6 + 붙잡기 +1, hawk 사거리
  +1.5 · 피해 ×1.15, gold 처치 골드 +50% (`u.vtype` in refresh/hit/hurt/killEnemy). Kept for the whole chapter (snapshot keeps `vantage` with
  `type`); a new attempt (new seed) draws again — so 「처음부터 다시」 right after a chapter starts rerolls the 명당 for free; owner's choice (1.7.53):
  keep it that way (locking spots until a clear or ★3 would be stressful when a draw is bad). Screen: `vantageIntro()` at chapter start (1.7.53, owner's choice B: no window — `#vintro` dims the field except
  two spotlights (CSS mask) with pulsing rings, callout bubbles placed by a search over bands × slots that covers neither spot nor the other bubble (1.7.56), joined by dashed lines; 「배치하러 가기」), spots tinted by kind
  with an icon label, tapping a spot toasts it, ☰ menu line (`vantageLine`), panel shows the kind. Measured (expert, 40 runs × 10 chapters):
  ★3 by kind 16–32%, ~60 different spot/kind combinations per chapter; `VANT_LOG=1 node tools/bot.js` logs kinds per run.

- Battle declutter (1.7.2): no name labels for auto skills (필살기 only), combos are a gold ring (암습 a red X), no numbers for basic attacks or
  damage to allies, skill hits on one monster within 0.3 s merge into one number (`numOf`, dmg events carry `skill`); ally HP bars show while
  preparing/selected, 1.5 s after a hit and always at ≤30% HP (ally bars never red, so they are not mistaken for monsters: green → yellow → orange `#ff8a1e`
  at ≤30% with a pulsing light-orange frame; 1.7.18); ★ always shown (1.7.6, owner: to see who needs ranks).
- Ground marks under characters are 3D meshes (`decalGroup`/`syncDecals`, 1.7.6) so bodies hide the part behind them: 명당 tile (gold fill +
  square frame), 수정 조각 holder (three turning cyan arcs); the TACTICS team foot ring of every model is hidden in `modelFor` (1.7.13, owner's choice); only the shadow disc remains. 2D overlay keeps only motes/labels.
  Owner's rule: shapes around units always go behind bodies. Every ring is a 3D `groundRing(key,x,y,r,color,fill,dashed)` asked for each frame
  (pruned by `pruneRings`): selected range + aura, placing hover range, melee gate zones, 필살기 aim area, 철벽의 성채 and beam-warning rings.
  Shielded monsters (보호막 −30%) get a small shield badge right of the HP bar (`shieldBadge`), not a circle.
- Pedestal spread (1.7.3, docs/REPAINT2.md): every map has `MAPS[id].highAt` = hand-placed pedestals (same count, spread as far apart as
  possible, 1–3 outer-bend spots; replaces the grown high cells), and the paintings were repainted to match. To move a pedestal: edit
  `highAt`, re-make the guide, repaint, `fit-art.py --apply`.
- 수정 조각: `S.shardIn` (first 18 s, then 40 s of battle) → `S.shard` + event `shard`; `S.giveShard(id|null)` → `shardGiven`, `u.shardT`=20.
  The screen drops it in a light pillar, floats it above the dock (`#shard` in #app), drag onto a card/field hero or tap → tap; 0.25× speed while
  choosing, random after `SHARD_SECONDS` 5 real s. The sim gives it at random after 20 s by itself (bot/demo).
- Cancel bar (1.7.19): while anything is being chosen (placing a card, a selected ally, 필살기 aim or element, potion or shard target) the
  strip shows `#cancelBar` 「✕ 취소 · <what> · ⏱ 느리게」 in place of chips/boss bar/buttons (`selectionLabel`, `cancelTick`). One
  `cancelSelection()` clears every state; tapping the bar, an empty spot of the field, or the same card again cancels. `#aimHint` is retired.
- 체력 물약 (1.7.17): `POTIONS` 5 per chapter (`S.potions`, kept in the snapshot, not carried to the next chapter); `S.usePotion(id)` in
  battle only: +70% max HP (1.7.42; was 50%), clears bad states, no per-ally wait (1.7.42, owner: the 5-per-chapter count is limit enough; `POTION_CD` 0). Screen: `#potionBtn` (heart-shaped red bottle `POTION_SVG` + count, red button since 1.7.21) in the strip → tap an ally
  (field or card; quarter speed while choosing) or the ally panel's 물약 button; event `potion` → green bubbles + number. The bot uses one
  on a hero under 30% HP.
- Battle chips (1.7.44, 14px): 「👾 n = 🔥5 💧4 ⚪3」 (`foeSplit`: monsters on the field + still queued, by element, ⚪ = none; owner chose this over
  current/next group) and 「다음 …」; this chapter's blessings are listed at the top of the ☰ menu (`gameMenu`) (`nextChip`, `S.preview(S.battle+1)`). Waves mix elements; each group one kind, consecutive groups prefer another element.
- Economy (1.7.0): soldiers −35% cost, soldier rank-up ×0.92 more (−40% total), start gold 150+15×chapter, battles 1/2 at 60%/75% HP.
- Owner's own playtest (fresh start, 1.7.37, life 10): 프롤로그 · 1장 · 2장 ★3 with no leak on the first try; 3장 lost three times, then ★3
  with no leak on the fourth; 4장 (1.7.38) ★3 with no leak on the first try, felt somewhat easy; 5장 ★3 with no leak on the first try but very close — might not clear on a retry (good difficulty). 6장 same: first-try ★3 but very close; the boss beam (감시 광선, aims at the highest rank) one-shot a hero and surprised the owner. 1.7.39: beam warning made obvious (aim mark + countdown over the target's head, red flash, toast names the hero), damage unchanged. 1.7.40, owner's choice: the beam stays a one-shot (it exceeds every hero's max HP except bran ★5; potions cannot save, withdrawing resets rank so it is worse than going down) — the toast and hint only prepare the player: 「2.5초 뒤 일격! 쓰러져도 30초 뒤 ★ 그대로 무료 재배치」. 7장 (1.7.44) first-try ★3, a little more relaxed than 5·6장. 8장 first-try ★3, not hard, potions felt unnecessary. Cause (measured): the 1.7.33 fit lowered monster attack late (diff atk 2.6 → .4), so one
  ordinary hit on kyle ★3 is ≈35% of HP in 프롤로그–2장, 43–50% in 3–4장, then 28%, 30%, 24%, 12%, 7% (5장 → FINAL). Next pass: keep per-hit damage
  rising toward the end (attack floor) and rebalance with HP. FINAL (1.7.50, dev mode = typical legacies) perfect ★3 without much trouble, while the expert bot wins it only ~50% — the owner is far
  stronger than the bot late. Owner's conclusion (1.7.44): first-try ★3 should not be the norm even for a player who knows the game well — make the game harder overall after the owner finishes 8장 and FINAL. Weigh this with the bot survey in later balance passes (the owner plays like the expert bot or better).
- FINAL BALANCE PASS (from 1.7.50, owner: very important): the owner replays everything from a reset with real progress and reports a
  feeling per chapter — record each in docs/PLAYTEST-FINAL.md (attempts, stars, legacies/명당, the owner's words). After FINAL: analyse the
  notes together with bot surveys, make the last balance adjustment, then remove 개발자 모드 from the bottom of the title screen; the owner
  then shares the link with friends.
- `tools/strategy.js` compares habits (placement, 필살기 timing, element/vantage/shard use); target: ordinary play ≥90% clears, bad habits ≤50%.
- Maps have their own size (`MAPS[id].w/h`): early chapters are smaller (9×9 … 9×12), 9×14 from chapter 4.
- Basic attacks: ranged `RANGED_INTERVAL` 1.2 / `RANGED_POWER` 0.3, melee `MELEE_INTERVAL` 0.7 / `MELEE_POWER` 0.7 of the base numbers;
  skills, 필살기 and heals are not affected. No melee on the road within `GATE_GAP` (2 since 1.7.2) tiles of a monster gate (`map.gates`).
- Placement: melee on road tiles only (road, bridge, swamp/sand road; 1.7.38 — on grass/forest they held nothing and dodged MELEE_GAP/GATE_GAP); ranged (heroes and soldiers) only on high ground — the pedestals in `MAPS[id].highAt`
  (4–7 per map; `high` only seeds the grown map).
- Slots: every joined hero may be on the field at once (one of each); soldiers only up to `S.soldierCap` = `CHAPTER_DEFS[].soldiers`
  (3,3,2,2,1…1) + legacy 「지휘관의 위엄」 (`command`, +1 each, max 2). `S.slotFree(def)` / `S.soldierCount()`; HUD shows 👑 heroes and 🪖 soldiers. When the soldier slots are full the
  unused soldier cards turn grey (`.card.full`, 「자리 없음」, 1.7.14). Ranged cards (heroes and soldiers) also turn grey with 「발판 없음」
  when every pedestal is taken (`freePedestals`, 1.7.15); tapping a grey card toasts why instead of starting a placement.
- Painted backgrounds (`docs/ART.md`): a map with an entry in `MAP_ART` (js/data.js) shows `art/<map>.webp` in an <img> behind the
  transparent WebGL canvas, placed by `placeArt()` from the guide frame (`artFrame`: map width + 1 tile, 9:16, centred). The tiles then
  become invisible shadow catchers (flat tile tops only); gate arch, crystal dais, trees and water are not drawn (only the gate glow and crystal beam/halo).
  `node tools/make-guides.js` renders `art/guides/<map>.png/.json`; `python3 tools/fit-art.py <map> <file> [--apply]` finds the frame
  inside a painting, writes `art/check/<map>.png` (tile outlines) and installs it. Re-make the guides (and repaint) if a map layout changes.
  `MAPS[id].noHigh` turns listed high cells back into grass after the map is grown (rest of the map unchanged) — used where a painting
  hides a cell (tower: behind the crystal) and (1.6.13) to retire surplus pedestals: high = prologue/fort 4, river 5, forest 7, the
  rest 6 (≈ max ranged units + 1–2). Those paintings were repainted with the pedestals turned into ground (docs/REPAINT.md).
- Waves use half as many monsters with twice the HP and twice the gold each (`buildChapter`, `spawn`). Groups of one kind (1.7.21): each
  starts ≥ `GROUP_GAP` 5 s after the previous group's last monster, plus the time a faster group would need to catch up over ~15 tiles
  (max 10 s), so groups of different elements stay apart.
- Sound: one Web Audio context (`audioCtx`). Music is fetched and decoded into mono 22 kHz AudioBuffers (`bgm.load`, at most 3 kept) and played
  through gain nodes — <audio>.volume does not work on iPhone. `bgm/*.webm` (Opus) first, `bgm/*.m4a` (AAC copy) when WebM cannot be decoded,
  an <audio> element only if neither decodes. Crossfade 1 s,
  duck to 40% while a battle is paused or a window is open, victory track at the clear, fade to silence on defeat. Music gain = setting × `BGM_SCALE` (0.6); effects × `settings.sfxVol` (0–1, default 1).
  Effects: 35 names, each with a recorded file `sfx/<name>.mp3` listed in `SFX_FILES` (final takes chosen by the owner); `SFX_SYNTH` blips are only a
  fallback. Deaths pick by monster body (`DIE_SOUND`); deaths in one frame are batched (`playDeaths`). `docs/SFX.md` has every name, prompt and length.
  To replace a sound: cut from just before its first clear sound to the target length, fade the tail, level RMS (−16…−20 dBFS, peak ≤ −1 dBFS),
  save mono 96k mp3 as `sfx/<name>.mp3`. The owner may send an iPhone screen recording of Suno: extract the audio, split on silence, read the Suno
  titles from video frames to name each part, start ~0.1 s (≤10% of the clip) before it nears full loudness, then cut the same way. Developer mode applies `D.typicalLegacy(chapter)` instead of the player's legacies.
- `bgm/` and `fonts/` come from cnation TACTICS. After adding or changing in-game text run `python3 tools/subset-fonts.py`
  and bump the `?v=` on the font URLs in index.html, or new characters fall back to the system font.
- Saves: auto save `cnation-td-save-v2` (taken at each battle start), slots `cnation-td-slots-v1` (3), clears `cnation-td-clear-v1`,
  Arca legacies `cnation-td-legacy-v1` = {picks:{chapterIndex: legacyId}}.
- Battle end (1.7.36): the sim ends a battle only when no hit is still in flight (`S.pending` empty); the screen waits real time
  (`afterBattle`: won 2.2 s after a 「CLEAR」 banner, lost 1.6 s, blessing 1.2 s) and the window drops in and grows (`enterModal`, `#modal.enter`).
- Chapter clear (`clearFlow` in game.js): pages 결산 → 유산 (`legacyModal`) → 다음 장 준비 → 마무리 (3 pages on FINAL). Uses `S.stats`
  (dealt/healedBy per unit, ults, goldEarned/goldSpent, battle time; kept in the snapshot) and `D.unitStats`/`D.legacyScale` (the same
  legacy formula sim.refresh uses). Best record per chapter: `cnation-td-records-v1` = {chapterId:{stars,life,time,kills}}.
- Title (1.6.0): attract mode (`demo` in game.js) — a real battle on a painted map of an opened chapter plays behind the transparent
  title modal (`#app.title #viewport` fills the screen), auto-deployed with ranks 3, 필살기 now and then, restarted when it ends.
  While `demo.on`: no sfx except ui_*, no toast/banner, events in `DEMO_SKIP` ignored (no saves/results), gate and crystal labels hidden.
  Title type scale: logo 40, tagline 18, buttons 16, small 12; menu = 게임 시작 (gold) / 이어하기, three round SVG icon buttons, footer.
  `art/title.webp` (ruins + crystal) is no longer used on the title; kept for a future loading/ending screen.
- HUD (1.7.21): no life chip (the crystal label on the field shows ♥, and since 1.7.47 「· 놓친 적 n」 = `leakCount()` = `S.leaksTotal` + `S.leaks` only while a battle runs (1.7.51: between battles S.leaks still holds the
  last battle's count, already added to leaksTotal — it showed double);
  a leak pops 「−n」 over the crystal and pulses a red edge `#app.leakhit`); `#hudBattle` is two lines 「(n장) 전투 n/N」 (1.7.52: gold chapter tag, 서장 for the prologue and 종장 for FINAL so it fits) + battle name (tap → full
  chapter/battle name toast); HUD buttons min-width 33px so the longest battle name (10 chars) fits at 390 px.
- iOS home-screen apps: status bar style is `black` (opaque), so iOS lays the page out below the status bar with the right height
  and #app simply fills the viewport. With `black-translucent` every sizing trick (bottom:0, 100lvh, +safe-area-inset-top, screen.height)
  was off by the status bar on a real iPhone (1.5–1.6.3). `fitApp()` is now a no-op kept for the resize hook.
- Painting first (1.6.1, 1.6.5): `waitArt`/`onArt` in game.js — while a map painting loads, `#app.artwait` hides the 3D canvas, effects,
  HUD, dock and title menu, with no timeout (a slow network waits). `loading` = the 「데이터 불러오는 중…」 overlay (`#loading` in index.html,
  visible from first paint under key 'boot' until the first painting): `begin/end/wait(key,promise,cap)`, shown after 120 ms, plus a
  slow-network line after 6 s. Used by waitArt, `paintFirst` (world map/altar), the title demo (loads the next map's painting with
  `loadImg` before switching) and chapter start (battle music, 8 s cap). `preloadArt` fetches the rest; sw.js serves `art/` cache-first.
- Title menu (1.6.8): with a save 「▶ 전투 계속하기」 (gold, chapter + battle n/N) + 「🗺 모험 지도」; without a save 「🗺 모험 지도」 only;
  a brand-new player 「⚔ 모험 시작」 (straight into the prologue). Icons: 저장 슬롯 (load), 소리, 게임 방법. `chapterInfo` offers
  「전투 계속하기」/「처음부터 다시」 when the auto save is in that chapter.
- Elements (1.6.9): monsters with an element show its icon in a coloured ring left of the HP bar; with a character selected,
  `unitElements(u)` × `matchup()` (same table as sim.affinity) makes strong matchups glow with ▲ and weak ones dim. The ★3 imprint
  choice gets its own button row (`#panel.choosing`) with `STRONG_VS` hints. An imprint adds/upgrades one skill of that element only.
- Boss HP: an overhead bar like other monsters, always shown, red with a gold frame (1.7.35, owner: a boss without one looked odd in its escort); `bossHud()` also fills `#bossBar`, which sits in `#strip` under the battlefield (1.7.8: at the top it hid the
  monster gates) and replaces the chips while a boss is out (`#strip.has-boss`): element, name, red bar + trail with HP numbers inside.
  Hidden on the title demo.
- Monster HP bar length = `hpBarScale(e)`: √(maxHp ÷ (69 × battle tune hp)), clamped 0.75–1.8 (bosses up to 2.4).
- Monster HP bars (red `#ee4f3f`, bosses too; elites a darker red `#a8141c` since 1.7.14) and, since 1.7.11, ally bars: a pale trail shows the part just lost
  (`barTrail`) — held `BAR_HOLD` 0.1 s, then shrinks over `BAR_DRAIN` 0.15 s (owner: 0.5 s felt too long), the same for every hit — and the bar flashes; a 필살기 holds the bar until
  its impact (`hold`). Damage areas work on every monster in range (checked: 파이어 hits all of a cluster for ~16–30% of max HP each). Clear wrap-up, defeat and the
  in-game menu have 지도로 (`toWorld`). The altar view pauses a running battle (sets `modalOpen`).
- World map chapter select (`showWorld`/`chapterInfo` in game.js, `#world` z15 under the modal): `WORLD_MAP` in data.js = painting file
  (null → placeholder gradient + dotted path) and the ten stops as [x%,y%]. Stops show number, stars, lock, the chapter's legacy badge
  and Kyle on the current chapter; cleared segments glow. Developer mode keeps the plain list (`chapterList(true)`).
  Painted: `art/world.webp` (stops measured from its pedestals; cleared segments are not drawn over a painting). On the painting
  (`.wstop.painted`) nothing is drawn but text: number and name in the region's `WORLD_MAP.ink` colour with a dark stroke, black-outlined
  stars (missing ones dark), locked = a lock only, legacy icon beside the pedestal. Sizes are in `cqw` (.wmap is a size container): the
  pedestal top is ~10.5cqw × 4.8cqw and the number (5.6cqw) / lock (3.6cqw) fit inside it.
  Legacy view: with `ALTAR.file` (`art/altar.webp`) a full-screen `altarView` (`#altar` z16) puts each chapter's legacy in its socket
  (`ALTAR.sockets` [x%,y%], `size` 13.2 — measured from the painted gold rings in 1.7.30; medals fill 86% of a ring, names are small
  plain black text under each ring, no plate and no shadow — 1.7.37, owner: the white emboss hurt legibility) and the totals (`D.legacyTotal(id,n)`) on the floor panel; without it the old modal list. Prompts in docs/ART.md.
- 빛나는 ★3 (1.7.23): a ★3 clear while holding no legacy from a LATER chapter (`eraFor(i)`, decided at `startChapter`, never in developer
  mode) is stored in `SHINE_KEY` and shown with `.shine` (1.7.25: SVG crystal-blue faceted stars `SHINE_STAR` with gradient `#sgrad` and a thick black outline (1.7.34: stroke 2.6 under the fill + tight black drop-shadows in `shineGlow`), a turning light cross behind each,
  cyan glow + twinkles — no plate, owner found it messy; plain ★ stays gold) on the clear pages, chapter info, map stops and the map
  header count. Legacies always apply in full when replaying (owner: players want to come back stronger for ★3).
- Legacy icons (1.7.26): painted round medallions `art/legacy/<id>.webp` (256 px, circular alpha, cropped from the owner's 768 px art;
  prompts in docs/LEGACY_ICONS.md). `legacyInfo(id).icon` is an `<img class="licon">` (the emoji stays in `.emoji`/alt), so every
  place that shows a legacy (altar sockets, map badges, offer, clear pages, totals) uses the picture.
- 수호자 카드 (1.7.27): all chapters ★3 → 「아르카의 수호자」, all 빛나는 ★3 → 「빛의 수호자」 (`guardianCheck` after each clear, stored in
  `GUARD_KEY` with date, stars, shine, total kills/time from records and the MVP hero from `HERO_DEALT_KEY` = hero damage summed over
  clears). `art/card_guardian.webp` / `card_light.webp` (owner's art, 2:3); `CARDS[kind].plate` = the empty nameplate as fractions, where only two
  centred lines are written (1.7.28, owner: less text): the title, and the engraved name (`GUARD_KEY.name`, ≤10 chars, `askName`, asked
  once when first earned) or the date when there is no name. Name box (1.9.1, owner: the iPhone keyboard hid it and it was too small): `.gc-ask` is
  fixed to the top of the screen and follows `visualViewport` (offsetTop/height) while open; input 56 px tall, 20 px text, 50 px buttons. Stats stay stored in `GUARD_KEY` but are not printed.
  `#gcard` overlay: beam, falling motes, flip-in, shine sweep, tilt on drag; buttons other card / 이름 / 이미지로 저장 (`saveCard` draws
  the card + text on a canvas → share sheet or download) / 받기·닫기. Shown over the last clear page when earned; the title shows the
  honour (`.gtitle`, light wins) and tapping it reopens the card.
- Resets (1.7.22): the legacy view's 「유산 초기화」 clears only `LEGACY_KEY` (confirm says stars/clears stay and re-clearing a chapter
  offers its legacy again). The world map footer 「⟲ 처음부터 새로 시작」 (two-step confirm) removes clears, shine, records, legacies, guardian cards/name, hero damage, auto save
  and slots (settings stay) and returns to the title, which then offers 「⚔ 모험 시작」.
- No dialogue in play (owner's choice, 1.6.3): chapter start shows a banner; no toast as a battle starts (1.7.56, owner: boss-hint and early-start-bonus toasts covered the gate
  as monsters came out — boss tips live in 게임 방법 › 장별 보스, `b.hint`); `dialogue()` and
  the intro/bossIntro/outro texts in data.js are unused.
- Two bonus kinds, keep them visibly apart: **에테르 축복** (`BLESSINGS`, chosen mid-chapter, this chapter only) and
  **아르카의 유산** (`LEGACIES`, one slot per chapter picked after a clear, permanent and stacking; passed to `createSim` as `legacy` counts).
  The bot (`D.typicalLegacy`) plays each chapter with the legacies an ordinary player would hold, and `diff` is calibrated with them.
- English (1.8.1): every player-facing Korean string in data.js / sim.js / game.js is wrapped in `T('…')` or T`…` (defined in data.js,
  exported as `D.T`); `js/lang-en.js` (loaded before data.js) holds `TD_EN` = Korean text → English (templates keyed with {0},{1}… in
  order) and is active only when `cnation-td-lang-v1` = 'en' (first run: device language not Korean → en). The title's glassy 「한 / EN」
  switch (`langSwitch`, `.langsw`) stores the choice and reloads. Unused dialogue (intro/outro/bossIntro) stays Korean. models.js picks
  monster looks by Korean name, so English names map back through `TD_KO`. After adding or changing any Korean text: wrap it in T,
  add the English to js/lang-en.js and run `node tools/i18n-check.js` (needs `npm i --no-save acorn acorn-walk`; must report 0 / 0 / 0).
  Never name a local variable `T` (1.8.7: bossTick's `T=e.timers` shadowed the translator, so 8장's clone phase threw and froze the game;
  renamed `TM`). After wrapping strings, run every chapter with the bot once (`node tools/bot.js <ch> 2` for 0–9) to catch runtime errors.
  Avoid gluing Korean fragments to numbers ('n장'); use a template so English can reorder. English-only layout tweaks use
  `html[lang=en]` in index.html (HUD battle label, altar names, 명당 bubbles 112 px). In English the title link and `showRevisions` open
  revisions-en.html (via the English entries of those two strings).
- 1.8.4 (owner failed 1장 ★3 three times on 1.8.3 — the boss kept leaking): 1장 boss diff 1.3 → 1.07 (−18%) and the boss escort in
  서장–2장 is ×.4 front/back (was ×.75; 3장+ unchanged). Measured (30 runs): 1장 expert ★3 97% / win 100%, middle ★3 33% (was 10%) / win 77%;
  서장 and 2장 unchanged within noise (expert ★3 83 / 40%, middle 23 / 20%).
- 1.8.5 (owner: 1장 ★3 barely, all potions used and Kyle fell — too hard for newcomers): 1장 · 2장 monster attack −10% (diff atk 2.28 → 2.052,
  1.92 → 1.728) and their bosses' total attack −20% (`BOSSES[].atk` 1.47 → 1.307, 1.42 → 1.262, since boss attack also scales with diff atk).
  A held boss now takes ≈14% of kyle ★3 HP per hit (was ≈21%). Measured (30 runs): 1장 expert ★3 100%, middle win 90% / ★3 37%, life 8.5;
  2장 expert ★3 37%, middle win 97% / ★3 23%. Owner after replaying 1장 on 1.8.5: 「딱 좋아 — 초반 1장에 맞지만 과하게 쉽진 않아」 → keep. 2장 on 1.8.5: 「딱 좋아」 → keep.
- 1.8.6 (owner on 1.8.5: 3장 ★1, life 3, 5 leaks — the swarms of battles 5–7 could not be stopped with ★2–3 heroes; the boss was safe):
  `CHAPTER_DEFS[].ease` = {battleIndex: HP multiplier} for non-boss battles (in buildChapter's tune; boss HP untouched). 3장 ease
  {4:.92,5:.85,6:.78}. Leaks were almost all in battle 7 (expert 84, middle 107 per 30 runs) and 6. Measured (30 runs): expert win 77 → 97%,
  ★3 30 → 47%, life 8.7 (2–12); middle win 33 → 73%, ★3 7 → 23%, life 7.5 (1–12).
- 1.8.8 (owner: heroes can reach ★5 but at the 7·8·FINAL bosses they averaged ★3.4 with ★4 at most — later chapters must pay more and
  monsters must keep up): `GOLD_MUL` (kill gold + battle win bonus) c4 1.1, c5 1.15, c6 1.2, c7 1.25, c8 1.3, final 1.5 and `START_MUL`
  (start gold) c4 1.4, c5 1.6, c6 1.9, c7 2.3, c8 2.6, final 2.9 in data.js (`chapter.goldMul`/`startMul`; env GOLDMUL/STARTMUL to test).
  Then monster HP only (diff[0]; boss HP follows) ×1.18 / 1.25 / 1.3 / 1.4 / 1.28 / 1.45 for 4장 → FINAL. Raising attack as well
  (tried ×1.16–1.33 on both) restored the expert bot but crushed the middle bot (48% → 29% wins), so attack stayed. Expert hero ranks at
  the boss (12 runs): 4.1 / 4.0 / 4.4 / 4.3 / 4.7 / 4.5, top 4.6–5.0; mid-chapter stays ≈3.0 (the bot deploys all six heroes first).
  Survey (docs/survey-1.8.8.txt): expert wins 100/83/93/67/70/70% (was 97/73/97/50/50/60), ★3 43/20/40/7/17/33%; middle wins
  77/50/77/23/33/30% (was 83/53/73/20/17/40), total 48% both. Bot rank tool: RK=1 copy of bot.js logging units at mid and last battle.
- 1.8.9 (owner on 1.8.8: 4장 ★2 「난이도 좋아」 → keep; 5장 「너무 어렵네」 — lost the boss battle with the War Golem at 743/17,424):
  5장 leaks were almost all in the boss battle (expert 110, middle 153 per 30 runs; escorts, the boss itself rarely) and battle 8.
  5장 diff[0] 1.65 → 1.57 (×1.19 of the 1.7.57 value instead of ×1.25) and ease {7:.9}. Measured (30 runs): expert win 83 → 93%, ★3 20 → 40%,
  life 9.1 (4–13); middle win 50 → 73%, ★3 3 → 27%, life 8.1 (2–15) — a little harder than 4장 (expert 100/43%, middle 77%).
  Owner on 1.8.9: 5장 빛나는 ★3 「정말 간발의 차이로, 난이도 좋아」 → keep.
  Owner on 1.8.10: 6장 (1.8.8 values) 빛나는 ★3 「간발의 차이로 성공, 적당히 어렵네… ok」 → keep.
  7장 (1.8.8 values): ★1 then ★2 (life 8, 2 leaks) — 「어렵긴 한데 불가능하지 않아, 몇 번 더 하면 ★3 가능성이 작지만 있어」 → keep.
  8장 ★2 and FINAL ★1 (life 4, 3 leaks) on first tries, then 「전체적으로 난이도는 잘 세팅된 것 같아」 → every chapter's difficulty is
  confirmed as of 1.8.10. Change balance only on a new request from the owner.
  FINAL: 5–6 failed ★3 tries, then shining ★3 by placing Ria well early and ranking her up first — owner: the choice of who takes
  the 명당 and where upgrades go makes a big difference, 「게임 밸런스가 잘 맞춰진 것 같아」. Keep this: late walls are beaten by strategy.
- 무한 모드 (1.9.0, docs/ENDLESS.md = the owner-confirmed design): `D.makeEndless({seed,map})` builds a chapter-like object whose waves are made on
  demand (`ch.battle(i)` → `endlessBattle`), reusing the story builder `makeBattle` (extracted from buildChapter; story chapters must stay
  byte-identical — compare `JSON.stringify(D.CHAPTERS)` before/after any change there). 2 waves = 1 stage: wave 2k−1 = chapter k's middle battle
  (wave 1 = prologue battle 1), wave 2k = chapter k's boss battle; laps after 20 use chapters 5–8 numbers with 2 then 3 bosses (`bosses` = BOSSES
  indices, boss wave entries carry the boss index as `kind`). Knobs in `D.ENDLESS` (env ENDLESS_HP/STAGE/BB/OB/SQ/GAP/BHP/GOLD/LAP): stageHp
  [1,1,1.05,1.2,1.35,1.3,1.1,.95,.95,.95], boss HP ×.5 (shorter boss waves), wave schedule ×.6 (`squeeze`), gaps ×.8, boss budget .45, odd .8,
  start gold 250, prep 10 s, boss leak −3. sim: `createSim({endless,seed})`, `S.battleAt(i)`, phase 'card' with `S.offer` (event `cards`) →
  `S.chooseCard(i)` (event `card`); card kinds join (hero added to `chapter.roster`, first deploy free via `S.hero[id].free`, ★2 via `bonus`),
  gold, potion, life, slot, shield, bless, rank/srank/imprint/rank2 (free `raise`, imprint picked at offer time), legacy (run-only `legacy`
  object; life/command/rankDisc/bounty side effects applied on pick). Score in killEnemy/finishBattle; snapshot adds endless/legacy/roster/slots/
  score/shield/picks. Screen: title button (`endlessOpen()` = FINAL cleared or ?dev; locked grey + 「최종장 클리어 후 열립니다」), `endlessHome`
  (TOP 10, continue / new run with record), `startEndless`, `cardModal`/`cardFace`, `endlessMenu` (give up and record), `endlessResult`.
  Keys: ENDLESS_KEY `cnation-td-endless-v1` (auto save each wave start), `cnation-td-endless-top-v1` (TOP 10), `cnation-td-endless-name-v1`.
  Bot: `node tools/endless.js [runs] [-v]` (BOT=고수|중수, MAP=…); report waves (mean, min–max), time, first-lap clears, score.
  1.9.0 measured (60 runs, docs/survey-endless-1.9.0.txt): expert wave 18.9 (11–25), first lap (FINAL boss beaten) 42%, ~25 min of battle at ×1
  (~12 min at ×2); middle 13.5 (3–25), 13%. Owner's target: expert ~20 min · lap 1 reached, beaten about half the time.
- 무한 모드 gold (1.9.2, owner played to wave 26: 「난이도 적당, 재미있음」 but 15,050 gold unspent, all ★5 by ~wave 13; owner's choice: prices, not
  smaller rewards — cheap early ranks, steeply dearer later, so one or two heroes are still below ★5 around wave 25): `ENDLESS.rankMul`
  [.7,.8,2,3] (★2…★5) and `r5Step` .45 (each hero already at ★5 → next hero ★5 ×1.45), hero rank cards stop at `cardCap` ★4, stageHp
  [1,1,1.05,1.15,1.25,1.1,.95,.85,.85,.85] (was …1.2,1.35,1.3,1.1,.95…) to keep difficulty. Reward knobs (goldK/goldFrom/goldTo/goldMin/goldLap/
  cardGold) exist at 1 (a 40% late cut was tried). `TABLE=1 node tools/endless.js` prints per wave (runs reaching MINW=20): gold left, hero
  mean/max/min ★, heroes below ★5. Measured (60 runs, docs/survey-endless-1.9.2.txt): expert 18.8 waves, lap 1 40%, ~1 hero below ★5 at
  waves 24–26 (saved gold 2–4k toward it); middle 11.7. Price-only ×2/×3/×4 from ★3 without HP changes walled the bots at wave 12 (War Golem).
- Withdraw (1.9.3–1.9.4, owner: moving a hero should be quicker, gold loss is fine — the real cost is the rank reset; endless difficulty as of 1.9.2 is
  confirmed — keep it): withdrawn outside the `battle` phase (prep / card / bless) → no wait; in battle `WITHDRAW_CD` 3 s (1.9.3 8, before 20; Nero's
  own `cooldown` 8 scales to 1), story and endless alike; going down stays `DOWN_CD` 30. The bots rarely withdraw, so balance is unchanged.
- 무한 모드 battlefields (1.9.5, owner): endless is open from the start; the title button opens `endlessHome` = battlefield cards (`.emaps`/`.emap`,
  painted map art) → `endlessMapView(map)` (that map's TOP 5, continue / new run / 출발; one run at a time — starting elsewhere confirms ending the
  current run with a record). Base maps `ENDLESS.maps` (city, ruins, core) are always open; `ENDLESS.secret` (endless-only battlefields, none yet)
  open when the story FINAL is cleared (1.9.20: one per chapter instead, `mapOpen`; or ?dev) and show a locked card until then. TOP 5 per map in `cnation-td-endless-top-v2`
  = {map:[records]}, migrated once from the 1.9.0 list `cnation-td-endless-top-v1`.
- Secret battlefields (1.9.6, docs/ENDLESS-MAPS.md = layouts, painting prompts, how to add one): first three `starsea` (우주), `abyss` (해저),
  `desk` (거인의 책상) are in `MAPS` + `SCENES.space/sea/desk` with guides in art/guides; each goes into `ENDLESS.secret` only when its painting
  is in. Owner: the road from gate to crystal must be long (≥35 tiles, whole 9×14 field) — short roads make mid/late waves dull. The other
  eight (owner: paint them all now) are laid out too: `frost` 설원, `inferno` 지옥 (spiral, crystal in the middle), `skyisle` 하늘섬, `clock` 시계탑
  (road crosses itself), `mushroom` 버섯숲 (gate on the left edge), `dragon` 용의 무덤, `ghostship` 유령선 (crystal mid-deck, sea columns), `dune` 사막,
  with `SCENES.snow/hell/sky/clock/shroom/bone/ghost/dune`, guides and prompts. Draft expert-bot waves (10 runs; base maps 18.7, lap 1 ~45%):
  frost 21.8 · inferno 15.2 · skyisle 23.0 · clock 24.4 · mushroom 24.4 · dragon 19.0 · ghostship 23.6 · dune 21.2 — tune each with a
  per-map monster HP factor at release (never by moving the road: the paintings follow the layout). `renderGuide` takes a map id for endless-only maps.
  New-battlefield feel (owner, 1.9.6): `ENDLESS_INFO` {blurb, added} per battlefield; unseen open secret maps wear NEW (title button, card),
  a one-time 「새 전장 도착!」 window (`endlessNews`), secret maps sorted newest first; 정복 메달 per battlefield = best wave ≥ 10/20/30
  (`ENDLESS_MEDALS`, MEDAL key {map:wave}, set in `endlessAdd`). Keys: endless-seen-v1, endless-news-v1, endless-medal-v1.
- 1.9.7: starsea · abyss · desk released (owner's paintings; abyss's crystal was painted ~1.7 tiles below the road end, so the clam was moved up
  in the image and fitted with `fit-art.py --fit-from=<original>`, a new option that takes the frame from another copy of the painting).
  Per-map monster HP `ENDLESS_INFO[id].hp` (env ENDLESS_MAPHP) ×1.1 for all three: expert 17.6–18.4 waves vs city 17.9 (20 runs).
  `docs/BATTLEFIELDS.md` = every map's use, roads, gates, crystal, pedestals, terrain, painting, endless info and tile map — regenerate with
  `node tools/map-sheet.js > docs/BATTLEFIELDS.md` after any MAPS / MAP_ART / ENDLESS change (owner: keep all battlefield details in one place).
- Secret battlefield rollout (owner, after 1.9.7): only starsea · abyss · desk are released. The other eight get their paintings now and are
  released one at a time later. Staging a painting = fit-art `--apply` (art/<id>.webp + MAP_ART) WITHOUT adding the id to `ENDLESS.secret`,
  so the map stays hidden. When the first staged painting goes in, make `preloadArt` skip MAP_ART maps that are in no chapter,
  ENDLESS.maps or ENDLESS.secret, so players do not download hidden paintings. Releasing one = add it to `ENDLESS.secret` with
  `ENDLESS_INFO[id].added` = that version, then fit its `hp` with the bot against city, run map-sheet, and do the usual release.
- Staged paintings live in `art/pending/<id>.png` (original, not shipped by the game) until release. skyisle is painted (owner's 2nd try); its
  `highAt` was moved to match the painting ((2,2)→(2,1), (6,2)→(6,3)); install it with the whole image as the frame (rect [0,0,1,1]).
- dune pedestal (owner: one stood right beside the gate): `highAt` (1,2) → (5,2) beside the upper oasis; guide and plans re-made. plan-guide.py now draws
  the road leaving the field in the direction the path enters (side gates: dune, mushroom), not always upward.
- `docs/SECRET-LAYOUTS.md` (owner: keep road/pedestal positions written down): every unreleased secret map's road segments, gate, crystal,
  water/slow cells and pedestals as cells and image % of the guide frame, plus an English position block for prompts. Regenerate with
  `python3 tools/layout-text.py --pending > docs/SECRET-LAYOUTS.md` after moving anything (after make-guides).
- All eight remaining secret maps are STAGED (owner sent the paintings; release one at a time on request): art/<id>.webp + MAP_ART installed
  (frost/inferno auto frame, the rest `fit-art.py --full` = whole image), originals in art/pending, pedestals moved to the paintings
  (dragon (2,11)→(2,13), mushroom (8,9)→(8,8), skyisle earlier), `ENDLESS_INFO[id].hp` tuned with the expert bot against city (17.9–18.4
  waves): frost 1.16, inferno .97, skyisle 1.2, clock 1.34, mushroom 1.29, dragon .96, ghostship 1.3, dune 1.07 (±1.5 waves noise).
  `preloadArt` skips paintings of maps in no chapter / ENDLESS.maps / ENDLESS.secret. RELEASE = `python3 tools/release-secret.py <id>…`
  (secret list, `added`, version bump everywhere, both revisions files, fonts, BATTLEFIELDS.md, SECRET-LAYOUTS.md, i18n check), then a
  CLAUDE.md line, commit, merge. `window.TD.startEndless(null,id)` starts a run on any map for browser checks (?dev).
- 1.9.15 (owner): frost · inferno · skyisle released (ENDLESS.secret, added '1.9.15'); clock, mushroom, dragon, ghostship, dune stay staged. Expert bot 3 runs each: 17.7 / 18.3 / 19.0 waves. release-secret.py needs `pip install fonttools brotli` (subset-fonts) in a new container.
- 1.9.16 (owner died twice at frost wave 8): `ENDLESS_INFO[id].ease` = {wave: mult} scales monster HP and boss HP of that wave in lap 1 (endlessBattle). frost {8:.8} (env ENDLESS_EZ): wave 8 = 타락한 수호목 — the snowdrifts keep the boss in range longer, so summons and spores pile up. Middle bot (40 runs) deaths at wave 8: 4 → 1, waves 11.8 → 13.4; expert 17.6 → 18.0.
- 1.9.17 (owner: open all the rest, bot-test and tune): clock · mushroom · dragon · ghostship · dune released — every secret map is now out. Middle bot (30 runs) died at wave 8 far more often on long roads (clock/dune/ghostship 8, mushroom 6, city 2), so `ease` {8:.8} on clock/mushroom/dune and {8:.7} on ghostship; then hp mushroom 1.29 → 1.34, ghostship 1.3 → 1.36. Final (30 runs) expert / middle waves: city 17.3 / 10.2, clock 17.7 / 11.7, mushroom 17.9 / 10.6, dragon 18.5 / 12.0, ghostship 18.6 / 11.2, dune 18.1 / 13.6; middle deaths at wave 8 now 1–3 per map.
- 1.9.18 (owner: dragon wave 20 had absurdly many monsters, lost there): wave 20 = 아르카 코어 (final boss, slow .7, summons 2+phase every 9 s while alive), so the longer it lives the more monsters pile up. Measured with an instrumented endless bot (expert, runs reaching wave 20): city lost 5/14, max alive 22.8; dragon lost 12/20, max alive 24.8; ruins 8/25; starsea 14/20, max alive 32 (not changed — owner did not ask). dragon `ease` {20:.8} → lost 7/20, max alive 20.9, boss alive 40 → 34 s; expert waves 18.5 → 19.0.
- 1.9.19 (owner: a very strong player who usually ends at waves 24–26; dying at 20 means the map needs easing; tune from the owner's best waves on the battlefield list — city 26, ruins 24, core 26, clock 24, mushroom 16, dragon 20 (fixed in 1.9.18), frost 26, inferno 16, skyisle 26, starsea 26, abyss 22, desk 26, ghostship/dune none): instrumented bot, expert, wave-20 loss among runs reaching it: city 47%, core 42, desk 52, abyss 48, frost 54, starsea 63, inferno 63, dune 69, ruins 29, skyisle 29, clock 18, mushroom 26, ghostship 35, dragon 32. Maps where the owner reached 24–26 are left alone (owner data wins over the bot); eased: inferno {16:.85,20:.8}, mushroom {8:.8,16:.85} (wave 16 = 검은 대공, flies 7 s out of melee reach), dune {8:.8,20:.78}. Bot after: inferno wave-16 deaths 9/51 → 1/51, wave 20 63% → 14%, waves 19.6 → 20.7; mushroom wave 16 10/46 → 0, waves 18.0 → 19.0, wave 20 36%; dune wave 20 26%. Per-wave hazard from `tools/endless.js` 「끝난 웨이브」 (deaths at w ÷ runs alive at w); city's wave 16 hazard is 44% for the bot, so wave 16 is a wall everywhere.
- Owner (after 1.9.19): the random 명당 draw affects how far an endless run goes a lot, and that is good — keep 명당 as a luck element; when weighing the owner's best waves per battlefield, remember one run also reflects the draw.
- 1.9.20 (owner: 3 open battlefields before the story ends felt too few): secret battlefields unlock one per story chapter on its first clear — `ENDLESS.unlock` (data.js) frost c1, skyisle c2, mushroom c3, dune c4, clock c5, ghostship c6, abyss c7, desk c8, starsea/inferno/dragon final (14 in all). game.js: `mapOpen(id)` (?dev opens all), `secretOrder` (unlock order), `unlockName`, `unlockedBy(chapterId)`; the battlefield screen shows `.eunl` 「전장 n / 14」 + how unlocking works, locked cards 「스토리 n장 클리어 시 열림」; the last clear page names newly opened battlefields (`openLine`, first clear only). A new secret map needs an `ENDLESS.unlock` entry (missing = final).
- Self-crossing roads (clock): monsters follow `e.dist` along the waypoints, so crossings never confuse their route. Each road tile keeps
  `pd[p]` (first pass, used by screen/bot placement) and `pds[p]` = every distance at which path p passes it; melee holding (`inZone`),
  암습 (`behind`, nearest pass) and `roadGap` use `pds`, so a melee hero on clock's crossing (4,3) holds monsters on both passes (before
  only the first). No other map has a tile a path visits twice; bot results on other maps are identical.
- Flat layout plans (after 1.9.7, owner: GPT kept misreading skyisle's road from the 3D guide): `python3 tools/plan-guide.py <id>…` writes
  `art/guides/<id>-plan.png` (colour-coded, same frame/cells as the guide — attach this to the image tool) and `<id>-plan-key.png` (with
  path arrows ①②… and row/column numbers, for reading). docs/ENDLESS-MAPS.md has the section and, for skyisle, a strict prompt that pins
  every lane, gap, bridge and pedestal by image % (and an inpainting prompt for the lower half).
- 1.9.8 (owner): ally HP bars in a crowd — `drawOverlay` works out ally bars first (`allyBars`) and draws them LAST in `drawAllyBars` (over effects and numbers): 7 px, black frame + thin white
  edge, shown in battle from 50% HP down (blinking frame still at ≤30%). Endless 명당 every `ENDLESS.vantageEvery` 10 waves (was 20): `pickVantage`
  sets `S.relocate` (kept in the snapshot); the prep clock stops until 「전투 시작」 (`startBattle` clears it). While relocating `S.move(id,c,r)`
  (`canMove`, placement rules = `placeErr`, split out of canDeploy) moves any character for free keeping rank/imprint/필살기 charge, swapping when
  the tile holds another character that fits the mover's tile. Screen: `relocIntro` (banner 「✦ 새 명당!」 + spotlight intro), `#relocBar`
  「⏸ 시간 정지」 in the strip, tap a character → `startMove` (tiles highlighted, swap tiles purple). The endless bot moves its best hero onto each new
  spot (`relocate` in tools/endless.js; NOMOVE=1 turns it off): expert 19.8 waves vs 17.9 without moving (20 runs, within noise), middle 12.3.
- 1.9.13 (owner): heroes are always drawn on top of monsters (`renderField`: ally toon meshes on layer 1; scene drawn without them,
  depth cleared, allies drawn again; lights and the sun's shadow camera see every layer). Field ally bars are always shown in battle at any
  HP, always blue `ALLY_BAR_COLOR` #4fc3ff (monsters red), danger (≤30%) = white blinking frame; ★ stays above the bar (owner: rank must read
  at a glance). Unit panel buttons are two lines (`b2(name,number)`: small name over a 14 px number; 34 px one-line while choosing the ★3
  imprint) and the skill list has its own 「기술: …」 line.
- 1.9.14 (owner's order of importance on the field: 1 hero HP, 2 monster element — which 필살기 to use, 3 monster HP — is it worth one;
  owner rejected rules that depend on "overlapping", too vague): the 1.9.8 dimming (`nearAlly`) is gone. Draw order = monster HP bars, then
  every monster element badge (`badges`, so no bar covers one), then ally bars and ★ last (`drawAllyBars`).
- 1.9.12 (owner: moving the 명당 mid-run broke focus): endless 명당 is drawn once and kept for the whole run, like a story chapter. The
  1.9.8 relocation (`vantageEvery`, `S.relocate`, `S.move`/`canMove`/`endRelocate`, `relocIntro`, `#relocBar`, `startMove`, the bot's
  `relocate`) was removed; `placeErr` (split out of canDeploy) stays.
- 1.9.9 (owner chose style 「C」 from mock-ups of 5 styles): ally bars are a 6 px gold-framed capsule (`rgba(242,207,114,.85)` 1.2 px,
  orange blinking frame at ≤30%) with dark marks at 25/50/75% of that ally's own max HP. Length = width of 「★★★★★」 (10 px font, ≈50 px) ×
  (1 − `ALLY_BAR_K` .3 × (1 − maxHp ÷ `ALLY_BAR_REF` 300)), capped at full: bran ★5 100%, kyle ★5 92%, kyle ★1 81%, ria ★1 77%.
- 1.9.10 (owner, from mock-ups): hero cards carry HP — `.hb` square bar across the whole card (7 px, gold lines top/bottom, marks at 25%),
  `.card.lowhp` blinks orange at ≤30% in battle; the old 필살기 charge bar `.ub` is gone (the 「N초」 text and ready glow stay). updateHud's key
  includes each unit's HP in 2% steps so the dock refreshes. Dock rows `.row.heroes` / `.row.soldiers` share the same 126 px as 61:49
  (1.9.11, owner: soldiers had become too small at 64:46; was 55:55) so the battlefield keeps its size; the name strip has no background (text shadow), the bottom label is 13 px. The field
  bar is now only a danger mark: 4 px square, thin black frame, 25% marks, thin orange blink at ≤30%, shown in battle only at ≤50% HP
  (always while preparing or selected); length rule of 1.9.9 kept.
- 1.8.0 = the official release (owner, after replaying FINAL on 1.7.58: battles 1–9 hard but fair, the last battle beatable about 1–2 times in 10 → keep). The FINAL BALANCE PASS is finished; the owner shares the link with friends.
- Developer mode: since 1.7.57 (end of the FINAL BALANCE PASS) hidden from the title; it shows only with `?dev` in the URL — start any chapter, instant win and +500 gold from the in-game menu.
- Final balance (1.7.57, from docs/PLAYTEST-FINAL.md + docs/survey-1.7.57.txt): `FINAL_HP` .44 (last battle −20%), FINAL boss diff −10% more; boss HP −20% 서장, −10% 2–3장, −5% 1장 (1.7.58, owner: −10% made 1장 expert ★3 90% vs 67% when the owner called it 딱 좋음; −5% measured 73%) (offsets the 1.7.53 escort the owner had not met); 4–8장 unchanged. Clear page 결산 shows 「🛡 든든한 방패」 (`tankLine`: top 2 melee heroes by `S.stats.taken`, with `S.stats.held` engagements).

## Checking a change
Serve the folder (`python3 -m http.server`) and drive it with Playwright at a phone viewport (390×780); `window.TD.sim` exposes the simulation.
The battlefield must fill the phone width with no scrolling in portrait.
