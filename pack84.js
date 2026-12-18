(function(){
if(window.__p84)return;window.__p84=1;
const K='brawlQuests1',KB='brawlBoxes1',MAXLV=100;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const dstr=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const today=()=>dstr(new Date());
const yest=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d);};
const pl=(n,a,b,c)=>{const m=n%100,d=n%10;return n===1?a:(d>=2&&d<=4&&!(m>=12&&m<=14))?b:c;};
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const need=L=>100+50*(L-1);
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

const M3=n=>n+' '+pl(n,'mecz','mecze','meczów');
const DEF={
 play:{ic:'🎮',tg:[3,5],tx:n=>'Zagraj '+M3(n)},
 win:{ic:'🏆',tg:[1,2],tx:n=>'Wygraj '+M3(n)},
 kills:{ic:'☠️',tg:[6,12],tx:n=>'Pokonaj '+n+' rywali'},
 sd:{ic:'🌵',tg:[2,3],tx:n=>'Zagraj '+M3(n)+' Showdown'},
 ball:{ic:'⚽',tg:[1,2],tx:n=>'Zagraj '+M3(n)+' Brawl Ball'},
 kn:{ic:'🥊',tg:[1,2],tx:n=>'Zagraj '+M3(n)+' Nokaut'},
 sup:{ic:'⭐',tg:[3,6],tx:n=>'Użyj super '+n+' razy'},
 dmg:{ic:'💥',tg:[12000,25000],tx:n=>'Zadaj '+fmt(n)+' obrażeń'},
 top3:{ic:'🥇',tg:[1,2],tx:n=>'Zajmij miejsce 1-3 w Showdown '+n+' '+pl(n,'raz','razy','razy')}
};
const RW=[{c:60,o:3,xp:40},{c:110,g:2,o:5,xp:70}];
const rwLbl=r=>[r.c?'🪙 '+r.c:'',r.g?'💎 '+r.g:'',r.o?'✨ '+r.o:'',r.xp?'⭐ '+r.xp+' XP':''].filter(Boolean).join('  ');

let SV=Object.assign({day:'',q:[],rr:0,bc:0,st:0,last:'',lv:1,xp:0},jget(K,{}));
SV.lv=Math.max(1,Math.min(MAXLV,SV.lv|0));SV.xp=Math.max(0,SV.xp|0);
if(!Array.isArray(SV.q))SV.q=[];
const save=()=>{try{localStorage.setItem(K,JSON.stringify(SV));}catch(e){}};
function mkQ(t){const hi=Math.random()<.4?1:0;return{t:t,i:hi,n:DEF[t].tg[hi],p:0,c:0};}
function ensureDay(){
 if(SV.day===today()&&SV.q.length===3&&SV.q.every(q=>DEF[q.t]))return;
 SV.day=today();SV.rr=0;SV.bc=0;
 SV.q=Object.keys(DEF).sort(()=>Math.random()-.5).slice(0,3).map(mkQ);
 save();
}
ensureDay();

/* ---------- XP I POZIOM ---------- */
function addXp(n){
 if(cheat()||!(n>0))return 0;
 let up=0;SV.xp+=n;
 while(SV.lv<MAXLV&&SV.xp>=need(SV.lv)){
  SV.xp-=need(SV.lv);SV.lv++;up++;
  if(window.__COIN)window.__COIN.add(Math.min(300,40+SV.lv*10));
  if(SV.lv%5===0&&window.__GEM)window.__GEM.add(3);
 }
 if(SV.lv>=MAXLV)SV.xp=0;
 save();return up;
}

/* ---------- LICZNIKI W MECZU ---------- */
const _ts=trySuper;
trySuper=function(e){const r=_ts.apply(this,arguments);if(r&&G&&P&&e===P)G.qsup=(G.qsup|0)+1;return r;};
const _h=hurt;
hurt=function(e,dmg,src){
 const r=_h.apply(this,arguments);
 if(G&&P&&src===P&&e&&e!==P&&e.team!==P.team&&dmg>0)G.qdmg=(G.qdmg||0)+dmg;
 return r;
};

/* ---------- PO MECZU ---------- */
const rbox=el('div','color:#ffd93b;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rbox.className='sub ol';
document.getElementById('rs').after(rbox);
const _sr=showResult;
showResult=function(){
 rbox.textContent='';
 _sr.apply(this,arguments);
 try{if(G&&P&&!G.qd&&!G.vr&&!G.tr&&!G.hr&&!cheat()){G.qd=true;onMatch();}}catch(e){}
};
function onMatch(){
 ensureDay();
 const sdm=!!(G.sd||G.sdc),place=sdm?Math.max(1,G.place|0):0;
 const win=sdm?place===1:G.winner===P.team,kills=P.kills|0;
 const add={play:1,win:win?1:0,kills:kills,sd:sdm?1:0,ball:G.bb?1:0,kn:G.kn?1:0,sup:G.qsup|0,dmg:Math.round(G.qdmg||0),top3:(sdm&&place<=3)?1:0};
 const before=SV.q.map(q=>q.p>=q.n);
 SV.q.forEach(q=>{q.p=Math.min(q.n,q.p+(add[q.t]|0));});
 const newly=SV.q.filter((q,i)=>!before[i]&&q.p>=q.n);
 const xp=20+(win?20:0)+Math.min(15,kills*3),up=addXp(xp);
 save();refreshBtn();
 const t=[];
 if(newly.length)t.push('📋 Zadanie ukończone: '+DEF[newly[0].t].tx(newly[0].n));
 t.push('⭐ +'+xp+' XP'+(up?' • NOWY POZIOM KONTA '+SV.lv+'!':''));
 rbox.textContent=t.join(' • ');
}

/* ---------- NAGRODY ---------- */
function giveBox(k){const o=jget(KB,{a:0,m:0,b:0});o[k]=(o[k]|0)+1;try{localStorage.setItem(KB,JSON.stringify(o));}catch(e){}}
function gate(){
 if(cheat()){toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 if(!window.__COIN){toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 return true;
}
function claimQ(i){
 const q=SV.q[i];if(!q||q.c||q.p<q.n||!gate())return;
 const r=RW[q.i];
 window.__COIN.add(r.c||0);
 if(r.g&&window.__GEM)window.__GEM.add(r.g);
 if(r.o&&window.__GLINT)window.__GLINT.add(r.o);
 const up=addXp(r.xp||0);
 q.c=1;save();toast('Odebrano: '+rwLbl(r)+(up?' • NOWY POZIOM '+SV.lv+'!':''));render();refreshBtn();
}
const bonusReady=()=>SV.q.length===3&&SV.q.every(q=>q.c)&&!SV.bc;
function claimBonus(){
 if(!bonusReady()||!gate())return;
 SV.st=(SV.last===yest())?SV.st+1:1;SV.last=today();SV.bc=1;
 let g=5,big=false;
 if(SV.st===3)g+=5;
 if(SV.st%7===0){g+=15;big=true;}
 if(window.__GEM)window.__GEM.add(g);
 addXp(100);giveBox('m');if(big)giveBox('b');
 save();
 alert('Bonus odebrany: Medium Box'+(big?' i Big Box':'')+', '+g+' gemów i 100 XP. Gra się teraz odświeży.');
 location.reload();
}
function reroll(i){
 const q=SV.q[i];if(SV.rr||!q||q.c||q.p>0)return;
 const used=SV.q.map(x=>x.t),opts=Object.keys(DEF).filter(t=>used.indexOf(t)<0);
 SV.q[i]=mkQ(opts[Math.random()*opts.length|0]);SV.rr=1;save();render();
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='quests';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="qzb">◀</button><div class="h2 ol">📋 ZADANIA DZIENNE</div><div class="h2 ol" id="qzl" style="margin-left:auto"></div></div><div id="qzc" style="width:100%;max-width:760px;overflow:auto;max-height:84vh;display:flex;flex-direction:column;gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q$=id=>document.getElementById(id);
function render(){
 if(!sc.classList.contains('on'))return;
 ensureDay();
 const B=q$('qzc');B.innerHTML='';
 const nd=SV.lv>=MAXLV?1:need(SV.lv),pct=SV.lv>=MAXLV?100:Math.round(SV.xp/nd*100);
 q$('qzl').textContent='⭐ Poziom '+SV.lv;
 const lb=el('div','background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:4px',null,B);
 el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#ffd93b','POZIOM KONTA '+SV.lv+(SV.lv>=MAXLV?' (MAKS.)':'  •  '+SV.xp+' / '+nd+' XP'),lb);
 const pb=el('div','height:12px;background:#14102b;border-radius:7px;overflow:hidden',null,lb);
 el('i','display:block;height:100%;width:'+pct+'%;background:linear-gradient(90deg,#ffd93b,#ff9a1f)','',pb);
 el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#fff;opacity:.8','XP: mecz 20, wygrana +20, zabójstwa +3 (do 15), zadania. Każdy poziom daje monety, a co 5. poziom 3 💎.',lb);
 const n=new Date(),m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),ms=m-n,hh=Math.floor(ms/3600000),mm=Math.floor(ms%3600000/60000);
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#8fd8ff;text-align:center','Nowe zadania za '+hh+' h '+mm+' min'+(SV.rr?' • zmiana zadania wykorzystana':' • raz dziennie możesz zmienić jedno zadanie (↻)'),B);
 SV.q.forEach((q,i)=>{
  const d=DEF[q.t],r=RW[q.i],comp=q.p>=q.n;
  const c=el('div','border:3px solid '+(!q.c&&comp?'#ffd93b':'#14102b')+';border-radius:12px;background:linear-gradient(#2a3a8a,#141c5a);padding:8px 10px;display:flex;gap:10px;align-items:center;'+(q.c?'opacity:.55':''),null,B);
  el('div','font-size:min(8vh,32px)',d.ic,c);
  const mid=el('div','flex:1;min-width:0;display:flex;flex-direction:column;gap:4px',null,c);
  el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b',d.tx(q.n),mid);
  const bar=el('div','height:10px;background:#14102b;border-radius:6px;overflow:hidden',null,mid);
  el('i','display:block;height:100%;width:'+Math.round(Math.min(1,q.p/q.n)*100)+'%;background:linear-gradient(90deg,#4cd964,#8aff56)','',bar);
  el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#ffd93b',fmt(q.p)+' / '+fmt(q.n)+'  •  '+rwLbl(r),mid);
  const side=el('div','display:flex;flex-direction:column;gap:4px;align-items:center',null,c);
  if(q.c)el('div','font:900 min(4vh,15px) Arial,sans-serif;color:#8aff56','✔',side);
  else if(comp){const b=el('button','','ODBIERZ',side);b.className='btn green small';b.onclick=()=>claimQ(i);}
  else if(!SV.rr&&q.p===0){const b=el('button','','↻',side);b.className='btn blue small';b.onclick=()=>reroll(i);}
 });
 const done=SV.q.filter(x=>x.c).length;
 const bc=el('div','border:3px solid '+(bonusReady()?'#ffd93b':'#14102b')+';border-radius:12px;background:rgba(0,0,0,.4);padding:8px 10px;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center',null,B);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎁 BONUS ZA WSZYSTKIE 3 ('+done+'/3)',bc);
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#fff','🎁 Medium Box + 💎 5 + ⭐ 100 XP',bc);
 const streak=(SV.last===today()||SV.last===yest())?SV.st:0;
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#ffb066','🔥 Seria dni z bonusem: '+streak+' • na 3. dniu +5 💎, co 7 dni +15 💎 i Big Box',bc);
 if(SV.bc)el('div','font:900 min(3.6vh,14px) Arial,sans-serif;color:#8aff56','✔ Bonus odebrany. Wróć jutro!',bc);
 else if(bonusReady()){const b=el('button','','ODBIERZ BONUS',bc);b.className='btn green small';b.onclick=claimBonus;}
}
q$('qzb').onclick=()=>{state='menu';show('menu');};

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function refreshBtn(){
 ensureDay();
 let can=SV.q.filter(x=>!x.c&&x.p>=x.n).length+(bonusReady()?1:0);
 mb.textContent='📋 ZADANIA'+(can?'!':'');
}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('quests');render();};
refreshBtn();
setInterval(()=>{refreshBtn();if(sc.classList.contains('on'))render();},60000);
})();
