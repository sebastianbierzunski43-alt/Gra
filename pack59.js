(function(){
if(window.__p59)return;window.__p59=1;
const K='brawlView1';
const MODES=[
['center','Środek','Postać stoi w środku ekranu.'],
['behind','Za postacią','Kamera wyprzedza postać: widzisz więcej przed sobą.'],
['front','Przed postacią','Kamera jest z przodu: widzisz więcej za sobą.'],
['low','Postać na dole','Widzisz więcej mapy w górę.'],
['high','Postać u góry','Widzisz więcej mapy w dół.']
];
let V={m:'center',z:1,peek:1,shake:1};
try{
 const o=JSON.parse(localStorage.getItem(K)||'null');
 if(o&&typeof o==='object'){
  if(MODES.some(x=>x[0]===o.m))V.m=o.m;
  if(typeof o.z==='number')V.z=clamp(o.z,.7,1.3);
  V.peek=o.peek===0?0:1;V.shake=o.shake===0?0:1;
 }
}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(V));}catch(e){}};
const cam={hook:false,sc:false,tr:false,dx:0,dy:0,z:1,ox:0,oy:0,sh:0,g:null,applied:false,t:performance.now()};

/* ---------- PRZECHWYCENIE KAMERY ---------- */
const pS=CanvasRenderingContext2D.prototype.scale,pT=CanvasRenderingContext2D.prototype.translate;
ctx.scale=function(x,y){
 if(cam.hook&&!cam.sc){cam.sc=true;x*=cam.z;y*=cam.z;}
 return pS.call(this,x,y);
};
ctx.translate=function(x,y){
 if(cam.hook&&!cam.tr&&cam.sc){
  cam.tr=true;
  const cx=-x,cy=-y,vw=W/S,vh=CAM_H,z=cam.z,vwz=vw/z,vhz=vh/z;
  let l=cx+vw/2+cam.ox-vwz/2,t=cy+vh/2+cam.oy-vhz/2;
  if(cam.sh>.3){l+=(Math.random()-.5)*cam.sh*2;t+=(Math.random()-.5)*cam.sh*2;}
  const m=60;
  l=vwz>=MW+2*m?(MW-vwz)/2:clamp(l,-m,MW-vwz+m);
  t=vhz>=MH+2*m?(MH-vhz)/2:clamp(t,-m,MH-vhz+m);
  cam.dx=l-cx;cam.dy=t-cy;
  return pT.call(this,-l,-t);
 }
 return pT.call(this,x,y);
};

/* ---------- RENDER ---------- */
const _r=render;
render=function(){
 if(cam.applied&&G&&G===cam.g){G.cx-=cam.dx;G.cy-=cam.dy;}
 cam.applied=false;
 const now=performance.now(),dt=Math.min(.1,(now-cam.t)/1000);cam.t=now;
 let tx=0,ty=0;
 const vw=W/(H/CAM_H),vh=CAM_H;
 if(G&&P&&!P.dead&&!G.over){
  const a=P.ang||0,c=Math.cos(a),s=Math.sin(a);
  if(V.m==='behind'){tx=c*vw*.2;ty=s*vh*.25;}
  else if(V.m==='front'){tx=-c*vw*.2;ty=-s*vh*.25;}
  else if(V.m==='low')ty=-vh*.22;
  else if(V.m==='high')ty=vh*.22;
  if(V.peek&&aim.on&&aim.drag&&state==='play'){
   const L=Math.min(150,(aim.dist||0)*.35);
   tx+=Math.cos(aim.ang)*L;ty+=Math.sin(aim.ang)*L;
  }
 }
 const k=Math.min(1,dt*4);
 cam.ox+=(tx-cam.ox)*k;cam.oy+=(ty-cam.oy)*k;
 cam.z=V.z;cam.sh*=Math.pow(.02,dt);
 cam.sc=false;cam.tr=false;cam.hook=!!G&&!!P;
 try{_r.apply(this,arguments);}finally{cam.hook=false;}
 if(cam.tr&&G){cam.g=G;G.cx+=cam.dx;G.cy+=cam.dy;S*=cam.z;cam.applied=true;}
};
const _dt=drawTiles;
drawTiles=function(cx,cy,vw,vh){
 if(cam.hook&&cam.tr)return _dt.call(this,cx+cam.dx,cy+cam.dy,vw/cam.z,vh/cam.z);
 return _dt.apply(this,arguments);
};
const _db=drawBushes;
drawBushes=function(cx,cy,vw,vh){
 if(cam.hook&&cam.tr)return _db.call(this,cx+cam.dx,cy+cam.dy,vw/cam.z,vh/cam.z);
 return _db.apply(this,arguments);
};
const _dc=drawControls;
drawControls=function(){
 if(cam.hook&&cam.tr&&G){
  const sx=G.cx,sy=G.cy,ss=S;
  G.cx+=cam.dx;G.cy+=cam.dy;S*=cam.z;
  try{return _dc.apply(this,arguments);}finally{G.cx=sx;G.cy=sy;S=ss;}
 }
 return _dc.apply(this,arguments);
};
const _h=hurt;
hurt=function(e,dmg){
 const r=_h.apply(this,arguments);
 if(V.shake&&G&&e===P&&dmg>0)cam.sh=Math.min(12,Math.max(cam.sh,dmg/120));
 return r;
};

/* ---------- KARTA W USTAWIENIACH ---------- */
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt)x.textContent=txt;if(par)par.appendChild(x);return x;};
const TX='font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b';
const SM='font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8';
const CARD='flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px';
function bt(par,txt,cls,fn){
 const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,par);
 b.className='btn small '+cls;b.onclick=fn;return b;
}
function buildCard(par,rebuild){
 const old=document.getElementById('vwcard');if(old)old.remove();
 const c=el('div',CARD,'',par);c.id='vwcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','👁 WIDOK GRACZA',c);
 const row=el('div','display:flex;gap:6px;flex-wrap:wrap',null,c);
 MODES.forEach(m=>{
  const b=bt(row,m[1],'blue',()=>{V.m=m[0];save();rebuild();});
  if(V.m===m[0])b.style.outline='3px solid #ffd93b';
 });
 const cur=MODES.find(x=>x[0]===V.m);
 el('div',SM,cur?cur[2]:'',c);
 const r=el('div','display:flex;align-items:center;gap:8px',null,c);
 el('span',TX+';min-width:4.5em','Zoom',r);
 const i=el('input','flex:1;min-width:70px;accent-color:#ffd93b','',r);
 i.type='range';i.min=70;i.max=130;i.value=Math.round(V.z*100);
 const v=el('span',TX+';min-width:3em;text-align:right','',r);
 const u=()=>{v.textContent=Math.round(i.value)+'%';};u();
 i.oninput=()=>{u();V.z=+i.value/100;save();};
 const tg=(txt,key)=>{
  const b=bt(c,txt+': '+(V[key]?'WŁ':'WYŁ'),V[key]?'green':'blue',()=>{V[key]=V[key]?0:1;save();rebuild();});
  return b;
 };
 tg('🎯 Podgląd celowania','peek');
 tg('💥 Wstrząsy kamery','shake');
 bt(c,'↺ RESET WIDOKU','red',()=>{V={m:'center',z:1,peek:1,shake:1};save();rebuild();});
 return c;
}
const stb=document.getElementById('stb');
if(stb){
 const add=()=>{if(!stb.querySelector('#vwcard'))buildCard(stb,()=>buildCard(stb,add));};
 new MutationObserver(add).observe(stb,{childList:true});add();
}else{
 const sc=el('div','','',document.body);sc.id='view';sc.className='screen glow';sc.style.justifyContent='flex-start';
 sc.innerHTML='<div class="bar"><button class="btn red small" id="vwback">◀</button><div class="h2 ol">👁 WIDOK</div></div><div id="vwb" style="width:100%;max-width:560px;overflow:auto;max-height:84vh"></div>';
 const body=sc.querySelector('#vwb');
 const rb=()=>{body.innerHTML='';buildCard(body,rb);};
 document.getElementById('vwback').onclick=()=>{state='menu';show('menu');};
 const mb=el('button','','👁 WIDOK',document.getElementById('menu'));mb.className='btn blue small tl';
 mb.onclick=()=>{state='select';rb();show('view');};
}
})();
