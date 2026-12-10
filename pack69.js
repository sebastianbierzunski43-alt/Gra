(function(){
if(window.__p69)return;window.__p69=1;
const START=new Date(2026,11,18,0,0,0).getTime(),END=START+24*86400000;
const FORCE=false; /* true = test przed 18 grudnia */
const PER=1000,MAXL=30,PRICE=800,PTS=[800,550,350],EXN=2000;
const K='brawlXmasPass1',KS='brawlXmasSkins1',KB='brawlBoxes1',K3='brawlArenaSave3',KT='brawlTeam1';
const SKN=['Brak','Elf','Renifer','Bałwan'];
const SRC=['','darmowy poziom 10','premium poziom 12','premium poziom 22'];
const BX={a:['📦','Arena Box'],m:['🎁','Medium Box'],b:['💰','Big Box']};
const FREE=[
{c:50},{b:'a'},{c:75},{e:'🎅'},{b:'a'},
{c:100},{e:'⛄'},{c:100},{b:'a'},{s:1},
{c:125},{b:'m'},{c:150},{e:'🎁'},{b:'m'},
{c:150},{c:175},{e:'🔔'},{b:'m'},{c:200},
{c:200},{e:'🦌'},{b:'m'},{c:250},{c:250},
{b:'m'},{c:300},{b:'m'},{e:'🍪'},{c:500,b:'b'}];
const PREM=[
{c:100},{e:'🧦'},{b:'m'},{c:150},{b:'m'},
{c:200},{e:'🕯️'},{b:'m'},{c:200},{b:'b'},
{c:250},{s:2},{b:'b'},{c:300},{e:'🎄'},
{b:'b'},{c:350},{b:'b'},{e:'🌟'},{c:400},
{b:'b'},{s:3},{c:450},{b:'b'},{c:500},
{b:'b'},{e:'🥂'},{c:600},{b:'b'},{c:1000,b:'b',e:'🎆'}];
const XR=i=>{const k=i%5;return k===0?{c:100}:k===1?{b:'a'}:k===2?{c:150}:k===3?{c:75,b:'a'}:{b:'m'};};
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const team=()=>localStorage.getItem(KT);
let SV=Object.assign({pts:0,cl:{},pr:{},prem:0,xc:0},jget(K,{}));
SV.cl=SV.cl||{};SV.pr=SV.pr||{};SV.xc=SV.xc|0;
let SS=Object.assign({own:[],eq:0},jget(KS,{}));
if(!Array.isArray(SS.own))SS.own=[];
const save=()=>{try{localStorage.setItem(K,JSON.stringify(SV));}catch(e){}};
const saveS=()=>{try{localStorage.setItem(KS,JSON.stringify(SS));}catch(e){}};
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const pre=()=>!FORCE&&Date.now()<START;
const lvl=()=>Math.min(MAXL,Math.floor(SV.pts/PER));
const xAv=()=>Math.max(0,Math.floor((SV.pts-MAXL*PER)/EXN));
const daysLeft=()=>Math.max(1,Math.ceil((END-Date.now())/86400000));
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:660;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

/* ---------- PUNKTY Z INNYCH ŹRÓDEŁ TRAFIAJĄ DO KARNETU AKTYWNEGO TEAMU ---------- */
function xAdd(n){
 if(!act()||cheat()||!(n>0))return;
 SV.pts=Math.min(1e7,SV.pts+Math.floor(n));save();refreshBtn();
}
const _pass=window.__PASS;
window.__PASS={add:n=>{if(team()==='xmas')xAdd(n);else if(_pass&&_pass.add)_pass.add(n);}};

/* ---------- SKINY ŚWIĄTECZNE ---------- */
const _db=drawBrawler;
function styled(c,x,y,d,ang,o,st){
 if(!st||(o&&o.flash))return _db(c,x,y,d,ang,o);
 const s=(o&&o.s)||1,r=d.r*s,gx=Math.cos(ang),gy=Math.sin(ang);
 _db(c,x,y,d,ang,o);
 c.save();c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=2.6*s;
 if(st===1){
  for(const q of[-1,1]){
   c.fillStyle='#f2c9a0';c.beginPath();c.moveTo(x+q*r*.7,y-r*.55);c.lineTo(x+q*r*1.4,y-r*.9);c.lineTo(x+q*r*.74,y-r*.1);c.closePath();c.fill();c.stroke();
  }
  c.fillStyle='#1f9a4a';c.beginPath();c.moveTo(x-r*.84,y-r*.72);c.quadraticCurveTo(x-r*.2,y-r*1.5,x+r*.55,y-r*2.1);c.quadraticCurveTo(x+r*.45,y-r*1.2,x+r*.84,y-r*.72);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff';rr(c,x-r*.9,y-r*.86,r*1.8,r*.26,r*.12);c.fill();c.stroke();
  c.fillStyle='#ffd93b';c.beginPath();c.arc(x+r*.55,y-r*2.12,r*.2,0,7);c.fill();c.stroke();
  c.fillStyle='#d42a2a';rr(c,x-r*.9,y+r*.02,r*1.8,r*.3,r*.1);c.fill();c.stroke();
  c.fillStyle='#fff';for(let i=-3;i<=3;i++)c.fillRect(x+i*r*.26-r*.05,y+r*.04,r*.1,r*.26);
 }else if(st===2){
  c.strokeStyle='#14102b';c.lineWidth=7*s;
  const ant=q=>{c.beginPath();c.moveTo(x+q*r*.35,y-r*1.0);c.quadraticCurveTo(x+q*r*.7,y-r*1.7,x+q*r*.45,y-r*2.2);c.moveTo(x+q*r*.6,y-r*1.45);c.lineTo(x+q*r*1.05,y-r*1.7);c.moveTo(x+q*r*.52,y-r*1.85);c.lineTo(x+q*r*.9,y-r*2.1);};
  for(const q of[-1,1]){ant(q);c.stroke();}
  c.strokeStyle='#8a5a2a';c.lineWidth=4*s;
  for(const q of[-1,1]){ant(q);c.stroke();}
  c.strokeStyle='#14102b';c.lineWidth=2.6*s;
  c.shadowColor='#ff3030';c.shadowBlur=14;
  c.fillStyle='#ff3030';c.beginPath();c.arc(x+gx*r*.5,y-r*.28+gy*r*.28,r*.21,0,7);c.fill();c.stroke();
  c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(x+gx*r*.5-r*.06,y-r*.34+gy*r*.28,r*.06,0,7);c.fill();
 }else{
  c.globalAlpha=.6;c.fillStyle='#f4f9ff';
  c.beginPath();c.ellipse(x,y+r*.4,r*.95,r*.8,0,0,7);c.fill();
  c.beginPath();c.arc(x,y-r*.38,r*.78,0,7);c.fill();
  c.globalAlpha=1;
  c.fillStyle='#ff8a1f';c.beginPath();c.moveTo(x+gx*r*.35,y-r*.32+gy*r*.2);c.lineTo(x+gx*r*1.3,y-r*.2+gy*r*.55);c.lineTo(x+gx*r*.35+gy*r*.0,y-r*.12+gy*r*.2);c.closePath();c.fill();c.stroke();
  c.fillStyle='#14102b';for(let i=0;i<3;i++){c.beginPath();c.arc(x,y+r*(.18+i*.3),r*.1,0,7);c.fill();}
  c.fillStyle='#14102b';rr(c,x-r*.95,y-r*1.08,r*1.9,r*.2,r*.08);c.fill();c.stroke();
  c.fillRect(x-r*.58,y-r*1.78,r*1.16,r*.72);c.strokeRect(x-r*.58,y-r*1.78,r*1.16,r*.72);
  c.fillStyle='#d42a2a';c.fillRect(x-r*.58,y-r*1.22,r*1.16,r*.14);
  c.fillStyle='#2a8a3a';rr(c,x-r*.9,y+r*.0,r*1.8,r*.28,r*.1);c.fill();c.stroke();
 }
 c.restore();
}
let curE=null;
const _de=drawEnt;
drawEnt=function(e){curE=e;try{_de.apply(this,arguments);}finally{curE=null;}};
drawBrawler=function(c,x,y,d,ang,o){
 let st=0;
 if(curE)st=curE===P?(SS.eq|0):0;
 else if(d===BR[sel])st=SS.eq|0;
 if(st&&SS.own.indexOf(st)<0)st=0;
 return styled(c,x,y,d,ang,o,st);
};

/* ---------- NAGRODY ---------- */
function giveBox(k){const o=jget(KB,{a:0,m:0,b:0});o[k]=(o[k]|0)+1;try{localStorage.setItem(KB,JSON.stringify(o));}catch(e){}}
function givePin(e){const o=jget(K3,{});o.pins=o.pins||[];if(o.pins.indexOf(e)<0)o.pins.push(e);try{localStorage.setItem(K3,JSON.stringify(o));}catch(x){}}
function gate(quiet){
 if(!act()){if(!quiet)toast(pre()?'Karnet startuje 18 grudnia':'Karnet się zakończył');return false;}
 if(cheat()){if(!quiet)toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 if(!window.__COIN){if(!quiet)toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 return true;
}
function claim(tr,n,quiet){
 const arr=tr==='f'?FREE:PREM,store=tr==='f'?SV.cl:SV.pr,r=arr[n-1];
 if(store[n]||!gate(quiet))return false;
 if(lvl()<n){if(!quiet)toast('Poziom '+n+' jeszcze zablokowany');return false;}
 if(tr==='p'&&!SV.prem){if(!quiet)toast('Najpierw kup Premium');return false;}
 let rl=false;
 if(r.c)window.__COIN.add(r.c);
 if(r.b){giveBox(r.b);rl=true;}
 if(r.e){givePin(r.e);rl=true;}
 if(r.s&&SS.own.indexOf(r.s)<0){SS.own.push(r.s);saveS();}
 store[n]=1;save();
 return rl?'reload':true;
}
function claimEx(quiet){
 const av=xAv();
 if(SV.xc>=av){if(!quiet)toast('Brak bonusów do odebrania');return false;}
 if(!gate(quiet))return false;
 let rl=false;
 for(let i=SV.xc;i<av;i++){const r=XR(i);if(r.c)window.__COIN.add(r.c);if(r.b){giveBox(r.b);rl=true;}}
 SV.xc=av;save();
 return rl?'reload':true;
}
function lbl(r){
 const a=[];
 if(r.c)a.push('🪙 '+r.c);
 if(r.b)a.push(BX[r.b][0]+' '+BX[r.b][1]);
 if(r.e)a.push('Emotka '+r.e);
 if(r.s)a.push('🎨 '+SKN[r.s]);
 return a;
}
function done(x){
 if(x==='reload'){alert('Nagroda odebrana! Gra się teraz odświeży.');location.reload();return true;}
 if(x){toast('Odebrano nagrodę!');render();refreshBtn();}
 return false;
}
function claimAll(){
 let any=false,rl=false;
 for(let n=1;n<=lvl();n++)for(const tr of['f','p']){const x=claim(tr,n,true);if(x)any=true;if(x==='reload')rl=true;}
 const xe=claimEx(true);if(xe)any=true;if(xe==='reload')rl=true;
 if(rl){alert('Nagrody odebrane! Gra się teraz odświeży.');location.reload();return;}
 toast(any?'Odebrano wszystkie nagrody!':'Brak nagród do odebrania');render();refreshBtn();
}
function buyPrem(){
 if(!act())return toast(pre()?'Karnet startuje 18 grudnia':'Karnet się zakończył');
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować');
 if(SV.prem)return;
 if(!window.__COIN)return toast('Brakuje linijki window.__COIN w pack4.js');
 if(window.__COIN.get()<PRICE)return toast('Za mało monet! Masz 🪙'+window.__COIN.get());
 if(!confirm('Kupić Premium za '+PRICE+' monet? Odblokuje drugi tor nagród w tym karnecie.'))return;
 window.__COIN.add(-PRICE);SV.prem=1;save();toast('Premium odblokowane!');render();
}

/* ---------- EKRAN ---------- */
const st0=el('style','',null,document.head);
st0.textContent='.xpt{display:flex;gap:8px;overflow-x:auto;width:100%;padding:6px 2px;-webkit-overflow-scrolling:touch}'+
'.xpk{flex:none;width:min(21vh,96px);display:flex;flex-direction:column;gap:6px;align-items:stretch}'+
'.xpl{text-align:center;font:900 min(3.6vh,13px) "Arial Black",Impact,sans-serif;color:#ffd93b}'+
'.xpr{border:3px solid #14102b;border-radius:12px;min-height:min(19vh,88px);padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:700 min(3.2vh,11px)/1.2 Arial,sans-serif;gap:2px;cursor:pointer;text-shadow:1px 1px 0 #14102b;color:#fff}'+
'.xpr.f{background:linear-gradient(#1f7a3a,#0d3a1c);border-color:#4cd964}'+
'.xpr.p{background:linear-gradient(#b32424,#4a0d0d);border-color:#ffd93b}'+
'.xpr.can{animation:xpp 1.3s infinite;background:linear-gradient(#ffd93b,#ff9a1f)!important;color:#14102b;text-shadow:none}'+
'.xpr.dn{filter:saturate(.5) brightness(.75)}.xpr.lk{opacity:.6}'+
'@keyframes xpp{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}';
const sc=el('div','justify-content:flex-start;overflow-y:auto;background:linear-gradient(160deg,#071230,#0e2a4d 55%,#12402c)','',document.body);
sc.id='xpb';sc.className='screen';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const W2=el('div','width:100%;max-width:960px;display:flex;flex-direction:column;gap:8px;flex:none','',sc);
const GLOW='font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b;text-shadow:0 0 8px #ffd93b88';
function card(tr,n,par){
 const r=(tr==='f'?FREE:PREM)[n-1],dn=!!(tr==='f'?SV.cl:SV.pr)[n],reached=lvl()>=n,okp=tr==='f'||!!SV.prem;
 const can=!dn&&reached&&okp&&act();
 const d=el('div','',null,par);
 d.className='xpr '+tr+(can?' can':'')+(dn?' dn':'')+(!dn&&(!reached||!okp)?' lk':'');
 lbl(r).forEach(p=>el('div','',p,d));
 el('div','font-weight:900',dn?'✔ ODEBRANO':can?'ODBIERZ':(!okp?'🔒 PREMIUM':'🔒'),d);
 d.onclick=()=>done(claim(tr,n));
}
function render(){
 if(!sc.classList.contains('on'))return;
 W2.innerHTML='';
 const L=lvl(),maxed=L>=MAXL,rem=maxed?(SV.pts-MAXL*PER)%EXN:SV.pts%PER,den=maxed?EXN:PER;
 const bar=el('div','display:flex;align-items:center;gap:8px',null,W2);
 const back=el('button','','◀',bar);back.className='btn red small';back.onclick=()=>{state='menu';show('menu');};
 el('div','font:900 min(5.6vh,22px) "Arial Black",Impact,sans-serif;color:#ffd93b;text-shadow:0 0 10px #ffd93b88,2px 2px 0 #14102b','🎄 KARNET ŚWIĄTECZNY',bar);
 el('div','margin-left:auto;font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#fff',maxed?'Poziom '+MAXL+'/'+MAXL+' ∞':'Poziom '+L+'/'+MAXL,bar);
 const pb=el('div','height:14px;background:#14102b;border-radius:8px;border:2px solid #ffd93b;overflow:hidden',null,W2);
 el('i','display:block;height:100%;width:'+Math.round(rem/den*100)+'%;background:linear-gradient(90deg,#ff4a4a,#4cd964)','',pb);
 let info;
 if(pre())info='Karnet startuje 18 grudnia.';
 else if(act())info='Koniec za '+daysLeft()+' dni • punkty tylko za miejsca 1-3 (1.: '+PTS[0]+', 2.: '+PTS[1]+', 3.: '+PTS[2]+')';
 else info='Karnet zakończony. Zdobyte skiny zostają.';
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#fff;text-align:center',info+(maxed?' • bonus co '+EXN+' pkt: jeszcze '+(EXN-rem)+' pkt':' • do poziomu '+(L+1)+': '+(PER-rem)+' pkt'),W2);
 const row=el('div','display:flex;gap:8px;flex-wrap:wrap;justify-content:center',null,W2);
 if(!SV.prem){const b=el('button','',null,row);b.className='btn green small';b.textContent='💎 KUP PREMIUM 🪙'+PRICE;b.onclick=buyPrem;}
 else el('div',GLOW,'💎 PREMIUM AKTYWNY',row);
 const ca=el('button','',null,row);ca.className='btn blue small';ca.textContent='ODBIERZ WSZYSTKO';ca.onclick=claimAll;
 if(maxed){
  const bx=el('div','border:3px solid #ffd93b;border-radius:12px;background:rgba(0,0,0,.4);padding:8px;display:flex;flex-direction:column;gap:6px;align-items:center',null,W2);
  el('div',GLOW,'♾️ NAGRODY BONUSOWE co '+EXN+' pkt (bez limitu)',bx);
  const av=Math.max(0,xAv()-SV.xc);
  el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#fff;text-align:center','Odebrane: '+SV.xc+' • do odbioru: '+av+' • następna nagroda: '+lbl(XR(SV.xc+av)).join(' + '),bx);
  if(av>0){const b=el('button','',null,bx);b.className='btn green small';b.textContent='ODBIERZ BONUSY ('+av+')';b.onclick=()=>done(claimEx());}
 }
 el('div',GLOW,'SKINY ŚWIĄTECZNE (dla postaci, którą grasz)',W2);
 const sk=el('div','display:flex;gap:8px;overflow-x:auto;padding:2px',null,W2);
 const br=BR[Math.max(0,Math.min(BR.length-1,sel|0))];
 for(let s=0;s<=3;s++){
  const own=s===0||SS.own.indexOf(s)>=0,eq=(SS.eq|0)===s;
  const d=el('div','flex:none;width:min(24vh,110px)',null,sk);
  d.className='card'+(eq?' sel':'');
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=96;cv.height=96;
  try{const c=cv.getContext('2d');if(s)styled(c,48,54,br,.4,{s:1.55},s);else _db(c,48,54,br,.4,{s:1.55});}catch(e){}
  el('div','font-size:min(3.2vh,12px)',SKN[s],d);
  el('div','font-size:min(2.8vh,10px);color:'+(eq?'#14102b':'#ffd93b'),eq?'✔ WYBRANY':own?'WYBIERZ':'🔒 '+SRC[s],d);
  d.onclick=()=>{if(!own)return toast('Zdobądź go w karnecie: '+SRC[s]);SS.eq=s;saveS();render();};
 }
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.85','Górny rząd: darmowy tor (zielony) • dolny rząd: Premium (czerwony)',W2);
 const tr=el('div','',null,W2);tr.className='xpt';
 for(let n=1;n<=MAXL;n++){
  const k=el('div','',null,tr);k.className='xpk';
  el('div','','LV '+n,k).className='xpl';
  card('f',n,k);card('p',n,k);
 }
}

/* ---------- PUNKTY ZA MIEJSCA 1-3 (tylko Team Świąteczny) ---------- */
const rpt=el('div','color:#ffd93b;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif;text-shadow:0 0 8px #ffd93b88','',null);
rpt.className='sub ol';
document.getElementById('rs').after(rpt);
const _sr=showResult;
showResult=function(){
 rpt.textContent='';
 _sr.apply(this,arguments);
 try{
  if(G&&P&&team()==='xmas'&&!G.xpd&&!G.vr&&!G.tr&&act()&&!cheat()){
   G.xpd=true;
   const place=(G.sd||G.sdc)?Math.max(1,G.place|0):(G.winner===P.team?1:2);
   const p=PTS[place-1]||0;
   if(p>0){
    const before=lvl(),bx=xAv();
    SV.pts=Math.min(1e7,SV.pts+p);save();
    rpt.textContent='🎄 +'+p+' pkt karnetu świątecznego ('+place+'. miejsce)'+(lvl()>before?' • NOWY POZIOM '+lvl()+'!':'')+(xAv()>bx?' • BONUS DO ODBIORU!':'');
   }else rpt.textContent='🎄 Karnet świąteczny: punkty tylko za miejsca 1-3';
   refreshBtn();
  }
 }catch(e){}
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function refreshBtn(){
 let can=0;
 if(act()){
  for(let n=1;n<=lvl();n++){if(!SV.cl[n])can++;if(SV.prem&&!SV.pr[n])can++;}
  can+=Math.max(0,xAv()-SV.xc);
 }
 mb.textContent='🎄 KARNET Lv'+lvl()+(can?' ('+can+' do odbioru)':'');
 mb.style.display=(!FORCE&&Date.now()>=END&&!SS.own.length)?'none':'';
}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('xpb');render();};
refreshBtn();setInterval(refreshBtn,60000);
try{buildSelect();}catch(e){}
})();
