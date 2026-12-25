// Spelregels van Haags Blackjack. Los van het beeld, en klaar voor meer spelers (seats).
export const START=500,MAX=500
const rnd=n=>{const a=new Uint32Array(1),m=Math.floor(2**32/n)*n;do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n}
export const schud=()=>{const d=[];for(let i=0;i<6;i++)for(const q of'shdc')for(const v of['A','2','3','4','5','6','7','8','9','10','B','V','H'])d.push({v,q});for(let i=d.length-1;i>0;i--){const j=rnd(i+1);[d[i],d[j]]=[d[j],d[i]]}return d}
export const tel=h=>{let t=0,a=0;for(const{v}of h){if(v=='A'){a++;t+=11}else t+=+v||10}while(t>21&&a){t-=10;a--}return t}
export const bj=h=>h.length==2&&tel(h)==21
export const speler=(id,cash=START)=>({id,cash,bet:0,hand:[],klaar:false,uitslag:null,terug:0})
export const nieuw=seats=>({fase:'inzet',deck:schud(),dealer:[],seats,beurt:-1})
export function zetIn(s,i,n){const p=s.seats[i];if(s.fase!='inzet'||p.cash<n||p.bet+n>MAX)return false;p.cash-=n;p.bet+=n;return true}
export function wis(s,i){const p=s.seats[i];if(s.fase!='inzet')return;p.cash+=p.bet;p.bet=0}
const pak=s=>s.deck.pop()
export function deel(s){const m=s.seats.filter(p=>p.bet);if(s.fase!='inzet'||!m.length)return false;if(s.deck.length<78)s.deck=schud()
for(let r=0;r<2;r++){for(const p of m)p.hand.push(pak(s));s.dealer.push(pak(s))}s.fase='spel';for(const p of m)p.klaar=bj(p.hand);if(bj(s.dealer))for(const p of m)p.klaar=true;volgende(s);return true}
function volgende(s){s.beurt=s.seats.findIndex(p=>p.bet&&!p.klaar);if(s.beurt<0)bank(s)}
const mag=(s,i)=>s.fase=='spel'&&s.beurt==i
export function kaart(s,i){if(!mag(s,i))return false;const p=s.seats[i];p.hand.push(pak(s));if(tel(p.hand)>=21)p.klaar=true;volgende(s);return true}
export function pas(s,i){if(!mag(s,i))return false;s.seats[i].klaar=true;volgende(s);return true}
export const kanDubbel=(s,i)=>mag(s,i)&&s.seats[i].hand.length==2&&s.seats[i].cash>=s.seats[i].bet
export function dubbel(s,i){if(!kanDubbel(s,i))return false;const p=s.seats[i];p.cash-=p.bet;p.bet*=2;p.hand.push(pak(s));p.klaar=true;volgende(s);return true}
function bank(s){const m=s.seats.filter(p=>p.bet);if(m.some(p=>tel(p.hand)<=21&&!bj(p.hand)))while(tel(s.dealer)<17)s.dealer.push(pak(s))
const d=tel(s.dealer),db=bj(s.dealer);for(const p of m){const t=tel(p.hand),b=bj(p.hand);let u,x;if(t>21){u='kapot';x=0}else if(b&&!db){u='blackjack';x=2.5}else if(db&&!b){u='verlies';x=0}else if(d>21){u='bankkapot';x=2}else if(t>d){u='winst';x=2}else if(t==d){u='gelijk';x=1}else{u='verlies';x=0}p.uitslag=u;p.terug=p.bet*x;p.cash+=p.terug}s.fase='klaar';s.beurt=-1}
export function opnieuw(s){for(const p of s.seats){p.bet=0;p.hand=[];p.klaar=false;p.uitslag=null;p.terug=0}s.dealer=[];s.fase='inzet'}
