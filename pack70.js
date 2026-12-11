(function(){
if(window.__p70)return;window.__p70=1;
const KB='brawlMiniBest1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let BEST=Object.assign({fly:0,kuk:0},jget(KB,{}));
const saveB=()=>{try{localStorage.setItem(KB,JSON.stringify(BEST));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const pad=n=>String(Math.max(0,Math.floor(n))).padStart(6,'0');
const snd=(f,d,t,v,s)=>{try{sfx(f,d,t,v,s);}catch(e){}};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:700;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* ---------- SILNIK: osobny ekran z własną pętlą ---------- */
const ov=el('div','position:fixed;inset:0;z-index:420;background:#000;display:none;touch-action:none;-webkit-user-select:none;user-select:none','',document.body);
const cvm=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none','',ov);
const c2=cvm.getContext('2d');
const bx=el('button','position:absolute;top:8px;right:10px;z-index:2;font-size:15px','✕ WYJDŹ',ov);bx.className='btn red small';
let game=null,mk=null,key='',raf=0,last=0,s2=1,LW=800,LH=540;
function size(){
 const dp=Math.min(window.devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
 cvm.width=Math.round(w*dp);cvm.height=Math.round(h*dp);
 s2=h/540;LW=w/s2;LH=540;
 c2.setTransform(dp*s2,0,0,dp*s2,0,0);
}
function loop(ts){
 raf=requestAnimationFrame(loop);
 const dt=Math.min(.033,(ts-last)/1000||0);last=ts;
 if(!game)return;
 game.update(dt);
 const dp=Math.min(window.devicePixelRatio||1,2);
 c2.setTransform(dp*s2,0,0,dp*s2,0,0);
 game.draw(c2);
}
function overText(c,score,best,newB){
 c.fillStyle='rgba(8,4,30,.62)';c.fillRect(0,0,LW,LH);
 tx(c,'KONIEC GRY',LW/2,LH*.3,48,'#ff6a6a');
 tx(c,'Wynik: '+pad(score)+'P',LW/2,LH*.45,30,'#fff');
 tx(c,(newB?'🏆 NOWY REKORD! ':'Rekord: ')+pad(best)+'P',LW/2,LH*.55,22,'#ffd93b');
 tx(c,'Dotknij ekran, aby zagrać ponownie',LW/2,LH*.7,20,'#fff');
}
function finish(g,k){
 g.over=true;g.t=0;
 const sc=Math.floor(g.score);g.newB=sc>BEST[k];
 if(g.newB){BEST[k]=sc;saveB();}
 g.best=BEST[k];
}
function down(){if(!game)return;if(game.over){if(game.t>.5)game=mk();}else game.down();}
function up(){if(game&&!game.over)game.up();}
cvm.addEventListener('pointerdown',e=>{e.preventDefault();try{initAudio();}catch(x){}down();});
cvm.addEventListener('pointerup',up);cvm.addEventListener('pointercancel',up);
bx.addEventListener('pointerdown',e=>e.stopPropagation());
const kd=e=>{
 if(ov.style.display==='none')return;
 const k=e.key;
 if(k==='Escape'){close();e.preventDefault();return;}
 if(k===' '||k==='ArrowUp'||k==='w'||k==='W'){if(!e.repeat)down();e.preventDefault();e.stopImmediatePropagation();}
};
const ku=e=>{if(ov.style.display==='none')return;if(e.key===' '||e.key==='ArrowUp'||e.key==='w'||e.key==='W'){up();e.preventDefault();e.stopImmediatePropagation();}};
window.addEventListener('keydown',kd,true);window.addEventListener('keyup',ku,true);
addEventListener('resize',()=>{if(ov.style.display!=='none')size();});
function open(k,f){
 key=k;mk=f;try{initAudio();}catch(e){}
 ov.style.display='block';size();game=mk();window.__DUCK=true;
 cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop);
}
function close(){
 cancelAnimationFrame(raf);ov.style.display='none';game=null;window.__DUCK=false;
 state='select';show('mini');hubRender();
}
bx.onclick=close;

/* ---------- ARENA FLY ---------- */
function heli(c,x,y,t,tilt){
 c.save();c.translate(x,y);c.rotate(tilt);
 c.lineJoin='round';c.lineCap='round';c.lineWidth=3;c.strokeStyle='#14102b';
 c.beginPath();c.moveTo(-26,26);c.lineTo(26,26);c.moveTo(-14,18);c.lineTo(-16,26);c.moveTo(14,18);c.lineTo(16,26);c.stroke();
 c.fillStyle='#d8dde6';c.beginPath();c.moveTo(-26,-4);c.lineTo(-72,-8);c.lineTo(-72,-1);c.lineTo(-26,8);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ff4a4a';c.beginPath();c.moveTo(-72,-8);c.lineTo(-80,-26);c.lineTo(-62,-8);c.closePath();c.fill();c.stroke();
 const tr=Math.cos(t*50)*10;
 c.lineWidth=4;c.beginPath();c.moveTo(-72,-8-tr);c.lineTo(-72,-8+tr);c.stroke();c.lineWidth=3;
 c.fillStyle='#ff4a4a';c.beginPath();c.ellipse(0,0,36,22,0,0,7);c.fill();c.stroke();
 c.fillStyle='#9fe8ff';c.beginPath();c.ellipse(15,-4,18,11,0,0,7);c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(10,-8,6,3,-.4,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.arc(-10,5,9,0,7);c.fill();c.stroke();
 tx(c,'8',-10,6,13,'#14102b',null,1);
 c.beginPath();c.moveTo(0,-22);c.lineTo(0,-31);c.stroke();
 const w=Math.abs(Math.cos(t*35))*74+8;
 c.lineWidth=5;c.beginPath();c.moveTo(-w,-33);c.lineTo(w,-33);c.stroke();
 c.strokeStyle='#cfd6df';c.lineWidth=2.4;c.stroke();
 c.restore();
}
function mkFly(){
 const g={over:false,t:0,time:0,score:0,dist:0,hold:false,x:0,y:270,vy:0,pipes:[],gap:200,speed:200,lastY:270,cl:[],bd:[]};
 g.x=Math.min(240,LW*.26);
 for(let i=0;i<5;i++)g.cl.push([Math.random()*LW,40+Math.random()*180,.6+Math.random()*.9]);
 for(let i=0;i<14;i++)g.bd.push([i*90,60+Math.random()*120]);
 function spawn(){
  const gp=g.gap,lo=gp/2+60,hi=LH-gp/2-60;
  let y=g.lastY+(Math.random()*2-1)*190;
  y=Math.max(lo,Math.min(hi,y));g.lastY=y;
  const lx=g.pipes.length?g.pipes[g.pipes.length-1].x:LW;
  g.pipes.push({x:Math.max(LW,lx)+(g.pipes.length?330:260),y:y,gap:gp});
 }
 g.update=function(dt){
  g.t+=dt;
  if(g.over)return;
  g.time+=dt;
  g.speed=Math.min(340,200+g.time*4);
  g.gap=Math.max(150,200-g.time*1.2);
  g.vy+=(g.hold?-1500:900)*dt;
  g.vy=Math.max(-340,Math.min(400,g.vy));
  g.y+=g.vy*dt;
  g.dist+=g.speed*dt;g.score=g.dist/10;
  for(const p of g.pipes)p.x-=g.speed*dt;
  while(g.pipes.length&&g.pipes[0].x<-90)g.pipes.shift();
  while(!g.pipes.length||g.pipes[g.pipes.length-1].x<LW+40)spawn();
  for(const c of g.cl){c[0]-=g.speed*dt*.15*c[2];if(c[0]<-120)c[0]=LW+60;}
  const r=20;
  let hit=g.y<r+4||g.y>LH-r-34;
  for(const p of g.pipes){
   if(g.x+r>p.x&&g.x-r<p.x+70&&(g.y-r<p.y-p.gap/2||g.y+r>p.y+p.gap/2))hit=true;
  }
  if(hit){snd(150,.4,'sawtooth',.08,-100);finish(g,'fly');}
 };
 g.draw=function(c){
  const sk=c.createLinearGradient(0,0,0,LH);sk.addColorStop(0,'#3a8fd9');sk.addColorStop(1,'#bfe6ff');
  c.fillStyle=sk;c.fillRect(0,0,LW,LH);
  c.fillStyle='rgba(255,255,255,.85)';
  for(const cl of g.cl){c.beginPath();c.ellipse(cl[0],cl[1],50*cl[2],20*cl[2],0,0,7);c.ellipse(cl[0]+30*cl[2],cl[1]+6,34*cl[2],16*cl[2],0,0,7);c.fill();}
  c.fillStyle='rgba(60,100,150,.45)';
  for(const b of g.bd){const bx2=((b[0]-g.dist*.3)%(LW+180)+LW+180)%(LW+180)-90;c.fillRect(bx2,LH-34-b[1],60,b[1]+34);}
  c.fillStyle='#2a6a3a';c.fillRect(0,LH-34,LW,34);c.fillStyle='#3f9a52';c.fillRect(0,LH-34,LW,6);
  for(const p of g.pipes){
   const top=p.y-p.gap/2,bot=p.y+p.gap/2;
   c.lineWidth=4;c.strokeStyle='#14102b';
   c.fillStyle='#6b7a8a';c.fillRect(p.x,-10,70,top+10);c.strokeRect(p.x,-10,70,top+10);
   c.fillRect(p.x,bot,70,LH-bot);c.strokeRect(p.x,bot,70,LH-bot);
   c.fillStyle='#8a9aac';c.fillRect(p.x-6,top-24,82,24);c.strokeRect(p.x-6,top-24,82,24);
   c.fillRect(p.x-6,bot,82,24);c.strokeRect(p.x-6,bot,82,24);
   c.fillStyle='rgba(255,255,255,.25)';c.fillRect(p.x+8,0,8,top-24);c.fillRect(p.x+8,bot+24,8,LH-bot-24);
  }
  heli(c,g.x,g.y,g.time,Math.max(-.35,Math.min(.45,g.vy/900)));
  tx(c,'ARENA FLY',LW/2,22,20,'#fff');
  tx(c,pad(g.score)+'P',18,26,26,'#ffd93b','left');
  if(!g.over&&g.time<2.2)tx(c,'Przytrzymaj ekran, aby lecieć w górę',LW/2,LH*.82,20,'#fff');
  if(g.over)overText(c,g.score,g.best,g.newB);
 };
 g.down=function(){g.hold=true;};
 g.up=function(){g.hold=false;};
 return g;
}

/* ---------- KUKIRIN GAME ---------- */
function mkKuk(){
 const d=BR[Math.max(0,Math.min(BR.length-1,sel|0))]||{col:'#3a9bd9',skin:'#f2c9a0',hair:'#3a2a1a'};
 const g={over:false,t:0,time:0,score:0,dist:0,speed:360,gap:200,obs:[],px:0,jh:0,vy:0,ground:true,inv:0,stun:0,next:520,sirenT:0};
 g.px=Math.max(330,LW*.45);
 const gy=LH-110;
 const rd=(c,x,y,t,tilt)=>{
  c.save();c.translate(x,y);c.rotate(tilt);
  c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3;
  for(const wx of[-30,30]){
   c.fillStyle='#2b2b36';c.beginPath();c.arc(wx,-12,12,0,7);c.fill();c.stroke();
   c.strokeStyle='#8aff56';c.lineWidth=2;c.beginPath();c.moveTo(wx,-12);c.lineTo(wx+Math.cos(t*14)*9,-12+Math.sin(t*14)*9);c.stroke();
   c.strokeStyle='#14102b';c.lineWidth=3;
  }
  c.fillStyle='#19e6c1';rr(c,-36,-30,72,10,5);c.fill();c.stroke();
  c.lineWidth=6;c.beginPath();c.moveTo(30,-26);c.lineTo(24,-88);c.stroke();
  c.strokeStyle='#cfd6df';c.lineWidth=3;c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=6;c.beginPath();c.moveTo(14,-90);c.lineTo(38,-90);c.stroke();
  c.strokeStyle='#ff4a4a';c.lineWidth=3;c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=3;
  c.fillStyle='#2f3a8a';c.fillRect(-9,-62,10,34);c.strokeRect(-9,-62,10,34);
  c.fillStyle='#2f3a8a';c.fillRect(6,-62,10,34);c.strokeRect(6,-62,10,34);
  c.fillStyle=d.col;rr(c,-14,-92,34,36,10);c.fill();c.stroke();
  c.lineWidth=7;c.beginPath();c.moveTo(14,-82);c.lineTo(26,-90);c.stroke();
  c.strokeStyle=d.col;c.lineWidth=4;c.stroke();c.strokeStyle='#14102b';c.lineWidth=3;
  c.fillStyle=d.skin;c.beginPath();c.arc(8,-108,13,0,7);c.fill();c.stroke();
  c.fillStyle=d.hair||'#3a2a1a';c.beginPath();c.arc(8,-110,13.5,Math.PI,6.2832);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff';c.beginPath();c.arc(14,-108,3.4,0,7);c.fill();c.fillStyle='#14102b';c.beginPath();c.arc(15,-108,1.7,0,7);c.fill();
  c.restore();
 };
 const police=(c,x,t)=>{
  c.save();c.translate(x,gy);c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#14102b';
  c.fillStyle='#f4f6fa';
  c.beginPath();c.moveTo(22,-40);c.lineTo(38,-64);c.lineTo(84,-64);c.lineTo(98,-40);c.closePath();c.fill();c.stroke();
  c.fillStyle='#9fe8ff';c.beginPath();c.moveTo(30,-42);c.lineTo(42,-60);c.lineTo(60,-60);c.lineTo(60,-42);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(64,-42);c.lineTo(64,-60);c.lineTo(82,-60);c.lineTo(92,-42);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f4f6fa';rr(c,0,-42,114,26,9);c.fill();c.stroke();
  c.fillStyle='#2a5fd9';c.fillRect(2,-30,110,7);
  tx(c,'POLICJA',57,-33,10,'#fff',null,2);
  const fl=Math.floor(t*8)%2;
  c.fillStyle=fl?'#ff3030':'#3b6bff';c.fillRect(44,-72,14,8);c.strokeRect(44,-72,14,8);
  c.fillStyle=fl?'#3b6bff':'#ff3030';c.fillRect(62,-72,14,8);c.strokeRect(62,-72,14,8);
  c.globalAlpha=.25;c.fillStyle=fl?'#ff3030':'#3b6bff';c.beginPath();c.arc(fl?51:69,-68,26,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#ffe45c';c.beginPath();c.arc(111,-32,4,0,7);c.fill();
  for(const wx of[28,88]){
   c.fillStyle='#2b2b36';c.beginPath();c.arc(wx,-14,14,0,7);c.fill();c.stroke();
   c.fillStyle='#cfd6df';c.beginPath();c.arc(wx,-14,5,0,7);c.fill();
  }
  c.restore();
 };
 const ob=(c,o)=>{
  const x=o.x,y=gy-o.h;
  c.lineWidth=3;c.strokeStyle='#14102b';
  if(o.k==='crate'){
   c.fillStyle='#b8793a';c.fillRect(x,y,o.w,o.h);c.strokeRect(x,y,o.w,o.h);
   c.strokeStyle='#6b3f14';c.beginPath();c.moveTo(x+5,y+5);c.lineTo(x+o.w-5,y+o.h-5);c.moveTo(x+o.w-5,y+5);c.lineTo(x+5,y+o.h-5);c.stroke();
  }else if(o.k==='barrel'){
   c.fillStyle='#8a5a2a';rr(c,x,y,o.w,o.h,8);c.fill();c.stroke();
   c.strokeStyle='#3d2510';c.beginPath();c.moveTo(x,y+o.h*.3);c.lineTo(x+o.w,y+o.h*.3);c.moveTo(x,y+o.h*.7);c.lineTo(x+o.w,y+o.h*.7);c.stroke();
  }else{
   c.fillStyle='#fff';c.fillRect(x,y,o.w,o.h);c.strokeRect(x,y,o.w,o.h);
   c.fillStyle='#ff6a1a';
   for(let i=0;i<o.w;i+=22){c.beginPath();c.moveTo(x+i,y);c.lineTo(x+Math.min(o.w,i+11),y);c.lineTo(x+Math.min(o.w,i+11)-8,y+o.h);c.lineTo(x+i-8>x?x+i-8:x,y+o.h);c.closePath();c.fill();}
   c.strokeRect(x,y,o.w,o.h);
   c.fillStyle='#8a94a2';c.fillRect(x+4,y+o.h,6,10);c.fillRect(x+o.w-10,y+o.h,6,10);
  }
 };
 function spawn(){
  const r=Math.random(),k=r<.4?'crate':r<.7?'barrel':'bar';
  const o=k==='crate'?{k:k,w:46,h:46}:k==='barrel'?{k:k,w:38,h:58}:{k:k,w:84,h:30};
  o.x=LW+40;return o;
 }
 g.update=function(dt){
  g.t+=dt;
  if(g.over)return;
  g.time+=dt;
  g.speed=Math.min(640,360+g.time*5)*(g.stun>0?.55:1);
  g.dist+=g.speed*dt;g.score=g.dist/10;
  g.inv=Math.max(0,g.inv-dt);g.stun=Math.max(0,g.stun-dt);
  if(!g.ground){
   g.vy-=2100*dt;g.jh+=g.vy*dt;
   if(g.jh<=0){g.jh=0;g.vy=0;g.ground=true;}
  }
  g.next-=g.speed*dt;
  if(g.next<=0){g.obs.push(spawn());g.next=440+Math.random()*(260+g.speed*.35);}
  for(const o of g.obs)o.x-=g.speed*dt;
  while(g.obs.length&&g.obs[0].x<-120)g.obs.shift();
  g.gap=Math.min(200,g.gap+12*dt);
  if(g.inv<=0){
   const pl=g.px-16,pr=g.px+34,pt=gy-g.jh-84,pb=gy-g.jh;
   for(const o of g.obs){
    if(pr>o.x+4&&pl<o.x+o.w-4&&pb>gy-o.h+4&&pt<gy){
     g.gap-=90;g.inv=1.1;g.stun=.6;snd(160,.3,'sawtooth',.08,-90);
     if(g.gap<=0){snd(120,.5,'sawtooth',.09,-80);finish(g,'kuk');}
     break;
    }
   }
  }
  g.sirenT-=dt;
  if(g.sirenT<=0&&g.gap<150){g.sirenT=.55;snd(Math.floor(g.time*1.8)%2?820:620,.2,'square',.02,0);}
 };
 g.draw=function(c){
  const sk=c.createLinearGradient(0,0,0,LH);sk.addColorStop(0,'#2b1a6a');sk.addColorStop(.6,'#d96a8a');sk.addColorStop(1,'#ffb86a');
  c.fillStyle=sk;c.fillRect(0,0,LW,LH);
  c.fillStyle='rgba(30,10,60,.55)';
  for(let i=0;i<14;i++){const h=70+((i*53)%110),bx2=((i*130-g.dist*.25)%(LW+260)+LW+260)%(LW+260)-130;c.fillRect(bx2,gy-h,90,h);}
  c.fillStyle='rgba(255,230,160,.5)';
  for(let i=0;i<14;i++){const h=70+((i*53)%110),bx2=((i*130-g.dist*.25)%(LW+260)+LW+260)%(LW+260)-130;for(let j=0;j<h-10;j+=22){c.fillRect(bx2+14,gy-h+8+j,10,8);c.fillRect(bx2+46,gy-h+8+j,10,8);}}
  c.fillStyle='#3a3a48';c.fillRect(0,gy,LW,LH-gy);
  c.fillStyle='#55556a';c.fillRect(0,gy,LW,8);
  c.fillStyle='#ffe45c';
  for(let x=-((g.dist*1)%90);x<LW;x+=90)c.fillRect(x,gy+60,48,6);
  police(c,g.px-g.gap-120,g.time+g.t*0);
  for(const o of g.obs)ob(c,o);
  if(!(g.inv>0&&Math.floor(g.t*14)%2)){
   const tilt=g.ground?0:Math.max(-.3,Math.min(.3,-g.vy/2600));
   rd(c,g.px,gy-g.jh,g.time,g.stun>0?.12:tilt);
  }
  tx(c,'KUKIRIN GAME',LW/2,22,20,'#fff');
  tx(c,pad(g.score)+'P',18,26,26,'#ffd93b','left');
  const lives=g.gap>180?3:g.gap>100?2:1;
  tx(c,'❤'.repeat(lives)+'🖤'.repeat(3-lives),18,56,18,'#fff','left');
  if(!g.over&&g.time<2.5)tx(c,'Dotknij ekran, aby przeskoczyć przeszkodę',LW/2,LH*.82,20,'#fff');
  if(g.over)overText(c,g.score,g.best,g.newB);
 };
 g.down=function(){
  if(g.ground){g.vy=800;g.ground=false;snd(520,.12,'triangle',.05,300);}
 };
 g.up=function(){};
 return g;
}

/* ---------- EKRAN MINIGRY ---------- */
const st=el('style','',null,document.head);
st.textContent='#mngrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(34vh,200px),1fr));gap:10px;width:100%;max-width:900px;overflow:auto;max-height:80vh;padding:4px}'+
'.mgc{border:4px solid #14102b;border-radius:14px;background:linear-gradient(#4d7bff,#25409e);padding:10px;display:flex;flex-direction:column;gap:5px;cursor:pointer;text-shadow:1px 1px 0 #14102b;color:#fff}'+
'.mgc.lk{filter:grayscale(.85) brightness(.65)}.mgc .ic{font-size:min(9vh,38px)}.mgc .n{font:900 min(4.6vh,18px) "Arial Black",Impact,sans-serif}'+
'.mgc .d{font:700 min(3.2vh,12px)/1.25 Arial,sans-serif}.mgc .b{font:900 min(3.4vh,13px) "Arial Black",Impact,sans-serif;color:#ffd93b}';
const hub=el('div','justify-content:flex-start','',document.body);
hub.id='mini';hub.className='screen glow';
hub.innerHTML='<div class="bar"><button class="btn red small" id="mnback">◀</button><div class="h2 ol">🕹️ MINIGRY</div></div><div id="mngrid"></div>';
hub.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
document.getElementById('mnback').onclick=()=>{state='menu';show('menu');};
const GAMES=[
 {ic:'🚁',n:'Arena Fly',d:'Lataj helikopterem między rurami. Przytrzymaj ekran, żeby się wznosić. Bez końca!',k:'fly',f:mkFly},
 {ic:'🛴',n:'Kukirin Game',d:'Uciekaj kukirinem przed policją i przeskakuj przeszkody. Dotknij ekran, żeby skoczyć.',k:'kuk',f:mkKuk},
 {ic:'🎸',n:'Guitar Game',d:'7 strun, style dźwięku i biblioteka melodii.',lock:'Wkrótce (część 2)'},
 {ic:'🎨',n:'Skin Generator',d:'Koloruj postać, dodawaj akcesoria i wysyłaj propozycje skinów.',lock:'Wkrótce (część 3)'}
];
function hubRender(){
 const g=document.getElementById('mngrid');if(!g)return;g.innerHTML='';
 GAMES.forEach(x=>{
  const d=el('div','',null,g);d.className='mgc'+(x.lock?' lk':'');
  el('div','',x.ic,d).className='ic';el('div','',x.n,d).className='n';el('div','',x.d,d).className='d';
  el('div','',x.lock?x.lock:'🏆 Rekord: '+pad(BEST[x.k]||0)+'P',d).className='b';
  d.onclick=()=>{if(x.lock)return toast(x.n+': '+x.lock);open(x.k,x.f);};
 });
}
function openHub(){hubRender();state='select';show('mini');}

/* ---------- WEJŚCIA ---------- */
const mb=el('button','','🕹️ MINIGRY',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=openHub;
const mg=document.getElementById('mgrid');
function addCard(){
 if(!mg||mg.querySelector('.mnc'))return;
 const d=el('div','',null,mg);d.className='mc mnc';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent='🕹️';d.children[1].textContent='Minigry';
 d.children[2].textContent='Arena Fly, Kukirin Game i więcej. Granie solo, bez nagród.';
 d.children[3].textContent='mini gry';
 d.onclick=openHub;
}
if(mg){new MutationObserver(addCard).observe(mg,{childList:true});addCard();}
})();
