(function(){
if(window.__p83)return;window.__p83=1;
const K='brawlGems1',K3='brawlArenaSave3';
const EX_C=1000,EX_G=30;
const WIN_G=2,WIN_G_CAP=30,DAILY_G=10,TEN_G=20;
const GL_WIN=4,GL_OTH=2,GL_KILL=1,GL_KILL_CAP=5;
const CN=['','Złoty','Neon','Mroczny','Cukierkowy','Lodowy'],CP=[0,40,50,60,70,80];
const PN=['','Robot','Duch','Kotek'],PP=[0,60,80,100];
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
let S=Object.assign({g:0,o:0,wins:0,day:'',dayWon:false,dayG:0},jget(K,{}));
S.g=Math.max(0,S.g|0);S.o=Math.max(0,S.o|0);
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};
const menu=document.getElementById('menu');
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:2147483000;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}
const coins=()=>window.__COIN?window.__COIN.get():0;

/* ---------- API DLA INNYCH PLIKÓW ---------- */
window.__GEM={
 get:()=>S.g,
 add:n=>{if(!cheat()&&n>0){S.g+=Math.floor(n);save();refresh();}},
 spend:n=>{if(S.g<n)return false;S.g-=n;save();refresh();return true;},
 payPrem:payPrem
};
window.__GLINT={
 get:()=>S.o,
 add:n=>{if(!cheat()&&n>0){S.o+=Math.floor(n);save();refresh();}},
 spend:n=>{if(S.o<n)return false;S.o-=n;save();refresh();return true;}
};

/* ---------- PŁATNOŚĆ ZA PREMIUM: MONETY ALBO GEMY ---------- */
function payPrem(cp,gp,done){
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować');
 const ov=el('div','position:fixed;inset:0;z-index:2147483100;background:rgba(10,5,30,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center','',document.body);
 el('div','font-size:min(6vh,24px);color:#ffd93b','💎 KUP PREMIUM',ov);
 el('div','font:700 min(3.8vh,15px) Arial,sans-serif;max-width:460px','Odblokowuje drugi tor nagród w tym karnecie. Wybierz sposób płatności.',ov);
 el('div','font:700 min(3.6vh,14px) Arial,sans-serif;color:#8fd8ff','Masz: 🪙 '+coins()+'  •  💎 '+S.g,ov);
 const close=()=>ov.remove();
 const b1=el('button','font-size:min(4.4vh,17px)','ZAPŁAĆ '+cp+' 🪙',ov);b1.className='btn blue';
 b1.onclick=()=>{
  if(!window.__COIN)return toast('Brakuje window.__COIN w pack4.js');
  if(coins()<cp)return toast('Za mało monet! Brakuje '+(cp-coins())+' 🪙');
  window.__COIN.add(-cp);close();done();
 };
 const b2=el('button','font-size:min(4.4vh,17px)','ZAPŁAĆ '+gp+' 💎',ov);b2.className='btn green';
 b2.onclick=()=>{
  if(S.g<gp)return toast('Za mało gemów! Brakuje '+(gp-S.g)+' 💎. Wymienisz monety w Skarbcu.');
  S.g-=gp;save();refresh();close();done();
 };
 const b3=el('button','font-size:min(3.8vh,14px)','ANULUJ',ov);b3.className='btn red small';b3.onclick=close;
}

/* ---------- PASEK WALUT W MENU ---------- */
const chip=el('div','position:absolute;left:max(env(safe-area-inset-left),8px);top:calc(max(env(safe-area-inset-top),0px) + 8px);z-index:7;display:flex;gap:6px;cursor:pointer',null,menu);
const mkP=()=>el('div','background:rgba(0,0,0,.5);border:2px solid rgba(255,255,255,.35);border-radius:16px;padding:.15em .7em;color:#fff;font:900 min(3.4vh,13px) "Arial Black",Impact,sans-serif',null,chip);
const pG=mkP(),pO=mkP();
function refresh(){pG.textContent='💎 '+S.g;pO.textContent='✨ '+S.o;}
refresh();setInterval(refresh,2000);
chip.onclick=()=>openHub();

/* ---------- PO MECZU: GEMY I ODBŁYSKI ---------- */
const rr=el('div','color:#8fd8ff;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rr.className='sub ol';
document.getElementById('rs').after(rr);
const _sr=showResult;
showResult=function(){
 rr.textContent='';
 _sr.apply(this,arguments);
 try{
  if(G&&P&&!G.gld&&!G.vr&&!G.tr&&!G.hr&&!cheat()){
   G.gld=true;
   const win=(G.sd||G.sdc)?(G.place|0)===1:G.winner===P.team;
   let o=(win?GL_WIN:GL_OTH)+Math.min(GL_KILL_CAP,(P.kills|0)*GL_KILL),g=0;
   if(win){
    if(S.day!==today()){S.day=today();S.dayG=0;S.dayWon=false;}
    if(!S.dayWon){g+=DAILY_G;S.dayWon=true;}
    if(S.dayG<WIN_G_CAP){const a=Math.min(WIN_G,WIN_G_CAP-S.dayG);g+=a;S.dayG+=a;}
    S.wins++;if(S.wins%10===0)g+=TEN_G;
   }
   S.g+=g;S.o+=o;save();refresh();
   rr.textContent=(g?'💎 +'+g+' gemów • ':'')+'✨ +'+o+' odbłysków';
  }
 }catch(e){}
};

/* ---------- SKARBIEC ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='gemsh';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="gmb">◀</button><div class="h2 ol">💎 SKARBIEC</div><button class="btn blue small" id="gmt1">WYMIANA</button><button class="btn blue small" id="gmt2">SKINY ✨</button><div class="h2 ol" id="gmw" style="margin-left:auto"></div></div><div id="gmn" class="sub ol" style="text-align:center;font-size:min(3.4vh,13px)"></div><div id="gmc" style="width:100%;max-width:900px;overflow:auto;max-height:76vh;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let tab=0,ci=0;
function render(){
 if(!sc.classList.contains('on'))return;
 q('gmw').textContent='🪙 '+coins()+'  💎 '+S.g+'  ✨ '+S.o;
 q('gmt1').style.outline=tab===0?'3px solid #ffd93b':'none';
 q('gmt2').style.outline=tab===1?'3px solid #ffd93b':'none';
 q('gmn').textContent=tab===0?'Kurs: '+EX_C+' monet = '+EX_G+' gemów (wymiana tylko w tę stronę).':'Odbłyski ✨ wydasz tylko na skiny.';
 const b=q('gmc');b.innerHTML='';
 if(tab===0)exchange(b);else skins(b);
}
function exchange(b){
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(44vh,230px),1fr));gap:8px',null,b);
 [[1,''],[5,''],[8,'cena Premium karnetu']].forEach(x=>{
  const c=x[0]*EX_C,gm=x[0]*EX_G;
  const d=el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#3a4a9a,#1a2460);padding:10px;display:flex;flex-direction:column;gap:6px;text-align:center;text-shadow:1px 1px 0 #14102b;color:#fff',null,g);
  el('div','font-size:min(7vh,28px)','🪙 → 💎',d);
  el('div','font-size:min(4.4vh,17px)',c+' 🪙 = '+gm+' 💎',d);
  if(x[1])el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#ffd93b',x[1],d);
  const bt=el('button','',null,d);bt.className='btn green small';bt.textContent='WYMIEŃ';
  bt.onclick=()=>{
   if(cheat())return toast('Wyłącz kod Quorek, żeby wymieniać');
   if(!window.__COIN)return toast('Brakuje window.__COIN w pack4.js');
   if(coins()<c)return toast('Za mało monet! Brakuje '+(c-coins())+' 🪙');
   window.__COIN.add(-c);S.g+=gm;save();refresh();toast('Wymieniono: +'+gm+' 💎');render();
  };
 });
 const t=el('div','margin-top:10px;background:rgba(0,0,0,.35);border:3px solid #14102b;border-radius:12px;padding:10px;font:700 min(3.4vh,13px)/1.5 Arial,sans-serif;color:#fff',null,b);
 t.textContent='Jak zdobyć 💎: wymiana monet, wygrana w meczu (+'+WIN_G+', do '+WIN_G_CAP+' dziennie), pierwsza wygrana dnia (+'+DAILY_G+') i co 10. wygrana (+'+TEN_G+').\nJak zdobyć ✨: każdy mecz (+'+GL_OTH+', wygrana +'+GL_WIN+') i zabójstwa (+'+GL_KILL+', maks. '+GL_KILL_CAP+').\nGemy wydasz m.in. na Premium karnetów (240 💎).';
 t.style.whiteSpace='pre-line';
}
function owned(id,k,plus){
 if(plus)return !!(window.__SKINS&&window.__SKINS.has(id,k));
 return((jget(K3,{}).own||{})[id]||[]).indexOf(k)>=0;
}
function buy(id,k,plus){
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować');
 const p=plus?PP[k]:CP[k];
 if(owned(id,k,plus))return;
 if(plus&&!window.__SKINS)return toast('Brakuje pack34.js (SKINY+)');
 if(S.o<p)return toast('Za mało odbłysków! Brakuje '+(p-S.o)+' ✨');
 S.o-=p;save();refresh();
 if(plus){window.__SKINS.give(id,k);toast('Kupiono skin: '+PN[k]);render();}
 else{
  const o=jget(K3,{});o.own=o.own||{};const a=o.own[id]=o.own[id]||[];
  if(a.indexOf(k)<0)a.push(k);
  try{localStorage.setItem(K3,JSON.stringify(o));}catch(e){}
  toast('Kupiono skin: '+CN[k]+'. Gra się odświeży...');setTimeout(()=>location.reload(),1400);
 }
}
function skins(b){
 const row=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(14vh,62px),1fr));gap:5px;margin-bottom:8px',null,b);
 BR.forEach((br,i)=>{
  const d=el('div','',null,row);d.className='card'+(i===ci?' sel':'');d.style.cssText='padding:2px;cursor:pointer;overflow:hidden';
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=96;cv.height=96;
  try{drawBrawler(cv.getContext('2d'),48,54,br,.4,{s:1.55});}catch(e){}
  el('div','font-size:9px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center',br.name,d);
  d.onclick=()=>{ci=i;render();};
 });
 const br=BR[ci],g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30vh,150px),1fr));gap:8px',null,b);
 const card=(nm,p,own,fn,tag)=>{
  const c=el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#3a4a9a,#1a2460);padding:8px;display:flex;flex-direction:column;gap:5px;text-align:center;text-shadow:1px 1px 0 #14102b;color:#fff',null,g);
  el('div','font-size:min(3.4vh,12px);opacity:.8',tag,c);
  el('div','font-size:min(4vh,15px)',nm+' '+br.name,c);
  if(own)el('div','font-size:min(3.4vh,12px);color:#8aff56','✔ POSIADANY',c);
  else{const bt=el('button','',null,c);bt.className='btn blue small';bt.textContent='KUP ✨'+p;bt.onclick=fn;}
 };
 for(let k=1;k<=5;k++)card(CN[k],CP[k],owned(br.id,k,false),()=>buy(br.id,k,false),'SKIN KLASYCZNY');
 for(let k=1;k<=3;k++)card(PN[k],PP[k],owned(br.id,k,true),()=>buy(br.id,k,true),'SKINY+');
}
q('gmb').onclick=()=>{state='menu';show('menu');};
q('gmt1').onclick=()=>{tab=0;render();};
q('gmt2').onclick=()=>{tab=1;render();};
function openHub(){state='select';show('gemsh');render();}

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','💎 SKARBIEC',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
mb.onclick=openHub;
})();
