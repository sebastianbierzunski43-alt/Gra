(function(){
if(window.__p55)return;window.__p55=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KA='qAdmAuth1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const hdr=t=>{const h={'apikey':SB_KEY,'Content-Type':'application/json'};if(t)h['Authorization']='Bearer '+t;return h;};
async function tok(){
 let A=jget(KA,null);
 if(!A)throw new Error('Najpierw zaloguj się w 🌐 ONLINE');
 if(Date.now()>A.exp-60000){
  const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:hdr(),body:JSON.stringify({refresh_token:A.rt})});
  const j=await r.json().catch(()=>null);
  if(!r.ok||!j)throw new Error('Sesja wygasła, zaloguj się w 🌐 ONLINE');
  A={at:j.access_token,rt:j.refresh_token,exp:Date.now()+(j.expires_in||3600)*1000};
  localStorage.setItem(KA,JSON.stringify(A));
 }
 return A.at;
}
async function api(path,opt,auth){
 opt=opt||{};
 opt.headers=Object.assign(hdr(auth?await tok():null),opt.headers||{});
 const r=await fetch(SB_URL+path,opt);
 let j=null;try{j=await r.json();}catch(e){}
 if(!r.ok){const m=(j&&(j.message||j.msg))||('HTTP '+r.status);throw new Error(/row-level|permission|42501/i.test(m)?'Brak uprawnień: to konto nie jest adminem':m);}
 return j;
}
const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:280;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},3000);}

const sc=document.createElement('div');sc.id='plist';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="plback">◀</button><div class="h2 ol">👥 GRACZE</div><button class="btn blue small" id="plref" style="margin-left:auto">⟳ ODŚWIEŻ</button></div>'+
'<div style="display:flex;gap:6px;width:100%;max-width:700px;flex-wrap:wrap;align-items:center"><input id="plq" placeholder="Szukaj po nicku lub ID" autocomplete="off" autocapitalize="none" style="flex:1;min-width:140px;font:inherit;font-size:17px;border-radius:10px;border:4px solid #14102b;padding:5px 9px;-webkit-user-select:text;user-select:text"><button class="btn blue small" id="plt">🏆</button><button class="btn blue small" id="plk">☠️</button></div>'+
'<div id="plst" class="sub ol" style="text-align:center;font-size:min(3.2vh,12px)"></div>'+
'<div id="pll" style="width:100%;max-width:700px;overflow:auto;max-height:68vh;display:flex;flex-direction:column;gap:4px"></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
['keydown','keyup'].forEach(ev=>q('plq').addEventListener(ev,e=>e.stopPropagation()));

let data=[],bans={},sortK='trophies',busy=false;
const active=b=>!!b&&(!b.until||new Date(b.until).getTime()>Date.now());

function row(par,i,x){
 const b=bans[x.qid],on=active(b);
 const r=document.createElement('div');
 r.style.cssText='display:flex;align-items:center;gap:6px;border:3px solid #14102b;border-radius:10px;padding:4px 8px;background:'+(on?'rgba(220,50,50,.45)':'rgba(0,0,0,.35)');
 const a=document.createElement('div');a.style.cssText='width:2.2em;font:900 min(3.8vh,15px) "Arial Black",Impact,sans-serif;color:#ffd93b';a.textContent='#'+(i+1);
 const m=document.createElement('div');m.style.cssText='flex:1;min-width:0;display:flex;flex-direction:column';
 const n=document.createElement('div');n.style.cssText='font:700 min(3.8vh,15px) Arial,sans-serif;text-shadow:1px 1px 0 #14102b;overflow:hidden;white-space:nowrap;text-overflow:ellipsis';n.textContent=String(x.nick||'Gracz')+(on?' ⛔':'');
 const s=document.createElement('div');s.style.cssText='font:700 min(3vh,11px) Arial,sans-serif;opacity:.85';
 s.textContent='ID '+x.qid+(on?' • '+(b.reason||'bez powodu')+' • '+(b.until?'do '+new Date(b.until).toLocaleString():'bezterminowo'):'');
 m.appendChild(n);m.appendChild(s);
 const t=document.createElement('div');t.style.cssText='font:900 min(3.8vh,14px) "Arial Black",Impact,sans-serif;text-align:right;white-space:nowrap';t.textContent='🏆 '+x.trophies+'  ☠️ '+x.kills;
 const bt=document.createElement('button');
 bt.className='btn small '+(on?'green':'red');bt.style.cssText='font-size:min(3.6vh,13px);padding:.2em .5em;border-bottom-width:5px;white-space:nowrap';
 bt.textContent=on?'ODBANUJ':'⛔ BAN';
 bt.onclick=async()=>{
  if(busy)return;
  try{on?await unban(x):await ban(x);}catch(e){toast(e.message||'Błąd');}
 };
 r.appendChild(a);r.appendChild(m);r.appendChild(t);r.appendChild(bt);par.appendChild(r);
}
function render(){
 const box=q('pll');box.innerHTML='';
 const f=q('plq').value.trim().toLowerCase();
 let list=data.slice().sort((a,b)=>(b[sortK]|0)-(a[sortK]|0));
 if(f)list=list.filter(x=>String(x.nick||'').toLowerCase().indexOf(f)>=0||String(x.qid).toLowerCase().indexOf(f)>=0);
 q('plt').style.outline=sortK==='trophies'?'3px solid #ffd93b':'none';
 q('plk').style.outline=sortK==='kills'?'3px solid #ffd93b':'none';
 const nb=Object.keys(bans).filter(k=>active(bans[k])).length;
 q('plst').textContent='Graczy: '+list.length+(f?' (z '+data.length+')':'')+' • zbanowanych: '+nb+(jget(KA,null)?'':' • aby banować, zaloguj się w 🌐 ONLINE');
 if(!list.length){const e=document.createElement('div');e.className='ol';e.style.cssText='text-align:center;padding:12px';e.textContent='Brak graczy. Lista powstaje z rankingu po rozegranych meczach.';box.appendChild(e);}
 list.slice(0,200).forEach((x,i)=>row(box,i,x));
}
async function load(){
 if(busy)return;busy=true;q('plst').textContent='Ładowanie...';
 try{
  const [d,b]=await Promise.all([
   api('/rest/v1/leaderboard?select=qid,nick,trophies,kills&order=trophies.desc&limit=200',{method:'GET'}),
   api('/rest/v1/bans?select=qid,reason,until&limit=1000',{method:'GET'})
  ]);
  data=d||[];bans={};(b||[]).forEach(x=>{bans[x.qid]=x;});
  render();
 }catch(e){q('plst').textContent='Nie udało się pobrać: '+(e.message||'błąd');}
 busy=false;
}
async function ban(x){
 const reason=prompt('Powód bana dla '+x.nick+' ('+x.qid+'):','');
 if(reason===null)return;
 const hs=prompt('Na ile godzin? (0 = bezterminowo)','0');
 if(hs===null)return;
 const h=parseFloat(String(hs).replace(',','.'))||0;
 const until=h>0?new Date(Date.now()+h*3600000).toISOString():null;
 busy=true;
 try{
  await api('/rest/v1/bans?on_conflict=qid',{method:'POST',headers:{'Prefer':'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({qid:x.qid,reason:reason.trim().slice(0,100)||null,until})},true);
  bans[x.qid]={qid:x.qid,reason:reason.trim().slice(0,100)||null,until};
  toast('Zbanowano '+x.nick);
 }finally{busy=false;}
 render();
}
async function unban(x){
 if(!confirm('Odbanować '+x.nick+' ('+x.qid+')?'))return;
 busy=true;
 try{
  await api('/rest/v1/bans?qid=eq.'+encodeURIComponent(x.qid),{method:'DELETE',headers:{'Prefer':'return=minimal'}},true);
  delete bans[x.qid];toast('Odbanowano '+x.nick);
 }finally{busy=false;}
 render();
}
q('plq').oninput=render;
q('plt').onclick=()=>{sortK='trophies';render();};
q('plk').onclick=()=>{sortK='kills';render();};
q('plref').onclick=load;
q('plback').onclick=()=>{state='select';show('adm');};

const bar=document.querySelector('#adm .bar');
if(bar){
 bar.style.flexWrap='wrap';
 const b=document.createElement('button');
 b.className='btn blue small';b.style.marginLeft='8px';b.textContent='👥 GRACZE';
 b.onclick=()=>{state='select';show('plist');render();load();};
 bar.appendChild(b);
}
})();
