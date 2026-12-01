// Checks the English translation (1.8.1). Every player-facing Korean string must be wrapped in T('…') or T`…` and have an entry in
// js/lang-en.js. Run: node tools/i18n-check.js   (needs acorn: npm i --no-save acorn acorn-walk)
// Reports: Korean strings not wrapped in T (except the unused dialogue in data.js), wrapped strings with no English, and English
// entries whose placeholders differ from the Korean.
const fs=require('fs'),path=require('path');let acorn,walk;
try{acorn=require('acorn');walk=require('acorn-walk');}catch(e){console.error('acorn is missing: npm i --no-save acorn acorn-walk');process.exit(2);}
const root=path.join(__dirname,'..'),H=/[가-힣]/,SKIP_PROPS=['intro','outro','bossIntro'];
const win={localStorage:{getItem:()=>'en'},navigator:{language:'en'},document:{documentElement:{},querySelector:()=>null}};
new Function('window','localStorage','navigator','document',fs.readFileSync(path.join(root,'js/lang-en.js'),'utf8'))(win,win.localStorage,win.navigator,win.document);
const EN=win.TD_EN;let unwrapped=0,missing=0,bad=0;const used=new Set();
for(const f of ['js/data.js','js/sim.js','js/game.js']){const src=fs.readFileSync(path.join(root,f),'utf8');const ast=acorn.parse(src,{ecmaVersion:'latest'});
 const skip=[];walk.full(ast,n=>{if(n.type==='Property'&&SKIP_PROPS.includes(n.key&&(n.key.name||n.key.value)))skip.push([n.value.start,n.value.end]);});
 const line=pos=>src.slice(0,pos).split('\n').length;
 walk.fullAncestor(ast,(n,st,anc)=>{const par=anc[anc.length-2];let key=null,wrapped=false;
  if(n.type==='Literal'&&typeof n.value==='string'&&H.test(n.value)){key=n.value;wrapped=par&&par.type==='CallExpression'&&par.callee.name==='T';if(par&&par.type==='Property'&&par.key===n)return;}
  else if(n.type==='TemplateLiteral'&&n.quasis.some(q=>H.test(q.value.cooked))){key=n.quasis.map((q,i)=>(i?'{'+(i-1)+'}':'')+q.value.cooked).join('');wrapped=par&&par.type==='TaggedTemplateExpression'&&par.tag.name==='T';}
  else return;
  if(skip.some(([a,b])=>n.start>=a&&n.end<=b))return;
  if(!wrapped&&/data-l="ko"/.test(key))return; // the language switch shows 한 in both languages
  if(!wrapped){unwrapped++;console.log(`not wrapped  ${f}:${line(n.start)}  ${JSON.stringify(key).slice(0,90)}`);return;}
  used.add(key);if(EN[key]===undefined){missing++;console.log(`no English   ${f}:${line(n.start)}  ${JSON.stringify(key).slice(0,90)}`);return;}
  const ph=s=>(s.match(/\{\d+\}/g)||[]).sort().join();if(ph(key)!==ph(EN[key])){bad++;console.log(`placeholders ${f}:${line(n.start)}  ${JSON.stringify(key).slice(0,90)}`);}});}
const unused=Object.keys(EN).filter(k=>!used.has(k));
console.log(`\n${used.size} strings · not wrapped ${unwrapped} · no English ${missing} · placeholder mismatch ${bad} · unused English entries ${unused.length}`);
if(unused.length)console.log('unused:',unused.slice(0,10).map(s=>JSON.stringify(s).slice(0,40)).join(' | '));
process.exit(unwrapped||missing||bad?1:0);
