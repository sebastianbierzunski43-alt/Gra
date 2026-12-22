
(function(){
if(window.__p24)return;
window.__p24=1;

const PASS='212121';
const K1='brawlArenaSave1',K2='brawlArenaSave2',K3='brawlArenaSave3',KP='brawlPass1',KF='brawlFriends1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o));}catch(e){}};
const ALLPINS=['🔥','💀','🤡','🥳','😱','🤬','🥺','💪','🏆','👏','🤝','💎','⭐','❤️','🙏','🤔','😴','🤩','👋','🎉','🧠','👀','💥','🍀'];
let ok=false;
const F={god:false,sup:false,ammo:false,spd:1};

/* ---------- WŁASNE OKNO WPISYWANIA ---------- */
function ask(title,placeholder='',initial='',password=false){
 return new Promise(resolve=>{
  const old=document.getElementById('quorek-admin-input-dialog');
  if(old)old.remove();

  const overlay=document.createElement('div');
  overlay.id='quorek-admin-input-dialog';
  overlay.style.cssText='position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.86);backdrop-filter:blur(8px);font-family:Arial,sans-serif;';

  overlay.innerHTML=`
   <div style="width:min(360px,calc(100% - 36px));padding:25px;box-sizing:border-box;border:1px solid #444078;border-radius:18px;background:linear-gradient(145deg,#191832,#080812);color:white;text-align:center;box-shadow:0 0 40px #5141aa55">
    <div style="font-size:30px;margin-bottom:10px">🔐</div>
    <div style="font-size:21px;font-weight:900;margin-bottom:16px">QUOREK ADMIN</div>
    <div id="qadm-title" style="font-size:14px;color:#ccc;margin-bottom:14px"></div>
    <input id="qadm-input" type="${password?'password':'text'}" placeholder="${placeholder}" autocomplete="off" style="width:100%;box-sizing:border-box;padding:14px;border:1px solid #625c91;border-radius:10px;background:#080812;color:white;font-size:17px;text-align:center;outline:none">
    <div id="qadm-error" style="height:20px;margin-top:7px;color:#ff6666;font-size:12px"></div>
    <div style="display:flex;gap:10px;margin-top:10px">
     <button id="qadm-cancel" style="flex:1;padding:13px;border:0;border-radius:9px;background:#333248;color:white;font-weight:bold">ANULUJ</button>
     <button id="qadm-ok" style="flex:1;padding:13px;border:0;border-radius:9px;background:linear-gradient(90deg,#6545ff,#397cff);color:white;font-weight:bold">DALEJ</button>
    </div>
   </div>`;

  document.body.appendChild(overlay);

  const input=overlay.querySelector('#qadm-input');
  const error=overlay.querySelector('#qadm-error');
  overlay.querySelector('#qadm-title').textContent=title;
  input.value=initial;

  let done=false;
  function close(value){
   if(done)return;
   done=true;
   overlay.remove();
   resolve(value);
  }

  function submit(){
   close(input.value);
  }

  overlay.querySelector('#qadm-ok').addEventListener('click',submit);
  overlay.querySelector('#qadm-cancel').addEventListener('click',()=>close(null));

  input.addEventListener('keydown',e=>{
   if(e.key==='Enter'){e.preventDefault();submit();}
   if(e.key==='Escape'){e.preventDefault();close(null);}
  });

  overlay.addEventListener('click',e=>{
   if(e.target===overlay)close(null);
  });

  setTimeout(()=>{
   input.focus();
   input.select();
  },100);
 });
}

async function num(msg){
 const v=await ask(msg,'Wpisz liczbę');
 if(v===null||v.trim()==='')return null;
 const n=parseInt(v,10);
 return isFinite(n)?n:null;
}

/* ---------- POWIADOMIENIA ---------- */
const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:180;background:rgba(0,0,0,.88);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){
 tsEl.textContent=s;
 tsEl.style.display='block';
 clearTimeout(tT);
 tT=setTimeout(()=>{tsEl.style.display='none';},2400);
}

/* ---------- DZIAŁANIA NA ZAPISIE ---------- */
const A={
 coins:async()=>{
  const n=await num('Ile monet dodać? (może być ujemne)');
  if(n===null)return;
  if(window.__COIN){window.__COIN.add(n);toast('Monety: '+window.__COIN.get());}
  else{const s=jget(K2,{coins:0});s.coins=(s.coins||0)+n;jset(K2,s);toast('Dodano, odśwież grę');}
  render();
 },
 trophies:async()=>{
  const n=await num('Ustaw liczbę pucharów:');
  if(n===null)return;
  const s=jget(K1,{});s.tr=Math.max(0,n);jset(K1,s);location.reload();
 },
 pass:async()=>{
  const n=await num('Ile punktów karnetu dodać? (1000 = 1 poziom)');
  if(n===null)return;
  const s=jget(KP,{pts:0,cl:{}});
  s.pts=Math.max(0,Math.min(30000,(s.pts||0)+n));
  jset(KP,s);location.reload();
 },
 unlock:()=>{
  const s=jget(K1,{});
  s.tr=Math.max(s.tr||0,1000);
  jset(K1,s);location.reload();
 },
 maxall:()=>{
  const s=jget(K2,{coins:100});
  s.lv=s.lv||{};s.g=s.g||{};s.s=s.s||{};
  BR.forEach(b=>{s.lv[b.id]=7;s.g[b.id]=1;s.s[b.id]=1;});
  jset(K2,s);location.reload();
 },
 cosm:()=>{
  const s=jget(K3,{});
  s.own=s.own||{};
  BR.forEach(b=>{s.own[b.id]=[1,2,3,4,5];});
  s.pins=ALLPINS.slice();
  jset(K3,s);location.reload();
 },
 creator:()=>{
  localStorage.removeItem('brawlCreatorCodes1');
  toast('Kod twórcy znowu działa');
 },
 nick:async()=>{
  const f=jget(KF,{});
  const n=await ask('Podaj nowy nick (maksymalnie 16 znaków):','Nowy nick',f.name||'');
  if(n&&n.trim()){
   f.name=n.trim().slice(0,16);
   jset(KF,f);location.reload();
  }
 },
 qid:async()=>{
  const f=jget(KF,{});
  const n=(await ask('Nowe ID (6 znaków: litery i cyfry):','Nowe ID',f.id||'')||'').trim().toUpperCase();
  if(!n)return;
  if(!/^[A-Z0-9]{6}$/.test(n))return toast('ID ma 6 znaków');
  f.id=n;jset(KF,f);location.reload();
 },
 info:()=>{
  const a=jget(K1,{}),b=jget(K2,{}),c=jget(KP,{}),f=jget(KF,{});
  alert('ID: '+f.id+'\nNick: '+f.name+'\nPuchary: '+(a.tr||0)+'\nMecze: '+(a.m||0)+' • Wygrane: '+(a.w||0)+'\nMonety: '+(b.coins||0)+'\nKarnet: '+(c.pts||0)+' pkt\nZnajomi: '+((f.fr||[]).length));
 },
 reset:()=>{
  if(!confirm('Skasować CAŁY postęp na tym telefonie?'))return;
  if(!confirm('Na pewno? Tego nie da się cofnąć.'))return;
  const del=[];
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);
   if(/^brawl/.test(k)||k==='qAuth1'||k==='qAvatar1')del.push(k);
  }
  del.forEach(k=>localStorage.removeItem(k));
  location.reload();
 }
};

/* ---------- EKRAN PANELU ---------- */
const sc=document.createElement('div');
sc.id='adm';
sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="admback">◀</button><div class="h2 ol">PANEL ADMINA</div></div><div id="admbody" style="width:100%;max-width:900px;overflow:auto;max-height:84vh;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});

const body=()=>document.getElementById('admbody');

function btn(txt,cls,fn){
 const b=document.createElement('button');
 b.className='btn small '+cls;
 b.style.cssText='font-size:min(3.8vh,14px);padding:.3em .5em;border-bottom-width:5px';
 b.textContent=txt;
 b.onclick=fn;
 body().appendChild(b);
 return b;
}

function render(){
 if(!sc.classList.contains('on'))return;
 body().innerHTML='';

 const coins=window.__COIN?window.__COIN.get():(jget(K2,{}).coins||0);

 btn('🪙 Monety: '+coins+' (dodaj)','green',A.coins);
 btn('🏆 Ustaw puchary','green',A.trophies);
 btn('🎫 Dodaj punkty karnetu','green',A.pass);
 btn('🔓 Odblokuj wszystkie postacie','blue',A.unlock);
 btn('⭐ Poziom 7 + gadżety + star powery','blue',A.maxall);
 btn('🛍️ Wszystkie skiny i emotki','blue',A.cosm);
 btn('🎁 Zeruj czas kodu twórcy','blue',A.creator);
 btn('✏️ Zmień nick','blue',A.nick);
 btn('🆔 Zmień ID','blue',A.qid);
 btn('📋 Podsumowanie zapisu','gray',A.info);

 const t=(l,k)=>btn(l+': '+(F[k]?'WŁ':'WYŁ'),F[k]?'green':'blue',()=>{
  F[k]=!F[k];render();
 });

 t('🛡️ Nieśmiertelność','god');
 t('★ Zawsze pełny super','sup');
 t('🔫 Nieskończona amunicja','ammo');

 btn('⚡ Prędkość: x'+F.spd,'blue',async()=>{
  const raw=await ask('Mnożnik prędkości (0.5 - 3):','Np. 1.5',String(F.spd));
  if(raw===null)return;
  const v=parseFloat(raw.replace(',','.'));
  if(isFinite(v)&&v>=.5&&v<=3){
   F.spd=v;render();
  }else toast('Podaj liczbę od 0.5 do 3');
 });

 btn('🗑️ RESET CAŁEGO POSTĘPU','red',A.reset);
}

document.getElementById('admback').onclick=()=>{
 state='menu';
 show('menu');
};

/* ---------- WEJŚCIE: 5 KLIKNIĘĆ W LEWY DOLNY RÓG ---------- */
const hs=document.createElement('div');
hs.style.cssText='position:absolute;left:0;bottom:0;width:70px;height:70px;z-index:7;';
document.getElementById('menu').appendChild(hs);

let n=0,tm=0;

hs.addEventListener('click',async()=>{
 n++;
 clearTimeout(tm);
 tm=setTimeout(()=>{n=0;},1800);

 if(n<5)return;
 n=0;

 if(!ok){
  const p=await ask('Wpisz hasło administratora:','Hasło', '',true);
  if(p===null)return;
  if(p!==PASS){
   toast('Nieprawidłowe hasło');
   return;
  }
  ok=true;
  wb.style.display='';
 }

 state='select';
 show('adm');
 render();
});

/* ---------- WYGRAJ MECZ (MENU PAUZY) ---------- */
const wb=document.createElement('button');
wb.className='btn blue';
wb.textContent='🛠️ WYGRAJ MECZ';
wb.style.display='none';

const prow=document.querySelector('#pause .row');
if(prow)prow.appendChild(wb);

wb.onclick=()=>{
 if(!G||!P||G.over)return;
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Tylko w grze offline');
 if(G.sd||G.sdc)G.place=1;
 state='play';
 show(null);
 endGame(P.team);
};

/* ---------- TRYBY W MECZU ---------- */
const _st=step;
step=function(e,mx,my,dt){
 const m=(ok&&e===P)?F.spd:1;
 _st(e,mx*m,my*m,dt);
};

const _u=update;
update=function(dt){
 if(ok&&G&&P&&!G.over&&!(typeof NET!=='undefined'&&NET.role==='client')){
  if(F.god&&!P.dead)P.inv=Math.max(P.inv||0,.3);
  if(F.sup)P.sup=100;
  if(F.ammo)P.ammo=3;
 }
 _u(dt);
};

})();
