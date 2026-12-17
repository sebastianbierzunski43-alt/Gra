(function(){
if(window.__p81)return;window.__p81=1;
const KC='brawlCityMissions1',CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
const N=8,BLOCK=44,ROAD=16,CELL=60,SIZE=N*CELL;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};
const cheat=()=>localStorage.getItem('brawlCheatOn')==='1';
const snd=(f,d,t,v,s)=>{try{sfx(f,d,t,v,s);}catch(e){}};
const I=(i,j)=>[i*CELL,j*CELL];
let SV=Object.assign({done:{}},jget(KC,{}));SV.done=SV.done||{};
const save=()=>{try{localStorage.setItem(KC,JSON.stringify(SV));}catch(e){}};

const MD={
 pizza:{n:'Dostawa pizzy',ic:'🍕',rw:100,st:I(2,2),time:150,pts:[I(1,5),I(6,6)],txt:['Odbierz pizzę w pizzerii','Dostarcz pizzę klientowi']},
 race:{n:'Wyścig po mieście',ic:'🏁',rw:150,st:I(5,2),time:110,cps:[I(7,2),I(7,5),I(5,7),I(2,7),I(1,4),I(2,1),I(4,1),I(5,2)]},
 balloon:{n:'Pokaz balonów',ic:'🎈',rw:120,st:I(2,5),time:90,pos:[[2,4,10,0],[3,4,-12,0],[3,5,0,15],[4,5,0,-10],[4,6,14,0],[5,6,-8,0]]}
};

let T=null,R=null,scene=null,cam=null,WD=null,raf=0,last=0,built=false;
let am=null,objPos=null,objBeacon=null,hudS='',camYaw=0,dragIdle=9,rkCd=0,inCar=false,car=null,jx=0,jy=0;
const cool={},kk={},ptrs=new Map();
const pl={x:0,z:0,y:0,yaw:0,sp:0,ph:0,vx:0,vz:0,g:null,sh:null,p:null};
const cars=[];

/* ---------- INTERFEJS ---------- */
const ov=el('div','position:fixed;inset:0;z-index:430;background:#000;display:none;touch-action:none;-webkit-user-select:none;user-select:none;overflow:hidden','',document.body);
const cv=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none',null,ov);
const loadT=el('div','position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font:900 20px "Arial Black",Impact,sans-serif;background:#10102a;z-index:6;text-align:center;padding:20px','Ładowanie miasta...',ov);
const mm=el('canvas','position:absolute;left:10px;top:52px;width:130px;height:130px;border-radius:50%;border:3px solid #14102b;background:#222;z-index:3',null,ov);mm.width=mm.height=130;
const mc=mm.getContext('2d');
const bExit=el('button','position:absolute;left:10px;top:8px;z-index:8;font-size:15px','✕ WYJDŹ',ov);bExit.className='btn red small';
const hud=el('div','position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:3;text-align:center;color:#fff;font:900 15px/1.35 Arial,sans-serif;text-shadow:1px 1px 0 #14102b,-1px -1px 0 #14102b,1px -1px 0 #14102b,-1px 1px 0 #14102b;max-width:52vw;white-space:pre-line;pointer-events:none',null,ov);
const speedo=el('div','position:absolute;left:50%;bottom:10px;transform:translateX(-50%);z-index:3;color:#fff;font:900 18px Arial,sans-serif;text-shadow:1px 1px 0 #14102b;pointer-events:none',null,ov);
const toastEl=el('div','position:absolute;left:50%;top:38%;transform:translateX(-50%);z-index:5;background:rgba(0,0,0,.8);color:#fff;font:900 20px Arial,sans-serif;padding:10px 18px;border-radius:14px;display:none;text-align:center;max-width:70vw;pointer-events:none',null,ov);
let tT=0;
function toast(s,ms){toastEl.textContent=s;toastEl.style.display='block';clearTimeout(tT);tT=setTimeout(()=>{toastEl.style.display='none';},ms||2200);}
const jb=el('div','position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;background:rgba(255,255,255,.18);border:3px solid rgba(255,255,255,.4);display:none;z-index:3;pointer-events:none',null,ov);
const jk=el('div','position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.55)',null,jb);
function mkBtn(txt,css,fn){
 const b=el('div','position:absolute;z-index:4;border-radius:50%;display:flex;align-items:center;justify-content:center;text-align:center;font:900 13px Arial,sans-serif;color:#fff;text-shadow:1px 1px 0 #14102b;border:4px solid #14102b;cursor:pointer;'+css,txt,ov);
 b.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();fn();});
 return b;
}
const bAct=mkBtn('🚪','right:28px;bottom:104px;width:72px;height:72px;font-size:15px;background:linear-gradient(#5aa9ff,#2a62e0)',()=>action());
const bFire=mkBtn('🚀','right:112px;bottom:30px;width:78px;height:78px;font-size:34px;background:linear-gradient(#ff6a6a,#c02a2a)',()=>fire());

ov.addEventListener('pointerdown',e=>{
 if(e.target!==cv)return;
 e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}
 try{initAudio();}catch(x){}
 const hasJ=[...ptrs.values()].some(p=>p.k==='j');
 if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.5&&!hasJ){
  ptrs.set(e.pointerId,{k:'j',sx:e.clientX,sy:e.clientY});
  jb.style.display='block';jb.style.left=e.clientX+'px';jb.style.top=e.clientY+'px';jk.style.transform='translate(0,0)';
 }else ptrs.set(e.pointerId,{k:'c',lx:e.clientX});
});
ov.addEventListener('pointermove',e=>{
 const p=ptrs.get(e.pointerId);if(!p)return;e.preventDefault();
 if(p.k==='j'){
  let dx=e.clientX-p.sx,dy=e.clientY-p.sy;const L=Math.hypot(dx,dy),M=50;
  if(L>M){dx*=M/L;dy*=M/L;}
  jx=dx/M;jy=dy/M;jk.style.transform='translate('+dx+'px,'+dy+'px)';
 }else{camYaw-=(e.clientX-p.lx)*.0055;p.lx=e.clientX;dragIdle=0;}
});
const endP=e=>{const p=ptrs.get(e.pointerId);if(!p)return;ptrs.delete(e.pointerId);if(p.k==='j'){jx=jy=0;jb.style.display='none';}};
ov.addEventListener('pointerup',endP);ov.addEventListener('pointercancel',endP);
addEventListener('keydown',e=>{
 if(ov.style.display==='none')return;
 const k=e.key.toLowerCase();kk[k]=1;
 if(k==='escape')close();
 else if(k==='e'&&!e.repeat)action();
 else if((k===' '||k==='f')&&!e.repeat)fire();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].indexOf(k)>=0)e.preventDefault();
 e.stopImmediatePropagation();
},true);
addEventListener('keyup',e=>{kk[e.key.toLowerCase()]=0;},true);
function inputVec(){
 let ix=jx,iz=-jy;
 if(kk.d||kk.arrowright)ix+=1;if(kk.a||kk.arrowleft)ix-=1;if(kk.w||kk.arrowup)iz+=1;if(kk.s||kk.arrowdown)iz-=1;
 const m=Math.hypot(ix,iz);if(m>1){ix/=m;iz/=m;}
 return[ix,iz];
}

/* ---------- ŁADOWANIE THREE.JS ---------- */
function loadThree(ok,bad){
 if(window.THREE){T=window.THREE;return ok();}
 const s=document.createElement('script');s.src=CDN;
 s.onload=()=>{T=window.THREE;if(T)ok();else bad('Nie udało się wczytać biblioteki 3D');};
 s.onerror=()=>bad('Brak internetu: nie udało się pobrać biblioteki 3D. Użyj ✕ WYJDŹ.');
 document.head.appendChild(s);
}

/* ---------- BUDOWA ŚWIATA ---------- */
let sd=1234567;
const rnd=()=>{sd|=0;sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const M=c=>new T.MeshLambertMaterial({color:c});
const texCache=new Map();
let baseTex=null;
function winTex(rx,ry){
 const key=rx+'x'+ry;let t=texCache.get(key);if(t)return t;
 if(!baseTex){
  const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  g.fillStyle='#ececec';g.fillRect(0,0,64,64);
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){
   g.fillStyle=Math.random()<.22?'#ffe7a0':'#33405a';g.fillRect(x*16+3,y*16+4,10,9);
   g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x*16+3,y*16+4,10,2);
  }
  baseTex=new T.CanvasTexture(c);
 }
 t=baseTex.clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);
 texCache.set(key,t);return t;
}
function mkCar(col){
 const g=new T.Group();
 const b=new T.Mesh(new T.BoxGeometry(2,.7,4.2),M(col));b.position.y=.75;g.add(b);
 const c=new T.Mesh(new T.BoxGeometry(1.7,.65,2.2),M(0xaee0ff));c.position.set(0,1.4,-.25);g.add(c);
 const rf=new T.Mesh(new T.BoxGeometry(1.75,.12,2.3),M(col));rf.position.set(0,1.75,-.25);g.add(rf);
 const wg=new T.CylinderGeometry(.42,.42,.3,12),wm=M(0x15151a);
 for(const sx of[-1,1])for(const sz of[-1.35,1.35]){const w=new T.Mesh(wg,wm);w.rotation.z=Math.PI/2;w.position.set(sx*1.05,.42,sz);g.add(w);}
 for(const sx of[-.65,.65]){
  const h=new T.Mesh(new T.BoxGeometry(.45,.2,.1),new T.MeshBasicMaterial({color:0xfff2a0}));h.position.set(sx,.85,2.12);g.add(h);
  const t=new T.Mesh(new T.BoxGeometry(.45,.2,.1),new T.MeshBasicMaterial({color:0xff2a2a}));t.position.set(sx,.85,-2.12);g.add(t);
 }
 return g;
}
function addCar(x,z,yaw,col){
 const g=mkCar(col);scene.add(g);
 const c={g:g,x:x,z:z,yaw:yaw,speed:0,occ:false};syncCar(c);cars.push(c);return c;
}
function syncCar(c){c.g.position.set(c.x,0,c.z);c.g.rotation.y=c.yaw;}
function mkBrock(){
 const b=BR.find(x=>x.id==='brock')||{col:'#ff8a1f',skin:'#f2c9a0',hair:'#3a2a1a'};
 const g=new T.Group();
 const bx=(w,h,d,col,x,y,z,par)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),M(col));m.position.set(x,y,z);(par||g).add(m);return m;};
 const mkLeg=sx=>{const p=new T.Group();p.position.set(sx,.95,0);g.add(p);bx(.42,.95,.46,'#2f3f7a',0,-.47,0,p);bx(.46,.2,.62,'#1c1c26',0,-.9,.08,p);return p;};
 const legL=mkLeg(.27),legR=mkLeg(-.27);
 bx(.98,1.05,.56,b.col,0,1.5,0);
 bx(1.0,.18,.58,'#14102b',0,1.1,0);
 const mkArm=sx=>{const p=new T.Group();p.position.set(sx,1.95,0);g.add(p);bx(.32,.85,.36,b.col,0,-.4,0,p);bx(.3,.3,.32,b.skin,0,-.92,0,p);return p;};
 const armL=mkArm(.65),armR=mkArm(-.65);
 bx(.72,.72,.72,b.skin,0,2.36,0);
 bx(.8,.3,.8,b.hair||'#3a2a1a',0,2.72,0);
 bx(.76,.2,.1,'#19c9e6',0,2.4,.38);
 bx(.1,.1,.06,'#14102b',-.18,2.3,.37);bx(.1,.1,.06,'#14102b',.18,2.3,.37);
 const L=new T.Group();L.position.set(-.62,2.1,.2);g.add(L);
 bx(.34,.34,1.7,'#5a7a3a',0,0,.5,L);
 bx(.4,.4,.3,'#3a5a26',0,0,-.4,L);
 const tip=new T.Mesh(new T.ConeGeometry(.24,.6,8),M(0xd63a2a));tip.rotation.x=Math.PI/2;tip.position.set(0,0,1.65);L.add(tip);
 armR.rotation.x=-1.25;
 return{g:g,legL:legL,legR:legR,armL:armL,armR:armR};
}
function build(){
 scene=new T.Scene();
 scene.background=new T.Color(0x9fd0f2);scene.fog=new T.Fog(0x9fd0f2,70,280);
 scene.add(new T.AmbientLight(0xffffff,.78));
 const sun=new T.DirectionalLight(0xfff2d8,.7);sun.position.set(120,220,80);scene.add(sun);
 cam=new T.PerspectiveCamera(62,innerWidth/innerHeight,.3,420);
 WD={blocks:[],slabs:[],obst:[],balloons:[],mk:[],fx:[],rk:[]};
 const gr=new T.Mesh(new T.PlaneGeometry(3000,3000),M(0x4f9a4f));gr.rotation.x=-Math.PI/2;gr.position.set(SIZE/2,-.05,SIZE/2);scene.add(gr);
 const rm=M(0x2c2c36);
 for(let i=0;i<=N;i++){
  const h=new T.Mesh(new T.PlaneGeometry(SIZE+ROAD,ROAD),rm);h.rotation.x=-Math.PI/2;h.position.set(SIZE/2,.02,i*CELL);scene.add(h);
  const v=new T.Mesh(new T.PlaneGeometry(ROAD,SIZE+ROAD),rm);v.rotation.x=-Math.PI/2;v.position.set(i*CELL,.02,SIZE/2);scene.add(v);
 }
 const steps=Math.floor(SIZE/8),im=new T.InstancedMesh(new T.BoxGeometry(3,.03,.35),new T.MeshBasicMaterial({color:0xf2f2f2}),2*(N+1)*steps);
 const o=new T.Object3D();let k=0;
 for(let i=0;i<=N;i++)for(let s=0;s<steps;s++){
  const p=s*8+4,r=p%CELL;if(r<ROAD/2+2||r>CELL-ROAD/2-2)continue;
  o.position.set(p,.045,i*CELL);o.rotation.set(0,0,0);o.updateMatrix();im.setMatrixAt(k++,o.matrix);
  o.position.set(i*CELL,.045,p);o.rotation.set(0,Math.PI/2,0);o.updateMatrix();im.setMatrixAt(k++,o.matrix);
 }
 im.count=k;scene.add(im);
 const pal=[0xc9b8a8,0x9fb4c8,0xd8c0a0,0xa8b8a0,0xc8a0a0,0xb0b0c8,0xd0d0b8];
 const slabG=new T.BoxGeometry(BLOCK,.4,BLOCK),slabM=M(0xb5b5bd);
 for(let i=0;i<N;i++){
  WD.blocks[i]=[];WD.slabs[i]=[];
  for(let j=0;j<N;j++){
   const x0=i*CELL+ROAD/2,z0=j*CELL+ROAD/2,list=[];WD.blocks[i][j]=list;
   WD.slabs[i][j]={x0:x0,x1:x0+BLOCK,z0:z0,z1:z0+BLOCK};
   const sl=new T.Mesh(slabG,slabM);sl.position.set(x0+BLOCK/2,.2,z0+BLOCK/2);scene.add(sl);
   if(i===3&&j===3){
    const gp=new T.Mesh(new T.BoxGeometry(BLOCK-4,.12,BLOCK-4),M(0x5fae5f));gp.position.set(x0+BLOCK/2,.46,z0+BLOCK/2);scene.add(gp);
    for(let t=0;t<18;t++){
     const tx=x0+4+rnd()*(BLOCK-8),tz=z0+4+rnd()*(BLOCK-8);
     const tr=new T.Mesh(new T.CylinderGeometry(.35,.45,2.4,6),M(0x7a5230));tr.position.set(tx,1.7,tz);scene.add(tr);
     const c1=new T.Mesh(new T.ConeGeometry(2.1,4,8),M(0x2f8a3a));c1.position.set(tx,4.6,tz);scene.add(c1);
     const c2=new T.Mesh(new T.ConeGeometry(1.5,3,8),M(0x38a048));c2.position.set(tx,6.4,tz);scene.add(c2);
     WD.obst.push({x:tx,z:tz,r:.8});
    }
    continue;
   }
   for(let a=0;a<2;a++)for(let b=0;b<2;b++){
    const w=15+rnd()*5,d=15+rnd()*5,h=10+Math.pow(rnd(),1.6)*45;
    const bx0=x0+a*(BLOCK/2)+(BLOCK/2-w)/2,bz0=z0+b*(BLOCK/2)+(BLOCK/2-d)/2;
    const col=pal[Math.floor(rnd()*pal.length)];
    const mx=new T.MeshLambertMaterial({color:col,map:winTex(Math.max(1,Math.round(d/7)),Math.max(1,Math.round(h/7)))});
    const mz=new T.MeshLambertMaterial({color:col,map:winTex(Math.max(1,Math.round(w/7)),Math.max(1,Math.round(h/7)))});
    const mr=M(new T.Color(col).multiplyScalar(.7));
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),[mx,mx,mr,mr,mz,mz]);
    m.position.set(bx0+w/2,.4+h/2,bz0+d/2);scene.add(m);
    list.push({x0:bx0,x1:bx0+w,z0:bz0,z1:bz0+d,h:h+.4});
   }
  }
 }
 const cc=[0xe03030,0x3070e0,0xf0c030,0x30b060,0xeeeeee,0x9040d0,0xff8a1f];
 car=addCar(4*CELL+3.5,3*CELL+14,0,0xe03030);
 for(let n=0;n<16;n++){
  const horiz=rnd()<.5,line=Math.floor(rnd()*(N+1)),seg=Math.floor(rnd()*N),side=rnd()<.5?3.5:-3.5;
  const along=seg*CELL+ROAD/2+8+rnd()*(BLOCK-16),col=cc[Math.floor(rnd()*cc.length)];
  if(horiz)addCar(along,line*CELL+side,side>0?Math.PI/2:-Math.PI/2,col);
  else addCar(line*CELL+side,along,side>0?0:Math.PI,col);
 }
 car=null;
 const br=mkBrock();pl.p=br;pl.g=br.g;scene.add(pl.g);
 pl.sh=new T.Mesh(new T.CircleGeometry(.85,16),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3}));
 pl.sh.rotation.x=-Math.PI/2;scene.add(pl.sh);
 pl.x=4*CELL;pl.z=3*CELL;pl.yaw=0;camYaw=0;
 for(const id in MD){
  const s=MD[id].st,b=mkBeacon(0xffd93b);b.position.set(s[0],0,s[1]);scene.add(b);WD.mk.push({id:id,x:s[0],z:s[1],b:b});
 }
 objBeacon=mkBeacon(0x4cff7a);objBeacon.visible=false;scene.add(objBeacon);
 built=true;
}
function mkBeacon(color){
 const g=new T.Group();
 const c=new T.Mesh(new T.CylinderGeometry(2,2,70,16,1,true),new T.MeshBasicMaterial({color:color,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false,fog:false}));
 c.position.y=35;g.add(c);
 const r=new T.Mesh(new T.TorusGeometry(2.8,.28,8,28),new T.MeshBasicMaterial({color:color,fog:false}));
 r.rotation.x=Math.PI/2;r.position.y=.5;g.add(r);g.userData.r=r;
 return g;
}

/* ---------- KOLIZJE ---------- */
function nearBoxes(x,z){
 const i=Math.floor((x-ROAD/2)/CELL),j=Math.floor((z-ROAD/2)/CELL),out=[];
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)if(WD.blocks[a]&&WD.blocks[a][b])for(const q of WD.blocks[a][b])out.push(q);
 return out;
}
function nearSlabs(x,z){
 const i=Math.floor((x-ROAD/2)/CELL),j=Math.floor((z-ROAD/2)/CELL),out=[];
 for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)if(WD.slabs[a]&&WD.slabs[a][b])out.push(WD.slabs[a][b]);
 return out;
}
function pushBox(o,r,bx){
 const cx=cl(o.x,bx.x0,bx.x1),cz=cl(o.z,bx.z0,bx.z1),dx=o.x-cx,dz=o.z-cz,d2=dx*dx+dz*dz;
 if(d2>=r*r)return 0;
 if(d2>1e-8){const d=Math.sqrt(d2),k=(r-d)/d;o.x+=dx*k;o.z+=dz*k;return r-d;}
 const l=o.x-bx.x0,rr2=bx.x1-o.x,t=o.z-bx.z0,b=bx.z1-o.z,m=Math.min(l,rr2,t,b);
 if(m===l)o.x=bx.x0-r;else if(m===rr2)o.x=bx.x1+r;else if(m===t)o.z=bx.z0-r;else o.z=bx.z1+r;
 return r;
}
function pushCirc(o,r,x,z,r2){
 const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz),s=r+r2;
 if(d>=s)return 0;
 if(d<1e-6){o.x+=s;return s;}
 const k=(s-d)/d;o.x+=dx*k;o.z+=dz*k;return s-d;
}
function pushCircle(o,r,skipCar,isCar){
 let moved=0;
 for(const bx of nearBoxes(o.x,o.z))moved+=pushBox(o,r,bx);
 if(isCar)for(const sl of nearSlabs(o.x,o.z))moved+=pushBox(o,r,sl);
 for(const ob of WD.obst)moved+=pushCirc(o,r,ob.x,ob.z,ob.r);
 for(const c of cars)if(c!==skipCar)moved+=pushCirc(o,r,c.x,c.z,2);
 o.x=cl(o.x,-ROAD/2+1.2,SIZE+ROAD/2-1.2);o.z=cl(o.z,-ROAD/2+1.2,SIZE+ROAD/2-1.2);
 return moved;
}
function pushCar(c){
 let tot=0;
 for(const s of[1.15,-1.15]){
  const p={x:c.x+Math.sin(c.yaw)*s,z:c.z+Math.cos(c.yaw)*s},x0=p.x,z0=p.z;
  pushCircle(p,1.25,c,true);
  const dx=p.x-x0,dz=p.z-z0;c.x+=dx;c.z+=dz;tot+=Math.hypot(dx,dz);
 }
 return tot;
}
function inBuilding(x,y,z){
 for(const b of nearBoxes(x,z))if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y<b.h)return true;
 return false;
}
const gyAt=(x,z)=>{
 if(x<0||z<0||x>SIZE||z>SIZE)return 0;
 const mx=((x-ROAD/2)%CELL+CELL)%CELL,mz=((z-ROAD/2)%CELL+CELL)%CELL;
 return(mx<BLOCK&&mz<BLOCK)?.4:0;
};

/* ---------- POSTAĆ I AUTO ---------- */
function pose(dt){
 const k=Math.min(1,pl.sp/6),sw=Math.sin(pl.ph)*.9*k;
 pl.p.legL.rotation.x=sw;pl.p.legR.rotation.x=-sw;
 pl.p.armL.rotation.x=-sw*.8;
 pl.g.position.set(pl.x,pl.y,pl.z);pl.g.rotation.y=pl.yaw;
 pl.sh.position.set(pl.x,.06+pl.y,pl.z);
}
function walk(dt,ix,iz){
 const m=Math.hypot(ix,iz),f0=Math.sin(camYaw),f1=Math.cos(camYaw),r0=-Math.cos(camYaw),r1=Math.sin(camYaw);
 let tx=0,tz=0;
 if(m>.1){tx=(f0*iz+r0*ix)/m;tz=(f1*iz+r1*ix)/m;}
 const tsp=m>.1?8.8*Math.min(1,m):0;
 pl.sp+=(tsp-pl.sp)*Math.min(1,dt*10);
 if(m>.1){
  let d=Math.atan2(tx,tz)-pl.yaw;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;
  pl.yaw+=d*Math.min(1,dt*12);pl.vx=tx;pl.vz=tz;
 }
 pl.x+=pl.vx*pl.sp*dt;pl.z+=pl.vz*pl.sp*dt;
 pushCircle(pl,.55,null,false);
 pl.y+=(gyAt(pl.x,pl.z)-pl.y)*Math.min(1,dt*14);
 pl.ph+=pl.sp*dt*1.15;pose(dt);
}
function driveCar(dt,ix,iz){
 const c=car;let s=c.speed;
 if(iz>.1)s+=(s<0?44:22)*iz*dt;
 else if(iz<-.1)s-=(s>.5?44:16)*(-iz)*dt;
 else{const d=9*dt;if(Math.abs(s)<d)s=0;else s-=Math.sign(s)*d;}
 s=cl(s,-10,32);
 c.yaw-=ix*cl(Math.abs(s)/5,0,1)*(s<0?-1:1)*1.7*dt;
 c.speed=s;
 c.x+=Math.sin(c.yaw)*s*dt;c.z+=Math.cos(c.yaw)*s*dt;
 const pu=pushCar(c);
 if(pu>.04){if(Math.abs(c.speed)>6)snd(110,.18,'sawtooth',.06,-40);c.speed*=.6;}
 syncCar(c);
 pl.x=c.x;pl.z=c.z;pl.y=0;
}
function nearestCar(){
 let b=null,bd=5;
 for(const c of cars){const d=Math.hypot(c.x-pl.x,c.z-pl.z);if(d<bd){bd=d;b=c;}}
 return b;
}
function action(){
 if(inCar){
  const c=car;c.occ=false;c.speed=0;
  const rx=-Math.cos(c.yaw),rz=Math.sin(c.yaw),fx=Math.sin(c.yaw),fz=Math.cos(c.yaw);
  const tries=[[rx*2.7,rz*2.7],[-rx*2.7,-rz*2.7],[-fx*3.8,-fz*3.8],[fx*3.8,fz*3.8]];
  let ok=null;
  for(const t of tries){const p={x:c.x+t[0],z:c.z+t[1]},b={x:p.x,z:p.z};pushCircle(p,.6,c,false);if(Math.hypot(p.x-b.x,p.z-b.z)<.05){ok=p;break;}}
  if(!ok){ok={x:c.x+tries[0][0],z:c.z+tries[0][1]};pushCircle(ok,.6,c,false);}
  pl.x=ok.x;pl.z=ok.z;pl.yaw=c.yaw;pl.sp=0;pl.vx=pl.vz=0;
  pl.g.visible=true;pl.sh.visible=true;inCar=false;car=null;
 }else{
  const c=nearestCar();
  if(!c)return toast('Podejdź do auta, aby wsiąść');
  car=c;c.occ=true;inCar=true;pl.g.visible=false;pl.sh.visible=false;snd(400,.1,'triangle',.05,100);
 }
}

/* ---------- RAKIETY ---------- */
function fire(){
 if(inCar)return toast('Wysiądź, aby strzelać');
 if(rkCd>0)return;
 rkCd=1.1;pl.yaw=camYaw;pl.sp=0;pose(0);
 const f0=Math.sin(camYaw),f1=Math.cos(camYaw),g=new T.Group();
 const cyl=new T.Mesh(new T.CylinderGeometry(.14,.14,.9,8),M(0xdddddd));cyl.rotation.x=Math.PI/2;g.add(cyl);
 const tip=new T.Mesh(new T.ConeGeometry(.16,.4,8),M(0xd63a2a));tip.rotation.x=Math.PI/2;tip.position.z=.6;g.add(tip);
 const fl=new T.Mesh(new T.SphereGeometry(.2,6,6),new T.MeshBasicMaterial({color:0xffc040}));fl.position.z=-.6;g.add(fl);
 g.rotation.y=camYaw;g.position.set(pl.x+f0*1.4,1.9+pl.y,pl.z+f1*1.4);scene.add(g);
 WD.rk.push({m:g,x:g.position.x,y:g.position.y,z:g.position.z,vx:f0*38,vz:f1*38,life:2.6});
 snd(260,.25,'sawtooth',.06,-120);
}
function explode(x,y,z,col,sz){
 const m=new T.Mesh(new T.SphereGeometry(1,12,8),new T.MeshBasicMaterial({color:col||0xff9a2a,transparent:true,opacity:.9}));
 m.position.set(x,y,z);scene.add(m);WD.fx.push({m:m,t:0,sz:sz||10});
 if(!col){
  snd(110,.4,'sawtooth',.08,-60);
  for(let i=WD.balloons.length-1;i>=0;i--){
   const b=WD.balloons[i];
   if(Math.hypot(b.m.position.x-x,b.m.position.y-y,b.m.position.z-z)<4.6){
    explode(b.m.position.x,b.m.position.y,b.m.position.z,b.col,6);
    scene.remove(b.m);WD.balloons.splice(i,1);snd(700,.15,'triangle',.06,300);
   }
  }
 }
}
function rockets(dt){
 for(let i=WD.rk.length-1;i>=0;i--){
  const r=WD.rk[i];r.life-=dt;r.x+=r.vx*dt;r.z+=r.vz*dt;r.m.position.set(r.x,r.y,r.z);
  let hit=r.life<=0;
  if(!hit)for(const b of nearBoxes(r.x,r.z))if(r.x>b.x0&&r.x<b.x1&&r.z>b.z0&&r.z<b.z1&&r.y<b.h){hit=true;break;}
  if(!hit)for(const c of cars)if(Math.hypot(c.x-r.x,c.z-r.z)<1.9){hit=true;break;}
  if(!hit)for(const b of WD.balloons)if(Math.hypot(b.m.position.x-r.x,b.m.position.y-r.y,b.m.position.z-r.z)<1.7){hit=true;break;}
  if(!hit)for(const ob of WD.obst)if(Math.hypot(ob.x-r.x,ob.z-r.z)<ob.r+.3){hit=true;break;}
  if(hit){explode(r.x,r.y,r.z);scene.remove(r.m);WD.rk.splice(i,1);}
 }
}
function fxs(dt){
 for(let i=WD.fx.length-1;i>=0;i--){
  const f=WD.fx[i];f.t+=dt;
  f.m.scale.setScalar(1+f.t*f.sz);f.m.material.opacity=Math.max(0,.9-f.t*2.3);
  if(f.t>.42){scene.remove(f.m);WD.fx.splice(i,1);}
 }
}

/* ---------- MISJE ---------- */
function setObj(x,z){objPos={x:x,z:z};objBeacon.position.set(x,0,z);objBeacon.visible=true;}
function startM(id){
 if(id==='race'&&!inCar){toast('Wyścig wymaga auta. Wsiądź i wróć na start!',2800);cool[id]=true;return;}
 const D=MD[id];am={id:id,stage:0,t:D.time};
 toast(D.ic+' '+D.n+': start!',1800);snd(600,.2,'triangle',.06,300);
 if(id==='pizza')setObj(D.pts[0][0],D.pts[0][1]);
 else if(id==='race'){am.cps=D.cps;setObj(D.cps[0][0],D.cps[0][1]);}
 else{
  objBeacon.visible=false;objPos=null;
  D.pos.forEach((p,k)=>{
   const x=p[0]*CELL+p[2],z=p[1]*CELL+p[3],col=[0xff4a4a,0xffd93b,0x4cd964,0x3b9bff,0xb46bff,0xff7ab8][k%6];
   const m=new T.Mesh(new T.SphereGeometry(.95,12,10),new T.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.35}));
   m.position.set(x,2.4,z);scene.add(m);WD.balloons.push({m:m,ph:k,col:col});
  });
 }
}
function endM(ok){
 const id=am.id,D=MD[id];
 objBeacon.visible=false;objPos=null;
 for(const b of WD.balloons)scene.remove(b.m);WD.balloons.length=0;
 cool[id]=true;am=null;
 if(ok){
  const first=!SV.done[id],amt=first?D.rw:20;
  let msg='✅ MISJA UKOŃCZONA!';
  if(!cheat()&&window.__COIN){window.__COIN.add(amt);msg+=' +'+amt+' 🪙';}
  else if(cheat())msg+=' (kod Quorek: bez nagrody)';
  SV.done[id]=1;save();toast(msg,3200);snd(880,.4,'triangle',.07,400);
 }else{toast('❌ Misja nieudana: czas minął. Wróć na żółty znacznik.',3200);snd(140,.4,'sawtooth',.07,-60);}
}
function tickM(dt){
 if(!am)return;
 am.t-=dt;
 const p=inCar?car:pl,D=MD[am.id];
 if(am.id==='pizza'){
  const o=D.pts[am.stage];setObj(o[0],o[1]);
  if(Math.hypot(p.x-o[0],p.z-o[1])<5){
   if(am.stage===0){am.stage=1;toast('🍕 Pizza odebrana! Jedź do klienta.');snd(700,.15,'triangle',.06,300);}
   else return endM(true);
  }
 }else if(am.id==='race'){
  const o=am.cps[am.stage];setObj(o[0],o[1]);
  if(inCar&&Math.hypot(p.x-o[0],p.z-o[1])<9){
   am.stage++;snd(800,.12,'triangle',.06,200);
   if(am.stage>=am.cps.length)return endM(true);
  }
 }else{
  if(!WD.balloons.length)return endM(true);
 }
 if(am&&am.t<=0)endM(false);
}
function objText(){
 const p=inCar?car:pl,D=MD[am.id],d=objPos?Math.round(Math.hypot(p.x-objPos.x,p.z-objPos.z)):0;
 if(am.id==='pizza')return D.txt[am.stage]+' ('+d+' m)';
 if(am.id==='race')return 'Checkpoint '+(am.stage+1)+'/'+am.cps.length+(inCar?' ('+d+' m)':' • wsiądź do auta!');
 return 'Zestrzel balony: zostało '+WD.balloons.length;
}
function markers(dt){
 const p=inCar?car:pl,t=performance.now()/1000;
 for(const m of WD.mk){
  const d=Math.hypot(p.x-m.x,p.z-m.z);
  m.b.visible=!am&&!cool[m.id];
  m.b.userData.r.scale.setScalar(1+.1*Math.sin(t*4));
  if(cool[m.id]&&d>14)cool[m.id]=false;
  if(!am&&!cool[m.id]&&d<4.5)startM(m.id);
 }
 if(objBeacon.visible)objBeacon.userData.r.scale.setScalar(1+.1*Math.sin(t*5));
}

/* ---------- KAMERA, HUD, MINIMAPA ---------- */
function cameraUpdate(dt){
 const t=inCar?car:pl;
 if(inCar&&dragIdle>1.2&&Math.abs(car.speed)>2){
  let d=car.yaw-camYaw;while(d>Math.PI)d-=6.2832;while(d<-Math.PI)d+=6.2832;camYaw+=d*Math.min(1,dt*2.2);
 }
 const dist=inCar?11:8.2,hh=inCar?4.8:3.5,f0=Math.sin(camYaw),f1=Math.cos(camYaw),ty=inCar?1.2:1.9+pl.y;
 let k=1;
 for(;k>.25;k-=.1){
  if(!inBuilding(t.x-f0*dist*k,Math.max(1.2,hh*k),t.z-f1*dist*k))break;
 }
 cam.position.set(t.x-f0*dist*k,Math.max(1.2,hh*k),t.z-f1*dist*k);
 cam.lookAt(t.x+f0*3,ty,t.z+f1*3);
}
const fmt=s=>{s=Math.max(0,Math.ceil(s));return((s/60)|0)+':'+('0'+s%60).slice(-2);};
function hudUpdate(){
 let s;
 if(am)s=MD[am.id].ic+' '+MD[am.id].n+'\n'+objText()+'  ⏱ '+fmt(am.t);
 else s='Wjedź w żółty znacznik, aby zacząć misję';
 if(s!==hudS){hudS=s;hud.textContent=s;}
 const nc=!inCar&&nearestCar();
 bAct.textContent=inCar?'🚪 WYSIĄDŹ':(nc?'🚗 WSIĄDŹ':'🚪');
 speedo.textContent=inCar?Math.round(Math.abs(car.speed)*3.6)+' km/h':'';
}
function drawMM(){
 const c=mc,px=inCar?car.x:pl.x,pz=inCar?car.z:pl.z,cy=Math.cos(camYaw),sy=Math.sin(camYaw),sc=65/90;
 const Mp=(x,z)=>{const dx=x-px,dz=z-pz;return[65+(-dx*cy+dz*sy)*sc,65-(dx*sy+dz*cy)*sc];};
 c.clearRect(0,0,130,130);c.save();c.beginPath();c.arc(65,65,64,0,7);c.clip();
 c.fillStyle='#3a3a46';c.fillRect(0,0,130,130);
 const i0=Math.floor((px-ROAD/2)/CELL),j0=Math.floor((pz-ROAD/2)/CELL);
 const poly=(x0,x1,z0,z1,col)=>{const a=Mp(x0,z0),b=Mp(x1,z0),d=Mp(x1,z1),e=Mp(x0,z1);c.fillStyle=col;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(d[0],d[1]);c.lineTo(e[0],e[1]);c.closePath();c.fill();};
 for(let i=i0-2;i<=i0+2;i++)for(let j=j0-2;j<=j0+2;j++){
  if(!WD.slabs[i]||!WD.slabs[i][j])continue;
  const s=WD.slabs[i][j];poly(s.x0,s.x1,s.z0,s.z1,(i===3&&j===3)?'#3f7a3f':'#62626e');
  for(const b of WD.blocks[i][j])poly(b.x0,b.x1,b.z0,b.z1,'#a9a9b8');
 }
 const dot=(x,z,col)=>{let q=Mp(x,z),dx=q[0]-65,dy=q[1]-65,d=Math.hypot(dx,dy);if(d>56){dx*=56/d;dy*=56/d;}c.fillStyle=col;c.strokeStyle='#14102b';c.lineWidth=2;c.beginPath();c.arc(65+dx,65+dy,5,0,7);c.fill();c.stroke();};
 if(!am)for(const m of WD.mk)if(!cool[m.id])dot(m.x,m.z,'#ffd93b');
 if(objPos)dot(objPos.x,objPos.z,'#4cff7a');
 for(const b of WD.balloons)dot(b.m.position.x,b.m.position.z,'#ff4a4a');
 const yo=inCar?car.yaw:pl.yaw,a=Mp(px+Math.sin(yo)*10,pz+Math.cos(yo)*10),ang=Math.atan2(a[1]-65,a[0]-65)+Math.PI/2;
 c.save();c.translate(65,65);c.rotate(ang);c.fillStyle='#8aff56';c.strokeStyle='#14102b';c.lineWidth=2;
 c.beginPath();c.moveTo(0,-8);c.lineTo(6,6);c.lineTo(-6,6);c.closePath();c.fill();c.stroke();c.restore();
 c.restore();
}

/* ---------- PĘTLA ---------- */
function update(dt){
 dragIdle+=dt;rkCd=Math.max(0,rkCd-dt);
 const v=inputVec();
 if(inCar)driveCar(dt,v[0],v[1]);else walk(dt,v[0],v[1]);
 rockets(dt);fxs(dt);
 for(const b of WD.balloons){b.ph+=dt;b.m.position.y=2.4+Math.sin(b.ph*2)*.35;b.m.rotation.y+=dt;}
 markers(dt);tickM(dt);cameraUpdate(dt);hudUpdate();drawMM();
}
function frame(now){
 raf=requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000||0);last=now;
 update(dt);R.render(scene,cam);
}
function resize(){
 if(!R)return;
 R.setSize(innerWidth,innerHeight,false);
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
}
addEventListener('resize',()=>{if(ov.style.display!=='none')resize();});
function open(){
 ov.style.display='block';loadT.style.display='flex';loadT.textContent='Ładowanie miasta...';
 window.__DUCK=true;try{initAudio();}catch(e){}
 loadThree(()=>{
  try{
   if(!built){R=new T.WebGLRenderer({canvas:cv,antialias:false});R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));build();}
   resize();loadT.style.display='none';
   last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);
   toast('Wejdź w żółty słup światła, aby zacząć misję',3200);
  }catch(e){loadT.textContent='Błąd 3D: '+(e.message||e)+'. Użyj ✕ WYJDŹ.';}
 },err=>{loadT.textContent=err;});
}
function close(){
 cancelAnimationFrame(raf);ov.style.display='none';window.__DUCK=false;
 ptrs.clear();jx=jy=0;jb.style.display='none';for(const k in kk)kk[k]=0;
}
bExit.onclick=close;
bExit.addEventListener('pointerdown',e=>e.stopPropagation());

/* ---------- PRZYCISK W MENU ---------- */
const mb=el('button','','🌆 MIASTO',null);mb.className='btn blue small tl';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=open;
})();
