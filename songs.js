/* World of Wonders: the song of each game.
   26 Dec 2026: a small round button plays the game's own song as sound only (owner's choice). No YouTube video opens inside a game.
   SONG: 'page-name':['file in audio/songs', {name by language}, {pos:'row'|'bl'|..., y:pixels from the top, wy:the same on wide screens, y:pixels from the top, wy:the same on wide screens, off:1 (starts switched off)}].
   THEME and LISTS keep the YouTube ids of the same songs for the site's other lists; nothing here opens them.
   <script src="songs.js" defer></script> */
(function(){
  if(window.WOWSong||window!==window.top)return;
  var me=document.currentScript,ATTR=me&&me.getAttribute('data-list');
  var A='PLS77U4di8irM',L='PLY-WJTm-aVW4',D='PLWhcZy7RCIhk',K='PLGBFO4BIjuYQ',S='PLEmkD0GYQomg',W='PLPyA8deMXko8';
  var THEME={
  'carry-irumudi':['-8VMXNhUdog',A],
  'irumudi':['qmNZCNG0bZA',A],
  'deeparadhana':['5ehZfxGBTNA',A],
  'harihara-pairs':['UOGXzfLW8vc',A],
  'lamp-of-dharma':['k0k3bCflUws',A],
  'mandala-deepam':['yeLWMlN9mnQ',A],
  'mountain-path':['LTpRr5quyrc',A],
  'names-mala':['RUmf4Ksgn4s',A],
  'pamba-lamps':['dH7lRt1UIi8',A],
  'pandalam-palace':['DlnhpYnR6PY',A],
  'sabari-yatra':['GGs99yxK47Q',A],
  'sabarigiri-climb':['uBLc6ZHoAPs',A],
  'sabarimala-jigsaw':['s9zKTsML3IU',A],
  'saranam-echo':['qkox8X7Jn6k',A],
  'sharanam-steps':['EEqNBXWsZvA',A],
  'steps-puzzle':['_Ig9Mpqf9hc',A],
  'tiger-ride':['hfIpmrnAiIk',A],
  'way-home':['7xvdqkWb_Yk',A],
  'finale':['se41d3jmqw8',L],
  'samudra-manthan':['Uv1SA1I2LnE',L],
  'yamuna-thali':['wPmdkWNJP2o',L],
  'pallanguzhi':['YE4N82lUPqE',L],
  'road-to-ayodhya':['cYWI8bYghWo',L],
  'catch-drops':['O5hzHeRdcuk',L],
  'archery':['J8tuOKUbTso',L],
  'lagori':['GvV_FnnKU2M',L],
  'navakankari':['m6Vml3Vmbak',L],
  'climb-himalaya':['T96jKddkIhw',D],
  'japa-mala':['w82yu_nCdC8',D],
  'ring-the-bell':['lgTVdgoBnQ0',D],
  'light-cosmos':['H2eKJBSJWgs',D],
  'lotus-pond':['24KpyntW_PI',D],
  'lions-ride':['JFBAewcgXAw',D],
  'light-after-darkness':['UdkvXp0aGn4',D],
  'navadurga-match':['BjGvA4_Ao0E',D],
  'chowka-bhara':['XDAHfYgld78',K],
  'match-journey':['hWY3vC7N6jg',K],
  'vedic-maths':['HI6SFdi_Rfk',S],
  'modak-merge':['r9jLG_E8MHY',W]};
  /* lists:start (written by _tools/build_song_lists.py) */
  var LISTS={
   'PLS77U4di8irM':'yeLWMlN9mnQ -8VMXNhUdog 5ehZfxGBTNA qmNZCNG0bZA RUmf4Ksgn4s yIwuh0WuENk GGs99yxK47Q GufH2cieLsc uBLc6ZHoAPs dH7lRt1UIi8 RI7OiresT9s s9zKTsML3IU DlnhpYnR6PY A-xge-Bkj0s qPBg-y5-6qg wSHU2qWxbAE MkubXbMdMfM BUa7wztb_W0 qu4ejoVSo5c AG_LJDOJBZs KhIRwWVOB18 05IylOKPi7w 7LZUlyJ3e0A Cxt645UETr0 ShWWHNvews8 gxi3t39-Irg jki7uSpnKRg 7yNX7sfAq2U oA6UhJTOclg PYpdujAULD0 FYMXrqG8NSo k0k3bCflUws CduOELOp7sU 0hp0oOqAw_g LTpRr5quyrc BNXWZvnAFQI 7xvdqkWb_Yk EEqNBXWsZvA yluXhq6rGhI -Wfl2yw55dk qkox8X7Jn6k ov11Bo5TvrQ ZFBbCYj2hBs jA4_F2PyQ7k rn5pubakWH8 1Zo3yL76uYg KplILYGBovg _Ig9Mpqf9hc hfIpmrnAiIk UOGXzfLW8vc',
   'PLY-WJTm-aVW4':'se41d3jmqw8 Uv1SA1I2LnE cYWI8bYghWo wPmdkWNJP2o YE4N82lUPqE 0XkpE5ACYj8 J8tuOKUbTso JSKJcQuO9kM vZ_yBmTygjg JnclM8eKr6Q GvV_FnnKU2M m6Vml3Vmbak',
   'PLWhcZy7RCIhk':'T96jKddkIhw w82yu_nCdC8 LZaBZ8X3VfY lgTVdgoBnQ0 H2eKJBSJWgs 1sxdqdk1-Ic 24KpyntW_PI tt-YkG1QcRI JFBAewcgXAw wf90fUvO0CI UdkvXp0aGn4 O5hzHeRdcuk ENnj9owzuTo BjGvA4_Ao0E RvEnFEjnCCg hWY3vC7N6jg',
   'PLGBFO4BIjuYQ':'XDAHfYgld78 0g9qxEbZgxs HAOko8Lr2Ws HI6SFdi_Rfk m6Vml3Vmbak hWY3vC7N6jg GvV_FnnKU2M',
   'PLEmkD0GYQomg':'HI6SFdi_Rfk m6Vml3Vmbak GvV_FnnKU2M HAOko8Lr2Ws XDAHfYgld78 0g9qxEbZgxs',
   'PLPyA8deMXko8':'r9jLG_E8MHY vVYSq8Ba7MY uAAIYy-uPKM YmBxjjq_Olg GYXA58mC2eY J8tuOKUbTso'};
  /* lists:end */
  var page=location.pathname.replace(/index\.html$/,'').replace(/\/+$/,'').split('/').pop().replace(/\.html$/,'');
  var theme=THEME[page]||[],list=theme[1]||ATTR||A;
  /* show() stays because some games still call it; it does nothing */
  window.WOWSong={show:function(){},first:theme[0]||'',list:list,songs:(LISTS[list]||'').split(' ').filter(Boolean)};
})();
/* song:start */
/* The round song button. Browsers allow sound only after a touch, so the song starts with the first tap in the game.
   Tap the button: song off / on. ✕: it goes away until the game is opened again. The files are made soft, because an iPhone ignores page volume. */
(function(){
var C,A,B,on=true,started=false,closed=false,X={off:{en:'Turn the song off',hi:'गीत बंद करें',kn:'ಹಾಡು ನಿಲ್ಲಿಸಿ',ta:'பாடலை நிறுத்து',te:'పాట ఆపండి'},on:{en:'Play the song',hi:'गीत चलाएँ',kn:'ಹಾಡು ಹಾಕಿ',ta:'பாடலை இயக்கு',te:'పాట వినండి'},x:{en:'Close the song',hi:'गीत हटाएँ',kn:'ಹಾಡು ಮುಚ್ಚಿ',ta:'பாடலை மூடு',te:'పాట మూసివేయండి'}};
var css='.wsdot{position:fixed;right:max(10px,env(safe-area-inset-right,0px));top:calc(max(10px,env(safe-area-inset-top,0px)) + 62px);z-index:120;width:46px;height:46px}.wsdot.ws-row{top:max(10px,env(safe-area-inset-top,0px));right:calc(max(10px,env(safe-area-inset-right,0px)) + 56px)}body:has(.w2-poster) .wsdot.ws-row{top:calc(max(10px,env(safe-area-inset-top,0px)) + 62px);right:max(10px,env(safe-area-inset-right,0px))}.wsdot .sgd-m{all:unset;box-sizing:border-box;position:relative;display:block;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#6d45c4,#2a1260);border:2px solid #ffcf5c;box-shadow:0 3px 10px #0007;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.wsdot .sgd-m svg{position:absolute;inset:9px;width:24px;height:24px}.wsdot .sgd-k{opacity:0}.wsdot.ws-off .sgd-k{opacity:1}.wsdot.ws-off .sgd-m{border-color:#b9a9dd}.wsdot.ws-off .sgd-t{opacity:.55}'+
'.wsdot.ws-on .sgd-m:after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #ffcf5c;animation:sgr 2.2s ease-out infinite}@keyframes sgr{from{transform:none;opacity:.8}to{transform:scale(1.35);opacity:0}}'+
'.wsdot .sgd-c{all:unset;position:absolute;right:-9px;top:-11px;width:30px;height:30px;cursor:pointer;-webkit-tap-highlight-color:transparent}.wsdot .sgd-c:before{content:"✕";position:absolute;right:5px;top:5px;width:20px;height:20px;border-radius:50%;background:#1a0b3d;color:#fff;font:700 11px/20px system-ui;text-align:center;box-shadow:0 0 0 1.5px #ffffff80}.wsdot button:focus-visible{outline:3px solid #fff}'+
'.wsdot .sgd-n{position:absolute;right:56px;top:5px;white-space:nowrap;padding:8px 14px;border-radius:99px;background:#2a1260ee;color:#ffe9a8;font:700 16px/1.25 var(--w2-body,system-ui);pointer-events:none;animation:sgn 4.2s both}@keyframes sgn{0%{opacity:0;transform:translateX(12px)}9%,86%{opacity:1;transform:none}100%{opacity:0}}.wsdot.ws-corner,.wsdot.ws-nav{width:42px;height:42px;top:max(8px,env(safe-area-inset-top,0px))}.wsdot.ws-corner .sgd-m,.wsdot.ws-nav .sgd-m{width:42px;height:42px}.wsdot.ws-corner .sgd-m svg,.wsdot.ws-nav .sgd-m svg{inset:7px}.wsdot.ws-corner .sgd-c,.wsdot.ws-nav .sgd-c,.wsdot.ws-row .sgd-c{top:-8px}.wsdot.ws-nav{right:auto;left:calc(max(8px,env(safe-area-inset-left,0px)) + 98px)}.wsdot.ws-nav .sgd-n{right:auto;left:54px;top:3px;max-width:calc(100vw - 172px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}body:has(>.wsdot:not(.ws-corner):not(.ws-nav)) #coach.pop{padding-right:64px}.wsdot.ws-corner .sgd-n{max-width:calc(100vw - 172px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}@media(max-height:760px){body:has(.w2-dim) .wsdot:not(.ws-nav){top:max(8px,env(safe-area-inset-top,0px))!important;right:max(10px,env(safe-area-inset-right,0px))}body:has(.w2-dim) .wsdot:not(.ws-nav) .sgd-c{top:-8px}body:has(.w2-dim) .wsdot .sgd-n{max-width:calc(100vw - 172px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}}.wsdot.ws-dock{position:relative;top:auto;right:auto;flex:none;width:40px;height:40px}.wsdot.ws-dock .sgd-m{width:40px;height:40px}.wsdot.ws-dock .sgd-m svg{inset:7px}.wsdot.ws-dock .sgd-c{top:-10px;right:-10px}.wsdot.ws-dock .sgd-n{right:0;top:48px;max-width:calc(100vw - 40px);box-sizing:border-box;overflow:hidden;text-overflow:ellipsis}@media(max-width:389px){body:has(>.wsdot.ws-nav) .langs{gap:2px}body:has(>.wsdot.ws-nav) .langs button{min-width:30px;width:30px;padding:4px 0}}@media(prefers-reduced-motion:reduce){.wsdot.ws-on .sgd-m:after{animation:none;opacity:0}}';
function T(o){return o[C.lang()]||o.en}
function want(){return on&&!closed&&started&&!document.hidden&&(!C.sound||C.sound())}
function paint(){if(!B)return;B.classList.toggle('ws-off',!on);B.classList.toggle('ws-on',on&&!A.paused);var m=B.querySelector('.sgd-m');m.setAttribute('aria-label',T(on?X.off:X.on)+': '+T(C.name));m.setAttribute('aria-pressed',on)}
function sync(){if(want()){if(A.paused){var p=A.play();p&&p.catch(function(){started=false})}}else if(!A.paused)A.pause();paint()}
function name(){var n=B&&B.querySelector('.sgd-n');n&&n.remove();if(!B)return;n=document.createElement('span');n.className='sgd-n';n.textContent='♪ '+T(C.name);B.appendChild(n);setTimeout(function(){n.remove()},4300)}
/* the first touch anywhere starts it; if the browser still says no, the next touch tries again */
function first(e){if(started||closed)return;if(B&&B.contains(e.target))return;started=true;sync();if(on&&(!C.sound||C.sound()))name()}
function init(c){C=c;try{on=localStorage.getItem('wow-song-on')!=='0'}catch(e){}if(c.off)on=false;
 A=new Audio();A.preload='none';A.loop=true;A.src=c.src;A.addEventListener('error',function(){closed=true;if(B)B.remove();B=null});['play','pause'].forEach(function(k){A.addEventListener(k,paint)});
 var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
 B=document.createElement('div');B.className='wsdot'+(c.pos?' ws-'+c.pos:'');B.innerHTML='<button type="button" class="sgd-m"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="sgd-t" fill="#ffe08a" d="M9 3.500 20 1.500v13.300a3.300 3.300 0 1 1-2-3V6.300L11 7.600v9.700a3.300 3.300 0 1 1-2-3z"/><path class="sgd-k" d="M3 3l18 18" stroke="#ff6b5e" stroke-width="3" stroke-linecap="round"/></svg></button><button type="button" class="sgd-c" aria-label="'+T(X.x)+'"></button>';
 var y=innerWidth>=700&&c.wy||c.y;if(y)B.style.top='calc(max(10px,env(safe-area-inset-top,0px)) + '+(y-10)+'px)';var h=c.into&&document.querySelector(c.into);h?h.insertAdjacentElement('afterend',B):document.body.appendChild(B);
 B.querySelector('.sgd-m').onclick=function(e){e.stopPropagation();if(!started){started=true;on=true}else on=!on;if(!C.off)try{localStorage.setItem('wow-song-on',on?'1':'0')}catch(x){}sync();if(on)name()};
 B.querySelector('.sgd-c').onclick=function(e){e.stopPropagation();closed=true;sync();B.remove();B=null};
 ['pointerup','touchend','keydown','click'].forEach(function(k){document.addEventListener(k,first,true)});
 document.addEventListener('visibilitychange',sync);
 /* the game's own Sound switch stops the song too */
 if(c.sound)setInterval(sync,700);paint();
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=new MediaMetadata({title:T(c.name),artist:'World of Wonders Studio'})}catch(e){}
}
function touch(doc){['pointerup','touchend','keydown','click'].forEach(function(k){doc.addEventListener(k,first,true)})}
window.SongDot={init:init,touch:touch,audio:function(){return A},state:function(){return{on:on,started:started,closed:closed}}};
})();
(function(){
  if(window!==window.top||!window.SongDot)return;
  var SONG={
  'carry-irumudi':["irumudi-hottu-horatevu",{"en":"Irumudi Hottu Horatevu","kn":"ಇರುಮುಡಿ ಹೊತ್ತು ಹೊರಟೆವು"},{"pos":"nav"}],
  'irumudi':["naanu-swami-neenu-swami",{"en":"Naanu Swami Neenu Swami","kn":"ನಾನೂ ಸ್ವಾಮಿ ನೀನೂ ಸ್ವಾಮಿ"}],
  'deeparadhana':["sannidhiyali-sanje-deepa",{"en":"Sannidhiyali Sanje Deepa","kn":"ಸನ್ನಿಧಿಯಲಿ ಸಂಜೆ ದೀಪ"}],
  'harihara-pairs':["harihara-suthane",{"en":"Harihara Suthane","kn":"ಹರಿಹರ ಸುತನೇ"}],
  'lamp-of-dharma':["dharmadeepamai",{"en":"Dharmadeepamai","te":"ధర్మదీపమై"},{"pos":"nav"}],
  'mandala-deepam':["nalavattondu-dinada-deepa",{"en":"Nalavattondu Dinada Deepa","kn":"ನಲವತ್ತೊಂದು ದಿನದ ದೀಪ"}],
  'mountain-path':["malaippaathai-azhaikkudhe",{"en":"Malaippaathai Azhaikkudhe","ta":"மலைப்பாதை அழைக்குதே"}],
  'names-mala':["sharana-ghosha",{"en":"Sharana Ghosha","kn":"ಶರಣ ಘೋಷ"}],
  'pamba-lamps':["pampa-nadiyali-deepada-hoovu",{"en":"Pampa Nadiyali Deepada Hoovu","kn":"ಪಂಪಾ ನದಿಯಲಿ ದೀಪದ ಹೂವು"},{"pos":"nav"}],
  'pandalam-palace':["thiruvabharana-saagide-banni",{"en":"Thiruvabharana Saagide Banni","kn":"ತಿರುವಾಭರಣ ಸಾಗಿದೆ ಬನ್ನಿ"},{"pos":"nav"}],
  'sabari-yatra':["petta-thullal-kunita",{"en":"Petta Thullal Kunita","kn":"ಪೇಟ್ಟ ತುಳ್ಳಲ್ ಕುಣಿತ"},{"y":144}],
  'sabarigiri-climb':["ero-ero-karimale",{"en":"Ero Ero Karimale","kn":"ಏರೋ ಏರೋ ಕರಿಮಲೆ"},{"pos":"row"}],
  'sabarimala-jigsaw':["kandenu-swamiya-roopa",{"en":"Kandenu Swamiya Roopa","kn":"ಕಂಡೆನು ಸ್ವಾಮಿಯ ರೂಪ"}],
  'saranam-echo':["swamiye-sharanam-ayyappa",{"en":"Swamiye Sharanam Ayyappa","kn":"ಸ್ವಾಮಿಯೇ ಶರಣಂ ಅಯ್ಯಪ್ಪ"},{"off":1}],
  'sharanam-steps':["pathinettam-padiye-un-vaasal",{"en":"Pathinettam Padiye Un Vaasal","ta":"பதினெட்டாம் படியே உன் வாசல்"},{"off":1}],
  'steps-puzzle':["pathinettam-padi",{"en":"Pathinettam Padi","kn":"ಹದಿನೆಂಟಾಂ ಪಡಿ"}],
  'tiger-ride':["huli-yeri-banda-manikanta",{"en":"Huli Yeri Banda Manikanta","kn":"ಹುಲಿಯೇರಿ ಬಂದ ಮಣಿಕಂಠ"},{"y":144}],
  'way-home':["thirumbum-paathaiyilum-neeye",{"en":"Thirumbum Paathaiyilum Neeye","ta":"திரும்பும் பாதையிலும் நீயே"}],
  'finale':["belagali-deepa",{"en":"Belagali Deepa","kn":"ಬೆಳಗಲಿ ದೀಪ"}],
  'samudra-manthan':["jaya-lakshmi-jaganmatah",{"en":"Jaya Jaya Lakshmi","hi":"जय जय लक्ष्मि जगन्मातः"},{"y":172}],
  'yamuna-thali':["deepalakshmi-sharanam-mama",{"en":"Deepalakshmi Sharanam Mama","hi":"दीपलक्ष्मी शरणं मम"},{"pos":"corner"}],
  'pallanguzhi':["lakshmi-108-names",{"en":"108 Names of Lakshmi","kn":"ಶ್ರೀ ಲಕ್ಷ್ಮೀ ಅಷ್ಟೋತ್ತರ"}],
  'road-to-ayodhya':["deepalakshmi-stuti",{"en":"Deepa Lakshmi Stuti","hi":"दीपलक्ष्मीस्तुतिः"},{"pos":"corner"}],
  'catch-drops':["maa-kalaratri-hindi",{"en":"Maa Kalaratri","hi":"माँ कालरात्रि"}],
  'archery':["mangala-gowri",{"en":"Mangala Gowri","kn":"ಮಂಗಳ ಗೌರಿ ಮನೆಗೆ ಬಾರೆ"}],
  'lagori':["yeke-manave",{"en":"Yeke Manave","kn":"ಏಕೆ ಮನವೇ"},{"pos":"corner"}],
  'navakankari':["acharavillada-nalige",{"en":"Acharavillada Nalige","kn":"ಆಚಾರವಿಲ್ಲದ ನಾಲಿಗೆ"}],
  'climb-himalaya':["maa-shailaputri",{"en":"Maa Shailaputri","hi":"माँ शैलपुत्री"},{"off":1}],
  'japa-mala':["maa-brahmacharini",{"en":"Maa Brahmacharini","hi":"माँ ब्रह्मचारिणी"},{"y":136}],
  'ring-the-bell':["maa-chandraghanta",{"en":"Maa Chandraghanta","hi":"माँ चंद्रघंटा"},{"pos":"corner"}],
  'light-cosmos':["maa-kushmanda",{"en":"Maa Kushmanda","hi":"माँ कूष्मांडा"},{"pos":"corner"}],
  'lotus-pond':["das-din-das-swaroop",{"en":"Das Din, Das Swaroop","hi":"दस दिन, दस स्वरूप"}],
  'lions-ride':["jai-jai-katyayani",{"en":"Jai Jai Katyayani Maa","hi":"जय जय कात्यायनी माँ"},{"pos":"corner"}],
  'light-after-darkness':["maa-kalaratri-kannada",{"en":"Maa Kalaratri","kn":"ಮಾ ಕಾಳರಾತ್ರಿ"},{"y":84}],
  'navadurga-match':["siddhidatri-thayi",{"en":"Siddhidatri Thayi","kn":"ಸಿದ್ಧಿದಾತ್ರಿ ತಾಯಿ"}],
  'chowka-bhara':["kaveriyinda-godavarivarege",{"en":"Kaveriyinda Godavarivarege","kn":"ಕಾವೇರಿಯಿಂದ ಗೋದಾವರಿವರೆಗೆ"},{"pos":"nav"}],
  'match-journey':["namma-dasara",{"en":"Namma Dasara","kn":"ನಮ್ಮ ದಸರಾ"},{"pos":"dock","in":"#snd"}],
  'vedic-maths':["kalabeda-kolabeda",{"en":"Kalabeda Kolabeda","kn":"ಕಳಬೇಡ ಕೊಲಬೇಡ"},{"pos":"corner"}],
  'modak-merge':["kadala-teerada-ganapa",{"en":"Kadala Teerada Ganapa","kn":"ಕಡಲ ತೀರದ ಗಣಪ"}]};
  var page=location.pathname.replace(/index\.html$/,'').replace(/\/+$/,'').split('/').pop().replace(/\.html$/,'');
  var s=SONG[page];if(!s)return;
  var up=(document.currentScript&&document.currentScript.getAttribute('src')||'').indexOf('../')===0?'../':'',o=s[2]||{};
  function el(q,d){return (d||document).querySelector(q)}
  function frame(){var f=el('.rta-frame');try{return f&&f.contentDocument}catch(e){return null}}
  /* the game's own Sound switch also stops the song */
  function sound(){var K=window.DK,f=frame(),b;
    if(f){b=el('#music',f);return !b||b.getAttribute('aria-pressed')!=='false'}
    if(window.CB&&CB.S)return CB.S.sound!==false;
    if(K&&K.sound)return !!K.sound();
    b=el('#sound')||el('#snd');return !b||(b.getAttribute('aria-pressed')!=='false'&&b.textContent.indexOf('🔇')<0)}
  function quiet(){function no(){}/* our song in place of the game's own tune; the short game sounds stay */
    if(window.DK&&DK.startMusic)DK.startMusic=no;if(window.AY)AY.musicOn=no;
    if(typeof window.startMusic==='function')window.startMusic=no;
    try{if(typeof musicGain!=='undefined'&&musicGain)musicGain.disconnect()}catch(e){}}
  quiet();
  function go(){quiet();
    SongDot.init({src:up+'audio/songs/'+s[0]+'.mp3',name:s[1],pos:o.pos,into:o['in'],y:o.y,wy:o.wy,off:o.off,sound:sound,lang:function(){return (document.documentElement.lang||'en').slice(0,2)}});
    var f=el('.rta-frame');if(f){var t=function(){var d=frame();if(d&&d.body&&!d._ws){d._ws=1;SongDot.touch(d)}};f.addEventListener('load',t);t()}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
