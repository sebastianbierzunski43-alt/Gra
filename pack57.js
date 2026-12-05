(function(){
if(window.__p57)return;window.__p57=1;
const K='brawl3d',MAXP=512;
let on=localStorage.getItem(K)!=='0';
const mk=()=>{const c=document.createElement('canvas');c.width=c.height=MAXP;return c;};
const A=mk(),B=mk(),ac=A.getContext('2d'),bc=B.getContext('2d');
const prev=drawBrawler;
drawBrawler=function(c,x,y,d,ang,o){
 if(!on)return prev.apply(this,arguments);
 let sc=1;
 try{const m=c.getTransform();sc=Math.hypot(m.a,m.b)||1;}catch(e){}
 const s=(o&&o.s)||1,r=d.r*s,half=r*2.5+10;
 let size=Math.ceil(half*2*sc);
 if(size>MAXP){sc=sc*MAXP/size;size=MAXP;}
 /* płaska postać na bufor A */
 ac.setTransform(1,0,0,1,0,0);ac.globalCompositeOperation='source-over';ac.globalAlpha=1;ac.clearRect(0,0,MAXP,MAXP);
 ac.setTransform(sc,0,0,sc,0,0);
 prev.call(this,ac,half,half,d,ang,o);
 /* światło i cieniowanie tylko na postaci */
 ac.setTransform(1,0,0,1,0,0);ac.globalCompositeOperation='source-atop';
 const hp=half*sc,rp=r*sc;
 let g=ac.createRadialGradient(hp-rp*.7,hp-rp*1.1,rp*.1,hp-rp*.7,hp-rp*1.1,rp*2.4);
 g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(.5,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');
 ac.fillStyle=g;ac.fillRect(0,0,size,size);
 g=ac.createLinearGradient(0,hp-rp*1.6,0,hp+rp*1.3);
 g.addColorStop(0,'rgba(20,10,70,0)');g.addColorStop(1,'rgba(20,10,70,.42)');
 ac.fillStyle=g;ac.fillRect(0,0,size,size);
 ac.globalCompositeOperation='source-over';
 /* ciemna kopia na grubość */
 bc.setTransform(1,0,0,1,0,0);bc.globalCompositeOperation='source-over';bc.clearRect(0,0,MAXP,MAXP);
 bc.drawImage(A,0,0,size,size,0,0,size,size);
 bc.globalCompositeOperation='source-in';bc.fillStyle='rgb(18,10,50)';bc.fillRect(0,0,size,size);
 bc.globalCompositeOperation='source-over';
 const w=size/sc,dx=x-half,dy=y-half,dep=Math.max(2,Math.min(5,r*.2)),a0=c.globalAlpha;
 c.save();
 for(let i=3;i>=1;i--){c.globalAlpha=a0*.9;c.drawImage(B,0,0,size,size,dx,dy+dep*i/3,w,w);}
 c.globalAlpha=a0;
 c.drawImage(A,0,0,size,size,dx,dy,w,w);
 c.restore();
};

const mb=document.createElement('button');
mb.className='btn blue small tl';
const lab=()=>{mb.textContent='🧍 3D: '+(on?'WŁ':'WYŁ');};lab();
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{on=!on;try{localStorage.setItem(K,on?'1':'0');}catch(e){}lab();try{buildSelect();}catch(e){}};
try{buildSelect();}catch(e){}
})();
