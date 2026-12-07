(function(){
if(window.__p63)return;window.__p63=1;
const K='brawlReal1',MAXP=512;
let R={on:0,world:1,chars:1,post:1,i:.8};
try{
 const o=JSON.parse(localStorage.getItem(K)||'null');
 if(o&&typeof o==='object'){
  for(const k of['on','world','chars','post'])if(o[k]===0||o[k]===1)R[k]=o[k];
  if(typeof o.i==='number')R.i=clamp(o.i,.3,1);
 }
}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(R));}catch(e){}};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};

/* ---------- TEKSTURY ---------- */
const TEX=mk(256,256);
(function(){
 const g=TEX.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,256);
 for(let i=0;i<260;i++){
  const x=Math.random()*256,y=Math.random()*256,r=6+Math.random()*26;
  g.fillStyle='rgba(120,120,120,'+(.05+Math.random()*.1)+')';
  for(const dx of[0,-256])for(const dy of[0,-256]){g.beginPath();g.arc(x+dx,y+dy,r,0,7);g.fill();}
 }
 for(let i=0;i<2600;i++){g.fillStyle='rgba(0,0,0,'+(.06+Math.random()*.16)+')';const s=1+Math.random()*2.5;g.fillRect(Math.random()*256,Math.random()*256,s,s);}
 for(let i=0;i<900;i++){g.fillStyle='rgba(255,255,255,.5)';g.fillRect(Math.random()*256,Math.random()*256,1.5,1.5);}
})();
const GR=mk(128,128);
(function(){
 const g=GR.getContext('2d'),im=g.createImageData(128,128);
 for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255;}
 g.putImageData(im,0,0);
})();
let pat=null,gp=null;

/* ---------- ŚWIAT: tekstura i cienie przy ścianach ---------- */
const _dt=drawTiles;
drawTiles=function(cx,cy,vw,vh){
 _dt.apply(this,arguments);
 if(!R.on||!R.world||!G||!G.grid)return;
 if(!pat)pat=ctx.createPattern(TEX,'repeat');
 const I=R.i;
 ctx.save();
 ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.55*I;ctx.fillStyle=pat;
 ctx.fillRect(-100,-100,MW+200,MH+200);
 ctx.restore();
 ctx.save();
 const g=G.grid,D=[[0,-1],[0,1],[-1,0],[1,0]];
 for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++){
  if(isSolid(g[y][x]))continue;
  const px=x*TS,py=y*TS;
  for(let d=0;d<4;d++){
   if(!isSolid(g[y+D[d][1]][x+D[d][0]]))continue;
   for(let k=0;k<2;k++){
    const w=k?7:14;
    ctx.fillStyle='rgba(10,5,40,'+((k?.13:.1)*I)+')';
    if(d===0)ctx.fillRect(px,py,TS,w);
    else if(d===1)ctx.fillRect(px,py+TS-w,TS,w);
    else if(d===2)ctx.fillRect(px,py,w,TS);
    else ctx.fillRect(px+TS-w,py,w,TS);
   }
  }
 }
 ctx.restore();
};

/* ---------- EFEKTY FILMOWE ---------- */
const sm=mk(8,8);
const _hud=drawHUD;
drawHUD=function(){
 if(R.on&&R.post&&G&&P&&(state==='play'||state==='over'||state==='pause'))post();
 return _hud.apply(this,arguments);
};
function post(){
 const I=R.i;
 const bw=Math.max(8,W>>3),bh=Math.max(8,H>>3);
 if(sm.width!==bw||sm.height!==bh){sm.width=bw;sm.height=bh;}
 const sg=sm.getContext('2d');
 sg.globalCompositeOperation='copy';sg.drawImage(cv,0,0,cv.width,cv.height,0,0,bw,bh);sg.globalCompositeOperation='source-over';
 ctx.save();
 ctx.globalCompositeOperation='screen';ctx.globalAlpha=.24*I;ctx.drawImage(sm,0,0,bw,bh,0,0,W,H);
 ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=.55*I;
 const g=ctx.createLinearGradient(0,0,W,H);
 g.addColorStop(0,'rgb(255,214,150)');g.addColorStop(.55,'rgb(128,128,150)');g.addColorStop(1,'rgb(60,80,170)');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(!gp)gp=ctx.createPattern(GR,'repeat');
 ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.14*I;
 const ox=Math.random()*128|0,oy=Math.random()*128|0;
 ctx.translate(ox,oy);ctx.fillStyle=gp;ctx.fillRect(-ox,-oy,W+128,H+128);
 ctx.restore();
}

/* ---------- POSTACIE ---------- */
const A=mk(MAXP,MAXP),T=mk(MAXP,MAXP),ac=A.getContext('2d'),tc=T.getContext('2d');
const prev=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 if(!R.on||!R.chars)return prev.apply(this,arguments);
 let sc=1;
 try{const m=c.getTransform();sc=Math.hypot(m.a,m.b)||1;}catch(e){}
 const s=(o&&o.s)||1,r=d.r*s,half=r*2.8+12;
 let size=Math.ceil(half*2*sc);
 if(size>MAXP){sc=sc*MAXP/size;size=MAXP;}
 ac.setTransform(1,0,0,1,0,0);ac.globalCompositeOperation='source-over';ac.globalAlpha=1;ac.clearRect(0,0,MAXP,MAXP);
 ac.setTransform(sc,0,0,sc,0,0);
 prev.call(this,ac,half,half,d,ang,o);
 ac.setTransform(1,0,0,1,0,0);
 const hp=half*sc,rp=r*sc,I=R.i,off=Math.max(2,rp*.1);
 tc.setTransform(1,0,0,1,0,0);tc.globalCompositeOperation='source-over';tc.clearRect(0,0,MAXP,MAXP);
 tc.drawImage(A,0,0,size,size,0,0,size,size);
 tc.globalCompositeOperation='destination-out';tc.drawImage(A,0,0,size,size,off,off*1.2,size,size);
 tc.globalCompositeOperation='source-in';tc.fillStyle='rgb(215,238,255)';tc.fillRect(0,0,size,size);
 ac.globalCompositeOperation='source-atop';
 ac.globalAlpha=.65*I;ac.drawImage(T,0,0,size,size,0,0,size,size);ac.globalAlpha=1;
 let g=ac.createRadialGradient(hp-rp*.5,hp-rp*1.15,rp*.05,hp-rp*.5,hp-rp*1.15,rp*.7);
 g.addColorStop(0,'rgba(255,255,255,'+(.5*I)+')');g.addColorStop(1,'rgba(255,255,255,0)');
 ac.fillStyle=g;ac.fillRect(0,0,size,size);
 g=ac.createLinearGradient(0,hp+rp*.2,0,hp+rp*1.3);
 g.addColorStop(0,'rgba(255,170,90,0)');g.addColorStop(1,'rgba(255,170,90,'+(.28*I)+')');
 ac.fillStyle=g;ac.fillRect(0,0,size,size);
 g=ac.createLinearGradient(hp-rp,hp-rp,hp+rp,hp+rp);
 g.addColorStop(0,'rgba(15,5,50,0)');g.addColorStop(1,'rgba(15,5,50,'+(.34*I)+')');
 ac.fillStyle=g;ac.fillRect(0,0,size,size);
 ac.globalCompositeOperation='source-over';
 const w=size/sc,a0=c.globalAlpha;
 c.save();
 c.globalAlpha=a0*.55*I;c.fillStyle='rgba(8,4,30,.5)';
 c.beginPath();c.ellipse(x,y+r*1.02,r*1.1,r*.42,0,0,7);c.fill();
 c.globalAlpha=a0;
 c.drawImage(A,0,0,size,size,x-half,y-half,w,w);
 c.restore();
};

/* ---------- USTAWIENIA ---------- */
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt)x.textContent=txt;if(par)par.appendChild(x);return x;};
const TX='font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b';
const SM='font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8';
const mb=re=>[...document.querySelectorAll('#menu button')].find(b=>re.test(b.textContent));
function ensure(re,want){const b=mb(re);if(b&&/WŁ/.test(b.textContent)!==!!want)b.click();}
const stb=document.getElementById('stb');
function bt(par,txt,cls,fn){
 const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,par);
 b.className='btn small '+cls;b.onclick=fn;return b;
}
function build(par,rebuild){
 const old=document.getElementById('realcard');if(old)old.remove();
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',par);
 c.id='realcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','📷 REALISTYCZNA GRAFIKA',c);
 bt(c,'📷 PRESET REALISTYCZNY','green',()=>{
  R.on=1;R.world=1;R.chars=1;R.post=1;save();
  ensure(/2\.5D/,1);ensure(/3D/,1);setTimeout(rebuild,150);
 });
 const tg=(txt,key)=>bt(c,txt+': '+(R[key]?'WŁ':'WYŁ'),R[key]?'green':'blue',()=>{R[key]=R[key]?0:1;save();rebuild();});
 tg('📷 Realistyczna grafika','on');
 tg('🌍 Oświetlenie i tekstury świata','world');
 tg('🧍 Realistyczne postacie','chars');
 tg('✨ Bloom, kolory i ziarno','post');
 const r=el('div','display:flex;align-items:center;gap:8px',null,c);
 el('span',TX+';min-width:5em','Siła',r);
 const i=el('input','flex:1;min-width:70px;accent-color:#ffd93b','',r);
 i.type='range';i.min=30;i.max=100;i.value=Math.round(R.i*100);
 const v=el('span',TX+';min-width:3em;text-align:right','',r);
 const u=()=>{v.textContent=Math.round(i.value)+'%';};u();
 i.oninput=()=>{u();R.i=+i.value/100;save();};
 el('div',SM,'To mocny efekt. Gdy gra zwalnia, wyłącz bloom i ziarno albo realistyczne postacie.',c);
 return c;
}
if(stb){
 const add=()=>{if(!stb.querySelector('#realcard'))build(stb,()=>build(stb,add));};
 new MutationObserver(add).observe(stb,{childList:true});add();
}else{
 const b=el('button','','',document.getElementById('menu'));b.className='btn blue small tl';
 const lab=()=>{b.textContent='📷 REALISTYCZNA: '+(R.on?'WŁ':'WYŁ');};lab();
 b.onclick=()=>{R.on=R.on?0:1;save();lab();};
}
try{buildSelect();}catch(e){}
})();
