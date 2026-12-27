/* World of Wonders: no songs or background music inside games (owner's decision, 27 Dec 2026).
   The song button and its player are gone. This file now only keeps each game's own background tune silent;
   short game sounds and voices stay. THEME and LISTS keep the YouTube ids for the site's other lists; nothing here opens or plays them.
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
(function(){
  if(window!==window.top)return;
  function no(){}
  /* the game's own background tune stays off; the short game sounds stay */
  function quiet(){
    if(window.DK&&DK.startMusic)DK.startMusic=no;if(window.AY)AY.musicOn=no;
    if(typeof window.startMusic==='function')window.startMusic=no;
    try{if(typeof musicGain!=='undefined'&&musicGain)musicGain.disconnect()}catch(e){}}
  quiet();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',quiet);else quiet();
})();
