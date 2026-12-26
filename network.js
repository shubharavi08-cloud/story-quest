/* World of Wonders network: every page leads on to our other games, songs, stories, books and sites.
   Loaded by join.js and gamenav.js (and directly on pages that use neither). Edit the lists here, nowhere else.
   New page or game? Add its file name to a family below. Pairings stay sensible: devotion with devotion,
   children's learning with learning, Jagruth Bharath only with Jagruth Bharath. */
(function(){
if(!/(^|\.)worldofwondersstudio\.com$/.test(location.hostname)||window.top!==window||window.WOWNet)return;
window.WOWNet=1;

var path=location.pathname.replace(/^\/+/,'').replace(/index\.html$/,'').replace(/\.html$/,'').replace(/\/+$/,'');
var U='utm_source=wow&utm_medium=xpromo';
function yt(list){return 'https://www.youtube.com/playlist?list='+list}

/* ---- what we can send people to ---- */
function G(id,name){return {k:'play',t:name,h:'/'+id+'.html',i:'/img/look/'+id+'.webp',id:id}}
var AYY=[G('sabari-yatra','Sabari Yatra'),G('sabarimala-jigsaw','Sabarimala Jigsaw'),G('irumudi','Irumudi Packing'),G('tiger-ride','Tiger Ride'),G('sharanam-steps','Sharanam Steps'),G('saranam-echo','Saranam Echo'),G('pandalam-palace','Pandalam Palace'),G('pamba-lamps','Pamba Lamps'),G('harihara-pairs','Harihara Pairs'),G('way-home','Way Home')];
var DEEPA=[G('road-to-ayodhya','Road to Ayodhya'),G('samudra-manthan','Samudra Manthan'),G('archery','Satyabhama’s Arrow'),G('pallanguzhi','Lakshmi’s Cowries'),G('navakankari','Navakankari'),G('yamuna-thali','Yamuna Thali')];
var DASARA=[G('navadurga-match','Navadurga Match'),G('light-cosmos','Light the Cosmos'),G('lotus-pond','Lotus Pond'),G('lions-ride','Lion’s Ride'),G('light-after-darkness','Light After Darkness')];
var CALM=[{k:'play',t:'Learn Hanuman Chalisa',h:'/hanuman-chalisa/',i:'/img/games/hanuman-chalisa.webp',id:'hanuman-chalisa'},G('japa-mala','Japa Mala'),G('names-mala','108 Names Mala'),G('lotus-pond','Lotus Pond'),G('deeparadhana','Deeparadhana')];
var BOARD=[{k:'play',t:'Modak Merge',h:'/modak-merge.html',i:'/img/games/modak-merge.webp',id:'modak-merge'},
  {k:'play',t:'Chowka Bhara',h:'/chowka-bhara.html',i:'/img/games/chowka-bhara.webp',id:'chowka-bhara'},
  {k:'play',t:'Diya’s Bharat Yatra',h:'/match-journey/',i:'/img/games/match-journey.webp',id:'match-journey'}];
var SCAM=[{k:'play',t:'Spot the Scam',h:'/jagruth-bharath/spot-the-scam.html',i:'/jagruth-bharath/img/tile.jpg',id:'spot-the-scam'},
  {k:'play',t:'Mr. Promise is calling',h:'/jagruth-bharath/mr-promise-calling.html',i:'/jagruth-bharath/img/tile.jpg',id:'mr-promise-calling'},
  {k:'play',t:'Family Safety Check',h:'/jagruth-bharath/family-safety-check.html',i:'/jagruth-bharath/img/tile.jpg',id:'family-safety-check'}];

var SONG_AYY={k:'watch',t:'Ayyappa song albums',h:yt('PLS77U4di8irM'),i:'/img/ayyappa_hero.jpg'};
var SONG_WEEK={k:'watch',t:'A song for every weekday',h:yt('PLPyA8deMXko8'),i:'/img/thought/tile.jpg'};
var SONG_DEEPA={k:'watch',t:'Diya’s Deepavali stories',h:yt('PLSGc72_SX6FQ'),i:'/img/ayodhya.jpg'};
var SONG_DASARA={k:'watch',t:'Navratri songs and stories',h:yt('PLWhcZy7RCIhk'),i:'/img/dasara/navadurga.jpg'};
var THOUGHT={k:'read',t:'A Thought a Day',h:'/thought.html',i:'/img/thought/tile.jpg'};
var GITA={k:'read',t:'Gita stories for children',h:'/bhagavad-gita-stories-for-children.html',i:'/img/lamps.jpg'};
var AYY_READ=[{k:'read',t:'The tiger’s milk story',h:'/blog/tiger-milk-story-manikanta-for-children/',i:'/img/ayyappa_hero.jpg'},
  {k:'read',t:'What is Irumudi?',h:'/blog/what-is-irumudi-ayyappa-for-children/',i:'/img/ayyappa_hero.jpg'},
  {k:'read',t:'Vavar Swami’s story',h:'/blog/vavar-swami-story-for-children/',i:'/img/ayyappa_hero.jpg'},
  {k:'read',t:'Meaning of Swamiye Saranam',h:'/blog/swamiye-saranam-ayyappa-meaning-for-children/',i:'/img/ayyappa_hero.jpg'}];
var VM_GAMES={k:'play',t:'Vedic Maths games',h:'/vedic-maths/',i:'/img/vm_tile.jpg'};
var BOOK_VM={k:'book',t:'Fun with Numbers: Vedic Maths',h:'https://www.amazon.com/dp/B0H15VJMT6',i:'/img/book_vm1_cover.jpg'};
var BOOK_FREE={k:'book',t:'Free sample workbook',h:'https://shubharavi.gumroad.com/l/wonder-free-sample',e:'📒'};
var BOOK_SUDOKU={k:'book',t:'Large Print Sudoku',h:'https://www.amazon.com/dp/B0HV57QX9C',e:'🔢'};
var QUAD={k:'learn',t:'CBSE Maths & Science videos (QUAD)',h:'https://quadacademy.org/?'+U+'#videos',i:'https://quadacademy.org/quad_logo.jpg'};
var OSH={k:'learn',t:'Homeschooling with OurSchoolHouse',h:'https://ourschoolhouse.in/',i:'https://quadacademy.org/osh_logo.png'};
var GIFT={k:'gift',t:'Gift a song with their name',h:'https://geethupahar.com/?'+U,i:'https://geethupahar.com/logo-header.png'};
var YT={k:'watch',t:'All our songs and stories on YouTube',h:'https://www.youtube.com/@WorldofWondersstudio',i:'/img/celebrate.jpg'};
var BOOKS={k:'book',t:'Our books for children and grown-ups',h:'/books.html',i:'/img/book_vm1_cover.jpg'};

/* ---- which family this page belongs to ---- */
function has(list){return list.some(function(g){return g.id===path})}
function family(){
  var m=path.match(/^blog\/(.+)$/);
  if(m){var s=m[1];
    if(/ayyappa|sabarimala|irumudi|swami|vavar|malikappur|mandala|petta|manikanta/.test(s))return 'ayyappa';
    if(/deepavali|diyas|bali-padyami/.test(s))return 'deepavali';
    return 'devotion'}
  if(/^jagruth-bharath/.test(path))return 'scam';
  if(/^vedic-maths/.test(path))return 'maths';
  if(path==='books')return 'books';
  if(/^(match-journey|modak-merge|chowka-bhara|traditional-indian-games)$/.test(path))return 'board';
  if(/^(ayyappa|ayyappa-stories|ayyappa-mandala|mandala-deepam|carry-irumudi|mountain-path|steps-puzzle|lamp-of-dharma|sabarigiri-climb)$/.test(path)||has(AYY))return 'ayyappa';
  if(has(DEEPA)||/^(lagori|catch-drops|finale)$/.test(path))return 'deepavali';
  if(has(DASARA)||/^(climb-himalaya|ring-the-bell)$/.test(path))return 'dasara';
  if(/^(hanuman-chalisa|japa-mala|thought|weekday-devotional-songs|bhagavad-gita-stories-for-children)$/.test(path))return 'devotion';
  if(/^(|about|library|blog)$/.test(path))return 'home';
  return '';   /* legal, stats, private and unknown pages: nothing added */
}
var F=family();if(!F)return;

/* a different one each day, never the page you are on */
var DAY=Math.floor(Date.now()/864e5), SEED=DAY+path.length;
function pick(list,n){var l=list.filter(function(x){return x.h.replace(/\.html$|\/$/g,'')!=='/'+path});return l[(SEED+(n||0))%l.length]}
function cards(){
  var c={
    ayyappa:[pick(AYY),SONG_AYY,pick(AYY_READ),SONG_WEEK],
    deepavali:[pick(DEEPA),SONG_DEEPA,GITA,BOOK_FREE],
    dasara:[pick(DASARA),SONG_DASARA,GITA,BOOK_FREE],
    devotion:[SONG_WEEK,THOUGHT,pick(CALM),SONG_AYY],
    maths:[BOOK_VM,BOOK_FREE,QUAD,BOARD[0]],
    board:[pick(BOARD),pick(BOARD,1),BOOK_SUDOKU,SONG_AYY],
    scam:[pick(SCAM),pick(SCAM,1),{k:'read',t:'Real scam cases',h:'/jagruth-bharath/cases/',i:'/jagruth-bharath/img/tile.jpg'},
      {k:'follow',t:'Scam alerts on WhatsApp',h:'https://whatsapp.com/channel/0029VbE8UbfIXnlyGVUePh2j',e:'📲'}],
    books:[VM_GAMES,BOARD[0],QUAD,GIFT],
    home:[QUAD,OSH,GIFT,path===''?YT:BOOKS]
  }[F];
  var seen={};return c.filter(function(x){if(!x||seen[x.h])return false;seen[x.h]=1;return true});
}

var T={en:{h:'Keep going',play:'🎮 Play',watch:'▶ Watch',read:'📖 Read',book:'📚 Book',learn:'🎓 Learn',gift:'🎁 Gift',follow:'📲 Follow',next:'Try next'},
  kn:{h:'ಮುಂದೆ ನೋಡಿ',play:'🎮 ಆಡಿ',watch:'▶ ನೋಡಿ',read:'📖 ಓದಿ',book:'📚 ಪುಸ್ತಕ',learn:'🎓 ಕಲಿಯಿರಿ',gift:'🎁 ಉಡುಗೊರೆ',follow:'📲 ಫಾಲೋ',next:'ಮುಂದೆ'},
  hi:{h:'आगे देखें',play:'🎮 खेलें',watch:'▶ देखें',read:'📖 पढ़ें',book:'📚 किताब',learn:'🎓 सीखें',gift:'🎁 उपहार',follow:'📲 फ़ॉलो',next:'आगे'}};
function lang(){var l=(document.documentElement.lang||'en').slice(0,2);return T[l]?l:'en'}

function hit(n){try{if(window.WOWHit)window.WOWHit(n)}catch(e){}}
function link(o,cls){
  var a=document.createElement('a');a.className=cls;a.href=o.h;
  if(/^https?:/.test(o.h)){a.target='_blank';a.rel='noopener'}
  a.addEventListener('click',function(e){e.stopPropagation();hit('net-'+F+'-'+o.k)});
  return a;
}
function el(tag,cls,text){var n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
function pic(o){
  var w=el('span','wn-pic');
  if(o.i){var im=el('img');im.alt='';im.loading='lazy';im.src=o.i;im.onerror=function(){w.textContent='✨'};w.appendChild(im)}else w.textContent=o.e||'✨';
  return w;
}

var css='#wowNet{clear:both;box-sizing:border-box;max-width:1040px;margin:28px auto;padding:16px 12px;border-radius:20px;background:#1c1442;border:2px solid #f6a72355;font-family:Mukta,system-ui,sans-serif;text-align:left}'+
 '#wowNet h2{margin:0 0 12px;color:#ffd35a;font:800 24px/1.2 "Baloo 2",system-ui,sans-serif;text-align:center}'+
 '#wowNet .wn-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}'+
 '#wowNet a.wn-c{display:flex;flex-direction:column;border-radius:14px;overflow:hidden;background:#2a1f5c;color:#fdf3dc;text-decoration:none;border:1px solid #fdf3dc22}'+
 '#wowNet .wn-pic{display:grid;place-items:center;aspect-ratio:16/10;background:#362a72;font-size:52px}'+
 '#wowNet .wn-pic img{width:100%;height:100%;object-fit:cover;display:block;margin:0;border-radius:0;max-width:none}'+
 '#wowNet small{display:block;padding:8px 10px 0;color:#f6a723;font-weight:700;font-size:14px}'+
 '#wowNet b{display:block;padding:0 10px 10px;font-size:17px;line-height:1.25;font-weight:700}'+
 '@media(max-width:640px){#wowNet{margin:22px 8px}#wowNet .wn-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'+
 '.wn-end{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px auto 0;max-width:440px}'+
 '.wn-end a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 14px;border-radius:999px;background:#2a1f5c;color:#ffd35a!important;border:2px solid #f6a723;font:700 15px/1.2 Mukta,system-ui,sans-serif;text-decoration:none;text-align:center}';

function block(){
  if(document.getElementById('wowNet'))return;
  var t=T[lang()], s=el('section');s.id='wowNet';s.setAttribute('aria-label',t.h);
  s.appendChild(el('h2',null,'✨ '+t.h));
  var g=el('div','wn-grid');
  cards().forEach(function(o){var a=link(o,'wn-c');a.appendChild(pic(o));a.appendChild(el('small',null,t[o.k]));a.appendChild(el('b',null,o.t));g.appendChild(a)});
  s.appendChild(g);
  var f=document.querySelector('.wow-foot, .wrap > .foot, .wrap > footer, body > footer');
  if(f&&f.parentNode){f.parentNode.insertBefore(s,f);return}
  /* no footer: only add to ordinary scrolling pages, never squeeze a full-screen game */
  var b=getComputedStyle(document.body);if(b.display==='block'&&b.overflowY!=='hidden')document.body.appendChild(s);
}

/* the same chain on a game's end screen, where the next tap is decided */
var AGAIN=['Play again','फिर से खेलें','ಮತ್ತೆ ಆಡಿ','Churn again','फिर से मंथन','ಮತ್ತೆ ಮಥಿಸಿ'];
function endHost(){
  var ov=document.getElementById('overlay');
  if(ov){var b=[].slice.call(ov.querySelectorAll('button')).filter(function(x){return AGAIN.indexOf(x.textContent.trim())>=0})[0];if(b)return b.parentNode||ov}
  var w=document.querySelector('.w2-end .w2-col');if(w)return w.parentNode;
  var c=document.querySelector('#endCard.on .box');if(c)return c;
  return null;
}
function endRow(){
  var host=endHost();if(!host||host.querySelector('.wn-end'))return;
  var t=T[lang()], two=cards().slice(0,2), r=el('div','wn-end');
  two.forEach(function(o){var a=link(o,'');a.textContent=t[o.k]+' · '+o.t;r.appendChild(a)});
  host.appendChild(r);
}

function start(){
  var st=el('style');st.textContent=css;document.head.appendChild(st);
  block();
  var pend=false;new MutationObserver(function(){if(pend)return;pend=true;requestAnimationFrame(function(){pend=false;endRow()})})
    .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden']});
  endRow();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
