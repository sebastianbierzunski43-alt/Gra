(function(){
if(window.__p99)return;window.__p99=1;
const K='brawlRanked1',KB='brawlBoxes1',K3='brawlArenaSave3';
const START=new Date(2026,11,26,0,0,0).getTime(),END=new Date(2027,3,26,0,0,0).getTime();
const PER=400,MAXL=300,PRICE=60000,GEMP=1800,PAGE=15;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const act=()=>Date.now()<END;
const menu=document.getElementById('menu');
if(!menu)return;
let S=Object.assign({rp:0,peak:0,w:0,l:0,d:0,str:0,pts:0,cl:{},pr:{},prem:0,rc:{},star:0,skins:[],eq:0,pend:0},jget(K,{}));
if(!Array.isArray(S.skins))S.skins=[];
['cl','pr','rc'].forEach(k=>{if(!S[k]||typeof S[k]!=='object')S[k]={};});
const save=()=>jset(K,S);
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:980;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},3000);}

/* ---------- RANGI ---------- */
const TIERS=[['Brąz','#e0a070','#7a4a22'],['Srebro','#eef2f6','#7b8794'],['Złoto','#ffe05a','#c98a1a'],['Platyna','#9af5e6','#2a9a8a'],['Diament','#9fe4ff','#2a62e0'],['Mistrz','#ff9ad0','#a02a8a'],['Legenda','#ffd93b','#e0401a']];
const RANKS=[];
for(let t=0;t<5;t++)for(let d=1;d<=3;d++)RANKS.push({n:TIERS[t][0]+' '+d,t:t,d:d});
RANKS.push({n:'Mistrz',t:5,d:0});RANKS.push({n:'Legenda',t:6,d:0});
const NR=RANKS.length-1;
const TH=[0];for(let i=1;i<=NR;i++)TH.push(TH[i-1]+100+25*(i-1));
const rankOf=rp=>{let r=0;for(let i=1;i<=NR;i++)if(rp>=TH[i])r=i;return r;};
const rankIdx=()=>rankOf(S.rp);
const ROM=['','I','II','III'];
function badge(cv,idx){
 const g=cv.getContext('2d'),w=cv.width,h=cv.height,T=TIERS[RANKS[idx].t];
 g.clearRect(0,0,w,h);
 const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,T[1]);gr.addColorStop(1,T[2]);
 g.fillStyle=gr;g.strokeStyle='#14102b';g.lineWidth=w*.06;g.lineJoin='round';
 g.beginPath();g.moveTo(w*.5,h*.04);g.lineTo(w*.92,h*.2);g.lineTo(w*.86,h*.62);g.quadraticCurveTo(w*.7,h*.88,w*.5,h*.97);g.quadraticCurveTo(w*.3,h*.88,w*.14,h*.62);g.lineTo(w*.08,h*.2);g.closePath();g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(w*.5,h*.1);g.lineTo(w*.84,h*.23);g.lineTo(w*.5,h*.4);g.lineTo(w*.16,h*.23);g.closePath();g.fill();
 g.fillStyle='#14102b';g.textAlign='center';g.textBaseline='middle';
 const R=RANKS[idx];
 g.font='900 '+Math.round(w*(R.d?.34:.4))+'px "Arial Black",Impact,sans-serif';
 g.fillText(R.d?ROM[R.d]:(R.t===5?'★':'♛'),w/2,h*.5);
}
function starIcon(cv){
 const g=cv.getContext('2d'),w=cv.width;g.clearRect(0,0,w,w);
 g.save();g.translate(w/2,w*.53);g.lineJoin='round';
 g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?w*.23:w*.47;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();
 const gr=g.createLinearGradient(0,-w*.45,0,w*.45);gr.addColorStop(0,'#d8f8ff');gr.addColorStop(1,'#37b0f0');
 g.fillStyle=gr;g.fill();g.strokeStyle='#14102b';g.lineWidth=w*.055;g.stroke();
 g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=w*.03;g.beginPath();g.moveTo(-w*.14,-w*.26);g.lineTo(-w*.04,-w*.38);g.stroke();
 g.fillStyle='#14102b';g.beginPath();g.arc(0,w*.02,w*.19,0,7);g.fill();
 g.strokeStyle='#8fe0ff';g.lineWidth=w*.025;g.stroke();
 g.fillStyle='#fff';g.font='900 '+Math.round(w*.18)+'px "Arial Black",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('BA',0,w*.025);
 g.restore();
}

/* ---------- NAGRODY ---------- */
const SKN=['','Arena Wojownik','Platynowy Strażnik','Diamentowy','Legenda Areny','Łowca Sezonu','Kosmiczny Wojownik','Bóg Areny'];
const SRC=['','ranga Złoto 1','ranga Platyna 1','ranga Diament 1','ranga Legenda','karnet: poziom 150 (darmowy)','karnet: poziom 100 (premium)','karnet: poziom 300 (premium)'];
const PINS=['🏅','🛡️','⚔️','🧿','🔱','🪖','🦅','🐺','🦁','🐉','🌠','☄️','🌌','🔮','🗡️','🏹','🪬','🎖️','🧭','🪙','💠','🏆','👑','⚜️','🔰'];
const BXN={a:'📦 Arena Box',m:'🎁 Medium Box',b:'💰 Big Box'};
function rankRw(i){
 if(i<1)return null;
 const r={c:100+i*60,g:Math.floor(i/2),o:i*3,star:1+(i>=15?2:i>=12?1:0)};
 if(i===6)r.sk=1;if(i===9)r.sk=2;if(i===12)r.sk=3;
 if(i===15){r.c=2500;r.g=25;}
 if(i===16){r.sk=4;r.c=5000;r.g=50;}
 return r;
}
function freeRw(L){
 const r={c:25+Math.floor(L/6)*5};
 if(L%5===0)r.star=1;if(L%10===0)r.box='m';
 if(L%15===0)r.pin=PINS[(L/15-1)%PINS.length];
 if(L%25===0){r.g=5;r.o=20;}
 if(L%50===0){r.box='b';r.g=15;}
 if(L===150)r.sk=5;
 if(L===300){r.c=6000;r.g=60;}
 return r;
}
function premRw(L){
 const r={c:60+L*3};
 if(L%2===0)r.o=6;if(L%5===0)r.star=2;if(L%10===0)r.g=3;
 if(L%12===0)r.pin=PINS[(L/12-1)%PINS.length];
 if(L%25===0){r.box='b';r.g=(r.g||0)+10;}
 if(L===100)r.sk=6;
 if(L===300){r.sk=7;r.c=12000;r.g=120;}
 return r;
}
function lbl(r){
 const a=[];
 if(r.c)a.push('🪙 '+fmt(r.c));if(r.g)a.push('💎 '+fmt(r.g));if(r.o)a.push('✨ '+fmt(r.o));
 if(r.star)a.push('⭐ x'+r.star);if(r.box)a.push(BXN[r.box]||r.box);if(r.pin)a.push('Emotka '+r.pin);
 if(r.sk)a.push('🎭 '+SKN[r.sk]);if(r.pp)a.push('🎫 +'+fmt(r.pp));
 return a;
}
function giveBox(k){
 if(window.__BOX&&window.__BOX.SV){const B=window.__BOX.SV;B[k]=(B[k]|0)+1;window.__BOX.save();if(window.__BOX.upd)window.__BOX.upd();return;}
 const o=jget(KB,{a:0,m:0,b:0});o[k]=(o[k]|0)+1;jset(KB,o);
}
function givePin(e){const o=jget(K3,{});o.pins=o.pins||[];if(o.pins.indexOf(e)<0)o.pins.push(e);jset(K3,o);}
function gate(quiet){
 if(cheat()){if(!quiet)toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 if(!window.__COIN){if(!quiet)toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 return true;
}
function apply(r){
 let rl=false;
 if(r.c)window.__COIN.add(r.c);
 if(r.g){if(window.__GEM)window.__GEM.add(r.g);else window.__COIN.add(r.g*33);}
 if(r.o){if(window.__GLINT)window.__GLINT.add(r.o);else window.__COIN.add(r.o*10);}
 if(r.star)S.star+=r.star;
 if(r.box){giveBox(r.box);rl=true;}
 if(r.pin){givePin(r.pin);rl=true;}
 if(r.sk&&S.skins.indexOf(r.sk)<0)S.skins.push(r.sk);
 return rl;
}
function done(rl){
 save();
 if(rl){alert('Nagroda odebrana! Gra się teraz odświeży.');location.reload();return true;}
 render();refreshBtn();return false;
}
const lvl=()=>Math.min(MAXL,Math.floor(S.pts/PER));

/* ---------- SKINY ---------- */
let curE=null;
const _de=drawEnt;
drawEnt=function(e){curE=e;try{_de.apply(this,arguments);}finally{curE=null;}};
const _db=drawBrawler;
function skin(c,x,y,d,ang,o,st){
 if(!st||(o&&o.flash))return _db(c,x,y,d,ang,o);
 const s=(o&&o.s)||1,r=d.r*s,T=performance.now()/1000;
 c.save();c.lineJoin='round';c.lineCap='round';c.lineWidth=2.6*s;c.strokeStyle='#14102b';
 if(st===2){
  c.fillStyle='#c4cbd6';c.beginPath();c.moveTo(x-r*.7,y);c.lineTo(x+r*.7,y);c.lineTo(x+r*1.2,y+r*1.6);c.quadraticCurveTo(x,y+r*1.9,x-r*1.2,y+r*1.6);c.closePath();c.fill();c.stroke();
  c.shadowColor='#9af5e6';c.shadowBlur=14;
 }else if(st===3){c.shadowColor='#7ad8ff';c.shadowBlur=16;}
 else if(st===4){
  for(let i=0;i<5;i++){
   const fx=x+(i-2)*r*.5,h=r*(1.2+.35*Math.sin(T*8+i*1.7));
   c.fillStyle=i%2?'#ff9a1f':'#ffd93b';c.beginPath();c.moveTo(fx-r*.3,y+r*.6);c.quadraticCurveTo(fx,y+r*.6-h,fx+r*.3,y+r*.6);c.closePath();c.fill();
  }
 }else if(st===7){
  for(const q of[-1,1]){c.fillStyle='#f4f8ff';c.beginPath();c.moveTo(x+q*r*.6,y);c.quadraticCurveTo(x+q*r*2.1,y-r*1.2,x+q*r*2.2,y+r*.3);c.quadraticCurveTo(x+q*r*1.7,y+r*.2,x+q*r*1.8,y+r*.9);c.quadraticCurveTo(x+q*r*1.1,y+r*.6,x+q*r*.7,y+r*.9);c.closePath();c.fill();c.stroke();}
 }
 _db(c,x,y,d,ang,o);
 c.shadowBlur=0;c.shadowColor='transparent';
 if(st===1){
  for(const q of[-1,1]){c.fillStyle='#ffcc33';c.beginPath();c.ellipse(x+q*r*.88,y+r*.1,r*.38,r*.28,0,0,7);c.fill();c.stroke();}
  c.fillStyle='#d42a2a';c.beginPath();c.moveTo(x,y-r*1.1);c.quadraticCurveTo(x+r*.7,y-r*1.9,x+r*.2,y-r*2.3);c.quadraticCurveTo(x-r*.15,y-r*1.7,x-r*.15,y-r*1.1);c.closePath();c.fill();c.stroke();
 }else if(st===3){
  for(let i=0;i<4;i++){
   const a=T*1.5+i*1.5708,cx=x+Math.cos(a)*r*1.5,cy=y-r*.3+Math.sin(a)*r*.5;
   c.fillStyle='#bff0ff';c.beginPath();c.moveTo(cx,cy-r*.32);c.lineTo(cx+r*.2,cy);c.lineTo(cx,cy+r*.32);c.lineTo(cx-r*.2,cy);c.closePath();c.fill();c.stroke();
  }
 }else if(st===4){
  c.fillStyle='#ffd93b';c.beginPath();const b=y-r*.95;
  c.moveTo(x-r*.7,b);c.lineTo(x-r*.7,b-r*.7);c.lineTo(x-r*.33,b-r*.38);c.lineTo(x,b-r*.85);c.lineTo(x+r*.33,b-r*.38);c.lineTo(x+r*.7,b-r*.7);c.lineTo(x+r*.7,b);c.closePath();c.fill();c.stroke();
 }else if(st===5){
  c.fillStyle='#1a2a1a';c.beginPath();c.arc(x,y-r*.45,r*.92,Math.PI,6.2832);c.lineTo(x+r*.92,y-r*.1);c.lineTo(x-r*.92,y-r*.1);c.closePath();c.fill();c.stroke();
  c.fillStyle='#8aff56';for(const q of[-1,1]){c.beginPath();c.arc(x+q*r*.28,y-r*.3,r*.1,0,7);c.fill();}
 }else if(st===6){
  c.fillStyle='rgba(160,230,255,.25)';c.beginPath();c.arc(x,y-r*.38,r*1.02,0,7);c.fill();c.strokeStyle='rgba(200,240,255,.95)';c.lineWidth=3*s;c.stroke();
  c.fillStyle='#fff';for(let i=0;i<4;i++){const a=T*.8+i*1.57;c.beginPath();c.arc(x+Math.cos(a)*r*.8,y-r*.38+Math.sin(a)*r*.7,r*.06,0,7);c.fill();}
  c.strokeStyle='#14102b';c.lineWidth=2.6*s;c.beginPath();c.moveTo(x,y-r*1.4);c.lineTo(x+r*.2,y-r*1.9);c.stroke();
  c.fillStyle='#ff4a4a';c.beginPath();c.arc(x+r*.2,y-r*1.95,r*.12,0,7);c.fill();c.stroke();
 }else if(st===7){
  c.strokeStyle='#14102b';c.lineWidth=6*s;c.beginPath();c.ellipse(x,y-r*1.65,r*.7,r*.18,0,0,7);c.stroke();
  c.strokeStyle='#ffd93b';c.lineWidth=3.5*s;c.stroke();
  if(Math.sin(T*9)>.5){c.strokeStyle='#fff27a';c.lineWidth=2.5*s;c.beginPath();c.moveTo(x+r*1.8,y-r*1.1);c.lineTo(x+r*1.4,y-r*.4);c.lineTo(x+r*1.9,y-r*.3);c.lineTo(x+r*1.5,y+r*.5);c.stroke();}
 }
 c.restore();
}
drawBrawler=function(c,x,y,d,ang,o){
 let st=0;
 if(curE)st=curE===P?(S.eq|0):0;
 else if(typeof sel!=='undefined'&&d===BR[sel])st=S.eq|0;
 if(st&&S.skins.indexOf(st)<0)st=0;
 return skin(c,x,y,d,ang,o,st);
};

/* ---------- GRA RANKINGOWA ---------- */
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,w,n){const b=sb(re);if(!b)return;let i=0;while(!w.test(b.textContent)&&i++<(n||5))b.click();}
let want=false;
function startRanked(){
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Gry rankingowe działają tylko offline');
 if(cheat())return toast('Wyłącz kod Quorek, żeby grać rankingowo');
 cyc(/TRYB/,/3 vs 3/,5);cyc(/MECZ/,/DIAMENTY/,4);cyc(/NOKAUT/,/WYŁ/,2);
 want=true;startGame();
}
const _sg=startGame;
startGame=function(){
 const k=want;want=false;
 const r=_sg.apply(this,arguments);
 try{
  if(k){
   if(G&&P&&!G.sd&&!G.sdc&&!G.kn&&!G.bb&&!G.tr&&!G.tw)initRanked();
   else toast('Nie udało się ustawić trybu 3 vs 3. Wybierz go ręcznie.');
  }
 }catch(e){}
 return r;
};
function initRanked(){
 G.rk=true;G.awarded=true;G.rkd=true;G.bdi=true;
 S.pend=1;save();
 const f=clamp(rankIdx()/NR,0,1);
 for(const e of G.ents){
  if(e===P||e.human||e.remote)continue;
  if(e.team===P.team){e.bd=.8;continue;}
  e.bd=clamp(.35+.65*f,0,1);
  e.max=e.hp=Math.round(e.max*(.7+.5*f));
  e.dm=(e.dm||1)*(.65+.6*f);
 }
}
const rbox=el('div','color:#8fd8ff;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rbox.className='sub ol';
document.getElementById('rs').after(rbox);
function loss(){return 12+rankIdx();}
function addPts(p){if(act()&&p>0)S.pts=Math.min(MAXL*PER,S.pts+p);}
const _sr=showResult;
showResult=function(){
 rbox.textContent='';
 const r=_sr.apply(this,arguments);
 try{
  if(G&&P&&G.rk&&!G.rkdn){
   G.rkdn=true;S.pend=0;
   const before=rankIdx(),win=G.winner===P.team,draw=G.winner===-1||G.winner===undefined||G.winner===null;
   const kills=P.kills|0;let d=0;
   if(win){S.w++;S.str++;d=22+Math.min(5,kills)+(S.str>=3?5:0);addPts(320+kills*10);}
   else if(draw){S.d++;S.str=0;addPts(180+kills*10);}
   else{S.l++;S.str=0;d=-loss();addPts(140+kills*10);}
   S.rp=Math.max(0,S.rp+d);
   const after=rankIdx();
   if(after>S.peak)S.peak=after;
   let star=0;
   if(R()<(win?.6:draw?.4:.25))star++;
   let msg='🏅 '+(d>=0?'+':'')+d+' RP • '+RANKS[after].n+' ('+fmt(S.rp)+' RP)';
   if(after>before){star++;msg+=' ⬆️ AWANS!';}
   else if(after<before)msg+=' ⬇️ spadek';
   if(star){S.star+=star;msg+=' • ⭐ +'+star;}
   save();rbox.textContent=msg;refreshBtn();
  }
 }catch(e){}
 return r;
};
setInterval(()=>{
 if(S.pend&&!(G&&G.rk)){
  S.pend=0;
  if(!cheat()){const l=loss();S.l++;S.str=0;S.rp=Math.max(0,S.rp-l);save();toast('Przerwany mecz rankingowy: porażka (−'+l+' RP)');refreshBtn();}
  else save();
 }
},2000);

/* ---------- GWIAZDKI ---------- */
const st0=el('style','',null,document.head);
st0.textContent='@keyframes rks{0%,100%{transform:rotate(0) scale(1)}25%{transform:rotate(-14deg) scale(1.15)}75%{transform:rotate(14deg) scale(1.15)}}'+
'.rkt{display:flex;gap:8px;overflow-x:auto;width:100%;padding:6px 2px;-webkit-overflow-scrolling:touch}'+
'.rkk{flex:none;width:min(21vh,96px);display:flex;flex-direction:column;gap:6px;align-items:stretch}'+
'.rkl{text-align:center;font:900 min(3.6vh,13px) "Arial Black",Impact,sans-serif;color:#7ad8ff}'+
'.rkr{border:3px solid #14102b;border-radius:12px;min-height:min(19vh,92px);padding:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:700 min(3.2vh,11px)/1.2 Arial,sans-serif;gap:2px;cursor:pointer;text-shadow:1px 1px 0 #14102b;color:#fff}'+
'.rkr.f{background:linear-gradient(#1a5a7a,#0d2a4a);border-color:#7ad8ff}.rkr.p{background:linear-gradient(#6a1a7a,#2a0d4a);border-color:#ffd93b}'+
'.rkr.can{animation:rkp 1.3s infinite;background:linear-gradient(#ffd93b,#ff9a1f)!important;color:#14102b;text-shadow:none}'+
'.rkr.dn{filter:saturate(.5) brightness(.75)}.rkr.lk{opacity:.6}@keyframes rkp{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}';
const ov=el('div','position:fixed;inset:0;z-index:975;background:rgba(10,5,30,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;color:#fff;padding:14px;font-family:"Arial Black",Impact,sans-serif;overflow:auto',null,document.body);
function openStars(n){
 if(!gate(false))return;
 n=Math.min(n,S.star);if(n<1)return toast('Nie masz gwiazdek');
 S.star-=n;
 const A={c:0,g:0,o:0,pp:0,box:{},pins:[],sk:[]};
 for(let i=0;i<n;i++){
  A.c+=ri(80,300);
  if(R()<.45)A.g+=ri(1,3);
  if(R()<.6)A.o+=ri(4,12);
  if(R()<.55){const x=ri(150,450);if(act())A.pp+=x;else A.c+=Math.round(x/4);}
  if(R()<.12)A.box.a=(A.box.a|0)+1;
  if(R()<.1){const own=(jget(K3,{}).pins)||[],p=PINS.filter(e=>own.indexOf(e)<0&&A.pins.indexOf(e)<0);if(p.length)A.pins.push(p[Math.floor(R()*p.length)]);}
  if(R()<.04&&window.__SKINS){
   const pool=[];BR.forEach(b=>[1,2,3].forEach(k=>{if(!window.__SKINS.has(b.id,k)&&!A.sk.some(x=>x[0]===b.id&&x[1]===k))pool.push([b.id,k]);}));
   if(pool.length)A.sk.push(pool[Math.floor(R()*pool.length)]);
  }
 }
 window.__COIN.add(A.c);
 if(A.g){if(window.__GEM)window.__GEM.add(A.g);else window.__COIN.add(A.g*33);}
 if(A.o){if(window.__GLINT)window.__GLINT.add(A.o);else window.__COIN.add(A.o*10);}
 S.pts=Math.min(MAXL*PER,S.pts+A.pp);
 Object.keys(A.box).forEach(k=>{for(let i=0;i<A.box[k];i++)giveBox(k);});
 A.pins.forEach(givePin);
 A.sk.forEach(s=>window.__SKINS.give(s[0],s[1]));
 save();
 const rl=!!(A.pins.length||Object.keys(A.box).length);
 ov.innerHTML='';ov.style.display='flex';
 const cv=el('canvas','width:min(24vh,110px);height:min(24vh,110px);animation:rks .5s infinite',null,ov);cv.width=cv.height=220;starIcon(cv);
 setTimeout(()=>{
  ov.innerHTML='';
  el('div','font-size:min(6vh,24px);color:#7ad8ff','⭐ OTWARTO: '+n+' x Gwiazdka',ov);
  const L=[];
  if(A.c)L.push('🪙 +'+fmt(A.c)+' monet');if(A.g)L.push('💎 +'+A.g+' gemów');if(A.o)L.push('✨ +'+A.o+' odbłysków');
  if(A.pp)L.push('🎫 +'+fmt(A.pp)+' pkt karnetu rankingowego');
  Object.keys(A.box).forEach(k=>L.push((BXN[k]||k)+' x'+A.box[k]));
  A.pins.forEach(e=>L.push('😎 Nowa emotka: '+e));
  A.sk.forEach(s=>L.push('🎭 Nowy skin SKINY+ ('+s[0]+')'));
  const b=el('div','display:flex;flex-direction:column;gap:5px;max-height:50vh;overflow:auto;width:min(92vw,440px)',null,ov);
  L.forEach(t=>el('div','font:700 min(4vh,16px) Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:12px;padding:5px 12px',t,b));
  const ok=el('button','font-size:min(4.6vh,18px)',rl?'OK (gra się odświeży)':'OK',ov);ok.className='btn green';
  ok.onclick=()=>{ov.style.display='none';if(rl)location.reload();else{render();refreshBtn();}};
 },1700);
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='rkd';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="rkb">◀</button><div class="h2 ol">🏅 RANKINGOWE</div><div class="h2 ol" id="rkw" style="margin-left:auto;font-size:min(3.4vh,13px)"></div></div><div id="rkt" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"></div><div id="rkc" style="width:100%;max-width:980px;overflow:auto;max-height:76vh;display:flex;flex-direction:column;gap:8px;padding:2px;-webkit-overflow-scrolling:touch"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let tab=0,page=-1;
function bt(par,txt,cls,fn,css){const b=el('button','font-size:min(3.8vh,14px);padding:.25em .7em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=fn;return b;}
function card(par,css){return el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#2a3a8a,#141c5a);padding:8px 10px;color:#fff;text-shadow:1px 1px 0 #14102b;'+(css||''),null,par);}
function render(){
 if(!sc.classList.contains('on'))return;
 q('rkw').textContent='⭐ '+S.star;
 const T=q('rkt');T.innerHTML='';
 ['🏅 RANGA','🎫 KARNET','🎭 SKINY','⭐ GWIAZDKI'].forEach((t,i)=>{const b=bt(T,t,tab===i?'green':'blue',()=>{tab=i;render();});});
 const C=q('rkc'),st=C.scrollTop;C.innerHTML='';
 if(tab===0)tRank(C);else if(tab===1)tPass(C);else if(tab===2)tSkins(C);else tStars(C);
 C.scrollTop=st;
}
function tRank(C){
 const i=rankIdx(),R0=RANKS[i],nx=i<NR?TH[i+1]:TH[NR],pv=TH[i];
 const top=card(C,'display:flex;gap:14px;align-items:center;flex-wrap:wrap');
 const cv=el('canvas','width:min(24vh,110px);height:min(24vh,110px);flex:none',null,top);cv.width=cv.height=220;badge(cv,i);
 const m=el('div','flex:1;min-width:180px;display:flex;flex-direction:column;gap:5px',null,top);
 el('div','font:900 min(6vh,24px) "Arial Black",Impact,sans-serif;color:'+TIERS[R0.t][1],R0.n,m);
 el('div','font:700 min(3.8vh,15px) Arial,sans-serif',fmt(S.rp)+' RP'+(i<NR?' • do następnej rangi: '+fmt(nx-S.rp)+' RP':' • najwyższa ranga!'),m);
 const pb=el('div','height:14px;background:#14102b;border-radius:8px;border:2px solid #7ad8ff;overflow:hidden',null,m);
 el('i','display:block;height:100%;width:'+(i<NR?Math.round((S.rp-pv)/(nx-pv)*100):100)+'%;background:linear-gradient(90deg,#7ad8ff,#ff7ad8)','',pb);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85','Zwycięstwa '+S.w+' • remisy '+S.d+' • porażki '+S.l+' • seria '+S.str+' • najwyższa ranga: '+RANKS[S.peak].n,m);
 el('div','font:700 min(3.2vh,12px)/1.4 Arial,sans-serif;color:#ffd93b','Wygrana: +22 RP (+do 5 za zabójstwa, +5 za serię 3). Porażka: −'+loss()+' RP (im wyższa ranga, tym więcej). Remis: 0. Mecze rankingowe nie dają pucharów. Wyjście z meczu = porażka.',m);
 const pl=bt(m,'⚔️ GRAJ RANKINGOWO','green',startRanked,'font-size:min(4.4vh,17px);align-self:flex-start');
 el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#7ad8ff;margin-top:4px','DROGA RANG I NAGRODY',C);
 for(let k=NR;k>=0;k--){
  const r=card(C,'display:flex;gap:10px;align-items:center;flex-wrap:wrap'+(k===i?';border-color:#ffd93b;box-shadow:0 0 12px #ffd93b88':''));
  const b=el('canvas','width:44px;height:44px;flex:none',null,r);b.width=b.height=88;badge(b,k);
  const mid=el('div','flex:1;min-width:140px;display:flex;flex-direction:column;gap:2px',null,r);
  el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:'+TIERS[RANKS[k].t][1],RANKS[k].n+(k===i?'  ◀ TY':''),mid);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.85','od '+fmt(TH[k])+' RP',mid);
  const rw=rankRw(k);
  if(rw){
   el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#ffd93b',lbl(rw).join('  '),mid);
   const reached=S.peak>=k,cl=!!S.rc[k];
   if(cl)el('div','font:900 12px Arial,sans-serif;color:#8aff56','✔ ODEBRANO',r);
   else if(reached)bt(r,'ODBIERZ','green',()=>{if(!gate(false))return;const rl=apply(rw);S.rc[k]=1;toast('Odebrano nagrodę za rangę');done(rl);});
   else el('div','font:700 12px Arial,sans-serif;opacity:.7','🔒',r);
  }
 }
}
function tPass(C){
 const L=lvl(),maxed=L>=MAXL,rem=maxed?PER:S.pts%PER;
 if(page<0)page=Math.min(Math.floor(MAXL/PAGE)-1,Math.floor(Math.max(0,L-1)/PAGE));
 const days=Math.max(0,Math.ceil((END-Date.now())/86400000));
 const h=card(C,'display:flex;flex-direction:column;gap:6px');
 el('div','font:900 min(4.6vh,18px) "Arial Black",Impact,sans-serif;color:#7ad8ff','🎫 KARNET RANKINGOWY • SEZON 1',h);
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif','Poziom '+L+'/'+MAXL+(maxed?'':' • do następnego: '+fmt(PER-rem)+' pkt')+' • '+(act()?'koniec za '+days+' dni (26.04.2027)':'sezon zakończony')+' • punkty dostajesz za mecze rankingowe',h);
 const pb=el('div','height:14px;background:#14102b;border-radius:8px;border:2px solid #7ad8ff;overflow:hidden',null,h);
 el('i','display:block;height:100%;width:'+Math.round(rem/PER*100)+'%;background:linear-gradient(90deg,#7ad8ff,#ff7ad8)','',pb);
 const r=el('div','display:flex;gap:8px;flex-wrap:wrap',null,h);
 if(!S.prem)bt(r,'💎 KUP PREMIUM 🪙'+fmt(PRICE)+' / '+fmt(GEMP)+' 💎','green',buyPrem);
 else el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#ffd93b','💎 PREMIUM AKTYWNY',r);
 bt(r,'ODBIERZ WSZYSTKO','blue',claimAll);
 const nav=el('div','display:flex;gap:8px;align-items:center;justify-content:center',null,C);
 const pages=MAXL/PAGE;
 bt(nav,'◀','blue',()=>{page=Math.max(0,page-1);render();});
 el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#fff','Poziomy '+(page*PAGE+1)+'-'+(page*PAGE+PAGE),nav);
 bt(nav,'▶','blue',()=>{page=Math.min(pages-1,page+1);render();});
 bt(nav,'DO MNIE','blue',()=>{page=-1;render();});
 const tr=el('div','',null,C);tr.className='rkt';
 for(let n=page*PAGE+1;n<=page*PAGE+PAGE;n++){
  const k=el('div','',null,tr);k.className='rkk';
  el('div','','LV '+n,k).className='rkl';
  pcard(k,'f',n,L);pcard(k,'p',n,L);
 }
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85','Górny rząd: darmowy tor • dolny rząd: Premium (złoty).',C);
}
function pcard(par,tr,n,L){
 const rw=(tr==='f'?freeRw:premRw)(n),store=tr==='f'?S.cl:S.pr,dn=!!store[n],reached=L>=n,okp=tr==='f'||!!S.prem,can=!dn&&reached&&okp;
 const d=el('div','',null,par);d.className='rkr '+tr+(can?' can':'')+(dn?' dn':'')+(!dn&&(!reached||!okp)?' lk':'');
 lbl(rw).forEach(t=>el('div','',t,d));
 el('div','font-weight:900',dn?'✔':can?'ODBIERZ':(!okp?'🔒 PREM.':'🔒'),d);
 d.onclick=()=>claimP(tr,n);
}
function claimP(tr,n,quiet){
 const store=tr==='f'?S.cl:S.pr,rw=(tr==='f'?freeRw:premRw)(n);
 if(store[n])return false;
 if(lvl()<n){if(!quiet)toast('Poziom '+n+' jeszcze zablokowany');return false;}
 if(tr==='p'&&!S.prem){if(!quiet)toast('Najpierw kup Premium');return false;}
 if(!gate(quiet))return false;
 const rl=apply(rw);store[n]=1;
 if(!quiet){done(rl);}
 return rl?'reload':true;
}
function claimAll(){
 let any=false,rl=false;
 for(let n=1;n<=lvl();n++)['f','p'].forEach(t=>{const x=claimP(t,n,true);if(x)any=true;if(x==='reload')rl=true;});
 if(!any)return toast('Brak nagród do odebrania');
 toast('Odebrano wszystkie nagrody!');done(rl);
}
function buyPrem(){
 if(!act())return toast('Sezon się zakończył');
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować');
 if(S.prem)return;
 const ok=()=>{S.prem=1;save();toast('Premium odblokowane!');render();};
 if(window.__GEM&&window.__GEM.payPrem)return window.__GEM.payPrem(PRICE,GEMP,ok);
 if(!window.__COIN)return toast('Brakuje linijki window.__COIN w pack4.js');
 if(window.__COIN.get()<PRICE)return toast('Za mało monet! Masz 🪙'+fmt(window.__COIN.get()));
 if(!confirm('Kupić Premium za '+fmt(PRICE)+' monet?'))return;
 window.__COIN.add(-PRICE);ok();
}
function tSkins(C){
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;opacity:.9','Skiny działają na postaci, którą grasz. Zdobywasz je za rangi i w karnecie.',C);
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(26vh,130px),1fr));gap:8px',null,C);
 const br=BR[Math.max(0,Math.min(BR.length-1,typeof sel!=='undefined'?sel|0:0))];
 for(let s=0;s<=7;s++){
  const own=s===0||S.skins.indexOf(s)>=0,eq=(S.eq|0)===s;
  const d=el('div','',null,g);d.className='card'+(eq?' sel':'');d.style.cssText='padding:6px;cursor:pointer;text-align:center;display:flex;flex-direction:column;gap:3px;align-items:center';
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=cv.height=120;
  try{const c=cv.getContext('2d');c.scale(120/96,120/96);skin(c,48,54,br,.4,{s:1.55},s);}catch(e){}
  el('div','font-size:min(3.4vh,12px)',s?SKN[s]:'Brak skina',d);
  el('div','font-size:min(2.8vh,10px);color:'+(eq?'#14102b':'#ffd93b'),eq?'✔ WYBRANY':own?'WYBIERZ':'🔒 '+SRC[s],d);
  d.onclick=()=>{if(!own)return toast('Zdobądź go: '+SRC[s]);S.eq=s;save();render();};
 }
}
function tStars(C){
 const k=card(C,'display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center');
 const cv=el('canvas','width:min(30vh,140px);height:min(30vh,140px)',null,k);cv.width=cv.height=280;starIcon(cv);
 el('div','font:900 min(6vh,24px) "Arial Black",Impact,sans-serif;color:#7ad8ff','Masz: '+S.star+' '+(S.star===1?'gwiazdkę':'gwiazdek'),k);
 const r=el('div','display:flex;gap:8px;flex-wrap:wrap;justify-content:center',null,k);
 bt(r,'OTWÓRZ ×1','green',()=>openStars(1));bt(r,'×5','green',()=>openStars(5));bt(r,'WSZYSTKIE','green',()=>openStars(S.star));
 el('div','font:700 min(3.4vh,13px)/1.5 Arial,sans-serif;max-width:520px;opacity:.9','Gwiazdki dostajesz za mecze rankingowe (po wygranej 60%, po porażce 25%), za każdy awans na wyższą rangę i z karnetu rankingowego. W środku: monety, gemy, odbłyski, punkty karnetu, skrzynki, emotki i rzadko skin SKINY+.',k);
}
q('rkb').onclick=()=>{state='menu';show('menu');};

/* ---------- WEJŚCIA ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function refreshBtn(){
 let can=S.star>0;
 for(let k=1;k<=NR&&!can;k++)if(S.peak>=k&&!S.rc[k])can=true;
 mb.textContent='🏅 RANKINGOWE'+(can?'!':'');
}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
mb.onclick=()=>{state='select';show('rkd');tab=0;page=-1;render();};
refreshBtn();
const mg=document.getElementById('mgrid');
function addCard(){
 if(!mg||mg.querySelector('.rkcard'))return;
 const d=el('div','',null,mg);d.className='mc rkcard';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent='🏅';d.children[1].textContent='Rankingowe';
 d.children[2].textContent='3 vs 3 o klejnoty z rangami od Brąz 1 do Legendy. Bez pucharów, za to z karnetem na 300 poziomów, skinami i gwiazdkami.';
 d.children[3].textContent='RP • offline';
 d.onclick=()=>{state='select';show('rkd');tab=0;page=-1;render();};
}
if(mg){new MutationObserver(addCard).observe(mg,{childList:true});addCard();}
 window.__RK={S:S,save:save,TIERS:TIERS,RANKS:RANKS,TH:TH,NR:NR,rankIdx:rankIdx,badge:badge,initRanked:initRanked,refreshBtn:refreshBtn,cheat:cheat};
})();
