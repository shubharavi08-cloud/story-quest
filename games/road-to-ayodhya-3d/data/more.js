/* Boards without end. Boards 1 to 9 are the hand-tuned ones in levels.js; from board 10 the same nine places come again,
   each time with new ladders, snakes and squares. A board is made from its number, so board 23 is always the same board.
   The rules for a good board are those of tools/gen_levels.py: nothing crosses, and the length of a game stays right. */
import {L} from './strings.js';
const PLAN=[[5,4,4,3,{s:4,t:3,b:1}],[5,5,4,3,{q:4,s:3,b:1,c:2}],[5,5,4,4,{m:4,t:2,c:2,s:2}],[5,6,4,4,{o:3,c:2,q:3,s:2,k:1}],[5,6,3,4,{m:4,c:3,s:2,q:2}],[4,6,3,5,{c:3,q:3,b:2,s:2,k:1}],[4,7,3,5,{t:4,c:2,q:2,s:2,k:1}],[4,7,3,5,{k:3,q:3,c:2,m:2,o:2}],[4,8,3,6,{s:2,t:2,q:3,m:2,b:1,c:3,k:2}]];
const rnd=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const at=n=>{const r=(n-1)/10|0,c=(n-1)%10;return[r%2?9-c:c,r]};
const near=(p,q,r)=>{const x=r[0]-q[0],y=r[1]-q[1],l=x*x+y*y,t=l?Math.max(0,Math.min(1,((p[0]-q[0])*x+(p[1]-q[1])*y)/l)):0;return Math.hypot(p[0]-q[0]-t*x,p[1]-q[1]-t*y)};
const ccw=(p,q,r)=>(r[1]-p[1])*(q[0]-p[0])>(q[1]-p[1])*(r[0]-p[0]);
const gap=(a,b,c,d)=>ccw(a,c,d)!==ccw(b,c,d)&&ccw(a,b,c)!==ccw(a,b,d)?0:Math.min(near(a,c,d),near(b,c,d),near(c,a,b),near(d,a,b));
function turns(J,R,N){let tot=0;for(let g=0;g<N;g++){let p=0;for(let k=0;p!==100&&k<900;k++){const v=1+(R()*6|0);let q=p+v;if(q>100)q=200-q;while(J[q])q=J[q];p=q;if(v!==6)tot++}}return tot/N}
function make(n,LEVELS){const li=n%9,lap=n/9|0,R=rnd(7001+n*131),ri=(a,b)=>a+(R()*(b-a+1)|0),bridge=!!LEVELS[li].bridge;
 /* how hard: up and down, a little longer with every journey; the plan of squares changes too, so a place never feels the same */
 const p=bridge?6:[3,5,1,6,2,7,4,8,0][(li+lap*2)%9],[nl,ns,ml,ms,sp]=PLAN[p],goal=Math.min(46,27+p*1.9+lap*.8);let best=null,bd=1e9;
 for(let tryN=0;tryN<(bridge||p>4?1600:400)&&bd>3;tryN++){const seg=[],used={},A=[],S=[];
  const add=(up,mr)=>{for(let k=0;k<300;k++){const a=up?ri(3,88):ri(14,98),[c,r]=at(a),dr=ri(mr>2?2:1,mr),rb=up?r+dr:r-dr;if(rb<0||rb>9)continue;const cb=Math.min(9,Math.max(0,c+ri(-3,3))),b=rb*10+(rb%2?9-cb:cb)+1;
    if(b===1||b===100||used[a]||used[b]||up&&rb===9&&b>97||Math.abs(cb-c)>dr*1.3+.5)continue;const pa=at(a),pb=at(b);if(seg.some(s=>gap(pa,pb,s[0],s[1])<1.05))continue;seg.push([pa,pb]);used[a]=used[b]=1;(up?A:S).push([a,b]);return true}return false};
  const o=[...Array(nl).fill(1),...Array(ns).fill(0)];for(let i=o.length-1;i>0;i--){const j=R()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}
  if(!o.every(u=>add(u,u?ml:ms)))continue;
  if(!S.some(s=>s[0]>70)||!A.some(l=>l[0]<30)||S.filter(s=>s[0]>90).length>(p<5?1:2)||p>4&&!S.some(s=>s[0]>90))continue;
  let br=null;if(bridge){const keep=A.length;if(!add(1,3))continue;br=A.splice(keep,1)[0];if(br[0]<30||br[0]>80)continue}
  const J={};A.concat(S).forEach(([a,b])=>J[a]=b);const d=Math.abs(turns(J,R,160)-goal);if(d<bd){bd=d;best={L:A.sort((a,b)=>a[0]-b[0]),S:S.sort((a,b)=>b[0]-a[0]),br,used}}}
 if(!best)return null;const Q={},busy=best.used,spec={...sp,g:lap>1?2:1};
 for(const k in spec)for(let c=0;c<spec[k];c++)for(let z=0;z<300;z++){const q=ri(4,97);if(busy[q]||Q[q]||Q[q-1]||Q[q+1]||k==='k'&&(q<26||q>84)||k==='g'&&(q<12||q>70))continue;Q[q]=k;break}
 return{L:best.L,S:best.S,sp:Q,bridge:best.br,off:bd}}
const M={};
export function boardAt(n,LEVELS){if(n<LEVELS.length)return LEVELS[n];if(M[n])return M[n];const b=LEVELS[n%9],lap=n/9|0;let q=null;for(let k=0;k<5&&!q;k++)q=make(n+k*9000,LEVELS);
 if(!q)return M[n]=b;const lv=Object.assign({},b,{L:q.L,S:q.S,sp:q.sp,twist:.2+.05*((n*7)%7),bot:Math.min(.9,b.bot+.03*lap),tints:LEVELS[(n+lap*4)%9].tints});delete lv.bridge;delete lv.need;if(q.bridge){lv.bridge=q.bridge;lv.need=3}
 const all=['bow','memory','order','team','deer','paths','dice2'];lv.games=q.bridge?['bridge',all[n%7]]:[all[n%7],all[(n+3)%7],all[(n+5)%7]];
 /* the two story squares, like attachStories does for the first nine */
 const busy=new Set([1,100,...q.L.flat(),...q.S.flat(),...(q.bridge||[]),...Object.keys(q.sp).map(Number)]);lv.stories=b.stories.map((s,k)=>{let m=k?68:30;while(busy.has(m))m++;busy.add(m);lv.sp[m]='y';return Object.assign({},s,{n:m})});return M[n]=lv}
/* words */
const W={en:{on:'The road goes on',onP:'Nine places, nine boards. Now the road starts again from Ayodhya, with new ladders and new snakes on every board.',lap:n=>`Journey ${n}`,g:'Shield',gd:'The next snake cannot bite you',gT:'🛡️ A shield! The next snake cannot bite you.',gU:'🛡️ The shield stopped the snake!',cert:(n,s)=>`🏆 Journey complete! ${n} finished these nine boards with ${s} of 27 stars.`},
 hi:{on:'रास्ता आगे भी है',onP:'नौ जगहें, नौ बोर्ड। अब रास्ता फिर अयोध्या से शुरू होता है, हर बोर्ड पर नई सीढ़ियों और नए साँपों के साथ।',lap:n=>`यात्रा ${n}`,g:'ढाल',gd:'अगला साँप आपको नहीं काट सकेगा',gT:'🛡️ ढाल मिली! अगला साँप आपको नहीं काट सकेगा।',gU:'🛡️ ढाल ने साँप को रोक दिया!',cert:(n,s)=>`🏆 यात्रा पूरी! ${n} ने ये नौ बोर्ड ${s}/27 तारों के साथ पूरे किए।`},
 kn:{on:'ದಾರಿ ಮುಂದುವರಿಯುತ್ತದೆ',onP:'ಒಂಬತ್ತು ಊರು, ಒಂಬತ್ತು ಹಲಗೆ. ಈಗ ದಾರಿ ಮತ್ತೆ ಅಯೋಧ್ಯೆಯಿಂದ ಶುರು, ಪ್ರತಿ ಹಲಗೆಯಲ್ಲೂ ಹೊಸ ಏಣಿ, ಹೊಸ ಹಾವು.',lap:n=>`ಪಯಣ ${n}`,g:'ಗುರಾಣಿ',gd:'ಮುಂದಿನ ಹಾವು ನಿಮ್ಮನ್ನು ಕಚ್ಚಲಾರದು',gT:'🛡️ ಗುರಾಣಿ ಸಿಕ್ಕಿತು! ಮುಂದಿನ ಹಾವು ನಿಮ್ಮನ್ನು ಕಚ್ಚಲಾರದು.',gU:'🛡️ ಗುರಾಣಿ ಹಾವನ್ನು ತಡೆಯಿತು!',cert:(n,s)=>`🏆 ಪಯಣ ಪೂರ್ಣ! ${n} ಈ ಒಂಬತ್ತು ಹಲಗೆಗಳನ್ನು 27ರಲ್ಲಿ ${s} ನಕ್ಷತ್ರಗಳೊಂದಿಗೆ ಮುಗಿಸಿದರು.`}};
for(const k in W){L[k].more=W[k];L[k].cert=W[k].cert;Object.assign(L[k].sqName||{},{g:W[k].g});Object.assign(L[k].sqDesc||{},{g:W[k].gd})}
