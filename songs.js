/* World of Wonders: one song player for every game.
   Each game starts on its own theme song, then runs on through that theme's album or playlist in order,
   each song once, and round again. The box sits in the corner (a strip under the game on phones),
   starts soft so the game's sounds stay louder, and can be turned down, muted or closed.
   YouTube asks that the video stays on screen and is at least 200 x 200.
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
  var p=null,shown=false,queued=false,played=false,done=false,muted=!!QUIET[page],onClose=null,fitMoved=false;
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
  var vol=get('wow-song-vol')===null?20:+get('wow-song-vol')||0;
  /* iPhone and iPad ignore volume set by a page, so the - and + buttons are left out there */
  var IOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function lang(){var l=get('sq_lang')||get('jb_lang')||get('wow-lang')||document.documentElement.lang||'en';return l}
  var T={en:['Our songs','All ↗'],kn:['ನಮ್ಮ ಹಾಡು','ಎಲ್ಲಾ ↗'],hi:['हमारे गीत','सारे ↗'],ta:['எங்கள் பாடல்','எல்லாம் ↗'],te:['మా పాటలు','అన్నీ ↗']};

  var css=document.createElement('style');css.textContent=
   '#ayMini{position:fixed;right:8px;bottom:8px;z-index:75;box-sizing:content-box;width:200px;margin:0;background:#150f33;border:2px solid #f6a723;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px -10px #000;font:700 12px/1.3 Mukta,"Noto Sans Kannada",system-ui,sans-serif;color:#fdf3dc}'+
   '#ayMini .v{width:200px;height:200px}#ayMini iframe{width:100%;height:100%;border:0;display:block}'+
   '#ayMini .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px;padding:4px;background:#2a1f5c}'+
   '#ayMini .bar span{flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:4px}'+
   '#ayMini a{color:#ffd35a;text-decoration:none;white-space:nowrap;padding-right:4px}#ayMini .br{flex:1 0 100%;height:0}'+
   '#ayMini button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;width:42px;line-height:30px;border-radius:9px;background:#ffffff1f;color:#fff;font-size:15px}'+
   '#ayMini button:focus-visible{outline:2px solid #ffd35a}'+
   '@media(min-width:760px){html.wside body{padding-right:220px!important}html.wside .w2-scr,html.wside .w2-dim,html.wside .ov,html.wside .dk-ov,html.wside #app,html.wside #wmap,html.wside #gate,html.wside #ov{right:220px!important}}'+
   'html.wbot #ayMini{left:0;right:0;bottom:0;width:100%;height:200px;border:0;border-radius:0;display:flex;flex-direction:row-reverse;align-items:stretch}'+
   'html.wbot #ayMini .v{flex:none}html.wbot #ayMini .bar{flex:1;min-width:0;background:none;align-content:center;justify-content:center;gap:8px;padding:6px 8px;font-size:14px}html.wbot #ayMini .bar span{flex:1 1 100%;white-space:normal;text-align:center}html.wbot #ayMini a{flex:1 0 100%;text-align:center}'+
   'html.wbot #ayMini button{line-height:38px}'+
   'html.wsong.wbot body .rta-frame{height:calc(100vh - 200px)!important;height:calc(100dvh - 200px)!important;min-height:0!important}'+
   'html.wsong.wbot body .dk-ov,html.wsong.wbot body .ov{bottom:200px}html.wsong.wbot body .dk-ov>*,html.wsong.wbot body .ov>*{max-height:calc(100vh - 228px)!important;max-height:calc(100dvh - 228px)!important;overflow-y:auto}'+
   'html.wsong.wbot body{padding-bottom:200px!important}html.wsong.wbot body .wow-top{display:none!important}html.w2.wsong.wbot body .dk-beat{bottom:208px!important}'+
   'html.w2.wsong.wbot body{padding-bottom:0!important}html.w2.wsong.wbot body #ayMini.dock{position:relative;height:200px!important}html.w2.wsong.wbot body #ayMini.dock .v{width:200px!important;height:200px}html.w2.wsong.wbot body .wrap{height:calc(100svh - 200px)!important}'+
   'html.w2.wsong.wbot body .w2-dim,html.w2.wsong.wbot body .w2-scr{bottom:200px}html.w2.wsong.wbot body .w2-sheet:not(.w2-end){max-height:calc(100svh - 212px)}';
  document.head.appendChild(css);

  /* Where the box goes. Phones: a strip under the game. The full-screen games keep a narrow centred column,
     so the box stays in the corner when there is room beside it. Other pages move over when the box would cover them. */
  function place(){
    var h=document.documentElement;h.classList.remove('wside','wbot');
    if(!shown)return;
    var w2=h.classList.contains('w2');
    if(innerWidth<760||(w2&&(innerWidth-Math.min(innerWidth,innerHeight*.56))/2<210)){h.classList.add('wbot');return}
    if(w2)return;
    var w=document.querySelector('.wrap,#app');
    if(!w||w.getBoundingClientRect().right>innerWidth-214)h.classList.add('wside');
  }
  /* phones: shrink the game board just enough that it ends above the video */
  function fit(){
    var fr=document.querySelector('iframe.rta-frame');
    var bot=document.documentElement.classList.contains('wbot');
    if(fr&&shown&&!fitMoved&&bot){fitMoved=true;fr.scrollIntoView({block:'start'})}
    var s=document.querySelector('.wrap .stage')||document.querySelector('.stage');
    if(!s||document.documentElement.classList.contains('w2'))return;
    s.style.maxWidth='';s.style.marginLeft='';s.style.marginRight='';
    var tall=s.querySelector('canvas.st');if(tall)tall.style.height='';
    if(!shown||!bot)return;
    /* boards with a set height get shorter; the others get narrower */
    if(tall){var top=Math.max(0,tall.getBoundingClientRect().top+scrollY),room=innerHeight-200-top-6;
      if(tall.offsetHeight>room)tall.style.height=Math.max(330,room)+'px';return}
    var r=s.getBoundingClientRect(),free=innerHeight-200-Math.max(0,r.top+scrollY)-6;
    if(r.height>free&&free>240){s.style.maxWidth=Math.floor(r.width*free/r.height)+'px';s.style.marginLeft=s.style.marginRight='auto'}
  }
  function api(){if(window.YT&&window.YT.Player)return;if(document.querySelector('script[src*="youtube.com/iframe_api"]'))return;var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
  function ready(f){var n=0;(function w(){if(window.YT&&window.YT.Player)return f();if(++n<80)setTimeout(w,150)})()}
  /* this game's song first, then the rest of its list in order, each song once, and round again */
  function queue(){
    var all=(LISTS[LIST]||'').split(' ').filter(Boolean),at=all.indexOf(FIRST),q=FIRST?[FIRST]:[];
    all.slice(at+1).concat(all.slice(0,at+1)).forEach(function(v){if(v!==FIRST)q.push(v)});
    queued=true;
    if(q.length>1)p.loadPlaylist(q,0);else p.loadPlaylist({listType:'playlist',list:LIST});
  }
  function loud(){try{p.setVolume(vol);if(muted)p.mute();else p.unMute()}catch(e){}}
  function show(o){
    o=o||{};if(o.onClose)onClose=o.onClose;
    if(shown||document.getElementById('ayMini'))return;shown=true;done=false;queued=false;played=false;api();
    var L=T[lang()]||T.en,d=document.createElement('div');d.id='ayMini';d.className='dock';
    d.innerHTML='<div class="bar"><span>♪ '+L[0]+'</span><a target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list='+LIST+'">'+L[1]+'</a><i class="br"></i>'+
      (IOS?'':'<button type="button" data-a="down" aria-label="Song softer">−</button>')+'<button type="button" data-a="mute" aria-label="Mute the song">'+(muted?'🔇':'🔊')+'</button>'+
      (IOS?'':'<button type="button" data-a="up" aria-label="Song louder">+</button>')+'<button type="button" data-a="x" aria-label="Close the song">✕</button></div><div class="v"><div></div></div>';
    var wrap=document.querySelector('.wrap');
    place();
    if(document.documentElement.classList.contains('wbot')&&wrap&&document.documentElement.classList.contains('w2'))wrap.parentNode.insertBefore(d,wrap.nextSibling);else document.body.appendChild(d);
    document.documentElement.classList.add('wsong');
    quiet();
    var mute=d.querySelector('[data-a=mute]');
    function turn(by){return function(){vol=Math.max(0,Math.min(100,vol+by));set('wow-song-vol',vol);muted=false;mute.textContent='🔊';loud()}}
    mute.onclick=function(){muted=!muted;mute.textContent=muted?'🔇':'🔊';loud()};
    if(!IOS){d.querySelector('[data-a=down]').onclick=turn(-10);d.querySelector('[data-a=up]').onclick=turn(10)}
    d.querySelector('[data-a=x]').onclick=function(){try{p.destroy()}catch(e){}p=null;d.remove();document.documentElement.classList.remove('wsong','wside','wbot');shown=false;done=true;fit();dispatchEvent(new Event('resize'));if(onClose)onClose()};
    ready(function(){
      var bad=0,seen='';
      p=new YT.Player(d.querySelector('.v div'),{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0},events:{
        onReady:function(){loud();queue()},
        onStateChange:function(e){if(e.data!==1||!queued)return;played=true;bad=0;try{p.setLoop(true);var v=p.getVideoData().video_id;if(v!==seen){seen=v;loud();if(window.WOWHit)WOWHit('mini-video-'+v)}}catch(x){}},
        onError:function(){if(queued&&++bad<6)try{p.nextVideo()}catch(e){}}
      }});
    });
    setTimeout(function(){place();fit();dispatchEvent(new Event('resize'))},60);
  }
  /* our song replaces a game's own background tune; the short game sounds stay */
  function quiet(){try{
    if(window.DK&&DK.startMusic){if(DK.stopMusic)DK.stopMusic();DK.startMusic=function(){}}
    if(typeof window.startMusic==='function'){if(window.stopMusic)stopMusic();window.startMusic=function(){}}
    if(typeof window.setMusic==='function'){var sm=window.setMusic;sm(false);window.setMusic=function(){sm(false)}}
  }catch(e){}}
  function tap(e){
    if(done)return;
    var t=e.target;if(t&&t.closest&&(t.closest('#wowGate')||t.closest('a')||t.closest('#wgNav')||t.closest('#ayMini')||t.closest('footer')||t.closest('form')))return;
    if(document.getElementById('wowGate'))return;
    if(!shown)show();else if(p&&queued&&!played)try{p.playVideo()}catch(x){}
  }
  window.WOWSong={show:show,first:FIRST,list:LIST};
  addEventListener('pointerup',tap,true);
  /* a game inside its own frame (Road to Ayodhya): hear the taps there too */
  function frames(){[].forEach.call(document.querySelectorAll('iframe.rta-frame'),function(f){
    function on(){try{f.contentDocument.addEventListener('pointerup',tap,true)}catch(e){}}
    f.addEventListener('load',on);on()})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',frames);else frames();
  addEventListener('resize',function(e){if(shown&&e.isTrusted)requestAnimationFrame(function(){place();fit()})});
  api();
})();
