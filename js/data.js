// cnation TD data tables. Numbers come from cnation TACTICS (HEROES / SKILLS / MONSTERS / BOSS_PROFILES) wherever one exists.
// Loaded as a plain script in the browser (window.TDData) and with require() by the balance bot.
(function(root){
// Language (1.8.1): every player-facing Korean string goes through T. With js/lang-en.js active, root.TD_EN maps the Korean
// text (templates keyed with {0},{1}… for their values) to English; otherwise T returns the Korean as written.
function T(s,...v){const E=root.TD_EN;if(Array.isArray(s)&&s.raw){if(E){let k=s[0];for(let i=1;i<s.length;i++)k+='{'+(i-1)+'}'+s[i];const t=E[k];
 if(t!==undefined)return t.replace(/\{(\d+)\}/g,(m,n)=>v[n]);}let o=s[0];for(let i=1;i<s.length;i++)o+=v[i-1]+s[i];return o;}return E&&E[s]!==undefined?E[s]:s;}
function seeded(seed){return ()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};}

// ── Skills ──────────────────────────────────────────────────────────────────────────────────────────
// type: physical | magic | heal | cleanse | taunt | fortress. range 0 = the unit's own range. area = blast radius in tiles.
// cd = seconds between automatic casts (TACTICS MP cost → about 2.5 + mp × 0.4). ult:true = the hero's 필살기, cast by the player (every hero has one from ★1, about every 20 s).
const SKILLS={
 // 카일
 flame:{name:T('화염검'),type:'physical',power:1.3,element:'fire',status:'burn',chance:.6,cd:5.3,fx:'slash'},
 flame2:{name:T('화염검·열화'),type:'physical',power:1.6,element:'fire',status:'burn',chance:1,cd:5.3,fx:'slash'},
 break:{name:T('갑옷 가르기'),type:'physical',power:1.4,status:'defdown',chance:1,cd:6.1,fx:'slash'},
 iceblade:{name:T('얼음 베기'),type:'physical',power:1.35,element:'water',status:'slow',chance:1,cd:5.7,fx:'slash'},
 stormblade:{name:T('폭풍 베기'),type:'physical',power:1.45,area:1.2,element:'wind',knockback:.9,cd:7.3,fx:'slash'},
 arcaslash:{name:T('아르카 참격'),type:'physical',power:8,area:2.6,self:true,element:'light',cd:38,ult:true,fx:'nova'},
 // 리아
 fire:{name:T('파이어'),type:'magic',power:1.25,area:1.1,element:'fire',status:'burn',chance:.3,cd:5.7,fx:'blast'},
 ice:{name:T('프로스트'),type:'magic',power:1.15,area:1.1,element:'ice',status:'freeze',chance:.45,cd:6.5,fx:'blast'},
 ice2:{name:T('프로스트·빙옥'),type:'magic',power:1.25,area:1.5,element:'ice',status:'freeze',chance:.8,cd:6.5,fx:'blast'},
 storm:{name:T('파이어 스톰'),type:'magic',power:1.35,area:1.9,element:'fire',status:'burn',chance:.5,cd:12,fx:'blast'},
 whirlwind:{name:T('회오리 폭풍'),type:'magic',power:1.2,area:1.9,element:'wind',status:'slow',chance:1,cd:11,fx:'blast'},
 thunder:{name:T('썬더'),type:'magic',power:1.6,range:3.5,element:'thunder',status:'stun',chance:.4,cd:7.7,fx:'bolt'},
 meteor:{name:T('메테오'),type:'magic',power:7.2,area:1.9,element:'fire',status:'burn',chance:1,cd:45,ult:true,aim:true,fx:'meteor'},
 // 브란
 bash:{name:T('실드 배시'),type:'physical',power:1.1,status:'stun',chance:.6,cd:4.9,fx:'slash'},
 taunt:{name:T('도발'),type:'taunt',area:1.9,self:true,hold:1.8,cd:7.5,fx:'nova'},
 icebash:{name:T('빙벽 강타'),type:'physical',power:1.3,element:'water',status:'slow',chance:1,cd:6.1,fx:'slash'},
 quake:{name:T('대지 충격'),type:'physical',power:1.4,area:1.4,self:true,status:'stun',chance:.3,cd:8.9,fx:'nova'},
 fortress:{name:T('철벽의 성채'),type:'fortress',dur:8,area:1.9,self:true,cd:48,ult:true,fx:'nova',element:'light'},
 // 세라
 pierce:{name:T('관통 사격'),type:'physical',power:1.4,ignore:.5,cd:5.3,fx:'bolt'},
 poison:{name:T('독화살'),type:'physical',power:1.1,status:'poison',chance:1,cd:5.7,fx:'shot'},
 flamearrow:{name:T('화염 화살'),type:'physical',power:1.3,element:'fire',status:'burn',chance:.75,cd:4.9,fx:'shot'},
 icearrow:{name:T('얼음 화살'),type:'physical',power:1.25,element:'water',status:'slow',chance:1,cd:4.9,fx:'shot'},
 galearrow:{name:T('질풍 화살'),type:'physical',power:1.3,range:5.5,element:'wind',cd:6.5,fx:'shot'},
 volley:{name:T('화살비'),type:'physical',power:1.1,area:1.4,cd:8.1,fx:'blast'},
 hawk:{name:T('매의 심판'),type:'physical',power:19,range:7,ignore:.7,pick:'strong',cd:32,ult:true,fx:'bolt'},
 // 루나
 heal:{name:T('힐'),type:'heal',power:1.6,cd:4.6,element:'light',fx:'heal'},
 purify:{name:T('정화'),type:'cleanse',cd:5,element:'light',fx:'heal'},
 holy:{name:T('홀리'),type:'magic',power:1.5,area:1.2,element:'light',cd:8.1,fx:'blast'},
 waterwave:{name:T('정화의 물결'),type:'magic',power:1.2,area:1.3,element:'water',status:'slow',chance:.5,cd:7.3,fx:'blast'},
 miracle:{name:T('생명의 기적'),type:'heal',power:2.1,all:true,cleanse:true,cd:48,ult:true,element:'light',fx:'nova'},
 mend:{name:T('응급 치료'),type:'heal',power:1.1,cd:6,element:'light',fx:'heal'},
 // 네로
 backstab:{name:T('그림자 찌르기'),type:'physical',power:1.5,ignore:.3,cd:5.3,fx:'slash'},
 sleep:{name:T('수면 단검'),type:'physical',power:1,range:2,status:'sleep',chance:.7,cd:6.1,fx:'shot'},
 firecurse:{name:T('화염 저주'),type:'physical',power:1.25,range:3,element:'fire',status:'burn',chance:1,cd:6.5,fx:'shot'},
 iceprison:{name:T('얼음 감옥'),type:'physical',power:1.15,range:3,element:'water',status:'stun',chance:1,cd:7.3,fx:'shot'},
 silence:{name:T('침묵의 표식'),type:'physical',power:1.25,range:3,element:'dark',status:'silence',chance:1,cd:6.5,fx:'shot'},
 eclipse:{name:T('월식'),type:'physical',power:9.6,area:2,self:true,element:'dark',status:'poison',chance:1,cd:40,ult:true,fx:'nova'}
};

// ── Deployable characters ───────────────────────────────────────────────────────────────────────────
// ranks[n] = what rank n+1 adds. choice = the ★3 engraving (one of three). props are merged into the unit.
const UNITS={
 kyle:{name:T('카일'),job:T('검사'),kind:'hero',ult:'arcaslash',melee:true,block:2,cost:100,maxRank:5,
  hp:108,atk:25,def:16,mag:10,res:12,spd:12,crit:.10,range:1,model:{heroId:'kyle',hair:0x855537},
  ranks:[{skills:['flame']},{skills:['break']},
   {choice:{fire:{label:T('🔥 불'),swap:['flame','flame2'],desc:T('화염검이 반드시 화상을 입히고 더 강해집니다.')},
            water:{label:T('💧 물'),skills:['iceblade'],desc:T('얼음 베기: 맞은 적이 느려집니다.')},
            wind:{label:T('🪽 바람'),skills:['stormblade'],desc:T('폭풍 베기: 주변 적을 함께 베고 밀어냅니다.')}}},
   {aura:{stat:'atk',mult:1.25,radius:2},desc:T('용기의 맹세: 주변 2칸 아군 공격 +25%')},
   {ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('적을 붙잡아 늦추는 근접 검사. 화상과 방어 깎기로 화력을 끌어올립니다.')},
 ria:{name:T('리아'),job:T('마도사'),kind:'hero',ult:'meteor',melee:false,block:0,cost:140,maxRank:5,magic:true,
  hp:74,atk:10,def:8,mag:30,res:22,spd:11,crit:.10,range:2.5,model:{heroId:'ria',hair:0xe4e4ee},
  ranks:[{skills:['fire']},{skills:['ice']},
   {choice:{fire:{label:T('🔥 불'),skills:['storm'],desc:T('파이어 스톰: 넓은 범위를 불태웁니다.')},
            water:{label:T('💧 물'),swap:['ice','ice2'],desc:T('프로스트가 더 넓어지고 더 자주 얼립니다.')},
            wind:{label:T('🪽 바람'),skills:['whirlwind'],desc:T('회오리 폭풍: 넓은 범위를 느리게 만듭니다.')}}},
   {skills:['thunder']},{ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('넓은 범위를 공격하는 마도사. 무리 지은 적과 물리에 강한 적에게 좋습니다.')},
 bran:{name:T('브란'),job:T('전사'),kind:'hero',ult:'fortress',melee:true,block:3,cost:120,maxRank:5,
  hp:150,atk:24,def:26,mag:9,res:15,spd:8,crit:.10,range:1,model:{heroId:'bran',hair:0x66492e},
  ranks:[{skills:['bash']},{skills:['taunt']},
   {choice:{fire:{label:T('🔥 불'),props:{counter:.6},desc:T('화염 방패: 자신을 때린 적에게 화염 반격.')},
            water:{label:T('💧 물'),skills:['icebash'],desc:T('빙벽 강타: 맞은 적이 느려집니다.')},
            wind:{label:T('🪨 대지'),skills:['quake'],desc:T('대지 충격: 주변 적을 모두 때리고 기절시킵니다.')}}},
   {aura:{stat:'def',mult:1.35,radius:2},desc:T('수호의 진: 주변 2칸 아군 방어 +35%')},
   {ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('가장 많은 적을 붙잡는 방패. 기절과 도발로 길목을 지킵니다.')},
 sera:{name:T('세라'),job:T('궁수'),kind:'hero',ult:'hawk',melee:false,block:0,cost:110,maxRank:5,
  hp:88,atk:26,def:11,mag:13,res:13,spd:16,crit:.12,range:4,minRange:1.2,highDmg:.15,model:{heroId:'sera',hair:0xe2bc69},
  ranks:[{skills:['pierce']},{skills:['poison']},
   {choice:{fire:{label:T('🔥 불'),skills:['flamearrow'],desc:T('화염 화살: 화상을 입힙니다.')},
            water:{label:T('💧 물'),skills:['icearrow'],desc:T('얼음 화살: 맞은 적이 느려집니다.')},
            wind:{label:T('🪽 바람'),skills:['galearrow'],desc:T('질풍 화살: 아주 먼 적까지 맞힙니다.')}}},
   {skills:['volley']},{ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('가장 멀리 쏘는 궁수. 바로 옆 칸은 쏘지 못하고, 고지대에서 더 강합니다.')},
 luna:{name:T('루나'),job:T('사제'),kind:'hero',ult:'miracle',melee:false,block:0,cost:130,maxRank:5,magic:true,
  hp:82,atk:12,def:12,mag:26,res:25,spd:10,crit:.10,range:2.5,basic:.7,element:'light',model:{heroId:'luna',hair:0xcf8d85},
  ranks:[{skills:['heal']},{skills:['purify']},
   {choice:{fire:{label:T('✨ 빛'),skills:['holy'],desc:T('홀리: 빛의 범위 공격. 암흑 적에게 강합니다.')},
            water:{label:T('💧 물'),skills:['waterwave'],desc:T('정화의 물결: 물 범위 공격과 둔화.')},
            wind:{label:T('🪽 바람'),aura:{stat:'haste',mult:1.2,radius:2},desc:T('바람의 축복: 주변 아군 공격 속도 +20%.')}}},
   {aura:{stat:'atk',mult:1.25,radius:2},desc:T('빛의 축복: 주변 2칸 아군 공격 +25%')},
   {ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('다친 동료를 치료하고 나쁜 상태를 지워 주는 사제.')},
 nero:{name:T('네로'),job:T('도적'),kind:'hero',ult:'eclipse',melee:true,block:1,cost:110,maxRank:5,
  hp:90,atk:28,def:10,mag:15,res:14,spd:22,crit:.18,range:1,behind:.25,steal:.3,cooldown:8,model:{heroId:'nero',hair:0x33394d},
  ranks:[{skills:['backstab']},{skills:['sleep']},
   {choice:{fire:{label:T('🔥 불'),skills:['firecurse'],desc:T('화염 저주: 멀리 있는 적을 반드시 불태웁니다.')},
            water:{label:T('💧 물'),skills:['iceprison'],desc:T('얼음 감옥: 멀리 있는 적을 기절시킵니다.')},
            wind:{label:T('🌑 암흑'),skills:['silence'],desc:T('침묵의 표식: 적의 특수 능력을 봉인합니다.')}}},
   {props:{eva:.3},desc:T('잔상: 적의 공격을 30% 확률로 피함')},
   {ultBoost:true,desc:T('필살기 강화: 위력 +30% · 재사용 −15%')}],
  role:T('가장 빠른 암살자. 자신을 지나친 적에게 더 강하고, 처치하면 골드를 더 얻습니다.')},
 militia:{name:T('민병'),job:T('연합군'),kind:'soldier',melee:true,block:1,cost:32,maxRank:3,
  hp:72,atk:15,def:10,mag:5,res:8,spd:11,crit:.05,range:1,model:{soldierId:'militia',scale:.92},
  ranks:[{},{},{props:{blockBonus:1},desc:T('저지 +1')}],role:T('싸고 튼튼한 근접 병사.')},
 shield:{name:T('방패병'),job:T('연합군'),kind:'soldier',melee:true,block:2,cost:45,maxRank:3,
  hp:112,atk:11,def:19,mag:5,res:11,spd:8,crit:.05,range:1,model:{soldierId:'shield',scale:.92},
  ranks:[{},{},{props:{blockBonus:1},desc:T('저지 +1')}],role:T('여러 적을 붙잡는 방패 병사.')},
 hunter:{name:T('사냥꾼'),job:T('연합군'),kind:'soldier',melee:false,block:0,cost:40,maxRank:3,
  hp:55,atk:17,def:6,mag:5,res:8,spd:13,crit:.08,range:3,model:{soldierId:'hunter',scale:.92},
  ranks:[{},{},{props:{haste:.25},desc:T('공격 속도 +25%')}],role:T('멀리서 한 마리씩 쏘는 궁수.')},
 apprentice:{name:T('수습 마도사'),job:T('연합군'),kind:'soldier',melee:false,block:0,cost:52,maxRank:3,magic:true,
  hp:50,atk:5,def:5,mag:17,res:12,spd:10,crit:.05,range:2.5,model:{soldierId:'apprentice',scale:.92},
  ranks:[{},{},{props:{splash:.8},desc:T('공격이 주변으로 퍼짐')}],role:T('마법 피해를 주는 병사.')},
 acolyte:{name:T('수습 사제'),job:T('연합군'),kind:'soldier',melee:false,block:0,cost:58,maxRank:3,magic:true,
  hp:52,atk:5,def:6,mag:14,res:14,spd:10,crit:.05,range:2.5,basic:.6,element:'light',model:{soldierId:'acolyte',scale:.92},
  ranks:[{skills:['mend']},{},{props:{haste:.25},desc:T('치료·공격 속도 +25%')}],role:T('가까운 동료를 치료하는 병사.')}
};
const HERO_ORDER=['kyle','ria','bran','sera','luna','nero'],SOLDIER_ORDER=['militia','shield','hunter','apprentice','acolyte'];
const RANK_COST=[1,.8,1.2,1.8,2.5];      // × deploy cost, index = rank reached − 1
const RANK_STAT=.25,RANK_GUARD=.15;      // per rank: +25% HP/ATK/MAG, +15% DEF/RES
const REFUND=.7,WITHDRAW_CD=3,DOWN_CD=30;   // 1.9.4 (owner): withdrawn in battle → 3 s (1.9.3 8, before 20), between battles → no wait; going down stays 30
const ENGAGE_SLOW=2/3;
// Basic attack timing against the base numbers (skills, 필살기 and heals unchanged): ranged fire at 1.2× the base interval
// for 0.3× power, melee at 0.7× the interval for 0.7× power.
const RANGED_INTERVAL=1.2,RANGED_POWER=.3,MELEE_INTERVAL=.7,MELEE_POWER=.7;                   // a monster held by a melee character walks past at a third of its speed

// ── Monsters (TACTICS MONSTERS, same order) ─────────────────────────────────────────────────────────
const MONSTERS=[
{name:T('이끼 슬라임'),model:'slime',color:0x8cc87d,hp:44,atk:14,def:7,mag:9,res:8,range:1,move:3,element:'wind'},
{name:T('고블린'),model:'goblin',color:0xb4ab62,hp:63,atk:19,def:9,mag:7,res:7,range:1,move:4},
{name:T('서리 늑대'),model:'wolf',color:0xafc9d3,hp:60,atk:21,def:9,mag:8,res:10,range:1,move:5,element:'water'},
{name:T('제국 보병'),model:'knight',color:0x9d7370,hp:78,atk:22,def:16,mag:8,res:10,range:1,move:3},
{name:T('제국 석궁병'),model:'archer',color:0x807b95,hp:56,atk:23,def:9,mag:8,res:10,range:4,move:3},
{name:T('에테르 망령'),model:'ghost',color:0xaaa5df,hp:54,atk:14,def:7,mag:24,res:20,range:3,move:3,magic:true,element:'wind',immunity:'physical'},
{name:T('수호 골렘'),model:'golem',color:0x8e9e93,hp:115,atk:26,def:22,mag:14,res:8,range:1,move:2,immunity:'magic'},
{name:T('화염 임프'),model:'flameSpirit',color:0xe4a26c,hp:61,atk:15,def:7,mag:26,res:22,range:3,move:3,magic:true,element:'fire'},
{name:T('독거미'),model:'spider',color:0x9a76ad,hp:57,atk:20,def:11,mag:12,res:12,range:1,move:5,status:'poison'},
{name:T('아르카 비룡'),model:'dragon',color:0x6da9a4,hp:110,atk:28,def:17,mag:25,res:20,range:2,move:4,element:'wind'},
{name:T('붉은 진흙 슬라임'),model:'slime',color:0xb98255,hp:57,atk:17,def:11,mag:8,res:8,range:1,move:3,element:'fire'},
{name:T('모래 약탈자'),model:'goblin',color:0xc3975f,hp:69,atk:23,def:10,mag:8,res:9,range:1,move:4},
{name:T('회오리 매'),model:'dragon',color:0x9cbea9,hp:54,atk:22,def:8,mag:19,res:13,range:2,move:5,element:'wind'},
{name:T('늪지 사냥꾼'),model:'spider',color:0x62866d,hp:65,atk:21,def:12,mag:12,res:13,range:1,move:4,status:'poison',element:'water'},
{name:T('잿불 임프'),model:'flameSpirit',color:0xd9684b,hp:72,atk:16,def:8,mag:29,res:21,range:3,move:3,magic:true,element:'fire'},
{name:T('강철 척후병'),model:'knight',color:0x6b8290,hp:83,atk:25,def:18,mag:9,res:11,range:1,move:4},
{name:T('사막 궁수'),model:'archer',color:0xc49d68,hp:61,atk:26,def:9,mag:9,res:10,range:4,move:3},
{name:T('물안개 유령'),model:'ghost',color:0x83bac4,hp:61,atk:14,def:8,mag:26,res:20,range:3,move:3,magic:true,element:'water',immunity:'physical'},
{name:T('사암 골렘'),model:'golem',color:0xc4a478,hp:126,atk:29,def:23,mag:12,res:8,range:1,move:2,immunity:'magic'},
{name:T('가시 덩굴병'),model:'treant',color:0x79965a,hp:91,atk:25,def:15,mag:16,res:15,range:2,move:2,element:'wind'},
{name:T('황혼의 추적자'),model:'wolf',color:0x78687e,hp:78,atk:30,def:11,mag:13,res:14,range:1,move:5},
{name:T('화염 포격병'),model:'archer',color:0xab6656,hp:73,atk:24,def:12,mag:29,res:17,range:4,move:3,magic:true,element:'fire'},
{name:T('심연의 파수꾼'),model:'sentinel',color:0x587b88,hp:102,atk:29,def:20,mag:23,res:19,range:2,move:3,element:'water'},
{name:T('검은 숲 고목'),model:'treant',color:0x526c62,hp:94,atk:23,def:16,mag:27,res:18,range:3,move:2,magic:true,element:'wind'},
{name:T('화염 늑대'),model:'wolf',color:0xe05a35,hp:70,atk:25,def:9,mag:8,res:10,range:1,move:6,element:'fire'},
{name:T('잿불 궁수'),model:'archer',color:0xc45b3a,hp:58,atk:24,def:8,mag:10,res:11,range:4,move:3,element:'fire'},
{name:T('빙결 골렘'),model:'golem',color:0x8fc9e8,hp:140,atk:25,def:30,mag:10,res:18,range:1,move:2,element:'water',immunity:'magic'},
{name:T('물안개 독거미'),model:'spider',color:0x5fa6c9,hp:65,atk:26,def:10,mag:12,res:14,range:1,move:6,eva:.18,element:'water',status:'poison'},
{name:T('폭풍 늑대'),model:'wolf',color:0xa9d8e8,hp:72,atk:27,def:10,mag:10,res:12,range:1,move:6,element:'wind'},
{name:T('바람 정령'),model:'ghost',color:0x9de0d5,hp:65,atk:12,def:8,mag:30,res:28,range:3,move:4,magic:true,element:'wind',immunity:'physical'}];
// What each model does on the road.
const MODEL_TRAITS={
 slime:{split:true,note:T('죽으면 둘로 갈라집니다')},
 goblin:{note:T('평범한 무리')},
 wolf:{note:T('빠르게 돌파합니다')},
 knight:{note:T('갑옷이 두꺼워 물리 공격이 덜 먹힙니다')},
 archer:{ranged:true,note:T('걸어가며 동료를 쏩니다')},
 ghost:{ranged:true,ghost:true,note:T('물리 피해 35%만 받고, 붙잡을 수 없습니다')},
 golem:{slots:2,note:T('마법 피해 35%만 받고, 두 자리를 차지합니다')},
 flameSpirit:{ranged:true,inflict:'burn',note:T('마법으로 동료를 불태웁니다')},
 spider:{note:T('빠르고, 붙잡은 동료를 중독시킵니다')},
 dragon:{flying:true,note:T('비행: 붙잡을 수 없고 근접 공격이 닿지 않습니다')},
 treant:{regen:.025,note:T('주변 몬스터의 체력을 회복시킵니다')},
 sentinel:{shield:.3,note:T('주변 몬스터가 받는 피해를 줄입니다')}
};
const MOVE_SPEED=.22;                    // tiles per second per MOVE point
const ELEMENT_ICON={fire:'🔥',water:'💧',ice:'❄',wind:'🪽',thunder:'⚡',light:'✨',dark:'🌑'};

// ── Maps ───────────────────────────────────────────────────────────────────────────────────────────
// w × h tiles (early chapters are smaller and grow to 9 × 14). paths = tile waypoints (the first and last may lie just outside the field).
// Terrain is grown around the road by sim.buildMap from these counts, with the map's own seed.
const SCENES={
 ruin:{land:0x7eaa83,alt:0x8fb47f,high:0xb7bea0,road:0xcbb998,tree:[0x3a6f5d,0x5d9270],water:0x20576a,sky:0xc9dfc9,rock:0xa6b3a0,cliff:0x93a394,accent:0x8be1bf,prop:'ruin',slow:0x677f77},
 fort:{land:0xb59a72,alt:0xa58c63,high:0xd0bd92,road:0xdccaa2,tree:[0x7d8a4f,0x9aa55f],water:0x2b6072,sky:0xe2cbb0,rock:0xbda87d,cliff:0x9c8562,accent:0xe2a16d,prop:'fort',slow:0xe0c58c},
 river:{land:0x86a3a7,alt:0x7b9aa0,high:0xbac8c4,road:0xd8cfb7,tree:[0x3f6f72,0x639a94],water:0x1f5a78,sky:0xc9dce1,rock:0xa9b6ba,cliff:0x7f949b,accent:0x9ddce9,prop:'rockspire',slow:0x6f8a8a},
 forest:{land:0x628c69,alt:0x567f5f,high:0x9db089,road:0xb9a987,tree:[0x2f5f4a,0x4d8560],water:0x1d5560,sky:0xb6d2b7,rock:0x8fa48f,cliff:0x577a62,accent:0xb3e185,prop:'bigtree',slow:0x4f6f62},
 city:{land:0x92899b,alt:0x857c90,high:0xbdb6c4,road:0xc7b5ac,tree:[0x586f6a,0x7a958c],water:0x2a4f73,sky:0xd2cbdc,rock:0xaaa2b2,cliff:0x756d83,accent:0xc8a6e8,prop:'house',slow:0x7a7286},
 camp:{land:0xa49370,alt:0x948562,high:0xc8ba93,road:0xc7b89c,tree:[0x74804f,0x93a062],water:0x2b6072,sky:0xd8cdb2,rock:0xb3a583,cliff:0x857a5e,accent:0xe6bc72,prop:'tent',slow:0xd8c08a},
 crystal:{land:0x829a94,alt:0x748d88,high:0xb4c8c0,road:0xb9c7bb,tree:[0x4f8f8a,0x86d6cc],water:0x1c6470,sky:0xc0d9d2,rock:0x9db5ad,cliff:0x64817f,accent:0x8be3dd,prop:'crystal',slow:0x5f8580},
 tower:{land:0x6d7180,alt:0x626676,high:0x9a9eae,road:0xa7a5ab,tree:[0x474d66,0x6a7092],water:0x23365f,sky:0xb6bacc,rock:0x8a8e9e,cliff:0x4f5367,accent:0xb698df,prop:'spire',slow:0x56596b},
 wall:{land:0xa4a19a,alt:0x97948d,high:0xcdcac0,road:0xddd0b1,tree:[0x6f7d6c,0x8fa08a],water:0x2a5a6e,sky:0xd5d3ca,rock:0xb8b5ac,cliff:0x7c7f7d,accent:0xe5c391,prop:'house',slow:0x8f8c84},
 core:{land:0x698e8d,alt:0x5c8281,high:0xa2c2bc,road:0xa9c4bd,tree:[0x3f8f96,0x8ff0e0],water:0x135a66,sky:0xb4dad5,rock:0x8fb3ae,cliff:0x456b75,accent:0xb3f3df,prop:'crystal',slow:0x4d7a7c},
 // 무한 모드 시크릿 전장 (1.9.6~): procedural fallback colours only — each is meant to be shown with its painting
 space:{land:0x3b3f6b,alt:0x34385f,high:0x8d93c9,road:0xb9b3d8,tree:[0x5a4f9a,0x9f8ff0],water:0x0b0d22,sky:0x2a2d52,rock:0x6d70a0,cliff:0x45487a,accent:0xd9c8ff,prop:'crystal',slow:0x6f5fb0},
 sea:{land:0x4f8f93,alt:0x46858a,high:0xa8d0c8,road:0xd9cfae,tree:[0x2f7a6a,0xe08a8a],water:0x0f3b5c,sky:0x7fc0c8,rock:0x7fa8a6,cliff:0x3d6f78,accent:0x9ff0e0,prop:'ruin',slow:0x3f7a5a},
 desk:{land:0xa77b52,alt:0x9c7149,high:0xe8dcc0,road:0xf0e6cf,tree:[0x6f8a4f,0xc0a060],water:0x1d2440,sky:0xd8c0a0,rock:0xb89670,cliff:0x7a5636,accent:0xffd77a,prop:'house',slow:0xd99a3a},
 snow:{land:0xd8e4ee,alt:0xc9d8e6,high:0xf4f8fc,road:0x9fb2c4,tree:[0x3f6a6a,0x6f9a96],water:0x5f9fc8,sky:0xe6eef6,rock:0xb8c6d4,cliff:0x8fa2b6,accent:0xbfe6ff,prop:'rockspire',slow:0xeaf2fa},
 hell:{land:0x3a2224,alt:0x452a2a,high:0x7a5a52,road:0x8a6a5c,tree:[0x5a2020,0x9a3a20],water:0xff6a1a,sky:0x2a1414,rock:0x5a3a36,cliff:0x2a1a1a,accent:0xffa040,prop:'spire',slow:0x6a2a1a},
 sky:{land:0x8fc48a,alt:0x82b87e,high:0xe8e2cc,road:0xd8c69a,tree:[0x4f9a6a,0x8fd08a],water:0xcfe6ff,sky:0xbfe0ff,rock:0xc0c8cc,cliff:0x9aa6ac,accent:0xffffff,prop:'ruin',slow:0xeef6ff},
 clock:{land:0x6a5a4a,alt:0x5f5040,high:0xc8b48a,road:0xb89a6a,tree:[0x8a6a3a,0xc89a4a],water:0x2a2420,sky:0x4a3e34,rock:0x8a7a62,cliff:0x4a3e30,accent:0xffd27a,prop:'house',slow:0x7a6a50},
 shroom:{land:0x2f4a4a,alt:0x2a4444,high:0x8ab0a0,road:0x9a8ab0,tree:[0x8a4ab0,0x4ad0c0],water:0x1a5a6a,sky:0x1e3036,rock:0x5a7070,cliff:0x2a3a3a,accent:0x9affea,prop:'bigtree',slow:0x6a4a8a},
 bone:{land:0x6a6250,alt:0x5f5848,high:0xd8ccb0,road:0xa89a80,tree:[0x4a4a3a,0x6a6a4a],water:0x2a3a3a,sky:0x5a5448,rock:0x8a8270,cliff:0x4a4438,accent:0x8affc0,prop:'ruin',slow:0x5a5a4a},
 ghost:{land:0x4a4a5a,alt:0x444454,high:0x8a8aa0,road:0x7a6a5a,tree:[0x3a4a4a,0x5a8a8a],water:0x1a2a3a,sky:0x2a3040,rock:0x5a5a6a,cliff:0x2a2a3a,accent:0x7affd0,prop:'house',slow:0x4a6a6a},
 dune:{land:0xe0c088,alt:0xd8b87e,high:0xf0dcb0,road:0xc8a070,tree:[0x4a8a4a,0x7ab04a],water:0x2a9aa8,sky:0xf0dcb8,rock:0xc8a878,cliff:0xa8805a,accent:0xffe09a,prop:'tent',slow:0xd8b070}
};
const MAPS={
 prologue:{scene:'ruin',seed:11,w:9,h:9,paths:[[[1,-1],[1,1],[7,1],[7,4],[1,4],[1,7],[5,7],[5,9]]],
  slow:[{path:0,from:12,to:14,type:'swamp'}],lakes:[[8,7.6,1.3]],noHigh:[[6,3],[2,6]],high:6,highAt:[[8,1],[1,2],[5,6],[0,7]],forest:6,cliff:1,prop:2,rock:3},
 fort:{scene:'fort',seed:23,w:9,h:10,paths:[[[9,1],[1,1],[1,4],[7,4],[7,7],[2,7],[2,10]]],
  slow:[{path:0,from:13,to:16,type:'sand'}],lakes:[[8,9,1.2]],noHigh:[[6,5],[2,3]],high:6,highAt:[[0,1],[6,2],[2,6],[8,7]],forest:4,cliff:3,prop:3,rock:4},
 river:{scene:'river',seed:37,w:9,h:11,paths:[[[4,-1],[4,1],[1,1],[1,4],[7,4],[7,7],[2,7],[2,9],[6,9],[6,11]]],
  rivers:[{row:5,from:3,to:8}],lakes:[[0,9.5,1.2]],noHigh:[[6,8],[2,3]],high:7,highAt:[[4,2],[0,3],[8,4],[3,6],[7,8]],forest:5,cliff:4,prop:2,rock:4},
 forest:{scene:'forest',seed:41,w:9,h:12,paths:[[[7,-1],[7,2],[1,2],[1,5],[5,5],[5,8],[1,8],[1,10],[6,10],[6,12]]],
  slow:[{path:0,from:5,to:8,type:'swamp'},{path:0,from:19,to:21,type:'swamp'}],lakes:[[7,7,1.3]],high:7,highAt:[[5,1],[2,3],[6,4],[3,6],[0,9],[4,9],[7,10]],forest:12,cliff:2,prop:4,rock:3},
 city:{scene:'city',seed:53,paths:[[[1,-1],[1,3],[4,3],[4,6],[1,6],[1,9],[7,9],[7,12],[3,12],[3,14]],[[7,-1],[7,3],[4,3],[4,6],[1,6],[1,9],[7,9],[7,12],[3,12],[3,14]]],
  rivers:[{col:8,from:5,to:7}],noHigh:[[3,2],[6,10]],high:8,highAt:[[0,2],[5,2],[0,7],[5,7],[3,11],[8,11]],forest:4,cliff:2,prop:8,rock:3},
 plain:{scene:'camp',seed:67,paths:[[[-1,1],[6,1],[6,4],[2,4],[2,7],[7,7],[7,10],[1,10],[1,12],[5,12],[5,14]]],
  slow:[{path:0,from:22,to:25,type:'sand'}],lakes:[[0,5,1.4],[8,13,1.2]],noHigh:[[5,2],[3,11]],high:8,highAt:[[2,2],[7,2],[4,6],[0,9],[8,9],[4,11]],forest:6,cliff:2,prop:5,rock:5},
 ruins:{scene:'crystal',seed:79,paths:[[[4,-1],[4,2],[7,2],[7,5],[1,5],[1,8],[4,8],[4,10],[7,10],[7,12],[2,12],[2,14]]],
  rivers:[{row:6,from:0,to:5},{row:11,from:5,to:8}],noHigh:[[6,1],[2,9]],high:8,highAt:[[3,3],[8,3],[0,7],[5,7],[3,11],[8,12]],forest:6,cliff:3,prop:6,rock:4},
 tower:{scene:'tower',seed:83,paths:[[[-1,1],[7,1],[7,12],[1,12],[1,4],[5,4],[5,9],[3,9],[3,6]]],
  slow:[{path:0,from:26,to:29,type:'swamp'}],high:8,highAt:[[2,2],[8,2],[2,7],[8,7],[5,11],[0,12]],noHigh:[[3,5],[6,8]],forest:4,cliff:3,prop:4,rock:4},
 capital:{scene:'wall',seed:97,paths:[[[0,-1],[0,3],[3,3],[3,6],[6,6],[6,9],[2,9],[2,12],[6,12],[6,14]],[[8,-1],[8,3],[6,3],[6,6],[6,9],[2,9],[2,12],[6,12],[6,14]]],
  rivers:[{row:10,from:4,to:8}],noHigh:[[7,5],[2,4]],high:8,highAt:[[6,1],[1,2],[7,6],[2,7],[6,11],[1,12]],forest:4,cliff:3,prop:7,rock:3},
 core:{scene:'core',seed:101,paths:[[[4,-1],[4,1],[1,1],[1,3],[7,3],[7,6],[1,6],[1,9],[7,9],[7,12],[4,12],[4,14]]],
  slow:[{path:0,from:16,to:19,type:'swamp'}],lakes:[[4,7.6,1.1],[8,0,1.2]],noHigh:[[6,11],[2,7]],high:8,highAt:[[2,2],[8,2],[5,5],[0,7],[8,9],[4,11]],forest:7,cliff:3,prop:7,rock:3},
 // 무한 모드 시크릿 전장 (1.9.6~, docs/ENDLESS-MAPS.md). Not in ENDLESS.secret until its painting is in.
 starsea:{name:T('별바다 회랑'),scene:'space',seed:131,paths:[[[-1,1],[4,1],[4,3],[7,3],[7,6],[1,6],[1,9],[7,9],[7,12],[1,12],[1,14]],[[9,1],[4,1],[4,3],[7,3],[7,6],[1,6],[1,9],[7,9],[7,12],[1,12],[1,14]]],
  slow:[{path:0,from:21,to:24,type:'swamp'}],lakes:[[1.5,3.5,1.1],[6.5,13.3,1]],high:8,highAt:[[6,2],[4,4],[0,8],[6,8],[3,11],[8,11]],forest:5,cliff:3,prop:5,rock:4},
 abyss:{name:T('가라앉은 신전'),scene:'sea',seed:149,paths:[[[2,-1],[2,1],[7,1],[7,4],[1,4],[1,7],[7,7],[7,10],[1,10],[1,13],[4,13],[4,14]]],
  rivers:[{col:4,from:0,to:11}],slow:[{path:0,from:21,to:23,type:'swamp'}],high:8,highAt:[[2,2],[6,3],[2,6],[6,8],[2,11],[6,11]],forest:7,cliff:3,prop:5,rock:4},
 desk:{name:T('거인의 책상'),scene:'desk',seed:163,paths:[[[8,-1],[8,1],[1,1],[1,4],[7,4],[7,7],[1,7],[1,10],[7,10],[7,13],[4,13],[4,14]],[[-1,2],[1,2],[1,4],[7,4],[7,7],[1,7],[1,10],[7,10],[7,13],[4,13],[4,14]]],
  slow:[{path:0,from:30,to:32,type:'sand'}],lakes:[[4,2.5,1]],high:8,highAt:[[6,2],[2,3],[4,5],[0,8],[7,8],[5,12]],forest:4,cliff:3,prop:7,rock:3},
 // 2차 시크릿 전장 8곳 (docs/ENDLESS-MAPS.md) — 그림이 들어오는 대로 ENDLESS.secret 에 넣는다
 frost:{name:T('얼어붙은 설원'),scene:'snow',seed:173,paths:[[[1,-1],[1,12],[4,12],[4,1],[7,1],[7,14]]],
  slow:[{path:0,from:20,to:23,type:'sand'}],lakes:[[2.5,0.6,1],[5.5,12.6,1]],high:8,highAt:[[2,3],[3,8],[5,4],[6,9],[0,10],[8,6]],forest:6,cliff:3,prop:4,rock:4},
 inferno:{name:T('지옥의 나선'),scene:'hell',seed:181,paths:[[[4,-1],[4,1],[1,1],[1,12],[7,12],[7,4],[4,4],[4,9]]],
  slow:[{path:0,from:17,to:20,type:'swamp'}],lakes:[[6.5,1.5,1.3]],high:8,highAt:[[3,2],[0,5],[5,6],[2,9],[6,10],[8,7]],forest:4,cliff:4,prop:4,rock:4},
 skyisle:{name:T('떠도는 하늘섬'),scene:'sky',seed:191,paths:[[[1,-1],[1,11],[3,11],[3,1],[5,1],[5,11],[7,11],[7,14]]],
  rivers:[{row:4,from:0,to:8},{row:8,from:0,to:8}],slow:[{path:0,from:18,to:20,type:'swamp'}],high:8,highAt:[[2,1],[6,3],[0,6],[4,6],[6,10],[2,12]],forest:5,cliff:2,prop:4,rock:3},
 clock:{name:T('멈춘 시계탑'),scene:'clock',seed:197,paths:[[[4,-1],[4,9],[7,9],[7,3],[1,3],[1,12],[7,12],[7,14]]],
  slow:[{path:0,from:26,to:28,type:'swamp'}],lakes:[[1.5,1,1],[6.5,1,1]],high:8,highAt:[[3,1],[5,6],[2,7],[8,6],[4,11],[0,11]],forest:3,cliff:3,prop:7,rock:3},
 mushroom:{name:T('반딧불 버섯숲'),scene:'shroom',seed:211,paths:[[[-1,6],[1,6],[1,1],[7,1],[7,4],[3,4],[3,8],[7,8],[7,11],[1,11],[1,14]]],
  slow:[{path:0,from:21,to:23,type:'swamp'}],lakes:[[5,6,.9]],high:8,highAt:[[4,2],[0,3],[2,7],[8,8],[5,10],[2,13]],forest:9,cliff:2,prop:4,rock:3},
 dragon:{name:T('용의 무덤'),scene:'bone',seed:223,paths:[[[1,-1],[1,2],[4,2],[4,4],[7,4],[7,7],[1,7],[1,10],[7,10],[7,13],[4,13],[4,14]],[[7,-1],[7,2],[4,2],[4,4],[7,4],[7,7],[1,7],[1,10],[7,10],[7,13],[4,13],[4,14]]],
  slow:[{path:0,from:19,to:21,type:'sand'}],lakes:[[1.5,4.5,.9]],high:8,highAt:[[3,3],[8,5],[4,8],[0,9],[2,13],[5,12]],forest:3,cliff:5,prop:4,rock:5},
 ghostship:{name:T('유령선'),scene:'ghost',seed:229,paths:[[[2,-1],[2,12],[6,12],[6,1],[4,1],[4,10]]],
  rivers:[{col:0,from:0,to:13},{col:8,from:0,to:13}],slow:[{path:0,from:14,to:16,type:'swamp'}],high:8,highAt:[[1,3],[5,3],[3,6],[7,8],[1,10],[5,9]],forest:2,cliff:3,prop:5,rock:2},
 dune:{name:T('신기루 사막'),scene:'dune',seed:233,paths:[[[-1,1],[7,1],[7,5],[1,5],[1,9],[7,9],[7,12],[1,12],[1,14]]],
  slow:[{path:0,from:23,to:25,type:'sand'}],lakes:[[4,3,1.1],[4,7,1.1]],high:8,highAt:[[5,2],[8,3],[2,7],[6,8],[4,11],[8,11]],forest:4,cliff:3,prop:5,rock:5}
};

// ── Bosses (battle 10 of each chapter) ──────────────────────────────────────────────────────────────
// base = monster index for the body stats. hp scales the chapter's boss HP (900 + 240 × chapter), atk the body's attack. wave = area attack on characters around the boss.
const BOSSES=[
 {name:T('거대 이끼 슬라임'),base:0,hp:0.9,atk:1.6,scale:2.3,move:2,split:true,hint:T('갈라질수록 수가 늘어납니다. 범위 공격으로 한꺼번에 태우세요.')},
 {name:T('제국의 집행관'),base:3,bossId:1,hp:1,atk:1.307,scale:1.6,move:2.2,element:'fire',wave:{name:T('집행의 화염'),every:7,radius:2.1,power:.9,status:'burn'},summon:{every:11,kind:3,count:3},hint:T('주변 동료를 불태우고 보병을 부릅니다. 물 속성 공격이 잘 먹힙니다.')},
 {name:T('산맥의 폭군'),base:6,bossId:2,hp:1,atk:1.262,scale:1.7,move:1.8,element:'ice',immunity:'magic',wave:{name:T('빙벽 붕괴'),every:9,radius:2.2,power:.8,status:'freeze'},summon:{every:13,kind:2,count:3},hint:T('주변 동료를 얼립니다. 마법이 잘 안 먹히니 물리 화력을 모으고, 동료를 흩어 세우세요.')},
 {name:T('타락한 수호목'),base:19,bossId:3,hp:0.9,atk:1.46,scale:1.7,move:1.6,element:'wind',regen:.004,wave:{name:T('독성 포자'),every:7,radius:2.4,power:.6,status:'poison'},summon:{every:9,kind:19,count:2},hint:T('스스로 회복하고 독을 퍼뜨립니다. 불 속성과 침묵, 루나의 정화가 답입니다.')},
 {name:T('그림자 재상'),base:5,bossId:4,hp:0.8,atk:1.36,scale:1.6,move:2.2,element:'dark',immunity:'physical',ghost:true,wave:{name:T('침묵의 장막'),every:8,radius:2.5,power:.9,status:'silence'},summon:{every:11,kind:5,count:2},hint:T('붙잡을 수 없고 물리 공격이 잘 안 먹힙니다. 마법과 빛 속성으로 잡으세요.')},
 {name:T('전쟁의 골렘'),base:18,bossId:5,hp:1,atk:1.19,scale:1.8,move:1.7,element:'thunder',immunity:'magic',wave:{name:T('전쟁 포격'),every:9,radius:3,power:1,status:'stun'},summon:{every:12,kind:15,count:3},hint:T('멀리까지 포격해 동료를 기절시킵니다. 물리 화력과 방어 깎기가 필요합니다.')},
 {name:T('아르카 감시자'),base:22,bossId:6,hp:1,atk:1.18,scale:1.7,move:2,element:'thunder',beam:{name:T('감시 광선'),every:15,delay:2.5,power:5.95,status:'silence'},shield:.3,summon:{every:12,kind:22,count:2},hint:T('가장 ★이 높은 동료를 조준해 한 방에 쓰러뜨립니다(15초마다, 조준 2.5초 뒤 명중). 공략: 튼튼한 브란을 가장 높은 ★로 키워 광선을 받게 하고, 조준되면 브란의 「철벽의 성채」(받는 피해 −60%)나 수호의 명당으로 버티세요. 쓰러져도 30초 뒤 ★ 그대로 무료 재배치.')},
 {name:T('검은 대공'),base:9,bossId:7,hp:0.9,atk:1.29,scale:1.8,move:2,element:'dark',fly:{air:7,ground:6},wave:{name:T('암흑 숨결'),every:8,radius:2.5,power:1,status:'poison'},summon:{every:12,kind:12,count:3},hint:T('날아다니다 내려앉습니다. 날 때는 원거리만 닿고, 내려앉았을 때 근접으로 몰아치세요.')},
 {name:T('황제의 잔영'),base:15,bossId:8,hp:1,atk:1.33,scale:1.7,move:2.2,element:'light',clones:{at:.5,count:2,hp:.22},wave:{name:T('왕권의 섬광'),every:8,radius:2.2,power:1.1,status:'stun'},summon:{every:13,kind:15,count:3},hint:T('체력이 절반이 되면 분신을 만듭니다. 암흑 속성과 범위 공격을 아껴 두세요.')},
 {name:T('아르카 코어'),base:22,bossId:9,model:'arcacore',hp:1.2,atk:1.16,scale:1.8,move:1.7,element:'light',phases:[.66,.33],wave:{name:T('아르카 공명'),every:8,radius:3,power:1,status:'stun'},summon:{every:9,kind:[6,14,9,21,22],count:3},hint:T('체력이 줄 때마다 빨라지고 온갖 몬스터를 부릅니다. 모든 것을 쏟아부으세요.')}
];

// ── Chapters ───────────────────────────────────────────────────────────────────────────────────────
// Early chapters are short because the party is small. diff = [monster HP, monster attack, boss HP] for the whole chapter,
// set with the balance bot (node tools/bot.js calibrate).
const POOLS=[[0,1,2,10,11,12],[1,3,4,10,11,15],[2,11,12,16,18,20],[0,8,13,19,20,22],[3,4,5,15,17,20,8],[11,15,16,18,20,21,24,26],[6,7,17,18,21,22,25,27],[5,15,17,20,21,22,28,29],[3,4,7,15,20,21,24,26,28],[6,7,9,17,21,22,25,27,29]];
const CHAPTER_DEFS=[
 {id:'prologue',label:'PROLOGUE',name:T('깨어난 빛'),place:T('국경 마을 에린'),map:'prologue',battles:5,soldiers:3,bless:[2,4],diff:[.38,1.9,1.472],
  names:[T('유적의 문'),T('잠든 소녀'),T('숲길의 소란'),T('마을로 돌아가는 길')],
  intro:[['카일','이런 곳에 사람이… 괜찮아? 내 목소리 들려?'],['리아','리아… 내 이름은 리아. 그 외에는 아무것도 기억나지 않아.'],['카일','뒤에서 뭔가 움직여. 내 곁에 있어. 마을까지는 한 마리도 못 지나가게 하자.']],
  outro:[['리아','끝났어…? 저 수정이 무사해.'],['카일','응. 하지만 이건 시작일 뿐이야. 남문 쪽에서 연기가 올라오고 있어.']]},
 {id:'c1',label:'CHAPTER 01',name:T('국경의 불꽃'),place:T('에린 남문'),map:'fort',battles:6,soldiers:3,bless:[2,4],diff:[.92,2.052,1.07],
  names:[T('불타는 파수대'),T('잿더미의 약속'),T('남문의 방패'),T('남문의 잔불'),T('국경을 넘어서')],
  intro:[['브란','제국군이 마을을 포위했다. 퇴로는 내가 열겠다.'],['리아','저 병기들… 나를 찾고 있는 것 같아.'],['카일','누구에게도 넘기지 않아. 모두 살아서 나간다.']],
  outro:[['브란','집행관이 쓰러졌다. 지금이다, 국경을 넘어라!'],['카일','브란, 당신도 같이 가는 거야.']]},
 {id:'c2',label:'CHAPTER 02',name:T('도망자'),place:T('회색 산맥'),map:'river',battles:7,soldiers:2,bless:[3,5],diff:[1.16,1.728,.891],
  names:[T('산길의 매복'),T('바람길 정찰'),T('바람의 궁수'),T('협곡의 피난민'),T('흔들리는 다리'),T('설산의 문턱')],
  intro:[['세라','그 길은 막혔어. 살아서 산을 넘고 싶다면 따라와.'],['카일','우릴 왜 도와주는 거지?'],['세라','제국이 태운 마을이 너희 마을뿐인 줄 알아?']],
  outro:[['세라','폭군이 무너졌어. 이제 숲까지는 내리막이야.'],['리아','숲에서… 누군가 부르는 소리가 들려.']]},
 {id:'c3',label:'CHAPTER 03',name:T('고대의 숲'),place:T('엘렌 숲'),map:'forest',battles:8,soldiers:2,bless:[3,6],diff:[1.34,1.88,.855],ease:{4:.92,5:.85,6:.78},
  names:[T('정령의 속삭임'),T('오염된 뿌리'),T('오염된 샘'),T('숲의 샘을 지켜라'),T('가시 덩굴 길'),T('늪의 사냥꾼'),T('숲의 심장')],
  intro:[['루나','정령들이 울고 있어요. 에테르의 흐름이 뒤틀렸어요.'],['리아','이 숲의 노래… 어디선가 들었어.'],['루나','당신을 두려워하는 게 아니에요. 기다리고 있었던 거예요.']],
  outro:[['루나','수호목이 잠들었어요. 숲이 다시 숨을 쉬어요.'],['카일','다음은 왕도야. 답을 아는 사람이 거기 있어.']]},
 {id:'c4',label:'CHAPTER 04',name:T('왕도의 그림자'),place:T('왕도 레온'),map:'city',battles:10,soldiers:1,bless:[3,6,9],diff:[1.215,1.93,.91],
  names:[T('지붕 위의 추적'),T('그림자 문서'),T('밤의 연락망'),T('봉인된 기록'),T('골목의 석궁'),T('지하 서고'),T('망령의 회랑'),T('왕의 침묵'),T('재상의 호위대')],
  intro:[['네로','왕궁 기록에 네 이름이 있더라. 백 년 전 문서에.'],['리아','내가… 백 년 전에?'],['네로','답을 원하면 지하 서고로 와. 경비병들은 알아서 피하고.']],
  outro:[['네로','재상은 그림자였어. 진짜는 북쪽에 있다.'],['브란','두 왕국이 움직이기 전에 평원으로 가야 한다.']]},
 {id:'c5',label:'CHAPTER 05',name:T('두 왕국'),place:T('벨른 평원'),map:'plain',battles:10,soldiers:1,bless:[3,6,9],diff:[1.57,1.82,1.14],ease:{7:.9},
  names:[T('갈라진 깃발'),T('갈라진 전선'),T('약탈자의 길'),T('연합의 방어선'),T('모래바람'),T('황혼의 추적'),T('포격 진지'),T('강철의 행군'),T('새벽의 진군')],
  intro:[['브란','두 왕국이 등을 돌린 사이 제국은 코어를 깨우고 있다.'],['세라','왕들이 못 정하면 우리가 길을 열면 돼.'],['카일','사람들을 지키자. 어느 깃발 아래에 있든.']],
  outro:[['세라','골렘이 멈췄어. 저 안에… 아르카의 문양이 있어.'],['리아','유적으로 가야 해. 내가 무엇이었는지 거기 있어.']]},
 {id:'c6',label:'CHAPTER 06',name:T('아르카 유적'),place:T('아르카 외곽'),map:'ruins',battles:10,soldiers:1,bless:[3,6,9],diff:[1.638,1.75,.57],
  names:[T('강철의 기억'),T('무너진 수로'),T('에테르 수로'),T('불씨의 통로'),T('물안개 회랑'),T('잠든 골렘'),T('파수꾼의 길'),T('수정 정원'),T('봉인의 문')],
  intro:[['리아','나는 병기가 아니야. 병기를 멈추기 위한 열쇠였어.'],['루나','그렇다면 이번에도 멈출 수 있어요.'],['카일','과거가 널 정하게 두지 마. 지금의 선택은 네 거야.']],
  outro:[['리아','감시자가 꺼졌어. 문이 열려.'],['네로','그리고 나쁜 소식. 우리 좌표가 새고 있었어.']]},
 {id:'c7',label:'CHAPTER 07',name:T('배신자'),place:T('검은 첨탑'),map:'tower',battles:10,soldiers:1,bless:[3,6,9],diff:[2.408,1.8,.46],
  names:[T('부서진 맹세'),T('배신자의 흔적'),T('거짓된 명령'),T('나선 계단'),T('폭풍의 층'),T('망령의 층'),T('검은 숲의 그림자'),T('첨탑의 진실'),T('대공의 날개')],
  intro:[['네로','연합군의 좌표를 넘긴 건 왕의 고문이었어.'],['브란','우리를 미끼로 썼다는 건가.'],['리아','코어가 모든 전장의 에테르를 흡수하고 있어. 전쟁 자체가 함정이야.']],
  outro:[['카일','대공이 떨어졌다. 남은 건 수도뿐이야.'],['세라','성문이 보여. 이젠 물러설 곳이 없어.']]},
 {id:'c8',label:'CHAPTER 08',name:T('제국 수도'),place:T('북부 제국 아스켈'),map:'capital',battles:10,soldiers:1,bless:[3,6,9],diff:[2.035,1.88,.41],
  names:[T('제국의 성문'),T('수도의 피난길'),T('불타는 거리'),T('황혼의 광장'),T('근위 석궁대'),T('화염 포격'),T('강철 근위대'),T('왕좌의 계단'),T('왕좌 너머')],
  intro:[['세라','성문이 열렸어. 이젠 물러설 곳이 없어.'],['카일','우린 제국을 무너뜨리러 온 게 아니야. 전쟁을 끝내러 왔어.'],['리아','코어의 목소리가 가까워지고 있어. 서둘러야 해.']],
  outro:[['카일','황제는 이미 오래전에 코어의 그림자였어.'],['리아','아래로 내려가는 길이 열렸어. 마지막이야.']]},
 {id:'final',label:'FINAL',name:T('마지막 아르카'),place:T('코어의 심층'),map:'core',battles:10,soldiers:1,bless:[3,6,9],diff:[2.059,1.82,.738],
  names:[T('기억의 회랑'),T('마지막 에테르'),T('수정의 파도'),T('불과 물의 방'),T('바람의 방'),T('골렘의 무덤'),T('비룡의 둥지'),T('여섯 개의 빛'),T('심층의 문')],
  intro:[['리아','다시 나를 봉인하면 모든 걸 멈출 수 있어.'],['카일','그건 백 년 전의 답이야. 이번에는 혼자가 아니잖아.'],['리아','응. 이번에는… 모두 함께 돌아가자.']],
  outro:[['리아','코어가 잠들었어. 이번에는… 나도 여기 있어.'],['카일','돌아가자. 모두 함께.']]}
];
// 1.8.8 (owner): later chapters pay more gold (kills and battle bonuses) so heroes reach ★4–5 by the boss; monsters were re-strengthened to match.
const GOLD_MUL=Object.assign({c4:1.1,c5:1.15,c6:1.2,c7:1.25,c8:1.3,final:1.5},typeof process!=='undefined'&&process.env&&process.env.GOLDMUL?JSON.parse(process.env.GOLDMUL):{});
const START_MUL=Object.assign({c4:1.4,c5:1.6,c6:1.9,c7:2.3,c8:2.6,final:2.9},typeof process!=='undefined'&&process.env&&process.env.STARTMUL?JSON.parse(process.env.STARTMUL):{});
for(const d of CHAPTER_DEFS){d.goldMul=GOLD_MUL[d.id]||1;d.startMul=START_MUL[d.id]||1;}
// 명당 종류 (1.7.48): every attempt at a chapter draws one road spot and one pedestal spot, each with a random kind from its pool
// (two different kinds). The numbers are read by sim.js; VANTAGE_ROAD/HIGH are the pools.
const VANTAGE_TYPES={
 fire:{icon:'🔥',name:T('화력의 명당'),desc:T('피해 +40%'),tip:T('가장 센 공격수를 세우세요'),color:0xff7a3d,css:'#ff9a5c',dmg:1.4},
 awake:{icon:'⚡',name:T('각성의 명당'),desc:T('필살기 충전 ×2'),tip:T('필살기를 자주 쓸 영웅을 세우세요 — 보스전에서 특히 강합니다'),color:0xffe14a,css:'#ffe66b',rate:2},
 guard:{icon:'🛡',name:T('수호의 명당'),desc:T('받는 피해 −40% · 붙잡기 +1'),tip:T('브란·카일 같은 탱커를 세워 몬스터를 오래 붙잡으세요'),color:0x6fc8ff,css:'#8fd8ff',taken:.6,block:1},
 hawk:{icon:'🎯',name:T('매의 눈 명당'),desc:T('사거리 +1.5칸 · 피해 +15%'),tip:T('세라·리아를 세우면 길 여러 구간을 한꺼번에 노립니다'),color:0x8ff07a,css:'#a8f59a',range:1.5,dmg:1.15},
 gold:{icon:'💰',name:T('황금의 명당'),desc:T('이 자리에서 처치하면 골드 +50%'),tip:T('일찍 세울수록 골드가 쌓여 랭크업이 빨라집니다'),color:0xf2cf72,css:'#ffe08a',gold:.5}};
const VANTAGE_ROAD=['fire','awake','guard','gold'],VANTAGE_HIGH=['fire','awake','hawk','gold'];
const JOIN=['kyle','ria','militia','hunter','apprentice'],JOIN_AT={1:['bran','shield'],2:['sera'],3:['luna','acolyte'],4:['nero']};
// Battle tuning by battle number (0-based): monster HP, attack and the size of the wave (in base-HP points).
const GROUP_GAP=5,FINAL_HP=+((typeof process!=='undefined'&&process.env&&process.env.FINAL_HP)||.44);   // 1.7.46: monster HP in the final battle (its escort is all elites)
const tuneHp=i=>1+.28*i+.011*i*i,tuneAtk=i=>1+.045*i,waveBudget=i=>300+240*i+12*i*i;
const sortPool=list=>list.slice().sort((a,b)=>MONSTERS[a].hp*MONSTERS[a].move-MONSTERS[b].hp*MONSTERS[b].move);
// One battle of chapter `index` (battle i). rand is the chapter's generator, so calling this in order gives the same chapters as before.
// o (endless mode): boss = force a boss battle, budget = wave size multiplier, bosses = BOSSES indices sent together.
function makeBattle(def,index,i,rand,pool,paths,o={}){const boss=o.boss??(i===def.battles-1),frac=def.battles>1?i/(def.battles-1):1,avail=pool.slice(0,Math.min(pool.length,2+Math.ceil(frac*(pool.length-2)))),groups=2+Math.min(3,Math.round(frac*3)),budget=waveBudget(i)*(boss?.75:1)*(o.budget||1),waves=[];
  let prevEl=null,prevEnd=-99,prevMove=0,bossAt=0;
  for(let j=0;j<groups;j++){// groups of one kind each; the next group prefers a different element, so a battle brings several
   let kind=j===groups-1?avail[avail.length-1]:avail[Math.floor(rand()*avail.length)];if(j<groups-1&&MONSTERS[kind].element===prevEl){const alt=avail.filter(k=>MONSTERS[k].element!==prevEl);if(alt.length)kind=alt[Math.floor(rand()*alt.length)];}prevEl=MONSTERS[kind].element||null;
   const m=MONSTERS[kind],count=Math.max(2,Math.round(budget/groups/m.hp/2)),gap=+((.55+1.9/m.move*(.8+rand()*.4))*1.7).toFixed(2);
   // 1.7.21: a group starts at least GROUP_GAP s after the previous group's last monster, and later still when it is faster, so it does not
   // catch up within the first half of the road (~15 tiles) — groups of different elements stay visibly apart
   const catchUp=prevMove&&m.move>prevMove?Math.min(10,15/(prevMove*MOVE_SPEED)-15/(m.move*MOVE_SPEED)):0,start=Math.max(+(j*6.5+rand()*2).toFixed(1),j?+(prevEnd+GROUP_GAP+catchUp).toFixed(1):0);
   const fin=boss&&index===CHAPTER_DEFS.length-1;   // 1.7.46: the final battle's escort is all elites, a third as many
   const cnt=fin?Math.max(2,Math.round(count/3)):count,g2=fin?+(gap*1.4).toFixed(2):gap,fl=fin?'elite':null;
   // 1.7.53 (owner): the boss marches inside its last group — front escort, the boss, back escort in one line (+50% escort in all)
   if(boss&&j===groups-1){const esc=index<=2?.4:.75,front=Math.max(1,Math.ceil(cnt*esc)),back=Math.max(1,Math.ceil(cnt*esc));   // 1.8.4 (owner): lighter escort in 서장–2장
   waves.push([kind,front,g2,start,fl,0]);bossAt=+(start+front*g2).toFixed(1);waves.push([kind,back,g2,+(bossAt+g2*1.3).toFixed(1),fl,0]);prevEnd=bossAt+back*g2;prevMove=m.move;continue;}
   waves.push([kind,cnt,g2,start,fl,j%paths]);prevEnd=start+(count-1)*gap;prevMove=m.move;}
  // elites from the 4th battle on (1.7.32: a 3rd-battle elite ghost/flyer leaked before any 필살기 could be charged)
  if(!boss&&i>=3&&(i%2===1||frac>.6)){const kind=avail[Math.max(0,avail.length-1-Math.floor(rand()*2))];waves.push([kind,frac>.7?2:1,3,+(groups*4+rand()*3).toFixed(1),'elite',Math.floor(rand()*paths)]);}
  // 1.7.45: the boss comes last, after its escort (it used to walk out 10 s in and melt at the gate)
  if(boss)for(let k=0;k<(o.bosses||[0]).length;k++)waves.push([(o.bosses||[0])[k],1,0,+(bossAt+k*7).toFixed(1),'boss',0]);
  return {name:boss?BOSSES[index].name:def.names[i]||T`전투 ${i+1}`,boss,final:boss&&index===CHAPTER_DEFS.length-1,slow:boss&&index===CHAPTER_DEFS.length-1?.7:1,tune:[+(tuneHp(i)*def.diff[0]*2*(i===0?.6:i===1?.75:1)*(!boss&&def.ease&&def.ease[i]||1)*(boss&&index===CHAPTER_DEFS.length-1?FINAL_HP:1)).toFixed(3),+(tuneAtk(i)*def.diff[1]*(1+.06*index)).toFixed(3)],waves};}
function buildChapter(def,index){
 const roster=JOIN.slice();for(let c=1;c<=index;c++)if(JOIN_AT[c])roster.push(...JOIN_AT[c]);
 const rand=seeded(index*7919+101),pool=sortPool(POOLS[index]),paths=MAPS[def.map].paths.length,battles=[];
 for(let i=0;i<def.battles;i++)battles.push(makeBattle(def,index,i,rand,pool,paths));
 const b=BOSSES[index];
 return {...def,index,roster,bossScale:def.diff[2]??1,startGold:Math.round((150+15*index)*(def.startMul||1)),life:10,battles,boss:b,bossIntro:[['리아',`${b.name}… 엄청난 기운이야!`],['카일',b.hint]]};
}
const CHAPTERS=CHAPTER_DEFS.map(buildChapter);

// ── 무한 모드 (1.9.0, docs/ENDLESS.md) ───────────────────────────────────────────────────────────────
// 2 waves = 1 stage: odd waves are ordinary monsters, even waves a boss. Lap 1 (waves 1–20) walks the chapters in order (stage k = chapter k's
// monsters, battle tuning and boss); from lap 2 the bosses come two (then three) at once and everything keeps growing.
// Each wave reuses the story battle builder (makeBattle) so the numbers come from the tuned chapters; ENDLESS.hp / stageHp scale them.
const envNum=(k,d)=>{const v=typeof process!=='undefined'&&process.env?process.env[k]:undefined;return v!=null&&v!==''?+v:d;};
// maps: always open (1.9.5, owner: endless is open from the start, the player picks the battlefield); secret: endless-only battlefields that
// open when the story's final chapter is cleared (none yet — add map ids here as they are painted)
// info: one line per battlefield for the choice screen; added = the version a secret battlefield arrived in (newest first on the screen)
const ENDLESS_INFO={city:{blurb:T('두 갈래 길이 성문 앞에서 합쳐지는 가을 왕도')},ruins:{blurb:T('폭포와 물길이 흐르는 정글 유적의 긴 굽잇길')},core:{blurb:T('수정 동굴 깊은 곳, 아르카 코어로 내려가는 길')},
 starsea:{blurb:T('양쪽 차원의 틈에서 쏟아지는 적 — 블랙홀 곁 별길을 지켜라'),added:'1.9.7',hp:1.1},abyss:{blurb:T('해구를 넘는 네 개의 산호 다리 — 다리목을 지켜라'),added:'1.9.7',hp:1.1},
 desk:{blurb:T('거인이 잠든 사이, 책상 위의 작은 방어전 · 서랍 쥐구멍 주의'),added:'1.9.7',hp:1.1},
 frost:{blurb:T('세 줄기 눈길을 따라 길게 내려오는 적 · 눈더미에 발이 묶인다'),added:'1.9.15',hp:1.16,ease:{8:.8}},inferno:{blurb:T('용암 호수를 감도는 나선 끝, 한가운데의 수정을 지켜라'),added:'1.9.15',hp:0.97,ease:{16:.85,20:.8}},
 skyisle:{blurb:T('구름 위 세 섬을 잇는 여섯 개의 밧줄 다리'),added:'1.9.15',hp:1.2},clock:{blurb:T('시곗바늘 길이 스스로를 가로지르는 교차로'),added:'1.9.17',hp:1.34,ease:{8:.8,16:.85}},
 mushroom:{blurb:T('옆구리로 들어와 숲 전체를 휘감는 포자의 길'),added:'1.9.17',hp:1.34,ease:{8:.8,16:.85}},dragon:{blurb:T('두 무덤길이 용의 갈비뼈 아래에서 만난다'),added:'1.9.17',hp:0.96,ease:{20:.8}},
 ghostship:{blurb:T('갑판을 한 바퀴 돌아 선실의 수정으로 — 바다엔 설 곳이 없다'),added:'1.9.17',hp:1.36,ease:{8:.7}},dune:{blurb:T('오아시스 사이 긴 모래길 · 흐르는 모래 주의'),added:'1.9.17',hp:1.07,ease:{8:.8,20:.78}}};
const ENDLESS_MEDALS=[10,20,30];   // 전장 정복 메달: best wave reached on that battlefield (bronze / silver = first lap / gold)
// unlock (1.9.20, owner): a secret battlefield opens when this story chapter is first cleared — one per chapter 1–8, the last three with FINAL
const ENDLESS_UNLOCK={frost:'c1',skyisle:'c2',mushroom:'c3',dune:'c4',clock:'c5',ghostship:'c6',abyss:'c7',desk:'c8',starsea:'final',inferno:'final',dragon:'final'};
const ENDLESS={maps:['city','ruins','core'],unlock:ENDLESS_UNLOCK,secret:['starsea','abyss','desk','frost','inferno','skyisle','clock','mushroom','dragon','ghostship','dune'],heroes:['kyle','ria'],soldiers:SOLDIER_ORDER,life:10,potions:10,gold:envNum('ENDLESS_GOLD',250),slots:1,prep:10,bossLife:3,maxSlots:4,
 hp:envNum('ENDLESS_HP',1),stageHp:typeof process!=='undefined'&&process.env&&process.env.ENDLESS_STAGE?JSON.parse(process.env.ENDLESS_STAGE):[1,1,1.05,1.15,1.25,1.1,.95,.85,.85,.85],lapGrow:envNum('ENDLESS_LAP',1.12),bossBudget:envNum('ENDLESS_BB',.45),oddBudget:envNum('ENDLESS_OB',.8),oddBattle:.6,squeeze:envNum('ENDLESS_SQ',.6),bossHp:envNum('ENDLESS_BHP',.5),gapMul:envNum('ENDLESS_GAP',.8),
 // gold (1.9.2, owner: late runs ended with 10,000+ unspent; cheap early ranks, steep late ones): rank-ups × rankMul[rank reached − 2]
 // (★2 .7, ★3 .8, ★4 ×2, ★5 ×3) and each hero already at ★5 makes the next ★5 r5Step (+45%) dearer; hero rank cards stop at ★cardCap (4).
 // Reward knobs goldK/goldFrom/goldTo/goldMin/goldLap/cardGold were tried (late kill gold cut to 40%) but the owner chose prices; left at 1.
 goldK:envNum('ENDLESS_KG',1),cardCap:envNum('ENDLESS_CAP',4),r5Step:envNum('ENDLESS_R5',.45),goldFrom:envNum('ENDLESS_GF',8),goldTo:envNum('ENDLESS_GT',15),goldMin:envNum('ENDLESS_GM',1),goldLap:envNum('ENDLESS_GL',1),cardGold:envNum('ENDLESS_CG',1),rankMul:typeof process!=='undefined'&&process.env&&process.env.ENDLESS_RM?JSON.parse(process.env.ENDLESS_RM):[.7,.8,2,3]};
function makeEndless(o){const seed=(o&&o.seed)|0,map=(o&&o.map)||ENDLESS.maps[seed%ENDLESS.maps.length];
 const ch={endless:true,id:'endless',label:'ENDLESS',name:T('무한 모드'),place:T('끝없는 아르카'),map,seed,index:0,roster:ENDLESS.heroes.concat(ENDLESS.soldiers),soldiers:ENDLESS.slots,
  bless:[],goldMul:1,bossScale:1,startGold:ENDLESS.gold,life:ENDLESS.life,prep:ENDLESS.prep,battles:[],boss:BOSSES[0],names:[]};
 ch.battle=i=>ch.battles[i]||(ch.battles[i]=endlessBattle(ch,i));return ch;}
function endlessBattle(ch,i){const n=i+1,lap=Math.floor(i/20),k=Math.floor((i%20)/2),boss=n%2===0,rand=seeded(ch.seed*131+i*7919+17),paths=MAPS[ch.map].paths.length;
 // lap 1: chapter k. later laps: chapters 5–8 in turn for the numbers, monsters mixed with the final chapter's
 const ci=lap===0?k:5+(k%4),def=CHAPTER_DEFS[ci],pool=lap===0?sortPool(POOLS[ci]):sortPool([...new Set([...POOLS[ci],...POOLS[9]])]);
 let bosses=[k];if(lap>0){const others=[...Array(10).keys()].filter(b=>b!==k);while(bosses.length<Math.min(3,lap+1)&&others.length)bosses.push(others.splice(Math.floor(rand()*others.length),1)[0]);}
 const j=boss?def.battles-1:i===0?0:Math.max(1,Math.round((def.battles-1)*ENDLESS.oddBattle));   // wave 1 = the prologue's first battle
 const b=makeBattle(def,ci,j,rand,pool,paths,{boss,budget:boss?ENDLESS.bossBudget:ENDLESS.oddBudget,bosses});
 const grow=ENDLESS.hp*ENDLESS.stageHp[k]*envNum('ENDLESS_MAPHP',(ENDLESS_INFO[ch.map]||{}).hp||1)*(lap?Math.pow(ENDLESS.lapGrow,(i-19)/2)*1.25:1);
 b.tune=[+(b.tune[0]*grow).toFixed(3),+(b.tune[1]*(lap?Math.pow(1.03,(i-19)/2):1)).toFixed(3)];
 b.name=boss?bosses.map(x=>BOSSES[x].name).join(' · '):T`웨이브 ${n}`;b.wave=n;b.lap=lap;b.stage=k;b.chapter=ci;b.goldMul=GOLD_MUL[def.id]||1;b.bosses=boss?bosses:[];
 // boss HP base per boss: the story formula of its own chapter; several at once share the load
 b.bossHp={};for(const x of b.bosses)b.bossHp[x]=(900+240*x)*(CHAPTER_DEFS[x].diff[2]??1)*(b.bosses.length>1?.8:1)*ENDLESS.bossHp;
 // per-battlefield easing of single waves (owner: a wave that is much harder on one map than elsewhere), monsters and boss alike
 const ez=lap===0&&((ENDLESS_INFO[ch.map]||{}).ease||{})[n];if(ez){b.tune[0]=+(b.tune[0]*ez).toFixed(3);for(const x in b.bossHp)b.bossHp[x]*=ez;}
 if(lap>0){b.final=false;b.slow=1;}
 // shorter waves than the story (owner: ~20 min for lap 1): groups come out closer together
 for(const w of b.waves){w[3]=+(w[3]*ENDLESS.squeeze).toFixed(1);if(w[4]!=='boss')w[2]=+(w[2]*ENDLESS.gapMul).toFixed(2);}
 return b;}

// ── Blessings (pick 1 of 3 between battles) ─────────────────────────────────────────────────────────
const BLESSINGS=[
 {id:'ember',name:T('꺼지지 않는 불씨'),desc:T('화상·독 피해 +50%'),mod:{burn:.5}},
 {id:'recruit',name:T('연합의 지원'),desc:T('병사 배치·랭크업 비용 −20%'),mod:{soldierCost:.2}},
 {id:'crystal',name:T('수정의 가호'),desc:T('수정 생명 +3'),life:3},
 {id:'guard',name:T('굳건한 발'),desc:T('근접 영웅이 붙잡는 적 +1'),mod:{heroBlock:1}},
 {id:'bounty',name:T('현상금'),desc:T('처치 골드 +20%'),mod:{bounty:.2}},
 {id:'tempo',name:T('전장의 박자'),desc:T('모든 아군 공격 속도 +12%'),mod:{haste:.12}},
 {id:'sight',name:T('매의 눈'),desc:T('원거리 아군 사거리 +0.5칸'),mod:{range:.5}},
 {id:'focus',name:T('에테르 순환'),desc:T('스킬·필살기 재사용 시간 −20%'),mod:{cdr:.2}},
 {id:'purse',name:T('숨겨둔 금화'),desc:T('즉시 골드 +120'),gold:120},
 {id:'drill',name:T('실전 훈련'),desc:T('랭크업 비용 −15%'),mod:{rankCost:.15}},
 {id:'armor',name:T('단단한 갑옷'),desc:T('아군이 받는 피해 −15%'),mod:{armor:.15}},
 {id:'mire',name:T('끈적한 발밑'),desc:T('붙잡힌 적이 20% 더 느려짐'),mod:{grip:.2}}
];

// ── Arca legacies (permanent) ───────────────────────────────────────────────────────────────────────
// Picked 1 of 3 after clearing a chapter and kept for every later chapter. Each chapter holds one legacy slot:
// clearing a chapter again lets the player swap that slot's pick, so the total never exceeds one per chapter.
// max = how many times the same legacy can stack across chapters. hero:'x' entries appear once that hero has joined.
const LEGACIES=[
 {id:'heroPower',icon:'⚔',name:T('영웅의 단련'),desc:T('모든 영웅 공격·마법 +8%'),max:3},
 {id:'heroHp',icon:'❤',name:T('강철 의지'),desc:T('모든 영웅 최대 HP +12%'),max:3},
 {id:'soldierPower',icon:'🪖',name:T('연합군 훈련'),desc:T('병사 공격·마법·HP +12%'),max:3},
 {id:'startGold',icon:'💰',name:T('전쟁 자금'),desc:T('장 시작 골드 +60'),max:3},
 {id:'life',icon:'💎',name:T('수정 강화'),desc:T('수정 생명 +2 · 체력 물약 +1'),max:3},
 {id:'command',icon:'🪖',name:T('지휘관의 위엄'),desc:T('병사 자리 +1 · 병사 비용 −10%'),max:2},
 {id:'rankDisc',icon:'⭐',name:T('숙련의 비결'),desc:T('랭크업 비용 −8%'),max:3},
 {id:'redeploy',icon:'⏱',name:T('신속한 전개'),desc:T('영웅 재배치 대기 시간 −25%'),max:2},
 {id:'starter',icon:'🌟',name:T('준비된 영웅'),desc:T('장마다 처음 배치하는 영웅 1명이 ★2로 시작'),max:1},
 {id:'blessChoices',icon:'✨',name:T('에테르 친화'),desc:T('에테르 축복 선택지 4개'),max:1},
 {id:'ultCdr',icon:'💥',name:T('필살기 각성'),desc:T('필살기 재사용 시간 −15%'),max:2},
 {id:'affinity',icon:'🔥',name:T('원소 숙련'),desc:T('상성이 맞을 때 피해 ×1.25 → ×1.4'),max:2},
 {id:'bounty',icon:'🪙',name:T('약탈 본능'),desc:T('처치 골드 +10%'),max:3},
 ...['kyle','ria','bran','sera','luna','nero'].map(id=>({id:'hero_'+id,hero:id,icon:'👑',name:T`${UNITS[id].name}의 각성`,desc:T`${UNITS[id].name} 공격·마법·HP +15%`,max:2}))
];
// Three (or `n`) legacies to offer after clearing chapter `index`, never one already at its cap. counts = {id: times taken}.
function legacyOffer(counts,index,rand,n=3){const roster=CHAPTERS[index].roster,pool=LEGACIES.filter(l=>(counts[l.id]||0)<l.max&&(!l.hero||roster.includes(l.hero))),pick=[];
 while(pick.length<n&&pool.length)pick.push(pool.splice(Math.floor(rand()*pool.length),1)[0].id);return pick;}
// The legacies an ordinary player would hold on reaching `chapter`: one per earlier chapter, taking the first of each
// offer in this order of preference. Used by the balance bot and by developer mode.
const LEGACY_PREF=['heroPower','command','heroHp','startGold','soldierPower','life','rankDisc','hero_kyle','hero_ria','bounty','affinity','ultCdr','redeploy','starter','blessChoices'];
function typicalLegacy(chapter,seed=1){const rand=seeded(seed*31+7),picks={};for(let c=0;c<chapter;c++){const offer=legacyOffer(legacyCounts(picks),c,rand);picks[c]=offer.slice().sort((a,b)=>{const ia=LEGACY_PREF.indexOf(a),ib=LEGACY_PREF.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib);})[0];}return legacyCounts(picks);}
// Soldiers' attack and magic are multiplied by this (1.3.0): without it they dealt only ~3% of a hero's damage.
const SOLDIER_POWER=3.2;
// Stat multipliers a unit gets from Arca legacies (legacy = {id: times taken}). Shared by sim.refresh and the clear summary.
function legacyScale(id,legacy){const L=k=>(legacy&&legacy[k])||0,hero=UNITS[id].kind==='hero',own=hero?.15*L('hero_'+id):0;
 return {pw:(1+(hero?.08*L('heroPower'):.12*L('soldierPower'))+own)*(hero?1:SOLDIER_POWER),hpm:1+(hero?.12*L('heroHp'):.12*L('soldierPower'))+own};}
// A unit's ★1 numbers with those legacies (the same formula as sim.refresh at rank 1).
function unitStats(id,legacy){const d=UNITS[id],{pw,hpm}=legacyScale(id,legacy);return {hp:Math.round(d.hp*hpm),atk:d.atk*pw,mag:d.mag*pw};}
const legacyCounts=picks=>{const c={};for(const k in picks||{})if(picks[k])c[picks[k]]=(c[picks[k]]||0)+1;return c;};

// Painted battlefield backgrounds (art/<map>.webp). Each is drawn over the guide picture from tools/make-guides.js:
// a 9:16 frame (map width + 1 tile across, centred on the field) seen from the game camera. rect = where that frame lies
// inside the painting, as fractions [left, top, right, bottom] (tools/fit-art.py measures it). bg = colour beyond the painting.
// Maps without a painting keep the three.js terrain.
// World map (chapter select): the painting (art/world.webp, 9:16) and where each chapter's stop sits on it, as [x%, y%] from the
// top-left. Until the painting arrives, file is null and the game draws a placeholder map with the same stops.
const WORLD_MAP={file:'art/world.webp',stops:[[48.9,88.3],[70.8,80.4],[29,72.5],[70.7,63.3],[28.9,54.8],[70.8,45.6],[28.9,37.1],[71.1,27.9],[28.9,20.1],[57,12]],
 tint:['#7fbf6a','#4fb3c4','#e7f0f5','#3f7f4f','#e08a3c','#e6c06a','#2f9f6f','#7a2a22','#4a4f78','#3fd0c8'],
 // number and name colour on each painted pedestal, picked from its region (spring blossom, sea, snow, forest, maple, sand, jungle, lava, lamplight, crystal)
 ink:['#ffc4dd','#8fe9ff','#eef8ff','#b6f28a','#ffae5c','#ffe08a','#6ff0b8','#ff8d5c','#ffd27a','#a8fff2']};
// Legacy altar (legacy view background, art/altar.webp, 9:16): the ten sockets' centres [x%,y%], chapter order (two rows of five).
const ALTAR={file:'art/altar.webp',size:13.2,sockets:[[18.1,37],[34.06,37],[50,37],[66.03,37],[81.85,37],[18.1,46.62],[34.06,46.62],[50,46.62],[66.03,46.62],[81.85,46.62]]};   // measured from the painted gold rings (1.7.30)
// What a legacy adds up to when taken `n` times (for the legacy summary).
function legacyTotal(id,n){const l=LEGACIES.find(v=>v.id===id);if(!l)return '';
 const t={heroPower:T`영웅 공격·마법 +${8*n}%`,heroHp:T`영웅 최대 HP +${12*n}%`,soldierPower:T`병사 공격·마법·HP +${12*n}%`,startGold:T`장 시작 골드 +${60*n}`,life:T`수정 생명 +${2*n} · 물약 +${n}`,
  command:T`병사 자리 +${n} · 병사 비용 −${10*n}%`,rankDisc:T`랭크업 비용 −${8*n}%`,redeploy:T`영웅 재배치 대기 −${25*n}%`,starter:T('장마다 첫 영웅 ★2'),blessChoices:T('에테르 축복 선택지 4개'),ultCdr:T`필살기 재사용 −${15*n}%`,
  affinity:T`상성 피해 ×${(1.25+.15*n).toFixed(2)}`,bounty:T`처치 골드 +${10*n}%`};
 return t[id]||(l.hero?T`${UNITS[l.hero].name} 공격·마법·HP +${15*n}%`:l.desc);}
const MAP_ART={
 prologue:{file:'art/prologue.webp',rect:[0.0000,-0.0023,1.0000,0.9982],bg:'#66832b'},
 fort:{file:'art/fort.webp',rect:[-0.0083,0.0023,1.0017,1.0129],bg:'#618048'},
 river:{file:'art/river.webp',rect:[-0.0042,0.0000,0.9958,1.0005],bg:'#8e9fbe'},
 forest:{file:'art/forest.webp',rect:[-0.0125,-0.0352,0.9975,0.9450],bg:'#314720'},
 city:{file:'art/city.webp',rect:[-0.0042,0.0023,0.9958,0.9929],bg:'#a5562d'},
 plain:{file:'art/plain.webp',rect:[-0.0042,-0.0164,1.0058,0.9841],bg:'#cd914a'},
 ruins:{file:'art/ruins.webp',rect:[0.0000,-0.0023,1.0000,0.9982],bg:'#314c24'},
 tower:{file:'art/tower.webp',rect:[-0.0042,-0.0258,0.9958,0.9747],bg:'#433334'},
 capital:{file:'art/capital.webp',rect:[-0.0083,-0.0399,1.0017,0.9707],bg:'#593c34'},
 core:{file:'art/core.webp',rect:[0.0000,0.0000,1.0000,1.0005],bg:'#262d43'},
 starsea:{file:'art/starsea.webp',rect:[-0.0042,-0.0141,1.0058,0.9467],bg:'#3a315c'},
 desk:{file:'art/desk.webp',rect:[-0.0125,-0.0141,0.9775,0.9467],bg:'#7c4923'},
 abyss:{file:'art/abyss.webp',rect:[-0.0167,-0.0375,1.0033,0.9223],bg:'#146d8a'},
 inferno:{file:'art/inferno.webp',rect:[-0.0042,-0.0305,0.9858,1.0104],bg:'#422120'},
 frost:{file:'art/frost.webp',rect:[0.0208,0.0235,1.0000,0.9563],bg:'#87a7db'},
 ghostship:{file:'art/ghostship.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#263231'},
 clock:{file:'art/clock.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#61351f'},
 dragon:{file:'art/dragon.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#504d4b'},
 skyisle:{file:'art/skyisle.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#a1c3a2'},
 dune:{file:'art/dune.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#e3a455'},
 mushroom:{file:'art/mushroom.webp',rect:[0.0000,0.0000,1.0000,1.0000],bg:'#0c4048'}
};
const TDData={T,ENDLESS,ENDLESS_INFO,ENDLESS_MEDALS,makeEndless,VANTAGE_TYPES,VANTAGE_ROAD,VANTAGE_HIGH,WORLD_MAP,ALTAR,legacyTotal,SOLDIER_POWER,MAP_ART,legacyScale,unitStats,RANGED_INTERVAL,RANGED_POWER,MELEE_INTERVAL,MELEE_POWER,GATE_GAP:2,seeded,LEGACIES,legacyOffer,legacyCounts,typicalLegacy,MELEE_GAP:5,SKILLS,UNITS,HERO_ORDER,SOLDIER_ORDER,RANK_COST,RANK_STAT,RANK_GUARD,REFUND,WITHDRAW_CD,DOWN_CD,ENGAGE_SLOW,MONSTERS,MODEL_TRAITS,MOVE_SPEED,ELEMENT_ICON,SCENES,MAPS,CHAPTERS,BOSSES,BLESSINGS};
if(typeof module!=='undefined'&&module.exports)module.exports=TDData;else root.TDData=TDData;
})(typeof window!=='undefined'?window:globalThis);
