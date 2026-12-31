(function(){
if(window.__p102)return;window.__p102=1;
const TEST_SEC=0; /* >0 = test: odliczanie za tyle sekund od wczytania gry */
const FORCE=false;
const YEAR=2027,T0=Date.now();
const TARGET=TEST_SEC>0?T0+TEST_SEC*1000:new Date(2027,0,1,0,0,0).getTime();
const START=TEST_SEC>0?T0-1000:new Date(2026,11,30,0,0,0).getTime();
const END=TEST_SEC>0?TARGET+3*86400000:new Date(2027,0,3,0,0,0).getTime();
const K='brawlNye1'+(TEST_SEC>0?'t':''),K3='brawlArenaSave3',KB='brawlBoxes1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const p2=n=>('0'+n).slice(-2);
const menu=document.getElementById('menu');
if(!menu)return;
let S=Object.assign({fw:0,tr:{},dl:{},pres:0,cel:0,mid:0,eq:0,skins:[],th:1,mu:1,bg:1},jget(K,{}));
if(!Array.isArray(S.skins))S.skins=[];
if(!S.tr||typeof S.tr!=='object')S.tr={};
if(!S.dl||typeof S.dl!=='object')S.dl={};
const save=()=>jset(K,S);
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const rem=()=>TARGET-Date.now();
function fmtT(ms){const s=Math.max(0,Math.floor(ms/1000)),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),x=s%60;return(d?d+'d ':'')+p2(h)+':'+p2(m)+':'+p2(x);}
const inMatch=()=>{try{return !!G&&(state==='play'||state==='over'||state==='pause');}catch(e){return false;}};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147483400;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

/* ---------- NAGRODY ---------- */
const SKN=['','Sylwester','Złota Północ'];
const BXN={a:'📦 Arena Box',m:'🎁 Medium Box',b:'💰 Big Box'};
const TIERS=[[20,{c:150}],[50,{o:15}],[90,{box:'a'}],[140,{g:3}],[200,{pin:'🥂'}],[270,{box:'m'}],[350,{g:5,o:30}],[440,{c:600}],[540,{pin:'🎆'}],[650,{box:'b'}],[770,{g:10}],[900,{c:1500,g:10,sk:1,pin:'🎇'}]];
const DAILY=[[new Date(2026,11,30),{c:100,g:1}],[new Date(2026,11,31),{c:300,g:3,o:20}],[new Date(2027,0,1),{c:200,g:2,o:10}],[new Date(2027,0,2),{c:100,g:1}]];
const MID_FULL={c:2027,g:20,o:100,box:'b',pin:'🎊',sk:2};
const MID_LATE={c:800,g:6,o:30,box:'m'};
function lbl(r){
 const a=[];
 if(r.c)a.push('🪙 '+fmt(r.c));if(r.g)a.push('💎 '+r.g);if(r.o)a.push('✨ '+r.o);
 if(r.box)a.push(BXN[r.box]);if(r.pin)a.push('Emotka '+r.pin);if(r.sk)a.push('🎭 Skin '+SKN[r.sk]);
 return a;
}
function giveBox(k){
 if(window.__BOX&&window.__BOX.SV){const B=window.__BOX.SV;B[k]=(B[k]|0)+1;window.__BOX.save();if(window.__BOX.upd)window.__BOX.upd();return;}
 const o=jget(KB,{a:0,m:0,b:0});o[k]=(o[k]|0)+1;jset(KB,o);
}
function apply(r){
 let rl=false;
 if(r.c)window.__COIN.add(r.c);
 if(r.g){if(window.__GEM)window.__GEM.add(r.g);else window.__COIN.add(r.g*33);}
 if(r.o){if(window.__GLINT)window.__GLINT.add(r.o);else window.__COIN.add(r.o*10);}
 if(r.box)giveBox(r.box);
 if(r.pin){const o=jget(K3,{});o.pins=o.pins||[];if(o.pins.indexOf(r.pin)<0){o.pins.push(r.pin);jset(K3,o);rl=true;}}
 if(r.sk&&S.skins.indexOf(r.sk)<0)S.skins.push(r.sk);
 return rl;
}
function gate(){
 if(cheat()){toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 if(!window.__COIN){toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 if(!act()){toast('Wydarzenie się zakończyło');return false;}
 return true;
}
function done(rl,msg){
 save();refreshBtn();
 if(rl){alert((msg||'Nagroda odebrana')+'\nGra się teraz odświeży.');location.reload();}
 else{toast(msg||'Odebrano!');render();}
}
const dkey=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
function claimT(i,quiet){
 const t=TIERS[i];if(S.tr[i])return false;
 if(S.fw<t[0]){if(!quiet)toast('Potrzeba '+t[0]+' 🎆 (masz '+S.fw+')');return false;}
 if(!gate())return false;
 const rl=apply(t[1]);S.tr[i]=1;
 if(!quiet)done(rl,'Odebrano: '+lbl(t[1]).join(' + '));
 return rl?'reload':true;
}
function claimAllT(){
 let any=false,rl=false;
 TIERS.forEach((t,i)=>{if(S.fw>=t[0]&&!S.tr[i]){const x=claimT(i,true);if(x)any=true;if(x==='reload')rl=true;}});
 DAILY.forEach(d=>{const k=dkey(d[0]);if(Date.now()>=d[0].getTime()&&!S.dl[k]&&gate()){rl=apply(d[1])||rl;S.dl[k]=1;any=true;}});
 if(!any)return toast('Brak nagród do odebrania');
 done(rl,'Odebrano wszystkie nagrody!');
}
function claimMid(){
 if(rem()>0)return toast('Nagroda będzie dostępna po północy');
 if(S.mid)return toast('Nagroda noworoczna już odebrana');
 if(!gate())return false;
 const r=S.pres?MID_FULL:MID_LATE,rl=apply(r);S.mid=1;
 save();refreshBtn();
 return rl?'reload':true;
}

/* ---------- SKINY ---------- */
let curE=null;
const _de=drawEnt;
drawEnt=function(e){curE=e;try{_de.apply(this,arguments);}finally{curE=null;}};
const _db=drawBrawler;
function skin(c,x,y,d,ang,o,st){
 if(!st||(o&&o.flash))return _db(c,x,y,d,ang,o);
 const s=(o&&o.s)||1,r=d.r*s,T=performance.now()/1000;
 c.save();
 if(st===2){c.shadowColor='#ffd93b';c.shadowBlur=16;}
 _db(c,x,y,d,ang,o);
 c.restore();
 c.save();c.lineJoin='round';c.lineWidth=2.6*s;c.strokeStyle='#14102b';
 const sp=(px,py,sz,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(px,py-sz);c.lineTo(px+sz*.35,py);c.lineTo(px,py+sz);c.lineTo(px-sz*.35,py);c.closePath();c.fill();};
 if(st===1){
  const b=y-r*.95;
  c.fillStyle='#ffd93b';c.beginPath();c.moveTo(x-r*.6,b);c.lineTo(x+r*.6,b);c.lineTo(x+r*.05,b-r*1.3);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=2.4*s;
  for(let i=1;i<=2;i++){const f=i/3;c.beginPath();c.moveTo(x-r*.6+r*.65*f,b-r*1.3*f);c.lineTo(x+r*.6-r*.55*f,b-r*1.3*f);c.stroke();}
  c.fillStyle='#fff';c.beginPath();c.arc(x+r*.05,b-r*1.34,r*.17,0,7);c.fill();c.stroke();
  for(let i=0;i<5;i++){const a=T*1.4+i*1.2566;sp(x+Math.cos(a)*r*1.5,y-r*.3+Math.sin(a)*r*.7,r*.2,i%2?'#ffd93b':'#ffffff');}
 }else{
  for(let i=0;i<4;i++){const a=-T*1.1+i*1.5708;sp(x+Math.cos(a)*r*1.3,y-r*.2+Math.sin(a)*r*.6,r*.17,'#ffe27a');}
  try{tx(c,'2027',x,y-r*1.75,Math.max(9,r*.55),'#ffd93b');}catch(e){}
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

/* ---------- DŹWIĘK ---------- */
function beep(f,d,t,v,f2){
 try{
  initAudio();if(typeof AC==='undefined'||!AC)return;
  const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type=t;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);
  g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);
  o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.02);
 }catch(e){}
}
function fanfare(){
 [523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>setTimeout(()=>beep(f,.35,'triangle',.08),i*130));
 setTimeout(()=>{beep(130,.7,'sawtooth',.07,60);},200);
}

/* ---------- FAJERWERKI ---------- */
const COLS=['#ffd93b','#ff5a5a','#5aa9ff','#5cdc6a','#ff7ab8','#19e6ff','#ffffff','#ffa84a'];
function mkFW(){
 const Pt=[],RK=[];
 function burst(x,y,col,n){
  if(Pt.length>650)return;col=col||COLS[Math.random()*COLS.length|0];
  for(let i=0;i<n;i++){const a=Math.random()*6.2832,s=30+Math.random()*(60+n*1.6);Pt.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:.8+Math.random()*.8,c:i%7===0?'#ffffff':col});}
 }
 function step(c,W,H,dt,rate,fade){
  if(Math.random()<rate*dt&&RK.length<8)RK.push({x:W*(.1+Math.random()*.8),y:H,vy:-(H*(.75+Math.random()*.4)),ty:H*(.15+Math.random()*.4),c:COLS[Math.random()*COLS.length|0]});
  c.globalCompositeOperation='destination-out';c.fillStyle='rgba(0,0,0,'+fade+')';c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';
  for(let i=RK.length-1;i>=0;i--){const r=RK[i];r.y+=r.vy*dt;c.fillStyle='#fff3c0';c.fillRect(r.x-1,r.y,2,8);if(r.y<=r.ty){burst(r.x,r.y,r.c,45+(Math.random()*35|0));RK.splice(i,1);}}
  for(let i=Pt.length-1;i>=0;i--){const p=Pt[i];p.vy+=90*dt;p.vx*=.992;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt/p.d;if(p.l<=0){Pt.splice(i,1);continue;}c.globalAlpha=Math.max(0,p.l);c.fillStyle=p.c;c.fillRect(p.x-1.3,p.y-1.3,2.6,2.6);}
  c.globalAlpha=1;
 }
 return{step:step,burst:burst};
}
const FWo=mkFW(),FWb=mkFW();
function sizeC(cv){const w=Math.round(cv.clientWidth*.75),h=Math.round(cv.clientHeight*.75);if(w<10||h<10)return false;if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;return true;}

/* ---------- STYLE ---------- */
const st=el('style','',null,document.head);
st.textContent='@keyframes nyp{0%{transform:scale(1.4);opacity:.4}100%{transform:scale(1);opacity:1}}@keyframes nyg{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35)}}'+
'html body.sy.mod #menu .mpx,html body.sy #menu .mpx,html body.sy.mod #menu .mpb,html body.sy #menu .mpb{background:linear-gradient(180deg,#fff1b8,#e0b040 48%,#9a6a10)!important;color:#2a1a00!important;text-shadow:0 1px 0 rgba(255,255,255,.55)!important;border:3px solid #3a2400!important;border-bottom-width:5px!important;box-shadow:0 0 12px rgba(255,200,60,.45),inset 0 2px 0 rgba(255,255,255,.7)!important}'+
'html body.sy #menu #mR .mpx:nth-child(even),html body.sy #menu #mL .mpx:nth-child(even){background:linear-gradient(180deg,#4a3a8a,#150a30)!important;color:#ffe27a!important;text-shadow:0 2px 0 #000!important;border-color:#ffd93b!important}'+
'html body.sy #menu .mpx:after{content:"✨";position:absolute;right:3px;bottom:-4px;font-size:11px;animation:nyg 1.6s infinite}'+
'html body.sy.mod #menu #play,html body.sy #menu #play{background:linear-gradient(#fff1b8,#ffb12a 55%,#e0701a)!important;border-color:#3a2400!important;box-shadow:0 0 22px rgba(255,200,60,.8),inset 0 3px 0 rgba(255,255,255,.7)!important}'+
'html body.sy #menu .title{filter:drop-shadow(0 4px 0 #14102b) drop-shadow(0 0 18px rgba(255,217,59,.7))!important}';

/* ---------- TŁO LOBBY ---------- */
const BG='radial-gradient(circle at 50% -10%,#4a3408 0,#1a1030 45%,#05030f 100%)';
const bgMine=()=>/74, 52, 8|4a3408/i.test(menu.style.background||'');
function applyBg(){if(document.body.classList.contains('sy')&&!bgMine())menu.style.setProperty('background',BG,'important');}
new MutationObserver(applyBg).observe(menu,{attributes:true,attributeFilter:['style']});
function theme(){
 const on=act()&&S.th;
 document.body.classList.toggle('sy',on);
 if(on)applyBg();else if(bgMine())menu.style.removeProperty('background');
}
const bgc=el('canvas','position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;mix-blend-mode:screen;opacity:.85;display:none',null,menu);
menu.insertBefore(bgc,menu.firstChild);
const strip=el('div','position:absolute;left:50%;bottom:3px;transform:translateX(-50%);z-index:9;padding:.1em .9em;border-radius:14px;background:linear-gradient(90deg,#3a2a0a,#7a5a10,#3a2a0a);border:2px solid #ffd93b;color:#fff3c0;font:900 min(3.2vh,12px) "Arial Black",Impact,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 0 10px #ffd93b88;display:none',null,menu);
strip.onclick=()=>openScr();

/* ---------- ODLICZANIE NA CAŁY EKRAN ---------- */
const ov=el('div','position:fixed;inset:0;z-index:2147483300;display:none;flex-direction:column;align-items:center;justify-content:center;gap:1.4vh;font-family:"Arial Black",Impact,sans-serif;color:#fff;text-align:center;overflow:hidden;padding:12px',null,document.body);
const ocv=el('canvas','position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen',null,ov);
const olab=el('div','position:relative;font-size:min(5.4vh,24px);color:#ffd93b;text-shadow:0 3px 0 #14102b',null,ov);
const onum=el('div','position:relative;font-size:min(48vh,280px);line-height:1;text-shadow:0 8px 0 rgba(0,0,0,.35),0 0 40px rgba(255,217,59,.7)',null,ov);
const oyr=el('div','position:relative;display:none;font-size:min(30vh,170px);line-height:1;color:#ffd93b;text-shadow:0 6px 0 #6a4400,0 0 36px rgba(255,217,59,.9)',null,ov);
const osub=el('div','position:relative;font:700 min(3.6vh,15px) Arial,sans-serif;opacity:.95;max-width:560px',null,ov);
const opn=el('div','position:relative;display:none;flex-direction:column;gap:8px;align-items:center;max-width:90vw',null,ov);
const ohide=el('button','position:absolute;right:10px;bottom:10px;opacity:.45;font-size:12px','Ukryj ▾',ov);ohide.className='btn small blue';
let phase='',lastN=-1,hid=false,celTm=0,celIv=0;
function layoutOv(){
 const m=inMatch();
 ov.style.background=m?'rgba(5,3,20,.25)':'radial-gradient(circle at 50% 40%,#2a1a5a 0,#0a0620 70%)';
 ov.style.pointerEvents=(m&&phase!=='panel')?'none':'auto';
 ohide.style.display=(m||phase!=='count')?'none':'';
}
function closeOv(){clearTimeout(celTm);clearInterval(celIv);phase='';ov.style.display='none';hid=false;}
ohide.onclick=()=>{hid=true;ov.style.display='none';};
function enterCount(){
 phase='count';hid=false;lastN=-1;ov.style.display='flex';
 olab.textContent='🎆 DO NOWEGO ROKU '+YEAR+' ZOSTAŁO 🎆';
 osub.textContent='Zostań w grze, a po odliczeniu dostaniesz specjalną nagrodę!';
 opn.style.display='none';oyr.style.display='none';
 onum.style.display='block';onum.style.fontSize='min(48vh,280px)';onum.style.color='#fff';onum.style.whiteSpace='normal';
 layoutOv();
}
function updCount(r){
 const n=Math.ceil(r/1000);
 if(n!==lastN){
  lastN=n;onum.textContent=String(n);onum.style.animation='none';void onum.offsetWidth;onum.style.animation='nyp .4s ease-out';
  onum.style.color=n<=10?'#ff5a5a':n<=30?'#ffd93b':'#fff';
  beep(n<=10?1200:n<=30?900:700,.07,'square',n<=10?.07:.04);
  if(n<=10&&ocv.width>10)FWo.burst(ocv.width*(.2+Math.random()*.6),ocv.height*(.25+Math.random()*.3),null,50);
 }
}
function startCel(){
 S.cel=1;save();phase='cel';hid=false;ov.style.display='flex';
 olab.textContent='🥂 🎆 🎉 🎆 🥂';
 onum.style.display='block';onum.textContent='WESOŁEGO\nNOWEGO ROKU!';onum.style.fontSize='min(15vh,86px)';onum.style.lineHeight='1.05';onum.style.whiteSpace='pre-line';onum.style.color='#fff';
 oyr.style.display='block';oyr.textContent=String(YEAR);
 onum.style.animation='none';void onum.offsetWidth;onum.style.animation='nyp .6s ease-out';
 osub.textContent='';opn.style.display='none';
 layoutOv();fanfare();
 clearInterval(celIv);celIv=setInterval(()=>beep(300+Math.random()*900,.08,'square',.025,80),260);
 clearTimeout(celTm);celTm=setTimeout(()=>{
  clearInterval(celIv);
  if(inMatch()){closeOv();toast('🎆 Nagroda noworoczna czeka w 🎆 SYLWESTER');refreshBtn();}
  else showPanel();
 },9000);
}
function showPanel(){
 phase='panel';onum.style.display='none';oyr.style.display='none';layoutOv();
 olab.textContent='🎁 TWOJA NAGRODA NOWOROCZNA';
 opn.innerHTML='';opn.style.display='flex';
 const full=!!S.pres;
 if(S.mid){osub.textContent='Nagroda noworoczna została już odebrana. Wesołego Nowego Roku!';}
 else{
  osub.textContent=full?'Byłeś w grze o północy! Odbierz pełną nagrodę:':'Spóźniona nagroda noworoczna (pełna była dla tych, którzy byli w grze w ostatniej minucie):';
  lbl(full?MID_FULL:MID_LATE).forEach(t=>el('div','font:700 min(4vh,16px) Arial,sans-serif;background:rgba(255,255,255,.14);border-radius:12px;padding:5px 14px',t,opn));
  const b=el('button','font-size:min(4.6vh,18px)','🎁 ODBIERZ',opn);b.className='btn green';
  b.onclick=()=>{const x=claimMid();if(!x)return;closeOv();if(x==='reload'){alert('Nagroda odebrana! Gra się teraz odświeży.');location.reload();}else toast('Odebrano nagrodę noworoczną! 🥂');render();};
 }
 const z=el('button','font-size:min(3.6vh,14px)',S.mid?'ZAMKNIJ':'POTEM',opn);z.className='btn blue small';z.onclick=()=>closeOv();
}
function tickState(){
 const r=rem();
 if(!act()){if(phase)closeOv();return;}
 if(!S.cel&&r>0&&r<=60000){
  if(phase!=='count')enterCount();
  if(!document.hidden&&!S.pres){S.pres=1;save();}
  if(!hid)ov.style.display='flex';
  layoutOv();updCount(r);
 }else if(!S.cel&&r<=0&&(phase==='count'||r>-20000))startCel();
 else if(phase==='count'&&r>60000)closeOv();
 else if(phase==='cel'||phase==='panel')layoutOv();
}
setInterval(tickState,200);

/* ---------- MUZYKA W LOBBY (oryginalne utwory) ---------- */
function rngf(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const MT=[
 {bpm:126,root:62,pr:[0,7,9,5],q:[0,0,1,0],sd:7,four:1},
 {bpm:112,root:60,pr:[0,5,7,9],q:[0,0,0,1],sd:13,four:0}
];
const PS=[0,2,4,7,9];
function mkMel(t,ti){
 const R=rngf(t.sd*31+ti),bars=[];let cur=7;
 for(let b=0;b<8;b++){
  const a=new Array(16).fill(null);
  for(let s=0;s<16;s++)if((s%4===0&&R()<.8)||(s%2===0&&R()<.5)||R()<.15){
   cur=Math.max(3,Math.min(14,cur+(R()<.5?-1:1)*(R()<.7?1:2)));
   a[s]=PS[((cur%5)+5)%5]+12*Math.floor(cur/5);
  }
  bars.push(a);
 }
 return bars;
}
const MEL=MT.map(mkMel);
const mtof=m=>440*Math.pow(2,(m-69)/12);
let MG=null,playing=false,stp=0,nt0=0,ti=0,mine=false,oth=false,nbuf=null;
function ensureM(){
 if(typeof AC==='undefined'||!AC)return false;
 if(!MG){MG=AC.createGain();MG.gain.value=0;MG.connect(AC.destination);}
 if(!nbuf){nbuf=AC.createBuffer(1,Math.floor(AC.sampleRate*.4),AC.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
 return true;
}
function nt(f,time,dur,type,v,lp){
 const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(v,time+.008);g.gain.exponentialRampToValueAtTime(.0001,time+dur);
 let out=g;
 if(lp){const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=lp;o.connect(l);l.connect(g);}else o.connect(g);
 g.connect(MG);o.start(time);o.stop(time+dur+.03);
}
function noise(time,fq,dur,v,type){
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=nbuf;f.type=type;f.frequency.value=fq;
 g.gain.setValueAtTime(v,time);g.gain.exponentialRampToValueAtTime(.0001,time+dur);
 s.connect(f);f.connect(g);g.connect(MG);s.start(time);s.stop(time+dur+.02);
}
function kick(time,v){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(130,time);o.frequency.exponentialRampToValueAtTime(42,time+.2);g.gain.setValueAtTime(v,time);g.gain.exponentialRampToValueAtTime(.0001,time+.22);o.connect(g);g.connect(MG);o.start(time);o.stop(time+.25);}
function stepM(sn,time){
 const t=MT[ti],bar=Math.floor(sn/16)%8,s=sn%16,ch=t.pr[bar%4],q=t.q[bar%4],base=t.root+ch,sd=60/t.bpm/4;
 const kk=t.four?[0,4,8,12]:[0,6,8,14];
 if(kk.indexOf(s)>=0)kick(time,.5);
 if(s===4||s===12){noise(time,1500,.08,.14,'bandpass');}
 if(s%2===1)noise(time,7000,.04,.06,'highpass');
 if([0,3,6,8,11,14].indexOf(s)>=0)nt(mtof(base-24),time,sd*2.2,'sawtooth',.2,500);
 const arp=[0,q?3:4,7,12],ai=(s%4);
 nt(mtof(base+arp[ai]),time,sd*1.6,'triangle',.07);
 const m=MEL[ti][bar][s];
 if(m!==null&&m!==undefined)nt(mtof(t.root+12+m),time,sd*2.4,ti?'triangle':'sawtooth',ti?.16:.07,ti?0:2600);
}
const othersOpen=()=>{
 for(const e of document.body.children){
  if(e===ov||e.nodeType!==1)continue;
  const cs=getComputedStyle(e);
  if(cs.position!=='fixed'||cs.display==='none')continue;
  if((parseInt(cs.zIndex)||0)>=400&&e.offsetWidth>=240&&e.offsetHeight>=140)return true;
 }
 return false;
};
setInterval(()=>{oth=othersOpen();},400);
let sbC=null,sbT=0;
function soundMuted(){
 const n=performance.now();
 if(n-sbT>500){sbT=n;sbC=[...document.body.children].find(x=>x.style&&x.style.position==='fixed'&&(x.textContent==='🔊'||x.textContent==='🔇'))||null;}
 return !!(sbC&&sbC.textContent==='🔇');
}
const lobbyOn=()=>menu.classList.contains('on')||scr.classList.contains('on');
function wantMusic(){
 return !!S.mu&&act()&&!document.hidden&&!phase&&!inMatch()&&lobbyOn()&&!oth&&!soundMuted()&&typeof AC!=='undefined'&&!!AC&&AC.state==='running';
}
setInterval(()=>{
 window.__SYM=!!(act()&&S.mu);
 const w=wantMusic();
 if(!w){
  if(playing){playing=false;if(MG)MG.gain.setTargetAtTime(0,AC.currentTime,.03);}
  if(mine){mine=false;if(!othersOpen()&&!inMatch())window.__DUCK=false;}
  return;
 }
 if(!ensureM())return;
 window.__DUCK=true;mine=true;
 if(!playing){playing=true;nt0=AC.currentTime+.08;stp=0;MG.gain.setTargetAtTime(.55,AC.currentTime,.05);}
 const lim=AC.currentTime+.3;let g=0;
 while(nt0<lim&&g++<12){
  stepM(stp,nt0);nt0+=60/MT[ti].bpm/4;stp++;
  if(stp>=128){stp=0;ti=(ti+1)%MT.length;}
 }
},60);

/* ---------- FAJERWERKI W TLE I PĘTLA ---------- */
let lt=performance.now();
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-lt)/1000);lt=now;
 if(phase&&ov.style.display==='flex'){
  if(sizeC(ocv)){
   const n=phase==='count'?Math.max(1,lastN):0;
   FWo.step(ocv.getContext('2d'),ocv.width,ocv.height,dt,phase==='count'?.8+(60-n)/60*3:phase==='cel'?6:1.2,.18);
  }
  if(bgc.style.display!=='none')bgc.style.display='none';
 }else if(S.bg&&act()&&!document.hidden&&menu.classList.contains('on')){
  if(bgc.style.display==='none')bgc.style.display='';
  if(sizeC(bgc))FWb.step(bgc.getContext('2d'),bgc.width,bgc.height,dt,.45,.1);
 }else if(bgc.style.display!=='none')bgc.style.display='none';
}
requestAnimationFrame(frame);

/* ---------- WYNIK MECZU ---------- */
const rbx=el('div','color:#ffd93b;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rbx.className='sub ol';
document.getElementById('rs').after(rbx);
const _sr=showResult;
showResult=function(){
 rbx.textContent='';
 const r=_sr.apply(this,arguments);
 try{
  if(act()&&G&&P&&!G.nye&&!G.vr&&!G.tr&&!G.hr&&!G.tw&&!cheat()){
   G.nye=true;
   const sdm=!!(G.sd||G.sdc),win=sdm?(G.place|0)===1:G.winner===P.team,n=25+(win?15:0);
   S.fw+=n;save();refreshBtn();
   rbx.textContent='🎆 +'+n+' fajerwerków (razem '+fmt(S.fw)+')';
  }
 }catch(e){}
 return r;
};

/* ---------- EKRAN ---------- */
const scr=el('div','justify-content:flex-start','',document.body);
scr.id='nye';scr.className='screen glow';
scr.innerHTML='<div class="bar"><button class="btn red small" id="nyb">◀</button><div class="h2 ol">🎆 SYLWESTER '+YEAR+'</div><button class="btn green small" id="nya" style="margin-left:auto">ODBIERZ WSZYSTKO</button></div><div id="nyc" style="width:100%;max-width:860px;overflow:auto;max-height:84vh;display:flex;flex-direction:column;gap:8px;padding:2px;-webkit-overflow-scrolling:touch"></div>';
scr.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let cdLab=null,cdBig=null,cdSub=null;
function bt(par,txt,cls,fn,css){const b=el('button','font-size:min(3.6vh,13px);padding:.2em .6em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=fn;return b;}
function card(par,css){return el('div','border:3px solid #14102b;border-radius:14px;background:linear-gradient(#2a3a8a,#141c5a);padding:10px;color:#fff;text-shadow:1px 1px 0 #14102b;display:flex;flex-direction:column;gap:6px;'+(css||''),null,par);}
function upCd(){
 if(!cdBig)return;
 const r=rem();
 if(r>0){cdLab.textContent='🎆 DO NOWEGO ROKU '+YEAR;cdBig.textContent=fmtT(r);cdSub.textContent='godziny : minuty : sekundy';}
 else{cdLab.textContent='🎉 WESOŁEGO NOWEGO ROKU!';cdBig.textContent=String(YEAR);cdSub.textContent='Wydarzenie trwa do 2 stycznia';}
}
function render(){
 if(!scr.classList.contains('on'))return;
 const B=q('nyc'),st0=B.scrollTop;B.innerHTML='';
 const cc=card(B,'text-align:center;align-items:center;border-color:#ffd93b;box-shadow:0 0 16px #ffd93b66');
 cdLab=el('div','font:900 min(4vh,15px) Arial,sans-serif;color:#ffd93b','',cc);
 cdBig=el('div','font:900 min(15vh,64px) "Arial Black",Impact,sans-serif;text-shadow:0 4px 0 #14102b,0 0 18px #ffd93b88','',cc);
 cdSub=el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.9','',cc);
 upCd();
 const mc=card(B);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b','🥂 NAGRODA O PÓŁNOCY',mc);
 if(S.mid)el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#8aff56','✔ Odebrana. Wesołego Nowego Roku!',mc);
 else if(rem()>0){
  el('div','font:700 min(3.4vh,13px)/1.4 Arial,sans-serif','Bądź w grze w ostatniej minucie przed północą (od 23:59:00), a po odliczeniu dostaniesz: '+lbl(MID_FULL).join(' • ')+'.',mc);
  el('div','font:700 min(3vh,11px)/1.4 Arial,sans-serif;opacity:.8','Kto otworzy grę dopiero po północy (do 2 stycznia), dostanie mniejszą nagrodę: '+lbl(MID_LATE).join(' • ')+'.',mc);
 }else{
  el('div','font:700 min(3.4vh,13px) Arial,sans-serif',(S.pres?'Byłeś w grze o północy: pełna nagroda!':'Spóźniona nagroda:')+' '+lbl(S.pres?MID_FULL:MID_LATE).join(' • '),mc);
  bt(mc,'🎁 ODBIERZ','green',()=>{const x=claimMid();if(!x)return;if(x==='reload'){alert('Nagroda odebrana! Gra się teraz odświeży.');location.reload();}else{toast('Odebrano nagrodę noworoczną! 🥂');render();}});
 }
 const tc=card(B);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎆 DROGA FAJERWERKÓW: '+fmt(S.fw),tc);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85','Fajerwerki zdobywasz za mecze: +25 za mecz i +15 za wygraną.',tc);
 const tr=el('div','display:flex;gap:8px;overflow-x:auto;padding:4px 2px;-webkit-overflow-scrolling:touch',null,tc);
 TIERS.forEach((t,i)=>{
  const dn=!!S.tr[i],ok=S.fw>=t[0];
  const d=el('div','flex:none;width:min(24vh,104px);border:3px solid #14102b;border-radius:12px;padding:6px 4px;text-align:center;display:flex;flex-direction:column;gap:3px;cursor:pointer;font:700 min(3.2vh,11px)/1.25 Arial,sans-serif;background:'+(dn?'linear-gradient(#3a9a4a,#1f5a2a)':ok?'linear-gradient(#ffd93b,#ff9a1f)':'linear-gradient(#3a4a9a,#1a2460)')+';color:'+(ok&&!dn?'#14102b':'#fff')+(ok||dn?'':';opacity:.7'),null,tr);
  el('div','font-weight:900','🎆 '+t[0],d);
  lbl(t[1]).forEach(x=>el('div','',x,d));
  el('div','font-weight:900',dn?'✔ ODEBRANO':ok?'ODBIERZ':'🔒',d);
  d.onclick=()=>claimT(i);
 });
 const dc=card(B);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎁 PREZENTY DZIENNE',dc);
 const dr=el('div','display:flex;gap:8px;flex-wrap:wrap',null,dc);
 DAILY.forEach(d=>{
  const k=dkey(d[0]),dn=!!S.dl[k],ok=Date.now()>=d[0].getTime();
  const c=el('div','flex:1 1 150px;border:3px solid #14102b;border-radius:12px;padding:6px;text-align:center;display:flex;flex-direction:column;gap:3px;font:700 min(3.2vh,12px) Arial,sans-serif;background:'+(dn?'linear-gradient(#3a9a4a,#1f5a2a)':'linear-gradient(#3a4a9a,#1a2460)'),null,dr);
  el('div','font-weight:900',d[0].getDate()+'.'+p2(d[0].getMonth()+1),c);
  lbl(d[1]).forEach(x=>el('div','',x,c));
  if(dn)el('div','font-weight:900','✔ ODEBRANO',c);
  else if(ok)bt(c,'ODBIERZ','green',()=>{if(!gate())return;const rl=apply(d[1]);S.dl[k]=1;done(rl,'Odebrano prezent');});
  else el('div','opacity:.7','🔒',c);
 });
 const sc2=card(B);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎭 SKINY SYLWESTROWE (dla postaci, którą grasz)',sc2);
 const sr=el('div','display:flex;gap:8px;flex-wrap:wrap',null,sc2);
 const br=BR[Math.max(0,Math.min(BR.length-1,typeof sel!=='undefined'?sel|0:0))];
 for(let k=0;k<=2;k++){
  const own=k===0||S.skins.indexOf(k)>=0,eq=(S.eq|0)===k;
  const d=el('div','',null,sr);d.className='card'+(eq?' sel':'');d.style.cssText='width:min(24vh,110px);padding:6px;cursor:pointer;text-align:center;display:flex;flex-direction:column;gap:3px;align-items:center';
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=cv.height=120;
  try{const c=cv.getContext('2d');c.scale(120/96,120/96);skin(c,48,54,br,.4,{s:1.55},k);}catch(e){}
  el('div','font-size:min(3.4vh,12px)',k?SKN[k]:'Brak skina',d);
  el('div','font-size:min(2.8vh,10px);color:'+(eq?'#14102b':'#ffd93b'),eq?'✔ WYBRANY':own?'WYBIERZ':(k===1?'🔒 ostatni próg drogi':'🔒 nagroda o północy'),d);
  d.onclick=()=>{if(!own)return toast('Zdobądź go w wydarzeniu');S.eq=k;save();render();};
 }
 B.scrollTop=st0;
}
setInterval(()=>{if(scr.classList.contains('on'))upCd();},1000);
q('nyb').onclick=()=>{state='menu';show('menu');};
q('nya').onclick=claimAllT;
function openScr(){state='select';show('nye');render();}

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function claimables(){
 let n=0;
 TIERS.forEach((t,i)=>{if(S.fw>=t[0]&&!S.tr[i])n++;});
 DAILY.forEach(d=>{if(Date.now()>=d[0].getTime()&&!S.dl[dkey(d[0])])n++;});
 if(rem()<=0&&!S.mid)n++;
 return n;
}
function refreshBtn(){
 const r=rem(),on=act();
 mb.style.display=on?'':'none';
 mb.textContent='🎆 '+(r>0?fmtT(r):String(YEAR))+(claimables()?' !':'');
 strip.style.display=on&&menu.classList.contains('on')?'':'none';
 strip.textContent=r>0?'🎆 Nowy Rok za '+fmtT(r)+' 🎆':'🎉 WESOŁEGO NOWEGO ROKU '+YEAR+'! 🎉';
}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
mb.onclick=openScr;
refreshBtn();theme();
setInterval(()=>{refreshBtn();theme();},1000);

/* ---------- USTAWIENIA ---------- */
const stb=document.getElementById('stb');
function sCard(){
 if(!stb||stb.querySelector('#nyecard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='nyecard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎆 SYLWESTER',c);
 const tg=(txt,key)=>{const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt+': '+(S[key]?'WŁ':'WYŁ'),c);b.className='btn small '+(S[key]?'green':'blue');b.onclick=()=>{S[key]=S[key]?0:1;save();theme();c.remove();sCard();};};
 tg('Motyw sylwestrowy (tło i przyciski)','th');tg('Muzyka w lobby','mu');tg('Fajerwerki w tle lobby','bg');
 el('div','font:700 min(3.2vh,12px)/1.4 Arial,sans-serif;color:#fff;opacity:.85','Wydarzenie trwa do 2 stycznia. O północy 1 stycznia będzie odliczanie na cały ekran.',c);
}
if(stb){new MutationObserver(sCard).observe(stb,{childList:true});sCard();}
try{buildSelect();}catch(e){}
})();
