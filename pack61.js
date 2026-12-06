(function(){
if(window.__p61)return;window.__p61=1;
const SB_URL='https://yrgtufmvihgpjrfgtdyb.supabase.co';
const SB_KEY='sb_publishable_DVZQDDrMjlL_ZhxtCuMZkQ_S57O0Vej';
const KA='qAdmAuth1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const hdr=t=>{const h={'apikey':SB_KEY,'Content-Type':'application/json'};if(t)h.Authorization='Bearer '+t;return h;};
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
const tsEl=document.createElement('div');
tsEl.style.cssText='position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:300;background:rgba(0,0,0,.9);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw';
document.body.appendChild(tsEl);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},3000);}

const list=document.getElementById('pll');
if(!list)return;
let busy=false;
async function del(qid,nick){
 if(busy)return;
 if(!confirm('Usunąć gracza '+nick+' (ID '+qid+') z serwera?\nZniknie z rankingu, a jego konto w chmurze (jeśli ma) zostanie skasowane.'))return;
 const ban=confirm('Zbanować też to ID, żeby gracz nie wrócił do rankingu?\nOK = tak, Anuluj = nie.');
 busy=true;
 try{
  const t=await tok();
  const r=await fetch(SB_URL+'/rest/v1/rpc/delete_player',{method:'POST',headers:hdr(t),body:JSON.stringify({p_qid:qid,p_ban:ban})});
  let j=null;try{j=await r.json();}catch(e){}
  if(!r.ok){
   const m=(j&&(j.message||j.msg))||('HTTP '+r.status);
   throw new Error(/not admin|permission|42501/i.test(m)?'Brak uprawnień: to konto nie jest adminem':/function|schema cache|404/i.test(m)?'Brak funkcji w bazie: uruchom SQL z kroku 1':m);
  }
  toast('Usunięto gracza '+nick+(ban?' i zbanowano ID':''));
  const b=document.getElementById('plref');if(b)b.click();
 }catch(e){toast(e.message||'Błąd');}
 busy=false;
}
function addBtns(){
 list.querySelectorAll(':scope > div').forEach(r=>{
  if(r.querySelector('.pdel'))return;
  const m=/ID ([A-Z0-9]{6})/.exec(r.textContent);if(!m)return;
  const n=r.children[1]&&r.children[1].children[0];
  const nick=n?n.textContent.replace(/\s*⛔\s*$/,'').trim():m[1];
  const b=document.createElement('button');
  b.className='btn small red pdel';
  b.style.cssText='font-size:min(3.6vh,13px);padding:.2em .5em;border-bottom-width:5px;white-space:nowrap';
  b.textContent='🗑️ USUŃ';
  b.onclick=()=>del(m[1],nick);
  r.appendChild(b);
 });
}
new MutationObserver(addBtns).observe(list,{childList:true});
addBtns();
})();
