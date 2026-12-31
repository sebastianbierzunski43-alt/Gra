(function(){
if(window.__p101)return;window.__p101=1;
const K='brawlPad1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const DEFS={pad:1,vib:1,dz:.2,look:1,kbOn:1,kbNav:1,pb:{atk:7,sup:6,gad:5,emo:3,pau:9},kb:{up:'arrowup',down:'arrowdown',left:'arrowleft',right:'arrowright',atk:' ',sup:'shift',gad:'c',emo:'v',pau:'p'}};
function load(){
 const o=jget(K,{}),d=JSON.parse(JSON.stringify(DEFS));
 if(o&&typeof o==='object'){
  ['pad','vib','kbOn','kbNav'].forEach(k=>{if(o[k]===0||o[k]===1)d[k]=o[k];});
  if(typeof o.dz==='number')d.dz=cl(o.dz,.05,.45);
  if(typeof o.look==='number')d.look=cl(o.look,.4,2.5);
  if(o.pb)for(const a in d.pb)if(Number.isInteger(o.pb[a])&&o.pb[a]>=0&&o.pb[a]<17)d.pb[a]=o.pb[a];
  if(o.kb)for(const a in d.kb)if(typeof o.kb[a]==='string'&&o.kb[a].length>0&&o.kb[a].length<=12)d.kb[a]=o.kb[a];
 }
 return d;
}
let S=load();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};
const ED=t=>{
 if(!t||t.nodeType!==1)return false;
 const n=t.tagName;
 if(n==='TEXTAREA'||t.isContentEditable)return true;
 return n==='INPUT'&&!/^(button|checkbox|radio|range|submit|reset|file|image|color)$/i.test(t.type||'text');
};
const inGame=()=>{try{return typeof G!=='undefined'&&G&&typeof P!=='undefined'&&P&&state==='play';}catch(e){return false;}};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147483200;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* ---------- ZDARZENIA KLAWISZY ---------- */
function sk(key,down){
 const ev=new KeyboardEvent(down?'keydown':'keyup',{key:key,code:key.length===1?'Key'+key.toUpperCase():key,bubbles:true,cancelable:true});
 ev.__q101=1;
 try{document.dispatchEvent(ev);}catch(e){}
}
const tap=key=>{sk(key,true);setTimeout(()=>sk(key,false),70);};
const KM={up:'w',down:'s',left:'a',right:'d'};

/* ---------- NAWIGACJA PO MENU: RAMKA ---------- */
const ring=el('div','position:fixed;z-index:2147483100;pointer-events:none;border:4px solid #ffd93b;border-radius:14px;box-shadow:0 0 0 2px #14102b,0 0 16px #ffd93b;display:none;transition:left .06s,top .06s,width .06s,height .06s',null,document.body);
let foc=null,ringOn=false,lastC=[0,0],navDir='',navT=0;
function layer(){
 let best=null,bz=-1;
 for(const e of document.body.children){
  if(e===ring||e.nodeType!==1)continue;
  const cs=getComputedStyle(e);
  if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden')continue;
  const z=parseInt(cs.zIndex)||0;
  if(z<200||e.offsetWidth<240||e.offsetHeight<120)continue;
  if(z>=bz){bz=z;best=e;}
 }
 if(best)return best;
 return document.querySelector('.screen.on')||document.getElementById('menu')||document.body;
}
function cands(root){
 const out=[];
 root.querySelectorAll('*').forEach(e=>{
  if(e===ring)return;
  const t=e.tagName;let ok=false;
  if(t==='BUTTON'&&!e.disabled)ok=true;
  else if(t==='INPUT'&&/^(range|checkbox)$/.test(e.type))ok=true;
  else if(e.getAttribute('role')==='button')ok=true;
  else if(typeof e.onclick==='function')ok=true;
  if(!ok)return;
  const r=e.getBoundingClientRect();
  if(r.width<10||r.height<10)return;
  const cs=getComputedStyle(e);
  if(cs.visibility==='hidden'||cs.pointerEvents==='none'||cs.display==='none')return;
  out.push({e:e,r:r});
 });
 return out;
}
const ctr=r=>[r.left+r.width/2,r.top+r.height/2];
function showRing(){
 if(!foc||!ringOn||!document.body.contains(foc)){ring.style.display='none';return;}
 const r=foc.getBoundingClientRect();
 if(r.width<4||r.height<4){ring.style.display='none';return;}
 ring.style.display='block';
 ring.style.left=(r.left-4)+'px';ring.style.top=(r.top-4)+'px';ring.style.width=(r.width)+'px';ring.style.height=(r.height)+'px';
 lastC=ctr(r);
}
function setFocus(e){
 foc=e;ringOn=true;
 try{e.scrollIntoView({block:'nearest',inline:'nearest'});}catch(x){}
 showRing();
}
function reselect(){
 const C=cands(layer());
 if(!C.length){foc=null;ring.style.display='none';return;}
 let b=null,bd=1e9;
 for(const c of C){const m=ctr(c.r),d=Math.hypot(m[0]-lastC[0],m[1]-lastC[1]);if(d<bd){bd=d;b=c;}}
 if(b)setFocus(b.e);
}
function initial(C){
 const pl=C.find(c=>c.e.id==='play');
 if(pl)return pl;
 let b=null,bs=1e9;
 for(const c of C){const m=ctr(c.r),s=m[1]*2+m[0];if(s<bs){bs=s;b=c;}}
 return b;
}
function move(dx,dy){
 const C=cands(layer());
 if(!C.length)return;
 let cur=foc&&C.find(c=>c.e===foc);
 if(!cur){const b=initial(C);if(b)setFocus(b.e);return;}
 if(foc.tagName==='INPUT'&&foc.type==='range'&&dx){
  const mn=+foc.min||0,mx=+foc.max||100,st=Math.max(+foc.step||1,(mx-mn)/20);
  foc.value=cl(+foc.value+dx*st,mn,mx);
  foc.dispatchEvent(new Event('input',{bubbles:true}));foc.dispatchEvent(new Event('change',{bubbles:true}));
  return;
 }
 const m0=ctr(cur.r);let best=null,bs=1e9;
 for(const c of C){
  if(c===cur)continue;
  const m=ctr(c.r),ox=m[0]-m0[0],oy=m[1]-m0[1];
  let pr,sc;
  if(dx){pr=ox*dx;sc=Math.abs(oy);}else{pr=oy*dy;sc=Math.abs(ox);}
  if(pr<=4)continue;
  const s=pr+sc*2.2;
  if(s<bs){bs=s;best=c;}
 }
 if(best)setFocus(best.e);
}
function activate(){
 if(!foc||!document.body.contains(foc)){reselect();return;}
 if(foc.tagName==='INPUT'&&foc.type==='range')return;
 const r=foc.getBoundingClientRect();lastC=ctr(r);
 foc.click();
 setTimeout(()=>{if(!foc||!document.body.contains(foc)||foc.getBoundingClientRect().width<4)reselect();else showRing();},260);
}
const BACK=[/^(◀|✕|✖|×)/,/^(ZAMKNIJ|ANULUJ|WRÓĆ|WZNÓW|POMIŃ)/i,/^OK/i];
function back(){
 const L=layer(),C=cands(L);
 for(const re of BACK){
  const b=C.find(c=>re.test((c.e.textContent||'').trim()));
  if(b){b.e.click();setTimeout(()=>{reselect();},260);return true;}
 }
 return false;
}
function scrollBy(dy){
 let e=foc;
 const sp=x=>{while(x&&x!==document.body){const cs=getComputedStyle(x);if(/(auto|scroll)/.test(cs.overflowY)&&x.scrollHeight>x.clientHeight+4)return x;x=x.parentElement;}return null;};
 let s=e?sp(e):null;
 if(!s){const L=layer();s=[...L.querySelectorAll('*')].find(x=>{const cs=getComputedStyle(x);return /(auto|scroll)/.test(cs.overflowY)&&x.scrollHeight>x.clientHeight+4&&x.clientHeight>60;})||null;}
 if(s){s.scrollTop+=dy;showRing();}
}
function startOrResume(){
 const m=document.getElementById('menu');
 if(m&&m.classList.contains('on')){const p=document.getElementById('play');if(p){p.click();return;}}
 back();
}
addEventListener('pointerdown',()=>{ringOn=false;ring.style.display='none';},true);

/* ---------- WALKA ---------- */
let gpMove=false,gpAim=false,aimAng=0,aimMag=0,mode='kb',atkT=0,prevAtk=false,kAtk=false;
function fireAtk(){
 if(!inGame())return;
 try{
  if(gpAim&&mode==='pad')doFire('atk',true,aimAng,P.d.rng*(.45+.55*aimMag));
  else doFire('atk',false,0,0);
 }catch(e){}
}
function fireSup(){
 if(!inGame())return;
 try{
  if(gpAim)doFire('sup',true,aimAng,P.d.rng*(.45+.55*aimMag));
  else doFire('sup',false,0,0);
 }catch(e){}
}
function stick(x,y){
 const m=Math.hypot(x,y);
 if(m<S.dz)return[0,0,0];
 const f=Math.min(1,(m-S.dz)/(1-S.dz));
 return[x/m*f,y/m*f,f];
}
const _h=hurt;
let lastRum=0;
hurt=function(e,dmg){
 const r=_h.apply(this,arguments);
 try{
  if(S.vib&&S.pad&&G&&P&&e===P&&dmg>0){
   const n=performance.now();
   if(n-lastRum>90){
    lastRum=n;const g=pad();
    if(g&&g.vibrationActuator&&g.vibrationActuator.playEffect)g.vibrationActuator.playEffect('dual-rumble',{startDelay:0,duration:cl(60+dmg/8,60,300),weakMagnitude:.35,strongMagnitude:dmg>1000?.9:.5}).catch(()=>{});
   }
  }
 }catch(e){}
 return r;
};

/* ---------- PĘTLA PADA ---------- */
let prev=[],last=performance.now(),listenPad=null,listenKey=null;
const PADN=['A','B','X','Y','LB','RB','LT','RT','Wstecz','Start','L3','R3','↑','↓','←','→','Home'];
function pad(){
 const l=navigator.getGamepads?navigator.getGamepads():[];
 for(const g of l)if(g&&g.connected)return g;
 return null;
}
function tick(now){
 requestAnimationFrame(tick);
 const dt=Math.min(.1,(now-last)/1000);last=now;
 const ig=inGame();
 if(ring.style.display==='block'||ringOn)showRing();
 if(ig&&ringOn){ringOn=false;ring.style.display='none';}
 if(ig&&kAtk&&now-atkT>140){atkT=now;mode='kb';fireAtk();}
 const g=S.pad?pad():null;
 if(!g){
  if(gpMove){try{joy.x=0;joy.y=0;}catch(e){}gpMove=false;}
  if(gpAim){try{aim.on=false;}catch(e){}gpAim=false;}
  prev=[];return;
 }
 const b=i=>{const x=g.buttons[i];return!!x&&(x.pressed||x.value>.5);};
 const bs=g.buttons.map((x,i)=>b(i));
 const edge=i=>bs[i]&&!prev[i];
 let any=false;
 if(listenPad){
  for(let i=0;i<bs.length;i++)if(edge(i)){
   S.pb[listenPad]=i;save();toast('Przypisano: '+PADN[i]);listenPad=null;any=true;rebuildCard();break;
  }
  prev=bs;return;
 }
 for(let i=0;i<bs.length;i++)if(edge(i))any=true;
 const L=stick(g.axes[0]||0,g.axes[1]||0),R=stick(g.axes[2]||0,g.axes[3]||0);
 if(any||L[2]>0||R[2]>0)mode='pad';
 if(ig){
  if(!joy.on){
   let jx=L[0],jy=L[1],act=L[2]>0;
   if(!act){
    const dx=(bs[15]?1:0)-(bs[14]?1:0),dy=(bs[13]?1:0)-(bs[12]?1:0);
    if(dx||dy){const m=Math.hypot(dx,dy);jx=dx/m;jy=dy/m;act=true;}
   }
   if(act){joy.x=jx;joy.y=jy;gpMove=true;}
   else if(gpMove){joy.x=0;joy.y=0;gpMove=false;}
  }
  if(G.fps){
   G.yaw+=R[0]*dt*3.4*S.look;
   if(gpAim){aim.on=false;gpAim=false;}
  }else if(R[2]>.35){
   aimAng=Math.atan2(R[1],R[0]);aimMag=R[2];
   aim.on=true;aim.ang=aimAng;aim.kind='atk';aim.drag=true;aim.dist=R[2]*160;gpAim=true;
   try{P.ang=aimAng;}catch(e){}
  }else if(gpAim){aim.on=false;aim.drag=false;gpAim=false;}
  const ad=bs[S.pb.atk]||bs[0];
  if(ad&&(!prevAtk||now-atkT>140)){atkT=now;fireAtk();}
  prevAtk=!!ad;
  if(edge(S.pb.sup)||edge(2))fireSup();
  if(edge(S.pb.gad)||edge(1))tap('q');
  if(edge(S.pb.emo))tap('x');
  if(edge(S.pb.pau))tap('Escape');
 }else{
  if(gpMove){try{joy.x=0;joy.y=0;}catch(e){}gpMove=false;}
  if(gpAim){try{aim.on=false;}catch(e){}gpAim=false;}
  let dx=0,dy=0;
  if(bs[14]||L[0]<-.5)dx=-1;else if(bs[15]||L[0]>.5)dx=1;
  else if(bs[12]||L[1]<-.5)dy=-1;else if(bs[13]||L[1]>.5)dy=1;
  const dir=dx+','+dy;
  if(dx||dy){
   if(dir!==navDir){navDir=dir;navT=now+380;ringOn=true;move(dx,dy);}
   else if(now>navT){navT=now+130;move(dx,dy);}
  }else navDir='';
  if(Math.abs(R[1])>0)scrollBy(R[1]*dt*900);
  if(edge(0)){if(!ringOn||!foc){ringOn=true;reselect();if(!foc){const C=cands(layer()),i=initial(C);if(i)setFocus(i.e);}}else activate();}
  if(edge(1))back();
  if(edge(9))startOrResume();
 }
 prev=bs;
}
requestAnimationFrame(tick);
addEventListener('gamepadconnected',e=>{toast('🎮 Podłączono pad: '+String(e.gamepad.id).slice(0,40));rebuildCard();});
addEventListener('gamepaddisconnected',()=>{toast('Pad rozłączony');rebuildCard();});

/* ---------- KLAWIATURA ---------- */
const held={};
const actionOf=k=>{for(const a in S.kb)if(S.kb[a]===k)return a;return null;};
addEventListener('keydown',e=>{
 if(e.__q101)return;
 const k=e.key.toLowerCase();
 if(listenKey){
  e.preventDefault();
  if(k==='escape'){listenKey=null;toast('Anulowano');rebuildCard();return;}
  S.kb[listenKey]=k;save();toast('Przypisano: '+keyLabel(k));listenKey=null;rebuildCard();return;
 }
 if(ED(e.target))return;
 if(inGame()){
  if(!S.kbOn)return;
  const a=actionOf(k);if(!a)return;
  if(KM[a]){
   if(G.fps)return;
   if(!held[k]){held[k]=a;sk(KM[a],true);}
   e.preventDefault();return;
  }
  e.preventDefault();
  if(a==='atk'){kAtk=true;if(!e.repeat){mode='kb';atkT=performance.now();fireAtk();}return;}
  if(e.repeat)return;
  if(a==='sup')tap('e');else if(a==='gad')tap('q');else if(a==='emo')tap('x');else if(a==='pau')tap('Escape');
 }else if(S.kbNav){
  if(k==='arrowleft'||k==='arrowright'||k==='arrowup'||k==='arrowdown'){
   e.preventDefault();ringOn=true;
   move(k==='arrowleft'?-1:k==='arrowright'?1:0,k==='arrowup'?-1:k==='arrowdown'?1:0);
  }else if(k==='enter'&&ringOn&&foc){e.preventDefault();activate();}
  else if(k==='backspace'){if(back())e.preventDefault();}
 }
},true);
addEventListener('keyup',e=>{
 if(e.__q101)return;
 const k=e.key.toLowerCase();
 if(held[k]){sk(KM[held[k]],false);delete held[k];}
 if(S.kb.atk===k)kAtk=false;
},true);
addEventListener('blur',()=>{for(const k in held){sk(KM[held[k]],false);delete held[k];}kAtk=false;});

/* ---------- USTAWIENIA ---------- */
const stb=document.getElementById('stb');
const AL={atk:'Atak',sup:'Super',gad:'Gadżet',emo:'Emotki',pau:'Pauza'};
const KL={up:'Ruch: góra',down:'Ruch: dół',left:'Ruch: lewo',right:'Ruch: prawo',atk:'Atak (auto-cel)',sup:'Super',gad:'Gadżet',emo:'Emotki',pau:'Pauza'};
function keyLabel(k){
 const m={' ':'Spacja',arrowup:'↑',arrowdown:'↓',arrowleft:'←',arrowright:'→',shift:'Shift',control:'Ctrl',alt:'Alt',enter:'Enter',tab:'Tab',backspace:'Backspace'};
 if(m[k])return m[k];
 return k.length===1?k.toUpperCase():k.charAt(0).toUpperCase()+k.slice(1);
}
function rebuildCard(){const c=document.getElementById('padcard');if(c&&stb){const st=c.parentElement?c.parentElement.scrollTop:0;c.remove();card();}}
function card(){
 if(!stb||stb.querySelector('#padcard'))return;
 const c=el('div','flex:1 1 320px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='padcard';
 const TX='font:700 min(3.6vh,14px) Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎮 PAD I KLAWIATURA',c);
 const g=pad();
 el('div',TX+';color:'+(g?'#8aff56':'#ffb066'),g?'Pad: '+String(g.id).slice(0,48):'Pad: niepodłączony (podłącz i naciśnij dowolny przycisk)',c);
 const bt=(txt,cls,fn,css)=>{const b=el('button','font-size:min(3.6vh,13px);padding:.25em .6em;border-bottom-width:5px;'+(css||''),txt,c);b.className='btn small '+cls;b.onclick=fn;return b;};
 const tg=(txt,key)=>bt(txt+': '+(S[key]?'WŁ':'WYŁ'),S[key]?'green':'blue',()=>{S[key]=S[key]?0:1;save();rebuildCard();});
 tg('Obsługa pada','pad');tg('Wibracje','vib');tg('Klawisze dodatkowe w meczu','kbOn');tg('Nawigacja po menu klawiaturą','kbNav');
 const sl=(label,min,max,val,fmt,on)=>{
  const r=el('div','display:flex;align-items:center;gap:8px',null,c);
  el('span',TX+';min-width:7.5em',label,r);
  const i=el('input','flex:1;min-width:60px;accent-color:#ffd93b','',r);i.type='range';i.min=min;i.max=max;i.value=val;
  const v=el('span',TX+';min-width:3em;text-align:right','',r);
  const u=()=>{v.textContent=fmt(+i.value);};u();
  i.oninput=()=>{u();on(+i.value);};
 };
 sl('Martwa strefa',5,45,Math.round(S.dz*100),v=>v+'%',v=>{S.dz=v/100;save();});
 sl('Widok w FPS',40,250,Math.round(S.look*100),v=>v+'%',v=>{S.look=v/100;save();});
 el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#7ad8ff;margin-top:4px','Przyciski pada',c);
 Object.keys(AL).forEach(a=>{
  const r=el('div','display:flex;align-items:center;gap:8px',null,c);
  el('span',TX+';flex:1',AL[a]+': '+PADN[S.pb[a]],r);
  const b=el('button','font-size:min(3.4vh,12px);padding:.2em .6em;border-bottom-width:4px',listenPad===a?'naciśnij przycisk...':'Przypisz',r);b.className='btn small blue';
  b.onclick=()=>{listenKey=null;listenPad=a;toast('Naciśnij przycisk na padzie');rebuildCard();};
 });
 el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#fff;opacity:.8','Dodatkowo: A i RT = atak, X = super, B = gadżet. W menu: krzyżak lub lewy drążek = ruch ramki, A = wybierz, B = wstecz, prawy drążek = przewijanie, Start = GRAJ lub wznów.',c);
 el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#7ad8ff;margin-top:4px','Klawisze dodatkowe',c);
 Object.keys(KL).forEach(a=>{
  const r=el('div','display:flex;align-items:center;gap:8px',null,c);
  el('span',TX+';flex:1',KL[a]+': '+keyLabel(S.kb[a]),r);
  const b=el('button','font-size:min(3.4vh,12px);padding:.2em .6em;border-bottom-width:4px',listenKey===a?'naciśnij klawisz...':'Przypisz',r);b.className='btn small blue';
  b.onclick=()=>{listenPad=null;listenKey=a;toast('Naciśnij klawisz (Esc anuluje)');rebuildCard();};
 });
 bt('↺ PRZYWRÓĆ DOMYŚLNE','red',()=>{S=JSON.parse(JSON.stringify(DEFS));save();rebuildCard();},'align-self:flex-start');
 el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#fff;opacity:.8','Oryginalne klawisze (WASD, E, Q, X, Esc, mysz) nadal działają. Klawisze dodatkowe są do nich dołączone.',c);
}
if(stb){new MutationObserver(card).observe(stb,{childList:true});card();}
})();
