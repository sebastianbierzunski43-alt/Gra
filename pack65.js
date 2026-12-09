(function(){
if(window.__p65)return;window.__p65=1;
const START=new Date(2026,11,18,0,0,0).getTime(),DAYS=24,END=START+DAYS*86400000;
const FORCE=false; /* true = test przed 18 grudnia */
const KT='brawlXmasTheme1',KI='brawlXmasIntro1',KA='brawlAdvent1',KB='brawlBoxes1',K3='brawlArenaSave3';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const act=()=>FORCE||(Date.now()>=START&&Date.now()<END);
const dayNo=()=>FORCE?DAYS:Math.max(0,Math.min(DAYS,Math.floor((Date.now()-START)/86400000)+1));
let theme=localStorage.getItem(KT)!=='0',introOn=false;
let OP=jget(KA,{});
const saveA=()=>{try{localStorage.setItem(KA,JSON.stringify(OP));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const menu=document.getElementById('menu');
if(!menu)return;
const BX={a:['📦','Arena Box'],m:['🎁','Medium Box'],b:['💰','Big Box']};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:600;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

/* ---------- STYLE ---------- */
const st=el('style','',null,document.head);
st.textContent=
'#xgar{display:none;position:absolute;top:0;left:0;right:0;height:16px;z-index:9;pointer-events:none;box-shadow:inset 0 2px 0 rgba(20,70,30,.9);background-image:radial-gradient(circle at 10px 9px,#ff3b3b 0 4px,transparent 5px),radial-gradient(circle at 30px 9px,#ffd93b 0 4px,transparent 5px),radial-gradient(circle at 50px 9px,#3bff6a 0 4px,transparent 5px),radial-gradient(circle at 70px 9px,#3b9bff 0 4px,transparent 5px);background-size:80px 16px;background-repeat:repeat-x;animation:xtw 1.1s infinite alternate}'+
'body.xm #xgar{display:block}@keyframes xtw{from{filter:brightness(.7)}to{filter:brightness(1.5)}}'+
'body.xm #menu .tl{background:linear-gradient(rgba(210,40,50,.5),rgba(20,120,60,.5))!important;border-color:rgba(255,220,120,.75)!important}'+
'body.xm #menu #play{background:linear-gradient(#ff7a7a,#d42a2a)!important}'+
'.dr{border:3px solid #14102b;border-radius:10px;min-height:min(15vh,64px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b;cursor:pointer;gap:2px;position:relative}'+
'.dr.r{background:linear-gradient(#e03a3a,#8a1a1a)}.dr.g{background:linear-gradient(#2fa85a,#14602e)}'+
'.dr.can{outline:3px solid #ffd93b;animation:dpl 1.2s infinite}.dr.lk{opacity:.55}.dr.op{background:rgba(0,0,0,.45)}'+
'@keyframes dpl{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}.dr small{font:700 min(2.8vh,10px) Arial,sans-serif}';
const gar=el('div','','',menu);gar.id='xgar';

/* ---------- MOTYW LOBBY ---------- */
const BG='linear-gradient(#071230,#0e2a4d 55%,#12402c)',EMO=['🎄','❄️','🎁','⭐','🔔','🍪','🧦'];
const IC={'Tryby':'🎅','Puchary':'🎄','Ulepszenia':'🌟','Skiny+':'🧦','Sklep':'🍬','Skrzynki':'🎁','Mapy':'⛄','Karnet':'🔔','Święta':'❄️','Profil':'🤶','Znajomi':'☃️','Ranking':'🦌','Quorek ID':'🕯️','Tło':'✨','Kalendarz':'🎁','Karty':'🃏'};
function icons(){
 document.querySelectorAll('#qL .btn,#qR .btn').forEach(b=>{
  const l=b.querySelector('.ql'),i=b.querySelector('.qi');if(!l||!i)return;
  const k=l.textContent.trim().replace(/[\s!]*\d.*$/,'').replace(/!$/,'');
  const v=IC[k];if(v&&i.textContent!==v)i.textContent=v;
 });
}
function themeTick(){
 const on=act()&&theme;
 document.body.classList.toggle('xm',on);
 if(!on)return;
 menu.style.setProperty('background',BG,'important');
 const l=document.getElementById('qpart');
 if(l&&(!l.firstChild||l.firstChild.dataset.xm!=='1')){
  l.innerHTML='';
  for(let k=0;k<16;k++){
   const s=el('span','',EMO[k%EMO.length],l);s.className='qp';s.dataset.xm='1';
   s.style.left=(Math.random()*96)+'%';s.style.fontSize=(16+Math.random()*20)+'px';
   s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*16)+'s';
  }
 }
 icons();
}
themeTick();setInterval(themeTick,2500);

/* ---------- MUZYKA ---------- */
const TUNES=[
{root:48,n:[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[67,1],[67,1],[65,1],[62,1],[60,4]]},
{root:43,n:[[62,1],[67,1],[67,.5],[69,.5],[67,.5],[66,.5],[64,1],[64,1],[64,1],[69,1],[69,.5],[71,.5],[69,.5],[67,.5],[66,1],[62,1],[62,1],[71,1],[71,.5],[72,.5],[71,.5],[69,.5],[67,1],[64,1],[62,.5],[62,.5],[64,1],[69,1],[66,1],[67,3]]}
];
const mtof=m=>440*Math.pow(2,(m-69)/12);
let ms=null,nb=null,ti=0,ni=0,nextT=0,beatAcc=0,playing=false,ig=null;
const soundBtn=()=>[...document.body.children].find(x=>x.style&&x.style.position==='fixed'&&(x.textContent==='🔊'||x.textContent==='🔇'));
const inMatch=()=>!!G&&(state==='play'||state==='over'||state==='pause');
function mEns(){
 if(ms||!AC)return;
 ms=AC.createGain();ms.gain.value=.09;ms.connect(AC.destination);
 nb=AC.createBuffer(1,Math.floor(AC.sampleRate*.05),AC.sampleRate);
 const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function osc(f,t,d,type,v,dst){
 const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(dst||ms);o.start(t);o.stop(t+d+.03);
}
function tick(t){
 const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();
 s.buffer=nb;f.type='highpass';f.frequency.value=6500;
 g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);
 s.connect(f);f.connect(g);g.connect(ms);s.start(t);
}
function wantMusic(){
 if(!act()||!theme||introOn||document.hidden||!AC||AC.state!=='running'||inMatch())return false;
 const b=soundBtn();
 return !(b&&b.textContent==='🔇');
}
function mTick(){
 const w=wantMusic();
 window.__DUCK2=w;
 if(!w){playing=false;return;}
 mEns();
 if(!playing){playing=true;nextT=AC.currentTime+.1;ni=0;beatAcc=0;}
 if(nextT<AC.currentTime-.5)nextT=AC.currentTime+.05;
 const bd=60/124;
 while(nextT<AC.currentTime+.3){
  const T=TUNES[ti],n=T.n[ni],dur=n[1]*bd;
  osc(mtof(n[0]),nextT,Math.max(.25,dur*.9),'triangle',.5);
  osc(mtof(n[0]+12),nextT,.5,'sine',.22);
  const b0=beatAcc,b1=beatAcc+n[1];
  for(let b=Math.ceil(b0-1e-6);b<b1-1e-6;b++){
   const tt=nextT+(b-b0)*bd;tick(tt);
   if(b%4===0){osc(mtof(T.root),tt,bd*3.6,'sine',.3);osc(mtof(T.root+7),tt,bd*3.6,'sine',.15);}
  }
  beatAcc=b1;nextT+=dur;ni++;
  if(ni>=T.n.length){ni=0;ti=(ti+1)%TUNES.length;beatAcc=0;nextT+=bd;}
 }
}
setInterval(mTick,60);
function jingle(){
 const run=()=>{
  ig=AC.createGain();ig.gain.value=.16;ig.connect(AC.destination);
  const bd=.36;let t=AC.currentTime+.15,beat=0;
  TUNES[0].n.forEach(n=>{
   osc(mtof(n[0]),t,Math.max(.25,n[1]*bd*.95),'triangle',.5,ig);
   osc(mtof(n[0]+12),t,.4,'sine',.25,ig);
   for(let b=0;b<n[1];b++)osc(mtof(96),t+b*bd,.08,'sine',.1,ig);
   t+=n[1]*bd;
  });
 };
 if(!AC)return;
 if(AC.state==='running')run();else AC.resume().then(run).catch(()=>{});
}
function stopJingle(){
 if(!ig||!AC)return;
 const g=ig;ig=null;
 try{g.gain.cancelScheduledValues(AC.currentTime);g.gain.setValueAtTime(g.gain.value,AC.currentTime);g.gain.linearRampToValueAtTime(0,AC.currentTime+.4);}catch(e){}
 setTimeout(()=>{try{g.disconnect();}catch(e){}},700);
}

/* ---------- RYSOWANIE ANIMACJI ---------- */
const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
const STARS=Array.from({length:70},()=>[Math.random(),Math.random()*.55,Math.random()*6.28,.5+Math.random()*1.5]);
const PCOL=['#ff4a4a','#3b9bff','#ffd93b','#4cd964','#b46bff','#ff9ad0'];
const LAB=[['🪙','Monety'],['🎫','Karnet'],['🎅','Skin'],['📦','Skrzynki'],['🎁','Kalendarz'],['❄️','Płatki']];
function tree(c,x,yb,h,T,sd){
 c.save();c.lineJoin='round';c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle='#6a3f1a';c.fillRect(x-h*.05,yb-h*.12,h*.1,h*.12);
 for(let i=0;i<3;i++){
  const w=h*(.58-i*.14),y0=yb-h*.1-i*h*.27;
  c.fillStyle='#1f7a3a';c.beginPath();c.moveTo(x-w/2,y0);c.lineTo(x+w/2,y0);c.lineTo(x,y0-h*.38);c.closePath();c.fill();c.stroke();
 }
 const cols=['#ff4a4a','#ffd93b','#3b9bff','#4cd964'];
 for(let k=0;k<10;k++){
  const i=k%3,w=h*(.58-i*.14),y0=yb-h*.1-i*h*.27,f=((k*37+sd*13)%100)/100;
  c.globalAlpha=.5+.5*Math.abs(Math.sin(T*3+k+sd));c.fillStyle=cols[(k+sd)%4];
  c.beginPath();c.arc(x+(f-.5)*w*.6,y0-h*.06-f*h*.2,h*.025,0,7);c.fill();
 }
 c.globalAlpha=1;c.fillStyle='#ffd93b';c.beginPath();c.arc(x,yb-h*.1-2*h*.27-h*.38,h*.04,0,7);c.fill();c.stroke();
 c.restore();
}
function hat(c,x,y,r){
 const top=y-r*1.1;
 c.save();c.lineJoin='round';c.lineWidth=2.6;c.strokeStyle='#14102b';
 c.fillStyle='#e02b2b';c.beginPath();c.moveTo(x-r*.82,top+r*.12);c.quadraticCurveTo(x-r*.2,top-r*1.05,x+r*.95,top-r*.5);c.lineTo(x+r*.8,top+r*.15);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.ellipse(x,top+r*.1,r*.9,r*.2,0,0,7);c.fill();c.stroke();
 c.beginPath();c.arc(x+r*.95,top-r*.5,r*.2,0,7);c.fill();c.stroke();
 c.restore();
}
function present(c,x,y,s,col){
 c.save();c.translate(x,y);c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#14102b';
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,s*.1,s*.6,s*.18,0,0,7);c.fill();
 c.fillStyle=col;c.fillRect(-s/2,-s,s,s);c.strokeRect(-s/2,-s,s,s);
 c.fillStyle='#fff6b0';c.fillRect(-s*.09,-s,s*.18,s);c.fillRect(-s/2,-s*.6,s,s*.16);
 c.beginPath();c.ellipse(-s*.2,-s*1.08,s*.22,s*.14,-.4,0,7);c.ellipse(s*.2,-s*1.08,s*.22,s*.14,.4,0,7);c.fill();c.stroke();
 c.restore();
}
function santa(c,x,y,k,T,walk,wave){
 c.save();c.translate(x,y-(walk?Math.abs(Math.sin(T*9))*4*k:0));
 c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3;
 const R='#d42a2a',D='#8a1a1a';
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,0,36*k,9*k,0,0,7);c.fill();
 c.fillStyle='#8a5a2a';c.beginPath();c.ellipse(-44*k,-60*k,26*k,30*k,.2,0,7);c.fill();c.stroke();
 ['#ff4a4a','#3b9bff','#ffd93b'].forEach((col,i)=>{c.fillStyle=col;c.beginPath();c.arc((-54+i*10)*k,(-86+Math.abs(i-1)*5)*k,7*k,0,7);c.fill();c.stroke();});
 c.fillStyle='#ffd93b';c.fillRect(-52*k,-86*k,16*k,5*k);
 c.fillStyle=D;c.fillRect(-17*k,-36*k,14*k,28*k);c.strokeRect(-17*k,-36*k,14*k,28*k);c.fillRect(3*k,-36*k,14*k,28*k);c.strokeRect(3*k,-36*k,14*k,28*k);
 c.fillStyle='#2a1a1a';rr(c,-20*k,-10*k,20*k,10*k,4*k);c.fill();c.stroke();rr(c,0,-10*k,20*k,10*k,4*k);c.fill();c.stroke();
 c.fillStyle=R;rr(c,-27*k,-94*k,54*k,64*k,12*k);c.fill();c.stroke();
 c.fillStyle='#fff';rr(c,-28*k,-38*k,56*k,10*k,5*k);c.fill();c.stroke();
 c.fillStyle='#222';c.fillRect(-27*k,-64*k,54*k,9*k);
 c.fillStyle='#ffd93b';c.fillRect(-7*k,-66*k,14*k,13*k);c.strokeRect(-7*k,-66*k,14*k,13*k);
 c.strokeStyle='#14102b';c.lineWidth=15*k;c.beginPath();c.moveTo(-24*k,-84*k);c.lineTo(-30*k,-60*k);c.stroke();
 c.strokeStyle=R;c.lineWidth=10*k;c.stroke();
 const a=wave?-1.1+Math.sin(T*8)*.35:.7,ex=22*k+Math.cos(a)*30*k,ey=-84*k+Math.sin(a)*30*k;
 c.strokeStyle='#14102b';c.lineWidth=15*k;c.beginPath();c.moveTo(22*k,-84*k);c.lineTo(ex,ey);c.stroke();
 c.strokeStyle=R;c.lineWidth=10*k;c.stroke();
 c.fillStyle='#fff';c.strokeStyle='#14102b';c.lineWidth=3;c.beginPath();c.arc(ex,ey,8*k,0,7);c.fill();c.stroke();
 c.fillStyle='#f2c9a0';c.beginPath();c.arc(0,-112*k,19*k,0,7);c.fill();c.stroke();
 c.fillStyle='#ffb0a8';for(const q of[-1,1]){c.beginPath();c.arc(q*11*k,-107*k,4*k,0,7);c.fill();}
 c.fillStyle='#fff';c.beginPath();c.ellipse(0,-98*k,21*k,16*k,0,0,7);c.fill();c.stroke();
 for(const q of[-1,1]){c.beginPath();c.ellipse(q*8*k,-106*k,9*k,5*k,q*.3,0,7);c.fill();c.stroke();}
 c.fillStyle='#ff9a9a';c.beginPath();c.arc(0,-111*k,4*k,0,7);c.fill();c.stroke();
 c.fillStyle='#14102b';for(const q of[-1,1]){c.beginPath();c.arc(q*7*k,-118*k,2.4*k,0,7);c.fill();}
 c.fillStyle=R;c.beginPath();c.moveTo(-21*k,-124*k);c.quadraticCurveTo(-4*k,-170*k,32*k,-142*k);c.lineTo(21*k,-124*k);c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';rr(c,-23*k,-130*k,46*k,11*k,5*k);c.fill();c.stroke();
 c.beginPath();c.arc(32*k,-142*k,8*k,0,7);c.fill();c.stroke();
 c.restore();
}
function scene(c,W,H,T,started,list){
 const u=H/540,yG=H*.72;
 let g=c.createLinearGradient(0,0,0,yG);g.addColorStop(0,'#050a24');g.addColorStop(.6,'#14285a');g.addColorStop(1,'#2a4a86');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#fff';
 for(const s of STARS){c.globalAlpha=.4+.6*Math.abs(Math.sin(T*1.6+s[2]));c.beginPath();c.arc(s[0]*W,s[1]*yG,s[3]*u,0,7);c.fill();}
 c.globalAlpha=1;
 c.fillStyle='#fff6c8';c.beginPath();c.arc(W*.12,H*.16,26*u,0,7);c.fill();
 c.fillStyle='#10215a';c.beginPath();c.arc(W*.12+9*u,H*.16-5*u,23*u,0,7);c.fill();
 c.fillStyle='#cfe3ff';c.beginPath();c.ellipse(W*.25,yG+12*u,W*.4,60*u,0,0,7);c.fill();
 c.fillStyle='#dcecff';c.beginPath();c.ellipse(W*.78,yG+18*u,W*.45,70*u,0,0,7);c.fill();
 g=c.createLinearGradient(0,yG-6*u,0,H);g.addColorStop(0,'#eaf3ff');g.addColorStop(1,'#b6cdf0');
 c.fillStyle=g;c.fillRect(0,yG-6*u,W,H-yG+6*u);
 tree(c,W*.04,yG+8*u,170*u,T,1);tree(c,W*.11,yG+24*u,115*u,T,2);tree(c,W*.96,yG+10*u,175*u,T,3);tree(c,W*.9,yG+28*u,105*u,T,4);
 const tx_=i=>W*(.2+i*.075),rowY=i=>yG+(i%2)*12*u+10*u;
 list.forEach((d,i)=>{
  const p=started?clamp((T-.3-i*.25)/2.6,0,1):0,e=ease(p);
  const x=-70*u+(tx_(i)+70*u)*e,moving=p>0&&p<1;
  const bob=moving?Math.abs(Math.sin(T*11+i))*5*u:0;
  const b=T-(7.4+i*.65+.9),jump=(started&&b>0&&b<.5)?Math.sin(b/.5*Math.PI)*14*u:0;
  const y=rowY(i),s=1.9*u,r=d.r*s;
  c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(x,y+r*1.05,r*1.05,r*.45,0,0,7);c.fill();
  try{drawBrawler(c,x,y-bob-jump,d,0,{s:s});}catch(er){}
  hat(c,x,y-bob-jump,r);
 });
 const sp=started?clamp((T-3)/3,0,1):0,sx=W+90*u+(W*.86-(W+90*u))*ease(sp);
 santa(c,sx,yG+16*u,1.1*u,T,started&&sp>0&&sp<1,T>6.2);
 if(started&&T>6.2&&T<8.6){
  const bx=sx-70*u,by=yG-215*u;
  rr(c,bx-125*u,by-26*u,250*u,48*u,14*u);c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle='#14102b';c.stroke();
  tx(c,'Ho ho ho! Wesołych Świąt!',bx,by-1*u,17*u,'#c21d1d');
 }
 const SX=sx-34*u,SY=yG+16*u-77*u;
 list.forEach((d,i)=>{
  const q=(T-(7.4+i*.65))/.9;
  if(!started||q<0)return;
  const qq=clamp(q,0,1),ex=tx_(i)+4*u,ey=rowY(i)+34*u;
  const x=SX+(ex-SX)*qq,yy=SY+(ey-SY)*qq-130*u*4*qq*(1-qq);
  let bo=0;
  if(q>1){const b=(q-1)*.9;bo=-Math.abs(Math.sin(b*9))*Math.exp(-b*4)*14*u;}
  present(c,x,yy+bo,30*u,PCOL[i%PCOL.length]);
  if(q>1){
   const L=LAB[i%LAB.length];
   c.font=Math.round(24*u)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';
   c.fillText(L[0],x,ey-72*u+Math.sin(T*3+i)*3*u);
   tx(c,L[1],x,ey-48*u,10*u,'#fff');
  }
 });
 c.fillStyle='#fff';
 for(let i=0;i<70;i++){
  const x=((i*137)%1000)/1000*W+Math.sin(T*.8+i)*14*u,y=((T*45*u+i*83)%(H+20))-10;
  c.globalAlpha=.5+.5*((i*7)%10)/10;c.beginPath();c.arc(x,y,(1+(i%3))*u,0,7);c.fill();
 }
 c.globalAlpha=1;
 if(started&&T>7)tx(c,'🎄 WYDARZENIE ŚWIĄTECZNE 🎄',W/2,H*.09,28*u,'#ffd93b');
 if(!started){
  c.fillStyle='rgba(5,10,36,.55)';c.fillRect(0,0,W,H);
  tx(c,'🎄 Wydarzenie świąteczne! 🎄',W/2,H*.36,Math.min(36*u,W/16),'#ffd93b');
  c.globalAlpha=.6+.4*Math.sin(performance.now()/300);
  tx(c,'Dotknij, aby zacząć 🎅',W/2,H*.52,Math.min(26*u,W/22),'#fff');
  c.globalAlpha=1;
 }
}

/* ---------- ANIMACJA ---------- */
function showIntro(){
 if(introOn)return;introOn=true;
 const ov=el('div','position:fixed;inset:0;z-index:500;background:#050a1f;touch-action:none;-webkit-user-select:none','',document.body);
 const cv2=el('canvas','position:absolute;inset:0;width:100%;height:100%','',ov);
 const c=cv2.getContext('2d'),dp=Math.min(window.devicePixelRatio||1,2);
 const si=Math.max(0,Math.min(BR.length-1,sel|0));
 const list=[BR[si]].concat(BR.filter((b,i)=>i!==si)).slice(0,6);
 let started=false,t0=0,raf=0,shown=false;
 const sk=el('button','position:absolute;top:10px;right:12px;font-size:15px;z-index:2','POMIŃ ▶',ov);sk.className='btn red small';
 const pn=el('div','position:absolute;left:0;right:0;bottom:4%;display:none;flex-direction:column;align-items:center;gap:8px;text-align:center;z-index:2;padding:0 12px','',ov);
 function end(open){
  cancelAnimationFrame(raf);stopJingle();ov.remove();introOn=false;
  try{localStorage.setItem(KI,'1');}catch(e){}
  if(open)openCal();
 }
 sk.onclick=e=>{e.stopPropagation();end(false);};
 ov.addEventListener('pointerdown',()=>{
  if(started)return;started=true;
  try{initAudio();}catch(e){}
  t0=performance.now();setTimeout(jingle,50);
 });
 function showPanel(){
  shown=true;pn.style.display='flex';
  el('div','font:900 min(7vh,28px) "Arial Black",Impact,sans-serif;color:#ffd93b;text-shadow:-2px -2px 0 #14102b,2px -2px 0 #14102b,-2px 2px 0 #14102b,2px 2px 0 #14102b,0 4px 0 #14102b','🎄 WESOŁYCH ŚWIĄT! 🎄',pn);
  el('div','font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b;max-width:620px','Wydarzenie świąteczne wystartowało! Zbieraj płatki ❄️ za mecze, odbieraj nagrody na drodze świątecznej i otwieraj codziennie drzwiczki w kalendarzu adwentowym (24 dni za darmo).',pn);
  const r=el('div','display:flex;gap:8px',null,pn);
  const a=el('button','','🎁 OTWÓRZ KALENDARZ',r);a.className='btn green small';a.onclick=()=>end(true);
  const b=el('button','','ZAMKNIJ',r);b.className='btn blue small';b.onclick=()=>end(false);
 }
 function frame(now){
  raf=requestAnimationFrame(frame);
  const Wd=innerWidth,Hd=innerHeight;
  if(cv2.width!==Math.round(Wd*dp)||cv2.height!==Math.round(Hd*dp)){cv2.width=Math.round(Wd*dp);cv2.height=Math.round(Hd*dp);}
  c.setTransform(dp,0,0,dp,0,0);
  const T=started?(now-t0)/1000:0;
  scene(c,Wd,Hd,T,started,list);
  if(started&&T>=12.8&&!shown)showPanel();
 }
 raf=requestAnimationFrame(frame);
}
setInterval(()=>{
 if(act()&&!introOn&&localStorage.getItem(KI)!=='1'&&menu.classList.contains('on')&&!inMatch())showIntro();
},2500);

/* ---------- KALENDARZ ADWENTOWY ---------- */
const R=[
{c:100},{b:'a'},{c:100},{p:500},{c:125},{e:'🎉'},{b:'a'},{c:150},{p:500},{e:'⭐'},{c:150},{s:'colt'},
{b:'m'},{e:'❤️'},{c:200},{p:1000},{b:'m'},{e:'🥳'},{c:250},{s:'shelly'},{e:'🍀'},{b:'m',c:200},{p:1500},{c:1000,b:'b',all:1}];
function lbl(r){
 const a=[];
 if(r.c)a.push('🪙 '+r.c);
 if(r.p)a.push('🎫 '+r.p+' pkt');
 if(r.b)a.push(BX[r.b][0]+' '+BX[r.b][1]);
 if(r.e)a.push('Emotka '+r.e);
 if(r.s){const b=BR.find(x=>x.id===r.s);a.push('🎅 Skin Mikołaj: '+(b?b.name:r.s));}
 if(r.all)a.push('🎅 Mikołaj dla wszystkich');
 return a;
}
const icon=r=>r.all||r.s?'🎅':r.e?r.e:r.b?BX[r.b][0]:r.p?'🎫':'🪙';
function claimDoor(n,quiet){
 const r=R[n-1];
 if(OP[n])return null;
 if(!act()){if(!quiet)toast(Date.now()<START?'Kalendarz jeszcze się nie zaczął':'Kalendarz się zakończył');return null;}
 if(n>dayNo()){if(!quiet)toast('Te drzwiczki otworzą się w dniu '+n);return null;}
 if(cheat()){if(!quiet)toast('Wyłącz kod Quorek, żeby otwierać drzwiczki');return null;}
 if(r.c&&!window.__COIN){if(!quiet)toast('Brakuje linijki window.__COIN w pack4.js');return null;}
 if(r.p&&!window.__PASS){if(!quiet)toast('Brakuje karnetu (pack64.js)');return null;}
 if((r.s||r.all)&&!window.__SKINS){if(!quiet)toast('Brakuje pack34.js (skiny)');return null;}
 const lines=[];let rl=false;
 if(r.c){window.__COIN.add(r.c);lines.push('🪙 '+r.c+' monet');}
 if(r.p){window.__PASS.add(r.p);lines.push('🎫 '+r.p+' pkt karnetu');}
 if(r.b){const o=jget(KB,{a:0,m:0,b:0});o[r.b]=(o[r.b]|0)+1;try{localStorage.setItem(KB,JSON.stringify(o));}catch(e){}rl=true;lines.push(BX[r.b][0]+' '+BX[r.b][1]);}
 if(r.e){const o=jget(K3,{});o.pins=o.pins||[];if(o.pins.indexOf(r.e)<0)o.pins.push(r.e);try{localStorage.setItem(K3,JSON.stringify(o));}catch(e){}rl=true;lines.push('Emotka '+r.e);}
 if(r.s&&BR.some(b=>b.id===r.s)){window.__SKINS.give(r.s,4);lines.push('🎅 Skin Mikołaj: '+BR.find(b=>b.id===r.s).name);}
 if(r.all){BR.forEach(b=>window.__SKINS.give(b.id,4));lines.push('🎅 Skin Mikołaj dla wszystkich postaci');}
 OP[n]=1;saveA();
 return{rl:rl,lines:lines};
}
const pop=el('div','position:fixed;inset:0;z-index:550;background:rgba(10,5,30,.92);display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;color:#fff;padding:16px;font-family:"Arial Black",Impact,sans-serif','',document.body);
function popup(title,lines,rl){
 pop.innerHTML='';pop.style.display='flex';
 el('div','font-size:30px;color:#ffd93b',title,pop);
 lines.forEach(s=>el('div','font:700 19px Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:12px;padding:6px 14px',s,pop));
 const ok=el('button','','OK',pop);ok.className='btn green';
 ok.onclick=()=>{pop.style.display='none';if(rl)location.reload();else{calRender();btnTick();}};
}
function openOne(n){
 const x=claimDoor(n);
 if(x)popup('🎁 Drzwiczki '+n+'!',x.lines,x.rl);
}
function openAll(){
 let lines=[],rl=false,any=false;
 for(let n=1;n<=dayNo();n++){const x=claimDoor(n,true);if(x){any=true;lines=lines.concat(x.lines);if(x.rl)rl=true;}}
 if(!any)return toast('Brak drzwiczek do otwarcia');
 popup('🎁 Otwarto drzwiczki!',lines,rl);
}
const sc=el('div','justify-content:flex-start;background:linear-gradient(#071230,#0e2a4d 55%,#12402c)','',document.body);
sc.id='adv';sc.className='screen';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
sc.innerHTML='<div class="bar"><button class="btn red small" id="advb">◀</button><div class="h2 ol">🎁 KALENDARZ ADWENTOWY</div><button class="btn green small" id="adva" style="margin-left:auto">OTWÓRZ WSZYSTKIE</button></div><div id="advi" class="sub ol" style="text-align:center;font-size:min(3.4vh,13px)"></div><div id="advg" style="display:grid;grid-template-columns:repeat(6,1fr);gap:7px;width:100%;max-width:820px;overflow:auto;max-height:76vh;padding:3px"></div>';
document.getElementById('advb').onclick=()=>{state='menu';show('menu');};
document.getElementById('adva').onclick=openAll;
function calRender(){
 if(!sc.classList.contains('on'))return;
 const g=document.getElementById('advg');g.innerHTML='';
 const dn=dayNo();
 document.getElementById('advi').textContent=act()?'Odblokowane drzwiczki: 1-'+dn+(dn<DAYS?' • kolejne jutro':'')+' • pominięte dni nadrobisz • koniec za '+Math.max(1,Math.ceil((END-Date.now())/86400000))+' dni':(Date.now()<START?'Kalendarz startuje 18 grudnia.':'Kalendarz się zakończył.');
 for(let n=1;n<=DAYS;n++){
  const r=R[n-1],op=!!OP[n],can=!op&&n<=dn&&act();
  const d=el('div','',null,g);
  d.className='dr '+(n%2?'r':'g')+(op?' op':'')+(can?' can':'')+(!op&&!can?' lk':'');
  if(op){el('div','font-size:min(6vh,24px)',icon(r),d);el('small','','Dzień '+n,d);}
  else{el('div','',String(n),d);el('small','',can?'OTWÓRZ':'🔒',d);}
  d.onclick=()=>{
   if(op)return toast('Dzień '+n+': '+lbl(r).join(' + '));
   openOne(n);
  };
 }
}
function openCal(){state='select';show('adv');calRender();}

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function btnTick(){
 let can=0;
 if(act())for(let n=1;n<=dayNo();n++)if(!OP[n])can++;
 mb.textContent='🎁 KALENDARZ'+(can?'!':'');
 mb.style.display=(!FORCE&&Date.now()>=END)?'none':'';
}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
mb.onclick=openCal;
btnTick();setInterval(btnTick,60000);

/* ---------- USTAWIENIA ---------- */
function bt(par,txt,cls,fn){const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,par);b.className='btn small '+cls;b.onclick=fn;return b;}
function card(par){
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',par);
 c.id='xmcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎄 MOTYW ŚWIĄTECZNY',c);
 bt(c,'🎄 Motyw: '+(theme?'WŁ':'WYŁ'),theme?'green':'blue',()=>{try{localStorage.setItem(KT,theme?'0':'1');}catch(e){}location.reload();});
 bt(c,'🎬 OBEJRZYJ ANIMACJĘ','blue',()=>{if(!act())return toast('Dostępne w czasie wydarzenia');showIntro();});
 bt(c,'🎁 KALENDARZ ADWENTOWY','blue',openCal);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8',act()?'Motyw: tło, ikony, girlanda i muzyka świąteczna w lobby.':'Wydarzenie startuje 18 grudnia.',c);
}
const stb=document.getElementById('stb');
if(stb){
 const add=()=>{if(!stb.querySelector('#xmcard'))card(stb);};
 new MutationObserver(add).observe(stb,{childList:true});add();
}
})();
