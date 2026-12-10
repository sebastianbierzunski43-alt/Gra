(function(){
if(window.__p68)return;window.__p68=1;
const KTEAM='brawlTeam1',KT='brawlXmasTheme1',KI='brawlXmasIntro1';
const menu=document.getElementById('menu');
if(!menu)return;
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const team=()=>{const t=localStorage.getItem(KTEAM);return t==='xmas'||t==='cyber'?t:null;};
const TN={
   xmas:['🎄','TEAM ŚWIĄTECZNY','Styl świąteczny: tło, ikony, muzyka, animacja z Mikołajem, kalendarz adwentowy i Karnet Świąteczny.'],
 cyber:['🌃','TEAM CYBERPUNK','Cyber Pass (karnet), skiny sezonowe i neonowy styl cyberpunk.']
};
function setTeam(t){
 try{localStorage.setItem(KTEAM,t);localStorage.setItem(KT,t==='xmas'?'1':'0');if(t==='cyber')localStorage.setItem(KI,'1');}catch(e){}
 location.reload();
}

/* ---------- NAPRAWA EKRANU WYBORU BOHATERA ---------- */
const st=el('style','',null,document.head);
st.textContent=
'#sel.screen{justify-content:flex-start!important;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-top:6px}'+
'#sel .wrap{align-items:flex-start;width:100%;max-width:100%!important;padding:0 6px;box-sizing:border-box}'+
'#sel #cards{grid-template-columns:repeat(auto-fill,minmax(min(14vw,66px),1fr))!important;flex:1 1 0!important;min-width:0;gap:5px!important}'+
'#sel .side{flex:0 0 min(38vw,270px)!important;min-width:0}'+
'#sel .card{padding:2px!important;overflow:hidden}'+
'#sel .card>div:not(.lvb):not(.rkb):not(.lkov){overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:min(2.9vh,10px)!important;line-height:1.2}'+
'#sel .card .rkb{top:2px!important;right:2px!important;bottom:auto!important}'+
'#sel #info .nm{font-size:min(4.4vh,18px)!important;word-break:break-word}'+
'#sel #arenas{flex-wrap:wrap}'+
'.xteamhide{display:none!important}'+
/* styl cyberpunk */
'body.cy #menu .title{background:linear-gradient(#bff6ff,#19e6ff 50%,#ff2bd6)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;filter:drop-shadow(0 4px 0 #14102b) drop-shadow(0 0 16px rgba(25,230,255,.6))!important}'+
'body.cy #menu .tl{background:rgba(10,0,40,.6)!important;border:2px solid #19e6ff!important;box-shadow:0 0 8px rgba(25,230,255,.45)}'+
'body.cy #menu #play{background:linear-gradient(#19e6ff,#0a8aa8)!important}'+
'body.cy #menu .sub{border-color:rgba(255,43,214,.6)!important}'+
'#cygrid{position:absolute;inset:0;pointer-events:none;z-index:-1;background-image:linear-gradient(rgba(25,230,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,43,214,.1) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:linear-gradient(transparent,#000 60%);mask-image:linear-gradient(transparent,#000 60%)}'+
'#cybar{display:none;position:absolute;top:0;left:0;right:0;height:3px;z-index:9;pointer-events:none;background:linear-gradient(90deg,#19e6ff,#ff2bd6,#19e6ff);box-shadow:0 0 12px #19e6ff}'+
'body.cy #cybar{display:block}';

/* Napoleon: mniejszy rysunek poza meczem (kafelki, podglądy, karty) */
let inEnt=false;
const _de=drawEnt;
drawEnt=function(e){inEnt=true;try{_de.apply(this,arguments);}finally{inEnt=false;}};
const _db=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 if(d&&d.id==='napoleon'&&!inEnt)o=Object.assign({},o,{s:((o&&o.s)||1)*.6});
 return _db.call(this,c,x,y,d,ang,o);
};
try{buildSelect();}catch(e){}

/* ---------- STYL CYBERPUNK W LOBBY ---------- */
el('div','',null,menu).id='cygrid';
el('div','',null,menu).id='cybar';
const CI={'Tryby':'🕹️','Puchary':'🏆','Ulepszenia':'⚡','Skiny+':'🧬','Sklep':'🛒','Skrzynki':'💾','Mapy':'🗺️','Karnet':'🌃','Profil':'👤','Znajomi':'🛰️','Ranking':'📊','Quorek ID':'🆔','Tło':'✨','Karty':'🃏'};
function cyIcons(){
 document.querySelectorAll('#qL .btn,#qR .btn').forEach(b=>{
  const l=b.querySelector('.ql'),i=b.querySelector('.qi');if(!l||!i)return;
  const k=l.textContent.trim().replace(/[\s!]*\d.*$/,'').replace(/!$/,'');
  const v=CI[k];if(v&&i.textContent!==v)i.textContent=v;
 });
}
function cyTick(){
 const on=team()==='cyber';
 document.body.classList.toggle('cy',on);
 if(!on)return;
 menu.style.setProperty('background','linear-gradient(160deg,#05031a,#1a0640 55%,#06324a)','important');
 const l=document.getElementById('qpart');
 if(l&&(!l.firstChild||l.firstChild.dataset.cy!=='1')){
  l.innerHTML='';
  const E=['⚡','💾','🔷','🌐','🧬'];
  for(let k=0;k<16;k++){
   const s=el('span','',E[k%E.length],l);s.className='qp';s.dataset.cy='1';
   s.style.left=(Math.random()*96)+'%';s.style.fontSize=(16+Math.random()*20)+'px';
   s.style.animationDuration=(9+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*16)+'s';
  }
 }
 cyIcons();
}
/* ukrywanie przycisków drugiego teamu */
const HID={xmas:/🌃/,cyber:/🎄|KALENDARZ|ŚWIĘTA|WYDARZENIE/};
function hideTick(){
 const t=team(),re=t?HID[t]:null;
 document.querySelectorAll('#menu button').forEach(b=>{
  if(b.id==='play')return;
  b.classList.toggle('xteamhide',!!(re&&re.test(String(b.textContent||''))));
 });
}

/* ---------- WYBÓR TEAMU ---------- */
function chooser(){
 if(document.getElementById('tmov'))return;
 const ov=el('div','position:fixed;inset:0;z-index:700;background:radial-gradient(circle at 50% 30%,#2b1a7a,#0a0624);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:14px;color:#fff;font-family:"Arial Black",Impact,sans-serif;overflow:auto','',document.body);
 ov.id='tmov';
 el('div','font-size:min(8vh,30px);color:#ffd93b;text-shadow:-2px -2px 0 #14102b,2px -2px 0 #14102b,-2px 2px 0 #14102b,2px 2px 0 #14102b,0 4px 0 #14102b','WYBIERZ SWÓJ TEAM',ov);
 const row=el('div','display:flex;gap:14px;flex-wrap:wrap;justify-content:center',null,ov);
 [['xmas','linear-gradient(#e03a3a,#14602e)','#ffd93b'],['cyber','linear-gradient(#19e6ff55,#ff2bd655),#10052a','#19e6ff']].forEach(a=>{
  const k=a[0],c=el('div','width:min(40vw,250px);border:4px solid '+a[2]+';border-radius:18px;background:'+a[1]+';padding:14px 10px;text-align:center;cursor:pointer;display:flex;flex-direction:column;gap:8px;box-shadow:0 0 18px '+a[2]+'66',null,row);
  el('div','font-size:min(12vh,52px)',TN[k][0],c);
  el('div','font-size:min(4.6vh,18px)',TN[k][1],c);
  el('div','font:700 min(3.2vh,12px)/1.3 Arial,sans-serif;opacity:.92',TN[k][2],c);
  const b=el('button','font-size:min(4vh,15px)','WYBIERAM!',c);b.className='btn green small';
  c.onclick=()=>setTeam(k);
 });
 el('div','font:700 12px Arial,sans-serif;opacity:.8;text-align:center;max-width:560px','Team zmienisz później w ⚙️ USTAWIENIA. Zdobyte nagrody zostają, a punkty karnetu naliczają się niezależnie od teamu.',ov);
}

/* ---------- BANER I PLAKIETKA ---------- */
let bShown=false;
function banner(){
 const t=team();if(!t||bShown)return;bShown=true;
 const b=el('div','position:fixed;top:14%;left:50%;transform:translateX(-50%) scale(.8);opacity:0;transition:all .45s;z-index:650;background:'+(t==='xmas'?'linear-gradient(#c92a2a,#14602e)':'linear-gradient(#0a1a4a,#4a0a6a)')+';border:4px solid '+(t==='xmas'?'#ffd93b':'#19e6ff')+';border-radius:16px;padding:10px 18px;text-align:center;color:#fff;font-family:"Arial Black",Impact,sans-serif;pointer-events:none;box-shadow:0 0 20px '+(t==='xmas'?'#ffd93b88':'#19e6ff88'),null,document.body);
 el('div','font-size:min(5.4vh,21px)',TN[t][0]+' Jesteś w: '+TN[t][1]+' '+TN[t][0],b);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.9;margin-top:3px',t==='xmas'?'Masz styl świąteczny i kalendarz adwentowy':'Masz Cyber Pass i styl cyberpunk',b);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.opacity='1';b.style.transform='translateX(-50%) scale(1)';}));
 setTimeout(()=>{b.style.opacity='0';setTimeout(()=>b.remove(),500);},3200);
}
const chip=el('div','position:absolute;top:calc(max(env(safe-area-inset-top),8px) + 40px);left:50%;transform:translateX(-50%);z-index:6;background:rgba(0,0,0,.45);border:2px solid rgba(255,255,255,.3);border-radius:16px;padding:.15em .8em;font:900 min(3.2vh,12px) "Arial Black",Impact,sans-serif;cursor:pointer;white-space:nowrap;display:none',null,menu);
chip.onclick=()=>{
 const t=team(),o=t==='xmas'?'cyber':'xmas';
 if(t&&confirm('Zmienić team na '+TN[o][1]+'? Gra się odświeży. Zdobyte nagrody zostają.'))setTeam(o);
};

/* ---------- USTAWIENIA ---------- */
function card(par){
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px',null,par);
 c.id='tmcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','👥 TEAM',c);
 const t=team();
 ['xmas','cyber'].forEach(k=>{
  const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',TN[k][0]+' '+TN[k][1]+(t===k?' ✔':''),c);
  b.className='btn small '+(t===k?'green':'blue');
  b.onclick=()=>{if(t!==k&&confirm('Zmienić team na '+TN[k][1]+'? Gra się odświeży.'))setTeam(k);};
 });
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#fff;opacity:.8','Team zmienia styl lobby i ukrywa przycisk drugiego teamu (karnet albo wydarzenie świąteczne). Nic się nie traci.',c);
}
setInterval(()=>{
 const s=document.getElementById('stb');
 if(s&&!s.__tm){s.__tm=1;const add=()=>{if(!s.querySelector('#tmcard'))card(s);};new MutationObserver(add).observe(s,{childList:true});add();}
},1500);

/* ---------- PĘTLA ---------- */
setInterval(()=>{
 cyTick();hideTick();
 const t=team(),loaded=!document.getElementById('ldg'),on=menu.classList.contains('on');
 chip.style.display=(t&&on)?'':'none';
 if(t){chip.textContent=TN[t][0]+' '+TN[t][1];chip.style.borderColor=t==='xmas'?'#ffd93b':'#19e6ff';}
 if(loaded&&on){
  if(!t)chooser();else banner();
 }
},700);
})();
