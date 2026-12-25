/*META
{"key":"pandalam-palace","title":{"en":"Pandalam Palace","kn":"ಪಂದಳ ಅರಮನೆ","ta":"பந்தள அரண்மனை","te":"పందళ రాజభవనం"},
 "desc":"Pandalam Palace: a free Ayyappa season spot-the-difference game by World of Wonders Studio. Find what changed between two paintings of the palace where Manikanta grew up, and hear his story. English, Kannada, Tamil and Telugu.",
 "og":"Spot the differences at the Pandalam palace, where Manikanta grew up. Swamiye Sharanam!",
 "genre":["Puzzle","Educational"],"bg":"img/ayyappa/forest_crowd.jpg"}
META*/
const T=DK.t;
const L={
 title:{en:'Pandalam Palace',kn:'ಪಂದಳ ಅರಮನೆ',ta:'பந்தள அரண்மனை',te:'పందళ రాజభవనం'},
 storyT:{en:'The boy found by the Pamba',kn:'ಪಂಪಾ ತೀರದಲ್ಲಿ ಸಿಕ್ಕ ಮಗು',ta:'பம்பைக் கரையில் கிடைத்த குழந்தை',te:'పంబ ఒడ్డున దొరికిన బిడ్డ'},
 story:{en:['King <b>Rajasekhara</b> of Pandalam had no children. While hunting by the river Pamba, he found a baby boy with a bell (mani) around his neck. He named him <b>Manikanta</b> and raised him in the palace.','Two painters drew the palace, but the second one changed a few things. Find them all!'],
  kn:['ಪಂದಳದ ರಾಜ <b>ರಾಜಶೇಖರ</b>ನಿಗೆ ಮಕ್ಕಳಿರಲಿಲ್ಲ. ಪಂಪಾ ತೀರದಲ್ಲಿ ಬೇಟೆಗೆ ಹೋದಾಗ ಕೊರಳಲ್ಲಿ ಮಣಿ ಇದ್ದ ಗಂಡುಮಗು ಸಿಕ್ಕಿತು. ಅವನಿಗೆ <b>ಮಣಿಕಂಠ</b> ಎಂದು ಹೆಸರಿಟ್ಟು ಅರಮನೆಯಲ್ಲಿ ಬೆಳೆಸಿದ.','ಇಬ್ಬರು ಚಿತ್ರಕಾರರು ಅರಮನೆ ಬಿಡಿಸಿದರು, ಆದರೆ ಎರಡನೆಯವನು ಕೆಲವು ಬದಲಾಯಿಸಿದ. ಎಲ್ಲವನ್ನೂ ಹುಡುಕಿ!'],
  ta:['பந்தள மன்னன் <b>ராஜசேகரனுக்கு</b> குழந்தைகள் இல்லை. பம்பைக் கரையில் வேட்டையாடும்போது கழுத்தில் மணியுடன் ஒரு ஆண் குழந்தையைக் கண்டார். அவனுக்கு <b>மணிகண்டன்</b> என்று பெயரிட்டு அரண்மனையில் வளர்த்தார்.','இரண்டு ஓவியர்கள் அரண்மனையை வரைந்தனர், ஆனால் இரண்டாமவர் சிலவற்றை மாற்றிவிட்டார். அனைத்தையும் கண்டுபிடியுங்கள்!'],
  te:['పందళ రాజు <b>రాజశేఖరుడి</b>కి పిల్లలు లేరు. పంబ ఒడ్డున వేటకు వెళ్ళినప్పుడు మెడలో మణి ఉన్న మగబిడ్డ దొరికాడు. అతనికి <b>మణికంఠుడు</b> అని పేరు పెట్టి రాజభవనంలో పెంచాడు.','ఇద్దరు చిత్రకారులు రాజభవనం గీశారు, కానీ రెండో వాడు కొన్ని మార్చాడు. అన్నీ కనుగొనండి!']},
 how:{en:['Look at the two paintings of the palace.','Tap anything that is different, on either picture.','Find 5 differences in each of the 2 paintings. Stuck? A hint glows after a while.'],
  kn:['ಅರಮನೆಯ ಎರಡು ಚಿತ್ರಗಳನ್ನು ನೋಡಿ.','ಬೇರೆಯಾಗಿರುವುದನ್ನು ಯಾವುದೇ ಚಿತ್ರದಲ್ಲಿ ಮುಟ್ಟಿ.','ಪ್ರತಿ ಚಿತ್ರದಲ್ಲಿ 5 ವ್ಯತ್ಯಾಸ, ಒಟ್ಟು 2 ಚಿತ್ರ. ಸಿಗದಿದ್ದರೆ ಸ್ವಲ್ಪ ಹೊತ್ತಿನ ನಂತರ ಸುಳಿವು ಹೊಳೆಯುತ್ತದೆ.'],
  ta:['அரண்மனையின் இரண்டு ஓவியங்களைப் பாருங்கள்.','வேறுபட்ட எதையும் எந்தப் படத்திலும் தட்டுங்கள்.','ஒவ்வொரு ஓவியத்திலும் 5 வேறுபாடுகள், மொத்தம் 2 ஓவியங்கள். கிடைக்கவில்லையா? சிறிது நேரத்தில் குறிப்பு ஒளிரும்.'],
  te:['రాజభవనం రెండు చిత్రాలు చూడండి.','వేరుగా ఉన్నదేదైనా ఏ చిత్రంలోనైనా తాకండి.','ప్రతి చిత్రంలో 5 తేడాలు, మొత్తం 2 చిత్రాలు. దొరకకపోతే కాసేపటికి సూచన మెరుస్తుంది.']},
 found:{en:'Found',kn:'ಸಿಕ್ಕಿದ್ದು',ta:'கண்டவை',te:'దొరికినవి'},pic:{en:'Painting',kn:'ಚಿತ್ರ',ta:'ஓவியம்',te:'చిత్రం'},
 endT:{en:'Sharp eyes, little swami!',kn:'ಚುರುಕು ಕಣ್ಣು, ಪುಟ್ಟ ಸ್ವಾಮಿ!',ta:'கூர்மையான கண்கள், குட்டி சாமி!',te:'పదునైన కళ్ళు, చిన్న స్వామీ!'},
 endP:{en:'Every year before Makaravilakku, the sacred ornaments (Thiruvabharanam) are carried in a procession from the Pandalam palace to Sabarimala to adorn Swami.',kn:'ಪ್ರತಿ ವರ್ಷ ಮಕರವಿಳಕ್ಕಿನ ಮೊದಲು ಸ್ವಾಮಿಯನ್ನು ಅಲಂಕರಿಸಲು ಪವಿತ್ರ ಆಭರಣಗಳನ್ನು (ತಿರುವಾಭರಣ) ಪಂದಳ ಅರಮನೆಯಿಂದ ಮೆರವಣಿಗೆಯಲ್ಲಿ ಶಬರಿಮಲೆಗೆ ಒಯ್ಯುತ್ತಾರೆ.',ta:'ஒவ்வொரு ஆண்டும் மகரவிளக்குக்கு முன் சுவாமியை அலங்கரிக்கப் புனித ஆபரணங்கள் (திருவாபரணம்) பந்தள அரண்மனையிலிருந்து ஊர்வலமாக சபரிமலைக்குக் கொண்டு செல்லப்படுகின்றன.',te:'ప్రతి ఏటా మకరవిళక్కుకు ముందు స్వామిని అలంకరించడానికి పవిత్ర ఆభరణాలు (తిరువాభరణం) పందళ రాజభవనం నుండి ఊరేగింపుగా శబరిమలకు తీసుకెళ్తారు.'},
 shareText:{en:'I found all the differences at the Pandalam palace! Try it, Swamiye Sharanam:',kn:'ನಾನು ಪಂದಳ ಅರಮನೆಯ ಎಲ್ಲ ವ್ಯತ್ಯಾಸ ಹುಡುಕಿದೆ! ನೀವೂ ಆಡಿ, ಸ್ವಾಮಿಯೇ ಶರಣಂ:',ta:'நான் பந்தள அரண்மனையின் எல்லா வேறுபாடுகளையும் கண்டேன்! நீங்களும் விளையாடுங்கள், சுவாமியே சரணம்:',te:'నేను పందళ రాజభవనంలో అన్ని తేడాలూ కనుగొన్నాను! మీరూ ఆడండి, స్వామియే శరణం:'}
};
const W=480,H=760,SW=440,SH=300,X0=20,Y1=86,Y2=420;
/* two of our album paintings (a) and a changed copy of each (b), made by _tools/build_spot_difference.py */
const PIC=[1,2].map(n=>['a','b'].map(k=>{const i=new Image();i.src='img/pandalam-palace/'+k+n+'.webp';return i}));
/* every change: where it is in the painting (x, y, half width, half height) */
const DIFFS=[
 [['shawl',116,143,14,32],['star',306,18,12,12],['moon',196,24,16,16],['spire',327,32,9,14],['yellow',401,192,13,32],['roof',38,137,38,19],['cap',146,132,19,13],['star2',388,32,11,11],['flame',355,181,20,9]],
 [['star',289,38,14,14],['star2',50,32,14,14],['top',153,20,19,23],['lamp',261,210,10,13],['white',338,260,13,33],['spire',272,112,10,15],['leaves',412,30,30,32],['door',413,223,13,17],['palm',62,118,31,27]]];
function scene(cx,ox,oy,dif,lv){cx.save();cx.translate(ox,oy);cx.beginPath();cx.roundRect(0,0,SW,SH,16);cx.clip();const [a,b]=PIC[lv];
 cx.fillStyle='#1c1442';cx.fillRect(0,0,SW,SH);if(a.complete&&a.naturalWidth)cx.drawImage(a,0,0,SW,SH);
 if(b.complete&&b.naturalWidth)DIFFS[lv].forEach(d=>{if(!dif.includes(d[0]))return;cx.save();cx.beginPath();cx.ellipse(d[1],d[2],d[3]+3,d[4]+3,0,0,6.283);cx.clip();cx.drawImage(b,0,0,SW,SH);cx.restore()});
 cx.restore();cx.strokeStyle='rgba(255,211,90,.75)';cx.lineWidth=2;cx.beginPath();cx.roundRect(ox,oy,SW,SH,16);cx.stroke()}
function pickLevel(S){const pool=DIFFS[S.lv].slice().sort(()=>Math.random()-.5).slice(0,5);S.diffs=pool.map(d=>({k:d[0],x:d[1],y:d[2],rx:d[3],ry:d[4],f:false}));S.found=0;S.hintT=22}
function demo(x,w,h,t){x.fillStyle='#1c1442';x.fillRect(0,0,w,h);x.save();x.scale(.42,.42);scene(x,40,30,[],0);scene(x,560,30,['shawl'],0);x.restore();const on=(t%3)>1.2;if(on){x.strokeStyle='#7ee08a';x.lineWidth=4;x.beginPath();x.arc((560+116)*.42,(30+143)*.42,19,0,6.283);x.stroke()}AY.finger(x,(560+130)*.42,(30+165)*.42+20,(t%3)>1&&(t%3)<1.3)}
const api=AG.game({key:'pandalam-palace',art:'img/pandalam-palace/a1.webp',L,W,H,demo,demoH:180,video:{en:'hfIpmrnAiIk',kn:'hfIpmrnAiIk',ta:'hfIpmrnAiIk',te:'hfIpmrnAiIk'},music:{sa:146.83,scale:[0,2,4,7,9,12,14,16],tempo:.45},bokeh:false,
 init(S,a){S.lv=0;S.miss=0;S.hints=0;S.marks=[];pickLevel(S);hud(S)},
 down(p,S,a){if(S.wait)return;const inTop=p.y>Y1&&p.y<Y1+SH,inBot=p.y>Y2&&p.y<Y2+SH;if(!(inTop||inBot)||p.x<X0||p.x>X0+SW)return;const lx=p.x-X0,ly=p.y-(inTop?Y1:Y2);
  const near=d=>Math.hypot((d.x-lx)/(d.rx+10),(d.y-ly)/(d.ry+10)),d=S.diffs.filter(d=>!d.f&&near(d)<=1).sort((p,q)=>near(p)-near(q))[0];
  if(d){d.f=true;S.found++;S.hintT=22;DK.chime(S.found+2);a.burst(X0+d.x,Y1+d.y,'#7ee08a',10,.5);a.burst(X0+d.x,Y2+d.y,'#7ee08a',10,.5);
   if(S.found>=5){S.wait=true;if(S.lv===0)setTimeout(()=>{S.lv=1;pickLevel(S);S.wait=false;hud(S);DK.beat(`${T(L.pic)} 2 / 2`,'ayy-lamps',T(L.title))},1300);else{DK.win();a.finish(S.miss<=2&&S.hints===0?3:S.miss<=6?2:1,[`🔍 10 / 10`])}}}
  else{S.miss++;S.marks.push({x:p.x,y:p.y,t:.8});a.bad()}hud(S)},
 update(dt,S){S.hintT-=dt;if(S.hintT<0&&S.hintT>-dt*1.5)S.hints++;S.marks.forEach(m=>m.t-=dt);S.marks=S.marks.filter(m=>m.t>0)},
 draw(cx,t,S,a){const bg=cx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#16102e');bg.addColorStop(1,'#0e0a1a');cx.fillStyle=bg;cx.fillRect(0,0,W,H);
  scene(cx,X0,Y1,[],S.lv);scene(cx,X0,Y2,S.diffs.map(d=>d.k),S.lv);
  S.diffs.forEach(d=>{if(d.f){for(const y0 of [Y1,Y2]){cx.strokeStyle='#7ee08a';cx.lineWidth=4;cx.beginPath();cx.ellipse(X0+d.x,y0+d.y,d.rx+4,d.ry+4,0,0,6.283);cx.stroke()}}
   else if(S.hintT<0&&d===S.diffs.find(q=>!q.f)){cx.strokeStyle=`rgba(255,211,90,${.5+.5*Math.sin(t*6)})`;cx.lineWidth=3;cx.setLineDash([6,6]);cx.beginPath();cx.ellipse(X0+d.x,Y2+d.y,d.rx+10,d.ry+10,0,0,6.283);cx.stroke();cx.setLineDash([])}});
  S.marks.forEach(m=>AG.text(cx,'✕',m.x,m.y+8,26,'#ff6a5a',{alpha:m.t/.8}));
  AG.text(cx,`${T(L.pic)} ${S.lv+1} / 2   ·   ${T(L.found)} ${S.found} / 5`,W/2,56,22,'#ffe08a');
  AG.text(cx,'⇅',W/2,Y2-8,20,'rgba(255,224,138,.7)',{lw:0})}});
function hud(S){api.hud([['🔍 '+T(L.found),S.found+'/5'],['🖼 '+T(L.pic),(S.lv+1)+'/2']])}
