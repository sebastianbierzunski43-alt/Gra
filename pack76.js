(function(){
if(window.__p76)return;window.__p76=1;
const menu=document.getElementById('menu');
if(!menu)return;
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const RE=/^(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)\s*([\s\S]*)$/u;
const PRI=[/TRYBY/,/ALEJA/,/ULEPSZENIA/,/SKINY I EMOTKI/,/SKRZYNKI/,/KARNET/,/ZNAJOMI/,/MINIGRY/,/RANKING/,/PROFIL/,/AKTUALNO/,/ŚWIĘTA|WYDARZENIE/,/KALENDARZ/,/MAP MAKER/,/QUOREK ID/,/KARTY/,/TŁO/,/WERSJA OG/,/Instaluj/i];
const NL=6,NR=12;

const st=el('style','',null,document.head);
st.textContent=
'#qL,#qR{display:none!important}'+
'#mL,#mR{position:absolute;top:calc(max(env(safe-area-inset-top),0px) + min(12vh,46px));display:flex;flex-direction:column;gap:min(1.3vh,5px);z-index:8;width:min(25vw,128px)}'+
'#mL{left:max(env(safe-area-inset-left),8px)}#mR{right:max(env(safe-area-inset-right),8px)}'+
'.mpx{position:relative;width:100%;height:min(8.4vh,33px);display:flex;align-items:center;gap:6px;margin:0;overflow:visible;user-select:none;-webkit-user-select:none;font-size:min(3.4vh,12px)!important;padding:0 6px!important;border-bottom-width:3px!important;border-radius:11px}'+
'.mi{font-size:min(4.4vh,16px);flex:none;line-height:1}'+
'.ml{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;text-align:left}'+
'.mbd{position:absolute;top:-5px;right:-3px;min-width:16px;height:16px;border-radius:8px;background:#ff3b3b;border:2px solid #14102b;font:900 10px Arial,sans-serif;align-items:center;justify-content:center;padding:0 3px;color:#fff;text-shadow:none}'+
'#mMore{position:absolute;inset:0;z-index:20;background:rgba(8,4,30,.92);display:none;flex-direction:column;align-items:center;gap:10px;padding:12px;overflow:auto;-webkit-overflow-scrolling:touch}'+
'.mpb{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;font-size:min(3.6vh,13px)!important;padding:10px 6px!important}'+
'.mpb .mi{font-size:min(8vh,32px)}.mpb .ml{text-align:center;white-space:normal;flex:none}';

const mL=el('div','',null,menu),mR=el('div','',null,menu);
mL.id='mL';mR.id='mR';
const more=el('div','',null,menu);more.id='mMore';
more.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
more.addEventListener('click',e=>{if(e.target===more)closeMore();});
function closeMore(){more.style.display='none';}

/* elementy to <div>, a nie <button>, żeby starsze pliki nie próbowały ich przestawiać */
function mkItem(cls){
 const p=el('div','',null);p.className=cls;p.setAttribute('role','button');
 el('span','',null,p).className='mi';
 el('span','',null,p).className='ml';
 const bd=el('span','',null,p);bd.className='mbd';bd.style.display='none';
 return p;
}
function fill(p,i){
 const a=p.children[0],l=p.children[1],bd=p.children[2];
 if(a.textContent!==i.ic)a.textContent=i.ic;
 if(l.textContent!==i.lb)l.textContent=i.lb;
 if(bd.textContent!==i.badge)bd.textContent=i.badge;
 bd.style.display=i.badge?'flex':'none';
}

const PX=new Map(),seq=new Map();
let cur={over:[]};
function proxyFor(o){
 let p=PX.get(o);if(p)return p;
 p=mkItem('btn blue small tl mpx');
 p.addEventListener('pointerdown',()=>{const k=document.getElementById('qpick');p.__was=!!(k&&k.style.display==='flex');},true);
 p.addEventListener('click',e=>{
  e.stopPropagation();
  if(o.id==='qbgb'&&p.__was){p.__was=false;return;}
  closeMore();o.click();
 });
 PX.set(o,p);return p;
}
const mp=mkItem('btn blue small tl mpx');
fill(mp,{ic:'➕',lb:'Więcej',badge:''});
mp.addEventListener('click',e=>{e.stopPropagation();openMore();});

function openMore(){
 more.innerHTML='';more.style.display='flex';
 el('div','font:900 min(6vh,24px) "Arial Black",Impact,sans-serif;color:#ffd93b;margin-top:4px','➕ WIĘCEJ',more);
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30vh,130px),1fr));gap:8px;width:100%;max-width:720px',null,more);
 cur.over.forEach(i=>{
  const d=mkItem('btn blue small mpb');fill(d,i);
  d.addEventListener('click',()=>{closeMore();i.b.click();});
  g.appendChild(d);
 });
 const x=el('div','',null,more);x.className='btn red small';x.textContent='✕ ZAMKNIJ';
 x.addEventListener('click',closeMore);
}

/* ---------- ZBIERANIE PRZYCISKÓW ---------- */
function ok(b){
 if(b.id==='play')return false;
 const c=b.classList;
 if(c.contains('xteamhide')||c.contains('xcalhide'))return false;
 if(b.style.display==='none')return false;
 if(b.closest('#qpick'))return false;
 return true;
}
function info(b){
 const raw=String(b.textContent||'').trim();
 const qi=b.querySelector('.qi'),ql=b.querySelector('.ql'),bd=b.querySelector('.qbd');
 const m=RE.exec(raw);
 const ic=qi?qi.textContent:(m?m[1]:'•');
 const lb=ql?ql.textContent:(m?m[2]:raw).slice(0,14);
 const badge=bd?bd.textContent:(/!/.test(raw)?'!':'');
 return{raw:raw,ic:ic,lb:lb,badge:badge};
}
function rank(raw){for(let i=0;i<PRI.length;i++)if(PRI[i].test(raw))return i;return 100;}
function place(rail,list){
 list.forEach((p,i)=>{if(rail.children[i]!==p)rail.insertBefore(p,rail.children[i]||null);});
 while(rail.children.length>list.length)rail.lastElementChild.remove();
}
function sync(){
 const bs=[...menu.querySelectorAll('button')].filter(ok);
 bs.forEach(b=>{if(!seq.has(b))seq.set(b,seq.size);});
 const infos=bs.map(b=>{const i=info(b);i.b=b;i.r=rank(i.raw);i.s=seq.get(b);return i;});
 infos.sort((a,b)=>a.r-b.r||a.s-b.s);
 const left=infos.filter(x=>x.r<NL),right=infos.filter(x=>x.r>=NL&&x.r<NR),rest=infos.filter(x=>x.r>=NR);
 const H=innerHeight,bh=Math.min(H*.084,33),gp=Math.min(H*.013,5),topPx=mL.offsetTop||46;
 const cap=Math.max(3,Math.floor((H-topPx-84+gp)/(bh+gp)));
 const rc=Math.max(1,cap-1);
 const lv=left.slice(0,cap),rv=right.slice(0,rc);
 const over=left.slice(cap).concat(right.slice(rc),rest);
 over.sort((a,b)=>a.r-b.r||a.s-b.s);
 cur.over=over;
 const keep=new Set(infos.map(x=>x.b));
 PX.forEach((p,o)=>{if(!keep.has(o)){p.remove();PX.delete(o);}});
 place(mL,lv.map(x=>{const p=proxyFor(x.b);fill(p,x);return p;}));
 const rp=rv.map(x=>{const p=proxyFor(x.b);fill(p,x);return p;});
 if(over.length){fill(mp,{ic:'➕',lb:'Więcej',badge:over.some(x=>x.badge)?'●':''});rp.push(mp);}
 place(mR,rp);
 if(more.style.display==='flex'&&!over.length)closeMore();
}
setInterval(sync,600);
addEventListener('resize',sync);
addEventListener('orientationchange',()=>setTimeout(sync,250));
sync();
})();
