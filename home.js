/* World of Wonders home page, arranged in four groups: Songs, Games, Stories, Books and blog.
   Songs > category (Devotional, Songs of the heart, Rajyotsava) > pick a god > that god's albums and songs.
   Load after the main script of index.html (it uses V, SONGS, gameList, continueTile, surprise, setMusic, route). */
(function(){
/* clearer game pictures */
const LOOK=new Set('archery,carry-irumudi,catch-drops,climb-himalaya,deeparadhana,harihara-pairs,irumudi,japa-mala,lamp-of-dharma,light-after-darkness,light-cosmos,lions-ride,lotus-pond,mandala-deepam,mountain-path,names-mala,navadurga-match,navakankari,pallanguzhi,pamba-lamps,pandalam-palace,ring-the-bell,road-to-ayodhya,sabari-yatra,sabarigiri-climb,sabarimala-jigsaw,samudra-manthan,saranam-echo,sharanam-steps,steps-puzzle,tiger-ride,way-home,yamuna-thali'.split(','));
(window.WOW_GAMES||[]).forEach(g=>{if(LOOK.has(g.id))g.img='img/look/'+g.id+'.webp'});

/* what each game is, in two or three words */
const KIND={'road-to-ayodhya':'Snakes and ladders','samudra-manthan':'Churning game','lagori':'Ball throw game','archery':'Archery game','pallanguzhi':'Cowrie board game','catch-drops':'Catching game','navakankari':'Strategy board game','yamuna-thali':'Memory cards','finale':'Quiz and rangoli',
'navadurga-match':'Sliding puzzle','climb-himalaya':'Jumping game','japa-mala':'Pattern game','ring-the-bell':'Timing game','light-cosmos':'Join the stars','lotus-pond':'Hopping puzzle','lions-ride':'Draw the road','light-after-darkness':'Maze game',
'sabari-yatra':'Running game','irumudi':'Packing game','sharanam-steps':'Rhythm game','mandala-deepam':'Daily quiz','tiger-ride':'Jumping game','carry-irumudi':'Balance game','mountain-path':'Path puzzle','pamba-lamps':'Steering game','steps-puzzle':'Picture puzzle','way-home':'Memory game','harihara-pairs':'Sorting game','deeparadhana':'Aarti circles','lamp-of-dharma':'Good choices','sabarigiri-climb':'Walking adventure','saranam-echo':'Music memory','pandalam-palace':'Find the difference','sabarimala-jigsaw':'Jigsaw puzzle','names-mala':'108 names chanting',
'chowka-bhara':'Cowrie board game','modak-merge':'Sweet merge puzzle'};

/* albums (YouTube playlists) and single songs */
const list=(name,id,first)=>({name,list:id,first});
const one=(name,id)=>({name,ids:[id]});
const songsOf=k=>{try{return ((SONGS.find(g=>g.k===k)||{}).items||[]).filter(s=>!s.from||Date.now()>=Date.parse(s.from)).map(s=>({name:s.t,ids:[s.yt]}))}catch(e){return []}};
const thumb=id=>`https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/* Devotional songs, one button for each god. Seasons that are over sit towards the end. */
function gods(){
  return [
   {id:'ayyappa',short:'Ayyappa',name:'Swami Ayyappa',img:'img/ayyappa_hero.jpg',pos:'50% 22%',href:'ayyappa.html',open:'Ayyappa page',
    lists:[list('All Ayyappa songs','PLS77U4di8irM','UOGXzfLW8vc'),list('Ayyappa Album 2026','PLOUCdp5YDy-Q','qpoNL3ovpIY'),list('Album 3 · Mandala Pooja','PLT4_hdkzNIfk','OwmL_YRGo1s'),list('Album 4 · Pilgrim path','PLc6nG7U4q6EM','GGs99yxK47Q'),list('Album 5 · Makara Jyothi','PLWKeNSXRAx1w','j7Ey9b1Wn4U')],
    songs:[one('తెలుగు · Telugu jukebox','OU2SqH6iktk'),one('தமிழ் · Tamil jukebox','MXp8coE-cFA'),one('മലയാളം · Malayalam jukebox','_oPo80L_Ktk')]},
   {id:'shiva',short:'Shiva',name:'Shiva',img:thumb('GYXA58mC2eY'),
    lists:[list('Nirvana Shatakam · ಕನ್ನಡ','PLdBDtboXXLS4','QFOsaW-UNp0'),list('निर्वाण षट्कम् · हिंदी','PLLVIblVf8-FM','GWjqwkBmFNQ')],
    songs:[one('ಸೋಮವಾರ ಆಲ್ಬಮ್ · 33 min','8RlF52-tFfc'),one('ಶಿವನ ನೆನೆದರೆ ಸಾಕು','GYXA58mC2eY'),one('ನಿನ್ನ ದಾಸನ ದಾಸ','3Vg2gr8Mqb4'),one('ಮನದ ದೀಪ','CbsAOtDOtPY'),one('ಬಡವ ನಾನು','3W0zNB8riss'),one('ಲಾಲಿ ಶಿವ ಶಂಕರ','ICloeJXS724'),one('ಗಂಗಾಧರ ದರ್ಶನ','25h0mj5Wdao'),one('ನಂದಿ ಹರ ಹರ','vhL1FzIB79c'),one('ನೀಲಕಂಠ','44u1y1vcOYY'),one('ಬಿಲ್ವದಳ','-F1unHWr4nY'),one('ಅಮ್ಮನ ಕಾರ್ತೀಕ ದೀಪ','q8FNozE3FK4')]},
   {id:'lakshmi',short:'Lakshmi',name:'Lakshmi',img:thumb('gBK-SGv_CkM'),
    lists:[list('Lakshmi bhajans · Deepavali','PLY-WJTm-aVW4','Cf-DJ1Z4EKQ'),list('Friday Shloka','PLGNRrK2rymHs','JSKJcQuO9kM')],
    songs:[one('ಶುಕ್ರವಾರ ಆಲ್ಬಮ್ · 28 min','gBK-SGv_CkM'),one('108 नाम · हिंदी','0XkpE5ACYj8'),one('108 ನಾಮ · ಕನ್ನಡ','YE4N82lUPqE'),one('ಬೆಳಗಲಿ ದೀಪ','se41d3jmqw8'),one('कमलमुखि','Uv1SA1I2LnE')]},
   {id:'rayaru',short:'Raghavendra',name:'Raghavendra Swamy',img:thumb('a-5hjabDZL4'),
    lists:[list('Thursday albums','PLWU_uC_yePV4','TSU16s7iZzI')],
    songs:[one('ರಾಯರ ಹಾಡುಗಳು · 7 songs','a-5hjabDZL4'),one('ಕರೆದರೆ ಬರುವ ಕಲ್ಪವೃಕ್ಷ','TSU16s7iZzI'),one('ಸಿಹಿ ಸಿಹಿ ಪ್ರಸಾದ','ICiYmj_15gw')]},
   {id:'sai',short:'Sai Baba',name:'Shirdi Sai Baba',img:thumb('vVYSq8Ba7MY'),lists:[],
    songs:[one('ಸಾಯಿ ನಾಮವೇ ನೆರಳು','vVYSq8Ba7MY'),one('ಗುರುವಾರ ಆಲ್ಬಮ್ · 17 min','Ulws2s0CPzk')]},
   {id:'hanuman',short:'Hanuman',name:'Hanuman',img:thumb('sM-DwoOoXHo'),lists:[],
    songs:[one('ಮಂಗಳವಾರ ಆಲ್ಬಮ್ · 21 min','NWbZz36-0Pc'),one('ಜಯ ಹನುಮಂತ','sM-DwoOoXHo'),one('ಹನುಮಾನ್ ಚಾಲೀಸಾ · ಅರ್ಥ ಸಹಿತ 1','X6mSM-5z9p4')]},
   {id:'ganesha',short:'Ganesha',name:'Ganesha',img:thumb('r9jLG_E8MHY'),lists:[],songs:[one('ಕಡಲ ತೀರದ ಗಣಪ','r9jLG_E8MHY')]},
   {id:'shani',short:'Shani',name:'Shani Dev',img:thumb('uAAIYy-uPKM'),lists:[],songs:[one('ಶನಿವಾರ ಆಲ್ಬಮ್ · 12 min','Mz2MK2KEq7s'),one('ಶನಿದೇವ ಕರುಣಿಸು','uAAIYy-uPKM')]},
   {id:'gowri',short:'Gowri',name:'Mangala Gowri',img:thumb('J8tuOKUbTso'),lists:[],songs:[one('ಮಂಗಳ ಗೌರಿ ಮನೆಗೆ ಬಾರೆ','J8tuOKUbTso')]},
   {id:'durga',short:'Durga',name:'Durga · Navratri',img:'img/dasara/navadurga.jpg',pos:'50% 4%',href:'#dasara',open:'Day by day',
    lists:[list('Navratri 2026 · all songs and stories','PLWhcZy7RCIhk','vly8tt2I7Js')],songs:songsOf('navratri')},
   {id:'saints',short:'Saints',name:'Saints’ songs',img:thumb('m6Vml3Vmbak'),
    lists:[list('ದಾಸರ ಪದಗಳು · Dasa songs','PLEmkD0GYQomg','se41d3jmqw8')],
    songs:[one('ಆಚಾರವಿಲ್ಲದ ನಾಲಿಗೆ · Purandara Dasa','m6Vml3Vmbak'),one('ಕಳಬೇಡ ಕೊಲಬೇಡ · Basavanna','HI6SFdi_Rfk'),one('ಏಕೆ ಮನವೇ · Gita song','GvV_FnnKU2M')]},
   {id:'week',short:'All weekdays',name:'Weekday songs',img:thumb('YmBxjjq_Olg'),
    lists:[list('A god for each day · ಕನ್ನಡ','PLPyA8deMXko8','vVYSq8Ba7MY')],
    songs:[one('ಭಾನುವಾರ · ಮೂಡಣದ ಬೆಳಕೇ (Surya)','YmBxjjq_Olg')]}
  ];
}
const heart={id:'heart',name:'Songs of the heart',what:'Kannada bhavageethe and Hindi songs of love and memory.',
  lists:[list('ಭಾವದ ಬೆಳಕು · ಕನ್ನಡ ಭಾವಗೀತೆ','PLWNdU8umIaOs','dw9SZ9mvnQg'),list('Purana Sandook · memory songs','PLQoBCJZs0aXE','qvAHe7jjFLo'),list('तेरी याद में · हिंदी','PLGoZ-0ETg-WY','v3zKDUQSsMk')],
  songs:[one('Bas Paanch Minute · husband and wife','DEObQURQNYc')]};
const rajya=()=>({id:'rajyotsava',name:'Kannada Rajyotsava',what:'Songs for Karnataka’s birthday, 1 November.',
  lists:[list('Rajyotsava album','PLGBFO4BIjuYQ','FREzz3AOWq8')],songs:songsOf('rajyotsava')});

/* Games, one button for each kind */
function gameKinds(){
  const G=gameList(), cat=c=>G.filter(g=>g.cat===c);
  return [
   {id:'g-hanuman',short:'Hanuman',name:'Learn Hanuman Chalisa by playing',img:'img/games/hanuman-chalisa.webp',href:'hanuman-chalisa/',open:'Play',
    games:[{id:'hanuman-chalisa',name:'Hanuman Chalisa Game',href:'hanuman-chalisa/',img:'img/games/hanuman-chalisa.webp',kind:'Listen and arrange'}]},
   {id:'g-ayyappa',short:'Ayyappa',name:'Ayyappa’s Sabarimala Yatra',img:'img/ayyappa_hero.jpg',pos:'50% 22%',href:'ayyappa.html',open:'Ayyappa page',games:cat('ayyappa')},
   {id:'g-board',short:'Desi games',name:'Games of Bharat',img:'img/games/chowka-bhara.webp',href:'traditional-indian-games.html',open:'Their history',
    games:[...cat('traditional'),{id:'match-journey',name:'Diya’s Bharat Yatra',href:'match-journey/',img:'img/games/match-journey.webp',kind:'Tile matching'}]},
   {id:'g-maths',short:'Vedic Maths',name:'Vedic Maths Fun',img:'img/vm_tile.jpg',pos:'50% 40%',href:'vedic-maths/',open:'Open lessons',games:cat('vedicmaths')},
   {id:'g-scam',short:'Scam Alert',name:'Scam Alert Detective',img:'jagruth-bharath/img/tile.jpg',pos:'50% 40%',href:'jagruth-bharath/',open:'Watch the cases',games:cat('scamalert')},
   {id:'g-dasara',short:'Navratri',name:'Navratri Nine Nights',img:'img/dasara/navadurga.jpg',pos:'50% 4%',href:'#dasara',open:'Day by day',games:cat('dasara'),soon:[...DASARA,...DASARA_MORE].filter(e=>e.game&&!e.play).length},
   {id:'g-deepavali',short:'Deepavali',name:'Deepavali Diya Trail',img:'img/ayodhya.jpg',href:'#deepavali',open:'Diya’s journey',games:cat('deepavali')}
  ];
}

/* Stories and videos */
function storyKinds(){
  return [
   {id:'s-thought',short:'A Thought a Day',name:'A Thought a Day',img:'img/thought/tile.jpg',href:'thought.html',open:'Read today’s',
    lists:[list('All thoughts and Gita stories','PLOBn2iwv2ds4','LTFrzRDaWLA'),list('It’s My Way · choosing your path','PLGFvWTgBYAGY','GvV_FnnKU2M')],songs:[one('Hanuman Jayanti story · English','VliyzIrpX8E')]},
   {id:'s-ayyappa',short:'Ayyappa',name:'Ayyappa stories',img:'img/ayyappa_steps.jpg',href:'ayyappa-stories.html',open:'Read the stories',
    lists:[list('ಮಣಿಕಂಠನ ಕಥೆಗಳು · ಕನ್ನಡ','PLbpjmfj6GFso','ov11Bo5TvrQ'),list('Ayyappa Bhajan Kathe · ಕನ್ನಡ','PLD4ckoXbS3rg','Smd_yrZvu4M')],
    songs:[one('The arrow that chose Sabarimala · English','AFTevYBb_vY'),one('41 days like monks · English','PQ6QZaZA74M'),one('Ayyappa and Vavar · English','sM0FmjZD80M')]},
   {id:'s-shiva',short:'Shiva Sutras',name:'Shiva Sutra talks',img:thumb('f10KU0Xq7EQ'),
    lists:[list('Shiva Sutras · ಕನ್ನಡ','PLFRx3oTSE8jI','f10KU0Xq7EQ'),list('शिव सूत्र · हिंदी','PLLXJ6_6bvTO0','LuIh-bJW1RY')],songs:[]},
   {id:'s-scam',short:'Scam Alert',name:'Mauna’s scam stories',img:'jagruth-bharath/img/tile.jpg',href:'jagruth-bharath/',open:'All cases',
    lists:[list('ಮೌನ ಸರಣಿ · ಕನ್ನಡ','PLMwIa4U5wkYg','T9o-p41DzJo'),list('मौना सीरीज़ · हिंदी','PLDKUXObzok5Y','Dhc87zqpmlw'),list('Mauna Series · English','PLYCPfJFI0FZg','ZBeYkkRE-1I')],songs:[]},
   {id:'s-art',short:'Art & rangoli',name:'Art and rangoli',img:thumb('gHBzcSVhBr0'),
    lists:[list('Watch it form · Indian art','PLZW3a60Q7ahA','WVxmAMvKoOg'),list('Step-by-step rangoli','PLWdNHZhSnBT0','gHBzcSVhBr0')],songs:[]},
   {id:'s-deepavali',short:'Deepavali',name:'Deepavali stories',img:'img/ayodhya.jpg',href:'#deepavali',open:'Diya’s journey',
    lists:[list('Diya’s stories · English','PLSGc72_SX6FQ','MzVcueVUos8'),list('ದೀಪಾವಳಿ ಕಥೆಗಳು · ಕನ್ನಡ','PLXr8q7jebt14','GFDDA8vcGnk'),list('दीवाली की कहानियाँ · हिंदी','PLUEIX2-ULyhg','yjNlnXLQzcM')],songs:[]}
  ];
}

/* one player at the bottom: the songs keep playing, one after another */
const QUEUE={};
function play(key,label){
  const t=QUEUE[key];if(!t)return;
  try{if(musicOn)setMusic(false)}catch(e){}
  const base='autoplay=1&rel=0&playsinline=1&loop=1';
  const src=t.list?`https://www.youtube.com/embed/videoseries?list=${t.list}&${base}`
    :`https://www.youtube.com/embed/${t.ids[0]}?${base}&playlist=${[...t.ids.slice(1),t.ids[0]].join(',')}`;
  let d=document.getElementById('wow-player');
  if(!d){d=document.createElement('div');d.id='wow-player';document.body.appendChild(d)}
  d.innerHTML=`<div class="wp-bar"><b></b><button type="button" aria-label="Stop the songs">✕</button></div><iframe title="Songs" src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  d.querySelector('b').textContent=label;
  d.querySelector('button').onclick=()=>{d.remove();document.body.classList.remove('wp-on');V.querySelectorAll('.st.on').forEach(x=>x.classList.remove('on'))};
  document.body.classList.add('wp-on');
}

function listRows(s,all){
  const q=(t,i)=>{const key=s.id+':'+i;QUEUE[key]=t;return key};
  const rows=s.lists.map((t,i)=>`<div class="al"><button type="button" class="st" data-q="${q(t,i)}"><i aria-hidden="true">▶</i>${t.name}</button><a class="yt" href="https://www.youtube.com/watch?v=${t.first}&list=${t.list}" target="_blank" rel="noopener">${all}</a></div>`).join('');
  const many=s.songs.length>8;
  const pills=s.songs.map((t,i)=>`<button type="button" class="st${many&&i>5?' more':''}" data-q="${q(t,'s'+i)}"><i aria-hidden="true">▶</i>${t.name}</button>`).join('');
  return `${rows?`<div class="albums">${rows}</div>`:''}${pills?`<div class="tabs">${pills}${many?`<button type="button" class="st toggle" data-more data-n="${s.songs.length}">Show all ${s.songs.length}</button>`:''}</div>`:''}`;
}
function gameGrid(s){
  return `<div class="ggrid">${s.games.map(g=>
    `<a class="gi" href="${g.href}"><img src="${g.img}" alt="" loading="lazy"><b>${g.name}</b><small>${g.kind||KIND[g.id]||(g.cat==='vedicmaths'?'Maths game':g.cat==='scamalert'?'Detective game':'Game')}</small></a>`).join('')}</div>${s.soon?`<p class="more-soon">${s.soon} more coming</p>`:''}`;
}
/* a row of picture buttons; the one tapped shows its own list below */
function picker(items,label,body){
  return `<div class="pick" role="tablist" aria-label="${label}">${items.map((s,i)=>`<button type="button" role="tab" class="pk${i?'':' on'}" aria-selected="${!i}" data-pane="pane-${s.id}"><img src="${s.img}" alt="" loading="lazy"${s.pos?` style="object-position:${s.pos}"`:''}><span>${s.short}</span></button>`).join('')}</div>
  ${items.map((s,i)=>`<div class="pane" role="tabpanel" id="pane-${s.id}" data-name="${s.name}"${i?' hidden':''}><div class="pane-h"><h5>${s.name}</h5>${s.href?`<a class="btn" href="${s.href}">${s.open}</a>`:''}</div>${body(s)}</div>`).join('')}`;
}
const cat=(title,what,inner,name)=>`<div class="cat"${name?` data-name="${name}"`:''}><div class="cat-h"><h4>${title}</h4><p>${what}</p></div>${inner}</div>`;
function bare(id,name,img,pos,what,href,open){
  return `<article class="set bare" id="set-${id}"><a href="${href}" aria-label="${name}"><span class="set-pic"><img src="${img}" alt="" loading="lazy" style="object-position:${pos}"></span></a>
    <div class="set-head"><div><h3>${name}</h3><p>${what}</p></div><a class="btn" href="${href}">${open}</a></div></article>`;
}

/* festivals that are over go to the end; their songs and games stay open */
try{const OVER=['navratri','rajyotsava','deepavali'];SONGS.sort((a,b)=>OVER.includes(a.k)-OVER.includes(b.k))}catch(e){}

const oldHome=home;
home=function(){
  oldHome();   /* keeps the welcome tile, the two app cards and the story strip exactly as they were */
  const cont=V.querySelector('.cont'), ads=[...V.querySelectorAll('.xad2')], tail=[...V.querySelectorAll('.hero,.worlds')];
  const D=gods(), GK=gameKinds(), ST=storyKinds(), soon=SECTIONS.filter(x=>!x.open).map(x=>`<span>${x.name}</span>`).join('');
  const ngames=GK.reduce((n,k)=>n+k.games.length,0);
  const songRows=s=>listRows(s,'Play all on YouTube');
  const menu=[['songs','🎵','Songs','Devotional and more'],['games','🎮','Games',ngames+' games'],['stories','📖','Stories','Videos to watch'],['books','📚','Books & blog','Read and learn']];
  const head=(emo,t)=>`<h3 class="grp-h">${emo} ${t}</h3>`;
  V.innerHTML=`<section id="games" class="sets">
    <div class="sets-h"><span class="eyebrow">Songs · Stories · Games</span><h2>Open a world of wonder</h2><p class="lede">Pick Songs, Games, Stories or Books.</p>
      <p class="truth">Games free to play · Books sold separately · English, हिंदी, ಕನ್ನಡ</p>
      <button type="button" class="btn ghost" id="surprise">🎲 Surprise me</button></div>
    <nav class="menu" aria-label="What would you like">${menu.map(([id,emo,t,sub])=>`<button type="button" data-go="grp-${id}"><b><span aria-hidden="true">${emo}</span> ${t}</b><small>${sub}</small></button>`).join('')}</nav>
    <div class="grp" id="grp-songs">${head('🎵','Songs')}
      ${cat('Devotional songs','Choose a god, then tap a song. It keeps playing here.',picker(D,'Devotional songs by god',songRows))}
      ${cat(heart.name,heart.what,songRows(heart),heart.name)}
      ${(r=>cat(r.name,r.what,songRows(r),r.name))(rajya())}
    </div>
    <div class="grp" id="grp-games">${head('🎮','Games')}
      ${cat('Play and enjoy','Pick a world, then tap a game.',picker(GK,'Games by set',gameGrid))}
    </div>
    <div class="grp" id="grp-stories">${head('📖','Stories and videos')}
      ${cat('Watch and listen','Choose a set, then tap a story.',picker(ST,'Stories by set',s=>listRows(s,'Play all on YouTube')))}
    </div>
    <div class="grp" id="grp-books">${head('📚','Books and blog')}
      <div class="set-list">${bare('books','Books','img/book_vm1_cover.jpg','50% 18%','Vedic Maths, workbooks with your child’s name, puzzle books and more.','books.html','See the books')}
      ${bare('blog','Blog','img/lamps.jpg','50% 50%','Stories, song words and festival guides to read.','blog/','Read the blog')}</div>
    </div>
    <div class="soon"><h4>Coming soon</h4><div>${soon}</div></div>
  </section>`;
  const sec=V.querySelector('.sets');
  if(cont&&!/^#(dv|ds-)/.test(cont.getAttribute('href')))V.insertBefore(cont,sec);   /* no welcome tile for a festival that is over */
  ads.concat(tail).forEach(x=>V.appendChild(x));
  const pool=GK.filter(k=>!/dasara|deepavali/.test(k.id)).flatMap(k=>k.games).filter(g=>!g.gate).map(g=>g.href);
  V.querySelector('#surprise').onclick=()=>{location.href=pool[Math.floor(Math.random()*pool.length)]};
  const start=V.querySelector('.hero a.btn[href="#deepavali"]');if(start){start.href='ayyappa.html';start.textContent='Start with Ayyappa'}
  const scene=V.querySelector('.hero .art .scene');if(scene){scene.src='img/ayyappa_hero.jpg';scene.alt='Swami Ayyappa at Sabarimala'}
  V.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go).scrollIntoView({behavior:'smooth'}));
  V.querySelectorAll('[data-pane]').forEach(b=>b.onclick=()=>{const c=b.closest('.cat');
    c.querySelectorAll('.pk').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});
    c.querySelectorAll('.pane').forEach(x=>x.hidden=x.id!==b.dataset.pane)});
  V.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{V.querySelectorAll('.st.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
    const s=b.closest('.pane,.cat').dataset.name;play(b.dataset.q,s+' · '+b.textContent.replace('▶',''))});
  V.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const t=b.closest('.tabs');t.classList.toggle('open');b.textContent=t.classList.contains('open')?'Show fewer':`Show all ${b.dataset.n}`});
};
route();
})();
