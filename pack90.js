(function(){
if(window.__p90)return;window.__p90=1;
const KS='brawlGM1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const NOINP=e=>{e.addEventListener('keydown',x=>x.stopPropagation());e.addEventListener('keyup',x=>x.stopPropagation());return e;};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}
function mkb(par,txt,cls,fn,css){const b=el('button','font-size:13px;padding:.2em .6em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=fn;return b;}

/* ---------- DEFINICJE BLOKÓW ---------- */
const CAT={ev:['Zdarzenia','#e0a800'],mo:['Ruch','#4c97ff'],lo:['Wygląd','#9966ff'],so:['Dźwięk','#cf63cf'],co:['Kontrola','#e69a17'],se:['Czujniki','#3fa3cc'],va:['Zmienne','#ee7d14'],op:['Operatory','#43a843']};
const ORDER=['ev','mo','lo','so','co','se','va'];
const KEYS=['spacja','góra','dół','lewo','prawo','a','b','c','d','e','q','s','w','x','z','1','2','3'];
const OPT={key:KEYS,gt:['losowa pozycja','wskaźnik myszy'],rs:['dowolny','lewo-prawo','brak'],snd:['laser','skok','moneta','wybuch','pop','smutny']};
const RSM={'dowolny':'all','lewo-prawo':'lr','brak':'none'};
const RSL={all:'dowolny',lr:'lewo-prawo',none:'brak'};
const D={};
const df=(id,cat,shape,txt)=>{D[id]={id:id,cat:cat,shape:shape,txt:txt};};
const nn=v=>({n:v}),ss=v=>({s:v}),dd=(k,v)=>({d:k,v:v}),VR={var:1},BL={b:1};
df('flag','ev','hat',['gdy kliknięto 🏁']);
df('key','ev','hat',['gdy klawisz ',dd('key','spacja'),' wciśnięty']);
df('sclick','ev','hat',['gdy ten duszek kliknięty']);
df('msg','ev','hat',['gdy otrzymam ',ss('wiadomość1')]);
df('cstart','ev','hat',['gdy zaczynam jako klon']);
df('move','mo','stack',['idź ',nn(10),' kroków']);
df('turnr','mo','stack',['obróć ⟳ o ',nn(15),' stopni']);
df('turnl','mo','stack',['obróć ⟲ o ',nn(15),' stopni']);
df('goto','mo','stack',['idź do x: ',nn(0),' y: ',nn(0)]);
df('gotoq','mo','stack',['idź do ',dd('gt','losowa pozycja')]);
df('glide','mo','stack',['płyń ',nn(1),' s do x: ',nn(0),' y: ',nn(0)]);
df('setdir','mo','stack',['ustaw kierunek ',nn(90)]);
df('chx','mo','stack',['zmień x o ',nn(10)]);
df('setx','mo','stack',['ustaw x na ',nn(0)]);
df('chy','mo','stack',['zmień y o ',nn(10)]);
df('sety','mo','stack',['ustaw y na ',nn(0)]);
df('bounce','mo','stack',['odbij od krawędzi']);
df('rotstyle','mo','stack',['styl obrotu: ',dd('rs','dowolny')]);
df('say','lo','stack',['powiedz ',ss('Cześć!'),' przez ',nn(2),' s']);
df('say1','lo','stack',['powiedz ',ss('Hmm...')]);
df('show','lo','stack',['pokaż']);
df('hide','lo','stack',['ukryj']);
df('nextcos','lo','stack',['następny kostium']);
df('setcos','lo','stack',['przełącz kostium na ',nn(1)]);
df('setsize','lo','stack',['ustaw rozmiar ',nn(100),' %']);
df('chsize','lo','stack',['zmień rozmiar o ',nn(10)]);
df('backdrop','lo','stack',['zmień tło na ',nn(1)]);
df('sound','so','stack',['zagraj dźwięk ',dd('snd','laser')]);
df('note','so','stack',['zagraj nutę ',nn(60),' przez ',nn(0.3),' s']);
df('wait','co','stack',['czekaj ',nn(1),' s']);
df('repeat','co','c',['powtórz ',nn(10),' razy']);
df('forever','co','c',['zawsze']);
df('if','co','c',['jeśli ',BL,' to']);
df('ifelse','co','c2',['jeśli ',BL,' to']);
df('waituntil','co','stack',['czekaj aż ',BL]);
df('repuntil','co','c',['powtarzaj aż ',BL]);
df('broadcast','co','stack',['wyślij ',ss('wiadomość1')]);
df('stopall','co','stack',['zatrzymaj wszystko']);
df('stopthis','co','stack',['zatrzymaj ten skrypt']);
df('clone','co','stack',['stwórz klona siebie']);
df('delclone','co','stack',['usuń tego klona']);
df('ask','se','stack',['zapytaj ',ss('Jak masz na imię?'),' i czekaj']);
df('timerreset','se','stack',['zeruj stoper']);
df('setvar','va','stack',['ustaw ',VR,' na ',nn(0)]);
df('chvar','va','stack',['zmień ',VR,' o ',nn(1)]);
df('showvar','va','stack',['pokaż zmienną ',VR]);
df('hidevar','va','stack',['ukryj zmienną ',VR]);
df('xpos','mo','rep',['x']);df('ypos','mo','rep',['y']);df('dir','mo','rep',['kierunek']);
df('size','lo','rep',['rozmiar']);df('cosn','lo','rep',['numer kostiumu']);
df('mx','se','rep',['mysz x']);df('my','se','rep',['mysz y']);df('timer','se','rep',['stoper']);df('answer','se','rep',['odpowiedź']);
df('var','va','rep',[]);
df('touch','se','bool',['dotyka ',dd('tc','wskaźnik myszy'),'?']);
df('keyp','se','bool',['klawisz ',dd('key','spacja'),' wciśnięty?']);
df('mousep','se','bool',['mysz wciśnięta?']);
df('add','op','rep',[nn(0),' + ',nn(0)]);df('sub','op','rep',[nn(0),' − ',nn(0)]);
df('mul','op','rep',[nn(0),' × ',nn(0)]);df('div','op','rep',[nn(0),' ÷ ',nn(1)]);
df('rand','op','rep',['losowa od ',nn(1),' do ',nn(10)]);
df('mod','op','rep',['reszta z ',nn(10),' ÷ ',nn(3)]);
df('round','op','rep',['zaokrąglij ',nn(0)]);df('abs','op','rep',['wartość bezwzględna ',nn(0)]);
df('join','op','rep',['połącz ',ss('a'),' ',ss('b')]);
df('lt','op','bool',[nn(0),' < ',nn(0)]);df('gt','op','bool',[nn(0),' > ',nn(0)]);df('eq','op','bool',[nn(0),' = ',nn(0)]);
df('and','op','bool',[BL,' i ',BL]);df('or','op','bool',[BL,' lub ',BL]);df('not','op','bool',['nie ',BL]);
const isRep=d=>d&&(d.shape==='rep'||d.shape==='bool');
const isStk=d=>d&&(d.shape==='stack'||d.shape==='hat'||d.shape==='c'||d.shape==='c2');
const isHat=b=>b&&D[b.t]&&D[b.t].shape==='hat';
const descs=d=>d.txt.filter(x=>typeof x==='object');
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);

/* ---------- DANE: tła, emotki, kształty ---------- */
const BGS=[{n:'Noc',a:'#0b1033',b:'#2a2a6a',p:'stars'},{n:'Łąka',a:'#8fd8ff',b:'#bfeaff',p:'grass'},{n:'Biało',a:'#ffffff',b:'#f0f0f0',p:'none'},{n:'Siatka',a:'#14102b',b:'#1c1a4a',p:'grid'},{n:'Zachód',a:'#ff7a5a',b:'#ffd27a',p:'city'},{n:'Ocean',a:'#4ab8ff',b:'#0a3a8a',p:'waves'},{n:'Pustynia',a:'#ffe0a0',b:'#e8a050',p:'none'},{n:'Lód',a:'#d8f4ff',b:'#7ab8e8',p:'snow'},{n:'Kosmos',a:'#000010',b:'#1a0a3a',p:'stars'},{n:'Zielone',a:'#3a9a4a',b:'#2a7a3a',p:'grid'}];
const EMO=['🚀','🛸','⭐','🌟','💎','🪙','🍎','🍕','🍔','⚽','🏀','🎯','🎈','🎁','👾','🤖','👻','🐱','🐶','🐸','🦊','🐼','🐟','🦋','🌵','🌳','🌈','☁️','🔥','💧','⚡','💥','❤️','💣','🔑','🏆','👑','🎸','🚗','🚁','⛵','🧱','🪨','🎃','👹','🐉','🦖','🍄'];
const SHP=['circle','square','star','tri'];
const COLS=['#ff4a4a','#ff9a1f','#ffd93b','#8aff56','#19e6c1','#3b9bff','#7a5aff','#ff4fb5','#ffffff','#b8bec6','#4a4a58','#14102b','#8a5a2a','#f2c9a0','#2fbf4a','#c02a2a'];
const hexOk=c=>typeof c==='string'&&/^#[0-9a-fA-F]{6}$/.test(c);
const brOf=id=>BR.find(b=>b.id===id)||BR[0];

/* ---------- OCZYSZCZANIE PROJEKTU ---------- */
function cleanBlock(b,depth){
 if(!b||typeof b!=='object'||!D[b.t]||depth>12)return null;
 const d=D[b.t],ds=descs(d);
 const a=ds.map((x,i)=>{
  const v=(b.a||[])[i];
  if(has(x,'var'))return typeof v==='string'?v.slice(0,20):'';
  if(has(x,'d'))return typeof v==='string'?v.slice(0,30):x.v;
  if(has(x,'b'))return(v&&typeof v==='object')?cleanBlock(v,depth+1):null;
  if(v&&typeof v==='object'){const r=cleanBlock(v,depth+1);if(r&&isRep(D[r.t]))return r;return has(x,'n')?x.n:x.s;}
  if(has(x,'n')){if(typeof v==='number'&&isFinite(v))return v;if(typeof v==='string'){const f=parseFloat(v);return(isFinite(f)&&String(f)===v.trim())?f:v.slice(0,60);}return x.n;}
  return String(v==null?x.s:v).slice(0,60);
 });
 const r={t:b.t,a:a};
 if(d.shape==='c'||d.shape==='c2'){r.c=[];const n=d.shape==='c'?1:2;for(let i=0;i<n;i++)r.c.push(cleanList((b.c||[])[i],depth+1));}
 return r;
}
function cleanList(l,depth){
 const o=[];if(!Array.isArray(l))return o;
 for(const b of l.slice(0,200)){const c=cleanBlock(b,depth);if(c&&isStk(D[c.t]))o.push(c);}
 return o;
}
function cleanCos(c){
 if(!c||typeof c!=='object')return null;
 if(c.k==='b'&&BR.some(b=>b.id===c.id))return{k:'b',id:c.id};
 if(c.k==='e'&&typeof c.e==='string'&&c.e)return{k:'e',e:c.e.slice(0,4)};
 if(c.k==='s'&&SHP.indexOf(c.shape)>=0&&hexOk(c.col))return{k:'s',shape:c.shape,col:c.col};
 return null;
}
function newSprite(cos,name,x,y){return{name:name,cos:[cos],ci:0,x:x||0,y:y||0,dir:90,size:100,vis:true,rs:'all',scripts:[]};}
const defCos=()=>({k:'b',id:brOf('colt').id});
function newProject(name){return{name:name||'Moja gra',vars:[],sprites:[newSprite(defCos(),'Duszek 1',0,0)],bds:[1],bdi:0};}
function cleanProject(p){
 if(!p||typeof p!=='object')return null;
 const r={name:String(p.name||'Moja gra').slice(0,30),vars:[],sprites:[],bds:[],bdi:0};
 (Array.isArray(p.vars)?p.vars:[]).slice(0,20).forEach(v=>{v=String(v).slice(0,20);if(v&&r.vars.indexOf(v)<0)r.vars.push(v);});
 (Array.isArray(p.bds)?p.bds:[0]).slice(0,10).forEach(i=>{i=i|0;if(i>=0&&i<BGS.length)r.bds.push(i);});
 if(!r.bds.length)r.bds=[0];
 r.bdi=clamp(p.bdi|0,0,r.bds.length-1);
 (Array.isArray(p.sprites)?p.sprites:[]).slice(0,12).forEach((s,i)=>{
  if(!s||typeof s!=='object')return;
  const cos=[];(Array.isArray(s.cos)?s.cos:[]).slice(0,12).forEach(c=>{const k=cleanCos(c);if(k)cos.push(k);});
  if(!cos.length)cos.push(defCos());
  const x=+s.x,y=+s.y,dr=+s.dir,sz=+s.size;
  r.sprites.push({name:String(s.name||'Duszek '+(i+1)).slice(0,20),cos:cos,ci:clamp(s.ci|0,0,cos.length-1),x:clamp(isFinite(x)?x:0,-400,400),y:clamp(isFinite(y)?y:0,-400,400),dir:isFinite(dr)?dr:90,size:clamp(isFinite(sz)?sz:100,5,400),vis:s.vis!==false,rs:['all','lr','none'].indexOf(s.rs)>=0?s.rs:'all',scripts:(Array.isArray(s.scripts)?s.scripts:[]).slice(0,40).map(l=>cleanList(l,0)).filter(l=>l.length)});
 });
 if(!r.sprites.length)r.sprites.push(newSprite(defCos(),'Duszek 1',0,0));
 return r;
}

/* ---------- RYSOWANIE SCENY ---------- */
function drawBG(c,i){
 const b=BGS[i]||BGS[0];
 const g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,b.a);g.addColorStop(1,b.b);c.fillStyle=g;c.fillRect(0,0,480,360);
 let sd=i*977+13;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
 if(b.p==='stars'){c.fillStyle='#fff';for(let n=0;n<60;n++){c.globalAlpha=.4+rnd()*.6;c.beginPath();c.arc(rnd()*480,rnd()*360,.6+rnd()*1.6,0,7);c.fill();}c.globalAlpha=1;}
 else if(b.p==='grid'){c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;for(let x=0;x<=480;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,360);c.stroke();}for(let y=0;y<=360;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(480,y);c.stroke();}}
 else if(b.p==='grass'){c.fillStyle='#4aa83a';c.fillRect(0,300,480,60);c.fillStyle='#3a8a2a';for(let x=0;x<480;x+=16)c.fillRect(x,300,8,6);}
 else if(b.p==='city'){c.fillStyle='rgba(60,20,50,.7)';let x=0;while(x<480){const w=30+rnd()*30,h=60+rnd()*120;c.fillRect(x,360-h,w,h);x+=w+4;}}
 else if(b.p==='waves'){c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;for(let y=40;y<360;y+=40){c.beginPath();for(let x=0;x<=480;x+=10){const yy=y+Math.sin(x*.05+y)*5;if(x===0)c.moveTo(x,yy);else c.lineTo(x,yy);}c.stroke();}}
 else if(b.p==='snow'){c.fillStyle='rgba(255,255,255,.85)';for(let n=0;n<50;n++){c.beginPath();c.arc(rnd()*480,rnd()*360,1+rnd()*2,0,7);c.fill();}}
}
function drawSprite(c,sp){
 const cos=sp.cos[Math.min(sp.ci,sp.cos.length-1)||0];if(!cos)return;
 const k=sp.size/100,a=(sp.dir-90)*Math.PI/180;
 c.save();c.translate(240+sp.x,180-sp.y);
 if(cos.k==='b'){
  const ang=sp.rs==='all'?a:sp.rs==='lr'?(Math.cos(a)<0?Math.PI:0):0;
  try{drawBrawler(c,0,6*k,brOf(cos.id),ang,{s:k*1.35});}catch(e){c.fillStyle='#889';c.beginPath();c.arc(0,0,24*k,0,7);c.fill();}
 }else{
  if(sp.rs==='all')c.rotate(a);else if(sp.rs==='lr'&&Math.cos(a)<0)c.scale(-1,1);
  if(cos.k==='e'){c.fillStyle='#000';c.font=Math.round(54*k)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(cos.e,0,2*k);}
  else{
   c.fillStyle=cos.col;c.strokeStyle='#14102b';c.lineWidth=3*k;c.lineJoin='round';c.beginPath();
   if(cos.shape==='circle')c.arc(0,0,24*k,0,7);
   else if(cos.shape==='square')c.rect(-22*k,-22*k,44*k,44*k);
   else if(cos.shape==='tri'){c.moveTo(0,-26*k);c.lineTo(24*k,20*k);c.lineTo(-24*k,20*k);c.closePath();}
   else{for(let i=0;i<10;i++){const an=-Math.PI/2+i*Math.PI/5,r=i%2?11*k:26*k;c.lineTo(Math.cos(an)*r,Math.sin(an)*r);}c.closePath();}
   c.fill();c.stroke();
  }
 }
 c.restore();
}
function thumb(cv,cos){
 const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);
 c.setTransform(cv.width/96,0,0,cv.width/96,0,0);c.translate(48-240,48-180);
 drawSprite(c,{cos:[cos],ci:0,x:0,y:0,dir:90,size:100,rs:'none'});
}

/* ---------- DŹWIĘKI ---------- */
function beep(f1,f2,dur,type,vol){
 try{
  initAudio();if(!AC)return;
  const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type=type;o.frequency.setValueAtTime(f1,t);if(f2&&f2!==f1)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);
 }catch(e){}
}
function playSnd(k){
 if(k==='laser')beep(900,180,.2,'sawtooth',.07);
 else if(k==='skok')beep(280,720,.16,'square',.06);
 else if(k==='moneta'){beep(988,988,.07,'square',.06);setTimeout(()=>beep(1319,1319,.2,'square',.06),70);}
 else if(k==='wybuch'){beep(160,40,.4,'sawtooth',.1);beep(90,30,.5,'square',.05);}
 else if(k==='pop')beep(620,260,.09,'sine',.09);
 else beep(330,150,.5,'triangle',.08);
}

/* ---------- SILNIK WYKONAWCZY ---------- */
const RT={on:false,threads:[],sprites:[],vars:{},vshow:{},ask:'',t0:0,keys:{},mouse:{x:0,y:0,down:false},bdi:0,clones:0,proj:null,map:{k:1,ox:0,oy:0}};
const norm=v=>{if(typeof v==='string'){const f=parseFloat(v);if(isFinite(f)&&String(f)===v.trim())return f;}return v;};
const tr=v=>v===true||(typeof v==='number'&&v!==0)||(typeof v==='string'&&v!==''&&v!=='0'&&v!=='false');
function val(x,th){return(x&&typeof x==='object')?rep(x,th):x;}
function num(x,th){const f=parseFloat(val(x,th));return isFinite(f)?f:0;}
function str(x,th){const v=val(x,th);return v==null?'':String(v);}
function cmp(a,th){
 const x=val(a[0],th),y=val(a[1],th),fx=parseFloat(x),fy=parseFloat(y);
 if(isFinite(fx)&&isFinite(fy))return fx-fy;
 const sx=String(x).toLowerCase(),sy=String(y).toLowerCase();return sx<sy?-1:sx>sy?1:0;
}
function touching(s,w){
 const r=26*s.size/100;
 if(w==='krawędź')return s.x-r<-240||s.x+r>240||s.y-r<-180||s.y+r>180;
 if(w==='wskaźnik myszy')return Math.hypot(RT.mouse.x-s.x,RT.mouse.y-s.y)<r;
 for(const o of RT.sprites)if(o!==s&&o.vis&&o.name===w&&Math.hypot(o.x-s.x,o.y-s.y)<r+26*o.size/100)return true;
 return false;
}
function rep(x,th){
 const a=x.a||[],s=th.sp;
 switch(x.t){
  case 'add':return num(a[0],th)+num(a[1],th);
  case 'sub':return num(a[0],th)-num(a[1],th);
  case 'mul':return num(a[0],th)*num(a[1],th);
  case 'div':{const d=num(a[1],th);return d?num(a[0],th)/d:0;}
  case 'rand':{let lo=num(a[0],th),hi=num(a[1],th);if(lo>hi){const t=lo;lo=hi;hi=t;}return(Number.isInteger(lo)&&Number.isInteger(hi))?lo+Math.floor(Math.random()*(hi-lo+1)):lo+Math.random()*(hi-lo);}
  case 'mod':{const d=num(a[1],th);return d?((num(a[0],th)%d)+d)%d:0;}
  case 'round':return Math.round(num(a[0],th));
  case 'abs':return Math.abs(num(a[0],th));
  case 'join':return str(a[0],th)+str(a[1],th);
  case 'lt':return cmp(a,th)<0;
  case 'gt':return cmp(a,th)>0;
  case 'eq':return cmp(a,th)===0;
  case 'and':return tr(val(a[0],th))&&tr(val(a[1],th));
  case 'or':return tr(val(a[0],th))||tr(val(a[1],th));
  case 'not':return !tr(val(a[0],th));
  case 'xpos':return +s.x.toFixed(2);
  case 'ypos':return +s.y.toFixed(2);
  case 'dir':return +s.dir.toFixed(2);
  case 'size':return s.size;
  case 'cosn':return s.ci+1;
  case 'mx':return +RT.mouse.x.toFixed(1);
  case 'my':return +RT.mouse.y.toFixed(1);
  case 'timer':return +((performance.now()-RT.t0)/1000).toFixed(2);
  case 'answer':return RT.ask;
  case 'var':{const v=RT.vars[a[0]];return v==null?0:v;}
  case 'touch':return touching(s,a[0]);
  case 'keyp':return !!RT.keys[a[0]];
  case 'mousep':return !!RT.mouse.down;
 }
 return 0;
}
function fence(s){s.x=clamp(isFinite(s.x)?s.x:0,-340,340);s.y=clamp(isFinite(s.y)?s.y:0,-260,260);}
function normDir(d){d=((d%360)+360)%360;return d>180?d-360:d;}
function* run(list,th,from){
 for(let i=from||0;i<list.length;i++){yield*exec(list[i],th);if(th.dead)return;}
}
function* exec(b,th){
 const s=th.sp,a=b.a||[];
 switch(b.t){
  case 'move':{const n=num(a[0],th),r=s.dir*Math.PI/180;s.x+=Math.sin(r)*n;s.y+=Math.cos(r)*n;fence(s);break;}
  case 'turnr':s.dir=normDir(s.dir+num(a[0],th));break;
  case 'turnl':s.dir=normDir(s.dir-num(a[0],th));break;
  case 'goto':s.x=num(a[0],th);s.y=num(a[1],th);fence(s);break;
  case 'gotoq':if(a[0]==='wskaźnik myszy'){s.x=RT.mouse.x;s.y=RT.mouse.y;}else{s.x=(Math.random()*2-1)*220;s.y=(Math.random()*2-1)*160;}fence(s);break;
  case 'glide':{
   const sec=Math.max(0,num(a[0],th)),x1=num(a[1],th),y1=num(a[2],th),x0=s.x,y0=s.y,t0=performance.now();
   while(true){const p=sec?Math.min(1,(performance.now()-t0)/(sec*1000)):1;s.x=x0+(x1-x0)*p;s.y=y0+(y1-y0)*p;if(p>=1)break;yield;if(th.dead)return;}
   fence(s);break;
  }
  case 'setdir':s.dir=normDir(num(a[0],th));break;
  case 'chx':s.x+=num(a[0],th);fence(s);break;
  case 'setx':s.x=num(a[0],th);fence(s);break;
  case 'chy':s.y+=num(a[0],th);fence(s);break;
  case 'sety':s.y=num(a[0],th);fence(s);break;
  case 'bounce':{
   const r=26*s.size/100;
   if(s.x>240-r){s.dir=normDir(-s.dir);s.x=240-r;}else if(s.x<-240+r){s.dir=normDir(-s.dir);s.x=-240+r;}
   if(s.y>180-r){s.dir=normDir(180-s.dir);s.y=180-r;}else if(s.y<-180+r){s.dir=normDir(180-s.dir);s.y=-180+r;}
   break;
  }
  case 'rotstyle':s.rs=RSM[a[0]]||'all';break;
  case 'say':{const t=str(a[0],th);s.say=t;th.wt=performance.now()+Math.max(0,num(a[1],th))*1000;yield;if(th.dead)return;if(s.say===t)s.say='';break;}
  case 'say1':s.say=str(a[0],th);break;
  case 'show':s.vis=true;break;
  case 'hide':s.vis=false;break;
  case 'nextcos':s.ci=(s.ci+1)%s.cos.length;break;
  case 'setcos':s.ci=((Math.floor(num(a[0],th))-1)%s.cos.length+s.cos.length)%s.cos.length;break;
  case 'setsize':s.size=clamp(num(a[0],th),5,500);break;
  case 'chsize':s.size=clamp(s.size+num(a[0],th),5,500);break;
  case 'backdrop':{const n=RT.proj.bds.length;RT.bdi=((Math.floor(num(a[0],th))-1)%n+n)%n;break;}
  case 'sound':playSnd(a[0]);break;
  case 'note':{const sec=clamp(num(a[1],th),.05,4);beep(440*Math.pow(2,(num(a[0],th)-69)/12),0,sec,'triangle',.08);th.wt=performance.now()+sec*1000;yield;if(th.dead)return;break;}
  case 'wait':th.wt=performance.now()+Math.max(0,num(a[0],th))*1000;yield;if(th.dead)return;break;
  case 'repeat':{const n=Math.min(100000,Math.floor(num(a[0],th)));for(let i=0;i<n;i++){yield*run(b.c[0],th);if(th.dead)return;yield;if(th.dead)return;}break;}
  case 'forever':while(true){yield*run(b.c[0],th);if(th.dead)return;yield;if(th.dead)return;}
  case 'if':if(tr(val(a[0],th)))yield*run(b.c[0],th);break;
  case 'ifelse':yield*run(tr(val(a[0],th))?b.c[0]:b.c[1],th);break;
  case 'waituntil':while(!tr(val(a[0],th))){yield;if(th.dead)return;}break;
  case 'repuntil':while(!tr(val(a[0],th))){yield*run(b.c[0],th);if(th.dead)return;yield;if(th.dead)return;}break;
  case 'broadcast':broadcast(str(a[0],th));break;
  case 'stopall':stopAll();return;
  case 'stopthis':th.dead=true;return;
  case 'clone':if(RT.clones<150){const c=Object.assign({},s,{isClone:true,hatTh:new Map(),say:''});RT.sprites.push(c);RT.clones++;startHats(c,'cstart');}break;
  case 'delclone':if(s.isClone){RT.sprites=RT.sprites.filter(o=>o!==s);RT.threads.forEach(t=>{if(t.sp===s)t.dead=true;});th.dead=true;return;}break;
  case 'ask':{let r='';try{r=prompt(str(a[0],th),'')||'';}catch(e){}RT.ask=r;break;}
  case 'timerreset':RT.t0=performance.now();break;
  case 'setvar':RT.vars[a[0]]=norm(val(a[1],th));break;
  case 'chvar':RT.vars[a[0]]=(parseFloat(RT.vars[a[0]])||0)+num(a[1],th);break;
  case 'showvar':RT.vshow[a[0]]=true;break;
  case 'hidevar':RT.vshow[a[0]]=false;break;
 }
}
function startStack(sp,st,restart,from){
 const old=sp.hatTh.get(st);
 if(old&&!old.dead){if(!restart)return;old.dead=true;}
 if(RT.threads.length>600)return;
 const th={sp:sp,wt:0,dead:false};
 th.gen=run(st,th,from===undefined?(isHat(st[0])?1:0):from);
 RT.threads.push(th);sp.hatTh.set(st,th);
}
function startHats(sp,type){for(const st of sp.scripts)if(st[0]&&st[0].t===type)startStack(sp,st,true);}
function broadcast(msg){for(const sp of RT.sprites.slice())for(const st of sp.scripts){const h=st[0];if(h&&h.t==='msg'&&String(h.a[0])===msg)startStack(sp,st,true);}}
function stopAll(){RT.threads.forEach(t=>{t.dead=true;});RT.threads=[];}
function rtStep(){
 const now=performance.now();
 for(const sp of RT.sprites)for(const st of sp.scripts){const h=st[0];if(h&&h.t==='key'&&RT.keys[h.a[0]]){const t=sp.hatTh.get(st);if(!t||t.dead)startStack(sp,st,false);}}
 for(const th of RT.threads.slice()){
  if(th.dead||th.wt>now)continue;
  try{const r=th.gen.next();if(r.done)th.dead=true;}catch(e){th.dead=true;}
 }
 RT.threads=RT.threads.filter(t=>!t.dead);
}
function rtStart(proj){
 stopAll();
 RT.proj=proj;RT.vars={};RT.vshow={};RT.ask='';RT.t0=performance.now();RT.bdi=proj.bdi;RT.clones=0;RT.keys={};RT.mouse={x:0,y:0,down:false};
 proj.vars.forEach(v=>{RT.vars[v]=0;RT.vshow[v]=true;});
 RT.sprites=proj.sprites.map(d=>({d:d,name:d.name,cos:d.cos,scripts:d.scripts,x:d.x,y:d.y,dir:d.dir,size:d.size,vis:d.vis,ci:d.ci,rs:d.rs,say:'',isClone:false,hatTh:new Map()}));
 RT.on=true;
 for(const sp of RT.sprites)startHats(sp,'flag');
}
function clickAt(p){
 for(let i=RT.sprites.length-1;i>=0;i--){const s=RT.sprites[i];if(s.vis&&Math.hypot(p.x-s.x,p.y-s.y)<26*s.size/100+6){startHats(s,'sclick');break;}}
}
function rtDraw(c,w,h){
 const k=Math.min(w/480,h/360),ox=(w-480*k)/2,oy=(h-360*k)/2;
 RT.map={k:k,ox:ox,oy:oy};
 c.save();c.translate(ox,oy);c.scale(k,k);c.beginPath();c.rect(0,0,480,360);c.clip();
 drawBG(c,RT.proj.bds[RT.bdi]);
 for(const s of RT.sprites)if(s.vis)drawSprite(c,s);
 for(const s of RT.sprites){
  if(!s.vis||!s.say)continue;
  const t=String(s.say).slice(0,40);c.font='bold 13px Arial';const tw=Math.min(220,c.measureText(t).width+16),bx=clamp(240+s.x-tw/2,4,476-tw),by=Math.max(4,180-s.y-26*s.size/100-34);
  c.fillStyle='#fff';c.strokeStyle='#14102b';c.lineWidth=2;c.beginPath();c.moveTo(bx+8,by);c.arcTo(bx+tw,by,bx+tw,by+26,8);c.arcTo(bx+tw,by+26,bx,by+26,8);c.arcTo(bx,by+26,bx,by,8);c.arcTo(bx,by,bx+tw,by,8);c.closePath();c.fill();c.stroke();
  c.fillStyle='#14102b';c.textAlign='center';c.textBaseline='middle';c.fillText(t,bx+tw/2,by+13,tw-10);
 }
 let my=8;
 for(const v of RT.proj.vars){
  if(!RT.vshow[v])continue;
  const t=v+': '+(typeof RT.vars[v]==='number'?+RT.vars[v].toFixed(2):RT.vars[v]);
  c.font='bold 13px Arial';const tw=c.measureText(t).width+14;
  c.fillStyle='#ee7d14';c.strokeStyle='#14102b';c.lineWidth=2;c.fillRect(8,my,tw,22);c.strokeRect(8,my,tw,22);
  c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(t,15,my+11);my+=26;
 }
 c.restore();
}

/* ---------- EKRAN GRANIA ---------- */
let play=null;
const kmap=e=>{const k=e.key;if(k===' ')return'spacja';if(k==='ArrowUp')return'góra';if(k==='ArrowDown')return'dół';if(k==='ArrowLeft')return'lewo';if(k==='ArrowRight')return'prawo';return k.length===1?k.toLowerCase():null;};
addEventListener('keydown',e=>{
 if(!play)return;
 if(e.key==='Escape'){closePlay();e.stopImmediatePropagation();return;}
 const k=kmap(e);if(k){RT.keys[k]=true;e.preventDefault();e.stopImmediatePropagation();}
},true);
addEventListener('keyup',e=>{if(!play)return;const k=kmap(e);if(k){RT.keys[k]=false;e.stopImmediatePropagation();}},true);
function duck(){window.__DUCK=!!(play||edOpen);}
let edOpen=false;
function openPlay(proj){
 if(play)closePlay();
 try{initAudio();}catch(e){}
 const root=el('div','position:fixed;inset:0;z-index:450;background:#000;touch-action:none;-webkit-user-select:none;user-select:none',null,document.body);
 const cv=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none',null,root);
 const c=cv.getContext('2d');
 play={root:root,raf:0};duck();
 const toSt=e=>{const r=cv.getBoundingClientRect(),m=RT.map;return{x:(e.clientX-r.left-m.ox)/m.k-240,y:180-(e.clientY-r.top-m.oy)/m.k};};
 cv.addEventListener('pointerdown',e=>{e.preventDefault();const p=toSt(e);RT.mouse.x=p.x;RT.mouse.y=p.y;RT.mouse.down=true;clickAt(p);});
 cv.addEventListener('pointermove',e=>{const p=toSt(e);RT.mouse.x=p.x;RT.mouse.y=p.y;});
 const up=()=>{RT.mouse.down=false;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const top=el('div','position:absolute;top:8px;right:10px;display:flex;gap:8px;z-index:3',null,root);
 mkb(top,'🏁','green',()=>rtStart(proj),'font-size:16px');
 mkb(top,'✕ STOP','red',()=>closePlay(),'font-size:15px');
 const vk=(txt,key,css)=>{
  const b=el('div','position:absolute;width:62px;height:62px;border-radius:50%;background:rgba(255,255,255,.22);border:3px solid rgba(255,255,255,.5);color:#fff;display:flex;align-items:center;justify-content:center;font:900 22px Arial,sans-serif;z-index:3;touch-action:none;'+css,txt,root);
  const on=e=>{e.preventDefault();RT.keys[key]=true;},off=()=>{RT.keys[key]=false;};
  b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('pointerleave',off);
 };
 vk('▲','góra','left:74px;bottom:140px');vk('◀','lewo','left:10px;bottom:76px');vk('▶','prawo','left:138px;bottom:76px');vk('▼','dół','left:74px;bottom:12px');
 vk('A','spacja','right:84px;bottom:36px');vk('B','b','right:10px;bottom:100px');
 rtStart(proj);
 const loop=()=>{
  if(!play)return;play.raf=requestAnimationFrame(loop);
  const dp=Math.min(devicePixelRatio||1,2),w=root.clientWidth,h=root.clientHeight;
  if(cv.width!==Math.round(w*dp)||cv.height!==Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp);}
  c.setTransform(dp,0,0,dp,0,0);c.fillStyle='#000';c.fillRect(0,0,w,h);
  rtStep();rtDraw(c,w,h);
 };
 play.raf=requestAnimationFrame(loop);
}
function closePlay(){
 if(!play)return;
 cancelAnimationFrame(play.raf);play.root.remove();play=null;stopAll();RT.on=false;duck();
}

/* ---------- BIBLIOTEKA ---------- */
let LIB=jget(KS,{p:[]});if(!Array.isArray(LIB.p))LIB.p=[];
const saveLib=()=>{try{localStorage.setItem(KS,JSON.stringify(LIB));}catch(e){toast('Brak miejsca w pamięci przeglądarki');}};
const uid=()=>'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function loadProj(id){const e=LIB.p.find(p=>p.id===id);if(!e)return null;try{return cleanProject(JSON.parse(e.data));}catch(x){return null;}}
function addProj(p){const e={id:uid(),name:p.name,t:Date.now(),data:JSON.stringify(p)};LIB.p.unshift(e);saveLib();return e;}

/* ---------- SZABLON ---------- */
const B=(t,...a)=>({t:t,a:a});
const Cb=(t,a,...lists)=>({t:t,a:a,c:lists});
function tplCatch(){
 const p=newProject('Łap gwiazdki');p.vars=['wynik'];p.bds=[1,0];p.bdi=0;
 const pl=p.sprites[0];pl.name='Gracz';pl.y=-130;pl.size=110;
 pl.scripts=[[B('flag'),B('setvar','wynik',0),B('goto',0,-130),Cb('forever',[],[Cb('if',[B('keyp','lewo')],[B('chx',-9)]),Cb('if',[B('keyp','prawo')],[B('chx',9)])])]];
 const st=newSprite({k:'e',e:'⭐'},'Gwiazda',0,150);
 st.scripts=[[B('flag'),B('goto',B('rand',-200,200),150),Cb('forever',[],[B('chy',-5),Cb('if',[B('touch','Gracz')],[B('chvar','wynik',1),B('sound','moneta'),B('goto',B('rand',-200,200),150)]),Cb('if',[B('lt',B('ypos'),-170)],[B('goto',B('rand',-200,200),150)])])]];
 p.sprites.push(st);
 return p;
}

/* ---------- EDYTOR ---------- */
let PR=null,pid=null,cs=0,cat='ev',cur=null,selB=null,saveT=0,curSeen=false;
const ed=el('div','position:fixed;inset:0;z-index:430;background:#1b1140;display:none;flex-direction:column;font-family:Arial,sans-serif;color:#fff;-webkit-user-select:none;user-select:none',null,document.body);
const bar=el('div','display:flex;gap:6px;align-items:center;padding:4px 8px;background:rgba(0,0,0,.45);flex:none',null,ed);
mkb(bar,'◀','red',()=>closeEditor());
const nameI=NOINP(el('input','flex:1;min-width:60px;font:700 15px Arial,sans-serif;border-radius:8px;border:3px solid #14102b;padding:3px 8px;-webkit-user-select:text;user-select:text',null,bar));
nameI.maxLength=30;nameI.oninput=()=>{PR.name=nameI.value;scheduleSave();};
const stat=el('span','font:700 11px Arial,sans-serif;opacity:.7;min-width:5em','',bar);
mkb(bar,'❓','blue',()=>helpPop());
mkb(bar,'▶ ZAGRAJ','green',()=>{saveNow();openPlay(PR);},'font-size:15px');
const body=el('div','display:flex;flex:1;min-height:0',null,ed);
const left=el('div','flex:0 0 31%;display:flex;flex-direction:column;gap:5px;padding:5px;min-width:0;overflow:auto',null,body);
const pv=el('canvas','width:100%;aspect-ratio:4/3;display:block;border:3px solid #14102b;border-radius:8px;touch-action:none;flex:none',null,left);
el('div','font:700 10px Arial,sans-serif;opacity:.7;text-align:center','Przeciągnij duszka, aby ustawić pozycję startową',left);
const chips=el('div','display:flex;gap:5px;flex-wrap:wrap',null,left);
const lrow=el('div','display:flex;gap:5px;flex-wrap:wrap',null,left);
const palW=el('div','flex:0 0 27%;display:flex;min-width:0;border-left:2px solid #14102b;border-right:2px solid #14102b',null,body);
const catS=el('div','flex:0 0 40px;display:flex;flex-direction:column;gap:3px;padding:3px;overflow:auto',null,palW);
const palL=el('div','flex:1;overflow:auto;padding:4px;display:flex;flex-direction:column;gap:4px;min-width:0;-webkit-overflow-scrolling:touch',null,palW);
const scW=el('div','flex:1;display:flex;flex-direction:column;min-width:0',null,body);
const tool=el('div','display:none;gap:5px;align-items:center;padding:4px 6px;background:rgba(255,255,255,.1);flex:none;flex-wrap:wrap',null,scW);
const area=el('div','flex:1;overflow:auto;padding:6px;-webkit-overflow-scrolling:touch',null,scW);
[palL,area,left].forEach(x=>x.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true}));

function popup(title,fill){
 const o=el('div','position:fixed;inset:0;z-index:470;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:10px',null,document.body);
 const box=el('div','background:#241a5a;border:4px solid #14102b;border-radius:14px;padding:10px;width:min(94vw,560px);max-height:90vh;overflow:auto;display:flex;flex-direction:column;gap:8px;color:#fff;font-family:Arial,sans-serif;-webkit-overflow-scrolling:touch',null,o);
 const close=()=>o.remove();
 o.addEventListener('pointerdown',e=>{if(e.target===o)close();});
 box.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
 const h=el('div','display:flex;align-items:center;gap:8px',null,box);
 el('div','font:900 16px "Arial Black",Impact,sans-serif;color:#ffd93b;flex:1',title,h);
 mkb(h,'✕','red',close);
 fill(box,close);
 return close;
}
const dark=c=>{const n=parseInt(c.slice(1),16);return'rgb('+(((n>>16)&255)*.72|0)+','+(((n>>8)&255)*.72|0)+','+((n&255)*.72|0)+')';};
const labelOf=d=>d.txt.map(x=>typeof x==='string'?x:has(x,'b')?'<>':has(x,'var')?'[zm.]':'['+(has(x,'n')?x.n:has(x,'s')?x.s:x.v)+']').join('');
const defArgs=d=>descs(d).map(x=>has(x,'n')?x.n:has(x,'s')?x.s:has(x,'d')?x.v:has(x,'var')?((PR&&PR.vars[0])||''):null);
function mk(id){const d=D[id],b={t:id,a:defArgs(d)};if(d.shape==='c')b.c=[[]];if(d.shape==='c2')b.c=[[],[]];return b;}
function scheduleSave(){stat.textContent='...';clearTimeout(saveT);saveT=setTimeout(saveNow,500);}
function saveNow(){
 clearTimeout(saveT);if(!PR||!pid)return;
 const e=LIB.p.find(p=>p.id===pid);if(!e)return;
 e.name=PR.name||'Moja gra';e.t=Date.now();e.data=JSON.stringify(PR);saveLib();stat.textContent='✓ zapisano';
}
function changed(scroll){
 edRender();scheduleSave();
 if(scroll){const b=area.querySelector('[data-cur]');if(b&&b.scrollIntoView)b.scrollIntoView({block:'nearest'});}
}
function reachable(sp,list){
 const f=l=>{if(l===list)return true;for(const b of l)if(b.c)for(const x of b.c)if(f(x))return true;return false;};
 return sp.scripts.some(st=>f(st));
}

/* ---------- RENDEROWANIE EDYTORA ---------- */
function renderArgs(par,txt,arr){
 let k=0;
 txt.forEach(x=>{if(typeof x==='string')el('span','white-space:pre-wrap',x,par);else{renderArg(par,arr,k,x);k++;}});
}
function renderArg(par,arr,k,ds){
 const v=arr[k];
 if(v&&typeof v==='object'){renderRep(par,v,arr,k,ds);return;}
 const isB=has(ds,'b'),isD=has(ds,'d')||has(ds,'var');
 const t=isB?'':String(v==null?'':v)+(isD?' ▾':'');
 const p=el('span','background:'+(isB?'rgba(0,0,0,.28)':'#fff')+';color:'+(isB?'#fff':'#222')+';border-radius:'+(isB?'9px':'12px')+';min-width:'+(isB?'30px':'18px')+';min-height:18px;padding:1px 7px;font:700 12px Arial,sans-serif;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;'+(isB?'border:2px dashed rgba(255,255,255,.5)':''),t,par);
 p.onclick=e=>{e.stopPropagation();slotModal(arr,k,ds);};
}
function renderRep(par,o,arr,k,ds){
 const d=D[o.t];if(!d)return;
 const w=el('span','background:'+dark(CAT[d.cat][1])+';border:2px solid rgba(255,255,255,.55);border-radius:'+(d.shape==='bool'?'9px':'14px')+';padding:1px 6px;display:inline-flex;flex-wrap:wrap;align-items:center;gap:3px;color:#fff;font:700 12px Arial,sans-serif;cursor:pointer',null,par);
 if(o.t==='var')el('span','',(o.a&&o.a[0])||'?',w);else renderArgs(w,d.txt,o.a);
 w.onclick=e=>{e.stopPropagation();slotModal(arr,k,ds);};
}
function renderBlock(list,i,par){
 const b=list[i],d=D[b.t],c=CAT[d.cat][1];
 const isSel=selB&&selB.list===list&&selB.idx===i;
 const w=el('div','margin:0 0 2px',null,par);
 const row=el('div','background:'+c+';padding:5px 8px;display:flex;flex-wrap:wrap;align-items:center;gap:4px;color:#fff;font:700 12px/1.3 Arial,sans-serif;text-shadow:1px 1px 0 rgba(0,0,0,.35);cursor:pointer;border-radius:'+(d.shape==='hat'?'16px 16px 6px 6px':'6px')+(isSel?';outline:3px solid #fff':''),null,w);
 renderArgs(row,d.txt,b.a);
 row.onclick=()=>{selB={list:list,idx:i};cur={list:list,idx:i+1};edRender();};
 if(d.shape==='c'||d.shape==='c2'){
  for(let j=0;j<b.c.length;j++){
   if(j===1)el('div','background:'+c+';padding:3px 8px;font:700 12px Arial,sans-serif;border-radius:4px;margin-top:2px;color:#fff','w przeciwnym razie',w);
   const inner=el('div','margin-left:12px;border-left:8px solid '+c+';padding:3px 0 3px 4px;min-height:22px',null,w);
   renderList(b.c[j],inner);
  }
  el('div','height:9px;background:'+c+';border-radius:0 0 6px 6px;margin-top:2px;width:70%',null,w);
 }
}
function curBar(list,i,par,tail){
 const on=cur&&cur.list===list&&cur.idx===i;
 if(on){curSeen=true;const b=el('div','height:6px;background:#ffd93b;border-radius:3px;margin:2px 0;box-shadow:0 0 6px #ffd93b',null,par);b.dataset.cur='1';}
 else if(tail){const t=el('div','height:'+(list.length?'12px':'18px')+';margin:1px 0;border-radius:4px;border:1px dashed rgba(255,255,255,.2)',null,par);t.onclick=()=>{cur={list:list,idx:list.length};edRender();};}
}
function renderList(list,par){
 for(let i=0;i<list.length;i++){curBar(list,i,par,false);renderBlock(list,i,par);}
 curBar(list,list.length,par,true);
}
function edRender(){
 const sp=PR.sprites[cs];
 const st=area.scrollTop;area.innerHTML='';curSeen=false;
 if(selB&&!(selB.list[selB.idx]))selB=null;
 sp.scripts.forEach(list=>{
  const box=el('div','background:rgba(0,0,0,.22);border-radius:10px;padding:6px;margin-bottom:10px',null,area);
  renderList(list,box);
  const t=el('div','display:flex;justify-content:flex-end;margin-top:4px',null,box);
  mkb(t,'🗑 stos','red',()=>{if(!confirm('Usunąć cały stos bloków?'))return;sp.scripts=sp.scripts.filter(x=>x!==list);if(cur&&cur.list===list)cur=null;selB=null;changed();},'font-size:11px');
 });
 if(!sp.scripts.length)el('div','font:700 13px/1.5 Arial,sans-serif;opacity:.8;padding:10px','Dotknij bloku w palecie, aby zacząć. Najpierw weź blok z kategorii Zdarzenia (np. „gdy kliknięto 🏁”).',area);
 if(cur&&!curSeen)cur=null;
 area.scrollTop=st;
 /* pasek narzędzi bloku */
 tool.innerHTML='';
 if(selB){
  tool.style.display='flex';
  const b=selB.list[selB.idx];
  el('div','font:700 11px Arial,sans-serif;flex:1;min-width:60px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap','Wybrany: '+labelOf(D[b.t]),tool);
  mkb(tool,'⬆','blue',()=>moveSel(-1));mkb(tool,'⬇','blue',()=>moveSel(1));
  mkb(tool,'⧉','blue',()=>{const c=JSON.parse(JSON.stringify(b));selB.list.splice(selB.idx+1,0,c);cur={list:selB.list,idx:selB.idx+2};selB={list:selB.list,idx:selB.idx+1};changed();});
  mkb(tool,'🗑','red',()=>{const l=selB.list,i=selB.idx;l.splice(i,1);if(!l.length&&PR.sprites[cs].scripts.indexOf(l)>=0){PR.sprites[cs].scripts=PR.sprites[cs].scripts.filter(x=>x!==l);cur=null;}else cur={list:l,idx:Math.min(i,l.length)};selB=null;changed();});
  mkb(tool,'✕','blue',()=>{selB=null;edRender();});
 }else tool.style.display='none';
 rPalette();rLeft();drawPreview();
}
function moveSel(dn){
 const l=selB.list,i=selB.idx,j=i+dn;
 if(j<0||j>=l.length)return;
 if(isHat(l[0])&&(i===0||j===0))return toast('Blok zdarzenia musi być na górze stosu');
 const t=l[i];l[i]=l[j];l[j]=t;selB={list:l,idx:j};cur={list:l,idx:j+1};changed();
}
function insert(id){
 const sp=PR.sprites[cs],d=D[id],nb=mk(id);
 if(d.shape==='hat'){sp.scripts.push([nb]);cur={list:sp.scripts[sp.scripts.length-1],idx:1};}
 else{
  if(!(cur&&reachable(sp,cur.list))){sp.scripts.push([]);cur={list:sp.scripts[sp.scripts.length-1],idx:0};if(d.shape!=='stack'||true)toast('Ten stos nie ma bloku startowego (Zdarzenia)');}
  cur.list.splice(cur.idx,0,nb);
  if(nb.c)cur={list:nb.c[0],idx:0};else cur={list:cur.list,idx:cur.idx+1};
 }
 selB=null;changed(true);
}
function rPalette(){
 catS.innerHTML='';
 ORDER.forEach(k=>{
  const b=el('div','width:34px;height:34px;border-radius:50%;background:'+CAT[k][1]+';border:3px solid '+(cat===k?'#fff':'#14102b')+';display:flex;align-items:center;justify-content:center;font:900 14px Arial,sans-serif;cursor:pointer;flex:none',CAT[k][0].charAt(0),catS);
  b.title=CAT[k][0];b.onclick=()=>{cat=k;rPalette();palL.scrollTop=0;};
 });
 palL.innerHTML='';
 el('div','font:900 12px "Arial Black",Impact,sans-serif;color:'+CAT[cat][1],CAT[cat][0].toUpperCase(),palL);
 if(cat==='va'){
  mkb(palL,'＋ Nowa zmienna','green',()=>{
   const n=(prompt('Nazwa zmiennej:','wynik')||'').trim().slice(0,20);
   if(!n)return;if(PR.vars.indexOf(n)>=0||PR.vars.length>=20)return toast('Taka zmienna już jest albo limit 20');
   PR.vars.push(n);changed();
  });
  PR.vars.forEach(v=>{
   const r=el('div','display:flex;gap:5px;align-items:center;background:'+CAT.va[1]+';border-radius:6px;padding:3px 6px;font:700 12px Arial,sans-serif;color:#fff',null,palL);
   el('span','flex:1;overflow:hidden;text-overflow:ellipsis',v,r);
   mkb(r,'🗑','red',()=>{PR.vars=PR.vars.filter(x=>x!==v);changed();},'font-size:10px');
  });
 }
 Object.keys(D).filter(k=>D[k].cat===cat&&isStk(D[k])).forEach(k=>{
  const d=D[k];
  const b=el('div','background:'+CAT[cat][1]+';border-radius:'+(d.shape==='hat'?'14px 14px 6px 6px':'6px')+';padding:6px 8px;font:700 12px/1.3 Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 rgba(0,0,0,.35);cursor:pointer',labelOf(d),palL);
  b.onclick=()=>insert(k);
 });
}

/* ---------- MODALE ---------- */
function mkRep(id){const d=D[id];const b={t:id,a:defArgs(d)};return b;}
function slotModal(arr,k,ds){
 popup(has(ds,'b')?'Warunek':has(ds,'d')||has(ds,'var')?'Wybierz':'Wartość',(box,close)=>{
  const set=v=>{arr[k]=v;close();changed();};
  if(has(ds,'var')){
   PR.vars.forEach(v=>mkb(box,v,'blue',()=>set(v)));
   mkb(box,'＋ Nowa zmienna','green',()=>{const n=(prompt('Nazwa zmiennej:','wynik')||'').trim().slice(0,20);if(!n)return;if(PR.vars.indexOf(n)<0&&PR.vars.length<20)PR.vars.push(n);set(n);});
   if(!PR.vars.length)el('div','font:700 13px Arial,sans-serif;opacity:.8','Brak zmiennych. Utwórz pierwszą.',box);
   return;
  }
  if(has(ds,'d')){
   let opts=OPT[ds.d]||[];
   if(ds.d==='tc')opts=['krawędź','wskaźnik myszy'].concat(PR.sprites.map(s=>s.name));
   opts.forEach(o=>mkb(box,o,arr[k]===o?'green':'blue',()=>set(o)));
   return;
  }
  const isB=has(ds,'b');
  if(!isB){
   const cv=arr[k],inp=NOINP(el('input','font:700 18px Arial,sans-serif;border-radius:10px;border:4px solid #14102b;padding:6px 10px;-webkit-user-select:text;user-select:text',null,box));
   inp.value=(cv&&typeof cv==='object')?'':String(cv==null?'':cv);inp.maxLength=60;inp.placeholder=has(ds,'n')?'liczba':'tekst';
   if(has(ds,'n'))inp.inputMode='decimal';
   const ok=()=>{const t=inp.value;const f=parseFloat(t);set(has(ds,'n')?((isFinite(f)&&String(f)===t.trim())?f:(t===''?0:t)):t);};
   inp.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')ok();};
   mkb(box,'OK','green',ok,'font-size:15px');
  }
  const sec=(t,ids)=>{
   el('div','font:900 12px Arial,sans-serif;color:#ffd93b;margin-top:2px',t,box);
   const r=el('div','display:flex;flex-wrap:wrap;gap:5px',null,box);
   ids.forEach(id=>{
    const d=D[id];if(isB&&d.shape!=='bool')return;
    const c=el('div','background:'+dark(CAT[d.cat][1])+';border:2px solid rgba(255,255,255,.55);border-radius:'+(d.shape==='bool'?'9px':'14px')+';padding:3px 8px;font:700 12px Arial,sans-serif;cursor:pointer',labelOf(d),r);
    c.onclick=()=>set(mkRep(id));
   });
  };
  if(!isB&&PR.vars.length){
   el('div','font:900 12px Arial,sans-serif;color:#ffd93b;margin-top:2px','Zmienne',box);
   const r=el('div','display:flex;flex-wrap:wrap;gap:5px',null,box);
   PR.vars.forEach(v=>{const c=el('div','background:'+dark(CAT.va[1])+';border:2px solid rgba(255,255,255,.55);border-radius:14px;padding:3px 8px;font:700 12px Arial,sans-serif;cursor:pointer',v,r);c.onclick=()=>set({t:'var',a:[v]});});
  }
  const sub=Object.keys(D).filter(id=>isRep(D[id])&&id!=='var');
  if(!isB){sec('Operatory',sub.filter(i=>D[i].cat==='op'&&D[i].shape==='rep'));sec('Czujniki',sub.filter(i=>D[i].cat==='se'&&D[i].shape==='rep'));sec('Ruch i wygląd',sub.filter(i=>(D[i].cat==='mo'||D[i].cat==='lo')&&D[i].shape==='rep'));}
  sec('Warunki',sub.filter(i=>D[i].shape==='bool'));
  mkb(box,'✕ Wyczyść','red',()=>set(isB?null:(has(ds,'n')?ds.n:ds.s)));
 });
}
function pickCostume(cb){
 popup('Wybierz kostium',(box,close)=>{
  let tab=0,shp='circle',col=COLS[0];
  const row=el('div','display:flex;gap:6px;flex-wrap:wrap',null,box),g=el('div','display:flex;flex-wrap:wrap;gap:6px',null,box);
  const rend=()=>{
   row.innerHTML='';g.innerHTML='';
   ['Postacie','Emotki','Kształty'].forEach((n,i)=>mkb(row,n,tab===i?'green':'blue',()=>{tab=i;rend();}));
   const cell=(cos)=>{
    const d=el('div','width:56px;border:3px solid #14102b;border-radius:10px;background:rgba(255,255,255,.12);cursor:pointer;overflow:hidden',null,g);
    const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=cv.height=96;thumb(cv,cos);
    d.onclick=()=>{close();cb(cos);};
   };
   if(tab===0)BR.forEach(b=>cell({k:'b',id:b.id}));
   else if(tab===1)EMO.forEach(e=>cell({k:'e',e:e}));
   else{
    const cr=el('div','display:flex;flex-wrap:wrap;gap:5px;width:100%',null,g);
    COLS.forEach(c=>{const x=el('div','width:28px;height:28px;border-radius:50%;background:'+c+';border:3px solid '+(col===c?'#ffd93b':'#14102b')+';cursor:pointer',null,cr);x.onclick=()=>{col=c;rend();};});
    SHP.forEach(s=>cell({k:'s',shape:s,col:col}));
   }
  };
  rend();
 });
}
function spriteModal(){
 popup('Duszek',(box,close)=>{
  const sp=PR.sprites[cs];
  const draw=()=>{
   box.querySelectorAll('[data-x]').forEach(x=>x.remove());
   const mk2=(f)=>{const d=el('div','display:flex;flex-direction:column;gap:6px',null,box);d.dataset.x='1';f(d);return d;};
   mk2(d=>{
    const n=NOINP(el('input','font:700 16px Arial,sans-serif;border-radius:8px;border:3px solid #14102b;padding:4px 8px;-webkit-user-select:text;user-select:text',null,d));
    n.value=sp.name;n.maxLength=20;n.oninput=()=>{sp.name=n.value||'Duszek';changed();};
    el('div','font:900 12px Arial,sans-serif;color:#ffd93b','Kostiumy (dotknij, aby wybrać)',d);
    const g=el('div','display:flex;flex-wrap:wrap;gap:6px',null,d);
    sp.cos.forEach((c,i)=>{
     const x=el('div','width:56px;border:3px solid '+(sp.ci===i?'#ffd93b':'#14102b')+';border-radius:10px;background:rgba(255,255,255,.12);position:relative;cursor:pointer',null,g);
     const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,x);cv.width=cv.height=96;thumb(cv,c);
     el('div','position:absolute;left:2px;top:0;font:900 11px Arial,sans-serif',String(i+1),x);
     x.onclick=()=>{sp.ci=i;changed();draw();};
     if(sp.cos.length>1){const r=el('div','position:absolute;right:0;top:0;background:#c02a2a;border-radius:0 6px 0 6px;font:900 11px Arial,sans-serif;padding:0 5px','✕',x);r.onclick=e=>{e.stopPropagation();sp.cos.splice(i,1);sp.ci=clamp(sp.ci,0,sp.cos.length-1);changed();draw();};}
    });
    if(sp.cos.length<12)mkb(g,'＋','green',()=>pickCostume(c=>{sp.cos.push(c);sp.ci=sp.cos.length-1;changed();draw();}),'font-size:20px;width:56px');
    const r=el('div','display:flex;align-items:center;gap:8px',null,d);
    el('span','font:700 13px Arial,sans-serif;min-width:6em','Rozmiar '+sp.size+'%',r);
    const sl=el('input','flex:1;accent-color:#ffd93b',null,r);sl.type='range';sl.min=20;sl.max=300;sl.value=sp.size;
    sl.oninput=()=>{sp.size=+sl.value;r.firstChild.textContent='Rozmiar '+sp.size+'%';changed();};
    const r2=el('div','display:flex;gap:6px;flex-wrap:wrap;align-items:center',null,d);
    el('span','font:700 13px Arial,sans-serif','Obrót:',r2);
    ['all','lr','none'].forEach(k=>mkb(r2,RSL[k],sp.rs===k?'green':'blue',()=>{sp.rs=k;changed();draw();}));
    const r3=el('div','display:flex;gap:6px;flex-wrap:wrap',null,d);
    mkb(r3,'Widoczny: '+(sp.vis?'TAK':'NIE'),sp.vis?'green':'blue',()=>{sp.vis=!sp.vis;changed();draw();});
    mkb(r3,'⧉ Duplikuj duszka','blue',()=>{if(PR.sprites.length>=12)return toast('Limit 12 duszków');const c=JSON.parse(JSON.stringify(sp));c.name=(sp.name+' 2').slice(0,20);PR.sprites.push(c);cs=PR.sprites.length-1;close();changed();});
    if(PR.sprites.length>1)mkb(r3,'🗑 Usuń duszka','red',()=>{if(!confirm('Usunąć duszka „'+sp.name+'”?'))return;PR.sprites.splice(cs,1);cs=0;cur=null;selB=null;close();changed();});
   });
  };
  draw();
 });
}
function bgModal(){
 popup('Tła sceny',(box,close)=>{
  const draw=()=>{
   box.querySelectorAll('[data-x]').forEach(x=>x.remove());
   const d=el('div','display:flex;flex-direction:column;gap:6px',null,box);d.dataset.x='1';
   el('div','font:900 12px Arial,sans-serif;color:#ffd93b','Twoje tła (numer = użyj w bloku „zmień tło na”)',d);
   const g=el('div','display:flex;flex-wrap:wrap;gap:6px',null,d);
   PR.bds.forEach((bi,i)=>{
    const x=el('div','width:92px;border:3px solid '+(PR.bdi===i?'#ffd93b':'#14102b')+';border-radius:8px;position:relative;cursor:pointer;overflow:hidden',null,g);
    const cv=el('canvas','width:100%;aspect-ratio:4/3;display:block',null,x);cv.width=240;cv.height=180;const c=cv.getContext('2d');c.scale(.5,.5);drawBG(c,bi);
    el('div','position:absolute;left:3px;top:0;font:900 12px Arial,sans-serif;text-shadow:1px 1px 0 #000',(i+1)+'. '+BGS[bi].n,x);
    x.onclick=()=>{PR.bdi=i;changed();draw();};
    if(PR.bds.length>1){const r=el('div','position:absolute;right:0;top:0;background:#c02a2a;font:900 11px Arial,sans-serif;padding:0 5px','✕',x);r.onclick=e=>{e.stopPropagation();PR.bds.splice(i,1);PR.bdi=clamp(PR.bdi,0,PR.bds.length-1);changed();draw();};}
   });
   if(PR.bds.length<10){
    el('div','font:900 12px Arial,sans-serif;color:#ffd93b;margin-top:4px','Dodaj tło',d);
    const g2=el('div','display:flex;flex-wrap:wrap;gap:6px',null,d);
    BGS.forEach((b,i)=>{
     const x=el('div','width:70px;border:3px solid #14102b;border-radius:8px;cursor:pointer;overflow:hidden;position:relative',null,g2);
     const cv=el('canvas','width:100%;aspect-ratio:4/3;display:block',null,x);cv.width=140;cv.height=105;const c=cv.getContext('2d');c.scale(140/480,140/480);drawBG(c,i);
     el('div','position:absolute;left:2px;bottom:0;font:900 10px Arial,sans-serif;text-shadow:1px 1px 0 #000',b.n,x);
     x.onclick=()=>{PR.bds.push(i);changed();draw();};
    });
   }
  };
  draw();
 });
}
function helpPop(){
 popup('Jak to działa?',box=>{
  ['Dotknij bloku w palecie: doda się w miejscu żółtego paska (kursora).','Zacznij od kategorii Zdarzenia, np. „gdy kliknięto 🏁”, a potem dodawaj bloki pod nim.','Bloki „powtórz”, „zawsze” i „jeśli” mają środek: nowe bloki lądują w środku. Dotknij przerywanej ramki pod blokiem, aby wyjść.','Dotknij białego pola w bloku, aby wpisać wartość albo wstawić blok (losowa liczba, zmienna, x duszka, warunki).','Dotknij bloku, aby go wybrać: pasek na górze pozwala przesunąć ⬆⬇, skopiować ⧉ lub usunąć 🗑.','Przeciągnij duszka na scenie, aby ustawić jego pozycję startową. ✎ edytuje kostiumy, 🖼 zmienia tła.','W grze: strzałki, spacja (przycisk A) i B. Gra zapisuje się sama.'].forEach(t=>el('div','font:700 13px/1.45 Arial,sans-serif;background:rgba(0,0,0,.3);border-radius:8px;padding:6px 8px','• '+t,box));
 });
}

/* ---------- LEWA KOLUMNA I PODGLĄD ---------- */
function rLeft(){
 chips.innerHTML='';
 PR.sprites.forEach((s,i)=>{
  const c=el('div','width:44px;border:3px solid '+(i===cs?'#ffd93b':'#14102b')+';border-radius:8px;background:rgba(255,255,255,.12);cursor:pointer;overflow:hidden;text-align:center',null,chips);
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,c);cv.width=cv.height=96;thumb(cv,s.cos[Math.min(s.ci,s.cos.length-1)]);
  el('div','font:700 8px Arial,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',s.name,c);
  c.onclick=()=>{cs=i;cur=null;selB=null;edRender();};
 });
 lrow.innerHTML='';
 mkb(lrow,'＋ duszek','green',()=>{if(PR.sprites.length>=12)return toast('Limit 12 duszków');pickCostume(c=>{PR.sprites.push(newSprite(c,'Duszek '+(PR.sprites.length+1),0,0));cs=PR.sprites.length-1;cur=null;selB=null;changed();});});
 mkb(lrow,'✎ duszek','blue',spriteModal);
 mkb(lrow,'🖼 tło','blue',bgModal);
}
function drawPreview(){
 const dp=Math.min(devicePixelRatio||1,2),w=pv.clientWidth||240;
 if(pv.width!==Math.round(w*dp)){pv.width=Math.round(w*dp);pv.height=Math.round(w*dp*.75);}
 const c=pv.getContext('2d');c.setTransform(pv.width/480,0,0,pv.width/480,0,0);
 drawBG(c,PR.bds[PR.bdi]);
 PR.sprites.forEach(s=>{if(s.vis)drawSprite(c,s);});
 const s=PR.sprites[cs];
 c.strokeStyle='#ffd93b';c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.arc(240+s.x,180-s.y,26*s.size/100+5,0,7);c.stroke();c.setLineDash([]);
}
let drag=-1;
const pvPos=e=>{const r=pv.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*480-240,y:180-(e.clientY-r.top)/r.height*360};};
pv.addEventListener('pointerdown',e=>{
 e.preventDefault();const p=pvPos(e);drag=-1;
 for(let i=PR.sprites.length-1;i>=0;i--){const s=PR.sprites[i];if(Math.hypot(p.x-s.x,p.y-s.y)<26*s.size/100+8){drag=i;break;}}
 if(drag>=0){try{pv.setPointerCapture(e.pointerId);}catch(x){}if(cs!==drag){cs=drag;cur=null;selB=null;edRender();}}
});
pv.addEventListener('pointermove',e=>{
 if(drag<0)return;e.preventDefault();const p=pvPos(e),s=PR.sprites[drag];
 s.x=clamp(Math.round(p.x),-240,240);s.y=clamp(Math.round(p.y),-180,180);drawPreview();scheduleSave();
});
const dEnd=()=>{drag=-1;};pv.addEventListener('pointerup',dEnd);pv.addEventListener('pointercancel',dEnd);
addEventListener('resize',()=>{if(edOpen&&PR)drawPreview();});

function openEditor(id){
 const p=loadProj(id);if(!p)return toast('Nie udało się wczytać gry');
 PR=p;pid=id;cs=0;cat='ev';cur=null;selB=null;edOpen=true;duck();
 ed.style.display='flex';nameI.value=PR.name;stat.textContent='';
 edRender();
}
function closeEditor(){
 saveNow();ed.style.display='none';edOpen=false;duck();PR=null;pid=null;
 state='select';show('gml');libRender();
}

/* ---------- EKRAN BIBLIOTEKI ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='gml';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="gmb">◀</button><div class="h2 ol">🧩 KREATOR GIER</div></div><div id="gmt" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"></div><div id="gmg" style="width:100%;max-width:860px;overflow:auto;max-height:70vh;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(44vh,220px),1fr));gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
q('gmb').onclick=()=>{state='menu';show('menu');};
function exportCode(id){
 const p=loadProj(id);if(!p)return;
 const code='BGM1:'+btoa(unescape(encodeURIComponent(JSON.stringify(p))));
 try{navigator.clipboard.writeText(code).then(()=>toast('Kod gry skopiowany'),()=>prompt('Skopiuj kod gry:',code));}catch(e){prompt('Skopiuj kod gry:',code);}
}
function importCode(){
 const t=(prompt('Wklej kod gry (zaczyna się od BGM1:)','')||'').trim();
 if(!t)return;
 if(t.indexOf('BGM1:')!==0||t.length>400000)return toast('To nie jest kod gry');
 try{
  const p=cleanProject(JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))));
  if(!p)throw 0;
  if(LIB.p.length>=40)return toast('Limit 40 gier');
  addProj(p);libRender();toast('Wczytano grę: '+p.name);
 }catch(e){toast('Nie udało się wczytać kodu');}
}
function libRender(){
 const T=q('gmt'),G2=q('gmg');T.innerHTML='';G2.innerHTML='';
 mkb(T,'＋ NOWA GRA','green',()=>{if(LIB.p.length>=40)return toast('Limit 40 gier');const e=addProj(newProject('Moja gra '+(LIB.p.length+1)));openEditor(e.id);},'font-size:15px');
 mkb(T,'📚 SZABLON: Łap gwiazdki','blue',()=>{if(LIB.p.length>=40)return toast('Limit 40 gier');const e=addProj(tplCatch());libRender();toast('Dodano szablon. Dotknij ✎, aby go obejrzeć.');},'font-size:13px');
 mkb(T,'📥 WCZYTAJ KOD','blue',importCode,'font-size:13px');
 if(!LIB.p.length)el('div','grid-column:1/-1;text-align:center;font:700 15px/1.5 Arial,sans-serif;color:#fff;opacity:.85;padding:20px','Nie masz jeszcze gier. Dotknij „NOWA GRA” albo wczytaj szablon.',G2);
 LIB.p.forEach(e=>{
  const d=el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#3a4a9a,#1a2460);padding:8px;display:flex;flex-direction:column;gap:5px;color:#fff;text-shadow:1px 1px 0 #14102b',null,G2);
  el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',e.name,d);
  let ns=0;try{ns=(JSON.parse(e.data).sprites||[]).length;}catch(x){}
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.85','Duszki: '+ns+' • '+new Date(e.t).toLocaleDateString(),d);
  const r=el('div','display:flex;gap:5px;flex-wrap:wrap',null,d);
  mkb(r,'▶','green',()=>{const p=loadProj(e.id);if(p)openPlay(p);});
  mkb(r,'✎','blue',()=>openEditor(e.id));
  mkb(r,'📋 KOD','blue',()=>exportCode(e.id),'font-size:11px');
  mkb(r,'⧉','blue',()=>{const p=loadProj(e.id);if(!p||LIB.p.length>=40)return;p.name=(p.name+' (kopia)').slice(0,30);addProj(p);libRender();});
  mkb(r,'🗑','red',()=>{if(!confirm('Usunąć grę „'+e.name+'”?'))return;LIB.p=LIB.p.filter(x=>x.id!==e.id);saveLib();libRender();});
 });
}

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','🧩 KREATOR GIER',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('gml');libRender();};
})();
