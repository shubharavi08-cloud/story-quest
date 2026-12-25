/* World of Wonders: "Temple festival" home page and new game pictures.
   Load right after the main script of index.html (it uses V, SECTIONS, gameList, route). */
(function(){
/* games upgraded in December 2026: show their new art everywhere on this page */
const LOOK=new Set('archery,catch-drops,climb-himalaya,deeparadhana,harihara-pairs,irumudi,japa-mala,light-after-darkness,lotus-pond,mandala-deepam,mountain-path,names-mala,navadurga-match,navakankari,pallanguzhi,sabari-yatra,sabarigiri-climb,sabarimala-jigsaw,samudra-manthan,saranam-echo,sharanam-steps,steps-puzzle,tiger-ride,way-home,carry-irumudi,pamba-lamps,pandalam-palace,lamp-of-dharma,ring-the-bell,light-cosmos,lions-ride,road-to-ayodhya,yamuna-thali'.split(','));
(window.WOW_GAMES||[]).forEach(g=>{if(LOOK.has(g.id))g.img='img/look/'+g.id+'.webp'});
const swap=()=>V.querySelectorAll('img[src^="img/games/"]').forEach(i=>{const m=i.getAttribute('src').match(/^img\/games\/([\w-]+)\.webp/);if(m&&LOOK.has(m[1]))i.setAttribute('src','img/look/'+m[1]+'.webp')});
new MutationObserver(swap).observe(V,{childList:true,subtree:true});

const ICON={
 play:'<path fill-rule="evenodd" d="M6 4h12a5 5 0 015 5l-.8 8.2a2.8 2.8 0 01-4.9 1.5L15 16H9l-2.3 2.7a2.8 2.8 0 01-4.9-1.5L1 9a5 5 0 015-5zm1 5H5v2h2v2h2v-2h2V9H9V7H7zm9.5-1a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z"/>',
 song:'<path d="M9 3l12-2v15.5a3.5 3 0 11-2-2.7V5.4L11 6.8v12.7a3.5 3 0 11-2-2.7z"/>',
 story:'<path d="M2 4c4-2 7-1 9 1v16c-2-2-5-3-9-1zM22 4c-4-2-7-1-9 1v16c2-2 5-3 9-1z"/>',
 maths:'<path fill-rule="evenodd" d="M5 2h14a2 2 0 012 2v16a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2zm1 3v4h12V5zm0 7v3h3v-3zm4.5 0v3h3v-3zm4.5 0v8h3v-8zm-9 5v3h3v-3zm4.5 0v3h3v-3z"/>'};
const icon=(href,k,label)=>`<a href="${href}"><span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[k]}</svg></span>${label}</a>`;

const oldHome=home;
home=function(){
  oldHome();                                   /* keeps the two promo cards exactly as they are */
  const ads=[...V.querySelectorAll('.xad2')];
  const G=gameList(), cat=c=>G.filter(g=>g.cat===c), one=id=>G.find(g=>g.id===id);
  const card=(href,img,name,sub)=>`<a class="tf-card" href="${href}"><img src="${img}" alt="" loading="lazy"><b>${name}</b><small>${sub}</small></a>`;
  const strip=L=>`<div class="tf-strip">${L.map(g=>`<a class="tf-g" href="${g.href}"><img src="${g.img}" alt="" loading="lazy">${g.name}</a>`).join('')}</div>`;
  const fest=(href,img,pos,title,line,cta,games)=>`<div class="tf-fest"><a class="tf-banner" href="${href}"><img src="${img}" alt="" loading="lazy" style="object-position:${pos}"><span class="txt"><span><strong>${title}</strong><em>${line}</em></span><span class="btn">${cta}</span></span></a>${strip(games)}</div>`;
  const coming=[...DASARA,...DASARA_MORE].filter(e=>e.game&&!e.play).length;
  const today=['tiger-ride','road-to-ayodhya','navadurga-match','chowka-bhara'].map(one).filter(Boolean)
    .map(g=>card(g.href,g.img,g.name,{ayyappa:'Ayyappa',deepavali:'Deepavali',dasara:'Dasara',traditional:'Traditional'}[g.cat]||'')).join('');
  const SUB={vedicmaths:`${cat('vedicmaths').length} maths games`,scamalert:'Watch and play',matchjourney:'Match folk art',traditional:'Chowka Bhara',thought:'A story and a shloka',songs:'Listen to bhajans',books:'Coming soon'};
  const more=SECTIONS.filter(s=>s.open&&SUB[s.k]).map(s=>card(s.href||'#'+s.k,s.img,s.name,SUB[s.k])).join('')
    +card('blog/','img/lamps.jpg','Blog','Stories and songs');
  V.innerHTML=`<div class="tf-home">
    ${continueTile()}
    <a class="tf-arch" href="ayyappa.html#games"><img src="img/ayyappa_hero.jpg" alt="Lord Ayyappa"><span class="cap"><small>Sabarimala season</small><strong>Ayyappa songs, stories and ${cat('ayyappa').length} games</strong><span class="btn">Play now</span></span></a>
    <nav class="tf-icons" aria-label="Sections">${icon('#games','play','Games')}${icon('#songs','song','Songs')}${icon('#deepavali','story','Stories')}${icon('vedic-maths/','maths','Maths')}</nav>
    <section class="tf-sec"><h2 class="tf-h">Play today</h2><div class="tf-grid">${today}</div><div class="tf-row"><button type="button" class="btn ghost" id="surprise">Surprise me</button></div></section>
    <section class="tf-sec" id="games"><h2 class="tf-h">Festivals</h2>
      ${fest('ayyappa.html','img/ayyappa_lamps.jpg','50% 8%','Ayyappa',`${cat('ayyappa').length} games for the holy steps`,'Open',cat('ayyappa'))}
      ${fest('#deepavali','img/celebrate.jpg','50% 40%','Deepavali',`8 stories · ${cat('deepavali').length} games`,'Watch &amp; play',cat('deepavali'))}
      ${fest('#dasara','img/look/banner-dasara.webp','50% 12%','Dasara · Navratri',`${cat('dasara').length} games ready${coming?` · ${coming} coming`:''}`,'Watch &amp; play',cat('dasara'))}
    </section>
    <section class="tf-sec"><h2 class="tf-h">Learn and discover</h2><div class="tf-grid">${more}</div></section>
    <div class="tf-ads"></div>
    <section class="tf-sec"><h2 class="tf-h">Coming soon</h2><div class="tf-soon">${SECTIONS.filter(s=>!s.open).map(s=>`<span>${s.name}</span>`).join('')}</div>
      <div class="tf-row"><a class="btn ghost" href="https://www.youtube.com/@WorldofWondersstudio" target="_blank" rel="noopener">Our YouTube channel</a></div></section>
  </div>`;
  const box=V.querySelector('.tf-ads');ads.forEach(a=>box.appendChild(a));
  V.querySelector('#surprise').onclick=surprise;
};
route();
})();
