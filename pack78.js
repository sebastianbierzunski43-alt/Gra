(function(){
if(window.__p78)return;window.__p78=1;
const KH='brawlHorror1',NEED=20,GAP=2500;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let HS=Object.assign({u:0,on:1},jget(KH,{}));
const saveH=()=>{try{localStorage.setItem(KH,JSON.stringify(HS));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147483100;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}
const hexRGB=h=>{h=String(h||'');return /^#[0-9a-f]{6}$/i.test(h)?[parseInt(h.substr(1,2),16),parseInt(h.substr(3,2),16),parseInt(h.substr(5,2),16)]:[90,90,100];};
const dk=(h,k)=>'#'+hexRGB(h).map(v=>('0'+Math.max(0,Math.round(v*k)).toString(16)).slice(-2)).join('');
const FOOT='Easter egg gry Brawl Arena • to tylko część gry, Twoje urządzenie jest bezpieczne';

/* ---------- DŹWIĘKI ---------- */
function nbuf(sec){const b=AC.createBuffer(1,Math.floor(AC.sampleRate*sec),AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
let amb=null,duckSet=false;
function ambStart(){
 if(amb||!AC)return;
 try{
  if(AC.state==='suspended')AC.resume();
  const t=AC.currentTime,g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+2.5);g.connect(AC.destination);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=220;lp.connect(g);
  const o1=AC.createOscillator(),o2=AC.createOscillator();o1.type=o2.type='sawtooth';o1.frequency.value=48;o2.frequency.value=50.6;
  o1.connect(lp);o2.connect(lp);o1.start();o2.start();
  const ns=AC.createBufferSource();ns.buffer=nbuf(2);ns.loop=true;
  const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=380;bp.Q.value=.7;
  const ng=AC.createGain();ng.gain.value=.05;ns.connect(bp);bp.connect(ng);ng.connect(g);ns.start();
  amb={g:g,n:[o1,o2,ns]};
 }catch(e){amb=null;}
}
function ambStop(){
 if(!amb)return;const a=amb;amb=null;
 try{a.g.gain.cancelScheduledValues(AC.currentTime);a.g.gain.setValueAtTime(a.g.gain.value,AC.currentTime);a.g.gain.linearRampToValueAtTime(.0001,AC.currentTime+.4);}catch(e){}
 setTimeout(()=>{a.n.forEach(n=>{try{n.stop();}catch(e){}});try{a.g.disconnect();}catch(e){}},600);
}
function thump(){
 if(!AC)return;
 try{
  [0,.17].forEach((dl,i)=>{
   const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();
   o.type='sine';o.frequency.setValueAtTime(i?52:64,t);o.frequency.exponentialRampToValueAtTime(34,t+.14);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(i?.18:.26,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);
   o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.22);
  });
 }catch(e){}
}
function creak(){
 if(!AC)return;
 try{
  const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();
  o.type='sawtooth';o.frequency.setValueAtTime(180+Math.random()*120,t);o.frequency.exponentialRampToValueAtTime(70+Math.random()*40,t+.9);
  lp.type='lowpass';lp.frequency.value=600;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.15);g.gain.exponentialRampToValueAtTime(.0001,t+1);
  o.connect(lp);lp.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+1.05);
 }catch(e){}
}
function scream(){
 if(!AC)return;
 try{
  if(AC.state==='suspended')AC.resume();
  const t=AC.currentTime,m=AC.createGain();
  m.gain.setValueAtTime(.0001,t);m.gain.exponentialRampToValueAtTime(.3,t+.03);m.gain.exponentialRampToValueAtTime(.0001,t+1.9);m.connect(AC.destination);
  [[520,1400],[560,1650],[170,420]].forEach(f=>{
   const o=AC.createOscillator();o.type='sawtooth';
   o.frequency.setValueAtTime(f[0],t);o.frequency.exponentialRampToValueAtTime(f[1],t+.5);o.frequency.exponentialRampToValueAtTime(f[0]*.8,t+1.8);
   o.connect(m);o.start(t);o.stop(t+1.95);
  });
  const ns=AC.createBufferSource();ns.buffer=nbuf(2);
  const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1800;bp.Q.value=.8;
  const ng=AC.createGain();ng.gain.value=.55;ns.connect(bp);bp.connect(ng);ng.connect(m);ns.start(t);
  const b=AC.createOscillator(),bg=AC.createGain();b.type='sine';b.frequency.setValueAtTime(70,t);b.frequency.exponentialRampToValueAtTime(30,t+.8);
  bg.gain.setValueAtTime(.0001,t);bg.gain.linearRampToValueAtTime(.35,t+.02);bg.gain.exponentialRampToValueAtTime(.0001,t+.9);
  b.connect(bg);bg.connect(AC.destination);b.start(t);b.stop(t+.95);
 }catch(e){}
}
function whisper(){
 if(!AC)return;
 try{
  const t=AC.currentTime,ns=AC.createBufferSource();ns.buffer=nbuf(1.4);
  const bp=AC.createBiquadFilter();bp.type='bandpass';bp.Q.value=4;bp.frequency.setValueAtTime(900,t);bp.frequency.linearRampToValueAtTime(2600,t+1.3);
  const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.09,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+1.35);
  ns.connect(bp);bp.connect(g);g.connect(AC.destination);ns.start(t);
 }catch(e){}
}

/* ---------- WYGLĄD STRASZNYCH POSTACI ---------- */
function hface(c,x,y,d,ang,o){
 const s=(o&&o.s)||1,r=d.r*s,gx=Math.cos(ang),gy=Math.sin(ang);
 let by=y,R=r;
 if(d.id==='napoleon'){by=y-r*.91;R=d.r*s*.78;}else if(d.id==='kostka')by=y-r*.35;
 c.save();c.lineJoin='round';c.lineCap='round';
 for(const k of[-1,1]){
  const ex=x+k*R*.28+gx*R*.12,ey=by-R*.3+gy*R*.1;
  c.fillStyle='#05020a';c.beginPath();c.ellipse(ex,ey,R*.23,R*.3,0,0,7);c.fill();
  c.shadowColor='#ff0000';c.shadowBlur=8;c.fillStyle='#ff2a2a';c.beginPath();c.arc(ex+gx*R*.05,ey+gy*R*.05,R*.07,0,7);c.fill();c.shadowBlur=0;
  c.strokeStyle='rgba(170,0,0,.85)';c.lineWidth=Math.max(1.2,R*.06);c.beginPath();c.moveTo(ex,ey+R*.28);c.lineTo(ex+k*R*.03,ey+R*.8);c.stroke();
 }
 const my=by+R*.3;
 c.fillStyle='#05020a';c.beginPath();c.ellipse(x,my,R*.5,R*.2,0,0,7);c.fill();
 c.fillStyle='#e8e8de';
 for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(x+i*R*.14-R*.06,my-R*.17);c.lineTo(x+i*R*.14+R*.06,my-R*.17);c.lineTo(x+i*R*.14,my-R*.02);c.closePath();c.fill();}
 c.restore();
}
let curE=null;
const _de=drawEnt;
drawEnt=function(e){
 curE=e;try{_de.apply(this,arguments);}finally{curE=null;}
 if(G&&G.hr&&e&&e.boss&&!e.dead&&P&&vis(e,P.team)){
  ctx.save();ctx.strokeStyle='rgba(255,30,30,'+(.45+.25*Math.sin(TIME*5))+')';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(e.x,e.y,e.r*(1.7+Math.sin(TIME*4)*.12),0,7);ctx.stroke();ctx.restore();
 }
};
const _db=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 const hm=G&&G.hr&&curE,mine=HS.u&&HS.on&&(!curE||curE===P);
 if(!(hm||mine)||!d)return _db.apply(this,arguments);
 const fl=!!(o&&o.flash);
 const dd=fl?d:Object.assign({},d,{skin:'#b9bfca',col:dk(d.col,.55),hair:d.hair?'#12081a':d.hair,gun:'#2c2630'});
 c.save();
 if(!fl){c.shadowColor='rgba(255,0,0,.55)';c.shadowBlur=10;}
 _db.call(this,c,x,y,dd,ang,o);
 c.restore();
 if(!fl)hface(c,x,y,d,ang,o);
};

/* ---------- MECZ KOSZMARU ---------- */
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,w,n){const b=sb(re);if(!b)return;let i=0;while(!w.test(b.textContent)&&i++<(n||5))b.click();}
let want=false,seq=null,busy=false;
function startHorror(){
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Dostępne tylko offline');
 if(!sb(/TRYB/))return toast('Brakuje trybu Showdown (pack2.js)');
 cyc(/TRYB/,/SOLO/,5);cyc(/MECZ/,/DIAMENTY/,4);cyc(/NOKAUT/,/WYŁ/,2);
 want=true;startGame();
}
const _sg=startGame;
startGame=function(){
 const k=want;want=false;
 _sg.apply(this,arguments);
 if(k&&G&&G.sd&&P)initHorror();
};
function initHorror(){
 G.hr=true;G.hrDone=false;G.hbT=1;G.crT=5;
 const bots=G.ents.filter(e=>e!==P);
 const boss=bots[Math.random()*bots.length|0];
 if(boss){boss.boss=true;boss.nick='CIEŃ';boss.inv=9;}
 G.ents.forEach(e=>{if(e!==P&&!e.boss)e.nick='???';});
 ambStart();window.__DUCK=true;duckSet=true;
}
const _bot=botAI;
botAI=function(e,dt){
 if(G&&G.hr&&e.boss&&!e.remote&&!e.dash&&P&&!P.dead){
  const dx=P.x-e.x,dy=P.y-e.y,l=Math.hypot(dx,dy)||1,s=steer(e,dx/l,dy/l);
  step(e,s[0]*1.08,s[1]*1.08,dt);e.ang=Math.atan2(dy,dx);
  if(l<e.d.rng*.9&&e.atkCd<=0&&e.ammo>=1&&los(e.x,e.y,P.x,P.y)){if(tryAttack(e,e.ang,l))e.atkCd=rand(.5,1);}
  return;
 }
 return _bot.apply(this,arguments);
};
const _u=update;
update=function(dt){
 if(G&&G.hr&&!G.over&&G.count<=0){
  for(const e of G.ents)if(e.boss)e.inv=Math.max(e.inv||0,9);
  G.hbT-=dt;if(G.hbT<=0){thump();G.hbT=(P&&P.hp<P.max*.4)?.55:.95;}
  G.crT-=dt;if(G.crT<=0){creak();G.crT=4+Math.random()*6;}
 }
 return _u.apply(this,arguments);
};
const _hud=drawHUD;
drawHUD=function(){
 const on=G&&G.hr&&G.sd&&P&&!seq;
 if(on){
  let sx=W/2,sy=H/2;
  if(!P.dead){sx=(P.x-G.cx)*S;sy=(P.y-G.cy)*S;}
  const r=Math.max(190,300*S)*(1+Math.sin(TIME*19)*.025+Math.sin(TIME*7.3)*.02);
  const ph=TIME%9,dim=(ph>8.55&&ph<8.7)?.55:1;
  const gr=ctx.createRadialGradient(sx,sy,r*.12,sx,sy,r);
  gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.55,'rgba(10,0,5,'+(.5*dim)+')');gr.addColorStop(1,'rgba(4,0,3,.95)');
  ctx.save();ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(120,0,10,.13)';ctx.fillRect(0,0,W,H);ctx.restore();
 }
 const res=_hud.apply(this,arguments);
 if(on)tx(ctx,'☠ KOSZMAR',W/2,H-18,12,'#ff3030');
 return res;
};
setInterval(()=>{
 if(!seq&&!(G&&G.hr&&G.sd)){ambStop();if(duckSet){window.__DUCK=false;duckSet=false;}}
},1000);

/* ---------- SEKWENCJA PO MECZU ---------- */
const _sr=showResult;
showResult=function(){
 if(G&&G.hr){if(!G.hrDone){G.hrDone=true;state='result';ambStop();runSeq();}return;}
 return _sr.apply(this,arguments);
};
function T(f,ms){const id=setTimeout(f,ms);seq.tm.push(id);return id;}
function IV(f,ms){const id=setInterval(f,ms);seq.iv.push(id);return id;}
function clearTimers(){seq.tm.forEach(clearTimeout);seq.iv.forEach(clearInterval);seq.tm=[];seq.iv=[];if(seq.raf)cancelAnimationFrame(seq.raf);}
function setScene(bg){seq.sc.innerHTML='';seq.sc.style.background=bg;return seq.sc;}
function endSeq(){
 if(!seq)return;clearTimers();seq.root.remove();seq=null;
}
function runSeq(){
 seq={tm:[],iv:[],raf:0};
 const root=el('div','position:fixed;inset:0;z-index:2147483200;background:#000;cursor:none;-webkit-user-select:none;user-select:none;touch-action:none','',document.body);
 seq.root=root;seq.sc=el('div','position:absolute;inset:0','',root);
 const sk=el('button','position:absolute;right:8px;bottom:8px;opacity:.22;font:700 12px Arial,sans-serif;padding:6px 10px;border:1px solid #888;border-radius:8px;background:#222;color:#fff;cursor:pointer;z-index:5','Pomiń ▶',root);
 sk.onclick=()=>{clearTimers();unlockPanel();};
 scanScene();
}
function scanScene(){
 const w=setScene('#e9edf3');
 w.style.cssText+=';display:flex;flex-direction:column;font-family:Arial,sans-serif;color:#1a2230';
 const hd=el('div','background:#c4161c;color:#fff;padding:10px 16px;font-weight:900;font-size:18px;display:flex;justify-content:space-between',null,w);
 el('span','','🛡 SecureShield Antivirus',hd);const hr=el('span','font-size:13px;opacity:.9','Skanowanie pełne',hd);
 const body=el('div','flex:1;padding:16px;display:flex;flex-direction:column;gap:10px;min-height:0;overflow:hidden',null,w);
 const st=el('div','font-size:20px;font-weight:900','Skanowanie systemu...',body);
 const pb=el('div','height:18px;background:#cfd6e0;border-radius:9px;overflow:hidden;border:1px solid #aab',null,body);
 const fill=el('i','display:block;height:100%;width:0;background:linear-gradient(#4aa3ff,#1a6fd9)','',pb);
 const info=el('div','font-size:14px','',body);
 const log=el('div','font:12px monospace;color:#445;flex:1;overflow:hidden;background:#fff;border:1px solid #cdd;border-radius:6px;padding:6px',null,body);
 el('div','font:700 10px Arial,sans-serif;color:#667;text-align:center',FOOT,w);
 const DIRS=['System32\\drivers','Program Files\\Common','Users\\gracz\\AppData','Windows\\Temp','Brawl\\data','System\\libs','Program Files\\Games'];
 const FILES=['net.sys','core.dll','cache.tmp','audio.drv','render.dll','game.dat','update.cfg','sound.pak','save.db','lib.so'];
 let p=0,threats=0,lines=[],warned=false;
 const bad='C:\\Brawl\\brawl_arena.js';
 IV(()=>{
  p=Math.min(100,p+.7+Math.random()*.9);
  fill.style.width=p+'%';
  const path='C:\\'+DIRS[Math.random()*DIRS.length|0]+'\\'+FILES[Math.random()*FILES.length|0];
  lines.push(path);if(lines.length>8)lines.shift();
  if(p>35&&!warned){warned=true;threats=1;lines.push('⚠ PODEJRZANY PLIK: '+bad);sfx(880,.15,'square',.03,0);if(lines.length>8)lines.shift();}
  log.innerHTML='';
  lines.forEach(l=>{el('div',l.charAt(0)==='⚠'?'color:#c4161c;font-weight:bold':'',l,log);});
  info.textContent='Przeskanowano plików: '+Math.floor(p*1432)+' • Zagrożenia: '+threats;
  if(p>=100){clearInterval(seq.iv.pop());alarm();}
 },120);
 function alarm(){
  st.textContent='⚠ WYKRYTO WIRUSA: Trojan.BrawlArena.Virus';st.style.color='#c4161c';
  hr.textContent='ZAGROŻENIE KRYTYCZNE';hd.style.background='#7a0c10';
  fill.style.background='linear-gradient(#ff6a6a,#c4161c)';fill.style.width='0%';
  info.textContent='Usuwanie zagrożenia...';
  let n=0,fl=0;
  IV(()=>{n+=2.2;fill.style.width=Math.min(100,n)+'%';},120);
  IV(()=>{fl^=1;w.style.background=fl?'#f6d4d4':'#e9edf3';sfx(fl?1040:760,.18,'square',.035,0);},700);
  T(bsod,3200);
 }
}
function bsod(){
 clearTimers();
 const w=setScene('#0a3a8e');
 w.style.cssText+=';color:#fff;font-family:"Segoe UI",Arial,sans-serif;padding:7vh 8vw;display:flex;flex-direction:column;gap:2.2vh';
 el('div','font-size:min(22vh,120px);line-height:1','☹',w);
 el('div','font-size:min(5vh,26px);line-height:1.3','Twoje urządzenie napotkało krytyczny problem i musi zostać uruchomione ponownie. Zbieramy informacje o błędzie.',w);
 const pc=el('div','font-size:min(5vh,26px)','0% ukończono',w);
 el('div','font-size:min(3vh,14px);opacity:.9;margin-top:2vh','Kod zatrzymania: BRAWL_ARENA_VIRUS_DETECTED',w);
 el('div','position:absolute;left:8vw;bottom:5vh;font:700 11px Arial,sans-serif;opacity:.55',FOOT,w);
 const t0=Date.now();
 IV(()=>{pc.textContent=Math.min(100,Math.floor((Date.now()-t0)/150))+'% ukończono';},200);
 T(()=>{clearTimers();blackout();},15000);
}
function blackout(){
 setScene('#000');whisper();
 T(jump,1300);
}
function face(g,cx,cy,s,t){
 g.save();g.translate(cx,cy);
 const hg=g.createRadialGradient(0,-s*.1,s*.1,0,0,s*.95);hg.addColorStop(0,'#e8eaf0');hg.addColorStop(1,'#6a6f7c');
 g.fillStyle=hg;g.beginPath();g.ellipse(0,0,s*.72,s*.95,0,0,7);g.fill();
 g.strokeStyle='rgba(20,0,10,.7)';g.lineWidth=s*.012;
 [[-.2,-.9,-.1,-.5],[.3,-.8,.15,-.45],[-.5,.2,-.3,.55]].forEach(c=>{g.beginPath();g.moveTo(c[0]*s,c[1]*s);g.lineTo(c[2]*s+s*.04,c[3]*s);g.lineTo(c[2]*s-s*.03,c[3]*s+s*.2);g.stroke();});
 for(const k of[-1,1]){
  g.fillStyle='#000';g.beginPath();g.ellipse(k*s*.3,-s*.2,s*.2,s*.3,k*.12,0,7);g.fill();
  g.fillStyle='#ff1a1a';g.beginPath();g.arc(k*s*.3,-s*.18,s*.045+Math.sin(t*30)*s*.006,0,7);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(k*s*.3-s*.012,-s*.2,s*.012,0,7);g.fill();
  g.fillStyle='#a00';g.fillRect(k*s*.3-s*.01,s*.0,s*.02,s*.35);
 }
 g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.moveTo(0,-s*.05);g.lineTo(-s*.05,s*.1);g.lineTo(s*.05,s*.1);g.closePath();g.fill();
 const mo=.5+.5*Math.sin(t*14),mh=s*(.2+.08*mo);
 g.fillStyle='#14000a';g.beginPath();g.ellipse(0,s*.45,s*.34,mh,0,0,7);g.fill();
 g.fillStyle='#f2f2e8';
 for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(i*s*.075-s*.035,s*.45-mh*.9);g.lineTo(i*s*.075+s*.035,s*.45-mh*.9);g.lineTo(i*s*.075,s*.45-s*.05);g.closePath();g.fill();}
 g.restore();
}
function jump(){
 const w=setScene('#000'),cv2=el('canvas','position:absolute;inset:0;width:100%;height:100%','',w),g=cv2.getContext('2d');
 cv2.width=innerWidth;cv2.height=innerHeight;
 scream();
 const t0=performance.now();
 const loop=now=>{
  const t=(now-t0)/1000;
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,cv2.width,cv2.height);
  const vg=g.createRadialGradient(cv2.width/2,cv2.height/2,10,cv2.width/2,cv2.height/2,Math.max(cv2.width,cv2.height)*.7);
  vg.addColorStop(0,'rgba(80,0,0,.6)');vg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=vg;g.fillRect(0,0,cv2.width,cv2.height);
  const z=Math.min(1.3,.25+t*5),sz=Math.min(cv2.width,cv2.height)*.62*z;
  face(g,cv2.width/2+(Math.random()-.5)*18,cv2.height/2+(Math.random()-.5)*18,sz,t);
  if(t<.08){g.fillStyle='rgba(255,255,255,'+(1-t/.08)*.9+')';g.fillRect(0,0,cv2.width,cv2.height);}
  if(t<2.2)seq.raf=requestAnimationFrame(loop);
 };
 seq.raf=requestAnimationFrame(loop);
 T(()=>{cancelAnimationFrame(seq.raf);unlockPanel();},2300);
}
function unlockPanel(){
 const w=setScene('#0a0408');
 w.style.cssText+=';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;color:#fff;font-family:"Arial Black",Impact,sans-serif;padding:16px';
 w.style.cursor='default';seq.root.style.cursor='default';
 const first=!HS.u;
 el('div','font-size:min(8vh,34px);color:#ff3030','💀 ODBLOKOWANO',w);
 el('div','font:700 min(4.4vh,17px)/1.4 Arial,sans-serif;max-width:520px',first?'Straszne skiny dla wszystkich postaci są Twoje! Włączasz i wyłączasz je w ⚙️ USTAWIENIA.':'Straszne skiny już masz. Włączasz je w ⚙️ USTAWIENIA.',w);
 const b=el('button','font-size:min(5vh,20px)','OK',w);b.className='btn green';
 b.onclick=()=>{
  HS.u=1;HS.on=1;saveH();
  endSeq();G=null;state='menu';busy=false;show('menu');
  try{buildSelect();}catch(e){}
  setTimeout(sCard,300);
 };
}

/* ---------- WYZWALACZ: 20 KLIKNIĘĆ W COLTA ---------- */
let cnt=0,lastC=0;
function hit(){
 if(busy||seq)return;
 if(G&&(state==='play'||state==='pause'))return;
 const now=Date.now();
 cnt=(now-lastC>GAP)?1:cnt+1;lastC=now;
 if(cnt>=NEED){cnt=0;consent();}
}
document.addEventListener('click',e=>{
 const t=e.target;if(!t||!t.closest)return;
 const card=t.closest('#cards .card');
 if(card){const i=[...card.parentElement.children].indexOf(card);if(BR[i]&&BR[i].id==='colt')hit();return;}
 if(t.id==='mp'&&BR[sel]&&BR[sel].id==='colt')hit();
},true);
function consent(){
 busy=true;
 const ov=el('div','position:fixed;inset:0;z-index:2147483300;background:#0a0305;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:18px;text-align:center;font-family:"Arial Black",Impact,sans-serif','',document.body);
 el('div','font-size:min(8vh,34px);color:#ff3030','⚠ TRYB KOSZMARU',ov);
 el('div','font:700 min(4vh,16px)/1.45 Arial,sans-serif;max-width:560px','Ukryty easter egg zawiera straszne obrazy, głośne dźwięki, jeden jasny błysk i fałszywe komunikaty systemowe (to tylko część gry, nic się nie dzieje z Twoim urządzeniem). Zmniejsz głośność, jeśli jest wysoka. Nie dla osób wrażliwych na takie treści. Kontynuować?',ov);
 const r=el('div','display:flex;gap:10px',null,ov);
 const y=el('button','font-size:min(5vh,19px)','TAK, CHCĘ',r);y.className='btn red';
 const n=el('button','font-size:min(5vh,19px)','NIE',r);n.className='btn blue';
 y.onclick=()=>{ov.remove();try{initAudio();}catch(e){}busy=false;startHorror();};
 n.onclick=()=>{ov.remove();busy=false;};
}

/* ---------- USTAWIENIA ---------- */
const stb=document.getElementById('stb');
function sCard(){
 if(!stb||!HS.u||stb.querySelector('#hrcard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='hrcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ff5a5a','💀 STRASZNE SKINY',c);
 const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px','💀 Straszne skiny: '+(HS.on?'WŁ':'WYŁ'),c);
 b.className='btn small '+(HS.on?'green':'blue');
 b.onclick=()=>{HS.on=HS.on?0:1;saveH();try{buildSelect();}catch(e){}c.remove();sCard();};
}
if(stb){new MutationObserver(sCard).observe(stb,{childList:true});sCard();}
try{buildSelect();}catch(e){}
})();
