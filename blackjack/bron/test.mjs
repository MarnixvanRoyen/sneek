import*as E from'./engine.mjs';import a from'assert'
const h=s=>s.split(' ').map(v=>({v,q:'s'}));a.equal(E.tel(h('A H')),21);a(E.bj(h('A 10')));a.equal(E.tel(h('A A 9')),21);a.equal(E.tel(h('A A 9 5')),16);a.equal(E.tel(h('H V B')),30);a.equal(E.schud().length,312)
const run=(deck,f,bet=10)=>{const s=E.nieuw([E.speler('a')]);E.zetIn(s,0,bet);s.deck=[...Array(100).fill({v:'2',q:'s'}),...h(deck).reverse()];E.deel(s);f?.(s);return s}
let s=run('A 9 H 8');a.equal(s.seats[0].cash,515);a.equal(s.seats[0].uitslag,'blackjack')
s=run('A A H H');a.equal(s.seats[0].cash,500);s=run('9 A H H');a.equal(s.seats[0].cash,490);a.equal(s.fase,'klaar')
s=run('10 10 6 7 H',s=>E.kaart(s,0));a.equal(s.seats[0].uitslag,'kapot');a.equal(s.dealer.length,2)
s=run('6 10 5 6 H H',s=>E.dubbel(s,0));a.equal(s.seats[0].cash,520)
s=run('10 10 9 9',s=>E.pas(s,0));a.equal(s.seats[0].uitslag,'gelijk')
s=E.nieuw([E.speler('a'),E.speler('b')]);a(!E.zetIn(s,0,600));let inz=0,ret=0,n=0
for(let k=0;k<200000;k++){for(const i of[0,1]){s.seats[i].cash=1000;E.zetIn(s,i,10)}E.deel(s);while(s.fase=='spel'){const i=s.beurt,t=E.tel(s.seats[i].hand),d=E.tel([s.dealer[0]]);if((t==11||t==10&&d<10)&&E.kanDubbel(s,i))E.dubbel(s,i);else if(t<12||t<17&&d>6)E.kaart(s,i);else E.pas(s,i)}for(const p of s.seats){inz+=10;ret+=p.cash-1000;n++}E.opnieuw(s)}
console.log('ok; huisvoordeel',(-ret/inz*100).toFixed(2)+'%')
