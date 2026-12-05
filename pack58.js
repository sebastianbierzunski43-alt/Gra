(function(){
if(window.__p58)return;window.__p58=1;
const K='brawlSettings1';
const base=()=>({sz:1,ss:1,op:1,o:{a:[0,0],s:[0,0],j:[0,0]},fps:0,fps30:0,dmg:1,wake:1});
let ST=base();
try{
 const o=JSON.parse(localStorage.getItem(K)||'null');
 if(o&&typeof o==='object'){
  for(const k of['sz','ss','op','fps','fps30','dmg','wake'])if(typeof o[k]==='number')ST[k]=o[k];
  for(const k of['a','s','j'])if(o.o&&Array.isArray(o.o[k])&&o.o[k].length===2)ST.o[k]=[+o.o[k][0]||0,+o.o[k][1]||0];
 }
}catch(e){}
ST.sz=clamp(ST.sz,.6,1.5);ST.ss=clamp(ST.ss,.6,1.5);ST.op=clamp(ST.op,.3,1);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(ST));}catch(e){}};

/* ---------- UKŁAD PRZYCISKÓW ---------- */
function calc(){
 const R0=clamp(H*.16,38,70),safe=Math.max(24,W*.035);
 const R=clamp(R0*ST.sz,26,100),sr=clamp(R*.62*ST.ss,16,84);
 const a=[W-safe-R-6,H-R-14];
 return{R:R,sr:sr,d:{a:a,s:[a[0]-R*1.3,a[1]-R*1.3],j:[safe+R*1.25,H-R*1.45]}};
}
const rad=(k,c)=>k==='a'?c.R:k==='s'?c.sr+8:c.R*.95;
function pos(k,c){
 const d=c.d[k],o=ST.o[k]||[0,0],r=rad(k,c)+4;
 return[clamp(d[0]+o[0]*W,r,W-r),clamp(d[1]+o[1]*H,r,H-r)];
}
const _layout=layout;
layout=function(){
 _layout.apply(this,arguments);
 const c=calc(),a=pos('a',c),s=pos('s',c),j=pos('j',c);
 btn.ar=c.R;btn.ax=a[0];btn.ay=a[1];
 btn.sr=c.sr;btn.sx=s[0];btn.sy=s[1];
 btn.jx=j[0];btn.jy=j[1];
};

/* ---------- PRZEZROCZYSTOŚĆ PRZYCISKÓW ---------- */
const d0=Object.getOwnPropertyDescriptor(ctx,'globalAlpha')||Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'globalAlpha');
let mul2=1;
Object.defineProperty(ctx,'globalAlpha',{configurable:true,get(){return d0.get.call(this);},set(v){d0.set.call(this,v*mul2);}});
const _dc=drawControls;
drawControls=function(){
 mul2=ST.op;
 try{return _dc.apply(this,arguments);}finally{mul2=1;}
};

/* ---------- LICZNIK FPS, LIMIT 30 FPS, LICZBY OBRAŻEŃ ---------- */
let fc=0,ft=performance.now(),fv=0;
const _hud=drawHUD;
drawHUD=function(){
 _hud.apply(this,arguments);
 if(!ST.fps)return;
 fc++;const n=performance.now();
 if(n-ft>=500){fv=Math.round(fc*1000/(n-ft));fc=0;ft=n;}
 tx(ctx,fv+' FPS',34,H-10,11,fv>=50?'#8aff56':fv>=28?'#ffd93b':'#ff6a6a');
};
let lt2=0;
const _loop=loop;
loop=function(ts){
 if(ST.fps30&&ts-lt2<30){requestAnimationFrame(loop);return;}
 lt2=ts;_loop(ts);
};
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!ST.dmg&&G&&G.txt)G.txt.length=0;
};

/* ---------- NIE WYGASZAJ EKRANU ---------- */
let wl=null;
async function wake(){
 try{
  const want=ST.wake&&G&&(state==='play'||state==='over');
  if(want&&!wl&&navigator.wakeLock&&document.visibilityState==='visible'){
   wl=await navigator.wakeLock.request('screen');
   wl.addEventListener('release',()=>{wl=null;});
  }else if(!want&&wl){await wl.release();wl=null;}
 }catch(e){wl=null;}
}
setInterval(wake,2000);

/* ---------- POMOCNICZE ---------- */
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt)x.textContent=txt;if(par)par.appendChild(x);return x;};
const TX='font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b';
const SM='font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8';
const CARD='flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px';
function card(par,t){const c=el('div',CARD,'',par);el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b',t,c);return c;}
function bt(par,txt,cls,fn){const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,par);b.className='btn small '+cls;b.onclick=fn;return b;}
function slider(par,label,min,max,val,fmt,onc,w){
 const r=el('div','display:flex;align-items:center;gap:8px',null,par);
 el('span',TX+';min-width:'+(w?'4.5em':'8.5em'),label,r);
 const i=el('input','flex:1;min-width:70px;accent-color:#ffd93b','',r);
 i.type='range';i.min=min;i.max=max;i.value=val;
 const v=el('span',TX+';min-width:3em;text-align:right','',r);
 const u=()=>{v.textContent=fmt(+i.value);};u();
 i.oninput=()=>{u();onc(+i.value);};
 return i;
}
function tgl(par,txt,get,set){
 const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px','',par);
 const r=()=>{const v=get();b.textContent=txt+(v===null?': niedostępne':': '+(v?'WŁ':'WYŁ'));b.className='btn small '+(v?'green':'blue');b.style.opacity=v===null?.5:1;};
 b.onclick=()=>{set();setTimeout(r,80);};r();return b;
}
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:290;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* przyciski 2.5D, 3D i dźwięk z innych plików */
const mb=re=>[...document.querySelectorAll('#menu button')].find(b=>re.test(b.textContent));
const gst=re=>{const b=mb(re);return b?/WŁ/.test(b.textContent):null;};
const clk=re=>{const b=mb(re);if(b)b.click();};
function ensure(re,want){const b=mb(re);if(b&&/WŁ/.test(b.textContent)!==!!want)b.click();}
function setGfx(a,b){ensure(/2\.5D/,a);ensure(/3D/,b);setTimeout(build,120);}
const hideOld=()=>{[/2\.5D/,/3D/].forEach(re=>{const b=mb(re);if(b)b.style.setProperty('display','none','important');});};
hideOld();setInterval(hideOld,2000);
const fx=t=>[...document.body.children].find(x=>x.style&&x.style.position==='fixed'&&x.textContent===t);
const musB=()=>fx('🔊')||fx('🔇');

/* ---------- EKRAN USTAWIEŃ ---------- */
const sc=el('div','','',document.body);sc.id='sets';sc.className='screen glow';sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="stback">◀</button><div class="h2 ol">⚙️ USTAWIENIA</div></div><div id="stb" style="width:100%;max-width:940px;overflow:auto;max-height:84vh;display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start;justify-content:center"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
let from='menu';
function openSets(f){from=f;if(f==='menu')state='select';build();show('sets');}
function closeSets(){if(from==='pause'){state='pause';show('pause');}else{state='menu';show('menu');}}
document.getElementById('stback').onclick=closeSets;

function build(){
 const b=document.getElementById('stb');if(!b)return;b.innerHTML='';
 const c1=card(b,'PRZYCISKI');
 slider(c1,'Rozmiar',60,150,Math.round(ST.sz*100),v=>v+'%',v=>{ST.sz=v/100;save();layout();});
 slider(c1,'Super',60,150,Math.round(ST.ss*100),v=>v+'%',v=>{ST.ss=v/100;save();layout();});
 slider(c1,'Przezroczystość',30,100,Math.round(ST.op*100),v=>v+'%',v=>{ST.op=v/100;save();});
 bt(c1,'✋ PRZESUŃ PRZYCISKI','green',openEd);
 bt(c1,'↺ RESET UKŁADU','red',()=>{ST.sz=ST.ss=ST.op=1;ST.o={a:[0,0],s:[0,0],j:[0,0]};save();layout();build();});
 el('div',SM,'Gadżet i emotki podążają za przyciskami ataku i supera.',c1);
 const c2=card(b,'GRAFIKA');
 const q=el('div','display:flex;gap:6px;flex-wrap:wrap',null,c2);
 bt(q,'NISKA','blue',()=>setGfx(0,0));bt(q,'ŚREDNIA','blue',()=>setGfx(1,0));bt(q,'WYSOKA','blue',()=>setGfx(1,1));
 tgl(c2,'🧊 2.5D',()=>gst(/2\.5D/),()=>clk(/2\.5D/));
 tgl(c2,'🧍 Postacie 3D',()=>gst(/3D/),()=>clk(/3D/));
 tgl(c2,'💥 Liczby obrażeń',()=>!!ST.dmg,()=>{ST.dmg=ST.dmg?0:1;save();});
 el('div',SM,'Gdy gra zwalnia na starszym telefonie, wybierz NISKA albo włącz limit 30 FPS.',c2);
 const c3=card(b,'WYDAJNOŚĆ I EKRAN');
 tgl(c3,'📊 Licznik FPS',()=>!!ST.fps,()=>{ST.fps=ST.fps?0:1;save();});
 tgl(c3,'🔋 Limit 30 FPS',()=>!!ST.fps30,()=>{ST.fps30=ST.fps30?0:1;save();});
 tgl(c3,'☀️ Nie wygaszaj ekranu w meczu',()=>!!ST.wake,()=>{ST.wake=ST.wake?0:1;save();});
 const c4=card(b,'DŹWIĘK');
 tgl(c4,'🔊 Muzyka',()=>{const m=musB();return m?m.textContent==='🔊':null;},()=>{const m=musB();if(m)m.click();});
 bt(c4,'🎵 ZMIEŃ UTWÓR','blue',()=>{const m=fx('🎵');if(m)m.click();else toast('Brak przełącznika utworów');});
}

/* ---------- EKRAN PRZESUWANIA ---------- */
const ed=el('div','padding:0;background:rgba(20,10,60,.82);justify-content:flex-start;align-items:stretch','',document.body);
ed.id='setpos';ed.className='screen';
const cvE=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none','',ed);
const panel=el('div','position:absolute;top:6px;left:50%;transform:translateX(-50%);display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center;background:rgba(0,0,0,.55);border:3px solid #14102b;border-radius:12px;padding:6px 10px;z-index:2;max-width:96vw','',ed);
const ec=cvE.getContext('2d');
let dpr2=1,dragK=null,gx=0,gy=0;
function sizeE(){dpr2=Math.min(window.devicePixelRatio||1,2);cvE.width=innerWidth*dpr2;cvE.height=innerHeight*dpr2;}
function drawE(){
 const c=calc(),g=ec;
 g.setTransform(dpr2,0,0,dpr2,0,0);g.clearRect(0,0,W,H);
 g.textAlign='center';g.textBaseline='middle';
 g.font='900 14px "Arial Black",Impact,sans-serif';g.fillStyle='rgba(255,255,255,.55)';
 g.fillText('Przeciągnij przyciski w wybrane miejsce',W/2,H*.5);
 const a=pos('a',c),s=pos('s',c),j=pos('j',c);
 const circ=(p,r)=>{g.beginPath();g.arc(p[0],p[1],r,0,7);};
 const lab=(p,r,t)=>{g.font='900 11px "Arial Black",Impact,sans-serif';g.lineWidth=3;g.strokeStyle='#14102b';g.strokeText(t,p[0],p[1]+r+12);g.fillStyle='#fff';g.fillText(t,p[0],p[1]+r+12);};
 g.lineWidth=4;g.strokeStyle='#14102b';
 g.globalAlpha=ST.op;
 g.fillStyle='rgba(255,255,255,.3)';circ(j,c.R*.95);g.fill();g.stroke();
 g.fillStyle='rgba(255,255,255,.85)';circ(j,c.R*.42);g.fill();g.stroke();
 g.fillStyle='#ff3b3b';circ(a,c.R);g.fill();g.stroke();
 g.strokeStyle='rgba(255,255,255,.85)';circ(a,c.R*.38);g.stroke();
 g.fillStyle='#ffd93b';circ(s,c.sr);g.fill();g.strokeStyle='#14102b';g.stroke();
 g.font=Math.round(c.sr*.9)+'px sans-serif';g.fillStyle='#fff';g.fillText('★',s[0],s[1]+1);
 g.globalAlpha=1;
 lab(j,c.R*.95,'JOYSTICK');lab(a,c.R,'ATAK');lab(s,c.sr,'SUPER');
 if(dragK){const p=dragK==='a'?a:dragK==='s'?s:j;g.strokeStyle='#ffd93b';g.lineWidth=4;circ(p,rad(dragK,c)+5);g.stroke();}
}
function hit(x,y){
 const c=calc();let best=null,bd=1e9;
 for(const k of['a','s','j']){const p=pos(k,c),d=Math.hypot(x-p[0],y-p[1]);if(d<rad(k,c)*1.15&&d<bd){bd=d;best=k;}}
 return best;
}
cvE.addEventListener('pointerdown',e=>{
 e.preventDefault();
 const k=hit(e.clientX,e.clientY);if(!k)return;
 try{cvE.setPointerCapture(e.pointerId);}catch(x){}
 const p=pos(k,calc());dragK=k;gx=e.clientX-p[0];gy=e.clientY-p[1];drawE();
});
cvE.addEventListener('pointermove',e=>{
 if(!dragK)return;e.preventDefault();
 const c=calc(),d=c.d[dragK];
 ST.o[dragK]=[clamp((e.clientX-gx-d[0])/W,-1,1),clamp((e.clientY-gy-d[1])/H,-1,1)];
 layout();drawE();
});
const endE=()=>{if(dragK){dragK=null;save();drawE();}};
cvE.addEventListener('pointerup',endE);cvE.addEventListener('pointercancel',endE);
function openEd(){
 panel.innerHTML='';
 slider(panel,'Przyciski',60,150,Math.round(ST.sz*100),v=>v+'%',v=>{ST.sz=v/100;save();layout();drawE();},1);
 slider(panel,'Super',60,150,Math.round(ST.ss*100),v=>v+'%',v=>{ST.ss=v/100;save();layout();drawE();},1);
 slider(panel,'Przezr.',30,100,Math.round(ST.op*100),v=>v+'%',v=>{ST.op=v/100;save();drawE();},1);
 bt(panel,'↺ RESET','red',()=>{ST.o={a:[0,0],s:[0,0],j:[0,0]};ST.sz=ST.ss=ST.op=1;save();layout();openEd();});
 bt(panel,'GOTOWE','green',()=>{show('sets');build();});
 show('setpos');sizeE();drawE();
}
addEventListener('resize',()=>{if(ed.classList.contains('on')){sizeE();drawE();}});

/* ---------- WEJŚCIA ---------- */
const gear=el('div','position:fixed;top:6px;right:100px;z-index:60;font-size:22px;width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;cursor:pointer','⚙️',document.body);
gear.addEventListener('pointerdown',e=>e.stopPropagation());
gear.onclick=e=>{e.stopPropagation();openSets('menu');};
setInterval(()=>{gear.style.display=document.getElementById('menu').classList.contains('on')?'flex':'none';},300);
const row=document.querySelector('#pause .row');
if(row){
 row.style.flexWrap='wrap';row.style.justifyContent='center';
 const b=el('button','','⚙️ USTAWIENIA',row);b.className='btn blue';b.style.fontSize='min(5vh,20px)';
 b.onclick=()=>openSets('pause');
}
layout();
})();
