(function(){
if(window.__p94)return;window.__p94=1;
const R=Math.random;
const prog=n=>Math.min(1,Math.max(0,(n-1)/14));
function nerf(e){
 const p=prog(G.wave),boss=!!e.tb;
 const f=boss?(.7+.3*p):(.4+.6*p);
 e.max=Math.max(200,Math.round(e.max*f));e.hp=Math.max(200,Math.round(e.hp*f));
 e.dm=(e.dm||1)*(boss?(.6+.4*p):(.35+.65*p));
 e.slow94=boss?(.85+.15*p):(.62+.38*p);
 e.miss94=boss?.15*(1-p):.5*(1-p);
 e.err94=(boss?.18:.5)*(1-p)+.03;
 e.atkCd=Math.max(e.atkCd||0,boss?.8:1.6-p);
}
function trim(){
 if(!G.sq||!G.sq.length)return;
 const n=G.wave,p=prog(n);
 let cap;
 if(n%5===0)cap=n<=5?2:n<=10?3:4;
 else cap=n<=2?2:n<=4?3:n<=7?4:n<=10?5:99;
 if(G.sq.length>cap)G.sq.length=cap;
 G.sq.forEach((s,i)=>{s.t=.8+i*(1.2-.7*p);});
}
const _u=update;
update=function(dt){
 if(G&&G.tw&&!G.tdone){
  if(G.w94!==G.wave){G.w94=G.wave;trim();}
  for(const e of G.ents)if(e.tw&&!e.w94){e.w94=1;nerf(e);}
 }
 return _u.apply(this,arguments);
};
const _st=step;
step=function(e,mx,my,dt){
 if(e&&e.slow94&&G&&G.tw&&e.tw){mx*=e.slow94;my*=e.slow94;}
 return _st.call(this,e,mx,my,dt);
};
const _ta=tryAttack;
tryAttack=function(e,ang,rg){
 if(e&&e.err94!==undefined&&G&&G.tw&&e.tw){
  if(R()<e.miss94){e.atkCd=Math.max(e.atkCd||0,.3+R()*.7);return false;}
  ang+=(R()*2-1)*e.err94;
 }
 return _ta.call(this,e,ang,rg);
};
const _ts=trySuper;
trySuper=function(e,ang,rg){
 if(e&&e.tw&&G&&G.tw&&!e.tb&&G.wave<4)return false;
 return _ts.call(this,e,ang,rg);
};
})()ę
