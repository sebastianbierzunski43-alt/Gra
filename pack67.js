(function(){
if(window.__p67)return;window.__p67=1;
if(BR.some(b=>b.id==='napoleon'))return;
const KM='brawlNapMode';
let mode=localStorage.getItem(KM)==='1'?1:0;
const NAP={id:'napoleon',name:'NAPOLEO BONAPARTER',role:'JEŹDZIEC',hp:5200,spd:250,rng:480,reload:1.05,r:21,col:'#2a4a9a',skin:'#f2c9a0',hair:'#3a2a1a',gun:'#5a4a3a',bsp:950,
 atk:'',sup:'Szarża na koniu: dash, który taranuje i odrzuca wrogów.',ac:{t:'line',w:12,len:480},sc:{t:'line',w:50,len:460}};
BR.push(NAP);
function applyMode(){
 if(mode){NAP.rng=175;NAP.reload=.85;NAP.ac={t:'cone',h:.7,len:180};NAP.gun='#e8eef5';NAP.atk='Miecz: szeroki cios na krótki dystans.';NAP.bsp=700;}
 else{NAP.rng=480;NAP.reload=1.05;NAP.ac={t:'line',w:12,len:480};NAP.gun='#5a4a3a';NAP.atk='Pistolet: dwa szybkie strzały na daleki dystans.';NAP.bsp=950;}
}
applyMode();
const rnd=(a,b)=>a+Math.random()*(b-a);
const angd=(a,b)=>{let d=a-b;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;return Math.abs(d);};

/* ---------- WYBÓR ATAKU W LOBBY ---------- */
const side=document.querySelector('#sel .side');
const nb=document.createElement('button');
nb.className='btn blue small';nb.style.cssText='font-size:min(3.8vh,14px)';
const lab=()=>{nb.textContent='⚔️ ATAK: '+(mode?'MIECZ (blisko)':'PISTOLET (daleko)');};lab();
const vis2=()=>{nb.style.display=(BR[sel]&&BR[sel].id==='napoleon')?'':'none';};
nb.onclick=()=>{mode=mode?0:1;try{localStorage.setItem(KM,String(mode));}catch(e){}applyMode();lab();try{buildSelect();}catch(e){}};
if(side)side.insertBefore(nb,document.getElementById('arenas')||null);
const _bs=buildSelect;
buildSelect=function(){_bs.apply(this,arguments);vis2();};
vis2();
const _sg=startGame;
startGame=function(){applyMode();return _sg.apply(this,arguments);};

/* ---------- ATAK, SUPER ---------- */
function slash(e,a){
 e.sw=.28;e.swa=a;
 G.fx.push({k:'ring',x:e.x+Math.cos(a)*e.r*1.6,y:e.y+Math.sin(a)*e.r*1.6,r:70,t:.2,m:.2,col:'#e8f4ff'});
 for(const o of G.ents){
  if(o.dead||o.team===e.team||o.inv>0)continue;
  if(dist(o,e)>200+o.r)continue;
  if(angd(Math.atan2(o.y-e.y,o.x-e.x),a)>.75)continue;
  if(!los(e.x,e.y,o.x,o.y))continue;
  hurt(o,1300,e,a,220);
 }
}
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 if(!e||!e.d||e.d.id!=='napoleon'||(G&&G.bb&&G.b2&&G.b2.h===e))return _ta.apply(this,arguments);
 if(e.dead||e.stun>0||e.ammo<1||e.atkCd>0)return false;
 e.ammo-=1;e.atkCd=.2;e.ang=ang;e.reveal=.9;
 if(mode)slash(e,ang);
 else for(let i=0;i<2;i++)shot(e,ang+rnd(-.02,.02),{sp:950,rng:480,dmg:560,r:6,col:'#ffe06a',delay:i*.13});
 if(P&&dist(e,P)<650)sfx(mode?900:640,.1,mode?'sawtooth':'square',.045,-200);
 return true;
};
const _ts=trySuper;
trySuper=function(e,ang,rg){
 if(!e||!e.d||e.d.id!=='napoleon')return _ts.apply(this,arguments);
 if(e.dead||e.stun>0||e.sup<100)return false;
 e.sup=0;e.ang=ang;e.reveal=1.2;
 e.dash={t:.95,a:ang,hit:new Set()};
 sfx(220,.5,'sawtooth',.07,300);
 return true;
};
const _so=superOk;
superOk=function(e,dd){
 if(e&&e.d&&e.d.id==='napoleon')return dd>130&&dd<380;
 return _so.apply(this,arguments);
};
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(G)for(const e of G.ents)if(e.sw>0)e.sw-=dt;
};

/* ---------- RYSOWANIE: KOŃ I JEŹDZIEC ---------- */
let cur=null;
const _de=drawEnt;
drawEnt=function(e){cur=e;try{_de.apply(this,arguments);}finally{cur=null;}};
const _dbw=drawBushes;
drawBushes=function(a,b,c,d){
 _dbw.apply(this,arguments);
 if(!G)return;
 for(const e of G.ents){
  if(e.dead||!(e.sw>0))continue;
  ctx.save();
  ctx.fillStyle='rgba(235,245,255,'+(.5*e.sw/.28)+')';
  ctx.beginPath();ctx.moveTo(e.x,e.y);ctx.arc(e.x,e.y,200,e.swa-.75,e.swa+.75);ctx.closePath();ctx.fill();
  ctx.restore();
 }
};
function horse(c,x,y,dir,r,ph,flash){
 const F=v=>flash?'#fff':v;
 c.save();c.translate(x,y);c.lineJoin='round';c.lineCap='round';c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,r*1.05,r*1.5,r*.4,0,0,7);c.fill();
 const lx=[-.85,-.5,.5,.85];
 for(let i=0;i<4;i++){
  const sw=Math.sin(ph+(i%2?Math.PI:0)+(i>1?.8:0))*r*.38,hx=lx[i]*r;
  c.strokeStyle='#14102b';c.lineWidth=8;c.beginPath();c.moveTo(hx,-r*.05);c.lineTo(hx+sw,r*.85);c.stroke();
  c.strokeStyle=F('#8a5a3a');c.lineWidth=4.5;c.stroke();
  c.fillStyle=F('#2a1a10');c.fillRect(hx+sw-r*.1,r*.78,r*.2,r*.2);
 }
 c.strokeStyle='#14102b';c.lineWidth=3;
 c.beginPath();c.moveTo(-dir*r*1.05,-r*.35);c.quadraticCurveTo(-dir*r*1.6,-r*.2,-dir*(r*1.35+Math.sin(ph)*r*.12),r*.5);
 c.lineWidth=8;c.stroke();c.strokeStyle=F('#3a2210');c.lineWidth=5;c.stroke();
 c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle=F('#8a5a3a');
 c.beginPath();c.ellipse(0,-r*.15,r*1.15,r*.62,0,0,7);c.fill();c.stroke();
 c.beginPath();c.moveTo(dir*r*.7,-r*.5);c.lineTo(dir*r*1.25,-r*1.15);c.lineTo(dir*r*1.65,-r*.9);c.lineTo(dir*r*1.05,-r*.1);c.closePath();c.fill();c.stroke();
 c.beginPath();c.ellipse(dir*r*1.72,-r*.92,r*.42,r*.27,dir*.5,0,7);c.fill();c.stroke();
 c.fillStyle=F('#a87a5a');c.beginPath();c.ellipse(dir*r*2,-r*.78,r*.18,r*.15,dir*.5,0,7);c.fill();
 c.fillStyle=F('#8a5a3a');c.beginPath();c.moveTo(dir*r*1.45,-r*1.12);c.lineTo(dir*r*1.38,-r*1.5);c.lineTo(dir*r*1.65,-r*1.2);c.closePath();c.fill();c.stroke();
 if(!flash){c.fillStyle='#14102b';c.beginPath();c.arc(dir*r*1.78,-r*1.02,r*.07,0,7);c.fill();}
 c.strokeStyle=F('#3a2210');c.lineWidth=5;c.beginPath();c.moveTo(dir*r*.78,-r*.6);c.lineTo(dir*r*1.3,-r*1.18);c.stroke();
 c.strokeStyle='#14102b';c.lineWidth=3;
 c.fillStyle=F('#c02a2a');c.beginPath();c.ellipse(0,-r*.7,r*.58,r*.2,0,0,7);c.fill();c.stroke();
 c.strokeStyle=F('#ffd93b');c.lineWidth=2;c.beginPath();c.ellipse(0,-r*.7,r*.44,r*.13,0,0,7);c.stroke();
 c.restore();
}
const _db=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 if(!d||d.id!=='napoleon')return _db.apply(this,arguments);
 o=o||{};
 const s=o.s||1,r=d.r*s,f=!!o.flash,dir=Math.cos(ang)>=0?1:-1;
 const ph=cur?cur.walk*1.5:0;
 horse(c,x,y,dir,r,ph,f);
 const s2=s*.78,r2=d.r*s2,cy=y-r*.91;
 _db.call(this,c,x,cy,d,ang,Object.assign({},o,{s:s2}));
 if(!f){
  c.save();c.lineJoin='round';c.lineWidth=2.6*s;c.strokeStyle='#14102b';
  const hy=cy-r2*.95;
  c.fillStyle='#1a1a24';
  c.beginPath();c.moveTo(x-r2*1.1,hy+r2*.02);c.quadraticCurveTo(x,hy-r2*.95,x+r2*1.1,hy+r2*.02);c.quadraticCurveTo(x,hy-r2*.18,x-r2*1.1,hy+r2*.02);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#ffd93b';c.lineWidth=2*s;c.beginPath();c.moveTo(x-r2*.95,hy+r2*.0);c.quadraticCurveTo(x,hy-r2*.8,x+r2*.95,hy+r2*.0);c.stroke();
  c.strokeStyle='#14102b';c.lineWidth=2*s;
  c.fillStyle='#fff';c.beginPath();c.arc(x+r2*.55,hy-r2*.12,r2*.2,0,7);c.fill();c.stroke();
  c.fillStyle='#e02b2b';c.beginPath();c.arc(x+r2*.55,hy-r2*.12,r2*.11,0,7);c.fill();
  c.restore();
 }
};

try{buildSelect();}catch(e){}
})();
