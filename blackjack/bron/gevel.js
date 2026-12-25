// Startscherm: avond op de boulevard, casino naast het Kurhaus
export function gevel(c){const w=c.width=1000,h=c.height=2100,g=c.getContext('2d');let l;const gr=(x0,y0,x1,y1,...s)=>{l=g.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>l.addColorStop(i/(s.length-1),k));return l}
const B=1330;g.fillStyle=gr(0,0,0,B,'#081526','#132a4a','#40456f','#b8645a','#ffb866');g.fillRect(0,0,w,h)
for(let i=0;i<120;i++){g.fillStyle=`rgba(255,250,225,${.15+(i*7%10)/16})`;g.beginPath();g.arc(i*379%w,i*241%620,.8+(i%3)*.7,0,7);g.fill()}
const gloed=(x,y,r,k='255,200,100',a=.55)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${k},${a})`);q.addColorStop(1,`rgba(${k},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const raam=(x,y,W,H,b=1)=>{g.beginPath();if(b){g.moveTo(x,y+H);g.lineTo(x,y+W/2);g.arc(x+W/2,y+W/2,W/2,Math.PI,0);g.lineTo(x+W,y+H)}else g.rect(x,y,W,H);g.closePath();g.fillStyle=gr(0,y,0,y+H,'#fff0b8','#ffbf55');g.shadowColor='#ffb84a';g.shadowBlur=16;g.fill();g.shadowBlur=0;g.strokeStyle='#5a3a20';g.lineWidth=2;g.beginPath();g.moveTo(x+W/2,y);g.lineTo(x+W/2,y+H);g.moveTo(x,y+H*.45);g.lineTo(x+W,y+H*.45);g.stroke()}
const koepel=(x,y,R,H)=>{g.fillStyle=gr(x-R,0,x+R,0,'#1d4a44','#6fa596','#2c6258','#12302d');g.beginPath();g.moveTo(x-R,y);g.bezierCurveTo(x-R,y-H*.75,x-R*.4,y-H,x,y-H);g.bezierCurveTo(x+R*.4,y-H,x+R,y-H*.75,x+R,y);g.fill();g.strokeStyle='#0d2a2766';g.lineWidth=2;for(const k of[-.6,-.25,.25,.6]){g.beginPath();g.moveTo(x+R*k,y);g.quadraticCurveTo(x+R*k*.95,y-H*.7,x,y-H);g.stroke()}g.fillStyle='#d9b45a';g.fillRect(x-R-6,y-5,2*R+12,10)}
// Kurhaus
const muur=gr(0,820,0,B,'#8a4f38','#b06d48','#7c4430');g.fillStyle=muur;g.fillRect(-20,880,800,B-880);g.fillRect(270,770,290,B-770)
g.fillStyle=gr(0,820,0,885,'#2b3f45','#3f5a5c');g.beginPath();g.moveTo(-20,880);g.lineTo(-20,832);g.lineTo(265,832);g.lineTo(275,880);g.moveTo(555,880);g.lineTo(565,832);g.lineTo(760,832);g.lineTo(790,880);g.fill()
g.fillStyle='#e8cf9c';for(const y of[880,1030,1180])g.fillRect(-20,y,800,9);g.fillRect(262,768,306,12)
koepel(415,768,142,190);g.fillStyle='#e8cf9c';g.fillRect(383,548,64,36);for(let i=0;i<4;i++){g.fillStyle='#ffd98a';g.fillRect(390+i*14,554,8,26)}koepel(415,548,34,44);g.strokeStyle='#e8cf9c';g.lineWidth=4;g.beginPath();g.moveTo(415,504);g.lineTo(415,410);g.stroke()
g.fillStyle='#f5c518';g.fillRect(417,412,74,22);g.fillStyle='#2f8f46';g.fillRect(417,434,74,22)
for(const x of[40,715]){g.fillStyle=muur;g.fillRect(x-52,800,104,90);g.fillStyle='#e8cf9c';g.fillRect(x-56,796,112,9);koepel(x,796,52,84);raam(x-16,818,32,52)}
for(let i=0;i<4;i++)raam(300+i*61,800,42,68);for(const y of[912,1062])for(let i=0;i<13;i++)raam(8+i*59,y,36,y==912?92:92);for(let i=0;i<13;i++)raam(5+i*59,1212,42,118)
// casino ernaast
g.fillStyle=gr(620,0,w,0,'#0b2c1a','#14502c','#0a2415');g.fillRect(618,985,400,B-985);g.fillStyle='#f5c518';g.fillRect(610,975,410,14);g.fillRect(610,1090,410,8)
gloed(815,1040,260,'245,197,24',.4);g.font='400 92px It';g.textAlign='center';g.fillStyle='#ffe58a';g.shadowColor='#f5c518';g.shadowBlur=34;g.fillText('Casino',815,1066);g.fillText('Casino',815,1066);g.shadowBlur=0
for(let i=0;i<21;i++)for(const y of[982,1094]){g.fillStyle=i%2?'#fff3c4':'#8dffab';g.shadowColor=g.fillStyle;g.shadowBlur=12;g.beginPath();g.arc(622+i*19.500,y,4.500,0,7);g.fill()}g.shadowBlur=0
g.fillStyle=gr(0,1130,0,B,'#fff2c0','#ffc45e');g.fillRect(700,1140,230,B-1140);g.fillStyle='#ffffff55';g.fillRect(812,1140,6,B);g.strokeStyle='#c9962a';g.lineWidth=9;g.strokeRect(700,1140,230,B-1136);g.beginPath();g.moveTo(815,1140);g.lineTo(815,B);g.stroke()
g.strokeStyle='#e0b050';g.lineWidth=3;for(const[r,y]of[[40,1186],[24,1172]]){g.beginPath();g.ellipse(815,y,r,8,0,0,7);g.stroke()}
// luifel
for(let i=0;i<10;i++){g.fillStyle=i%2?'#f5c518':'#1d7a3c';const a=678+i*27.400;g.beginPath();g.moveTo(a+14-(i-4.500)*3,1112);g.lineTo(a+41-(i-4.500)*3-3,1112);g.lineTo(a+27.400,1160);g.arc(a+13.700,1160,13.700,0,Math.PI);g.fill()}
// planten
for(const x of[664,966]){g.fillStyle='#d9a92e';g.fillRect(x-20,1282,40,48);for(let i=0;i<3;i++){g.fillStyle=['#0f4a26','#1a6b38','#0f4a26'][i];g.beginPath();g.arc(x,1262-i*40,32-i*6,0,7);g.fill()}}
// boulevard met spiegeling
const src=document.createElement('canvas');src.width=w;src.height=B;src.getContext('2d').drawImage(c,0,0)
g.fillStyle=gr(0,B,0,h,'#2a2530','#141a22','#070c10');g.fillRect(0,B,w,h);g.save();g.beginPath();g.rect(0,B,w,h);g.clip();for(let y=0;y<520;y+=4){g.globalAlpha=.5*(1-y/520);const o=Math.sin(y*.11)*(2+y*.02)+Math.sin(y*.031)*y*.02;g.drawImage(src,0,Math.max(0,B-4-y*1.150),w,5,o,B+y,w,5)}g.restore()
g.fillStyle=gr(0,B,0,1720,'#2f8f46','#0f4a26aa','#0f4a2600');g.beginPath();g.moveTo(735,B);g.lineTo(895,B);g.lineTo(760,1740);g.lineTo(300,1740);g.fill();g.strokeStyle='#f5c518';g.lineWidth=5;g.globalAlpha=.6;g.beginPath();g.moveTo(735,B);g.lineTo(420,1630);g.moveTo(895,B);g.lineTo(745,1630);g.stroke();g.globalAlpha=1
// lantaarns
for(const x of[150,520]){g.fillStyle='#0c1518';g.fillRect(x-4,1140,8,230);g.fillRect(x-13,1355,26,16);gloed(x,1125,120);g.fillStyle='#fff6d6';g.shadowColor='#ffd070';g.shadowBlur=26;g.beginPath();g.arc(x,1125,16,0,7);g.fill();g.shadowBlur=0}
g.fillStyle=gr(0,1500,0,h,'#05090b00','#05090be6');g.fillRect(0,1500,w,h);g.fillStyle=gr(0,0,0,420,'#050d14cc','#050d1400');g.fillRect(0,0,w,420)}
