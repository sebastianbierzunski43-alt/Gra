(function(){
if(window.__p71)return;window.__p71=1;
const KG='brawlGuitar1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let SV=Object.assign({style:0,stars:{}},jget(KG,{}));
SV.stars=SV.stars||{};SV.style=Math.max(0,Math.min(14,SV.style|0));
const save=()=>{try{localStorage.setItem(KG,JSON.stringify(SV));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const OPEN=[35,40,45,50,55,59,64];
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const STY=['Normalny','Elektryczna','Klasyczna','Harfa','8-bit'];
const SC=['#ff6a6a','#ffa31a','#ffd93b','#8aff56','#19e6c1','#5aa9ff','#c56bff'];
const P=s=>s.split(' ').map(x=>{const a=x.split(':');return[+a[0],+a[1]];});
/* nuty jako numery MIDI: "numer:długość w ćwierćnutach". Wszystkie melodie to domena publiczna lub tradycyjne. */
const MEL=[
{id:'ode',n:'Oda do radości',a:'Beethoven',bpm:104,s:P('64:1 64:1 65:1 67:1 67:1 65:1 64:1 62:1 60:1 60:1 62:1 64:1 64:1.5 62:.5 62:2 64:1 64:1 65:1 67:1 67:1 65:1 64:1 62:1 60:1 60:1 62:1 64:1 62:1.5 60:.5 60:2')},
{id:'elise',n:'Dla Elizy (początek)',a:'Beethoven',bpm:132,s:P('76:.5 75:.5 76:.5 75:.5 76:.5 71:.5 74:.5 72:.5 69:1.5 60:.5 64:.5 69:.5 71:1.5 64:.5 68:.5 71:.5 72:1.5 64:.5 76:.5 75:.5 76:.5 75:.5 76:.5 71:.5 74:.5 72:.5 69:1.5')},
{id:'twinkle',n:'Twinkle Twinkle Little Star',a:'melodia ludowa',bpm:108,s:P('60:1 60:1 67:1 67:1 69:1 69:1 67:2 65:1 65:1 64:1 64:1 62:1 62:1 60:2 67:1 67:1 65:1 65:1 64:1 64:1 62:2 67:1 67:1 65:1 65:1 64:1 64:1 62:2 60:1 60:1 67:1 67:1 69:1 69:1 67:2 65:1 65:1 64:1 64:1 62:1 62:1 60:2')},
{id:'frere',n:'Frère Jacques',a:'melodia ludowa',bpm:112,s:P('60:1 62:1 64:1 60:1 60:1 62:1 64:1 60:1 64:1 65:1 67:2 64:1 65:1 67:2 67:.5 69:.5 67:.5 65:.5 64:1 60:1 67:.5 69:.5 67:.5 65:.5 64:1 60:1 60:1 55:1 60:2 60:1 55:1 60:2')},
{id:'mary',n:'Mary Had a Little Lamb',a:'melodia ludowa',bpm:112,s:P('64:1 62:1 60:1 62:1 64:1 64:1 64:2 62:1 62:1 62:2 64:1 67:1 67:2 64:1 62:1 60:1 62:1 64:1 64:1 64:1 64:1 62:1 62:1 64:1 62:1 60:4')},
{id:'bday',n:'Happy Birthday (melodia)',a:'melodia ludowa',bpm:100,s:P('62:.75 62:.25 64:1 62:1 67:1 66:2 62:.75 62:.25 64:1 62:1 69:1 67:2 62:.75 62:.25 74:1 71:1 67:1 66:1 64:2 72:.75 72:.25 71:1 67:1 69:1 67:2')},
{id:'fifth',n:'V Symfonia (motyw)',a:'Beethoven',bpm:110,s:P('67:.5 67:.5 67:.5 63:3 65:.5 65:.5 65:.5 62:3')}
];
const pos=m=>{for(let s=6;s>=0;s--)if(OPEN[s]<=m&&m-OPEN[s]<=12)return{s:s,f:m-OPEN[s]};return{s:0,f:0};};
const mtof=m=>440*Math.pow(2,(m-69)/12);

/* ---------- DŹWIĘK ---------- */
let gm=null,curve=null;const ksC=new Map();
function out(){if(!AC)return null;if(!gm){gm=AC.createGain();gm.gain.value=.55;gm.connect(AC.destination);}return gm;}
function ks(m,damp,dur){
 const key=damp+'|'+m;let b=ksC.get(key);if(b)return b;
 if(ksC.size>40)ksC.clear();
 const sr=AC.sampleRate,N=Math.max(2,Math.round(sr/mtof(m))),L=Math.floor(sr*dur);
 b=AC.createBuffer(1,L,sr);const d=b.getChannelData(0);
 for(let i=0;i<N;i++)d[i]=Math.random()*2-1;
 for(let i=N;i<L;i++)d[i]=damp*.5*(d[i-N]+(i-N-1>=0?d[i-N-1]:d[i-N]));
 const fade=Math.floor(sr*.15);for(let i=0;i<fade;i++)d[L-1-i]*=i/fade;
 ksC.set(key,b);return b;
}
function dist(){
 if(curve)return curve;curve=new Float32Array(256);
 for(let i=0;i<256;i++){const x=i/128-1;curve[i]=Math.tanh(x*9);}
 return curve;
}
function pluck(m){
 if(!AC)return;
 try{
  if(AC.state==='suspended')AC.resume();
  const o=out(),t=AC.currentTime,st=SV.style,f=mtof(m);
    if(st>4){if(window.__GUI_X)window.__GUI_X(AC,o,t,m,f,st);return;}
  if(st===0||st===2){
   const s=AC.createBufferSource();s.buffer=ks(m,st===0?.996:.99,1.8);
   const g=AC.createGain();g.gain.value=st===0?1:.9;
   if(st===2){const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;s.connect(lp);lp.connect(g);}else s.connect(g);
   g.connect(o);s.start(t);
  }else if(st===1){
   const a=AC.createOscillator(),b=AC.createOscillator(),ws=AC.createWaveShaper(),lp=AC.createBiquadFilter(),g=AC.createGain();
   a.type='sawtooth';b.type='square';a.frequency.value=f;b.frequency.value=f*1.006;
   ws.curve=dist();lp.type='lowpass';lp.frequency.value=2600;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.26,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
   a.connect(ws);b.connect(ws);ws.connect(lp);lp.connect(g);g.connect(o);
   a.start(t);b.start(t);a.stop(t+1.7);b.stop(t+1.7);
  }else if(st===3){
   [1,2,3,4].forEach(h=>{
    const os=AC.createOscillator(),g=AC.createGain();os.type='sine';os.frequency.value=f*h;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.34/h,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+2.2/Math.sqrt(h));
    os.connect(g);g.connect(o);os.start(t);os.stop(t+2.3);
   });
  }else{
   const os=AC.createOscillator(),g=AC.createGain();os.type='square';os.frequency.value=f;
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.55);
   os.connect(g);g.connect(o);os.start(t);os.stop(t+.6);
  }
 }catch(e){}
}

/* ---------- EKRAN ---------- */
const ov=el('div','position:fixed;inset:0;z-index:430;background:#1a0f08;display:none;flex-direction:column;touch-action:none;-webkit-user-select:none;user-select:none','',document.body);
const bar=el('div','display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:5px 8px;background:rgba(0,0,0,.6);flex:none;z-index:3','',ov);
const cw=el('div','position:relative;flex:1;min-height:0','',ov);
const cv=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none','',cw);
const c=cv.getContext('2d');
function mb(txt,cls,fn){const b=el('button','font-size:min(3.8vh,13px);padding:.2em .6em;border-bottom-width:4px',txt,bar);b.className='btn small '+cls;b.onclick=fn;b.addEventListener('pointerdown',e=>e.stopPropagation());return b;}
const bX=mb('✕ WYJDŹ','red',()=>close());
const bF=mb('🎸 SWOBODNA','blue',()=>startFree());
const bL=mb('📚 BIBLIOTEKA','blue',()=>openLib());
const bS=mb('','blue',()=>{SV.style=(SV.style+1)%STY.length;save();lab();pluck(64);});
const bP=mb('▶ POSŁUCHAJ','green',()=>toggleListen());
const bR=mb('↺ OD NOWA','blue',()=>{if(L)startMel(L.mel);});
function lab(){bS.textContent='🎛 '+STY[SV.style];}
lab();

/* stan */
let L=null,lis=null,raf=0,lt=0,T=0,gw=800,gh=400,top=40,sp=50,x0=70,fw=60;
const vib=[0,0,0,0,0,0,0],rip=[];
function geom(){gw=cv.clientWidth;gh=cv.clientHeight;top=gh*.11;sp=(gh-2*top)/6;x0=Math.min(76,gw*.1);fw=(gw-x0-10)/12;}
const rowY=r=>top+r*sp;
const cellX=f=>f===0?x0-20:x0+(f-.5)*fw;
const fretAt=x=>x<x0?0:Math.min(12,Math.floor((x-x0)/fw)+1);

function vis(){const lib=!!L;bP.style.display=bR.style.display=lib?'':'none';}
function stopListen(){if(lis){clearTimeout(lis.to);lis=null;}if(L)L.listening=false;bP.textContent='▶ POSŁUCHAJ';}
function startFree(){stopListen();L=null;hideAll();vis();}
function startMel(m){stopListen();L={mel:m,i:0,ok:0,bad:0,streak:0,score:0,done:false,listening:false};hideAll();vis();}
function toggleListen(){
 if(!L)return;
 if(lis){stopListen();return;}
 L.i=0;L.ok=0;L.bad=0;L.streak=0;L.score=0;L.done=false;dn.style.display='none';
 lis={i:0,cur:-1,to:0};L.listening=true;bP.textContent='■ STOP';step();
}
function step(){
 if(!lis||!L)return;
 const n=L.mel.s[lis.i];
 if(!n){stopListen();return;}
 const p=pos(n[0]);lis.cur=lis.i;
 play(p.s,p.f,true);
 lis.to=setTimeout(()=>{if(lis){lis.i++;step();}},n[1]*60000/L.mel.bpm);
}

/* granie */
function play(s,f,silent){
 const m=OPEN[s]+f,r=6-s;
 pluck(m);vib[r]=Math.min(9,(vib[r]||0)+6);
 rip.push({x:cellX(f),y:rowY(r),t:0,col:SC[r]});
 if(silent||!L||L.done||L.listening)return;
 const t=L.mel.s[L.i];
 if(t&&m===t[0]){
  L.i++;L.ok++;L.streak++;L.score+=10+Math.min(20,L.streak*2);
  if(L.i>=L.mel.s.length)finish();
 }else{L.bad++;L.streak=0;}
}
function hitRow(r,x){play(6-r,fretAt(x),false);}
function finish(){
 L.done=true;
 const tot=L.ok+L.bad,acc=tot?L.ok/tot:1,stars=acc>=.9?3:acc>=.7?2:1;
 if(stars>(SV.stars[L.mel.id]|0)){SV.stars[L.mel.id]=stars;save();}
 dn.innerHTML='';dn.style.display='flex';
 el('div','font-size:30px;color:#ffd93b','BRAWO! '+'★'.repeat(stars)+'☆'.repeat(3-stars),dn);
 el('div','font:700 17px Arial,sans-serif','Dokładność: '+Math.round(acc*100)+'% • punkty: '+L.score,dn);
 const r=el('div','display:flex;gap:8px',null,dn);
 const a=el('button','','JESZCZE RAZ',r);a.className='btn green small';a.onclick=()=>startMel(L.mel);
 const b=el('button','','BIBLIOTEKA',r);b.className='btn blue small';b.onclick=()=>openLib();
}

/* panele */
const dn=el('div','position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:none;flex-direction:column;align-items:center;gap:10px;background:rgba(10,5,30,.92);border:4px solid #ffd93b;border-radius:16px;padding:16px 22px;color:#fff;font-family:"Arial Black",Impact,sans-serif;z-index:4;text-align:center','',cw);
const lib=el('div','position:absolute;inset:0;display:none;overflow:auto;background:rgba(10,5,30,.95);padding:10px;z-index:5;-webkit-overflow-scrolling:touch','',cw);
lib.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
function hideAll(){dn.style.display='none';lib.style.display='none';}
function openLib(){
 stopListen();dn.style.display='none';
 lib.innerHTML='';lib.style.display='block';
 el('div','font:900 min(5vh,20px) "Arial Black",Impact,sans-serif;color:#ffd93b;margin-bottom:8px','📚 BIBLIOTEKA MELODII (domena publiczna)',lib);
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(40vh,210px),1fr));gap:8px',null,lib);
 MEL.forEach(m=>{
  const d=el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#4d7bff,#25409e);padding:8px;cursor:pointer;display:flex;flex-direction:column;gap:3px;color:#fff;text-shadow:1px 1px 0 #14102b',null,g);
  el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif',m.n,d);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.85',m.a+' • '+m.s.length+' nut • '+m.bpm+' BPM',d);
  const s=SV.stars[m.id]|0;
  el('div','font:900 min(4vh,15px) Arial,sans-serif;color:#ffd93b','★'.repeat(s)+'☆'.repeat(3-s),d);
  d.onclick=()=>startMel(m);
 });
 const b=el('button','margin-top:10px','ZAMKNIJ',lib);b.className='btn red small';b.onclick=()=>{lib.style.display='none';};
}

/* dotyk */
const ptr=new Map();
const loc=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
cv.addEventListener('pointerdown',e=>{
 e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}
 try{initAudio();}catch(x){}
 const p=loc(e);ptr.set(e.pointerId,p);
 hitRow(Math.max(0,Math.min(6,Math.round((p.y-top)/sp))),p.x);
});
cv.addEventListener('pointermove',e=>{
 const o=ptr.get(e.pointerId);if(!o)return;e.preventDefault();
 const p=loc(e);
 for(let r=0;r<7;r++){const ry=rowY(r);if((o.y-ry)*(p.y-ry)<0)hitRow(r,p.x);}
 ptr.set(e.pointerId,p);
});
const end=e=>ptr.delete(e.pointerId);
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
const kd=e=>{
 if(ov.style.display==='none')return;
 if(e.key==='Escape'){close();e.preventDefault();e.stopImmediatePropagation();return;}
 if(/^[1-7]$/.test(e.key)&&!e.repeat){hitRow(+e.key-1,0);e.preventDefault();e.stopImmediatePropagation();}
};
window.addEventListener('keydown',kd,true);

/* rysowanie */
function draw(now){
 raf=requestAnimationFrame(draw);
 const dt=Math.min(.05,(now-lt)/1000||0);lt=now;T+=dt;
 const dp=Math.min(window.devicePixelRatio||1,2);
 geom();
 if(cv.width!==Math.round(gw*dp)||cv.height!==Math.round(gh*dp)){cv.width=Math.round(gw*dp);cv.height=Math.round(gh*dp);}
 c.setTransform(dp,0,0,dp,0,0);
 let g=c.createLinearGradient(0,0,0,gh);g.addColorStop(0,'#4a2a14');g.addColorStop(1,'#2a160a');
 c.fillStyle=g;c.fillRect(0,0,gw,gh);
 g=c.createLinearGradient(0,top-sp*.5,0,gh-top+sp*.5);g.addColorStop(0,'#3a1e0e');g.addColorStop(.5,'#4a2812');g.addColorStop(1,'#331a0c');
 c.fillStyle=g;c.fillRect(x0,top-sp*.55,gw-x0,sp*6+sp*1.1);
 c.fillStyle='rgba(255,255,255,.035)';
 for(let i=0;i<10;i++)c.fillRect(x0,top-sp*.5+i*(sp*6.2/10),gw-x0,2);
 /* progi, inlay, numery */
 for(let j=0;j<=12;j++){
  const x=x0+j*fw;c.fillStyle=j===0?'#e8e2d0':'#b9bfc9';
  c.fillRect(x-(j===0?3:1.2),top-sp*.55,j===0?6:2.4,sp*6+sp*1.1);
 }
 c.fillStyle='rgba(235,225,190,.45)';
 for(const k of[3,5,7,9]){c.beginPath();c.arc(x0+(k-.5)*fw,gh/2,Math.min(9,fw*.15),0,7);c.fill();}
 for(const dy of[-sp*1.2,sp*1.2]){c.beginPath();c.arc(x0+11.5*fw,gh/2+dy,Math.min(8,fw*.14),0,7);c.fill();}
 for(let k=1;k<=12;k++)tx(c,String(k),x0+(k-.5)*fw,gh-top*.45,Math.min(14,fw*.26),'rgba(255,255,255,.55)',null,2);
 /* struny */
 for(let r=0;r<7;r++){
  const y=rowY(r),a=vib[r];vib[r]*=Math.pow(.02,dt);
  const wound=r>=4;
  c.lineWidth=1.3+r*.55;c.strokeStyle=wound?'#c9a050':'#dfe3ea';
  c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=3;
  c.beginPath();
  for(let x=0;x<=gw;x+=14){
   const yy=y+Math.sin(x*.05+T*60)*a*Math.sin(Math.PI*x/gw);
   if(x===0)c.moveTo(x,yy);else c.lineTo(x,yy);
  }
  c.stroke();c.shadowBlur=0;
  c.fillStyle=SC[r];c.beginPath();c.arc(22,y,14,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#14102b';c.stroke();
  tx(c,NN[OPEN[6-r]%12],22,y+1,13,'#14102b',null,1);
 }
 /* fale po szarpnięciu */
 for(let i=rip.length-1;i>=0;i--){
  const p=rip[i];p.t+=dt;if(p.t>.5){rip.splice(i,1);continue;}
  c.globalAlpha=1-p.t/.5;c.strokeStyle=p.col;c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,8+p.t*80,0,7);c.stroke();c.globalAlpha=1;
 }
 /* cel w bibliotece */
 if(L){
  const s=L.mel.s;
  if(lis&&lis.cur>=0&&s[lis.cur]){
   const p=pos(s[lis.cur][0]);mark(p,'#19e6ff',1);
  }else if(!L.done){
   for(let k=2;k>=0;k--){
    const n=s[L.i+k];if(!n)continue;
    mark(pos(n[0]),k===0?'#ffd93b':'#ffffff',k===0?1:(k===1?.35:.2),k===0?null:k);
   }
  }
  c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,0,gw,5);
  c.fillStyle='#ffd93b';c.fillRect(0,0,gw*Math.min(1,(lis?lis.i:L.i)/s.length),5);
  tx(c,L.mel.n,12,22,15,'#ffd93b','left',3);
  if(!lis)tx(c,'Nuta '+Math.min(L.i+1,s.length)+'/'+s.length+' • punkty '+L.score+' • seria '+L.streak,12,40,12,'#fff','left',3);
  else tx(c,'Odtwarzanie melodii...',12,40,12,'#19e6ff','left',3);
 }else{
  tx(c,'Swobodna gra: dotknij struny w dowolnym miejscu, przeciągnij palcem, aby zagrać akord',gw/2,gh-top*.12-4,12,'rgba(255,255,255,.7)',null,2);
 }
}
function mark(p,col,al,idx){
 const x=cellX(p.f),y=rowY(6-p.s),pulse=idx?0:Math.sin(T*8)*3;
 c.globalAlpha=al;
 c.shadowColor=col;c.shadowBlur=idx?0:16;
 c.fillStyle=col;c.beginPath();c.arc(x,y,(idx?9:16)+pulse,0,7);c.fill();c.shadowBlur=0;
 c.lineWidth=3;c.strokeStyle='#14102b';c.stroke();
 if(!idx)tx(c,p.f===0?'0':String(p.f),x,y+1,15,'#14102b',null,1);
 c.globalAlpha=1;
}

function open(){
 try{initAudio();}catch(e){}
 ov.style.display='flex';window.__DUCK=true;
 startFree();geom();
 cancelAnimationFrame(raf);lt=performance.now();raf=requestAnimationFrame(draw);
}
function close(){
 stopListen();cancelAnimationFrame(raf);ov.style.display='none';window.__DUCK=false;
 ptr.clear();patch(true);
}

/* ---------- PODPIĘCIE DO EKRANU MINIGRY ---------- */
const grid=document.getElementById('mngrid');
const totalStars=()=>MEL.reduce((a,m)=>a+(SV.stars[m.id]|0),0);
function patch(force){
 if(!grid)return;
 grid.querySelectorAll('.mgc').forEach(d=>{
  const n=d.children[1];
  if(!n||n.textContent!=='Guitar Game')return;
  if(d.dataset.g71&&!force)return;
  d.dataset.g71='1';d.classList.remove('lk');
  d.children[3].textContent='⭐ Gwiazdki: '+totalStars()+'/'+MEL.length*3;
  d.onclick=open;
 });
}
if(grid){new MutationObserver(()=>patch(false)).observe(grid,{childList:true});patch(false);}
vis();
 window.__GUI={MEL:MEL,STY:STY,SV:SV,save:save,lab:lab,pluck:pluck};
})();
