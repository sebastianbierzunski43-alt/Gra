(function(){
if(window.__kbfix)return;window.__kbfix=1;
const ED=t=>{
 if(!t||t.nodeType!==1)return false;
 const n=t.tagName;
 if(n==='TEXTAREA'||t.isContentEditable)return true;
 if(n!=='INPUT')return false;
 return !/^(button|checkbox|radio|range|submit|reset|file|image|color)$/i.test(t.type||'text');
};
const KEYS={keydown:1,keyup:1,keypress:1};
const PTR={pointerdown:1,pointerup:1,mousedown:1,mouseup:1,touchstart:1,touchend:1,click:1,contextmenu:1};
const GL=t=>t===window||t===document||t===document.documentElement||(!!document.body&&t===document.body);
const add=EventTarget.prototype.addEventListener,rem=EventTarget.prototype.removeEventListener;
const wm=new WeakMap();
function wrap(fn,type){
 let m=wm.get(fn);if(!m){m={};wm.set(fn,m);}
 return m[type]||(m[type]=function(e){
  if(e&&ED(e.target)){
   if(KEYS[type])return;
   try{e.preventDefault=function(){};}catch(x){}
   try{return fn.call(this,e);}finally{try{delete e.preventDefault;}catch(x){}}
  }
  return fn.call(this,e);
 });
}
EventTarget.prototype.addEventListener=function(type,fn,opt){
 if(typeof fn==='function'&&(KEYS[type]||PTR[type])&&GL(this))fn=wrap(fn,type);
 return add.call(this,type,fn,opt);
};
EventTarget.prototype.removeEventListener=function(type,fn,opt){
 if(typeof fn==='function'&&(KEYS[type]||PTR[type])&&GL(this)){const m=wm.get(fn);if(m&&m[type])fn=m[type];}
 return rem.call(this,type,fn,opt);
};
const focusIt=e=>{
 const t=e.target;
 if(ED(t)&&document.activeElement!==t){try{t.focus();}catch(x){}}
};
add.call(document,'click',focusIt,true);
add.call(document,'touchend',focusIt,true);
const s=document.createElement('style');
s.textContent='input,textarea{-webkit-user-select:text!important;user-select:text!important;-webkit-touch-callout:default!important;touch-action:manipulation}';
(document.head||document.documentElement).appendChild(s);
})();
