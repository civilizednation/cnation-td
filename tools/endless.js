// 무한 모드 balance bot (1.9.0): plays endless runs headless and reports waves cleared, time, life, score and first-lap clears.
//   node tools/endless.js [runs=10] [-v]      BOTS=고수,중수   MAP=city|ruins|core   MAXW=60
const {createSim}=require('../js/sim.js'),D=require('../js/data.js');
const MAXW=+(process.env.MAXW||60);
const BOTSET={'고수':{ult:'expert'},'중수':{ult:'asap',element:'first',vantage:false,shard:'random',cards:'random'}};
const who=process.env.BOT||'고수';process.env.STRAT=JSON.stringify(Object.assign({},BOTSET[who],process.env.STRAT?JSON.parse(process.env.STRAT):{}));
const ORDER=['kyle','hunter','ria','bran','sera','luna','militia','nero','apprentice','shield','acolyte','hunter','militia','apprentice'];
// Strategy knobs for experiments (tools/strategy.js): STRAT='{"meleeFrac":.45,"heroFrac":null,"soldierFrac":null,"ranged":"cover","ult":"smart","upgrade":"balanced","soldiers":true}'
const ST=Object.assign({meleeFrac:.45,heroFrac:null,soldierFrac:null,ranged:'cover',ult:'smart',upgrade:'balanced',soldiers:true,vantage:true,element:'best',shard:'smart'},process.env.STRAT?JSON.parse(process.env.STRAT):{});
const CHOICE={kyle:'wind',ria:'fire',bran:'wind',sera:'fire',luna:'fire',nero:'wind'};
// 1.9.8: after a new 명당 the bot moves its highest-rank fitting hero onto each spot (free move, swaps allowed).
function relocate(S){for(const v of S.vantage||[]){if(S.units.some(u=>u.c===v.c&&u.r===v.r&&u.vantage&&D.UNITS[u.def].kind==='hero'))continue;
 const c=S.units.filter(u=>D.UNITS[u.def].melee===(v.kind==='melee')).sort((a,b)=>(D.UNITS[b.def].kind==='hero')-(D.UNITS[a.def].kind==='hero')||b.rank-a.rank);
 for(const u of c)if(!S.move(u.id,v.c,v.r))break;}S.endRelocate();}
function bestTile(S,def){const d=D.UNITS[def],map=S.map,roads=map.tiles.filter(t=>t.road);let best=null;
 for(const t of map.tiles){const err=S.canDeploy(def,t.c,t.r);if(err)continue;let score=0;
  if(d.melee){if(!t.road)continue;const at=Object.values(t.pd)[0],total=map.paths[Object.keys(t.pd)[0]].total,frac=at/total;
   for(const u of S.units)if(!D.UNITS[u.def].melee&&Math.hypot(u.x-t.c,u.y-t.r)<=u.range+.3)score+=2;
   for(const q of roads)if(q.terrain==='swamp'||q.terrain==='sand'){const qd=Object.values(q.pd)[0];if(qd<at&&at-qd<=2)score+=1.5;}
   score+=Object.keys(t.pd).length>1||Object.values(t.pds||{}).some(a=>a.length>1)?3:0;const want=(d.kind==='hero'?ST.heroFrac:ST.soldierFrac)??ST.meleeFrac;score-=Math.abs(frac-want)*4;for(const u of S.units)if(D.UNITS[u.def].melee&&Math.hypot(u.x-t.c,u.y-t.r)<2.5)score-=3;}
  else if(def==='luna'||def==='acolyte'){for(const u of S.units)if(D.UNITS[u.def].melee&&Math.hypot(u.x-t.c,u.y-t.r)<=d.range+.3)score+=3;for(const u of S.units)if(Math.hypot(u.x-t.c,u.y-t.r)<=2)score+=.5;}
  else if(ST.ranged==='random'){score=Math.random();}
  else if(ST.ranged==='entrance'||ST.ranged==='exit'){let near=99,at=0;for(const q of roads){const dd=Math.hypot(q.c-t.c,q.r-t.r);if(dd<near){near=dd;at=Object.values(q.pd)[0]/map.paths[Object.keys(q.pd)[0]].total;}}score=(ST.ranged==='entrance'?1-at:at)*10-near;}
  else{const range=d.range+(t.terrain==='high'?.5:0)-(t.terrain==='forest'?.5:0);for(const q of roads){const dd=Math.hypot(q.c-t.c,q.r-t.r);if(dd<=range+.35&&dd>=(d.minRange||0))score+=1+(q.terrain==='swamp'||q.terrain==='sand'?.5:0);}
   for(const u of S.units)if(D.UNITS[u.def].melee&&Math.hypot(u.x-t.c,u.y-t.r)<=range)score+=1.5;}
  if(ST.vantage&&(ST.vantage!=='ranged'||!d.melee)&&(ST.vantage!=='melee'||d.melee)&&S.vantage.some(v=>v.c===t.c&&v.r===t.r))score+=d.melee?(ST.vw??1.2):(ST.vw??1.5);
  if(!best||score>best.score)best={t,score};}
 return best&&best.t;}
// card choice: expert weighs what the run needs; middle takes a random card
function pickCard(S){if(ST.cards==='random')return Math.floor(Math.random()*S.offer.length);
 const heroes=S.chapter.roster.filter(id=>D.UNITS[id].kind==='hero').length,w=c=>{switch(c.kind){
  case 'join':return heroes<4?12:heroes<6?7:0;case 'imprint':return 9;case 'rank2':return 8;case 'rank':return 4+2*(c.to-c.from);case 'srank':return 3;
  case 'legacy':return ['heroPower','heroHp','ultCdr','affinity','command'].includes(c.id)||c.id.startsWith('hero_')?7:4;case 'slot':return 5;case 'shield':return S.battle>=12?7:4;
  case 'life':return S.life<6?8:2;case 'bless':return 4;case 'gold':return 3+(c.gold>150?2:0);case 'potion':return S.potions<3?5:1;}return 0;};
 let best=0;S.offer.forEach((c,i)=>{if(w(c)>w(S.offer[best]))best=i;});return best;}
function play(seed,verbose,map){
 const S=createSim({endless:{seed,map},seed}),plan=ORDER.filter(id=>S.chapter.roster.includes(id)&&(ST.soldiers||D.UNITS[id].kind==='hero')),log=[];let ults=0,last=-1,guard=0,think=0;
 const spend=()=>{
  for(const id in S.hero){const h=S.hero[id];if(!h.keep||h.cd>0||!h.home)continue;let t=S.canDeploy(id,h.home[0],h.home[1])?bestTile(S,id):{c:h.home[0],r:h.home[1]};if(t)S.deploy(id,t.c,t.r);}
  // Each time it can afford something it takes the better deal: one more character, or a rank for one already out.
  for(let n=0;n<10;n++){
   while(plan.length&&(D.UNITS[plan[0]].kind==='hero'?(S.units.some(u=>u.def===plan[0])||S.hero[plan[0]].cd>0||S.hero[plan[0]].keep):!S.slotFree(plan[0])))plan.shift();
   if(ST.soldiers&&!plan.length&&S.slotFree('militia'))plan.push(['hunter','militia','apprentice'][S.soldierCount()%3]);
   const place=plan.length?{cost:S.deployCost(plan[0])*(ST.upgrade==='spreadFirst'?0:1+S.units.length*.1)}:null;
   const up=S.units.map(u=>({u,cost:S.rankCost(u)})).filter(v=>v.cost!=null).filter(v=>ST.upgrade!=='heroesOnly'||S.defOf(v.u).kind==='hero').map(v=>({...v,w:v.cost*(S.defOf(v.u).kind==='hero'?1:1.6)})).sort((a,b)=>a.w-b.w)[0];
   if(place&&(!up||place.cost<=up.w)){if(S.gold<S.deployCost(plan[0]))return;const t=bestTile(S,plan[0]);if(t)S.deploy(plan[0],t.c,t.r);plan.shift();}
   else if(up){if(S.gold<up.cost)return;if(S.rankUp(up.u.id,S.needsChoice(up.u)?CHOICE[up.u.def]:undefined))return;}
   else return;}
 };
 while(S.phase!=='won'&&S.phase!=='lost'&&guard++<6e6){
  if(S.battle>=MAXW)break;
  for(const u of S.units)if(S.hero[u.def])S.hero[u.def].home=[u.c,u.r];
  if(S.phase==='card'){const i=pickCard(S);const c=S.offer[i];if(c.kind==='join'){const k=plan.findIndex(id=>D.UNITS[id].kind!=='hero');plan.splice(k<0?plan.length:k,0,c.hero);}log.cards=(log.cards||[]);log.cards.push(S.battle+':'+c.kind+(c.hero||c.id||(c.def?'-'+c.def+c.to:'')));S.chooseCard(i);continue;}
  if(S.phase==='bless'){if(ST.bless){S.offer=[ST.bless];}S.chooseBlessing(S.offer[0]);continue;}   // STRAT bless:id forces that blessing (reward survey)
  if((think-=1)<=0){think=30;spend();}       // looks at the field about once a second
  if(S.phase==='prep'){if(S.relocate&&!process.env.NOMOVE)relocate(S);spend();if(S.battle!==last){last=S.battle;log.push({b:S.battle+1,gold0:S.gold,life0:S.life,units:S.units.map(u=>u.def.slice(0,2)+u.rank).join(' ')});}S.startBattle();}
  if(S.phase==='battle'&&think===15&&ST.ult!=='never'){const bossOn=S.enemies.some(e=>e.boss);for(const u of S.units)if(u.ult&&u.ultCd<=0&&(ST.ult!=='boss'||bossOn||false)){const s=D.SKILLS[u.ult];let go=false,x,y;
    if(s.aim){const t=S.enemies.slice().sort((a,b)=>b.dist-a.dist)[Math.min(2,S.enemies.length-1)];if(t&&S.enemies.length>=4){go=true;x=t.x;y=t.y;}}
    else if(s.type==='fortress')go=S.units.some(a=>a.hp<a.maxHp*.5);else if(s.type==='heal')go=S.units.filter(a=>a.hp<a.maxHp*.6).length>=2;
    else if(s.pick)go=S.enemies.some(e=>e.boss||e.elite)||S.enemies.length>6;else go=S.enemies.filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<s.area).length>=3;
    // expert (1.7.32): aim the meteor at the densest cluster, hold damage 필살기 for a crowd, an elite/boss or a leak threat, and fire
    // several together to chain them (+15%/+30%)
    if(ST.ult==='expert'&&S.enemies.length&&s.type!=='heal'&&s.type!=='fortress'){const far=e=>{const p=S.map.paths[e.path];return p?e.dist/p.total:0;},W=e=>(e.boss?4:e.elite?2:1)+(e.elite&&far(e)>.55?4:0)+(far(e)>.8?2:0),ready=S.units.filter(v=>v.ult&&v.ultCd<=0&&!['heal','fortress'].includes(D.SKILLS[v.ult].type)).length,
      danger=S.enemies.some(e=>{const p=S.map.paths[e.path];return p&&e.dist>p.total*.82;}),chain=S.time-S.lastUlt<=2.6;let val=0;
     if(s.aim){let best=null;for(const c of S.enemies){const v=S.enemies.filter(e=>Math.hypot(e.x-c.x,e.y-c.y)<=s.area+.2).reduce((a,e)=>a+W(e),0);if(!best||v>best.v)best={v,c};}val=best.v;x=best.c.x;y=best.c.y;}
     else if(s.pick)val=S.enemies.some(e=>e.boss||e.elite)?5:S.enemies.length>=5?4:1;
     else val=S.enemies.filter(e=>Math.hypot(e.x-u.x,e.y-u.y)<s.area+.2).reduce((a,e)=>a+W(e),0);
     go=val>=5||(val>=3&&(danger||chain||ready>=2))||(val>=1&&S.enemies.some(e=>e.boss));}
    if(ST.ult==='asap'&&S.enemies.length){const t=S.enemies.slice().sort((a,b)=>b.dist-a.dist)[0];go=true;if(s.aim){x=t.x;y=t.y;}}
    let el;const els=S.ultElements(u);if(go&&els.length>1&&ST.element==='best'){const cx=x??u.x,cy=y??u.y,near=S.enemies.filter(e=>Math.hypot(e.x-cx,e.y-cy)<3);
     el=els.map(k=>({k,v:near.reduce((a,e)=>a+S.affinity(k,e.element)*(e.boss?4:1),0)})).sort((a,b)=>b.v-a.v)[0].k;}
    if(go&&!S.ult(u.id,x,y,el))ults++;}}
  if(S.phase==='battle'&&think===15&&ST.potion!=='none'&&S.potions>0)for(const u of S.units)if(S.defOf(u).kind==='hero'&&u.hp<u.maxHp*.3&&!S.usePotion(u.id))break;
  if(S.shard&&ST.shard==='smart'){const h=S.units.filter(u=>u.ult&&!u.shardT).sort((a,b)=>b.ultCd-a.ultCd)[0];S.giveShard(h?h.id:null);}
  S.tick(1/30);
  for(const e of S.drain()){if(e.t==='leak')(log.leaks=log.leaks||[]).push(`${S.battle+1}:${e.name}`);if(e.t==='down')(log.downs=log.downs||[]).push(`${S.battle+1}:${e.def}`);if(e.t==='cleared'){const l=log[log.length-1];l.leaks=S.leaks;l.time=Math.round(S.battleTime);}}
 }
 if(verbose){for(const l of log)console.log(`  웨이브 ${String(l.b).padStart(2)}  골드 ${String(l.gold0).padStart(4)}  생명 ${String(l.life0).padStart(2)}  누수 ${l.leaks??'패배'}  ${l.time??'-'}초  [${l.units}]`);console.log('  카드',(log.cards||[]).join(' '));console.log('  누수',(log.leaks||[]).slice(-14).join(', '));console.log('  유산',JSON.stringify(S.legacy));}
 const cleared=S.phase==='lost'?S.battle:S.battle;   // waves cleared
 const at=w=>log.find(l=>l.b===w),hr=l=>{const r=l.units.split(' ').filter(x=>['ky','ri','br','se','lu','ne'].includes(x.slice(0,2))).map(x=>+x.slice(2));return r.length?r.reduce((a,b)=>a+b,0)/6:0;};
 const HE=['ky','ri','br','se','lu','ne'],per=log.map(l=>{const r=l.units.split(' ').filter(x=>HE.includes(x.slice(0,2))).map(x=>+x.slice(2));return {b:l.b,gold:l.gold0,avg:r.length?r.reduce((a,b)=>a+b,0)/r.length:0,max:r.length?Math.max(...r):0,min:r.length?Math.min(...r):0,n:r.length,under:r.filter(x=>x<5).length};});
 return {per,gold:Object.fromEntries([10,15,20,25].filter(at).map(w=>[w,at(w).gold0])),rk:Object.fromEntries([10,15,20,25].filter(at).map(w=>[w,hr(at(w))])),full:(log.find(l=>hr(l)>=5)||{}).b,times:log.map(l=>[l.b,l.time]).filter(x=>x[1]!=null),cleared,life:S.life,score:S.score,min:(S.stats.time+cleared*12)/60,map:S.chapter.map,heroes:S.chapter.roster.filter(id=>D.UNITS[id].kind==='hero').length,ranks:S.units.filter(u=>S.defOf(u).kind==='hero').map(u=>u.rank)};
}
const args=process.argv.slice(2),verbose=args.includes('-v'),runs=+(args.filter(a=>a!=='-v')[0]||10);
const res=[];for(let i=0;i<runs;i++)res.push(play(5000+i*37,verbose&&i===(+process.env.RUN||0),process.env.MAP||null));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,f=(a,d=1)=>`${avg(a).toFixed(d)} (${Math.min(...a).toFixed(d)}~${Math.max(...a).toFixed(d)})`;
console.log(`${who} ${runs}판: 웨이브 ${f(res.map(r=>r.cleared))} · 시간 ${f(res.map(r=>r.min))}분 · 첫 바퀴 완주(최종 보스 처치) ${res.filter(r=>r.cleared>=20).length}/${runs} · 점수 평균 ${Math.round(avg(res.map(r=>r.score)))} · 영웅 수 ${avg(res.map(r=>r.heroes)).toFixed(1)} · 마지막 ★ ${avg(res.map(r=>avg(r.ranks))).toFixed(1)}`);
const wt={};for(const r of res)for(const [w,t] of r.times)(wt[w]=wt[w]||[]).push(t);console.log('  웨이브 시간(초)',Object.entries(wt).map(([w,v])=>`${w}:${Math.round(avg(v))}`).join(' '));
const by={};for(const r of res)(by[r.map]=by[r.map]||[]).push(r.cleared);console.log('  전장별 웨이브',Object.entries(by).map(([k,v])=>`${k} ${avg(v).toFixed(1)}`).join(' · '));
const h={};for(const r of res){const k=r.cleared;h[k]=(h[k]||0)+1;}console.log('  끝난 웨이브',Object.entries(h).map(([k,v])=>`${+k+1}:${v}`).join(' '));
const gw={},rw={};for(const r of res){for(const k in r.gold)(gw[k]=gw[k]||[]).push(r.gold[k]);for(const k in r.rk)(rw[k]=rw[k]||[]).push(r.rk[k]);}
const fl=res.map(r=>r.full).filter(Boolean);
console.log('  남은 골드(웨이브 시작)',Object.entries(gw).map(([k,v])=>`${k}:${Math.round(avg(v))}`).join(' '),'· 영웅 평균 ★(6명 기준)',Object.entries(rw).map(([k,v])=>`${k}:${avg(v).toFixed(1)}`).join(' '),`· 전원 ★5 웨이브 ${fl.length?avg(fl).toFixed(1):'-'} (${fl.length}/${runs}판)`);
if(process.env.TABLE){const MINW=+(process.env.MINW||20),sel=res.filter(r=>r.cleared>=MINW);console.log(`\n웨이브 ${MINW} 이상 간 판 ${sel.length}/${runs} — 웨이브 시작(준비) 때 기준`);
 console.log('웨이브  판수  남은골드 평균(최소~최대)   영웅 평균★  최고★(평균/최대)  최저★  배치 영웅  ★5 미만 영웅');
 for(let w=1;w<=MAXW;w++){const rows=sel.map(r=>r.per.find(p=>p.b===w)).filter(Boolean);if(!rows.length)continue;const g=rows.map(x=>x.gold);
  console.log(`${String(w).padStart(4)}  ${String(rows.length).padStart(4)}  ${String(Math.round(avg(g))).padStart(6)} (${Math.min(...g)}~${Math.max(...g)})`.padEnd(40)+`  ${avg(rows.map(x=>x.avg)).toFixed(2)}      ${avg(rows.map(x=>x.max)).toFixed(1)} / ${Math.max(...rows.map(x=>x.max))}        ${avg(rows.map(x=>x.min)).toFixed(1)}   ${avg(rows.map(x=>x.n)).toFixed(1)}      ${avg(rows.map(x=>x.under)).toFixed(1)}`);}}
