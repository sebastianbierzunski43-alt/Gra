(function(){
if(window.__p100)return;window.__p100=1;
const RK=window.__RK;
if(!RK){console.warn('pack100: brakuje linijki window.__RK w pack99.js');return;}
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KC='brawlRkCard1',KG='brawlRkLbSig1',K1='brawlArenaSave1',KF='brawlFriends1',KA='brawlAcct1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const R=Math.random;
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const REQ={poco:16,bull:40,brock:80,leon:130,crow:190,spike:260,dynamike:350,pam:60,rico:100,piper:150,primo:200,kostka:250,nita:30,stu:170,darryl:230,carl:300,frank:400,napoleon:450,mortis:480,gene:520,max:560,chronos:600,portalka:640,iskra:680};
const TS=[0,3,6,9,12,15,16];
const me=()=>{const f=jget(KF,{}),a=jget(KA,{}),id=String(f.id||'');return{id:/^[A-Z0-9]{6}$/.test(id)?id:'',name:String(a.nick||f.name||'Gracz').slice(0,16)};};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:990;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}
function bt(par,txt,cls,fn,css){const b=el('button','font-size:min(3.6vh,14px);padding:.25em .7em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=fn;return b;}
const snd=(f,d,t,v,s)=>{try{sfx(f,d,t,v,s);}catch(e){}};

/* ---------- KARTY RANKINGOWE ---------- */
const CARDS=[['Karta Brązu','#7a4a22','#e0a070','#c98a56'],['Karta Srebra','#4a5666','#eef2f6','#aab4c0'],['Karta Złota','#a56a00','#ffe05a','#ffc933'],['Karta Platyny','#0b6a5e','#9af5e6','#3ac9b8'],['Karta Diamentu','#1a3aaa','#9fe4ff','#4aa8ff'],['Karta Mistrza','#7a1a6a','#ff9ad0','#c04aa8'],['Karta Legendy','#8a1a0a','#ffd93b','#ff6a1a']];
const cardBg=t=>{const c=CARDS[t]||CARDS[0];return 'radial-gradient(circle at 85% 15%,rgba(255,255,255,.4),transparent 45%),repeating-linear-gradient(115deg,rgba(255,255,255,.08) 0 10px,transparent 10px 22px),linear-gradient(135deg,'+c[1]+','+c[3]+' 55%,'+c[2]+')';};
let CS=Object.assign({card:-1,tier:-1},jget(KC,{}));
const played=()=>RK.S.w+RK.S.l+RK.S.d>0;
const unlockedT=t=>RK.S.peak>=TS[t]&&(t>0||played());
function autoCard(){
 if(!played())return;
 const t=RK.RANKS[RK.S.peak].t;
 if(t>CS.tier){CS.tier=t;CS.card=t;jset(KC,CS);}
}
autoCard();
function styleProf(){
 const L=document.getElementById('acl');if(!L)return;
 const c=L.children[1];
 if(!c||CS.card<0||!unlockedT(CS.card))return;
 c.style.background=cardBg(CS.card);c.style.borderColor=CARDS[CS.card][3];
}
setInterval(()=>{const L=document.getElementById('acl');if(L&&!L.__rk){L.__rk=1;new MutationObserver(styleProf).observe(L,{childList:true});styleProf();}},1500);

/* ---------- TABELA TOP ---------- */
async function submitLb(force){
 if(cheat())return;
 const m=me();if(!m.id)return;
 const body={qid:m.id,nick:m.name,rp:Math.max(0,RK.S.rp|0),rk:RK.rankIdx(),w:RK.S.w|0,l:RK.S.l|0,card:(CS.card>=0&&unlockedT(CS.card))?CS.card:-1};
 if(!played())return;
 const sig=JSON.stringify(body);
 if(!force&&localStorage.getItem(KG)===sig)return;
 try{
  const r=await fetch(SB_URL+'/rest/v1/ranked_lb?on_conflict=qid',{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(Object.assign({updated_at:new Date().toISOString()},body))});
  if(r.ok)localStorage.setItem(KG,sig);
 }catch(e){}
}
const clampRk=v=>Math.max(0,Math.min(RK.NR,v|0));
async function renderTop(C){
 C.innerHTML='';
 const root=el('div','display:flex;flex-direction:column;gap:5px',null,C);root.dataset.xr='1';
 const msg=el('div','font:700 13px Arial,sans-serif;text-align:center;padding:8px','Ładowanie tabeli...',root);
 try{
  await submitLb(true);
  const r=await fetch(SB_URL+'/rest/v1/ranked_lb?select=qid,nick,rp,rk,w,l,card&order=rp.desc,updated_at.asc&limit=50',{headers:{apikey:SB_KEY}});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const d=await r.json();
  if(C.dataset.ext!=='top')return;
  root.innerHTML='';
  el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#7ad8ff','🏆 TOP '+d.length+' GRACZY RANKINGOWYCH',root);
  if(!d.length)el('div','font:700 13px Arial,sans-serif;opacity:.85;padding:10px;text-align:center','Brak wyników. Zagraj mecz rankingowy, żeby pojawić się w tabeli.',root);
  const mid=me().id;let found=false;
  d.forEach((x,i)=>{
   const mine=x.qid===mid;if(mine)found=true;
   const bg=(x.card>=0&&x.card<7)?'linear-gradient(rgba(0,0,0,.38),rgba(0,0,0,.38)),'+cardBg(x.card):'linear-gradient(#2a3a8a,#141c5a)';
   const row=el('div','display:flex;align-items:center;gap:8px;border:3px solid '+(mine?'#ffd93b':'#14102b')+';border-radius:12px;padding:5px 10px;color:#fff;text-shadow:1px 1px 0 #14102b;background:'+bg+(mine?';box-shadow:0 0 10px #ffd93b88':''),null,root);
   el('div','width:2.2em;font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b',i<3?['🥇','🥈','🥉'][i]:'#'+(i+1),row);
   const rk=clampRk(x.rk),cv=el('canvas','width:38px;height:38px;flex:none',null,row);cv.width=cv.height=76;
   try{RK.badge(cv,rk);}catch(e){}
   const m=el('div','flex:1;min-width:0;display:flex;flex-direction:column',null,row);
   el('div','font:900 min(3.8vh,14px) Arial,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',String(x.nick||'Gracz').slice(0,16)+(mine?' (Ty)':''),m);
   el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.9',RK.RANKS[rk].n+' • ✔ '+(x.w|0)+'  ✖ '+(x.l|0),m);
   el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#ffd93b',fmt(x.rp)+' RP',row);
  });
  if(!found&&played()){
   el('div','text-align:center;opacity:.7','•••',root);
   const row=el('div','display:flex;align-items:center;gap:8px;border:3px solid #ffd93b;border-radius:12px;padding:5px 10px;background:linear-gradient(#2a3a8a,#141c5a);color:#fff',null,root);
   el('div','flex:1;font:900 14px Arial,sans-serif',me().name+' (Ty) • '+RK.RANKS[RK.rankIdx()].n,row);
   el('div','font:900 14px Arial,sans-serif;color:#ffd93b',fmt(RK.S.rp)+' RP',row);
  }
 }catch(e){if(C.dataset.ext==='top')msg.textContent='Nie udało się pobrać tabeli: '+(e.message||'sieć')+' (czy tabela ranked_lb istnieje w Supabase?)';}
}

/* ---------- ZAKŁADKA KARTY ---------- */
function previewCard(par,t){
 const c=el('div','border:4px solid '+(CARDS[t]?CARDS[t][3]:'#14102b')+';border-radius:16px;padding:12px;display:flex;align-items:center;gap:12px;color:#fff;text-shadow:1px 1px 0 #14102b;background:'+(t>=0?cardBg(t):'linear-gradient(#2a3a8a,#141c5a)'),null,par);
 const cv=el('canvas','width:min(18vh,84px);height:min(18vh,84px);flex:none',null,c);cv.width=cv.height=168;
 try{RK.badge(cv,RK.rankIdx());}catch(e){}
 const m=el('div','display:flex;flex-direction:column;gap:3px;min-width:0',null,c);
 el('div','font:900 min(5vh,20px) "Arial Black",Impact,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',me().name,m);
 el('div','font:900 min(3.8vh,15px) Arial,sans-serif',RK.RANKS[RK.rankIdx()].n+' • '+fmt(RK.S.rp)+' RP',m);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.9',(t>=0?CARDS[t][0]:'Brak karty')+' • ✔ '+RK.S.w+'  ✖ '+RK.S.l,m);
}
function renderCards(C){
 C.innerHTML='';
 const root=el('div','display:flex;flex-direction:column;gap:8px',null,C);root.dataset.xr='1';
 el('div','font:700 min(3.4vh,13px)/1.4 Arial,sans-serif;opacity:.9','Każda grupa rang odblokowuje kartę rankingową: tło Twojego profilu (ekran Konto gracza) i Twojego wiersza w tabeli TOP.',root);
 previewCard(root,CS.card>=0&&unlockedT(CS.card)?CS.card:-1);
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30vh,150px),1fr));gap:8px',null,root);
 for(let t=0;t<7;t++){
  const own=unlockedT(t),on=CS.card===t;
  const d=el('div','border:4px solid '+(on?'#ffd93b':'#14102b')+';border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center;color:#fff;text-shadow:1px 1px 0 #14102b;background:'+cardBg(t)+(own?'':';filter:grayscale(.85) brightness(.6)'),null,g);
  el('div','font:900 min(3.8vh,14px) Arial,sans-serif',CARDS[t][0],d);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.95',own?'Odblokowana':'🔒 ranga '+RK.RANKS[TS[t]].n,d);
  if(own)bt(d,on?'✔ USTAWIONA':'USTAW','green',()=>{CS.card=t;jset(KC,CS);submitLb(true);renderCards(C);});
 }
 bt(root,'Bez tła profilu','blue',()=>{CS.card=-1;jset(KC,CS);submitLb(true);renderCards(C);},'align-self:flex-start');
}

/* ---------- DODATKOWE ZAKŁADKI W EKRANIE RANKINGOWE ---------- */
const TB=document.getElementById('rkt'),CC=document.getElementById('rkc');
function openExt(k){CC.dataset.ext=k;if(k==='top')renderTop(CC);else renderCards(CC);injectTabs();}
function injectTabs(){
 if(!TB||!CC)return;
 if(CC.dataset.ext&&!CC.querySelector('[data-xr]'))CC.dataset.ext='';
 if(!TB.querySelector('[data-x]'))[['🃏 KARTY','cards'],['🏆 TOP','top']].forEach(a=>{const b=bt(TB,a[0],'blue',()=>openExt(a[1]));b.dataset.x=a[1];});
 TB.querySelectorAll('[data-x]').forEach(b=>{b.className='btn small '+(CC.dataset.ext===b.dataset.x?'green':'blue');});
 if(CC.dataset.ext)[...TB.children].forEach(b=>{if(!b.dataset.x)b.className='btn small blue';});
}
function rebind(){
 if(!CC)return;
 CC.querySelectorAll('button').forEach(b=>{
  if(b.__rk100||!/GRAJ RANKINGOWO/.test(b.textContent))return;
  b.__rk100=1;b.onclick=begin;
 });
 injectTabs();
}
if(TB&&CC){
 new MutationObserver(injectTabs).observe(TB,{childList:true});
 new MutationObserver(rebind).observe(CC,{childList:true,subtree:true});
 TB.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&!b.dataset.x)CC.dataset.ext='';},true);
 injectTabs();rebind();
}

/* ---------- LOSOWANIE, BANY, WYBÓR POSTACI ---------- */
const MODES=[
 {k:'gem',n:'Zbiór klejnotów',ic:'💎',w:30,re:/DIAMENT|KLEJNOT/i,d:'Zbierz 10 klejnotów i utrzymaj je 15 s'},
 {k:'ball',n:'Brawl Ball',ic:'⚽',w:25,re:/BALL|PIŁK/i,d:'Wbij piłkę do bramy rywala'},
 {k:'zone',n:'Strefa',ic:'🎯',w:20,re:/STREF|ZONE/i,d:'Utrzymaj strefę przez 60 s'},
 {k:'ko',n:'Nokaut',ic:'🥊',w:25,re:/NOKAUT/i,d:'Bez odradzania, wygraj 2 rundy'}
];
const trp=()=>jget(K1,{}).tr|0;
const unlocked=i=>trp()>=(REQ[BR[i].id]||0);
let DR=null;
const dov=el('div','position:fixed;inset:0;z-index:985;background:radial-gradient(circle at 50% 20%,#2a3a8a,#0a0a30 70%);display:none;flex-direction:column;color:#fff;font-family:"Arial Black",Impact,sans-serif;overflow:hidden',null,document.body);
function T(fn,ms){const id=setTimeout(fn,ms);DR.ti.push(id);return id;}
function IV(fn,ms){const id=setInterval(fn,ms);DR.iv.push(id);return id;}
function dEnd(){if(DR){DR.ti.forEach(clearTimeout);DR.iv.forEach(clearInterval);}DR=null;dov.style.display='none';dov.innerHTML='';}
function head(title,sub){
 const h=el('div','display:flex;align-items:center;gap:10px;padding:6px 10px;flex:none',null,dov);
 el('div','font-size:min(5.4vh,22px);color:#ffd93b;text-shadow:2px 2px 0 #14102b;white-space:nowrap',title,h);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85;flex:1',sub||'',h);
 bt(h,'✕','red',()=>dEnd(),'font-size:14px');
}
function tbar(par){
 const w=el('div','flex:none;padding:0 10px 4px',null,par);
 const t=el('div','display:flex;justify-content:space-between;font:900 min(3.6vh,14px) Arial,sans-serif',null,w);
 const l=el('span','',null,t),r=el('span','',null,t);
 const b=el('div','height:12px;background:#14102b;border-radius:7px;border:2px solid #7ad8ff;overflow:hidden',null,w);
 const f=el('i','display:block;height:100%;width:100%',null,b);
 return{set:(left,len,label)=>{f.style.width=Math.max(0,left/len*100)+'%';r.textContent=Math.ceil(Math.max(0,left)/1000)+' s';l.textContent=label||'';f.style.background=left<4000?'linear-gradient(90deg,#ff7a7a,#ff3b3b)':'linear-gradient(90deg,#7ad8ff,#ff7ad8)';}};
}
function mkGrid(par,onTap){
 const g=el('div','flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;padding:6px 10px 10px;align-content:start;-webkit-overflow-scrolling:touch',null,par);
 g.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
 return BR.map((b,i)=>{
  const d=el('div','position:relative;border:3px solid #14102b;border-radius:12px;background:linear-gradient(#4d7bff,#25409e);padding:3px;cursor:pointer;text-align:center;overflow:hidden',null,g);
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=cv.height=96;
  try{drawBrawler(cv.getContext('2d'),48,54,b,.4,{s:1.55});}catch(e){}
  el('div','font:900 10px Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:1px 1px 0 #14102b',b.name,d);
  const ov=el('div','position:absolute;inset:0;display:none;align-items:center;justify-content:center;background:rgba(10,5,30,.74);font:900 11px Arial,sans-serif;text-align:center;padding:2px',null,d);
  d.onclick=()=>onTap(i);
  return{d:d,ov:ov};
 });
}
function setTile(t,state,label,border){
 t.ov.style.display=state?'flex':'none';t.ov.textContent=label||'';
 t.d.style.borderColor=border||'#14102b';t.d.style.boxShadow=border?'0 0 10px '+border:'none';
}
function slotCard(par,title){
 const d=el('div','flex:1;min-width:0;border:3px solid #14102b;border-radius:10px;background:rgba(0,0,0,.35);padding:3px;display:flex;flex-direction:column;align-items:center;gap:1px',null,par);
 const cv=el('canvas','width:min(9vh,46px);height:min(9vh,46px);display:block',null,d);cv.width=cv.height=96;
 const n=el('div','font:900 min(2.8vh,10px) Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%',null,d);
 el('div','font:700 min(2.6vh,9px) Arial,sans-serif;opacity:.7',title,d);
 return{set:i=>{
  const g=cv.getContext('2d');g.clearRect(0,0,96,96);
  if(i<0){g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.arc(48,48,40,0,7);g.fill();g.fillStyle='#fff';g.font='900 56px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('?',48,52);n.textContent='...';}
  else{try{drawBrawler(g,48,54,BR[i],.4,{s:1.55});}catch(e){}n.textContent=BR[i].name;}
 }};
}
function pickMode(){let s=MODES.reduce((a,m)=>a+m.w,0),x=R()*s;for(const m of MODES){x-=m.w;if(x<=0)return m;}return MODES[0];}
function begin(){
 if(cheat())return toast('Wyłącz kod Quorek, żeby grać rankingowo');
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Gry rankingowe działają tylko offline');
 if(DR)return;
 DR={ti:[],iv:[],bans:[[],[]],sel:-1,bots:[-1,-1],enemy:[],ph:0,mode:null};
 dov.style.display='flex';
 try{initAudio();}catch(e){}
 phaseRoulette();
}
function phaseRoulette(){
 dov.innerHTML='';DR.ph=0;
 head('🎲 LOSOWANIE TRYBU','Mecz rankingowy 3 vs 3');
 const wrap=el('div','flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px',null,dov);
 const vw=Math.min(innerWidth*.92,720),cw=vw/3,N=40,WIN=34,win=pickMode(),doms=[];
 const vp=el('div','position:relative;width:'+vw+'px;height:min(36vh,150px);overflow:hidden;border:4px solid #ffd93b;border-radius:16px;background:rgba(0,0,0,.4)',null,wrap);
 const strip=el('div','display:flex;height:100%;will-change:transform',null,vp);
 let prev=null;
 for(let i=0;i<N;i++){
  let m;if(i===WIN)m=win;else{do{m=MODES[Math.floor(R()*MODES.length)];}while(m===prev);}
  prev=m;
  const c=el('div','flex:none;width:'+cw+'px;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border-right:2px solid rgba(255,255,255,.15);background:linear-gradient(#3a4a9a,#1a2460);box-sizing:border-box;transition:transform .3s',null,strip);
  el('div','font-size:min(10vh,40px)',m.ic,c);el('div','font:900 min(4vh,16px) Arial,sans-serif;text-align:center;padding:0 4px',m.n,c);
  doms.push(c);
 }
 el('div','position:absolute;left:50%;top:0;bottom:0;width:4px;margin-left:-2px;background:#ff3b6b;z-index:2;box-shadow:0 0 10px #ff3b6b',null,vp);
 const lbl=el('div','font:900 min(5.4vh,22px) "Arial Black",Impact,sans-serif;min-height:1.4em;text-align:center;color:#8fd8ff','Losowanie...',wrap);
 const fin=-(WIN*cw+cw/2-vw/2);
 T(()=>{strip.style.transition='transform 4s cubic-bezier(.12,.72,.1,1)';strip.style.transform='translateX('+fin+'px)';},150);
 for(let k=1;k<=WIN;k++){const t=150+4000*(1-Math.pow(1-k/WIN,1/3.2));T(()=>snd(480+k*7,.04,'square',.03,0),t);}
 T(()=>{const d=doms[WIN];d.style.background='linear-gradient(#ffe27a,#ff9a1f)';d.style.color='#14102b';d.style.transform='scale(1.06)';lbl.textContent='TRYB: '+win.ic+' '+win.n;lbl.style.color='#ffd93b';snd(880,.3,'triangle',.07,300);},4250);
 T(()=>{lbl.textContent=win.d;},5100);
 T(()=>{DR.mode=win;phaseBans();},6100);
}
const availMine=()=>BR.map((b,i)=>i).filter(i=>unlocked(i)&&DR.bans[0].indexOf(i)<0&&DR.bans[1].indexOf(i)<0);
function enemyBan(){
 if(DR.bans[1].length>=2)return;
 const cand=BR.map((b,i)=>i).filter(i=>DR.bans[0].indexOf(i)<0&&DR.bans[1].indexOf(i)<0).sort(()=>R()-.5);
 for(const i of cand){
  DR.bans[1].push(i);
  if(availMine().length>=1){if(DR.rf)DR.rf();snd(300,.15,'square',.04,-100);return;}
  DR.bans[1].pop();
 }
}
function phaseBans(){
 dov.innerHTML='';DR.ph=1;DR.banLock=false;DR.bans=[[],[]];
 const LEN=12000,t0=Date.now();
 head('⛔ BLOKOWANIE POSTACI','Tryb: '+DR.mode.n+' • wybierz 2 postacie, których nikt nie zagra');
 const info=el('div','display:flex;gap:4px 16px;justify-content:center;flex-wrap:wrap;padding:0 10px 4px;flex:none;font:700 min(3.4vh,13px) Arial,sans-serif;text-align:center',null,dov);
 const mine=el('div','',null,info),opp=el('div','',null,info);
 const tb=tbar(dov);
 const tiles=mkGrid(dov,tap);
 const bar=el('div','flex:none;display:flex;justify-content:center;padding:6px',null,dov);
 const cb=bt(bar,'✔ ZATWIERDŹ BLOKADY','green',()=>{if(DR.bans[0].length<2)return toast('Wybierz 2 postacie do zablokowania');endBans();},'font-size:min(4.2vh,16px)');
 function refresh(){
  BR.forEach((b,i)=>{
   if(DR.bans[0].indexOf(i)>=0)setTile(tiles[i],1,'⛔ TY','#ff4a4a');
   else if(DR.bans[1].indexOf(i)>=0)setTile(tiles[i],1,'⛔ PRZECIW.','#ff9a1f');
   else setTile(tiles[i],0);
  });
  mine.textContent='Twoje blokady: '+(DR.bans[0].map(i=>BR[i].name).join(', ')||'—')+' ('+DR.bans[0].length+'/2)';
  opp.textContent='Blokady przeciwników: '+(DR.bans[1].length?DR.bans[1].map(i=>BR[i].name).join(', '):'wybierają...');
  cb.style.opacity=DR.bans[0].length===2?1:.5;
 }
 DR.rf=refresh;
 function tap(i){
  if(DR.banLock)return;
  if(DR.bans[1].indexOf(i)>=0)return toast('Ta postać jest już zablokowana przez przeciwników');
  const k=DR.bans[0].indexOf(i);
  if(k>=0)DR.bans[0].splice(k,1);
  else{
   if(DR.bans[0].length>=2)return toast('Możesz zablokować tylko 2 postacie');
   DR.bans[0].push(i);
   if(availMine().length<1){DR.bans[0].pop();return toast('Zostaw sobie przynajmniej jedną dostępną postać');}
  }
  snd(400,.08,'square',.04,0);refresh();
 }
 function endBans(){
  if(DR.banLock)return;DR.banLock=true;clearInterval(DR.tm);
  let g=0;
  while(DR.bans[0].length<2&&g++<60){
   const c=BR.map((b,i)=>i).filter(i=>DR.bans[0].indexOf(i)<0&&DR.bans[1].indexOf(i)<0);
   const i=c[Math.floor(R()*c.length)];DR.bans[0].push(i);
   if(availMine().length<1)DR.bans[0].pop();
  }
  g=0;while(DR.bans[1].length<2&&g++<10)enemyBan();
  refresh();tb.set(0,LEN,'Blokady zatwierdzone');
  T(()=>phasePick(),1800);
 }
 refresh();
 T(enemyBan,2800+R()*2500);T(enemyBan,6000+R()*3500);
 DR.tm=IV(()=>{const left=LEN-(Date.now()-t0);tb.set(left,LEN,'⏱ Blokowanie postaci');if(left<=0)endBans();},100);
}
function phasePick(){
 dov.innerHTML='';DR.ph=2;DR.sel=-1;DR.bots=[-1,-1];DR.enemy=[];
 const LEN=15000,t0=Date.now(),B=DR.bans[0].concat(DR.bans[1]);
 head('🧍 WYBIERZ POSTAĆ','Każda postać w drużynie tylko raz • przeciwnicy wybierają po cichu');
 const tb=tbar(dov);
 const teams=el('div','display:flex;gap:8px;padding:0 10px 4px;flex:none;align-items:stretch',null,dov);
 const left=el('div','flex:1;display:flex;gap:4px',null,teams);
 el('div','align-self:center;font:900 min(4vh,16px) Arial,sans-serif;color:#ffd93b','VS',teams);
 const right=el('div','flex:1;display:flex;gap:4px',null,teams);
 const mySlots=[slotCard(left,'Ty'),slotCard(left,'Bot 1'),slotCard(left,'Bot 2')];
 const enSlots=[slotCard(right,'Przeciwnik'),slotCard(right,'Przeciwnik'),slotCard(right,'Przeciwnik')];
 enSlots.forEach(s=>s.set(-1));
 const tiles=mkGrid(dov,tap);
 function refresh(){
  BR.forEach((b,i)=>{
   if(B.indexOf(i)>=0)setTile(tiles[i],1,'⛔','#555');
   else if(!unlocked(i))setTile(tiles[i],1,'🔒 '+fmt(REQ[b.id]||0)+'🏆','#444');
   else if(DR.bots.indexOf(i)>=0)setTile(tiles[i],1,'BOT '+(DR.bots.indexOf(i)+1),'#8a8ab0');
   else setTile(tiles[i],0,'',DR.sel===i?'#ffd93b':'');
  });
  mySlots[0].set(DR.sel);mySlots[1].set(DR.bots[0]);mySlots[2].set(DR.bots[1]);
 }
 function tap(i){
  if(DR.done)return;
  if(B.indexOf(i)>=0)return toast('Ta postać jest zablokowana');
  if(!unlocked(i))return toast('Odblokujesz ją za '+fmt(REQ[BR[i].id]||0)+' pucharów');
  if(DR.bots.indexOf(i)>=0)return toast('Ta postać jest już w Twojej drużynie');
  DR.sel=i;snd(600,.08,'triangle',.05,100);refresh();
 }
 function botPick(k){
  if(DR.bots[k]>=0)return;
  const c=BR.map((b,i)=>i).filter(i=>B.indexOf(i)<0&&DR.bots.indexOf(i)<0&&DR.sel!==i);
  if(!c.length)return;
  DR.bots[k]=c[Math.floor(R()*c.length)];snd(500,.1,'square',.04,0);refresh();
 }
 function finish(){
  if(DR.done)return;DR.done=true;clearInterval(DR.tm);
  if(DR.sel<0){
   const c=BR.map((b,i)=>i).filter(i=>unlocked(i)&&B.indexOf(i)<0&&DR.bots.indexOf(i)<0);
   DR.sel=c.length?c[Math.floor(R()*c.length)]:0;
  }
  botPick(0);botPick(1);
  const c2=BR.map((b,i)=>i).filter(i=>B.indexOf(i)<0).sort(()=>R()-.5);
  DR.enemy=c2.slice(0,3);
  refresh();tb.set(0,LEN,'Wybór zakończony');
  T(()=>phaseReveal(),500);
 }
 refresh();
 T(()=>botPick(0),2000+R()*5000);T(()=>botPick(1),5500+R()*7000);
 DR.tm=IV(()=>{const l=LEN-(Date.now()-t0);tb.set(l,LEN,'⏱ Wybierz swoją postać');if(l<=0)finish();},100);
}
function phaseReveal(){
 dov.innerHTML='';DR.ph=3;
 head('⚔️ DRUŻYNY GOTOWE','Tryb: '+DR.mode.n);
 const wrap=el('div','flex:1;display:flex;align-items:center;justify-content:center;gap:14px;padding:8px',null,dov);
 const col=(title,list,color,youIdx)=>{
  const c=el('div','display:flex;flex-direction:column;gap:6px;align-items:stretch',null,wrap);
  el('div','font:900 min(4vh,16px) Arial,sans-serif;text-align:center;color:'+color,title,c);
  list.forEach((i,k)=>{
   const r=el('div','display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.35);border:3px solid '+color+';border-radius:12px;padding:4px 10px;min-width:min(34vw,170px)',null,c);
   const cv=el('canvas','width:min(10vh,48px);height:min(10vh,48px)',null,r);cv.width=cv.height=96;
   try{drawBrawler(cv.getContext('2d'),48,54,BR[i],.4,{s:1.55});}catch(e){}
   el('div','font:900 min(3.8vh,14px) Arial,sans-serif',BR[i].name+(k===youIdx?' (TY)':''),r);
  });
 };
 col('TWOJA DRUŻYNA',[DR.sel,DR.bots[0],DR.bots[1]],'#4cd964',0);
 el('div','font:900 min(8vh,32px);color:#ffd93b','VS',wrap);
 col('PRZECIWNICY',DR.enemy,'#ff6a6a',-1);
 const cd=el('div','text-align:center;font:900 min(9vh,40px) Arial,sans-serif;color:#ffd93b;padding:4px','3',dov);
 snd(700,.2,'triangle',.07,200);
 T(()=>{cd.textContent='2';snd(700,.15,'triangle',.06,0);},1000);
 T(()=>{cd.textContent='1';snd(700,.15,'triangle',.06,0);},2000);
 T(()=>{cd.textContent='START!';snd(1000,.3,'triangle',.08,300);},2700);
 T(()=>launch(),3000);
}

/* ---------- START MECZU ---------- */
const RKP={on:false,p:null,k:''};
let rkGo=false;
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,w,n){const b=sb(re);if(!b)return;let i=0;while(!w.test(b.textContent)&&i++<(n||5))b.click();}
function setMode(k){
 const m=MODES.find(x=>x.k===k)||MODES[0];
 cyc(/TRYB/,/3 vs 3/,5);
 cyc(/MECZ|DIAMENT|KLEJNOT|BALL|PIŁK|STREF/i,m.re,6);
 cyc(/NOKAUT/,k==='ko'?/WŁ/:/WYŁ/,2);
}
function launch(){
 const p=[[DR.sel,DR.bots[0],DR.bots[1]],DR.enemy.slice(0,3)],mode=DR.mode;
 dEnd();
 try{sel=p[0][0];}catch(e){}
 setMode(mode.k);
 RKP.p=p;RKP.k=mode.k;RKP.on=true;rkGo=true;
 try{startGame();}finally{RKP.on=false;rkGo=false;}
}
const _mk=mkEnt;
mkEnt=function(team,i,bi,human){
 if(RKP.on&&RKP.p&&RKP.p[team]&&typeof RKP.p[team][i]==='number')bi=RKP.p[team][i];
 return _mk.call(this,team,i,bi,human);
};
const _sg=startGame;
startGame=function(){
 const k=rkGo;rkGo=false;
 const r=_sg.apply(this,arguments);
 if(k){
  try{
   if(G&&P&&!G.sd&&!G.sdc&&!G.tr&&!G.tw){
    RK.initRanked();
    const m=RKP.k;
    if((m==='ball'&&!G.bb)||(m==='ko'&&!G.kn)||(m==='gem'&&(G.bb||G.kn)))toast('Nie udało się ustawić trybu '+(MODES.find(x=>x.k===m)||{}).n+'. Gra w innym trybie 3 vs 3.');
   }else toast('Nie udało się uruchomić meczu 3 vs 3');
  }catch(e){}
 }
 return r;
};
const _sr=showResult;
showResult=function(){
 const r=_sr.apply(this,arguments);
 try{if(G&&G.rk&&G.rkdn&&!G.lb100){G.lb100=true;autoCard();setTimeout(()=>submitLb(true),1200);}}catch(e){}
 return r;
};
setTimeout(()=>submitLb(false),5000);
})();
