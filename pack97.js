(function(){
if(window.__p97)return;window.__p97=1;
const K='brawlDetail1';
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
let S=Object.assign({on:0,anim:1},jget(K,{}));
S.on=S.on?1:0;S.anim=S.anim===0?0:1;
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};
const SKIP={napoleon:1,kostka:1};

/* który obiekt jest teraz rysowany (do animacji chodu) */
let cur=null;
const _de=drawEnt;
drawEnt=function(e){cur=e;try{_de.apply(this,arguments);}finally{cur=null;}};

function dk(h,k){
 if(typeof h!=='string'||!/^#[0-9a-f]{6}$/i.test(h))return '#2a2f5a';
 const n=parseInt(h.slice(1),16);
 return 'rgb('+(((n>>16)&255)*k|0)+','+(((n>>8)&255)*k|0)+','+((n&255)*k|0)+')';
}
function motion(e){
 const z={a:0,p:0};
 if(!e)return z;
 const now=performance.now();
 let m=e.__m97;
 if(!m){m=e.__m97={t:now,x:e.x,y:e.y,a:0,p:Math.random()*6};return m;}
 const dt=(now-m.t)/1000;
 if(dt>.012){
  if(dt<.25){
   const sp=Math.hypot(e.x-m.x,e.y-m.y)/dt;
   m.a+=(Math.min(1,sp/140)-m.a)*Math.min(1,dt*10);
   m.p+=dt*sp/14;
  }else m.a=0;
  m.t=now;m.x=e.x;m.y=e.y;
 }
 return m;
}

const _db=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 if(!S.on||!d||SKIP[d.id])return _db.apply(this,arguments);
 o=o||{};
 const s=o.s||1,r=d.r*s,fl=!!o.flash,gx=Math.cos(ang),gy=Math.sin(ang);
 const m=S.anim?motion(cur):{a:0,p:0},amp=m.a,ph=m.p;
 const OUT='#14102b';
 /* nogi (pod ciałem) */
 c.save();c.lineCap='round';c.lineJoin='round';
 const pants=fl?'#fff':dk(d.col,.55),shoe=fl?'#fff':'#1c1c26';
 for(const q of[-1,1]){
  const sw=Math.sin(ph)*q*r*.26*amp;
  const hx=x+q*r*.38,hy=y+r*.85,fx=hx+q*r*.04,fy=y+r*1.4+sw;
  c.strokeStyle=OUT;c.lineWidth=r*.5;c.beginPath();c.moveTo(hx,hy);c.lineTo(fx,fy);c.stroke();
  c.strokeStyle=pants;c.lineWidth=r*.34;c.stroke();
  c.fillStyle=shoe;c.strokeStyle=OUT;c.lineWidth=2.4*s;
  c.beginPath();c.ellipse(fx+q*r*.03,fy+r*.06,r*.27,r*.15,0,0,7);c.fill();c.stroke();
 }
 c.restore();
 /* postać z gry */
 const res=_db.apply(this,arguments);
 /* ręce (nad ciałem i bronią) */
 c.save();c.lineCap='round';c.lineJoin='round';
 const sg=gx>=0?1:-1,skin=fl?'#fff':(d.skin||'#f2c9a0'),slv=fl?'#fff':(d.col||'#5a7aff');
 const arm=(sx,sy,hx,hy)=>{
  c.strokeStyle=OUT;c.lineWidth=r*.36;c.beginPath();c.moveTo(sx,sy);c.lineTo(hx,hy);c.stroke();
  c.strokeStyle=slv;c.lineWidth=r*.22;c.stroke();
  c.fillStyle=skin;c.strokeStyle=OUT;c.lineWidth=2.4*s;
  c.beginPath();c.arc(hx,hy,r*.21,0,7);c.fill();c.stroke();
 };
 if(d.id!=='primo'){
  const bsw=Math.sin(ph+Math.PI)*r*.17*amp;
  arm(x-sg*r*.72,y+r*.12,x-sg*r*.98,y+r*.78+bsw);
  arm(x+sg*r*.72,y+r*.12,x+gx*r*.5,y+r*.4+y*0+gy*r*.5-y*0);
 }
 c.restore();
 return res;
};

/* ---------- USTAWIENIA ---------- */
const stb=document.getElementById('stb');
function card(){
 if(!stb||stb.querySelector('#dtcard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='dtcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🧍 DOPRACOWANE POSTACIE',c);
 const tg=(txt,on,fn)=>{
  const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',txt+': '+(on?'WŁ':'WYŁ'),c);
  b.className='btn small '+(on?'green':'blue');b.onclick=fn;return b;
 };
 const re=()=>{c.remove();card();};
 tg('Dopracowane postacie (nogi i ręce)',S.on,()=>{S.on=S.on?0:1;save();try{buildSelect();}catch(e){}re();});
 tg('Animacja kroków',S.anim,()=>{S.anim=S.anim?0:1;save();re();});
 el('div','font:700 min(3.2vh,12px)/1.4 Arial,sans-serif;color:#fff;opacity:.85','Domyślnie wyłączone. Po włączeniu postacie mają nogi z butami i ręce z dłońmi, które trzymają broń. Nie dotyczy Kostki, Napoleo i skinów Robot, Duch, Kotek.',c);
}
if(stb){new MutationObserver(card).observe(stb,{childList:true});card();}
try{buildSelect();}catch(e){}
})();
