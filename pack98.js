(function(){
if(window.__p98)return;window.__p98=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KF='brawlFriends1',KA='brawlAcct1',KL='brawlChLog1',KC='brawlChClaim1',KS='brawlFr98Seen';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const menu=document.getElementById('menu');
if(!menu)return;
const me=()=>{const f=jget(KF,{}),a=jget(KA,{}),id=String(f.id||'');return{id:/^[A-Z0-9]{6}$/.test(id)?id:'',name:String(a.nick||f.name||'Gracz').slice(0,16)};};
const H={apikey:SB_KEY,'Content-Type':'application/json'};
async function rq(path,opt){
 const r=await fetch(SB_URL+'/rest/v1/'+path,Object.assign({headers:H},opt||{}));
 if(!r.ok){let m='HTTP '+r.status;try{const j=await r.json();if(j&&j.message)m=j.message;}catch(e){}throw new Error(m);}
 if(r.status===204)return null;
 const t=await r.text();return t?JSON.parse(t):null;
}
const HP=p=>Object.assign({},H,{Prefer:p});
const post=(t,b,p)=>rq(t,{method:'POST',headers:HP(p||'return=minimal'),body:JSON.stringify(b)});
const patch=(t,q,b)=>rq(t+'?'+q,{method:'PATCH',headers:HP('return=minimal'),body:JSON.stringify(b)});
const del=(t,q)=>rq(t+'?'+q,{method:'DELETE',headers:HP('return=minimal')});
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:960;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},3000);}

/* ---------- KONKURENCJE ---------- */
const MET={
 w:{n:'Najwięcej wygranych',ic:'🏆',kind:'d',h:24,f:'w',d:'Kto wygra więcej meczów w 24 h'},
 k:{n:'Najwięcej zabójstw',ic:'☠️',kind:'d',h:24,f:'k',d:'Kto pokona więcej rywali w 24 h'},
 m:{n:'Najwięcej meczów',ic:'🎮',kind:'d',h:24,f:'m',d:'Kto rozegra więcej meczów w 24 h'},
 d:{n:'Najwięcej obrażeń',ic:'💥',kind:'d',h:24,f:'d',d:'Kto zada więcej obrażeń w 24 h'},
 fly:{n:'Rekord Arena Fly',ic:'🚁',kind:'r',h:48,rec:()=>jget('brawlMiniBest1',{}).fly|0,d:'Wyższy rekord po 48 h'},
 kuk:{n:'Rekord Kukirin Game',ic:'🛴',kind:'r',h:48,rec:()=>jget('brawlMiniBest1',{}).kuk|0,d:'Wyższy rekord po 48 h'},
 tw:{n:'Fala w Wieży',ic:'🗼',kind:'r',h:48,rec:()=>parseInt(localStorage.getItem('brawlTowerBest1')||'0',10)||0,d:'Wyższa fala po 48 h'},
 gtr:{n:'Gwiazdki Guitar Game',ic:'🎸',kind:'r',h:48,rec:()=>Object.values(jget('brawlGuitar1',{}).stars||{}).reduce((a,b)=>a+(b|0),0),d:'Więcej gwiazdek po 48 h'}
};
const MKEYS=Object.keys(MET);

/* ---------- DZIENNIK MECZÓW I OBRAŻENIA ---------- */
const LOG=()=>{const l=jget(KL,[]);return Array.isArray(l)?l:[];};
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 const b=e&&typeof e.hp==='number'?e.hp:null;
 const r=_h.apply(this,arguments);
 try{
  if(b!==null&&G&&P&&src===P&&e!==P&&e.team!==P.team){
   const a=Math.max(0,b-Math.max(0,e.hp));
   if(a>0)G.cd=(G.cd||0)+a;
  }
 }catch(x){}
 return r;
};
const _sr=showResult;
showResult=function(){
 const r=_sr.apply(this,arguments);
 try{
  if(G&&P&&!G.ch98&&!G.vr&&!G.tr&&!G.hr&&!G.tw&&!cheat()){
   G.ch98=true;
   const sdm=!!(G.sd||G.sdc),pl=sdm?Math.max(1,G.place|0):0,win=sdm?pl===1:G.winner===P.team;
   const lim=Date.now()-9*86400000,log=LOG().filter(e=>e.t>lim);
   log.push({t:Date.now(),w:win?1:0,k:P.kills|0,m:1,d:Math.round(G.cd||0)});
   jset(KL,log.slice(-400));
   setTimeout(()=>{loadAll().then(pushScores).catch(()=>{});},900);
  }
 }catch(e){}
 return r;
};
function myScore(c){
 const M=MET[c.metric];if(!M)return 0;
 if(M.kind==='r')return M.rec();
 const t0=new Date(c.started_at).getTime(),t1=new Date(c.expires_at).getTime();
 return Math.round(LOG().filter(e=>e.t>=t0&&e.t<=t1).reduce((a,e)=>a+(e[M.f]||0),0));
}

/* ---------- DANE ---------- */
const ST={fr:[],inc:[],out:[],ch:[],prof:{}};
let loaded=false;
const nameOf=(id,fb)=>(ST.prof[id]&&ST.prof[id].nick)||fb||id;
async function loadAll(){
 const m=me();if(!m.id)return false;
 const q=m.id,since=encodeURIComponent(new Date(Date.now()-8*86400000).toISOString());
 const [f,inc,out,ch]=await Promise.all([
  rq('friendships?select=a,b&or=(a.eq.'+q+',b.eq.'+q+')'),
  rq('friend_requests?select=id,from_qid,from_nick,created_at&to_qid=eq.'+q+'&order=created_at.desc&limit=30'),
  rq('friend_requests?select=id,to_qid,created_at&from_qid=eq.'+q+'&order=created_at.desc&limit=30'),
  rq('challenges?select=*&or=(from_qid.eq.'+q+',to_qid.eq.'+q+')&created_at=gte.'+since+'&order=created_at.desc&limit=40')
 ]);
 ST.fr=(f||[]).map(x=>({id:x.a===q?x.b:x.a}));
 ST.inc=inc||[];ST.out=out||[];ST.ch=ch||[];
 const ids=new Set();
 ST.fr.forEach(x=>ids.add(x.id));ST.inc.forEach(x=>ids.add(x.from_qid));ST.out.forEach(x=>ids.add(x.to_qid));
 ST.ch.forEach(c=>{ids.add(c.from_qid);ids.add(c.to_qid);});ids.delete(q);
 if(ids.size){
  try{
   const p=await rq('public_profiles?select=qid,nick,color,avatar,lvl,trophies&qid=in.('+[...ids].join(',')+')');
   (p||[]).forEach(x=>{ST.prof[x.qid]=x;});
  }catch(e){}
 }
 loaded=true;
 announceReq();refreshBtn();
 if(sc.classList.contains('on'))render();
 return true;
}

/* ---------- BANERY ---------- */
const seen=new Set(jget(KS,[]));
const bq=[];let bBusy=false;
function menuReady(){return menu.classList.contains('on')&&!document.getElementById('ldg')&&!document.getElementById('tmov');}
function pump(){
 if(bBusy||!bq.length||!menuReady())return;
 bBusy=true;const x=bq.shift();
 const b=el('div','position:fixed;left:50%;top:10px;transform:translate(-50%,-120px);transition:transform .4s;z-index:965;background:linear-gradient(#2a3a8a,#141c5a);border:4px solid #ffd93b;border-radius:14px;padding:8px 14px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center;display:flex;flex-direction:column;gap:6px;max-width:90vw;box-shadow:0 0 18px #ffd93b88',null,document.body);
 el('div','font-size:min(4vh,15px)',x.t,b);
 if(x.s)el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85',x.s,b);
 const r=el('div','display:flex;gap:8px;justify-content:center',null,b);
 const done=()=>{b.style.transform='translate(-50%,-120px)';setTimeout(()=>{b.remove();bBusy=false;pump();},450);};
 x.b.forEach(a=>{const k=el('button','font-size:min(3.6vh,13px)',a[0],r);k.className='btn small '+a[1];k.onclick=()=>{done();try{a[2]();}catch(e){}};});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{b.style.transform='translate(-50%,0)';}));
 setTimeout(()=>{if(b.parentNode)done();},14000);
}
setInterval(pump,1500);
function announceReq(){
 ST.inc.forEach(r=>{
  if(seen.has('r'+r.id))return;
  seen.add('r'+r.id);jset(KS,[...seen].slice(-200));
  bq.push({t:'🤝 '+(r.from_nick||r.from_qid)+' chce być Twoim znajomym',s:'ID '+r.from_qid,b:[['PRZYJMIJ','green',()=>act(()=>accept(r))],['ODRZUĆ','red',()=>act(()=>decline(r))]]});
 });
 ST.ch.forEach(c=>{
  const m=me();
  if(c.status==='pending'&&c.to_qid===m.id&&!seen.has('c'+c.id)){
   seen.add('c'+c.id);jset(KS,[...seen].slice(-200));
   const M=MET[c.metric]||{n:c.metric,ic:'⚔️'};
   bq.push({t:'⚔️ '+(c.from_nick||c.from_qid)+' wyzywa Cię',s:M.ic+' '+M.n,b:[['PRZYJMIJ','green',()=>act(()=>accChal(c))],['ODRZUĆ','red',()=>act(()=>del('challenges','id=eq.'+c.id))]]});
  }
 });
 pump();
}
async function act(fn){try{await fn();await loadAll();}catch(e){toast('Błąd: '+(e.message||'sieć'));}}

/* ---------- ZNAJOMI ---------- */
async function accept(r){
 const m=me(),a=r.from_qid<m.id?r.from_qid:m.id,b=r.from_qid<m.id?m.id:r.from_qid;
 await post('friendships?on_conflict=a,b',{a:a,b:b},'resolution=ignore-duplicates,return=minimal');
 await del('friend_requests','id=eq.'+r.id);
 try{await del('friend_requests','from_qid=eq.'+m.id+'&to_qid=eq.'+r.from_qid);}catch(e){}
 toast('✅ Dodano znajomego: '+(r.from_nick||r.from_qid));
}
async function decline(r){await del('friend_requests','id=eq.'+r.id);toast('Odrzucono prośbę');}
async function sendReq(id){
 const m=me();
 if(!m.id)return toast('Brak Twojego ID gracza');
 id=String(id||'').trim().toUpperCase();
 if(!/^[A-Z0-9]{6}$/.test(id))return toast('ID ma 6 znaków (litery i cyfry)');
 if(id===m.id)return toast('To Twoje własne ID');
 if(ST.fr.some(x=>x.id===id))return toast('Już jesteście znajomymi');
 if(ST.out.some(x=>x.to_qid===id))return toast('Prośba już wysłana');
 if(ST.out.length>=10)return toast('Maksymalnie 10 oczekujących próśb');
 const rev=ST.inc.find(x=>x.from_qid===id);
 if(rev){await accept(rev);await loadAll();return;}
 try{await post('friend_requests',{from_qid:m.id,to_qid:id,from_nick:m.name});}
 catch(e){return toast(/duplicate|unique/i.test(e.message)?'Prośba już wysłana':'Błąd: '+e.message);}
 toast('📨 Wysłano prośbę do '+id);await loadAll();
}
async function removeFr(id){
 const m=me(),a=id<m.id?id:m.id,b=id<m.id?m.id:id;
 await del('friendships','a=eq.'+a+'&b=eq.'+b);
 toast('Usunięto znajomego');
}

/* ---------- WYZWANIA ---------- */
const nowIso=ms=>new Date(ms).toISOString();
const expMs=c=>new Date(c.expires_at).getTime();
const isOver=c=>c.status==='active'&&Date.now()>=expMs(c);
const CL=()=>jget(KC,{});
async function createChal(fid,metric){
 const m=me(),M=MET[metric];if(!M)return;
 const mineOpen=ST.ch.filter(c=>c.from_qid===m.id&&!isOver(c)).length;
 if(mineOpen>=6)return toast('Masz już 6 aktywnych wyzwań');
 if(ST.ch.some(c=>!isOver(c)&&((c.from_qid===m.id&&c.to_qid===fid)||(c.from_qid===fid&&c.to_qid===m.id))&&c.metric===metric))return toast('Takie wyzwanie już trwa');
 await post('challenges',{from_qid:m.id,to_qid:fid,from_nick:m.name,to_nick:String(nameOf(fid)).slice(0,16),metric:metric,hours:M.h});
 toast('⚔️ Wysłano wyzwanie');await loadAll();
}
async function accChal(c){
 const now=Date.now();
 await patch('challenges','id=eq.'+c.id,{status:'active',started_at:nowIso(now),expires_at:nowIso(now+c.hours*3600000)});
 toast('Wyzwanie przyjęte! Powodzenia');
}
async function pushScores(){
 const m=me(),now=Date.now();
 for(const c of ST.ch){
  if(c.status!=='active'||cheat())continue;
  const M=MET[c.metric];if(!M)continue;
  if(M.kind==='r'&&now>expMs(c)+60000)continue;
  const mine=c.from_qid===m.id,col=mine?'from_score':'to_score',s=myScore(c);
  if(Math.round(+c[col]||0)!==s){try{await patch('challenges','id=eq.'+c.id,{[col]:s});c[col]=s;}catch(e){}}
 }
}
function outcome(c){
 const m=me(),mine=c.from_qid===m.id,a=+(mine?c.from_score:c.to_score)||0,b=+(mine?c.to_score:c.from_score)||0;
 return{a:a,b:b,r:a>b?'win':a<b?'lose':'draw'};
}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
async function claimChal(c){
 if(cheat())return toast('Wyłącz kod Quorek, żeby odbierać nagrody');
 if(!window.__COIN)return toast('Brakuje window.__COIN w pack4.js');
 await pushScores();
 try{await loadAll();}catch(e){}
 const c2=ST.ch.find(x=>x.id===c.id)||c,cl=CL();
 if(cl[c2.id])return;
 const d=today(),n=cl._d===d?(cl._n|0):0;
 if(n>=5)return toast('Limit 5 nagród z wyzwań dziennie');
 const o=outcome(c2);
 let rw=null;
 if(o.a>0)rw=o.r==='win'?{c:120,g:3,o:10}:o.r==='draw'?{c:50}:{c:25};
 if(rw){
  window.__COIN.add(rw.c);
  if(rw.g&&window.__GEM)window.__GEM.add(rw.g);
  if(rw.o&&window.__GLINT)window.__GLINT.add(rw.o);
 }
 cl[c2.id]=1;cl._d=d;cl._n=rw?n+1:n;jset(KC,cl);
 toast(rw?'Nagroda: 🪙 '+rw.c+(rw.g?'  💎 '+rw.g:'')+(rw.o?'  ✨ '+rw.o:''):'Brak wyniku: bez nagrody');
 render();refreshBtn();
}

/* ---------- ZAPROSZENIA DO POKOJU ---------- */
const hosting=()=>{try{return NET.role==='host'&&/^[A-Z2-9]{4}$/.test(NET.code||'');}catch(e){return false;}};
async function inviteRoom(fid){
 const m=me();
 if(!hosting())return toast('Najpierw załóż pokój: ONLINE → ZAŁÓŻ POKÓJ');
 await post('invites',{from_qid:m.id,to_qid:fid,from_nick:m.name,code:NET.code});
 toast('📨 Wysłano zaproszenie do pokoju '+NET.code);
}
const seenInv=new Set();
async function pollInv(){
 const m=me();if(!m.id)return;
 const since=encodeURIComponent(nowIso(Date.now()-120000));
 const d=await rq('invites?select=id,from_nick,from_qid,code&to_qid=eq.'+m.id+'&created_at=gte.'+since+'&order=created_at.desc&limit=3');
 (d||[]).forEach(i=>{
  if(seenInv.has(i.id))return;seenInv.add(i.id);
  bq.push({t:'🎮 '+(i.from_nick||i.from_qid)+' zaprasza Cię do gry',s:'Pokój '+i.code,b:[['DOŁĄCZ','green',()=>joinInv(i)],['ZAMKNIJ','red',()=>{del('invites','id=eq.'+i.id).catch(()=>{});}]]});
 });
 pump();
}
function joinInv(i){
 del('invites','id=eq.'+i.id).catch(()=>{});
 try{
  state='mp';show('mp2');
  const c=document.getElementById('mpcode');if(c)c.value=i.code;
  if(typeof joinRoom==='function')joinRoom();
 }catch(e){toast('Nie udało się dołączyć');}
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='fr2';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="f2b">◀</button><div class="h2 ol">🤝 ZNAJOMI</div><button class="btn blue small" id="f2r" style="margin-left:auto">⟳</button></div><div id="f2t" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"></div><div id="f2c" style="width:100%;max-width:760px;overflow:auto;max-height:76vh;display:flex;flex-direction:column;gap:6px;padding:2px;-webkit-overflow-scrolling:touch"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q$=id=>document.getElementById(id);
let tab=0;
function bt(par,txt,cls,fn,css){const b=el('button','font-size:min(3.6vh,13px);padding:.2em .6em;border-bottom-width:4px;'+(css||''),txt,par);b.className='btn small '+(cls||'blue');b.onclick=async()=>{try{await fn();}catch(e){toast('Błąd: '+(e.message||'sieć'));}};return b;}
function avEl(par,av,sz){
 const cv=el('canvas','width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:linear-gradient(#5a7aff,#25409e);flex:none;border:2px solid #14102b',null,par);
 cv.width=cv.height=sz*2;
 const g=cv.getContext('2d'),s=String(av||'e:😎');
 if(s.indexOf('b:')===0){const b=BR.find(x=>x.id===s.slice(2));if(b)try{drawBrawler(g,sz,sz*1.15,b,.4,{s:sz/28});}catch(e){}}
 else{g.font=Math.round(sz*1.1)+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s.slice(2)||'😎',sz,sz+2);}
}
function nickEl(par,id,fb){
 const p=ST.prof[id],n=el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-shadow:1px 1px 0 #14102b',nameOf(id,fb),par);
 const c=p&&p.color;
 if(c==='rainbow'){n.style.background='linear-gradient(90deg,#ff5a5a,#ffd93b,#5cdc6a,#19e6ff,#b46bff)';n.style.webkitBackgroundClip='text';n.style.backgroundClip='text';n.style.webkitTextFillColor='transparent';n.style.textShadow='none';}
 else if(c&&/^#[0-9a-f]{6}$/i.test(c))n.style.color=c;
 return n;
}
function card(par){return el('div','border:3px solid #14102b;border-radius:12px;background:linear-gradient(#2a3a8a,#141c5a);padding:8px 10px;display:flex;gap:8px;align-items:center;color:#fff;text-shadow:1px 1px 0 #14102b;flex-wrap:wrap',null,par);}
const left=ms=>{const s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h+' h '+m+' min';};
function badgeCount(){
 const m=me();
 return ST.inc.length+ST.ch.filter(c=>c.status==='pending'&&c.to_qid===m.id).length+ST.ch.filter(c=>isOver(c)&&!CL()[c.id]).length;
}
function render(){
 if(!sc.classList.contains('on'))return;
 const m=me(),T=q$('f2t'),C=q$('f2c'),st=C.scrollTop;T.innerHTML='';C.innerHTML='';
 const chN=ST.ch.filter(c=>(c.status==='pending'&&c.to_qid===m.id)||(isOver(c)&&!CL()[c.id])).length;
 [['👥 Znajomi ('+ST.fr.length+')'],['📨 Prośby'+(ST.inc.length?' ('+ST.inc.length+')':'')],['⚔️ Wyzwania'+(chN?' ('+chN+')':'')]].forEach((t,i)=>{
  const b=el('button','font-size:min(3.8vh,14px);padding:.25em .7em;border-bottom-width:4px',t[0],T);b.className='btn small '+(tab===i?'green':'blue');b.onclick=()=>{tab=i;render();};
 });
 if(!m.id){el('div','font:700 14px Arial,sans-serif;color:#ffb066;padding:12px','Brak Twojego ID gracza. Otwórz grę i poczekaj chwilę.',C);return;}
 if(!loaded)el('div','font:700 13px Arial,sans-serif;opacity:.8;text-align:center;padding:6px','Ładowanie...',C);
 if(tab===0)tabFr(C,m);else if(tab===1)tabReq(C,m);else tabCh(C,m);
 C.scrollTop=st;
}
function tabFr(C,m){
 const my=card(C);
 el('div','flex:1;font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif','Twoje ID: '+m.id,my);
 bt(my,'KOPIUJ','blue',()=>{try{navigator.clipboard.writeText(m.id).then(()=>toast('Skopiowano ID'),()=>prompt('Twoje ID:',m.id));}catch(e){prompt('Twoje ID:',m.id);}});
 const ad=card(C);
 const inp=el('input','flex:1;min-width:110px;font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px;text-transform:uppercase;-webkit-user-select:text;user-select:text',null,ad);
 inp.maxLength=6;inp.placeholder='ID znajomego';
 ['keydown','keyup'].forEach(ev=>inp.addEventListener(ev,e=>e.stopPropagation()));
 bt(ad,'📨 WYŚLIJ PROŚBĘ','green',()=>sendReq(inp.value));
 el('div','width:100%;font:700 min(3vh,11px) Arial,sans-serif;opacity:.8','Znajomym zostaniecie dopiero, gdy druga osoba przyjmie prośbę.',ad);
 if(!ST.fr.length)el('div','font:700 14px Arial,sans-serif;opacity:.85;padding:10px;text-align:center','Nie masz jeszcze znajomych. Wyślij prośbę po ID.',C);
 ST.fr.forEach(f=>{
  const c=card(C),p=ST.prof[f.id];
  avEl(c,p&&p.avatar,40);
  const mid=el('div','flex:1;min-width:100px;display:flex;flex-direction:column;gap:2px',null,c);
  nickEl(mid,f.id);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.8','ID '+f.id+(p&&p.lvl?' • ⭐ '+p.lvl:'')+(p&&p.trophies?' • 🏆 '+fmt(p.trophies):''),mid);
  const r=el('div','display:flex;gap:5px;flex-wrap:wrap',null,c);
  bt(r,'⚔️ WYZWIJ','green',()=>pickMetric(f.id));
  bt(r,'📨 ZAPROŚ','blue',()=>inviteRoom(f.id),hosting()?'':'opacity:.5');
  bt(r,'🗑','red',async()=>{if(!confirm('Usunąć znajomego '+nameOf(f.id)+'? Zniknie też z jego listy.'))return;await removeFr(f.id);await loadAll();});
 });
 if(ST.out.length){
  el('div','font:900 min(3.6vh,13px) Arial,sans-serif;color:#ffd93b;margin-top:6px','Wysłane prośby (czekają na odpowiedź)',C);
  ST.out.forEach(o=>{
   const c=card(C);
   el('div','flex:1;font:700 min(3.6vh,14px) Arial,sans-serif',nameOf(o.to_qid)+' • ID '+o.to_qid,c);
   bt(c,'ANULUJ','red',async()=>{await del('friend_requests','id=eq.'+o.id);await loadAll();});
  });
 }
}
function tabReq(C,m){
 el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.85;padding:2px 4px','Po przyjęciu obie osoby mają siebie na liście. Po odrzuceniu nikt nikogo nie ma.',C);
 if(!ST.inc.length)el('div','font:700 14px Arial,sans-serif;opacity:.85;padding:10px;text-align:center','Brak nowych próśb.',C);
 ST.inc.forEach(r=>{
  const c=card(C),p=ST.prof[r.from_qid];
  avEl(c,p&&p.avatar,40);
  const mid=el('div','flex:1;min-width:100px;display:flex;flex-direction:column;gap:2px',null,c);
  nickEl(mid,r.from_qid,r.from_nick);
  el('div','font:700 min(3vh,11px) Arial,sans-serif;opacity:.8','ID '+r.from_qid,mid);
  const b=el('div','display:flex;gap:5px',null,c);
  bt(b,'✔ PRZYJMIJ','green',async()=>{await accept(r);await loadAll();});
  bt(b,'✖ ODRZUĆ','red',async()=>{await decline(r);await loadAll();});
 });
}
function tabCh(C,m){
 if(!ST.ch.length)el('div','font:700 14px Arial,sans-serif;opacity:.85;padding:10px;text-align:center','Brak wyzwań. W zakładce Znajomi kliknij ⚔️ WYZWIJ przy znajomym.',C);
 ST.ch.forEach(c=>{
  const mine=c.from_qid===m.id,opp=mine?c.to_qid:c.from_qid,M=MET[c.metric]||{n:c.metric,ic:'⚔️'};
  const k=card(C),p=ST.prof[opp];
  avEl(k,p&&p.avatar,40);
  const mid=el('div','flex:1;min-width:130px;display:flex;flex-direction:column;gap:2px',null,k);
  el('div','font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif',M.ic+' '+M.n,mid);
  el('div','font:700 min(3.2vh,12px) Arial,sans-serif;opacity:.9','z '+nameOf(opp,mine?c.to_nick:c.from_nick)+' • '+c.hours+' h',mid);
  const side=el('div','display:flex;flex-direction:column;gap:4px;align-items:flex-end',null,k);
  if(c.status==='pending'){
   if(mine){el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#ffd93b','Czeka na odpowiedź',side);bt(side,'ANULUJ','red',async()=>{await del('challenges','id=eq.'+c.id);await loadAll();});}
   else{const r=el('div','display:flex;gap:5px',null,side);bt(r,'✔ PRZYJMIJ','green',async()=>{await accChal(c);await loadAll();});bt(r,'✖','red',async()=>{await del('challenges','id=eq.'+c.id);await loadAll();});}
  }else{
   const over=isOver(c),o=outcome(c),my=over?o.a:myScore(c),op=over?o.b:(+(mine?c.to_score:c.from_score)||0);
   el('div','font:900 min(3.8vh,14px) Arial,sans-serif;color:#fff','Ty '+fmt(my)+' : '+fmt(op)+' '+nameOf(opp,mine?c.to_nick:c.from_nick),side);
   if(!over)el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#8fd8ff','⏱ zostało '+left(expMs(c)-Date.now()),side);
   else{
    const cl=CL()[c.id],txt=o.r==='win'?'🏆 WYGRANA':o.r==='lose'?'💔 PRZEGRANA':'🤝 REMIS';
    el('div','font:900 min(3.6vh,13px) Arial,sans-serif;color:'+(o.r==='win'?'#8aff56':o.r==='lose'?'#ff9a9a':'#ffd93b'),txt,side);
    if(!cl)bt(side,'🎁 ODBIERZ NAGRODĘ','green',()=>claimChal(c));
    else bt(side,'🗑 USUŃ','red',async()=>{await del('challenges','id=eq.'+c.id);await loadAll();});
   }
  }
 });
}
function pickMetric(fid){
 const o=el('div','position:fixed;inset:0;z-index:970;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:10px',null,document.body);
 const box=el('div','background:#241a5a;border:4px solid #14102b;border-radius:14px;padding:10px;width:min(94vw,520px);max-height:90vh;overflow:auto;display:flex;flex-direction:column;gap:6px;color:#fff;font-family:Arial,sans-serif',null,o);
 box.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
 o.addEventListener('pointerdown',e=>{if(e.target===o)o.remove();});
 el('div','font:900 16px "Arial Black",Impact,sans-serif;color:#ffd93b','⚔️ Wyzwanie dla '+nameOf(fid),box);
 MKEYS.forEach(k=>{
  const M=MET[k],r=el('div','display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border-radius:10px;padding:6px 10px;cursor:pointer',null,box);
  el('div','font-size:24px',M.ic,r);
  const t=el('div','flex:1',null,r);el('div','font:900 14px Arial,sans-serif',M.n,t);el('div','font:700 11px Arial,sans-serif;opacity:.8',M.d,t);
  r.onclick=async()=>{o.remove();try{await createChal(fid,k);}catch(e){toast('Błąd: '+(e.message||'sieć'));}};
 });
 const x=el('button','','ANULUJ',box);x.className='btn red small';x.onclick=()=>o.remove();
}
q$('f2b').onclick=()=>{state='menu';show('menu');};
q$('f2r').onclick=()=>{loadAll().catch(e=>toast('Błąd: '+(e.message||'sieć')));};

/* ---------- MENU: PRZYCISK, UKRYCIE STAREGO ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';mb.dataset.p98='1';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
function refreshBtn(){const n=badgeCount();mb.textContent='🤝 ZNAJOMI'+(n?' ('+n+')':'');}
function hideOld(){
 document.querySelectorAll('#menu button').forEach(b=>{
  if(b.dataset.p98)return;
  if(/ZNAJOMI/i.test(String(b.textContent||'')))b.style.setProperty('display','none','important');
 });
}
mb.onclick=()=>{state='select';show('fr2');tab=0;render();loadAll().catch(e=>toast('Błąd: '+(e.message||'sieć')+' (czy tabele są w Supabase?)'));};
refreshBtn();hideOld();
setInterval(hideOld,1500);
function poll(){
 if(document.hidden||!me().id)return;
 loadAll().then(pushScores).catch(()=>{});
 pollInv().catch(()=>{});
}
setTimeout(poll,3500);setInterval(poll,15000);
})();
