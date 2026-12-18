(function(){
if(window.__p86)return;window.__p86=1;
if(typeof NET==='undefined'||typeof hostRoom!=='function'||typeof joinRoom!=='function'){console.warn('pack86: brak multi.js');return;}
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const K1='brawlArenaSave1',KF='brawlFriends1';
const FRESH=25000,HEART=8000,COUNT=10000,MIN=2;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const myTr=()=>Math.max(0,jget(K1,{}).tr|0);
const myId=()=>{const i=String(jget(KF,{}).id||'');return /^[A-Z0-9]{6}$/.test(i)?i:'000000';};
const H={'apikey':SB_KEY,'Content-Type':'application/json'};
const API=SB_URL+'/rest/v1/lobbies';
const sst=s=>{const e=document.getElementById('mpst');if(e)e.textContent=s;};
async function api(path,opt){const r=await fetch(API+path,opt);if(!r.ok)throw new Error('HTTP '+r.status);return opt&&opt.method&&opt.method!=='GET'?null:r.json();}
const since=()=>new Date(Date.now()-FRESH).toISOString();
const listLobbies=()=>api('?select=code,tr,n,created_at&updated_at=gte.'+encodeURIComponent(since())+'&n=lt.6&order=created_at.asc&limit=12');
const del=code=>code?fetch(API+'?code=eq.'+code,{method:'DELETE',headers:H}).catch(()=>{}):0;

let tok=0,mode='idle',regCode='',t0=0,countAt=0,lastHeart=0,btn=null;
function setBtn(){if(btn)btn.textContent=mode==='idle'?'🔎 SZUKAJ GRACZY':'✕ ANULUJ SZUKANIE';}
function reset(){
 mode='idle';countAt=0;
 if(regCode){del(regCode);regCode='';}
 setBtn();
}
function cancel(msg){
 tok++;
 const was=mode;reset();
 try{if(NET.role!=='solo')netStop();}catch(e){}
 if(was!=='idle')sst(msg||'Szukanie anulowane.');
}
async function tryJoin(code,my){
 const c=document.getElementById('mpcode');if(c)c.value=code;
 sst('Znaleziono pokój '+code+'. Łączenie...');
 joinRoom();
 const t=Date.now();
 while(Date.now()-t<10000&&my===tok){
  if(NET.host&&NET.host.open)return true;
  const s=(document.getElementById('mpst')||{}).textContent||'';
  if(/Nie ma takiego pokoju|Błąd/.test(s))break;
  await sleep(200);
 }
 if(my===tok){try{netStop();}catch(e){}}
 return false;
}
function pick(rows,elapsed){
 const tr=myTr(),wide=elapsed>12000;
 return rows.filter(r=>wide||Math.abs((r.tr|0)-tr)<=250).sort((a,b)=>Math.abs((a.tr|0)-tr)-Math.abs((b.tr|0)-tr));
}
async function register(my){
 const t=Date.now();
 while(Date.now()-t<12000&&my===tok){
  if(NET.peer&&NET.peer.open&&NET.code)break;
  await sleep(250);
 }
 if(my!==tok||!(NET.peer&&NET.peer.open))return false;
 const code=NET.code;
 try{
  await api('?on_conflict=code',{method:'POST',headers:Object.assign({'Prefer':'resolution=merge-duplicates,return=minimal'},H),body:JSON.stringify({code:code,host:myId(),tr:myTr(),n:1,created_at:new Date().toISOString(),updated_at:new Date().toISOString()})});
 }catch(e){sst('Nie udało się zarejestrować pokoju: '+e.message+'\nSprawdź, czy tabela lobbies istnieje.');return false;}
 if(regCode&&regCode!==code)del(regCode);
 regCode=code;return true;
}
async function hostTick(my){
 if(NET.code&&regCode&&NET.code!==regCode)await register(my);
 const n=players(),now=Date.now();
 sst('Szukam graczy...\nKod pokoju: '+NET.code+'\nGracze: '+n+'/6'+(countAt?'\nStart za '+Math.max(0,Math.ceil((countAt-now)/1000))+' s':'\nCzekam na co najmniej '+MIN+' graczy (reszta to boty)'));
 if(now-lastHeart>HEART){
  lastHeart=now;
  fetch(API+'?code=eq.'+regCode,{method:'PATCH',headers:H,body:JSON.stringify({n:Math.min(6,n),updated_at:new Date().toISOString()})}).catch(()=>{});
 }
 if(n===1&&now-t0>4000){
  try{
   const rows=(await listLobbies()).filter(r=>r.code!==regCode);
   const mine=new Date().getTime();
   const older=rows.find(r=>new Date(r.created_at).getTime()<mine-1500);
   if(older&&my===tok){
    sst('Znaleziono starszy pokój. Przechodzę do niego...');
    const old=regCode;regCode='';del(old);try{netStop();}catch(e){}
    mode='join';
    if(await tryJoin(older.code,my)){mode='joined';return 'joined';}
    mode='host';try{hostRoom();}catch(e){}await register(my);
   }
  }catch(e){}
 }
 if(n>=MIN&&!countAt)countAt=now+COUNT;
 if(n<MIN)countAt=0;
 if(n>=6)countAt=now;
 if(countAt&&now>=countAt){
  const c=regCode;regCode='';del(c);mode='idle';setBtn();
  sst('Start gry...');
  try{hostStart();}catch(e){sst('Błąd startu: '+e.message);}
  tok++;
 }
 return null;
}
async function start(){
 cancel('');
 const my=++tok;mode='join';t0=Date.now();setBtn();
 try{initAudio();}catch(e){}
 sst('Szukam otwartych pokoi...');
 let rows=[];
 try{rows=await listLobbies();}
 catch(e){sst('Nie udało się połączyć z kolejką: '+e.message+'\nSprawdź, czy tabela lobbies istnieje w Supabase.');reset();return;}
 if(my!==tok)return;
 for(const r of pick(rows,Date.now()-t0)){
  if(my!==tok)return;
  if(await tryJoin(r.code,my)){mode='joined';waitStart(my);return;}
 }
 if(my!==tok)return;
 mode='host';sst('Brak pokoi. Zakładam własny...');
 try{hostRoom();}catch(e){sst('Błąd: '+e.message);reset();return;}
 if(!(await register(my))){if(my===tok)reset();return;}
 lastHeart=Date.now();t0=Date.now();
 while(my===tok&&mode==='host'){
  if(state!=='mp')break;
  const r=await hostTick(my);
  if(r==='joined'){waitStart(my);return;}
  await sleep(1000);
 }
}
async function waitStart(my){
 const t=Date.now();
 while(my===tok&&mode==='joined'){
  if(state!=='mp')break;
  if(!NET.host||!NET.host.open){break;}
  sst('Dołączono do gry!\nCzekam na start (host odlicza po zebraniu graczy)...');
  if(Date.now()-t>60000){cancel('Host nie wystartował. Szukam jeszcze raz...');start();return;}
  await sleep(1000);
 }
 if(my===tok&&mode==='joined')reset();
}
setInterval(()=>{if(mode!=='idle'&&state!=='mp'&&state!=='select'){const c=regCode;if(c)del(c);regCode='';mode='idle';setBtn();}},1500);
window.addEventListener('pagehide',()=>{if(regCode){try{fetch(API+'?code=eq.'+regCode,{method:'DELETE',headers:H,keepalive:true});}catch(e){}}});

/* ---------- INTERFEJS ---------- */
const mp=document.getElementById('mp2');
btn=document.createElement('button');btn.className='btn green';btn.id='mpfind';
mp.insertBefore(btn,document.getElementById('mphost'));
setBtn();
btn.onclick=()=>{if(mode==='idle')start();else cancel();};
const _back=document.getElementById('mpback');
if(_back){const o=_back.onclick;_back.onclick=function(){cancel('');if(o)o.apply(this,arguments);};}
const mhost=document.getElementById('mphost'),mjoin=document.getElementById('mpjoin');
[mhost,mjoin].forEach(b=>{if(!b)return;const o=b.onclick;b.onclick=function(){if(mode!=='idle')cancel('');if(o)o.apply(this,arguments);};});

const mb=document.createElement('button');mb.className='btn blue small tl';mb.textContent='🌐 SZUKAJ GRACZY';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{state='mp';sst('');show('mp2');start();};
})();
