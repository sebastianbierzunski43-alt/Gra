(function(){
if(window.__p92)return;window.__p92=1;
const K3='brawlArenaSave3';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const jset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1));
const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const FORCE=false; /* true = Skrzynia Świąteczna dostępna zawsze */
const EV0=new Date(2026,11,18).getTime(),EV1=new Date(2027,0,11).getTime();
const evOn=()=>FORCE||(Date.now()>=EV0&&Date.now()<EV1);
const passOn=()=>Date.now()<EV1;
const CN=['','Złoty','Neon','Mroczny','Cukierkowy','Lodowy'],PN=['','Robot','Duch','Kotek'];
const PINS=['🤩','🥶','😈','🫡','🤯','🧠','🫶','🎉','🕺','🦾','🪩','🛸'];
const NOBOX=!window.__BOX;
const SV=()=>window.__BOX.SV;
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:940;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2800);}
const need=()=>{if(NOBOX){toast('Dopisz linijkę window.__BOX na końcu pack35.js (instrukcja w wiadomości)');return false;}return true;};

/* ---------- SKRZYNKI ---------- */
const BX=[
{k:'a',old:1,ic:'📦',n:'Arena Box',col:'#5a9aff',p:{c:60,g:2},cn:[20,60],ps:[.45,100,300],sk:.05,skm:'plus',o:[.3,2,5]},
{k:'m',old:1,ic:'🎁',n:'Medium Box',col:'#b46bff',p:{c:150,g:5},cn:[60,160],ps:[.6,300,600],sk:.12,skm:'plus',o:[.4,3,8],g:[.15,1,1]},
{k:'b',old:1,ic:'💰',n:'Big Box',col:'#ffcc33',p:{c:350,g:11},cn:[150,400],ps:[1,600,1200],sk:.35,skm:'plus',o:[1,8,20],g:[.5,1,3]},
{k:'lucky',ic:'🍀',n:'Skrzynia Szczęścia',col:'#5cdc6a',w:10,p:{c:150,g:5},cn:[30,90],o:[.4,2,5],g:[.1,1,1],bx:[.08,'a']},
{k:'gem',ic:'💎',n:'Skrzynia Gemów',col:'#19e6ff',w:6,p:{c:250,g:8},cn:[20,60],g:[1,3,6],o:[.3,2,4]},
{k:'glint',ic:'✨',n:'Skrzynia Odbłysków',col:'#ffe27a',w:6,p:{c:200,g:6},cn:[20,50],o:[1,8,20],g:[.1,1,2]},
{k:'skin',ic:'🎭',n:'Skrzynia Skinów',col:'#ff7ab8',w:4,p:{c:400,g:12},cn:[50,120],sk:.45,skm:'all',o:[.4,3,8]},
{k:'pass',ic:'🎫',n:'Skrzynia Karnetowa',col:'#8aff56',w:6,p:{c:300,g:9},cn:[40,100],ps:[1,400,900],o:[.3,2,5]},
{k:'emote',ic:'😎',n:'Skrzynia Emotek',col:'#ff9a2f',w:5,p:{c:200,g:6},cn:[30,80],pin:.7,o:[.3,2,4]},
{k:'royal',ic:'👑',n:'Królewska Skrzynia',col:'#ffd93b',w:2,p:{c:900,g:27},cn:[150,350],g:[1,3,8],o:[.6,6,14],ps:[.5,600,1200],sk:.2,skm:'all'},
{k:'cosmic',ic:'🌌',n:'Kosmiczna Skrzynia',col:'#b46bff',w:1.2,p:{c:1500,g:45},cn:[100,300],g:[.8,4,10],o:[1,10,25],ps:[.6,800,1500],sk:.3,skm:'all',bx:[.25,'m']},
{k:'fate',ic:'🎲',n:'Skrzynia Losu',col:'#ff5a5a',w:3,p:{c:350,g:10},
 desc:['🪙 10-40 monet (40%)','🪙 80-200 monet i ✨ 3-6 (30%)','💎 3-6 i 🪙 200-400 (20%)','🎭 skin i 💎 2-4 (9%)','🎰 JACKPOT: 💎 20, ✨ 50, 🪙 1000 (1%)'],
 fn:A=>{const r=R();
  if(r<.4)A.c+=ri(10,40);
  else if(r<.7){A.c+=ri(80,200);A.o+=ri(3,6);}
  else if(r<.9){A.g+=ri(3,6);A.c+=ri(200,400);}
  else if(r<.99){giveSkin(A,'all');A.g+=ri(2,4);}
  else{A.g+=20;A.o+=50;A.c+=1000;A.jp=1;}}},
{k:'xmas',ic:'🎄',n:'Skrzynia Świąteczna',col:'#ff4a4a',w:4,ev:1,p:{c:600,g:18},cn:[100,250],g:[1,2,6],o:[.7,5,12],pin:.5,bx:[.35,'m'],sk:.25,skm:'all'}
];
const key=b=>b.old?b.k:'n_'+b.k;
const byK=k=>BX.find(x=>x.k===k);
const cnt=b=>NOBOX?0:(SV()[key(b)]|0);
const total=()=>BX.reduce((a,b)=>a+cnt(b),0);

/* ---------- LOSOWANIE ---------- */
const newAgg=()=>({c:0,g:0,o:0,ps:0,cs:[],pl:[],pins:[],bx:{},fb:0,jp:0});
function skinPool(mode,A){
 const own=(jget(K3,{}).own)||{},out=[];
 BR.forEach(b=>{
  if(mode!=='plus')for(let k=1;k<=5;k++)if((own[b.id]||[]).indexOf(k)<0&&!A.cs.some(x=>x[0]===b.id&&x[1]===k))out.push(['c',b.id,k]);
  if(window.__SKINS)for(let k=1;k<=3;k++)if(!window.__SKINS.has(b.id,k)&&!A.pl.some(x=>x[0]===b.id&&x[1]===k))out.push(['p',b.id,k]);
 });
 return out;
}
function giveSkin(A,mode){
 const p=skinPool(mode,A);
 if(!p.length){A.c+=150;A.fb++;return;}
 const s=p[Math.floor(R()*p.length)];
 if(s[0]==='c')A.cs.push([s[1],s[2]]);else A.pl.push([s[1],s[2]]);
}
function givePin(A){
 const own=(jget(K3,{}).pins)||[],p=PINS.filter(e=>own.indexOf(e)<0&&A.pins.indexOf(e)<0);
 if(!p.length){A.c+=40;return;}
 A.pins.push(p[Math.floor(R()*p.length)]);
}
function roll(b,A){
 if(b.fn){b.fn(A);return;}
 A.c+=ri(b.cn[0],b.cn[1]);
 if(b.g&&R()<b.g[0])A.g+=ri(b.g[1],b.g[2]);
 if(b.o&&R()<b.o[0])A.o+=ri(b.o[1],b.o[2]);
 if(b.ps&&R()<b.ps[0]){const x=ri(b.ps[1],b.ps[2]);if(passOn())A.ps+=x;else A.c+=Math.round(x/4);}
 if(b.sk&&R()<b.sk)giveSkin(A,b.skm||'all');
 if(b.pin&&R()<b.pin)givePin(A);
 if(b.bx&&R()<b.bx[0])A.bx[b.bx[1]]=(A.bx[b.bx[1]]|0)+1;
}
function apply(A){
 let rl=false;
 if(A.c)window.__COIN.add(A.c);
 if(A.g){if(window.__GEM)window.__GEM.add(A.g);else window.__COIN.add(A.g*33);}
 if(A.o){if(window.__GLINT)window.__GLINT.add(A.o);else window.__COIN.add(A.o*10);}
 if(A.ps&&window.__PASS)window.__PASS.add(A.ps);
 if(A.cs.length||A.pins.length){
  const o=jget(K3,{});o.own=o.own||{};o.pins=o.pins||[];
  A.cs.forEach(s=>{const a=o.own[s[0]]=o.own[s[0]]||[];if(a.indexOf(s[1])<0)a.push(s[1]);});
  A.pins.forEach(e=>{if(o.pins.indexOf(e)<0)o.pins.push(e);});
  jset(K3,o);rl=true;
 }
 A.pl.forEach(s=>{if(window.__SKINS)window.__SKINS.give(s[0],s[1]);});
 Object.keys(A.bx).forEach(k=>{const b=byK(k);if(b)SV()[key(b)]=(SV()[key(b)]|0)+A.bx[k];});
 window.__BOX.save();if(window.__BOX.upd)window.__BOX.upd();
 return rl;
}

/* ---------- OTWIERANIE ---------- */
const st=el('style','',null,document.head);
st.textContent='@keyframes bxs2{0%,100%{transform:rotate(0) scale(1)}25%{transform:rotate(-14deg) scale(1.15)}75%{transform:rotate(14deg) scale(1.15)}}';
const ov=el('div','position:fixed;inset:0;z-index:930;background:rgba(10,5,30,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;color:#fff;padding:14px;font-family:"Arial Black",Impact,sans-serif;overflow:auto',null,document.body);
ov.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
function present(title,icons,A,rl,n){
 ov.innerHTML='';ov.style.display='flex';
 const row=el('div','display:flex;gap:10px;font-size:min(14vh,60px);animation:bxs2 .5s infinite',null,ov);
 icons.slice(0,5).forEach(i=>el('span','',i,row));
 setTimeout(()=>{
  ov.innerHTML='';
  el('div','font-size:min(6vh,26px);color:#ffd93b','📦 OTWARTO: '+title,ov);
  const L=[];
  if(A.jp)L.push(['🎰 JACKPOT!','#ffd93b']);
  if(A.c)L.push(['🪙 +'+fmt(A.c)+' monet']);
  if(A.g)L.push(['💎 +'+fmt(A.g)+' gemów']);
  if(A.o)L.push(['✨ +'+fmt(A.o)+' odbłysków']);
  if(A.ps)L.push(['🎫 +'+fmt(A.ps)+' pkt karnetu']);
  A.cs.forEach(s=>{const b=BR.find(x=>x.id===s[0]);L.push(['🎭 Nowy skin: '+CN[s[1]]+' '+(b?b.name:''),'#ff9ad0']);});
  A.pl.forEach(s=>{const b=BR.find(x=>x.id===s[0]);L.push(['🎭 Nowy skin: '+PN[s[1]]+' '+(b?b.name:''),'#ff9ad0']);});
  A.pins.forEach(e=>L.push(['😎 Nowa emotka: '+e,'#ffb066']));
  Object.keys(A.bx).forEach(k=>{const b=byK(k);if(b)L.push([b.ic+' '+b.n+' ×'+A.bx[k]+' (skrzynka w skrzynce!)','#8fd8ff']);});
  if(A.fb)L.push(['Powtórzone skiny zamieniono na monety (150 za sztukę)','#aaa']);
  if(!L.length)L.push(['Pusto...']);
  const box=el('div','display:flex;flex-direction:column;gap:5px;max-height:56vh;overflow:auto;width:min(92vw,460px)',null,ov);
  L.forEach(x=>el('div','font:700 min(4vh,16px) Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:12px;padding:5px 12px;color:'+(x[1]||'#fff'),x[0],box));
  const ok=el('button','font-size:min(4.6vh,18px)',rl?'OK (gra się odświeży)':'OK',ov);ok.className='btn green';
  ok.onclick=()=>{ov.style.display='none';if(rl)location.reload();else{render();refreshBtn();}};
 },n>1?1900:1400);
}
function openList(items){
 if(!need())return;
 if(cheat())return toast('Wyłącz kod Quorek, żeby otwierać skrzynki');
 if(!window.__COIN)return toast('Brakuje window.__COIN w pack4.js');
 items=items.filter(x=>x.n>0);
 const tot=items.reduce((a,x)=>a+x.n,0);
 if(!tot)return toast('Brak skrzynek do otwarcia');
 const A=newAgg(),names=[],icons=[];
 items.forEach(x=>{
  SV()[key(x.b)]=Math.max(0,cnt(x.b)-x.n);
  for(let i=0;i<x.n;i++)roll(x.b,A);
  names.push(x.n+'× '+x.b.n);if(icons.indexOf(x.b.ic)<0)icons.push(x.b.ic);
 });
 const rl=apply(A);
 present(names.join(', '),icons,A,rl,tot);
}
function openN(b,n){
 const c=cnt(b),k=n===0?c:n;
 if(c<k)return toast('Masz tylko '+c+' '+b.n);
 openList([{b:b,n:k}]);
}
function openAll(){openList(BX.map(b=>({b:b,n:cnt(b)})));}

/* ---------- KUPOWANIE ---------- */
function buy(b,how){
 if(!need())return;
 if(cheat())return toast('Wyłącz kod Quorek, żeby kupować');
 if(b.ev&&!evOn())return toast('Skrzynia Świąteczna jest dostępna 18 XII - 10 I');
 if(how==='c'){
  if(!window.__COIN)return toast('Brakuje window.__COIN w pack4.js');
  if(window.__COIN.get()<b.p.c)return toast('Za mało monet! Masz 🪙'+window.__COIN.get());
  window.__COIN.add(-b.p.c);
 }else{
  if(!window.__GEM)return toast('Brakuje pack83.js (gemy)');
  if(!window.__GEM.spend(b.p.g))return toast('Za mało gemów! Masz 💎'+window.__GEM.get());
 }
 SV()[key(b)]=cnt(b)+1;window.__BOX.save();if(window.__BOX.upd)window.__BOX.upd();
 toast('Kupiono: '+b.n);render();refreshBtn();
}

/* ---------- OPIS ---------- */
const pcs=p=>p>=1?'zawsze':Math.round(p*100)+'%';
function lines(b){
 if(b.desc)return b.desc;
 const L=['🪙 '+b.cn[0]+'-'+b.cn[1]+' monet (zawsze)'];
 if(b.g)L.push('💎 '+(b.g[1]===b.g[2]?b.g[1]:b.g[1]+'-'+b.g[2])+' gemów ('+pcs(b.g[0])+')');
 if(b.o)L.push('✨ '+b.o[1]+'-'+b.o[2]+' odbłysków ('+pcs(b.o[0])+')');
 if(b.ps)L.push('🎫 '+b.ps[1]+'-'+b.ps[2]+' pkt karnetu ('+pcs(b.ps[0])+')');
 if(b.sk)L.push('🎭 skin '+(b.skm==='plus'?'(SKINY+)':'(klasyczny lub SKINY+)')+' ('+pcs(b.sk)+')');
 if(b.pin)L.push('😎 nowa emotka ('+pcs(b.pin)+')');
 if(b.bx){const x=byK(b.bx[1]);L.push(x.ic+' '+x.n+' ('+pcs(b.bx[0])+')');}
 return L;
}
function info(b){
 ov.innerHTML='';ov.style.display='flex';
 el('div','font-size:min(10vh,42px)',b.ic,ov);
 el('div','font-size:min(5.4vh,22px);color:'+b.col,b.n,ov);
 const box=el('div','display:flex;flex-direction:column;gap:5px;width:min(92vw,440px)',null,ov);
 lines(b).forEach(t=>el('div','font:700 min(3.8vh,15px) Arial,sans-serif;background:rgba(255,255,255,.12);border-radius:10px;padding:5px 10px',t,box));
 el('div','font:700 min(3.4vh,13px) Arial,sans-serif;color:#8fd8ff','Cena: 🪙 '+b.p.c+' albo 💎 '+b.p.g+(b.ev?' • dostępna 18 XII - 10 I':''),ov);
 const ok=el('button','','OK',ov);ok.className='btn green';ok.onclick=()=>{ov.style.display='none';};
}

/* ---------- EKRAN ---------- */
const sc=el('div','justify-content:flex-start','',document.body);
sc.id='boxes2';sc.className='screen glow';
sc.innerHTML='<div class="bar"><button class="btn red small" id="b2b">◀</button><div class="h2 ol">📦 SKRZYNKI</div><button class="btn green small" id="b2a" style="margin-left:auto">OTWÓRZ WSZYSTKIE</button><div class="h2 ol" id="b2w" style="font-size:min(3.2vh,12px)"></div></div><div id="b2g" style="width:100%;max-width:980px;overflow:auto;max-height:80vh;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(42vh,205px),1fr));gap:8px;padding:2px"></div>';
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
function bt(par,txt,cls,fn,dis){const b=el('button','font-size:min(3.4vh,12px);padding:.2em .5em;border-bottom-width:4px'+(dis?';opacity:.4':''),txt,par);b.className='btn small '+cls;b.onclick=fn;return b;}
function render(){
 if(!sc.classList.contains('on'))return;
 q('b2w').textContent='🪙 '+(window.__COIN?window.__COIN.get():0)+'  💎 '+(window.__GEM?window.__GEM.get():0)+'  ✨ '+(window.__GLINT?window.__GLINT.get():0);
 const g=q('b2g'),st0=g.scrollTop;g.innerHTML='';
 const tot=total();
 q('b2a').textContent='OTWÓRZ WSZYSTKIE ('+tot+')';
 if(NOBOX)el('div','grid-column:1/-1;text-align:center;font:700 14px Arial,sans-serif;color:#ffb066;padding:10px','Brakuje linijki window.__BOX na końcu pack35.js (patrz instrukcja).',g);
 BX.forEach(b=>{
  const n=cnt(b),lock=b.ev&&!evOn();
  const c=el('div','border:3px solid '+b.col+';border-radius:14px;background:linear-gradient(#2a3a8a,#141c5a);padding:8px;display:flex;flex-direction:column;gap:5px;align-items:center;text-align:center;color:#fff;text-shadow:1px 1px 0 #14102b'+(lock&&!n?';filter:grayscale(.6)':''),null,g);
  el('div','font-size:min(9vh,36px)',b.ic,c);
  el('div','font:900 min(3.6vh,13px) "Arial Black",Impact,sans-serif;color:'+b.col,b.n,c);
  el('div','font:700 min(3.4vh,13px) Arial,sans-serif','Masz: '+n+(lock?'  •  18 XII - 10 I':''),c);
  const r=el('div','display:flex;gap:4px;flex-wrap:wrap;justify-content:center',null,c);
  [[1,'×1'],[3,'×3'],[10,'×10'],[0,'WSZ.']].forEach(x=>{const k=x[0]===0?n:x[0];bt(r,x[1],'green',()=>openN(b,x[0]),n<k||n===0);});
  const r2=el('div','display:flex;gap:4px;flex-wrap:wrap;justify-content:center',null,c);
  bt(r2,'ℹ','blue',()=>info(b));
  bt(r2,'🪙'+fmt(b.p.c),'blue',()=>buy(b,'c'));
  bt(r2,'💎'+b.p.g,'blue',()=>buy(b,'g'));
 });
 g.scrollTop=st0;
}
q('b2b').onclick=()=>{state='menu';show('menu');};
q('b2a').onclick=openAll;

/* ---------- DROP PO MECZU ---------- */
const rb=el('div','color:#8fd8ff;text-align:center;font:900 min(4vh,16px) "Arial Black",Impact,sans-serif','',null);
rb.className='sub ol';
document.getElementById('rs').after(rb);
function drop(){
 const sdm=!!(G.sd||G.sdc),place=sdm?Math.max(1,G.place|0):0;
 const p=sdm?(place===1?.6:place<=3?.3:.1):(G.winner===P.team?.45:(G.winner===-1||G.winner===undefined)?.2:.15);
 if(R()>=p)return;
 const pool=BX.filter(b=>!b.old&&b.w&&(!b.ev||evOn())),sum=pool.reduce((a,b)=>a+b.w,0);
 let x=R()*sum,pick=pool[0];
 for(const b of pool){x-=b.w;if(x<=0){pick=b;break;}}
 SV()[key(pick)]=cnt(pick)+1;window.__BOX.save();if(window.__BOX.upd)window.__BOX.upd();
 rb.textContent='🎁 Nowa skrzynka: '+pick.ic+' '+pick.n;refreshBtn();
}
const _sr=showResult;
showResult=function(){
 rb.textContent='';
 const r=_sr.apply(this,arguments);
 try{if(!NOBOX&&G&&P&&!G.bx92&&!G.vr&&!G.tr&&!G.hr&&!G.tw&&!cheat()){G.bx92=true;drop();}}catch(e){}
 return r;
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','',null);mb.className='btn blue small tl';
function refreshBtn(){mb.textContent='📦 SKRZYNKI'+(total()?' ('+total()+')':'');}
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
function hideOld(){document.querySelectorAll('#menu button').forEach(x=>{if(x!==mb&&/^📦\s*SKRZYNKI/.test(x.textContent))x.style.setProperty('display','none','important');});}
mb.onclick=()=>{if(!need())return;state='select';show('boxes2');render();};
refreshBtn();hideOld();
setInterval(()=>{refreshBtn();hideOld();},1500);
})();
