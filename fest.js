/* World of Wonders festive extras: a flower toran, fairy lights, twinkling stars and a little spark on tap. */
(function(){
/* the removed day look saved a choice in the browser; clear it */
try{localStorage.removeItem('wow-sky');delete document.documentElement.dataset.sky}catch(e){}
const el=(tag,cls,style)=>{const x=document.createElement(tag);x.className=cls;x.setAttribute('aria-hidden','true');if(style)x.style.cssText=style;return x};
const rnd=(a,b)=>a+Math.random()*(b-a);
const star=(left,top,size)=>el('span','tw',`left:${left}%;top:${top}%;--s:${size}px;--t:${rnd(1.8,3.8).toFixed(1)}s;--d:${(-rnd(0,3.8)).toFixed(1)}s`);
function header(){
  const top=document.querySelector('.wow-top.crest');if(!top)return;
  top.appendChild(el('span','toran'));
  for(let i=0;i<18;i++)top.appendChild(star(i%2?rnd(2,24):rnd(74,96),rnd(30,78),rnd(8,18)));
  [[34,30,20],[66,62,16],[50,22,12]].forEach(s=>top.appendChild(star(...s)));
  const lights=el('span','lights'), C=['#ffd35a','#ff7a9c','#6fe0c2','#fff3c4','#ff9d3a'];
  const n=Math.min(44,Math.max(12,Math.round(innerWidth/34)));
  for(let i=0;i<n;i++){const b=document.createElement('i');b.style.cssText=`--c:${C[i%C.length]};--d:${-(i%3)*.8}s`;lights.appendChild(b)}
  top.appendChild(lights);
}
function sky(){
  const s=el('div','wow-sky');
  for(let i=0;i<32;i++)s.appendChild(star(rnd(0,98),rnd(2,96),rnd(6,15)));
  s.appendChild(el('span','shoot'));
  document.body.appendChild(s);
}
/* a little burst of sparks where a button or game picture is tapped */
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest?.('.btn,.st,.gi,.gc,.pk,.menu button,.jump a')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const b=el('span','burst',`left:${e.clientX}px;top:${e.clientY}px`), C=['#ffd35a','#ff7a9c','#6fe0c2','#ff9d3a'];
  for(let i=0;i<8;i++){const p=document.createElement('i'),a=i*Math.PI/4;p.style.cssText=`--c:${C[i%4]};--x:${Math.cos(a)*rnd(24,40)}px;--y:${Math.sin(a)*rnd(24,40)}px`;b.appendChild(p)}
  document.body.appendChild(b);setTimeout(()=>b.remove(),750);
},{passive:true});
const start=()=>{header();sky()};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();
