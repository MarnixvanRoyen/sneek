import * as T from 'three';import{RoomEnvironment}from'three/examples/jsm/environments/RoomEnvironment.js'
import*as E from'./engine.js';import{cv,hall,marks,top,side,card,back}from'./art.js';import{gevel}from'./gevel.js';import*as net_ from'./net.js'
const $=i=>document.getElementById(i),eur=n=>'€ '+n.toLocaleString('nl-NL',{minimumFractionDigits:n%1?2:0}),wacht=ms=>new Promise(r=>setTimeout(r,stil?0:ms)),stil=matchMedia('(prefers-reduced-motion:reduce)').matches
let op={};try{op=JSON.parse(localStorage.getItem('haags-blackjack'))||{}}catch{}
const geld=n=>typeof n=='number'&&isFinite(n)&&n>=0
const s=E.nieuw([E.speler('ik',geld(op.cash)?op.cash:E.START)]),ik=s.seats[0];let best=geld(op.best)?op.best:E.START,vorige=0,bezig=false,geluid=op.geluid!==false
let net=null;const bewaar=()=>{if(!net){best=Math.max(best,ik.cash);op.cash=ik.cash;op.best=best}try{localStorage.setItem('haags-blackjack',JSON.stringify({...op,geluid}))}catch{}}
// geluid
let ac;const tik=(f,d,v,n)=>{if(!geluid)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume();const t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(ac.destination);let o;if(n){const b=ac.createBuffer(1,ac.sampleRate*d,ac.sampleRate),q=b.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1;o=ac.createBufferSource();o.buffer=b;const l=ac.createBiquadFilter();l.type='bandpass';l.frequency.value=f;o.connect(l);l.connect(g)}else{o=ac.createOscillator();o.type='triangle';o.frequency.value=f;o.connect(g)}o.start(t);o.stop(t+d)}catch{}}
const klik=()=>{tik(2600,.05,.12);tik(3900,.03,.08)},veeg=()=>tik(1800,.13,.22,1),tring=()=>[660,880,1100].forEach((f,i)=>setTimeout(()=>tik(f,.35,.1),i*90))
const kies=a=>a[Math.random()*a.length|0]
const T_={inzet:['Leg je fiches maar neâh!','Kom op, zet effe wat in.','Wie nie waagt, die nie wint.'],hoog:t=>kies([`${t}? Lekkâh laten leggûh!`,`${t}! Daâh zou ik van afblèvûh.`]),mid:t=>kies([`${t}... Durf je nog eentje?`,`${t}. Nâh, spannend hoâh.`]),laag:t=>kies([`${t}. Neem d'r nog maar eentje.`,`${t}? Kom, doâh!`]),
kapot:['Te veel! Kapot.','Ohjee, da was d\'r eentje te veel.'],blackjack:['Blackjack! Lekkâh dan!'],bankkapot:['Dealâh kapot! Kassa!'],winst:['Gewonnûh! Lekkâh hoâh.','Kassa! Goed gedaan.'],verlies:['Helaas, de bank wint.','Volgende keâh betâh.'],gelijk:['Gelèk spel. Je krègt je poen terug.']}
const zeg=t=>{if($('say').textContent!==t)$('say').textContent=t}
await Promise.all(['400 40px It','400 40px Fo','700 40px Nu'].map(f=>document.fonts.load(f,'€âAb1').catch(()=>{})))
gevel($('gevel'));$('start').classList.add('ok')
// ---------- beeld ----------
let R;try{R=new T.WebGLRenderer({canvas:$('g'),antialias:true})}catch{$('fout').hidden=false;$('keus').hidden=true;throw new Error('Geen WebGL')}
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.92
const sc=new T.Scene();sc.background=new T.Color('#120b06');sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.03).texture;sc.environmentIntensity=.3
const cam=new T.PerspectiveCamera(46,.46,.1,100);cam.position.set(0,10.500,9);cam.lookAt(0,0,-1.200)
const M=o=>new T.MeshStandardMaterial(o),P=o=>new T.MeshPhysicalMaterial(o),add=(g,m,x,y,z)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;sc.add(e);return e}
const bt=cv(1200,1000,(g,w,h)=>hall(g,w,h));bt.wrapS=T.MirroredRepeatWrapping;bt.repeat.set(3,1);bt.offset.x=-1;const bd=new T.Mesh(new T.PlaneGeometry(30.240,8.400),new T.MeshBasicMaterial({map:bt,toneMapped:false}));bd.quaternion.copy(cam.quaternion);sc.add(bd)
const tf=add(new T.PlaneGeometry(12,12),M({map:cv(2048,2048,marks),roughness:.95}),0,0,0);tf.castShadow=false;tf.rotation.x=-Math.PI/2
{const p=tf.geometry.attributes.position,u=tf.geometry.attributes.uv;for(let i=0;i<4;i++)if(p.getY(i)>0){p.setY(i,4.300);u.setY(i,10.300/12)}}
const wood=P({color:'#4a1f0e',roughness:.25,clearcoat:1,clearcoatRoughness:.08}),gold=M({color:'#e8b93a',metalness:1,roughness:.22}),zwart=M({color:'#10130f',roughness:.4}),zf=-4.350
add(new T.BoxGeometry(24,.5,.55),wood,0,.05,zf);add(new T.CylinderGeometry(.27,.27,24,24),wood,0,.28,zf).rotation.z=Math.PI/2;add(new T.CylinderGeometry(.045,.045,24,12),gold,0,.16,zf+.3).rotation.z=Math.PI/2
const K={5:['#fbf6e4','#1d7a3c'],10:['#f2bd12','#14612f'],25:['#17793a','#f5c518'],100:['#0c2f1b','#f5c518']},W=[5,10,25,100],CH={};for(const v of W){const[a,b]=K[v],o={roughness:.62,envMapIntensity:.45},t=M({...o,map:top(v,a,b)});CH[v]=[M({...o,map:side(a,b)}),t,t]}
const cg=new T.CylinderGeometry(.44,.44,.115,48),tg=new T.CylinderGeometry(.27,.27,.07,28),D=new T.Object3D()
const rij=(geo,v,n,f)=>{const m=new T.InstancedMesh(geo,CH[v],n);for(let i=0;i<n;i++){f(D,i);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.castShadow=m.receiveShadow=true;m.frustumCulled=false;sc.add(m);return m}
const j=()=>(Math.random()-.5)*.04,SX={5:-1.660,10:-.580,25:.5,100:1.580},SZ=3.020,NS={5:4,10:5,25:4,100:3},voorraad={}
for(const v of W)voorraad[v]=rij(cg,v,NS[v],(d,i)=>{d.position.set(SX[v]+j(),.06+i*.119,SZ+j());d.rotation.set(0,Math.PI/2+j()*5,0)})
add(new T.BoxGeometry(4.300,.16,1.150),zwart,0,.06,-3.420);add(new T.BoxGeometry(4.400,.1,1.250),gold,0,.02,-3.420);[100,25,10,5,10,25,100].forEach((v,c)=>rij(tg,v,14,(d,i)=>{d.position.set(-1.830+c*.61,.2,-3.890+i*.073);d.rotation.set(Math.PI/2,j()*5,0)}))
const sp=new T.SpotLight('#ffe6b8',420,40,.5,.75,2);sp.position.set(-2.500,12,-1);sp.target.position.set(0,0,.2);sp.castShadow=true;sp.shadow.mapSize.set(2048,2048);sp.shadow.radius=4;sp.shadow.bias=-.0004;sc.add(sp,sp.target);const pl=new T.PointLight('#ffb655',26,20);pl.position.set(3,4,-5);sc.add(pl)
// kaarten
const cw=1.220,chh=cw*1.400,rs=(()=>{const q=new T.Shape(),x=-cw/2,y=-chh/2,r=.085;q.moveTo(x+r,y);q.lineTo(x+cw-r,y);q.quadraticCurveTo(x+cw,y,x+cw,y+r);q.lineTo(x+cw,y+chh-r);q.quadraticCurveTo(x+cw,y+chh,x+cw-r,y+chh);q.lineTo(x+r,y+chh);q.quadraticCurveTo(x,y+chh,x,y+chh-r);q.lineTo(x,y+r);q.quadraticCurveTo(x,y,x+r,y);return q})()
const eg=new T.ExtrudeGeometry(rs,{depth:.016,bevelEnabled:false});eg.translate(0,0,-.008);const fg=new T.ShapeGeometry(rs,10);{const p=fg.attributes.position,u=fg.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/cw+.5,p.getY(i)/chh+.5)}
const rand=M({color:'#f4efe0',roughness:.6}),bm=M({map:back,roughness:.75,envMapIntensity:.4}),FM={},face=c=>FM[c.v+c.q]??=M({map:card(c.v,c.q),roughness:.75,envMapIntensity:.4})
// alle animaties
let anims=[],vuil=true,open_=false;const ease=t=>1-(1-t)**3
const tw=(ms,f)=>stil?(f(1),vuil=true,Promise.resolve()):new Promise(r=>anims.push({t0:performance.now(),ms,f,r}))
const teken=t=>{requestAnimationFrame(teken);if(anims.length){vuil=true;anims=anims.filter(a=>{const k=Math.min(1,Math.max(0,(t-a.t0)/a.ms));a.f(ease(k));if(k==1)a.r();return k<1})}if(vuil&&open_){vuil=false;R.render(sc,cam)}};requestAnimationFrame(teken)
const kaarten={s:[],d:[]},plek=(wie,i,n)=>{const st=Math.min(.86,(wie=='s'?1.300:1.900)/Math.max(1,n-1)),x0=wie=='s'?-.48:.12;return{x:x0+(i-(n-1)/2)*st,z:wie=='s'?.88:-1.720,y:.012+i*.022,r:(wie=='s'?-1:1)*.035*(i%2?1:-1)}}
const SHOE=[5.500,.9,-3.200]
async function legKaart(wie,c,dicht){const g=new T.Group(),f=new T.Group(),e=new T.Mesh(eg,rand),a=new T.Mesh(fg,face(c)),b=new T.Mesh(fg,bm);e.castShadow=e.receiveShadow=a.receiveShadow=b.receiveShadow=true;a.position.z=.0090;b.position.z=-.0090;b.rotation.y=Math.PI;const pl=new T.Group();pl.rotation.x=-Math.PI/2;pl.add(e,a,b);f.add(pl);g.add(f);g.position.set(...SHOE);f.rotation.z=Math.PI;sc.add(g);const L=kaarten[wie],k={g,f,a};L.push(k);veeg()
L.forEach((q,i)=>{if(q!=k){const o=q.g.position.clone(),r=q.g.rotation.y,p=plek(wie,i,L.length);tw(260,t=>{q.g.position.set(o.x+(p.x-o.x)*t,o.y+(p.y-o.y)*t,o.z+(p.z-o.z)*t);q.g.rotation.y=r+(p.r-r)*t})}});const p=plek(wie,L.length-1,L.length)
await tw(430,t=>{g.position.set(SHOE[0]+(p.x-SHOE[0])*t,p.y+(1-t)*.9+Math.sin(t*Math.PI)*.75,SHOE[2]+(p.z-SHOE[2])*t);g.rotation.y=(1-t)*1.200+p.r*t;f.rotation.z=dicht?Math.PI:Math.PI*(1-Math.min(1,t*1.150))})}
async function draai(k){veeg();const y=k.g.position.y;await tw(420,t=>{k.f.rotation.z=Math.PI*(1-t);k.g.position.y=y+Math.sin(t*Math.PI)*.8})}
async function kaartenWeg(){const a=[...kaarten.s,...kaarten.d];kaarten.s=[];kaarten.d=[];if(a.length)veeg();await Promise.all(a.map(k=>{const o=k.g.position.clone();return tw(380,t=>{k.g.position.set(o.x+(-4-o.x)*t,o.y+Math.sin(t*3.140)*.4,o.z+(-3-o.z)*t)})}));a.forEach(k=>sc.remove(k.g))}
// fiches op tafel
let inzet=[];const BX=1.550,BZ=1,flits=[]
const stapel=(i,dx=0)=>[BX+dx+(Math.floor(i/12)%2?.3:0),.06+(i%12)*.119,BZ+(Math.floor(i/12)%2?.25:0)]
const fiche=(v,x,y,z)=>{const m=new T.Mesh(cg,CH[v]);m.position.set(x,y,z);m.rotation.y=Math.PI/2+j()*6;m.castShadow=m.receiveShadow=true;m.userData.v=v;sc.add(m);return m}
const schuif=(m,x,y,z,ms=360,h=.9)=>{const o=m.position.clone();return tw(ms,t=>m.position.set(o.x+(x-o.x)*t,o.y+(y-o.y)*t+Math.sin(t*Math.PI)*h,o.z+(z-o.z)*t))}
const legFiche=(v,wees=stapel(inzet.length))=>{const m=fiche(v,SX[v],.5,SZ);inzet.push(m);const p=schuif(m,wees[0]+j(),wees[1],wees[2]+j());p.then(klik);return p}
const los=n=>{const a=[];for(const v of[100,25,10,5])while(n>=v){a.push(v);n-=v}return a}
async function naarMij(){klik();const a=inzet;inzet=[];await Promise.all(a.map((m,i)=>schuif(m,SX[m.userData.v],.55,SZ,380+Math.min(i,10)*25)));a.forEach(m=>sc.remove(m));klik();ververs()}
async function naarBank(){const a=inzet;inzet=[];await Promise.all(a.map(m=>schuif(m,0,.4,-3.400,480,.5)));a.forEach(m=>sc.remove(m));klik()}
async function uitbetalen(n){const a=los(Math.min(n,1250));const b=inzet.length;await Promise.all(a.map((v,i)=>{const m=fiche(v,0,.4,-3.400);inzet.push(m);const p=stapel(i,-.62);return schuif(m,p[0]+j(),p[1]+.02,p[2]+.45+j(),420+i*45)}));klik()}
// ---------- knoppen ----------
const knop=(id,t,k,f,uit)=>({id,t,k,f,uit});let knoppen=[]
function balk(a){knoppen=a;const oud=[...$('balk').children];if(oud.length==a.length&&a.every((b,i)=>oud[i].id==b.id&&oud[i].textContent==b.t&&oud[i].className==b.k&&oud[i].disabled==!!b.uit))return;const actief=document.activeElement?.id;$('balk').replaceChildren(...a.map(b=>{const e=document.createElement('button');e.id=b.id;e.className=b.k;e.textContent=b.t;e.disabled=!!b.uit;e.onclick=()=>{if(!bezig)b.f()};return e}));if(actief&&$(actief))$(actief).focus({preventScroll:true})}
function ververs(){vuil=true;$('cash').textContent=eur(ik.cash);$('best').textContent=net?'':'Hoogste: '+eur(Math.max(best,ik.cash));if(net)maten();$('inzet').textContent=eur(ik.bet);$('t-i').hidden=!ik.bet
for(const v of W){voorraad[v].count=Math.min(NS[v],Math.floor(ik.cash/v));const b=$('f'+v);b.disabled=bezig||s.fase!='inzet'||ik.cash<v||ik.bet+v>E.MAX}
const n=kaarten.s.length,m=kaarten.d.length;$('t-s').hidden=!n;$('t-d').hidden=!m;$('tel-s').textContent=E.tel(ik.hand.slice(0,n));$('tel-d').textContent=E.tel(dicht?s.dealer.slice(0,1):s.dealer.slice(0,m))
if(bezig)return $('balk').querySelectorAll('button').forEach(b=>b.disabled=true)
if(net)return netBalk()
if(s.fase=='inzet'){if(!ik.bet&&ik.cash<5)balk([knop('b-blut','Nieuwe € 500 pakkûh','geel',()=>{ik.cash=E.START;bewaar();zeg('Vooruit, nog een keâh dan.');klik();ververs()})])
else balk([ik.bet||!vorige||ik.cash<vorige?knop('b-wis','Wissûh','lijn',wis,!ik.bet):knop('b-zelfde','Zelfde inzet','lijn',zelfde),knop('b-deel','Delûh','geel',deel,!ik.bet)])}
else if(s.fase=='spel')balk([knop('b-kaart','Nog eentje','geel',nog),knop('b-pas','Ik pas','groen',pas),knop('b-dub','Dubbel','lijn',dub,!E.kanDubbel(s,0))])
else balk([knop('b-volg','Volgende ronde','geel',volg)])}
let dicht=false;const doe=async f=>{if(bezig)return;bezig=true;ververs();try{await f()}finally{bezig=false;ververs()}}
function leg(v){if(bezig||!E.zetIn(s,0,v))return;legFiche(v);ververs()}
function wis(){doe(async()=>{const a=naarMij();E.wis(s,0);await a})}
function zelfde(){doe(async()=>{const n=vorige;E.zetIn(s,0,n);ververs();await Promise.all(los(n).map(v=>legFiche(v)))})}
const praat=()=>{const t=E.tel(ik.hand);zeg(t>=17?T_.hoog(t):t>=12?T_.mid(t):T_.laag(t))}
function deel(){doe(async()=>{vorige=ik.bet;if(!E.deel(s))return;const eind=s.fase=='klaar',c=ik.cash;if(eind)ik.cash-=ik.terug;bewaar();dicht=true;zeg('Daâh gaan we!')
for(const[w,i]of[['s',0],['d',0],['s',1],['d',1]]){await legKaart(w,w=='s'?ik.hand[i]:s.dealer[i],w=='d'&&i==1);ververs()}ik.cash=c;if(eind){ik.cash=c-ik.terug;await bank();}else praat()})}
async function bankKaarten(){await wacht(350);dicht=false;kaarten.d[1].a.material=face(s.dealer[1]);await draai(kaarten.d[1]);ververs();for(let i=2;i<s.dealer.length;i++){await wacht(450);await legKaart('d',s.dealer[i]);ververs()}await wacht(350)}
async function bank(){await bankKaarten();await afreken()}
async function afreken(){const u=ik.uitslag;zeg(kies(T_[u]));$('t-i').dataset.u=ik.terug>ik.bet?'win':ik.terug<ik.bet?'weg':'';if(ik.terug>ik.bet){tring();await uitbetalen(ik.terug-ik.bet);await wacht(500);ik.cash+=ik.terug;$('plus').textContent='+ '+eur(ik.terug-ik.bet);$('plus').className='';void $('plus').offsetWidth;$('plus').className='ja';await naarMij()}else if(ik.terug){ik.cash+=ik.terug;await naarMij()}else{tik(140,.3,.15);await naarBank()}bewaar()}
const naActie=async eind=>{if(eind){const t=ik.terug;ik.cash-=t;ververs();if(ik.uitslag=='kapot')zeg('Te veel!');await bank()}else{ververs();praat()}}
function nog(){doe(async()=>{E.kaart(s,0);const e=s.fase=='klaar';if(e)ik.cash-=ik.terug;await legKaart('s',ik.hand.at(-1));if(e)ik.cash+=ik.terug;await naActie(e)})}
function pas(){doe(async()=>{E.pas(s,0);await naActie(true)})}
function dub(){doe(async()=>{const b=ik.bet;if(!E.dubbel(s,0))return;ik.cash-=ik.terug;bewaar();ververs();zeg('Dubbel! Lef hebbûh we wel.');await Promise.all(los(b).map(v=>legFiche(v)));await legKaart('s',ik.hand.at(-1));ik.cash+=ik.terug;await naActie(true)})}
function volg(){doe(async()=>{E.opnieuw(s);$('t-i').dataset.u='';$('t-s').hidden=$('t-d').hidden=true;await kaartenWeg();zeg(ik.cash<5?'Je ben blut, jongûh!':kies(T_.inzet))})}
for(const v of W)$('f'+v).onclick=()=>leg(v)
const gel=()=>{$('geluid').setAttribute('aria-pressed',geluid);$('geluid').textContent=geluid?'Geluid aan':'Geluid uit'};$('geluid').onclick=()=>{geluid=!geluid;gel();bewaar();klik()};gel()
// ---------- maat ----------
function maat(){const st=$('zaal'),w=st.clientWidth,h=st.clientHeight;if(!w||!h)return;R.setSize(w,h,false);const a=w/h;cam.aspect=a;cam.fov=a<.461?2*Math.atan(Math.tan(23*Math.PI/180)*.461/a)*180/Math.PI:46;cam.updateProjectionMatrix();cam.updateMatrixWorld()
const bov=2*Math.tan(cam.fov/360*Math.PI)*20,rnd=new T.Vector3(0,0,zf-.2).project(cam).y,mid=new T.Vector3(0,(rnd-.12+1)/2,.5).unproject(cam).sub(cam.position).normalize();bd.position.copy(cam.position).addScaledVector(mid,20);bd.scale.setScalar(Math.max(.72,bov*(1.160-rnd)/2/8.400))
const pr=(x,y,z)=>{const q=new T.Vector3(x,y,z).project(cam);return[(q.x+1)/2*w,(1-q.y)/2*h]}
$('say').style.top=pr(0,.3,zf)[1]-22+'px';$('maten').style.bottom=h-pr(0,.3,zf)[1]+48+'px';$('t-d').style.top=pr(0,0,-2.050)[1]-14+'px';$('t-s').style.top=pr(0,0,.55)[1]-14+'px';for(const i of['t-d','t-s'])$(i).style.left=Math.max(10,pr(-2.450,0,i=='t-d'?-2:.6)[0])+'px'
const b=pr(BX,0,1.800);$('t-i').style.left=b[0]+'px';$('t-i').style.top=b[1]-6+'px';$('plus').style.left=b[0]+'px';$('plus').style.top=b[1]-90+'px'
for(const v of W){const[x0,y0]=pr(SX[v]-.5,.6,SZ-.45),[x1,y1]=pr(SX[v]+.5,0,SZ+.5),e=$('f'+v).style;e.left=x0+'px';e.top=y0+'px';e.width=x1-x0+'px';e.height=Math.max(44,y1-y0)+'px'}vuil=true}
new ResizeObserver(maat).observe($('zaal'));R.domElement.addEventListener('webglcontextrestored',()=>vuil=true)
// ====== Samen spelen (kaart 258) ======
// De database schudt, deelt en rekent. Deze telefoon haalt elke 1,5 sec de stand op en speelt die na in beeld.
// net = {code, N: laatste stand, vr: de ronde die we nu in beeld hebben, seq: om oude antwoorden te negeren}
const kaartVan=k=>({v:k.slice(0,-1),q:k.slice(-1)}),DICHT={v:'A',q:'s'}
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a))n=='onclick'?e.onclick=v:v!=null&&v!==false&&e.setAttribute(n,v===true?'':v);e.append(...k.filter(x=>x!=null));return e}
const rondeStand=()=>{const N=net.N;return N.ronde==net.vr?N:N.vorig?.ronde==net.vr?N.vorig:null}
const zelf=S=>S?.spelers.find(p=>p.naam==net.N.ik)
function neem(N){net.N=N;net.seq++}
async function haal(){if(!net||bezig||document.visibilityState!='visible')return;const q=net.seq;try{const N=await net_.laad(net.code);if(q!=net.seq||bezig)return;neem(N);net.weg=false;if(!N.ik)return location.reload();verwerk()}catch(e){if(q!=net.seq)return;if(e.message=='geen tafel')location.reload();else if(!net.weg){net.weg=true;zeg('Effe geen verbinding...')}}}
// Eén tik van jezelf: naar de database, en het antwoord meteen in beeld
const netDoe=async f=>{if(bezig)return;let fout;await doe(async()=>{net.seq++;try{neem(await f())}catch(e){fout=e}});if(fout){zeg(net_.vertaal(fout.message));haal()}else await verwerk()}
async function verwerk(){if(bezig||!open_||!net)return;const N=net.N;let R=rondeStand()
if(!R){if(N.ronde<net.vr){ververs();return}net.vr=N.ronde;await doe(schoonVegen);return verwerk()}
const me=zelf(R),mee=me?.bet>0
if(R.fase=='inzet'){if(mee&&s.fase=='inzet'){if(!inzet.length)los(me.bet).forEach(v=>legFiche(v));ik.bet=me.bet;ik.cash=me.cash;s.fase='wacht'}else if(s.fase=='inzet'&&!ik.bet)ik.cash=me.cash;ververs();if(s.fase=='wacht')zeg('Je inzet leg d\'r. Effe wachtûh op de rest.');return}
const nieuw=!kaarten.d.length,meer=mee&&(me.bet>ik.bet||me.hand.length>kaarten.s.length),af=R.fase=='klaar'&&s.fase!='klaar'
if(nieuw||meer||af)await doe(async()=>{
const cash=mee?me.cash-me.terug:me.cash
if(nieuw){if(!mee&&ik.bet){ik.bet=0;ik.cash=cash;await naarMij()}if(mee&&!inzet.length){los(me.bet).forEach(v=>legFiche(v));ik.bet=me.bet}
s.fase='delen';ik.cash=cash;s.dealer=[kaartVan(R.dealer[0]),DICHT];ik.hand=mee?me.hand.map(kaartVan):[];dicht=true;zeg('Daâh gaan we!')
for(const[w,i]of[['s',0],['d',0],['s',1],['d',1]])if(w=='d'||mee){await legKaart(w,w=='s'?ik.hand[i]:s.dealer[i],w=='d'&&i==1);ververs()}}
if(mee){if(me.bet>ik.bet){zeg('Dubbel! Lef hebbûh we wel.');const b=me.bet-ik.bet;ik.bet=me.bet;await Promise.all(los(b).map(v=>legFiche(v)))}ik.cash=cash;ik.hand=me.hand.map(kaartVan);while(kaarten.s.length<ik.hand.length){await legKaart('s',ik.hand[kaarten.s.length]);ververs()}if(E.tel(ik.hand)>21)zeg('Te veel!')}
if(R.fase=='klaar'){s.dealer=R.dealer.map(kaartVan);await bankKaarten();if(mee){ik.uitslag=me.uitslag;ik.terug=me.terug;await afreken()}else zeg('Volgende ronde doe jè ook mee!');s.fase='klaar'}else s.fase='spel'})
if(s.fase=='spel'&&R.fase=='spel'){const b=R.spelers[R.beurt];if(b.naam==N.ik)praat();else zeg(`${b.naam} is an de beurt.`)}
ververs();if(net.N!==N)return verwerk()}
async function schoonVegen(){s.fase='inzet';if(inzet.length)await naarMij();ik.bet=0;ik.hand=[];s.dealer=[];ik.uitslag=null;ik.terug=0;const p=zelf(net.N);if(p)ik.cash=p.cash;$('t-i').dataset.u='';$('t-s').hidden=$('t-d').hidden=true;await kaartenWeg();zeg(ik.cash<5?'Je ben blut, jongûh!':kies(T_.inzet))}
async function netVolg(){const N=net.N,p=zelf(N);net.vr=N.fase=='klaar'&&(N.ronde==net.vr||!p?.bet)?N.ronde+1:N.ronde;await doe(schoonVegen);verwerk()}
const netActie=w=>()=>netDoe(()=>net_.actie(net.code,net.vr,ik.hand.length,w))
function netBalk(){const N=net.N,R=rondeStand(),info=t=>balk([knop('b-info',t,'lijn',()=>{},true)]),door=t=>balk([knop('b-door',t,'lijn',()=>netDoe(()=>net_.doorgaan(net.code,net.vr)))])
if(s.fase=='inzet'){if(!ik.bet&&ik.cash<5)return balk([knop('b-blut','Nieuwe € 500 pakkûh','geel',()=>netDoe(async()=>{const n=await net_.bijkopen(net.code);ik.cash=E.START;return n}))])
return balk([ik.bet||!vorige||ik.cash<vorige?knop('b-wis','Wissûh','lijn',wis,!ik.bet):knop('b-zelfde','Zelfde inzet','lijn',zelfde),knop('b-inzet','Inzettûh','geel',()=>{vorige=ik.bet;netDoe(()=>net_.inzet(net.code,net.vr,ik.bet))},!ik.bet)])}
if(s.fase=='wacht'){const w=(R||N).spelers.filter(p=>!p.bet&&N.erbij.includes(p.naam)).map(p=>p.naam);return N.stil>=20?door('Delûh zonder de rest'):info(w.length==1?`Wachtûh op ${w[0]}...`:'Wachtûh op de rest...')}
if(s.fase=='klaar')return balk([knop('b-volg','Volgende ronde','geel',netVolg)])
const b=R?.fase=='spel'?R.spelers[R.beurt]:null;if(!b)return info('Effe wachtûh...')
if(b.naam==N.ik)return balk([knop('b-kaart','Nog eentje','geel',netActie('kaart')),knop('b-pas','Ik pas','groen',netActie('pas')),knop('b-dub','Dubbel','lijn',netActie('dubbel'),ik.hand.length!=2||ik.cash<ik.bet)])
return N.stil>=30&&zelf(R)?.bet?door(`Laat ${b.naam} passûh`):info(`${b.naam} is an de beurt`)}
// De andere spelers: naam, cash, inzet en kaarten
const SOORT={s:'♠',h:'♥',d:'♦',c:'♣'},UIT={kapot:'kapot',blackjack:'blackjack!',bankkapot:'wint',winst:'wint',verlies:'verliest',gelijk:'gelèk'}
function maten(){const N=net.N,R=rondeStand(),S=R||N,ligt=R&&R.fase!='inzet'&&kaarten.d.length>1,open=s.fase=='klaar'
const a=S.spelers.map((p,i)=>[p,i]).filter(([p])=>p.naam!=N.ik).map(([p,i])=>{const speelt=R&&p.bet>0,klaar=R?.fase=='klaar',cash=klaar&&open||!R?p.cash:p.cash-p.terug
return el('div',{class:'maat'+(ligt&&R.fase=='spel'&&R.beurt==i?' nu':'')+(open&&speelt?(p.terug>p.bet?' win':p.terug<p.bet?' weg':''):'')},
el('b',{},p.naam),el('span',{},eur(cash)),ligt&&speelt?el('span',{class:'hand'},...p.hand.map(k=>el('i',{class:'hd'.includes(k.at(-1))?'rood':null},k.slice(0,-1)+SOORT[k.at(-1)]))):null,
el('small',{},ligt&&speelt?(open?UIT[p.uitslag]:E.tel(p.hand.map(kaartVan))+' · inzet '+eur(p.bet)):speelt?'inzet '+eur(p.bet):!N.erbij.includes(p.naam)?'effe weg':R?.fase=='inzet'?'zet in...':ligt?'kèkt mee':'klaâh voâh de volgende'))})
if(!a.length)a.push(el('div',{class:'maat leeg'},el('b',{},'Nog niemand anders'),el('button',{onclick:deelTafel},'Deel de link')))
const oud=$('maten');if(oud.innerHTML!==a.map(e=>e.outerHTML).join(''))oud.replaceChildren(...a)}
// ---------- delen ----------
const link=()=>location.origin+location.pathname+'#'+net.code
async function deelTafel(){const text=`Schuif an bè Haags Blackjack! Tafel ${net.code}: `;if(!navigator.share)return void window.open('https://wa.me/?text='+encodeURIComponent(text+link()),'_blank','noopener');try{await navigator.share({title:'Haags Blackjack',text,url:link()})}catch{}}
$('tafel').onclick=()=>{$('blad').replaceChildren(el('h3',{},'Tafel '+net.code),el('p',{},'Stuâh de link, dan ken iemand anschuivûh. Vèf man past d\'r an.'),
el('button',{class:'geel',onclick:deelTafel},'Deel de link'),el('button',{class:'lijn',onclick:async e=>{const k=e.currentTarget;try{await navigator.clipboard.writeText(link());k.textContent='Gekopieerd ✓'}catch{k.textContent=link()}}},'Kopieer de link'),
el('button',{class:'lijn',onclick:async()=>{try{await net_.opstaan(net.code);location.href=location.pathname}catch(e){$('blad').close();zeg(net_.vertaal(e.message))}}},'Opstaan (cash is dan weg)'),el('button',{class:'groen',onclick:()=>$('blad').close()},'Verdâh spelûh'));$('blad').showModal()}
// ---------- binnenlopen ----------
async function binnen(){klik();open_=true;$('zaal').inert=false;$('maten').hidden=$('tafel').hidden=!net;if(net){$('tafel').textContent='Tafel '+net.code+' · Dele';net.vr=net.N.fase=='klaar'?net.N.ronde+1:net.N.ronde;ik.cash=zelf(net.N).cash;ik.bet=0}
maat();ververs();zeg(ik.cash<5?'Je ben blut, jongûh!':'Welkom! '+T_.inzet[0]);$('start').classList.add('weg');await wacht(900);$('start').hidden=true;$('zaal').focus({preventScroll:true});if(net){verwerk();setInterval(haal,1500);document.addEventListener('visibilitychange',haal)}}
const toon=(...k)=>$('keus').replaceChildren(...k.filter(Boolean)),fout=e=>el('p',{class:'fout',role:'alert'},net_.vertaal(e.message))
const knopje=(t,k,f)=>el('button',{class:k,onclick:async e=>{const b=e.currentTarget;b.disabled=true;try{await f()}finally{b.disabled=false}}},t),veld=(p,a={})=>el('input',{placeholder:p,'aria-label':p,autocomplete:'off',...a})
const naarTafel=c=>{history.replaceState(null,'',location.pathname+'#'+c);return tafelMenu(c)}
async function hoofdMenu(e){toon(knopje('Alleen spelûh','geel',binnen),knopje('Met maten an één tafel','groen',()=>nieuwMenu()),e&&fout(e));try{const m=await net_.mijn();if(m?.length)$('keus').append(...m.slice(0,2).map(t=>knopje(`Verdâh an tafel ${t.code}`,'lijn',()=>naarTafel(t.code))))}catch{}}
function nieuwMenu(e){const c=veld('Startcode',{inputmode:'numeric',maxlength:8}),t=veld('Code van een tafel',{maxlength:8,autocapitalize:'characters'}),heb=net_.pak('yahtzee_code')
toon(heb?null:c,knopje('Nieuwe tafel','geel',async()=>{const k=heb||c.value.trim();if(!k)return c.focus();try{const r=await net_.start(k);net_.zet('yahtzee_code',k);await naarTafel(r.code)}catch(x){if(x.message=='geen toegang')net_.zet('yahtzee_code','');nieuwMenu(x)}}),
el('div',{class:'rij'},t,knopje('Anschuivûh','groen',()=>{const k=net_.schoon(t.value);return k.length==6?naarTafel(k):t.focus()})),knopje('‹ Terug','kaal',()=>hoofdMenu()),e&&fout(e))}
async function tafelMenu(c,e){toon(el('p',{},'Effe wachtûh...'));let N;try{N=await net_.laad(c)}catch(x){history.replaceState(null,'',location.pathname);return hoofdMenu(x)}
const ga=async n=>{net={code:c,N:n,seq:0,vr:0};await binnen()},wie=N.spelers.map(p=>p.naam).filter(n=>n!=N.ik),zit=el('p',{},wie.length?`An tafel ${c}: ${wie.join(', ')}`:`Tafel ${c}. Je bent de eerste!`)
if(N.ik)return toon(zit,knopje(`Kom binnûh, ${N.ik}`,'geel',()=>ga(N)))
const n=veld('Je naam',{maxlength:14,autocomplete:'given-name'});n.value=net_.pak('yahtzee_naam').slice(0,14)
toon(zit,n,knopje('Schuif an','geel',async()=>{const w=n.value.trim();if(!w)return n.focus();net_.zet('yahtzee_naam',w);try{await ga(await net_.meedoen(c,w))}catch(x){await tafelMenu(c,x)}}),e&&fout(e))}
addEventListener('hashchange',()=>location.reload())
{const c=net_.schoon(location.hash.slice(1));c.length==6?tafelMenu(c):hoofdMenu()}
