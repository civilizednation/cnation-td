// Battlefield reference sheet: node tools/map-sheet.js > docs/BATTLEFIELDS.md
// Every map in js/data.js (story chapters, endless base maps, secret battlefields): use, size, roads, gates, crystal, pedestals,
// special ground, painting, endless info, and a tile map. Regenerate after any change to MAPS / MAP_ART / ENDLESS.
const D=require('../js/data.js');global.TDData=D;const sim=require('../js/sim.js');const fs=require('fs');
const THEME={prologue:'봄 들판의 시골 마을',fort:'해안가 절벽 요새 · 모래사장',river:'눈 덮인 산길 · 얼어붙은 강',forest:'깊은 원시림',city:'단풍 든 가을 왕도',
 plain:'사막 오아시스',ruins:'폭포가 있는 정글 유적',tower:'화산 지대의 검은 첨탑',capital:'비 내리는 황혼의 제국 수도',core:'지하 수정 동굴 · 아르카 코어',
 starsea:'우주 — 별바다에 떠 있는 무너진 천문대 회랑',abyss:'해저 — 바다 밑에 가라앉은 고대 신전',desk:'잠든 거인 마법사의 책상 위',frost:'오로라 아래 북쪽 끝 설원',
 inferno:'지옥문 너머 용암 동굴',skyisle:'구름바다 위 풀빛 하늘섬 셋',clock:'시간이 멈춘 시계탑 기계실',mushroom:'끝없는 밤의 반딧불 버섯숲',
 dragon:'태고의 용이 잠든 무덤 골짜기',ghostship:'초록 안개 밤바다의 유령 해적선 갑판',dune:'오아시스와 사암 유적의 황금 사막'};
const SLOWNAME={starsea:'중력장',abyss:'다시마 숲',desk:'흘린 꿀',frost:'눈더미',inferno:'유황 늪',skyisle:'낮은 구름',clock:'기름 웅덩이',mushroom:'포자 늪',dragon:'뼛가루',ghostship:'썩은 판자',dune:'흐르는 모래'};
const WATERNAME={starsea:'블랙홀 · 공허',abyss:'해구',desk:'잉크 웅덩이',frost:'얼어붙은 연못',inferno:'용암 웅덩이',skyisle:'하늘 틈',clock:'톱니 구덩이',mushroom:'빛나는 연못',dragon:'타르 웅덩이',ghostship:'바다',dune:'오아시스'};
const BOT={city:'17.9 · 8/20',starsea:'×1.1에서 17.7 · 3/20',abyss:'×1.1에서 17.6 · 5/20',desk:'×1.1에서 18.4 · 6/20',frost:'21.8 · 6/10 (초안, 배율 없음)',inferno:'15.2 · 1/10 (초안)',
 skyisle:'23.0 · 8/10 (초안)',clock:'24.4 · 10/10 (초안)',mushroom:'24.4 · 10/10 (초안)',dragon:'19.0 · 2/10 (초안)',ghostship:'23.6 · 9/10 (초안)',dune:'21.2 · 6/10 (초안)'};
const ch={grass:'.',road:'=',high:'H',forest:'f',water:'~',rock:'r',cliff:'C',prop:'P',swamp:'s',sand:'s',bridge:'b'};
const story=D.CHAPTERS.map((c,i)=>[c.map,c]),storyIds=new Set(story.map(s=>s[0]));
const secret=Object.keys(D.MAPS).filter(id=>!storyIds.has(id));
const E=D.ENDLESS,I=D.ENDLESS_INFO||{};
const pos=p=>Array.isArray(p)?`(${p[0]},${p[1]})`:`(${p.x},${p.y})`;
function block(id){const spec=D.MAPS[id],S=sim.createSim({endless:{seed:1,map:id},seed:1}),m=S.map,c=story.find(s=>s[0]===id),art=D.MAP_ART[id],info=I[id]||{};
 const use=[];if(c)use.push(`스토리 ${c[1].label} ${c[1].name}`);if(E.maps.includes(id))use.push('무한 모드 기본 전장');if(E.secret.includes(id))use.push(`무한 모드 시크릿 전장 (${info.added||''} 출시)`);
 if(!use.length)use.push('무한 모드 시크릿 전장 — 그림 대기 중(아직 게임에 없음)');
 const name=c?c[1].place:T(spec.name),cnt=k=>m.tiles.filter(t=>t.terrain===k).length;
 const crystal=m.paths[0].wp.at(-1),cr=[Math.max(0,Math.min(m.w-1,crystal[0])),Math.max(0,Math.min(m.h-1,crystal[1]))];
 const L=[];L.push(`### ${name} — \`${id}\``,'',`| 항목 | 내용 |`,`|---|---|`,
  `| 쓰임 | ${use.join(' · ')} |`,`| 테마(그림) | ${THEME[id]||'-'} |`,`| 크기 | ${m.w}×${m.h}칸 · scene \`${spec.scene}\` · seed ${spec.seed} |`,
  `| 길 | ${m.paths.map((p,i)=>`길${i+1} ${p.total}칸: ${p.wp.map(pos).join('→')}`).join('<br>')} |`,
  `| 문 | ${m.gates.map(pos).join(' · ')} |`,`| 수정 | ${pos(cr)} |`,
  `| 원거리 발판 | ${m.tiles.filter(t=>t.terrain==='high').length}개: ${m.tiles.filter(t=>t.terrain==='high').map(t=>pos([t.c,t.r])).join(' ')} |`,
  `| 특수 지형 | 물 ${cnt('water')}칸${WATERNAME[id]?` (${WATERNAME[id]})`:''} · 다리 ${cnt('bridge')} · 감속 길 ${cnt('swamp')+cnt('sand')}칸${SLOWNAME[id]?` (${SLOWNAME[id]})`:''} · 바위/절벽/구조물 ${cnt('rock')+cnt('cliff')+cnt('prop')} |`,
  `| 그림 | ${art?`\`${art.file}\` · rect [${art.rect.join(', ')}]`:'없음 (밑그림 `art/guides/'+id+'.png`)'} |`);
 if(info.blurb)L.push(`| 소개 문구 | ${T(info.blurb)} |`);
 if(E.maps.includes(id)||!c)L.push(`| 무한 체력 배율 | ×${info.hp||1} |`,`| 고수 봇 (웨이브 · 첫 바퀴) | ${BOT[id]||'-'} |`);
 L.push('','```');for(let y=0;y<m.h;y++){let l='';for(let x=0;x<m.w;x++)l+=ch[m.tile(x,y).terrain]||'?';L.push(String(y).padStart(2)+' '+l);}L.push('```','');return L.join('\n');}
const T=D.T;
const out=[`# 전장 정리 (자동 생성: \`node tools/map-sheet.js > docs/BATTLEFIELDS.md\`)`,'',
'모든 전장의 배치와 상태를 한곳에 모은 문서. 좌표는 (열, 행), 왼쪽 위가 (0,0). 길 좌표의 -1 / 9 / 14는 전장 밖(문 너머 · 수정 너머).',
'',
'- 그림 프롬프트: 스토리 전장 → `docs/ART.md` · 시크릿 전장 → `docs/ENDLESS-MAPS.md` · 밑그림 `art/guides/<id>.png` · 칸 확인 `art/check/<id>.png`',
'- 무한 모드 규칙 · 메달 · NEW 표시 → `docs/ENDLESS.md`, `docs/ENDLESS-MAPS.md`',
'- 타일 기호: `=` 길 · `H` 원거리 발판 · `s` 감속 길(늪/모래) · `b` 다리 · `~` 물(설 수 없음) · `C` 절벽 · `r` 바위 · `P` 구조물 · `f` 수풀 · `.` 평지','',
'## 한눈에 보기','','| 전장 | id | 쓰임 | 길 길이 | 문 | 발판 | 그림 |','|---|---|---|---|---|---|---|'];
for(const id of [...story.map(s=>s[0]),...secret]){const c=story.find(s=>s[0]===id),S=sim.createSim({endless:{seed:1,map:id},seed:1});
 out.push(`| ${c?c[1].place:T(D.MAPS[id].name)} | \`${id}\` | ${c?c[1].label+(E.maps.includes(id)?' · 무한 기본':''):E.secret.includes(id)?'시크릿 (출시)':'시크릿 (그림 대기)'} | ${S.map.paths.map(p=>p.total).join(' / ')} | ${S.map.gates.length} | ${S.map.tiles.filter(t=>t.terrain==='high').length} | ${D.MAP_ART[id]?'✔':'—'} |`);}
out.push('','## 스토리 전장 (무한 모드 기본 전장 포함)','');for(const [id] of story)out.push(block(id));
out.push('## 무한 모드 시크릿 전장','');for(const id of secret)out.push(block(id));
process.stdout.write(out.join('\n')+'\n');
