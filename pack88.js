(function(){
if(window.__p88)return;window.__p88=1;
const K='brawlBoombox1',TOTAL=512;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const SCL={min:[0,2,3,5,7,8,10],maj:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],phr:[0,1,4,5,7,8,10],har:[0,2,3,5,7,8,11],lyd:[0,2,4,6,7,9,11]};
const BP={eighth:[0,2,4,6,8,10,12,14],quarter:[0,4,8,12],funk:[0,3,6,8,11,14],oct:[0,2,4,6,8,10,12,14],half:[0,8],sparse:[0,6,10],off:[2,6,10,14]};
const DEFBP={four:'off',rock:'eighth',hip:'sparse',chill:'sparse',break:'funk',funk:'funk',latin:'quarter',march:'quarter',disco:'oct',none:'half'};
const DR={
 four:{k:'x...x...x...x...',s:'....x.......x...',c:1,h:'..o...o...o...o.',v:1},
 rock:{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',v:1},
 hip:{k:'x.....x...x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',v:.9},
 chill:{k:'x.....x.........',s:'....x.......x...',h:'..x...x...x...x.',v:.6},
 break:{k:'x..x..x...x..x..',s:'....x..x....x...',h:'x.x.x.x.x.x.x.x.',v:1},
 funk:{k:'x..x...x..x.....',s:'....x..x.x..x...',h:'x.x.x.x.x.x.x.x.',v:.95},
 latin:{k:'x.......x.......',s:'',h:'x.x.x.x.x.x.x.x.',t:'x..x..x.x..x..x.',v:.8},
 march:{k:'x...x...x...x...',s:'....x.......x...',h:'',v:1},
 disco:{k:'x...x...x...x...',s:'....x.......x...',c:1,h:'..o...o...o...o.',v:1}
};
/* nazwa, gatunek, bpm, root MIDI, skala, progresja, seed, lead, bas, perkusja, gęstość, opcje */
const TR=[
['Neon Rush','Elektro',128,57,'min',[0,5,2,6],101,'saw','saw','four',.42,{}],
['Arena Anthem','Epic',112,50,'min',[0,5,6,4],102,'saw','saw','rock',.35,{pd:1}],
['Gem Hunter','8-bit',140,60,'maj',[0,4,5,3],103,'chip','sq','four',.5,{pent:1}],
['Showdown Dust','Western',96,52,'mix',[0,3,4,0],104,'pluck','tri','rock',.3,{}],
['Midnight Lobby','Chill',84,57,'dor',[0,3,6,4],105,'bell','sine','chill',.3,{pd:1}],
['Brawl Beat','Hip-hop',90,55,'min',[0,6,5,6],106,'pluck','sine','hip',.32,{}],
['Turbo Scooter','Elektro',140,62,'min',[0,2,5,6],107,'saw','saw','four',.5,{}],
['Cyber Alley','Synthwave',104,53,'har',[0,5,3,4],108,'saw','saw','break',.38,{pd:1}],
['Pixel Parade','8-bit',150,64,'maj',[0,3,4,0],109,'chip','sq','break',.55,{pent:1}],
['Sunset Skyline','Chill',92,60,'lyd',[0,1,4,3],110,'bell','sine','chill',.28,{pd:1}],
['Boss Door','Epic',100,45,'phr',[0,1,0,6],111,'saw','saw','march',.3,{pd:1}],
['Sweet Combo','Pop',118,60,'maj',[0,4,5,3],112,'pluck','tri','four',.45,{pent:1}],
['Frozen Peak','Ambient',70,57,'dor',[0,4,3,5],113,'flute','sine','none',.2,{pd:1}],
['Desert Wind','Western',108,54,'phr',[0,1,0,5],114,'flute','tri','latin',.35,{}],
['Funky Crow','Funk',106,52,'dor',[0,3,0,4],115,'pluck','saw','funk',.45,{}],
['Rocket Run','Rock',152,55,'min',[0,6,5,6],116,'saw','saw','rock',.4,{}],
['Moon Garden','Ambient',64,59,'lyd',[0,2,1,4],117,'bell','sine','none',.2,{pd:1}],
['Tower Climb','Epic',116,48,'min',[0,2,3,4],118,'saw','saw','march',.36,{pd:1}],
['Retro Racer','Synthwave',118,58,'min',[0,5,2,6],119,'saw','saw','four',.4,{pd:1}],
['Haunted Hall','Spooky',88,50,'har',[0,5,0,4],120,'bell','tri','chill',.25,{pd:1}],
['Jungle Drums','Latin',112,57,'mix',[0,3,0,4],121,'flute','tri','latin',.38,{}],
['Lucky Clover','Pop',124,62,'maj',[0,5,3,4],122,'pluck','tri','four',.46,{pent:1}],
['Steel City','Rock',132,52,'min',[0,6,0,5],123,'saw','saw','rock',.38,{}],
['Starlight Dance','Disco',118,59,'dor',[0,3,6,4],124,'pluck','saw','disco',.42,{}],
['Bubble Pop','Pop',128,64,'maj',[0,4,5,3],125,'bell','tri','four',.5,{pent:1}],
['Nightfall Run','Synthwave',100,55,'min',[0,6,5,4],126,'saw','saw','break',.36,{pd:1}],
['Victory Lap','Epic',132,60,'maj',[0,3,4,0],127,'saw','saw','rock',.42,{pd:1}],
['Last Round','Elektro',136,48,'phr',[0,1,5,1],128,'saw','saw','four',.44,{}],
['Lazy Sunday','Chill',78,55,'mix',[0,3,5,4],129,'pluck','sine','chill',.3,{pd:1}],
['Boombox Finale','Hip-hop',126,57,'min',[0,5,6,2],130,'chip','saw','break',.5,{}]
].map(a=>({n:a[0],g:a[1],bpm:a[2],r:a[3],sc:SCL[a[4]],pr:a[5],sd:a[6],ld:a[7],bs:a[8],dr:a[9],dn:a[10],pd:!!a[11].pd,pent:!!a[11].pent,bp:a[11].bp||DEFBP[a[9]]}));
const GEN=['Wszystkie','⭐ Ulubione'].concat(TR.map(t=>t.g).filter((g,i,a)=>a.indexOf(g)===i));
const mtof=m=>440*Math.pow(2,(m-69)/12);
const mid=(t,d)=>{const o=Math.floor(d/7),i=((d%7)+7)%7;return t.r+t.sc[i]+12*o;};
const secOf=t=>Math.round(TOTAL*60/t.bpm/4);
const fmt=s=>((s/60)|0)+':'+('0'+(s%60|0)).slice(-2);

/* ---------- STAN ---------- */
let S=Object.assign({vol:.6,sh:0,rep:2,fav:[],inGame:1,auto:0,idx:0,wp:0,filter:0},jget(K,{}));
S.vol=Math.max(0,Math.min(1,+S.vol||.6));S.idx=Math.max(0,Math.min(TR.length-1,S.idx|0));
if(!Array.isArray(S.fav))S.fav=[];
const R={playing:false,armed:false,st:0,nt:0,out:null,bg:null,an:null,g:-1,mel:null,hist:[]};
const save=()=>{try{localStorage.setItem(K,JSON.stringify({vol:S.vol,sh:S.sh,rep:S.rep,fav:S.fav,inGame:S.inGame,auto:S.auto,idx:S.idx,wp:R.playing?1:0,filter:S.filter}));}catch(e){}};

/* ---------- GENERATOR MELODII ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const PENT=[0,1,2,4,5];
function okDeg(d,p){if(!p)return d;let i=((d%7)+7)%7;while(PENT.indexOf(i)<0){d++;i=((d%7)+7)%7;}return d;}
function genMel(t,sec){
 const Rn=rng(t.sd*977+sec*131),bars=[];
 let prev=7+t.pr[0];
 for(let b=0;b<8;b++){
  const root=t.pr[b%t.pr.length],ct=[root,root+2,root+4],starts=[];
  for(let s=0;s<16;s++){
   const w=s%4===0?1.7:s%2===0?1.1:.7;
   if(Rn()<t.dn*w*(s===0&&b%2===0?1.3:1))starts.push(s);
  }
  if(!starts.length)starts.push(0);
  const notes=[];
  starts.forEach((s,i)=>{
   const nx=i+1<starts.length?starts[i+1]:16;
   let l=Math.min(8,Math.max(1,nx-s));if(Rn()<.3&&l>1)l--;
   let d;
   if(s%4===0&&Rn()<.7)d=ct[Rn()*3|0]+7*(Rn()<.35?2:1);
   else d=prev+(Rn()<.5?-1:1)*(Rn()<.7?1:2);
   d=Math.max(5,Math.min(16,d));d=okDeg(d,t.pent);prev=d;
   notes.push({s:s,d:d,l:l});
  });
  bars.push(notes);
 }
 return bars;
}

/* ---------- SYNTEZA ---------- */
let nb=null;
function noiseBuf(){if(!nb){nb=AC.createBuffer(1,Math.floor(AC.sampleRate*.5),AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;}return nb;}
function nt(out,ty,f,t,d,v){
 const g=AC.createGain(),src=[];let e=t+d+.05,a=.006,sus=true;
 const mk=(type,fr,det)=>{const o=AC.createOscillator();o.type=type;o.frequency.value=fr;if(det)o.detune.value=det;src.push(o);return o;};
 const lpf=fq=>{const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=fq;return l;};
 if(ty==='saw'){const lp=lpf(2300);mk('sawtooth',f,-6).connect(lp);mk('sawtooth',f,6).connect(lp);lp.connect(g);v*=.6;}
 else if(ty==='chip'){mk('square',f).connect(g);a=.003;v*=.7;}
 else if(ty==='sq'){const lp=lpf(800);mk('square',f).connect(lp);lp.connect(g);v*=.8;}
 else if(ty==='tri')mk('triangle',f).connect(g);
 else if(ty==='sine')mk('sine',f).connect(g);
 else if(ty==='pluck'){mk('triangle',f).connect(g);const g2=AC.createGain();g2.gain.value=.4;mk('sine',f*2).connect(g2);g2.connect(g);e=t+Math.min(d+.05,.55);sus=false;}
 else if(ty==='bell'){mk('sine',f).connect(g);const o2=mk('sine',f*2.76),g2=AC.createGain();g2.gain.value=.35;o2.connect(g2);g2.connect(g);e=t+Math.min(d+.7,1.6);sus=false;}
 else if(ty==='flute'){
  const o=mk('sine',f),lf=AC.createOscillator(),lg=AC.createGain();
  lf.frequency.value=5;lg.gain.value=6;lf.connect(lg);lg.connect(o.detune);src.push(lf);o.connect(g);
  const o2=mk('triangle',f*2),g2=AC.createGain();g2.gain.value=.1;o2.connect(g2);g2.connect(g);a=.05;
 }
 else if(ty==='pad'){mk('triangle',f).connect(g);const g2=AC.createGain();g2.gain.value=.5;mk('sine',f*2,4).connect(g2);g2.connect(g);a=.4;e=t+d+.4;}
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
 if(sus)g.gain.setValueAtTime(v,Math.max(t+a,t+d));
 g.gain.exponentialRampToValueAtTime(.0001,e);
 g.connect(out);
 src.forEach(o=>{o.start(t);o.stop(e+.03);});
}
function nz(out,t,type,f,q,dur,v){
 const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();
 s.buffer=noiseBuf();fl.type=type;fl.frequency.value=f;fl.Q.value=q;
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(fl);fl.connect(g);g.connect(out);s.start(t,Math.random()*.2);s.stop(t+dur+.02);
}
function tn(out,type,f1,f2,t,d,v){
 const o=AC.createOscillator(),g=AC.createGain();
 o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d*.5);
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02);
}
const kick=(o,t,v)=>tn(o,'sine',130,42,t,.24,v);
const snare=(o,t,v)=>{nz(o,t,'bandpass',1900,.8,.16,v);tn(o,'triangle',200,140,t,.1,v*.5);};
const clap=(o,t,v)=>{nz(o,t,'bandpass',1500,1,.05,v);nz(o,t+.012,'bandpass',1500,1,.05,v);nz(o,t+.026,'bandpass',1400,1,.12,v);};
const hat=(o,t,v,open)=>nz(o,t,'highpass',7000,.7,open?.18:.05,v);
const conga=(o,t,v)=>tn(o,'sine',320,240,t,.13,v);

function playStep(st,time){
 const t=TR[S.idx],bar=(st/16)|0,s=st%16,sec=(bar/8)|0,root=t.pr[bar%t.pr.length],sd=60/t.bpm/4,out=R.out;
 if(t.pd&&s===0)[0,2,4].forEach(k=>nt(out,'pad',mtof(mid(t,root+k)),time,16*sd,.05));
 const bp=BP[t.bp];
 if(bp.indexOf(s)>=0){
  let m=mid(t,root)-12;
  if(t.bp==='oct'&&((s/2)|0)%2)m+=12;
  nt(out,t.bs,mtof(m),time,sd*(t.bp==='half'?8:t.bp==='sparse'?4:2)*.9,.24);
 }
 if(sec>0){
  const shift=t.r>=58?-7:0,mel=R.mel[sec===2?1:0][bar%8];
  for(let i=0;i<mel.length;i++){
   const n=mel[i];if(n.s!==s)continue;
   nt(out,t.ld,mtof(mid(t,n.d+shift)),time,sd*n.l*.92,.15);
   if(sec===3)nt(out,t.ld,mtof(mid(t,n.d+shift)+12),time,sd*n.l*.9,.06);
  }
 }
 const D=DR[t.dr];
 if(D){
  const full=sec>0,v=D.v;
  if(full&&D.k[s]==='x')kick(out,time,.55*v);
  if(full&&D.s&&D.s[s]==='x')(D.c?clap:snare)(out,time,.32*v);
  if(D.h&&D.h[s]==='x')hat(out,time,(sec===0?.07:.11)*v*(.8+Math.random()*.4),false);
  if(D.h&&D.h[s]==='o')hat(out,time,.1*v,true);
  if(full&&D.t&&D.t[s]==='x')conga(out,time,.25*v);
 }
}

/* ---------- ODTWARZANIE ---------- */
function swapOut(soft){
 const old=R.out;
 R.out=AC.createGain();R.out.connect(R.bg);
 if(old){
  if(!soft)try{old.gain.setTargetAtTime(0,AC.currentTime,.03);}catch(e){}
  setTimeout(()=>{try{old.disconnect();}catch(e){}},soft?2500:700);
 }
}
function ensure(){
 try{initAudio();}catch(e){}
 if(!AC)return false;
 if(!R.bg){
  R.bg=AC.createGain();R.bg.gain.value=0;R.bg.connect(AC.destination);
  R.an=AC.createAnalyser();R.an.fftSize=64;R.bg.connect(R.an);
 }
 return true;
}
let sbC=null,sbT=0;
function soundMuted(){
 const n=performance.now();
 if(n-sbT>500){sbT=n;sbC=[...document.body.children].find(x=>x.style&&x.style.position==='fixed'&&(x.textContent==='🔊'||x.textContent==='🔇'))||null;}
 return !!(sbC&&sbC.textContent==='🔇');
}
function allowed(){
 if(document.hidden||window.__DUCK)return false;
 if(soundMuted())return false;
 const mt=!!G&&(state==='play'||state==='over'||state==='pause');
 return !(mt&&!S.inGame);
}
function pool(){
 const all=TR.map((t,i)=>i);
 if(S.filter===0)return all;
 if(S.filter===1)return all.filter(i=>S.fav.indexOf(i)>=0);
 return all.filter(i=>TR[i].g===GEN[S.filter]);
}
function pick(i){
 S.idx=i;R.mel=[genMel(TR[i],0),genMel(TR[i],1)];R.st=0;R.armed=false;save();ui();
}
function nextTrack(auto){
 const pl=pool(),list=pl.length?pl:TR.map((t,i)=>i);
 if(auto&&S.rep===1){pick(S.idx);return;}
 let n;
 if(S.sh){do{n=list[Math.random()*list.length|0];}while(n===S.idx&&list.length>1);}
 else{const p=list.indexOf(S.idx);n=list[(p+1)%list.length];if(auto&&S.rep===0&&p===list.length-1){R.playing=false;pick(list[0]);return;}}
 R.hist.push(S.idx);if(R.hist.length>40)R.hist.shift();
 pick(n);
}
function prevTrack(){
 if(R.st>48){pick(S.idx);return;}
 const p=R.hist.pop();
 if(p!==undefined)pick(p);else{const l=pool(),q=l.indexOf(S.idx);pick(l[(q-1+l.length)%l.length]||0);}
}
function play(i){
 if(!ensure())return;
 if(typeof i==='number')pick(i);
 R.playing=true;R.armed=false;save();ui();
}
function pause(){R.playing=false;save();ui();}
function loop(){
 const want=R.playing&&allowed();
 window.__BBX=want;
 if(!AC||!R.bg)return;
 const g=want?S.vol:0;
 if(R.g!==g){R.g=g;R.bg.gain.setTargetAtTime(g,AC.currentTime,.07);}
 if(!want){R.armed=false;return;}
 if(AC.state==='suspended'){try{AC.resume();}catch(e){}return;}
 if(!R.armed){R.armed=true;R.nt=AC.currentTime+.08;swapOut(false);}
 const lim=AC.currentTime+.28;let guard=0;
 while(R.nt<lim&&guard++<12){
  const sd=60/TR[S.idx].bpm/4;
  playStep(R.st,R.nt);R.nt+=sd;R.st++;
  if(R.st>=TOTAL){
   const k=R.nt;nextTrack(true);R.nt=k;R.armed=true;
   if(!R.playing)return;
   swapOut(true);
  }
 }
}
R.mel=[genMel(TR[S.idx],0),genMel(TR[S.idx],1)];
setInterval(loop,50);

/* ---------- INTERFEJS ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='bbx';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="bbb">◀</button><div class="h2 ol">📻 BOOMBOX</div><div class="h2 ol" id="bbn" style="margin-left:auto;font-size:min(3.4vh,13px)"></div></div><div style="display:flex;gap:10px;width:100%;max-width:1000px;flex:1;min-height:0"><div id="bbl" style="flex:0 0 46%;display:flex;flex-direction:column;gap:6px;min-width:0;overflow:auto"></div><div id="bbr" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;min-height:0"></div></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
function bt(par,txt,cls,fn,css){const b=el('button','font-size:min(4vh,15px);padding:.2em .55em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=fn;return b;}
const L=q('bbl'),Rr=q('bbr');
const cv=el('canvas','width:100%;aspect-ratio:16/10;display:block;flex:none',null,L);cv.id='bbv';cv.width=400;cv.height=250;
const tt=el('div','font:900 min(5.4vh,21px) "Arial Black",Impact,sans-serif;color:#ffd93b;text-shadow:2px 2px 0 #14102b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',null,L);
const gg=el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#8fd8ff',null,L);
const pbar=el('div','height:14px;background:#14102b;border-radius:8px;border:2px solid #3a4a9a;overflow:hidden;cursor:pointer;flex:none',null,L);
const pfill=el('i','display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd93b,#ff9a1f)',null,pbar);
const ptm=el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.85;text-align:center',null,L);
pbar.onclick=e=>{
 const r=pbar.getBoundingClientRect(),f=Math.max(0,Math.min(.999,(e.clientX-r.left)/r.width));
 R.st=Math.floor(f*TOTAL/16)*16;R.armed=false;
};
const ctr=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap',null,L);
bt(ctr,'⏮','blue',()=>{prevTrack();});
const bPlay=bt(ctr,'▶','green',()=>{if(R.playing)pause();else play();},'min-width:2.2em');
bt(ctr,'⏭','blue',()=>{nextTrack(false);});
const bSh=bt(ctr,'🔀','blue',()=>{S.sh=S.sh?0:1;save();ui();});
const bRp=bt(ctr,'🔁','blue',()=>{S.rep=(S.rep+1)%3;save();ui();});
const bFv=bt(ctr,'☆','blue',()=>{const i=S.fav.indexOf(S.idx);if(i>=0)S.fav.splice(i,1);else S.fav.push(S.idx);save();ui();});
const vr=el('div','display:flex;align-items:center;gap:8px',null,L);
el('span','font:700 min(3.6vh,14px) Arial,sans-serif;color:#fff','🔊',vr);
const vi=el('input','flex:1;min-width:60px;accent-color:#ffd93b','',vr);vi.type='range';vi.min=0;vi.max=100;vi.value=Math.round(S.vol*100);
vi.oninput=()=>{S.vol=+vi.value/100;save();};
const bG=bt(L,'','blue',()=>{S.inGame=S.inGame?0:1;save();ui();});
const bA=bt(L,'','blue',()=>{S.auto=S.auto?0:1;save();ui();});
el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#fff;opacity:.7;line-height:1.4','Wszystkie 30 utworów to oryginalne kompozycje generowane w grze (syntezator i automat perkusyjny).',L);
const fl=el('div','display:flex;gap:5px;flex-wrap:wrap;flex:none',null,Rr);
const list=el('div','flex:1;overflow:auto;display:flex;flex-direction:column;gap:4px;min-height:0;-webkit-overflow-scrolling:touch',null,Rr);
function renderFilters(){
 fl.innerHTML='';
 GEN.forEach((g,i)=>{
  const b=bt(fl,g,S.filter===i?'green':'blue',()=>{S.filter=i;save();renderFilters();renderList();},'font-size:min(3.2vh,12px)');
 });
}
function renderList(){
 list.innerHTML='';
 const pl=pool();
 if(!pl.length)el('div','font:700 14px Arial,sans-serif;color:#fff;opacity:.8;padding:10px;text-align:center','Brak utworów. Oznacz ulubione gwiazdką ☆ przy odtwarzaczu.',list);
 pl.forEach(i=>{
  const t=TR[i],cur=i===S.idx;
  const r=el('div','display:flex;align-items:center;gap:8px;border:3px solid '+(cur?'#ffd93b':'#14102b')+';border-radius:10px;background:'+(cur?'rgba(255,217,59,.18)':'rgba(0,0,0,.35)')+';padding:4px 8px;cursor:pointer;flex:none',null,list);
  el('div','width:1.8em;font:900 min(3.6vh,14px) "Arial Black",Impact,sans-serif;color:#ffd93b',cur&&R.playing?'♪':String(i+1),r);
  const m=el('div','flex:1;min-width:0;display:flex;flex-direction:column',null,r);
  el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',t.n,m);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#8fd8ff',t.g+' • '+t.bpm+' BPM',m);
  el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8',fmt(secOf(t)),r);
  el('div','font-size:min(4vh,15px)',S.fav.indexOf(i)>=0?'⭐':'',r);
  r.onclick=()=>play(i);
 });
}
function ui(){
 const t=TR[S.idx];
 tt.textContent=t.n;gg.textContent=t.g+' • '+t.bpm+' BPM • utwór '+(S.idx+1)+'/30';
 bPlay.textContent=R.playing?'⏸':'▶';
 bSh.className='btn small '+(S.sh?'green':'blue');
 bRp.textContent=S.rep===1?'🔂':S.rep===0?'➡️':'🔁';bRp.className='btn small '+(S.rep===0?'blue':'green');
 bFv.textContent=S.fav.indexOf(S.idx)>=0?'⭐':'☆';
 bG.textContent='🎮 Graj w meczu: '+(S.inGame?'TAK':'NIE');bG.className='btn small '+(S.inGame?'green':'blue');
 bA.textContent='▶ Wznów po wejściu do gry: '+(S.auto?'TAK':'NIE');bA.className='btn small '+(S.auto?'green':'blue');
 q('bbn').textContent=R.playing?(allowed()?'▶ gra':'⏸ wstrzymany'):'';
 if(sc.classList.contains('on'))renderList();
 chipUp();
}
setInterval(()=>{
 if(!sc.classList.contains('on'))return;
 const t=TR[S.idx],sd=60/t.bpm/4;
 pfill.style.width=(R.st/TOTAL*100)+'%';
 ptm.textContent=fmt(Math.round(R.st*sd))+' / '+fmt(secOf(t));
},250);

/* wizualizacja */
let vraf=0;
function speaker(c,cx,cy,r,b){
 c.fillStyle='#10102a';c.beginPath();c.arc(cx,cy,r,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#14102b';c.stroke();
 const r2=r*.8*(1+b*.15),gr=c.createRadialGradient(cx-r*.2,cy-r*.2,r*.1,cx,cy,r2);
 gr.addColorStop(0,'#5a5f8a');gr.addColorStop(1,'#26294a');
 c.fillStyle=gr;c.beginPath();c.arc(cx,cy,r2,0,7);c.fill();c.stroke();
 c.fillStyle='#14102b';c.beginPath();c.arc(cx,cy,r*.3*(1+b*.35),0,7);c.fill();
 c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();c.arc(cx,cy,r*.62,0,7);c.stroke();
}
function vis(){
 if(!sc.classList.contains('on')){vraf=0;return;}
 vraf=requestAnimationFrame(vis);
 const c=cv.getContext('2d'),w=cv.width,h=cv.height,bins=new Uint8Array(32);
 const live=R.an&&R.playing&&window.__BBX;
 if(live)R.an.getByteFrequencyData(bins);
 const bass=(bins[0]+bins[1]+bins[2])/765;
 c.clearRect(0,0,w,h);
 c.lineWidth=10;c.strokeStyle='#14102b';c.beginPath();c.moveTo(w*.28,36);c.quadraticCurveTo(w/2,-18,w*.72,36);c.stroke();
 c.lineWidth=5;c.strokeStyle='#8a90b8';c.stroke();
 const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a3f66');gr.addColorStop(1,'#1c1f3d');
 c.fillStyle=gr;rr(c,10,34,w-20,h-44,22);c.fill();c.lineWidth=4;c.strokeStyle='#14102b';c.stroke();
 speaker(c,w*.2,h*.57,h*.27,bass);speaker(c,w*.8,h*.57,h*.27,bass);
 c.fillStyle='#0a0f1e';rr(c,w*.36,h*.3,w*.28,h*.34,8);c.fill();c.stroke();
 for(let i=0;i<10;i++){
  const v=live?bins[i+1]/255:.06+.04*Math.sin(performance.now()/500+i),bh=Math.max(3,v*h*.28),x=w*.38+i*(w*.24/10);
  c.fillStyle='hsl('+(150+i*14)+',90%,60%)';c.fillRect(x,h*.62-bh,w*.24/10-3,bh);
 }
 c.fillStyle='#ffd93b';c.beginPath();c.arc(w*.5,h*.8,5,0,7);c.fill();
 c.fillStyle='#ff5a5a';c.beginPath();c.arc(w*.43,h*.8,4,0,7);c.fill();c.fillStyle='#5aa9ff';c.beginPath();c.arc(w*.57,h*.8,4,0,7);c.fill();
}
const _show=show;
function startVis(){if(!vraf)vraf=requestAnimationFrame(vis);}

q('bbb').onclick=()=>{state='menu';show('menu');};
function openBB(){state='select';show('bbx');renderFilters();ui();startVis();}

/* ---------- MENU ---------- */
const menu=document.getElementById('menu');
const mb=el('button','','📻 BOOMBOX',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
mb.onclick=openBB;
const chip=el('div','position:absolute;right:8px;bottom:6px;z-index:7;display:none;align-items:center;gap:8px;background:rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.35);border-radius:18px;padding:.2em .4em .2em .8em;color:#fff;font:900 min(3.4vh,13px) "Arial Black",Impact,sans-serif;cursor:pointer;max-width:46vw',null,menu);
const cn=el('span','overflow:hidden;text-overflow:ellipsis;white-space:nowrap',null,chip);
const cb=el('button','font-size:min(3.4vh,13px);padding:.1em .5em;border-bottom-width:3px','⏭',chip);cb.className='btn blue small';
cb.onclick=e=>{e.stopPropagation();nextTrack(false);};
chip.onclick=openBB;
function chipUp(){chip.style.display=R.playing?'flex':'none';cn.textContent='📻 '+TR[S.idx].n;}
setInterval(chipUp,1000);

/* wznowienie po pierwszym dotknięciu */
if(S.auto&&S.wp){
 const go=()=>{document.removeEventListener('pointerdown',go,true);if(!R.playing)play();};
 document.addEventListener('pointerdown',go,true);
}
ui();
})();
