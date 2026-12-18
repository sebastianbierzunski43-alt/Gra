(function(){
if(window.__p87)return;window.__p87=1;
const KT='brawlTowerBest1',KA='brawlAssist1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const tsEl=el('div','position:fixed;bottom:14px;left:50%;transform:translateX(-50%);z-index:900;background:rgba(0,0,0,.92);color:#fff;font:700 14px Arial,sans-serif;padding:8px 14px;border-radius:12px;display:none;text-align:center;max-width:80vw','',document.body);
let tT=0;
function toast(s){tsEl.textContent=s;tsEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{tsEl.style.display='none';},2600);}

/* ================= WSPOMAGANIE CELOWANIA ================= */
let AS=parseFloat(localStorage.getItem(KA));
if(!(AS>=0&&AS<=1))AS=.7;
function bestTarget(a,cone,maxR){
 let best=null,bs=1e9;
 for(const t of G.ents){
  if(t===P||t.team===P.team||t.dead||!vis(t,P.team))continue;
  const d=dist(P,t);if(d>maxR)continue;
  const ta=Math.atan2(t.y-P.y,t.x-P.x);
  let da=ta-a;while(da>Math.PI)da-=6.2832;while(da<-Math.PI)da+=6.2832;
  if(Math.abs(da)>cone)continue;
  if(!los(P.x,P.y,t.x,t.y))continue;
  const sc=Math.abs(da)*220+d*.3;
  if(sc<bs){bs=sc;best={a:ta,d:d,da:da};}
 }
 return best;
}
const _fire=doFire;
doFire=function(kind,drag,ang,rg){
 if(!(G&&P&&!P.dead)||G.over||G.count>0||G.fps||(G.b2&&G.b2.h===P)||(typeof NET!=='undefined'&&NET.role==='client'))return _fire.apply(this,arguments);
 if(!drag){
  if(AS>=.6)return _fire.apply(this,arguments);
  const fa=Math.hypot(joy.x,joy.y)>.12?Math.atan2(joy.y,joy.x):(P.ang||0);
  if(AS>0){
   const t=bestTarget(fa,Math.PI,P.d.rng*(.45+AS));
   if(t)return _fire.call(this,kind,true,t.a,t.d);
  }
  return _fire.call(this,kind,true,fa,P.d.rng*.7);
 }
 if(AS<=0)return _fire.apply(this,arguments);
 const t=bestTarget(ang,.08+AS*.5,P.d.rng*(1+AS*.35));
 if(t){
  ang=ang+t.da*AS;
  rg=Math.min(P.d.rng*1.3,Math.max(60,(rg||t.d)*(1-AS)+t.d*AS));
 }
 return _fire.call(this,kind,drag,ang,rg);
};

/* ---------- KARTA W USTAWIENIACH ---------- */
const stb=document.getElementById('stb');
function aCard(){
 if(!stb||stb.querySelector('#ascard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='ascard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🎯 WSPOMAGANIE CELOWANIA',c);
 const r=el('div','display:flex;align-items:center;gap:8px',null,c);
 el('span','font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;min-width:4.5em','Moc',r);
 const i=el('input','flex:1;min-width:70px;accent-color:#ffd93b','',r);
 i.type='range';i.min=0;i.max=100;i.step=5;i.value=Math.round(AS*100);
 const v=el('span','font:700 min(3.8vh,15px) Arial,sans-serif;color:#fff;min-width:3em;text-align:right','',r);
 const d=el('div','font:700 min(3.2vh,12px)/1.4 Arial,sans-serif;color:#fff;opacity:.85','',c);
 const u=()=>{
  const p=+i.value;v.textContent=p+'%';
  d.textContent=p===0?'Brak pomocy: dotknięcie ataku strzela tam, gdzie patrzysz.':p<60?'Słabe: auto-cel tylko w krótkim zasięgu, lekka korekta przy ręcznym celowaniu.':'Mocne: auto-cel na najbliższego wroga i „magnes” przy ręcznym celowaniu.';
 };
 u();
 i.oninput=()=>{u();AS=+i.value/100;try{localStorage.setItem(KA,String(AS));}catch(e){}};
}
if(stb){new MutationObserver(aCard).observe(stb,{childList:true});aCard();}

/* ================= WIEŻA PRZETRWANIA ================= */
let best=parseInt(localStorage.getItem(KT)||'0',10)||0;
const UPS=[
{k:'hp',ic:'❤️',n:'Wytrzymałość',d:'+20% maks. zdrowia i leczenie',max:6,ap:()=>{P.max=Math.round(P.max*1.2);P.hp=Math.min(P.max,P.hp+P.max*.17);}},
{k:'dmg',ic:'💥',n:'Siła ognia',d:'+15% obrażeń',max:8,ap:()=>{P.dm=(P.dm||1)*1.15;}},
{k:'spd',ic:'👟',n:'Szybkie nogi',d:'+8% prędkości',max:5,ap:()=>{P.tsp=(P.tsp||1)*1.08;}},
{k:'heal',ic:'🩹',n:'Apteczka',d:'Leczy 60% zdrowia od razu',max:99,ap:()=>{heal(P,P.max*.6);}},
{k:'vamp',ic:'🧛',n:'Wampiryzm',d:'Leczy 6% zadanych obrażeń',max:5,ap:()=>{P.vamp=(P.vamp||0)+.06;}},
{k:'supr',ic:'⚡',n:'Nabój mocy',d:'Trafienia szybciej ładują super',max:4,ap:()=>{P.supr=(P.supr||0)+1;}},
{k:'arm',ic:'🛡️',n:'Pancerz',d:'-10% otrzymywanych obrażeń',max:4,ap:()=>{P.arm=Math.min(.5,(P.arm||0)+.1);}},
{k:'rgn',ic:'🌿',n:'Regeneracja',d:'Odnawia 2% zdrowia na sekundę',max:4,ap:()=>{P.rgn=(P.rgn||0)+.02;}},
{k:'rv',ic:'💫',n:'Drugie życie',d:'Raz odradzasz się po śmierci',max:3,ap:()=>{P.rv=(P.rv|0)+1;}}
];
let ov=null;
function clearOv(){if(ov){ov.remove();ov=null;}}
function build(){
 if(typeof NET!=='undefined'&&NET.role!=='solo')return toast('Wieża działa tylko offline');
 clearOv();initAudio();
 const A=ARENAS[Math.min(arenaSel|0,2)]||ARENAS[0];
 G={A,grid:genMap(A),ents:[],bullets:[],gems:[],fx:[],txt:[],zones:[],time:9999,count:0,gemT:1e9,ctd:[15,15],over:false,overT:0,winner:-1,cx:0,cy:0,tw:true,wave:0,tk:0,wst:'init',wt:1.6,sq:[],sqT:0,freeze:false,msg:'',msgT:0,tdone:false,ups:{}};
 for(let y=3;y<=12;y++)for(let x=1;x<=16;x++)G.grid[y][x]=0;
 for(const p of[[4,6],[5,6],[4,7],[5,7],[12,6],[13,6],[12,7],[13,7]])G.grid[p[1]][p[0]]=2;
 const me=mkEnt(0,0,sel,true);G.ents.push(me);P=me;
 me.x=me.sx=9*TS;me.y=me.sy=7.5*TS;
 G.cx=P.x-W/S/2;G.cy=P.y-CAM_H/2;
 aim.on=false;joy.on=false;joy.x=joy.y=0;
 state='play';show(null);
}
function spawnE(boss,n){
 const e=mkEnt(1,Math.random()*3|0,Math.random()*BR.length|0,false);
 let x=0,y=0,t=0;
 do{x=(2+Math.random()*13)*TS;y=(4+Math.random()*7)*TS;t++;}while(t<40&&(Math.hypot(x-P.x,y-P.y)<380||hitsSolid(x,y,e.r)));
 e.x=e.sx=x;e.y=e.sy=y;e.tw=1;e.tb=boss?1:0;
 const hs=boss?5+.25*n:1+.09*(n-1),ds=boss?1.4+.03*n:Math.min(2,.7+.04*n);
 e.max=e.hp=Math.round(e.max*hs);
 e.dm=(e.dm||1)*ds;
 e.bd=Math.min(1,.35+.05*n);
 G.ents.push(e);
 G.fx.push({k:'ring',x:x,y:y,r:70,t:.4,m:.4,col:boss?'#ff3030':'#ffffff'});
 return e;
}
function startWave(){
 G.wave++;const n=G.wave,boss=n%5===0,list=[];
 if(boss){list.push(1);for(let i=0;i<Math.min(3,(n/5)|0);i++)list.push(0);}
 else for(let i=0;i<Math.min(8,2+(((n+1)/2)|0));i++)list.push(0);
 G.sq=list.map((b,i)=>({b:b,t:i*.4}));G.sqT=0;G.wst='fight';
 G.msg=(boss?'⚠ BOSS! ':'')+'FALA '+n;G.msgT=2.4;
 sfx(boss?120:420,.4,'sawtooth',.06,boss?-80:200);
}
function clearWave(){
 G.wst='cards';
 try{heal(P,P.max*.25);}catch(e){}
 G.msg='FALA '+G.wave+' POKONANA!';G.msgT=2;
 const g=G;setTimeout(()=>{if(G===g&&!g.tdone)openCards();},900);
}
function openCards(){
 G.freeze=true;clearOv();
 ov=el('div','position:fixed;inset:0;z-index:440;background:rgba(10,5,30,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:12px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center','',document.body);
 el('div','font-size:min(6vh,24px);color:#ffd93b','🗼 FALA '+G.wave+' POKONANA! Wybierz ulepszenie',ov);
 const pool=UPS.filter(u=>(G.ups[u.k]|0)<u.max).sort(()=>Math.random()-.5).slice(0,3);
 const row=el('div','display:flex;gap:10px;flex-wrap:wrap;justify-content:center',null,ov);
 pool.forEach(u=>{
  const c=el('div','width:min(30vw,190px);border:4px solid #ffd93b;border-radius:14px;background:linear-gradient(#3a4a9a,#1a2460);padding:10px;display:flex;flex-direction:column;gap:6px;cursor:pointer;text-shadow:1px 1px 0 #14102b',null,row);
  el('div','font-size:min(10vh,40px)',u.ic,c);
  el('div','font-size:min(4vh,15px)',u.n,c);
  el('div','font:700 min(3.2vh,12px)/1.3 Arial,sans-serif',u.d,c);
  const l=G.ups[u.k]|0;if(l)el('div','font:700 min(3vh,11px) Arial,sans-serif;color:#8fd8ff','Masz: poziom '+l,c);
  c.onclick=()=>{
   G.ups[u.k]=(G.ups[u.k]|0)+1;u.ap();clearOv();
   G.freeze=false;G.wst='gap';G.wt=2.5;
   joy.on=false;joy.x=joy.y=0;aim.on=false;
   sfx(700,.2,'triangle',.06,300);
  };
 });
}
function endTower(){
 G.tdone=true;G.freeze=true;
 const cleared=Math.max(0,G.wave-1),kills=G.tk;
 let coins=0,gems=0,gl=0;
 if(!cheat()){
  coins=Math.min(2500,cleared*20+kills*2);gems=Math.floor(cleared/5);gl=cleared;
  if(coins&&window.__COIN)window.__COIN.add(coins);
  if(gems&&window.__GEM)window.__GEM.add(gems);
  if(gl&&window.__GLINT)window.__GLINT.add(gl);
 }
 const nb=G.wave>best;
 if(nb){best=G.wave;try{localStorage.setItem(KT,String(best));}catch(e){}}
 clearOv();
 ov=el('div','position:fixed;inset:0;z-index:440;background:rgba(10,5,30,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:12px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center','',document.body);
 el('div','font-size:min(7vh,30px);color:#ff6a6a','🗼 KONIEC BIEGU',ov);
 el('div','font-size:min(4.6vh,18px)','Dotarłeś do fali '+G.wave+' • pokonani wrogowie: '+kills,ov);
 el('div','font-size:min(4vh,16px);color:#ffd93b',(nb?'🏆 NOWY REKORD! ':'Rekord: ')+best,ov);
 el('div','font:700 min(3.8vh,15px) Arial,sans-serif;color:#8fd8ff',cheat()?'Kod Quorek: bez nagród':'Nagrody: 🪙 '+coins+(gems?'  💎 '+gems:'')+(gl?'  ✨ '+gl:''),ov);
 const r=el('div','display:flex;gap:10px',null,ov);
 const a=el('button','font-size:min(4.6vh,18px)','JESZCZE RAZ',r);a.className='btn green';a.onclick=()=>build();
 const b=el('button','font-size:min(4.6vh,18px)','MENU',r);b.className='btn blue';b.onclick=()=>{clearOv();G=null;state='menu';show('menu');};
}
function tick(dt){
 if(G.tdone)return;
 if(G.msgT>0)G.msgT-=dt;
 for(const e of G.ents)if(e.tw&&e.dead){e.rs=9999;if(!e.cnt){e.cnt=1;G.tk++;}e.dts=(e.dts||0)+dt;}
 G.ents=G.ents.filter(e=>!(e.tw&&e.dead&&e.dts>2.2));
 if(P.dead){
  if((P.rv|0)>0){P.rv--;respawn(P);P.hp=Math.round(P.max*.6);P.inv=2.5;G.msg='💫 DRUGIE ŻYCIE!';G.msgT=2;}
  else return endTower();
 }
 if(P.rgn&&!P.dead)P.hp=Math.min(P.max,P.hp+P.max*P.rgn*dt);
 if(G.wst==='init'){G.wt-=dt;if(G.wt<=0)startWave();return;}
 if(G.wst==='gap'){G.wt-=dt;if(G.wt<=0)startWave();return;}
 if(G.wst==='fight'){
  if(G.sq.length){G.sqT+=dt;while(G.sq.length&&G.sq[0].t<=G.sqT)spawnE(G.sq.shift().b,G.wave);}
  else if(!G.ents.some(e=>e.tw&&!e.dead))clearWave();
 }
}
const _u=update;
update=function(dt){
 if(G&&G.tw&&G.freeze)return;
 _u.apply(this,arguments);
 if(G&&G.tw&&!G.over)tick(dt);
};

/* ---------- WROGOWIE: SZTUCZNA INTELIGENCJA ---------- */
const _bot=botAI;
botAI=function(e,dt){
 if(!(G&&G.tw&&e.tw)||e.remote||e.dash)return _bot.apply(this,arguments);
 if(!P||P.dead){step(e,0,0,dt);return;}
 const dx=P.x-e.x,dy=P.y-e.y,l=Math.hypot(dx,dy)||1,an=Math.atan2(dy,dx);
 const ai=e.ai||(e.ai={sd:1,sdT:0});
 ai.sdT-=dt;if(ai.sdT<=0){ai.sd=Math.random()<.5?1:-1;ai.sdT=rand(.8,2);}
 e.ang=an;
 const ideal=Math.min(e.d.rng*.55,260),f=l>ideal+40?1:l<ideal-60?-1:0;
 const vx=Math.cos(an)*f+Math.cos(an+1.57)*ai.sd*.7,vy=Math.sin(an)*f+Math.sin(an+1.57)*ai.sd*.7,L=Math.hypot(vx,vy)||1;
 const s=steer(e,vx/L,vy/L);step(e,s[0],s[1],dt);
 if(e.atkCd<=0&&l<e.d.rng*.95&&los(e.x,e.y,P.x,P.y)){
  if(e.sup>=100&&superOk(e,l)){trySuper(e,an,l);e.atkCd=.6;}
  else if(e.ammo>=1&&tryAttack(e,an,l))e.atkCd=rand(.4,.9)*(e.tb?.6:1);
 }
};

/* ---------- ULEPSZENIA GRACZA ---------- */
const _st=step;
step=function(e,mx,my,dt){
 if(e&&e.tsp&&G&&G.tw&&e===P){mx*=e.tsp;my*=e.tsp;}
 return _st.call(this,e,mx,my,dt);
};
const _h=hurt;
hurt=function(e,dmg,src,ang,kb){
 if(G&&G.tw&&e===P&&P.arm)dmg*=(1-P.arm);
 const r=_h.call(this,e,dmg,src,ang,kb);
 if(G&&G.tw&&src===P&&e&&e!==P&&e.team!==P.team&&dmg>0&&!P.dead){
  if(P.vamp)heal(P,dmg*(P.dm||1)*P.vamp);
  if(P.supr)P.sup=Math.min(100,P.sup+2*P.supr);
 }
 return r;
};

/* ---------- RYSOWANIE ---------- */
const _dm=drawMine;
drawMine=function(){if(G&&G.tw)return;return _dm.apply(this,arguments);};
const _de=drawEnt;
drawEnt=function(e){
 _de.apply(this,arguments);
 if(G&&G.tw&&e&&e.tb&&!e.dead){
  ctx.save();ctx.strokeStyle='rgba(255,40,40,'+(.5+.25*Math.sin(TIME*5))+')';ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(e.x,e.y,e.r*(1.8+Math.sin(TIME*4)*.1),0,7);ctx.stroke();ctx.restore();
  tx(ctx,'BOSS',e.x,e.y-e.r*2.7-26,13,'#ff4a4a');
 }
};
const _hud=drawHUD;
drawHUD=function(){
 if(!(G&&G.tw))return _hud.apply(this,arguments);
 ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.arc(btn.px,btn.py,btn.pr,0,7);ctx.fill();
 ctx.fillStyle='#fff';ctx.fillRect(btn.px-6,btn.py-7,4,14);ctx.fillRect(btn.px+2,btn.py-7,4,14);
 const alive=G.ents.filter(e=>e.tw&&!e.dead).length+G.sq.length;
 tx(ctx,'🗼 FALA '+Math.max(1,G.wave),W/2,22,20,'#ffd93b');
 tx(ctx,'Wrogowie: '+alive+' • Pokonani: '+G.tk+' • Rekord: '+best,W/2,44,12,'#fff');
 if(G.msgT>0&&!G.tdone)tx(ctx,G.msg,W/2,H*.3,30,'#ffd93b');
 let y=72;
 for(const u of UPS){const n=G.ups[u.k]|0;if(!n)continue;tx(ctx,u.ic+' x'+n,34,y,12,'#fff');y+=17;}
};

/* ---------- WEJŚCIE W TRYBACH ---------- */
const g=document.getElementById('mgrid');
function addCard(){
 if(!g||g.querySelector('.twc'))return;
 const d=el('div','',null,g);d.className='mc twc';
 d.innerHTML='<div class="ic"></div><div class="n"></div><div class="d"></div><div class="b"></div>';
 d.children[0].textContent='🗼';d.children[1].textContent='Wieża Przetrwania';
 d.children[2].textContent='Fale wrogów bez końca. Po każdej wybierasz ulepszenie, co 5. fala to boss. Jak daleko zajdziesz?';
 d.children[3].textContent='solo • rekord: '+best;
 d.onclick=build;
}
if(g){new MutationObserver(addCard).observe(g,{childList:true});addCard();}
else{
 const mb=el('button','','🗼 WIEŻA',null);mb.className='btn blue small tl';
 document.getElementById('menu').appendChild(mb);mb.onclick=build;
}
})();
