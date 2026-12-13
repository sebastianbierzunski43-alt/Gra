(function(){
if(window.__p74)return;window.__p74=1;
const G=window.__GUI;
if(!G){console.warn('Brakuje linijki __GUI w pack71.js');return;}
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt!=null)x.textContent=txt;if(par)par.appendChild(x);return x;};

/* ---------- INSTRUMENTY ---------- */
function tone(AC,o,t,type,f,peak,att,dur){
 const os=AC.createOscillator(),g=AC.createGain();
 os.type=type;os.frequency.value=f;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+att+dur);
 os.connect(g);g.connect(o);os.start(t);os.stop(t+att+dur+.05);
}
function sustain(AC,o,t,parts,peak,att,hold,rel,type){
 const g=AC.createGain();
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.setValueAtTime(peak,t+hold);g.gain.exponentialRampToValueAtTime(.0001,t+hold+rel);
 g.connect(o);
 parts.forEach(h=>{const os=AC.createOscillator(),gg=AC.createGain();os.type=type||'sine';os.frequency.value=h[0];gg.gain.value=h[1];os.connect(gg);gg.connect(g);os.start(t);os.stop(t+hold+rel+.05);});
}
const NAMES=[['Pianino','🎹'],['Organy','⛪'],['Skrzypce','🎻'],['Flet','🎵'],['Bas','🔊'],['Banjo','🤠'],['Ukulele','🌺'],['Dzwonki','🔔'],['Marimba','🥁'],['Syntezator','🎛']];
const X=[
 /* pianino */(AC,o,t,f)=>{tone(AC,o,t,'triangle',f,.34,.004,1.5);tone(AC,o,t,'sine',f*2,.16,.004,1.0);tone(AC,o,t,'sine',f*3,.07,.004,.6);tone(AC,o,t,'sine',f*4.01,.03,.004,.35);},
 /* organy */(AC,o,t,f)=>{sustain(AC,o,t,[[f,.5],[f*2,.25],[f*3,.16],[f*4,.1]],.3,.03,.75,.3);},
 /* skrzypce */(AC,o,t,f)=>{
  const os=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain(),lf=AC.createOscillator(),lg=AC.createGain();
  os.type='sawtooth';os.frequency.value=f;lp.type='lowpass';lp.frequency.value=Math.min(4200,f*6);
  lf.frequency.value=5.5;lg.gain.value=9;lf.connect(lg);lg.connect(os.detune);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22,t+.09);g.gain.setValueAtTime(.22,t+.8);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);
  os.connect(lp);lp.connect(g);g.connect(o);os.start(t);lf.start(t);os.stop(t+1.35);lf.stop(t+1.35);
 },
 /* flet */(AC,o,t,f)=>{sustain(AC,o,t,[[f,1],[f*2,.12],[f*3,.05]],.3,.06,.55,.45);},
 /* bas */(AC,o,t,f)=>{
  const os=AC.createOscillator(),lp=AC.createBiquadFilter(),g=AC.createGain();
  os.type='sawtooth';os.frequency.value=f;lp.type='lowpass';lp.frequency.setValueAtTime(1200,t);lp.frequency.exponentialRampToValueAtTime(260,t+.5);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.4,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.9);
  os.connect(lp);lp.connect(g);g.connect(o);os.start(t);os.stop(t+.95);
 },
 /* banjo */(AC,o,t,f)=>{
  const bp=AC.createBiquadFilter(),g=AC.createGain();bp.type='bandpass';bp.frequency.value=Math.min(3200,f*4);bp.Q.value=1.2;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.45,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.55);
  [['sawtooth',1],['square',1.003]].forEach(a=>{const os=AC.createOscillator();os.type=a[0];os.frequency.value=f*a[1];os.connect(bp);os.start(t);os.stop(t+.6);});
  bp.connect(g);g.connect(o);
 },
 /* ukulele */(AC,o,t,f)=>{
  const lp=AC.createBiquadFilter(),g=AC.createGain();lp.type='lowpass';lp.frequency.value=3000;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.36,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.85);
  [['triangle',f,1],['sine',f*2,.4]].forEach(a=>{const os=AC.createOscillator(),gg=AC.createGain();os.type=a[0];os.frequency.value=a[1];gg.gain.value=a[2];os.connect(gg);gg.connect(lp);os.start(t);os.stop(t+.9);});
  lp.connect(g);g.connect(o);
 },
 /* dzwonki */(AC,o,t,f)=>{[[1,.3,2.4],[2.76,.15,1.6],[5.4,.08,1.0],[8.93,.04,.6]].forEach(p=>tone(AC,o,t,'sine',f*p[0],p[1],.003,p[2]));},
 /* marimba */(AC,o,t,f)=>{tone(AC,o,t,'sine',f,.42,.003,.45);tone(AC,o,t,'sine',f*4,.14,.003,.15);},
 /* syntezator */(AC,o,t,f)=>{
  const lp=AC.createBiquadFilter(),g=AC.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(2400,t+.25);lp.frequency.exponentialRampToValueAtTime(900,t+1.1);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.2,t+.03);g.gain.setValueAtTime(.2,t+.6);g.gain.exponentialRampToValueAtTime(.0001,t+1.15);
  [-7,7].forEach(d=>{const os=AC.createOscillator();os.type='sawtooth';os.frequency.value=f;os.detune.value=d;os.connect(lp);os.start(t);os.stop(t+1.2);});
  lp.connect(g);g.connect(o);
 }
];
window.__GUI_X=function(AC,o,t,m,f,st){try{const fn=X[st-5];if(fn)fn(AC,o,t,f);}catch(e){}};
if(G.STY.length<=5)NAMES.forEach(n=>G.STY.push(n[0]));
const ICONS=['🎸','⚡','🎼','🎶','👾'].concat(NAMES.map(n=>n[1]));
G.lab();

/* ---------- WYBÓR INSTRUMENTU ---------- */
const pk=el('div','position:fixed;inset:0;z-index:470;background:rgba(10,5,30,.95);display:none;flex-direction:column;align-items:center;gap:10px;padding:12px;overflow:auto;color:#fff;font-family:"Arial Black",Impact,sans-serif','',document.body);
pk.addEventListener('touchmove',e=>e.stopPropagation(),{passive:true});
function openPicker(){
 pk.innerHTML='';pk.style.display='flex';
 el('div','font-size:min(5.4vh,22px);color:#ffd93b','🎛 WYBIERZ INSTRUMENT',pk);
 const g=el('div','display:grid;grid-template-columns:repeat(auto-fill,minmax(min(30vh,150px),1fr));gap:8px;width:100%;max-width:820px',null,pk);
 G.STY.forEach((nm,i)=>{
  const sel=G.SV.style===i;
  const d=el('div','',null,g);d.className='card'+(sel?' sel':'');
  d.style.cssText='padding:10px 6px;cursor:pointer;text-align:center;display:flex;flex-direction:column;gap:4px;align-items:center';
  el('div','font-size:min(8vh,34px)',ICONS[i]||'🎵',d);
  el('div','font-size:min(3.8vh,14px)',nm+(sel?' ✔':''),d);
  d.onclick=()=>{G.SV.style=i;G.save();G.lab();try{G.pluck(60);}catch(e){}openPicker();};
 });
 const b=el('button','','OK',pk);b.className='btn green small';b.onclick=()=>{pk.style.display='none';};
}
function hook(){
 const b=[...document.querySelectorAll('button')].find(x=>x.textContent.indexOf('🎛')===0&&!x.dataset.p74&&x.parentElement&&x.parentElement.style.zIndex!=='470');
 if(b){b.dataset.p74='1';b.onclick=openPicker;}
}
hook();setInterval(hook,1500);

/* ---------- NOWE MELODIE ---------- */
const P=(s,k)=>s.split(' ').map(x=>{const a=x.split(':');return[+a[0]+(k||0),+a[1]];});
const NEW=[
{id:'jingle',n:'Jingle Bells (refren)',a:'J. Pierpont, 1857',bpm:128,s:P('64:1 64:1 64:2 64:1 64:1 64:2 64:1 67:1 60:1.5 62:.5 64:4 65:1 65:1 65:1.5 65:.5 65:1 64:1 64:1 64:.5 64:.5 67:1 67:1 65:1 62:1 60:4')},
{id:'wish',n:'We Wish You a Merry Christmas',a:'melodia tradycyjna',bpm:124,s:P('62:1 67:1 67:.5 69:.5 67:.5 66:.5 64:1 64:1 64:1 69:1 69:.5 71:.5 69:.5 67:.5 66:1 62:1 62:1 71:1 71:.5 72:.5 71:.5 69:.5 67:1 64:1 62:.5 62:.5 64:1 69:1 66:1 67:3')},
{id:'silent',n:'Cicha noc',a:'F. Gruber, 1818',bpm:76,s:P('67:1.5 69:.5 67:1 64:3 67:1.5 69:.5 67:1 64:3 74:2 74:1 71:3 72:2 72:1 67:3 69:2 69:1 72:1.5 71:.5 69:1 67:1.5 69:.5 67:1 64:3 69:2 69:1 72:1.5 71:.5 69:1 67:1.5 69:.5 67:1 64:3 74:2 74:1 77:1.5 74:.5 71:1 72:3 76:3 72:1.5 67:.5 64:1 67:1.5 65:.5 62:1 60:3',-12)},
{id:'greens',n:'Greensleeves (uproszczona)',a:'melodia tradycyjna',bpm:96,s:P('69:1 72:2 74:1 76:1.5 77:.5 76:1 74:2 71:1 67:1.5 69:.5 71:1 72:2 69:1 69:1.5 68:.5 69:1 71:2 68:1 64:3 69:1 72:2 74:1 76:1.5 77:.5 76:1 74:2 71:1 67:1.5 69:.5 71:1 72:1.5 71:.5 69:1 68:1.5 66:.5 68:1 69:3',-12)},
{id:'canon',n:'Kanon D-dur (temat)',a:'J. Pachelbel',bpm:84,s:P('66:2 64:2 62:2 61:2 59:2 57:2 59:2 61:2 62:2 61:2 59:2 57:2 55:2 54:2 55:2 52:2')},
{id:'grace',n:'Amazing Grace (początek)',a:'melodia tradycyjna',bpm:84,s:P('62:1 67:2 71:.5 67:.5 71:2 69:1 67:2 64:1 62:3 62:1 67:2 71:.5 67:.5 71:2 69:1 74:3')},
{id:'susanna',n:'Oh! Susanna',a:'S. Foster, 1848',bpm:120,s:P('60:.5 62:.5 64:1 67:1 67:1.5 69:.5 67:1 64:1 60:.5 62:.5 64:1 64:1 62:1 60:1 62:2 60:.5 62:.5 64:1 67:1 67:1.5 69:.5 67:1 64:1 60:.5 62:.5 64:1 64:1 62:1 62:1 60:2')},
{id:'row',n:'Row, Row, Row Your Boat',a:'melodia ludowa',bpm:112,s:P('60:1 60:1 60:.75 62:.25 64:1 64:.75 62:.25 64:.75 65:.25 67:2 72:.5 72:.5 72:.5 67:.5 67:.5 67:.5 64:.5 64:.5 64:.5 60:.5 60:.5 60:.5 67:.75 65:.25 64:.75 62:.25 60:2')},
{id:'london',n:'London Bridge',a:'melodia ludowa',bpm:112,s:P('67:1.5 69:.5 67:1 65:1 64:1 65:1 67:2 62:1 64:1 65:2 64:1 65:1 67:2 67:1.5 69:.5 67:1 65:1 64:1 65:1 67:2 62:2 67:2 64:1 60:3')},
{id:'macd',n:'Old MacDonald',a:'melodia ludowa',bpm:112,s:P('60:1 60:1 60:1 55:1 57:1 57:1 55:2 64:1 64:1 62:1 62:1 60:2')}
].filter(m=>!G.MEL.some(x=>x.id===m.id));
NEW.forEach(m=>G.MEL.push(m));
})();
