(function(){
if(window.__p56)return;window.__p56=1;
const K='brawl25d',H=24;
let on=localStorage.getItem(K)!=='0';
let RW=[],ri=0;

const wallAt=(x,y)=>{
 if(x<0||y<0||x>=COLS||y>=ROWS)return false;
 const t=G.grid[y][x];
 if(t!==1&&t!==4)return false;
 return !(G.vr&&G.vr[y]&&G.vr[y][x]>=5);
};

function drawWall(x,y){
 const c=G.A.c,edge=G.grid[y][x]===4,px=x*TS,ty=y*TS-H;
 const top=edge?c.edge:c.wall,side=edge?c.edgeD:c.wallD;
 ctx.lineJoin='round';ctx.lineWidth=3;ctx.strokeStyle='#14102b';
 ctx.fillStyle=side;ctx.fillRect(px,ty+TS,TS,H+1);
 ctx.fillStyle='rgba(0,0,0,.2)';
 ctx.fillRect(px,ty+TS+H*.5,TS,2);
 ctx.fillRect(px+TS*.5-1,ty+TS,2,H*.5);
 ctx.fillRect(px+TS*.25-1,ty+TS+H*.5,2,H*.5);
 ctx.fillRect(px+TS*.75-1,ty+TS+H*.5,2,H*.5);
 ctx.strokeRect(px,ty+TS,TS,H);
 ctx.fillStyle=top;rr(ctx,px,ty,TS,TS,6);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(px+6,ty+5,TS-12,4);
 ctx.fillStyle='rgba(0,0,0,.1)';ctx.fillRect(px+5,ty+TS-12,TS-10,7);
 rr(ctx,px,ty,TS,TS,6);ctx.stroke();
}
function flush(limit){
 while(ri<RW.length&&RW[ri].b<=limit){
  const r=RW[ri++];
  for(const x of r.xs)drawWall(x,r.y);
 }
}

/* ---------- PODŁOGA, CIENIE, LISTA ŚCIAN ---------- */
const _dt=drawTiles;
drawTiles=function(cx,cy,vw,vh){
 if(!on||!G||!G.grid)return _dt.apply(this,arguments);
 const g=G.grid,fake=g.map(r=>r.map(t=>(t===1||t===4)?0:t));
 G.grid=fake;
 try{_dt.apply(this,arguments);}finally{G.grid=g;}
 const x0=Math.max(0,(cx/TS|0)-1),x1=Math.min(COLS-1,((cx+vw)/TS|0)+1);
 const y0=Math.max(0,cy/TS|0),y1=Math.min(ROWS-1,((cy+vh)/TS|0)+1);
 RW=[];ri=0;
 ctx.save();
 for(let y=y0;y<=y1;y++){
  const xs=[];
  for(let x=x0;x<=x1;x++){
   if(wallAt(x,y)){
    xs.push(x);
    ctx.fillStyle='rgba(10,5,40,.24)';ctx.fillRect(x*TS+9,y*TS+11,TS,TS);
   }else if(g[y][x]===2){
    ctx.fillStyle='rgba(10,5,40,.22)';
    ctx.beginPath();ctx.ellipse(x*TS+TS/2+5,y*TS+TS-8,24,9,0,0,7);ctx.fill();
   }
  }
  if(xs.length)RW.push({y:y,b:(y+1)*TS,xs:xs});
 }
 ctx.restore();
};

/* ---------- ŚCIANY MIĘDZY POSTACIAMI (głębia) ---------- */
const _de=drawEnt;
drawEnt=function(e){
 if(on&&G&&G.grid&&e){
  flush(e.y+e.r*.5);
  if(P&&!e.dead&&vis(e,P.team)){
   ctx.fillStyle='rgba(10,5,40,.2)';
   ctx.beginPath();ctx.ellipse(e.x+7,e.y+e.r*1.12,e.r*1.1,e.r*.5,0,0,7);ctx.fill();
  }
 }
 return _de.apply(this,arguments);
};
const _db=drawBushes;
drawBushes=function(a,b,c,d){
 if(on&&G&&G.grid)flush(1e9);
 return _db.apply(this,arguments);
};

/* ---------- WINIETA I MGŁA ---------- */
const _hud=drawHUD;
drawHUD=function(){
 if(on&&G){
  const m=Math.min(W,H),r=ctx.createRadialGradient(W/2,H/2,m*.35,W/2,H/2,Math.max(W,H)*.75);
  r.addColorStop(0,'rgba(10,5,40,0)');r.addColorStop(1,'rgba(10,5,40,.38)');
  ctx.fillStyle=r;ctx.fillRect(0,0,W,H);
  const t=ctx.createLinearGradient(0,0,0,H*.28);
  t.addColorStop(0,'rgba(30,15,90,.3)');t.addColorStop(1,'rgba(30,15,90,0)');
  ctx.fillStyle=t;ctx.fillRect(0,0,W,H*.28);
 }
 return _hud.apply(this,arguments);
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';
const lab=()=>{mb.textContent='🧊 2.5D: '+(on?'WŁ':'WYŁ');};lab();
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{on=!on;try{localStorage.setItem(K,on?'1':'0');}catch(e){}lab();};
})();
