(function(){
if(window.__p80)return;window.__p80=1;
const K='brawlRzepka1',BOOST_MS=10*60*1000;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
let SV=Object.assign({pts:20,inv:{},dbl:0,boostEnd:0,free:''},jget(K,{}));
SV.inv=Object.assign({pizza:0,hotdog:0,energy:0,boost:0},SV.inv||{});
const save=()=>{try{localStorage.setItem(K,JSON.stringify(SV));}catch(e){}};
const isClient=()=>typeof NET!=='undefined'&&NET.role==='client';
const boostOn=()=>SV.boostEnd>Date.now();
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const ITEMS=[
{k:'pizza',ic:'🍕',n:'Pizza Książula',p:60,d:'Używasz w meczu (1 na mecz): losowy rywal, bot albo gracz, pisze „zaraz umrę” i po chwili ginie.'},
{k:'boost',ic:'⚡',n:'Easy Boost',p:40,d:'Po aktywacji 10 minut szybszego biegu (+25%) w każdym meczu.'},
{k:'hotdog',ic:'🌭',n:'Hot-dog',p:30,d:'Używasz w meczu: leczy 2000 życia.'},
{k:'energy',ic:'🥤',n:'Energetyk',p:45,d:'Używasz w meczu: super ładuje się natychmiast.'},
{k:'dbl',ic:'🎟️',n:'Karta Podwójna',p:50,d:'Rzepki z następnych 3 meczów są podwojone.'}
];
const dealIdx=()=>{const d=new Date();return(d.getFullYear()*366+d.getMonth()*31+d.getDate())%ITEMS.length;};
const price=(it,i)=>Math.round(it.p*(i===dealIdx()?.7:1));

const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

/* ---------- PRZEDMIOTY W MECZU ---------- */
const canUse=()=>!!(G&&P&&state==='play'&&!G.over&&G.count<=0&&!P.dead&&!G.tr&&!G.hr&&!isClient());
function usePizza(){
 if(!canUse())return;
 if(SV.inv.pizza<1)return toast('Nie masz Pizzy Książula');
 if(G.pzUsed)return toast('Pizza już użyta w tym meczu');
 const c=G.ents.filter(o=>o!==P&&!o.dead&&o.team!==P.team&&!o.dummy&&!o.boss);
 if(!c.length)return toast('Brak celu dla pizzy');
 const t=c[Math.random()*c.length|0];
 SV.inv.pizza--;save();G.pzUsed=true;
 (G.pz=G.pz||[]).push({e:t,t:2.6});
 toast('🍕 Pizza Książula! '+(t.nick||t.d.name)+' zaraz umrze...');
 sfx(300,.3,'triangle',.06,-120);
}
function useHot(){
 if(!canUse())return;
 if(SV.inv.hotdog<1)return toast('Nie masz Hot-doga');
 if(P.hp>=P.max)return toast('Masz pełne życie');
 SV.inv.hotdog--;save();heal(P,2000);sfx(520,.2,'triangle',.06,300);
}
function useEn(){
 if(!canUse())return;
 if(SV.inv.energy<1)return toast('Nie masz Energetyka');
 if(P.sup>=100)return toast('Super jest już gotowy');
 SV.inv.energy--;save();P.sup=100;sfx(700,.25,'square',.05,400);
}
const USES=[usePizza,useHot,useEn],KEYS=['z','c','v'],ICO=['🍕','🌭','🥤'],KI=['pizza','hotdog','energy'];
let mouseOn=false;
const ib=i=>{const r=Math.min(24,H*.055);return{x:W-r-12,y:H*.27+i*(r*2+12),r:r};};
window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mouseOn=true;},true);
window.addEventListener('pointerdown',e=>{
 mouseOn=e.pointerType==='mouse';
 if(e.target!==cv||!canUse())return;
 for(let i=0;i<3;i++){
  const b=ib(i);
  if(Math.hypot(e.clientX-b.x,e.clientY-b.y)<b.r+6){e.preventDefault();e.stopImmediatePropagation();USES[i]();return;}
 }
},true);
window.addEventListener('keydown',e=>{
 if(e.target&&e.target.tagName==='INPUT')return;
 const i=KEYS.indexOf(e.key.toLowerCase());
 if(i>=0&&!e.repeat)USES[i]();
},true);

const _dc=drawControls;
drawControls=function(){
 _dc.apply(this,arguments);
 if(!G||!P||G.over||!canUse())return;
 for(let i=0;i<3;i++){
  const b=ib(i),n=SV.inv[KI[i]]|0,ok=n>0&&!(i===0&&G.pzUsed);
  ctx.fillStyle=ok?'rgba(255,255,255,.9)':'rgba(40,30,70,.7)';
  ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,7);ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#14102b';ctx.stroke();
  ctx.font=Math.round(b.r*1.1)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.globalAlpha=ok?1:.45;ctx.fillStyle='#000';ctx.fillText(ICO[i],b.x,b.y+2);ctx.globalAlpha=1;
  tx(ctx,'x'+n,b.x,b.y+b.r+9,11,ok?'#fff':'#aaa');
  if(mouseOn)tx(ctx,KEYS[i].toUpperCase(),b.x-b.r-8,b.y,11,'#ffd93b');
 }
 if(boostOn()){const s=Math.ceil((SV.boostEnd-Date.now())/1000);tx(ctx,'⚡ '+((s/60)|0)+':'+('0'+s%60).slice(-2),W-48,H*.27+3*(Math.min(24,H*.055)*2+12)+4,12,'#ffd93b');}
};

/* ---------- EFEKTY: pizza i boost ---------- */
const _st=step;
step=function(e,mx,my,dt){
 if(G&&e===P&&boostOn()){mx*=1.25;my*=1.25;}
 return _st.call(this,e,mx,my,dt);
};
const _u=update;
update=function(dt){
 _u.apply(this,arguments);
 if(!G||G.over||isClient()||!G.pz||G.count>0)return;
 for(let i=G.pz.length-1;i>=0;i--){
  const z=G.pz[i];
  if(z.e.dead){G.pz.splice(i,1);continue;}
  z.t-=dt;
  if(z.t<=0){z.e.inv=0;hurt(z.e,1e7,P,0,0);G.pz.splice(i,1);}
 }
};
const _dw=drawBushes;
drawBushes=function(a,b,c,d){
 _dw.apply(this,arguments);
 if(!G||!G.pz)return;
 for(const z of G.pz){
  const e=z.e;if(e.dead)continue;
  const x=e.x,y=e.y-e.r*2.3-34;
  ctx.save();rr(ctx,x-50,y-14,100,26,10);ctx.fillStyle='#fff';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#14102b';ctx.stroke();
  ctx.beginPath();ctx.moveTo(x-6,y+12);ctx.lineTo(x,y+22);ctx.lineTo(x+6,y+12);ctx.closePath();ctx.fillStyle='#fff';ctx.fill();ctx.stroke();ctx.restore();
  tx(ctx,'zaraz umrę',x,y,13,'#c21d1d',null,2);
 }
};

/* ---------- NAGRODY PO MECZU ---------- */
const rz=el('div','color:#8aff56;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rz.className='sub ol';
document.getElementById('rs').after(rz);
const _sr=showResult;
showResult=function(){
 rz.textContent='';
 _sr.apply(this,arguments);
 try{
  if(G&&P&&!G.rzd&&!G.vr&&!G.tr&&!G.hr){
   G.rzd=true;
   let n=3+(P.kills|0)*2;
   if(G.sd||G.sdc){const pl=G.place|0;n+=pl===1?12:pl===2?8:pl===3?5:pl>0?2:0;}
   else n+=G.winner===P.team?10:G.winner===-1?4:2;
   let dbl=false;
   if(SV.dbl>0){n*=2;SV.dbl--;dbl=true;}
   SV.pts+=n;save();upd();
   rz.textContent='🥬 +'+n+' rzepek'+(dbl?' (x2)':'')+' • razem '+SV.pts;
  }
 }catch(e){}
};

/* ---------- EKRAN SKLEPU ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='rzmk';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="rzb">◀</button><div class="h2 ol">🥬 RZEPKA MARKET</div><div class="h2 ol" id="rzp" style="margin-left:auto"></div></div><div id="rzi" class="sub ol" style="text-align:center;font-size:min(3.4vh,13px)"></div><div id="rzg" style="width:100%;max-width:900px;overflow:auto;max-height:76vh;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(40vh,210px),1fr));gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
function render(){
 if(!sc.classList.contains('on'))return;
 q('rzp').textContent='🥬 '+SV.pts;
 q('rzi').textContent=(boostOn()?'⚡ Easy Boost aktywny jeszcze '+Math.ceil((SV.boostEnd-Date.now())/60000)+' min • ':'')+(SV.dbl>0?'🎟️ Podwójne rzepki: '+SV.dbl+' mecze • ':'')+'Rzepki zdobywasz za mecze';
 const g=q('rzg');g.innerHTML='';
 const fc=el('div','border:3px solid #ffd93b;border-radius:12px;background:rgba(0,0,0,.4);padding:8px;display:flex;flex-direction:column;gap:5px;text-align:center',null,g);
 el('div','font-size:min(8vh,32px)','🎁',fc);
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#fff','DZIENNY PREZENT',fc);
 const fb=el('button','',SV.free===today()?'Odebrano (wróć jutro)':'ODBIERZ 5 🥬',fc);
 fb.className='btn green small';
 fb.onclick=()=>{if(SV.free===today())return toast('Już odebrano dzisiaj');SV.free=today();SV.pts+=5;save();upd();toast('Odebrano 5 rzepek');render();};
 ITEMS.forEach((it,i)=>{
  const d=el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#2f9a5a,#1a5a3a);padding:8px;display:flex;flex-direction:column;gap:5px;text-align:center;position:relative;text-shadow:1px 1px 0 #14102b;color:#fff',null,g);
  const deal=i===dealIdx();
  if(deal)el('div','position:absolute;top:-6px;right:-4px;background:#ff3b3b;border:2px solid #14102b;border-radius:8px;font:900 11px Arial,sans-serif;padding:1px 6px','-30%',d);
  el('div','font-size:min(8vh,32px)',it.ic,d);
  el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif',it.n,d);
  el('div','font:700 min(3.2vh,12px)/1.3 Arial,sans-serif;opacity:.95',it.d,d);
  const have=it.k==='dbl'?SV.dbl:(SV.inv[it.k]|0);
  el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#ffd93b','Masz: '+have+(it.k==='dbl'?' meczów':''),d);
  const r=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap',null,d);
  const bb=el('button','','KUP 🥬'+price(it,i),r);bb.className='btn blue small';
  bb.onclick=()=>{
   const p=price(it,i);
   if(SV.pts<p)return toast('Za mało rzepek! Masz '+SV.pts);
   SV.pts-=p;if(it.k==='dbl')SV.dbl+=3;else SV.inv[it.k]=(SV.inv[it.k]|0)+1;
   save();upd();toast('Kupiono: '+it.n);render();
  };
  if(it.k==='boost'){
   const ab=el('button','','AKTYWUJ',r);ab.className='btn green small';
   ab.onclick=()=>{
    if(boostOn())return toast('Boost już działa');
    if(SV.inv.boost<1)return toast('Najpierw kup Easy Boost');
    SV.inv.boost--;SV.boostEnd=Date.now()+BOOST_MS;save();toast('⚡ Boost aktywny na 10 minut!');render();
   };
  }
 });
}
q('rzb').onclick=()=>{state='menu';show('menu');};
setInterval(()=>{if(sc.classList.contains('on'))render();},20000);

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function upd(){mb.textContent='🥬 RZEPKA MARKET';}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('rzmk');render();};
upd();
})();
