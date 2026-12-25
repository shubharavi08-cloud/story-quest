/* World of Wonders: our songs play beside every game, a new one each time a game is opened.
   <script src="songs.js" data-list="PLAYLIST_ID" defer></script>   (Ayyappa games use ayy-kit.js instead)
   Starts on the first tap. The video stays on screen (YouTube's rule): docked under the game on phones. */
(function(){
  var me=document.currentScript,LIST=(me&&me.getAttribute('data-list'))||'PLS77U4di8irM';
  if(window.AY||window!==window.top)return;
  var p=null,shown=false,played=false,muted=false;
  function get(k){try{return +localStorage.getItem(k)||0}catch(e){return 0}}
  function set(k,v){try{localStorage.setItem(k,String(v))}catch(e){}}
  function lang(){var l='';try{l=localStorage.getItem('sq_lang')||localStorage.getItem('jb_lang')||localStorage.getItem('wow-lang')||''}catch(e){}return l||document.documentElement.lang||'en'}
  var T={en:['Our songs','All songs ↗'],kn:['ನಮ್ಮ ಹಾಡುಗಳು','ಎಲ್ಲಾ ಹಾಡುಗಳು ↗'],hi:['हमारे गीत','सारे गीत ↗'],ta:['எங்கள் பாடல்கள்','எல்லாப் பாடல்களும் ↗'],te:['మా పాటలు','అన్ని పాటలు ↗']};
  var next=get('ay-list-at');set('ay-list-at',(next+1)%1000);

  var css=document.createElement('style');css.textContent=
   '#ayMini{position:fixed;right:10px;bottom:10px;z-index:75;width:min(356px,94vw);background:#150f33;border:2px solid #f6a723;border-radius:14px;overflow:hidden;box-shadow:0 14px 34px -10px #000;font:700 13px Mukta,"Noto Sans Kannada",system-ui,sans-serif;color:#fdf3dc}'+
   '#ayMini .v{height:200px}#ayMini iframe{width:100%;height:100%;border:0;display:block}'+
   '#ayMini .bar{display:flex;align-items:center;gap:6px;padding:4px 8px;background:#2a1f5c}#ayMini .bar span{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '#ayMini a{color:#ffd35a;text-decoration:none;white-space:nowrap}#ayMini button{all:unset;cursor:pointer;text-align:center;min-width:34px;line-height:34px;border-radius:10px;background:#ffffff1f}'+
   '@media(max-width:759px){#ayMini{left:0;right:0;bottom:0;width:100%;height:200px;border:0;border-radius:0;display:flex;flex-direction:row-reverse;align-items:stretch}'+
   '#ayMini .v{width:240px;height:200px;flex:none}#ayMini .bar{flex:1;min-width:0;background:none;flex-wrap:wrap;align-content:center;gap:8px;padding:6px 10px}#ayMini .bar span{flex:1 1 100%;white-space:normal}'+
   'html.wsong body .rta-frame{height:calc(100vh - 200px)!important;height:calc(100dvh - 200px)!important;min-height:0!important}'+
   'html.wsong body .dk-ov,html.wsong body .ov{bottom:200px}html.wsong body .dk-ov>*,html.wsong body .ov>*{max-height:calc(100vh - 228px)!important;max-height:calc(100dvh - 228px)!important;overflow-y:auto}'+
   'html.wsong body{padding-bottom:200px!important}html.wsong body .wow-top{display:none!important}html.w2.wsong body .dk-beat{bottom:208px!important}'+
   'html.w2.wsong body{padding-bottom:0!important}html.w2.wsong body #ayMini.dock{position:relative;height:200px!important}html.w2.wsong body #ayMini.dock .v{width:240px!important;height:200px}html.w2.wsong body .wrap{height:calc(100svh - 200px)!important}'+
   'html.w2.wsong body .w2-dim,html.w2.wsong body .w2-scr{bottom:200px}html.w2.wsong body .w2-sheet:not(.w2-end){max-height:calc(100svh - 212px)}}';
  document.head.appendChild(css);

  /* phones: shrink the game board just enough that it ends above the video */
  function fit(){
    var fr=document.querySelector('iframe.rta-frame');
    if(fr&&shown&&!fit.moved&&innerWidth<760){fit.moved=true;fr.scrollIntoView({block:'start'})}
    var s=document.querySelector('.wrap .stage')||document.querySelector('.stage');
    if(!s||document.documentElement.classList.contains('w2'))return;
    s.style.maxWidth='';s.style.marginLeft='';s.style.marginRight='';
    var tall=s.querySelector('canvas.st');if(tall)tall.style.height='';
    if(!shown||innerWidth>=760)return;
    /* boards with a set height get shorter; the others get narrower */
    if(tall){var top=Math.max(0,tall.getBoundingClientRect().top+scrollY),room=innerHeight-200-top-6;
      if(tall.offsetHeight>room)tall.style.height=Math.max(330,room)+'px';return}
    var r=s.getBoundingClientRect(),free=innerHeight-200-Math.max(0,r.top+scrollY)-6;
    if(r.height>free&&free>240){s.style.maxWidth=Math.floor(r.width*free/r.height)+'px';s.style.marginLeft=s.style.marginRight='auto'}
  }
  function api(){if(window.YT&&window.YT.Player)return;if(document.querySelector('script[src*="youtube.com/iframe_api"]'))return;var t=document.createElement('script');t.src='https://www.youtube.com/iframe_api';document.head.appendChild(t)}
  function ready(f){var n=0;(function w(){if(window.YT&&window.YT.Player)return f();if(++n<80)setTimeout(w,150)})()}
  function show(){
    if(shown||document.getElementById('ayMini'))return;shown=true;api();
    var L=T[lang()]||T.en,d=document.createElement('div');d.id='ayMini';d.className='dock';
    d.innerHTML='<div class="bar"><span>♪ '+L[0]+'</span><a target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list='+LIST+'">'+L[1]+'</a><button type="button" aria-label="Mute the song">🔊</button><button type="button" aria-label="Close the song">✕</button></div><div class="v"><div></div></div>';
    var wrap=document.querySelector('.wrap');
    if(innerWidth<760&&wrap&&document.documentElement.classList.contains('w2'))wrap.parentNode.insertBefore(d,wrap.nextSibling);else document.body.appendChild(d);
    document.documentElement.classList.add('wsong');
    quiet();
    var b=d.querySelectorAll('button');
    b[0].onclick=function(){muted=!muted;this.textContent=muted?'🔇':'🔊';try{muted?p.mute():p.unMute()}catch(e){}};
    b[1].onclick=function(){try{p.destroy()}catch(e){}p=null;d.remove();document.documentElement.classList.remove('wsong');shown=false;fit();done=true;dispatchEvent(new Event('resize'))};
    var key='ay-len-'+LIST,len=get(key)||6,at=next%len;
    ready(function(){
      p=new YT.Player(d.querySelector('.v div'),{width:'100%',height:'100%',playerVars:{playsinline:1,rel:0},events:{
        onReady:function(){p.setVolume(20);p.loadPlaylist({listType:'playlist',list:LIST,index:at});var v=20,iv=setInterval(function(){v+=5;if(v>=55)clearInterval(iv);try{p.setVolume(v)}catch(e){clearInterval(iv)}},600)},
        onStateChange:function(e){if(e.data===1){played=true;try{p.setLoop(true);var n=(p.getPlaylist()||[]).length;if(n)set(key,n);if(window.WOWHit)WOWHit('mini-video-'+p.getVideoData().video_id)}catch(x){}}}
      }});
    });
    setTimeout(function(){fit();dispatchEvent(new Event('resize'))},60);
  }
  /* our song replaces a game's own background tune; the short game sounds stay */
  function quiet(){try{
    if(window.DK&&DK.startMusic){if(DK.stopMusic)DK.stopMusic();DK.startMusic=function(){}}
    if(typeof window.startMusic==='function'){if(window.stopMusic)stopMusic();window.startMusic=function(){}}
    if(typeof window.setMusic==='function'){var sm=window.setMusic;sm(false);window.setMusic=function(){sm(false)}}
  }catch(e){}}
  var done=false;
  function tap(e){
    if(done)return;
    var t=e.target;if(t&&t.closest&&(t.closest('#wowGate')||t.closest('a')||t.closest('#wgNav')||t.closest('footer')||t.closest('form')))return;
    if(document.getElementById('wowGate'))return;
    if(!shown)show();else if(p&&!played)try{p.playVideo()}catch(x){}
  }
  addEventListener('pointerup',tap,true);
  /* a game inside its own frame (Road to Ayodhya): hear the taps there too */
  function frames(){[].forEach.call(document.querySelectorAll('iframe.rta-frame'),function(f){
    function on(){try{f.contentDocument.addEventListener('pointerup',tap,true)}catch(e){}}
    f.addEventListener('load',on);on()})}
  frames();
  addEventListener('resize',function(){if(shown)requestAnimationFrame(fit)});
  api();
})();
