/* World of Wonders · game shell v2 (needs dasara-kit.js before it).
   Gives every kit game the same modern frame: full-screen stage, one bar (back, score, pause),
   a poster start screen with Play always in view, story and how-to one tap away, and a result sheet.
   Games keep calling DK.card(...) as before. Optional per game: window.W2={hook:{en,hi,kn}, poster:'img', focus:'50% 20%', icons:['img',..], tall:1, ar:'9/15'} */
(function(){
var C=window.W2||{},T=DK.t,H=document.documentElement;H.classList.add('w2');if(C.tall)H.dataset.tall=1;if(C.ar)H.style.setProperty('--w2-ar',C.ar);
var S={play:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 4.2v15.6c0 .9 1 1.5 1.8 1l12.4-7.8c.7-.5.7-1.5 0-2L8.8 3.2C8 2.7 7 3.3 7 4.2z"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" d="M14.500 5l-7 7 7 7"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M7 5h3.400v14H7zM13.600 5H17v14h-3.400z"/></svg>',
 x:'<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/></svg>'};
var U={play:{en:'Play',hi:'खेलो',kn:'ಆಡಿ',ta:'விளையாடு',te:'ఆడండి'},how:{en:'How to play',hi:'कैसे खेलें',kn:'ಆಡುವುದು ಹೇಗೆ',ta:'எப்படி விளையாடுவது',te:'ఎలా ఆడాలి'},
 story:{en:'The story',hi:'कहानी',kn:'ಕಥೆ',ta:'கதை',te:'కథ'},pause:{en:'Paused',hi:'रुका हुआ',kn:'ನಿಲ್ಲಿಸಲಾಗಿದೆ',ta:'இடைநிறுத்தம்',te:'ఆపబడింది'},go:{en:'Keep playing',hi:'खेलते रहो',kn:'ಆಟ ಮುಂದುವರಿಸಿ',ta:'தொடர்ந்து விளையாடு',te:'ఆట కొనసాగించండి'},
 again:{en:'Start again',hi:'फिर से शुरू',kn:'ಮೊದಲಿನಿಂದ ಶುರು',ta:'மீண்டும் தொடங்கு',te:'మళ్ళీ మొదలు'},sound:{en:'Music and sound',hi:'संगीत और आवाज़',kn:'ಸಂಗೀತ ಮತ್ತು ಶಬ್ದ',ta:'இசையும் ஒலியும்',te:'సంగీతం, శబ్దం'},lang:{en:'Language',hi:'भाषा',kn:'ಭಾಷೆ',ta:'மொழி',te:'భాష'},
 leave:{en:'All games',hi:'सभी खेल',kn:'ಎಲ್ಲ ಆಟಗಳು',ta:'எல்லா விளையாட்டுகளும்',te:'అన్ని ఆటలు'},ok:{en:'Got it',hi:'ठीक है',kn:'ಸರಿ',ta:'சரி',te:'సరే'}};
var NM={en:'English',hi:'हिंदी',kn:'ಕನ್ನಡ',ta:'தமிழ்',te:'తెలుగు'},last=null,paused=false,stripped=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u{20E3}]/gu;
function $(s,r){return(r||document).querySelector(s)}function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}
function clean(s){return String(s==null?'':s).replace(stripped,'').replace(/\s+/g,' ').trim()}
function langs(){var a=[].map.call(document.querySelectorAll('[data-lang]'),function(b){return b.dataset.lang}).filter(function(v,i,l){return l.indexOf(v)===i});return a.length?a:['en','hi','kn']}
function ovl(){var o=$('#overlay');if(!o){o=document.createElement('div');o.id='overlay';document.body.appendChild(o)}return o}
function lock(on){document.body.classList.toggle('w2-lock',!!on)}
function paint(node,id){if(!node||!id)return;if(/\.(jpe?g|png|webp)$/.test(id)){node.style.backgroundImage='url("'+id+'")';return}DK.art(id).then(function(a){if(a)node.style.backgroundImage='url("'+a.src+'")'})}
var SH={en:'EN',hi:'हिं',kn:'ಕ',ta:'த',te:'తె'};
function seg(){var L=langs(),sm=L.length>3&&innerWidth<700;return '<div class="w2-seg'+(sm?' sm':'')+'" role="group" aria-label="'+T(U.lang)+'">'+L.map(function(l){return '<button type="button" aria-label="'+NM[l]+'" data-w2l="'+l+'" aria-pressed="'+(l===DK.lang())+'">'+(sm?SH[l]:NM[l])+'</button>'}).join('')+'</div>'}
function wireSeg(r,after){r.querySelectorAll('[data-w2l]').forEach(function(b){b.onclick=function(){DK.setLang(b.dataset.w2l);after&&after()}})}
/* a sheet over whatever is showing */
function sheet(html,cls){var d=el('<div class="w2-dim" role="dialog" aria-modal="true"><div class="w2-sheet '+(cls||'')+'">'+html+'</div></div>');document.body.appendChild(d);return d}
function howSheet(c,done){var ic=C.icons||[];var d=sheet('<button type="button" class="w2-ic x" aria-label="Close">'+S.x+'</button><h3>'+T(U.how)+'</h3>'+(c.how?'<ol>'+c.how.map(function(h,i){return '<li><i>'+(ic[i]?'<img src="'+ic[i]+'" alt="">':(i+1))+'</i><span>'+clean(h[1]).replace(/\s([.,!])/g,'$1')+'</span></li>'}).join('')+'</ol>':'')+'<button type="button" class="w2-play ok">'+T(U.ok)+'</button>');
 function close(){d.remove();done&&done()}$('.x',d).onclick=close;$('.ok',d).onclick=close;d.onclick=function(e){if(e.target===d)close()};if(c.demoCanvas)$('h3',d).after(c.demoCanvas())}
function storySheet(c){var d=sheet('<button type="button" class="w2-ic x" aria-label="Close">'+S.x+'</button><h3>'+DK.esc(clean(c.title))+'</h3>'+(c.paras||[]).map(function(p){return '<p>'+p+'</p>'}).join('')+'<button type="button" class="w2-play ok">'+T(U.ok)+'</button>');
 function close(){d.remove()}$('.x',d).onclick=close;$('.ok',d).onclick=close;d.onclick=function(e){if(e.target===d)close()}}
/* wide screens: characters on the left, title and Play on the right */
var SIDE='(min-width:700px) and (min-aspect-ratio:13/10)';
function sidePoster(p){p.classList.add('side');var hb=$('.hbox',p),im=[].slice.call(hb.querySelectorAll('.hero')),k=im.length;
 function fit(){var a=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;hb.style.transform='none';var big=im.filter(function(i){return i.offsetWidth>90});(big.length?big:im).forEach(function(i){var r=i.getBoundingClientRect();x0=Math.min(x0,r.left);y0=Math.min(y0,r.top);x1=Math.max(x1,r.right);y1=Math.max(y1,r.bottom)});
  var W=innerWidth*.44,H=innerHeight*.86,z=Math.min(W/(x1-x0),H/(y1-y0),2.2);hb.style.transform='translate('+(innerWidth*.27-(x0+x1)/2*z)+'px,'+(innerHeight*.51-(y0+y1)/2*z)+'px) scale('+z+')'}
 function one(){if(--k<=0)fit()}im.forEach(function(i){if(i.complete)one();else{i.onload=one;i.onerror=one}});addEventListener('resize',function(){if(document.body.contains(p)&&matchMedia(SIDE).matches)fit()})}
/* start poster */
function poster(c){last=c;var o=ovl(),title=clean(($('#t-title')||{}).textContent||c.title),hook=C.hook?T(C.hook):'';
 o.innerHTML='<div class="w2-scr w2-poster" role="dialog" aria-modal="true"><div class="art blur"></div><div class="art"></div><div class="shade"></div>'+'<div class="hbox">'+(C.hero||[]).map(function(h){return '<img class="hero '+(h[2]||'')+'" alt="" src="'+h[0]+'" style="'+h[1]+'">'}).join('')+'</div>'+'<div class="w2-bar"><a class="w2-ic" aria-label="'+T(U.leave)+'" href="'+(($('#back')||{}).getAttribute?$('#back').getAttribute('href'):'index.html')+'">'+S.back+'</a><span style="flex:1"></span>'+seg()+'</div><div class="in"><h2>'+DK.esc(title)+'</h2>'+(hook?'<p>'+hook+'</p>':'')+
  (c.opts?'<div class="w2-opts">'+c.opts.items.map(function(x){return '<button type="button" data-v="'+x[0]+'" aria-pressed="'+(x[0]===c.opts.value)+'">'+clean(x[1])+'</button>'}).join('')+'</div>':'')+
  '<button type="button" class="w2-play">'+S.play+T(U.play)+'</button><div class="w2-row">'+(c.how?'<button type="button" class="w2-lnk h">'+T(U.how)+'</button>':'')+((c.paras||[]).length?'<button type="button" class="w2-lnk s">'+T(U.story)+'</button>':'')+'</div></div></div>';
 var a=o.querySelectorAll('.art'),src=C.poster||c.art;paint(a[0],src);paint(a[1],src);if(C.focus)a[1].style.backgroundPosition=C.focus;
 if(C.hero&&C.side!==0&&/\.(jpe?g|png|webp)$/.test(src)&&!/dasara|ayyappa/.test(src)&&matchMedia(SIDE).matches)sidePoster($('.w2-poster',o));else if(matchMedia('(min-width:760px)').matches&&!C.wide){a[1].style.cssText+=';left:50%;right:auto;width:min(62vh,100%);transform:translateX(-50%);animation:none;-webkit-mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent)'}
 var val=c.opts&&c.opts.value;o.querySelectorAll('[data-v]').forEach(function(b){b.onclick=function(){val=b.dataset.v;o.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});c.opts.on&&c.opts.on(val)}});
 wireSeg(o,function(){if($('.w2-poster')&&last===c){/* the game rebuilds the card itself when the language changes; if it did not, relabel here */$('.w2-poster h2').textContent=clean(($('#t-title')||{}).textContent)}});
 if($('.h',o))$('.h',o).onclick=function(){howSheet(c)};if($('.s',o))$('.s',o).onclick=function(){storySheet(c)};
 $('.w2-play',o).onclick=function(){DK.ac();DK.startMusic();var b=c.buttons[0],k=C.key||location.pathname;function go(){o.innerHTML='';DK.duck(false);lock(true);b.on&&b.on(val)}
  var seen=0;try{seen=localStorage.getItem('w2-how-'+k)}catch(e){}if(c.how&&!seen&&!C.noFirstHow){try{localStorage.setItem('w2-how-'+k,'1')}catch(e){}howSheet(c,go)}else go()};
 DK.duck(true);lock(false)}
var STAR='<svg viewBox="0 0 24 24" class="CL" style="DL"><path stroke-linejoin="round" d="M12 1.900l3.050 6.400 7 .9-5.150 4.850 1.300 6.950L12 17.600 5.800 21l1.300-6.950L1.950 9.200l7-.9z"/></svg>';
function result(c){var o=ovl(),n=c.stars||0;o.innerHTML='';lock(false);DK.duck(true);
 var bs=(c.buttons||[]);var d=sheet('<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="w2g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0ad"/><stop offset=".55" stop-color="#ffc233"/><stop offset="1" stop-color="#f08a12"/></linearGradient></defs></svg><div class="med"></div><div class="in"><div class="w2-stars" role="img" aria-label="'+n+' / 3">'+[1,2,3].map(function(i){return STAR.replace('CL',i<=n?'on':'').replace('DL','animation-delay:'+(.25+i*.18)+'s')}).join('')+'</div><h3>'+DK.esc(clean(c.title))+'</h3>'+(c.paras||[]).map(function(p){return '<p>'+p.replace(stripped,'')+'</p>'}).join('')+'<div class="w2-col">'+bs.map(function(b,i){var cl=i===0?'w2-play':'w2-ghost',l=DK.esc(clean(b.label));return b.href?'<a class="'+cl+'" href="'+b.href+'">'+l+'</a>':'<button type="button" class="'+cl+'" data-b="'+i+'">'+l+'</button>'}).join('')+'</div></div>','w2-end');
 var m=$('.med',d);if(c.art){if(/\.(jpe?g|png|webp)$/.test(c.art))paint(m,c.art);else DK.art(c.art).then(function(a){if(a)Object.assign(m.style,DK.portraitCSS(c.art,a.src))})}
 o.appendChild(d);d.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){DK.ac();var x=bs[+b.dataset.b];if(!x.keep){o.innerHTML='';DK.duck(false)}x.on&&x.on()}})}
function plain(c){var o=ovl();o.innerHTML='';var bs=c.buttons||[];var d=sheet('<h3 style="margin-right:0">'+DK.esc(clean(c.title))+'</h3>'+(c.paras||[]).map(function(p){return '<p>'+p+'</p>'}).join('')+'<div class="w2-col">'+bs.map(function(b,i){var cl=i===0?'w2-play':'w2-ghost',l=DK.esc(clean(b.label));return b.href?'<a class="'+cl+'" href="'+b.href+'">'+l+'</a>':'<button type="button" class="'+cl+'" data-b="'+i+'">'+l+'</button>'}).join('')+'</div>');o.appendChild(d);
 d.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){DK.ac();var x=bs[+b.dataset.b];if(!x.keep){o.innerHTML='';DK.duck(false)}x.on&&x.on()}})}
var isOpen0=DK.isOpen;DK.isOpen=function(){return paused||isOpen0()};DK.paused=function(){return paused};
DK.card=function(c){if(c.stars!=null)result(c);else if(c.how||c.poster)poster(c);else plain(c)};
/* Ayyappa kit: same start screen, with its small moving demo inside "How to play" */
if(window.AY){AY.how=function(c){DK.card({art:c.art,label:c.label,title:c.title,paras:c.paras||[],how:c.steps.map(function(s,i){return [i+1,s]}),opts:c.opts,
 demoCanvas:c.demo?function(){var cv=document.createElement('canvas');cv.width=640;cv.height=c.demoH||300;var x=cv.getContext('2d'),t0=performance.now();setTimeout(function f(){if(!document.body.contains(cv))return;c.demo(x,cv.width,cv.height,(performance.now()-t0)/1000);requestAnimationFrame(f)},0);return cv}:null,
 buttons:[{label:c.go,on:function(v){if(c.video)AY.mini(c.video,{muted:c.muted});c.on&&c.on(v)}}]})}}
if(window.AG)AG.fitH=function(w,lo,hi){var small=innerWidth<760,h=small?innerHeight-(small?112:0):innerHeight-36;return Math.round(Math.max(lo||760,Math.min(hi||900,w*h/Math.min(innerWidth,small?innerWidth:h*.6))))};
/* pause */
function pause(){if(isOpen0()||paused)return;paused=true;DK.duck(true);document.dispatchEvent(new Event('w2pause'));
 function draw(){var d=sheet('<button type="button" class="w2-ic x" aria-label="Close">'+S.x+'</button><h3>'+T(U.pause)+'</h3><div class="w2-set"><span>'+T(U.sound)+'</span><button type="button" class="w2-tog" aria-pressed="'+DK.sound()+'" aria-label="'+T(U.sound)+'"></button></div><div class="w2-set" style="flex-wrap:wrap;padding:10px 0"><span>'+T(U.lang)+'</span>'+seg()+'</div><div class="w2-col"><button type="button" class="w2-play go">'+S.play+T(U.go)+'</button>'+(last&&last.how?'<button type="button" class="w2-ghost h">'+T(U.how)+'</button>':'')+'<button type="button" class="w2-ghost r">'+T(U.again)+'</button><a class="w2-ghost" href="'+($('#back')?$('#back').getAttribute('href'):'index.html')+'">'+T(U.leave)+'</a></div>');
  function close(){d.remove();paused=false;DK.duck(false);document.dispatchEvent(new Event('w2resume'))}
  $('.x',d).onclick=close;$('.go',d).onclick=close;d.onclick=function(e){if(e.target===d)close()};$('.w2-tog',d).onclick=function(){DK.setSound(!DK.sound());if(DK.sound())DK.startMusic();this.setAttribute('aria-pressed',DK.sound())};
  if($('.h',d))$('.h',d).onclick=function(){howSheet(last)};$('.r',d).onclick=function(){close();var b=$('#newgame');b&&b.click()};wireSeg(d,function(){d.remove();draw()})}
 draw()}
DK.pause=pause;
function boot(){var w=$('.wrap'),st=$('.stage'),h=$('.hud');if(!w||!st)return;
 var bar=el('<div class="w2-bar"><button type="button" class="w2-ic" aria-label="Pause">'+S.pause+'</button></div>');if(h)bar.insertBefore(h,bar.firstChild);else bar.insertBefore(el('<span style="flex:1"></span>'),bar.firstChild);st.appendChild(bar);$('button',bar).onclick=pause;
 var tip=$('.toast2');if(tip)st.appendChild(tip);
 if(C.poster||C.bg)w.style.setProperty('--w2-bg','url("'+new URL(C.bg||C.poster,document.baseURI)+'")');
 if(h)new MutationObserver(function(m){m.forEach(function(x){var s=(x.target.nodeType===3?x.target.parentNode:x.target);s=s.closest&&s.closest('.hud span');if(s){s.classList.remove('w2-bump');void s.offsetWidth;s.classList.add('w2-bump')}})}).observe(h,{subtree:true,characterData:true,childList:true});
 dispatchEvent(new Event('resize'))}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
document.addEventListener('visibilitychange',function(){if(document.hidden&&!isOpen0()&&$('.w2-lock'))pause()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var x=$('.w2-dim .x');if(x)x.click();else pause()}});
})();
