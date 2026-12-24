/* World of Wonders · adapter: gives the Deepavali pages (no dasara-kit.js) the new game shell wow2.js / wow2.css.
   HOW TO USE IT (Yamuna's Thali and Lagori are the examples: build/yamuna-thali.py, build/lagori.py)
   1. In <head>, after family.css: Rozha One font + <link rel="stylesheet" href="wow2.css?v=1">.
   2. Just before the page's own <script>: this file, then <script>window.W2={...}<\/script>, then wow2.js.
      (W2 is as in RECIPE.md; extra: W2.music={sa:146.8,scale:[0,2,4,7,9,12],bpm:84,drum:1}, or music:0 for none.)
   3. Give the canvas class="st"; replace <div class="score"> by <div class="hud"> with 2 or 3 <span><img><b>..</b></span> chips.
      Keep the page's own [data-lang] buttons, #sound, #newgame, #back, #overlay and #t-title: the adapter presses them for you
      (language key sq_lang, sound on/off and the "All games" link keep working, the old top bar is only hidden).
   4. Rewrite the page's start() and finish() screens as one call each:
      DK.startScreen({title,paras:[story lines],how:[[icon,text],..],modes:[['solo','One player'],['duo','Two players']],mode,onMode:fn(v),play:fn})
      DK.endScreen({stars,title,art:'img/..jpg',paras:[..],buttons:[{label:t('again'),on:fn},{label,href}]})
      Keep the words "Play again" as they are: next.js and join.js look for them. In startScreen the first call also makes the how-to sheet.
   5. In update(): if(DK.paused&&DK.paused())return; use a game clock, not setTimeout, so that pause freezes everything.
   6. layout(): the canvas fills the stage, so read its size: DK.fit(canvas) returns {W,H,D} in CSS px and sets the bitmap (D = pixel ratio).
   7. Short tips: DK.toast('text',seconds) shows them in readable DOM text at the bottom. DK.play() = false while any screen is open. */
(function(){
var D=document,H=D.documentElement,DK=window.DK={},L=['en','hi','kn'],q=function(s){return D.querySelector(s)};
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* language: the page's own buttons do the work */
DK.lang=function(){var u=new URLSearchParams(location.search).get('lang'),l=D.readyState==='loading'?(L.indexOf(u)>=0?u:get('sq_lang')):H.lang||get('sq_lang');return L.indexOf(l)>=0?l:'en'};
DK.t=function(o){return o==null?'':typeof o==='string'?o:o[DK.lang()]!=null?o[DK.lang()]:o.en};
DK.setLang=function(l){var b=q('.top [data-lang="'+l+'"]')||q('[data-lang="'+l+'"]');if(b)b.click();else{set('sq_lang',l);H.lang=l}};DK.onLang=function(){};
DK.esc=function(s){return String(s).replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})};
/* pictures: only plain image paths are used on these pages */
DK.art=function(src){return new Promise(function(r){var i=new Image();i.onload=function(){r({img:i,src:i.src,id:src,crop:{sx:0,sy:0,sw:i.naturalWidth,sh:i.naturalHeight}})};i.onerror=function(){r(null)};i.src=src})};
DK.portraitCSS=function(id,src){return{backgroundImage:'url("'+src+'")',backgroundSize:'cover',backgroundPosition:'50% 20%'}};
/* sound: the page's #sound button is the switch */
var bus=null,ctx=null,duck=false,timer=0;
DK.ac=function(){return typeof window.ac==='function'?window.ac():null};
DK.sound=function(){var s=q('#sound');return s?s.getAttribute('aria-pressed')!=='false':true};
function vol(){if(bus)bus.gain.setTargetAtTime(DK.sound()?(duck?.16:.5):0,ctx.currentTime,.2)}
DK.setSound=function(on){var s=q('#sound');if(s&&DK.sound()!==!!on)s.click();set('dk-sound',on?'1':'0');vol()};
DK.duck=function(on){duck=!!on;vol()};
DK.vib=function(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
/* a soft festive bed made in the browser: tanpura, plucked strings that wander, a light dholak */
DK.startMusic=function(){var o=(window.W2||{}).music;if(o===0||timer||!DK.sound())return;ctx=DK.ac();if(!ctx)return;o=o||{};
 var sa=o.sa||146.83,sc=o.scale||[0,2,4,7,9,12,14,16,19],beat=60/(o.bpm||84),n=0,at=ctx.currentTime+.1,p=3,rest=0;bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);vol();
 function pluck(f,t,v,len,ty){var a=ctx.createOscillator(),g=ctx.createGain(),lp=ctx.createBiquadFilter();a.type=ty||'triangle';a.frequency.value=f;lp.type='lowpass';lp.frequency.setValueAtTime(f*7,t);lp.frequency.exponentialRampToValueAtTime(f*1.6,t+len);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);a.connect(lp);lp.connect(g);g.connect(bus);a.start(t);a.stop(t+len+.05)}
 function tap(t,v,f){var a=ctx.createOscillator(),g=ctx.createGain();a.frequency.setValueAtTime(f*1.7,t);a.frequency.exponentialRampToValueAtTime(f,t+.06);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);a.connect(g);g.connect(bus);a.start(t);a.stop(t+.2)}
 var dh=[1,0,.5,.35,0,.6,.8,.3];
 timer=setInterval(function(){if(ctx.state!=='running')return;if(at<ctx.currentTime)at=ctx.currentTime+.05;while(at<ctx.currentTime+.35){var s=n%8,h=beat/2;
  if(n%4===0)pluck(sa*[.5,.75,1,.5][(n/4)%4],at,.07,2.6,'sawtooth');
  if(o.drum&&dh[s])tap(at,.13*dh[s],s%4===0?82:s===6?96:185);
  if(rest>0)rest--;else if(Math.random()<(s%2?.45:.85)){p=Math.max(0,Math.min(sc.length-1,p+[-2,-1,-1,1,1,2][Math.random()*6|0]));pluck(sa*2*Math.pow(2,sc[p]/12),at,.06,.9);if(Math.random()<.13)rest=5+(Math.random()*6|0)}
  n++;at+=h}},120)};
/* overlay state */
function ov(){return q('#overlay')}
DK.isOpen=function(){var o=ov();return!!(o&&o.firstChild)};DK.play=function(){return!DK.isOpen()};
DK.startScreen=function(o){DK.card({title:o.title,art:o.art,paras:o.paras,how:o.how,opts:o.modes&&{items:o.modes,value:o.mode,on:o.onMode},buttons:[{label:'',on:o.play}]})};
DK.endScreen=function(o){DK.card({stars:o.stars||0,title:o.title,art:o.art,paras:o.paras,buttons:o.buttons})};
/* canvas = the whole stage */
DK.fit=function(cv,max){var r=cv.parentElement,W=Math.max(1,r.clientWidth),Hh=Math.max(1,r.clientHeight),d=Math.min(max||2,window.devicePixelRatio||1);if(W>700)d=Math.min(d,1.5);var w=Math.round(W*d),h=Math.round(Hh*d);if(cv.width!==w)cv.width=w;if(cv.height!==h)cv.height=h;cv.getContext('2d').setTransform(d,0,0,d,0,0);return{W:W,H:Hh,D:d}};
/* tips */
var tt=0;DK.toast=function(s,sec){var e=q('.toast2');if(!e)return;clearTimeout(tt);if(!s){e.classList.remove('on');return}e.textContent=s;e.classList.add('on');tt=setTimeout(function(){e.classList.remove('on')},(sec||2)*1000)};
/* what dasara.css gives the other pages */
var c=D.createElement('style');c.textContent='.w2 body{color:#fdf3dc;color-scheme:dark}.w2 canvas.st{display:block;touch-action:none;user-select:none;-webkit-user-select:none}.w2 .toast2{padding:12px 18px;border-radius:20px;color:#fff;opacity:0;pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.2,1.3,.4,1)}.w2 .toast2.on{opacity:1}'+
 '.w2 .hud span.me{box-shadow:inset 0 0 0 2.5px #ffcf5c,0 0 18px #ffb84a88}.w2 .nx-box{width:100%;margin:0}.w2 .nx-box a{flex:1;justify-content:center;min-height:50px;border-radius:16px;font:700 17px/1.2 var(--w2-body);padding:6px 14px}.w2 .nx-box .nx-g{background:#ffffff17;box-shadow:inset 0 0 0 1.5px #ffffff2e;color:#fff}'+
 '.w2 .w2-poster h2{padding-bottom:.34em;margin-bottom:-.2em}.w2 .by{text-align:center;color:#c7bce6;font-size:14px}.w2 .by a{color:#ffd35a}';D.head.appendChild(c);
D.addEventListener('visibilitychange',function(){if(!ctx)return;if(D.hidden)ctx.suspend();else ctx.resume()});
D.addEventListener('DOMContentLoaded',function(){if(get('dk-sound')==='0'&&DK.sound()){var s=q('#sound');if(s)s.click()}var st=q('.stage');if(st&&!q('.toast2')){var e=D.createElement('div');e.className='toast2';e.setAttribute('role','status');st.appendChild(e)}});
D.addEventListener('click',function(e){if(e.target&&e.target.id==='sound'){set('dk-sound',DK.sound()?'1':'0');vol()}});
})();
