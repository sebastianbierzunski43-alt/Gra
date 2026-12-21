(function(){
if(window.__p95)return;window.__p95=1;
const NEW=[
{id:'mortis',name:'MORTIS',role:'ŻNIWIARZ',hp:4600,spd:255,rng:210,reload:.95,r:18,col:'#3a2a5a',skin:'#e8d0b8',hair:'#14102b',gun:'#b8bec6',bsp:700,atk:'Szarża z cięciem: rani wrogów na drodze i leczy Cię z ich krwi.',sup:'Rój nietoperzy: 5 nietoperzy leci do najbliższych wrogów, rani ich i leczy Cię.',ac:{t:'line',w:34,len:210},sc:{t:'ring',r:380}},
{id:'gene',name:'GENE',role:'MAG',hp:3900,spd:225,rng:520,reload:1.15,r:19,col:'#2fb8e8',skin:'#7ad8f2',hair:'#ffffff',gun:'#ffd93b',bsp:520,atk:'Fala magii, która przebija wrogów.',sup:'Magiczna ręka: przyciąga najbliższego wroga, rani go i ogłusza na 1 s.',ac:{t:'line',w:36,len:520},sc:{t:'line',w:50,len:520}},
{id:'max',name:'MAX',role:'SPRINTER',hp:3600,spd:262,rng:430,reload:.9,r:16,col:'#ff4fb5',skin:'#f2c9a0',hair:'#ffd93b',gun:'#ffffff',bsp:900,atk:'Seria czterech szybkich strzałów.',sup:'Turbo: Ty i sojusznicy w pobliżu biegniecie o 50% szybciej przez 4 s.',ac:{t:'line',w:14,len:430},sc:{t:'ring',r:500}},
{id:'chronos',name:'CHRONOS',role:'CZAS',hp:4000,spd:230,rng:450,reload:1,r:18,col:'#5a8aff',skin:'#d9c4a0',hair:'#c9d3df',gun:'#7ad8ff',bsp:640,atk:'Pociski spowalniają wroga o 40% na 2 s.',sup:'Czasowa bańka: wrogowie w środku są spowolnieni, sojusznicy przyspieszeni (5 s).',ac:{t:'line',w:22,len:450},sc:{t:'ring',r:210}},
{id:'portalka',name:'PORTALKA',role:'PORTAL',hp:3700,spd:235,rng:480,reload:1.05,r:17,col:'#a06bff',skin:'#f2c9a0',hair:'#ff4fb5',gun:'#c06bff',bsp:700,atk:'Kula energii.',sup:'Portal: teleportuje Cię naprzód i zostawia parę portali dla sojuszników (6 s).',ac:{t:'line',w:28,len:480},sc:{t:'line',w:40,len:420}},
{id:'iskra',name:'ISKRA',role:'BŁYSKAWICA',hp:3500,spd:240,rng:380,reload:.95,r:16,col:'#ffd93b',skin:'#f2c9a0',hair:'#fff27a',gun:'#fff27a',bsp:900,atk:'Błyskawica łańcuchowa: trafia cel i skacze na 3 kolejnych wrogów.',sup:'Burza: przez 5 s pioruny uderzają w losowych wrogów wokół i ogłuszają ich.',ac:{t:'cone',h:.45,len:380},sc:{t:'ring',r:400}}
].filter(b=>!BR.some(x=>x.id===b.id));
if(!NEW.length)return;
BR.push(...NEW);

const rnd=(a,b)=>a+Math.random()*(b-a);
const enemies=e=>G.ents.filter(o=>!o.dead&&o.team!==e.team);
const mv=(o,dx,dy)=>{if(typeof moveEnt==='function')moveEnt(o,dx,dy);else{o.x+=dx;o.y+=dy;}};
const tp=(o,x,y)=>{o.x=x;o.y=y;if(o.px!==undefined){o.px=x;o.py=y;}};
const ring=(x,y,r,col)=>G.fx.push({k:'ring',x:x,y:y,r:r,t:.4,m:.4,col:col});
const arc=(p,q)=>{(G.arc=G.arc||[]).push({x1:p.x,y1:p.y,x2:q.x,y2:q.y,t:.22});};

/* ---------- ATAKI ---------- */
const NA={
 mortis:(e,a)=>{
  e.dash={t:.17,a:a,hit:new Set(G.ents)};
  (G.mrt=G.mrt||[]).push({o:e,t:.2,a:a,hit:new Set()});
 },
 gene:(e,a)=>shot(e,a,{sp:520,rng:520,dmg:900,r:18,pierce:1,shape:'wave',col:'#8ae8ff'}),
 max:(e,a)=>{for(let i=0;i<4;i++)shot(e,a+(i-1.5)*.03,{sp:900,rng:430,dmg:230,r:6,col:'#ffd23f',delay:i*.07});},
 chronos:(e,a)=>shot(e,a,{sp:640,rng:450,dmg:650,r:11,col:'#7ad8ff'}),
 portalka:(e,a)=>shot(e,a,{sp:700,rng:480,dmg:700,r:14,col:'#c06bff'}),
 iskra:(e,a)=>{
  const en=enemies(e);let t1=null,bd=1e9;
  for(const o of en){
   const d=dist(o,e);if(d>380||!los(e.x,e.y,o.x,o.y))continue;
   let da=Math.atan2(o.y-e.y,o.x-e.x)-a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;
   if(Math.abs(da)>.45)continue;
   if(d<bd){bd=d;t1=o;}
  }
  if(!t1){shot(e,a,{sp:900,rng:380,dmg:500,r:8,col:'#fff27a'});return;}
  const hit=new Set([t1]);let from=t1,dm=700;
  arc(e,t1);hurt(t1,dm,e,a,0);
  for(let j=0;j<3;j++){
   let nx=null,nd=230;
   for(const o of en)if(!hit.has(o)&&!o.dead){const d=dist(o,from);if(d<nd){nd=d;nx=o;}}
   if(!nx)break;
   dm*=.7;hit.add(nx);arc(from,nx);hurt(nx,dm,e,a,0);from=nx;
  }
 }
};

/* ---------- SUPERY (zwracają false = bez zużycia) ---------- */
const NS={
 mortis:e=>{
  const t=enemies(e).filter(o=>dist(o,e)<380).sort((a,b)=>dist(a,e)-dist(b,e)).slice(0,5);
  if(!t.length)return false;
  ring(e.x,e.y,120,'#b46bff');
  (G.bats=G.bats||[]).push(...t.map((o,i)=>({o:e,tg:o,t:i*.12})));
 },
 gene:e=>{
  let tg=null,bd=520;
  for(const o of enemies(e)){const d=dist(o,e);if(d<bd&&los(e.x,e.y,o.x,o.y)){bd=d;tg=o;}}
  if(!tg)return false;
  (G.pull=G.pull||[]).push({o:e,tg:tg,t:.7});
 },
 max:e=>{
  ring(e.x,e.y,260,'#ffd23f');
  for(const o of G.ents)if(!o.dead&&o.team===e.team&&dist(o,e)<500){o.spb=Math.max(o.spb||0,.5);o.spbT=4;ring(o.x,o.y,60,'#ffd23f');}
  e.ammo=3;
 },
 chronos:e=>{(G.zn=G.zn||[]).push({o:e,x:e.x,y:e.y,r:210,t:5});ring(e.x,e.y,210,'#7ad8ff');},
 portalka:(e,a,rg)=>{
  const dmax=Math.min(rg||420,420);let d=dmax,x=e.x,y=e.y,ok=false;
  for(;d>=60;d-=30){x=e.x+Math.cos(a)*d;y=e.y+Math.sin(a)*d;if(!hitsSolid(x,y,e.r)){ok=true;break;}}
  if(!ok)return false;
  const ax=e.x,ay=e.y;
  tp(e,x,y);e.pcd=1.5;
  (G.ptl=G.ptl||[]).push({o:e,ax:ax,ay:ay,bx:x,by:y,t:6});
  ring(ax,ay,70,'#c06bff');ring(x,y,70,'#c06bff');
 },
 iskra:e=>{(G.stm=G.stm||[]).push({o:e,t:5,n:0});ring(e.x,e.y,400,'#fff27a');}
};
const SN={mortis:300,gene:520,max:700,chronos:380,portalka:600,iskra:800};
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 const f=e&&e.d&&NA[e.d.id];
 if(!f||(G&&G.bb&&G.b2&&G.b2.h===e))return _ta.apply(this,arguments);
 if(e.dead||e.frz>0||e.stun>0||e.ammo<1||e.atkCd>0)return false;
 if(f(e,ang,rg)===false)return false;
 e.ammo-=1;e.atkCd=.2;e.ang=ang;e.reveal=.9;
 if(P&&dist(e,P)<650)sfx(SN[e.d.id],.1,'square',.04,-200);
 return true;
};
const _ts=trySuper;
trySuper=function(e,ang,rg){
 const f=e&&e.d&&NS[e.d.id];
 if(!f)return _ts.apply(this,arguments);
 if(e.dead||e.frz>0||e.stun>0||e.sup<100)return false;
 if(f(e,ang,rg)===false)return false;
 e.sup=0;e.ang=ang;e.reveal=1.2;
 sfx(240,.4,'sawtooth',.06,300);
 return true;
};
const _so=superOk;
superOk=function(e,dd){
 switch(e&&e.d&&e.d.id){
  case 'mortis':return dd<360&&dd>40;
  case 'gene':return dd<500&&dd>120;
  case 'max':return dd<420;
  case 'chronos':return dd<260;
  case 'portalka':return dd>150&&dd<440;
  case 'iskra':return dd<360;
 }
 return _so.apply(this,arguments);
};

/* ---------- STATUSY ---------- */
const _st=step;
step=function(e,mx,my,dt){
 let m=1;
 if(e){
  if(e.frz>0)m=0;
  else{if(e.slw)m*=1-e.slw;if(e.spb)m*=1+e.spb;}
 }
 return _st.call(this,e,mx*m,my*m,dt);
};
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 const r=_h.apply(this,arguments);
 if(src&&src.d&&src.d.id==='chronos'&&e&&e!==src&&e.team!==src.team&&!e.dead&&dmg>0){e.slw=Math.max(e.slw||0,.4);e.slwT=2;}
 return r;
};

/* ---------- LOGIKA W CZASIE ---------- */
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||G.over||G.count>0)return;
 if(typeof NET!=='undefined'&&NET.role==='client')return;
 for(const e of G.ents){
  if(e.frz>0)e.frz-=dt;
  if(e.slwT>0){e.slwT-=dt;if(e.slwT<=0)e.slw=0;}
  if(e.spbT>0){e.spbT-=dt;if(e.spbT<=0)e.spb=0;}
  if(e.pcd>0)e.pcd-=dt;
 }
 if(G.mrt)for(let i=G.mrt.length-1;i>=0;i--){
  const m=G.mrt[i],e=m.o;m.t-=dt;
  if(m.t<=0||e.dead){G.mrt.splice(i,1);continue;}
  for(const o of enemies(e)){
   if(m.hit.has(o)||o.inv>0||Math.hypot(o.x-e.x,o.y-e.y)>e.r+o.r+34)continue;
   m.hit.add(o);hurt(o,950,e,m.a,100);heal(e,e.max*.08);ring(o.x,o.y,50,'#ff4a6a');
  }
 }
 if(G.bats)for(let i=G.bats.length-1;i>=0;i--){
  const b=G.bats[i];b.t-=dt;
  if(b.t>0)continue;
  G.bats.splice(i,1);
  if(!b.tg.dead&&!b.o.dead){
   hurt(b.tg,600,b.o,Math.atan2(b.tg.y-b.o.y,b.tg.x-b.o.x),60);heal(b.o,350);
   ring(b.tg.x,b.tg.y,60,'#b46bff');arc(b.o,b.tg);
  }
 }
 if(G.pull)for(let i=G.pull.length-1;i>=0;i--){
  const p=G.pull[i],e=p.o,t=p.tg;p.t-=dt;
  if(e.dead||t.dead||p.t<=0){G.pull.splice(i,1);continue;}
  const dx=e.x-t.x,dy=e.y-t.y,l=Math.hypot(dx,dy)||1;
  if(l<e.r+t.r+16){
   hurt(t,1000,e,Math.atan2(t.y-e.y,t.x-e.x),0);t.frz=Math.max(t.frz||0,1.1);
   ring(t.x,t.y,90,'#ff7ad8');G.pull.splice(i,1);continue;
  }
  const m=Math.min(l,1100*dt);mv(t,dx/l*m,dy/l*m);
 }
 if(G.zn)for(let i=G.zn.length-1;i>=0;i--){
  const z=G.zn[i];z.t-=dt;
  if(z.t<=0||z.o.dead){G.zn.splice(i,1);continue;}
  for(const o of G.ents){
   if(o.dead||Math.hypot(o.x-z.x,o.y-z.y)>z.r+o.r)continue;
   if(o.team!==z.o.team){o.slw=Math.max(o.slw||0,.55);o.slwT=.3;}
   else{o.spb=Math.max(o.spb||0,.3);o.spbT=.3;}
  }
 }
 if(G.ptl)for(let i=G.ptl.length-1;i>=0;i--){
  const p=G.ptl[i];p.t-=dt;
  if(p.t<=0){G.ptl.splice(i,1);continue;}
  for(const o of G.ents){
   if(o.dead||o.team!==p.o.team||o.pcd>0)continue;
   if(Math.hypot(o.x-p.ax,o.y-p.ay)<34){tp(o,p.bx,p.by);o.pcd=1.5;ring(p.bx,p.by,50,'#c06bff');}
   else if(Math.hypot(o.x-p.bx,o.y-p.by)<34){tp(o,p.ax,p.ay);o.pcd=1.5;ring(p.ax,p.ay,50,'#c06bff');}
  }
 }
 if(G.stm)for(let i=G.stm.length-1;i>=0;i--){
  const s=G.stm[i];s.t-=dt;s.n-=dt;
  if(s.t<=0||s.o.dead){G.stm.splice(i,1);continue;}
  if(s.n<=0){
   s.n=.35;
   const en=enemies(s.o).filter(o=>dist(o,s.o)<400);
   if(en.length){
    const tg=en[Math.random()*en.length|0];
    hurt(tg,650,s.o,0,0);tg.frz=Math.max(tg.frz||0,.3);
    (G.arc=G.arc||[]).push({x1:tg.x+rnd(-12,12),y1:tg.y-260,x2:tg.x,y2:tg.y,t:.18});
    ring(tg.x,tg.y,70,'#fff27a');
   }
  }
 }
 if(G.arc)for(let i=G.arc.length-1;i>=0;i--){G.arc[i].t-=dt;if(G.arc[i].t<=0)G.arc.splice(i,1);}
};

/* ---------- RYSOWANIE EFEKTÓW ---------- */
const _dw=drawBushes;
drawBushes=function(a,b,c,d){
 _dw.apply(this,arguments);
 if(!G)return;
 ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
 for(const z of G.zn||[]){
  ctx.fillStyle='rgba(122,216,255,.12)';ctx.strokeStyle='rgba(122,216,255,.85)';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill();ctx.stroke();
  const an=TIME*1.6;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(z.x,z.y);ctx.lineTo(z.x+Math.cos(an)*z.r*.8,z.y+Math.sin(an)*z.r*.8);ctx.stroke();
  ctx.beginPath();ctx.moveTo(z.x,z.y);ctx.lineTo(z.x+Math.cos(an*.1)*z.r*.5,z.y+Math.sin(an*.1)*z.r*.5);ctx.stroke();
 }
 for(const p of G.ptl||[]){
  for(const q of[[p.ax,p.ay],[p.bx,p.by]]){
   ctx.strokeStyle='rgba(192,107,255,'+(.6+.3*Math.sin(TIME*6))+')';ctx.lineWidth=5;
   ctx.beginPath();ctx.ellipse(q[0],q[1],20,30,0,0,7);ctx.stroke();
   ctx.fillStyle='rgba(60,20,110,.55)';ctx.fill();
  }
 }
 for(const h of G.pull||[]){
  ctx.strokeStyle='rgba(255,122,216,.85)';ctx.lineWidth=7;
  ctx.beginPath();ctx.moveTo(h.o.x,h.o.y);ctx.lineTo(h.tg.x,h.tg.y);ctx.stroke();
  ctx.fillStyle='#ff7ad8';ctx.beginPath();ctx.arc(h.tg.x,h.tg.y,12,0,7);ctx.fill();
 }
 for(const s of G.stm||[]){
  ctx.strokeStyle='rgba(255,242,122,'+(.4+.3*Math.sin(TIME*8))+')';ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(s.o.x,s.o.y,400,0,7);ctx.stroke();
 }
 for(const l of G.arc||[]){
  ctx.strokeStyle='rgba(255,246,160,'+(l.t/.22)+')';ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(l.x1,l.y1);
  for(let i=1;i<6;i++){const f=i/6;ctx.lineTo(l.x1+(l.x2-l.x1)*f+rnd(-10,10),l.y1+(l.y2-l.y1)*f+rnd(-10,10));}
  ctx.lineTo(l.x2,l.y2);ctx.stroke();
 }
 ctx.restore();
};

/* ---------- WYGLĄD: DODATKI ---------- */
const ACC={
 mortis:(c,r,s)=>{
  c.fillStyle='#14102b';
  for(const q of[-1,1]){c.beginPath();c.moveTo(q*r*.7,-r*.15);c.lineTo(q*r*1.6,-r*.9);c.lineTo(q*r*1.1,-r*.1);c.lineTo(q*r*1.5,r*.5);c.lineTo(q*r*.6,r*.4);c.closePath();c.fill();c.stroke();}
  c.fillStyle='#c02a4a';c.fillRect(-r*.85,r*.05,r*1.7,r*.2);
 },
 gene:(c,r,s)=>{
  c.fillStyle='#4ac8ff';c.beginPath();c.arc(0,-r*.6,r*.85,Math.PI,6.2832);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffd93b';c.beginPath();c.arc(0,-r*1.0,r*.2,0,7);c.fill();c.stroke();
 },
 max:(c,r,s)=>{
  c.fillStyle='#e02b2b';c.fillRect(-r*.85,-r*.82,r*1.7,r*.22);c.strokeRect(-r*.85,-r*.82,r*1.7,r*.22);
  c.beginPath();c.moveTo(r*.85,-r*.7);c.lineTo(r*1.5,-r*.4);c.lineTo(r*.9,-r*.5);c.closePath();c.fill();c.stroke();
 },
 chronos:(c,r,s)=>{
  c.strokeStyle='#7ad8ff';c.lineWidth=3*s;c.beginPath();c.arc(0,-r*1.65,r*.5,0,7);c.stroke();
  const t=TIME;c.beginPath();c.moveTo(0,-r*1.65);c.lineTo(Math.cos(t*2)*r*.4,-r*1.65+Math.sin(t*2)*r*.4);c.moveTo(0,-r*1.65);c.lineTo(Math.cos(t*.3)*r*.25,-r*1.65+Math.sin(t*.3)*r*.25);c.stroke();
 },
 portalka:(c,r,s)=>{
  c.strokeStyle='rgba(192,107,255,.9)';c.lineWidth=3*s;c.beginPath();c.ellipse(0,r*.2,r*1.25,r*1.5,0,0,7);c.stroke();
 },
 iskra:(c,r,s)=>{
  c.fillStyle='#fff27a';
  for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.3-r*.16,-r*.85);c.lineTo(i*r*.3,-r*(1.5+(i%2?.25:0)));c.lineTo(i*r*.3+r*.16,-r*.85);c.closePath();c.fill();c.stroke();}
 }
};
const _dbr=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 _dbr.apply(this,arguments);
 const f=d&&ACC[d.id];if(!f||(o&&o.flash))return;
 const s=(o&&o.s)||1,r=d.r*s;
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3*s;
 f(c,r,s);c.restore();
};
try{buildSelect();}catch(e){}
})();
