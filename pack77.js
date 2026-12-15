(function(){
if(window.__p77)return;window.__p77=1;
const RW=400,FOV=.66,KS='brawlFpsSens1';
let SENS=parseFloat(localStorage.getItem(KS)||'1');if(!(SENS>=.4&&SENS<=2.5))SENS=1;
const off=document.createElement('canvas');off.width=RW;off.height=225;
const oc=off.getContext('2d');
let RH=225,hor=112,fimg=null,f32=null,skyG=null,skyKey='',lastT=performance.now();
const zb=new Float32Array(RW),lowD=new Float32Array(RW),lowT=new Uint8Array(RW);
const hex=h=>{h=String(h||'#888888');return[parseInt(h.substr(1,2),16)||0,parseInt(h.substr(3,2),16)||0,parseInt(h.substr(5,2),16)||0];};
const mixc=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const css=c=>'rgb('+(c[0]|0)+','+(c[1]|0)+','+(c[2]|0)+')';
const FOG=[50,40,110],DARK=[20,14,50];
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

/* ---------- START ---------- */
const sb=re=>[...document.querySelectorAll('#sel .bar .btn')].find(x=>!x.dataset.q&&re.test(x.textContent));
function cyc(re,w,n){const b=sb(re);if(!b)return;let i=0;while(!w.test(b.textContent)&&i++<(n||5))b.click();}
let want=false;
function start(){
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Showdown FPS działa tylko offline');
 if(!sb(/TRYB/))return toast('Brakuje trybu Showdown (pack2.js)');
 cyc(/TRYB/,/SOLO/,5);cyc(/MECZ/,/DIAMENTY/,4);cyc(/NOKAUT/,/WYŁ/,2);
 want=true;startGame();
}
const _sg=startGame;
startGame=function(){
 const k=want;want=false;
 _sg.apply(this,arguments);
 if(k&&G&&G.sd&&P){G.fps=true;G.yaw=P.ang||0;G.rec=0;G.fh=0;G.fpsT=0;}
};

/* ---------- STEROWANIE ---------- */
let lookId=-1,lastX=0,heldT=0;
const hitBtn=(x,y)=>{
 const t=(cx,cy,r)=>Math.hypot(x-cx,y-cy)<r;
 return t(btn.ax,btn.ay,btn.ar*1.3)||t(btn.sx,btn.sy,btn.sr*1.5)||t(btn.px,btn.py,btn.pr+14)||t(btn.sx-btn.sr*2.4,btn.sy+btn.sr*.1,btn.sr*.8+14)||t(btn.ax-btn.ar*2.2,btn.ay+btn.ar*.15,btn.ar*.4+14);
};
addEventListener('pointerdown',e=>{
 if(!(G&&G.fps&&state==='play')||e.target!==cv)return;
 if(e.pointerType==='mouse'){try{if(cv.requestPointerLock)cv.requestPointerLock();}catch(x){}return;}
 if(e.clientX>W*.5&&!hitBtn(e.clientX,e.clientY)&&lookId<0){lookId=e.pointerId;lastX=e.clientX;}
},true);
addEventListener('pointermove',e=>{
 if(!(G&&G.fps))return;
 if(e.pointerId===lookId){G.yaw+=(e.clientX-lastX)*.006*SENS;lastX=e.clientX;}
 else if(e.pointerType==='mouse'&&document.pointerLockElement===cv)G.yaw+=(e.movementX||0)*.0028*SENS;
},true);
const endL=e=>{if(e.pointerId===lookId)lookId=-1;};
addEventListener('pointerup',endL,true);addEventListener('pointercancel',endL,true);

const _pc=playerControl;
playerControl=function(e,dt){
 if(!(G&&G.fps&&e===P))return _pc.apply(this,arguments);
 let st=joy.x,fw=-joy.y;
 if(keys.d)st+=1;if(keys.a)st-=1;if(keys.w||keys.arrowup)fw+=1;if(keys.s||keys.arrowdown)fw-=1;
 const m=Math.hypot(st,fw);
 if(m<.12){st=fw=0;}else{const k=Math.min(1,m)/m;st*=k;fw*=k;}
 const a=G.yaw,c=Math.cos(a),s=Math.sin(a);
 step(e,fw*c-st*s,fw*s+st*c,dt);
 e.ang=a;
};
function assist(){
 const a=G.yaw;let best=null,bd=1e9;
 for(const t of G.ents){
  if(t===P||t.team===P.team||t.dead||!vis(t,P.team))continue;
  const d=dist(P,t);if(d>P.d.rng*1.25)continue;
  let da=Math.atan2(t.y-P.y,t.x-P.x)-a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;
  if(Math.abs(da)<.16&&d<bd&&los(P.x,P.y,t.x,t.y)){bd=d;best=t;}
 }
 return best?{a:Math.atan2(best.y-P.y,best.x-P.x),d:bd,t:best}:{a:a,d:P.d.rng*.7,t:null};
}
const _df=doFire;
doFire=function(kind,drag,ang,rg){
 if(!(G&&G.fps&&P))return _df.apply(this,arguments);
 if(G.over||G.count>0||P.dead)return;
 if(kind==='atk'&&heldT>0){heldT=0;return;}
 const t=assist();
 if(kind==='atk')tryAttack(P,t.a,t.d);else trySuper(P,t.a,t.d);
};
const _ta=tryAttack;
tryAttack=function(e){const r=_ta.apply(this,arguments);if(r&&G&&G.fps&&e===P)G.rec=1;return r;};
const _h=hurt;
hurt=function(e,dmg){const r=_h.apply(this,arguments);if(G&&G.fps&&e===P&&dmg>0)G.fh=.3;return r;};
const _u=update;
update=function(dt){
 if(G&&G.fps&&P&&!G.over){
  if(keys.arrowleft)G.yaw-=2.4*dt;if(keys.arrowright)G.yaw+=2.4*dt;
  P.ang=G.yaw;
  if(aim.on&&aim.kind==='atk'&&G.count<=0&&!P.dead){
   heldT++;
   if(P.atkCd<=0&&P.ammo>=1){const t=assist();tryAttack(P,t.a,t.d);}
  }else heldT=0;
 }
 return _u.apply(this,arguments);
};

/* ---------- PALETA ---------- */
function pal(){
 const A=G.A,c=A.c;
 if(pal.A===A)return pal.v;
 const nm=A.name||'';
 const sk=nm==='PUSTYNIA'?['#e8903a','#ffe0a8']:nm==='LODOWA KRAINA'?['#5a9ee8','#e0f2ff']:nm==='ZIELONA ŁĄKA'?['#3a86e8','#b9ddff']:['#3a5fd9','#b0c8ff'];
 const w=hex(c.water);
 pal.A=A;pal.v={f1:hex(c.f1),f2:hex(c.f2),wall:hex(c.wall),wallD:hex(c.wallD),edge:hex(c.edge),edgeD:hex(c.edgeD),bush:hex(c.bush),bushD:hex(c.bushD),w1:w,w2:mixc(w,[255,255,255],.22),sk:sk};
 return pal.v;
}

/* ---------- SPRITE'Y POSTACI ---------- */
const SPR=new Map(),SX=28,SY=22,SW=104,SH=128;
function spriteFor(e){
 const d=e.d,fl=e.flash>0?1:0,key=d.id+'|'+fl,now=performance.now();
 let s=SPR.get(key);
 if(!s){const c=document.createElement('canvas');c.width=c.height=160;s={c:c,t:0};SPR.set(key,s);}
 if(fl||now-s.t>350){
  const g=s.c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,160,160);
  try{drawBrawler(g,80,104,d,Math.PI/2,{s:36/d.r,flash:!!fl});}catch(er){}
  s.t=now;
 }
 return s.c;
}

/* ---------- KLATKA ---------- */
function frame(cam,yaw){
 const W2=RW,H2=RH,pv=pal();hor=H2>>1;
 const posX=cam.x/TS,posY=cam.y/TS,dirX=Math.cos(yaw),dirY=Math.sin(yaw),plX=-dirY*FOV,plY=dirX*FOV;
 const key=H2+pv.sk[0]+pv.sk[1];
 if(skyKey!==key){skyG=oc.createLinearGradient(0,0,0,hor);skyG.addColorStop(0,pv.sk[0]);skyG.addColorStop(1,pv.sk[1]);skyKey=key;}
 oc.fillStyle=skyG;oc.fillRect(0,0,W2,hor+1);
 /* podłoga */
 const fh=H2-hor-1;
 if(!fimg||fimg.height!==fh||fimg.width!==W2){fimg=oc.createImageData(W2,fh);f32=new Uint32Array(fimg.data.buffer);}
 const rx0=dirX-plX,ry0=dirY-plY,rx1=dirX+plX,ry1=dirY+plY;
 const gasR=(G.gasR>0?G.gasR:1e5)/TS,g2=gasR*gasR,gcx=MW/2/TS,gcy=MH/2/TS,grid=G.grid,t3=TIME*3|0;
 for(let y=hor+1;y<H2;y++){
  const p=y-hor,rd=.5*H2/p,fk=Math.max(.12,1/(1+rd*.1)),sx=rd*(rx1-rx0)/W2,sy=rd*(ry1-ry0)/W2;
  let fx=posX+rd*rx0,fy=posY+rd*ry0,o=(y-hor-1)*W2;
  for(let x=0;x<W2;x++,fx+=sx,fy+=sy,o++){
   const cx=Math.floor(fx),cy=Math.floor(fy);
   let c;
   if(cx<0||cy<0||cx>=COLS||cy>=ROWS)c=DARK;
   else{
    const t=grid[cy][cx];
    c=t===3?((((fx*4)|0)+((fy*4)|0)+t3)&1?pv.w1:pv.w2):t===2?pv.bush:((cx+cy)&1?pv.f1:pv.f2);
   }
   let r=c[0],g=c[1],b=c[2];
   const fxm=fx-cx,fym=fy-cy;
   if(fxm<.035||fym<.035){r*=.86;g*=.86;b*=.9;}
   const dx=fx-gcx,dy=fy-gcy;
   if(dx*dx+dy*dy>g2){r=r*.45+40;g=g*.45+120;b=b*.45+30;}
   const R=(r*fk+FOG[0]*(1-fk))|0,Gc=(g*fk+FOG[1]*(1-fk))|0,B=(b*fk+FOG[2]*(1-fk))|0;
   f32[o]=(255<<24)|(B<<16)|(Gc<<8)|R;
  }
 }
 oc.putImageData(fimg,0,hor+1);
 /* ściany i niskie przeszkody */
 const inGas=Math.hypot(cam.x/TS-gcx,cam.y/TS-gcy)<gasR;
 const fxp=posX-gcx,fyp=posY-gcy,fc=fxp*fxp+fyp*fyp-g2;
 for(let x=0;x<W2;x++){
  const camX=2*x/W2-1,rdx=dirX+plX*camX,rdy=dirY+plY*camX;
  let mx=Math.floor(posX),my=Math.floor(posY);
  const ddx=rdx===0?1e30:Math.abs(1/rdx),ddy=rdy===0?1e30:Math.abs(1/rdy);
  let stx,sty,sdx,sdy;
  if(rdx<0){stx=-1;sdx=(posX-mx)*ddx;}else{stx=1;sdx=(mx+1-posX)*ddx;}
  if(rdy<0){sty=-1;sdy=(posY-my)*ddy;}else{sty=1;sdy=(my+1-posY)*ddy;}
  let side=0,tile=4,ld=0,lt=0,ls=0,i=0;
  for(;i<80;i++){
   if(sdx<sdy){sdx+=ddx;mx+=stx;side=0;}else{sdy+=ddy;my+=sty;side=1;}
   if(mx<0||my<0||mx>=COLS||my>=ROWS){tile=4;break;}
   const t=grid[my][mx];
   if(t===1||t===4){tile=t;break;}
   if((t===2||t===3)&&!ld){ld=side===0?sdx-ddx:sdy-ddy;lt=t;ls=side;}
  }
  let perp=side===0?sdx-ddx:sdy-ddy;if(perp<.05)perp=.05;
  zb[x]=perp;lowD[x]=ld;lowT[x]=lt;
  let u=side===0?posY+perp*rdy:posX+perp*rdx;u-=Math.floor(u);
  const lineH=H2/perp,y0=Math.round(hor-lineH/2),hh=Math.max(1,Math.round(lineH));
  const base=tile===4?(side?mixc(pv.edge,pv.edgeD,.45):pv.edge):(side?mixc(pv.wall,pv.wallD,.45):pv.wall);
  const k=Math.max(.18,1/(1+perp*.13));
  oc.fillStyle=css(mixc(base,FOG,1-k));oc.fillRect(x,y0,1,hh);
  if(hh>6){
   oc.fillStyle='rgba(0,0,0,.22)';
   for(let b=1;b<4;b++)oc.fillRect(x,y0+Math.round(hh*b/4),1,1);
   if((u*4)%1<.07)oc.fillStyle='rgba(0,0,0,.3)',oc.fillRect(x,y0,1,hh);
   oc.fillStyle='rgba(255,255,255,.16)';oc.fillRect(x,y0,1,Math.max(1,hh*.06|0));
  }
  if(ld&&ld<perp){
   const lh=lt===3?.18:.55,lf=H2/ld,fy0=hor+lf/2,top=fy0-lh*lf,kk=Math.max(.2,1/(1+ld*.13));
   const lc=lt===3?pv.w1:((x>>1)&1?pv.bush:pv.bushD);
   oc.fillStyle=css(mixc(ls?mixc(lc,[0,0,0],.15):lc,FOG,1-kk));oc.fillRect(x,Math.round(top),1,Math.max(1,Math.round(fy0-top)));
  }
  if(inGas){
   const a=rdx*rdx+rdy*rdy,b=2*(fxp*rdx+fyp*rdy),dsc=b*b-4*a*fc;
   if(dsc>0){
    const s=(-b+Math.sqrt(dsc))/(2*a);
    if(s>.1&&s<perp){const gl=H2/s;oc.fillStyle='rgba(110,255,80,.3)';oc.fillRect(x,Math.round(hor-gl/2),1,Math.max(1,Math.round(gl)));}
   }
  }
 }
 /* postacie */
 const inv=1/(plX*dirY-dirX*plY),list=[];
 for(const e of G.ents){
  if(e===cam||e.dead||!vis(e,P.team))continue;
  const sx=e.x/TS-posX,sy=e.y/TS-posY,tX=inv*(dirY*sx-dirX*sy),tY=inv*(-plY*sx+plX*sy);
  if(tY<.2)continue;
  list.push({e:e,tX:tX,tY:tY});
 }
 list.sort((a,b)=>b.tY-a.tY);
 for(const s of list){
  const e=s.e,spr=spriteFor(e),lf=H2/s.tY,sh=lf*.72,sw=sh*SW/SH;
  const bottom=hor+lf/2-lf*.03,top=bottom-sh,scr=(W2/2)*(1+s.tX/s.tY),sx0=scr-sw/2;
  const xa=Math.max(0,sx0|0),xb=Math.min(W2-1,(sx0+sw)|0);
  for(let x=xa;x<=xb;x++){
   if(s.tY>=zb[x])continue;
   let bot=bottom;
   if(lowD[x]>0&&lowD[x]<s.tY){const lh=lowT[x]===3?.18:.55,l2=H2/lowD[x];bot=Math.min(bot,hor+l2/2-lh*l2);}
   if(bot<=top)continue;
   const u=(x-sx0)/sw*SW,f=(bot-top)/sh;
   oc.drawImage(spr,SX+u,SY,Math.max(1,SW/sw),SH*f,x,top,1,bot-top);
  }
  const cxs=Math.round(scr);
  if(cxs>=0&&cxs<W2&&s.tY<zb[cxs]){
   const w=Math.max(10,sw*.7),y=top-4;
   oc.fillStyle='#14102b';oc.fillRect(cxs-w/2-1,y-1,w+2,4);
   oc.fillStyle=e.team===P.team?'#3fa9ff':'#ff4a4a';oc.fillRect(cxs-w/2,y,w*clamp(e.hp/e.max,0,1),2);
  }
 }
 /* pociski */
 for(const b of G.bullets){
  if(b.delay>0)continue;
  const sx=b.x/TS-posX,sy=b.y/TS-posY,tX=inv*(dirY*sx-dirX*sy),tY=inv*(-plY*sx+plX*sy);
  if(tY<.25)continue;
  const cx=Math.round((W2/2)*(1+tX/tY));
  if(cx<0||cx>=W2||tY>=zb[cx])continue;
  const lf=H2/tY,yy=hor+.12*lf,r=Math.max(1.3,lf*(b.shape==='rocket'?.07:.045));
  oc.fillStyle='#14102b';oc.beginPath();oc.arc(cx,yy,r+1,0,7);oc.fill();
  oc.fillStyle=b.col||'#ffd93b';oc.beginPath();oc.arc(cx,yy,r,0,7);oc.fill();
 }
}

/* ---------- NAKŁADKI ---------- */
function weapon(){
 const rec=G.rec||0,gx=W*.6,gy=H+4+rec*14,sc=H/540;
 ctx.save();ctx.translate(gx,gy);ctx.scale(sc,sc);
 ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='#14102b';
 ctx.fillStyle='#2a2a38';rr(ctx,-60,-70,64,90,12);ctx.fill();ctx.stroke();
 ctx.fillStyle=P.d.gun||'#b8bec6';ctx.beginPath();ctx.moveTo(-44,-70);ctx.lineTo(-34,-190);ctx.lineTo(-14,-190);ctx.lineTo(-6,-70);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#14102b';ctx.fillRect(-32,-196,16,10);
 ctx.fillStyle=P.d.col;rr(ctx,-60,-40,64,40,10);ctx.fill();ctx.stroke();
 if(rec>.55){ctx.fillStyle='rgba(255,220,90,'+rec+')';ctx.beginPath();ctx.arc(-24,-200,18+rec*10,0,7);ctx.fill();}
 ctx.restore();
}
function mini(cam,yaw){
 const w=112,h=70,x=10,y=82,sx=w/COLS,sy=h/ROWS;
 ctx.save();ctx.globalAlpha=.78;ctx.fillStyle='#0a0624';rr(ctx,x-2,y-2,w+4,h+4,8);ctx.fill();ctx.globalAlpha=1;
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){
  const t=G.grid[r][c];
  if(t===0)continue;
  ctx.fillStyle=(t===1||t===4)?'#7a7aa8':t===3?'#3b8fe8':'#2f9a4a';
  ctx.fillRect(x+c*sx,y+r*sy,sx+.5,sy+.5);
 }
 if(G.gasR>0){ctx.strokeStyle='#8dff5a';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x+MW/2/TS*sx,y+MH/2/TS*sy,G.gasR/TS*sx,0,7);ctx.stroke();}
 for(const e of G.ents){
  if(e===cam||e.dead||!vis(e,P.team))continue;
  ctx.fillStyle=e.team===P.team?'#3fa9ff':'#ff4a4a';ctx.beginPath();ctx.arc(x+e.x/TS*sx,y+e.y/TS*sy,2.2,0,7);ctx.fill();
 }
 const px=x+cam.x/TS*sx,py=y+cam.y/TS*sy;
 ctx.fillStyle='#8aff56';ctx.beginPath();ctx.arc(px,py,3,0,7);ctx.fill();
 ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+Math.cos(yaw)*9,py+Math.sin(yaw)*9);ctx.stroke();
 ctx.restore();
}

/* ---------- RENDER ---------- */
const _r=render;
render=function(){
 if(!(G&&G.fps&&P&&G.grid&&(state==='play'||state==='over'||state==='pause')))return _r.apply(this,arguments);
 const now=performance.now(),dt=Math.min(.1,(now-lastT)/1000);lastT=now;
 G.fpsT=(G.fpsT||0)+dt;G.rec=Math.max(0,(G.rec||0)-dt*5);G.fh=Math.max(0,(G.fh||0)-dt);
 const cam=P.dead?(G.ents.find(e=>!e.dead&&e!==P)||P):P,yaw=cam===P?G.yaw:(cam.ang||0);
 RH=Math.max(120,Math.round(RW*H/W));
 if(off.height!==RH)off.height=RH;
 frame(cam,yaw);
 ctx.setTransform(dpr,0,0,dpr,0,0);
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(off,0,0,RW,RH,0,0,W,H);
 ctx.imageSmoothingEnabled=true;
 if(!P.dead){
  weapon();
  const a=assist(),cx=W/2,cy=H/2;
  ctx.strokeStyle=a.t?'#ff4a4a':'rgba(255,255,255,.9)';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.arc(cx,cy,9,0,7);ctx.moveTo(cx-17,cy);ctx.lineTo(cx-6,cy);ctx.moveTo(cx+6,cy);ctx.lineTo(cx+17,cy);ctx.moveTo(cx,cy-17);ctx.lineTo(cx,cy-6);ctx.moveTo(cx,cy+6);ctx.lineTo(cx,cy+17);ctx.stroke();
 }
 if(G.fh>0){ctx.fillStyle='rgba(255,0,0,'+(.38*G.fh/.3)+')';ctx.fillRect(0,0,W,H);}
 drawHUD();drawControls();
 rr(ctx,10,52,140,16,6);ctx.fillStyle='#14102b';ctx.fill();
 rr(ctx,12,54,Math.max(4,136*clamp(P.hp/P.max,0,1)),12,5);ctx.fillStyle=P.hp<P.max*.3?'#ff4a4a':'#4cff5c';ctx.fill();
 tx(ctx,Math.max(0,Math.ceil(P.hp))+'',81,61,12,'#fff');
 mini(cam,yaw);
 if(G.count<=0&&G.fpsT<9&&!P.dead){
  tx(ctx,'Joystick: ruch • przeciągnij po prawej: rozglądanie • ATAK: strzał',W/2,H*.76,13,'#fff');
 }
};

/* ---------- WEJŚCIE W MENU I USTAWIENIA ---------- */
const g=document.getElementById('mgrid');
function addCard(){
 if(!g||g.querySelector('.fpc'))return;
 const d=el('div','',null,g);d.className='mc fpc';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent='👁️';d.children[1].textContent='Showdown FPS';
 d.children[2].textContent='Showdown Solo z widoku z oczu postaci (pseudo-3D). Rozglądaj się palcem i strzelaj do rywali. Ostatni żywy wygrywa.';
 d.children[3].textContent='10 graczy • tylko z botami';
 d.onclick=start;
}
if(g){new MutationObserver(addCard).observe(g,{childList:true});addCard();}
else{
 const mb=el('button','','👁️ Showdown FPS',null);mb.className='btn blue small tl';
 document.getElementById('menu').appendChild(mb);mb.onclick=start;
}
const stb=document.getElementById('stb');
function sCard(){
 if(!stb||stb.querySelector('#fpscard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='fpscard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','👁️ SHOWDOWN FPS',c);
 const r=el('div','display:flex;align-items:center;gap:8px',null,c);
 el('span','font:700 min(3.8vh,15px) Arial,sans-serif;min-width:6em','Czułość',r);
 const i=el('input','flex:1;min-width:70px;accent-color:#ffd93b','',r);
 i.type='range';i.min=40;i.max=250;i.value=Math.round(SENS*100);
 const v=el('span','font:700 min(3.8vh,15px) Arial,sans-serif;min-width:3em;text-align:right','',r);
 const u=()=>{v.textContent=Math.round(i.value)+'%';};u();
 i.oninput=()=>{u();SENS=+i.value/100;try{localStorage.setItem(KS,String(SENS));}catch(e){}};
}
if(stb){new MutationObserver(sCard).observe(stb,{childList:true});sCard();}
})();
