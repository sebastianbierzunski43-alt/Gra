(function(){
if(window.__p85)return;window.__p85=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const K='brawlAcct1',KF='brawlFriends1',K1='brawlArenaSave1',KK='brawlKills1',KQ='brawlQuests1',KSIG='brawlAcctSig1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const COLORS=[['Biały','#ffffff',1],['Czerwony','#ff5a5a',1],['Pomarańczowy','#ff9a2f',1],['Żółty','#ffd93b',1],['Zielony','#5cdc6a',1],['Turkusowy','#19e6c1',1],['Niebieski','#5aa9ff',1],['Fioletowy','#b46bff',1],['Różowy','#ff7ab8',5],['Złoty','#ffcc33',10],['Neonowy','#19e6ff',15],['Tęczowy','rainbow',25]];
const FRAMES=[['Brak',1],['Srebrna',5],['Złota',12],['Neonowa',20],['Tęczowa',35]];
const FCOL=[null,'#c4cbd6','#ffcc33','#19e6ff','rainbow'];
const EMO=['😎','🤖','👾','🦊','🐼','🐯','🎃','⭐','💎','🔥','👑','🎸','🚀','🐲','🧊','🍀'];
const STAT=['—','Szukam drużyny','Gram dla zabawy','Trenuję do rankingu','Nowy w grze','Nie przeszkadzać'];
const BAD=/kurw|chuj|pizd|jeb[aiuy]|pierdol|fuck|shit|bitch|nazi|hitler|admin|moderator|quorek ?team/i;
let S=Object.assign({color:'#ffffff',av:'b:colt',frame:0,fav:'colt',status:0,pub:1,nick:''},jget(K,{}));
const save=()=>jset(K,S);
const lvl=()=>cheat()?999:Math.max(1,(jget(KQ,{}).lv|0));
const me=()=>{const f=jget(KF,{});return{id:String(f.id||''),name:String(f.name||'')};};
const nick=()=>S.nick||me().name||'Gracz';
const hasNick=()=>/^[\p{L}\p{N} _.\-]{3,16}$/u.test(S.nick||'')&&!BAD.test(S.nick);
const rainbow='linear-gradient(90deg,#ff5a5a,#ffd93b,#5cdc6a,#19e6ff,#b46bff)';
function colorize(e,c){
 if(c==='rainbow'){e.style.background=rainbow;e.style.webkitBackgroundClip='text';e.style.backgroundClip='text';e.style.webkitTextFillColor='transparent';e.style.color='transparent';}
 else{e.style.background='none';e.style.webkitTextFillColor='';e.style.color=c;}
}
const colOk=c=>!c||lvl()>=c[2];
const curColor=()=>S.color==='rainbow'?'hsl('+((performance.now()/12)%360|0)+',100%,65%)':S.color;
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

/* ---------- AWATAR ---------- */
function drawAv(cv,av,frame){
 const g=cv.getContext('2d'),W=cv.width;
 g.clearRect(0,0,W,W);
 const gr=g.createLinearGradient(0,0,0,W);gr.addColorStop(0,'#5a7aff');gr.addColorStop(1,'#25409e');
 g.save();g.beginPath();g.arc(W/2,W/2,W/2-5,0,7);g.clip();g.fillStyle=gr;g.fillRect(0,0,W,W);
 const s=String(av||'');
 if(s.indexOf('b:')===0){const b=BR.find(x=>x.id===s.slice(2))||BR[0];try{drawBrawler(g,W/2,W*.58,b,.4,{s:W/96*1.5});}catch(e){}}
 else{g.font=Math.round(W*.56)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(s.slice(2)||'😎',W/2,W/2+W*.04);}
 g.restore();
 const fc=FCOL[frame|0];
 if(fc){
  if(fc==='rainbow'){const q=g.createLinearGradient(0,0,W,W);['#ff5a5a','#ffd93b','#5cdc6a','#19e6ff','#b46bff'].forEach((c,i)=>q.addColorStop(i/4,c));g.strokeStyle=q;}else g.strokeStyle=fc;
  g.lineWidth=W*.07;g.beginPath();g.arc(W/2,W/2,W/2-W*.04,0,7);g.stroke();
 }
 g.lineWidth=3;g.strokeStyle='#14102b';g.beginPath();g.arc(W/2,W/2,W/2-1.5,0,7);g.stroke();
}
function profCard(par,p){
 const c=el('div','border:3px solid #14102b;border-radius:14px;background:linear-gradient(#2a3a8a,#141c5a);padding:10px;display:flex;gap:10px;align-items:center;color:#fff;text-shadow:1px 1px 0 #14102b',null,par);
 const cv=el('canvas','width:84px;height:84px;flex:none',null,c);cv.width=cv.height=168;drawAv(cv,p.avatar,p.frame);
 const m=el('div','flex:1;min-width:0;display:flex;flex-direction:column;gap:2px',null,c);
 const n=el('div','font:900 min(5vh,20px) "Arial Black",Impact,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',p.nick||'Gracz',m);colorize(n,p.color||'#ffffff');
 const f=BR.find(b=>b.id===p.fav);
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;opacity:.9','ID '+p.qid+' • ⭐ poziom '+(p.lvl||1)+(f?' • ❤ '+f.name:''),m);
 if(p.status>0)el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#8fd8ff',STAT[p.status]||'',m);
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;color:#ffd93b','🏆 '+(p.trophies|0)+'  ☠️ '+(p.kills|0)+'  ✔ '+(p.wins|0)+' wygranych',m);
 return c;
}
const mine=()=>{const k1=jget(K1,{});return{qid:me().id,nick:nick(),color:S.color,avatar:S.av,frame:S.frame|0,fav:S.fav,status:S.status|0,lvl:lvl()>900?0:lvl(),trophies:k1.tr|0,kills:parseInt(localStorage.getItem(KK)||'0',10)||0,wins:k1.w|0,pub:!!S.pub};};

/* ---------- SYNC ---------- */
let syncT=0;
function sync(force){
 clearTimeout(syncT);
 syncT=setTimeout(async()=>{
  if(cheat())return;
  const p=mine();if(!/^[A-Z0-9]{6}$/.test(p.qid))return;
  const body=p.pub?p:{qid:p.qid,nick:'Gracz',color:'#ffffff',avatar:'e:😎',frame:0,fav:'',status:0,lvl:0,trophies:0,kills:0,wins:0,pub:false};
  body.nick=String(body.nick).slice(0,16);body.fav=String(body.fav||'').slice(0,16);
  const sig=JSON.stringify(body);
  if(!force&&localStorage.getItem(KSIG)===sig)return;
  try{
   const r=await fetch(SB_URL+'/rest/v1/public_profiles?on_conflict=qid',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(Object.assign({updated_at:new Date().toISOString()},body))});
   if(r.ok)localStorage.setItem(KSIG,sig);
  }catch(e){}
 },force?200:1500);
}
setTimeout(()=>sync(false),4000);

/* ---------- NICK I KOLOR W GRZE ---------- */
function setNick(v){
 v=String(v||'').trim().replace(/\s+/g,' ');
 if(!/^[\p{L}\p{N} _.\-]{3,16}$/u.test(v))return 'Nick: 3-16 znaków (litery, cyfry, spacja, _ . -)';
 if(BAD.test(v))return 'Ten nick jest niedozwolony';
 S.nick=v;save();
 const f=jget(KF,{});f.name=v;jset(KF,f);
 sync(false);return '';
}
let isP=false;
const _de=drawEnt;
drawEnt=function(e){isP=!!(e&&typeof P!=='undefined'&&e===P);try{_de.apply(this,arguments);}finally{isP=false;}};
const _tx=tx;
tx=function(c,s,x,y,sz,col,...r){
 if(isP&&hasNick()&&typeof s==='string'&&s.length<=S.nick.length+4&&s.toLowerCase().indexOf(S.nick.toLowerCase())>=0)col=curColor();
 return _tx.call(this,c,s,x,y,sz,col,...r);
};
const _sg=startGame;
startGame=function(){const r=_sg.apply(this,arguments);try{if(G&&P&&hasNick())P.nick=S.nick;}catch(e){}return r;};
const _sr=showResult;
showResult=function(){const r=_sr.apply(this,arguments);sync(false);return r;};
setInterval(()=>{
 if(!hasNick())return;
 document.querySelectorAll('#menu *').forEach(e=>{if(e.children.length===0&&e.textContent.trim()===S.nick)colorize(e,S.color);});
},2500);

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='acct';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="acb">◀</button><div class="h2 ol">👤 KONTO GRACZA</div></div><div style="display:flex;gap:10px;width:100%;max-width:980px;flex:1;min-height:0"><div id="acl" style="flex:0 0 38%;display:flex;flex-direction:column;gap:8px;overflow:auto"></div><div id="acr" style="flex:1;overflow:auto;display:flex;flex-direction:column;gap:8px;padding-right:2px;-webkit-overflow-scrolling:touch"></div></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let found=null;
function sec(t){const d=el('div','background:rgba(0,0,0,.35);border:3px solid #14102b;border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px',null,q('acr'));el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#ffd93b',t,d);return d;}
function chip(par,txt,on,fn,dis){const b=el('button','font:900 min(3.2vh,12px) Arial,sans-serif;padding:.35em .6em;border:3px solid #14102b;border-radius:10px;cursor:pointer;color:#fff;text-shadow:1px 1px 0 #14102b;background:'+(on?'linear-gradient(#8aff56,#2bc22b)':'linear-gradient(#5aa9ff,#2a62e0)')+(dis?';opacity:.45':''),txt,par);b.onclick=fn;return b;}
function render(){
 if(!sc.classList.contains('on'))return;
 const L=q('acl'),R=q('acr'),st=R.scrollTop;L.innerHTML='';R.innerHTML='';
 el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;color:#ffd93b','TWOJA KARTA',L);
 profCard(L,mine());
 const k1=jget(K1,{});
 const sb=el('div','background:rgba(0,0,0,.35);border:3px solid #14102b;border-radius:12px;padding:8px;font:700 min(3.4vh,13px)/1.5 Arial,sans-serif;color:#fff',null,L);
 sb.style.whiteSpace='pre-line';
 sb.textContent='🏆 Puchary: '+(k1.tr|0)+'\n🎮 Mecze: '+(k1.m|0)+'   ✔ Wygrane: '+(k1.w|0)+'\n☠️ Zabójstwa: '+(parseInt(localStorage.getItem(KK)||'0',10)||0)+'\n⭐ Poziom konta: '+(cheat()?'(kod Quorek)':lvl());
 /* nick */
 let s=sec('NICK');
 const ni=el('input','font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px;-webkit-user-select:text;user-select:text',null,s);
 ni.maxLength=16;ni.value=nick();ni.placeholder='Twój nick';
 ['keydown','keyup'].forEach(ev=>ni.addEventListener(ev,e=>e.stopPropagation()));
 chip(s,'ZAPISZ NICK',false,()=>{const e=setNick(ni.value);if(e)toast(e);else{toast('Zapisano nick');render();}});
 /* kolor */
 s=sec('KOLOR NICKU');
 const cr=el('div','display:flex;gap:6px;flex-wrap:wrap',null,s);
 COLORS.forEach(c=>{
  const d=el('div','width:34px;height:34px;border-radius:50%;cursor:pointer;border:3px solid '+(S.color===c[1]?'#ffd93b':'#14102b')+';position:relative;'+(c[1]==='rainbow'?'background:'+rainbow:'background:'+c[1]),null,cr);
  if(!colOk(c)){d.style.opacity='.45';el('span','position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:14px','🔒',d);}
  d.onclick=()=>{if(!colOk(c))return toast('Kolor '+c[0]+' odblokujesz na poziomie konta '+c[2]);S.color=c[1];save();sync(false);render();};
 });
 /* awatar */
 s=sec('PROFILOWE');
 const ag=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:5px',null,s);
 const av=(id)=>{
  const d=el('div','border:3px solid '+(S.av===id?'#ffd93b':'#14102b')+';border-radius:50%;cursor:pointer;overflow:hidden;aspect-ratio:1',null,ag);
  const cv=el('canvas','width:100%;height:100%;display:block',null,d);cv.width=cv.height=88;drawAv(cv,id,0);
  d.onclick=()=>{S.av=id;save();sync(false);render();};
 };
 BR.forEach(b=>av('b:'+b.id));EMO.forEach(e=>av('e:'+e));
 /* ramka */
 s=sec('RAMKA');
 const fr=el('div','display:flex;gap:6px;flex-wrap:wrap',null,s);
 FRAMES.forEach((f,i)=>chip(fr,f[0]+(lvl()>=f[1]?'':' 🔒'+f[1]),(S.frame|0)===i,()=>{if(lvl()<f[1])return toast('Ramka '+f[0]+' od poziomu konta '+f[1]);S.frame=i;save();sync(false);render();},lvl()<f[1]));
 /* ulubiona */
 s=sec('ULUBIONA POSTAĆ');
 const fg=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(50px,1fr));gap:5px',null,s);
 BR.forEach((b,i)=>{
  const d=el('div','',null,fg);d.className='card'+(S.fav===b.id?' sel':'');d.style.cssText='padding:2px;cursor:pointer;overflow:hidden';
  const cv=el('canvas','width:100%;aspect-ratio:1;display:block',null,d);cv.width=cv.height=96;
  try{drawBrawler(cv.getContext('2d'),48,54,b,.4,{s:1.55});}catch(e){}
  el('div','font-size:9px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center',b.name,d);
  d.onclick=()=>{S.fav=b.id;save();sync(false);render();};
 });
 chip(s,'ZAGRAJ NIĄ DOMYŚLNIE',false,()=>{const i=BR.findIndex(b=>b.id===S.fav);if(i<0)return;sel=i;try{buildSelect();}catch(e){}toast('Ustawiono postać: '+BR[i].name);});
 /* status i prywatność */
 s=sec('STATUS I PRYWATNOŚĆ');
 const sr=el('div','display:flex;gap:6px;flex-wrap:wrap',null,s);
 STAT.forEach((t,i)=>chip(sr,t,(S.status|0)===i,()=>{S.status=i;save();sync(false);render();}));
 chip(s,'👁 Pokaż mój profil innym: '+(S.pub?'TAK':'NIE'),!!S.pub,()=>{S.pub=S.pub?0:1;save();sync(true);render();});
 /* szukaj */
 s=sec('SZUKAJ GRACZA PO ID');
 const sr2=el('div','display:flex;gap:6px',null,s);
 const si=el('input','flex:1;min-width:0;font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px;text-transform:uppercase;-webkit-user-select:text;user-select:text',null,sr2);
 si.maxLength=6;si.placeholder='np. ABC123';
 ['keydown','keyup'].forEach(ev=>si.addEventListener(ev,e=>e.stopPropagation()));
 const out=el('div','display:flex;flex-direction:column;gap:6px',null,s);
 const show2=()=>{out.innerHTML='';if(found==='none')el('div','font:700 13px Arial,sans-serif;color:#ff9a9a','Nie znaleziono gracza (albo nie zagrał jeszcze z nowym profilem).',out);else if(found==='priv')el('div','font:700 13px Arial,sans-serif;color:#ffd93b','Ten profil jest prywatny.',out);else if(found)profCard(out,found);};
 show2();
 chip(sr2,'SZUKAJ',false,async()=>{
  const id=si.value.trim().toUpperCase();
  if(!/^[A-Z0-9]{6}$/.test(id))return toast('ID ma 6 znaków (litery i cyfry)');
  try{
   const r=await fetch(SB_URL+'/rest/v1/public_profiles?select=*&qid=eq.'+id,{headers:{'apikey':SB_KEY}});
   if(!r.ok)throw new Error('HTTP '+r.status);
   const d=await r.json();
   found=!d.length?'none':(d[0].pub===false?'priv':d[0]);show2();
  }catch(e){toast('Błąd: '+(e.message||'sieć')+' (czy tabela public_profiles istnieje?)');}
 });
 R.scrollTop=st;
}
q('acb').onclick=()=>{state='menu';show('menu');};

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','👤 KONTO GRACZA',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='select';show('acct');render();};
})();
