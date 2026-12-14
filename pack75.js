(function(){
if(window.__p75)return;window.__p75=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KR='brawlNewsRead1',KC='brawlNewsCache1',KA='qAdmAuth1',KP='brawlNewsPop1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const TAGS={new:['NOWE','#4cd964'],update:['AKTUALIZACJA','#3b9bff'],event:['WYDARZENIE','#ff9a1f'],fix:['POPRAWKA','#b46bff']};
const menu=document.getElementById('menu');
if(!menu)return;

/* ---------- WPISY WBUDOWANE (najnowszy pierwszy) ---------- */
const BUILTIN=[
{id:'b9',v:'v1.9',d:'Grudzień 2026',tag:'event',t:'Święta, teamy i karnet świąteczny',b:'• Wybierz team: Świąteczny albo Cyberpunk. Zmienia styl lobby i ikony.\n• Team Świąteczny: animacja z Mikołajem, kalendarz adwentowy (24 dni) i Karnet Świąteczny ze skinami Elf, Renifer i Bałwan.\n• Team Cyberpunk: neonowe lobby i Cyber Pass.\n• Nowy ekran wczytywania i naprawiony ekran wyboru bohatera.'},
{id:'b8',v:'v1.8',d:'Grudzień 2026',tag:'new',t:'Minigry: Arena Fly, Kukirin Game, Guitar Game i Skin Generator',b:'• Arena Fly: lecisz helikopterem między rurami bez końca.\n• Kukirin Game: uciekasz przed policją i przeskakujesz przeszkody.\n• Guitar Game: 7 strun, 15 instrumentów i 17 melodii z domeny publicznej oraz tradycyjnych.\n• Skin Generator: kolorujesz postać, dodajesz akcesoria, a generator AI składa skin z Twojego opisu. Gotowe propozycje możesz wysłać twórcom.'},
{id:'b7',v:'v1.7',d:'Grudzień 2026',tag:'update',t:'Cyber Pass i skiny sezonowe',b:'• Nowy karnet na 20 dni z dwoma torami: darmowym i Premium (800 monet).\n• Punkty dostajesz tylko za miejsca 1-3.\n• Skiny sezonowe: Cyber Wizjer, Glitch i Hologram.\n• Po 30. poziomie bonusy co 2000 punktów, bez limitu.'},
{id:'b6',v:'v1.6',d:'Grudzień 2026',tag:'update',t:'Grafika, ustawienia i widok gracza',b:'• Tryb 2.5D ze ścianami o wysokości i cieniami oraz postaci w stylu 3D.\n• Realistyczna grafika z oświetleniem i efektami filmowymi.\n• Ustawienia: rozmiar, przezroczystość i pozycja przycisków, limit 30 FPS, licznik FPS.\n• Widok gracza: kamera za postacią, przed nią albo w innym ustawieniu.\n• Języki: polski, angielski i chiński.'},
{id:'b5',v:'v1.5',d:'Grudzień 2026',tag:'new',t:'Nowe postacie',b:'• Dodane: Piper, Pam, El Primo, Rico, Kostka, Nita, Stu, Darryl, Carl, Frank i Napoleo Bonaparter na koniu.\n• Napoleo atakuje pistoletem z daleka albo mieczem z bliska, a jego super to szarża na koniu.\n• Nowe postacie odblokowujesz w Alei Pucharów.'},
{id:'b4',v:'v1.4',d:'Listopad 2026',tag:'update',t:'Tryby gry, Alej a Pucharów i sklepy',b:'• Showdown Solo, Duo i Trio, Brawl Ball, Strefa i Nokaut.\n• Aleja pucharów z nagrodami do 5000 pucharów, rangi postaci 1-25 i ranking graczy.\n• Ulepszenia, gadżety i star powery, skrzynki oraz sklep ze skinami i emotkami.\n• Znajomi, kluby i czat klubu.'},
{id:'b1',v:'v1.0',d:'Listopad 2026',tag:'new',t:'Premiera gry',b:'• Tryb 3 vs 3 o klejnoty z botami, 5 bohaterów i 3 kolorowe areny.\n• Sterowanie dotykiem na telefonie, a na komputerze klawiaturą i myszą.\n• Granie online ze znajomymi przez kod pokoju.'}
];
BUILTIN[5].t='Tryby gry, Aleja Pucharów i sklepy';

/* ---------- STAN ---------- */
let remote=jget(KC,[]);
const cvt=x=>({id:'r'+x.id,v:'',d:x.created_at?new Date(x.created_at).toLocaleDateString('pl-PL'):'',tag:TAGS[x.tag]?x.tag:'update',t:String(x.title||''),b:String(x.body||''),rid:x.id});
const all=()=>remote.map(cvt).concat(BUILTIN);
let RD=jget(KR,null);
if(!Array.isArray(RD)){RD=BUILTIN.slice(1).map(p=>p.id);jset(KR,RD);}
const unread=()=>all().filter(p=>RD.indexOf(p.id)<0);
const markRead=ids=>{let ch=false;ids.forEach(i=>{if(RD.indexOf(i)<0){RD.push(i);ch=true;}});if(ch){jset(KR,RD.slice(-200));refresh();}};

async function load(){
 try{
  const r=await fetch(SB_URL+'/rest/v1/news?select=id,created_at,title,body,tag&order=created_at.desc&limit=30',{headers:{'apikey':SB_KEY}});
  if(!r.ok)return;
  const d=await r.json();
  if(Array.isArray(d)){remote=d;jset(KC,d);refresh();if(sc.classList.contains('on'))render();}
 }catch(e){}
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='news';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="nwb">◀</button><div class="h2 ol">📰 AKTUALNOŚCI</div><button class="btn blue small" id="nwa" style="margin-left:auto">✓ PRZECZYTANE</button></div><div id="nwl" style="width:100%;max-width:760px;overflow:auto;max-height:84vh;display:flex;flex-direction:column;gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
function render(){
 const l=q('nwl');l.innerHTML='';
 all().forEach(p=>{
  const un=RD.indexOf(p.id)<0,t=TAGS[p.tag]||TAGS.update;
  const c=el('div','border:3px solid '+(un?'#ffd93b':'#14102b')+';border-radius:12px;background:rgba(0,0,0,.4);padding:8px 10px;cursor:pointer;display:flex;flex-direction:column;gap:5px',null,l);
  const h=el('div','display:flex;align-items:center;gap:6px;flex-wrap:wrap',null,c);
  el('span','background:'+t[1]+';color:#14102b;font:900 min(3vh,11px) Arial,sans-serif;padding:.15em .6em;border-radius:8px',t[0],h);
  if(p.v)el('span','font:900 min(3.2vh,12px) Arial,sans-serif;color:#8fd8ff',p.v,h);
  el('span','font:700 min(3vh,11px) Arial,sans-serif;opacity:.7;margin-left:auto',p.d,h);
  if(un)el('span','width:10px;height:10px;border-radius:50%;background:#ff3b3b;flex:none',null,h);
  el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b',p.t,c);
  const b=el('div','display:none;white-space:pre-line;font:700 min(3.6vh,14px)/1.45 Arial,sans-serif;color:#fff;opacity:.95',p.b,c);
  c.onclick=()=>{
   const open=b.style.display!=='none';b.style.display=open?'none':'block';
   if(!open&&un){markRead([p.id]);c.style.borderColor='#14102b';}
  };
 });
}
q('nwb').onclick=()=>{state='menu';show('menu');};
q('nwa').onclick=()=>{markRead(all().map(p=>p.id));render();};

/* ---------- PRZYCISK I BANER ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:menu).appendChild(mb);
function refresh(){const n=unread().length;mb.textContent='📰 AKTUALNOŚCI'+(n?' ('+n+')':'');}
mb.onclick=()=>{state='select';show('news');render();load();};
refresh();
let ban=null;
function banner(){
 if(ban||!menu.classList.contains('on')||q('ldg')||q('tmov'))return;
 const u=unread();if(!u.length)return;
 const p=u[0],pop=jget(KP,[]);
 if(pop.indexOf(p.id)>=0)return;
 pop.push(p.id);jset(KP,pop.slice(-100));
 const t=TAGS[p.tag]||TAGS.update;
 ban=el('div','position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:620;background:linear-gradient(#2b1a7a,#150c3d);border:4px solid '+t[1]+';border-radius:14px;padding:10px 14px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center;display:flex;flex-direction:column;gap:6px;max-width:86vw;box-shadow:0 0 18px '+t[1]+'88','',document.body);
 el('div','font-size:min(3.4vh,12px);color:'+t[1],'📰 CO NOWEGO • '+t[0],ban);
 el('div','font-size:min(4.4vh,17px)',p.t,ban);
 const r=el('div','display:flex;gap:8px;justify-content:center',null,ban);
 const done=()=>{if(ban){ban.remove();ban=null;}};
 const a=el('button','','ZOBACZ',r);a.className='btn green small';a.onclick=()=>{done();mb.click();};
 const z=el('button','','ZAMKNIJ',r);z.className='btn blue small';z.onclick=done;
 setTimeout(done,9000);
}
setInterval(banner,3000);
load();setInterval(load,600000);

/* ---------- PANEL ADMINA ---------- */
const hd=t=>{const h={'apikey':SB_KEY,'Content-Type':'application/json'};if(t)h.Authorization='Bearer '+t;return h;};
async function tok(){
 let A=jget(KA,null);
 if(!A)throw new Error('Najpierw zaloguj się w 🌐 ONLINE');
 if(Date.now()>A.exp-60000){
  const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:hd(),body:JSON.stringify({refresh_token:A.rt})});
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j)throw new Error('Sesja wygasła, zaloguj się w 🌐 ONLINE');
  A={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};jset(KA,A);
 }
 return A.at;
}
async function aapi(path,opt){
 const t=await tok();opt=opt||{};opt.headers=Object.assign(hd(t),opt.headers||{});
 const r=await fetch(SB_URL+path,opt);let j=null;try{j=await r.json();}catch(e){}
 if(!r.ok){const m=(j&&(j.message||j.msg))||('HTTP '+r.status);throw new Error(/row-level|permission|42501/i.test(m)?'Brak uprawnień: to konto nie jest adminem':m);}
 return j;
}
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}
const ad=el('div','justify-content:flex-start','',document.body);
ad.id='newsad';ad.className='screen glow';
ad.innerHTML='<div class="bar"><button class="btn red small" id="nab">◀</button><div class="h2 ol">📰 PUBLIKUJ AKTUALNOŚĆ</div></div><div id="nal" style="width:100%;max-width:700px;overflow:auto;max-height:84vh;display:flex;flex-direction:column;gap:8px"></div>';
ad.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
let tag='update',title='',body='',busy=false;
function adRender(){
 const l=q('nal');l.innerHTML='';
 const f=el('div','background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px',null,l);
 const row=el('div','display:flex;gap:5px;flex-wrap:wrap',null,f);
 Object.keys(TAGS).forEach(k=>{const b=el('button','font-size:min(3.4vh,12px);padding:.2em .6em;border-bottom-width:4px',TAGS[k][0],row);b.className='btn small '+(tag===k?'green':'blue');b.onclick=()=>{tag=k;adRender();};});
 const ti=el('input','font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px;-webkit-user-select:text;user-select:text',null,f);
 ti.placeholder='Tytuł (max 80 znaków)';ti.maxLength=80;ti.value=title;ti.oninput=()=>{title=ti.value;};
 const ta=el('textarea','height:120px;border-radius:10px;border:4px solid #14102b;padding:6px;font:16px Arial,sans-serif;-webkit-user-select:text;user-select:text',null,f);
 ta.placeholder='Treść (max 1500 znaków, nowe linie zostają)';ta.maxLength=1500;ta.value=body;ta.oninput=()=>{body=ta.value;};
 [ti,ta].forEach(x=>['keydown','keyup'].forEach(ev=>x.addEventListener(ev,e=>e.stopPropagation())));
 const pb=el('button','','📢 PUBLIKUJ',f);pb.className='btn green small';
 pb.onclick=async()=>{
  if(busy)return;
  if(title.trim().length<3||body.trim().length<3)return toast('Wpisz tytuł i treść');
  busy=true;
  try{
   await aapi('/rest/v1/news',{method:'POST',headers:{'Prefer':'return=minimal'},body:JSON.stringify({title:title.trim().slice(0,80),body:body.trim().slice(0,1500),tag:tag})});
   title='';body='';toast('Opublikowano!');await load();adRender();
  }catch(e){toast(e.message||'Błąd');}
  busy=false;
 };
 el('div','font:900 min(4vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b;margin-top:4px','OPUBLIKOWANE ('+remote.length+')',l);
 remote.forEach(x=>{
  const r=el('div','display:flex;align-items:center;gap:8px;background:rgba(0,0,0,.35);border:3px solid #14102b;border-radius:10px;padding:5px 8px',null,l);
  el('div','flex:1;min-width:0;font:700 min(3.6vh,14px) Arial,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap','['+(TAGS[x.tag]||TAGS.update)[0]+'] '+x.title,r);
  const d=el('button','font-size:min(3.4vh,12px);padding:.2em .5em;border-bottom-width:4px','🗑️',r);d.className='btn small red';
  d.onclick=async()=>{
   if(busy||!confirm('Usunąć wpis „'+x.title+'”?'))return;
   busy=true;
   try{await aapi('/rest/v1/news?id=eq.'+x.id,{method:'DELETE',headers:{'Prefer':'return=minimal'}});toast('Usunięto');await load();adRender();}
   catch(e){toast(e.message||'Błąd');}
   busy=false;
  };
 });
}
q('nab').onclick=()=>{state='select';show('adm');};
const bar=document.querySelector('#adm .bar');
if(bar){
 bar.style.flexWrap='wrap';
 const b=el('button','margin-left:8px','📰 AKTUALNOŚCI',bar);b.className='btn blue small';
 b.onclick=()=>{state='select';show('newsad');adRender();load().then(adRender);};
}
})();
