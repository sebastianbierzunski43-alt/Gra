(function(){
if(window.__p93)return;window.__p93=1;
const K='brawlStyle1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
let S=Object.assign({on:1,pal:'color'},jget(K,{}));
S.on=S.on?1:0;S.pal=S.pal==='mono'?'mono':'color';
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};
const PAL=[['#4fc3ff','#1f6fe0'],['#a06bff','#5a2bd0'],['#ffa84a','#f2661a'],['#2fe0c1','#0a9a8a'],['#ff7ab8','#d42a8a'],['#ffd93b','#e0951a'],['#7a8aff','#3a3ad0'],['#e65cff','#9a1fc0']];
const NM={orange:['#ffb84a','#f2531a'],gold:['#ffe05a','#f29a1a'],purple:['#b985ff','#6a2bd0'],pink:['#ff8ac4','#d42a8a'],teal:['#2fe8c9','#0a9a8a'],blue:['#62b4ff','#2a62e0'],green:['#7dff5a','#1fae3a'],lime:['#c4f23a','#5a9a1a'],indigo:['#8a98ff','#3a3ad0'],cyan:['#2fd8f2','#0a80b0'],red:['#ff7a7a','#c02a2a'],xmas:['#ff6a6a','#14803a']};

/* ---------- STYLE ---------- */
let css='';
/* stałe poprawki układu */
css+='html body #up.screen,html body #sel.screen{justify-content:flex-start!important;overflow:hidden!important}';
css+='html body #up .wrap,html body #sel .wrap{display:flex!important;flex-direction:row!important;gap:10px!important;flex:1 1 0!important;min-height:0!important;width:100%!important;max-width:none!important;align-items:stretch!important;overflow:hidden!important;box-sizing:border-box;padding:0 6px!important}';
css+='html body #upcards,html body #sel #cards{flex:1 1 0!important;min-width:0!important;display:grid!important;grid-template-columns:repeat(auto-fill,minmax(82px,1fr))!important;grid-auto-rows:min-content!important;align-content:start!important;gap:6px!important;overflow-y:auto!important;overflow-x:hidden!important;max-height:100%!important;padding:2px!important;-webkit-overflow-scrolling:touch}';
css+='html body #up .side,html body #sel .side{flex:0 0 min(36vw,300px)!important;min-width:0!important;max-height:100%!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;box-sizing:border-box}';
css+='html body #sel .side #go{position:sticky;bottom:0;z-index:3}';
css+='html body #up .card,html body #sel .card{min-width:0!important;overflow:hidden!important;padding:3px!important;box-sizing:border-box}';
css+='html body #up .card canvas,html body #sel .card canvas{width:100%!important;height:auto!important;aspect-ratio:1/1;display:block}';
css+='html body #up .card>div:not(.lvb):not(.rkb):not(.lkov),html body #sel .card>div:not(.lvb):not(.rkb):not(.lkov){overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:min(2.7vh,10px)!important;line-height:1.2;text-align:center}';
css+='html body #upinfo{font-size:min(3.1vh,12px)!important;line-height:1.35!important;overflow-wrap:anywhere;box-sizing:border-box}';
css+='html body #upinfo .nm{font-size:min(4.6vh,18px)!important;overflow-wrap:anywhere}';
css+='html body .screen:not(#sel):not(#menu)>.bar{padding-right:min(24vw,176px)!important;box-sizing:border-box;flex-wrap:wrap}';
/* styl nowoczesny */
css+='body.mod .btn{--b1:#4fc3ff;--b2:#1f6fe0;background:linear-gradient(180deg,var(--b1),var(--b2))!important;border:3px solid rgba(12,8,44,.92)!important;border-bottom-width:6px!important;border-radius:16px!important;color:#fff!important;text-shadow:0 2px 0 rgba(0,0,0,.4)!important;letter-spacing:.015em;box-shadow:0 6px 14px rgba(0,0,0,.32),inset 0 2px 0 rgba(255,255,255,.5),inset 0 -8px 14px rgba(0,0,0,.14)!important;transition:transform .08s,filter .15s}';
css+='body.mod .btn.small{border-radius:13px!important;border-bottom-width:5px!important}';
css+='body.mod .btn:active{transform:translateY(2px)!important;filter:brightness(1.1)}';
css+='body.mod .btn.green{--b1:#7dff5a;--b2:#1fae3a}';
css+='body.mod .btn.red{--b1:#ff7a7a;--b2:#d02a3a}';
css+='html body.mod #menu .mpx,html body.mod #menu .mpb{background:linear-gradient(180deg,var(--b1),var(--b2))!important;border:3px solid rgba(12,8,44,.92)!important;border-bottom-width:5px!important;border-radius:13px!important;box-shadow:0 5px 12px rgba(0,0,0,.32),inset 0 2px 0 rgba(255,255,255,.5)!important}';
css+='html body.mod.cy #menu .mpx{border-color:rgba(25,230,255,.85)!important;box-shadow:0 0 10px rgba(25,230,255,.45),inset 0 2px 0 rgba(255,255,255,.45)!important}';
css+='html body.mod.xm #menu .mpx{border-color:rgba(255,217,59,.85)!important}';
css+='body.mod .mpx .mi,body.mod .mpb .mi{background:rgba(255,255,255,.24);border-radius:8px;padding:1px 3px}';
css+='body.mod .card{background:linear-gradient(160deg,rgba(92,128,255,.75),rgba(44,58,170,.85))!important;border:3px solid rgba(12,8,44,.9)!important;border-radius:16px!important;box-shadow:0 5px 12px rgba(0,0,0,.3),inset 0 2px 0 rgba(255,255,255,.3)!important}';
css+='body.mod .card.sel{background:linear-gradient(160deg,#ffe27a,#ff9a1f)!important;box-shadow:0 0 0 3px #ffd93b,0 0 16px rgba(255,200,60,.85)!important}';
css+='body.mod .screen:not(#menu)>.bar{background:linear-gradient(rgba(10,6,40,.55),rgba(10,6,40,.2));border-bottom:2px solid rgba(255,255,255,.12)}';
css+='@keyframes mdg{0%,100%{box-shadow:0 6px 14px rgba(0,0,0,.32),0 0 0 rgba(255,255,255,0),inset 0 2px 0 rgba(255,255,255,.5)}50%{box-shadow:0 6px 14px rgba(0,0,0,.32),0 0 24px rgba(255,255,255,.4),inset 0 2px 0 rgba(255,255,255,.5)}}';
css+='body.mod #menu #play{animation:mdg 2.4s ease-in-out infinite}';
PAL.forEach((p,i)=>{css+='body.mod:not(.mono) .btn.blue[data-c="'+i+'"]{--b1:'+p[0]+';--b2:'+p[1]+'}';});
Object.keys(NM).forEach(k=>{css+='body.mod:not(.mono) .btn[data-m="'+k+'"]{--b1:'+NM[k][0]+';--b2:'+NM[k][1]+'}';});
const st=document.createElement('style');st.id='mdst';st.textContent=css;document.head.appendChild(st);

function applyBody(){document.body.classList.toggle('mod',!!S.on);document.body.classList.toggle('mono',S.pal==='mono');}
applyBody();

/* ---------- KOLORY PRZYCISKÓW ---------- */
const clean=t=>String(t||'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
const hash=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h%PAL.length;};
const MAP=[[/tryby|modes|模式/,'orange'],[/puchary|aleja|trophy/,'gold'],[/ulepsz/,'purple'],[/sklep|skiny i|shop/,'pink'],[/skrzyn/,'teal'],[/karnet|pass/,'blue'],[/znajomi|friends/,'green'],[/minigr/,'lime'],[/ranking|rangi/,'indigo'],[/profil|konto/,'cyan'],[/aktualno/,'red'],[/święta|swieta|wydarz|kalendarz/,'xmas'],[/mapy|kreator|więcej|wiecej/,'indigo'],[/boombox|muzyk/,'purple'],[/tło|tlo|karty|gamer/,'pink']];
function nameFor(t){t=clean(t);for(const m of MAP)if(m[0].test(t))return m[1];return null;}
function paint(){
 if(!S.on)return;
 document.querySelectorAll('#menu .mpx:not([data-m]):not([data-c]),#menu .mpb:not([data-m]):not([data-c])').forEach(p=>{
  const l=p.children[1]?p.children[1].textContent:p.textContent,n=nameFor(l);
  if(n)p.dataset.m=n;else p.dataset.c=String(hash(clean(l)));
 });
 document.querySelectorAll('.btn.blue:not([data-c]):not([data-m])').forEach(b=>{b.dataset.c=String(hash(clean(b.textContent)));});
}
setInterval(paint,700);paint();

/* ---------- USTAWIENIA ---------- */
const stb=document.getElementById('stb');
function card(){
 if(!stb||stb.querySelector('#mdcard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='mdcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎨 STYL INTERFEJSU',c);
 const tg=(txt,cls,fn)=>{const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt,c);b.className='btn small '+cls;b.onclick=fn;return b;};
 const re=()=>{c.remove();card();};
 tg('✨ Nowoczesny styl: '+(S.on?'WŁ':'WYŁ'),S.on?'green':'blue',()=>{S.on=S.on?0:1;save();applyBody();paint();re();});
 tg('🌈 Kolory przycisków: '+(S.pal==='mono'?'JEDNOLITE':'KOLOROWE'),S.pal==='mono'?'blue':'green',()=>{S.pal=S.pal==='mono'?'color':'mono';save();applyBody();re();});
 el('div','font:700 min(3.2vh,12px)/1.4 Arial,sans-serif;color:#fff;opacity:.85','Nowoczesny styl zmienia wygląd przycisków i kart. Kolorowe przyciski mają różne barwy zależnie od funkcji.',c);
}
if(stb){new MutationObserver(card).observe(stb,{childList:true});card();}
})();
