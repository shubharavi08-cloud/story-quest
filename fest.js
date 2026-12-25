/* World of Wonders festive looks. Day from 6 am to 6 pm on the visitor's clock, evening after; the button remembers a choice. */
(function(){
const root=document.documentElement, KEY='wow-sky';
const auto=()=>{const h=new Date().getHours();return h>=6&&h<18?'day':'evening'};
let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
root.dataset.sky=saved==='day'||saved==='evening'?saved:auto();
const el=(tag,cls,style)=>{const x=document.createElement(tag);x.className=cls;x.setAttribute('aria-hidden','true');if(style)x.style.cssText=style;return x};
const rnd=(a,b)=>a+Math.random()*(b-a);
const star=(left,top,size)=>el('span','tw',`left:${left}%;top:${top}%;--s:${size}px;--t:${rnd(1.8,3.8).toFixed(1)}s;--d:${(-rnd(0,3.8)).toFixed(1)}s`);
function header(){
  const top=document.querySelector('.wow-top.crest');if(!top)return;
  top.appendChild(el('span','toran'));
  for(let i=0;i<18;i++)top.appendChild(star(i%2?rnd(2,24):rnd(74,96),rnd(30,80),rnd(8,18)));
  [[34,30,20],[66,62,16],[50,22,12]].forEach(s=>top.appendChild(star(...s)));
  const lights=el('span','lights'), C=['#ffd35a','#ff7a9c','#6fe0c2','#fff3c4','#ff9d3a'];
  const n=Math.min(44,Math.max(12,Math.round(innerWidth/34)));
  for(let i=0;i<n;i++){const b=document.createElement('i');b.style.cssText=`--c:${C[i%C.length]};--d:${-(i%3)*.8}s`;lights.appendChild(b)}
  top.appendChild(lights);
}
function sky(){
  document.querySelector('.wow-sky')?.remove();
  const s=el('div','wow-sky'), day=root.dataset.sky==='day';
  for(let i=0;i<(day?16:46);i++)s.appendChild(star(rnd(0,98),rnd(2,96),rnd(6,day?13:15)));
  if(day)for(let i=0;i<14;i++)s.appendChild(el('span','petal',`left:${rnd(0,96)}%;--t:${rnd(11,20).toFixed(1)}s;--d:${(-rnd(0,20)).toFixed(1)}s`));
  else s.appendChild(el('span','shoot'));
  document.body.appendChild(s);
}
function button(){
  const b=document.createElement('button');b.type='button';b.className='music sky-btn';
  const label=()=>{const day=root.dataset.sky==='day';b.innerHTML=day?'🌙 <span class="t">Evening</span>':'☀️ <span class="t">Day</span>';b.setAttribute('aria-label',day?'Switch to the evening look':'Switch to the day look')};
  b.onclick=()=>{root.dataset.sky=root.dataset.sky==='day'?'evening':'day';try{localStorage.setItem(KEY,root.dataset.sky)}catch(e){}label();sky()};
  label();
  const bar=document.querySelector('.wrap .bar');
  if(bar)bar.appendChild(b);
  else{const wrap=document.querySelector('.wrap');if(!wrap)return;const row=document.createElement('div');row.className='sky-row';row.appendChild(b);wrap.prepend(row)}
}
/* a little burst of sparks where a button or game picture is tapped */
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest?.('.btn,.st,.gi,.gc,.jump button,.jump a,.sky-btn')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const b=el('span','burst',`left:${e.clientX}px;top:${e.clientY}px`), C=['#ffd35a','#ff7a9c','#6fe0c2','#ff9d3a'];
  for(let i=0;i<8;i++){const p=document.createElement('i'),a=i*Math.PI/4;p.style.cssText=`--c:${C[i%4]};--x:${Math.cos(a)*rnd(24,40)}px;--y:${Math.sin(a)*rnd(24,40)}px`;b.appendChild(p)}
  document.body.appendChild(b);setTimeout(()=>b.remove(),750);
},{passive:true});
const start=()=>{header();sky();button()};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
