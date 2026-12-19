(function(){
if(window.__p89)return;window.__p89=1;
const rsEl=document.getElementById('rs');
if(!rsEl)return;
const scr=rsEl.closest('.screen')||rsEl.parentElement;
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const fmt=n=>n>=10000?(n/1000).toFixed(0)+'k':n>=1000?(n/1000).toFixed(1)+'k':String(Math.round(n));
const mm=s=>((s/60)|0)+':'+('0'+(Math.floor(s)%60)).slice(-2);

/* ---------- STATYSTYKI MECZU ---------- */
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 if(!G||!e||e.dead)return _h.apply(this,arguments);
 const b=e.hp,wd=e.dead,r=_h.apply(this,arguments);
 const a=Math.max(0,b-Math.max(0,e.hp));
 if(a>0){e.sTk=(e.sTk||0)+a;if(src&&src!==e&&src.team!==e.team)src.sDm=(src.sDm||0)+a;}
 if(!wd&&e.dead)e.sDe=(e.sDe|0)+1;
 return r;
};
try{
 const _hl=heal;
 heal=function(e,n){const b=e&&e.hp,r=_hl.apply(this,arguments);if(e&&typeof b==='number'){const d=e.hp-b;if(d>0)e.sHl=(e.sHl||0)+d;}return r;};
}catch(e){}
const _ts=trySuper;
trySuper=function(e){const r=_ts.apply(this,arguments);if(r&&e)e.sSu=(e.sSu|0)+1;return r;};
const _u=update;
update=function(dt){
 if(G&&!G.over&&!(G.count>0))G.tEl=(G.tEl||0)+dt;
 return _u.apply(this,arguments);
};
const score=e=>(e.kills|0)*3+(e.sDm||0)/1500+(e.gt|0)*2+(e.sSu|0)*.5;

/* ---------- MINY ---------- */
function face(g,x,y,r,id,mood,T,seed){
 let by=y,R=r;
 if(id==='napoleon'){by=y-r*.91;R=r*.78;}else if(id==='kostka')by=y-r*.35;
 const ey=by-R*.3,ex=R*.28,my=by+R*.22;
 g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle='#14102b';g.lineWidth=Math.max(1.5,R*.11);
 for(const k of[-1,1]){
  const cx=x+k*ex,inn=cx-k*R*.14,out=cx+k*R*.14;
  g.beginPath();
  if(mood==='h'){g.moveTo(inn,ey-R*.3);g.quadraticCurveTo(cx,ey-R*.46,out,ey-R*.3);}
  else if(mood==='s'){g.moveTo(out,ey-R*.24);g.lineTo(inn,ey-R*.42);}
  else{g.moveTo(inn,ey-R*.32);g.lineTo(out,ey-R*.32);}
  g.stroke();
 }
 g.lineWidth=Math.max(1.4,R*.08);
 if(mood==='h'){
  g.fillStyle='#3a0a14';g.beginPath();g.arc(x,my-R*.06,R*.21,0,Math.PI);g.closePath();g.fill();g.stroke();
  g.fillStyle='#ff7a9a';g.beginPath();g.ellipse(x,my+R*.1,R*.09,R*.055,0,0,7);g.fill();
  g.fillStyle='rgba(255,110,150,.5)';for(const k of[-1,1]){g.beginPath();g.arc(x+k*R*.52,my-R*.12,R*.12,0,7);g.fill();}
 }else if(mood==='s'){
  g.beginPath();g.arc(x,my+R*.22,R*.17,Math.PI*1.1,Math.PI*1.9);g.stroke();
  g.fillStyle='rgba(120,200,255,.95)';
  for(const k of[-1,1]){
   const f=((T*1.4+seed*.37+(k>0?.5:0))%1);
   g.beginPath();g.ellipse(x+k*ex*1.1,ey+R*.14+f*R*.62,R*.06,R*.095,0,0,7);g.globalAlpha=1-f*.7;g.fill();g.globalAlpha=1;
  }
 }else{
  g.beginPath();g.moveTo(x-R*.14,my+R*.08);g.lineTo(x+R*.14,my+R*.08);g.stroke();
 }
 g.restore();
}

/* ---------- INTERFEJS ---------- */
let ov=null,raf=0,anim=[],page=0,mood=['n','n','n'],data=null,bgp=[],bgM='n',T0=0,ivR=0,ivC=0,tabs=[],content=null,head=null,strip=null,sx0=null;
function close(){
 cancelAnimationFrame(raf);clearInterval(ivR);clearInterval(ivC);
 if(ov){ov.remove();ov=null;}
 anim=[];window.removeEventListener('keydown',kd,true);
}
function kd(e){
 if(!ov)return;
 if(e.key==='ArrowLeft'){go(page-1);e.stopImmediatePropagation();}
 else if(e.key==='ArrowRight'){go(page+1);e.stopImmediatePropagation();}
}
function rewards(){
 const out=[];
 scr.querySelectorAll('.sub').forEach(s=>{const t=(s.textContent||'').trim();if(t)out.push(t);});
 return out;
}
function team(es){
 const t={k:0,d:0,h:0,g:0};
 es.forEach(e=>{t.k+=e.kills|0;t.d+=e.sDm||0;t.h+=e.sHl||0;t.g+=e.gt|0;});
 return t;
}
function stripTxt(es,showTime){
 const t=team(es),a=['☠ '+t.k];
 if(t.d>0)a.push('💥 '+fmt(t.d));
 if(t.g>0)a.push('💎 '+t.g);
 if(showTime){a.push('⏱ '+mm(data.time));a.push('🎮 '+data.mode);if(data.arena)a.push('🗺 '+data.arena);if(data.sc)a.push('⚽ '+data.sc);}
 return a.join('   •   ');
}
function build(g,p){
 const sd=!!(g.sd||g.sdc);
 const all=g.ents.filter(e=>!e.dummy);
 const mine=sd?[p]:all.filter(e=>e.team===p.team),opp=all.filter(e=>!mine.includes(e));
 mine.sort((a,b)=>(a===p?-1:b===p?1:0)||score(b)-score(a));
 opp.sort((a,b)=>score(b)-score(a));
 let mM='n',mO='n',tm,ts;
 const pl=Math.max(1,g.place|0);
 if(sd){
  mM=pl===1?'h':pl<=3?'n':'s';mO=pl===1?'s':'n';
  tm=['🥇','🥈','🥉'][pl-1]?['🥇','🥈','🥉'][pl-1]+' '+pl+'. MIEJSCE!':'💔 '+pl+'. miejsce';ts='Twoja drużyna';
 }else{
  const w=g.winner;
  if(w===-1||w===undefined||w===null){mM=mO='n';tm='🤝 REMIS';}
  else if(w===p.team){mM='h';mO='s';tm='🎉 ZWYCIĘSTWO!';}
  else{mM='s';mO='h';tm='💔 PORAŻKA';}
  ts='Twoja drużyna • '+(p.team===0?'Niebiescy':'Czerwoni');
 }
 const winTeam=sd?all:(g.winner===0||g.winner===1)?all.filter(e=>e.team===g.winner):all;
 let mvp=null,bs=-1;winTeam.forEach(e=>{const s=score(e);if(s>bs){bs=s;mvp=e;}});
 const oppTitle=mO==='h'?'😎 PRZECIWNICY WYGRALI':mO==='s'?'😢 PRZECIWNICY PRZEGRALI':'🤝 PRZECIWNICY: REMIS';
 const oppSub=sd?'Pozostali gracze':'Drużyna przeciwna • '+(p.team===0?'Czerwoni':'Niebiescy');
 data={mine,opp,p,mvp,sd,time:g.tEl||0,mode:g.sd?'Showdown':g.sdc?'Showdown':g.bb?'Brawl Ball':g.kn?'Nokaut':g.ku?'Kukirin Showdown':g.fps?'Showdown FPS':'3 vs 3',arena:g.A&&g.A.name?String(g.A.name):'',sc:(g.bb&&g.sc)?g.sc[0]+' : '+g.sc[1]:'',titles:[[tm,ts],[oppTitle,oppSub],['🎁 NAGRODY','Wszystko, co zdobyłeś w tym meczu']]};
 mood=[mM,mO,mM];
}
function card(par,e,i,compact,md){
 const S=compact?70:108,dp=Math.min(window.devicePixelRatio||1,2),d=e.d,p=data.p;
 const c=el('div','position:relative;width:'+(compact?'min(19vw,112px)':'min(30vw,168px)')+';border:3px solid '+(e===data.mvp?'#ffd93b':'#14102b')+';border-radius:14px;background:rgba(0,0,0,.34);padding:4px 4px 6px;display:flex;flex-direction:column;align-items:center;gap:1px;text-shadow:1px 1px 0 #14102b;flex:none'+(e===data.mvp?';box-shadow:0 0 14px #ffd93b99':''),null,par);
 if(e===data.mvp)el('div','position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#ffd93b;color:#14102b;border:2px solid #14102b;border-radius:9px;font:900 10px Arial,sans-serif;padding:0 6px;text-shadow:none','👑 MVP',c);
 const cv=el('canvas','width:'+S+'px;height:'+S+'px;'+(md==='s'?'filter:saturate(.6) brightness(.88)':''),null,c);
 cv.width=cv.height=Math.round(S*dp);
 anim.push({cv:cv,e:e,md:md,i:i,S:S,dead:!!e.dead&&data.sd});
 el('div','font:900 '+(compact?11:14)+'px "Arial Black",Impact,sans-serif;text-align:center;line-height:1.1;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap',d.name,c);
 el('div','font:700 '+(compact?9:11)+'px Arial,sans-serif;color:#8fd8ff',e===p?'⭐ TY':(e.remote||e.human)?'👤 Gracz':'🤖 Bot',c);
 if(e.dead&&data.sd)el('div','font:700 10px Arial,sans-serif;color:#ff9a9a','💀 wyeliminowany',c);
 const l1='☠ '+(e.kills|0)+(e.sDm>0?'  💥 '+fmt(e.sDm):'');
 el('div','font:900 '+(compact?10:12)+'px Arial,sans-serif;color:#fff',l1,c);
 if(!compact){
  const a=[];
  if(e.sDe)a.push('💀 '+e.sDe);
  if(e.sSu)a.push('⭐ '+e.sSu);
  if(e.gt>0)a.push('💎 '+e.gt);
  if(e.sHl>0)a.push('🩹 '+fmt(e.sHl));
  if(a.length)el('div','font:700 11px Arial,sans-serif;color:#ffd93b',a.join('  '),c);
 }
}
function renderPage(){
 content.innerHTML='';anim=[];
 const tt=data.titles[page];
 head.children[0].textContent=tt[0];head.children[1].textContent=tt[1];
 tabs.forEach((b,i)=>{b.style.outline=i===page?'3px solid #ffd93b':'none';b.style.opacity=i===page?'1':'.75';});
 bgM=mood[page];
 if(page===2){strip.textContent='';fillRewards();return;}
 const list=page===0?data.mine:data.opp,compact=list.length>3;
 strip.textContent=stripTxt(list,page===0);
 const w=el('div','display:flex;flex-wrap:wrap;gap:'+(compact?'10px':'12px')+';justify-content:center;align-items:flex-start;padding:10px 6px 4px;width:100%',null,content);
 list.forEach((e,i)=>card(w,e,i,compact,mood[page]));
 if(!list.length)el('div','font:700 15px Arial,sans-serif;opacity:.8;padding:20px','Brak danych.',w);
}
function fillRewards(){
 if(page!==2)return;
 const L=rewards();
 const sig=L.join('|');
 if(content.dataset.sig===sig)return;
 content.dataset.sig=sig;content.innerHTML='';
 const w=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;padding:10px 8px;width:100%',null,content);
 if(!L.length)el('div','font:700 15px Arial,sans-serif;opacity:.8','Brak nagród za ten mecz.',w);
 L.forEach(t=>el('div','background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:5px 12px;font:900 min(3.8vh,15px)/1.3 Arial,sans-serif;text-align:center;max-width:92%;text-shadow:1px 1px 0 #14102b',t,w));
}
function go(i){
 if(!ov)return;
 page=Math.max(0,Math.min(2,i));content.dataset.sig='';renderPage();
}
function drawBg(c,W,H,T,md){
 const top=md==='h'?'#ffcf5a':md==='s'?'#59626e':'#4a5aa0',bot=md==='h'?'#ff6a8a':md==='s'?'#1b212e':'#232b58';
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(0,0,W,H);
 if(md==='h'){
  c.save();c.translate(W/2,H*.35);
  for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle=i%2?'rgba(255,255,255,.12)':'rgba(255,255,255,.04)';c.beginPath();c.moveTo(0,0);c.lineTo(-60,-H);c.lineTo(60,-H);c.closePath();c.fill();}
  c.restore();
 }
 if(!bgp.length)for(let i=0;i<70;i++)bgp.push({x:Math.random(),y:Math.random(),v:.15+Math.random()*.4,s:3+Math.random()*5,c:Math.random()*6,r:Math.random()*6});
 for(const p of bgp){
  if(md==='h'){
   p.y+=p.v*.004;p.r+=.06;if(p.y>1.05){p.y=-.05;p.x=Math.random();}
   c.save();c.translate(p.x*W+Math.sin(T*2+p.c)*10,p.y*H);c.rotate(p.r);c.fillStyle='hsl('+((p.c*60+T*40)%360|0)+',90%,60%)';c.fillRect(-p.s/2,-p.s,p.s,p.s*1.6);c.restore();
  }else if(md==='s'){
   p.y+=p.v*.03;if(p.y>1.05){p.y=-.05;p.x=Math.random();}
   c.strokeStyle='rgba(170,200,255,.35)';c.lineWidth=1.3;c.beginPath();c.moveTo(p.x*W,p.y*H);c.lineTo(p.x*W-4,p.y*H+14);c.stroke();
  }else{
   c.fillStyle='rgba(255,255,255,'+(.15+.2*Math.abs(Math.sin(T+p.c)))+')';c.beginPath();c.arc(p.x*W,p.y*H*.9,1.6,0,7);c.fill();
  }
 }
}
function frame(now){
 if(!ov)return;
 raf=requestAnimationFrame(frame);
 const T=(now-T0)/1000,bg=ov.firstChild,dp=Math.min(window.devicePixelRatio||1,2),W=ov.clientWidth,H=ov.clientHeight;
 if(bg.width!==Math.round(W*dp)||bg.height!==Math.round(H*dp)){bg.width=Math.round(W*dp);bg.height=Math.round(H*dp);}
 const c=bg.getContext('2d');c.setTransform(dp,0,0,dp,0,0);
 drawBg(c,W,H,T,bgM);
 for(const a of anim){
  const g=a.cv.getContext('2d'),k=a.cv.width/a.S,d=a.e.d;
  g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,a.S,a.S);
  const md=a.md;
  const bob=md==='h'?-Math.abs(Math.sin(T*5+a.i*1.3))*a.S*.1:md==='s'?a.S*.03+Math.sin(T*1.2+a.i)*a.S*.01:Math.sin(T*2+a.i)*a.S*.015;
  const rot=md==='h'?Math.sin(T*5+a.i*1.3)*.08:md==='s'?Math.sin(T*1.2+a.i)*.05:0;
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(a.S/2,a.S*.8,a.S*.3,a.S*.07,0,0,7);g.fill();
  g.save();g.translate(a.S/2,a.S*.74+bob);g.rotate(rot);
  if(a.dead)g.globalAlpha=.5;
  const sc=(a.S*.31)/d.r,rr0=d.r*sc*(d.id==='napoleon'?.6:1);
  try{drawBrawler(g,0,0,d,Math.PI/2,{s:sc});}catch(e){}
  face(g,0,0,rr0,d.id,a.dead?'s':md,T,a.i);
  g.restore();
 }
}
function open(g,p){
 close();
 build(g,p);page=0;bgp=[];T0=performance.now();
 ov=el('div','position:fixed;inset:0;z-index:425;display:flex;flex-direction:column;overflow:hidden;font-family:"Arial Black",Impact,sans-serif;color:#fff;-webkit-user-select:none;user-select:none;touch-action:pan-y','',document.body);
 el('canvas','position:absolute;inset:0;width:100%;height:100%;z-index:0',null,ov);
 const col=el('div','position:relative;z-index:1;display:flex;flex-direction:column;height:100%',null,ov);
 head=el('div','text-align:center;padding:6px 10px 0;flex:none;text-shadow:-2px -2px 0 #14102b,2px -2px 0 #14102b,-2px 2px 0 #14102b,2px 2px 0 #14102b,0 4px 0 #14102b',null,col);
 el('div','font-size:min(8.4vh,34px);line-height:1.1',null,head);
 el('div','font:700 min(3.6vh,13px) Arial,sans-serif;opacity:.95',null,head);
 const tr=el('div','display:flex;gap:6px;justify-content:center;padding:4px 6px;flex:none',null,col);
 tabs=['🏆 TWOJA DRUŻYNA','💀 PRZECIWNICY','🎁 NAGRODY'].map((t,i)=>{
  const b=el('button','font-size:min(3.6vh,13px);padding:.2em .6em;border-bottom-width:4px',t,tr);b.className='btn blue small';b.onclick=()=>go(i);return b;
 });
 strip=el('div','text-align:center;font:900 min(3.4vh,13px) Arial,sans-serif;text-shadow:1px 1px 0 #14102b;padding:0 8px 2px;flex:none;min-height:1.3em',null,col);
 content=el('div','flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch',null,col);
 content.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
 const bt=el('div','display:flex;gap:10px;justify-content:center;align-items:center;padding:6px 8px;flex:none',null,col);
 const pv=el('button','font-size:min(4vh,15px)','◀',bt);pv.className='btn blue small';pv.onclick=()=>go(page-1);
 const ag=el('button','font-size:min(4.6vh,18px)','🔄 JESZCZE RAZ',bt);ag.className='btn green';
 ag.onclick=()=>{const b=document.getElementById('again');close();if(b)b.click();};
 const mn=el('button','font-size:min(4.6vh,18px)','🏠 MENU',bt);mn.className='btn blue';
 mn.onclick=()=>{const b=document.getElementById('tomenu');close();if(b)b.click();};
 const nx=el('button','font-size:min(4vh,15px)','▶',bt);nx.className='btn blue small';nx.onclick=()=>go(page+1);
 ov.addEventListener('pointerdown',e=>{sx0=e.clientX;});
 ov.addEventListener('pointerup',e=>{if(sx0===null)return;const dx=e.clientX-sx0;sx0=null;if(Math.abs(dx)>70)go(page+(dx<0?1:-1));});
 window.addEventListener('keydown',kd,true);
 renderPage();
 raf=requestAnimationFrame(frame);
 ivR=setInterval(fillRewards,500);
 ivC=setInterval(()=>{if(!scr.classList.contains('on'))close();},250);
}

/* ---------- PODPIĘCIE DO EKRANU WYNIKU ---------- */
const _sr=showResult;
showResult=function(){
 const r=_sr.apply(this,arguments);
 try{
  const g=G,p=P;
  if(g&&p&&!g.hr&&!g.tr&&!g.tw&&scr.classList.contains('on'))setTimeout(()=>{if(G===g&&scr.classList.contains('on'))open(g,p);},60);
 }catch(e){}
 return r;
};
})();
