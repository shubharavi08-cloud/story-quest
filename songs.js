/* World of Wonders: one song player for every game.
   Each game starts on its own theme song, then runs on through that theme's album or playlist in order,
   each song once, and round again. On a computer the first tap on the game opens a small player in a corner and the song
   starts by itself, soft so the game's sounds stay louder. It can be paused, muted or dragged to any corner.
   "X" shrinks it to a round button, pauses the song and keeps it that way until the button is tapped.
   Nothing on the page moves or shrinks to make room for it.
   YouTube asks that a playing video stays on screen and is at least 200 x 200, so it cannot play inside the circle.
   Change a game's song in THEME below: 'page-name':['first video id', playlist].
   <script src="songs.js" data-list="PLAYLIST_ID" defer></script>   (data-list is used only for a page not in THEME) */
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
  var QUIET={'saranam-echo':1,'sharanam-steps':1}; /* sound games: the song starts muted */
  var page=location.pathname.replace(/index\.html$/,'').replace(/\/+$/,'').split('/').pop().replace(/\.html$/,'');
  var theme=THEME[page]||[],FIRST=theme[0]||'',LIST=theme[1]||ATTR||A;
  var p=null,open=false,queued=false,played=false,muted=!!QUIET[page],onClose=null,resume=null,dot=null,box=null;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
  var vol=get('wow-song-vol')===null?20:+get('wow-song-vol')||0;
  /* bl, br, tl or tr. Match Journey keeps its map buttons bottom right. */
  var corner=/^[tb][lr]$/.test(get('wow-song-corner')||'')?get('wow-song-corner'):(page==='match-journey'?'bl':'br');
  /* iPhone and iPad ignore volume set by a page, so the - and + buttons are left out there */
  var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function lang(){var l=get('sq_lang')||get('jb_lang')||get('wow-lang')||document.documentElement.lang||'en';return l}
  var T={en:['Our songs','All songs'],kn:['ನಮ್ಮ ಹಾಡು','ಎಲ್ಲಾ ಹಾಡುಗಳು'],hi:['हमारे गीत','सारे गीत'],ta:['எங்கள் பாடல்','எல்லா பாடல்களும்'],te:['మా పాటలు','అన్ని పాటలు']};

  var css=document.createElement('style');css.textContent=
   '#wowSongDot{all:unset;position:fixed;z-index:9000;box-sizing:border-box;width:52px;height:52px;border-radius:50%;background:#2a1f5c;border:2px solid #f6a723;color:#ffd35a;font:700 24px/48px system-ui,sans-serif;text-align:center;box-shadow:0 8px 20px -6px #000;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'+
   '#wowSongDot:focus-visible,#wowSong button:focus-visible{outline:2px solid #fff}'+
   '#wowSong{position:fixed;z-index:9000;width:200px;border:2px solid #f6a723;border-radius:14px;overflow:hidden;background:#2a1f5c;box-shadow:0 14px 34px -10px #000;color:#fdf3dc;font:700 14px/1 system-ui,sans-serif}'+
   '#wowSong .wsbar{display:flex;align-items:center;justify-content:flex-end;gap:2px;padding:3px;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none}'+
   '#wowSong .wsgrip{flex:1;min-width:0;padding-left:3px;color:#ffd35a;white-space:nowrap;overflow:hidden}'+
   '#wowSong button,#wowSong a{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;width:27px;line-height:32px;border-radius:9px;background:#ffffff1f;color:#fff;font-size:15px}'+
   '#wowSong .wsv{width:200px;height:200px}#wowSong iframe{width:100%;height:100%;border:0;display:block}';
  document.head.appendChild(css);

  /* put the circle or the player in its corner; a bottom bar ad and the game's top bar stay clear */
  function place(el){
    el=el||(open?box:dot);if(!el)return;
    /* on a phone the open player starts at the top, so it stays off the buttons you play with */
    var c=corner;if(el===box&&innerWidth<760&&!get('wow-song-corner'))c='t'+corner.charAt(1);
    var W=document.documentElement.clientWidth||innerWidth,H=innerHeight,w=el.offsetWidth,h=el.offsetHeight,top=8,bottom=8;
    var ad=document.getElementById('wowAdBar');if(ad&&ad.offsetHeight)bottom=Math.max(bottom,H-ad.getBoundingClientRect().top+8);
    [].forEach.call(document.querySelectorAll('.wow-top,#wgNav'),function(n){var r=n.getBoundingClientRect();
      var x=c.charAt(1)==='l'?8:W-w-8;if(r.height&&r.top<80&&r.left<x+w&&r.right>x)top=Math.max(top,r.bottom+8)});
    el.style.setProperty('left',(c.charAt(1)==='l'?8:Math.max(8,W-w-8))+'px','important');
    el.style.setProperty('top',(c.charAt(0)==='t'?top:Math.max(8,H-h-bottom))+'px','important');
  }
  /* drag by the circle or the player's bar; it settles in the nearest corner. Returns true just after a drag. */
  function movable(el,handle){
    var s=null,moved=false;
    handle.addEventListener('pointerdown',function(e){
      if(e.button>0||(handle!==el&&e.target.closest('button,a')))return;
      var r=el.getBoundingClientRect();s={x:e.clientX,y:e.clientY,l:r.left,t:r.top};moved=false;
      try{handle.setPointerCapture(e.pointerId)}catch(x){}
    });
    handle.addEventListener('pointermove',function(e){
      if(!s)return;var dx=e.clientX-s.x,dy=e.clientY-s.y;
      if(!moved&&dx*dx+dy*dy<64)return;moved=true;
      el.style.setProperty('left',Math.max(0,Math.min(innerWidth-el.offsetWidth,s.l+dx))+'px','important');
      el.style.setProperty('top',Math.max(0,Math.min(innerHeight-el.offsetHeight,s.t+dy))+'px','important');
    });
    function end(){
      if(!s)return;s=null;if(!moved)return;
      var r=el.getBoundingClientRect();
      corner=(r.top+r.height/2<innerHeight/2?'t':'b')+(r.left+r.width/2<innerWidth/2?'l':'r');
      set('wow-song-corner',corner);place(el);
      setTimeout(function(){moved=false},0);
    }
    handle.addEventListener('pointerup',end);handle.addEventListener('pointercancel',end);
    return function(){return moved};
  }
  function api(){if(window.YT&&window.YT.Player)return;if(document.querySelector('script[src*="youtube.com/iframe_api"]'))return;var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
  function ready(f){var n=0;(function w(){if(window.YT&&window.YT.Player)return f();if(++n<80)setTimeout(w,150)})()}
  /* this game's song first, then the rest of its list in order, each song once, and round again;
     after shrinking to the circle it carries on from where it stopped */
  function queue(){
    var all=(LISTS[LIST]||'').split(' ').filter(Boolean),at=all.indexOf(FIRST),q=FIRST?[FIRST]:[];
    all.slice(at+1).concat(all.slice(0,at+1)).forEach(function(v){if(v!==FIRST)q.push(v)});
    queued=true;
    var from=resume?q.indexOf(resume.v):-1;
    if(q.length>1)p.loadPlaylist(q,from<0?0:from,from<0?0:resume.t);else p.loadPlaylist({listType:'playlist',list:LIST});
  }
  function loud(){try{p.setVolume(vol);if(muted)p.mute();else p.unMute()}catch(e){}}
  function play(){
    if(open)return;open=true;queued=false;played=false;api();
    var L=T[lang()]||T.en,d=box=document.createElement('div');d.id='wowSong';
    d.innerHTML='<div class="wsbar"><span class="wsgrip" title="'+L[0]+'">⠿</span>'+
      '<button type="button" data-a="pause" aria-label="Pause the song">⏸</button>'+
      (IOS?'':'<button type="button" data-a="down" aria-label="Song softer">−</button>')+'<button type="button" data-a="mute" aria-label="Mute the song">'+(muted?'🔇':'🔊')+'</button>'+
      (IOS?'':'<button type="button" data-a="up" aria-label="Song louder">+</button>')+
      '<a target="_blank" rel="noopener" aria-label="'+L[1]+'" title="'+L[1]+'" href="https://www.youtube.com/playlist?list='+LIST+'">↗</a>'+
      '<button type="button" data-a="min" aria-label="Shrink to a circle">✕</button></div><div class="wsv"><div></div></div>';
    document.body.appendChild(d);
    dot.style.display='none';
    movable(d,d.querySelector('.wsbar'));
    place(d);
    quiet();
    var mute=d.querySelector('[data-a=mute]'),pause=d.querySelector('[data-a=pause]');
    function icon(on){pause.textContent=on?'⏸':'▶';pause.setAttribute('aria-label',on?'Pause the song':'Play the song')}
    pause.onclick=function(){if(!p||!queued)return;try{if(pause.textContent==='⏸'){played=true;p.pauseVideo();icon(false)}else{p.playVideo();icon(true)}}catch(x){}};
    function turn(by){return function(){vol=Math.max(0,Math.min(100,vol+by));set('wow-song-vol',vol);muted=false;mute.textContent='🔊';loud()}}
    mute.onclick=function(){muted=!muted;mute.textContent=muted?'🔇':'🔊';loud()};
    if(!IOS){d.querySelector('[data-a=down]').onclick=turn(-10);d.querySelector('[data-a=up]').onclick=turn(10)}
    d.querySelector('[data-a=min]').onclick=function(){off(true);shrink()};
    ready(function(){
      if(box!==d)return;
      var bad=0,seen='';
      p=new window.YT.Player(d.querySelector('.wsv div'),{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0},events:{
        onReady:function(){loud();queue()},
        onStateChange:function(e){if(e.data===2)icon(false);else if(e.data===1)icon(true);if(e.data!==1||!queued)return;played=true;bad=0;try{p.setLoop(true);var v=p.getVideoData().video_id;if(v!==seen){seen=v;loud();if(window.WOWHit)WOWHit('mini-video-'+v)}}catch(x){}},
        onError:function(){if(queued&&++bad<6)try{p.nextVideo()}catch(e){}}
      }});
    });
  }
  function shrink(){
    if(!open)return;open=false;
    try{var v=p.getVideoData().video_id;if(v)resume={v:v,t:Math.floor(p.getCurrentTime()||0)}}catch(e){}
    try{p.destroy()}catch(e){}p=null;box.remove();box=null;
    dot.style.display='';place(dot);if(onClose)onClose();
  }
  /* the round button; games call show() and it stays small until the player taps it */
  function show(o){
    o=o||{};if(o.onClose)onClose=o.onClose;
    if(dot||!document.body)return;
    var L=T[lang()]||T.en;
    dot=document.createElement('button');dot.type='button';dot.id='wowSongDot';dot.textContent='♪';
    dot.setAttribute('aria-label',L[0]);dot.title=L[0];
    document.body.appendChild(dot);place(dot);
    var dragged=movable(dot,dot);
    dot.addEventListener('click',function(){if(!dragged()){off(false);play()}});
    setTimeout(place,800);
  }
  /* our song replaces a game's own background tune; the short game sounds stay */
  function quiet(){try{
    if(window.DK&&DK.startMusic){if(DK.stopMusic)DK.stopMusic();DK.startMusic=function(){}}
    if(typeof window.startMusic==='function'){if(window.stopMusic)stopMusic();window.startMusic=function(){}}
    if(typeof window.setMusic==='function'){var sm=window.setMusic;sm(false);window.setMusic=function(){sm(false)}}
  }catch(e){}}
  /* closed by the player: stay a circle on every game until the circle is tapped */
  function off(v){try{if(v===undefined)return sessionStorage.getItem('wow-song-off')==='1';if(v)sessionStorage.setItem('wow-song-off','1');else sessionStorage.removeItem('wow-song-off')}catch(e){return false}}
  /* browsers allow sound only after a tap, so the first tap on the game starts the song
     (not on the sound games, where it would only play muted). If the phone held it back, the next tap tries again. */
  function tap(e){
    var t=e.target;if(t&&t.closest&&t.closest('#wowGate,#wowSong,#wowSongDot,#wgNav,a,footer,form'))return;
    if(document.getElementById('wowGate'))return;
    if(!open){if(!QUIET[page]&&!off()){show();if(innerWidth>=760)play()}}
    else if(p&&queued&&!played)try{p.playVideo()}catch(x){}
  }
  /* a phone screen is too small to share: the player never opens by itself there, only when the round button is tapped; it pauses when the page is hidden */
  document.addEventListener('visibilitychange',function(){if(document.hidden&&p&&queued)try{p.pauseVideo()}catch(x){}});
  window.WOWSong={show:show,first:FIRST,list:LIST};
  addEventListener('pointerup',tap,true);
  /* a game inside its own frame (Road to Ayodhya): hear the taps there too */
  function frames(){[].forEach.call(document.querySelectorAll('iframe.rta-frame'),function(f){
    function on(){try{f.contentDocument.addEventListener('pointerup',tap,true)}catch(e){}}
    f.addEventListener('load',on);on()})}
  function start(){show();frames()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
  addEventListener('resize',function(){place()});
  api();
})();
