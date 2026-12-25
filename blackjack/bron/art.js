import * as T from 'three'
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t}
const S={d:'M12 1L21 12 12 23 3 12z',s:'M12 1C9 7 2 10 2 15.5a4.5 4.5 0 0 0 8.500 2C10.500 20 9.500 22 8 23h8c-1.500-1-2.500-3-2.500-5.500a4.500 4.500 0 0 0 8.500-2C22 10 15 7 12 1z',h:'M12 22C8 17 1 13 1 7.500A5.500 5.500 0 0 1 12 5a5.500 5.500 0 0 1 11 2.500C23 13 16 17 12 22z',c:'M12 1a5 5 0 0 0-4.200 7.700A5 5 0 1 0 10.700 16.500C10.500 20 9.500 22 8 23h8c-1.500-1-2.500-3-2.700-6.500a5 5 0 1 0 2.900-7.800A5 5 0 0 0 12 1z'}
const pip=(g,q,x,y,z,f)=>{g.save();g.translate(x,y);if(f)g.rotate(Math.PI);g.scale(z/24,z/24);g.translate(-12,-12);g.fill(new Path2D(S[q]));g.restore()}
// ooievaar-embleem (staand, zijaanzicht)
const stork=(g,x,y,z,col)=>{g.save();g.translate(x,y);g.scale(z/100,z/100);g.fillStyle=g.strokeStyle=col;g.lineCap='round';
g.fill(new Path2D('M8 -44C8 -51 19 -52 21 -45L48 -37L21 -39C17 -33 15 -29 16 -22C18 -10 14 4 0 9C-14 14 -30 14 -44 20C-38 8 -30 -4 -16 -10C-2 -15 9 -20 9 -32C9 -37 8 -40 8 -44Z'));
g.lineWidth=2.4;g.stroke(new Path2D('M-4 9L-3 48L6 48M4 7L14 26L2 32'));g.restore()}
const G='#f5c518',GR='#1d7a3c';
function hall(g,w,h){let l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#3a2413');l.addColorStop(.5,'#7a5228');l.addColorStop(1,'#2b180c');g.fillStyle=l;g.fillRect(0,0,w,h)
const arch=(x,W,top)=>{const p=new Path2D();p.moveTo(x-W/2,h);p.lineTo(x-W/2,top+W/2);p.arc(x,top+W/2,W/2,Math.PI,0);p.lineTo(x+W/2,h);p.closePath();return p}
const A=[[w*.13,200,190],[w*.5,350,120],[w*.87,200,190]]
for(const[x,W,t]of A){for(const[e,c]of[[44,'#c9a05a'],[34,'#6b4520'],[26,'#f0d08a'],[14,'#8a5f2c']]){g.fillStyle=c;g.fill(arch(x,W+e,t-e/2))}
g.save();g.clip(arch(x,W,t));l=g.createLinearGradient(0,120,0,520);l.addColorStop(0,'#0d1f3c');l.addColorStop(.45,'#3c4a78');l.addColorStop(.72,'#c9705a');l.addColorStop(.88,'#ffb45c');l.addColorStop(1,'#ffd58a');g.fillStyle=l;g.fillRect(0,0,w,520)
l=g.createLinearGradient(0,520,0,760);l.addColorStop(0,'#c78a55');l.addColorStop(.2,'#35566a');l.addColorStop(1,'#10273a');g.fillStyle=l;g.fillRect(0,520,w,h)
g.fillStyle='#ffd79055';for(let i=0;i<60;i++)g.fillRect(w*.5-140+((i*71)%280),526+((i*37)%120),18+(i*13)%40,2)
g.restore()}
// pier
g.save();g.clip(arch(...A[1]));g.translate(0,-112);g.strokeStyle=g.fillStyle='#14202c';g.lineWidth=7;g.beginPath();g.moveTo(w*.5-190,632);g.lineTo(w*.5+120,632);g.stroke();g.lineWidth=3;for(let i=0;i<13;i++){g.beginPath();g.moveTo(w*.5-180+i*24,632);g.lineTo(w*.5-180+i*24,668);g.stroke()}
const cx=w*.5-20,cy=535;g.lineWidth=4;g.beginPath();g.moveTo(cx-30,630);g.lineTo(cx,cy);g.lineTo(cx+30,630);g.stroke();g.beginPath();g.arc(cx,cy,78,0,7);g.stroke();g.lineWidth=1.500
for(let i=0;i<20;i++){const a=i*Math.PI/10,x=cx+78*Math.cos(a),y=cy+78*Math.sin(a);g.strokeStyle='#22323f';g.beginPath();g.moveTo(cx,cy);g.lineTo(x,y);g.stroke();g.fillStyle=i%2?'#ffe27a':'#7dff9b';g.shadowColor=g.fillStyle;g.shadowBlur=14;g.beginPath();g.arc(x,y,4.500,0,7);g.fill()}
g.shadowBlur=0;g.fillStyle='#14202c';g.fillRect(cx+62,600,54,32);g.fillStyle='#ffd98a';for(let i=0;i<4;i++)g.fillRect(cx+68+i*12,610,7,12);g.restore()
for(const[x,W,t]of A){g.strokeStyle='#a87c3c';g.lineWidth=6;g.beginPath();g.moveTo(x-W/2,t+W/2);g.lineTo(x+W/2,t+W/2);for(const k of W>300?[-1/6,1/6]:[0]){g.moveTo(x+k*W,t+W*.06);g.lineTo(x+k*W,h)}g.stroke()}
// zuilen
for(const x of[w*.265,w*.735]){l=g.createLinearGradient(x-30,0,x+30,0);l.addColorStop(0,'#5b3a1b');l.addColorStop(.35,'#f1dcae');l.addColorStop(.7,'#b98d50');l.addColorStop(1,'#4a2d14');g.fillStyle=l;g.fillRect(x-26,250,52,h);g.fillStyle='#f0c860';g.fillRect(x-38,222,76,12);g.fillRect(x-32,236,64,14)}
// gordijnen in groen
for(const[x,d]of[[w*.5-172,1],[w*.5+172,-1]]){l=g.createLinearGradient(x,0,x+d*70,0);for(let i=0;i<=6;i++)l.addColorStop(i/6,i%2?'#0f4a26':'#2c8a4a');g.fillStyle=l;g.beginPath();g.moveTo(x-d*6,230);g.quadraticCurveTo(x+d*95,330,x+d*22,560);g.lineTo(x+d*34,h);g.lineTo(x-d*6,h);g.fill()}
// kroonluchters
for(const[x,y,z]of[[w*.5,215,1.25],[w*.2,265,.75],[w*.8,265,.75]]){const r=g.createRadialGradient(x,y,0,x,y,210*z);r.addColorStop(0,'#ffe9b0d0');r.addColorStop(.3,'#ffc85a55');r.addColorStop(1,'#ffb84000');g.fillStyle=r;g.fillRect(x-220*z,y-220*z,440*z,440*z);g.strokeStyle='#e0b050';g.lineWidth=3;g.beginPath();g.moveTo(x,0);g.lineTo(x,y);g.stroke()
for(const[R,n,dy]of[[70,11,0],[46,9,-26],[24,5,-48]]){g.beginPath();g.ellipse(x,y+dy*z,R*z,R*.22*z,0,0,7);g.stroke();for(let i=0;i<n;i++){const a=i/n*6.283;const X=x+R*z*Math.cos(a),Y=y+dy*z+R*.22*z*Math.sin(a);g.fillStyle='#fff6d8';g.shadowColor='#ffd060';g.shadowBlur=22;g.beginPath();g.arc(X,Y-7*z,5*z,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#fff2c090';g.fillRect(X-1.500,Y,3,22*z)}}}
}
function felt(g,w,h){g.fillStyle='#0b5a2b';g.fillRect(0,0,w,h);const d=g.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const n=(Math.random()-.5)*20;d.data[i]+=n;d.data[i+1]+=n;d.data[i+2]+=n}g.putImageData(d,0,0)}
const U=2048/12 // px per eenheid; vilt 12x12, midden = z 0
function marks(g,w,h){felt(g,w,h);const X=x=>(x+6)*U,Z=z=>(z+6)*U;g.strokeStyle=g.fillStyle=G;g.textAlign='center'
// gele boogband met tekst
const cx=X(0),cy=Z(-7.2),R=6.900*U;g.lineWidth=.62*U;g.beginPath();g.arc(cx,cy,R,.2,Math.PI-.2);g.stroke();g.strokeStyle='#0d4f27';g.lineWidth=4;for(const o of[-.25,.25]){g.beginPath();g.arc(cx,cy,R+o*U,.2,Math.PI-.2);g.stroke()}
g.fillStyle='#0d4527';g.font=`700 ${.29*U}px Nu`;const s='BLACKJACK BETAALT 3 OP 2';let ws=[...s].map(c=>g.measureText(c).width+3),tot=ws.reduce((a,b)=>a+b),a=tot/2/R;[...s].forEach((c,i)=>{a-=ws[i]/2/R;g.save();g.translate(cx+Math.sin(-a)*R,cy+Math.cos(a)*R);g.rotate(a);g.fillText(c,0,.1*U);g.restore();a-=ws[i]/2/R})
// inzetcirkel
g.strokeStyle=G;g.lineWidth=9;g.beginPath();g.arc(X(1.550),Z(1.0),.63*U,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(X(1.550),Z(1.0),.72*U,0,7);g.stroke()
stork(g,X(1.95),Z(-1.95),.8*U,G)}
const top=(v,A,B)=>cv(512,512,(g,w)=>{g.translate(256,256);g.fillStyle=A;g.beginPath();g.arc(0,0,256,0,7);g.fill();g.fillStyle=B;for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);g.beginPath();g.arc(0,0,256,-.17,.17);g.arc(0,0,196,.17,-.17,true);g.fill();g.restore()}
g.strokeStyle=B;g.lineWidth=5;g.beginPath();g.arc(0,0,188,0,7);g.stroke();g.fillStyle='#fbf6e4';g.beginPath();g.arc(0,0,150,0,7);g.fill();g.strokeStyle=A;g.lineWidth=5;g.beginPath();g.arc(0,0,138,0,7);g.stroke();g.fillStyle='#123d22';g.textAlign='center';g.font=`700 ${v>99?120:145}px Nu`;g.fillText(v,0,v>99?42:50)
for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4+.39);pip(g,'shc'[i%3],0,-168,24);g.restore()}})
const side=(A,B)=>cv(1024,64,(g,w,h)=>{g.fillStyle=A;g.fillRect(0,0,w,h);g.fillStyle=B;for(let i=0;i<8;i++)g.fillRect(i*128+37,0,54,h);g.fillStyle='#0005';g.fillRect(0,0,w,4);g.fillRect(0,h-4,w,4)})
const card=(v,q)=>cv(400,560,(g,w,h)=>{g.scale(.8,.8);w=500;h=700;g.fillStyle='#fffdf7';g.fillRect(0,0,w,h);const c=q=='h'||q=='d'?'#c4202c':'#101c17';const cor=()=>{g.fillStyle=c;g.textAlign='center';g.font='700 100px Nu';g.fillText(v,v=='10'?66:58,96);pip(g,q,58,146,70)};cor();g.save();g.translate(w,h);g.rotate(Math.PI);cor();g.restore();g.fillStyle=c
const l=165,r=335,m=250,n=+v,P=[];const add=(...a)=>P.push(...a)
if(n>=4)add([l,120],[r,120],[l,580],[r,580]);if(n==2||n==3)add([m,120],[m,580]);if(n==3||n==5||n==9)add([m,350]);if(n==6||n==7||n==8)add([l,350],[r,350]);if(n==7||n==8)add([m,235]);if(n==8)add([m,465]);if(n>8)add([l,273],[r,273],[l,427],[r,427]);if(n==10)add([m,196],[m,504])
if(n)for(const[x,y]of P)pip(g,q,x,y,90,y>350)
else if(v=='A')pip(g,q,m,350,230)
else{const K={H:'#14713a',V:'#b98a0c',B:'#12303a'}[v];g.strokeStyle='#c99a1e';g.lineWidth=6;g.strokeRect(112,100,276,500);g.fillStyle=K;g.fillRect(120,108,260,484);g.save();g.beginPath();g.rect(120,108,260,484);g.clip();g.strokeStyle='#ffe9a640';g.lineWidth=2;for(let i=0;i<24;i++){g.beginPath();g.moveTo(250,390);g.lineTo(250+400*Math.cos(i*.262),390+400*Math.sin(i*.262));g.stroke()}g.restore()
stork(g,250,390,250,'#fffdf7');g.fillStyle=G;if(v=='H')g.fill(new Path2D('M258 246l-6-52 24 24 16-34 16 34 24-24-6 52z'));else if(v=='V'){g.fill(new Path2D('M262 250q26-34 56 0l-6-22-10 8-12-18-12 18-10-8z'));for(let i=0;i<5;i++){g.beginPath();g.arc(262+i*11,318+Math.sin(i/4*3.14)*13,6,0,7);g.fill()}}else{g.fill(new Path2D('M254 250q34-46 74-8l26 8z'))}}})
const back=cv(500,700,(g,w,h)=>{g.fillStyle='#fffdf7';g.fillRect(0,0,w,h);g.fillStyle='#125c30';g.fillRect(26,26,w-52,h-52);g.save();g.beginPath();g.rect(36,36,w-72,h-72);g.clip();g.strokeStyle='#f5c518';g.lineWidth=4;for(let y=20;y<h+20;y+=26){g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,y+8*Math.sin(x/16+(y/26%2)*3.14));g.stroke()}g.restore();g.fillStyle='#125c30';g.beginPath();g.arc(250,350,128,0,7);g.fill();g.lineWidth=8;g.stroke();stork(g,248,352,180,G)})

export{cv,S,pip,stork,G,GR,hall,marks,top,side,card,back}
