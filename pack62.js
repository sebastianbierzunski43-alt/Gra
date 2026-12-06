(function(){
if(window.__p62)return;window.__p62=1;
const CW=820,CH=850;
const jget=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d;}catch(e){return d;}};
const RAR={colt:0,shelly:0,poco:1,bull:1,pam:1,nita:1,primo:1,brock:2,rico:2,dynamike:2,darryl:2,carl:2,piper:3,stu:3,frank:3,kostka:4,leon:5,crow:5,spike:5};
const RN=[['ZWYKŁA','#8a95a8','#586274'],['RZADKA','#4cd964','#22873a'],['SUPER RZADKA','#2aa8ff','#1a5fc0'],['EPICKA','#b46bff','#7326c8'],['MITYCZNA','#ff5a5a','#a81c1c'],['LEGENDARNA','#ffd93b','#c98a1a']];
const SH={
 colt:['Szybkie strzały','Salwa pocisków'],shelly:['Strzał z dubeltówki','Super nabój'],bull:['Potężna strzelba','Szarża'],
 brock:['Rakieta','Deszcz rakiet'],poco:['Fala dźwięku','Impuls leczący'],leon:['Rzucane ostrza','Niewidzialność'],
 crow:['Zatrute sztylety','Wachlarz sztyletów'],spike:['Kolce kaktusa','Kaktusowe pole'],dynamike:['Dynamit','Wielka bomba'],
 piper:['Strzał snajperski','Bomby'],pam:['Odłamki złomu','Stacja lecząca'],primo:['Ciosy pięściami','Skok'],
 rico:['Odbijające pociski','Salwa odbić'],kostka:['Kilof','Mur z klocków'],nita:['Fala uderzeniowa','Niedźwiedź'],
 stu:['Podwójny strzał','Dash'],darryl:['Dubeltówka','Rolka beczki'],carl:['Kilof bumerang','Wir'],frank:['Młot','Ogłuszenie']
};
const short=(b,i)=>{
 if(SH[b.id])return SH[b.id][i];
 const t=String(i?b.sup:b.atk).split(/[.,:]/)[0].trim();
 return t.length>26?t.slice(0,25)+'…':t;
};
const lvOf=id=>{const s=jget('brawlArenaSave2',{});return (s.lv&&s.lv[id])||1;};

/* ---------- RYSOWANIE ---------- */
const F=sz=>'900 '+sz+'px "Arial Black",Impact,sans-serif';
function fit(c,s,maxW,sz,min){c.font=F(sz);while(sz>(min||12)&&c.measureText(s).width>maxW){sz-=2;c.font=F(sz);}return sz;}
function txf(c,s,x,y,sz,col,al,maxW){tx(c,s,x,y,fit(c,s,maxW||9999,sz),col,al);}
function wrap(c,s,w,sz){
 c.font=F(sz);const out=[];let l='';
 for(const wd of String(s).split(' ')){const t=l?l+' '+wd:wd;if(c.measureText(t).width>w&&l){out.push(l);l=wd;}else l=t;}
 if(l)out.push(l);return out;
}
function skull(c,x,y,s,a,fill,eye){
 c.save();c.translate(x,y);c.rotate(a);
 c.fillStyle=fill;c.beginPath();c.ellipse(0,-s*.1,s*.9,s*.8,0,0,7);c.fill();c.fillRect(-s*.55,s*.4,s*1.1,s*.55);
 c.fillStyle=eye;for(const q of[-1,1]){c.beginPath();c.ellipse(q*s*.38,-s*.05,s*.26,s*.3,0,0,7);c.fill();}
 c.beginPath();c.moveTo(0,s*.2);c.lineTo(-s*.1,s*.42);c.lineTo(s*.1,s*.42);c.closePath();c.fill();c.restore();
}
function burst(c,x,y,R,col){
 c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();
 for(let i=0;i<16;i++){const a=-Math.PI/2+i*Math.PI/8,r=i%2?R*.45:R;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
 c.closePath();c.fill();c.restore();
}
function drawStar(c,x,y,R,n){
 c.save();c.translate(x,y);c.lineJoin='round';
 c.beginPath();
 for(let i=0;i<16;i++){const a=-Math.PI/2+i*Math.PI/8,r=i%2?R*.8:R;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}
 c.closePath();
 const g=c.createLinearGradient(0,-R,0,R);g.addColorStop(0,'#fff6a8');g.addColorStop(1,'#ff9f1a');
 c.fillStyle=g;c.fill();c.strokeStyle='#14102b';c.lineWidth=9;c.stroke();
 c.restore();
 tx(c,String(n),x,y+4,76,'#fff');
}
function ability(c,x,y,w,h,label,title,col,icon){
 const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#2a2470');g.addColorStop(1,'#16143f');
 c.fillStyle=g;rr(c,x,y,w,h,16);c.fill();c.lineWidth=4;c.strokeStyle='#0b0a2a';c.stroke();
 c.fillStyle=icon==='atk'?'#ff3b3b':'#9b4dff';rr(c,x+9,y+8,h-16,h-16,12);c.fill();c.strokeStyle='#14102b';c.lineWidth=4;c.stroke();
 if(icon==='atk'){burst(c,x+9+(h-16)/2,y+h/2,24,'#fff');}
 else skull(c,x+9+(h-16)/2,y+h/2+2,20,0,'#fff','#9b4dff');
 const tx0=x+h+2,mw=w-h-14;
 txf(c,label,tx0,y+25,24,col,'left',mw);
 txf(c,title,tx0,y+h-24,30,'#fff','left',mw);
}
function card(c,b){
 const id=b.id,ri=RAR[id]||0,rn=RN[ri];
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,CW,CH);
 c.lineJoin='round';
 /* tło */
 c.save();rr(c,12,12,CW-24,CH-24,44);c.clip();
 let g=c.createLinearGradient(0,0,0,CH);g.addColorStop(0,'#1e63ff');g.addColorStop(.6,'#2a7bff');g.addColorStop(1,'#1a2f9a');
 c.fillStyle=g;c.fillRect(0,0,CW,CH);
 for(let r=0;r<6;r++)for(let q=0;q<5;q++)skull(c,40+q*190+(r%2?95:0),50+r*150,34,(r+q)%2?.15:-.15,'rgba(110,160,255,.16)','rgba(10,50,170,.3)');
 c.save();c.translate(410,390);
 for(let i=0;i<14;i++){c.rotate(Math.PI*2/14);c.fillStyle=i%2?'rgba(150,240,255,.26)':'rgba(150,240,255,.08)';c.beginPath();c.moveTo(0,0);c.lineTo(-70,-560);c.lineTo(70,-560);c.closePath();c.fill();}
 c.restore();
 g=c.createRadialGradient(410,390,10,410,390,330);g.addColorStop(0,'rgba(130,245,255,.6)');g.addColorStop(1,'rgba(130,245,255,0)');
 c.fillStyle=g;c.fillRect(0,0,CW,CH);
 c.fillStyle='rgba(8,20,110,.55)';c.fillRect(0,570,CW,CH-570);
 c.restore();
 c.lineWidth=14;c.strokeStyle='#0a1566';rr(c,12,12,CW-24,CH-24,44);c.stroke();
 c.lineWidth=5;c.strokeStyle='#5fc8ff';rr(c,22,22,CW-44,CH-44,36);c.stroke();
 /* postać */
 c.fillStyle='rgba(8,20,100,.45)';c.beginPath();c.ellipse(410,505,150,30,0,0,7);c.fill();
 const s=118/b.r;
 try{drawBrawler(c,410,395,b,.38,{s:s});}catch(e){}
 /* wstęga z imieniem */
 c.beginPath();c.moveTo(105,640);c.lineTo(165,548);c.lineTo(710,540);c.lineTo(650,640);c.closePath();
 g=c.createLinearGradient(0,540,0,640);g.addColorStop(0,'#2f94ff');g.addColorStop(1,'#1a5fd8');
 c.fillStyle=g;c.fill();c.strokeStyle='#0a1566';c.lineWidth=8;c.stroke();
 c.strokeStyle='#8fe0ff';c.lineWidth=4;c.beginPath();c.moveTo(172,556);c.lineTo(704,549);c.stroke();
 txf(c,b.name,410,585,90,'#fff','center',470);
 txf(c,b.role,410,636,38,'#fff','center',320);
 /* rzadkość */
 c.save();c.translate(0,0);
 c.beginPath();c.moveTo(36,42);c.lineTo(360,22);c.lineTo(318,136);c.lineTo(36,152);c.closePath();
 g=c.createLinearGradient(0,22,0,152);g.addColorStop(0,rn[1]);g.addColorStop(1,rn[2]);
 c.fillStyle=g;c.fill();c.strokeStyle='#0a1566';c.lineWidth=8;c.stroke();
 c.restore();
 c.save();c.translate(190,0);c.rotate(-.07);
 txf(c,'RZADKOŚĆ:',0,64,28,'#fff','center',250);
 txf(c,rn[0],0,108,50,'#fff','center',260);
 c.restore();
 /* poziom */
 drawStar(c,740,96,66,lvOf(id));
 /* zdolności */
 ability(c,56,668,332,86,'ATAK',short(b,0),'#ff5a6a','atk');
 ability(c,402,668,362,86,'Zdolność specjalna',short(b,1),'#c58bff','sup');
 /* opis */
 c.fillStyle='rgba(10,10,50,.9)';rr(c,56,768,708,64,16);c.fill();c.lineWidth=4;c.strokeStyle='#0b0a2a';c.stroke();
 const txt=b.name[0]+b.name.slice(1).toLowerCase()+' to '+String(b.role).toLowerCase()+'. '+b.atk;
 let sz=28,ln=wrap(c,txt,670,sz);
 while(ln.length>2&&sz>18){sz-=2;ln=wrap(c,txt,670,sz);}
 const lh=sz+4,y0=800-(ln.length-1)*lh/2;
 ln.slice(0,3).forEach((l,i)=>tx(c,l,410,y0+i*lh,sz,'#fff'));
}

/* ---------- EKRAN ---------- */
const sc=document.createElement('div');sc.id='kcards';sc.className='screen glow';
sc.style.justifyContent='flex-start';
sc.innerHTML='<div class="bar"><button class="btn red small" id="kback">◀</button><div class="h2 ol">🃏 KARTY POSTACI</div></div>'+
'<div style="display:flex;gap:10px;width:100%;max-width:1000px;flex:1;min-height:0;align-items:stretch">'+
'<div style="flex:1;min-width:0;display:flex;align-items:center;justify-content:center"><canvas id="kpv" width="'+CW+'" height="'+CH+'" style="height:100%;max-height:80vh;width:auto;max-width:100%;aspect-ratio:'+CW+'/'+CH+'"></canvas></div>'+
'<div style="width:min(40vw,330px);display:flex;flex-direction:column;gap:8px;min-height:0"><div id="kgrid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;overflow:auto;flex:1;min-height:0"></div><button class="btn green small" id="ksave">📥 ZAPISZ KARTĘ (PNG)</button></div></div>';
document.body.appendChild(sc);
sc.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
const q=id=>document.getElementById(id);
let cur=0;
function grid(){
 const g=q('kgrid');g.innerHTML='';
 BR.forEach((b,i)=>{
  const d=document.createElement('div');d.className='card'+(i===cur?' sel':'');
  d.innerHTML='<canvas width="96" height="96"></canvas><div></div>';
  d.children[1].textContent=b.name;
  try{drawBrawler(d.querySelector('canvas').getContext('2d'),48,54,b,.4,{s:1.55});}catch(e){}
  d.onclick=()=>{cur=i;grid();draw();};g.appendChild(d);
 });
}
function draw(){try{card(q('kpv').getContext('2d'),BR[cur]);}catch(e){}}
q('kback').onclick=()=>{state='menu';show('menu');};

/* ---------- ZAPIS ---------- */
const ov=document.createElement('div');
ov.style.cssText='position:fixed;inset:0;z-index:310;background:rgba(10,5,30,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:10px;color:#fff;font-family:"Arial Black",Impact,sans-serif;text-align:center';
document.body.appendChild(ov);
q('ksave').onclick=()=>{
 const b=BR[cur];
 q('kpv').toBlob(blob=>{
  if(!blob)return alert('Nie udało się zapisać obrazu');
  const u=URL.createObjectURL(blob);
  ov.innerHTML='';ov.style.display='flex';
  const im=document.createElement('img');im.src=u;im.style.cssText='max-height:68vh;max-width:90vw;border-radius:14px;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto';
  const t=document.createElement('div');t.style.cssText='font:700 14px Arial,sans-serif';t.textContent='iPhone: przytrzymaj obraz i wybierz „Dodaj do Zdjęć”. Komputer: kliknij POBIERZ.';
  const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
  const a=document.createElement('a');a.href=u;a.download='karta-'+b.id+'.png';a.className='btn green small';a.textContent='POBIERZ';a.style.textDecoration='none';
  const x=document.createElement('button');x.className='btn red small';x.textContent='ZAMKNIJ';x.onclick=()=>{ov.style.display='none';URL.revokeObjectURL(u);};
  row.appendChild(a);row.appendChild(x);ov.appendChild(im);ov.appendChild(t);ov.appendChild(row);
 },'image/png');
};

/* ---------- PRZYCISK W MENU ---------- */
const mb=document.createElement('button');
mb.className='btn blue small tl';mb.textContent='🃏 KARTY';
const ref=[...document.querySelectorAll('#menu .btn')].find(x=>/ALEJA|ULEPSZENIA|SKINY|KARNET|PROFIL|TRYBY|SKRZYNKI|RANKING|QUOREK/.test(x.textContent));
(ref?ref.parentElement:document.getElementById('menu')).appendChild(mb);
mb.onclick=()=>{cur=Math.max(0,Math.min(BR.length-1,sel|0));grid();draw();state='select';show('kcards');draw();};
})();
