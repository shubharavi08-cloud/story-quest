/* World of Wonders: a Back and a Home button on every screen of every game (start, map, playing, pause, finish).
   Back goes one screen back: it closes an open card, else returns to the level map or the game's start screen,
   else leaves the game for the list it came from. Home opens the main page. They sit top left, clear of the song window. */
(function(){
if(window.top!==window||document.getElementById('wgNav'))return;
var src=(document.currentScript||{}).src||'',ROOT=src?src.replace(/gamenav\.js.*$/,''):'/';
var started=false;
function $(s){return document.querySelector(s)}
function shown(el){return !!(el&&el.getClientRects().length)}
function last(s){var a=document.querySelectorAll(s);for(var i=a.length-1;i>=0;i--)if(shown(a[i])&&getComputedStyle(a[i]).visibility!=='hidden')return a[i];return null}
function hub(){var a=$('.w2-poster .w2-bar a.w2-ic')||$('a#back');
 if(a&&a.getAttribute('href')){location.href=a.href;return}
 if(history.length>1&&document.referrer.indexOf(location.origin+'/')===0){history.back();return}
 location.href=ROOT+'index.html'}
function levelMap(){var M=window.W2Map;if(!M)return false;try{M.open(M.at?{at:M.at}:{});return true}catch(e){return false}}
function back(){
 var x=last('.w2-dim .w2-ic.x, .w2-sheet .w2-ic.x, .dk-card button.x, [role=dialog] button[aria-label="Close"]');
 if(x){x.click();return}
 var mapBack=$('.wm-top .w2-ic.b');if(shown(mapBack)){mapBack.click();return}
 if(shown($('.w2-poster'))){hub();return}
 var w2=document.documentElement.classList.contains('w2');
 if(shown($('.w2-end'))){if(!levelMap())location.reload();return}
 if(w2&&window.W2Map&&window.W2Map.at&&levelMap())return;
 if(w2||started){location.reload();return}
 hub()}
/* older pages have no start-screen marker: any press on the game itself means "a game is under way" */
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
 if(t.closest('#wgNav,#ayMini,#wowSong,#wowSongDot,footer,.wow-top,.ab,a'))return;
 if(t.closest('button,canvas,[role=button]')&&!t.closest('[data-lang],.langs,.lang'))started=true},true);
var ICON={b:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>',h:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4.5l8 7M6.5 10v9.5h4v-5.5h3v5.5h4V10"/></svg>'};
function add(){if(document.getElementById('wgNav'))return;
 var st=document.createElement('style');st.textContent=
 '#wgNav{position:fixed;left:max(8px,env(safe-area-inset-left,0px));top:max(10px,env(safe-area-inset-top,0px));z-index:2147483000;display:flex;gap:6px}'+
 '#wgNav>*{all:unset;box-sizing:border-box;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:#1c1442ee;border:2px solid #f6a723;box-shadow:0 4px 12px #0007}'+
 '#wgNav svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}'+
 '#wgNav>*:focus-visible{outline:3px solid #ffd35a;outline-offset:2px}#wgNav>*:active{transform:scale(.94)}'+
 'html.w2 .w2-bar{padding-left:104px!important}html.w2 .w2-poster .w2-bar>a.w2-ic{display:none}.wm-top>.w2-ic.b{visibility:hidden}';
 document.head.appendChild(st);
 var d=document.createElement('nav');d.id='wgNav';d.setAttribute('aria-label','Game navigation');
 d.innerHTML='<button type="button" aria-label="Back" title="Back">'+ICON.b+'</button><a href="'+ROOT+'index.html" aria-label="Home" title="Home">'+ICON.h+'</a>';
 d.firstChild.onclick=function(e){e.stopPropagation();back()};
 document.body.appendChild(d)}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
})();

/* lead on to our other games, songs, books and sites: see network.js */
(function(){if(document.getElementById('wn-js'))return;var s=document.createElement('script');s.id='wn-js';s.src='/network.js?v=1';document.head.appendChild(s)})();
