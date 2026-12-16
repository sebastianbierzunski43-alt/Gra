(function(){
if(window.__p79)return;window.__p79=1;
const KS='brawlArenaSave1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const nt=BR.find(b=>b.id==='nita');
if(nt)nt.sup='Niedźwiedź z 2500 HP: goni i gryzie wrogów, nie znika z czasem. Tylko jeden naraz. Super ładuje się po 11 trafieniach.';

/* ---------- NITA: 11 TRAFIEŃ DO SUPERA ---------- */
const HIT=100/11+1e-6;
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 const nit=!!(G&&src&&src.d&&src.d.id==='nita'&&e&&e!==src&&e.team!==src.team&&!e.dead&&!(e.inv>0)&&!G.over&&dmg>0);
 const before=nit?src.sup:0;
 const r=_h.apply(this,arguments);
 if(nit)src.sup=G.nc?before:Math.min(100,before+HIT);
 return r;
};

/* ---------- NITA: NIEDŹWIEDŹ ---------- */
const _ts=trySuper;
trySuper=function(e,ang,rg){
 if(!(G&&e&&e.d&&e.d.id==='nita'))return _ts.apply(this,arguments);
 if(e.dead||e.stun>0||e.sup<100)return false;
 e.sup=0;e.ang=ang;e.reveal=1.2;
 G.nb=(G.nb||[]).filter(b=>b.o!==e);
 const x=e.x+Math.cos(ang)*46,y=e.y+Math.sin(ang)*46,bad=hitsSolid(x,y,24);
 G.nb.push({o:e,team:e.team,x:bad?e.x:x,y:bad?e.y:y,r:24,ai:{sd:1},hp:2500,mx:2500,cd:.4,ph:0,fd:1,ht:0,bite:0});
 sfx(240,.4,'sawtooth',.06,300);
 return true;
};
function bearTick(dt){
 for(let i=G.nb.length-1;i>=0;i--){
  const b=G.nb[i];b.cd-=dt;b.ph+=dt;b.ht=Math.max(0,(b.ht||0)-dt);b.bite=Math.max(0,(b.bite||0)-dt);
  for(const q of G.bullets){
   if(q.team===b.team||q.delay>0||(q.hit&&q.hit.has(b)))continue;
   if(Math.hypot(q.x-b.x,q.y-b.y)<q.r+b.r*1.05){
    b.hp-=(q.dmg||0)*((q.o&&q.o.dm)||1);b.ht=.12;
    if(q.hit)q.hit.add(b);else q.left=0;
   }
  }
  if(b.hp<=0){G.fx.push({k:'ring',x:b.x,y:b.y,r:70,t:.4,m:.4,col:'#ffb066'});G.nb.splice(i,1);continue;}
  let tg=null,td=900;
  for(const o of G.ents)if(!o.dead&&o.team!==b.team){const d=Math.hypot(o.x-b.x,o.y-b.y);if(d<td){td=d;tg=o;}}
  let gx=null,gy=null;
  if(tg){gx=tg.x;gy=tg.y;b.fd=tg.x>=b.x?1:-1;}
  else if(b.o&&!b.o.dead&&Math.hypot(b.o.x-b.x,b.o.y-b.y)>180){gx=b.o.x;gy=b.o.y;}
  if(gx!==null){
   const dx=gx-b.x,dy=gy-b.y,l=Math.hypot(dx,dy)||1,s=steer(b,dx/l,dy/l);
   moveEnt(b,s[0]*255*dt,s[1]*255*dt);
  }
  if(tg&&td<b.r+tg.r+12&&b.cd<=0){
   G.nc=true;
   try{hurt(tg,700,b.o,Math.atan2(tg.y-b.y,tg.x-b.x),150);}finally{G.nc=false;}
   b.cd=.65;b.bite=.25;
  }
 }
}
function bear(c,b){
 const u=b.r/24,d=b.fd||1,sw=Math.sin(b.ph*11),fl=b.ht>0;
 c.save();c.translate(b.x,b.y);
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,22*u,25*u,7*u,0,0,7);c.fill();
 c.scale(d,1);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3;
 const C=v=>fl?'#fff':v;
 for(const q of[-1,1]){
  const lift=Math.max(0,sw*q)*4*u;
  c.fillStyle=C('#6e4420');c.beginPath();c.ellipse(q*10*u+3*u,18*u-lift,9*u,6*u,0,0,7);c.fill();c.stroke();
 }
 c.fillStyle=C('#8a5a2a');c.beginPath();c.ellipse(0,-2*u,21*u,22*u,0,0,7);c.fill();c.stroke();
 c.fillStyle=C('#c9955a');c.beginPath();c.ellipse(2*u,1*u,11*u,14*u,0,0,7);c.fill();
 for(const q of[-1,1]){
  const a=sw*q*5*u,ax=q*21*u+4*u;
  c.fillStyle=C('#7a4e24');c.beginPath();c.ellipse(ax,-3*u+a,7*u,11*u,q*.25,0,7);c.fill();c.stroke();
  c.strokeStyle='#f2f2e8';c.lineWidth=2.4;c.beginPath();
  for(let i=-1;i<=1;i++){c.moveTo(ax+i*3*u,7*u+a);c.lineTo(ax+i*3*u+q*1.5*u,12*u+a);}
  c.stroke();c.strokeStyle='#14102b';c.lineWidth=3;
 }
 for(const q of[-1,1]){
  c.fillStyle=C('#8a5a2a');c.beginPath();c.arc(2*u+q*11*u,-40*u,6*u,0,7);c.fill();c.stroke();
  c.fillStyle=C('#c9955a');c.beginPath();c.arc(2*u+q*11*u,-40*u,3*u,0,7);c.fill();
 }
 c.fillStyle=C('#8a5a2a');c.beginPath();c.arc(2*u,-27*u,16*u,0,7);c.fill();c.stroke();
 c.fillStyle=C('#c9955a');c.beginPath();c.ellipse(8*u,-22*u,8*u,6*u,0,0,7);c.fill();c.stroke();
 c.fillStyle='#14102b';c.beginPath();c.arc(12*u,-25*u,2.8*u,0,7);c.fill();
 if(!fl)for(const ex of[-2,9]){
  c.fillStyle='#fff';c.beginPath();c.arc(ex*u,-31*u,3.6*u,0,7);c.fill();c.stroke();
  c.fillStyle='#14102b';c.beginPath();c.arc(ex*u+1.3*u,-31*u,1.7*u,0,7);c.fill();
 }
 if(b.bite>0){
  c.fillStyle='#4a0a14';c.beginPath();c.ellipse(8*u,-16*u,6*u,4*u,0,0,7);c.fill();c.stroke();
  c.fillStyle='#f2f2e8';for(const q of[-1,1])c.fillRect(8*u+q*3*u-u,-19*u,2*u,3*u);
 }else{c.beginPath();c.moveTo(5*u,-17*u);c.lineTo(11*u,-17*u);c.stroke();}
 c.restore();
 const w=54,bx=b.x-w/2,by=b.y-b.r*2.3;
 rr(c,bx-2,by-2,w+4,10,4);c.fillStyle='#14102b';c.fill();
 rr(c,bx,by,Math.max(3,w*clamp(b.hp/b.mx,0,1)),6,3);c.fillStyle=(P&&b.team===P.team)?'#4cff5c':'#ff4a4a';c.fill();
 tx(c,'🐻 '+Math.ceil(b.hp),b.x,by-8,11);
}
const _dw=drawBushes;
drawBushes=function(a,b,c,d){
 _dw.apply(this,arguments);
 if(G&&G.nb)for(const b2 of G.nb)bear(ctx,b2);
};
const _dc=drawControls;
drawControls=function(){
 _dc.apply(this,arguments);
 if(!G||G.over||!P||P.dead||!P.d||P.d.id!=='nita')return;
 const n=Math.min(11,Math.floor(P.sup/(100/11)+1e-6));
 tx(ctx,n+'/11',btn.sx,btn.sy+btn.sr+14,12,P.sup>=100?'#ffd93b':'#fff');
};

/* ---------- BOTY: POZIOM ZALEŻY OD PUCHARÓW ---------- */
const trophies=()=>{const t=jget(KS,{}).tr;return typeof t==='number'?t:0;};
const diff=()=>clamp(trophies()/700,0,1);
function initBots(){
 const bd=diff();G.bd=bd;
 for(const e of G.ents){
  if(e.human||e.remote||e.dummy||e.boss||e.bd!==undefined)continue;
  e.bd=bd;
  e.max=e.hp=Math.round(e.max*(.62+.43*bd));
  e.dm=(e.dm||1)*(.55+.5*bd);
 }
}
const _st=step;
step=function(e,mx,my,dt){
 if(e&&e.bd!==undefined&&!e.human&&!e.remote){const k=.78+.24*e.bd;mx*=k;my*=k;}
 return _st.call(this,e,mx,my,dt);
};
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 if(e&&e.bd!==undefined&&!e.human&&!e.remote&&e.bd<1){
  if(Math.random()<(1-e.bd)*.5){e.atkCd=Math.max(e.atkCd||0,.15+Math.random()*.6*(1.1-e.bd));return false;}
  ang+=(Math.random()*2-1)*(.42*(1-e.bd)+.03);
 }
 return _ta.call(this,e,ang,rg);
};
const _u=update;
update=function(dt){
 if(G&&!G.bdi&&G.ents&&G.ents.length&&!(typeof NET!=='undefined'&&NET.role==='client')){G.bdi=true;initBots();}
 _u.apply(this,arguments);
 if(!G||G.over||G.count>0)return;
 if(typeof NET!=='undefined'&&NET.role==='client')return;
 if(G.nb&&G.nb.length)bearTick(dt);
};

/* ---------- REKWIZYTY ZAMIAST BRONI ---------- */
const _ps=CanvasRenderingContext2D.prototype.stroke;
CanvasRenderingContext2D.prototype.stroke=function(){
 const g=window.__ng;
 if(g){const lw=this.lineWidth;if(Math.abs(lw-10*g)<.001||Math.abs(lw-5.5*g)<.001)return;}
 return _ps.apply(this,arguments);
};
function setup(c,x,y,r,s,gx,gy,fn){
 const a=Math.atan2(gy,gx);
 c.save();c.translate(x+gx*r*.5,y+r*.4+gy*r*.5);c.rotate(a);
 if(gx<0)c.scale(1,-1);
 c.lineJoin='round';c.lineCap='round';c.lineWidth=2.6*s;c.strokeStyle='#14102b';
 fn(c,r/17);c.restore();
}
const F=(fl,col)=>fl?'#fff':col;
const PROPS={
 brock:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  c.fillStyle=F(fl,'#6a4a3a');rr(c,4*U,4*U,6*U,9*U,2*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#4a4a52');c.beginPath();c.moveTo(-10*U,-6*U);c.lineTo(-17*U,-9*U);c.lineTo(-17*U,9*U);c.lineTo(-10*U,6*U);c.closePath();c.fill();c.stroke();
  c.fillStyle=F(fl,'#5a7a3a');rr(c,-10*U,-6*U,40*U,12*U,5*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#3a5a26');c.fillRect(2*U,-6*U,3*U,12*U);c.fillRect(19*U,-6*U,3*U,12*U);
  c.fillStyle=F(fl,'#2a2a30');rr(c,7*U,-10*U,8*U,4*U,1.5*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#2a3a1a');c.beginPath();c.ellipse(30*U,0,2.6*U,6.5*U,0,0,7);c.fill();c.stroke();
  c.fillStyle=F(fl,'#d63a2a');c.beginPath();c.moveTo(29*U,-4.4*U);c.lineTo(41*U,0);c.lineTo(29*U,4.4*U);c.closePath();c.fill();c.stroke();
 }),
 poco:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  c.fillStyle=F(fl,'#6a3a1a');rr(c,22*U,-2.4*U,24*U,4.8*U,1.5*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#4a2a10');rr(c,45*U,-4*U,9*U,8*U,2*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#e8dcc0');for(const q of[-1,1]){c.beginPath();c.arc(48*U+q*2.5*U,q*4.6*U,1.2*U,0,7);c.fill();}
  c.fillStyle=F(fl,'#c98a3a');c.beginPath();c.arc(6*U,0,11*U,0,7);c.fill();c.stroke();
  c.beginPath();c.arc(19*U,0,7.5*U,0,7);c.fill();c.stroke();
  c.fillStyle=F(fl,'#2a1608');c.beginPath();c.arc(11*U,0,3.2*U,0,7);c.fill();
  c.fillStyle=F(fl,'#4a2a10');c.fillRect(2*U,-5*U,3*U,10*U);
  if(!fl){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1.1;c.beginPath();c.moveTo(8*U,-1*U);c.lineTo(48*U,-1*U);c.moveTo(8*U,1*U);c.lineTo(48*U,1*U);c.stroke();}
 }),
 spike:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  c.fillStyle=F(fl,'#3fb04a');
  rr(c,13*U,-17*U,7*U,13*U,3.5*U);c.fill();c.stroke();
  rr(c,22*U,4*U,7*U,12*U,3.5*U);c.fill();c.stroke();
  rr(c,-6*U,-7.5*U,42*U,15*U,7.5*U);c.fill();c.stroke();
  if(!fl){
   c.strokeStyle='rgba(20,60,20,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-7*U);c.lineTo(0,7*U);c.moveTo(14*U,-7*U);c.lineTo(14*U,7*U);c.moveTo(28*U,-7*U);c.lineTo(28*U,7*U);c.stroke();
   c.fillStyle='#fff';
   [[4,-5],[10,4],[18,-3],[24,5],[31,-2],[16,-14],[26,12],[2,5]].forEach(p=>{c.beginPath();c.arc(p[0]*U,p[1]*U,1*U,0,7);c.fill();});
  }
  c.fillStyle=F(fl,'#ff5fa2');c.beginPath();c.arc(37*U,0,3.6*U,0,7);c.fill();c.stroke();
 }),
 crow:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  for(const q of[-.42,.4]){
   c.save();c.rotate(q);
   c.fillStyle=F(fl,'#3a3a48');rr(c,-3*U,-1.9*U,13*U,3.8*U,1.5*U);c.fill();c.stroke();
   c.beginPath();c.arc(-6*U,0,3.4*U,0,7);c.stroke();
   c.fillStyle=F(fl,'#cfd6df');c.beginPath();c.moveTo(10*U,0);c.lineTo(16*U,-5.4*U);c.lineTo(33*U,0);c.lineTo(16*U,5.4*U);c.closePath();c.fill();c.stroke();
   if(!fl){c.strokeStyle='rgba(60,70,90,.7)';c.lineWidth=1.2;c.beginPath();c.moveTo(12*U,0);c.lineTo(31*U,0);c.stroke();}
   c.restore();
  }
 }),
 dynamike:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  for(const yy of[-7.5,0,7.5]){
   c.fillStyle=F(fl,'#d63a2a');rr(c,-4*U,(yy-3.6)*U,26*U,7.2*U,3*U);c.fill();c.stroke();
   if(!fl){c.fillStyle='rgba(255,255,255,.3)';c.fillRect(0,(yy-2.6)*U,22*U,1.6*U);}
  }
  c.fillStyle=F(fl,'#d9b878');rr(c,8*U,-12.6*U,4*U,25*U,1.5*U);c.fill();c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=2.4*1;c.beginPath();c.moveTo(22*U,-7.5*U);c.quadraticCurveTo(28*U,-12*U,27*U,-17*U);c.stroke();
  c.strokeStyle='#8a6a3a';c.lineWidth=1.4;c.stroke();
  const f=Math.sin(TIME*30);
  c.fillStyle=f>0?'#ffe45c':'#ff8a1f';c.beginPath();c.arc(27*U,-17.5*U,2.8*U+f*U*.5,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(27*U,-17.5*U,1*U,0,7);c.fill();
 }),
 carl:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  c.fillStyle=F(fl,'#8a5a2a');rr(c,-8*U,-1.9*U,42*U,3.8*U,1.9*U);c.fill();c.stroke();
  c.lineWidth=7*U;c.strokeStyle='#14102b';c.beginPath();c.moveTo(25*U,-16*U);c.quadraticCurveTo(41*U,0,25*U,16*U);c.stroke();
  c.lineWidth=4.2*U;c.strokeStyle=fl?'#fff':'#b8bec6';c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=2.6*U/U*(r/17>0?1:1);
  c.fillStyle=F(fl,'#6a4a1a');c.fillRect(27*U,-3.6*U,5*U,7.2*U);
 }),
 frank:(c,x,y,r,s,gx,gy,fl)=>setup(c,x,y,r,s,gx,gy,(c,U)=>{
  c.fillStyle=F(fl,'#8a5a2a');rr(c,-8*U,-1.9*U,42*U,3.8*U,1.9*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#9aa0a8');rr(c,28*U,-14*U,18*U,28*U,3*U);c.fill();c.stroke();
  c.fillStyle=F(fl,'#6a7078');c.fillRect(28*U,-14*U,3.4*U,28*U);c.fillRect(42.6*U,-14*U,3.4*U,28*U);
  if(!fl){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(32*U,-11*U,8*U,2.6*U);}
  c.fillStyle=F(fl,'#4a3a2a');c.fillRect(-3*U,-3.4*U,5*U,6.8*U);
 }),
 piper:(c,x,y,r,s,gx,gy,fl)=>{
  const dir=gx>=0?1:-1,side=-dir,cx=x+side*r*.55,cy=y-r*1.15,R=r*1.25,tilt=side*.38,hx=x+side*r*.35,hy=y+r*.25;
  c.save();c.lineJoin='round';c.lineCap='round';
  c.strokeStyle='#14102b';c.lineWidth=4.8*s;c.beginPath();c.moveTo(hx,hy);c.lineTo(cx,cy);c.stroke();
  c.strokeStyle=fl?'#fff':'#e8dcc0';c.lineWidth=2.4*s;c.stroke();
  c.translate(cx,cy);c.rotate(tilt);
  c.lineWidth=2.6*s;c.strokeStyle='#14102b';
  const n=6;
  for(let i=0;i<n;i++){
   const a0=Math.PI+i*Math.PI/n,a1=Math.PI+(i+1)*Math.PI/n;
   c.fillStyle=fl?'#fff':(i%2?'#ffffff':'#ff7ab8');
   c.beginPath();c.moveTo(0,0);c.arc(0,0,R,a0,a1);c.closePath();c.fill();c.stroke();
  }
  c.beginPath();c.arc(0,-R,r*.1,0,7);c.fillStyle=fl?'#fff':'#ffd93b';c.fill();c.stroke();
  c.restore();
 }
};
const NOGUN=new Set(['brock','poco','spike','crow','dynamike','carl','frank']);
const _db=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 const id=d&&d.id;
 if(!id||!PROPS[id])return _db.apply(this,arguments);
 o=o||{};
 const s=o.s||1,r=d.r*s,gx=Math.cos(ang),gy=Math.sin(ang),fl=!!o.flash;
 const before=id==='piper'||gy<-.25;
 if(before)PROPS[id](c,x,y,r,s,gx,gy,fl);
 const prev=window.__ng;
 if(NOGUN.has(id))window.__ng=s;
 try{_db.call(this,c,x,y,d,ang,o);}finally{window.__ng=prev;}
 if(!before)PROPS[id](c,x,y,r,s,gx,gy,fl);
};

/* ---------- USTAWIENIA: POZIOM BOTÓW ---------- */
const stb=document.getElementById('stb');
function card(){
 if(!stb||stb.querySelector('#botcard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px','',stb);
 c.id='botcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🤖 POZIOM BOTÓW',c);
 el('div','font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff','Aktualnie: '+Math.round(diff()*100)+'% (zależy od pucharów, pełny poziom przy 700 🏆)',c);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8','Na początku boty mają mniej życia i obrażeń, są wolniejsze i gorzej celują. Im więcej pucharów, tym są groźniejsze.',c);
}
if(stb){new MutationObserver(card).observe(stb,{childList:true});card();}
try{buildSelect();}catch(e){}
})();
