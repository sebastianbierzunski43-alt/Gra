(function(){
if(window.__p72)return;window.__p72=1;
const MAIL='kabiaboaja@gmail.com',KS='brawlSkinGen1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
let SV=Object.assign({list:[],act:{}},jget(KS,{}));
if(!Array.isArray(SV.list))SV.list=[];
if(!SV.act||typeof SV.act!=='object')SV.act={};
const save=()=>{try{localStorage.setItem(KS,JSON.stringify(SV));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const NOSKIN=['kostka','napoleon'];
const chars=()=>BR.filter(b=>NOSKIN.indexOf(b.id)<0);
const base=id=>BR.find(b=>b.id===id)||BR[0];
const GL=['Brak','Okrągłe','Przeciwsłoneczne','Wizjer','3D','Monokl','Gogle'];
const HT=['Brak','Czapka z daszkiem','Cylinder','Korona','Czapka imprezowa','Czapka zimowa','Kowbojski kapelusz','Czapka Mikołaja','Kapelusz pirata'];
const FC=['Brak','Wąsy','Broda','Maska ninja','Opaska na oko','Rumieńce'];
const EXT=[['cape','Peleryna'],['wings','Skrzydła'],['scarf','Szalik'],['phones','Słuchawki'],['ant','Antena'],['halo','Aureola'],['horns','Rogi']];
const PART=[['col','Ciało'],['skin','Skóra'],['hair','Włosy'],['gun','Broń'],['acc','Akcesoria']];
const PAL=['#ff4a4a','#ff9a1f','#ffd93b','#8aff56','#19e6c1','#3b9bff','#7a5aff','#ff4fb5','#ffffff','#b8bec6','#4a4a58','#14102b','#8a5a2a','#f2c9a0','#c98a5b','#6a3a1a'];
const defD=b=>({id:b.id,col:b.col,skin:b.skin,hair:b.hair||'',gun:b.gun,acc:'#ffd93b',gl:0,ht:0,fc:0,ex:[]});
const clone=d=>JSON.parse(JSON.stringify(d));
let D=defD(chars()[0]||BR[0]),part='col',aiText='',aiRes='',nm='';
function dFor(ds){const b=base(ds.id);return Object.assign({},b,{col:ds.col,skin:ds.skin,gun:ds.gun,hair:b.hair?(ds.hair||b.hair):null});}

/* ---------- AKCESORIA ---------- */
function acc(c,x,y,r,s,ds,gx,gy,back){
 const K='#14102b',A=ds.acc,hy=y-r*.38,dx=gx>=0?1:-1,E=ds.ex||[],has=k=>E.indexOf(k)>=0;
 const ex=q=>x+q*r*.28+gx*r*.12,ey=y-r*.3+gy*r*.1;
 const sv=f=>{c.save();c.lineJoin='round';c.lineCap='round';c.lineWidth=2.4*s;c.strokeStyle=K;f();c.restore();};
 const dome=(R,h)=>{const th=Math.asin(Math.min(.95,h/R));c.beginPath();c.arc(x,hy,R,Math.PI+th,Math.PI*2-th);c.closePath();c.fill();c.stroke();};
 if(back){
  if(has('cape'))sv(()=>{c.fillStyle=A;c.beginPath();c.moveTo(x-r*.7,y+r*.05);c.lineTo(x+r*.7,y+r*.05);c.lineTo(x+r*1.25,y+r*1.55);c.quadraticCurveTo(x,y+r*1.85,x-r*1.25,y+r*1.55);c.closePath();c.fill();c.stroke();});
  if(has('wings'))sv(()=>{for(const q of[-1,1]){c.fillStyle=A;c.beginPath();c.moveTo(x+q*r*.6,y+r*.1);c.quadraticCurveTo(x+q*r*1.8,y-r*.9,x+q*r*2.05,y+r*.1);c.quadraticCurveTo(x+q*r*1.65,y+r*.35,x+q*r*1.95,y+r*.85);c.quadraticCurveTo(x+q*r*1.2,y+r*.7,x+q*r*.7,y+r*.85);c.closePath();c.fill();c.stroke();}});
  return;
 }
 if(has('scarf'))sv(()=>{c.fillStyle=A;c.beginPath();c.ellipse(x,y+r*.4,r*.85,r*.2,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x+r*.3,y+r*.45);c.lineTo(x+r*.65,y+r*1.1);c.lineTo(x+r*.25,y+r*1.05);c.lineTo(x+r*.05,y+r*.5);c.closePath();c.fill();c.stroke();});
 /* twarz */
 const fc=ds.fc;
 if(fc===3)sv(()=>{c.save();c.beginPath();c.arc(x,hy,r*.78,0,7);c.clip();c.fillStyle='#1c1c26';c.fillRect(x-r,y-r*.03,r*2,r);c.fillStyle=A;c.fillRect(x-r,y-r*.88,r*2,r*.2);c.restore();c.beginPath();c.arc(x,hy,r*.78,0,7);c.stroke();});
 if(fc===2)sv(()=>{c.fillStyle=ds.hair||'#4a2e1a';c.beginPath();c.moveTo(x-r*.7,y-r*.2);c.quadraticCurveTo(x-r*.85,y+r*.55,x,y+r*.62);c.quadraticCurveTo(x+r*.85,y+r*.55,x+r*.7,y-r*.2);c.quadraticCurveTo(x,y+r*.12,x-r*.7,y-r*.2);c.closePath();c.fill();c.stroke();});
 if(fc===1)sv(()=>{c.fillStyle=ds.hair||'#3a2410';for(const q of[-1,1]){c.beginPath();c.moveTo(x,y-r*.1);c.quadraticCurveTo(x+q*r*.35,y-r*.3,x+q*r*.64,y-r*.02);c.quadraticCurveTo(x+q*r*.3,y-r*.05,x,y);c.closePath();c.fill();c.stroke();}});
 if(fc===5)sv(()=>{c.fillStyle='rgba(255,110,150,.55)';for(const q of[-1,1]){c.beginPath();c.arc(x+q*r*.45+gx*r*.1,y-r*.08,r*.16,0,7);c.fill();}});
 if(fc===4)sv(()=>{c.fillStyle='#14141c';c.lineWidth=2*s;c.beginPath();c.moveTo(x-r*.78,y-r*.66);c.lineTo(x+r*.78,y-r*.1);c.stroke();c.beginPath();c.ellipse(ex(1),ey,r*.24,r*.27,0,0,7);c.fill();});
 /* okulary */
 const gl=ds.gl;
 if(gl===1)sv(()=>{for(const q of[-1,1]){c.fillStyle='rgba(190,235,255,.5)';c.beginPath();c.arc(ex(q),ey,r*.27,0,7);c.fill();c.strokeStyle=A;c.lineWidth=3.4*s;c.stroke();}c.strokeStyle=A;c.lineWidth=2.4*s;c.beginPath();c.moveTo(ex(-1)+r*.27,ey);c.lineTo(ex(1)-r*.27,ey);c.stroke();});
 if(gl===2)sv(()=>{c.fillStyle='#14141c';for(const q of[-1,1]){rr(c,ex(q)-r*.28,ey-r*.2,r*.56,r*.4,r*.12);c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.3)';c.fillRect(ex(q)-r*.2,ey-r*.13,r*.2,r*.06);c.fillStyle='#14141c';}c.beginPath();c.moveTo(ex(-1)+r*.28,ey-r*.05);c.lineTo(ex(1)-r*.28,ey-r*.05);c.stroke();});
 if(gl===3)sv(()=>{rr(c,x+gx*r*.1-r*.7,ey-r*.25,r*1.4,r*.46,r*.15);c.fillStyle=A;c.globalAlpha*=.8;c.fill();c.globalAlpha=1;c.stroke();c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x+gx*r*.1-r*.55,ey-r*.17,r*.5,r*.07);});
 if(gl===4)sv(()=>{const cs=['#ff3b3b','#19e6ff'];for(let i=0;i<2;i++){c.fillStyle=cs[i];c.globalAlpha=.85;rr(c,ex(i?1:-1)-r*.27,ey-r*.2,r*.54,r*.4,r*.06);c.fill();c.globalAlpha=1;c.stroke();}c.beginPath();c.moveTo(ex(-1)+r*.27,ey-r*.05);c.lineTo(ex(1)-r*.27,ey-r*.05);c.stroke();});
 if(gl===5)sv(()=>{c.fillStyle='rgba(190,235,255,.5)';c.beginPath();c.arc(ex(1),ey,r*.3,0,7);c.fill();c.strokeStyle=A;c.lineWidth=3.2*s;c.stroke();c.strokeStyle=K;c.lineWidth=1.6*s;c.beginPath();c.moveTo(ex(1)+r*.2,ey+r*.24);c.quadraticCurveTo(ex(1)+r*.5,y+r*.2,ex(1)+r*.4,y+r*.7);c.stroke();});
 if(gl===6)sv(()=>{c.strokeStyle=K;c.lineWidth=5*s;c.beginPath();c.moveTo(x-r*.78,ey);c.lineTo(x+r*.78,ey);c.stroke();for(const q of[-1,1]){c.fillStyle='rgba(255,190,70,.55)';c.beginPath();c.arc(ex(q),ey,r*.3,0,7);c.fill();c.strokeStyle=A;c.lineWidth=4*s;c.stroke();c.strokeStyle=K;c.lineWidth=1.4*s;c.stroke();}});
 /* dodatki na głowie */
 if(has('phones'))sv(()=>{c.lineWidth=7*s;c.beginPath();c.arc(x,hy,r*.9,Math.PI*1.04,Math.PI*1.96);c.stroke();c.strokeStyle=A;c.lineWidth=4*s;c.stroke();c.strokeStyle=K;c.lineWidth=2.4*s;c.fillStyle=A;for(const q of[-1,1]){rr(c,x+q*r*.9-r*.16,hy-r*.3,r*.32,r*.6,r*.1);c.fill();c.stroke();}});
 if(has('horns'))sv(()=>{c.fillStyle=A;for(const q of[-1,1]){c.beginPath();c.moveTo(x+q*r*.45,y-r*.98);c.quadraticCurveTo(x+q*r*1.0,y-r*1.15,x+q*r*.95,y-r*1.8);c.quadraticCurveTo(x+q*r*.62,y-r*1.3,x+q*r*.2,y-r*1.1);c.closePath();c.fill();c.stroke();}});
 if(has('ant'))sv(()=>{c.beginPath();c.moveTo(x,y-r*1.12);c.lineTo(x+r*.18,y-r*1.85);c.stroke();c.fillStyle=((TIME*3|0)%2)?A:'#ff4a4a';c.beginPath();c.arc(x+r*.18,y-r*1.9,r*.14,0,7);c.fill();c.stroke();});
 /* nakrycia głowy */
 const ht=ds.ht;
 if(ht===1)sv(()=>{c.fillStyle=A;dome(r*.84,r*.2);c.beginPath();c.ellipse(x+dx*r*.6,y-r*.6,r*.56,r*.16,0,0,7);c.fill();c.stroke();});
 if(ht===2)sv(()=>{c.fillStyle='#1a1a24';c.beginPath();c.ellipse(x,y-r*.98,r*.98,r*.22,0,0,7);c.fill();c.stroke();c.fillRect(x-r*.56,y-r*1.98,r*1.12,r*1.0);c.strokeRect(x-r*.56,y-r*1.98,r*1.12,r*1.0);c.beginPath();c.ellipse(x,y-r*1.98,r*.56,r*.14,0,0,7);c.fill();c.stroke();c.fillStyle=A;c.fillRect(x-r*.56,y-r*1.3,r*1.12,r*.22);c.strokeRect(x-r*.56,y-r*1.3,r*1.12,r*.22);});
 if(ht===3)sv(()=>{const b=y-r*.98;c.fillStyle=A;c.beginPath();c.moveTo(x-r*.72,b);c.lineTo(x-r*.72,b-r*.72);c.lineTo(x-r*.36,b-r*.4);c.lineTo(x,b-r*.85);c.lineTo(x+r*.36,b-r*.4);c.lineTo(x+r*.72,b-r*.72);c.lineTo(x+r*.72,b);c.closePath();c.fill();c.stroke();const gc=['#ff4a4a','#3b9bff','#4cd964'];for(let i=0;i<3;i++){c.fillStyle=gc[i];c.beginPath();c.arc(x+(i-1)*r*.38,b-r*.2,r*.09,0,7);c.fill();}});
 if(ht===4)sv(()=>{c.fillStyle=A;c.beginPath();c.moveTo(x-r*.6,y-r*.98);c.lineTo(x+r*.6,y-r*.98);c.lineTo(x+r*.05,y-r*2.05);c.closePath();c.fill();c.stroke();c.strokeStyle='#fff';c.lineWidth=2.6*s;for(let i=1;i<=2;i++){const f=i/3;c.beginPath();c.moveTo(x-r*.6+r*.65*f,y-r*.98-r*1.07*f);c.lineTo(x+r*.6-r*.55*f,y-r*.98-r*1.07*f);c.stroke();}c.fillStyle='#fff';c.strokeStyle=K;c.lineWidth=2.4*s;c.beginPath();c.arc(x+r*.05,y-r*2.08,r*.17,0,7);c.fill();c.stroke();});
 if(ht===5)sv(()=>{c.fillStyle=A;dome(r*.9,r*.12);c.fillStyle='#f4f4f8';rr(c,x-r*.9,y-r*.66,r*1.8,r*.26,r*.1);c.fill();c.stroke();c.beginPath();c.arc(x,hy-r*.92,r*.2,0,7);c.fill();c.stroke();});
 if(ht===6)sv(()=>{c.fillStyle=A;c.beginPath();c.ellipse(x,y-r*.88,r*1.38,r*.26,0,0,7);c.fill();c.stroke();rr(c,x-r*.56,y-r*1.8,r*1.12,r*.95,r*.35);c.fill();c.stroke();c.fillStyle='#3a2410';c.fillRect(x-r*.56,y-r*1.12,r*1.12,r*.17);});
 if(ht===7)sv(()=>{c.fillStyle=A;dome(r*.9,r*.18);c.fillStyle='#f4f4f8';rr(c,x-r*.92,y-r*.72,r*1.84,r*.26,r*.12);c.fill();c.stroke();c.beginPath();c.arc(x+dx*r*.86,y-r*1.12,r*.18,0,7);c.fill();c.stroke();});
 if(ht===8)sv(()=>{c.fillStyle='#1a1a24';dome(r*.9,r*.1);for(const q of[-1,1]){c.beginPath();c.moveTo(x+q*r*1.28,y-r*.78);c.lineTo(x+q*r*.72,y-r*1.3);c.lineTo(x+q*r*.4,y-r*.6);c.closePath();c.fill();c.stroke();}c.strokeStyle=A;c.lineWidth=2.6*s;c.beginPath();c.moveTo(x-r*.84,y-r*.66);c.lineTo(x+r*.84,y-r*.66);c.stroke();c.fillStyle='#fff';c.strokeStyle=K;c.lineWidth=1.6*s;c.beginPath();c.arc(x,y-r*1.0,r*.17,0,7);c.fill();c.stroke();c.fillStyle=K;for(const q of[-1,1]){c.beginPath();c.arc(x+q*r*.06,y-r*1.02,r*.04,0,7);c.fill();}});
 if(has('halo'))sv(()=>{c.lineWidth=7*s;c.beginPath();c.ellipse(x,y-r*1.62,r*.72,r*.18,0,0,7);c.stroke();c.strokeStyle=A;c.lineWidth=4*s;c.stroke();});
}
function paint(c,x,y,d,ang,o,ds,fn){
 o=o||{};
 const s=o.s||1,r=d.r*s,gx=Math.cos(ang),gy=Math.sin(ang),fl=!!o.flash;
 if(!fl)acc(c,x,y,r,s,ds,gx,gy,true);
 fn.call(null,c,x,y,dFor(ds),ang,o);
 if(!fl)acc(c,x,y,r,s,ds,gx,gy,false);
}
const _dbPrev=drawBrawler;

/* ---------- SKIN W GRZE ---------- */
let curE=null;
const _de=drawEnt;
drawEnt=function(e){curE=e;try{_de.apply(this,arguments);}finally{curE=null;}};
drawBrawler=function(c,x,y,d,ang,o){
 const ds=d&&SV.act[d.id];
 if(!ds||(curE&&curE!==P))return _dbPrev.apply(this,arguments);
 paint(c,x,y,d,ang,o,ds,_dbPrev);
};

/* ---------- EKRAN ---------- */
const ov=el('div','position:fixed;inset:0;z-index:430;background:linear-gradient(160deg,#1a0a45,#0a2a4a);display:none;flex-direction:column;color:#fff;font-family:"Arial Black",Impact,sans-serif;-webkit-user-select:none;user-select:none','',document.body);
const bar=el('div','display:flex;gap:6px;align-items:center;flex-wrap:wrap;padding:5px 8px;background:rgba(0,0,0,.6);flex:none','',ov);
const mid=el('div','display:flex;flex:1;min-height:0','',ov);
const left=el('div','flex:0 0 38%;display:flex;flex-direction:column;min-width:0;padding:4px','',mid);
const cv=el('canvas','width:100%;flex:1;min-height:0','',left);
const cx=cv.getContext('2d');
const right=el('div','flex:1;min-width:0;overflow-y:auto;padding:6px 10px;display:flex;flex-direction:column;gap:8px;-webkit-overflow-scrolling:touch','',mid);
right.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
function mb(txt,cls,fn){const b=el('button','font-size:min(3.8vh,13px);padding:.2em .6em;border-bottom-width:4px',txt,bar);b.className='btn small '+cls;b.onclick=fn;return b;}
mb('✕ WYJDŹ','red',()=>close());
mb('🎲 LOSOWY','blue',()=>{randomize();build();});
mb('↺ RESET','blue',()=>{const b=base(D.id);D=defD(b);aiRes='';build();});
mb('💾 ZAPISZ','blue',()=>saveDesign());
mb('✅ UŻYJ W GRZE','green',()=>{SV.act[D.id]=clone(D);save();try{buildSelect();}catch(e){}toast('Skin ustawiony dla postaci '+base(D.id).name);build();});
mb('📤 WYŚLIJ PROPOZYCJĘ','green',()=>openSend());
const tsEl=el('div','position:absolute;bottom:10px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,.9);padding:8px 14px;border-radius:12px;font:700 14px Arial,sans-serif;display:none;max-width:80vw;text-align:center;z-index:9','',ov);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2400);}

/* ---------- PANEL ---------- */
function chip(par,txt,on,fn){return Object.assign(el('button','font:900 min(3.4vh,12px) Arial,sans-serif;padding:.35em .6em;border:3px solid #14102b;border-radius:10px;cursor:pointer;color:#fff;text-shadow:1px 1px 0 #14102b;background:'+(on?'linear-gradient(#8aff56,#2bc22b)':'linear-gradient(#5aa9ff,#2a62e0)'),txt,par),{onclick:fn});}
function sec(t){const d=el('div','background:rgba(0,0,0,.35);border:3px solid #14102b;border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px',null,right);el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b',t,d);return d;}
const row=p=>el('div','display:flex;gap:5px;flex-wrap:wrap',null,p);
const hex=v=>/^#[0-9a-f]{6}$/i.test(v)?v:'#4a2e1a';
function build(){
 const st=right.scrollTop;right.innerHTML='';
 let s=sec('1. POSTAĆ');
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:5px',null,s);
 chars().forEach(b=>{
  const d=el('div','',null,g);d.className='card'+(b.id===D.id?' sel':'');d.style.cssText='padding:2px;cursor:pointer;overflow:hidden';
  const cc=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cc.width=96;cc.height=96;
  try{_dbPrev(cc.getContext('2d'),48,54,b,.4,{s:1.55});}catch(e){}
  el('div','font-size:9px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center',b.name,d);
  d.onclick=()=>{const n=defD(b);n.acc=D.acc;n.gl=D.gl;n.ht=D.ht;n.fc=D.fc;n.ex=D.ex.slice();D=n;build();};
 });
 s=sec('2. KOLORY');
 const pr=row(s);PART.forEach(p=>chip(pr,p[1],part===p[0],()=>{part=p[0];build();}));
 if(part==='hair'&&!base(D.id).hair)el('div','font:700 11px Arial,sans-serif;opacity:.8','Ta postać nie ma włosów. Kolor posłuży do brody i wąsów.',s);
 const sw=row(s);
 PAL.forEach(col=>{const b=el('div','width:30px;height:30px;border-radius:50%;cursor:pointer;background:'+col+';border:3px solid '+(D[part]===col?'#ffd93b':'#14102b'),null,sw);b.onclick=()=>{D[part]=col;build();};});
 const ci=el('input','width:44px;height:34px;border:none;padding:0;background:none',null,sw);ci.type='color';ci.value=hex(D[part]);ci.oninput=()=>{D[part]=ci.value;};ci.onchange=()=>build();
 s=sec('3. OKULARY');let r1=row(s);GL.forEach((n,i)=>chip(r1,n,D.gl===i,()=>{D.gl=i;build();}));
 s=sec('4. NAKRYCIE GŁOWY');r1=row(s);HT.forEach((n,i)=>chip(r1,n,D.ht===i,()=>{D.ht=i;build();}));
 s=sec('5. TWARZ');r1=row(s);FC.forEach((n,i)=>chip(r1,n,D.fc===i,()=>{D.fc=i;build();}));
 s=sec('6. DODATKI');r1=row(s);
 EXT.forEach(e=>{const on=D.ex.indexOf(e[0])>=0;chip(r1,e[1],on,()=>{if(on)D.ex=D.ex.filter(z=>z!==e[0]);else D.ex.push(e[0]);build();});});
 s=sec('🤖 GENERATOR Z OPISU');
 el('div','font:700 11px/1.35 Arial,sans-serif;opacity:.85','Opisz skin słowami, np. „cyberpunkowy colt z neonowym wizjerem i słuchawkami” albo „czerwony pirat z opaską”. To prosty generator oparty na słowach kluczowych, a nie prawdziwa sztuczna inteligencja.',s);
 const ta=el('textarea','width:100%;height:60px;border-radius:10px;border:3px solid #14102b;padding:6px;font:16px Arial,sans-serif;-webkit-user-select:text;user-select:text',null,s);
 ta.value=aiText;ta.placeholder='Opisz skin...';ta.oninput=()=>{aiText=ta.value;};
 ['keydown','keyup'].forEach(ev=>ta.addEventListener(ev,e=>e.stopPropagation()));
 const gb=el('button','font-size:min(3.8vh,14px)','🤖 GENERUJ',s);gb.className='btn green small';
 gb.onclick=()=>{aiText=ta.value;const r=ai(aiText);D=r.d;aiRes=r.txt;build();};
 if(aiRes)el('div','font:700 12px/1.35 Arial,sans-serif;color:#8fd8ff','Wygenerowano: '+aiRes,s);
 s=sec('MOJE SKINY ('+SV.list.length+'/12)');
 if(!SV.list.length)el('div','font:700 12px Arial,sans-serif;opacity:.8','Brak zapisanych. Kliknij 💾 ZAPISZ u góry.',s);
 SV.list.forEach((it,i)=>{
  const r2=el('div','display:flex;gap:5px;align-items:center;flex-wrap:wrap',null,s);
  el('div','flex:1;min-width:90px;font:900 12px Arial,sans-serif',it.name+' • '+base(it.d.id).name+(SV.act[it.d.id]&&JSON.stringify(SV.act[it.d.id])===JSON.stringify(it.d)?' ✅':''),r2);
  chip(r2,'WCZYTAJ',false,()=>{D=clone(it.d);build();});
  chip(r2,'W GRZE',false,()=>{SV.act[it.d.id]=clone(it.d);save();try{buildSelect();}catch(e){}toast('Ustawiono w grze: '+it.name);build();});
  chip(r2,'🗑️',false,()=>{SV.list.splice(i,1);save();build();});
 });
 if(Object.keys(SV.act).length){chip(s,'ZDEJMIJ WSZYSTKIE SKINY Z GRY',false,()=>{SV.act={};save();try{buildSelect();}catch(e){}build();});}
 right.scrollTop=st;
}
function saveDesign(){
 if(SV.list.length>=12)return toast('Maksymalnie 12 zapisanych skinów');
 const n=prompt('Nazwa skina:',nm||'Mój skin');if(n===null)return;
 nm=(n.trim()||'Mój skin').slice(0,24);
 SV.list.push({name:nm,d:clone(D)});save();toast('Zapisano: '+nm);build();
}

/* ---------- GENERATOR Z OPISU ---------- */
const CW=[['czerwon','#e0302f'],['bordow','#8a1a2a'],['pomarańcz','#ff8a1f'],['pomaranc','#ff8a1f'],['żółt','#ffd93b'],['zolt','#ffd93b'],['złot','#e8b923'],['zlot','#e8b923'],['zielon','#2fbf4a'],['limonk','#a6e02f'],['turkus','#19c9c1'],['cyjan','#19e6ff'],['niebiesk','#2f7bff'],['granat','#1a2f7a'],['fiolet','#8a4bff'],['purpur','#a02fd0'],['różow','#ff6fb5'],['rozow','#ff6fb5'],['biał','#f4f4f8'],['bial','#f4f4f8'],['czarn','#1c1c26'],['szar','#8a929c'],['srebrn','#c4cbd6'],['brązow','#7a4a22'],['brazow','#7a4a22'],['neon','#19e6ff']];
const NOUN={col:['strój','stroj','ubran','koszul','kurtk','ciał','cial','bluz','kombinez','pancerz'],skin:['skór','skor','twarz','cer'],hair:['włos','wlos','fryzur','czupryn'],gun:['broń','bron','pistolet','karabin','strzelb','miecz','kilof'],acc:['akcesor','czapk','kapelusz','koron','okular','szalik','peleryn','skrzyd','słuchawk','sluchawk','płaszcz','plaszcz','maska','maski']};
const nounOf=w=>{for(const k in NOUN)if(NOUN[k].some(st=>w.indexOf(st)===0))return k;return null;};
const THEMES=[
 [/cyber|neon|przyszł|przyszl/,n=>{n.col='#2a0a5a';n.acc='#19e6ff';n.gl=3;n.ex.push('phones');if(n.hair)n.hair='#ff2bd6';}],
 [/świąt|swiat|mikołaj|mikolaj/,n=>{n.col='#d42a2a';n.acc='#d42a2a';n.ht=7;n.fc=2;n.hair='#f4f4f8';}],
 [/pirat/,n=>{n.col='#2a2a3a';n.acc='#c02a2a';n.ht=8;n.fc=4;}],
 [/kowboj|kowbojsk/,n=>{n.col='#8a5a2a';n.acc='#6a3a1a';n.ht=6;n.fc=1;}],
 [/ninja/,n=>{n.col='#1c1c26';n.acc='#c02a2a';n.fc=3;}],
 [/król|krol|królew|krolew/,n=>{n.col='#7a2fd0';n.acc='#ffd93b';n.ht=3;n.ex.push('cape');}],
 [/robot|kosmit|kosmos/,n=>{n.col='#9aa6b5';n.skin='#c9d3df';n.acc='#19e6ff';n.gl=3;n.ex.push('ant');}],
 [/duch|widmo/,n=>{n.col='#f4f4f8';n.skin='#f4f4f8';n.acc='#c4cbd6';}],
 [/diabe|demon/,n=>{n.col='#c02a2a';n.acc='#8a1a1a';n.ex.push('horns','cape');}],
 [/anioł|aniol/,n=>{n.col='#f4f4f8';n.acc='#ffe45c';n.ex.push('wings','halo');}],
 [/gamer|gracz/,n=>{n.col='#2a2a58';n.acc='#8aff56';n.gl=3;n.ex.push('phones');}],
 [/wampir/,n=>{n.col='#14102b';n.skin='#e8e8f0';n.acc='#8a1a2a';n.ex.push('cape');}],
 [/zim|śnieg|snieg/,n=>{n.col='#3b9bff';n.acc='#e03030';n.ht=5;n.ex.push('scarf');}],
 [/słodk|slodk|cukier/,n=>{n.col='#ff8fd0';n.acc='#8fe3ff';n.fc=5;}]
];
function ai(text){
 const t=text.toLowerCase().replace(/[„”"]/g,'');
 const out=[];
 const bc=chars().find(b=>t.indexOf(b.id)>=0||t.indexOf(b.name.toLowerCase())>=0);
 const n=defD(bc||base(D.id));
 if(bc)out.push('postać '+bc.name);
 let ntr=0;
 THEMES.forEach(th=>{if(th[0].test(t)){th[1](n);ntr++;}});
 if(ntr)out.push('styl ('+ntr+')');
 const has=(re)=>re.test(t),add=k=>{if(n.ex.indexOf(k)<0)n.ex.push(k);};
 if(has(/monokl/)){n.gl=5;}else if(has(/gogl/)){n.gl=6;}else if(has(/wizjer/)){n.gl=3;}else if(has(/3d/)){n.gl=4;}
 else if(has(/okular/)){n.gl=has(/okrągł|okragl/)?1:has(/przeciws|słonecz|slonecz|ciemn/)?2:n.gl||1;}
 if(has(/cylinder/))n.ht=2;else if(has(/koron/))n.ht=3;else if(has(/imprez/))n.ht=4;
 else if(has(/kowboj/))n.ht=6;else if(has(/pirat/))n.ht=8;
 else if(has(/czapk/)){n.ht=has(/daszk/)?1:has(/zimow|beanie/)?5:has(/mikołaj|mikolaj|świąt|swiat/)?7:n.ht||1;}
 else if(has(/kapelusz/))n.ht=has(/pirat/)?8:6;
 if(has(/wąs|was[yi]?\b/))n.fc=1;if(has(/brod/))n.fc=2;if(has(/ninja|masc|maski|maska/))n.fc=3;if(has(/opask/))n.fc=4;if(has(/rumień|rumien/))n.fc=5;
 if(has(/peleryn|płaszcz|plaszcz/))add('cape');if(has(/skrzyd/))add('wings');if(has(/szalik/))add('scarf');
 if(has(/słuchawk|sluchawk/))add('phones');if(has(/anten/))add('ant');if(has(/aureol/))add('halo');if(has(/\brog/))add('horns');
 const tk=t.split(/[^a-ząćęłńóśźż0-9]+/).filter(Boolean),free=[];
 tk.forEach((w,i)=>{
  const c=CW.find(z=>w.indexOf(z[0])===0);if(!c)return;
  let part2=null;
  for(let j=i+1;j<=i+3&&j<tk.length&&!part2;j++){if(CW.some(z=>tk[j].indexOf(z[0])===0))break;part2=nounOf(tk[j]);}
  for(let j=i-1;j>=i-2&&j>=0&&!part2;j--){if(CW.some(z=>tk[j].indexOf(z[0])===0))break;part2=nounOf(tk[j]);}
  if(part2){n[part2]=c[1];out.push('kolor: '+PART.find(p=>p[0]===part2)[1]);}else free.push(c[1]);
 });
 if(free[0]){n.col=free[0];out.push('kolor ciała');}
 if(free[1]){n.acc=free[1];out.push('kolor akcesoriów');}
 if(/losow/.test(t)){randomize(n);out.push('losowo');}
 if(!out.length)out.push('nic nie rozpoznano, spróbuj użyć słów jak: kolory, okulary, czapka, korona, ninja, pirat');
 else{
  const L=[];if(n.gl)L.push('okulary');if(n.ht)L.push('nakrycie głowy');if(n.fc)L.push('twarz');if(n.ex.length)L.push('dodatki ('+n.ex.length+')');
  if(L.length)out.push('akcesoria: '+L.join(', '));
 }
 return{d:n,txt:out.join(' • ')};
}
function randomize(n){
 n=n||D;const rp=a=>a[Math.random()*a.length|0];
 n.col=rp(PAL.slice(0,8));n.skin=rp(PAL.slice(12));n.gun=rp(PAL);n.acc=rp(PAL.slice(0,8));if(base(n.id).hair)n.hair=rp(PAL);
 n.gl=Math.random()*GL.length|0;n.ht=Math.random()*HT.length|0;n.fc=Math.random()<.5?0:(Math.random()*FC.length|0);
 n.ex=EXT.filter(()=>Math.random()<.2).map(e=>e[0]);
 if(n===D)aiRes='';
}

/* ---------- WYSYŁANIE ---------- */
const sd=el('div','position:fixed;inset:0;z-index:440;background:rgba(10,5,30,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:14px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center;overflow:auto','',document.body);
function descr(name){
 const b=base(D.id),ex=D.ex.map(k=>EXT.find(e=>e[0]===k)[1]).join(', ')||'brak';
 return 'Propozycja skina\nNazwa: '+name+'\nPostać: '+b.name+'\nKolory: ciało '+D.col+', skóra '+D.skin+', włosy '+(b.hair?(D.hair||b.hair):'brak')+', broń '+D.gun+', akcesoria '+D.acc+'\nOkulary: '+GL[D.gl]+'\nNakrycie głowy: '+HT[D.ht]+'\nTwarz: '+FC[D.fc]+'\nDodatki: '+ex+(aiText?'\nOpis autora: '+aiText.slice(0,300):'')+'\n\n(wysłano z gry Brawl Arena)';
}
function png(name,cb){
 const W2=600,H2=600,c2=document.createElement('canvas');c2.width=W2;c2.height=H2;
 const g=c2.getContext('2d'),bg=g.createLinearGradient(0,0,0,H2);bg.addColorStop(0,'#2a1a7a');bg.addColorStop(1,'#0a2a4a');g.fillStyle=bg;g.fillRect(0,0,W2,H2);
 const b=base(D.id),r=H2*.19,s=r/b.r;
 g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(W2/2,H2*.62+r*1.1,r*1.2,r*.4,0,0,7);g.fill();
 paint(g,W2/2,H2*.62,b,.3,{s:s},D,_dbPrev);
 tx(g,name,W2/2,H2-36,34,'#ffd93b');
 c2.toBlob(cb,'image/png');
}
function openSend(){
 sd.innerHTML='';sd.style.display='flex';
 el('div','font-size:min(5.4vh,22px);color:#ffd93b','📤 PROPOZYCJA SKINA',sd);
 const ni=el('input','font:inherit;font-size:18px;border-radius:10px;border:4px solid #14102b;padding:6px 10px;width:min(80vw,320px);text-align:center;-webkit-user-select:text;user-select:text',null,sd);
 ni.placeholder='Nazwa skina';ni.value=nm||'';['keydown','keyup'].forEach(ev=>ni.addEventListener(ev,e=>e.stopPropagation()));
 el('div','font:700 13px/1.4 Arial,sans-serif;max-width:560px','Propozycja trafi na adres: '+MAIL+'. Strona nie wysyła maili sama: otwiera Pocztę albo menu udostępniania na Twoim telefonie, a Ty klikasz „Wyślij”. Nie podawaj w wiadomości danych osobowych.',sd);
 const nmv=()=>{nm=(ni.value.trim()||'Mój skin').slice(0,24);return nm;};
 const bt=(t,cls,fn)=>{const b=el('button','font-size:min(4vh,15px)',t,sd);b.className='btn small '+cls;b.onclick=fn;return b;};
 bt('📤 UDOSTĘPNIJ OBRAZEK + OPIS','green',()=>{
  const n=nmv();
  png(n,async blob=>{
   if(!blob)return toast('Nie udało się zrobić obrazka');
   const f=new File([blob],'skin.png',{type:'image/png'}),txt='Do: '+MAIL+'\n\n'+descr(n);
   if(navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f],title:'Propozycja skina: '+n,text:txt});return;}catch(e){if(e&&e.name==='AbortError')return;}
   }
   toast('Udostępnianie z obrazkiem niedostępne. Użyj pozostałych przycisków.');
  });
 });
 bt('✉️ OTWÓRZ POCZTĘ (sam opis)','blue',()=>{const n=nmv();location.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Propozycja skina: '+n)+'&body='+encodeURIComponent(descr(n));});
 bt('🖼️ POKAŻ OBRAZEK (do zapisania)','blue',()=>{
  const n=nmv();
  png(n,blob=>{
   if(!blob)return;const u=URL.createObjectURL(blob);
   sd.innerHTML='';
   const im=el('img','max-height:70vh;max-width:90vw;border-radius:14px;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto',null,sd);im.src=u;
   el('div','font:700 13px Arial,sans-serif','iPhone: przytrzymaj obraz i wybierz „Dodaj do Zdjęć”. Komputer: kliknij POBIERZ.',sd);
   const r3=el('div','display:flex;gap:8px',null,sd);
   const a=el('a','text-decoration:none','POBIERZ',r3);a.href=u;a.download='skin.png';a.className='btn green small';
   const z=el('button','','WRÓĆ',r3);z.className='btn blue small';z.onclick=()=>{URL.revokeObjectURL(u);openSend();};
  });
 });
 bt('📋 KOPIUJ ADRES E-MAIL','blue',()=>{try{navigator.clipboard.writeText(MAIL).then(()=>toast('Skopiowano adres'),()=>prompt('Adres:',MAIL));}catch(e){prompt('Adres:',MAIL);}});
 bt('ZAMKNIJ','red',()=>{nmv();sd.style.display='none';});
}

/* ---------- PĘTLA I WEJŚCIE ---------- */
let raf=0;
function draw(now){
 raf=requestAnimationFrame(draw);
 const w=cv.clientWidth,h=cv.clientHeight,dp=Math.min(window.devicePixelRatio||1,2);
 if(!w||!h)return;
 if(cv.width!==Math.round(w*dp)||cv.height!==Math.round(h*dp)){cv.width=Math.round(w*dp);cv.height=Math.round(h*dp);}
 cx.setTransform(dp,0,0,dp,0,0);cx.clearRect(0,0,w,h);
 const b=base(D.id),r=h*.19,s=r/b.r,t=now/1000,ang=Math.sin(t*.8)*.7+.2;
 const g=cx.createRadialGradient(w/2,h*.55,10,w/2,h*.55,h*.5);g.addColorStop(0,'rgba(120,200,255,.28)');g.addColorStop(1,'rgba(120,200,255,0)');
 cx.fillStyle=g;cx.fillRect(0,0,w,h);
 cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(w/2,h*.58+r*1.1,r*1.2,r*.4,0,0,7);cx.fill();
 paint(cx,w/2,h*.58+Math.sin(t*2)*2,b,ang,{s:s},D,_dbPrev);
}
function open(){
 try{initAudio();}catch(e){}
 const b=chars().find(x=>x.id===(BR[sel]&&BR[sel].id));
 if(b&&D.id!==b.id&&!SV.act[b.id])D=defD(b);else if(SV.act[D.id]&&D.id===(BR[sel]&&BR[sel].id))D=clone(SV.act[D.id]);
 ov.style.display='flex';sd.style.display='none';window.__DUCK=true;
 build();cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);
}
function close(){cancelAnimationFrame(raf);ov.style.display='none';sd.style.display='none';window.__DUCK=false;}
window.addEventListener('keydown',e=>{
 if(ov.style.display==='none')return;
 if(e.key==='Escape'){close();e.preventDefault();e.stopImmediatePropagation();}
},true);

/* ---------- PODPIĘCIE DO EKRANU MINIGRY ---------- */
const grid=document.getElementById('mngrid');
function patch(){
 if(!grid)return;
 grid.querySelectorAll('.mgc').forEach(d=>{
  const n=d.children[1];
  if(!n||n.textContent!=='Skin Generator'||d.dataset.g72)return;
  d.dataset.g72='1';d.classList.remove('lk');
  d.children[3].textContent='🎨 Zapisane skiny: '+SV.list.length;
  d.onclick=open;
 });
}
if(grid){new MutationObserver(patch).observe(grid,{childList:true});patch();}
try{buildSelect();}catch(e){}
})();
