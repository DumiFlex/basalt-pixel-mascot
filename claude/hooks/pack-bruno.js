/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const INK="#17131f",WHITE="#ffffff",PAPER="#fbf5ea",layer=()=>new Array(8320).fill(null);let M=[1,0,
0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+o[2]*
s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=o},planted=(x,y,fn)=>{const o=M,a=Math.round(x),b=Math.round(y),[u,v]=at(x,y);M=[...o.slice(
0,4),Math.round(u)-o[0]*a-o[2]*b,Math.round(v)-o[1]*a-o[3]*b];try{return fn(a,b)}finally{M=o}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},raw=(l,x,y,c)=>{x=Math.round(x)+16,y=Math.
round(y)+20,x>=0&&y>=0&&x<104&&y<80&&(l[y*104+x]=c)},put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,v,c)},cell=(l,x,y)=>(x=Math.round(x)+16,y=Math.round(y)+20,x>=0&&y>=0&&x<104&&y<80?l[y*
104+x]:null),tilted=(w,h)=>Math.abs(M[1])>.02&&w*h>4,leaning=(l,x,y,w,h,c)=>{const cx=x+(w-1)/2,cy=y+(h-1)/2,a=Math.max(w,1)/2,b=Math.max(h,1)/2,[u,v]=at(cx,cy),D=M[0]*M[3]-M[1]*M[2],
r=Math.ceil(Math.hypot(a,b))+1,m=Math.round(u),n=Math.round(v);for(let q=n-r;q<=n+r;q++)for(let p=m-r;p<=m+r;p++){const i=p-u,j=q-v,e=(i*M[3]-j*M[2])/D,f=(j*M[0]-i*M[1])/D;e>=-a&&e<
a&&f>=-b&&f<b&&raw(l,p,q,c)}},rect=(l,x,y,w,h,c=1)=>{if(tilted(w,h))return leaning(l,x,y,w,h,c);if(h===1&&w>3&&Math.abs(M[1])>.3)return line(l,x,y,x+w-1,y,c);let[u,v]=at(x,y);M[0]<
-.7&&(u-=w-1,v-=h-1);for(let j=0;j<h;j++)for(let i=0;i<w;i++)raw(l,Math.round(u)+i,Math.round(v)+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(M[0]<.85){const w=rows[0].length,h=rows.length,
[u2,v2]=at(x+w/2,y+h/2),r=Math.ceil(Math.hypot(w,h)/2)+1;for(let q=Math.round(v2)-r;q<=v2+r;q++)for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=p-u2,b=q-v2,i=Math.floor(a*M[0]+b*M[1]+
w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?w-1-i:i];pal[k]&&raw(l,p,q,pal[k])}return}const[u,v]=at(x,y).map(Math.round);rows.forEach((r,j)=>[...r].forEach((k,i)=>{pal[k]&&
raw(l,u+(flip2?r.length-1-i:i),v+j,pal[k])}))},fill=(l,p,c)=>{let a=1e9,b=-1e9;for(const[,y]of p)a=Math.min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+.01,cut=[];
for(let i=0,j=p.length-1;i<p.length;j=i++){const[m,n]=p[i],[q,r]=p[j];n>v!=r>v&&cut.push((q-m)*(v-n)/(r-n)+m)}cut.sort((m,n)=>m-n);for(let i=0;i+1<cut.length;i+=2)for(let x=Math.ceil(
cut[i]-.01);x<cut[i+1]-.01;x++)raw(l,x,y,c)}},poly=(l,p,c=1)=>fill(l,p.map(([x,y])=>at(x,y)),c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,0,1,2].
map(k=>p[(i+k+n)%n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{
const[u,v]=at(cx,cy);if(Math.abs(M[1])>.3&&Math.abs(rx-ry)>.5){const o=[];for(let i=0;i<28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}for(let y=Math.
ceil(v-ry);y<=v+ry;y++)for(let x=Math.ceil(u-rx);x<=u+rx;x++)((x-u)/rx)**2+((y-v)/ry)**2<=1&&raw(l,x,y,c)},curve=(l,p,w0,w1,col=1)=>{const[a,b,c,d]=p.map(q=>at(...q));for(let i=0;i<=
60;i++){const t=i/60,v=1-t,q=k=>v**3*a[k]+3*v*v*t*b[k]+3*v*t*t*c[k]+t**3*d[k],r=(w0+(w1-w0)*t)/2,x=q(0),y=q(1);if(r<.8){raw(l,x,y,col);continue}for(let Y=Math.floor(y-r);Y<=y+r;Y++)
for(let X=Math.floor(x-r);X<=x+r;X++)(X+.5-x)**2+(Y+.5-y)**2<=r*r+.2&&raw(l,X,Y,col)}},line=(l,x0,y0,x1,y1,c=1,w=1)=>{const a=at(x0,y0),b=at(x1,y1),n=Math.max(1,Math.ceil(Math.max(
Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))));for(let i=0;i<=n;i++)for(let j=0;j<w;j++)raw(l,a[0]+(b[0]-a[0])*i/n+j,a[1]+(b[1]-a[1])*i/n,c)},tidy=(s,a,b,c,d)=>{for(let k=0;k<2;k++){const o=s.
slice();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const i=y*104+x,m=(x&&o[i-1]?1:0)+(x<103&&o[i+1]?1:0)+(y&&o[i-104]?1:0)+(y<79&&o[i+104]?1:0);o[i]&&m<2?s[i]=null:!o[i]&&m>2&&(s[i]=
o[i-1]||o[i+1])}}};function part(d,fn,ramp2,o={}){const s=layer();fn(s);let a=104,b=80,c=-1,e=-1;for(let i=0;i<s.length;i++)if(s[i]){const x=i%104,y=(i-x)/104;x<a&&(a=x),x>c&&(c=x),
y<b&&(b=y),y>e&&(e=y)}if(c<0)return s;a=Math.max(0,a-1),b=Math.max(0,b-1),c=Math.min(103,c+1),e=Math.min(79,e+1),o.tidy!==!1&&tidy(s,a,b,c,e);const g=(x,y)=>x<0||y<0||x>=104||y>=80?
null:s[y*104+x],[dk,base,hi]=ramp2.length>2?ramp2:ramp2.length>1?[ramp2[0],ramp2[1],ramp2[1]]:[ramp2[0],ramp2[0],ramp2[0]],n=o.n??1,q=Math.ceil(n*.7),h=Math.max(1,n-1);for(let y=b;y<=
e;y++)for(let x=a;x<=c;x++)g(x,y)?d[y*104+x]=s[y*104+x]!==1?s[y*104+x]:!g(x,y+n)||!g(x+h,y)||!g(x+q,y+q)?dk:!g(x,y-1)||!g(x-1,y-1)?hi:base:o.ink!==null&&(g(x-1,y)||g(x+1,y)||g(x,y-
1)||g(x,y+1))&&(d[y*104+x]=o.ink||INK);return s}const inked=(d,x,y,rows,pal,flip2)=>part(d,l=>art(l,x,y,rows,pal,flip2),[WHITE],{tidy:!1}),POST={b:"#33479c",h:"#6b82d6",s:"#22306e",
r:"#dc4654",q:"#a82438",k:"#23222f",y:"#ffc83d",w:"#fff0b0"},badge=(d,x,y,big)=>art(d,x-(big?3:2),y-2,big?["...w...","..wyy..","wwyyyyy",".yyyyy.",".yy.yy."]:["..w..","wyyyy",".yyy\
.","yy.yy"],POST),satchel=(d,x,y,w,h,tilt=0)=>{const a=w/2,box=(u,v,p,q)=>[[x+u,y+v],[x+p,y+v],[x+p+tilt,y+q],[x+u+tilt,y+q]];part(d,l=>poly(l,[[x-a+2.6,y-2.4],[x+a-3,y-3.6],[x+a-2,
y+2],[x-a+3,y+2]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,box(-a,0,a,h)),[POST.q,POST.r,"#ff8a86"],{tidy:!1}),line(d,x-a+1+tilt*.5,y+h*.55,x+a-1+tilt*.5,y+h*.55,POST.q),
badge(d,x+tilt*.5,y+h*.5,w>13)},shadow=(d,cx,w,k=1)=>{for(let i=0;i<2;i++)for(let x=Math.round(cx-w);x<=cx+w;x++){const j=Math.round(56+i+20)*104+x+16;x+16>=0&&x+16<104&&!d[j]&&Math.
abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.sin(TAU*(f*n/48+o)),DEG=Math.PI/180,lerp2=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(
a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,a,b)*
(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp2(
k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.
slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=
1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(x)+16,cy=Math.round(y)+20,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-104]||!l[i+104];let edge=0,ink=0,n=0;
for(let i=104;i<8216;i++)t[i]&&side(t,i)&&(edge++,t[i]===INK&&ink++);for(let v=0;v<80;v++)for(let u=0;u<104;u++){const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&q>=
0&&p<104&&q<80&&t[q*104+p];c&&(s[v*104+u]=c,n++)}if(ink>edge*.6){if(n<14)return;const o=s.slice();for(let i=104;i<8216;i++)!s[i]&&[i-1,i+1,i-104,i+104].some(j=>s[j]&&s[j]!==INK)&&(o[i]=
INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(8320);for(let s=0;s<t.length;s++)if(t[s]&&
!seen[s]){const q=[s];seen[s]=1;let l=104,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%104,y=q[h]/104|0;l=Math.min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)
for(let u=x-1;u<x+2;u++){const i=v*104+u;u>=0&&v>=0&&u<104&&v<80&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/104|
0;for(let y=b-Math.ceil((b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*104+Math.round(m+(x-m)/k),j=y*104+x;mine.has(i)&&!(free&&d[j])&&(d[j]=
t[i])}}},ground=(d,fn,y=55)=>{const t=layer();fn(t);for(let i=0;i<104*(y+20+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{if(k<=0)return;const t=layer();fn(t);let top=0;for(;top<
80&&!t.slice(top*104,top*104+104).some(c=>c);)top++;const b=y+20,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)for(let u=0;u<104;u++){const c=t[(v-s)*104+u];c&&(d[v*
104+u]=c)}if(k<1)for(const q of[-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],
FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6\
d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots,c)=>{for(const[x,y,t]of spots){const k=(f+t)%
48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big)=>art(d,x,y,big?[".##.##.","#######","#######",".#####.","..###..","...#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step2=8)=>{
for(let i=0;i<n;i++){const k=f-a-i*step2;k<0||k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[
0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=55)=>{
if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d\
5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{
for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{
const k=f-k0;if(!(k<0||k>20)){for(let i=0;i<14;i++){const a=i*TAU/14+.2,z=Math.sqrt(k)*4.2;raw(d,x+Math.cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec",
"#b496f5"][i%5]),k<15&&raw(d,x+Math.cos(a+.2)*z*.6,y+Math.sin(a+.2)*z*.5+k*k*.02,["#ffd166","#b496f5","#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h)=>{if(!ROOM)
return[x,y];const lo=38-ROOM[0]+2,hi=38+ROOM[1]-w-2;return[Math.max(lo,Math.min(x,Math.max(lo,hi))),Math.max(y,55-ROOM[2]+2)]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(
x0,y0,w,h+2);return grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>
0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw2?.(x,y,d2)}))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","\
#..#"],K:["#.#","#.#","##.","#.#","#.#"],"!":["#","#","#",".","#"],"?":["##.","..#",".#.","...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#",
"#","#","#"],E:["###","#..","##.","#..","###"],".":[".",".",".",".","#"],Y:["#.#","#.#",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".\
##","#..","#.#","#.#",".##"]," ":[".."]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{for(const k of MIRROR?
[...t].reverse():t)still(()=>art(d,x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{
for(let i=0;i<3;i++){const a=TAU*(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydd\
dydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),
bread:(d,x,y)=>part(d,l=>{rect(l,x-4,y-4,9,5),rect(l,x-3,y-6,7,2)},["#b9783a","#e6b06a","#f8d9a2"]),crumb:(d,x,y)=>part(d,l=>{rect(l,x-1,y-2,3,2),rect(l,x,y-1,3,2)},["#b9783a","#e6\
b06a","#f8d9a2"],{tidy:!1}),grass:(d,x,y)=>part(d,l=>{for(const[i,h]of[[-3,5],[-1,8],[1,7],[3,4]])line(l,x+i*.4,y,x+i,y-h,1,2)},GREEN,{tidy:!1}),corn:(d,x,y)=>{part(d,l=>ell(l,x,y-
5,2.6,5),GOLD);for(let i=0;i<4;i++)put(d,x-1+i%2*2,y-8+i*2,GOLD[0]);part(d,l=>blob(l,[[x-4,y-5],[x-1,y-2],[x+1,y-2],[x+4,y-5],[x+2,y+1],[x-2,y+1]]),GREEN)},melon:(d,x,y,k=3)=>{part(
d,l=>poly(l,[[x-7,y-7],[x+8,y-7],[x+5,y-2],[x+2,y+.9],[x-2,y+.9],[x-5,y-2]]),["#2c7a4b","#46b06a","#46b06a"]),poly(d,[[x-5,y-7],[x+6,y-7],[x+3,y-2],[x+1,y-.9],[x-1,y-.9],[x-3,y-2]],
"#ff5f6d");for(const[i,j]of[[-2,-5],[1,-4],[3,-6],[0,-2]])put(d,x+i,y+j,INK)},yuzu:(d,x,y)=>{part(d,l=>ell(l,x,y-3,3.4,3.2),["#d9821e","#ffb02e","#ffd98a"]),rect(d,x,y-7,2,1,"#46b0\
6a")},mug:(d,x,y)=>{part(d,l=>{rect(l,x+3,y-5,3,1),rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2\
a")},fish:(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),poly(l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},BLUE,{tidy:!1}),put(d,x-2,y-2,INK)},gift:(d,x,y)=>{part(d,l=>rect(l,x-5,y-8,11,9),REDS,{tidy:!1}),
rect(d,x-5,y-9,11,2,REDS[2]),rect(d,x,y-9,2,10,GOLD[1]),part(d,l=>{rect(l,x-3,y-12,3,2),rect(l,x+2,y-12,3,2)},GOLD,{tidy:!1})},egg:(d,x,y,gold)=>part(d,l=>ell(l,x,y-3.4,3.4,4.2),gold?
GOLD:["#c9b79a","#f4e7d0","#ffffff"]),ball:(d,x,y,a=0)=>part(d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<=20&&raw(l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#\
d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)
rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(d,x-1,y-9,4,2,WHITE),rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(
d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>{part(d,l=>{rect(l,x,y-7,5,6),rect(l,x-5,y-3,10,3)},["#5a3fa8","\
#8b62e0","#b496f5"],{tidy:!1}),rect(d,x-5,y,10,1,WHITE)}},laptop=(d,x,y,k,f,glow)=>{part(d,l=>rect(l,x,y-1,16,2),GREY,{tidy:!1});const a=lerp2(0,104,k)*DEG,c=Math.cos(a),s=-Math.sin(
a),n=12;if(part(d,l=>{for(let i=0;i<=n;i++)rect(l,x+1+c*i,y-2+s*i,2,1)},["#3c3e4c","#5a5b67","#8a8c9c"],{tidy:!1}),glow&&k>.9)for(let i=2;i<11;i++)put(d,x+3+c*i,y-2+s*i,(f+i)%12<6?
"#8fd6ff":"#5b9bec")},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#5a3fa8","#8b62e0","#b496f5"],LINES="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf2=(u,v,n,tones2,opt,b=0)=>{const m=Math.
round(Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones2,{
tidy:!1,...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);for(let j=n-
1;j>1;j-=2)on(3,8,j,LINES)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);return}
if(page(leaf2(12,0,6,C),5),k>=1)page(leaf2(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf2(u,v,5,C);u<-2?page(on,4):u>3&&on(Math.round(u*.35),Math.
round(u*.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf2(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",PAPER,WHITE],
{ink:"#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-
s(2,0)],[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left)=>{
if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=104,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%104),b=Math.max(b,i%104));const lim=v=>Math.
round(lerp2(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%104,v=i/104|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},ID="bruno",NAME="Bruno",SHADE=38,WIDE=22,
PULL=36,SLOTS={head:["yuzu","winter","santa","straw","towel","flowers","party","tophat","cowboy","crown","rose","nest","basket","horns"],neck:["bow","scarf","lei","bandana","bell",
"goldbow","ring","leaves"],full:["iron","frog","mummy","pig","gift","butterfly","bunny","melon","hedgehog","sheep","deer","postie"]},OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.
full],wears=o=>(o?.outfit||"plain").split("+"),hatOf=o=>wears(o).find(k=>SLOTS.head.includes(k)),COLOURS={brown:[["#96593a","#bf8049","#e3b173"],["#6b3d33","#885038"],["#54302f","#\
6d4038","#865444"],["#e09a2b","#ffd04f","#fff0a0"]],sand:[["#b08a5a","#dcb985","#f6dfb4"],["#8a6844","#b08a5a"],["#6b4c3a","#8a6650","#a88068"],["#3f87c4","#6cbcf0","#c3e6ff"]],cocoa:[
["#4b2e2a","#6e463b","#976655"],["#38211f","#4b2e2a"],["#2b1a1c","#3d2627","#573838"],["#c4c9dc","#ffffff","#ffffff"]],slate:[["#565c74","#7d859e","#adb5c9"],["#40455a","#565c74"],
["#33374a","#474c62","#62687f"],["#b8344a","#f0616a","#ffb0ac"]],mint:[["#5f9c86","#93cbb1","#cdeedd"],["#467a69","#5f9c86"],["#37604f","#4d7f6b","#6fa38d"],["#d27a2b","#ff9f4a","#\
ffd0a0"]],snow:[["#b9c0d6","#eef1f9","#ffffff"],["#939bb8","#b9c0d6"],["#6f7794","#98a0bc","#c0c7dc"],["#8c5bd0","#b98af0","#e2ccff"]],rose:[["#b8687c","#e594a2","#ffc6cb"],["#8f4c\
62","#b8687c"],["#74394f","#934f65","#b0697c"],["#4a9a62","#7fd08c","#cdf5c9"]]},SUIT=[[["#8e1f2d","#cf3344","#f07a78"],["#6e1a2a","#8e1f2d"],["#b57614","#f2b436","#ffe08a"],["#a81\
b2c","#e04a50","#ff9a8c"]]][0],FROG=[["#3f8a4c","#66bd62","#b0e694"],["#2f6a3d","#3f8a4c"]],HATTER=["#211f33","#3a3856","#66638c"],LINEN=[["#a8966c","#ece3ca","#fffdf4"],["#7f7355",
"#b8aa86"]],SHEET=["#aab4d2","#f4f6fd","#ffffff"],GLITTER=["#b57614","#ffc531","#fff1b8"],RUBBER=["#e08a1c","#ffc93c","#fff0a0"],PINK=["#ff9db8","#ffd3df"],LEAFY=[["#a8341f","#dc5a\
2e","#ff9b62"],["#b86a14","#f0a02c","#ffd67a"],["#7d2a2a","#b43a34","#e8776a"]],heartAt=(d,x,y,c)=>{for(const[i,j,w]of[[0,0,1],[2,0,1],[0,1,3],[1,2,1]])rect(d,x+i,y+j,w,1,c)},inside=(d,shape,fn,col)=>{
const t=layer();fn(t),shape.forEach((c,i)=>{c&&t[i]&&d[i]&&d[i]!==INK&&(d[i]=t[i]===1?col:t[i])})},flutter=(d,o,far)=>{const k=.84+.16*Math.sin((o.f||0)*TAU/24),w=(x,y)=>[43+(x-43)*
k-(far?7:0),33+(y-33)*(1.05-.1*k)+(far?1:0)],V=l=>l.map(p=>w(...p)),C=far?["#8a3a12","#c2621c","#e08a34"]:["#c2561a","#ff9a2e","#ffd06a"],K="#3a2436";if(part(d,l=>blob(l,V([[42,35],
[40,25],[42,13],[50,5],[61,2],[67,6],[66,17],[60,26],[52,33]])),C,{n:1}),part(d,l=>blob(l,V([[45,35],[57,27],[66,27],[69.6,33],[67,41],[58,44],[49,41]])),C,{n:1}),!far){for(const[a,
b,c,e]of[[45,31,46,12],[46,31,54,7],[47,31,63,12],[49,35,66,30],[49,36,64,40]])line(d,...w(a,b),...w(c,e),K);for(const[x,y]of[[48,8.6],[54.6,5.4],[61,4.4],[64.6,8],[64,14],[61,21],
[66.6,30.4],[67,35.4],[63,40.4]]){const[u,v]=w(x,y);ell(d,u,v,1.6,1.6,K),put(d,u,v,WHITE)}}},SUITS={pig:{c:[["#c96a86","#f7a3b8","#ffd3dd"],["#a8506e","#c96a86"],["#b85575","#e27d9\
b","#f7a3b8"],["#30364a","#565e7a","#8d97b5"]],mini:"tophat",ears:"pig",snout(d,X,front){const c=front?26.5:12.4,y=front?33.6:32.4,w=front?5.4:4;part(d,l=>ell(l,X(c),y,w,4),["#c96a\
86","#ffb9c9","#ffe3ea"],{n:1});for(const k of front?[-2.4,1.4]:[-1.8,1.2])rect(d,X(c+k),y-1,front?2:1,3,"#8f3f5c")},back(d,P){const t=-P.vx*.6;for(const[a,b,c,e]of[[58,36,62,35],[
62,35,63.6,32],[63.6,32,61,30.4],[61,30.4,60,33],[60,33,64.6,34.4]])line(d,a,b,c+t,e,"#17131f",3);for(const[a,b,c,e]of[[58,36,62,35],[62,35,63.6,32],[63.6,32,61,30.4],[61,30.4,60,33],
[60,33,64.6,34.4]])line(d,a+1,b,c+1+t,e,"#f7a3b8")},over(d,P){const x=30+P.hx*.3,y=Math.min(P.rot||P.dy?49:49-Math.max(0,P.by-1),47.4+Math.max(0,P.hy)*.5);part(d,l=>blob(l,[[37,41],
[41,41],[39,45.6],[33,48.6],[29,48.4],[32,45.6]]),REDS,{n:1}),part(d,l=>ell(l,x-P.vx*.4,y+.4,3.6,3.6),GOLD,{n:1});for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]])rect(d,x-P.vx*.4+i-.4,
y+.4+j-.4,1,1,"#2f8a45")},top(d,X,front,P){const e=Math.round(P.ear);for(const[a,b]of front?[[19,14.6],[34,38.4]]:[[25,22.4],[34,37.6]])part(d,l=>blob(l,[[X(a-3),23],[X(a-2+(b-a)*.4),
17.6+e],[X(b),15+3*(1-FLAT)+e],[X(a+3+(b-a)*.3),18.6+e],[X(a+3.4),23.6]]),["#c96a86","#f7a3b8","#ffd3dd"],{n:1});if(front)return;const x=X(39.4),y=19;line(d,x,y+5,x-1,y+2,"#2f8a45"),
part(d,l=>{for(const[i,j]of[[-2,-1.6],[2,-1.6],[-2,2],[2,2]])ell(l,x+i,y+j,2.1,1.9)},["#2f8a45","#56c06a","#b0f0a8"],{tidy:!1}),put(d,x,y,"#2f8a45")}},gift:{c:[["#c3cbe4","#fbfaff",
"#ffffff"],["#98a2c4","#c3cbe4"],null,null],face:1,on(d,P,q,torso,legs){inside(d,torso,l=>inBody(P,()=>{for(const[x,y]of[[33,30],[33,45],[38,35],[51,30],[54,36],[51,42],[54,47],[39,
48],[31,38]])heartAt(l,x,y+q*.5,REDS[1])}),1),inBody(P,()=>{const low=v=>P.rot||P.dy?v:Math.min(v,52.6-P.by);part(d,l=>blob(l,[[42.6,25+q],[48.6,25+q],[49.6,34],[48.6,44],[46.6,low(
52.4)],[40.6,low(52.4)],[42.6,44],[43.6,34]]),REDS,{n:1});for(const k of[-1,1])part(d,l=>blob(l,[[46,25.6+q],[46+k*4,28+q],[46+k*8,32.6+q],[46+k*9.6,29+q],[46+k*6,25+q]]),REDS,{tidy:!1}),
part(d,l=>blob(l,[[46,25+q],[46+k*5,17+q],[46+k*10,17.4+q],[46+k*10.6,22+q],[46+k*7,26+q]]),REDS,{n:2}),line(d,46+k*3,23.6+q,46+k*7,20.6+q,REDS[0]);part(d,l=>ell(l,46,24.6+q,2.8,2.8),
REDS,{tidy:!1})})},tag(d,X){part(d,l=>poly(l,[[X(31),21],[X(37),22],[X(37),27],[X(31),26]]),["#d9b25a","#ffe08a","#fff4c4"],{tidy:!1}),heartAt(d,Math.min(X(33),X(35)),23,REDS[1])}},
butterfly:{bird:1,wings:1,back(d,P,o){flutter(d,o,1)},on(d,P,q,torso,o){inBody(P,()=>flutter(d,o,0))},top(d,X,front){for(const[a,b,c]of front?[[21,13,1],[32,40,1]]:[[19,11,1],[24,17,
0]]){const p=[[X(a),23],[X((a*2+b)/3),16],[X(b),13]];for(let i=1;i<3;i++)line(d,...p[i-1],...p[i],INK);part(d,l=>ell(l,X(b),12.4,1.7,1.7),["#c2561a","#ff9a2e","#ffd06a"],{tidy:!1})}}},
bunny:{c:[["#b9bfd8","#f7f5fb","#ffffff"],["#949bb8","#b9bfd8"],null,null],hood:1,mini:"egg",back(d,P){part(d,l=>{for(const[x,y,r]of[[60,36,4],[62.4,38.6,3.6],[59.6,40.4,3.6]])ell(
l,x-P.vx*.4,y,r,r)},FUR,{n:1})},on(d,P,q,torso){inside(d,torso,l=>inBody(P,()=>ell(l,40,49,9,4.6,1)),PINK[1])},top(d,X,front,P){const b=clamp(P.vx,-3,3)*.7,u=FLAT,e=Math.round(P.ear),
ears=front?[[20.4,17,-1],[33.6,36,1]]:[[24,22,0],[33,38,1]];for(const[x,tx,k]of ears){const T=22-20*u,p=l=>l.map(([i,j])=>[X(x+(tx-x)*j+i+b*j*j),22-(22-T)*j+(j>.5?e:0)]);part(d,l=>blob(
l,p([[-2.6,0],[-3.6,.5],[-2.4,.92],[0,1.06],[2.4,.92],[3.6,.5],[2.6,0]])),FUR,{n:1}),blob(d,p([[-.8,.2],[-1.4,.5],[-.7,.84],[.8,.84],[1.4,.5],[.8,.2]]),PINK[0])}}},melon:{c:[["#2f7\
a3c","#6cc458","#b8ec8a"],["#235c2f","#2f7a3c"],null,["#2f8a45","#f0505e","#ff9a94"]],face:1,mini:"pip",on(d,P,q,torso){inside(d,torso,l=>inBody(P,()=>{for(const x of[30,37,52,58])
for(let y=24;y<54;y++)rect(l,x+1.6*Math.sin(y*.9)-(y-38)**2*.012*Math.sign(44-x)*-1,y,2+(y%5<2),1,1)}),"#2f7a3c"),inBody(P,()=>{const low=v=>P.rot||P.dy?v:Math.min(v,51.6-P.by);part(
d,l=>blob(l,[[38,31+q],[47,29.6+q],[55,33+q],[54,low(41)],[47,low(49)],[40,low(42)]]),["#d8efb8","#f6ffe0","#ffffff"],{tidy:!1,ink:"#2f7a3c"}),blob(d,[[40,33+q],[47,31.8+q],[53,34.4+
q],[52,low(40)],[47,low(46.6)],[41.6,low(41)]],"#f0505e");for(const[x,y]of[[43,35],[47,34],[50,37],[45,39],[48,42]])rect(d,x,low(y+q*.5),1,2,INK)})},cap:1,top(d,X,front){const c=front?
26.5:27;part(d,l=>blob(l,[[c-11,25],[c-9,20.6],[c-1,18],[c+7,19.4],[c+10.6,24],[c+4,23.4],[c-4,24]].map(([x,y])=>[X(x),y])),["#2f7a3c","#6cc458","#b8ec8a"],{n:1});for(const x of[-6,
0,6])line(d,X(c+x),20,X(c+x*1.2),23,"#2f7a3c",2);for(const[a,b,u,v]of[[0,18,1,14],[1,14,4,12.6]])line(d,X(c+a),b,X(c+u),v,INK,3);for(const[a,b,u,v]of[[0,18,1,14],[1,14,4,12.6]])line(
d,X(c+a)+1,b,X(c+u)+1,v,"#8fbf4a")}},sheep:{legs:1,c:[["#c4bccb","#fbf5ec","#ffffff"],null,null,null],face:1,on(d,P,q){inBody(P,()=>{const low=v=>P.rot||P.dy?v:Math.min(v,50.4-P.by);
part(d,l=>{for(const[x,y,r]of[[34,31,5],[39,27,5],[45.6,25.4,5],[52,27,5],[57.4,31,4.8],[60,37,4.8],[59,43.4,4.6],[54,47,4.6],[48,48.4,4.4],[41.6,48.6,4.4],[35.4,47.4,4.6],[32,40,6]])
ell(l,x,low(y+(y<40?q:0)),r,r);ell(l,46,low(38+q*.5),13,11)},["#c4bccb","#fbf5ec","#ffffff"],{tidy:!1,n:1});for(const[x,y]of[[39,32],[46,30],[53,33],[42.6,38],[50,37.4],[56,40],[38.6,
43.6],[46,44],[52.6,44.6]]){const v=low(y+q*.5-1);for(const[i,j]of[[-2,0],[-1,1],[0,1],[1,0],[1,-1],[0,-2]])put(d,x+i,v+j,"#d3cad8")}})},top(d,X,front){const c=front?26.5:28,u=FLAT;
part(d,l=>{for(const[x,y,r]of[[-8,23,3.4],[-4,20.6,3.8],[1,19.6,4],[6,20.8,3.8],[front?9:9.6,24,3.4]])ell(l,X(c+x),24-(24-y)*u,r,r)},["#c4bccb","#fbf5ec","#ffffff"],{tidy:!1,n:1});
for(const x of[-4,2,7])for(const[i,j]of[[-1,0],[0,1],[1,0]])put(d,X(c+x)+i,21+j,"#d3cad8")}},deer:{c:[["#6e4128","#9c623a","#cf9560"],["#4f2f22","#6e4128"],["#4a2d28","#67403a","#8\
65a50"],null],mini:"santa",back(d,P){part(d,l=>blob(l,[[57,33],[62,29-P.vx*.3],[64,31],[61,36]]),FUR,{tidy:!1})},on(d,P,q,torso){inside(d,torso,l=>inBody(P,()=>{for(const[x,y]of[[44,
29],[49,28],[54,31],[47,33],[52,35],[57,37]])rect(l,x,y+q,2,2,1)}),"#f3dfc4"),inBody(P,()=>inFrame(clamp(P.hx,0,4),0,0,0,0,()=>{const low=v=>P.rot||P.dy?v:Math.min(v,52.6-P.by);part(
d,l=>blob(l,[[38.4,26+q],[41.8,26+q],[43.4,34],[42.6,43],[40,low(51.4)],[36.6,low(51.4)],[39.4,43],[40,34]]),REDS,{n:1});for(const y of[30,36.4,43])part(d,l=>ell(l,41.4,y+(y<38?q:0),
1.9,1.9),GOLD,{tidy:!1})}))},snout(d,X,front){const[x,y]=front?[26.5,32]:[11,30.4];front&&rect(d,22,33,1,1,INK),part(d,l=>ell(l,X(x),y,3.1,3),["#b3182c","#ff3b46","#ffb0a8"],{tidy:!1}),
put(d,X(x)-1,y-1,WHITE),front||rect(d,X(16),31,1,2,INK)},top(d,X,front){const u=FLAT;for(const[a,k]of front?[[21,-1],[32,1]]:[[23.4,-1],[33,1]])part(d,l=>{const Z=(i,j)=>[X(a+k*i),
22-j*u];for(const[p,r]of[[[0,0],[2,6]],[[2,6],[2.4,12]],[[2.4,12],[5.4,16]],[[2,6],[6.6,8.4]],[[6.6,8.4],[8,12]],[[2.4,11],[-.6,14.6]]])line(l,...Z(...p),...Z(...r),1,2)},["#8a5f3a",
"#cf9f66","#f3d6a4"],{tidy:!1})}},postie:{mini:"postie",top(d,X,front){HAT.postie(d,X,front)}},hedgehog:{mini:"acorn",spikes:1,on(d,P,q){inBody(P,()=>{const low=v=>P.rot||P.dy?v:Math.
min(v,52-P.by),S=["#3f2c2d","#6b4d44","#8d6a59"],e=(a,r)=>[46+Math.cos(a)*(15+r),low(40+q+Math.sin(a)*(13.6+r*.9))];part(d,l=>{const p=[[33,46]];for(let i=0;i<=13;i++){const a=lerp2(
-175,40,i/13)*DEG;p.push(e(a,0)),i<13&&p.push(e(a+17*DEG,5.4))}p.push([50,49],[40,48]),poly(l,p)},S,{tidy:!1,n:1});for(let j=0;j<4;j++)for(let i=0;i<7-j;i++){const a=lerp2(-165,32,
(i+j%2*.5)/(6.4-j))*DEG,r=11.4-j*3.1,c=Math.cos(a),z=Math.sin(a),x=46+c*r,y=low(40+q+z*r*.9);line(d,x-1.4,y+1,x+1.2+c*1.6,y-1+z*1.6,"#c9a27f"),put(d,x-1.4,y+2,S[0]),put(d,x-.4,y+1.4,
S[0])}for(const[i,[x,y]]of[[37,26.6],[55,31],[47,39]].entries())part(d,l=>poly(l,[[x-1,y-4],[x+3,y-3],[x+4,y+1],[x,y+4],[x-4,y+1],[x-3,y-2]].map(([a,b])=>[a,b+q])),LEAFY[i],{tidy:!1}),
line(d,x,y-1+q,x,y+3+q,LEAFY[i][0]);part(d,l=>ell(l,46,20.6+q,4.2,4),REDS,{n:1}),line(d,46,17+q,47,14.6+q,"#5b3a29"),part(d,l=>blob(l,[[47,16+q],[50,13.6+q],[51.4,15.6+q],[48.6,17+
q]]),GREEN,{tidy:!1})})},top(d,X,front){const c=front?26.5:29,w=front?10.4:10;part(d,l=>{const p=[];for(let i=0;i<=7;i++){const a=lerp2(-172,front?-8:24,i/7)*DEG,b=a+(front?12:17)*
DEG;p.push([X(c+Math.cos(a)*w),26+Math.sin(a)*6.6*(a<0?FLAT:1)]),i<7&&p.push([X(c+Math.cos(b)*(w+3.4)),26+Math.sin(b)*11*(b<0?FLAT:1)])}front||p.push([X(35),27]),p.push([X(c+4),23.6],
[X(c-5),23.8]),poly(l,p)},["#3f2c2d","#6b4d44","#8d6a59"],{tidy:!1,n:1});for(const x of[-6,-2,2,6])line(d,X(c+x),22,X(c+x+1.4),22-2.4*FLAT,"#c9a27f")}}},suitOf=o=>SUITS[wears(o).find(
k=>SUITS[k])],REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,by:0,lean:0,sq:0,hx:0,hy:0,ha:0,face:1,open:0,chew:0,ear:0,lx:0,ly:0,f1x:0,f1y:0,f2x:0,f2y:0,f3x:0,f3y:0,f4x:0,f4y:0,pipe:0,back:0,
free:0,bx:27,by2:20,up:0,bf:1,ba:0,flap:0,bo:0},HIP=[50,47],hips=(P,x,y)=>{const c=Math.cos(P.lean*DEG),s=Math.sin(P.lean*DEG),u=x-HIP[0],v=y-HIP[1];return[HIP[0]+u*c-v*s,HIP[1]+u*
s+v*c+P.by]},inAll=(P,fn)=>inFrame(P.dx,P.dy,P.rot,38,43,fn),inBody=(P,fn)=>inFrame(0,P.by,P.lean*DEG,...HIP,fn),inHead=(P,fn)=>{const[x,y]=hips(P,32,32);inFrame(P.hx+x-32,P.hy+y-32,
P.ha*DEG,30,34,fn)},spot=(P,x,y)=>{let r;return still(()=>inAll(P,()=>inHead(P,()=>{r=at(x,y)}))),r},tip=P=>spot(P,Math.abs(P.face)<.45?26:28-18*Math.sign(P.face),38),SUITLOW=["gif\
t","pig","melon","hedgehog","sheep"],hatted=o=>!!hatOf(o)&&hatOf(o)!=="nest"||wears(o).includes("frog")||!!suitOf(o)&&!suitOf(o).bird&&!SUITLOW.includes(wears(o).find(k=>SUITS[k])),
perch=(P,o)=>{const h=spot(P,27,hatOf(o)==="nest"?18.4:20),k=hatted(o)?1:P.back;let b;return still(()=>inAll(P,()=>inBody(P,()=>{const a=P.aside||0;b=at(50+a,27+P.sq+.3*a)}))),[lerp2(
h[0],b[0],k),lerp2(h[1],b[1],k)]},birdAt=(P,o)=>{const[x,y]=perch(P,o),s=P.free>0&&P.free<1?Math.sin(Math.PI*P.free):0,round=P.bx<34&&P.by2>y+14?s:0;return[Math.max(-8,lerp2(x,P.bx,
P.free)-21*round),lerp2(y,P.by2,P.free)-5*round-P.up-(hatted(o)&&P.free>0&&P.free<1&&P.bx<34?24*Math.sin(Math.PI*P.free):0)]},MINI={postie:[[".bbbbb.","bbyybbb",".rrrrr.","kkk...."],
POST],pig:[[".kkkk.",".kkkk.",".kkkk.","kkkkkk"],{k:HATTER[1]}],bunny:[[".p.p.p.","wwwwwww","pwpwpwp","w.w.w.w"],{w:"#8fdcd6",p:"#ffe08a"}],melon:[["...g..","..gg.."],{g:"#2f8a45"}],
hedgehog:[["...k..",".bbbb.","bdbdbb","dbdbdb"],{k:"#5b3a29",b:"#94643a",d:"#5b3a29"}],gift:[["rr.rr","rrRrr","r.R.r"],{r:"#ffd34d",R:"#c98a1b"}],butterfly:[["o...o",".k.k.",".k.k."],
{o:"#ff9a2e",k:INK}],horns:[["r....r","rr..rr"],{r:REDS[1]}],rose:[[".rr..","rdrr.","rrdrg",".rrg."],{r:REDS[1],d:REDS[0],g:"#46b06a"}],basket:[["..pp..",".pppp.","wywywy","pppppp",
".bbbb."],{p:"#ff8fab",w:WHITE,y:"#ffe08a",b:"#5fb8e8"}],santa:[["..hrr.",".hrrrw","wwwww."],{h:REDS[2],r:REDS[1],w:WHITE}],winter:[["..ww..",".pppp.","vvvvvv"],{w:WHITE,p:"#8b62e0",
v:"#b496f5"}],yuzu:[["..g..",".ooo.","ooooo",".ooo."],{g:"#46b06a",o:"#ffb02e"}],straw:[["..sss..","..rrr..","lssssss"],{l:"#ffe9a8",s:"#f0c869",r:"#e8505b"}],towel:[[".wwww.","wbw\
www"],{w:WHITE,b:"#6fa0ea"}],flowers:[[".p..y.","pwpyoy",".pggy."],{p:"#ff9db0",w:WHITE,y:"#ffe08a",o:"#f78f35",g:"#46b06a"}],tophat:[[".kkkk.",".kkkk.",".rrrr.","kkkkkk"],{k:HATTER[1],
r:REDS[1]}],cowboy:[["..bb.b..","..bbbb..","b.rrrr.b",".bbbbbb."],{b:"#a8693e",r:REDS[1]}],crown:[["y.y.y","yyyyy","yryby"],{y:GOLD[1],r:"#e8505b",b:"#4aa3e8"}],frog:[["ww..ww","wk\
..wk","gggggg","gggggg"],{w:WHITE,k:INK,g:FROG[0][1]}],party:[["..w..","..p..",".yyy.","ppppp"],{w:WHITE,p:"#5fb8e8",y:GOLD[1]}]},birdie=(to,x,y,ramp2,o={})=>still(()=>inFrame(x,y,
o.a||0,0,-4,()=>{const d=layer(),rim=mix(ramp2[0],INK,.4),s=(o.f??1)<0?-1:1,X=i=>s>0?i:2-i,p=l=>l.map(([i,j])=>[X(i),j]),w=clamp(o.flap||0,0,1.2),e=o.eye||"open",ex=s>0?-3:3,b=clamp(
o.open||0),ghost=wears(o).includes("mummy"),horn=wears(o).includes("goldbow")&&b<.3&&e!=="shut";ghost&&(ramp2=SHEET),o.air&&part(d,l=>{rect(l,X(1),0,1,3),rect(l,X(4),0,1,3)},["#f07\
03a"],{tidy:!1});const open=w>.15||o.air&&w>0,lift=clamp((w-.15)/.85),turn=(o.air?lerp2(58,-58,lift):lerp2(0,-58,lift))*DEG,wing=(l,x2,y2,len,wide)=>{const c=Math.cos(turn),z=Math.
sin(turn),q=(u,v)=>[x2+u*c-v*z,y2+u*z+v*c];blob(l,p([q(-1,-wide/2),q(len*.55,-wide/2-.3),q(len,-.4),q(len*.7,wide/2),q(0,wide/2)]))};if(open&&turn<-.35&&part(d,l=>wing(l,3,-7,5,2.4),
[ramp2[0],mix(ramp2[0],ramp2[1],.5)],{n:1}),ghost?part(d,l=>poly(l,p([[-5,-7],[-3,-10],[0,-11],[3,-10],[6,-7],[8,-2],[9,1],[6.6,-.4],[4.6,1],[2.4,-.4],[0,1],[-2,-.4],[-4,1],[-5,-2]])),
ramp2,{n:2}):part(d,l=>blob(l,p([[-5,-7],[-1,-10],[3,-8],[7,-7],[9,-8],[8,-3],[3,0],[-3,-1]])),ramp2,{n:2}),b>.3?(poly(d,p([[-9,-8],[-5,-8],[-5,-5.6]]),"#f0703a"),poly(d,p([[-8,-3],
[-5,-5],[-4.6,-3]]),"#d2502a")):poly(d,p([[-9,-5.6],[-5,-7],[-5,-4]]),"#f0703a"),wears(o).includes("iron"))part(d,l=>rect(l,Math.min(X(-5),X(-1)),-8,5,4),[GOLD[1]],{ink:null}),rect(
d,ex,-7,2,e==="shut"||e==="happy"?1:2,"#dffaff");else if(e==="shut")rect(d,ex,-6,2,1,INK);else if(e==="happy")rect(d,ex-1,-6,1,1,INK),rect(d,ex,-7,2,1,INK),rect(d,ex+2,-6,1,1,INK);else if(e===
"mad")rect(d,ex,-6,2,2,INK),line(d,ex-1+(s<0?3:0),-7,ex+2-(s<0?3:0),-9,INK);else if(e==="x")for(const[i,j]of[[-1,-8],[1,-8],[0,-7],[-1,-6],[1,-6]])put(d,ex+i,j,INK);else{const[u,v]=at(
ex+.5,-6.5);still(()=>{const p2=Math.round(u-.5),q=Math.round(v-.5);e==="wide"&&part(d,l=>ell(l,p2+.5,q+.5,2.1,2.1),[WHITE],{tidy:!1}),rect(d,p2,q,2,2,INK),e!=="wide"&&put(d,p2,q,WHITE)})}
if(o.shades&&(line(d,X(-6),-8,X(4),-8,INK),rect(d,Math.min(X(-5),X(-1)),-8,5,3,INK)),part(d,l=>open?wing(l,3.6,-4.8,6.6,3.6):blob(l,p([[1,-6],[6,-5.6],[5,-2.4],[1,-2.6]])),[ramp2[0],
mix(ramp2[0],ramp2[1],.6)],{n:1,ink:rim}),horn){const long=(o.beat||0)%48>36?8:3;line(d,X(-8),-5,X(-10-long),-5,"#e85fa0"),line(d,X(-8),-6,X(-10-long),-6,"#ffd166");for(let i=1;i<long;i+=
3)put(d,X(-10-i),-5,"#5fb8e8");long<5&&(put(d,X(-13),-7,"#e85fa0"),put(d,X(-12),-8,"#ffd166"),put(d,X(-11),-7,"#5fb8e8"))}const m=MINI[wears(o).includes("frog")?"frog":hatOf(o)||(wears(
o).includes("deer")?"santa":wears(o).includes("sheep")?"winter":wears(o).find(k=>SUITS[k]))];m&&inked(d,X(-4)-(s<0?m[0][0].length-1:0),-9-m[0].length+(e==="wide"?0:1),m[0],m[1],s<0),
d.forEach((c,i)=>{c&&(to[i]=c===rim&&[1,-1,104,-104].some(k=>!d[i+k])?INK:c)})})),foot=(d,P,x,w,u,v,ramp2,dk,iron)=>{const[tx,ty]=hips(P,x+w/2,47.4),X=x+u,Y=v,t=Math.min(52.4+Math.
min(0,v),ty),a=tx-w/2,z=u<-4?Math.max(0,Math.min(1,(-v-3)/4)):0;if(z?part(d,l=>blob(l,[[a-1,t-6*z],[a+w,t-8*z],[a+w+2,t-1],[a+w-1,t+4*z],[X+w,55.6+Y],[X-2,55.9+Y],[X-2,52.6+Y],[a-2,
t-1]]),ramp2,{n:2}):part(d,l=>blob(l,[[a,t],[a+w,t],[X+w,53+Y],[X+w-1,55.9+Y],[X-2,55.9+Y],[X-2,53.4+Y]]),iron?ramp2.length>2?["#b57614","#f2b436","#ffe08a"]:["#8a5a12","#b57614"]:
ramp2,{n:2}),iron)part(d,l=>blob(l,[[X-1.6,52.4+Y],[X+w,52+Y],[X+w,53.4+Y],[X+w-1,55.9+Y],[X-2,55.9+Y],[X-2.4,54+Y]]),ramp2,{tidy:!1});else for(const i of[-1,1])line(d,X+i,54+Y,X+i,
55+Y,dk)};function figure(d,P,o={}){for(const k of["dx","dy","hx","hy","by","sq"])P[k]=Math.round(P[k]);P.rot===0&&P.dy===0&&(P.hy=Math.min(P.hy,12-Math.max(0,P.by)));const suit=suitOf(
o),on=wears(o),iron=on.includes("iron"),linen=on.includes("mummy"),own2=COLOURS[o.colour]||COLOURS.brown,frog2=on.includes("frog"),C=iron?SUIT:frog2?[...FROG,own2[2],own2[3]]:linen?
[...LINEN,own2[2],own2[3]]:suit?.c?[0,1,2,3].map(i=>suit.c[i]||own2[i]):own2,[B,N,MZ,BIRD]=C,DK=suit?.c?N[0]:frog2?FROG[1][0]:linen?LINEN[1][0]:MZ[0],flying=P.free>.1||P.up>1,bird=()=>{
if(P.nobird||o.nobird)return;const[x,y]=birdAt(P,o);birdie(d,x,y,BIRD,{a:P.ba*DEG+(P.free>.5?0:P.rot),f:P.bf,flap:P.flap,open:P.bo,eye:P.beye||(P.eye==="shut"&&!flying?"shut":"open"),
outfit:o.outfit,air:flying,beat:o.f,shades:P.birdshades}),P.pipe&&pipe(d,P,linen?SHEET:BIRD,P.pipe)};P.bz==="under"&&bird(),inAll(P,()=>{foot(d,P,33,5,P.f3x,P.f3y,N,DK,iron),foot(d,
P,52,5,P.f4x,P.f4y,N,DK,iron),o.behind?.(d);const q=P.sq;suit?.back&&inBody(P,()=>suit.back(d,P,o)),linen&&inBody(P,()=>{const v=-P.vx,low=z=>P.rot||P.dy?z:Math.min(z,54.4-P.by);part(
d,l=>poly(l,[[57,36],[62+v,low(40-P.vy)],[65+v*2,low(47-P.vy)],[62+v*2,low(48-P.vy)],[59+v,low(43)],[56,40]]),LINEN[0],{tidy:!1})});const torso=inBodyGet(P,()=>part(d,l=>blob(l,[[26,
31+q],[37,26+q],[50,26+q],[59,33+q],[60+q*.5,43],[56,50],[44,52],[31,51],[27,44]]),B,{n:3}));linen&&wrap(d,torso,l=>inBody(P,()=>{for(const[a,b,c,e]of[[36,25,40,52],[42,25,48,52],[
48,25,57,50],[54,27,62,44],[28,47,46,30],[46,52,62,38],[40,46,60,28]])line(l,a,b+q,c,e)})),linen&&inBody(P,()=>{for(const[x,y,u,v]of[[44,32,46,38],[53,40,56,44],[51,28.4,53,31]])part(
d,l=>line(l,x,y+q*.6,u,v,1,2),[own2[0][0],own2[0][1],own2[0][1]],{ink:LINEN[0][0],tidy:!1})});const strap=fn=>inFrame(clamp(P.hx,0,4),0,0,0,0,fn),hang=v=>P.rot||P.dy?v:v-Math.max(0,
P.by);suit?.on?.(d,P,q,torso,o),foot(d,P,27,6,P.f1x,P.f1y,suit?.legs?own2[0]:B,DK,iron),foot(d,P,46,6,P.f2x,P.f2y,suit?.legs?own2[0]:B,DK,iron),iron?inBody(P,()=>{line(d,47,27+q,45,
33+q,B[0]),line(d,45,33+q,45,41,B[0]),line(d,45,41,41,45,B[0]);for(const[x,y,n]of[[50,33,5],[51,36,4],[52,39,3]])rect(d,x,y+q,n,1,GOLD[1])}):!linen&&(!suit||suit.wings||on.includes(
"postie"))&&inBody(P,()=>{for(const[x,y]of[[49,36+q],[53,42],[45,43]]){const[u,v]=[x,y];rect(d,u,v,2,1,B[0]),rect(d,u+1,v+1,2,1,B[0])}}),inBody(P,()=>{if(on.includes("ring")&&ring(
d,P,q),on.includes("postie")&&mailbag(d,P,q),on.includes("leaves")&&leaves(d,P,q),strap(()=>{on.includes("scarf")&&scarf(d,P,q),(on.includes("bell")||on.includes("bandana"))&&part(
d,l=>blob(l,[[36.6,25+q],[39.6,25.4+q],[42.6,29.4+q],[43.4,35],[41,41.4],[36,46],[30,48.6],[29,46],[35,43],[39,38.6],[40,34],[39,30+q]]),REDS,{n:1})}),frog2)for(const[x,y,n]of[[49,
32+q,3],[54,38,2],[47,41,2]])ell(d,x,y,n*.8,n*.6,FROG[0][0]);on.includes("lei")&&strap(()=>{for(const[i,[x,y]]of[[39,25],[41.4,29.4],[42,34.4],[41,39.4],[38,43.6],[33.6,46.4],[29,47.4]].
entries())part(d,l=>ell(l,x,y+q*(i<3),2.6,2.6),[["#d9557c","#ff8fab","#ffd0dc"],["#c98a1b","#ffd95e","#fff2ad"],["#b9c0d6","#ffffff","#ffffff"]][i%3],{tidy:!1}),put(d,x,y+q*(i<3),i%
3===1?"#d2601f":GOLD[1])}),iron&&(part(d,l=>ell(l,31.4,46.4,3.6,3.4),GOLD,{tidy:!1}),part(d,l=>ell(l,31.4,46.4,2,2),["#6fd3f2","#dffaff","#ffffff"],{ink:null,tidy:!1}))}),P.over?.(
d),inHead(P,()=>head(d,P,o,frog2||suit?.hood||suit?.face?own2:C,suit&&!suit.c?own2:suit?.ears?C:own2)),suit?.over&&inBody(P,()=>suit.over(d,P)),on.includes("bandana")&&inBody(P,()=>{
const x=31+P.hx*.3,y=Math.min(47,43.6+Math.max(0,P.hy)*.4),v=-P.vx,low=z=>P.rot||P.dy?z:Math.min(z,54.8-P.by);part(d,l=>poly(l,[[x-6,y+1],[x,y],[x+8,y-2],[x+5,y+4],[x+v,low(y+9)],[
x-3+v*.5,low(y+5.6)]]),REDS,{n:2});for(const[a,b]of[[-2,3],[2,2],[0,6],[5,0]])low(y+b+1)===y+b+1&&put(d,x+a+v*b/9,y+b,WHITE)}),on.includes("bell")&&inBody(P,()=>{const x=30+P.hx*.3,
y=Math.min(hang(48.6),45.6+Math.max(0,P.hy)*.5),v=-P.vx*.5;(P.rot||P.dy||P.by<.5&&Math.max(0,P.hy)<2)&&part(d,l=>ell(l,x+v*1.4+.4,y+7.4,1.4,1.2),[GOLD[0],GOLD[0],GOLD[1]],{tidy:!1}),
part(d,l=>poly(l,[[x-3,y-2],[x+3.9,y-2],[x+5.9+v,y+6],[x-5+v,y+6]]),GOLD,{n:2}),line(d,x-4+v,y+4,x+4.9+v,y+4,GOLD[0]),line(d,x-2,y,x-2.8+v*.6,y+2.6,GOLD[2]),heartAt(d,x,y+.4,REDS[1]);
for(const[i,j,c]of[[-5.4,-1.4,WHITE],[6,-3.4,"#8fb4ff"]])part(d,l=>{for(const[m,n]of[[0,-1.6],[1.6,0],[0,1.6],[-1.6,0]])ell(l,x+i+m,y+j+n,1.3,1.3)},[c,c,c],{tidy:!1}),rect(d,x+i-.4,
y+j-.4,1,1,"#ffc94d")}),on.includes("leaves")&&inBody(P,()=>{const x=30+P.hx*.3,y=Math.min(hang(50),47+Math.max(0,P.hy)*.5);part(d,l=>ell(l,x,y+1,2.6,3),WOOD.map((c,i)=>mix(c,GOLD[i],
.5)),{tidy:!1}),part(d,l=>rect(l,x-3,y-3,6,2),WOOD,{tidy:!1})}),on.includes("goldbow")&&inBody(P,()=>{const x=29+P.hx*.3,y=Math.min(hang(49),46.4+Math.max(0,P.hy)*.5),g=Math.floor(
(o.f||0)/6)%4;for(const k of[-1,1]){part(d,l=>blob(l,[[x,y],[x+k*7,y-5.4],[x+k*8.8,y],[x+k*7,y+5]]),GLITTER,{n:2});for(const[i,[u,v]]of[[4,-1],[6,2],[7,-3],[5,1]].entries())put(d,x+
k*u,y+v,i===g?WHITE:i===(g+2)%4?"#fff1b8":GLITTER[1])}part(d,l=>ell(l,x,y,2.4,2.6),GLITTER,{tidy:!1})}),on.includes("bow")&&inBody(P,()=>{const x=29+P.hx*.3,y=Math.min(hang(48.4),46+
Math.max(0,P.hy)*.5);for(const k of[-1,1]){part(d,l=>blob(l,[[x,y],[x+k*7,y-5.8],[x+k*10,y-4],[x+k*10,y+3.4],[x+k*7,y+5.2]]),GREEN,{n:2});for(const[u,v]of[[4,-1],[7,-3],[7,2],[9,0]])
rect(d,x+k*u-.5,y+v,1,1,"#fff3a8")}part(d,l=>ell(l,x,y,2.6,3),GREEN,{tidy:!1})});for(const k of on)LENT[k]&&inBody(P,()=>hung(d,29+P.hx*.3,Math.min(hang(48.4),46+Math.max(0,P.hy)*.5),
LENT[k],P.face<0))}),P.bz!=="under"&&bird()}const inBodyGet=(P,fn)=>{let r;return inBody(P,()=>{r=fn()}),r},wrap=(d,shape,fn)=>{const t=layer();fn(t),shape.forEach((c,i)=>{c&&t[i]&&
d[i]&&d[i]!==INK&&(d[i]=LINEN[0][0])})},ring=(d,P,q)=>{const low=v=>P.rot||P.dy?v:Math.min(v,54.4-P.by),s=part(d,l=>blob(l,[[40,21+q],[45,20.4+q],[49.4,25+q],[51,34],[50.4,44],[47,
low(52)],[42,low(54)],[37.6,low(52)],[37,44],[38.4,34],[37.6,26+q]]),RUBBER,{n:2}),t=layer();for(const y of[24,34,44])poly(t,[[34,y+q*.5+1],[54,y+q*.5-1],[54,y+3.4],[34,y+5.4]]);s.
forEach((c,i)=>{c&&t[i]&&d[i]!==INK&&(d[i]=d[i]===RUBBER[0]?"#c9cbe6":WHITE)}),part(d,l=>blob(l,[[43,21+q],[47,16.6+q],[50,18+q],[47,21.4+q]]),GREEN,{tidy:!1})},mailbag=(d,P,q)=>{const low=v=>P.
rot||P.dy?v:Math.min(v,43.6-P.by),y=low(37+q*.5);part(d,l=>poly(l,[[45,26+q],[48,26+q],[50.4,y],[47,y]]),[POST.q,POST.r,POST.r],{tidy:!1}),satchel(d,49-P.vx*.4,y,15,10.6,-P.vx*.3)},
FALL=[["#a8341f","#dc5a2e","#ff9b62"],["#b86a14","#f0a02c","#ffd67a"],["#7d2a2a","#b43a34","#e8776a"],["#8f7a1e","#cdb13a","#f0e08a"]],leaves=(d,P,q)=>{const low=v=>P.rot||P.dy?v:Math.
min(v,53-P.by);part(d,l=>blob(l,[[33,24+q],[44,23.6+q],[54,28+q],[57,36],[54,42],[44,44],[35,46],[31,46],[35,34]]),FALL[2],{n:2});for(const[i,[x,y]]of[[56,40],[50.4,43],[44.4,44.6],
[38.4,46],[33,47],[54,33],[47.6,36],[41.6,38],[37,40],[50,27],[44,29.6],[39.6,32]].entries()){const Y=Math.min(y+(y<40?q:0),low(48)),v=y>39?-P.vx*.5:0;part(d,l=>poly(l,[[x-1,Y-4],[
x+3,Y-3],[x+4,Y+1],[x+1.6,Y+2],[x+v,Y+6],[x-2,Y+2],[x-4,Y+1],[x-3,Y-2]]),FALL[(i*3+(i>4))%4],{tidy:!1}),line(d,x,Y-1,x+v*.5,Y+3,FALL[(i*3+(i>4))%4][0])}};let FLAT=1;const crown=l=>l.
map(([x,y])=>[x,y>18?y:18-(18-y)*FLAT]),HAY=["#c08f3a","#f0c869","#ffe9a8"],scarf=(d,P,q)=>{const c=["#2f7f8c","#4fb3bf","#a4e4e6"],low=v=>P.rot||P.dy?v:Math.min(v,54.8-P.by);part(
d,l=>blob(l,[[37,40],[43,39],[45-P.vx,low(50)],[44-P.vx,low(54)],[38-P.vx,low(54)],[38,46]]),c,{n:2}),line(d,39-P.vx,low(52),44-P.vx,low(52),WHITE),part(d,l=>blob(l,[[33,23+q],[40,
24+q],[44,30+q],[44,38],[39,45],[31,49],[25,47],[30,36]]),c,{n:2});for(const[a,b]of[[41,28],[42,36],[37,44]])line(d,a-2,b,a+2,b+(b>40?2:-1),WHITE)},LENT={},tailor={bite:["eat","mel\
on"],head:(id,p)=>{p?HAT[id]=(d,X)=>{const flip2=X(1)>X(2);M[0]<.85?inked(d,X(26)-(flip2?p.w-1-p.x:p.x),20-p.y,p.rows,p.pal,flip2):hung(d,X(26),20,p,flip2)}:delete HAT[id]},neck:(id,p)=>{
p?LENT[id]=p:delete LENT[id]},colour:(id,c)=>{c?COLOURS[id]=[c,[mix(c[0],INK,.2),mix(c[1],c[0],.55)],[mix(c[0],INK,.45),mix(c[0],INK,.25),c[0]],COLOURS.brown[3]]:delete COLOURS[id]}},
hung=(d,x,y,p,flip2)=>{const[u,v]=at(x,y);still(()=>inked(d,Math.round(u)-(flip2?p.w-1-p.x:p.x),Math.round(v)-p.y,p.rows,p.pal,flip2))},HAT={santa:(d,X)=>{part(d,l=>blob(l,crown([[
19,20],[20,13],[26,8],[32,9.4],[36,13],[37,16],[33,14.6],[32,19]]).map(([x,y])=>[X(x),y])),REDS,{n:2}),part(d,l=>blob(l,[[17,19.6],[25,17],[32,17.6],[32.6,21.4],[25,21.6],[18,23.6]].
map(([x,y])=>[X(x),y])),FUR),part(d,l=>ell(l,X(36.5),17.5,2.8,2.8),FUR,{tidy:!1})},winter:(d,X,front)=>{const a=front?0:-9*DEG,c=Math.cos(a),z=Math.sin(a),w=front?.9:1,p=l=>l.map(([
u,v])=>[X(24.6+u*w*c-v*z),22.6+u*w*z+v*c]),up=v=>v*FLAT,[px,py]=p([[1,up(-11.8)]])[0];if(part(d,l=>ell(l,px,py,3,2.8),FUR,{tidy:!1}),part(d,l=>blob(l,p([[-8.4,1],[-8.2,up(-5)],[-5.6,
up(-8.8)],[.6,up(-10.2)],[6.2,up(-8.6)],[8.8,up(-4.6)],[9,1]])),["#5a3fa8","#8b62e0","#b496f5"],{n:2}),FLAT>.8)for(let u=-6;u<7;u++){const[x,y]=p([[u,-5.6-(u%2+2)%2]])[0];put(d,x,y,
GOLD[1])}part(d,l=>blob(l,p([[-9,-2.2],[-4,-3],[4,-3],[9.4,-2.2],[9.6,1.6],[4,2],[-4,2],[-9,2]])),["#8b62e0","#b496f5","#d6c6ff"],{tidy:!1});for(let u=-6.5;u<9;u+=3){const[x,y]=p([
[u,-1]])[0];rect(d,x,y,1,2,"#8b62e0")}},straw:(d,X)=>{part(d,l=>ell(l,X(26),14+(1-FLAT)*4,7,5.6*FLAT),HAY,{n:2}),part(d,l=>poly(l,[[X(19.4),15.6],[X(32.6),15.6],[X(32.6),18],[X(19.4),
18]]),[REDS[1]],{ink:null,tidy:!1}),part(d,l=>blob(l,[[12,19],[19,17.4],[27,17],[34,17.4],[41,18.6],[38,21],[27,21.4],[15,21.6]].map(([x,y])=>[X(x),y])),HAY)},towel:(d,X)=>{const q=l=>l.
map(([x,y])=>[X(x),y]),T=["#b9c0d6","#f4f6fc","#ffffff"],K=["#3f6fc9","#6fa0ea","#b5d0ff"];for(const y of[0,-4.6]){part(d,l=>blob(l,q([[15.8,19.6+y],[17.4,17.4+y],[35,14.8+y],[37.2,
16.6+y],[36.6,20.2+y],[34.8,21+y],[18,23.4+y],[16,22.4+y]])),T,{n:1});for(const[a,w]of[[21,3],[26.4,1.4]]){const m=17+y-(a-20)*.15;poly(d,q([[a,m+.4],[a+w,m],[a+w+.3,m+5],[a+.3,m+5.4]]),
K[1]),line(d,X(a),m+.4,X(a+w),m,K[2])}}part(d,l=>poly(l,q([[31.4,16],[37.4,15],[39.4,24.6],[34,25.6]])),T,{n:1}),poly(d,q([[33,20.6],[38.2,19.6],[38.6,21.4],[33.4,22.4]]),K[1]);for(const x of[
34.6,36.4,38.2])line(d,X(x),25.4,X(x+.2),26.8,T[1])},flowers:(d,X)=>{line(d,X(17),23,X(35),19.6,GREEN[1],2);for(const[i,[x,y]]of[[17.6,22.4],[22.4,20.2],[27.4,18.8],[32.6,19]].entries())
part(d,l=>ell(l,X(x),y,2.7,2.6),[["#d9557c","#ff8fab","#ffd0dc"],["#b9c0d6","#ffffff","#ffffff"],["#c98a1b","#ffd95e","#fff2ad"],["#7a55c8","#b496f5","#dccbff"]][i],{tidy:!1}),rect(
d,X(x),y,1,1,i===2?"#d2601f":GOLD[1])},party:(d,X)=>{const t=20-15*FLAT;part(d,l=>poly(l,[[20,21.6],[33,19.6],[26.6,t]].map(([x,y])=>[X(x),y])),["#c23f80","#e85fa0","#ff9cc8"],{n:2}),
line(d,X(22),17.4,X(31),16,GOLD[1]),line(d,X(24),13,X(29),12.4,"#5fb8e8"),part(d,l=>ell(l,X(26.6),t,2.4,2.4),[GOLD[0],GOLD[1],GOLD[2]],{tidy:!1})},tophat:(d,X)=>{const t=y=>17-(17-
y)*FLAT,p=l=>l.map(([x,y])=>[X(x),y]);part(d,l=>poly(l,p([[19.6,18.6],[18.4,t(6)],[32.4,t(4.4)],[32.6,17.2]])),HATTER,{n:2}),part(d,l=>poly(l,p([[19.4,18.6],[19,t(14.4)],[32.6,t(13)],
[32.6,17.2]])),REDS,{ink:null,tidy:!1}),part(d,l=>blob(l,p([[12.6,19],[19,18.4],[27,17.4],[34,16.4],[40,16.4],[38,19.6],[27,21],[15,22]])),HATTER)},postie:(d,X,front)=>{const t=y=>18-
(18-y)*FLAT,p=l=>l.map(([x,y])=>[X(x),y]);part(d,l=>blob(l,p([[18.4,17],[13.6,t(11.6)],[16.4,t(8)],[26,t(6)],[36,t(6)],[39,t(9)],[35,15.4]])),[POST.s,POST.b,POST.h],{n:2}),part(d,l=>poly(
l,p([[18,20],[18,16.4],[35,14.4],[35,18]])),[POST.q,POST.r,POST.r],{tidy:!1}),part(d,l=>blob(l,p(front?[[16,19.6],[26,18.6],[36,19.6],[32,22.6],[20,22.6]]:[[8.6,21.4],[16,18.8],[25,
18.8],[25,21],[13,22.8]])),[POST.k,"#33323f","#6a697c"],{tidy:!1}),FLAT>.7&&badge(d,X(front?25.5:25),10.6,1)},cowboy:(d,X)=>{const t=y=>18-(18-y)*FLAT,c=["#7a4a2e","#a8693e","#d79a\
62"],p=l=>l.map(([x,y])=>[X(x),y]);part(d,l=>blob(l,p([[19,20],[19.4,t(12)],[22.4,t(8.4)],[26,t(10.4)],[29.6,t(7.4)],[33,t(10.4)],[33.6,18.6]])),c,{n:2}),part(d,l=>poly(l,p([[19,19.6],
[19,16.4],[33.4,14.8],[33.6,18]])),REDS,{ink:null,tidy:!1}),part(d,l=>blob(l,p([[9.6,16],[14,19],[20,19.6],[27,19],[34,18],[39,16.4],[42.6,12.6],[41,18],[35,21.4],[27,22.6],[16,23],
[11,20.4]])),c)},crown:(d,X)=>{const t=y=>20-(20-y)*FLAT,p=l=>l.map(([x,y])=>[X(x),y]);part(d,l=>poly(l,p([[18.4,22.6],[17,t(12.6)],[21.6,t(16.4)],[25.4,t(9.6)],[29.4,t(15.4)],[35,
t(10.4)],[34.6,20.4]])),GOLD,{n:2});for(const[x,y,c]of[[21,19.6,"#e8505b"],[26,19,"#4aa3e8"],[31,18.4,"#e8505b"]])rect(d,X(x),y,2,2,c)},horns:(d,X)=>{for(const[a,b,s]of[[20.6,17,-1],
[31.6,35.4,1]])part(d,l=>blob(l,[[X(a-2.6),22],[X(a-2.4+s),18],[X(b),21-9.6*FLAT],[X(a+2.6+s*.4),17.4],[X(a+2.8),21.4]]),REDS,{n:1})},rose:(d,X)=>{part(d,l=>{blob(l,[[X(33),21],[X(
38.6),17.4],[X(41),21],[X(37),24]]),blob(l,[[X(30),20],[X(25),21],[X(26),24.6],[X(31),23.4]])},GREEN,{tidy:!1}),part(d,l=>ell(l,X(32.6),18,5,4.7),REDS,{n:2});for(const[x,y]of[[31,16],
[32,15],[33,15],[34,16],[34,17],[33,18],[32,18],[29,18],[30,20],[31,21],[32,21],[35,20],[36,19]])put(d,X(x),y,REDS[0]);put(d,X(30),15,REDS[2])},nest:(d,X)=>{for(const[i,x]of[22.6,28,
32.6].entries())part(d,l=>ell(l,X(x),16.6+(1-FLAT)*3-i*.4,2.8,3.4),["#5b9fc0","#9fdcf0","#dff6ff"],{tidy:!1});const T=["#5b3a29","#94643a","#c99a5c"],twig=(c,l)=>{for(const[a,b,u,v]of l)
line(d,X(a),b,X(u),v,c)};twig(INK,[[17,17,13,13.6],[16,19,11.6,18],[37,15,41,11.6],[37,18,42,17]]),part(d,l=>blob(l,[[14.4,16.4],[19,17.8],[26,17.6],[33,16.6],[38.6,14.6],[38,20],[
34,23.6],[26,25],[19,24.4],[15.4,21]].map(([x,y])=>[X(x),y])),T,{n:2}),twig(T[2],[[16,18,21,20],[20,19,27,21],[26,19,32,22],[31,18,37,20],[18,22,24,21],[28,23,35,19]]),twig(T[0],[[
17,20,22,23],[23,19,25,23],[29,18,27,23],[34,17,30,22],[33,22,37,17]]),twig(T[1],[[17,17.6,14,14.6],[37,15.6,40,12.6]])},basket:(d,X)=>{const t=y=>20-(20-y)*FLAT,p=l=>l.map(([x,y])=>[
X(x),y]);part(d,l=>{const h=p([[18.6,t(13)],[19.4,t(7)],[23,t(2.6)],[28.6,t(1.8)],[32.6,t(5.4)],[34.4,t(12)]]);for(let i=1;i<h.length;i++)line(l,...h[i-1],...h[i],1,2)},HAY,{tidy:!1});
for(const[x,y,c,m]of[[21.4,11.6,["#d9557c","#ff8fab","#ffd0dc"],WHITE],[31.6,10.4,["#7a55c8","#b496f5","#dccbff"],GOLD[1]],[26.6,9.6,["#3f87c4","#6cbcf0","#c3e6ff"],WHITE]]){part(d,
l=>ell(l,X(x),t(y),3.2,4.2*FLAT),c,{tidy:!1});for(const i of[-2,0,2])put(d,X(x+i),t(y-1+(i?0:1)),m)}part(d,l=>poly(l,p([[16.4,t(13.4)],[35.6,t(11.6)],[34,19.6],[18.6,21.8]])),HAY,{
n:2});for(const[y,o]of[[15,0],[17,1.5],[19,0]])for(let x=19+o;x<34;x+=3.4)line(d,X(x),t(y)-(x-26)*.1,X(x+1.4),t(y)-(x-26)*.1,HAY[0]);line(d,X(16.6),t(13.4),X(35),t(11.8),HAY[2])},yuzu:(d,X)=>{
part(d,l=>ell(l,X(25),15.6,5.2,4.8),["#d9821e","#ffb02e","#ffd98a"],{n:2}),part(d,l=>blob(l,[[X(25),11],[X(29),7.6],[X(31),10],[X(27),11.6]]),GREEN,{tidy:!1})}};function head(d,P,o,[
B,N,MZ],[F]=[B]){const fc=P.face,front=Math.abs(fc)<.45,s=fc<0?-1:1,X=x=>s>0?x:56-x,b=clamp(P.open),e=P.eye||"calm",DK=MZ[0],skin=mix(F[0],F[1],.45),T=l=>l.map(([x,y])=>[X(x),y]),R=(x,y,w,h,c)=>rect(
d,s>0?x:X(x)-w+1,y,w,h,c),ear=Math.round(P.ear),lx=clamp(Math.round(P.lx),-1,1)*s,ly=clamp(Math.round(P.ly),-1,1),hat=P.nohat?null:HAT[hatOf(o)],iron=wears(o).includes("iron");if(front){
const linen=B===LINEN[0];for(const x of[18.4,34.6])part(d,l=>ell(l,x,21+(x>30?ear:0),2.8,3.2),iron?B:F);b>.1&&part(d,l=>blob(l,[[20,37],[33,37],[32.6,42+b*3],[30,44+b*4],[26.5,44.6+
b*4],[23,44+b*4],[20.4,42+b*3]]),B,{n:2});const face=part(d,l=>blob(l,[[15.6,27],[20,21.4],[26.5,20],[33,21.4],[37.4,27],[38,36],[34,43-(b>.1)],[26.5,44.6-(b>.1)*4],[19,43-(b>.1)],
[15,36]]),B,{n:3});if(linen&&(wrap(d,face,l=>{for(const q of[[15,25,38,21],[14,24,38,27],[14,35,22,45],[38,35,31,45],[20,42,38,39]])line(l,...q)}),part(d,l=>blob(l,[[16,27],[26.5,26],
[37,27],[36.6,31.6],[26.5,32],[16.4,31.6]]),F,{ink:LINEN[0][0]})),part(d,l=>blob(l,[[19,30.6],[26.5,28.4],[34,30.6],[35,36],[31,39.4],[26.5,40],[22,39.4],[18,36]]),MZ,{ink:null}),rect(
d,22,32,2,2,INK),rect(d,29,32,2,2,INK),suitOf(o)?.snout?.(d,X,1),b>.1){const y=41+b*4;part(d,l=>blob(l,[[22.6,39],[30.4,39],[30,y-1],[28,y],[25,y],[23,y-1]]),["#5c1f2e"],{tidy:!1}),
b>.4&&(rect(d,25,y-2,4,2,"#f08a92"),rect(d,25,39,2,2,WHITE),rect(d,27,39,2,2,WHITE),rect(d,27,40,1,1,"#c9cbe6"))}else rect(d,26,35,1,3,INK),rect(d,22+Math.round(P.chew),38,9,1,INK);
for(const[x,k]of[[17,1],[31,-1]])eye(d,x,28,e,lx*s,ly,1,skin,4);iron&&visor(d,e,b,P),P.shades&&shades(d,P.shades,15,38,27)}else{!wears(o).includes("frog")&&!suitOf(o)?.hood&&part(d,
l=>ell(l,X(25.5),20.5+(ear<0?1:0),2.6,3),B===LINEN[0]?[F[0],mix(F[0],F[1],.5)]:[N[0],N[1]]),b>.1&&part(d,l=>blob(l,T([[26,38],[28,42],[23,44+b*2.4],[16,43.6+b*4],[12.6,42.6+b*4],[12,
40.4+b*4],[18,39+b*2]])),B,{n:2});const linen=B===LINEN[0],face=part(d,l=>blob(l,T([[13,26],[20,22],[29,20],[37,23],[39.6,31],[37.6,40],[30,44],[b>.1?22:19,44-(b>.1?3:0)],[11,42-(b>
.1?3:0)],[9,34]])),B,{n:3});if(linen&&(wrap(d,face,l=>{for(const[a,b2,c,e2]of[[14,24,38,20],[18,27,40,24],[30,20,41,34],[32,33,41,38],[18,35,34,45],[26,44,41,33]])line(l,X(a),b2,X(
c),e2)}),part(d,l=>blob(l,T([[16,27.4],[24,26.4],[32.6,27],[33,31],[28,34],[18,34]])),F,{ink:LINEN[0][0]})),part(d,l=>ell(l,X(34.5),21.5+ear,3,3.3),iron?B:F),R(34,21+ear,1,2,iron?B[0]:
DK),part(d,l=>blob(l,T([[10,29],[14,26],[18,28],[19,34],[16,40-(b>.1?2:0)],[11,40-(b>.1?2:0)],[9,35]])),MZ,{ink:null}),suitOf(o)?.snout?suitOf(o).snout(d,X):(R(11,30,2,2,INK),R(16,
30,2,2,INK)),b>.1)part(d,l=>poly(l,T([[11,39],[24.6,39],[21,40+b*2.4],[13.4,40+b*4]])),["#5c1f2e"],{tidy:!1}),b>.4&&(line(d,X(14.6),39.4+b*3.4,X(20),39+b*2.6,"#f08a92",1),R(11,39,2,
2,WHITE)),o.held?.(d);else{o.held?.(d);const c=Math.round(P.chew);R(10+c,38+(c>0?1:0),12,1,INK),P.cheek&&(ell(d,X(24.5),40,2.8,2.2,B[0]),ell(d,X(24),39.4,2.6,2,B[1]))}iron?mask(d,T,
R,e,b,P):(eye(d,24,30,e,lx,ly,s,skin,6,X),R(25,36,4,1,"#e8907a")),P.shades&&shades(d,P.shades,X(s>0?18:36),X(s>0?36:18),29)}const suit=suitOf(o);if(wears(o).includes("frog")&&hood(
d,X,front,e,ear),suit?.hood&&hood(d,X,front,e,ear,suit.c[0]),e==="wide"&&(suit?.hood||wears(o).includes("frog")))if(front)for(const x of[17,31])eye(d,x,28,e,lx*s,ly,1,skin,4);else eye(
d,24,30,e,lx,ly,s,skin,6,X);FLAT=Math.max(.35,1-.65*Math.max(clamp(-M[0]),P.wig?1:0)),hat?.(d,front?x=>x+1.5:X,front),P.nohat||(suit?.top?.(d,X,front,P),suit?.tag?.(d,X)),P.wig?.(d,
X,front),o.onHead?.(d,X)}const hood=(d,X,front,e,ear,own2)=>{const p=l=>l.map(([x,y])=>[X(x),y]),eyes=front?[[18.6,19.4],[34.6,19.4]]:[[21,19.6],[33.4,18.6]];if(part(d,l=>{front?blob(
l,[[12.6,36],[12.4,27],[18,20],[26.5,18.4],[35,20],[40.6,27],[40.4,36],[35,43.6],[37,38],[37.4,32],[36.4,26.6],[31,24.6],[26.5,24.2],[22,24.6],[16.6,26.6],[15.6,32],[16,38],[18,43.6]]):
blob(l,p([[13,26],[20,20.2],[29,18.4],[37.6,21.6],[40.8,31],[38.6,40.6],[31,44.1],[24,44.2],[28.6,42],[32.4,37],[33,31],[30,27],[24,25.6]]))},own2||FROG[0],{n:2}),!own2)for(const[x,
y]of eyes){part(d,l=>ell(l,X(x),y+ear*.5,3.6,3.6),FROG[0],{tidy:!1});const u=X(x);e==="shut"||e==="happy"?rect(d,u-1,y,4,1,INK):(ell(d,u,y,2.2,2.2,WHITE),rect(d,u-(front||X(0)?0:1),
y,2,2,INK))}},visor=(d,e,b,P)=>{const G=["#b57614","#f2b436","#ffe08a"],u=b>.1,shut=e==="shut"||e==="happy",h=shut?1:e==="wide"||e==="open"?3:2;part(d,l=>blob(l,[[18,27],[21,24],[26.5,
25.4],[32,24],[35,27],[35.4,35],[32,u?38:41.4],[26.5,u?38.6:42.4],[21,u?38:41.4],[17.6,35]]),G,{ink:"#6e1a2a",n:2});for(const x of[19,29])rect(d,x,28,6,1,"#7a4a10"),rect(d,x,29,6,h,
e==="x"?"#7a4a10":"#dffaff");rect(d,24,34,1,1,"#7a4a10"),rect(d,29,34,1,1,"#7a4a10"),u||rect(d,22+Math.round(P.chew),38,10,1,"#7a4a10")},mask=(d,T,R,e,b,P)=>{const u=b>.1,G=["#b576\
14","#f2b436","#ffe08a"],c=Math.round(P.chew);part(d,l=>blob(l,T([[10,29],[14.4,25],[21,23.2],[28,23.6],[31.6,27],[31,32.6],[27,36.4],[23.6,u?38:41.6],[17,u?38.6:42],[11,u?38:40.6],
[9.2,35]])),G,{ink:"#6e1a2a",n:2}),u||(R(10+c,38,12,1,"#7a4a10"),R(22+c,37,1,1,"#7a4a10")),R(11,31,2,1,"#7a4a10");const shut=e==="shut"||e==="happy";R(21,29,8,shut?1:e==="wide"||e===
"open"?3:2,e==="x"?"#7a4a10":"#dffaff"),!shut&&e!=="x"&&R(21,29,2,1,e==="mad"||e==="calm"?G[0]:"#dffaff"),R(20,28,9,1,"#7a4a10"),part(d,l=>rect(l,Math.min(T([[34,0]])[0][0],T([[36,
0]])[0][0]),31,3,3),[G[1]],{ink:"#6e1a2a",tidy:!1})},shades=(d,k,x0,x1,y)=>inFrame(0,-10*(1-k),0,0,0,()=>{const a=Math.min(x0,x1),w=Math.abs(x1-x0);if(w>20)for(const x of[a,a+13])part(
d,l=>poly(l,[[x,y],[x+10,y],[x+8,y+5],[x+2,y+5]]),["#23253a","#3a3e5c","#9fd4ff"],{tidy:!1});else part(d,l=>poly(l,[[a+2,y],[a+13,y],[a+11,y+5],[a+4,y+5]]),["#23253a","#3a3e5c","#9\
fd4ff"],{tidy:!1});line(d,a,y,a+w,y,INK)});let LEVEL=null;function eye(d,x,y,e,lx,ly,s,skin,w,X=a=>a){if(M!==LEVEL&&(M[1]||M[0]<0)&&(M[0]>.8||e==="x")){const[u,v]=at(X(x+2),y);return still(
()=>{LEVEL=M;const U=Math.round(u),V=Math.round(v),z=s>0?1:-1;eye(d,0,V,e,lx,ly,s,skin,w,a=>U+z*(a-2))})}const R=(a,b,n,h,c)=>rect(d,s>0?X(a):X(a)-n+1,b,n,h,c),m=w>5?0:-1;if(e==="c\
alm")R(x,y-2,w,2,skin),R(x-1,y,w+1,1,INK),R(x+lx,y+1,w-2,2,INK),R(x+lx,y+1,2,1,WHITE);else if(e==="half")R(x,y-1,w,2,skin),R(x-1,y+1,w+1,1,INK),R(x+lx,y+2,w-2,1,INK);else if(e==="o\
pen")R(x+lx,y-2+ly,4,5,INK),R(x+lx,y-2+ly,2,2,WHITE);else if(e==="wide")part(d,l=>ell(l,X(x+2),y,3.6,3.6),[WHITE],{tidy:!1}),R(x+1+lx,y-1+ly,2,3,INK);else if(e==="shut")R(x-1,y+1,w+
1,1,INK),R(x,y-1,w-1,1,skin);else if(e==="happy")R(x-1,y+1,1,1,INK),R(x,y,1,1,INK),R(x+1,y-1,w-3+m+1,1,INK),R(x+w-2,y,1,1,INK),R(x+w-1,y+1,1,1,INK);else if(e==="mad"){for(let i=0;i<
6;i++)R(x-1+i,y+1-(i>>1),1,1,INK);R(x+1,y+2,3,2,INK)}else if(e==="sad"){for(let i=0;i<6;i++)R(x-1+i,y-2+(i>>1),1,1,INK);R(x,y+1,3,2,INK)}else if(e==="x")for(const[i,j]of[[0,-1],[3,
-1],[1,0],[2,0],[1,1],[2,1],[0,2],[3,2]])R(x+i,y+j,1,1,INK)}const TOPS={},topOf=id=>TOPS[id]??=(()=>{const l=layer();return still(()=>ITEMS[id](l,40,50)),clamp(70-Math.floor(l.findIndex(
c=>c&&c!=="#cfc8ff")/104),2,18)})(),oneGo=(t,k)=>{if(t<=k[0][0])return k[0].slice(1);const n=k.length-1;if(t>=k[n][0])return k[n].slice(1);let i=1;for(;t>k[i][0];)i++;const same=(a2,b2)=>a2&&
b2&&a2[1]===b2[1]&&a2[2]===b2[2],pace=(m,j)=>m<=0||m>=n||same(k[m],k[m-1])||same(k[m],k[m+1])?0:(k[m+1][j]-k[m-1][j])/(k[m+1][0]-k[m-1][0]),a=k[i-1],b=k[i],w=b[0]-a[0],u=(t-a[0])/w;
return[1,2].map(j=>(2*u**3-3*u*u+1)*a[j]+(u**3-2*u*u+u)*w*pace(i-1,j)+(3*u*u-2*u**3)*b[j]+(u**3-u*u)*w*pace(i,j))},drops=a=>[a.at[0],a.at[1]-(a.high||topOf(a.item))],STAY=26,STAYS=new Map,
stays=a=>{if(!a.item)return[0,0];if(STAYS.has(a))return STAYS.get(a);const first=a.intro||a,last=a.outro||a,there=(q,g)=>{const p=q.pose(clamp(g,0,q.len-1),{});return p.free>=.98&&
Math.hypot(p.bx-a.at[0],p.by2-a.at[1])<22},find=(q,at2)=>{for(let n=0;n<Math.min(STAY,q.len);n++)if(there(q,at2(n)))return n+1;return 0},r=[find(first,n=>n),a.back==="gone"?0:find(
last,n=>last.len-1-n)];return STAYS.set(a,r),r},pull=(a,k,P,stay,next)=>{const o=P.o||{},perched=perch(P,o),home=stay===1?[next.bx,next.by2]:perched,[tx,ty]=a.at,h=a.high||topOf(a.
item),there=drops(a),T=hatted(o)?-9:2,D=Math.max(20,46-h),up=Math.min(perched[1]-9,12),way=[[0,...perched],[.08,lerp2(perched[0],46,.55),up],[.2,47,D],[.25,47,D],[.4,42,T],[.53,lerp2(
tx,40,.4),T],[.64,Math.min(tx,8),lerp2(T,there[1],.4)],[.77,...there],[.8,...there]];stay>1?way.push([1,...there]):(tx<34&&way.push([.9,Math.min(tx+2,12),lerp2(there[1],home[1],.75)]),
way.push([1,...home])),[P.bx,P.by2]=oneGo(k,way),P.free=1,P.flap=k<.02||k>.98||stay>1&&k>.8?0:.5+.5*Math.sin(k*60),P.bf=k>.02&&k<.13||stay<2&&k>.84&&k<.99?-1:1,P.bz=k>.12&&k<.37?"u\
nder":0,P.beye="open";const got=k>.23,down=k>=.78;return P.lx=k>.4?0:1,P.eye="calm",{x:down?tx:P.bx,y:Math.min(ty,down?ty:P.by2+h),size:got?1:0,under:k<.37}},A={},back=p=>Object.fromEntries(
Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{A[id]={group,
name,len:48,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",stride=(k,v,n,lift,part2=.66)=>{k=(k%n+n)%n;const h=n*part2;return k<h?[v*(k-h/2),0]:[v*h*(.5-ease(
(k-h)/(n-h))),-lift*arc((k-h)/(n-h))]},step=(f,v,n,lift)=>{const[a,b,c,e]=[.25,0,.75,.5].map(o=>stride(f-o*n,v,n,lift));return{f1x:a[0],f1y:a[1],f2x:b[0],f2y:b[1],f3x:c[0],f3y:c[1],
f4x:e[0],f4y:e[1]}},gallop=(f,v,n,lift,m=1)=>{const[a,b,c,e]=[.52,.02,.44,-.06].map(o=>stride(f-o*n,v,n,lift,.4)),t=TAU*(f/n-.2);return{f1x:a[0]*m,f1y:a[1]*m,f2x:b[0]*m,f2y:b[1]*m,
f3x:c[0]*m,f3y:c[1]*m,f4x:e[0]*m,f4y:e[1]*m,lean:5*Math.cos(t)*m,dy:-Math.round(lift*.6*Math.max(0,Math.cos(2*t-Math.PI)))*m}},breathe=f=>({sq:wave(f,2)>.3?1:0}),beat=f=>.55+.5*Math.
sin(f*TAU/6),LIE={by:3,hy:5,f1x:-4,f3x:-4,f2x:-1,f4x:1},pose=(a,k)=>Object.fromEntries(Object.entries(a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;
for(;i<k.length-2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],t=b>a?go(f,a,b):1,o={};for(const n of new Set([...Object.keys(p),...Object.keys(q)]))n in REST?o[n]=lerp2(p[n]??
REST[n],q[n]??REST[n],t):o[n]=(t<.5?p:q)[n];return o},away=(f,k,x,y,o={})=>({free:k,bx:x,by2:y,flap:k>.02&&(k<.98||o.fly)?beat(f):0,...o}),says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-
5,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),shout=(d,x0,y0,t,k,c="#ffd166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].
length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},note=(d,x,y,c)=>art(d,x,y,[".##",".#.",".#.","##.","##."],{"#":c}),notes=(d,f,x,y,n=2)=>{for(let i=0;i<
n;i++){const k=(f+i*48/n)%48;k<34&&note(d,x+(i%2?9:-7)*(.3+k/40)+2*Math.sin(k/5),y-k*.55,["#ffd166","#b496f5","#ff9db0"][i%3])}},chewing=f=>f%8<4?1:0,stalk=(d,f,P,k=1,p)=>{const[x,
y]=p?.length?p:tip(P),c=chewing(f);if(k<1){k>.05&&line(d,x,y,x-8*k,y+1-c,GREEN[1]);return}line(d,x,y,x-7,y+1-c*2,GREEN[1]),line(d,x-7,y+1-c*2,x-9,y-2-c*2,GREEN[2]),line(d,x-6,y+1-c,
x-9,y+3-c,GREEN[0])},PUPS=["brown","sand","slate","cocoa","rose"],PUP=[".....nn.oo......","...hhhhhoo......","..hooooooo.hhh..","mmmooooooohooooo","mmmokooooooooooo","mmmokooosoooo\
ooo","mmmoooossoooooos",".ooosssssoooooss","....ssooooooosss"],climb=(d,x,half,fn,rate=1.25)=>{const at2=clamp(x,half-16+1,88-half-2),down=Math.round(Math.abs(x-at2)*rate);if(!down)
return fn(d,x);const t=layer();fn(t,at2),lower(d,t,down)},lower=(d,t,n=0)=>{const k=Math.round(n)*104,end=8008;for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},sunk=(d,k,h,fn)=>{if(k<=
.01)return;const t=layer();fn(t),lower(d,t,h*(1-k))},pup=(d,x,y,f=0,o={})=>climb(d,x,9,(l,a)=>cavy(l,a,y,f,o)),cavy=(d,x,y,f=0,o={})=>still(()=>{const me=COLOURS[LOOK.colour]?LOOK.
colour:PUPS[0],k=PUPS[o.kind||0],[B,N,MZ]=COLOURS[o.kind?k===me?PUPS[0]:k:me],s=o.walk&&f%8<4?1:0;x=Math.round(x)-7,y=Math.round(y);const rows=PUP.slice();o.shut&&(rows[4]="mmmoooo\
ooooooooo",rows[5]="mmmkkooosooooooo"),o.open&&(rows[6]="mrroooossoooooos");const t=y-(o.lie?8:10)-s;if(!o.lie)for(const[i,k2]of[[4,s],[12,1-s]])part(d,l=>rect(l,x+i+(o.walk?k2:0),
y-1,3,2),[N[1]],{tidy:!1});inked(d,x,t,rows,{n:N[1],o:B[1],s:B[0],h:B[2],m:MZ[1],k:INK,r:"#5c1f2e"}),o.gear?.(d,x+5,t)}),frog=(d,x,y,puff)=>{inked(d,x-6,y-7,["..gg...gg...",".gwkg.\
gwkg..",".ghhgghhgg..","ghgggggggggg","gkkkkkkkgggs",".ccccccgggss","..ccccgggss.",".gg.gg..ggs."],{g:GREEN[1],h:GREEN[2],s:GREEN[0],w:WHITE,k:INK,c:"#cdf5c9"}),puff&&part(d,l=>ell(
l,x-3,y-1,3.4,2.6),["#9fd9a0","#cdf5c9","#efffec"],{tidy:!1})},mirrored=(d,x,on,fn)=>{if(!on)return fn(d);const t=layer(),c=Math.round(clamp(x,-6,77))+16;fn(t);for(let y=0;y<80;y++)
for(let q=0;q<104;q++){const v=t[y*104+q],m=2*c-q;v&&m>=0&&m<104&&(d[y*104+m]=v)}},pond=(d,k,top=48,f=0)=>{if(k<=0)return d;const y0=lerp2(57,top,k),a=lerp2(30,-14,k),b=lerp2(44,85,
k),r=4;for(let y=58;y<60;y++)for(let x=-16;x<88;x++){const i=(y+20)*104+x+16;d[i]?.length===7&&(d[i]=null)}for(let y=Math.round(y0);y<=57;y++)for(let x=Math.round(a);x<=b;x++){const e=Math.
min(x-a,b-x),v=y-y0-(Math.sin(x/5+f/5)>.4?1:0),w=57-y;v<0||e<3-v||e<3-w||raw(d,x,y,v<1?"#c8ecff":v<2||(x*3+y*7+(f>>3)*5)%41<3?"#7cc7ff":"#4a93dd")}return d};add("idle","Waiting","S\
tands there",{pose:f=>({track:1,...breathe(f),ear:f>19&&f<25?f%2?-1:1:0})}),add("sway","Waiting","The bird goes for a walk",{len:96,pose:f=>{const m=f>8&&f<32||f>60&&f<84;return{...breathe(
f),back:bump(f,8,32,60,84),up:m?3*Math.abs(Math.sin(f*TAU/12)):0,bf:f>8&&f<56?-1:1,ba:f>38&&f<50&&f%6<3?-18:0,lx:m?1:0,ly:-1}}}),add("stare","Waiting","Looks at you",{len:96,pose:f=>{
const k=bump(f,8,16,78,88);return{...breathe(f),face:1-k,eye:f>40&&f<45?"shut":"calm",chew:k>.9&&f%16<8?1:0,ear:f>58&&f<64?f%2?-1:1:0}}}),add("preen","Small moments","The bird does\
 his ears",{len:72,once:1,pose:f=>{const k=bump(f,4,10,56,64),n=k>.9&&f%6<3;return{bf:f>3&&f<64?-1:1,ba:26*k+(n?14:0),ear:n?-1:0,eye:k>.5?"happy":"calm",beye:k>.5?"shut":"open",ha:-4*
k}}}),add("yawn","Small moments","Yawns, and so does the bird",{len:64,once:1,pose:f=>{const k=bump(f,4,16,28,38),b=bump(f,32,38,46,52);return{open:k,ha:10*k,hy:-1*k,eye:k>.3?"shut":
"calm",bo:b,ba:14*b,beye:b>.3?"shut":"open"}}}),add("scratch","Small moments","Has a scratch",{len:56,once:1,pose:f=>{const k=bump(f,4,12,40,50),s=k>.9?Math.sin(f*2):0;return{f2x:(-9+
s)*k,f2y:(-9+2*s)*k,lean:5*k+s,ha:6*k,hx:2*k,eye:k>.5?"happy":"calm",up:k>.9?1+s:0,beye:k>.5?"wide":"open"}}});const PIPE=[["g..............","yg...w.w.w.....","yggggggggggggoo","y\
ggooooooooog..","yg..o......o...","o...oooooooo..."],{g:"#ffc02e",y:"#fff3b8",o:"#c9761a",w:"#fff3b8"}],pipe=(d,P,ramp2,i)=>{const[x,y]=birdAt(P,P.o||{}),a=P.ba*DEG,bx=Math.round(x-
9*Math.cos(a)-1.6*Math.sin(a)),by=Math.round(y-4-9*Math.sin(a)-1.6*Math.cos(a));inked(d,bx-14,by-2,PIPE[0],PIPE[1]);const[dark,light]=[ramp2[0],mix(ramp2[0],ramp2[1],.6)],up=i>1?1:
0;for(const[u,v,w,h,c]of[[-3,3,9,3,INK],[-6,1-up,4,4+up,INK],[-2,4,8,1,dark],[-5,2-up,2,2+up,light]])rect(d,bx+u,by+v,w,h,c)};add("trumpet","With the others","The bird plays along",
{len:128,keep:1,pose:f=>{const b=f%32,i=b<12?0:b<20?1:2,k=f>119?1:(b-[0,12,20][i])/[12,8,12][i];return{ba:7*arc(clamp(k*1.4)),pipe:k<.4?2:1,bo:0,beye:"happy",eye:"happy",ha:3*Math.
sin(TAU*f/32),ear:f%16<3?1:0,f1y:f%16<4?-2:0}},fx:(d,f,P)=>{const[x,y]=birdAt(P,P.o||{});notes(d,f,x-26,y-13)}}),add("trumpet-wait","With the others","The bird waits for his turn",
{len:96,keep:1,pose:f=>({...breathe(f),ba:0,pipe:1,beye:f%40>36?"shut":"open",eye:"calm",lx:f>20&&f<60?1.5:-1,ear:f%32<3?1:0})}),add("chirp","Small moments","The bird has a song",{
pose:f=>({bo:f%12<7?1:0,ba:12*(f%12<7?1:0),beye:"happy",eye:"happy",ha:3*wave(f,2),ear:f%12<3?1:0}),fx:(d,f,P)=>{const[x,y]=birdAt(P,P.o||{});notes(d,f,x-6,y-10)}}),add("butterfly",
"Small moments","A butterfly on his nose",{len:96,once:1,pose:f=>{const s=bump(f,28,32,66,70);return{eye:f>6&&f<84?"open":"calm",lx:f<84?-1:0,ly:f<26||f>70?-1:0,ba:-14*bump(f,10,16,
80,88),beye:"open",bo:f>44&&f<50?1:0,chew:0,ha:3*s}},fx:(d,f,P)=>{const[nx,ny]=spot(P,9,28),k=ramp(f,0,5)*(1-ramp(f,90,95)),a=f/5,fly=[-4+5*Math.sin(a),6+4*Math.sin(a*1.7)],s=bump(
f,22,32,66,76),x=lerp2(fly[0],nx,s),y=lerp2(fly[1],ny-2,s),o=s>.95?f%24<18:f%6<3;k>.1&&inked(d,x-2,y-2,o?["##.##","#####",".#.#."]:[".#.#.",".###.",".#.#."],{"#":"#6cc4ec"})}}),add(
"stalk","Small moments","Chews on some grass",{len:96,item:"blade",at:[5,38],high:3,back:"gone",outro:{len:26,pose:f=>({chew:f%6<3?1:0,cheek:1,eye:f>14&&f<24?"happy":"calm"}),held:(d,f,P)=>stalk(
d,f,P,1-f/19)},pose:f=>({...breathe(f),chew:chewing(f),cheek:f%8<4?1:0,eye:f>60&&f<64?"shut":"calm"}),held:stalk}),add("load","Loading a model","The bird does laps",{pose:(f,o)=>{const a=TAU*
f/24;return{free:1,bx:26+21*Math.cos(a),by2:(hatted(o)?5:14)+5*Math.sin(a),flap:beat(f),bf:Math.sin(a)>0?1:-1,bz:Math.sin(a)<0?"under":0,lx:Math.cos(a),ly:-1,eye:"open"}}}),add("wa\
rmup","Loading a model","Warms up",{pose:f=>{const s=wave(f,2);return{lean:5*s,f1y:Math.min(0,-5*s),f3y:0,f2y:Math.min(0,4*s),by:0,hy:-s,ba:16*s,flap:Math.max(0,.9*Math.abs(s)),eye:"\
calm"}}});const dots=(d,f,x=48,y=-4)=>bubble(d,x,y,17,9,(x2,y2)=>{for(let i=0;i<3;i++)rect(d,x2+3+i*4,y2+4-((f-i*4+48)%24<6?2:0),2,2,"#5b55a0")},1,0);add("think","Thinking","Has a \
thought",{pose:f=>({...breathe(f),ha:5,lx:1,ly:-1,bf:-1,eye:f>28&&f<31?"shut":"open"}),fx:(d,f)=>dots(d,f)}),add("ponder","Thinking","Heads to one side",{len:96,pose:f=>{const s=flip(
f,24,8);return{...breathe(f),ha:7*s,ba:20*s,eye:"calm",lx:s}}}),ITEMS.blade=(d,x,y)=>stalk(d,0,null,1,[x+5,y]),add("chew","Thinking","Chews it over",{len:96,...{item:"blade",at:[5,
38],high:3,back:"gone",outro:{len:26,pose:f=>({chew:f%6<3?1:0,cheek:1,ha:4*(1-go(f,18,26)),eye:f>14&&f<24?"happy":"calm"}),held:(d,f,P)=>stalk(d,f,P,1-f/19)}},pose:f=>({...breathe(
f),chew:chewing(f),cheek:f%8<4?1:0,ly:-1,lx:f%48<24?-1:1,eye:"open",ha:4}),held:stalk});const KEYS=[-1,5,2,7],typing=(f,n)=>{const i=Math.floor(f/n),g=f%n/n,a=KEYS[i%4],b=KEYS[(i+1)%
4];return{free:1,bx:lerp2(a,b,g),by2:53,up:6*arc(g),bf:b<a?1:-1}};ITEMS.laptop=(d,x,y)=>laptop(d,x-8,y,0,0);const lidAt=k=>{const a=104*k*DEG;return[-9+12*Math.cos(a),53-12*Math.sin(
a)]},LOOK_ON={lx:-1,ly:1,hy:2,ha:-4},OPENS={len:32,pose:f=>{const k=keys(f,[9,0],[13,.18],[16,.1],[23,.62]),[x,y]=lidAt(k),t=go(f,26,32),hang=f>9&&f<24;return{...pose(LOOK_ON,go(f,
0,8)),free:go(f,0,7),bx:lerp2(x+9,-1,t),by2:lerp2(Math.min(55,y+5),53,t),up:5*arc(t),ba:hang?-16:0,flap:f<7||hang?beat(f*(hang?1.5:1)):t>0&&t<1?beat(f):0,beye:hang?"mad":"open",bf:1,
eye:f>13&&f<17?"shut":"calm"}},bg:(d,f)=>laptop(d,-11,55,keys(f,[9,0],[13,.18],[16,.1],[23,.62],[27,1]),f,f>28),fx:(d,f,P)=>{f>10&&f<24&&sweat(d,f,P.bx-4,P.by2-8)}},SHUTS={len:28,pose:f=>{
const x=keys(f,[0,-1],[8,-4],[18,-3]),y=f<8?lerp2(53,24,go(f,0,8)):lerp2(24,50,ramp(f,8,13)**2),k=1-go(f,19,28);return{...pose(LOOK_ON,1-go(f,16,26)),free:k,bx:x,by2:y,flap:f<9?beat(
f):f<13?1.1:f>18&&f<28?beat(f):0,beye:f>7&&f<14?"wide":f<20?"happy":"open",bf:f>19?-1:1,eye:f>12&&f<17?"shut":"calm",sq:f>12&&f<15?1:0}},bg:(d,f)=>laptop(d,-11,55,keys(f,[9,1],[13,
0]),f,1),fx:(d,f)=>dust(d,f-13,-3,9)};add("work","Writing the answer","The bird types, he presses Enter",{len:104,item:"laptop",at:[-3,55],intro:OPENS,outro:SHUTS,bg:(d,f)=>laptop(
d,-11,55,1,f,1),pose:f=>{if(f<66)return{...breathe(f),...typing(f,6),...LOOK_ON,eye:"calm"};const u=go(f,66,72)*(1-go(f,98,104)),n=bump(f,76,83,85,92);return{...LOOK_ON,free:1,bx:lerp2(
f<90?5:-1,-8,u),by2:lerp2(53,41,u),up:5*arc(ramp(f,66,72))+5*arc(ramp(f,98,104)),flap:f<72||f>98?beat(f):f>84&&f<92?.8*Math.abs(Math.sin(f)):0,bf:f>70&&f<100?-1:1,ba:f>72&&f<80?-12:
0,beye:f>84&&f<97?"happy":"open",hx:-4*n,hy:2+8*n,ha:-4-3*n,eye:n>.5?"shut":"calm"}},fx:(d,f)=>{const k=f-84;if(k>=0&&k<6)for(const s of[-1,0,1])raw(d,4+s*(2+k),50-k+Math.abs(s)*2,
WHITE)}}),add("rush","Writing the answer","The bird types faster",{item:"laptop",at:[-3,55],intro:OPENS,outro:SHUTS,bg:(d,f)=>{laptop(d,-11,55,1,f,1)},pose:f=>({...typing(f,4),flap:beat(
f),beye:"mad",lx:-1,ly:1,hy:2,ha:-4,eye:"open"}),fx:(d,f,P)=>{for(let i=0;i<4;i++){const k=(f+i*3)%12;if(k<10){const x=P.bx+(i%2?3:-5)+(i%2?1:-1)*k*.9,y=P.by2-8-7*arc(k/13)+k*.5;rect(
d,x,y,2,1,k%4<2?"#ffd166":"#fff1a8"),rect(d,x+(k%4<2?1:0),y+1,1,1,"#ffb02e")}}}});const paper=(d,k,n=0)=>{const x=lerp2(2,-15,k),w=lerp2(9,4,Math.sqrt(k)),a=x+w-1;if(k>.04){part(d,
l=>poly(l,[[a,55.9],[10.9,55.9],[lerp2(10.9,12.4,k),51],[a,51]]),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++){const q=clamp(n-i),b=7-i,e=Math.max(a+2,b-15*q);for(let u=e;q>
0&&u<=b;u++)(Math.round(u)+i*2+60)%5&&rect(d,u,52+i,1,1,"#7d78ad")}}part(d,l=>rect(l,x,51,w,5),["#b9ac84","#e8dfc0",WHITE],{tidy:!1})};ITEMS.scroll=(d,x,y)=>part(d,l=>rect(l,x-4,y-
4,9,5),["#b9ac84","#e8dfc0",WHITE],{tidy:!1});const pencil=(d,x,y)=>{line(d,x-3,y+4,x+3,y-6,"#ffb02e",2),raw(d,x-3,y+4,INK),raw(d,x+3,y-7,"#ff9db0")},EAR=P=>spot(P,37,24),byEar=(P,o)=>{
const[x,y]=EAR(P);return[x+6,y+(hatted(o)?0:2)]},noted=f=>f<66?f/22:f<88?3:3*(1-go(f,88,95));add("scribe","Writing the answer","The bird takes notes",{len:96,item:"scroll",at:[6,55],
bg:(d,f)=>{paper(d,1,noted(f))},pose:f=>{if(f>65){const u=bump(f,66,72,88,96);return{...breathe(f),free:1,bx:lerp2(17,14,u),by2:lerp2(53,52,u),bf:1,ba:14*u,lx:-1,ly:1,hy:1+2*bump(f,
74,78,80,84),eye:f>76&&f<80?"shut":"calm",beye:f>76&&f<88?"happy":"open",up:f>80&&f<88?3*arc((f-80)/8):0}}const n=f/22%1,i=Math.floor(f/22),t=n<.85?n/.85:1-(n-.85)/.15;return{...breathe(
f),free:1,bx:17-15*t,by2:53+i,up:Math.abs(Math.sin(f*1.2))*1.2,ba:-10,bf:1,lx:-1,ly:1,hy:1,eye:"calm"}},fx:(d,f,P)=>{pencil(d,P.bx-9,P.by2-4)},intro:{len:46,bg:(d,f)=>paper(d,go(f,
8,20)),pose:(f,o)=>{const r=lerp2(6,-11,go(f,8,20)),roll=f>7&&f<21,E=byEar({...REST,o,hy:1},o),t=go(f,20,28),b=go(f,34,46);return{hy:go(f,0,6),lx:-1,ly:1,free:go(f,0,7),bx:lerp2(lerp2(
r,E[0],t),17,b)-24*arc(b),by2:lerp2(lerp2(48,E[1],t)-14*arc(t),53,b*b)-10*arc(b),up:roll?1.5*Math.abs(Math.sin(f*1.6)):0,flap:f<7||t>0&&b<1?beat(f):roll?.5*Math.abs(Math.sin(f)):0,
bf:roll||f>27?1:f<28&&f>20?-1:1,ba:f>27&&f<35?-14*Math.abs(Math.sin(f*1.3)):0,ear:f>28&&f<34&&f%2?2:0,eye:f>28&&f<34?"shut":"calm",beye:f>27&&f<34?"mad":"open"}},fx:(d,f,P)=>{if(f>
28){const k=go(f,29,34);inFrame(0,0,0,0,0,()=>grow(d,.4+.6*k,P.bx-9,P.by2-4,l=>pencil(l,P.bx-9,P.by2-4)))}}},outro:{len:40,bg:(d,f)=>paper(d,1-go(f,19,30)),pose:(f,o)=>{const r=lerp2(
-11,6,go(f,19,30)),E=byEar({...REST,o,hy:1},o),a=go(f,0,9),t=go(f,13,19);return{hy:1-go(f,30,38),lx:-1,ly:1,free:1-go(f,31,40),bx:lerp2(lerp2(17,E[0],a),r,t)-24*arc(a),by2:lerp2(lerp2(
53,E[1],1-(1-a)**2),48,t)-10*arc(a)-14*arc(t),up:f>19&&f<31?1.5*Math.abs(Math.sin(f*1.6)):0,flap:f<19||f>31?beat(f):.4*Math.abs(Math.sin(f)),bf:f>14&&f<31?-1:1,ear:f>9&&f<13?1:0,eye:f>
8&&f<13?"shut":"calm"}},fx:(d,f,P)=>{f<13&&grow(d,1-.7*go(f,9,13),P.bx-9,P.by2-4,l=>pencil(l,P.bx-9,P.by2-4))}}}),ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0);const leaf=(f,w,h)=>{const a=Math.
PI*clamp(f/9);return[-2+Math.cos(a)*w+1,50-Math.sin(a)*h]},TURNS=[0,28],READS={hy:5,ha:-8,hx:-1,ly:1};add("read","Using tools","The bird reads it to him",{len:96,item:"tome",at:[4,
55],bg:(d,f)=>{const t=TURNS.find(s=>f>=s&&f<s+9);book(d,-2,56,1,t===void 0?20:f-t)},pose:f=>{const R={...READS,hx:-1+wave(f,2)*(f<44?1:0),lx:f<50?-Math.sign(wave(f,2)):0,eye:"calm",
free:1},t=TURNS.find(s=>f>=s&&f<s+9),z=bump(f,42,54,74,77);if(t!==void 0){const[x,y]=leaf(f-t,11,9);return{...R,bx:x,by2:y,flap:beat(f),bf:1}}if(f<28||f>=37&&f<58){const s=f<28?9:37,
g2=go(f,s+3,s+11);return{...R,hy:5+4*z,bx:lerp2(-9,9,g2),by2:50,up:7*arc(g2),flap:g2>0&&g2<1?beat(f):0,bf:g2>.1?(f%24>18,1):-1,ba:f>s+12&&f%10<5?8:0,bo:f>s+12&&f%6<3?.7:0,eye:z>.5?
"shut":"calm",chew:0}}const g=go(f,60,67),h=go(f,84,96),n=[70,75].some(s=>f>=s&&f<s+3);return{...R,hy:5+4*z,hx:-1+(f>74&&f<78?2:0),bx:lerp2(9,9,h),by2:lerp2(lerp2(50,46,g),50,h),up:3*
arc(g)+3*arc(h),bf:g>.3&&h<.5?-1:1,ba:n?-34:0,flap:g>0&&g<1||h>0&&h<1?beat(f):0,beye:f>58&&f<84?"mad":"open",bo:0,eye:f<75?"shut":f<84?"wide":"calm",lx:0}},fx:(d,f,P)=>{if(f>50&&f<
74){const[x,y]=spot(P,14,18);zz(d,f-50,x+2,y-4)}},intro:{len:26,bg:(d,f)=>book(d,-2,56,keys(f,[8,0],[18,1]),20),pose:f=>{const k=ease(keys(f,[8,0],[18,1])),a=Math.PI*k,x=-2+12*Math.
cos(a),y=51-9*Math.sin(a),t=go(f,19,26);return{...pose(READS,go(f,2,14)),free:go(f,0,7),bx:lerp2(x,9,t),by2:lerp2(y,50,t),up:7*arc(t),flap:f<19||t<1?beat(f):0,bf:1,beye:f>7&&f<18?"\
mad":"open",eye:"calm"}}}}),add("sniff","Using tools","Follows his nose",{len:48,speed:.6,pose:f=>({...step(f,.6,24,3),hy:9,hx:-2,ha:-10+(f%6<3?2:0),lx:-1,ly:1,eye:"open",ba:-10}),
fx:(d,f,P)=>{const[x,y]=spot(P,9,34);for(let i=0;i<3;i++){const k=(f+i*8)%24;k<18&&raw(d,x-14+k*.7,y+4-i*3+Math.sin(k/2+i)*1.5,"#cfc8ff")}}}),add("dig","Using tools","The bird look\
s behind him",{len:96,pose:f=>{const k=bump(f,2,14,82,94),u=bump(f,10,16,80,84);return{...breathe(f),free:k,bx:46,by2:lerp2(12,44,u),bz:f>10&&f<83?"under":0,flap:k>.02&&u<.9?beat(f):
0,bf:f<14?-1:1,lx:1,ly:f%24<14?-1:0,eye:f>16&&f<82?"open":"calm"}},bg:(d,f)=>{["sock","key","shoe","ball"].forEach((it,i)=>{const k=(f-18-i*15)/18;k>0&&k<1&&inFrame(lerp2(44,54,k),
46-48*arc(k),0,0,-4,()=>ITEMS[it](d,0,0))})}}),add("wave","Needs you","The bird waves",{pose:f=>({...breathe(f),face:0,flap:.5+.5*Math.sin(TAU*f/8),up:2*Math.abs(Math.sin(TAU*f/24)),
beye:"happy",eye:f>30&&f<34?"shut":"calm"})}),add("ask","Needs you","Has a question",{pose:f=>({...breathe(f),ha:6*flip(f,24,8),ba:-16*flip(f,24,8),eye:"open"}),fx:d=>bubble(d,50,-6,
11,11,(x,y)=>word(d,x+4,y+3,"?","#5b55a0"),1,0)}),add("knock","Needs you","Nose against the glass",{len:64,pose:f=>{const k=bump(f,6,12,40,48);return{face:0,hy:4*k,hx:-2*k,sq:k,eye:k>
.5&&f<36?"open":"calm",lx:k>.5?flip(f,10):0,chew:0,ba:-20*k}},fx:(d,f)=>{const k=f-12;if(k>=0&&k<6)for(const[i,j]of[[-14,0],[14,0],[-11,8],[11,8]])raw(d,25+i*(1+k*.08),38+j*(1+k*.08),
WHITE);if(f>14&&f<40&&ramp(f,14,20)*(1-ramp(f,34,40))>.5)for(const x of[-1,1])for(let i=0;i<3;i++)raw(d,24.5+x*(12+i),41+i%2,"#dcd8f0")}}),add("hey","Needs you","The bird calls you",
{len:56,pose:f=>{const k=bump(f,6,10,38,44);return{bo:k*(f%10<7?1:.2),flap:k*.9,ba:16*k,beye:k>.3?"mad":"open",ear:-2*k,eye:k>.3?"shut":"calm",hy:k}},fx:(d,f)=>says(d,-10,4,"HEY!",
Math.min(ramp(f,8,12),1-ramp(f,40,46)))});const spree=f=>{const a=f/3;return[34+26*Math.sin(a/1.6),6+8*Math.sin(a)]},sack=(d,x,y,k=1)=>{part(d,l=>{ell(l,x,y-2,1+2.4*k,1+2.4*k),rect(
l,x-1,y-7,3,3)},REDS,{tidy:!1}),rect(d,x-1,y-5,3,1,GOLD[1])};add("party","Done","The bird empties the confetti",{len:64,once:1,keep:1,pose:f=>{const k=go(f,0,6)*(1-go(f,52,63)),[x,
y]=spree(f);return{...away(f,1,lerp2(47,x,k),lerp2(12,y,k),{fly:1,bf:Math.cos(f/3/1.6)<0?1:-1,beye:"happy",bo:1}),ly:f<50?-1:0,eye:f>30&&f<34?"shut":f>50?"happy":"calm",chew:f>36&&
f<54&&f%8<4?1:0,ear:f>20&&f<44&&f%8<2?1:0}},fx:(d,f,P)=>{for(let i=0;i<40;i++){const s=3+i*1.05,k=f-s;if(k<0)continue;const[x,y]=spree(s),v=(hash(i)-.5)*1.4,u=x+v*k+2*Math.sin(k/3+
i),w=y+6+k*1.5+k*k*.02;w<55&&rect(d,u,w,i%2?2:1,i%2?1:2,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5])}sack(d,P.bx+1,P.by2+8,1-ramp(f,4,46))},intro:{len:18,pose:f=>({free:go(
f,0,5),bx:47,by2:keys(f,[0,12],[5,12],[9,44],[12,44],[18,12]),bz:f>5&&f<15?"under":0,flap:beat(f),bf:f<9?-1:1,lx:1,eye:"open"}),mid:(d,f,P)=>{f>9&&f<15&&sack(d,P.bx+1,P.by2+8)},fx:(d,f,P)=>{
f>=15&&sack(d,P.bx+1,P.by2+8)}},outro:{len:18,pose:f=>({free:1-go(f,12,18),bx:47,by2:keys(f,[0,12],[6,44],[9,44],[13,12]),bz:f>2&&f<12?"under":0,flap:beat(f),bf:f<9?1:-1,eye:"happy"}),
mid:(d,f,P)=>{f>2&&f<8&&sack(d,P.bx+1,P.by2+8,0)},fx:(d,f,P)=>{f<3&&sack(d,P.bx+1,P.by2+8,0)}}}),add("dance","Done","Dances, by his standards",{pose:f=>{const s=wave(f,4);return{lean:4*
s,f1y:Math.min(0,4*s),f4y:Math.min(0,4*s),f2y:Math.min(0,-4*s),f3y:Math.min(0,-4*s),ha:-5*s,ba:18*s,up:2*Math.abs(s),flap:.4*Math.abs(s),eye:"happy",beye:"happy"}},fx:(d,f)=>{notes(
d,f,0,26,1),notes(d,f+24,68,22,1)}}),add("proud","Done","The bird takes a bow",{len:72,once:1,pose:f=>{const b=[10,26,42].map(s=>bump(f,s,s+4,s+7,s+11)).reduce((a,c)=>Math.max(a,c)),
k=bump(f,2,8,56,66);return{flap:.95*k*(1-b*.5),ba:-34*b+8*k,beye:"happy",ly:-1,eye:k>.5?"open":"calm",bf:1}},fx:(d,f)=>{f>6&&f<64&&twinkle(d,f,[[8,6,0],[44,-2,14],[58,14,28]])}}),add(
"faint","Something failed","Falls over",{len:72,once:1,pose:(f,o)=>{const k=go(f,8,20),b=go(f,56,70),q=k*(1-b);return{rot:176*DEG*q,dy:-5*q-(hatted(o)?3*q:0)-9*Math.sin(Math.PI*k)*
(1-b)-9*Math.sin(Math.PI*b),hy:6*q,f1x:2*q,eye:f<2?"calm":f<9?"wide":f<60?"x":"calm",...away(f,bump(f,6,14,58,68),40,keys(f,[6,6],[18,8],[26,27],[54,27],[60,6]),{flap:f>6&&f<25||f>
54&&f<68?beat(f):0,ba:f>30&&f<50&&f%10<5?-24:0,beye:f>3&&f<66?"wide":"open"})}},fx:(d,f)=>dust(d,f-20,38,20)}),add("dizzy","Something failed","Sees stars",{pose:f=>({by:1,lean:3*wave(
f,2),hx:2*wave(f,2),ha:6*wave(f,2,.2),eye:"x",beye:"x",ba:-14*wave(f,2),open:.2}),fx:(d,f,P)=>{const[x,y]=spot(P,26,10);stars3(d,f,x,y-3,13)}}),add("sulk","Something failed","Lies \
down about it",{len:96,pose:f=>{const p=f>20&&f<60&&f%12<6;return{...LIE,by:4,hy:11,hx:-3,sq:f>66&&f<84?2:wave(f,1)>.3?1:0,eye:f>66&&f<80?"shut":"sad",bf:1,ba:p?-26:-6,flap:p?.3:0,
beye:"open"}},fx:(d,f)=>{const k=f-68;k>0&&k<14&&ell(d,2-k*.7,52-k*.15,1.4+k*.1,1+k*.08,k>9?"#7d788f":DUSTY)}}),add("oops","Something failed","The bird can't watch",{len:72,once:1,
pose:f=>{const k=bump(f,8,14,56,66),n=k>.9?Math.sin(f*.9):0;return{flap:.34*k,ba:-16*k+7*n,beye:k>.4?"shut":f>1&&f<60?"wide":"open",eye:f>1&&f<10?"wide":f>28&&f<40?"shut":"calm",hy:2*
bump(f,26,32,40,48),sq:bump(f,26,32,40,48)}}}),add("sleep","Asleep","Fast asleep, both of them",{len:96,pose:f=>{const s=wave(f/2,2)>.2?1:0;return{...LIE,by:4,hy:10+s,hx:-2,sq:s,eye:"\
shut",beye:"shut",ba:-5}},fx:(d,f,P)=>{const[x,y]=spot(P,14,18);zz(d,f%48,x-4,y-2)}}),add("bathnap","Asleep","Sleeps flat out",{len:96,pose:f=>({by:5,sq:wave(f/2,2)>.2?1:0,hy:11,hx:-5,
f1x:-9,f3x:-10,f2x:7,f4x:8,ear:f>40&&f<46?f%2:0,eye:"shut",beye:"shut",back:1}),fx:(d,f)=>zz(d,f%48,6,30)}),add("wake","Waking up","The bird wakes him",{len:64,once:1,pose:f=>{const k=1-
go(f,34,48),p=[6,13,20,27].some(s=>f>=s&&f<s+3);return{...pose({...LIE,by:4,hy:10,hx:-2},k),ba:p?-40:0,ear:p?1:0,beye:"open",eye:f<28?"shut":f<34?"wide":f<40?"shut":"calm",flap:bump(
f,34,38,46,52)*.8}}}),add("stretch","Waking up","Has a long stretch",{len:72,once:1,pose:f=>{const k=1-go(f,4,14),a=bump(f,14,24,36,46),b=bump(f,44,52,58,68);return{...pose({...LIE,
by:4,hy:10,hx:-2},k),lean:-11*a+6*b,f1x:-4*k-7*a,f3x:-4*k-8*a,f2x:5*b,ha:10*a+8*b,open:.9*a,eye:k>.3||a>.3||b>.3?"shut":"calm",beye:f<12?"shut":"open",flap:b*.9}}}),add("hearts","Y\
ou click","Likes you",{once:1,pose:f=>{const k=bump(f,2,8,34,44);return{face:1-k,eye:k>.5?"happy":"calm",beye:k>.5?"happy":"open",ba:8*k*Math.sin(f/2)}},fx:(d,f)=>hearts(d,f,8,8,3)}),
add("nuzzle","You click","Leans in",{once:1,pose:f=>{const k=bump(f,2,10,34,44);return{hx:(-5+1.4*Math.sin(f/2.5))*k,ha:7*k,lean:2*k,eye:k>.4?"happy":"calm"}},fx:(d,f)=>hearts(d,f,
0,18,2,12)}),add("peck","You click","A kiss from the bird",{len:56,once:1,pose:f=>{const k=bump(f,4,14,32,44);return{...away(f,k,6,25,{fly:1,bf:-1,beye:"happy"}),ba:10*bump(f,16,19,
22,26),eye:f>17&&f<40?"happy":k>.3?"open":"calm",lx:-1}},fx:(d,f)=>{f>18&&hearts(d,f,0,14,2,19,6)}}),add("giggle","You keep clicking","Shakes the bird off",{len:72,once:1,pose:f=>{
const k=bump(f,0,4,18,24),s=Math.sin(f*2.2)*k,x=keys(f,[8,24],[20,-4]),y=f<20?lerp2(18,55,ramp(f,8,20)**2)-6*arc(ramp(f,8,20)):55,h=bump(f,8,9,48,62);return{lean:2*s,hx:2*s,ha:3*s,
ear:Math.round(2*s),eye:k>.3?"happy":f>22&&f<46?"open":"calm",lx:-1,ly:1,free:h,bx:x,by2:y,ba:f>8&&f<20?-(f-8)*30:0,flap:f>8&&f<20||f>48&&f<62?beat(f):0,bf:f>24&&f<62?-1:1,beye:f<2?
"open":f<20?"wide":f<24?"x":f<60?"mad":"open",bo:f>30&&f<46&&f%6<3?1:0}},fx:(d,f)=>dust(d,f-20,-4,4)}),add("sit","You keep clicking","Sits down. End of discussion.",{len:64,once:1,
pose:f=>{const k=bump(f,2,8,50,60);return{...pose(LIE,k),hy:3*k,eye:k>.5&&f<24?"mad":"calm",beye:k>.5?"mad":"open",chew:f>26&&f<48&&f%8<4?1:0,up:4*bump(f,6,8,9,12)}},fx:(d,f)=>dust(
d,f-7,40,18)}),add("drag","You pick it up","Lets it happen",{pose:f=>({dy:-9,rot:3*DEG*wave(f,1),f1y:2+wave(f,2),f2y:2-wave(f,2),f3y:2-wave(f,2),f4y:2+wave(f,2),f1x:wave(f,1),f2x:wave(
f,1),hy:1,eye:f>30&&f<34?"shut":"calm",up:4+2*wave(f,4),flap:beat(f),beye:"wide",noshadow:1})}),add("fall","You pick it up","Falls, calmly",{pose:f=>({dy:-8,rot:-5*DEG,f1y:1,f2y:1,
f3y:1,f1x:-2,f2x:2,f3x:-3,f4x:3,ear:-1-(f%4<2?1:0),eye:"calm",up:9+(f%4<2?1:0),flap:1.1,bo:1,beye:"wide",noshadow:1})}),add("land","You pick it up","Lands like a sack",{len:56,once:1,
pose:f=>{const k=1-go(f,16,28);return{dy:f<2?-4:0,by:4*k,hy:10*k,hx:-3*k,f1x:-8*k,f3x:-9*k,f2x:6*k,f4x:7*k,sq:1.6*k,eye:f<14?"shut":"calm",free:0,up:f<14?lerp2(18,0,ease(f/14)):0,flap:f<
14?beat(f):0,beye:"open"}},fx:(d,f)=>dust(d,f-1,36,22)}),add("walk","Getting around","Strolls along",{speed:1,pose:f=>({...step(f,1,16,3),by:f%8<2?1:0,ha:2*wave(f,3),ba:-4*wave(f,3),
eye:f>40&&f<43?"shut":"calm"})}),add("run","Getting around","Gallops",{speed:2.8,pose:f=>{const c=Math.cos(TAU*f/12);return{...gallop(f,2.8,12,5),hx:-2,ear:-1,eye:"open",up:2+2*Math.
max(0,c),flap:.9,beye:"wide"}},fx:(d,f)=>{for(const o of[0,6]){const k=(f+o)%12;k<7&&ell(d,60+k*2.4,54-k*.4,2-k*.2,2-k*.2,DUSTY)}}});const bush=(d,x,y)=>{part(d,l=>{for(const[i,j,r]of[
[-7,-3,4],[-2,-6,5],[5,-5,5],[10,-3,4]])ell(l,x+i,y+j,r,r)},GREEN,{n:2});for(const[i,j]of[[-4,-6],[2,-4],[7,-6],[10,-2]])rect(d,x+i,y+j,2,1,GREEN[2])},LEAFED={yuzu:5,winter:7,santa:8,
straw:9,towel:9,flowers:3,party:7,tophat:15,cowboy:10,crown:7,rose:4,nest:5,basket:11,horns:3,frog:5,bunny:3,deer:3,postie:9},leafed=o=>LEAFED[wears(o).find(k=>LEAFED[k])]||0;add("\
sneak","Getting around","Nobody will notice",{speed:.5,pose:(f,o)=>({...step(f,.5,24,2),nohat:suitOf(o)?.wings,by:2,hy:6,hx:-2,eye:"open",lx:f<24?-1:1,back:1,beye:"open",onbush:1,ba:-8}),
fx:(d,f,P,o)=>{const[x,y]=spot(P,26,23);bush(d,x,y-leafed(o))}}),add("swim","Getting around","Swims",{speed:.9,keep:1,pose:f=>({dy:15,hy:1+(wave(f,2)>0?1:0),ha:4,eye:"calm",noshadow:1,
ba:4*wave(f,2)}),post:(d,f)=>{pond(d,1,49,f);for(const s of[0,12]){const k=(f+s)%24;line(d,4-k*.5,51+(s?2:0),8+k*.3,51+(s?2:0),"#c8ecff")}return d}}),add("float","Getting around","\
Floats along",{speed:1.4,pose:f=>({dy:1+(wave(f,2)>0?1:0),ha:4,eye:"calm",noshadow:1,ba:4*wave(f,2),f1x:3*wave(f,3),f2x:-3*wave(f,3),f3x:-3*wave(f,3),f4x:3*wave(f,3)})}),add("jump",
"Getting around","Jumps, somehow",{len:36,once:1,pose:f=>{const j=f>7&&f<23?arc((f-7)/16):0,c=bump(f,0,5,6,8)+bump(f,22,24,25,33);return{by:3*c,hy:2*c,dy:-18*j,lean:f<15?8*j:-5*j,f1y:j,
f2x:5*j,f4x:5*j,f1x:-4*j,f3x:-4*j,eye:j?"open":"calm",up:7*bump(f,14,20,24,32),flap:f>13&&f<32?beat(f):0,beye:"open"}},fx:(d,f)=>dust(d,f-23,38,16)}),add("roof","Getting around","E\
njoys the view",{len:96,pose:f=>({...LIE,hy:4,...breathe(f),face:keys(f,[0,1],[30,1],[36,0],[70,0],[76,1]),ly:1,eye:f>50&&f<54?"shut":"calm",ba:-12})}),add("peek","Getting around",
"Peeks round the corner",{len:96,pose:f=>{const k=bump(f,8,20,70,82);return{hx:lerp2(3,-5,k),hy:1,by:0,eye:k>.5?"open":"calm",lx:k>.8?flip(f,14):0,ba:-14*k}}});const inMouth=(n,k=1)=>(d,f,P,o)=>{
const[x,y]=tip(P);hold(d,o?.item||n,x-1,y,k,4)};add("carry","Bringing you things","Brings you something",{speed:1,pose:f=>({...A.walk.pose(f),ba:-10}),held:inMouth("gift")});const PUT={
hx:-4,hy:8,ha:-4};add("give","Bringing you things","Puts it down for you",{len:56,once:1,keep:1,pose:f=>{const k=bump(f,4,14,22,32);return{...pose(PUT,k),open:f>14&&f<24?.4:0,eye:f>
36&&f<40?"shut":"calm",ba:-10}},held:(d,f,P,o)=>{f<17&&inMouth("gift",1-go(f,10,17))(d,f,P,o)},fx:(d,f,P,o)=>{f>16&&ITEMS[o?.item||"gift"](d,4,55)}}),add("take","Bringing you thing\
s","Picks it up",{len:32,once:1,keep:1,pose:f=>{const k=bump(f,2,12,16,28);return{...pose(PUT,k),open:f>7&&f<15?.5:0,ba:-10}},held:(d,f,P,o)=>{f>14&&inMouth("gift",go(f,14,21))(d,f,
P,o)},fx:(d,f,P,o)=>{f<15&&ITEMS[o?.item||"gift"](d,4,55)}});const BITES=[8,28,48],meal=(id,name,item,crumb)=>add(id,"Eating",name,{len:96,once:1,item,back:"gone",at:[3,55],high:9,
pose:f=>{const n=BITES.map(s=>bump(f,s-6,s-1,s+1,s+6)).reduce((a,b)=>Math.max(a,b)),c=BITES.some(s=>f>s+3&&f<s+15)||f>58&&f<74;return{...pose({hx:-4,hy:9,ha:-6},n),open:n>.5?.7:0,chew:c&&
f%6<3?1:0,cheek:c?1:0,eye:f>60&&f<90?"happy":"calm",ly:1,lx:-1,ba:-10,beye:f>76?"happy":"open"}},fx:(d,f)=>{bitten(d,item,3,55,f<8?1:f<28?.68:f<48?.36:0);for(const s of BITES){const k=f-
s;if(k>=0&&k<7)for(const i of[-1,0,1])raw(d,6+i*(2+k),50-5*arc(k/7)+k*.6,crumb)}}});ITEMS.gone=()=>{},meal("eat","Eats a slice of melon","melon","#ff5f6d"),meal("eat-corn","Eats a \
corn cob","corn","#ffc94d"),meal("eat-grass","Eats grass","grass","#46b06a"),meal("eat-yuzu","Eats a yuzu","yuzu","#ffb02e"),ITEMS.tea=(d,x,y)=>{part(d,l=>blob(l,[[x-6,y-6],[x+6,y-
6],[x+5,y-1],[x+3,y+.9],[x-3,y+.9],[x-5,y-1]]),["#5f7f78","#8fb5a8","#c4ded2"],{tidy:!1}),rect(d,x-5,y-6,10,1,"#8dc063")},add("drink","Eating","Has a bowl of tea",{len:96,once:1,item:"\
tea",at:[4,55],high:7,pose:f=>{const n=bump(f,6,14,26,34)+bump(f,44,52,62,70);return{...pose({hx:-3,hy:9,ha:-4},n),eye:n>.4||f>74?f>74&&f<90?"happy":"shut":"calm",ba:-10}},fx:(d,f)=>{
ITEMS.tea(d,4,55),steam(d,f,4,47,2,5)}}),add("hungry","Hungry","Dreams of melon",{len:96,pose:f=>{const g=f>30&&f<76;return{...breathe(f),chew:g&&f%8<4?1:0,cheek:g&&f%8<4?1:0,lx:1,
ly:-1,eye:g?"happy":"calm",bf:f>10&&f<84?-1:1}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(d,46,-10,21,13,(x,y)=>ITEMS.melon(d,x+10,y+10),k,0)}}),add("tummy","\
Hungry","His tummy rumbles",{len:64,pose:f=>{const r=f>8&&f<34,s=r?Math.sin(f*2.4):0;return{sq:s>0?1:0,dx:r?Math.round(s*.8):0,up:r?3*Math.abs(s):0,flap:r?.5:0,beye:r?"wide":"open",
bf:f>36&&f<56?-1:1,ba:f>36&&f<56?22:0,eye:r?"open":"calm",lx:1,ly:1}},fx:(d,f)=>{for(const s of[8,16,24]){const k=f-s;if(k>=0&&k<7)for(const[x,y]of[[64+k,40],[59+k,26-k*.6]])art(d,
x,y,["#..",".#.","..#",".#.","#.."],{"#":"#ffd166"})}}}),add("wilt","Hungry","Too weak to stand, allegedly",{len:96,once:1,pose:f=>{const k=bump(f,4,16,78,90),p=bump(f,48,50,62,64);
return{by:5*k,hy:11*k,hx:-5*k,f1x:-9*k,f3x:-10*k,f2x:7*k,f4x:8*k,sq:k,lx:p>.5?-1:0,eye:k>.5?p>.5?"open":"shut":"calm",flap:.5*bump(f,22,26,44,48)*(f%8<4?1:.3),ba:12*bump(f,22,26,44,
48),beye:f>22&&f<48?"shut":(p>.5,"open")}},fx:(d,f)=>{if(dust(d,f-14,38,24),f>24&&f<48){const k=(f-24)%12;drop(d,28,37+k*.7)}}}),add("tempted","Hungry","Looks at the bird for too l\
ong",{len:112,once:1,pose:(f,o)=>{const k=bump(f,30,42,88,104),m=bump(f,48,54,62,72);return{...away(f,k,62,8,{fly:1,bf:1,beye:f>18&&f<100?"wide":"open"}),lx:f<34?0:1,ly:f>8&&f<92?-1:
0,ha:7*bump(f,8,14,44,50)+10*m,open:m,eye:m>.3?"shut":f>8&&f<92?"open":"calm",chew:f>14&&f<28&&f%8<4?1:0}},fx:(d,f,P)=>{if(f>16&&f<32){const[x,y]=birdAt(P,P.o||{});drop(d,x+9,y-8+(f-
16)*.4)}}}),ITEMS.dish=(d,x,y)=>{part(d,l=>poly(l,[[x-8,y-5],[x+8,y-5],[x+5,y+.9],[x-5,y+.9]]),REDS,{tidy:!1}),rect(d,x-6,y-5,13,1,INK)},add("bowl","Hungry","Presents his empty bow\
l",{len:64,item:"dish",at:[0,55],high:8,bg:(d,f)=>{const k=[6,16,26].map(s=>f>=s&&f<s+7?arc((f-s)/7):0).reduce((a,b)=>a+b);part(d,l=>poly(l,[[-8,50-k*3],[8,50-k*3],[5,55.9-k*3],[-5,
55.9-k*3]]),REDS,{tidy:!1}),rect(d,-6,50-k*3,13,1,INK)},pose:f=>{const k=[6,16,26].map(s=>f>=s-3&&f<s+5?arc((f-s+3)/8):0).reduce((a,b)=>a+b),l=bump(f,36,42,54,62);return{hx:-2,hy:6+
3*k-5*l,ha:-4,face:1-l,eye:l>.5?"open":"calm",beye:"open",ba:-12*(1-l)}}}),add("full","Looking after him","Full and happy",{len:96,pose:f=>{const p=f>30&&f<66&&f%12<6;return{...LIE,
sq:wave(f/2,2)>.2?0:1,eye:"happy",back:1,bf:1,ba:p?-20:0,flap:p?.3:0,beye:"happy"}}}),add("ball","Looking after him","Keeps the ball up",{len:112,once:1,item:"ball",at:[2,55],pose:f=>{
const n=[16,40,64].map(s=>bump(f,s-3,s,s+1,s+6)).reduce((a,b)=>Math.max(a,b));return{hy:2-5*n,ha:9*n,eye:"open",ly:-1,lx:-1,back:bump(f,0,8,84,94),beye:"happy",flap:f>66&&f<82?.8*Math.
abs(Math.sin(f/2)):0}},fx:(d,f)=>{const T=[[2,55,0,16,10,26,18],[10,26,16,40,10,26,27],[10,26,40,64,10,26,27],[10,26,64,84,-8,55,20]],t=T.find(t2=>f<t2[3])||T[3],k=ramp(f,t[2],t[3]),
x=lerp2(t[0],t[4],k),y=lerp2(t[1],t[5],k*k)-t[6]*arc(k)*(t[2]===64?.7:1),r=go(f,86,108);ITEMS.ball(d,lerp2(x,2,r),y,f<16?ramp(f,0,16)*4:f<86?f/4:21.5+2.6*r)}}),add("grow","Looking \
after him","Grows a little",{len:56,once:1,pose:f=>{const k=bump(f,4,20,40,52);return{sq:-2*k,hy:-2*k,ha:6*k,eye:k>.4?"happy":"open",up:5*k,flap:k>.1?beat(f):0,beye:"happy"}},fx:(d,f)=>{
for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,38+34*Math.cos(i*2.4),52-k*2.2,k>5&&k<12?1:0)}confetti(d,f,38,4,28)}}),add("over","Looking after him","Lies low, the bird kee\
ps watch",{len:272,about:"Quiet hours: like a warm bath",pose:f=>{const up=bump(f,112,130,172,200),gone=bump(f,186,206,226,246),hop=[44,92,99,106].map(s=>f>=s&&f<s+7?arc((f-s)/7):0).
reduce((a,b)=>a+b);return{sunk:18-7*up+3*gone+.6*wave(f/2,1),face:lerp2(REST.face,.1,bump(f,118,130,166,180)),hy:0,eye:gone>.4&&f<226||f%90<3?"shut":up>.6&&f>128&&f<150?"open":f<44||
f>236?"calm":"half",chew:f>140&&f<172&&f%10<5?1:0,ear:f>92&&f<114&&f%7<2||f>60&&f<64?1:0,bf:f>47&&f<88?-1:1,up:3*hop,ba:f>90&&f<113?-16*hop:0,beye:f>84&&f<112?"wide":f%64>60?"shut":
"open"}},intro:{len:34,pose:f=>({...glide(f,[0,{}],[8,{hy:2,eye:"half"}],[34,{sunk:18,eye:"shut"}]),beye:f>12&&f<26?"wide":"open"})},outro:{len:26,pose:f=>glide(f,[0,{sunk:18,eye:"\
half"}],[22,{hy:1,eye:"half"}],[26,{}])}}),add("quiet","Looking after him","Keeps quiet",{len:96,pose:f=>({...LIE,hy:4,...breathe(f),eye:f%48<10?"shut":"calm",beye:f%48>20&&f%48<30?
"shut":"open"})});const PILE=[[41,28,0],[55,29,1],[49,19,2]],pileBird=(o,k=1)=>hatted(o)?{free:k,bx:48,by2:8}:{},onBack=(P,x,y)=>{let r;return still(()=>inAll(P,()=>inBody(P,()=>{r=
at(x,y+P.sq)}))),r},clamber=(d,P,f,i,a,b)=>{const[x,y,k]=PILE[i],t=ramp(f,a,b),[u,v]=onBack(P,x,y);if(t<=0)return;const X=keys(f,[a,60],[lerp2(a,b,.35),73],[lerp2(a,b,.5),73],[b,u]),
up=ramp(f,lerp2(a,b,.5),b);mirrored(d,X,t<.35,l=>pup(l,X,up>0?lerp2(55,v,up)-16*arc(up):55,f+i*3,{kind:k,walk:t<.4,lie:t>=1}))};add("call","Using subagents","Calls the little ones",
{len:84,once:1,keep:1,pose:(f,o)=>({...pileBird(o,go(f,2,12)),flap:hatted(o)&&f<12?beat(f):0,open:bump(f,4,8,14,18),ha:6*bump(f,4,8,14,18),lx:1,eye:f>18&&f<24?"shut":"calm",sq:[46,
60,74].some(s=>f>=s&&f<s+3)?1:0}),bg:(d,f,P)=>{for(const i of[0,1,2])f<[32,46,60][i]&&clamber(d,P,f,i,18+i*14,46+i*14)},fx:(d,f,P)=>{for(const i of[0,1,2])f>=[32,46,60][i]&&clamber(
d,P,f,i,18+i*14,46+i*14)}});const piled=(d,f,P,o={})=>PILE.forEach(([x,y,k],i)=>{const[u,v]=onBack(P,x,y);pup(d,u,v-(o.hop?.[i]||0),f,{kind:k,lie:1,shut:o.shut?.[i],open:o.open?.[i]})});
add("crew","Using subagents","Gives them a lift",{speed:.8,keep:1,pose:(f,o)=>({...step(f,.8,16,3),...pileBird(o),by:f%8<2?1:0,eye:"calm"}),fx:(d,f,P)=>piled(d,f,P,{shut:[f<24,0,0]})}),
add("teach","Using subagents","Listens to all of them",{len:72,keep:1,pose:(f,o)=>({...pileBird(o),lx:1,ly:-1,ear:f%24<6&&f%2?1:0,eye:f>60&&f<64?"shut":"calm"}),fx:(d,f,P)=>{const n=Math.
floor(f/24),on=f%24>4&&f%24<16;piled(d,f,P,{open:[0,1,2].map(i=>on&&i===n),hop:[0,1,2].map(i=>on&&i===n&&f%6<3?1:0)})}}),add("thanks","Using subagents","They slide down",{len:72,once:1,
keep:1,pose:(f,o)=>({...pileBird(o,1-go(f,56,70)),lean:5*bump(f,4,12,44,54),eye:"happy",lx:1}),bg:(d,f,P)=>slide(d,f,P,1),fx:(d,f,P)=>slide(d,f,P,0)});const slide=(d,f,P,behind)=>[
2,1,0].forEach((i,n)=>{const[x,y,k]=PILE[i],a=8+n*12,t=ramp(f,a,a+14),w=ramp(f,a+14,a+28),[u,v]=onBack(P,x,y);if(w>=1||w>0!=!!behind)return;const X=w>0?lerp2(74,46,w):lerp2(u,74,t);
pup(d,X,w>0?55:lerp2(v,55,t*t)-4*arc(t),f,{kind:k,lie:t<1,walk:w>0})}),tub=(d,f,k)=>{grow(d,k,37,57,l=>{part(l,m=>poly(m,[[1,42],[72,42],[69,57],[4,57]]),WOOD,{n:2,tidy:!1});for(let i=1;i<
8;i++)line(l,1+i*9,45,3+i*8.6,56,WOOD[0]);for(const y of[46,53])rect(l,2+(y>50?1:0),y,y>50?67:69,1,"#c9a24a");rect(l,2,41,70,1,"#a9e0ea");for(let i=0;i<5;i++)rect(l,6+i*14+Math.round(
2*wave(f,1,i*.2)),41,5,1,WHITE)})},towel=(d,x,y)=>part(d,l=>{rect(l,x-6,y-3,12,4),rect(l,x-6,y-5,12,1)},["#c9cbe6",WHITE,WHITE],{tidy:!1}),bathing=(f,o,k)=>({by:3*k,hy:2*k,back:0,...k>
0?{free:k,bx:57,by2:40+Math.round(wave(f,2))}:{}});add("bath","Being a capybara","A hot bath",{len:144,once:1,keep:1,pose:(f,o)=>{const j=f>12&&f<26?arc((f-12)/14):f>118&&f<132?arc(
(f-118)/14):0,k=bump(f,24,32,108,118);return{...bathing(f,o,k),dy:-10*j,flap:k>.02&&k<.95?beat(f):0,eye:k>.6?f>70&&f<100?"shut":"happy":"calm",beye:k>.9?"happy":"open",sq:0}},bg:(d,f)=>{
f>28&&f<114&&(steam(d,f,18,16,2,40),steam(d,f+20,64,24,1))},fx:(d,f,P,o)=>{if(tub(d,f,go(f,0,12)*(1-go(f,132,143))),f>30&&f<114)for(const[x,s2]of[[2,0],[68,3]]){const y=43+Math.round(
wave(f,2,s2*.1));grow(d,ramp(f,30,36)*(1-ramp(f,108,114)),x,y,l=>ITEMS.yuzu(l,x,y))}if(!hatted(o)&&!hatOf(o)){const[x,y]=spot(P,26,21),k=bump(f,40,48,100,106);k>0&&grow(d,k,x,y,l=>towel(
l,x,y))}const s=f-25;if(s>0&&s<9)for(const i of[-1,1])for(const j of[1,2])drop(d,37+i*(20+j*6+s),40-12*arc(s/9)/j)}}),add("soak","Being a capybara","Never getting out",{len:96,keep:1,
pose:(f,o)=>({...bathing(f,o,1),eye:f<60?"shut":"happy",beye:"happy"}),bg:(d,f)=>{steam(d,f%48,18,16,2,40),steam(d,(f+20)%48,64,24,1)},fx:(d,f,P,o)=>{tub(d,f,1);for(const[x,s]of[[2,
0],[68,3]])ITEMS.yuzu(d,x,43+Math.round(wave(f,2,s*.1)));if(!hatted(o)&&!hatOf(o)){const[x,y]=spot(P,26,21);towel(d,x,y)}}}),add("yuzus","Being a capybara","The bird builds a tower",
{len:176,once:1,keep:1,pose:(f,o)=>{const T=[0,1,2,3],n=T.find(i=>f>=6+i*26&&f<32+i*26),base=hatted(o)?27:20,hx=hatted(o)?50:27,R=hatted(o)?68:47;let q={free:bump(f,0,6,158,172),bx:R,
by2:14,flap:beat(f)};if(n!==void 0){const g=f-6-n*26,top=base-n*6;q={...q,bx:keys(g,[0,R],[10,R],[18,hx],[21,hx],[26,R]),by2:keys(g,[0,14],[5,44],[7,44],[12,4-n*1],[18,top-7],[21,top-
7],[26,14]),bz:g>3&&g<9?"under":0,bf:g<20&&g>8?1:-1}}const w=f>110&&f<134?Math.sin(f/2)*ramp(f,110,134):0;return q.by2<0&&(q.flap=Math.min(q.flap,.55)),{...q,eye:f>110&&f<146?"open":
"calm",ly:-1,lx:0,dx:2*w,beye:f>116?"wide":"open",hat:0}},bg:()=>{},fx:(d,f,P,o)=>{const base=hatted(o)?27:20,k0=f-134;for(let i=0;i<4;i++){const g=f-6-i*26,hx=hatted(o)?onBack(P,50,
26)[0]:spot(P,27,20)[0];if(g<7)continue;let x,y;if(g<18){if(P.bz==="under")continue;x=P.bx,y=Math.min(P.by2+7,55)}else x=hx+(f>110?Math.sin(f/2)*ramp(f,110,134)*(i+1)*.8:0),y=base-
i*6+1;if(k0>0){const t=Math.min(1,k0/16),s=i%2?1:-1;x=lerp2(x,[-6,72,4,80][i],t)+(i%2?30:-34)*ramp(f,148,174),y=lerp2(y,55,t*t)-10*arc(t)}climb(d,x,5,(l,a)=>ITEMS.yuzu(l,a,y))}}}),
add("sneeze","Being a capybara","Sneezes the bird away",{len:80,once:1,pose:f=>{const k=bump(f,4,18,19,21),s=bump(f,19,21,25,34),b=bump(f,20,28,56,72);return{ha:12*k-10*s,hy:4*s-2*
k,open:.7*k+s,eye:f>6&&f<26?"shut":f<50&&f>25?"open":"calm",lx:f>40?1:0,dx:4*s,ear:2*s,...away(f,b,keys(f,[20,40],[30,76],[44,74]),keys(f,[20,6],[30,20],[44,14]),{fly:1,ba:f>19&&f<
34?(f-19)*24:0,bf:1,beye:f<36?"x":"mad",bo:f>40&&f<54?1:0})}},fx:(d,f)=>{const k=f-20;if(k>=0&&k<10)for(let i=0;i<9;i++)raw(d,6-k*(1.2+hash(i)),40+(i-4)*(1+k*.35),i%2?WHITE:"#a9d1f\
f")}});const flight=(f,[x,y])=>{const K=(...p)=>keys(f,...p);return[K([0,x],[14,4],[18,4],[40,30],[94,30],[114,4],[120,4],[135,x])+(f>40&&f<94?wave(f,2):0),K([0,y],[8,y-6],[14,42],
[18,42],[28,8],[40,-2],[94,-2],[104,8],[114,42],[120,42],[128,y-6],[135,y])]},letter=(d,x,y,k,tune)=>{const w=Math.round(lerp2(4,7,k)),h=Math.round(lerp2(9,16,k));part(d,l=>rect(l,
x-w,y-h,w*2+1,h+1),["#d9cfae",PAPER,WHITE],{tidy:!1});const n=h-3>>1;for(let i=0;i<n;i++)rect(d,x-w+2,y-h+2+i*2,i===n-1?w-1:w*2-3,1,tune?"#cfc7e6":"#8f8bb8");if(tune)for(const[u,v]of[
[-3,4],[0,8],[3,5],[-2,13],[3,12]])Math.abs(u)<w-1&&v<h&&(rect(d,x+u,y-h+v-2,1,3,INK),rect(d,x+u-1,y-h+v,2,1,INK))};add("story","Bringing you things","Reads a book",{len:96,once:1,
item:"book",at:[4,55],pose:f=>{const k=bump(f,2,14,80,92);return{hy:5*k,ha:-8*k,hx:k*(-1+wave(f,2)),lx:k>.4?-Math.sign(wave(f,2)):0,ly:k>.4?1:0,eye:f>58&&f<82?"happy":"calm",ba:-14*
k}},fx:(d,f)=>{const k=go(f,4,16)*(1-go(f,80,92));book(d,-2,56,k,f)}}),add("recital","Bringing you things","The bird sings from a sheet",{len:120,once:1,item:"song",at:[4,55],pose:f=>{
const k=bump(f,10,18,98,110),b=f%12<7?1:0;return{bo:k>.5?b:0,ba:12*k*b,beye:k>.5?"happy":"open",eye:k>.5?"happy":"calm",ha:3*k*wave(f,2),hy:2*k,ear:k>.5&&f%12<3?1:0}},fx:(d,f,P,o)=>{
const k=bump(f,2,12,104,116);if(k>0?letter(d,4,55,k,1):ITEMS.song(d,4,55),f>16&&f<104){const[x,y]=birdAt(P,o||{});notes(d,f-16,x-6,y-10,f<40?1:2)}}}),add("rinse","Bringing you thin\
gs","The bird gives him a shower",{len:136,once:1,item:"bucket",back:"tubby",at:[4,55],pose:(f,o)=>{const P0={...REST},home=perch(P0,o||{}),[x,y]=flight(f,home),w=bump(f,52,58,84,94),
s=f>96&&f<112?Math.sin(f*2.2):0;return{...f>1&&f<134?{free:1,bx:x,by2:y,flap:beat(f),bf:(f<12||f>104||f>36&&f<100,1),beye:w>.3?"happy":"open"}:{},hy:2*w,ha:5*w+7*s,eye:w>.3||s?"shu\
t":f>40&&f<54?"open":f>112?"happy":"calm",ly:f>34&&f<54?-1:0,ear:s>0?1:0,dx:s}},bg:(d,f)=>{const k=go(f,58,76)*(1-go(f,108,130));k>0&&(ell(d,36,56,32*k,1.9,"#3568b8"),ell(d,36,55.6,
28*k,1.1,"#a9e0ea"))},fx:(d,f,P)=>{const up=f>14&&f<118,x=up?P.bx:4,y=up?Math.min(55,P.by2+13):55,t=bump(f,48,56,84,94);if(inFrame(0,0,-105*DEG*t,x,y-4,()=>ITEMS[f>60?"tubby":"buck\
et"](d,x,y)),f>53&&f<88)for(let i=0;i<16;i++){const k=(f+i*3)%12/12,u=x-7+i%4-1.5;if(f-k*12>52&&(rect(d,u,lerp2(y-5,19,k),1,3,i%3?"#a9e0ea":WHITE),k>.6))for(const s of[-1,1])drop(d,
u+s*(k-.6)*50,19+26*(k-.6)**2*6-4*arc((k-.6)/.4))}if(f>97&&f<113)for(let i=0;i<10;i++){const k=((f-97)*1.3+i*2)%12/12;drop(d,28+(i%2?1:-1)*(12+20*k),26+i%5*4-8*arc(k)+8*k)}}}),add(
"pond","Bringing you things","Somebody lives under the water lily",{len:136,once:1,item:"lily",at:[4,55],pose:(f,o)=>({...breathe(f),back:0,eye:f>44&&f<48||f>76&&f<80?"shut":f>8&&f<
34?"open":"calm",lx:f<36?-1:1,ly:f>6&&f<34?1:0,hy:3*bump(f,6,14,24,32),ha:-5*bump(f,6,14,24,32),bf:f>36&&f<104&&!hatted(o||{})?-1:1,beye:f>14&&f<54?"wide":"open"}),fx:(d,f,P,o)=>{const[
u,v]=onBack(P,hatted(o)?40:48,27),low=55+10*(1-bump(f,6,16,112,124));let x=4,y=low-2;if(f>28){const t2=ramp(f,28,42);x=lerp2(4,u,t2),y=lerp2(53,v,t2)-22*arc(t2)}if(f>94){const t2=ramp(
f,94,108);x=lerp2(u,4,t2),y=lerp2(v,low-2,t2)-20*arc(t2)}const c=f>52&&f<90&&f%12<6||f>18&&f<24,l=layer();frog(l,x,y,c),f>5&&f<126&&l.forEach((q,i)=>{q&&(i/104|0)-20<=55&&(d[i]=q)});
const t=f<28||f>108?0:1;ITEMS.lily(d,4,55)}}),add("ride","Being a capybara","A frog wants a lift",{len:112,speed:0,once:1,keep:1,pose:f=>({...breathe(f),back:0,eye:f>30&&f<34||f>66&&
f<70?"shut":"calm",lx:1,bf:f>20&&f<100?-1:1,beye:f>28&&f<50?"wide":"open"}),fx:(d,f,P,o)=>{const[u,v]=onBack(P,hatted(o)?40:48,27),hop=(a,b)=>ramp(f,a,b),k=1,j=(a,b)=>7*Math.abs(Math.
sin(Math.PI*2*ramp(f,a,b)));let x=lerp2(98,76,ramp(f,0,12))+24*ramp(f,99,111),y=55-(f<14?j(0,12):f>98?j(99,111):0);if(f>14){const t=hop(14,26);x=lerp2(76,u,t),y=lerp2(55,v,t)-18*arc(
t)}if(f>86){const t=hop(86,98);x=lerp2(u,76,t),y=lerp2(v,55,t)-14*arc(t)}const c=f>44&&f<80&&f%12<6;climb(d,x,8,(l,a)=>frog(l,a,y,c))}});const FIRE=[["#dc3a1a",8],["#ff7a1f",6],["#\
ffc94d",3.4],["#fff2c0",1.4]];add("boom",EGG,"Never looks back",{len:128,once:1,keep:1,pose:(f,o)=>{const on=ramp(f,8,16)*(1-ramp(f,114,122)),w=f>20&&f<92;return{...w?step(f,1,16,3):
{},dx:-8*go(f,20,60)+8*go(f,96,122),shades:Math.max(on,0),birdshades:on>.9,eye:"calm",hy:0,ear:f>56&&f<66?f%2?-2:-1:0,ba:f>56&&f<62?-10:0,beye:"open",by:w&&f%8<2?1:0,chew:f>78&&f<100&&
f%8<4?1:0}},bg:(d,f)=>{if(f<54){rises(d,go(f,0,9),74,l=>{part(l,m=>ell(m,74,50,6,5.6),["#23253a","#3a3e5c","#62688f"],{n:2}),rect(l,73,43,3,2,"#62688f"),line(l,75,42,78,38+f/14,WOOD[2]),
f>14&&star(l,78,38+f/14,f%4<2?2:1)});return}const k=f-54;if(k<26)for(const[c,r]of FIRE){const z=(k<6?ease(k/6):1-.9*ramp(k,10,26))*r*2.5;if(z>1){const p=[];for(let i=0;i<18;i++){const a=i*
TAU/18,q=z*(i%2?1:.76+.1*Math.sin(k+i));p.push([66+Math.cos(a)*q*1.1,38+Math.sin(a)*q])}part(d,l=>poly(l,p),[c],{ink:c===FIRE[0][0]?INK:null})}}for(let i=0;i<9;i++){const t=(k-2)/24;
if(t>0&&t<1){const a=i*TAU/9+.3;rect(d,66+Math.cos(a)*34*t,Math.min(54,38+Math.sin(a)*30*t+24*t*t),2,2,i%3?"#ff7a1f":"#3a3742")}}for(let i=0;i<5;i++){const t=(k-10-i*3)/34,r=5.4*Math.
sin(Math.PI*Math.min(1,.25+t*.75))+.4;t>0&&t<1&&ell(d,66+[0,8,-6,5,-3][i]*(.4+t*.6)+2*Math.sin(t*7+i*2),46-t*42,r,r*.9,i%2?"#5d5967":"#4a4654")}}}),add("fine",EGG,"Everything is fi\
ne",{len:144,once:1,keep:1,pose:(f,o)=>{const k=bump(f,14,24,116,128),s=bump(f,60,68,82,90),a=f/4;return{...pose(LIE,bump(f,6,14,128,140)),hx:-2*s,hy:4+3*s-4*(1-bump(f,6,14,128,140)),
eye:s>.4?"shut":f>94&&f<112?"happy":"calm",...away(f,k,38+34*Math.sin(a/1.7),8+5*Math.sin(a*1.3),{fly:1,bf:Math.cos(a/1.7)<0?1:-1,bo:f%8<5?1:0,beye:k>.2?"wide":"open"})}},bg:(d,f)=>{
const k=go(f,12,30)*(1-go(f,112,130));if(k>.1)for(const[x,h,w,o]of[[-6,24,6,0],[10,34,7,5],[26,42,8,11],[44,46,9,3],[60,38,8,8],[76,28,6,2]])flame(d,f+o,x,55,h*k,w*(.5+.5*k));k>.5&&
smoke(d,f,30,2)},fx:(d,f,P)=>{const g=go(f,0,10)*(1-go(f,133,143)),k=go(f,16,32)*(1-go(f,110,128));if(rises(d,g,1,l=>{part(l,m=>{rect(m,-8,49,18,2),rect(m,-6,51,2,5),rect(m,6,51,2,
5)},WOOD,{tidy:!1}),ITEMS.mug(l,0,48),steam(l,f,0,40,1)}),k>.1)for(const[x,h,o]of[[-13,12,4],[20,9,9],[66,13,1],[80,18,6]])flame(d,f+o,x,56,h*k,3.4*k+.6)}}),add("bow",EGG,"King of \
the pond",{len:128,once:1,keep:1,pose:f=>{const k=bump(f,14,30,100,114),r=bump(f,8,18,110,122);return{dy:-9*r+(r>.9?Math.round(wave(f,1)):0),lean:7*r,ha:6*k,eye:k>.7?"shut":"calm",
noshadow:r>.1?1:0,...away(f,k,3,23+Math.round(wave(f,1)),{bf:1,ba:8*k,beye:k>.8?"happy":"open",bo:f>56&&f<84?1:0}),flap:k>.95?.95+.06*Math.sin(f):k>.02?beat(f):0,ear:k>.8?-1-(f%6<3?
1:0):0}},bg:(d,f)=>{const k=go(f,8,26)*(1-go(f,106,122)),y=lerp2(82,22,k);k>0&&ground(d,l=>{ell(l,16,y,23,23,"#ff9d5c"),ell(l,16,y,20,20,"#ffc078"),ell(l,16,y,15,15,"#ffe0a0")})},fx:(d,f)=>{
const r=bump(f,6,18,110,124),y=lerp2(62,47,r);if(ground(d,l=>{part(l,m=>poly(m,[[-10,y-4],[6,y],[74,y],[68,y+14],[10,y+14]]),["#5b3a29","#8a5a3b","#b98154"],{tidy:!1}),line(l,-4,y+
1,70,y+4,WHITE,1)},57),r>.9)for(let i=0;i<4;i++){const x=-14+(i*27+f*2)%100;line(d,x,54+i%2*2,x+6,54+i%2*2,"#7cc7ff")}if(f>34&&f<100)for(let i=0;i<3;i++){const x=(f*3+i*37)%110-15,
y2=[-8,12,33][i];x<74&&line(d,x,y2,x+7,y2,"#dcd8f088")}}}),add("cub",EGG,"Everything the light touches",{len:144,once:1,keep:1,pose:f=>{const r=bump(f,6,24,120,138),k=bump(f,26,42,
104,118);return{dy:-14*r,noshadow:r>.1?1:0,lean:8*k,ha:20*k,hx:-2*k,eye:k>.8?"shut":"calm",...away(f,k,keys(f,[26,8],[44,0],[104,0]),keys(f,[26,10],[44,3],[104,3]),{bf:1,ba:6*k,bo:f>
62&&f<78?1:0,beye:f>50&&f<100?"happy":"open"}),flap:k>.95?f>58&&f<84?.9:0:k>.02?beat(f):0}},bg:(d,f)=>{const k=go(f,20,48)*(1-go(f,110,128));if(k>0){const y=lerp2(80,14,k);ground(d,
l=>{for(let i=0;i<12;i++){const a=i*TAU/12+f/60;line(l,8+Math.cos(a)*17,y+Math.sin(a)*17,8+Math.cos(a)*(20+i%2*2),y+Math.sin(a)*(20+i%2*2),"#ffc94d",2)}ell(l,8,y,15,15,"#ffb545"),ell(
l,8,y,12,12,"#ffd97a")})}},fx:(d,f)=>{const r=bump(f,4,24,120,140),y=lerp2(60,42,r);ground(d,l=>{part(l,m=>poly(m,[[8,y],[22,y-1],[66,y],[76,58],[30,58],[24,y+9]]),["#6b5a4a","#948\
06a","#bca78c"],{n:2,tidy:!1}),line(l,40,y+5,50,y+6,"#6b5a4a"),line(l,52,y+10,62,y+9,"#6b5a4a")},57);const b=f>60&&f<90&&f%10<5?2:0;for(const[x,i]of[[-6,1],[10,2]]){const a=ramp(f,
14+(2-i)*8,36+(2-i)*6),z=ramp(f,108+i*4,130+i*4),u=x-34*(1-a)-40*z,w=a>0&&a<1||z>0;a>0&&z<1&&mirrored(d,u,!z,m=>pup(m,u,56-b*(i%2?1:.5),f,{kind:i,walk:w}))}}}),add("zen",EGG,"Has r\
eached enlightenment",{len:160,once:1,keep:1,pose:f=>{const k=bump(f,10,34,126,148),h=Math.round(2*wave(f,1));return{...pose(LIE,bump(f,4,14,146,156)),dy:(-15+h)*k,eye:k>.2?"shut":
"calm",beye:k>.2?"shut":"open",up:7*bump(f,40,56,108,124)+(f>56&&f<108?Math.round(wave(f,1,.3)):0),hy:4*bump(f,4,14,146,156),chew:0}},bg:(d,f,P,o)=>{const k=go(f,34,50)*(1-go(f,114,
128));k>.1&&grow(d,k,34,34+P.dy,l=>{for(let i=0;i<44;i++){const a=i*TAU/44;i%4!==Math.floor(f/6)%4&&rect(l,34+Math.cos(a)*40,30+P.dy+Math.sin(a)*27,2,2,i%2?"#ffd166":"#ffe9a0")}}),
orbit(d,f,P,0,o)},fx:(d,f,P,o)=>{orbit(d,f,P,1,o),f>40&&f<118&&twinkle(d,f,[[-6,4,0],[74,12,16],[68,50,30]])}});const orbit=(d,f,P,front,o)=>{const k=go(f,26,44)*(1-go(f,112,134));
k<.1||[["yuzu",0],["tea",1],["corn",2],["melon",3]].forEach(([it,i])=>{const a=TAU*(f/(o?.waits?48:72)+i/4),s=Math.sin(a);if(s>0!=!!front)return;const x=34+Math.cos(a)*42*k,y=34+P.
dy+s*10*k+Math.round(wave(f,2,i/4));grow(d,k*(.8+.2*s),x,y+4,l=>ITEMS[it](l,x,y+4))})},wig=(P,k,f)=>(d,X)=>{const s=i=>1.6*Math.sin(f/4+i),H_=["#c98a1b","#ffcf5a","#fff0ae"],[u,v]=at(
X(26),20);grow(d,k,u,v,d2=>{part(d2,l=>blob(l,[[18,24],[17,18],[24,13],[33,14],[38,17+s(0)*.5],[44,18+s(1)],[51,23+s(2)],[47,26+s(2)],[43,26+s(1.4)],[45,31+s(2.2)],[40,30+s(1)],[36,
28+s(.4)],[33,25],[29,21],[24,21]].map(([x,y])=>[X(x),y])),H_,{n:2});for(const[a,b]of[[24,17],[32,18]])line(d2,X(a),b,X(a+12),b+4+s(1),H_[0])})};add("wig",EGG,"Slow motion at the b\
each",{len:144,once:1,keep:1,pose:(f,o)=>{const k=go(f,4,16)*(1-go(f,128,140)),w=f>20&&f<124,g=(f-20)/34,s=Math.sin(TAU*g),c=Math.cos(TAU*g),m=bump(f,20,28,116,124);return{...away(
f,go(f,0,8)*(1-go(f,132,143)),58,29-3*c*m-6*Math.max(0,s)*m,{}),ba:0,...gallop(f-20,1,34,7,m),ha:7*s*m,eye:f>60&&f<96?"happy":m>.5?"shut":"calm",beye:m>.5?"happy":"open",nohat:k>.97?
1:0,wig:k>.02?wig(0,k,f):null}},bg:(d,f)=>{const k=go(f,10,26)*(1-go(f,118,134));k>.1&&grow(d,k,60,16,l=>{ell(l,60,12,20,20,"#ff8f5c"),ell(l,60,12,16,16,"#ffb878");for(let i=0;i<4;i++)
rect(l,38,18+i*4,44,1,"#ff8f5c")})},fx:(d,f)=>{if(f>26&&f<120)for(let i=0;i<3;i++){const k=(f+i*12)%36/36;drop(d,60+k*14+i*3,52-12*arc(k),i%2?"#c8ecff":"#7cc7ff")}f>30&&f<118&&twinkle(
d,f,[[2,10,0],[18,-6,20]],WHITE)}});const cowboy=(d,x,y,s=1)=>{const p=l=>l.map(([i,j])=>[x+i*s,y+j*s]);part(d,l=>blob(l,p([[-7,0],[-6,-7],[-2,-8],[0,-6.6],[2,-8],[6,-7],[7,0]])),WOOD,
{tidy:!1}),part(d,l=>blob(l,p([[-14,-2],[-7,0],[0,.6],[7,0],[14,-2],[11,2.4],[0,3.4],[-11,2.4]])),WOOD,{tidy:!1}),s>.8&&line(d,x-6,y-1,x+6,y-1,REDS[1])},hats=(d,P,o,on,behind)=>{const way=(x2,y2,h,s)=>{
const u=ramp(on,0,.55),v=ease(ramp(on,.55,1)),q=on<.55?lerp2(h,-12,ease(u)):-12*(1-v);on>0&&ground(d,l=>cowboy(l,x2,y2+q,s),57)};if(!behind!=on>.5)return;!hatted(o)&&!hatOf(o)&&way(
...spot(P,26,20),22,1);const[x,y]=birdAt(P,o);way(x+2,y-10,70-y,.5)};add("duel",EGG,"High noon",{len:176,once:1,keep:1,pose:(f,o)=>{const k=bump(f,4,20,154,170),h=bump(f,114,122,140,
152);return{...away(f,k,-4,55,{bf:f>14&&f<158?-1:1,ba:f>100&&f<108?-14:0,beye:f>22&&f<104?"mad":f>120&&f<146?"wide":"open"}),...pose({by:5,hy:11,hx:-3,f1x:-8,f3x:-9,f2x:7,f4x:8},h),
ha:h>.1&&h<.9&&f<124?-4:0,lx:-1,ly:f>24&&f<114?1:0,eye:f>26&&f<100?"mad":f>104&&f<116?"open":h>.5?"x":"calm",nohat:0}},bg:(d,f,P,o)=>hats(d,P,o,ramp(f,8,26)*(1-ramp(f,148,164)),!0),
fx:(d,f,P,o)=>{{const k=ramp(f,28,88);if(k>0&&k<1){const y=50-7*Math.abs(Math.sin(f/5));climb(d,lerp2(100,-28,k),8,(l,x)=>{part(l,m=>{for(let i=0;i<11;i++)line(m,x,y,x+Math.cos(i*TAU/
11+f/-5)*(5+i%3),y+Math.sin(i*TAU/11+f/-5)*(5+i%3),1,2);ell(m,x,y,4.6,4.6)},["#8a6433","#c8a05c","#e6c88a"],{tidy:!1});for(let i=0;i<4;i++){const a=f/-5+i*1.6;line(l,x+Math.cos(a)*
4,y+Math.sin(a)*4,x+Math.cos(a+2)*3,y+Math.sin(a+2)*3,"#8a6433")}})}}const on=ramp(f,8,26)*(1-ramp(f,148,164));on>.5&&hats(d,P,o,on);const b=ramp(f,100,104)*(1-ramp(f,140,148));if(b>
0){const[x,y]=birdAt(P,o);part(d,l=>rect(l,x+7,y-6,5,2),GREY,{tidy:!1}),line(d,x+12,y-6,x+12,y-6-20*b,WOOD[1]);const z=Math.round(21*ease(ramp(f,104,110)*(1-ramp(f,134,140))));if(z>
1){const t=layer(),e=Math.round(x)+12+16;part(t,m=>rect(m,x-9,y-35,21,9),[PAPER],{tidy:!1}),word(t,x-7,y-33,"BANG!","#d62f3f"),t.forEach((c,i)=>{const q=i%104;c&&q>=e-z-1&&(d[i]=q===
e-z-1?INK:c)})}}f>121&&dust(d,f-121,38,24)}}),add("sub",EGG,"Dive, dive, dive",{len:160,once:1,keep:1,noshadow:1,pose:f=>{const w=f>8&&f<152?1:0;return{dy:keys(f,[18,0],[34,15],[44,
15],[60,54],[108,54],[126,15],[134,15],[148,0]),noshadow:w,eye:f>38&&f<120?"shut":"calm",ba:0,beye:f>30&&f<60?"wide":"open",bf:1,lx:0}},post:(d,f,P,o)=>{const lv=go(f,6,22)*(1-go(f,
140,156)),[bx,by]=birdAt(P,o),up=bump(f,58,68,98,108),under=layer();if(up>.05){const s=f>72&&f<92?flip(f-72,10):1,h=30*up,y=58-h;part(under,l=>{rect(l,40,y,4,h+4),rect(l,s>0?34:40,
y-4,10,6)},GREY,{tidy:!1}),rect(under,s>0?34:48,y-3,2,4,"#8fd6ff");for(let i=0;i<d.length;i++)under[i]&&(d[i]=under[i])}lv>.02&&pond(d,lv,47,f);for(const s of[70,82,94]){const k=f-
s;if(k>0&&k<14)for(let i=0;i<16;i++){const a=-Math.PI*i/15;raw(d,42+Math.cos(a)*(6+k*1.6),26+Math.sin(a)*(5+k*1.4),k>9?"#8fd6ff88":"#8fd6ff")}}if(f>58&&f<112)for(let i=0;i<4;i++){const k=(f+
i*7)%28/28;ell(d,26+i*9,55-k*7,1,1,"#c8ecff")}return d}});const flake=(d,x,y,n)=>art(d,x-2,y-2,n?["#.#.#",".###.","#####",".###.","#.#.#"]:["..#..",".#.#.","#.#.#",".#.#.","..#.."],
{"#":"#dff5ff"});add("flake","In winter","A snowflake on his nose",{len:80,once:1,pose:f=>({eye:f>6&&f<58?"open":f>62&&f<74?"happy":"calm",lx:-1,ly:f<38?-1:0,ha:4*bump(f,8,16,40,48),
chew:f>50&&f<58?1:0,beye:"open",ba:-10}),fx:(d,f,P)=>{const[x,y]=spot(P,10,27),k=ramp(f,0,40);f<40?flake(d,lerp2(-6,x,k)+5*Math.sin(f/6)*(1-k),lerp2(-12,y-2,k),f%12<6):f<56?grow(d,
1-ramp(f,46,56),x,y,l=>flake(l,x,y-2,1)):f<72&&drop(d,x-3,y+(f-56)*1.4)}});const SNOW=["#a9bfe0","#f7fbff","#ffffff"];add("snowcap","In winter","Snowed in",{len:144,once:1,keep:1,pose:f=>{
const s=f>104&&f<118?Math.sin(f*2.2):0;return{...breathe(f),lean:2*s,hx:2*s,ha:3*s,ear:Math.round(2*s),eye:s?"shut":(f>60&&f<98,"calm"),ly:-1,beye:f>80&&f<104?"shut":"open",up:f>103&&
f<120?5*bump(f,103,107,114,120):0,flap:f>103&&f<120?beat(f):0,sq:f>70&&f<104?1:0}},fx:(d,f,P,o)=>{for(let i=0;i<14;i++){const k=(f+i*11)%44/44;f-k*44<0||f-k*44>70||(raw(d,-12+i*41%
96+3*Math.sin(f/9+i),-16+k*72,WHITE),i%2&&raw(d,-11+i*41%96+3*Math.sin(f/9+i),-16+k*72,"#dff5ff"))}const g=ramp(f,14,96),off=f-106;if(off<0){const h=5*g;if(h>.6){const pile=(x,y,W0,z)=>part(
d,l=>{const w=W0*Math.min(1,.3+z/4),p=[];for(let i=0;i<=8;i++)p.push([x-w+i*w/4,y-z*Math.sin(Math.PI*i/8)**.6]);p.push([x+w,y+1.4],[x-w,y+1.4]),poly(l,p)},SNOW,{tidy:!1}),[u,v]=onBack(
P,48,27);if(pile(u,v+1,10,h),!hatted(o)){const[x,y]=spot(P,17,23.6);pile(x,y,4,h*.6)}const[a,b]=birdAt(P,o);g>.4&&pile(a-(hatted(o)?0:2),b-9-(hatted(o)?3.6:0),3.4,h*.6)}}else if(off<
16)for(let i=0;i<16;i++){const a=i*TAU/16;rect(d,40+Math.cos(a)*(14+off*2.4),24+Math.sin(a)*(8+off)+off*off*.12,2,2,i%3?WHITE:"#dff5ff")}}}),add("sled","In winter","Is his own sled",
{speed:2.8,bg:(d,f)=>{for(let i=0;i<4;i++){const x=(f*2.6+i*31.2)%124.8-20,n=Math.min(6,(x+14)/2,(84-x)/2);n>1&&rect(d,x,57,n,1,"#bfe6ff")}},pose:f=>({by:5,hy:8+(wave(f,3)>0?1:0),hx:-3,
f1x:-9,f3x:-10,f2x:7,f4x:8,lean:2*wave(f,2),eye:"calm",ear:-1-(f%4<2?1:0),flap:.95,ba:8*wave(f,2),beye:"happy",bo:f%24<14?1:0}),fx:(d,f)=>{for(let i=0;i<5;i++){const k=(f+i*5)%16/16;
rect(d,64+k*20,55-8*arc(k)*(.5+hash(i)),1,1,WHITE)}}}),add("off","Switched off","Goes to bed",{len:72,once:1,hold:1,pose:f=>{const a=bump(f,2,12,18,26),k=go(f,28,44);return{...pose(
{...LIE,by:4,hy:10,hx:-2},k),open:a,ha:8*a,eye:a>.3||k>.4?"shut":"calm",beye:k>.9?"shut":"open",ba:-5*k}}}),A.faint.post=d=>{for(let y=77;y<80;y++)for(let x=0;x<104;x++)d[y*104+x]?.
length===7&&(d[y*104+x]=null);for(let i=7904;i<8008;i++)d[i]?.length===7&&(d[i]=INK);return d};const EXTRA={pup,frog,birdie},FLATOUT={by:5,sq:1,hy:11,hx:-5,f1x:-9,f3x:-10,f2x:7,f4x:8,
ear:1};add("sing","With the others","Sings along, and the bird does the high notes",{pose:f=>{const k=.5+.5*wave(f,4,-.2);return{open:.25+.4*k,ha:6+4*k,hy:-1,eye:"happy",bo:f%12<7?
1:0,ba:f%12<7?12:0,beye:"happy",ear:f%24<3?1:0}}});const sweat=(d,f,x,y,s=1)=>{for(let i=0;i<3;i++){const k=(f+i*5)%15;k<10&&drop(d,x+s*([5,0,9][i]+k*[.7,0,1][i]),y-[2,4,0][i]-5*arc(
k/14))}};add("scared","With the others","Sees what is coming",{pose:f=>{const t=f%4<2?1:0;return{dx:t,hx:3,hy:2,ha:-4,lean:-3,by:1,f1x:2,f3x:1,ear:1+t,eye:"wide",lx:-1,open:.25,up:5+
2*wave(f,6),flap:beat(f),beye:"wide",bo:f%16<8?1:0}},fx:(d,f,P)=>{const[x,y]=spot(P,6,24);sweat(d,f,x,y,-1)}}),add("flee","With the others","Runs for his life",{len:48,speed:3,pose:f=>{
const c=Math.cos(TAU*f/12),back2=bump(f,20,24,36,40);return{...gallop(f,3,12,5),hx:-2+3*back2,face:1-2*back2,ear:-2,eye:"wide",open:f%12<6?.7:.4,up:7+2*c,flap:beat(f*1.5),beye:"wid\
e",bo:f%8<4?1:0}},bg:(d,f,P)=>{const[x,y]=spot(P,36,22);sweat(d,f,x+2,y)},fx:(d,f)=>{for(const o of[0,4,8]){const k=(f+o)%12;k<8&&ell(d,64+k*2.4,54-k*.5,2.6-k*.25,2.6-k*.25,DUSTY)}}}),
add("ko","With the others","Gets bowled over",{len:72,once:1,hold:1,pose:(f,o)=>{const t=ramp(f,3,19),k=go(f,15,20),b=arc(ramp(f,19,26));return{...pose(FLATOUT,k),rot:f<19?-TAU*ease(
t):0,dy:-20*arc(t)-4*b-(suitOf(o||{})?.wings?14:hatted(o||{})?4:0)*bump(f,4,10,12,18),sq:f>18&&f<22?2:k,open:f>2&&f<18?.8:0,eye:f<4?"wide":"x",noshadow:0,...away(f,bump(f,2,10,46,58),
30,keys(f,[4,0],[40,0],[56,14]),{fly:1}),beye:f<60?"wide":"shut",ba:f>60?-10:0,bf:f>50||Math.sin(f/5)>0?1:-1}},fx:(d,f,P)=>{if(dust(d,f-19,38,26),f>24){const[x,y]=spot(P,24,14);stars3(
d,f,x,y,12*ramp(f,24,32))}}}),add("getup","With the others","Gets back up",{len:48,once:1,pose:f=>{const k=1-go(f,18,34),s=f>32&&f<42?Math.sin(f*2):0;return{...pose(FLATOUT,k),sq:k>
.9?1:0,lean:6*bump(f,18,24,28,36)+2*s,ha:5*s,ear:Math.round(2*s),eye:f<8?"x":f<20||s?"shut":"calm",beye:f<14?"shut":"open",up:4*bump(f,14,18,26,34),flap:f>14&&f<34?beat(f):0,ba:f<14?
-10:0}}}),add("leap","With the others","Jumps off the edge",{len:28,once:1,pose:f=>{const c=bump(f,0,7,8,11),t=ramp(f,9,26),j=f>9?arc(Math.min(.62,t*.62)):0;return{by:4*c,hy:3*c,hx:2*
c,lean:14*bump(f,9,13,16,25),dy:f>9?-18*j+9*ease(ramp(f,18,27))*1:0,rot:-5*DEG*go(f,18,27),f1x:-6*go(f,9,14)+4*go(f,18,27),f3x:-7*go(f,9,14)+4*go(f,18,27),f2x:7*bump(f,9,13,17,26)+
2*t,f4x:7*bump(f,9,13,17,26)+3*t,f1y:t,f2y:t,f3y:t,ear:-2*go(f,10,14),eye:f<9?"open":"calm",lx:-1,ly:f<9?1:0,up:9*go(f,11,20),flap:f>9?1.1*go(f,9,14):0,beye:f>9?"wide":"open",bo:f>
14?1:0,noshadow:f>10?1:0}},fx:(d,f)=>dust(d,f-10,44,14)}),add("cheer","With the others","Parties with everybody",{len:48,pose:f=>{const h=Math.abs(Math.sin(TAU*f/24)),s=wave(f,2),n=Math.
floor(f/12)%2;return{dy:-5*h,lean:7*h,f1y:n?-5*h:0,f3y:n?0:-5*h,f1x:n?-4*h:0,f3x:n?0:-4*h,ha:8*s,hy:1-2*h,eye:"shut",ear:Math.round(s),up:7*h,flap:.9*h,bf:f<24?1:-1,ba:14*s,beye:"h\
appy",bo:f%12<6?1:0}},fx:(d,f)=>{notes(d,f,4,22),confetti(d,f,60,4,6),confetti(d,f,20,-2,28)}});const rays=(d,k,x,y,c="#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){const a=i*TAU/12,r=30+
(i%2?4:0),u=[Math.cos(a),Math.sin(a)*.8];line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+7*k),y+u[1]*(r+7*k),c)}};add("hero","With the others","Stands with the heroes",{len:80,once:1,pose:f=>{const k=bump(
f,6,16,64,76),c=bump(f,0,5,6,10);return{by:3*c,lean:13*k,f1x:-7*k,f1y:-9*k,f3x:-1*k,hy:-2*k+2*c,ha:-9*k,ear:f>16&&f<22?f%2:0,eye:k>.5?"mad":"calm",up:6*bump(f,8,14,58,70),flap:k>.1?
f%6<3?1.1:.7:0,beye:k>.5?"mad":"open"}},bg:(d,f)=>rays(d,bump(f,14,20,58,66),38,30),fx:(d,f,P,o)=>{if(wears(o).includes("iron")){const k=bump(f,20,26,50,58),u=[hips(P,18,47)[0],45];
k>.1&&(part(d,l=>ell(l,u[0],u[1],4*k,4*k),["#4fb6e0","#bff3ff","#ffffff"],{ink:null}),twinkle(d,f,[[u[0]-6,u[1]-2,0],[u[0]-5,u[1]+7,12]],"#dffaff"))}else twinkle(d,f,[[4,14,0],[66,
18,16]])}});const slice=(d,x,y)=>{part(d,l=>ell(l,x,y,3.4,3.3),["#3f9a54","#dff5c8","#f4ffe6"],{tidy:!1});for(const[i,j]of[[-1,-1],[1,-1],[0,1]])put(d,x+i,y+j,"#8fc97a")};add("spa",
"Small moments","Has a spa day",{len:128,once:1,keep:1,pose:(f,o)=>{const k=bump(f,34,44,102,114),a=f<34?1:f>100?2:0;return{...pose({...LIE,by:4,hy:9,hx:-2},bump(f,2,14,116,127)),...breathe(
f),...a===1?away(f,bump(f,4,14,26,34),22,24,{bf:(f>18,1)}):a===2?away(f,bump(f,100,106,110,120),22,24,{}):{},eye:f>14&&f<112?"shut":"calm",beye:f>44&&f<98?"shut":"open",ear:f>60&&f<
66?f%2:0,ba:f>44&&f<98?4*wave(f/2,1):0}},over:0,fx:(d,f,P,o)=>{const on=ramp(f,20,25)*(1-ramp(f,106,111));if(on>.1){const[x,y]=spot(P,26.5,30.5);grow(d,on,x,y+2,l=>still(()=>slice(
l,x,y)))}if(f>30&&f<104)for(let i=0;i<3;i++){const k=(f+i*14)%42/42;ell(d,58+i*5+2*Math.sin(k*7+i),24-k*26,k<.1||k>.9?1:1.6,k<.1||k>.9?1:1.6,"#c8ecff")}}}),add("hiccup","Small mome\
nts","Has the hiccups",{len:96,once:1,pose:f=>{const h=[12,34,56,70].reduce((a,s)=>Math.max(a,f>=s&&f<s+8?arc((f-s)/8):0),0);return{...breathe(f),dy:-3*h,hy:-2*h,sq:-h,open:h>.3?.6:
0,ear:h>.3?-2:0,eye:h>.2?"wide":f>78&&f<88?"open":"calm",lx:f>78&&f<88?flip(f,5):0,up:13*h,flap:h>.1?1:0,beye:h>.1?"wide":f%22>14?"mad":"open"}},fx:(d,f,P)=>{for(const s of[12,34,56,
70]){const k=f-s;if(k>1&&k<12){const[x,y]=spot(P,4,34);for(let i=0;i<2;i++)part(d,l=>ell(l,x-3-k*.6-i*5,y-k*.8-i*3,2-i*.6,2-i*.6),["#c9cbe6","#ffffff"],{tidy:!1})}}}});const canopy=(d,x,y)=>{
line(d,x,y,x,y-13,GREEN[0],2),part(d,l=>blob(l,[[x-17,y-10],[x-11,y-17],[x,y-20],[x+11,y-17],[x+17,y-10],[x+9,y-12],[x,y-10.6],[x-9,y-12]]),GREEN,{n:2});for(const i of[-1,1])line(d,
x+i,y-18,x+i*11,y-13,GREEN[0])};add("leaf","Small moments","Finds an umbrella",{len:128,once:1,keep:1,pose:(f,o)=>({...breathe(f),...away(f,bump(f,14,26,108,120),24,hatted(o)?2:8,{
bf:1,fly:1}),eye:f>6&&f<22?"open":f>60&&f<64?"shut":"calm",ly:f>6&&f<22?-1:0,beye:f>30&&f<100?"happy":"open",chew:f>70&&f<94?chewing(f):0}),fx:(d,f,P,o)=>{const on=bump(f,0,10,112,
124),[x,y]=birdAt(P,o),k=ramp(f,20,28)*(1-ramp(f,104,112));for(let i=0;i<22;i++){const t=(f*1.6+i*13.7)%40/40,u=-8+i*37%88,v=-14+t*70;hash(i)>on||k>.5&&Math.abs(u-x+4)<18&&v>y-24||
k<=.5&&v>20&&u>8&&u<60&&v<54||line(d,u,v,u,v+2,"#7cc7ff")}if(k>.1){const h=hatted(o)?6:0;grow(d,k,x-4,y-4+h,l=>canopy(l,x-4,y-4+h))}}}),add("slip","With the others","Slips on the i\
ce",{len:128,once:1,pose:f=>{const a=bump(f,0,3,22,27),k=go(f,23,32),u=go(f,92,112),q=k*(1-u),s=t2=>a*7*Math.sin(f*1.3+t2),l=t2=>a*Math.min(0,3*Math.cos(f*1.3+t2)),t=f>112&&f<122?Math.
sin(f*2):0,p=pose(FLATOUT,q);return{...p,f1x:p.f1x+s(0),f2x:p.f2x+s(3),f3x:p.f3x+s(2),f4x:p.f4x+s(5),f1y:l(0),f2y:l(3),f3y:l(2),f4y:l(5),lean:a*5*Math.sin(f/3)+2*t,dy:-7*arc(ramp(f,
23,32))-3*arc(ramp(f,32,38)),sq:f>31&&f<36?2:q>.5?1:0,ear:Math.round(2*t)-(a>.3?1:0),open:f>2&&f<32?.6:0,eye:f<34?"wide":f<46||f>66&&f<70||t?"shut":"calm",...away(f,bump(f,4,14,58,
72),34,2,{fly:1}),beye:f<50?"wide":"open",bf:f>50||Math.sin(f/5)>0?1:-1}},fx:(d,f)=>{if(dust(d,f-31,38,28),f<24)for(let i=0;i<4;i++){const k=(f+i*3)%12/12;rect(d,58+k*14,55-6*arc(k),
1,1,WHITE)}}});const stands=(d,f,len,x,fn,y=56)=>rises(d,go(f,0,10)*(1-go(f,len-11,len-1)),x,fn,y),TIMBER=["#5b3a29","#8a5a3b","#b98154"],STONE=["#5a5b67","#8a8c9c","#c3c6d4"],BLACK=[
"#15151f","#2b2c3b","#5a5c74"],rain=(d,f,k,gap)=>{if(!(k<=0))for(let i=0;i<28*k;i++){const p=(f*3.2+i*37)%76,x=-14+i*23.7%100,y=-20+p;gap&&gap(x,y)||(raw(d,x,y,"#a9d1ff"),raw(d,x,y+
1,"#a9d1ff"),raw(d,x,y+2,"#7cc7ff"))}},WHOLE={},whole=(o,his)=>{const on=wears(o||{});if(!suitOf(o)?.c&&!on.some(k=>["iron","frog","mummy","hedgehog"].includes(k)))return null;const id=on.
join()+(o.colour||"");if(WHOLE[id])return WHOLE[id];const l=layer(),m=new Map;still(()=>figure(l,{...poseAt("idle",0,o),nobird:1},{...o,f:0}));for(const c of new Set(l))if(c&&c.length===
7&&c!==INK&&!GOLD.includes(c)&&!his.includes(c)){const v=.3*parseInt(c.slice(1,3),16)+.59*parseInt(c.slice(3,5),16)+.11*parseInt(c.slice(5,7),16);m.set(c,v<70?3:v<135?0:v<225?1:2)}
return WHOLE[id]=m},turned=(d,o,P,k,to)=>{if(k<=0)return d;const C=COLOURS[o?.colour]||COLOURS.brown,G={};C.slice(0,3).forEach((r,i)=>r.forEach((c,j)=>{G[c]??=i===1?j:i===2?3:(r.length>
2,j)}));const line3=lerp2(57,-14,k),all=whole(o,Object.keys(G)),him=all&&layer();return all&&figure(him,{...P,nobird:1},{...o,f:P._.f}),d.map((c,i)=>{const y=(i/104|0)-20;return!c||
y<=line3?c:G[c]!==void 0?to[G[c]]:him?.[i]===c&&all.has(c)?to[all.get(c)]:c})},LEAF=["#2c7a4b","#46b06a","#8fdc95"],BUS=[".########.","##########","#oo#oo#oo#","#oo#oo#oo#","######\
####","##########","##########",".oo....oo.",".##....##."],dry=(x,top)=>(u,v)=>u>x-17&&u<x+39&&v>top+2;ITEMS.furled=(d,x,y)=>{line(d,x+4,y+1,x-2,y-1,LEAF[0],2),part(d,l=>poly(l,[[x-
2,y],[x-5,y-6],[x-3,y-11],[x-1,y-6]]),LEAF,{tidy:!1})},add("stop",EGG,"The bus is late",{len:176,once:1,keep:1,item:"furled",at:[5,38],high:9,pose:(f,o)=>{const j=f>88&&f<98?arc((f-
88)/10):0,c=bump(f,82,87,88,90);return{...breathe(f),by:2*c,dy:-6*j,sq:f>97&&f<101?2:0,eye:f>34&&f<37||f>70&&f<73||f>128&&f<131?"shut":f>100&&f<122?"open":"calm",ly:f>100&&f<122?-1:
0,beye:f>98&&f<124?"wide":f>40&&f<70?"shut":"open",ear:f>97&&f<104?1:0}},bg:(d,f,P)=>{rain(d,f,Math.min(ramp(f,14,30),1-ramp(f,136,154)),dry(spot(P,13,40)[0],-9+P.dy)),stands(d,f,176,
78,l=>{part(l,m=>rect(m,77,4,2,53),STONE,{tidy:!1}),part(l,m=>rect(m,70,-11,16,15),["#2a5ea8","#3f86d8","#8fc4ff"],{tidy:!1}),art(l,73,-8,BUS,{"#":WHITE,o:"#3f86d8"}),part(l,m=>rect(
m,73,14,11,9),["#d9cfae",PAPER,WHITE],{tidy:!1});for(const y of[16,18,20])rect(l,75,y,7,1,"#8f8bb8")})},fx:(d,f,P)=>{const k=go(f,8,24)*(1-go(f,150,166)),[x,y]=spot(P,13,40),top=-9+
P.dy;k<.3?ITEMS.furled(d,x-5,y):grow(d,k,x,y,l=>{line(l,x-1,y+1,x-7,y-1,LEAF[0],2),curve(l,[[x-7,y-1],[x-10,lerp2(y,top,.4)],[x-5,lerp2(y,top,.75)],[x+4,top+5]],2,2,LEAF[0]),part(l,
m=>blob(m,[[x-17,top+9],[x-9,top+1],[x+7,top-3],[x+25,top+1],[x+39,top+10],[x+29,top+8.6],[x+20,top+11],[x+9,top+8.4],[x-2,top+11],[x-9,top+8]]),LEAF,{n:2}),line(l,x-10,top+6,x+5,top+
3,LEAF[0]),line(l,x+5,top+3,x+31,top+7,LEAF[0])});const r=Math.min(ramp(f,14,30),1-ramp(f,136,154)),gap=dry(x,top),n=f-98;if(n>=0&&n<22)for(let i=0;i<22;i++){const u=-12+i*4.6,v=-20+
n*4+hash(i)*16-8;v<55&&!gap(u,v)&&(ell(d,u,v,1.4,2,"#7cc7ff"),put(d,u,v-1,WHITE))}if(r>.5)for(let i=0;i<5;i++){const q=(f+i*7)%12;if(q<5)for(const s of[-1,1])raw(d,[-10,70,82,-5,64][i]+
s*q,55-4*arc(q/6),"#a9d1ff")}dust(d,f-98,40,24)}});const seat=(d,y=0)=>{for(const x of[-6,72])part(d,l=>rect(l,x,48+y,3,9),BLACK,{tidy:!1});part(d,l=>rect(l,-10,45+y,94,4),TIMBER,{
tidy:!1})},chocs=(d,x,y,n)=>{part(d,l=>poly(l,[[x-9,y-4],[x+9,y-4],[x+8,y],[x-8,y]]),REDS,{tidy:!1});for(let i=0;i<4;i++)i>=n&&part(d,l=>ell(l,x-5.6+i*3.8,y-5,1.6,1.4),["#3a2119","\
#6b4030","#9a6a50"],{tidy:!1})};add("bench",EGG,"A box of chocolates",{len:176,once:1,keep:1,pose:(f,o)=>{const u=go(f,14,26)*(1-go(f,152,164)),j=f>12&&f<28?arc((f-12)/16):f>150&&f<
166?arc((f-150)/16):0,b=bump(f,52,64,96,108),c=bump(f,122,128,136,142);return{...pose(LIE,u),dy:Math.round(-10*u-8*j),noshadow:u>.1?1:0,hy:4*u+3*c,hx:-3*c,...away(f,b,keys(f,[52,10],
[70,7],[96,7]),keys(f,[52,30],[66,40],[96,40]),{bf:1,beye:f>84&&f<96?"x":f>74?"happy":"open",bo:f>66&&f<72||f>84&&f<90?1:0,ba:f>84&&f<94?12*Math.sin(f):0}),eye:f>34&&f<50?"open":c>
.3?"shut":f>84&&f<100?"open":"calm",ly:f>34&&f<46?-1:0,chew:f>136&&f<154&&f%8<4?1:0}},bg:(d,f)=>stands(d,f,176,38,l=>{seat(l),chocs(l,0,45,(f>68)+(f>130?2:0))}),fx:(d,f)=>{const k=ramp(
f,20,128),x=lerp2(74,-4,k)+6*Math.sin(k*14),y=lerp2(-26,63,k)-7*Math.sin(k*11)*(1-k);if(f>20&&f<128&&ground(d,l=>inFrame(0,0,.7*Math.cos(k*14),x,y,()=>{part(l,m=>blob(m,[[x-7,y+.4],
[x-4,y-3],[x+2,y-3.6],[x+7,y-1.6],[x+9,y],[x+5,y+2.4],[x+1,y+1.6],[x-1,y+3],[x-4,y+2.6]]),["#c9cbe6",WHITE,WHITE],{tidy:!1}),line(l,x-10,y+1,x+7,y-.4,"#8f93b8")}),57),f>84&&f<100){
const q=f-84;for(let i=0;i<3;i++){const t=q-i*3;t>0&&t<10&&ell(d,-4-t*1.2,34-t*.4+i,1.6,1.4,["#ff7a1f","#dc3a1a","#ffc94d"][i])}}}});const SEA=["#2a62a8","#4a93dc","#9fd4ff"];add("\
surf",EGG,"The big one",{len:160,once:1,keep:1,noshadow:1,pose:f=>{const k=bump(f,18,34,126,142),s=wave(f,1.5),t=wave(f,3);return{dy:Math.round((-15-3*s)*k),rot:(-8+5*s)*DEG*k,hy:1*
k,f1x:-4*k,f3x:-3*k,f2x:3*k,f4x:2*k,by:2*k,shades:ramp(f,8,16)*(1-ramp(f,144,154)),birdshades:f>14&&f<148,eye:"calm",noshadow:k>.1?1:0,flap:k>.9&&f%48<20?.5+.4*Math.sin(f):0,beye:"\
open",bo:k>.9&&f%48<20?1:0,ear:k>.5?-1-(t>0?1:0):0}},bg:(d,f,P,o)=>{const k=go(f,12,34)*(1-go(f,126,148));if(k<.05)return;const h=54*k,s=wave(f,1)*1.5;ground(d,l=>{if(part(l,m=>blob(
m,[[-10,60],[6,54],[30,57-h*.24],[52,57-h*.5],[64,57-h*.8],[62,57-h*1.05+s],[52,57-h*1.12+s],[44,57-h*.98+s],[54,57-h*1.3],[68,57-h*1.28],[77,57-h*.98],[81,57-h*.5],[84,60]]),SEA,{
n:3}),k>.6){for(let i=hatted(o)?4:0;i<7;i++)ell(l,44+i*4,57-h*(1.02+.05*i)+s+(i>3?(i-3)*1:0),2.8,2.4,i%2?WHITE:"#dff0ff");for(let i=0;i<4;i++){const u=(f*1.2+i*12)%40;line(l,74-i*5,
50-u*.8,73-i*5,44-u*.8,"#7cc7ff")}}},57)},fx:(d,f,P)=>{const k=go(f,10,28)*(1-go(f,134,150));if(inFrame(P.dx,P.dy,P.rot,38,43,()=>{grow(d,k,...at(40,58),l=>{part(l,m=>blob(m,[[4,53.4],
[14,55.4],[66,55.4],[76,54],[66,58.6],[18,58.6]]),GOLD,{tidy:!1,n:1}),line(l,16,57,62,57,REDS[1])})}),k>.3&&(ground(d,l=>{const p=[[-14,60]];for(let i=0;i<=20;i++)p.push([-14+i*4.8,
lerp2(60,lerp2(60,50,k),Math.sin(Math.min(1,i/4,(20-i)/4)*Math.PI/2))+1.6*Math.sin(i*.7+f/4)]);p.push([82,60]),part(l,m=>poly(m,p),SEA,{n:1,tidy:!1})},57),k>.9))for(let i=0;i<9;i++){
const q=(f+i*5)%18/18;rect(d,64+q*20,48-14*arc(q)*(.4+hash(i)),2,1,i%2?WHITE:"#dff0ff")}}});const frameOf=(d,x0,y0,x1,y1,k,sky)=>grow(d,k,(x0+x1)/2,y1,l=>{part(l,m=>rect(m,x0,y0,x1-
x0,y1-y0),GOLD,{tidy:!1,n:2});for(let y=y0+4;y<y1-4;y++)for(let x=x0+4;x<x1-4;x++)raw(l,x,y,x===x0+4||y===y0+4?INK:sky(x,y))}),veil=k=>(d,X)=>{const[u,v]=at(X(28),18);grow(d,k,u,v,
l=>{part(l,m=>blob(m,[[17,25],[19,17],[28,13.6],[38,16],[45,24],[47,35],[46,47],[38,47],[38,34],[34,25],[26,21]].map(([x,y])=>[X(x),y])),["#23161a","#3b252a","#5f4046"],{n:2}),line(
l,X(41),27,X(42),42,"#5f4046")})};add("mona",EGG,"What is he thinking",{len:160,once:1,keep:1,pose:(f,o)=>{const k=go(f,20,32)*(1-go(f,132,144)),l=k>.9?1:0;return{lx:l?f<58?-1:f<88?
1:f<108?0:-1:0,eye:f>70&&f<73||f>118&&f<121?"shut":l?f>88&&f<108?"calm":"open":"calm",nohat:k>.97?1:0,wig:k>.02?veil(k):null,...away(f,go(f,4,18)*(1-go(f,144,158)),62,24,{}),bf:f>40&&
f<120?-1:1,beye:f>92&&f<104?"happy":"open",sq:wave(f,1)>.6?1:0}},bg:(d,f)=>frameOf(d,-12,-18,84,58,go(f,2,18)*(1-go(f,144,158)),(x,y)=>{const h=16+5*Math.sin(x/9)+3*Math.sin(x/4+1),
g=30+3*Math.sin(x/11+2);return y>50?y===51?"#8a6a3c":"#5c4526":y>g?Math.abs(x-(y>40?6:66)-5*Math.sin(y/3))<2?"#b9c49a":"#6f7d4a":y>h?"#7f9a84":y>h-9?"#a9b894":"#cbcb9d"}),fx:(d,f)=>{
f>88&&f<112&&twinkle(d,f-88,[[0,0,0],[76,6,8]])}});const COL5=[["#c23a4a","#ff6b7d","#ffc0c6"],GOLD,["#2f8a58","#4fd18b","#b6f3cf"],["#3568b8","#6cc4ec","#c8ecff"],["#6f4fc0","#b49\
6f5","#e2d5ff"]],SPOTS=[[34,-4],[45,-10],[56,-11],[67,-5],[50,0]],balloons=(d,f,P)=>{const[cx,cy]=onBack(P,49,27);SPOTS.forEach(([x0,y0],i)=>{const pop=112+i*6,k=go(f,12+i*8,22+i*8);
if(k<.1)return;if(f>=pop){const n=f-pop;if(n<6)for(let j=0;j<6;j++){const a=j*TAU/6;rect(d,x0+Math.cos(a)*(4+n*1.6),y0+P.dy*.3+Math.sin(a)*(4+n*1.6),2,1,COL5[i][1])}return}const x=lerp2(
cx,x0+P.dx+1.5*Math.sin(f/9+i),k),y=lerp2(cy,y0+2+.25*P.dy+Math.sin(f/7+i*2),k);line(d,cx,cy,x,y+6,"#dcd8f0"),part(d,l=>{ell(l,x,y,5.4*k,6.4*k),k>.8&&rect(l,x-1,y+6,2,1)},COL5[i],{
n:2}),k>.9&&rect(d,x-2,y-3,1,2,WHITE)})};add("balloons",EGG,"Adventure is up there",{len:176,once:1,keep:1,pose:(f,o)=>{const u=go(f,60,88)*(1-go(f,124,146)),b=bump(f,4,12,150,166),
tie=f>12&&f<56,s=wave(f,1);return{dy:Math.round((-13+2*s)*u),rot:3*DEG*wave(f,1,.2)*u,noshadow:u>.5?1:0,f1x:-1*u,f1y:2*u,f2y:3*u,f3y:1*u,f4y:2*u,ear:u>.5?1:0,ly:u>.3?1:f>20?-1:0,lx:f<
60?1:0,eye:u>.2&&u<.9?"open":f>100&&f<104?"shut":"calm",...away(f,b,keys(f,[4,62],[56,62],[70,76],[104,76],[112,72],[170,72]),keys(f,[4,16],[20,20],[56,14],[70,16],[106,4],[112,2],
[120,12],[170,16]),{fly:1,bf:1,bo:f>108&&f<114?1:0,beye:f>113&&f<128?"wide":"happy"}),sq:tie&&f%9<2?1:0}},bg:(d,f,P,o)=>{suitOf(o)?.wings||balloons(d,f,P)},fx:(d,f,P,o)=>{suitOf(o)?.
wings&&balloons(d,f,P),dust(d,f-146,40,22)}});const TILE=4,BLOCKS=[[[0,0],[1,0],[2,0],[0,1]],[[3,0],[4,0],[5,0],[5,1]],[[1,1],[2,1],[3,1],[4,1]]],BCOL=[["#3568b8","#5b9bec","#a9d1f\
f"],["#d2601f","#ff9d3f","#ffd0a0"],["#1f8f9a","#4fd1dc","#c0f6fa"]];add("blocks",EGG,"Two lines at once",{len:160,once:1,keep:1,pose:(f,o)=>{const hit=[34,62,90].some(s=>f>=s&&f<s+
4),w=bump(f,112,118,136,146);return{sq:hit?2:0,by:(f>34&&f<108,0),ly:f<92?-1:0,lx:1,eye:hit?"shut":w>.5?"happy":f<100?"open":"calm",...pileBlocks(o,f),beye:hit?"wide":f>104?"happy":
"open",ear:hit?1:0}},fx:(d,f,P)=>{const[bx,by]=onBack(P,49,25),x0=Math.round(bx)-12,y0=Math.round(by)-TILE+2;BLOCKS.forEach((b,i)=>{const s=8+i*28,land=s+26;if(f<s-16)return;const y=f<
land?Math.round((f-land)/3)*5:0,sx=f<land-14?[-2,1,3][i]:f<land-8?[-1,1,1][i]:0,k=1;if(f>=104)return;const on=f>94&&f%4<2;grow(d,k,x0+12,y0+y,l=>still(()=>{if(part(l,m=>{for(const[
c,r]of b)rect(m,x0+(c+sx)*TILE,y0-r*TILE+y,TILE,TILE)},on?[WHITE]:BCOL[i],{tidy:!1}),!on)for(const[c,r]of b){const u=x0+(c+sx)*TILE,v=y0-r*TILE+y;rect(l,u,v,1,1,BCOL[i][2]),rect(l,
u+TILE-1,v,1,TILE,BCOL[i][0]),rect(l,u,v+TILE-1,TILE,1,BCOL[i][0])}}))});const n=f-104;if(n>=0&&n<16)for(let c=0;c<6;c++)for(const r of[0,1]){const u=x0+c*TILE+(c-2.5)*n*1.3,v=y0-r*
TILE-n*1.6+n*n*.1,z=n>10?1:2;rect(d,u,v,z,z,BCOL[(c+r)%3][1])}n>2&&n<34&&grow(d,Math.min(ramp(n,2,7),1-ramp(n,27,34)),50,12,l=>part(l,m=>{rect(m,40,5,5,1),rect(m,42,3,1,5),art(m,48,
3,["##.","..#",".#.","#..","###"],{"#":1})},GOLD,{tidy:!1}))}});const pileBlocks=(o,f)=>hatted(o)?{free:go(f,0,8)*(1-go(f,146,159)),bx:74,by2:18,flap:beat(f)}:{};add("slab",EGG,"A \
visitor from far away",{len:176,once:1,keep:1,pose:(f,o)=>{const b=bump(f,28,42,68,82),r=f>96&&f<128?1:0,s=r?Math.sin((f-96)/2.4):0,k=bump(f,88,96,126,132);return{eye:f>14&&f<88?"o\
pen":k>.6?"happy":f>132&&f<150?"open":"calm",hx:-5*k,dx:-4*k+2*s*k,ha:3*s*k,lean:2*s*k,hy:3*k,...away(f,b,12,keys(f,[28,20],[44,36],[68,36]),{fly:1,bf:1,bo:f>50&&f<54||f>60&&f<64?1:
0,beye:"wide"}),up:f>132&&f<146?4*arc((f-132)/14):0,flap:b>.02?beat(f):f>132&&f<146?.8:0,beye:f<90&&f>14||f>132&&f<148?"wide":"open"}},bg:(d,f)=>{const k=go(f,2,22),t=go(f,128,156),
up=bump(f,22,36,74,88);if(up>.1)for(let i=0;i<9;i++){const q=Math.PI+(i+.5)*Math.PI/9,u=[Math.cos(q),Math.sin(q)];line(d,-3+u[0]*12,6+u[1]*9,-3+u[0]*(12+9*up),6+u[1]*(9+9*up),i%2?"\
#ffe08a":"#cfc8ff")}const y=lerp2(58,6,k*(1-t)),j=f>126&&f<154&&f%4<2?1:0;ground(d,l=>part(l,m=>rect(m,-9+j,y,13,Math.max(0,57-y)),BLACK,{tidy:!1,n:2}),57)},fx:(d,f)=>{for(const s of[
130,138,146])dust(d,f-s,-3,9);for(const s of[22,36,50]){const n=f-s;if(n>0&&n<14)for(let i=0;i<12;i++){const a=i*TAU/12;raw(d,-3+Math.cos(a)*(9+n),30+Math.sin(a)*(24+n*.6),n>8?"#8f\
8bab88":"#cfc8ff")}}}});const roadster=(d,f,j,k=1)=>{if(k>.9)for(let y=53;y<56;y++)for(let x=10;x<60;x++)d[(y+20)*104+x+16]=null;roadBody(d,f,j,k)},roadBody=(d,f,j,k)=>grow(d,k,38,
57,l=>{const y=j;part(l,m=>blob(m,[[-10,47+y],[-9,40+y],[4,38+y],[18,39+y],[28,43+y],[62,43+y],[72,38+y],[80,40+y],[82,50+y],[76,53+y],[-6,53+y]]),REDS,{n:3}),line(l,14,38+y,20,27+
y,"#c3c6d4",2),line(l,24,45+y,62,45+y,REDS[0]),rect(l,44,47+y,5,1,WHITE),part(l,m=>ell(m,-8,44+y,2.4,2.4),["#e0a83a","#ffe08a",WHITE],{tidy:!1}),rect(l,-10,50+y,14,2,"#c3c6d4");for(const x of[
6,64]){part(l,m=>ell(m,x,51.6,5.8,5.6),BLACK,{n:2}),ell(l,x,51.6,2.6,2.6,"#c3c6d4");const a=-f*.9;rect(l,x+Math.cos(a)*1.6,51.6+Math.sin(a)*1.6,1,1,INK)}}),driving=(f,k)=>({by:3*k,
f1y:-9*k,f2y:-9*k,f3y:-9*k,f4y:-9*k,shades:Math.max(0,k),birdshades:k>.9,eye:"calm",ear:k>.8?-1-(f%6<3?1:0):0,hy:k*(f%12<6?0:1)});add("cruise",EGG,"Drives past",{len:48,speed:3,keep:1,
pose:(f,o)=>({...driving(f,1),dy:f%8<2?-1:0,noshadow:0,flap:f%12<6?.6:.2,up:f%12<6?1:0,beye:"happy"}),fx:(d,f)=>{roadster(d,f,f%8<2?-1:0);for(let i=0;i<2;i++){const x=84+(f+i*6)%12*
.3,r=2.4-(f+i*6)%12*.16;r>.6&&ell(d,x,51-(f+i*6)%12*.5,r,r,DUSTY)}}}),add("pullup",EGG,"Pulls up",{len:160,once:1,keep:1,pose:(f,o)=>{const k=o?.item==="here"?1-go(f,140,150):bump(
f,14,24,140,150),d_=f>40&&f<126?1:0,s=f%12<6;return{...driving(f,k),hy:d_&&s?2:0,ha:d_?s?-3:2:0,bf:f>60&&f<100?-1:1,up:d_&&s?3:0,flap:d_?s?.8:.3:0,beye:d_?"happy":"open",bo:d_&&f%24<
8?1:0,dy:d_&&f%12<2?-1:0}},fx:(d,f,P,o)=>{const on=f>26&&f<136;roadster(d,on?f:0,on&&f%12<2?-1:0,(o?.item==="here"?1:go(f,0,14))*(1-go(f,148,159))),f>40&&f<128&&notes(d,f-40,34,4,3)}}),
add("noodle",EGG,"One noodle, two ends",{len:168,once:1,keep:1,pose:(f,o)=>{const u=go(f,14,26)*(1-go(f,140,152)),k=go(f,6,18)*(1-go(f,142,158)),n=go(f,46,86),h=bump(f,86,90,112,120);
return{...pose(LIE,u),hy:6*u,hx:-2*u-1*h,...away(f,k,lerp2(-10,2,n)+0*h,lerp2(48,47,n),{bf:f>11&&f<151?-1:1,beye:h>.3||f>122&&f<140?"happy":f>80&&f<88?"wide":"open",ba:f>30&&f<84&&
f%8<4?4:0}),chew:f>40&&f<84&&f%8<4?1:0,eye:h>.5?"shut":f>78&&f<90?"open":f>122&&f<138?"happy":"calm"}},fx:(d,f,P)=>{stands(d,f,168,-2,l=>{if(part(l,m=>poly(m,[[-13,52],[9,52],[6,56],
[-10,56]]),["#c9cbe6",WHITE,WHITE],{tidy:!1}),f<126&&part(l,m=>ell(m,f<90?-1:lerp2(-1,-5,go(f,100,112)),50,2.6,2.4),["#5b2f22","#8a4a33","#b8704f"],{tidy:!1}),f<34)for(let i=0;i<4;i++)
line(l,-9+i*4,51,-6+i*4,50-i%2,GOLD[1])});const[x,y]=tip(P),n=go(f,46,86),bx=P.bx+8,by=P.by2-5;if(f>32&&f<86){const k=go(f,32,40),m=(x+bx)/2,s=(1-n)*7;curve(d,[[lerp2(m,bx,k),lerp2(
50,by,k)],[m-2,47+s],[m+2,47+s],[lerp2(m,x,k),lerp2(50,y,k)]],2,2,GOLD[1])}hearts(d,f-86,6,30,4,2,7)}});const tumbler=(d,n)=>{part(d,l=>{line(l,-4,44,-8,30,1,2),line(l,-8,30,-13,29,
1,2)},REDS,{tidy:!1});for(const[x,y]of[[-7,34],[-11,29]])rect(d,x,y,2,1,WHITE);if(part(d,l=>poly(l,[[-12,37],[6,37],[4,56],[-10,56]]),["#93b4d2","#c4dcf0",WHITE],{tidy:!1}),poly(d,
[[-10.6,43],[4.6,43],[3.4,53.6],[-9.4,53.6]],"#5fb4f2"),ell(d,-3,43,7.6,2.2,"#a9dcff"),ell(d,-3,37.4,8,1.6,"#e9f6ff"),ell(d,-3,37.6,6.6,1,"#93b4d2"),n<16){for(const r of[n*.5,n*.5-
3])if(r>.8&&r<7.4)for(let a=0;a<TAU;a+=.22)raw(d,-3+Math.cos(a)*r,43+Math.sin(a)*r*.3,WHITE)}rect(d,-9,45,1,6,WHITE)};add("ripple",EGG,"Something is coming",{len:176,once:1,keep:1,
pose:(f,o)=>{const T=[14,34,54,72,88],hit=T.some(s=>f>=s&&f<s+4),n=bump(f,126,134,154,166);return{dx:hit&&f%2?1:0,dy:hit&&f%4<2?-1:0,eye:f>58&&f<100?"open":n>.4?"happy":"calm",lx:f>
58&&f<160?1:0,ear:hit?1:0,beye:f>14&&f<104?"wide":n>.4?"happy":"open",bf:f>40&&f<160?-1:1,up:hit?3:0,flap:hit?.8:0}},bg:(d,f)=>{const T=[72,88,104,120],i=T.filter(s=>f>=s).length;if(f>
60){const x=keys(f,[60,98],[72,76],[78,76],[88,72],[94,72],[104,68],[110,68],[120,64],[150,64],[162,60],[175,100]),y=55-(f>60&&f<121&&(f-60)%16>6,0),k=f>162;mirrored(d,x,k,l=>pup(l,
x,y,f,{kind:1,walk:f<120||f>150,open:f>124&&f<138&&f%8<5}))}},fx:(d,f)=>{const T=[14,34,54,72,88,104,120],n=Math.min(...T.map(s=>f-s).filter(q=>q>=0).concat(99));if(stands(d,f,176,
-3,l=>{tumbler(l,n)}),f>60&&f<122){const x=keys(f,[72,76],[88,72],[104,68],[120,64]);for(const s of T.slice(3))dust(d,f-s,x,6)}}});const plank=(d,x0,x1,y)=>part(d,l=>rect(l,x0,y,x1-
x0,4),TIMBER,{tidy:!1});add("trojan",EGG,"A present for the city",{len:176,once:1,keep:1,pose:(f,o)=>{const u=go(f,6,22)*(1-go(f,150,166)),r=f>40&&f<76?1:0;return{dy:-8*u-(r&&f%8<2?
1:0),noshadow:u>.1?1:0,eye:f>100&&f<128?"open":"calm",lx:f>100&&f<128?1:0,ly:0,...away(f,bump(f,82,92,134,146),72,14,{fly:1,bf:1,beye:"happy"}),ear:0}},post:(d,f,P,o)=>turned(d,o,P,
go(f,14,38)*(1-go(f,134,156)),["#94703a","#cda05a","#f0d096","#6e4c2a"]),fx:(d,f,P)=>{const k=go(f,2,16)*(1-go(f,156,172)),j=P.dy+8*go(f,6,22)*(1-go(f,150,166));grow(d,k,40,56,l=>{
plank(l,16,70,48+j);for(const x of[24,61]){part(l,m=>ell(m,x,52.6,3.8,3.6),TIMBER,{tidy:!1});const a=f>40&&f<76?-f*.5:0;line(l,x-2*Math.cos(a),52.6-2*Math.sin(a),x+2*Math.cos(a),52.6+
2*Math.sin(a),TIMBER[0])}line(l,16,50,4,54,"#c08f3a"),line(l,4,54,-8,55,"#c08f3a")});const h=bump(f,88,98,128,136);if(h>.05){const[x,y]=onBack(P,48,38);part(d,l=>rect(l,x-7,y-6,15,
12),["#1c1420"],{tidy:!1});for(const i of[0,1]){const g=go(f,98+i*6,106+i*6)*(1-go(f,120,127));if(g>.1){const t=layer();birdie(t,x-2+i*7,y+7+9*(1-g),COLOURS[["sand","slate"][i]][3],
{f:1,eye:f%24<3?"shut":"open",open:f>110&&f%10<5?1:0});for(let q=0;q<t.length;q++){const u=q%104-16,v=(q/104|0)-20;t[q]&&v<y+6&&v>y-6&&u>x-7&&u<x+8&&(d[q]=t[q])}}}const w=15*(1-h);
w>1&&part(d,l=>rect(l,x-7,y-6,w,12),["#94703a","#cda05a","#f0d096"],{tidy:!1}),part(d,l=>rect(l,x+8,y-6,2+5*h,12),["#94703a","#cda05a","#f0d096"],{tidy:!1})}if(f>40&&f<76)for(const o of[
0,6]){const q=(f+o)%12;q<7&&ell(d,72+q*1.4,55-q*.4,1.8-q*.2,1.8-q*.2,DUSTY)}}});const NEMES=k=>(d,X)=>{const[u,v]=at(X(30),20);grow(d,k,u,v,l=>{const p=[[17,26],[20,18],[28,14.6],[
38,16.4],[44,25],[47,40],[44,48],[36,47],[38,36],[34,27],[26,22.6]].map(([x,y])=>[X(x),y]),t=layer(),[cx,cy]=at(X(31),32);part(t,m=>blob(m,p),["#c98a1b","#ffd45e","#fff0ae"],{n:1});
for(let i=0;i<t.length;i++)if(t[i]){const x=i%104-16,y=(i/104|0)-20,b2=y>cy?(y-cy)/3.4:Math.atan2(cy-y,x-cx)*3.6+40;l[i]=t[i]!==INK&&Math.floor(b2)%2?"#3568b8":t[i]}const[a,b]=[X(20),
18];part(l,m=>rect(m,a-1,b-3,2,4),GOLD,{tidy:!1})})};add("sphinx",EGG,"An ancient wonder",{len:176,once:1,keep:1,pose:(f,o)=>{const u=bump(f,6,20,150,166),h=go(f,24,34)*(1-go(f,144,
154));return{...pose({...LIE,by:4,f1x:-9,f3x:-10,f2x:1,f4x:2,hy:-1,lean:5},u),nohat:h>.97?1:0,wig:h>.02?NEMES(h):null,eye:f>38&&f<108?"calm":f>=108&&f<136?"open":"calm",ly:f>110&&f<
132?1:0,...away(f,go(f,4,16)*(1-go(f,154,170)),keys(f,[4,60],[82,60],[96,24],[116,24],[130,60],[176,60]),keys(f,[4,27],[82,27],[89,0],[96,12],[116,12],[123,0],[130,27],[176,27]),{}),
flap:f>4&&f<16||f>82&&f<97||f>116&&f<130||f>154&&f<170?beat(f):0,ba:f>100&&f<106?-20:0,bf:f>112&&f<134?-1:1,beye:f>106&&f<124?"wide":"open"}},bg:(d,f)=>{const k=go(f,10,30)*(1-go(f,
142,160));k<.05||ground(d,l=>{for(const[x,w,h,z]of[[62,23,40,0],[6,17,28,1]]){const t=57-h*k;part(l,m=>poly(m,[[x-w,57],[x,t],[x+w,57]]),z?["#c79a52","#e0b469","#f3d391"]:["#b98a48",
"#d8a95c","#efcb85"],{tidy:!1}),poly(l,[[x+1,t+2],[x+w-2,56],[x+w*.3,56]],z?"#c79a52":"#b98a48")}},56)},post:(d,f,P,o)=>turned(d,o,P,go(f,26,46)*(1-go(f,136,154)),["#a87f45","#dab4\
72","#f3dba4","#8f6a38"]),fx:(d,f,P)=>{const k=go(f,6,24)*(1-go(f,146,164));k>.1&&ground(d,l=>part(l,m=>blob(m,[[-13,60],[-6,57-3*k],[12,57-2*k],[36,57-3.4*k],[62,57-2*k],[78,57-3.4*
k],[84,60]]),["#c79a52","#e8c07a","#ffe3ae"],{tidy:!1}),57);const n=f-106;if(n>=0&&f<140){const[x,y]=spot(P,12,34),v=Math.min(51,y+n*n*.3),c=n<10?0:1;part(d,l=>blob(l,[[x-4,v-3],[x,
v-4],[x+3,v-1],[x+1,v+3],[x-3,v+2]]),["#8f6a38","#a87f45","#dab472"],{tidy:!1}),c&&n<18&&dust(d,n-10,x,5,53)}if(f>40&&f<134)for(let i=0;i<4;i++){const q=(f*1.4+i*26)%100;raw(d,-12+
q,10+i*9+2*Math.sin(q/8),"#e8c07a"),raw(d,-11+q,10+i*9+2*Math.sin(q/8),"#e8c07a")}}});const bigRock=(d,x,y,a,r=15)=>{part(d,l=>ell(l,x,y,r,r),STONE,{n:4});for(const[q,n,s]of[[.3,.5,
2],[1.9,.6,3],[3.4,.35,2],[4.6,.66,2]]){const u=x+Math.cos(q+a)*r*n,v=y+Math.sin(q+a)*r*n;rect(d,u,v,s,1,STONE[0]),rect(d,u+1,v+1,s,1,STONE[0])}},CRACKS=[[[0,-10],[-2,-5]],[[-2,-5],
[3,-1]],[[3,-1],[-1,4]],[[-1,4],[2,9]],[[3,-1],[8,1]]];add("steal-wire",EGG,"It was the bird",{len:92,once:1,keep:1,pose:f=>{const k=bump(f,4,12,78,88),n=[24,40,56].map(t=>bump(f,t-
5,t,t+2,t+6)).reduce((a,b)=>Math.max(a,b)),w=[24,40,56].map(t=>bump(f,t-11,t-6,t-5,t)).reduce((a,b)=>Math.max(a,b));return{...breathe(f),...away(f,k,-4-6*n+4*w,22,{fly:1,bf:1,beye:n>
.2||w>.2?"mad":f>60&&f<78?"happy":"open",bo:.5*w}),ba:24*n-18*w,eye:f>6&&f<62?"shut":f<78?"open":"calm",chew:f<62&&f%12<6?1:0,lx:1}}}),add("steal-boulder",EGG,"Slept through it",{len:160,
once:1,keep:1,pose:(f,o)=>{const u=go(f,0,12)*(1-go(f,140,156)),hit=f>62&&f<68,fly=(hatted(o),0);return{...pose(LIE,u),hy:7*u,sq:hit?2:wave(f/2,2)>.2?1:0,eye:f>6&&f<104||f>112&&f<144?
"shut":"calm",dx:hit?1:0,ear:hit?1:0,...away(f,bump(f,40,50,126,142),keys(f,[40,40],[54,36],[76,36],[90,0],[120,0],[134,30]),keys(f,[40,6],[54,2],[76,2],[90,34],[120,34],[134,6]),{}),
flap:f>40&&f<90||f>118&&f<142?beat(f):0,beye:f>26&&f<78?"wide":f<26?"shut":"happy",bf:(f>92&&f<118,1)}},bg:(d,f)=>{if(f<20||f>152)return;const t=ramp(f,20,40),y=f<40?lerp2(-34,45,t*
t):45-7*arc(ramp(f,40,50)),x=f<50?-4:lerp2(-4,-1,go(f,50,62)),k=1-go(f,134,151),z=f>62&&f<72?-Math.sin((f-62)/2)*(72-f)/10:0;if(f<132){bigRock(d,x+z,y,(x+z+4)/5,11);const c=ramp(f,
112,130);c>0&&CRACKS.forEach(([a,b],i)=>{c>i/5&&line(d,x+a[0],y+a[1],x+b[0],y+b[1],INK)})}else if(k>.05)for(let i=0;i<8;i++){const n=f-132,u=x+2+(i-3.5)*(2.2+Math.min(n,9)*.28),v=Math.
min(54.5,y-7+i%3*6+n*n*.22),r=(2+i*7%3)*k;part(d,l=>ell(l,u,v,r,r*.9),STONE,{tidy:!1})}},fx:(d,f,P,o)=>{dust(d,f-40,-10,14),dust(d,f-136,-2,14),dust(d,f-62,4,6),(f>10&&f<60||f>72&&
f<140)&&zz(d,f%48,...hatted(o)?[4,20]:[22,18])}});const CLOTH=["#2a5ea8","#3f86d8","#8fc4ff"],sling=(d,k,s)=>{const top=15+s,m=v=>50+(v-50)*k;for(const x of[37,63])part(d,l=>line(l,
m(x),41,50+Math.sign(x-50),top+2,1,2),CLOTH,{tidy:!1});part(d,l=>blob(l,[[m(35),40],[m(50),43],[m(65),40],[m(64),49],[m(57),53.6],[m(43),53.6],[m(36),49]]),CLOTH,{n:2});for(const x of[
41,46,51,56])line(d,m(x),46,m(x+2),46,"#bfe0ff");part(d,l=>ell(l,50.5,top,2.6,2.6),GOLD,{tidy:!1}),rect(d,50,top,1,1,INK)};add("steal-spider",EGG,"Too heavy for the thread",{len:160,
once:1,keep:1,pose:(f,o)=>{const u=go(f,20,44)*(1-go(f,62,112)),s=Math.sin(f/7),k=bump(f,16,26,112,124),sn=f-124;return{dy:Math.round(-17*u),rot:7*DEG*s*u,noshadow:u>.6?1:0,by:0,f1x:2*
k*u,f1y:3*u,f2y:3*u,f3y:2*u,f4y:2*u,hy:4*u,eye:f>56&&f<60||f>96&&f<99?"shut":sn>0&&sn<14?"open":"calm",ear:u>.5?1:0,...away(f,bump(f,4,14,128,144),49,keys(f,[4,10],[62,2],[112,12],
[124,14])-6*u,{bf:1,fly:1,beye:f>60&&f<124?"mad":"open",bo:f>62&&f<124&&f%8<4?1:0}),sq:sn>0&&sn<5?2:0}},bg:(d,f,P)=>{const[x,y]=onBack(P,50,14),g=go(f,6,18),n=f-122;n<0?line(d,50,-20,
x,lerp2(-20,y,g),WHITE):n<14&&(line(d,50,-20,50+3*Math.sin(n),-20+20*(1-n/14),WHITE),line(d,x,y,x+6+n,y-14+n*2.4>y?y:y-14+n*2.4,WHITE))},fx:(d,f,P)=>{const k=go(f,14,22)*(1-go(f,126,
136));k>.1&&inFrame(P.dx,P.dy,P.rot,38,43,()=>inBody(P,()=>{sling(d,k,P.sq)})),dust(d,f-124,40,20)}});const tutu=(d,k,s,w)=>{const puff=go(k,.35,1),wrap2=Math.round(27*ramp(k,0,.45)),
skirt=(len,ramp2)=>part(d,l=>{const hem=[];for(let i=0;i<=8;i++){const a=(-78+i*16)*DEG;hem.push([48+Math.cos(a)*len+(i%2?w:0),37+s/2+Math.sin(a)*(len-2)])}poly(l,[[46,24+s],...hem,
[47,50]]);for(const[x,y]of hem)ell(l,x,y,1+2*puff,1+1.8*puff)},ramp2,{n:2,tidy:!1});if(puff>.15&&(skirt(22*puff,["#e9a3bd","#ffd9e6","#fff1f6"]),skirt(15*puff,["#d9789b","#ffb3cb",
"#ffdbe7"]),puff>.9))for(let i=1;i<8;i++){const a=(-78+i*16)*DEG;line(d,50+Math.cos(a)*6,37+s/2+Math.sin(a)*10,48+Math.cos(a)*13,37+s/2+Math.sin(a)*13,"#e88fae")}part(d,l=>{for(let i=0;i<
wrap2;i++)rect(l,45+2.5*Math.sin(Math.PI*i/26),24+s+i*(26-s)/26,3,1.5)},["#b23a62","#e0608a","#ff94b4"],{tidy:!1})};add("steal-ballet",EGG,"Grace itself",{len:160,once:1,keep:1,pose:(f,o)=>{
const k=bump(f,14,24,134,146),a=bump(f,30,38,48,54),b=bump(f,58,66,74,80),t=k>.9&&f<86?Math.abs(Math.sin(f/3)):0,j=f>92&&f<112?arc((f-92)/20):0,c=bump(f,86,91,92,95),hit=f>111&&f<118;
return{lean:9*a+9*b-0*c,by:3*c,dy:-17*j-Math.round(t*k),f1x:-7*a-8*j,f1y:-7*a,f3x:-7*b-9*j,f3y:-7*b,f2x:8*j,f4x:8*j,f1y2:0,sq:hit?3:0,hy:hit?3:-2*(a+b),ha:6*(a+b),eye:a+b>.4||j>0?"\
shut":hit?"open":"calm",beye:hit?"wide":a+b>.4||j?"happy":"open",flap:a+b>.3?.8:j>0||f>111&&f<124||hatted(o)&&(f>6&&f<15||f>146&&f<155)?beat(f):0,up:(hatted(o)?10*bump(f,6,13,147,154):
0)+(f>111&&f<126?8*arc((f-111)/15):0),ear:hit?2:0,noshadow:0}},fx:(d,f,P)=>{const k=go(f,6,16)*(1-go(f,142,154));if(k>.05&&inFrame(P.dx,P.dy,P.rot,38,43,()=>inBody(P,()=>tutu(d,k,P.
sq,Math.sin(f/3)*(f>26&&f<120?1:0)))),dust(d,f-112,40,26),dust(d,f-114,40,18),f>26&&f<90&&twinkle(d,f,[[-6,10,0],[74,8,12],[80,34,24],[-10,34,36]],"#ffc4d8"),f>128&&f<140)for(const i of[
0,1,2])star(d,20+i*24,2+i%2*5,f%4<2?1:0)}});const rod=(d,x,y,k=1,p=0)=>{line(d,x+1,y+1,x-5,y-1,TIMBER[1],2),line(d,x-5,y-1,x-5-(7-3*p)*k,y-1-(25+3*p)*k,TIMBER[1],2)};ITEMS.rod=(d,x,y)=>rod(
d,x+5,y,.3),add("steal-caught",EGG,"The one that did not get away",{len:176,once:1,keep:1,item:"rod",at:[5,38],high:5,pose:(f,o)=>{const p=bump(f,82,87,106,118),n=f>60&&f<82&&f%10<
3?1:0,e=bump(f,118,124,128,134);return{...breathe(f),hy:2*n-3*p,ha:11*p,lean:4*p,eye:f>26&&f<58?f>44?"shut":"calm":f>60&&f<108?"open":f>120&&f<160?"happy":"calm",beye:f>60&&f<110?"\
wide":f>118?"happy":f>40&&f<58?"shut":"open",up:f>92&&f<108?4*arc((f-92)/16):0,flap:f>92&&f<108?beat(f):0,chew:f>132&&f<158&&f%8<4?1:0,open:e}},bg:(d,f)=>{const k=go(f,2,14)*(1-go(
f,158,172));if(k>.05&&(ell(d,-4,56,12*k,2.2,"#2a62a8"),ell(d,-4,55.6,10*k,1.4,"#7cc7ff"),f>60&&f<84))for(const s of[-1,1])raw(d,-4+s*(2+f%10),55,WHITE)},held:null,fx:(d,f,P)=>{const k=go(
f,6,18),z=.3+.7*go(f,0,14)*(1-go(f,160,174)),[x,y]=tip(P),p=bump(f,82,87,130,131),tx=x-12+3*p,ty=y-26-3*p;{const u=x-5-(7-3*p)*z,v=y-1-(25+3*p)*z;rod(d,x,y,z,p);const n=f>60&&f<82&&
f%10<3?2:0,h=f<82?53+n:lerp2(53,14,go(f,82,90))+0;if(k>.9&&f<112&&(line(d,u,v,f<82?-4:u-1+2*Math.sin(f/4),h,"#dcd8f0"),f<82&&part(d,l=>ell(l,-4,h,1.6,1.8),REDS,{tidy:!1})),f>=82&&f<
112){const c=u-1+2*Math.sin(f/4);ITEMS.yuzu(d,c,h+8);for(const s of[0,5]){const q=(f+s)%10;f<104&&drop(d,c+(s?2:-2),h+9+q*1.4)}}}if(f>=112&&f<126){const t=ramp(f,112,124),u=lerp2(tx,
x+2,t),v=lerp2(22,y+2,t)-12*arc(t);ITEMS.yuzu(d,u,v)}for(const s of[82]){const q=f-s;if(q>0&&q<10)for(const i of[-2,-1,1,2])drop(d,-4+i*(2+q*.7),54-14*arc(q/10)/Math.abs(i))}hearts(
d,f-128,20,16,2,2,8)}}),add("coin","Bringing you things","The bird brings a coin",{len:54,once:1,keep:1,pose:(f,o)=>{const P={...REST,o},it=pull({at:[3,55],high:11},f/53,P);return it.
y=Math.min(55,it.y),{...breathe(0),...P,it,open:0,eye:f>24&&f<28?"shut":f>30&&f<44?"open":"calm",ly:f>34?1:0,lx:f>26?0:1,hy:2*go(f,38,46)}},mid:(d,f,P)=>{P.it.size&&P.it.under&&ITEMS.
coin(d,P.it.x,P.it.y)},fx:(d,f,P)=>{P.it.size&&!P.it.under&&ITEMS.coin(d,P.it.x,P.it.y),f>42&&star(d,6,47,f<44||f>51?0:f<49?2:1,"#fff1a8")}}),add("shaken","You pick it up","Does no\
t mind. The bird does",{pose:(f,o)=>{const s=wave(f,6),l=wave(f,6,-.14),t=wave(f,6,-.26);return{dy:-9,dx:3*s,rot:-6*DEG*l,hx:-1.6*t,hy:1,ha:3*l,ear:2*t,f1x:-4*t,f3x:-3*l,f2x:-4*l,f4x:-4*
t,f1y:2+l,f3y:2-l,f2y:2-t,f4y:2+t,eye:f>28&&f<33?"shut":"calm",free:1,bx:(hatted(o)?52:30)+7*wave(f,1),by2:(hatted(o)?6:2)+2*wave(f,2,.2),flap:beat(f*1.5),bf:f%48>12&&f%48<36?-1:1,
beye:"wide",bo:f%16<8?.8:0,noshadow:1}},fx:(d,f,P,o)=>sweat(d,f,P.bx-4,P.by2-(hatted(o)?13:7))}),add("woozy","You pick it up","The bird needs a moment",{len:44,once:1,pose:(f,o)=>{
const k=1-go(f,12,22),a=f*.5,r=f>21&&f<37?1-ramp(f,30,37):0,x=hatted(o)?52:28;return{...breathe(f),ear:f>3&&f<9?f%2?1:-1:0,lean:1.5*Math.sin(f*.5)*(1-go(f,8,16)),eye:f>22&&f<27?"sh\
ut":"calm",free:k,bx:x+9*Math.cos(a),by2:(hatted(o)?8:4)+4*Math.sin(a),flap:k>.03?beat(f):0,bf:k>.5&&Math.sin(a)<0?-1:1,ba:14*Math.sin(f*.7)*r-20*Math.sin(a)*k,beye:f<36?"x":f<39?"\
shut":"open",lx:0,ly:0}},fx:(d,f,P,o)=>{const[x,y]=birdAt(P,o);f>14&&f<38&&stars3(d,f,x+1,y-11,8*bump(f,14,20,32,37)),f<14&&sweat(d,f,x-4,y-(hatted(o)?13:7))}}),Object.assign(ITEMS,
{bucket:(d,x,y)=>{part(d,l=>poly(l,[[x-6,y-8],[x+7,y-8],[x+5,y+.9],[x-4,y+.9]]),["#5b3a29","#8a5a3b","#b98154"],{tidy:!1}),rect(d,x-5,y-8,11,2,"#a9e0ea"),rect(d,x-5,y-3,11,1,"#c9a2\
4a")},tubby:(d,x,y)=>{ITEMS.bucket(d,x,y),rect(d,x-5,y-8,11,2,"#5b3a29")},song:(d,x,y)=>{ITEMS.note(d,x,y),rect(d,x-2,y-7,5,6,PAPER),rect(d,x+1,y-7,1,5,INK),rect(d,x-1,y-3,2,2,INK),
rect(d,x+2,y-6,1,1,INK)},book:(d,x,y)=>book(d,x-6,y+1,0,0),lily:(d,x,y)=>{part(d,l=>ell(l,x,y-1,7,2.2),["#2c7a4b","#46b06a","#8fdc95"],{tidy:!1}),part(d,l=>ell(l,x+2,y-4,2.4,2),["#\
e77fa4","#ffb9d1","#fff2f7"],{tidy:!1})},basket:(d,x,y)=>{pup(d,x,y-3,0,{kind:1,lie:1}),part(d,l=>poly(l,[[x-9,y-5],[x+10,y-5],[x+8,y+.9],[x-7,y+.9]]),["#a8742f","#d8a868","#f2d29a"],
{tidy:!1})}});const seal=d=>{const gap=i=>!d[i],shut=(i,but)=>[1,-1,104,-104].every(k=>i+k===but||!gap(i+k));for(let y=1;y<79;y++)for(let x=1;x<103;x++){const i=y*104+x;if(gap(i)){
if(shut(i))d[i]=INK;else for(const k of[1,104])if(gap(i+k)&&i+k+104<d.length&&shut(i,i+k)&&shut(i+k,i)){d[i]=d[i+k]=INK;break}}}return d},kick=(f,n=8)=>(1-(f%n+n)%n/n)**2,sway=f=>Math.
sin(TAU*f/32),tapping=f=>f%16>7&&f%16<12?arc((f%16-7)/5):0,TONES=["#ffd166","#a9e0ff","#ff9db0","#c3a6ff"],tones=(d,f,spots)=>{for(const[at2,x,y,dir,two,c]of spots){const k=f-at2;k>=
0&&k<31&&art(d,Math.round(x+dir*k*.32+1.8*Math.sin(k/4.5)),Math.round(y-k*.7),two?[".####",".#..#",".#..#","##.##","##.##"]:[".##",".#.",".#.","##.","##."],{"#":TONES[c]+(k>28?"55":
k>25?"aa":"")})}},CANS=["#1f7f86","#38b6b8","#9be8e0"],BAND=["#4a4c5c","#7a7c8e","#c3c6d4"],cans=(d,x,y,open=1)=>{const near=x+6,w=6*open;open>.25?(part(d,l=>curve(l,[[near-2*w,y+6],
[near-2*w+.4,y-2],[near-.4,y-2],[near,y+6]],2,2),BAND,{tidy:!1}),part(d,l=>ell(l,near-2*w,y+7,2.4,3.6),CANS,{tidy:!1})):part(d,l=>rect(l,near-1,y-1,2,7),BAND,{tidy:!1}),part(d,l=>ell(
l,near,y+7,3.2,4),CANS,{tidy:!1}),rect(d,near-1,y+5,2,4,CANS[2])},WEARS=[27,19.5];add("tunes","Listening to music","Listens, and the bird goes wild",{len:64,keep:1,pose:f=>{const n=Math.
floor(f/8),g=f%8,k=kick(f);return{hy:Math.round(1.4*kick(f,16)),lean:.8*sway(f),eye:"shut",up:5*arc(clamp(g/6)),ba:13*(n%2?1:-1)*(1-.4*k),bf:n%8>3?-1:1,flap:n>5?.5+.5*Math.sin(f*TAU/
4):0,bo:n>5&&g<5?1:0,beye:"happy"}},onHead:d=>cans(d,...WEARS,0),bg:(d,f)=>tones(d,f,[[0,14,28,-1,0,3],[16,48,26,1,1,0],[32,16,28,-1,1,1]]),intro:{len:52,pose:(f,o)=>{const P={...REST,
o},[x,y]=perch(P,o),way=oneGo(f/51,[[0,x,y],[.12,x+10,y-12],[.26,47,26],[.38,47,26],[.56,40,-2],[.74,WEARS[0],-4],[.86,WEARS[0],11],[.94,x,y],[1,x,y]]);return{free:1,bx:way[0],by2:way[1],
bz:f>9&&f<21?"under":0,flap:f<1||f>48?0:beat(f),bf:f>1&&f<14?-1:1,eye:f>44?"shut":"calm",hy:Math.round(bump(f,42,44,45,48))}},mid:(d,f,P)=>{f>15&&f<21&&cans(d,P.bx,P.by2+3,1)},onHead:(d,X,f,P)=>{
f>43&&cans(d,...WEARS,0)},fx:(d,f,P)=>{f>20&&f<44&&cans(d,P.bx,P.by2+3,1-go(f,35,42))}}}),add("nod","Listening to music","His ear keeps time",{len:64,pose:f=>({ear:f%16>7&&f%16<11?
1:0,hy:Math.round(1.2*kick(f)),lean:1.2*sway(f),eye:"shut",up:f%16<7?2.4*arc(f%16/7):0,ba:8*sway(f),beye:"happy"}),bg:(d,f)=>tones(d,f,[[0,15,28,-1,0,0],[32,46,26,1,1,1]])});const YOURS="\
While you type",line2=f=>lerp2(-1,1,ramp(f%48,4,40))*(1-go(f%48,42,47))-go(f%48,42,47);add("mind",YOURS,"The bird reads along, he dozes",{len:96,pose:(f,o={})=>{if(o.gaze)return{...LIE,
hy:4,...breathe(f),eye:f<70?"half":"shut",beye:"open"};const P={...REST,...LIE,hy:7,...breathe(f)},[x,y]=spot(P,12,33);return{...LIE,hy:7,...breathe(f),free:1,bx:x+1.5*line2(f),by2:y,
ba:-14-6*line2(f),bf:1,up:f%48>41?2*arc((f%48-41)/7):0,eye:f<70?"half":"shut",beye:"open",lx:-1,ly:1}}}),add("well",YOURS,"An ear, and a hop",{len:32,once:1,pose:f=>({ear:f>3&&f<9||
f>12&&f<17?1:0,up:5*arc(ramp(f,8,15))+3*arc(ramp(f,16,21)),flap:f>8&&f<14?1:0,eye:f>6&&f<26?"shut":"calm",beye:f>6&&f<28?"happy":"open"})});const CAPS=[-10,-4,2],keysFor=(d,x,y,on=-1,space=0)=>{
part(d,l=>rect(l,x-13,y-1,32,2),GREY,{tidy:!1}),CAPS.forEach((c,i)=>{const p=i===on?1:0;part(d,l=>rect(l,x+c-2+1,y-4+p,5,3),[["#b5443a","#f0705e","#ffb3a4"],["#b9861c","#f7c344","#\
fff0ae"],["#2f8f86","#5cc9b8","#b8f2e6"]][i],{tidy:!1})}),part(d,l=>rect(l,x+7,y-4+Math.round(space),11,3),["#b9b6d6","#eceaf8",WHITE],{tidy:!1})};ITEMS.keysFor=(d,x,y)=>keysFor(d,
Math.round(x),Math.round(y));const HOPS=[0,1,0,2,1,2,0,1],BOARD=[0,55],SPACED=[40,88];add("types",YOURS,"The bird has the letters, he has the space bar",{len:96,keep:1,item:"keysFo\
r",at:BOARD,high:5,pose:f=>{const s=f%48,i=Math.min(4,Math.floor(s/7)),q=f<48?HOPS:[2,0,1,2,0],g=s<28?s%7/7:0,a=CAPS[q[i]]+1,b=CAPS[s<28?q[i+1]:q[4]]+1,wrap2=go(s,42,48),n=f<48?2:HOPS[0],
c=CAPS[n]+1,h=bump(s,31,38,41,47),at2=ease(clamp((g-.3)/.7));return{...breathe(f),free:1,bx:s<28?lerp2(a,b,at2):lerp2(CAPS[q[4]]+1,c,wrap2),by2:s<28&&g<.3?52:(g>0||s<42,51),up:s<28?
5*arc(clamp((g-.3)/.7)):5*arc(clamp((s-42)/6)),bf:s<28?b<a?1:-1:s<42?-1:c<a?1:-1,hx:-1*h,hy:4+5.4*h,ha:-6-4*h,lx:-1,ly:1,beye:s>38&&s<44?"happy":"open",eye:h>.8?"shut":"calm"}},bg:(d,f,P)=>{
const s=f%48,q=f<48?HOPS:[2,0,1,2,0],i=Math.min(4,Math.floor(s/7));keysFor(d,...BOARD,s<28&&s%7<2?q[i]:-1,bump(s,35,38,41,43)>.8?1:0)}});const fpsOf=id=>A[id].fps||16,ANIMS=Object.
keys(A),inLen=id=>(A[id]?.item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!=="gone"?PULL:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(
id)-(inHand&&A[id].item?PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y,qk,qx,qy})=>{const s=clamp(-x*2,-1,1),b=clamp(-qx*4,-1,1);P.face=lerp2(P.face,s,k),P.ha=lerp2(P.ha,-y*13*s,k),P.hx=lerp2(
P.hx,-s,k),P.hy=lerp2(P.hy,y>0?2*y:y,k),P.bf=lerp2(P.bf,b,qk),P.ba=lerp2(P.ba,-qy*26*Math.sign(b),qk),P.aside=3.5*(1-s)*k};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||
1,P={...REST};o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E=a.outro?.len||
0,end=S+I+L*n;if(f=Math.max(0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part2=a.intro,g=f-S):f<end?g=f-S-I:f<end+E?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E+1)/PULL)):
g=f-S-I-E,phase==="loop"){if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,part2.pose(g,o)),part2===a.outro&&E&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};
for(const key in REST)P[key]=lerp2(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);
for(const key in REST)P[key]=lerp2(REST[key],q[key],m);P.sit=q.sit,it=pull(a,k,P,stays(a)[phase==="in"?0:1],q)}if(phase==="loop"&&S){const[u,v]=stays(a),e=end+E-1-f,near=u>1&&f-S<u?
[f-S,u]:v>1&&e<v?[e,v]:0;if(near){const[m,w]=near,q=near[1]===u&&f-S<u?(a.intro||a).pose(u-1,o):(a.outro||a).pose((a.outro||a).len-v,o),t=go(m,0,w-1),[x,y]=drops(a),far=Math.hypot(
q.bx-x,q.by2-y);P.free=1,P.bx=lerp2(x,q.bx,t),P.by2=lerp2(y,q.by2,t)-Math.min(8,far*.3)*arc(t),P.up=0,P.flap=far>2&&t>.02&&t<.98?beat(f):0,P.bf=q.bf??1,P.ba=lerp2(0,q.ba||0,t)}}P.eye||
(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.
pose(a.once||part2!==a?Math.max(0,g-2):(g-2+L)%L,o)}:P;return P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),P._={id,g,
f,phase,it,k,part:part2,age:f-S,left:total(id,n)-1-f},P}const HANDED=["trumpet","trumpet-wait","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&
!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*104,end=7904;for(let i=0;i+
k<end;i++)d[i]&&(l[i+k]=d[i]);return grip&&still(()=>grip(l)),l};function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(
a,P,o),props=fn=>{if(size>=1)return fn(d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing=l=>still(()=>{it&&it.size!==0&&ITEMS[phase===
"out"&&a.back||a.item](l,it.x,it.y)}),him=(l,w)=>figure(l,P,{...o,f,held:now&&q.held?l2=>still(()=>q.held(l2,g,P,o)):it?.beak?thing:null,onHead:now&&q.onHead?(l2,X)=>q.onHead(l2,X,
g,P,o):null,behind:it?.under?thing:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),own2=layer();P.zoom<1?grow(own2,P.zoom,SHADE+P.dx,43+P.dy,him):him(own2),seal(own2).forEach((c,i)=>{c&&(d[i]=
c)}),it&&!it.under&&!it.beak&&it.size!==0&&grow(d,it.size??1,it.x,it.y,thing),now&&q.fx&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx+(P.sx||0),Math.max(
5,WIDE+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.post&&!o.nopost?q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{
const{id,g,phase,it,part:q}=P._,a=A[id],under=layer(),over=layer();if(phase==="loop"?(q.bg?.(under,g,P,o),q.fx?.(over,g,P,o)):it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](
over,it.x,it.y),phase==="loop"&&q.post){const p={...P},was=render(p,{...o,nopost:1});q.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over[i]=c)})}return[under,over]},draw=(id,f,o)=>render(
poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(104,80);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(
1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){
this.canvas=canvas,canvas.width=104,canvas.height=80,this.opts=opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.
t0=performance.now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick=now=>{this.raf=requestAnimationFrame(tick),this.step(now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){
if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.
opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,
new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||
f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&
(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(
this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.
from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp2(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,
l[0],n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const frame=(id,f,o={})=>{const was=o.
from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/
TAU)*TAU),P[key]=lerp2(v,P[key],e)}}if(k<1){was.P.shades&&!P.shades&&(P.shades=was.P.shades*(1-k)),was.P.birdshades&&k<.6&&(P.birdshades=1);const w=was.P.wig;w&&!P.wig&&(P.wig=(d2,X,front)=>{
const[u,v]=at(X(26),20);grow(d2,1-k,u,v,l=>w(l,X,front))})}const last=was?.P?._.id,d=render(P,k<1&&last!==id&&!(HANDED.includes(last)&&HANDED.includes(id))?{...o,coming:k}:o);return k<
1&&was.P._.left>5&&was.P._.id!==id&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop=fn=>{const l=layer();
fn(l);let x0=104,y0=80,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%104,y=i/104|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=
y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*104+x]);return{w:Math.max(0,x1-x0+1),h:Math.max(0,y1-y0+1),px,x0,y0}},picture=(w,h,fn)=>{const l=layer();fn(l);const px=[],a=16-(w>>1),b=20-
h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*104+x+a]:null);return{w,h,px}};for(const k in ITEMS){const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(
x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}const HOLDS={"cobble mug":[.5,.35],radio:[.6,.3],umbrella:[.5,1,-1],pinwheel:[.5,1,-1],marsh:[.5,1,-1],balloon:[.5,1],bottle:[1,.5],usb:[1,.5],plug:[
1,.5],paperplane:[1,.5],leaf:[1,.5],lily:[1,.7],cactus:[1,.75],plant:[1,.75],weight:[.5,.4],feather:[1,0],camera:[.7,0],level:[.7,0]},held={},holdOf=id=>held[id+MIRROR]??=(()=>{const pic=crop(
l=>ITEMS[id](l,30,50)),own2=ITEMS[id].grip,[x,y,turn=0]=HOLDS[id]||HOLDS[id.split(" ").pop()]||[.5,0];return own2?{...pic,turn:0,x:46+own2[0]-pic.x0,y:70+own2[1]-pic.y0}:{...pic,turn,
x:Math.round(x*(pic.w-1)),y:Math.round(y*(pic.h-1))}})(),hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(lerp2(fx-(p.w>>1)+p.x,x,k)),gy=Math.
round(Math.min(lerp2(fy-p.h+1+p.y,y,k),55-(p.turn&&k?0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=Math.
round(u*c+v*s)+p.x,j=Math.round(v*c-u*s)+p.y,q=i>=0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={as,turned:inFrame,REST,INK,WHITE,PAPER,layer,part,inked,ell,
rect,line,blob,poly,still,lerp:lerp2,ease,clamp,wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-
4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,
PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.
fromEntries(ANIMS.map(k=>[k,{name:A[k].name,group:A[k].group,once:!!A[k].once}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,
ANIMS,ITEMS,W:104,H:80,OX:16,OY:20,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone=fn=>{const l=layer();return still(
()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).map(k=>alone(l=>q[k](l,
g,P,o)))},seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E=I+a.len;return[S,I,E,E+(a.outro?.len||0)]},layer,paint,Mascot,kit:kit2,tailor};typeof module<"u"?module.exports=
api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const rnd=n=>Math.random()*n,arch=t=>4*t*(1-t),smooth=t=>t*t*(3-2*t),HIGH=36,SCENES={flock:async s=>{
const p=s.pet,u=s.u,on=s.ground;await s.walk(s.inside(p.x,80)),s.set("roof");const x=p.x,k=-p.dir,seats=p.wears==="plain"?[[4,26],[22,24],[13,27],[9,36],[18,35]]:[[2,26],[22,24],[7,
35],[17,34],[12,44]],tones=["sand","cocoa","slate","rose","brown"];let off=0;seats.forEach(async([a,b],i)=>{await s.wait(500+i*620);const side=i%2?1:-1,from=[side>0?s.w+40:-40,60+rnd(
on.y*.4)],to=[x+k*a*u,on.y-(b+5)*u],land=.28,gone=side*(260+rnd(200)),T=9e3-i*620;await s.actor("bird",T,t=>{const tt=off?Math.min(1,(performance.now()-off)/900):0;if(off)return{x:to[0]+
gone*tt,y:to[1]-300*smooth(tt)-30*tt,flip:side>0,fade:tt>.95?0:1,o:{fly:1}};const e=Math.min(1,t/land),q=1-(1-e)**2;return{x:lerp(from[0],to[0],q),y:lerp(from[1],to[1],q)-20*arch(e),
flip:side<0,o:{fly:e<1?1:0}}},{colour:tones[i]})}),await s.wait(5600);const n=s.play("sneeze");await s.wait(1250),off=performance.now(),s.shake(4),await n,await s.play("oops")},flood:async s=>{
const p=s.pet,u=s.u;if(s.still){await s.play("giggle");return}const sea=s.water(),top=sea.top;p.y<top+9*u&&await s.jump(s.world.surface("floor"),p.x),s.set("stare"),await s.all([sea.
rise(1500)]),s.set("float");const T=3800,crew=[0,1,2].map(i=>s.actor("swim",T,t=>({x:lerp(-60,s.w+60+52*u,t)-i*26*u,y:top-5*u+1.5*Math.sin(t*28+i),flip:!0}),{look:i}));await s.swim(
p.x+(p.x>s.w/2?-1:1)*80*u),await s.all(crew),s.set("stare"),await s.all([sea.drain(1300)])},rain:async s=>{const p=s.pet,on=s.ground;s.set("stare");let got=null;const n=14,gold=5+rnd(
6)|0;for(let i=0;i<n&&!got;i++){const x=40+rnd(s.w-80),spin=rnd(6)-3;s.actor("yuzu",i===gold?3800:2600,t=>({x,y:lerp(-20,on.y-6,t),turn:Math.round(spin*t/(Math.PI/2))*Math.PI/2,fade:Math.
min(1,(1-t)*12)}),{gold:i===gold,onclick:at=>(i===gold&&(got=at),!0)}),await s.wait(330)}for(let i=0;i<24&&!got;i++)await s.wait(150);if(!got){await s.play("chew");return}s.found(),
s.burst(got.x,got.y,["#ffc94d","#fff3c4","#ffb02e"],22,90),await s.play("party")},cruise:async s=>{const p=s.pet,u=s.u,on=s.ground,x=p.x;if(s.still||on.x0>30||on.x1<s.w-30){await s.
play("pullup");return}await s.duck(),s.show(s.w+90*u,on.y),p.dir=-1,s.set("cruise"),await s.carry(Math.max(1600,(s.w-x)*4),t=>{p.x=lerp(s.w+90*u,x,1-(1-t)**2)}),s.land(on,x),await s.
play("pullup",{item:"here"})},ripple:async s=>{const r=s.play("ripple");for(const[i,n]of[14,20,20,18,16,16,16].entries())await s.wait(n/16*1e3),s.shake(i<5?3+i:2);await r,s.say("He\
 is teething.",3e3)},wall:async s=>{s.say("Good wall.",3e3),await s.play("idle",{cycles:2}),await s.play("hearts")},space:async s=>{s.say("He was up there too.",4e3),await s.play("\
ride")}},own=PIXEL_MASCOTS.bruno,{kit,COLOURS:FURS,OX:LEFT,OY:TOP,FLOOR:GROUND,FPS:RATE,A:ANIM}=own,{lerp}=kit,SNOWY=["winter","santa"],LOOKS=own.SLOTS,middle=fn=>{const l=kit.layer();
return fn(l),l},SOLO={bird:(f,o={})=>middle(l=>kit.birdie(l,36,25,FURS[o.colour||"sand"][3],{flap:o.fly?.55+.5*Math.sin(f*Math.PI/3):0,air:!!o.fly,open:o.open,outfit:o.outfit,eye:o.
eye||(o.fly||f%60>3?"open":"shut")})),pup:(f,o={})=>middle(l=>kit.pup(l,36,27,f,{kind:o.look||0,walk:!0})),swim:(f,o={})=>middle(l=>{kit.pup(l,36,27,f,{kind:o.look||0,lie:!0});for(let i=(26+
own.OY)*own.W;i<l.length;i++)l[i]=null}),yuzu:(f,o={})=>middle(l=>o.gold?kit.part(l,q=>kit.ell(q,36,20,4.4,4.2),["#c98a1b","#ffe066","#ffffff"]):kit.ITEMS.yuzu(l,36,23))};Object.assign(
own,{about:"A capybara, and the bird that lives on him",feet:{x:38+LEFT,y:GROUND+1+TOP},body:{w:50,h:38,over:12,reach:34},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?
SOLO[id](f,o):kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,undo:!0,stands:id=>ANIM[id]?.at&&38-ANIM[id].at[0],fps:id=>ANIM[id]?.fps||RATE,gaze:{speed:2.4,patience:24},peeks:.22,
states:{idle:["idle","idle","sway","roof","stare"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","preen","yawn","scratch","chirp","butterfly","s\
talk","bath","soak","sneeze","ball","warmup","spa","hiccup","leaf"],thinking:["think","ponder","chew"],writing:["work","rush","scribe"],tool:["read","sniff","dig"],subagents:["scri\
be","sniff","work"],calling:["hey"],thanks:["proud"],compacting:["load","warmup"],waiting:["hey","wave","ask","knock"],done:["party","dance","proud"],failed:["faint","dizzy","sulk",
"oops"],asleep:["sleep","bathnap"],waking:["wake","stretch"],tap:["hearts","nuzzle","peck"],tickle:["giggle","sit"],hungry:["hungry","tummy","wilt","tempted","bowl"],full:["full"],
kick:["stretch"],growing:["grow"],hello:["wave"],coin:["coin"],meet:["nuzzle","wave","hearts","dance"],give:["give"],take:["take"],drag:["drag"],shaken:["shaken"],woozy:["woozy"],air:[
"fall"],land:["land"],music:["trumpet"],listen:["tunes"],nod:["nod"],mind:["mind"],types:["types"],well:["well"],ready:["trumpet-wait"],scared:["scared"],slip:["slip"],unmoved:["st\
are"],sing:["sing"],faint:["ko"],revive:["getup"],leap:["leap"],party:["cheer"],hero:["hero"]},glide:[40,60],moves:Object.fromEntries([["walk"],["run"],["flee",{hidden:!0}],["carry"],
["sneak",{holds:!0}],["crew",{level:2}],["float",{hidden:!0}],["sled",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),cuts:{play:"steal-wire",bites:[
24,40,56],at:[52,38],word:"PECK",tell:"chirp"},rider:{id:"bird",without:"nobird"},pranks:{tower:3,bath:3,ride:3,peck:4,nest:3},loves:["rain"],foods:[{id:"melon",name:"Slice of melo\
n",eat:"eat"},{id:"corn",name:"Corn cob",eat:"eat-corn"},{id:"grass",name:"Grass",eat:"eat-grass"},{id:"yuzu",name:"Yuzu",eat:"eat-yuzu",rarity:"common"}].map(f=>({...f,skip:!0})),
things:[{id:"tea",name:"Bowl of tea",use:"drink",quick:!0},{id:"bucket",name:"Bucket for a bath",use:"rinse",quick:!0},{id:"song",name:"Sheet of music",use:"recital",quick:!0,says:!0},
{id:"ball",name:"Ball",use:"ball",quick:!0},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"book",name:"Book",use:"story",quick:!0},{id:"lily",name:"Water lily",use:"pond",
quick:!0},{id:"basket",name:"Basket",gives:"friend"}],thing:id=>kit.crop(l=>kit.ITEMS[id](l,30,50)),costume:"iron",wear:[{id:"plain",name:"Just the bird"},{id:"yuzu",name:"Yuzu on \
top",rarity:"common"},{id:"bow",name:"Bow tie",rarity:"common"},{id:"winter",name:"Woolly hats",rarity:"common",season:"winter",auto:!1},{id:"scarf",name:"Scarf",rarity:"common",season:"\
winter",auto:!1},{id:"santa",name:"Santa hats",rarity:"uncommon",season:"christmas"},{id:"straw",name:"Straw hats",rarity:"uncommon"},{id:"towel",name:"Bath towels",rarity:"uncommo\
n"},{id:"lei",name:"Garland of flowers",rarity:"uncommon"},{id:"flowers",name:"Flower crowns",rarity:"rare"},{id:"bandana",name:"Bandana",rarity:"uncommon"},{id:"tophat",name:"Top \
hats",rarity:"common"},{id:"bell",name:"Little bell",rarity:"uncommon"},{id:"party",name:"Party hats",rarity:"common"},{id:"cowboy",name:"Cowboy hats",rarity:"rare"},{id:"crown",name:"\
Crowns",rarity:"rare"},{id:"goldbow",name:"Golden bow tie",rarity:"uncommon",season:"newyear"},{id:"rose",name:"A rose for two",rarity:"common",season:"valentine"},{id:"nest",name:"\
Bird's nest",rarity:"uncommon",season:"spring"},{id:"basket",name:"Easter basket",rarity:"rare",season:"easter"},{id:"ring",name:"Swimming ring",rarity:"rare",season:"summer"},{id:"\
leaves",name:"Cape of leaves",rarity:"rare",season:"autumn"},{id:"mummy",name:"Mummy and ghost",rarity:"epic",season:"halloween"},{id:"frog",name:"Frog suits",rarity:"epic"},{id:"i\
ron",name:"Iron suits",rarity:"legendary"},{id:"horns",name:"Little horns",rarity:"uncommon",season:"halloween"},{id:"pig",name:"Lucky pig",rarity:"epic",season:"newyear"},{id:"gif\
t",name:"A present for you",rarity:"epic",season:"valentine"},{id:"butterfly",name:"Butterfly",rarity:"legendary",season:"spring"},{id:"bunny",name:"Bunny",rarity:"epic",season:"ea\
ster"},{id:"melon",name:"Watermelon",rarity:"epic",season:"summer"},{id:"hedgehog",name:"Hedgehog",rarity:"legendary",season:"autumn"},{id:"sheep",name:"Sheep",rarity:"epic",season:"\
winter"},{id:"deer",name:"Reindeer",rarity:"legendary",season:"christmas"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[{id:"brown",name:"Brown"},{
id:"sand",name:"Sand",rarity:"common"},{id:"cocoa",name:"Cocoa",rarity:"common"},{id:"slate",name:"Slate",rarity:"uncommon"},{id:"mint",name:"Mint",rarity:"rare"},{id:"rose",name:"\
Rose",rarity:"rare"},{id:"snow",name:"Snow",rarity:"epic"}].map(c=>({swatch:FURS[c.id][0][1],...c})),hands:{items:kit.ITEMS,rect:kit.rect,at:[1,-9],hook:[4,0]},mouth:[22,19],swim:{
id:"float",deep:9},watches:{notice:["chirp"],warn:["chirp","Hey!"],ouch:["oops"],blame:["stare","Hm."],gotcha:["butterfly","Oh."],laugh:["giggle"]},crowd:{ripple:"scared",boom:"sca\
red",fine:"scared",duel:"scared",flood:"scared",wig:"laugh",cub:"laugh",space:"scared"},slots:LOOKS,dress:(outfit,colour)=>({outfit,colour}),copies:{"cobble:boulder":"steal-boulder",
"rollo:spider":"steal-spider","gus:ballet":"steal-ballet","moby:caught":"steal-caught"},secrets:[{id:"stop",name:"The bus is late",hint:"Two of them wait in the rain"},{id:"bench",
name:"A box of chocolates",hint:"You never know what you are going to get"},{id:"surf",name:"The big one",hint:"He has waited for this wave all his life"},{id:"mona",name:"What is \
he thinking",hint:"Everybody comes to Paris to see him"},{id:"balloons",name:"Adventure is up there",hint:"The bird bought a few balloons"},{id:"blocks",name:"Two lines at once",hint:"\
Somebody drops things on him, in the right order"},{id:"slab",name:"A visitor from far away",hint:"It is black, it is tall and it says nothing"},{id:"pullup",name:"Pulls up",hint:"\
He has a car now",play:SCENES.cruise},{id:"noodle",name:"One noodle, two ends",hint:"A beautiful night for a plate of spaghetti"},{id:"ripple",name:"Something is coming",hint:"Watc\
h the water in the glass",play:SCENES.ripple},{id:"trojan",name:"A present for the city",hint:"Do not look inside"},{id:"sphinx",name:"An ancient wonder",hint:"He has been lying th\
ere for a very long time"},{id:"boom",name:"Never looks back",hint:"Cool capybaras do not"},{id:"fine",name:"Everything is fine",hint:"It is a bit warm in here"},{id:"bow",name:"Ki\
ng of the pond",hint:"On the front of a very big ship"},{id:"cub",name:"Everything the light touches",hint:"One day all this will belong to the bird"},{id:"zen",name:"Enlightened",
hint:"He has let go of everything"},{id:"wig",name:"Slow motion at the beach",hint:"He is on duty today"},{id:"duel",name:"High noon",hint:"This pond is not big enough for both"},{
id:"sub",name:"Dive, dive, dive",hint:"He goes below"},{id:"yuzus",name:"The tower of yuzus",hint:"The bird has a plan and he holds still"},{id:"flock",name:"Popular",hint:"The bir\
d told its friends",play:SCENES.flock},{id:"flood",name:"High water",hint:"He does not mind at all",play:SCENES.flood},{id:"rain",name:"One in a hundred",hint:"It rains fruit. Catc\
h the golden one",play:SCENES.rain,byHand:!0},{id:"wall",name:"Made friends with the wall",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",
name:"Did not come back alone",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"flake",name:"A snowflake on his nose",hint:"He needs something warm to \
wear",wear:SNOWY},{id:"snowcap",name:"Snowed in",hint:"Dress him for a whole day in the snow",wear:SNOWY}],achievements:[{id:"baths-10",name:"Squeaky clean",how:"Run him 10 baths",
when:{count:"item:bucket",of:10}},{id:"tea-10",name:"Tea time",how:"Give him 10 bowls of tea",when:{count:"item:tea",of:10}},{id:"pups-5",name:"Room for one more",how:"Open 5 baske\
ts",when:{count:"item:basket",of:5}},{id:"sit-5",name:"End of discussion",how:"Make him sit down 5 times",when:{count:"anim:sit",of:5}},{id:"thrown",name:"Did not mind",how:"Throw \
him into a wall and into space",when:{secretsOf:["wall","space"]}},{id:"movies",name:"Star of the show",how:"See five of his famous scenes",when:{secretsOf:["boom","bow","cub","wig",
"duel"]}},{id:"furs",name:"Every coat",how:"Try on all of his colours",when:{each:["brown","sand","cocoa","slate","mint","rose","snow"].map(c=>"colour:"+c)}},{id:"hats",name:"Hats \
for two",how:"Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}}],post:["No rush. But there is a parcel for you."],sayings:["It will compile when it compiles.","Have you t\
ried sitting in warm water?","The bird says hi.","No rush.","Everyone is welcome here.","He is not asleep. He is reviewing."],little:{names:["brown","sand","slate","cocoa","rose"],
w:34,h:22,feet:{x:17,y:21},gap:26,scale:1,speed:22,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir,like}={})=>({...kit.as(like,()=>kit.picture(34,22,l=>{const up=state===
"happy"||state==="done";kit.pup(l,4,up?-Math.round(2*Math.abs(Math.sin(f/4))):0,f,{kind:i%5,walk:state==="walking"||state==="jumping",shut:up||state==="resting"&&f%48>44,open:state===
"done"&&f%16<8}),state==="working"&&kit.task(l,i,-8,0,f)})),flip:dir>0})}}),PIXEL_MASCOTS.bruno.acts=[{id:"bath",name:"Run a bath",play:"bath"},{id:"bird",name:"Let the bird sing",
play:"chirp"},{id:"yuzu",name:"Balance oranges",play:"yuzus"},{id:"stare",name:"Do nothing",play:"stare"},{id:"tower",name:"Build a tower",play:async s=>{await s.prank("tower")||await s.
play("yuzus")}}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),CHEST=[[330,160,1],[820,260,.45],[1700,500,.15]],hum=(k,at,d,f,o={})=>k.chip(at,d,f,{w:k.throat(130,CHEST),
env:k.DOWN,...o}),tweet=(k,at,notes,g=.4)=>notes.map((n,i)=>k.chip(at+i*.085,.06,[[0,k.note(n)],[.5,k.note(n+4)],[1,k.note(n)]],{duty:.5,g}));PIXEL_MASCOTS.bruno.sounds={hello:"hel\
lo",little:"pup",tone:57,sing:(k,n,d)=>hum(k,0,d,k.note(n),{w:k.throat(k.note(n),CHEST),vib:[4,.12],env:k.sung(d)}),make:{pup:k=>k.mix([0,.14].map(t=>k.chip(t,.1,[[0,520],[.4,760],
[1,560]],{w:k.throat(520,CHEST),env:k.DOWN})),{loud:.55}),hello:k=>k.mix([hum(k,0,.13,147),hum(k,.15,.34,[[0,123],[.3,131],[1,98]])]),purr:k=>k.mix([hum(k,0,.9,[[0,87],[.5,98],[1,82]],
{arp:[1,1,.5],env:k.SWELL}),tweet(k,.5,[91,93],.12)],{loud:.8}),hm:k=>k.mix(hum(k,0,.22,[[0,110],[1,123]]),{loud:.8}),yawn:k=>k.mix([hum(k,0,1,[[0,110],[.35,185],[1,78]],{env:k.SWELL}),
k.chip(1.25,.28,[[0,k.note(88)],[.4,k.note(95)],[1,k.note(83)]],{duty:.5,g:.3,env:k.SWELL})],{loud:.85}),sneeze:k=>k.mix([hum(k,0,.4,[[0,110],[1,233]],{env:[[0,.1],[1,1]]}),k.chip(
.44,.26,[[0,12e3],[1,1100]],{w:"noise",env:k.FADE,g:1.2}),hum(k,.44,.16,[[0,330],[1,98]],{g:1.2}),tweet(k,.85,[93,91,93,88],.4)]),munch:k=>k.mix([0,.11,.22].map((t,i)=>k.chip(t,.06,
1500+500*(i%2),{w:"noise",env:k.FADE})).concat(hum(k,0,.06,110)),{loud:.6}),song:k=>k.mix([tweet(k,0,[88,92,95]),tweet(k,.36,[95,92]),k.chip(.58,.24,k.note(97),{duty:.5,arp:[1,1.122],
pace:2,env:k.DOWN,g:.4})],{loud:.6,echo:[.16,.25]}),tweet:k=>k.mix(tweet(k,0,[91,93]),{loud:.55}),alarm:k=>k.mix(tweet(k,0,[98,95,98,95,98]),{loud:.6}),hiccup:k=>k.mix([hum(k,0,.07,
[[0,165],[1,440]]),k.chip(.09,.05,[[0,900],[1,1700]],{duty:.5,g:.25})],{loud:.8}),thump:k=>k.mix([k.chip(0,.26,[[0,150],[1,33]],{w:k.TRI,g:1.8,env:k.DOWN}),k.chip(0,.16,[[0,1600],[
1,300]],{w:"noise",env:k.FADE})],{loud:1}),sip:k=>k.mix(k.chip(0,.34,[[0,1800],[1,4200]],{w:"noise",arp:[1,.6],env:k.SWELL}),{loud:.45})},cues:{well:{9:"tweet"},tunes:{0:"groove"},
nod:{0:"groove"},trumpet:{0:"part"},run:{20:"tweet"},load:{2:"patter",8:"tweet",20:"patter",32:"tweet",40:"patter"},flee:{5:"alarm",17:"step",29:"tweet",41:"step"},wave:{2:"tweet"},
nuzzle:{6:"purr",26:"purr"},hearts:{4:"purr",22:"purr",38:"purr"},peck:{18:"tweet",30:"hm"},giggle:{2:"hm",9:"alarm",20:"thump",50:"tweet"},sit:{6:"thump",30:"hm"},yawn:{8:"yawn",46:"\
tweet"},sneeze:{13:"sneeze",28:"flap",44:"flap",64:"tweet"},chirp:{1:"song"},hiccup:again([12,34,56,70],"hiccup"),butterfly:{6:"tweet",22:"flap",34:"flap",70:"flap",84:"hm"},...Object.
fromEntries(["eat","eat-corn","eat-grass","eat-yuzu"].map(a=>[a,{...again([10,30,50],"munch"),78:"hm"}])),drink:{14:"sip",34:"slurp",52:"sip",76:"hm",90:"purr"},tummy:{8:"tummy"},full:{
6:"hm"},party:{4:"banana",6:"song",40:"munch"},dance:{1:"song"},proud:{4:"fanfare",28:"rustle",44:"rustle",64:"tweet"},cheer:{2:"song"},hero:{4:"fanfare",40:"tweet",60:"hm"},thanks:{
8:"tweet",22:"slide",36:"slide",48:"slide"},call:{4:"hello",26:"pup",46:"pup",66:"tweet"},hey:{4:"hello"},ask:{4:"hm"},knock:{12:"knock"},wake:{6:"tweet",20:"tweet",34:"hm",48:"twe\
et"},stretch:{16:"yawn",44:"creak",60:"hm"},oops:{4:"alarm",34:"tweet",54:"hm"},faint:{6:"alarm",20:"thump",40:"tweet",60:"hm"},scared:{1:"alarm"},ko:{3:"alarm",19:"thump",40:"twee\
t",58:"hm"},slip:{1:"alarm",32:"thump",64:"hm",100:"tweet"},drag:{2:"tweet"},shaken:{1:"alarm"},woozy:{6:"tweet",26:"tweet"},fall:{1:"alarm"},land:{1:"thump",26:"hm"},jump:{7:"hop",
23:"thump"},leap:{9:"hop"},ball:{16:"knock",28:"hop",40:"knock",52:"hop",64:"knock",76:"hop",81:"thump"},coin:{22:"tweet",44:"coin"},grow:{6:"levelup",26:"squeak",42:"hm"},preen:{4:"\
rustle",18:"rustle",32:"rustle",44:"rustle",57:"tweet"},scratch:{7:"rustle",21:"rustle",35:"rustle",47:"hm"},warmup:{3:"hm",16:"rustle",34:"tweet"},dizzy:{1:"alarm"},sulk:{24:"thum\
p",42:"hm"},carry:{8:"hm"},give:{17:"thump",37:"hm"},take:{18:"hm"},hungry:{26:"tummy",60:"twinkle",87:"hm"},wilt:{14:"thump",28:"hm",50:"hm",85:"tweet"},tempted:{12:"tummy",28:"tw\
eet",37:"hm",66:"alarm",95:"tweet"},bowl:{5:"clink",19:"hm",40:"clink"},crew:{2:"pup",24:"pup"},teach:{6:"pup",30:"pup",36:"hm",54:"pup"},bath:{9:"splash",26:"purr",40:"splash",60:"\
bubbles",88:"splash",105:"purr",121:"splash"},soak:{3:"bubbles",20:"bubbles",39:"purr",60:"bubbles",80:"bubbles"},yuzus:{20:"pop",21:"tiptoe",68:"pop",121:"tweet",127:"alarm",133:"\
splash",150:"hm"},ride:{21:"hop",35:"hm",50:"squeak",74:"hop",86:"squeak",98:"hop"},boom:{8:"showdown",32:"boom",60:"crackle",72:"crumble",100:"hm",116:"hm"},fine:{10:"fire",26:"hm",
44:"crackle",63:"sip",88:"fire",110:"crackle",122:"hm",135:"tweet"},bow:{6:"waves",12:"romance",77:"wind",116:"splash"},cub:{11:"savanna",60:"song",114:"hm"},zen:{8:"gong",12:"dojo",
66:"purr",103:"bell"},wig:{33:"romance",84:"wind",101:"hm"},duel:{5:"showdown",36:"wind",44:"creak",60:"tick",100:"tick",116:"pop",121:"thump",158:"tweet"},sub:{22:"alarm",29:"spla\
sh",48:"bubbles",49:"spy",80:"bell",110:"bell",136:"splash"},flake:{12:"twinkle",51:"sneeze"},snowcap:{24:"snow",47:"snow",71:"hm",88:"snow",106:"tweet",116:"snow",130:"hm"},sled:{
4:"ice",28:"song"},off:{6:"yawn",25:"thump"},getup:{8:"hm",27:"tweet"},spa:{7:"bubbles",28:"bossa",31:"purr",80:"bubbles",117:"tweet"},leaf:{5:"drip",22:"rustle",50:"drip",80:"drip",
105:"tweet"},stop:{9:"drip",14:"bossa",40:"drip",70:"drip",89:"engine",98:"creak",153:"hm"},bench:{16:"rustle",20:"romance",40:"munch",58:"munch",90:"munch",106:"rustle",120:"hm",160:"\
wind"},surf:{5:"waves",30:"surfrock",60:"splash",84:"waves",112:"alarm",133:"splash"},mona:{14:"accordion",60:"hm",100:"tweet",147:"tweet"},balloons:{20:"squeak",38:"romance",67:"s\
ong",103:"wind",134:"pop",146:"thump"},blocks:{10:"arcade",34:"thump",62:"thump",90:"thump",104:"levelup",106:"arcade"},slab:{16:"space",90:"hm",112:"thump",130:"tweet",138:"thump"},
cruise:{1:"lofi",2:"engine",24:"horn",30:"horn"},pullup:{8:"montage",48:"hm",60:"creak",72:"creak",84:"hm",96:"tweet",120:"hm",130:"fanfare"},noodle:{18:"accordion",60:"slurp",100:"\
slurp",143:"hm",149:"tweet"},ripple:{16:"thump",36:"thump",56:"thump",57:"drip",58:"tiptoe",74:"alarm",88:"thump",130:"hm"},trojan:{14:"creak",56:"creak",57:"march",72:"knock",100:"\
tweet",159:"song"},sphinx:{10:"wind",12:"desert",94:"desert",148:"crumble",157:"hm"},"steal-wire":{5:"whoosh",24:"knock",40:"knock",56:"knock",66:"tweet"},"steal-boulder":{4:"yawn",
40:"crumble",62:"thump",80:"snore",108:"snore",136:"thump",145:"hm"},"steal-spider":{20:"temple",25:"whoosh",60:"creak",84:"squeak",110:"alarm",124:"thump"},"steal-ballet":{6:"musi\
cbox",112:"thump",120:"tweet"},"steal-caught":{30:"drip",61:"alarm",73:"splash",84:"island",110:"hm",122:"song"},story:{30:"page",50:"page",70:"hm"},recital:{18:"song",66:"song"},rinse:{
11:"drip",24:"bubbles",34:"drip",44:"bubbles",54:"splash",88:"rustle",100:"tweet",114:"tweet"},pond:{14:"tweet",28:"hop",42:"splash",59:"bubbles",76:"hm",94:"hop",110:"splash"}},ends:{
tunes:{first:{3:"tweet",17:"rustle",24:"tweet",44:"thump"},last:{8:"tweet",32:"rustle"}},work:{first:{59:"tick"},last:{13:"thump"}},rush:{first:{59:"tick"},last:{13:"thump"}},scribe:{
first:{46:"rustle",66:"tweet"},last:{22:"rustle"}},read:{first:{52:"page"}},party:{first:{9:"rustle"}}},soft:{types:{0:"key",7:"key",14:"key",21:"key",38:"thump",48:"key",55:"key",
62:"key",69:"key",86:"thump"},idle:{11:"hm"},sway:{11:"tweet",30:"step",45:"step",59:"tweet",80:"tweet"},stare:{26:"hm",50:"tweet",70:"hm"},stalk:{11:"munch",26:"munch",50:"munch",
66:"munch",80:"munch"},think:{11:"hm"},ponder:{26:"hm"},chew:{11:"munch",24:"munch",48:"munch",66:"munch",80:"munch"},work:{0:"keys",6:"keys",12:"keys",18:"keys",24:"keys",30:"keys",
36:"keys",42:"keys",48:"keys",54:"keys",60:"keys",84:"thump",92:"tweet"},rush:{4:"keys",20:"keys",37:"keys",47:"keys"},scribe:{3:"scribble",24:"scribble",46:"scribble",78:"tweet"},
read:{1:"page",29:"page",50:"tweet",62:"purr"},sniff:{6:"sip",24:"sip",45:"sip"},dig:{11:"rustle",30:"rustle",50:"rustle",70:"rustle",83:"tweet"},sleep:{11:"snore",35:"purr",59:"sn\
ore",83:"purr"},bathnap:{23:"snore",50:"bubbles",72:"snore"},sneak:{11:"step",31:"step"},swim:{2:"splash",26:"splash"},float:{1:"bubbles"},roof:{11:"tweet",34:"hm",52:"tweet",70:"t\
weet"},peek:{15:"tweet"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.bruno;export{stdin_default as default};
