(function(){
if(window.__p66)return;window.__p66=1;
const bar=document.querySelector('#ev .bar');
if(!bar)return;
const st=document.createElement('style');
st.textContent='.xcalhide{display:none!important}';
document.head.appendChild(st);
const find=()=>[...document.querySelectorAll('#menu button')].find(b=>/KALENDARZ/.test(b.textContent||''));
function hide(){const b=find();if(b)b.classList.add('xcalhide');}
hide();setInterval(hide,1500);
const b=document.createElement('button');
b.className='btn blue small';
b.style.cssText='font-size:min(3.8vh,13px);padding:.2em .6em;margin-left:8px';
b.textContent='🎁 KALENDARZ';
b.onclick=()=>{
 const m=find();
 if(!m)return alert('Kalendarz jest dostępny w czasie wydarzenia.');
 m.click();
 const ab=document.getElementById('advb');
 if(ab)ab.onclick=()=>{state='select';show('ev');};
};
bar.insertBefore(b,document.getElementById('evfl'));
setInterval(()=>{
 const m=find();
 b.textContent='🎁 KALENDARZ'+(m&&/!/.test(m.textContent||'')?' !':'');
},2000);
})();
