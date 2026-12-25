/* World of Wonders home page: one card per set, its songs as tabs, then its games.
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
const songsOf=k=>{try{return ((SONGS.find(g=>g.k===k)||{}).items||[]).filter(s=>!s.from||Date.now()>=Date.parse(s.from)).map(s=>({name:s.t,ids:[s.yt]}))}catch(e){return []}};
const joined=(name,L)=>({name,ids:L.flatMap(x=>x.ids||[])});
function sets(){
  const G=gameList(), cat=c=>G.filter(g=>g.cat===c), nav=songsOf('navratri');
  return [
   {id:'ayyappa',short:'Ayyappa',name:'Ayyappa · Sabarimala season',img:'img/ayyappa_hero.jpg',pos:'50% 22%',what:'Ayyappa song albums, then games on his story and the Sabarimala pilgrimage.',href:'ayyappa.html',open:'Stories and songs',
    tabs:[list('Ayyappa collection','PLS77U4di8irM','UOGXzfLW8vc'),list('Album 2026','PLOUCdp5YDy-Q','qpoNL3ovpIY'),list('Mandala Pooja','PLT4_hdkzNIfk','OwmL_YRGo1s'),list('Makara Jyothi','PLWKeNSXRAx1w','j7Ey9b1Wn4U'),list('Pilgrim path · ಪೆರುವಳಿ','PLc6nG7U4q6EM','GGs99yxK47Q'),list('Ayyappa stories · ಕನ್ನಡ','PLbpjmfj6GFso','ov11Bo5TvrQ')],games:cat('ayyappa')},
   {id:'dasara',past:true,short:'Dasara',name:'Dasara · Navratri',img:'img/dasara/navadurga.jpg',pos:'50% 4%',what:'A song or story for each of the nine nights of Maa Durga, then their games.',href:'#dasara',open:'Watch day by day',
    tabs:[list('Navratri 2026 · all songs and stories','PLWhcZy7RCIhk','vly8tt2I7Js'),...nav],games:cat('dasara'),soon:[...DASARA,...DASARA_MORE].filter(e=>e.game&&!e.play).length},
   {id:'deepavali',past:true,short:'Deepavali',name:'Deepavali',img:'img/ayodhya.jpg',pos:'50% 50%',what:'Lakshmi bhajans and Diya’s stories, then the games.',href:'#deepavali',open:'Watch and play',
    tabs:[list('Lakshmi bhajans','PLY-WJTm-aVW4','Cf-DJ1Z4EKQ'),list('Diya’s stories · English','PLSGc72_SX6FQ','MzVcueVUos8'),list('ಕಥೆಗಳು · ಕನ್ನಡ','PLXr8q7jebt14','GFDDA8vcGnk'),list('कहानियाँ · हिंदी','PLUEIX2-ULyhg','yjNlnXLQzcM')],games:cat('deepavali')},
   {id:'rajyotsava',past:true,short:'Rajyotsava',name:'Kannada Rajyotsava',img:'https://i.ytimg.com/vi/hjmwTk5WPKc/hqdefault.jpg',pos:'50% 50%',what:'Songs for Karnataka’s birthday.',
    tabs:[list('Rajyotsava album','PLGBFO4BIjuYQ','FREzz3AOWq8')],games:[]},
   {id:'devotion',short:'Devotion',name:'Daily devotion',img:'img/thought/tile.jpg',pos:'50% 30%',what:'Songs for each weekday, Shiva hymns and saints’ songs.',
    tabs:[list('Weekday songs · ಕನ್ನಡ','PLPyA8deMXko8','vVYSq8Ba7MY'),list('Thursday albums','PLWU_uC_yePV4','TSU16s7iZzI'),list('Nirvana Shatakam · ಕನ್ನಡ','PLdBDtboXXLS4','QFOsaW-UNp0'),list('निर्वाण षट्कम् · हिंदी','PLLVIblVf8-FM','GWjqwkBmFNQ'),list('Shiva Sutras · ಕನ್ನಡ','PLFRx3oTSE8jI','f10KU0Xq7EQ'),list('Friday Shloka','PLGNRrK2rymHs','JSKJcQuO9kM'),list('ದಾಸರ ಪದಗಳು · Dasa songs','PLEmkD0GYQomg','se41d3jmqw8'),joined('Saints’ songs',songsOf('saints'))],games:[]},
   {id:'heart',short:'Songs',name:'Songs for the heart',img:'img/celebrate.jpg',pos:'50% 50%',what:'Kannada bhavageethe and Hindi songs of memory.',
    tabs:[list('ಭಾವದ ಬೆಳಕು · ಕನ್ನಡ','PLWNdU8umIaOs','dw9SZ9mvnQg'),list('Purana Sandook','PLQoBCJZs0aXE','qvAHe7jjFLo'),list('तेरी याद में · हिंदी','PLGoZ-0ETg-WY','v3zKDUQSsMk')],games:[]},
   {id:'maths',short:'Maths',name:'Vedic Maths',img:'img/vm_tile.jpg',pos:'50% 40%',what:'Quick mental maths games for Class 6 to 10.',href:'vedic-maths/',open:'Open lessons',tabs:[],games:cat('vedicmaths')},
   {id:'scam',short:'Scam Alert',name:'Scam Alert',img:'jagruth-bharath/img/tile.jpg',pos:'50% 40%',what:'Real scam cases with Mauna the owl: watch, then spot the trick.',href:'jagruth-bharath/',open:'Watch the cases',tabs:[],games:cat('scamalert')},
   {id:'india',short:'Board games',name:'Games of India',img:'img/games/chowka-bhara.webp',pos:'50% 50%',what:'A cowrie board game from our grandparents, a sweet shop puzzle and a folk art matching journey.',tabs:[],
    games:[...cat('traditional'),{id:'match-journey',name:'Diya’s Bharat Yatra',href:'match-journey/',img:'img/games/match-journey.webp',kind:'Tile matching'}]},
   {id:'thought',short:'Thought',name:'A Thought a Day',img:'img/thought/tile.jpg',pos:'50% 50%',what:'One story, one shloka and one small step each day.',href:'thought.html',open:'Read today’s',tabs:[list('All thoughts','PLOBn2iwv2ds4','LTFrzRDaWLA')],games:[]},
   {id:'books',short:'Books',name:'Books',img:'img/book_vm1_cover.jpg',pos:'50% 18%',what:'Vedic Maths, workbooks with your child’s name, puzzle books and more.',href:'books.html',open:'See the books',tabs:[],games:[]},
   {id:'blog',short:'Blog',name:'Blog',img:'img/lamps.jpg',pos:'50% 50%',what:'Stories, song words and festival guides to read.',href:'blog/',open:'Read the blog',tabs:[],games:[]}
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

function songBlock(s){
  if(!s.tabs.length)return '';
  const q=(t,i)=>{const key=s.id+':'+i;QUEUE[key]=t;return key};
  const albums=[], singles=[];
  s.tabs.forEach((t,i)=>(t.list||t.name.endsWith('songs’')||t.name.includes('Saints')?albums:singles).push([t,q(t,i)]));
  if(!albums.length&&singles.length>1){const all=joined('All songs',singles.map(x=>x[0]));albums.push([all,q(all,'all')])}
  const rows=albums.map(([t,key])=>`<div class="al"><button type="button" class="st" data-q="${key}"><i aria-hidden="true">▶</i>${t.name}</button>${t.list?`<a class="yt" href="https://www.youtube.com/watch?v=${t.first}&list=${t.list}" target="_blank" rel="noopener">${/stor|ಕಥೆ|कहानि|thought/i.test(t.name)?'Play all on YouTube':'Play all songs on YouTube'}</a>`:''}</div>`).join('');
  const many=singles.length>8;
  const pills=singles.map(([t,key],i)=>`<button type="button" class="st${many&&i>5?' more':''}" data-q="${key}"><i aria-hidden="true">▶</i>${t.name}</button>`).join('');
  return `<div class="set-part songs"><h4>${s.id==='thought'?'Videos':'Songs'} <small>tap a name and it keeps playing here</small></h4><div class="albums">${rows}</div>${singles.length?`<div class="tabs">${pills}${many?`<button type="button" class="st toggle" data-more>Show all ${singles.length} songs</button>`:''}</div>`:''}</div>`;
}
function gameBlock(s){
  if(!s.games.length)return '';
  const n=s.games.length;
  return `<div class="set-part games"><h4>Games <small>${n} game${n>1?'s':''}${n>3?'<span class="swipe"> · swipe to see all</span>':''}${s.soon?` · ${s.soon} more coming`:''}</small></h4><div class="gstrip">${s.games.map(g=>
    `<a class="gi" href="${g.href}"><img src="${g.img}" alt="" loading="lazy"><b>${g.name}</b><small>${g.kind||KIND[g.id]||(g.cat==='vedicmaths'?'Maths game':g.cat==='scamalert'?'Detective game':'Game')}</small></a>`).join('')}</div></div>`;
}
function setCard(s){
  const head=`<span class="set-pic"><img src="${s.img}" alt="" loading="lazy" style="object-position:${s.pos}"></span>`;
  return `<article class="set${s.tabs.length?'':s.games.length?' nosongs':' bare'}" id="set-${s.id}">${s.href?`<a href="${s.href}" aria-label="${s.name}">${head}</a>`:head}
    <div class="set-head"><div><h3>${s.name}</h3><p>${s.what}</p></div>${s.href?`<a class="btn" href="${s.href}">${s.open}</a>`:''}</div>
    ${songBlock(s)}${gameBlock(s)}</article>`;
}

/* festivals that are over go to the end; their songs and games stay open */
try{const OVER=['navratri','rajyotsava','deepavali'];SONGS.sort((a,b)=>OVER.includes(a.k)-OVER.includes(b.k))}catch(e){}

const oldHome=home;
home=function(){
  oldHome();   /* keeps the welcome tile, the two app cards and the story strip exactly as they were */
  const cont=V.querySelector('.cont'), ads=[...V.querySelectorAll('.xad2')], tail=[...V.querySelectorAll('.hero,.worlds')];
  const S=sets(), now=S.filter(s=>!s.past), past=S.filter(s=>s.past), soon=SECTIONS.filter(x=>!x.open).map(x=>`<span>${x.name}</span>`).join('');
  V.innerHTML=`<section id="games" class="sets">
    <div class="sets-h"><span class="eyebrow">Songs · Stories · Games</span><h2>Open a world of wonder</h2><p class="lede">Choose a set. Play its songs, then its games.</p>
      <p class="truth">Games free to play · Books sold separately · English, हिंदी, ಕನ್ನಡ</p>
      <button type="button" class="btn ghost" id="surprise">🎲 Surprise me</button></div>
    <nav class="jump" aria-label="Jump to a set">${now.map(s=>`<button type="button" data-go="set-${s.id}">${s.short}</button>`).join('')}<button type="button" data-go="past">Past festivals</button></nav>
    <div class="set-list">${now.map(setCard).join('')}</div>
    <div class="past-h" id="past"><h3>Past festivals</h3><p>Back next year. Their songs and games still open.</p></div>
    <div class="set-list">${past.map(setCard).join('')}</div>
    <div class="soon"><h4>Coming soon</h4><div>${soon}</div></div>
  </section>`;
  const sec=V.querySelector('.sets');
  if(cont&&!/^#(dv|ds-)/.test(cont.getAttribute('href')))V.insertBefore(cont,sec);   /* no welcome tile for a festival that is over */
  ads.concat(tail).forEach(x=>V.appendChild(x));
  const pool=now.flatMap(s=>s.games).filter(g=>!g.gate).map(g=>g.href);
  V.querySelector('#surprise').onclick=()=>{location.href=pool[Math.floor(Math.random()*pool.length)]};
  const start=V.querySelector('.hero a.btn[href="#deepavali"]');if(start){start.href='ayyappa.html';start.textContent='Start with Ayyappa'}
  const scene=V.querySelector('.hero .art .scene');if(scene){scene.src='img/ayyappa_hero.jpg';scene.alt='Swami Ayyappa at Sabarimala'}
  V.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.go).scrollIntoView({behavior:'smooth'}));
  V.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{V.querySelectorAll('.st.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
    const s=b.closest('.set').querySelector('h3').textContent;play(b.dataset.q,s+' · '+b.textContent.replace('▶',''))});
  V.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const t=b.closest('.tabs');t.classList.toggle('open');b.textContent=t.classList.contains('open')?'Show fewer':`Show all ${t.querySelectorAll('.st:not(.toggle)').length} songs`});
};
route();
})();
