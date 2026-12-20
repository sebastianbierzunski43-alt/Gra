(function(){
if(window.__p91)return;window.__p91=1;
const K='brawlAch1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const pl=(n,a,b,c)=>{const m=n%100,d=n%10;return n===1?a:(d>=2&&d<=4&&!(m>=12&&m<=14))?b:c;};
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}

/* ---------- STAN ---------- */
let S=Object.assign({c:{},cl:{},seen:null,bwm:{}},jget(K,{}));
if(!S.c||typeof S.c!=='object')S.c={};
if(!S.cl||typeof S.cl!=='object')S.cl={};
if(!S.bwm||typeof S.bwm!=='object')S.bwm={};
['m','w','k','d','s','g','str','bs','sd','sw','t3','bb','bw','kw','tm','qs','mk'].forEach(k=>{S.c[k]=Math.max(0,S.c[k]|0);});
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};

/* ---------- ŹRÓDŁA DANYCH Z INNYCH PLIKÓW ---------- */
function skinsN(){
 let n=0;
 const cnt=o=>{if(o&&typeof o==='object')Object.keys(o).forEach(k=>{if(Array.isArray(o[k]))n+=o[k].length;});};
 cnt(jget('brawlArenaSave3',{}).own);cnt(jget('brawlSkins2',{}).own);
 n+=(jget('brawlSeasonSkins1',{}).own||[]).length+(jget('brawlXmasSkins1',{}).own||[]).length;
 return n;
}
const guitar=()=>Object.values(jget('brawlGuitar1',{}).stars||{}).reduce((a,b)=>a+(b|0),0);
const cityN=()=>Object.keys(jget('brawlCityMissions1',{}).done||{}).length;
const advN=()=>Object.keys(jget('brawlAdvent1',{})).length;
function ext(){
 S.c.tm=Math.max(S.c.tm|0,jget('brawlArenaSave1',{}).tr|0);
 S.c.qs=Math.max(S.c.qs|0,jget('brawlQuests1',{}).st|0);
 S.c.mk=Math.max(S.c.mk|0,(jget('brawlGM1',{}).p||[]).length);
}

/* ---------- LISTA OSIĄGNIĘĆ ---------- */
const A=[
{id:'m',cat:'b',ic:'🎮',n:'Weteran Areny',t:[5,50,250],d:n=>'Zagraj '+n+' '+pl(n,'mecz','mecze','meczów'),v:()=>S.c.m},
{id:'w',cat:'b',ic:'🏆',n:'Zwycięzca',t:[3,30,150],d:n=>'Wygraj '+n+' '+pl(n,'mecz','mecze','meczów'),v:()=>S.c.w},
{id:'k',cat:'b',ic:'☠️',n:'Łowca',t:[25,250,1500],d:n=>'Pokonaj '+fmt(n)+' rywali',v:()=>S.c.k},
{id:'d',cat:'b',ic:'💥',n:'Burza ognia',t:[20000,200000,1000000],d:n=>'Zadaj '+fmt(n)+' obrażeń',v:()=>S.c.d},
{id:'s',cat:'b',ic:'⭐',n:'Superbohater',t:[10,100,500],d:n=>'Użyj super '+fmt(n)+' razy',v:()=>S.c.s},
{id:'g',cat:'b',ic:'💎',n:'Poszukiwacz klejnotów',t:[20,200,1000],d:n=>'Zbierz '+fmt(n)+' klejnotów w meczach',v:()=>S.c.g},
{id:'str',cat:'b',ic:'🔥',n:'Seria zwycięstw',t:[3,6,10],d:n=>'Wygraj '+n+' mecze z rzędu',v:()=>S.c.bs},
{id:'br',cat:'b',ic:'🧑‍🎤',n:'Wszechstronny',t:[3,8,15],d:n=>'Wygraj mecz '+n+' różnymi postaciami',v:()=>Object.keys(S.bwm).length},
{id:'sw',cat:'m',ic:'🌵',n:'Ostatni żywy',t:[1,15,60],d:n=>'Wygraj '+n+' '+pl(n,'Showdown','Showdowny','Showdownów'),v:()=>S.c.sw},
{id:'t3',cat:'m',ic:'🥉',n:'Na podium',t:[3,30,120],d:n=>'Zajmij miejsce 1-3 w Showdown '+n+' '+pl(n,'raz','razy','razy'),v:()=>S.c.t3},
{id:'bw',cat:'m',ic:'⚽',n:'Król piłki',t:[1,10,40],d:n=>'Wygraj '+n+' '+pl(n,'mecz','mecze','meczów')+' Brawl Ball',v:()=>S.c.bw},
{id:'kw',cat:'m',ic:'🥊',n:'Nokautujący',t:[1,10,30],d:n=>'Wygraj '+n+' '+pl(n,'mecz','mecze','meczów')+' Nokaut',v:()=>S.c.kw},
{id:'tower',cat:'m',ic:'🗼',n:'Zdobywca Wieży',t:[5,15,30],d:n=>'Dotrzyj do fali '+n+' w Wieży Przetrwania',v:()=>parseInt(localStorage.getItem('brawlTowerBest1')||'0',10)||0},
{id:'tr',cat:'p',ic:'🏔️',n:'Droga na szczyt',t:[50,500,2000],d:n=>'Zdobądź '+fmt(n)+' pucharów',v:()=>S.c.tm},
{id:'lv',cat:'p',ic:'🌟',n:'Rozwój konta',t:[5,20,50],d:n=>'Osiągnij poziom konta '+n,v:()=>jget('brawlQuests1',{}).lv|0},
{id:'qs',cat:'p',ic:'📋',n:'Codzienny gracz',t:[3,7,21],d:n=>'Odbierz bonus zadań dziennych '+n+' '+pl(n,'dzień','dni','dni')+' z rzędu',v:()=>S.c.qs},
{id:'sk',cat:'p',ic:'🎭',n:'Kolekcjoner skinów',t:[3,12,30],d:n=>'Zdobądź '+n+' skinów',v:skinsN},
{id:'fly',cat:'x',ic:'🚁',n:'Pilot',t:[50,300,1000],d:n=>'Zdobądź '+fmt(n)+' pkt w Arena Fly',v:()=>jget('brawlMiniBest1',{}).fly|0},
{id:'kuk',cat:'x',ic:'🛴',n:'Kurier uciekinier',t:[100,600,1500],d:n=>'Zdobądź '+fmt(n)+' pkt w Kukirin Game',v:()=>jget('brawlMiniBest1',{}).kuk|0},
{id:'gtr',cat:'x',ic:'🎸',n:'Gitarzysta',t:[3,15,30],d:n=>'Zdobądź '+n+' gwiazdek w Guitar Game',v:guitar},
{id:'city',cat:'x',ic:'🌆',n:'Mieszkaniec miasta',t:[1,4,6],d:n=>'Ukończ '+n+' '+pl(n,'misję','misje','misji')+' w mieście',v:cityN},
{id:'mk',cat:'x',ic:'🧩',n:'Twórca gier',t:[1,3,10],d:n=>'Stwórz '+n+' '+pl(n,'grę','gry','gier')+' w kreatorze',v:()=>S.c.mk},
{id:'adv',cat:'x',ic:'🎄',n:'Duch świąt',t:[1,12,24],d:n=>'Otwórz '+n+' '+pl(n,'drzwiczki','drzwiczki','drzwiczek')+' kalendarza adwentowego',v:advN},
{id:'tut',cat:'x',ic:'🎓',n:'Absolwent',t:[1],d:()=>'Ukończ tutorial',v:()=>localStorage.getItem('brawlTutDone1')==='1'?1:0,rw:[{c:100,g:1,o:5}]},
{id:'dark',cat:'x',ic:'💀',n:'Nie bój się ciemności',t:[1],h:true,d:()=>'Odkryj sekret gry',v:()=>jget('brawlHorror1',{}).u?1:0,rw:[{c:250,g:5,o:20}]}
];
const TN=['Brąz','Srebro','Złoto'],TC=['#cd7f32','#c4cbd6','#ffcc33'];
const DEFR=[{c:50,o:3},{c:150,g:2,o:10},{c:400,g:5,o:30}];
const val=a=>{try{return Math.max(0,+a.v()||0);}catch(e){return 0;}};
const reached=a=>{const v=val(a);let r=0;a.t.forEach(x=>{if(v>=x)r++;});return r;};
const shown=a=>!a.h||reached(a)>0;
const rwOf=(a,i)=>(a.rw&&a.rw[i])||(a.t.length===1?{c:200,g:3,o:15}:(DEFR[i]||DEFR[2]));
const rwLbl=r=>(r.c?'🪙 '+r.c:'')+(r.g?'  💎 '+r.g:'')+(r.o?'  ✨ '+r.o:'');
const wt=(a,i)=>a.t.length===1?3:i+1;
function points(){
 let p=0,m=0,d=0,t=0;
 A.forEach(a=>{const r=reached(a);for(let i=0;i<a.t.length;i++){const w=wt(a,i);m+=w;t++;if(i<r){p+=w;d++;}}});
 return{p:p,m:m,d:d,t:t};
}
const claimable=()=>A.reduce((n,a)=>n+Math.max(0,reached(a)-(S.cl[a.id]|0)),0);

/* ---------- POWIADOMIENIA ---------- */
function check(){
 ext();
 if(!S.seen)S.seen={};
 const out=[];
 A.forEach(a=>{
  const r=reached(a);
  if(S.seen[a.id]===undefined){S.seen[a.id]=r;return;}
  for(let i=S.seen[a.id];i<r;i++)out.push({a:a,i:i});
  if(r>S.seen[a.id])S.seen[a.id]=r;
 });
 save();return out;
}
const bq=[];let bBusy=false;
function pump(){
 if(bBusy||!bq.length)return;
 bBusy=true;const x=bq.shift(),col=TC[x.a.t.length===1?2:x.i];
 const b=el('div','position:fixed;top:10px;left:50%;transform:translate(-50%,-90px);transition:transform .4s;z-index:905;background:linear-gradient(#2a3a8a,#141c5a);border:4px solid '+col+';border-radius:14px;padding:6px 14px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center;box-shadow:0 0 16px '+col+'99;pointer-events:none',null,document.body);
 el('div','font-size:11px;color:'+col,'🏅 OSIĄGNIĘCIE!'+(x.a.t.length>1?' • '+TN[x.i]:''),b);
 el('div','font-size:15px',x.a.ic+' '+x.a.n,b);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transform='translate(-50%,0)';}));
 setTimeout(()=>{b.style.transform='translate(-50%,-90px)';setTimeout(()=>{b.remove();bBusy=false;pump();},450);},3200);
}
function announce(list){list.forEach(x=>bq.push(x));pump();}

/* ---------- LICZNIKI W MECZU ---------- */
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 const b=e&&typeof e.hp==='number'?e.hp:null;
 const r=_h.apply(this,arguments);
 try{
  if(b!==null&&G&&P&&src===P&&e!==P&&e.team!==P.team&&dmg>0){
   const a=Math.max(0,b-Math.max(0,e.hp));
   if(a>0)G.ad=(G.ad||0)+a;
  }
 }catch(x){}
 return r;
};
const _ts=trySuper;
trySuper=function(e){
 const r=_ts.apply(this,arguments);
 if(r&&G&&P&&e===P)G.as=(G.as|0)+1;
 return r;
};
function count(){
 const sdm=!!(G.sd||G.sdc),place=sdm?Math.max(1,G.place|0):0;
 const win=sdm?place===1:G.winner===P.team;
 const loss=sdm?place>3:(G.winner!==-1&&G.winner!==undefined&&G.winner!==P.team);
 const c=S.c;
 c.m++;c.k+=P.kills|0;c.d+=Math.round(G.ad||0);c.s+=G.as|0;c.g+=P.gt|0;
 if(win){c.w++;if(P.d&&P.d.id)S.bwm[P.d.id]=1;c.str++;if(c.str>c.bs)c.bs=c.str;}
 else if(loss)c.str=0;
 if(sdm){c.sd++;if(win)c.sw++;if(place<=3)c.t3++;}
 if(G.bb){c.bb++;if(win)c.bw++;}
 if(G.kn&&win)c.kw++;
 save();
}
const rbox=el('div','color:#ffd93b;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rbox.className='sub ol';
document.getElementById('rs').after(rbox);
const _sr=showResult;
showResult=function(){
 rbox.textContent='';
 const r=_sr.apply(this,arguments);
 try{
  if(G&&P&&!G.ach91&&!G.vr&&!G.tr&&!G.hr&&!G.tw&&!cheat()){
   G.ach91=true;count();
   const n=check();announce(n);
   if(n.length)rbox.textContent='🏅 Osiągnięcie: '+n.map(x=>x.a.n+(x.a.t.length>1?' ('+TN[x.i]+')':'')).join(', ');
   refreshBtn();
  }
 }catch(e){}
 return r;
};

/* ---------- ODBIÓR NAGRÓD ---------- */
function gate(quiet){
 if(cheat()){if(!quiet)toast('Wyłącz kod Quorek, żeby odbierać nagrody');return false;}
 if(!window.__COIN){if(!quiet)toast('Brakuje linijki window.__COIN w pack4.js');return false;}
 return true;
}
function claim(a,quiet){
 const cl=S.cl[a.id]|0;
 if(cl>=reached(a)||!gate(quiet))return false;
 const rw=rwOf(a,cl);
 window.__COIN.add(rw.c||0);
 if(rw.g&&window.__GEM)window.__GEM.add(rw.g);
 if(rw.o&&window.__GLINT)window.__GLINT.add(rw.o);
 S.cl[a.id]=cl+1;save();
 if(!quiet)toast('Odebrano: '+rwLbl(rw));
 return true;
}
function claimAll(){
 if(!gate(false))return;
 let n=0;
 A.forEach(a=>{while(claim(a,true))n++;});
 toast(n?'Odebrano nagrody: '+n:'Brak nagród do odebrania');
 render();refreshBtn();
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='ach';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="achb">◀</button><div class="h2 ol">🏅 OSIĄGNIĘCIA</div><button class="btn green small" id="acha" style="margin-left:auto">ODBIERZ WSZYSTKO</button></div><div id="achs" class="sub ol" style="text-align:center;font-size:min(3.4vh,13px)"></div><div id="acht" style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center"></div><div id="achl" style="width:100%;max-width:900px;overflow:auto;max-height:68vh;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(46vh,250px),1fr));gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
const TABS=[['all','Wszystkie'],['claim','🎁 Do odbioru'],['b','⚔️ Bitwa'],['m','🎮 Tryby'],['p','📈 Postęp'],['x','✨ Inne']];
let tab='all';
function render(){
 if(!sc.classList.contains('on'))return;
 check();
 const pt=points();
 q('achs').textContent='⭐ Punkty osiągnięć: '+pt.p+' / '+pt.m+'  •  ukończone poziomy: '+pt.d+' / '+pt.t;
 const T=q('acht');T.innerHTML='';
 TABS.forEach(t=>{const b=el('button','font-size:min(3.4vh,12px);padding:.2em .6em;border-bottom-width:4px',t[1],T);b.className='btn small '+(tab===t[0]?'green':'blue');b.onclick=()=>{tab=t[0];render();};});
 const L=q('achl'),st=L.scrollTop;L.innerHTML='';
 const list=A.filter(a=>tab==='all'||(tab==='claim'?reached(a)>(S.cl[a.id]|0):a.cat===tab));
 if(!list.length)el('div','grid-column:1/-1;text-align:center;font:700 14px Arial,sans-serif;opacity:.85;padding:16px','Brak osiągnięć w tej kategorii.',L);
 list.forEach(a=>{
  const v=val(a),r=reached(a),cl=S.cl[a.id]|0,n=a.t.length,vis=shown(a),done=r>=n;
  const nx=a.t[Math.min(r,n-1)];
  const c=el('div','border:3px solid '+(r>cl?'#ffd93b':'#14102b')+';border-radius:12px;background:linear-gradient(#2a3a8a,#141c5a);padding:8px 10px;display:flex;gap:10px;align-items:center;color:#fff;text-shadow:1px 1px 0 #14102b;'+(done&&cl>=n?'opacity:.7':''),null,L);
  el('div','font-size:min(8vh,32px);width:1.3em;text-align:center',vis?a.ic:'❓',c);
  const m=el('div','flex:1;min-width:0;display:flex;flex-direction:column;gap:3px',null,c);
  el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',vis?a.n:'???',m);
  el('div','font:700 min(3.2vh,12px)/1.3 Arial,sans-serif;color:#cfd8ff',vis?a.d(nx):'Ukryte osiągnięcie. Odkryj sekret gry.',m);
  const bar=el('div','height:9px;background:#14102b;border-radius:5px;overflow:hidden',null,m);
  el('i','display:block;height:100%;width:'+Math.round(Math.min(1,v/nx)*100)+'%;background:linear-gradient(90deg,#4cd964,#8aff56)','',bar);
  const row=el('div','display:flex;align-items:center;gap:5px',null,m);
  for(let i=0;i<n;i++){
   const on=i<r;
   el('span','width:16px;height:16px;border-radius:50%;border:2px solid #14102b;background:'+(on?TC[n===1?2:i]:'rgba(255,255,255,.18)')+';display:inline-flex;align-items:center;justify-content:center;font:900 10px Arial,sans-serif;color:#14102b;text-shadow:none',i<cl?'✔':'',row);
  }
  el('span','font:700 min(3vh,11px) Arial,sans-serif;color:#ffd93b;margin-left:4px',done?(cl>=n?'ukończone':'do odbioru'):fmt(v)+' / '+fmt(nx),row);
  if(cl<n)el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#8fd8ff','Nagroda'+(n>1?' ('+TN[cl]+')':'')+': '+rwLbl(rwOf(a,cl)),m);
  if(r>cl){const b=el('button','','ODBIERZ',c);b.className='btn green small';b.onclick=()=>{claim(a,false);render();refreshBtn();};}
 });
 L.scrollTop=st;
}
q('achb').onclick=()=>{state='menu';show('menu');};
q('acha').onclick=claimAll;

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function refreshBtn(){const n=claimable();mb.textContent='🏅 OSIĄGNIĘCIA'+(n?' ('+n+')':'');}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('ach');render();};
check();refreshBtn();
setInterval(()=>{if(cheat()){refreshBtn();return;}announce(check());refreshBtn();},4000);
window.__ACH={points:()=>points().p,claimable:claimable};
})();
