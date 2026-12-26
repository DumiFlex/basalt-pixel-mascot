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
.","yy.yy"],POST),satchel=(d,x,y,w,h,tilt=0)=>{const a=w/2,box2=(u,v,p,q)=>[[x+u,y+v],[x+p,y+v],[x+p+tilt,y+q],[x+u+tilt,y+q]];part(d,l=>poly(l,[[x-a+2.6,y-2.4],[x+a-3,y-3.6],[x+a-
2,y+2],[x-a+3,y+2]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,box2(-a,0,a,h)),[POST.q,POST.r,"#ff8a86"],{tidy:!1}),line(d,x-a+1+tilt*.5,y+h*.55,x+a-1+tilt*.5,y+h*.55,POST.
q),badge(d,x+tilt*.5,y+h*.5,w>13)},shadow=(d,cx,w,k=1)=>{for(let i=0;i<2;i++)for(let x=Math.round(cx-w);x<=cx+w;x++){const j=Math.round(56+i+20)*104+x+16;x+16>=0&&x+16<104&&!d[j]&&
Math.abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.sin(TAU*(f*n/48+o)),DEG=Math.PI/180,lerp2=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.
max(a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,
a,b)*(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp2(
k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.
slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=
1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(x)+16,cy=Math.round(y)+20,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-104]||!l[i+104];let edge2=0,ink=0,n=0;
for(let i=104;i<8216;i++)t[i]&&side(t,i)&&(edge2++,t[i]===INK&&ink++);for(let v=0;v<80;v++)for(let u=0;u<104;u++){const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&
q>=0&&p<104&&q<80&&t[q*104+p];c&&(s[v*104+u]=c,n++)}if(ink>edge2*.6){if(n<14)return;const o=s.slice();for(let i=104;i<8216;i++)!s[i]&&[i-1,i+1,i-104,i+104].some(j=>s[j]&&s[j]!==INK)&&
(o[i]=INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(8320);for(let s=0;s<t.length;s++)if(t[s]&&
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
return[x,y];const lo=38-ROOM[0]+2,hi=38+ROOM[1]-w-2;return[Math.max(lo,Math.min(x,Math.max(lo,hi))),Math.max(y,55-ROOM[2]+2)]},bubble=(d,x0,y0,w,h,draw3,k=1,tail=1)=>{const[x,y]=onPage(
x0,y0,w,h+2);return grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>
0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw3?.(x,y,d2)}))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","\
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
"#8fd6ff":"#5b9bec")},book=(d,x,y,k,f)=>planted(x,y,(x2,y2)=>{const C=["#5a3fa8","#8b62e0","#b496f5"],LINES="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones,opt,b=0)=>{const m=Math.
round(Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones,{tidy:!1,
...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=n;j++)on(1,10,j,PAPER);for(let j=n-1;j>1;j-=
2)on(3,8,j,LINES)};if(k<.04){part(d,l=>rect(l,x2,y2-5+1,12,5),C,{tidy:!1}),rect(d,x2-1,y2-5+1,1,5,INK),rect(d,x2+Math.round(12*.35),y2-2,Math.round(12*.4),1,GOLD[1]);return}if(page(
leaf(12,0,6,C),5),k>=1)page(leaf(-12,0,6,C),5);else{const u=Math.cos(a)*12,v=Math.round(Math.sin(a)*12*.66),on=leaf(u,v,5,C);u<-2?page(on,4):u>3&&on(Math.round(u*.35),Math.round(u*
.75),2,GOLD[1])}rect(d,x2,y2-5,1,6,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*10,on=leaf(u,Math.round(Math.sin(t)*12*.5),3,["#d9cfae",PAPER,WHITE],{ink:"\
#8f8bb8"},3);Math.abs(u)>5&&on(3,7,1,LINES)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-s(2,0)],
[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left)=>{
if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=104,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%104),b=Math.max(b,i%104));const lim=v=>Math.
round(lerp2(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%104,v=i/104|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},ID="gus",NAME="Gus",SHADE=38,WIDE=15,PULL=30,
SLOTS={head:["santa","tophat","straw","sailor","party","crown","glitter","rain","shell","cap","flatcap"],neck:["bow","tie","winter","bell","post","vampire"],full:["bat","bee","peac\
ock","berry","daisy","hen","flamingo","fox","ghost","penguin","tree","postie"]},OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o.outfit||"plain").split("+"),
NAVY=["#1c2036","#2d3557","#4d5a8c"],COLOURS={white:[["#b7c0dc","#f3f6fd","#ffffff"],["#a3aed0","#dfe5f3","#ffffff"],"#8e9ac2",["#d2601f","#f78f35","#ffb766"]],grey:[["#7d7a7c","#a\
aa6a3","#cfcbc4"],["#5f5b60","#8b8583","#b5afa8"],"#4c484f",["#c25a4a","#f08a6a","#ffb9a0"]],brown:[["#7a5a3d","#ab8259","#d3ab7d"],["#5b412d","#87633f","#b08a5e"],"#4a3323",["#3a3\
742","#5d5967","#8a8494"]],night:[["#23253a","#3a3e5c","#62688f"],["#1a1b2c","#2c2f49","#4d5277"],"#6f76a6",["#b52a3a","#e8505b","#ff9a94"],"#ffe08a"],gold:[["#c98a1b","#ffc94d","#\
ffeeb0"],["#b57614","#f2b436","#ffe08a"],"#9a5f10",["#d2601f","#f78f35","#ffb766"]],lilac:[["#9a86cf","#cfc0f2","#f0e9ff"],["#8571bd","#b8a6e6","#ded2fa"],"#6f5aa8",["#d2601f","#f7\
8f35","#ffb766"]],blossom:[["#e39ab8","#ffd3e2","#fff2f7"],["#cf82a4","#ffb9d1","#ffe0ec"],"#c06a90",["#d2601f","#f78f35","#ffb766"]]},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,by:0,lean:0,
sq:0,hx:0,hy:0,ha:0,face:1,beak:0,lx:0,ly:0,wing:0,far:0,tail:0,tuck:0,l1x:0,l1y:0,l2x:0,l2y:0,toe:0},polar=(p,[cx,cy])=>{const a=Math.atan2(p[1]-cy,p[0]-cx);return[a>2.2?a-TAU:a,Math.
hypot(p[0]-cx,p[1]-cy)]},SHOULDER=[35,44],FOLD=[[31.4,43],[36.5,41.4],[49.6,40.6],[49,42.6],[47.6,44.4],[45,45.7],[42,46.6],[38.5,46.8],[35,46.4],[32,45]],UP=[[32,42],[32,34],[35,25],
[38,29],[41,26],[42,31],[45,30],[44,36],[45,40],[40,45.6]],wingAt=w=>FOLD.map((p,i)=>{const[a,r]=polar(p,SHOULDER),[b,s]=polar(UP[i],SHOULDER),k=a+(b-a)*w,q=lerp2(r,s,clamp(w));return[
SHOULDER[0]+Math.cos(k)*q,SHOULDER[1]+Math.sin(k)*q]}),OPEN=[[-2.4,-2.4],[4,-4],[10,-3.6],[14.6,-1.4],[12.6,1],[11.4,.8],[11,3],[8.6,2.6],[7.6,4.4],[2,4.4],[-2.4,2.4]],raised=(w,x=36.5,y=43.4,z=1)=>{
const a=lerp2(4,-74,w)*DEG,c=Math.cos(a),n=Math.sin(a);return OPEN.map(([u,v])=>[x+(u*c-v*n)*z,y+(u*n+v*c)*z])},neck=P=>{const[bx,by]=hips(P,28,44.6);return[[bx,by],[21+P.hx*.4+(bx-
28),40+P.by*.8+Math.max(0,P.hy-9)*.35],[28+P.hx*.8,34+P.hy*.8],[24.5+P.hx,28+P.hy]]},along=(p,t)=>{const v=1-t;return[0,1].map(k=>v**3*p[0][k]+3*v*v*t*p[1][k]+3*v*t*t*p[2][k]+t**3*
p[3][k])},hips=(P,x,y)=>{const c=Math.cos(P.lean*DEG),s=Math.sin(P.lean*DEG),u=x-39,v=y-47;return[39+u*c-v*s,47+u*s+v*c+P.by]},tip=P=>{const a=P.ha*DEG,x=-9.5*P.face,y=2.4,c=Math.cos(
a),s=Math.sin(a),u=24+P.hx+x*c-y*s,v=27+P.hy+x*s+y*c,r=P.rot,p=u-38,q=v-43;return[38+p*Math.cos(r)-q*Math.sin(r)+P.dx,43+p*Math.sin(r)+q*Math.cos(r)+P.dy]},HATS={santa:[["......hhr\
rr....","....hhrrrrrrr..","...hrrrrrrrrrr.","..hrrrrrrrsrrr.",".hrrrrrrrs.srr.",".rrrrrrrrs.www.",".rrrrrrrs.wwwww","wwwwwwwwwwwwwwv","wwwwwwwwwwwwvv.","vwwwwwwwwwv...."],5,{h:REDS[2],
r:REDS[1],s:REDS[0],w:WHITE,v:FUR[0]}],tophat:[["..hkkkkkkkkq..","..hkkkkkkkkq..","..hkkkkkkkkq..","...hkkkkkkkq..","...hkkkkkkkq..","...hkkkkkkkq..","...rrrrrrrss..","...rrrrrrrss\
..","kk.hkkkkkkkqkk",".hhkkkkkkkkkk."],6,{k:"#34324f",h:"#6b688f",q:"#211f33",r:REDS[1],s:REDS[0]}],straw:[["......lssss.....",".....lssssss.p..","....lssdssssppp.","....lsssssdpph\
pp","....rrrrrrrrppp.","....rrrrrrrrgpg.",".llssssssssssgs.","lssdsssdsssdssss","ddssssssssssssdd","..dddddddddddd.."],7,{l:"#ffeaa8",s:"#f0c869",d:"#c08f3a",r:"#3f7fd0",p:"#e8434f",
h:"#2b2230",g:"#4fae58"}],sailor:[["....wwwwwwww........","..wwwwwwwwwwww......",".wwwwwwwwwwwwwv.....",".vwwwwwwwwwwwvv..rr.","..vvwwwwwwwwvv.rrrrr","..bbbybbbbbbbbrrrr..","..bbyy\
ybbbbbbbrr....","..bbbybbbbbbb.rrrrr.",".bbbbbbbbbbbbb..rrrr"],6,{w:WHITE,v:"#c3cce6",b:"#2f4a9c",y:GOLD[1],r:REDS[1]}],party:[["......y......","....yyyyy....",".....yyy.....","...\
.yy.yy....",".....hpp.....","....hppbb....","....pwwpp....","...hwwppwb...","...wwppwwp...","..hppwwwppb..","..ppwwpppwb..",".hpwwpppwwpb.","yyyyyyyyyyyyo","y.yy.yy.yy.yo"],5,{w:WHITE,
p:"#e85fa0",h:"#ffb0d4",b:"#a83a72",y:GOLD[1],o:GOLD[0]}],crown:[["......y......",".....yhy.....","y....ryr....y","yy..rryrr..yy","yyyrrryrrryyy","hyyyrryrryyyo","hyyyyyyyyyyyo","h\
ybyyyryyybyo","hyyyyyyyyyyoo","wwwwwwwwwwwwv","wkwwkwwkwwkwv"],5,{y:GOLD[1],h:GOLD[2],o:GOLD[0],r:"#d63a4c",b:"#4aa3e8",w:WHITE,v:"#c3cce6",k:"#2b2740"}]};HATS.bee=[["oo....oo","ok\
....ko",".k....k.","..k..k..",".kkkkkk.","kkkkkkkk"],3,{o:GOLD[1],k:"#2b2740"}],Object.assign(HATS,{glitter:[["..hpapppp..","..hppppbp..","..hbppapp..","..happppb..","..hppbppp..",
"..yyywyyy..","hhppppppppd"],5,{p:"#8a45c9",h:"#b983f0",d:"#5f2c94",y:GOLD[1],w:WHITE,a:WHITE,b:"#ff8fd0"}],rain:[["....hyyy.....","...hyyyyy....","..hyyyyyyy...","..yyyyyyyyd..","\
.dddddddddd..","hyyyyyyyyyyy.","........yyyyy"],5,{y:"#ffcf33",h:"#fff0a0",d:"#d08a1c"}],postie:[["..hhhhhhh..",".hbbybbbbs.","hbyyyyybbbs",".bbyyybbbs.",".bbybybbbs.",".rrrrrrrqq.",
"kkkkkk....."],5,POST],shell:[["......ww......","....hwwwww....","...hwwpwwwv...","..hwwwwwwwwv..","..ppwppwppww..",".hwppwppwppwv.",".hwwwwwwwwwwv.",".wwyywwyywwyv.","hwwwwwwwwwww\
wv","hwwwwwwwwwwwwv","ww.wwww.wwww.v","w...ww...ww..."],5,{w:"#8fdcd6",h:"#d8fbf5",v:"#5fb0b4",p:"#ff8fab",y:"#fff0a0"}],cap:[[".....w......","...hbbbb....","..hbbbbbb...",".oooyoo\
oybb.",".oyookoyoobb",".bookbbookbbb",".bbbbbbbbbbdddd","...........dddd"],5,{b:"#2f7fd0",h:"#7fc0ff",d:"#1f4f94",k:"#1f4f94",w:WHITE,o:"#ff7a3c",y:"#ffd98a"}],flatcap:[["....httht\
t...","..htmttmttt..",".ttmttmttmtt.","ttttttttttttt","bbbbbttttttt."],5,{t:"#a9764a",h:"#d2a272",m:"#7a4e30",b:"#5b3a29"}]}),Object.assign(HATS,{peacock:[["b..b..b","g..g..g",".g.\
g.g.","..ggg..",".yyyyy."],3,{b:"#ffd34d",g:"#1ea394",y:"#e8ab3a"}],berry:[["...g...","..gg...",".gGggd.","gGggggd","g.gd.gd"],3,{g:"#4fae58",G:"#9fdc86",d:"#2f7a44"}],hen:[["..r..\
r...",".rhr.rr.r",".rrrrrrrr",".drrrrrr."],4,{r:"#e23b4e",h:"#ff8a8a",d:"#a81b36"}],flamingo:[[".....p.p..","....ppppp.",".....pyp..","...gppppp.","..gg.p.p.."],3,{p:"#fff3f6",y:"#\
ffc531",g:"#4fae58"}],tree:[["....y....","...yhy...","yyyhyyyyy",".yyyyydd.","..yyydd..","..yd.yd..",".gg...gg."],4,{y:"#ffd34d",h:"#fff4c4",d:"#d99526",g:"#2f8a4c"}],fox:[[".k....\
.k..",".kk...kk..",".oik..oik.",".ooio.oiio",".ooooooooo"],4,{k:"#2b2230",o:"#ee7a2e",i:"#ffd9b8"}]});const SEQUIN=[{a:WHITE,b:"#ff8fd0"},{a:"#8a45c9",b:"#ffe08a"},{a:"#ff8fd0",b:WHITE},
{a:"#ffe08a",b:"#8a45c9"}],hatArt=(d,id,x,y,flip2)=>{const[rows,c,pal,low=0]=HATS[id],w=rows[0].length;inked(d,flip2?x-(w-1-c):x-c,y+1-rows.length+low,rows,pal,flip2)},LENT={},tailor={
bite:["eat","bread"],head:(id,p)=>{p?HATS[id]=[p.rows,p.x,p.pal,p.h-1-p.y]:delete HATS[id]},neck:(id,p)=>{p?LENT[id]=p:delete LENT[id]},colour:(id,c,eye2)=>{c?COLOURS[id]=[c,[mix(c[0],
INK,.12),mix(c[1],c[0],.45),mix(c[2],c[1],.5)],mix(c[0],INK,.35),COLOURS.white[3],eye2]:delete COLOURS[id]}},hung=(d,x,y,p,flip2)=>{const[u,v]=at(x,y);still(()=>inked(d,Math.round(
u)-(flip2?p.w-1-p.x:p.x),Math.round(v)-p.y,p.rows,p.pal,flip2))},fold=P=>clamp((Math.sin(P.rot)-.34)/.5),SUITS={peacock:{c:[["#143f7a","#1f6fc4","#6fb8f5"],["#0f6a68","#1ea394","#7\
fe0c4"],"#0b4a4c",["#a8701a","#e8ab3a","#ffe08a"]],on(d,P,dye){const f=P.face;dye(t=>inFrame(P.hx,P.hy,P.ha*DEG,24,27,()=>ell(t,Math.abs(f)<.45?24:24-2*f,26.8,Math.abs(f)<.45?5:3.6,
2.4)),[0,["#c9d2ea",WHITE,WHITE]])},back(d,P,o){const s=1-.12*clamp(P.by/8),t=P.tail*.03,F=[-158,-132,-107,-82,-57,-32,-8].map(a=>lerp2(a,-104+(a+83)*.6,fold(P)));for(const i of[0,
6,1,5,2,4,3]){const a=F[i]*DEG+t+.02*wave(o.f||0,1,i/7),n=(i%6?21:18)*s,c=Math.cos(a),z=Math.sin(a),at2=r=>[48+c*r,40+z*r],[x,y]=at2(n);part(d,l=>{poly(l,[[48-z*1.6,40+c*1.6],[x-z*
4,y+c*4],[x+z*4,y-c*4],[48+z*1.6,40-c*1.6]]),ell(l,x,y,4.4,4.4)},["#0f6a68","#1ea394","#7fe0c4"],{n:1}),line(d,...at2(8),...at2(n-4),"#0f6a68"),ell(d,x,y,2.6,2.6,"#ffd34d");const on=(Math.
floor((o.f||0)/8)+i*3)%6===0;still(()=>0),ell(d,x,y,1.5,1.5,on?WHITE:"#2a3f9e")}}},berry:{trunk:1,c:[null,["#a81b36","#e23b4e","#ff8a8a"],"#ffe08a",null],on(d,P,dye,body){dye(t=>body(
()=>{poly(t,[[27,36],[60,28],[62,56],[27,56],[25,46]],1),poly(t,[[46,28],[50,34],[47,38],[50,43],[47,47],[49,56],[64,56],[64,28]],2)}),[0,["#a81b36","#e23b4e","#ff8a8a"],["#3a1c16",
"#5f3222","#97583a"]]),body(()=>{for(const[x,y]of[[33,48],[38,48],[43,48]])put(d,x,y,"#ffe08a");for(const[a,b,c,e]of[[50,37,52,41],[53,36,54,39]])line(d,a,b,c,e,"#ffc2d4");part(d,l=>{
for(const p of[[[27,37],[38,37.4],[31,41.6]],[[29,39.6],[38,42.6],[29,44.6]],[[27,43],[35,48],[26,48.4]],[[24,38],[30,37.4],[31,45],[27,49],[21,46],[21,41]]])poly(l,p)},GREEN,{tidy:!1}),
line(d,29,39,34,38.6,GREEN[0]),line(d,29,42,34,42.6,GREEN[0]),line(d,28,45,32,47,GREEN[0])})},wing(d){for(const[x,y]of[[35,43],[39,42],[43,42],[46,42],[37,45],[41,45]])put(d,x,y,"#\
ffe08a")}},daisy:{c:[["#2f7a44","#4fae58","#9fdc86"],["#2a6d3c","#46a050","#8fd07a"],"#235a34",null],behind(d,P){inFrame(P.hx,P.hy,P.ha*DEG,24,27,()=>{for(let i=0;i<9;i++){const a=(i*
40+20)*DEG,[u,v]=at(24.4+Math.cos(a)*7,26.6+Math.sin(a)*7);still(()=>part(d,l=>ell(l,u,P.rot||P.dy?v:Math.min(v,52),3.4,3.4),["#b9c3e2","#ffffff","#ffffff"],{tidy:!1}))}})},on(d,P,dye){
dye(t=>ell(t,24.4+P.hx,27+P.hy,5.4,4.9,1),[0,["#d9902a","#ffd04a","#fff0a0"]])}},hen:{c:[["#7a3f22","#b0673a","#dd9a62"],["#66321c","#96522d","#c98350"],"#4d2414",["#c98a1b","#ffc5\
31","#fff0a0"]],back(d,P){const t=P.tail,k=fold(P);for(const[a,b,c]of[[60,24,0],[63,29,1],[63,35,0]].map(([a2,b2,c2])=>[a2-7*k,b2-2*k,c2]))part(d,l=>blob(l,[[50,42],[50,36],[a-4,b+
t-1],[a,b+t],[a+1,b+4+t],[56,42]]),c?["#1b3f3a","#2f6b5c","#6fb39a"]:["#17302e","#245348","#5a9a84"])},on(d,P,dye,body){body(()=>{for(const[x,y]of[[30,47],[34,48],[40,48],[46,47],[
50,43],[28,43]])put(d,x,y,"#e8b98a"),put(d,x+1,y,"#e8b98a")})},chin(d,X,side){part(d,l=>{ell(l,side?X(19.6):24,side?31.6:33,1.4,2)},REDS,{tidy:!1})},ride(d,P,o){if(P.rider)return;const h=Math.
floor((o.f||0)/12)%4===1?1:0;inked(d,44,31-Math.round(2*go(P.wing,.16,.4))-h,["..yyy..",".yykyy.","ooyyyyy",".yyyyyd",".dyyyd."],{y:"#ffd95e",k:INK,o:"#f0703a",d:"#e0a02c"})}},flamingo:{
c:[["#d2557f","#ff8fb0","#ffd0dc"],["#c23f6d","#f2719b","#ffb3c8"],"#8f2a52",["#c2456c","#f27a98","#ffc2cf"]],tip:"#2b2740",back(d,P){part(d,l=>blob(l,[[49,37],[56,31+P.tail],[60,32.6+
P.tail],[59,38+P.tail],[54,43]]),["#c23f6d","#f2719b","#ffb3c8"]);for(const[x,y]of[[53,36],[55,34]])line(d,x,y+P.tail,x+3,y-1+P.tail,"#c23f6d")}},fox:{c:[["#b8481c","#ee7a2e","#ffb\
06a"],["#a03c18","#d9651f","#ff9c54"],"#7a2c12",["#2b2230","#4a3b4c","#7d6a7c"]],back(d,P){const t=P.tail*1.5;inFrame(0,0,-62*DEG*fold(P),50,41,()=>{part(d,l=>blob(l,[[48,42],[54,37],
[60,28+t],[66,19+t],[71,16+t],[73,23+t],[71,32+t],[65,40+t*.6],[56,45]]),["#b8481c","#ee7a2e","#ffb06a"],{n:2}),part(d,l=>blob(l,[[65,21+t],[71,15.6+t],[73,22+t],[72,27+t],[69,24.6+
t],[67,27+t]]),FUR,{tidy:!1})})},on(d,P,dye,body){const[a,b]=neck(P),h=[24+P.hx,27+P.hy];dye(t=>{curve(t,neck(P).map(([x,y])=>[x-2.6*Math.sign(P.face||1),y+1]),5,4,1),ell(t,h[0]-2*
P.face,h[1]+3,4,2.6,1),body(()=>poly(t,[[22,45],[30,47],[42,48],[42,53],[22,53]],1))},[0,["#cfc3d0","#fff6ec","#ffffff"]])}},penguin:{c:[["#1b2032","#343c58","#66709a"],["#161a29",
"#2b3249","#565f86"],"#0f1220",["#c4561c","#ff8b2b","#ffb46b"]],on(d,P,dye,body){const g=P.face;dye(t=>{curve(t,neck(P).map(([x,y])=>[x-2.4*Math.sign(g||1),y+1]),7,4.6,1),ell(t,24+
P.hx-1.6*g,27+P.hy,4.4,3.8,1),body(()=>blob(t,[[22,43],[30,45],[42,46.6],[49,47],[40,52],[22,52]],1))},[0,["#c3cbe4","#f6f8ff","#ffffff"]])},chin(d,X,side){if(!side){for(const[a,b,
c,e]of[[19.4,24,21,21.4],[21,21.4,27,21.4],[27,21.4,28.6,24]])line(d,a,b,c,e,"#e23b4e",2);for(const x of[18.6,29.4])part(d,l=>ell(l,x,26.4,1.8,2.5),REDS,{tidy:!1});return}for(const[
a,b,c,e]of[[20.6,22,23,20.4],[23,20.4,26,21],[26,21,28.4,24]])line(d,X(a),b,X(c),e,"#e23b4e",2);part(d,l=>ell(l,X(28.6),26.8,2,2.6),REDS,{tidy:!1})}},tree:{c:[["#1c5a38","#2f8a4c",
"#74c878"],["#1c5a38","#2f8a4c","#74c878"],"#1c5a38",null],sheet:1,marks(d,P,body,o){const f=o.f||0,on=i=>(Math.floor(f/8)+i)%3===0,low=v=>P.rot||P.dy?v:Math.min(v,52-P.by);body(()=>{
for(const[y,n]of[[41,0],[46,1]])for(let i=0;i<7;i++){const x=27+i*4.8-n*2;line(d,x,low(y),x+2.4,low(y+2),"#1c5a38"),line(d,x+2.4,low(y+2),x+4.8,low(y),"#1c5a38"),line(d,x,low(y)-1,
x+2,low(y+1),"#74c878")}for(const[a,b,c,e]of[[26,47,34,44],[34,44,43,41],[43,41,54,36]])line(d,a,low(b),c,low(e),GOLD[1]);for(const[i,[x,y]]of[[31,49],[38,39.6],[40,48],[48,44],[55,
41],[56,48],[28,42]].entries()){const c=["#f0505e","#ffd34d","#5fb8e8","#ff9ad0"][i%4];rect(d,x,low(y),2,2,on(i)?WHITE:c),put(d,x,low(y)+2,"#1c5a38")}});for(const[i,t]of[.3,.5,.7].
entries()){const[x,y]=along(neck(P),t);line(d,x-5,y+1,x+4,y-1,GOLD[1]),rect(d,x-2+i*2,y+2,2,2,on(i+1)?WHITE:["#5fb8e8","#f0505e","#ffd34d"][i])}}},ghost:{holes:1,c:[["#9fb0dc","#e9\
effd","#ffffff"],["#9fb0dc","#e9effd","#ffffff"],"#b9c6e8",null,"#ffffff"],sheet:1}},headOn=(P,wide2)=>{const l=layer();return curve(l,neck(P),wide2?15:10,wide2?11:6.6),wide2?ell(l,
24.6+P.hx,26.6+P.hy,6.6,6.2,2):ell(l,24+P.hx,27+P.hy,4.7,4.3,2),l},uncover=(d,was,top)=>{const now=d.slice();for(let i=104;i<d.length;i++)now[i]!==was[i]&&(top[i]>1?d[i]=was[i]:(top[i-
1]>1||top[i+1]>1||top[i-104]>1||top[i+104]>1)&&(d[i]=INK))};function figure(d,P,o={}){P.dx=Math.round(P.dx),P.dy=Math.round(P.dy),P.hx=Math.round(P.hx),P.hy=Math.round(P.hy),P.by=Math.
round(P.by);const f=o.f||0,on=wears(o),own2=COLOURS[o.colour]||COLOURS.white,suit=SUITS[on.find(k=>SUITS[k])],[BODY,WING,LINE2,ORANGE]=[0,1,2,3].map(i=>suit?.c[i]||own2[i]),wet=on.
includes("rain"),low=v=>P.rot||P.dy>0?v:Math.min(v,55-P.dy),hem=P.rot||P.dy?4*fold(P):Math.max(0,P.by-1.4);suit?.sheet&&P.face<.2&&P.hx>2.5&&P.hy>2&&(P.hy=Math.round(P.hy-Math.min(
7,P.hx*.55))),inFrame(P.dx,P.dy,P.rot,38,43,()=>{for(const[x,u,v]of[[41,P.l1x,P.l1y],[33,P.l2x,P.l2y]]){const[hx,hy]=hips(P,x+1,47),X=x+u,Y=54+Math.round(v);if(hy>52&&v>-2){part(d,
l=>rect(l,X-4,Y,7,2),wet?RUBBER:ORANGE);continue}if(wet){boot(d,hx,hy,X,Y,P.toe*(v<-.5?1:0),ORANGE);continue}part(d,l=>{line(l,hx-.6,hy,X,Y-1,1,2);const t=P.toe*(v<-.5?1:0);blob(l,
[[X-4.4,Y+.4+t],[X+.6,Y-1],[X+2.6,Y],[X+2.6,Y+1.9],[X-5,Y+1.9+t]])},ORANGE)}const body=fn=>inFrame(0,P.by,P.lean*DEG,39,47,fn),w=P.wing,far=P.far||w;far>.15&&body(()=>part(d,l=>blob(
l,raised(far,40,41.4,.84)),[WING[0],mix(WING[0],WING[1],.55),WING[1]])),suit?.back&&body(()=>suit.back(d,P,o)),suit?.behind?.(d,P),o.behind?.(d),on.includes("vampire")&&collar(d,P);
const bee=on.includes("bee");bee&&body(()=>part(d,l=>poly(l,[[53,34+P.tail],[60,35.4+P.tail],[53,39+P.tail]]),[INK],{tidy:!1}));const shape=part(d,l=>{body(()=>blob(l,[[23,42+P.sq],
[30,40.6+P.sq],[38,38.4+P.sq],[46,37.8+P.sq],[55+(P.tail?-1:0),34+P.tail],[54,41.6],[48,47.6],[38,50],[28,49.4],[22.6,46]])),curve(l,neck(P),10,6.6),ell(l,24+P.hx,27+P.hy,4.7,4.3),
suit?.sheet&&sheet(l,P,body,low)},BODY,{n:2}),lies=P.face<.2&&P.hx>2.5&&P.hy>2,top=lies?headOn(P,suit?.sheet):null,naked=suit?.trunk&&top?d.slice():null;if(suit?.on?.(d,P,(fn,ramps)=>{
const t=layer();fn(t),shape.forEach((c,i)=>{if(c&&t[i]&&!(suit.trunk&&top?.[i])){const n=BODY.indexOf(d[i]);n>=0&&(d[i]=ramps[t[i]][n])}})},body),naked&&uncover(d,naked,top),bee){const t=layer();
body(()=>{poly(t,[[25,37],[60,28],[60,56],[20,56],[20,44]],1);for(const x of[30,38.6,47.2])poly(t,[[x,28],[x+4.2,28],[x+2.6,56],[x-1.6,56]],2)}),shape.forEach((c,i)=>{if(c&&t[i]&&!(top?.[i]>
1)){const n=Math.max(0,BODY.indexOf(d[i]));d[i]=t[i]>1&&!top?.[i]?["#1c1a2c","#2f2b45","#4d4868"][n]:GOLD[n]}})}on.includes("bat")&&cape(d,P,low),P.tuck>.6&&!suit?.sheet&&head(d,P,
o,ORANGE);const bare=top&&P.tuck<=.6?d.slice():null;if(on.includes("vampire")&&Math.abs(P.wing)>=.12&&body(()=>mantle(d,{...P,by:0},hem)),suit?.sheet){const bare2=d.slice();if(suit.
marks?suit.marks(d,P,body,o):sheetMarks(d,P,body,low),shape.forEach((c,i)=>{c||(d[i]=bare2[i])}),w>=.12&&body(()=>part(d,l=>blob(l,raised(w)),WING)),top)for(let i=0;i<top.length;i++)
shape[i]&&(top[i]>1?d[i]=bare2[i]:!top[i]&&(top[i-1]>1||top[i-104]>1)&&(d[i]=INK))}else body(()=>{suit?.ride&&suit.ride(d,P,o);const fold2=Math.abs(w)<.12;if(part(d,l=>blob(l,fold2?
wingAt(w):raised(w)),bee?["#8fb4d6","#cfe6f7","#ffffff"]:WING),fold2)rect(d,37,44+P.sq,4,1,LINE2),rect(d,41,43+P.sq,3,1,LINE2),suit?.wing?.(d);else{const a=lerp2(4,-74,w)*DEG,q=(u,v)=>[
36.5+u*Math.cos(a)-v*Math.sin(a),43.4+u*Math.sin(a)+v*Math.cos(a)];line(d,...q(6,1.4),...q(9.5,1),LINE2),line(d,...q(4,2.6),...q(6,2.4),LINE2)}}),bare&&uncover(d,bare,top);const under=suit?.
sheet||on.includes("bat")?null:d.slice();if(on.includes("bat")&&cape(d,P,low,!0),on.includes("vampire")&&(Math.abs(P.wing)<.12&&body(()=>mantle(d,{...P,by:0},hem)),collar(d,P,!0)),
(on.includes("post")||on.includes("postie"))&&post(d,P,low,on.includes("postie")),on.includes("winter")&&scarf(d,P),on.includes("flatcap")&&on.length<2&&scarf(d,P,CHECK),on.includes(
"tie")&&tie(d,P,low),on.includes("bell")&&bell(d,P),on.includes("bow")){const p=neck(P),[x,y]=along(p,.4),s=-clamp(P.face,-1,1);for(const k of[-1,1])part(d,l=>blob(l,[[x+s*3,y],[x+
s*3+k*5.5,y-3.4],[x+s*3+k*6.4,y],[x+s*3+k*5.5,y+3.4]]),REDS);part(d,l=>ell(l,x+s*3,y,1.8,1.9),REDS,{tidy:!1})}o.wear?.(d);for(const k of on)if(LENT[k]){const[x,y]=along(neck(P),.4);
hung(d,x-3*clamp(P.face,-1,1),y,LENT[k],P.face<0)}if(under&&P.hy>4){const h=headOn(P),was=d.slice();for(let i=104;i<d.length;i++)shape[i]&&(h[i]>1?d[i]=under[i]:was[i]!==under[i]&&
(h[i-1]>1||h[i+1]>1||h[i-104]>1||h[i+104]>1)&&(d[i]=INK))}(!(P.tuck>.6)||suit?.sheet||on.includes("vampire"))&&head(d,P,o,ORANGE)})}const STRIPE=["#1f3f7a","#2f62b8","#6fa0ea"],tie=(d,P,low)=>{
const[x,y]=along(neck(P),.38),g=-clamp(P.face,-1,1),s=g<0?-1:1,X=u=>x+g*3.4+s*u,v=-P.vx*s;part(d,l=>blob(l,[[X(-1.4),y+1],[X(1.8),y+1],[X(4.4)+v,low(y+10)],[X(1)+v*1.4,low(y+14.4)],
[X(-3.4)+v,low(y+10)]]),STRIPE,{n:1});for(const[a,b]of[[5,.5],[8.4,.8],[11.4,1]]){const w=Math.min(3,1+a*.24),q=low(y+a);line(d,X(-w)+v*b,q,X(w)+v*b,q-1.6,GOLD[1])}part(d,l=>poly(l,
[[X(-2.6),y-2],[X(2.8),y-2],[X(1.6),y+2],[X(-1.4),y+2]]),STRIPE,{tidy:!1})},bell=(d,P)=>{const p=neck(P),[x,y]=along(p,.42),[u,v]=along(p,.3),a=Math.atan2(y-v,x-u)+Math.PI/2,c=Math.
cos(a),z=Math.sin(a),g=-clamp(P.face,-1,1),q=i=>[x+i*c,y+i*z],t=Math.min(P.rot||P.dy?99:52,y+3);line(d,...q(-4.4),...q(4.4),REDS[1],2);const X=Math.round(x+g*3-P.vx*.5),T=Math.round(
P.rot||P.dy?t:Math.min(47,t));part(d,l=>poly(l,[[X-1,T-3],[X+1.9,T-3],[X+3,T-1],[X+3.4,T+2],[X+4.9,T+3],[X+4.9,T+4.9],[X-4,T+4.9],[X-4,T+3],[X-2.6,T+2],[X-2.2,T-1]]),GOLD,{n:1}),line(
d,X-3,T+3,X+4,T+3,GOLD[0]),line(d,X-1,T-1,X-1,T+1,GOLD[2]),part(d,l=>ell(l,X+.5-P.vx*.4,T+6,1,1),[INK,INK,"#7a4a2e"],{tidy:!1})},VAMP=["#17141f","#2c2738","#4d4560"],CHECK=["#8a2f3\
a","#c8505a","#ec9a94"],RUBBER=["#d08a1c","#ffcf33","#fff0a0"],boot=(d,hx,hy,X,Y,t,C)=>{line(d,hx-.6,hy,X,Y-4,C[1],2),part(d,l=>blob(l,[[X-2.4,Y-4.4],[X+3,Y-4.4],[X+3,Y+1.9],[X-5,Y+
1.9+t],[X-5,Y-.6+t],[X-2.4,Y-1.4]]),RUBBER,{tidy:!1})},post=(d,P,low,star2)=>{const p=neck(P),[ax,ay]=along(p,.42),[hx,hy]=hips(P,32,43.4),x=hx-P.vx*.5-6*clamp(P.hy/9)*clamp(-P.face),
y=Math.min(hy,low(99)-8),s=-clamp(P.face,-1,1);for(const k of[-4.6,4.6])line(d,ax+k*.9,ay-(k>0?0:-1),x+k,y,star2?POST.q:"#6b3f28",1.6);if(star2)return satchel(d,x,y-1,12,8);part(d,
l=>poly(l,[[x-3.4,y-4],[x+3.6,y-4],[x+3.6,y+2],[x-3.4,y+2]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),rect(d,x-1,y-3,1,1,REDS[1]),rect(d,x+1,y-3,1,1,REDS[1]),rect(d,x-1,y-2,3,1,REDS[1]),
part(d,l=>poly(l,[[x-6,y-1],[x+6,y-1],[x+6,y+7],[x-6,y+7]]),["#7a4a2e","#b0713f","#dca36a"],{tidy:!1}),line(d,x-5,y+3,x+5,y+3,"#7a4a2e"),heart(d,x-1,y+1,REDS[1])},collar=(d,P,front)=>{
const p=neck(P),[x,y]=along(p,.34),[u,v]=along(p,.8),s=-clamp(P.face,-1,1),k=s<0?-1:1,X=i=>x+i*k,Y=Math.min(v+2,y-5),c=(u-x)*.8;if(!front){part(d,l=>poly(l,[[X(7),y+3],[X(12)+c,Y-1],
[X(4)+c,y-5],[X(-4)+c,y-5],[X(-10)+c,Y+1],[X(-7),y+3]]),VAMP),poly(d,[[X(6),y+2],[X(10)+c,Y+2],[X(4)+c,y-3],[X(-4)+c,y-3],[X(-8)+c,Y+4],[X(-6),y+2]],REDS[1]);return}part(d,l=>blob(
l,[[X(-8),y-1],[X(-1),y+1.4],[X(7),y-1.4],[X(7.4),y+2],[X(0),y+5],[X(-7.4),y+2.6]]),VAMP,{n:1}),part(d,l=>ell(l,X(-1),y+3,2.2,2.2),REDS,{tidy:!1}),put(d,X(-1.6),y+2.4,WHITE)},mantle=(d,P,up)=>{
const v=clamp(P.vx*-1.4,-2,6),u=clamp(P.vy*-.8,-1,1),y=P.by,w=Math.max(0,P.wing)*5,k=fold(P),L=(a,b)=>[a+v*clamp((b-34)/16)-9*k*clamp((a-34)/20),b+y+u-w-up*clamp((b-38)/8)];part(d,
l=>poly(l,[[27,41+y],L(33,38),L(43,35.4),L(51,33.6),L(56.6,32+Math.min(0,P.tail)),L(59.4,39),L(61,47),L(62,52.6),L(57,50),L(53,53.4),L(48,50),L(43,53),L(38,49),L(34,50),L(30,47)]),
VAMP,{n:2});for(const[a,b,c,e]of[[60,51,57,49],[56,49,53,52],[52,52,48,49],[47,49,43,52],[42,51,38,48]])line(d,...L(a,b),...L(c,e),REDS[1]);for(const[a,b,c,e]of[[45,39,47,47],[52,39,
55,47]])line(d,...L(a,b),...L(c,e),VAMP[0])};function cape(d,P,low,clasp){const[nx,ny]=along(neck(P),.2);if(clasp){part(d,l=>blob(l,[[nx-5.4,ny-3],[nx+5,ny-4],[nx+6,ny+1],[nx,ny+3.4],
[nx-6,ny+2]]),NAVY,{n:1});const by=P.rot||P.dy?ny+6:Math.min(ny+6,51.6);part(d,l=>ell(l,nx-1.6,by,3.4,2.6),GOLD,{tidy:!1}),art(d,nx-3,by-1,["#.#.#","#####",".#.#."],{"#":INK});return}
const w=Math.max(0,P.wing),v=P.vx*-1.2,u=P.vy*-.8,end=58+v+4*w,B=(a,b)=>{const[x,z]=hips(P,a,b);return[x,low(z)]},t=Math.min(0,P.tail);part(d,l=>blob(l,[[nx-1,ny-3],B(36,36-3*w),B(
48,34-4*w+u),B(56,33-5*w+u+t),B(end+1,38-4*w+u+t),B(end+2,43-2*w+u),B(end-3,42+u),B(end-5,47+u),B(end-10,44+u),B(end-14,49+u),B(end-19,45),[nx+6,ny+3]]),NAVY,{n:2})}const SCARF=["#\
5a3fa8","#8b62e0","#b496f5"];function scarf(d,P,C=SCARF){const p=neck(P),[x,y]=along(p,.42),[u,v]=along(p,.3),a=Math.atan2(y-v,x-u)+Math.PI/2,c=Math.cos(a),s=Math.sin(a),w=5.6,q=(i,j)=>[
x+i*c-j*s,y+i*s+j*c],back2=P.face<0?-1:1,[bx,by]=q(w-1,0),low=v2=>P.rot||P.dy?v2:Math.min(v2,54.6);part(d,l=>blob(l,[[bx-2,by-1.6],[bx+3-P.vx,low(by-1-P.vy*.5)],[bx+9-P.vx*2,low(by+
1-P.vy)],[bx+10-P.vx*2,low(by+4-P.vy)],[bx+5-P.vx,low(by+3.4-P.vy*.5)],[bx-1,low(by+2)]]),C);for(const i of[6.6,8.4])put(d,bx+i-P.vx*1.8,low(by+3.4-P.vy),GOLD[1]);part(d,l=>poly(l,
[q(-w-.4,-2),q(w,-2),q(w+.6,0),q(w,2.4),q(-w,2.4),q(-w-1,0)]),C);for(const i of[-4,0,3.6])put(d,...q(i,-.6),GOLD[1]),put(d,...q(i,.6),GOLD[1])}const beakOn=(d,b,C)=>{const[u,v]=at(
24,28),n=Math.round(b*2),pal={a:C[2],b:C[1],c:C[0],r:"#c24e60"},draw3=()=>art(d,u-2,v-1,[".aa..","aabbb","abbbb",...n?["crrrc",...n>1?["crrrc"]:[],"bbbbb"]:["ccccc"],".bbb."],pal);
M[0]>.8?still(draw3):draw2(d,C,n)},draw2=(d,C,n)=>{ell(d,24,29.4+n*.5,2.5,2.2+n*.5,C[1]),line(d,22,30,26,30,C[0])},HEM=[[58,36],[61,44],[62,51],[58,49],[54,52.6],[50,49.6],[45,53],
[40,50],[35,53],[30,49.6],[25,52.6],[21,49],[18,51],[20,44]],sheet=(l,P,body,low)=>{const v=clamp(P.vx*-1.2,-3,5);body(()=>blob(l,[[24,40],[30,38+P.sq],[38,36.6+P.sq],[46,36+P.sq],
[55,33+P.tail],...HEM.map(([x,y])=>[x+(y>46?v:0)-9*fold(P)*clamp((x-40)/18),y>46&&!P.rot&&!P.dy?Math.min(y,53-P.by):y-4*fold(P)*clamp((y-42)/6)])])),curve(l,neck(P),15,11),ell(l,24.6+
P.hx,26.6+P.hy,6.6,6.2)},sheetMarks=(d,P,body)=>body(()=>{for(const[a,b,c,e]of[[32,43,30,48],[41,41,40,48],[50,40,53,47]])line(d,a,b,c,Math.min(e,52-P.by),"#b9c6e8");part(d,l=>rect(
l,44,41,4,4),["#ff9db0"],{ink:"#c2607a",tidy:!1})});function head(d,P,o,ORANGE){const fc=P.face,b=clamp(P.beak),e=P.eye||"calm",suit=SUITS[wears(o).find(k=>SUITS[k])];inFrame(P.hx,
P.hy,P.ha*DEG,24,27,()=>{const X=x=>24+(x-24)*fc,jaw=b*34*DEG,q=(x,y,a)=>{const u=x-19,v=y-28;return[X(19+u*Math.cos(a)-v*Math.sin(a)),28+u*Math.sin(a)+v*Math.cos(a)]},side=Math.abs(
fc)>.45;side?(part(d,l=>poly(l,[q(20,29.99,-jaw),q(20,31,-jaw),q(15,31,-jaw),q(14,30,-jaw)]),b>.2?ORANGE:[ORANGE[0]],{tidy:!1}),b>.25&&poly(d,[q(19.5,28,0),q(19.5,30.4,-jaw),q(15.4,
30.4,-jaw),q(15.6,28.6,0)],"#c24e60"),o.held?.(d),part(d,l=>poly(l,[q(20,25,b*.22),q(18,25,b*.22),q(18,26,b*.22),q(15,26,b*.22),q(15,27,b*.22),q(12,27,b*.22),q(12,29,b*.22),q(20,29,
b*.22)]),ORANGE,{tidy:!1}),put(d,...q(16,27,b*.22),ORANGE[0]),suit?.tip&&(poly(d,[q(15,27,b*.22),q(15,29,b*.22),q(12,29,b*.22),q(12,27,b*.22)],suit.tip),line(d,...q(12,29,b*.22),...q(
13,29,b*.22),suit.tip))):(o.held?.(d),beakOn(d,b,ORANGE));const C=suit?suit.c[4]||(suit.c[0]?INK:(COLOURS[o.colour]||COLOURS.white)[4]):(COLOURS[o.colour]||COLOURS.white)[4];if(suit?.
holes)for(const x of side?[X(23.1)]:[21.4,27.6])ell(d,x,side?26.2:26.4,side?3.3:2.7,side?3.4:2.9,INK);if(!(wears(o).includes("bat")&&!P.nohat))if(side&&suit?.holes&&(e==="calm"||e===
"half"||e==="shut")){const[u,v]=at(X(23.1),26.2).map(Math.round),lx=clamp(Math.round(P.lx),-1,1),s=Math.sign(fc);still(()=>e==="shut"?rect(d,u-1,v+1,3,1,"#7f8cb8"):rect(d,u-(s>0?1:
0)+lx*s,v+(e==="half"?1:0),2,e==="half"?1:2,C))}else if(side)eye(d,X(22.5),26,e,P,Math.sign(fc),o.f||0,C);else for(const m of[1,-1])eyeAt(d,m>0?21:27,25,e,P,m,C);if(suit?.chin?.(d,
X,side),P.shades){const n=P.shades;inFrame(0,-8*(1-n),0,0,0,()=>{line(d,X(18),25,X(28),25,INK),part(d,l=>poly(l,[[X(19),25],[X(25),25],[X(24),28.4],[X(20),28.4]]),["#23253a","#3a3e\
5c","#9fd4ff"],{tidy:!1})})}if(P.nohat)return o.onHead?.(d,X);const on=wears(o),hat=on.find(k=>HATS[k]);if(on.includes("bat")){const N=side?[[17.8,27],[19,22.6],[24,21.4],[29,23],[
29.4,30],[25,31.4],[22.6,27.6]]:[[18.4,28],[19.4,22.8],[24,21.6],[28.6,22.8],[29.6,28],[27,27],[24,26],[21,27]],Z=side?X:x=>x;part(d,l=>{blob(l,N.map(([x,y])=>[Z(x),y]));for(const k of side?
[22,26.4]:[20.4,27.6])poly(l,[[Z(k-1.8),23.4],[Z(k+(side?.8:k<24?-.8:.8)),17.4],[Z(k+1.8),23.4]])},NAVY,{n:1});for(const k of side?[21]:[20.6,25.6]){const[u,v]=at(Z(k+1),25);still(
()=>{rect(d,Math.round(u)-1,v,3,e==="shut"||e==="happy"?1:2,e==="shut"?mix(NAVY[2],WHITE,.3):WHITE)})}}if(hat==="glitter"&&Object.assign(HATS.glitter[2],SEQUIN[Math.floor((o.f||0)/
8)%4]),hat)if(M[0]<.85)hatArt(d,hat,24,22,fc<0);else{const k=clamp(P.tuck),[u,v]=at(24,21.6),[m,n]=at(24,27);still(()=>hatArt(d,hat,Math.round(lerp2(u,m,k)+(P.hatx||0)),Math.round(
lerp2(v,n-4.6,k)+(P.haty||0)),fc<0))}o.onHead?.(d,X)})}let LEVEL=null;function eyeAt(d,x,y,e,P,m,C=INK){if(M!==LEVEL&&M[0]>.8){const[u,v]=at(x,y);return still(()=>{LEVEL=M,eyeAt(d,
u,v,e,P,m,C)})}x=Math.round(x);const p=(...l)=>{for(const[i,j]of l)put(d,x+i*m,y+j,C)},ly=clamp(Math.round(P.ly),-1,1),pupil=v=>p([0,v],[1,v],[0,v+1],[1,v+1]);if(e==="wide"){part(d,
l=>ell(l,x+.5*m,y+.4,2.2,2.5),[WHITE],{tidy:!1});for(const j of[0,1])put(d,x+m,y+j+Math.round(ly*.6),INK)}else e==="shut"?p([0,1],[1,1],[2,1]):e==="happy"?p([0,1],[1,0],[2,1]):e===
"x"?p([0,-1],[2,-1],[1,0],[0,1],[2,1]):e==="mad"?(pupil(0),p([0,-2],[1,-1],[2,0])):e==="sad"?(pupil(0),p([0,-1],[1,-2],[2,-2])):e==="open"?(pupil(ly),p([0,ly+2],[1,ly+2])):pupil(0)}
function eye(d,x,y,e,P,s,f,C=INK){if(M!==LEVEL&&M[0]>.8){const[u,v]=at(x+.5,y);return still(()=>{LEVEL=M,eye(d,Math.round(u)-.5+.5,Math.round(v),e,P,s,f,C)})}s<0&&(x-=2);const lx=clamp(
Math.round(P.lx),-1,1),ly=clamp(Math.round(P.ly),-1,1),L=(a,b,c,g)=>line(d,x+.5+(a-.5)*s,y+b,x+.5+(c-.5)*s,y+g,C),px=x-.5;if(e==="calm")L(-1,-1,3,-1),rect(d,px+lx,y,2,2,C);else if(e===
"half")L(-1,0,3,0),rect(d,px+lx,y+1,2,1,C);else if(e==="open")rect(d,px+lx,y-1+ly,2,3,C);else if(e==="wide")part(d,l=>ell(l,x,y+.4,2.5,2.5),[WHITE],{tidy:!1}),rect(d,px+lx,y+ly*.6,
2,2,INK);else if(e==="shut")L(-1,1,2,1);else if(e==="happy")L(-1,1,0,0),L(0,0,1,0),L(2,1,2,1);else if(e==="mad")rect(d,px,y,2,2,C),L(-2,0,-1,0),L(0,-1,1,-1),L(2,-2,3,-2);else if(e===
"sad")rect(d,px,y,2,2,C),L(-2,-2,-1,-2),L(0,-1,1,-1),L(2,0,3,0);else if(e==="x")for(const[i,j]of[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]])put(d,x+i,y+j,C)}let TURN=1,GROWN=1,AWAY=0;const CROUCH=.6,
given=o=>!!(o?.inHand||o?.lying),pull=(a,k,P,m)=>{const v=Math.min(ramp(k,0,.3),1-ramp(k,.4,.66)),e=(p,q)=>ease(ramp(v,p,q)),meal2=a.back==="gone"&&a.group==="Eating"&&!given(P.o),
low=meal2?lerp2(go(k,.66,.82),CROUCH,go(k,.88,1)):bump(k,.66,.82,.88,1),[tx,ty]=a.at;P.face=lerp2(P.face,-1,e(0,.55)),P.hx=lerp2(P.hx,11,e(.1,.85)),P.hy=lerp2(P.hy,6,e(.4,1))-2.4*arc(
ramp(v,0,.7)),P.ha=lerp2(P.ha,48,e(.4,.95)),P.wing=Math.max(P.wing,.3*e(.7,1)),P.eye=k>.2&&k<.45?"shut":"calm",P.hx=lerp2(P.hx,clamp(tx-14,-10,4),low),P.hy=lerp2(P.hy,15,low),P.ha=
lerp2(P.ha,-18,low),P.lean=lerp2(P.lean,-10,low),TURN=k>.7?1:P.face,GROWN=go(k,.3,.5),AWAY=1-go(k,.8,.86);const[x,y]=tip(P),on=go(k,.78,.86);return{x:lerp2(x,tx,on),y:lerp2(y+4,ty,
on),size:go(k,.3,.45),beak:k<.84}},TWIG=["#4d3022","#80532f","#a9764a","#d0a064","#efd096"],both=(l,x,fn)=>{for(const s of[1,-1])fn((a,b,c,e,k)=>line(l,s>0?x+a:x-1-a,b,s>0?x+c:x-1-
c,e,k))},WOVEN=[[0,1,7,0,3],[9,1,16,1,4],[17,0,21,1,2],[2,3,10,2,2],[12,3,19,2,3],[0,4,5,5,4],[7,4,15,5,0],[16,5,19,4,2],[1,7,9,6,3],[10,7,17,6,2],[4,8,12,9,0],[0,9,4,8,2],[13,8,16,
8,3]],farRim=(d,x,high)=>{const y=56-high;part(d,l=>{rect(l,x-18,y-1,36,4),rect(l,x-14,y-2,28,1)},[TWIG[0],TWIG[1],TWIG[1]],{tidy:!1}),rect(d,x-17,y+1,34,2,"#2f1d15"),both(d,x,t=>{
t(1,y-2,6,y-1,TWIG[2]),t(8,y-1,12,y-2,TWIG[3]),t(13,y-1,16,y,TWIG[2])}),shadow(d,x,Math.round(15+high*.6))},nearRim=(d,x,high)=>{const y=56-high,l=layer(),w=layer(),n=Math.min(5,high>>
1);part(l,t=>{rect(t,x-21,y,42,3),poly(t,[[x-20,y+2],[x+20,y+2],[x+20-n,56],[x-20+n,56]])},TWIG,{tidy:!1}),both(w,x,t=>{for(const[a,b,c,e,k]of WOVEN)t(a,y+b,c,y+e,TWIG[k])}),l.forEach(
(c,i)=>{c&&(d[i]=w[i]&&c!==INK?w[i]:c)}),high>6&&both(d,x,t=>{t(19,y,22,y-3,INK),t(20,y,23,y-3,TWIG[3]),t(21,y,24,y-3,INK),t(20,y+5,22,y+6,TWIG[2]),t(12,y-1,15,y-2,TWIG[4])})},A={},
back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{
A[id]={group,name,len:48,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",step=(f,v,n,lift)=>{const foot=k=>{k=(k%n+n)%n;const h=n/2;return k<h?[v*(k-h/2),0]:
[v*(h/2-(k-h)),-lift*arc((k-h)/h)]},[a,b]=foot(f),[c,e]=foot(f+n/2);return{l1x:a,l1y:b,l2x:c,l2y:e,toe:1.5}},breathe=f=>({sq:wave(f,2)>.3?1:0}),PECK={hx:-7,hy:18,ha:-52,lean:-10},SIT={
by:6,l1y:0,l2y:0},pose=(a,k)=>Object.fromEntries(Object.entries(a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;for(;i<k.length-2&&f>=k[i+1][0];)i++;
const[a,p]=k[i],[b,q]=k[i+1]||k[i],u=b>a?ramp(f,a,b):1,o={},from=p.face??1,to=q.face??1,turns=from*to<0,back2=to<0,v=back2?u:1-u,T={face:ease(ramp(v,0,.55)),hx:ease(ramp(v,.1,.85)),
hy:ease(ramp(v,.4,1)),ha:ease(ramp(v,.4,.95)),wing:ease(ramp(v,.7,1))},at2=n=>turns&&n in T?back2?T[n]:1-T[n]:ease(u);for(const n of new Set([...Object.keys(p),...Object.keys(q)]))
if(n in REST){let a0=p[n]??REST[n],b0=q[n]??REST[n];if(turns&&(n==="hy"||n==="ha")){const up=ease(ramp(v,0,.45));back2?a0=lerp2(a0,0,up):b0=lerp2(b0,0,up)}o[n]=lerp2(a0,b0,at2(n))}else
o[n]=(u<.5?p:q)[n];return turns&&(o.hy=(o.hy??0)-2.4*arc(ramp(v,0,.7))),o},reach=(x,y,ha=0,more)=>{const c=Math.cos(ha*DEG),n=Math.sin(ha*DEG);return{hx:x-24+9.5*c+2.4*n,hy:y-27+9.5*
n-2.4*c,ha,...more}},STASH={hx:11,hy:6,ha:48,face:-1,wing:.3,eye:"shut"},slid=(d,x,r,f)=>{if(!AWAY||GROWN>=1)return f(d,x);const l=layer(),n=r*Math.max(.4,GROWN);f(l,x),l.forEach((c,i)=>{
const q=Math.abs(i%104-16-x-.5);c&&q<=n&&(d[i]=q>n-1?INK:c)})},inBill=(d,P,id,k=1,down=4)=>{const[x,y]=tip(P);TURN=P.face,GROWN=k,AWAY=1,grow(d,k,x,y,l=>ITEMS[id](l,x,y+down))},plus=(...p)=>{
const o={};for(const q of p)for(const k in q)o[k]=typeof q[k]=="number"&&k in o&&k!=="face"?o[k]+q[k]:q[k];return o},lines=(d,P,f)=>{const[x,y]=tip(P),n=f%6<3?0:1;for(const[i,j,r]of[
[-4,-8,[".#","#."]],[-8,-4,["##.","..#"]],[-10,1,["##"]],[-7,6,["..#","##."]]])art(d,x+i-n,y+j,r,{"#":"#cfc8ff"})},says=(d,x,y,t,k=1,tail=1)=>bubble(d,x-4,y-5,[...t].reduce((n,q)=>n+
LETTERS[q][0].length+1,7),11,(a,b,l)=>word(l,a+4,b+3,t),k,tail),shout=(d,x0,y0,t,k,c="#ffd166")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(
d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))},honking=(f,a,b)=>{const k=bump(f,a,a+4,b-4,b);return{...pose({hx:-5,hy:6,lean:-8,beak:1,wing:1.02,far:.9,ha:4},k),eye:k>
.2?"mad":"calm"}},pointer=(d,x,y)=>inked(d,x,y,["#","##","###","####","#####","######","#######","####","#.##","...##","...##"],{"#":WHITE}),BIRDS=["peacock","hen","flamingo","peng\
uin"],coat=o=>{const b=BIRDS.find(k=>wears(o||{}).includes(k));return b?SUITS[b].c[1]:(COLOURS[o?.colour]||COLOURS.white)[0]},feather=(d,x,y,a=0,o)=>inFrame(x,y,a,0,0,()=>part(d,l=>blob(
l,[[0,0],[2.4,-3],[2,-8],[0,-10],[-2,-7],[-1.8,-3]]),coat(o),{tidy:!1})),plume=(d,k,x,y,s=1,o)=>{k<0||k>26||feather(d,x+s*(k*.5)+Math.sin(k/4)*4,Math.min(55,y-6*arc(Math.min(1,k/12))+
k*.8),Math.sin(k/4)*.9+s,o)},climb=(d,x,half,fn,rate=1.25)=>{const at2=clamp(x,half-16+1,88-half-2),down=Math.round(Math.abs(x-at2)*rate);if(!down)return fn(d,x);const t=layer();fn(
t,at2),lower(d,t,down)},lower=(d,t,n=0)=>{const k=Math.round(n)*104,end=8008;for(let i=0;i+k<end;i++)t[i]&&(d[i+k]=t[i])},sunk=(d,k,h,fn)=>{if(k<=.01)return;const t=layer();fn(t),lower(
d,t,h*(1-k))},gosling=(d,x,y,f=0,o={})=>climb(d,x,7,(l,a)=>chick(l,a,y,f,o),1.5),chick=(d,x,y,f=0,o={})=>{const s=f%8<4?1:0,c=[["#c99a2e","#ffd95e","#fff2ad"],["#8b8a78","#cfcaa4",
"#efeccd"],["#c98a1b","#f7c548","#ffe9a0"],["#d98aa8","#ffc3d6","#ffe6ef"],["#5f7fae","#9fc4ef","#d9ecff"]][(o.kind||0)%5];still(()=>{const b=o.walk?s+1:1,h=-(o.up||0);part(d,l=>{ell(
l,x+1.5,y-3.4-b,3.6,2.6),ell(l,x-1,y-7-b+h,2.5,2.5),rect(l,x-2,y-7-b+h,3,4-h)},c),o.walk?(rect(d,x-1-s,y-1-s,2,2+s,"#f78f35"),rect(d,x+2+s,y-1-s,2,2+s,"#f78f35")):(rect(d,x-1,y-1,2,
2,"#f78f35"),rect(d,x+2,y-1,2,2,"#f78f35")),rect(d,x-5,y-7-b+h,2,1,"#f78f35"),o.open&&rect(d,x-5,y-5-b+h,2,1,"#d2601f"),put(d,x-2,y-8-b+h,INK),o.gear?.(d,x-1,y-10-b+h)})};add("idle",
"Waiting","Stands there",{pose:f=>({track:1,...breathe(f),hy:wave(f,2,-.08)>.3?1:0})}),add("sway","Waiting","Shakes his tail",{len:96,pose:f=>({...breathe(f),tail:f>50&&f<74?2*Math.
sin(f*1.3):0,lean:3*bump(f,44,50,74,80),face:keys(f,[0,1],[8,1],[14,-1],[34,-1],[40,1]),hx:2*bump(f,8,14,34,40),eye:f>9&&f<13||f>35&&f<39?"shut":"calm"})}),add("stare","Waiting","S\
tares at you",{len:96,pose:f=>{const k=bump(f,6,14,82,92);return{...breathe(f),face:1-.9*k,hy:3*k+2*bump(f,40,52,82,90),ha:10*bump(f,40,52,66,74),eye:f>28&&f<31?"shut":k>.5?"open":
"calm"}}}),add("preen","Small moments","Tidies his feathers",{len:72,once:1,pose:f=>{const k=bump(f,2,12,56,68),n=k>.95?Math.sin(f*1.1):0;return{face:1-2*bump(f,2,10,58,68),hx:13*k+
n,hy:13*k+n,ha:20*k,wing:.16*k,eye:k>.4?"shut":"calm",beak:n>.3?.4:0}},fx:(d,f,P,o)=>plume(d,f-34,46,40,1,o)}),add("yawn","Small moments","Yawns",{once:1,pose:f=>{const k=bump(f,4,
14,28,38);return{hy:-2*k,ha:26*k,beak:k,sq:-Math.round(k),eye:k>.3?"shut":"calm"}}}),add("flap","Small moments","Stretches his wings",{once:1,pose:f=>{const k=bump(f,4,12,32,42);return{
wing:k*(.85+.2*Math.sin(f*1.4)*bump(f,14,18,28,32)),lean:10*k,hy:-2*k,dy:0,eye:k>.5?"happy":"calm"}},fx:(d,f,P,o)=>{plume(d,f-18,40,26,1,o),plume(d,f-25,47,32,1,o)}}),add("butterfl\
y","Small moments","Follows a butterfly",{len:80,once:1,pose:f=>{const a=TAU*f/40;return{hx:2*Math.cos(a)*bump(f,4,10,66,74),hy:-1.5*Math.sin(a)*bump(f,4,10,66,74),ha:12*bump(f,4,10,
48,54)-14*bump(f,50,54,64,72),beak:f>52&&f<56?1:0,face:keys(f,[56,1],[60,1],[80,1]),ly:f<50?-1:0,eye:f>56&&f<66?"wide":f>6&&f<56?"open":"calm"}},fx:(d,f,P,o)=>{const a=TAU*f/40,k=ramp(
f,0,6)*(1-ramp(f,72,79)),top=wears(o).some(q=>HATS[q])?11:20,x=f<56?8+9*Math.cos(a)+1:lerp2(15,21,go(f,56,62)),y=f<56?12+5*Math.sin(a*2):lerp2(12,top,go(f,56,62)),up=f%6<3;k>.1&&inked(
d,x-3,y-2-(f>72?(f-72)*2:0),up?["##.##","#####",".#.#."]:[".#.#.",".###.",".#.#."],{"#":"#ff9d3f"})}}),add("load","Loading a model","Flaps up to speed",{pose:f=>{const s=Math.sin(TAU*
f/6);return{wing:.55+.42*s,dy:-2-Math.round(1.5*-s),l1x:1,l2x:-1,l1y:2,l2y:2,lean:6,hy:-s,eye:"mad"}},fx:(d,f)=>{for(const s of[0,12,24,36])dust(d,(f+s)%48%12,38,10)}});const STRAWS=[
[-15,0,1],[-11,-1,-1],[-7,0,-1],[-4,-2,1],[0,0,1],[3,-1,-1],[7,0,-1],[11,-1,1],[15,0,-1]],straws=(d,x,y,k=1,r=99)=>part(d,l=>STRAWS.forEach(([u,v,s],i)=>{const a=Math.round(x+lerp2(
(i%3-1)*2,u,k)),b=Math.round(y+lerp2(-(i%4),v,k)),c=TWIG[[2,3,1,4,2][i%5]],p=Math.max(a-6,Math.round(x-r)),q=Math.min(a+5,Math.round(x+r));q>=p&&(rect(l,p,b,q-p+1,1,c),r>90&&rect(l,
s>0?q:p,b-1,1,1,c))}),TWIG,{tidy:!1}),cup=(d,x,high)=>{farRim(d,x,high),nearRim(d,x,high)},RIM=10,SEAT=5,onPageNest=(P,o)=>o?.laid?{...P,dy:(P.dy||0)+SEAT,noshadow:1}:P,nestled=f=>({
dy:-SEAT,by:4,...breathe(f)}),RAKED=[18,34],TROD=[36,64],rimAt=f=>Math.round(lerp2(3,RIM,ramp(f,...TROD))),rakedAt=f=>go(f,...RAKED),building=f=>{const t=f>=TROD[0]&&f<TROD[1],q=(f-
TROD[0])/4,s=t?Math.sin(Math.PI*(q%1)):0,up=Math.round(SEAT*ramp(f,TROD[0]+4,TROD[1])),w=f>66&&f<78?Math.sin((f-66)*Math.PI/3):0,sit=go(f,64,71),low={...reach(15,52,-34),lean:-9,eye:"\
shut"};return{...glide(f,[0,{}],[8,STASH],[11,STASH],[19,low],[21,low],[34,{...reach(24,53,-46),lean:-8,eye:"shut"}],[42,{hy:3,hx:-1,ha:-8,eye:"open"}],[62,{hy:2,hx:-1,ha:-6,eye:"o\
pen"}],[70,{}]),dy:-up,by:4*sit+(t?1-s:0),l1y:t&&Math.floor(q)%2?-5*s:0,l2y:t&&!(Math.floor(q)%2)?-5*s:0,tail:t?1.6*Math.sin(q*Math.PI):2*w,dx:Math.round(w),...f>66?{eye:f<78?"happ\
y":"calm"}:{}}},raking=packs=>({len:80,pose:building,held:(d,f,P)=>{if(f>8&&f<20){const[x,y]=tip(P);straws(d,x,y+2,0,lerp2(3,9,ramp(f,8,12)))}},bg:(d,f)=>{f>=TROD[0]&&farRim(d,38,rimAt(
f))},fx:(d,f)=>{if(f>=TROD[0]?nearRim(d,38,rimAt(f)):f>19&&straws(d,lerp2(15,38,rakedAt(f)),55,rakedAt(f)),!packs)for(const s of[40,48,56])dust(d,f-s,38,21)}});add("nest","Loading \
a model","Builds a nest",{keep:0,len:144,pose:(f,o)=>{const k=bump(f,22,32,52,62),n=k>.9?Math.sin((f-32)*Math.PI/5):0,w=f>90&&f<108?Math.sin((f-90)*Math.PI/3):0;return onPageNest({
...nestled(f),hx:-9*k+1.5*n,hy:17*k-Math.abs(n),ha:-34*k,lean:-5*k,tail:2*w+(k>.9?n:0),dx:Math.round(w),eye:k>.5?"shut":f>88&&f<112?"happy":f>126&&f<129?"shut":"calm"},o)},bg:(d,f,P,o)=>o.
laid||farRim(d,38,RIM),fx:(d,f,P,o)=>o.laid||nearRim(d,38,RIM),intro:raking(),outro:back(raking(!0))}),add("brood","Small moments","Sits in his nest",{keep:1,len:192,pose:(f,o)=>{const k=bump(
f,20,60,128,136),up=bump(f,128,134,158,168);return onPageNest({...nestled(f),hx:3*k-2*up,hy:9*k-2*up,ha:-6*k,eye:up>.5?"mad":k>.8?"shut":k>.3||f>184||f<4?"half":"calm",lx:up>.5?f<146?
-1:1:0},o)},bg:(d,f,P,o)=>o.laid||farRim(d,38,RIM),fx:(d,f,P,o)=>o.laid||nearRim(d,38,RIM)});const TUGS=[16,25,34],NESTX=11,FLAT_AT=42,torn=f=>RIM-TUGS.reduce((n,t)=>n+go(f,t,t+3)*
2.4,0);add("unnest","Small moments","Takes his nest apart",{len:96,once:1,keep:1,pose:f=>{const G={...reach(21,47,-30),lean:-9,eye:"mad"},far={...reach(9,52,-30),lean:-13,eye:"shut"},
near={...reach(19,53,-44),lean:-9,eye:"shut"},t=TUGS.reduce((n,q)=>n+bump(f,q-2,q+2,q+3,q+7),0);return plus(glide(f,[0,{}],[11,G],[40,G],[48,far],[50,far],[62,near],[64,near],[75,STASH],
[79,STASH],[90,{}]),{hx:5*t,hy:-3*t,lean:5*t,wing:.35*t},f>88?{tail:2*Math.sin(f*1.4)}:{})},held:(d,f,P)=>{if(f>=63&&f<78){const[x,y]=tip(P);straws(d,x,y+2,0,lerp2(9,3,ramp(f,74,78)))}},
bg:(d,f,P,o)=>{if(f<FLAT_AT)o.laid||cup(d,NESTX,Math.round(torn(f)));else if(f<63){const k=1-go(f,50,62);straws(d,lerp2(19,NESTX,k),55,k)}},fx:(d,f)=>{for(const t of TUGS)for(const i of[
0,1,2]){const k=f-t-i;k>0&&k<12&&line(d,NESTX-14+i*13+k*(i-1),46-13*arc(k/12)+k*.7,NESTX-9+i*13+k*(i-1),45-13*arc(k/12)+k*.7+(i%2?2:-1),TWIG[2+i])}}});const NEST={w:52,h:16,x:26,y:14,
rim:RIM,flat:FLAT_AT,gap:38-NESTX},nestPics={},nestPic=high=>nestPics[high]||=Object.fromEntries([["far",d=>{high>2?farRim(d,38,high):(straws(d,38,55,1),shadow(d,38,15))}],["near",
d=>{high>2&&nearRim(d,38,high)}]].map(([k,fn])=>{const l=layer(),px=[];fn(l);for(let y=0;y<NEST.h;y++)for(let x=0;x<NEST.w;x++)px.push(l[(56-NEST.y+y+20)*104+38-NEST.x+x+16]);return[
k,{w:NEST.w,h:NEST.h,px}]})),nestLeft=(id,f)=>{if(id==="unnest")return f<50?{high:f<FLAT_AT?Math.round(torn(f)):0,ahead:NEST.gap}:null;if(id!=="nest")return null;const n=inLen(id),
k=Math.min(f,total(id)-1-f);return k<20?null:{high:k<TROD[0]?0:k<n?rimAt(k):RIM,ahead:0}},broom=(d,x,y,a,t=1,r=99)=>{t=Math.abs(t)<.3?.3*(t<0?-1:1):t;const l=layer(),X=u=>x+u*t,box2=(k,u,v,w,h,c)=>poly(
k,[[X(u),y+v],[X(u+w),y+v],[X(u+w),y+v+h],[X(u),y+v+h]],c);inFrame(0,0,a,x,y,()=>{part(l,k=>box2(k,-14,-1,24,2),WOOD,{tidy:!1}),part(l,k=>poly(k,[[X(-13),y-3],[X(-13),y+3],[X(-24),
y+6],[X(-24),y-6]]),GOLD,{tidy:!1}),box2(l,-15,-2,2,4,REDS[1]);for(const v of[-3,0,3])line(l,X(-16),y+v*.6,X(-23),y+v*1.3,GOLD[0])}),l.forEach((c,i)=>{if(!c)return;const q=Math.hypot(
i%104-16-x,(i/104|0)-20-y);q<=r&&(d[i]=q>r-1?INK:c)})},SWEEPS=[27,41,64];add("sweep","With the others","Sweeps somebody away",{len:100,once:1,keep:1,pose:f=>{const hit=SWEEPS.map(t=>bump(
f,t-3,t,t+3,t+9)),wind=bump(f,14,20,24,27)*.5+bump(f,34,37,38,41)*.5+bump(f,48,56,60,63),b=Math.max(...hit),low={...reach(13,45,-14),lean:-11,eye:"mad"},m=f>18&&f<76;return plus(glide(
f,[0,{}],[8,STASH],[11,STASH],[20,{eye:"mad"}],[76,{eye:"mad"}],[86,STASH],[90,STASH],[99,{}]),{hx:(low.hx+(f>50?-3:0))*b+7*wind,hy:low.hy*b-3*wind,lean:-11*b+9*wind,wing:m?.35*b+.7*
wind:0,far:m?.4*wind:0,tail:2*b})},held:(d,f,P)=>{if(f<9||f>88)return;const[x,y]=tip(P),out=f<14?lerp2(5,25,ramp(f,9,14)):f>84?lerp2(25,5,ramp(f,84,88)):99,hit=Math.max(...SWEEPS.map(
t=>bump(f,t-3,t,t+3,t+9))),wind=bump(f,48,56,60,63);broom(d,x,y,-.42*hit+.9*wind,P.face,out)},bg:(d,f)=>{for(const[i,t]of SWEEPS.entries()){const k=f-t;if(k>=0&&k<8)for(const s of[
0,1,2])ell(d,-4-k*(1.2+s*.5)-s*2,52-k*(.5+s*.5)-s*2,2.4-k*.22+(i>1?.6:0),2.4-k*.22+(i>1?.6:0),DUSTY)}}});const dots=(d,f,P,k=1)=>bubble(d,1+P.hx,4,17,9,(x,y)=>{for(let i=0;i<3;i++)
rect(d,x+3+i*4,y+4-((f-i*4+48)%24<6?2:0),2,2,"#5b55a0")},k),WISH=["bread","shoe"];add("think","Thinking","Plans his next theft",{len:96,pose:f=>{const k=bump(f,50,56,82,90);return{
...breathe(f),ha:12-14*k,hy:-1+3*k,hx:-2*k,ly:-1,lx:-1,face:1-.55*bump(f,62,66,76,80),eye:f%48>28&&f%48<31&&f<48?"shut":k>.4?"half":"open",tail:k>.9?Math.sin(f*1.3):0}},fx:(d,f,P)=>{
const k=bump(f,44,48,90,95);k<.1?dots(d,f,P):bubble(d,1-1*k,4-5*k,17,9+Math.round(5*k),(x,y)=>k>.8&&ITEMS[WISH[P.o.cycles%2?0:1]](d,x+8,y+11))}}),add("pace","Thinking","Paces up an\
d down",{len:96,pose:f=>{const g=f%48;return{...step(f,.9,16,3),hy:4,hx:wave(f,3)>0?-1:0,face:1,ha:-8,eye:"half",dx:0}},speed:.9});const HOARD=[["sock",15,0],["key",5,17],["coin",-4,
34]],put3=(f,i)=>f-HOARD[i][2],hop3=(f,i)=>3*arc(ramp(f,4+i*9,9+i*9));add("ponder","Thinking","Counts what he has stolen",{pose:f=>{const i=Math.min(2,Math.max(0,Math.floor((f-2)/9))),
n=f<30?bump((f-2+9)%9,0,2,3,6)*(f>2&&f<29):0,u=bump(f,31,35,43,48);return{hx:lerp2(keys(f,[0,-1],[6,-1],[11,-5],[15,-5],[20,-10],[30,-10],[48,-1]),0,u),hy:lerp2(8,1,u)+4*n,ha:lerp2(
-16,0,u),lean:-5*(1-u),face:1-.85*u,eye:u>.5?f<40?"open":"half":"calm",ly:u>.5?0:1}},fx:(d,f)=>HOARD.forEach(([id,x],i)=>ITEMS[id](d,x,55-hop3(f,i))),intro:{len:51,pose:f=>{const n=Math.
min(2,f/17|0),g=f-n*17,at2=m=>({...reach(HOARD[m][1]+1,46,-30),lean:-8});return f>=48?glide(f,[47,at2(2)],[51,{hx:-1,hy:8,ha:-16,lean:-5}]):glide(g,[0,n?at2(n-1):{}],[7,STASH],[9,STASH],
[15,at2(n)],[17,at2(n)])},held:(d,f,P)=>{const n=Math.min(2,f/17|0),g=f-n*17;g>6&&g<15&&inBill(d,P,HOARD[n][0],ramp(g,6,9),8)},fx:(d,f)=>HOARD.forEach(([id,x,t])=>{f-t>=15&&ITEMS[id](
d,x,55)})}});const DESK={hx:-3,hy:6,lean:-4},tap=(f,n)=>{const g=f%n;return g<2?1:g<3?.5:0},pecks=(x,k)=>({...reach(x+2*(1-k),lerp2(45,53.4,k),-50),lean:-9}),lid=(d,x,y,k)=>{const w=Math.
max(3,Math.round(16*k));part(d,l=>{rect(l,x,y-1,w,2),rect(l,x,y-3,w,2)},GREY,{tidy:!1}),rect(d,x,y-2,w,1,"#3c3e4c")};ITEMS.laptop=(d,x,y)=>AWAY?slid(d,x-(TURN>0?3:-3)*AWAY*GROWN,9,
(l,u)=>laptop(l,u-8,y,0,0)):laptop(d,x-8,y,0,0);const edge=k=>{const a=104*k*DEG;return[-3+12*Math.cos(a),53-12*Math.sin(a)]},OPENS={len:20,pose:f=>{const k=keys(f,[5,0],[12,.5]),[
x,y]=edge(k),L={...reach(x,y,lerp2(-34,6,k*2)),lean:-10,beak:.3};return f<5?glide(f,[0,{hx:-2,hy:6}],[5,L]):f<=12?L:glide(f,[12,L],[16,{hx:-1,hy:4,ha:8,eye:"open"}],[20,pecks(9,0)])},
bg:(d,f)=>laptop(d,-5,55,keys(f,[5,0],[12,.5],[16,1]),f,f>17)},SHUTS={len:24,pose:f=>{const k=keys(f,[14,1],[19,0]),[x,y]=edge(Math.min(k,.62)),on={...reach(x,y-3,10),lean:-8,eye:"\
mad"};return f<13?glide(f,[0,{hx:-1,hy:3}],[4,{face:-1,hx:5,hy:1,eye:"open"}],[8,{face:-1,hx:5,hy:1,eye:"open"}],[13,on]):f<19?on:glide(f,[19,{...reach(...edge(0),10),lean:-8}],[24,
{hx:-1,hy:5}])},bg:(d,f)=>laptop(d,-5,55,keys(f,[14,1],[18,0]),f,1),fx:(d,f)=>{const k=f-18;if(k>=0&&k<5)for(const s of[-1,1])ell(d,3+s*(9+k*1.5),54-k*.5,1.4-k*.2,1.4-k*.2,DUSTY)}};
add("work","Writing the answer","Pecks it into your laptop",{len:96,item:"laptop",at:[3,55],intro:OPENS,outro:SHUTS,bg:(d,f)=>laptop(d,-5,55,1,f,1),pose:f=>{const n=tap(f,6),i=Math.
floor(f/6)%4,u=bump(f,66,70,82,87),P={...pecks([9,5,7,4][i],n),eye:"calm"};if(f<66)return P;const e=bump(f,87,89,91,95),W2={...pecks(9,e),lean:-9-3*e,eye:"mad"};return{...glide(u,[
0,W2],[1,{hx:0,hy:0,ha:0,face:.15,lean:-2}]),eye:u>.5?f>75&&f<78?"shut":"open":"calm"}}}),add("rush","Writing the answer","Pecks the keys right off",{item:"laptop",at:[3,55],intro:OPENS,
outro:SHUTS,bg:(d,f)=>laptop(d,-5,55,1,f,1),pose:f=>{const n=f%4<2?1:0;return{...pecks([9,6,4][Math.floor(f/4)%3],n),wing:.3+.12*(f%4<2?1:0),dy:0,eye:"mad"}},fx:(d,f)=>{for(let i=0;i<
4;i++){const k=(f+i*3)%12;if(k<9){const x=2+i*37%9+(i%2?.9:-1.1)*k,y=53-16*arc(k/11);part(d,l=>rect(l,x,y-1,3,2),["#8a8c9c",WHITE,WHITE],{tidy:!1})}}}});const paper=(d,k,lines2=[],on=0)=>{
const x=lerp2(4,-8,k),w=lerp2(11,4,Math.sqrt(k)),a=x+w-1;k>.04&&(part(d,l=>poly(l,[[a,55.9],[14.9,55.9],[lerp2(14.9,17.4,k),51],[a,51]]),["#d9cfae",PAPER,WHITE],{tidy:!1}),lines2.forEach(
(n,i)=>{const b=12-i-on,e=Math.max(a+2,b-13*n);for(let u=e;n>0&&u<=b;u++)(Math.round(u+on)+i*2+60)%5&&rect(d,u,52+i,1,1,i===1?"#b3afd2":"#7d78ad")})),part(d,l=>rect(l,x,51,w,5),["#\
b9ac84","#e8dfc0",WHITE],{tidy:!1})};ITEMS.scroll=(d,x,y)=>part(d,l=>{rect(l,x-5*Math.max(.4,GROWN),y-4,11*Math.max(.4,GROWN),5)},["#b9ac84","#e8dfc0",WHITE],{tidy:!1});const quill=(d,P,o,k=1)=>{
const[x,y]=tip(P);grow(d,k,x,y,l=>feather(l,x+1,Math.round(y)+9,.35,o))},BACK={hx:15,hy:8,ha:40,face:-1,eye:"shut"},NIB={hx:1,hy:9,ha:-14,lean:-6};add("scribe","Writing the answer",
"Writes with his own feather",{len:96,item:"scroll",at:[9,55],bg:(d,f)=>paper(d,1,[0,1,2].map(i=>clamp((f-i*18)/15)),22*go(f,78,92)),pose:f=>{const i=Math.min(2,f/18|0),n=(f-i*18)/
18;return f<54?{hx:1-10*(n<.85?n/.85:1-(n-.85)/.15),hy:9+i+Math.round(Math.sin(f*1.8)*.7),ha:-14,lean:-6}:glide(f,[54,{...NIB,hy:11}],[60,{hx:2,hy:1,ha:8,eye:"open"}],[66,{hx:2,hy:0,
ha:-8,eye:"half"}],[72,{hx:2,hy:0,ha:-8,eye:"half"}],[78,{...NIB,hy:13}],[90,{...NIB,hx:-9,hy:13}],[96,NIB])},held:(d,f,P,o)=>quill(d,P,o),intro:{len:46,bg:(d,f)=>paper(d,go(f,5,14)),
pose:f=>glide(f,[0,{}],[5,{...reach(11,50,-30),lean:-8}],[14,{...reach(-1,50,-30),lean:-10}],[22,BACK],[28,{...BACK,hx:16,hy:9}],[31,{hx:8,hy:3,face:-1,ha:10,eye:"wide",dy:-2,beak:0,
tail:3}],[36,{hx:4,hy:2,eye:"x",tail:-2}],[46,NIB]),held:(d,f,P,o)=>{f>27&&quill(d,P,o,ramp(f,27,31))},fx:(d,f)=>{const k=f-29;if(k>=0&&k<6)for(const[x,y,u,v]of[[52,36,1,-1],[56,41,
1.4,0],[50,32,.3,-1.3]])line(d,x+u*k,y+v*k,x+u*(k+2),y+v*(k+2),"#cfc8ff")}},outro:{len:34,bg:(d,f)=>paper(d,1-go(f,20,30)),pose:f=>glide(f,[0,NIB],[8,BACK],[12,{...BACK,hx:16,hy:9}],
[15,{...BACK,tail:2}],[20,{...reach(-1,50,-30),lean:-10}],[30,{...reach(11,50,-30),lean:-8}],[34,{}]),held:(d,f,P,o)=>{f<12&&quill(d,P,o,1-ramp(f,8,12))}}}),ITEMS.tome=(d,x,y)=>ITEMS.
book(d,x,y);const cover=k=>[2+Math.cos(Math.PI*ease(k))*12,53-Math.sin(Math.PI*ease(k))*8],BITES=[69,73,77,81];add("read","Using tools","Looks it up, and eats the page",{len:96,item:"\
tome",at:[8,55],bg:(d,f)=>book(d,2,56,1,f<48?f:20),pose:f=>{const R={hx:-5+2*wave(f,2),hy:9,ha:-26,lean:-5,ly:1,eye:"open"},G=glide(f,[52,{hx:-5,hy:9,ha:-26,lean:-5,eye:"open"}],[57,
{...reach(8,50,-40),lean:-8,eye:"half"}],[59,{...reach(8,50,-40),lean:-8,eye:"half"}],[63,{hx:2,hy:-1,ha:14,lean:3,eye:"mad"}],[67,{hx:0,hy:0,ha:4,eye:"open"}],[82,{hx:0,hy:0,ha:4,
eye:"open"}],[86,{hx:1,hy:-3,ha:34,eye:"shut"}],[89,{hx:1,hy:-3,ha:34,eye:"happy"}],[96,{hx:-5,hy:9,ha:-26,lean:-5,eye:"open"}]),c=f>67&&f<82?BITES.reduce((a,s)=>a+bump(f,s-2,s,s,s+
2),0):0;return f<52?R:{...G,beak:f>54&&f<59?.4:.35*c,ha:G.ha+7*c}},held:(d,f,P)=>{if(f<59||f>84)return;const[x,y]=tip(P),n=9-BITES.reduce((a,s)=>a+2.4*ramp(f,s,s+1),0);if(n>1.5){const h=Math.
min(Math.round(n),Math.round(55-y)),s=f>60&&f<67?0:Math.round(.7*Math.sin(f*.8));part(d,l=>{for(let j=0;j<h;j++)rect(l,x-2+Math.round(s*j/8),y+1+j,6,1)},["#d9cfae",PAPER,WHITE],{tidy:!1});
for(let i=h-2;i>0;i-=2)rect(d,x-1,y+1+i,4,1,"#a9a3c9")}},fx:(d,f,P)=>{const[x,y]=tip(P);for(const s of BITES){const k=f-s;if(k>=0&&k<7)for(const i of[-1,1])raw(d,x+i*(2+k*.6),y+3+k*
k*.4,PAPER)}},intro:{len:16,bg:(d,f)=>book(d,2,56,keys(f,[5,0],[15,1]),20),pose:f=>{const at2=k=>({...reach(Math.max(0,cover(k)[0]),cover(k)[1],-30),lean:-8,beak:.3});return f<5?glide(
f,[0,{hx:-2,hy:6}],[5,at2(0)]):glide(f,[5,at2(0)],[11,at2(.55)],[16,{hx:-5,hy:9,ha:-26,lean:-5,eye:"open"}])}}});const FOUND=["sock","key","fish","shoe"],pit=(d,k)=>{k>.1&&(ell(d,10,
56,8*k,1.6*k,INK),ell(d,10,56,6*k,.9*k,"#4a3323"))},soil=(d,k)=>{k>.1&&part(d,l=>ell(l,25,56,6*k,4*k),["#4a3323","#6b4a30","#8a5a3b"])},DIG={hx:-11,hy:26,ha:-62,lean:-18},clods=(d,f,s,n=5,dir=1)=>{
for(let i=0;i<n;i++){const k=f-s-i*3;k>0&&k<10&&rect(d,dir>0?lerp2(10,24,k/10):lerp2(24,10,k/10),53-12*arc(k/10),2,2,i%2?"#6b4a30":"#8a5a3b")}};add("dig","Using tools","Digs up wha\
t he buried",{len:96,bg:d=>{soil(d,1),pit(d,1)},pose:f=>{const g=f%48,k=bump(g,2,8,20,26),j=g>8&&g<20?Math.sin(g*1.5):0,D={...pose(DIG,k),hx:-9*k-2,hy:26*k+j,tail:2*j,eye:k>.4?"shu\
t":"calm",lx:-1};return g<27?D:f<48?{...glide(g,[27,{hx:-2}],[31,{hx:-2,hy:1,face:.3,eye:"open"}],[36,{hx:-2,hy:1,face:.3,eye:"half"}],[41,{...reach(12,40,-20),beak:1,eye:"mad"}],[
48,{hx:-2}])}:glide(g,[27,{hx:-2}],[29,{hx:-2,hy:-1,ha:10,eye:"happy"}],[32,{hx:-2,hy:-1,ha:10,eye:"happy"}],[39,STASH],[42,STASH],[48,{hx:-2}])},held:(d,f,P)=>{const g=f%48,n=f<48?
0:1;if(g>20&&g<(n?42:40)){const[x,y]=tip(P),t=layer();grow(t,n?1-ramp(g,39,42):1,x,y+9,l=>ITEMS[FOUND[n]](l,x,y+9));for(let i=0;i<104*(g<27?76:80);i++)t[i]&&(d[i]=t[i])}},fx:(d,f)=>{
const g=f%48;if(clods(d,g,6),f<48&&g>=40&&g<46){const y=46+(g-40)**2*.7;ground(d,l=>ITEMS.sock(l,11,y+4))}},intro:{len:26,bg:(d,f)=>{soil(d,go(f,10,24)),pit(d,go(f,6,22))},pose:f=>{
const j=f>6&&f<21?Math.sin(f*1.5):0;return{...glide(f,[0,{}],[3,{...reach(10,48,-30),eye:"open"}],[7,DIG],[20,DIG],[26,{hx:-2}]),tail:2*j,hy:glide(f,[0,{}],[7,DIG],[20,DIG],[26,{}]).
hy+2*j}},fx:(d,f)=>clods(d,f,5,4)},outro:{len:26,bg:(d,f)=>{soil(d,1-go(f,4,18)),pit(d,1-go(f,8,20))},pose:f=>{const s=f>3&&f<17?Math.sin(f*1.6):0;return{...glide(f,[0,{hx:-2}],[4,
{face:-1,hx:5,eye:"open"}],[15,{face:-1,hx:5,eye:"half"}],[19,{hx:-3,hy:2}],[26,{}]),l1x:6*s,l1y:-2*Math.abs(s),l2y:-4*bump(f,18,20,21,22),l2x:-7*bump(f,17,20,23,26)}},fx:(d,f)=>{clods(
d,f,2,4,-1),dust(d,f-21,11,5)}}}),add("fetch","Using tools","Pulls it out of a hat box",{item:"note",at:[8,55],pose:f=>({hx:-4+2*wave(f,1),hy:8,ha:-20,lean:-4,ly:1,eye:"open"}),always:1,
fx:d=>ITEMS.note(d,8,55)}),delete A.fetch;const wrench=(d,x,y,a=0)=>{const c=Math.cos(a),s=Math.sin(a),at2=(u,v)=>[x-u*c+v*s,y-u*s-v*c];part(d,l=>{line(l,...at2(-1,0),...at2(9,0),GREY[1],
2),poly(l,[at2(8,-3),at2(12,-3),at2(13,-1),at2(10,0),at2(13,1.6),at2(12,3.6),at2(8,3)],GREY[1])},GREY,{tidy:!1})};ITEMS.wrench=(d,x,y)=>wrench(d,x+5,y-2);const screw=(d,x,up,f=0)=>{
if(up<=0)return;const h=Math.round(5*up),y=57-h;h>1&&part(d,l=>rect(l,x,y+1,2,h-1,"#8d97a8"),["#8d97a8"],{tidy:!1});for(let i=2;i<h;i+=2)rect(d,x,y+i,2,1,"#565f70");part(d,l=>rect(
l,x-2,y-1,6,2,"#c4ccd8"),["#c4ccd8"],{tidy:!1}),put(d,x+[0,1,2,1][Math.floor(f/2)%4],y-1,"#565f70")},TURNS=[[16,24],[30,38],[44,52]],tight=f=>1-TURNS.reduce((n,[a,b])=>n+go(f,a,b),
0)/3,wound=f=>TURNS.reduce((n,[a,b])=>n+(f>=a&&f<b+4?go(f,a,b)*(1-go(f,b,b+4)):0),0),NUT=f=>{const w=wound(f);return{...reach(12-1.5*w,50.5+3.4*(1-tight(f)),-38),lean:-8-3*w,eye:w>
.1&&w<.95?"shut":"open",sq:w>.5?.5:0}},SAT={by:6,tuck:1,hy:-1,ha:6};add("mend","Using tools","Fixes it, more or less",{len:128,item:"wrench",at:[8,56],bg:(d,f)=>{screw(d,1,f<56?tight(
f):0,f<56?wound(f)*8:0),screw(d,52,Math.min(1.15*go(f,66,69),1)*(1-go(f,96,100)))},pose:f=>f<10?glide(f,[0,{hy:3,eye:"open"}],[10,NUT(10)]):f<56?NUT(f):glide(f,[56,NUT(55)],[61,{hy:-3,
ha:10,eye:"happy"}],[67,{hy:-3,ha:10,eye:"happy"}],[70,{hy:-4,dy:-1,eye:"wide"}],[75,{face:-1,hx:5,hy:2,eye:"wide"}],[84,{face:-1,hx:5,hy:2,eye:"half"}],[90,{eye:"half"}],[94,{dy:-3,
eye:"half"}],[98,{...SAT,by:8,eye:"shut"}],[102,{...SAT,eye:"calm"}],[118,{...SAT,eye:"calm"}],[128,{hy:3,eye:"open"}]),held:(d,f,P)=>{const[x,y]=tip(P),w=f<56?wound(f):0;mirrored(
d,x,P.face<0,l=>wrench(l,x,y,f<58?.25-.5*w:.1))},fx:(d,f,P)=>{f>66&&f<74&&lines(d,P,f-60)},intro:{len:18,bg:(d,f)=>{screw(d,1,go(f,8,12)),f<7&&ITEMS.wrench(d,8,56)},pose:f=>glide(f,
[0,{}],[6,{...reach(13,53,-30),lean:-9}],[8,{...reach(13,53,-30),lean:-9}],[12,{hy:0,eye:"wide"}],[18,{hy:3,eye:"open"}]),held:(d,f,P)=>{if(f>6){const[x,y]=tip(P);wrench(d,x,y,.1)}}},
outro:{len:10,bg:(d,f)=>{f>6&&ITEMS.wrench(d,8,56)},pose:f=>glide(f,[0,{hy:3,eye:"open"}],[6,{...reach(13,53,-30),lean:-9}],[10,{}]),held:(d,f,P)=>{if(f<7){const[x,y]=tip(P);wrench(
d,x,y,.1)}}}}),add("wave","Needs you","Waves a wing",{pose:f=>({wing:.85+.16*Math.sin(TAU*f/8),far:.01,face:.1,lean:4,eye:f%48<30?"happy":"open"})}),add("honk","Needs you","HONK",{
len:56,pose:f=>plus(honking(f,6,24),honking(f,26,42)),fx:(d,f,P)=>{P.beak>.5&&lines(d,P,f),shout(d,-12,10,"HONK!",Math.min(ramp(f,8,12),1-ramp(f,44,50)))}}),A.honk.pose=f=>f<25?honking(
f,6,24):honking(f,26,44),add("ask","Needs you","Has a question",{pose:f=>({...breathe(f),ha:14*flip(f,24,8),eye:"open"}),fx:(d,f,P)=>bubble(d,3,0,11,11,(x,y)=>word(d,x+4,y+3,"?","#\
5b55a0"),1)}),add("knock","Needs you","Pecks at the screen",{len:48,pose:f=>{const k=[6,12,18].some(s=>f>=s&&f<s+3)?1:0;return{level:1,face:0,hy:4+3*k,hx:-2,ha:0,beak:0,sq:k,eye:f>
22&&f<44?"open":"mad",lx:f>24?flip(f,10):0}},fx:(d,f)=>{for(const s of[6,12,18]){const k=f-s;if(k>=0&&k<4)for(const[i,j]of[[-6,4],[6,4],[-7,0],[7,0],[0,7]])raw(d,22+i*(1+k*.15),36+
j*(1+k*.15),WHITE)}}}),add("mine","Needs you","Has your pointer",{pose:f=>({...step(f,1.1,12,3),hy:-1+(f%6<3?1:0),ha:6,tail:1.4*wave(f,4),eye:"happy",lean:3}),held:(d,f,P)=>{const[
x,y]=tip(P);pointer(d,x,y-2)},speed:1.1}),ITEMS.popper=(d,x,y,k=1)=>{part(d,l=>poly(l,[[x-2,y+.9],[x+2,y+.9],[x+4,y-9],[x-4,y-9]]),["#a83a72","#e85fa0","#ffb0d4"],{tidy:!1}),line(d,
x-3,y-5,x+3,y-7,GOLD[1]),rect(d,x-4,y-10,9,1,k?GOLD[2]:INK)};const cord=(d,x,y)=>{line(d,9,54,x,y,WHITE),rect(d,x-1,y-1,2,2,REDS[1])},burst=(d,k,x,y)=>{if(!(k<0||k>26)){k<3&&star(d,
x,y-2,3,"#fff1a8");for(let i=0;i<26;i++){const a=-72+(hash(i)-.5)*100,v=1.6+hash(i+40)*2.2,t=Math.min(k,20),u=x+Math.cos(a*DEG)*v*t*.75,w=y+Math.sin(a*DEG)*v*t*.85+t*t*.075;k<20+hash(
i+9)*6&&rect(d,u,Math.min(55,w),i%3?2:1,i%3?1:2,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5])}}};add("party","Done","Sets off a party popper",{len:56,once:1,item:"poppe\
r",at:[6,55],pose:f=>{if(f<12)return glide(f,[0,{...reach(18,48,-10),lean:4,eye:"mad"}],[2,{hx:4,hy:2,lean:10,eye:"mad"}],[4,{hx:6,hy:-5,lean:10,beak:1,wing:.7,dy:-3,eye:"wide"}],[
12,{eye:"wide"}]);const j=[[14,28],[30,44]].map(([a,b])=>f>a&&f<b?arc((f-a)/(b-a)):0).reduce((a,b)=>a+b);return{dy:-13*j,by:f>10&&f<14||f>44&&f<48||f>27&&f<31?2:0,wing:j>0?.75+.3*Math.
sin(f*1.6):0,l1y:2*j,l2y:2*j,ha:14*j,beak:j>.3?1:0,eye:j>0?"happy":"calm"}},bg:(d,f)=>ITEMS.popper(d,6,55,f<2),fx:(d,f,P)=>{f<3&&cord(d,...tip(P)),burst(d,f-2,6,45)},intro:{len:14,
bg:d=>ITEMS.popper(d,6,55),pose:f=>glide(f,[0,{}],[5,{...reach(11,53,-30),lean:-8}],[7,{...reach(11,53,-30),lean:-8}],[14,{...reach(18,48,-10),lean:4,eye:"mad"}]),fx:(d,f,P)=>{f>4&&
cord(d,...tip(P))}},outro:{len:2,pose:()=>({}),bg:d=>ITEMS.popper(d,6,55,0)},back:"spent"}),ITEMS.spent=(d,x,y)=>ITEMS.popper(d,x,y,0),add("dance","Done","Waddle dance",{len:48,pose:f=>{
const s=wave(f,4),u=wave(f,2);return{lean:7*s,l1y:Math.min(0,4*s),l2y:Math.min(0,-4*s),hx:2*u,ha:-8*u,wing:.2+.16*Math.abs(s),face:f<24?1-2*go(f,18,24):-1+2*go(f,42,48),eye:"happy"}},
fx:(d,f)=>{for(const[x,o]of[[4,0],[62,24]]){const k=(f+o)%48;k<36&&art(d,x+2*Math.sin(k/5),22-k/2,[".##",".#.",".#.","##.","##."],{"#":o?"#b496f5":"#ffd166"})}}});const medal=(d,x,y)=>part(
d,l=>ell(l,Math.round(x)+.5,Math.round(y)+.5,3,3),GOLD),ribbon=(d,x,y)=>{curve(d,[[x,y-2],[x-4,y-7],[x-1,y-11],[x,y-11]],2,2,"#d62f3f"),curve(d,[[x,y-11],[x+1,y-11],[x+4,y-7],[x,y-
2]],2,2,"#a81b2c"),medal(d,x,y)},hoop=(d,f,P,front)=>{const k=(f-21)/11,[nx,ny]=along(neck(P),.3),x=lerp2(17,nx,ease(ramp(k,0,.7))),y=lerp2(16,ny,k)-22*arc(k*.86),r=lerp2(3,8,ramp(
k,.1,.6));for(let i=0;i<=24;i++){const a=Math.PI*i/24;rect(d,x+Math.cos(a)*r,y+(front?1:-1)*Math.sin(a)*2.6,2,2,front?"#d62f3f":"#a81b2c")}front&&medal(d,x-r*.4,y+5)},worn=(d,f,P)=>{
const p=neck(P),[ax,ay]=along(p,.5),[bx,by]=along(p,.16),s=P.face<0?-1:1,x=bx-5*s,y=by+1;curve(d,[[ax+4*s,ay-1],[ax+2*s,ay+4],[bx-s,by+1],[x,y]],2,2,"#d62f3f"),medal(d,x,y+3)},PROUD={
lean:12,hy:-4,hx:2,ha:14,eye:"shut"};add("proud","Done","Wins a medal, allegedly",{len:96,pose:f=>({...glide(f,[54,PROUD],[62,{hx:5,hy:9,ha:-62,lean:8,eye:"open"}],[76,{hx:5,hy:9,ha:-62,
lean:8,eye:"half"}],[84,PROUD],[96,PROUD]),...f<54?breathe(f):{},beak:f>62&&f<76&&f%5<2?.5:0}),intro:{len:38,pose:f=>glide(f,[0,{}],[8,STASH],[11,STASH],[18,{hy:5,hx:-1,ha:-12}],[21,
{hy:-5,ha:34,beak:.6,eye:"open",ly:-1}],[28,{hy:4,ha:8,eye:"open",ly:-1}],[33,{hy:-4,ha:6,eye:"shut"}],[38,PROUD]),held:(d,f,P)=>{if(f>8&&f<21){const[x,y]=tip(P);grow(d,ramp(f,8,11),
x,y,l=>ribbon(l,x,y+11))}},bg:(d,f,P)=>{f>=21&&f<33&&hoop(d,f,P,0)},fx:(d,f,P)=>{f>=21&&f<33&&hoop(d,f,P,1)},neck:(d,f,P)=>{f>=33&&worn(d,f,P)}},outro:{len:33,pose:f=>glide(f,[0,PROUD],
[7,{...reach(24,47,-70),lean:4,eye:"half"}],[14,{hx:0,hy:0,ha:14,eye:"calm"}],[22,STASH],[25,STASH],[33,{}]),held:(d,f,P)=>{if(f>8&&f<25){const[x,y]=tip(P);grow(d,1-ramp(f,22,25),x,
y,l=>ribbon(l,x,y+11))}},neck:(d,f,P)=>{f<=8&&worn(d,f,P)}},neck:worn,fx:(d,f,P)=>{const[x,y]=along(neck(P),.16);f%24<8&&star(d,x-6,y+3,f%24>2&&f%24<6?2:1)}}),add("tantrum","Someth\
ing failed","Throws a tantrum",{len:48,pose:f=>{const s=wave(f,6);return{hx:-5,hy:5+s,lean:-8,beak:f%16<10?1:.2,wing:.9+.15*s,l1y:Math.min(0,4*wave(f,6)),l2y:Math.min(0,-4*wave(f,6)),
eye:"mad"}},fx:(d,f,P)=>{f%16<10&&lines(d,P,f),smoke(d,f,25,24)}}),add("dizzy","Something failed","Sees stars",{pose:f=>({by:6,hx:-1+3*wave(f,2),hy:9+Math.round(wave(f,4)),ha:10*wave(
f,2,.2),beak:.5,wing:-.1,eye:"x"}),fx:(d,f,P)=>stars3(d,f,24+P.hx,20+P.hy)}),add("faint","Something failed","Faints",{len:64,once:1,hold:0,pose:f=>{const k=go(f,8,16),b=go(f,50,62),
q=k*(1-b);return{rot:178*DEG*q,dy:3*q-9*arc(clamp((f-8)/8))*(f<16?1:0)-9*arc(b),wing:.5*q,l1y:4*bump(f,24,27,28,31)*-1,eye:f<8?"wide":f<54?"x":"calm",beak:q*.5,hy:14*q,hx:2*q,noshadow:0}},
fx:(d,f)=>dust(d,f-16,38,16)}),add("sulk","Something failed","Sulks",{pose:f=>({by:6,face:-1,hx:6,hy:12+(wave(f,1)>.4?1:0),ha:-10,eye:f%48>36&&f%48<40?"shut":"sad"}),fx:(d,f)=>{const n=Math.
floor(f/6)%2,S=[[25,16],[36,11],[40,17],[28,22],[24,13],[38,20],[31,9],[27,19],[41,13],[33,23],[26,11],[37,16]].map(([x,y],i)=>[x+(hash(i+n*20)-.5)*3,y+(hash(i+9+n*20)-.5)*3]);part(
d,l=>S.forEach((p,i)=>i&&line(l,...S[i-1],...p)),["#cfc8ff"],{tidy:!1})}}),add("sleep","Asleep","Head under his wing",{len:96,pose:f=>({by:6,sq:wave(f/2,2)>.2?1:0,tuck:1,face:-1,hx:12,
hy:13+(wave(f/2,2)>.2?1:0),ha:30,eye:"shut"}),fx:(d,f,P,o)=>zz(d,f%48,wears(o).some(k=>HATS[k])?21:30,26)}),add("oneleg","Asleep","Sleeps on one leg",{len:96,pose:f=>({l2y:-5,l2x:3,
l1x:-4,lean:2*wave(f/2),tuck:1,hx:11,hy:10,face:-1,ha:26,eye:"shut",sq:wave(f/2,2)>.2?1:0}),fx:(d,f)=>zz(d,f%48,20,22)}),add("wake","Waking up","Shoots up",{once:1,pose:f=>{const k=1-
go(f,3,8),j=f>4&&f<16?arc((f-4)/12):0;return{by:6*k,tuck:+(k>.7),face:1-2*k,hx:12*k,hy:13*k-3*bump(f,6,9,24,34),ha:30*k,dy:-8*j,wing:.8*j,beak:j>.2?1:0,eye:f<4?"shut":f<30?"wide":"\
calm",lx:f>18?flip(f,5,2):0}},fx:(d,f,P)=>{f>6&&f<14&&lines(d,P,f)}}),add("stretch","Waking up","Has a long stretch",{len:64,once:1,pose:f=>{const k=1-go(f,4,16),a=bump(f,18,26,36,
42),b=bump(f,40,48,54,62);return{by:6*k,tuck:+(k>.7),face:1-2*k,hx:12*k-5*a,hy:13*k+8*a-4*b,ha:30*k+20*b,lean:-10*a+6*b,l1x:9*a,l1y:-2.4*a,wing:.9*b,beak:b*.8,eye:f<14||a>.4||b>.4?
"shut":"calm"}}}),add("hearts","You click","Likes you, secretly",{once:1,pose:f=>{const k=bump(f,2,8,34,44);return{face:1-.85*k,ha:8*k,hy:1*k,tail:k*2*Math.sin(f),eye:k>.5?"happy":
"calm"}},fx:(d,f)=>hearts(d,f,24,12)}),add("nuzzle","You click","Leans in",{once:1,pose:f=>{const k=bump(f,2,10,34,44);return{hx:(-7+2*Math.sin(f/2.5))*k,hy:6*k,ha:16*k,lean:-6*k,eye:k>
.4?"happy":"calm"}},fx:(d,f)=>hearts(d,f,14,22,2,14)}),add("ruffle","You keep clicking","All ruffled",{len:48,once:1,pose:f=>{const k=bump(f,0,4,32,42),s=Math.sin(f*2.2)*k;return{lean:5*
s,hx:2*s,wing:.35*k+.12*s,sq:-k,tail:2*s,eye:k>.3?"mad":"calm",beak:k>.5&&f%10<5?.8:0}},fx:(d,f,P,o)=>{for(let i=0;i<4;i++)plume(d,f-6-i*4,42+i*3,30+i%2*3,1,o)}}),add("snap","You k\
eep clicking","Snaps at you",{len:40,once:1,pose:f=>{const k=[6,16,26].map(s=>bump(f,s,s+2,s+3,s+7)).reduce((a,b)=>Math.max(a,b));return{hx:-10*k,hy:4+4*k-4*ramp(f,32,39),ha:6*k,lean:-10*
k,beak:f%10===7?1:f%10>7?0:.7*k,wing:.3*k,eye:f<34?"mad":"calm"}}}),add("drag","You pick it up","Flaps and kicks",{pose:f=>({dy:-8,rot:6*DEG*wave(f,2),wing:.6+.4*wave(f,6),l1x:2*wave(
f,4),l2x:-2*wave(f,4),l1y:3+wave(f,4),l2y:3-wave(f,4),hy:-2,beak:f%16<8?.8:0,eye:"wide",lx:flip(f,12),noshadow:1})}),add("fall","You pick it up","Forgets he can fly",{pose:f=>({dy:-8,
rot:-14*DEG,wing:1.05+.1*wave(f,8),l1y:3,l2y:4,l1x:3,beak:1,eye:"wide",hy:-1,noshadow:1})}),add("splat","Getting around","Meets the window",{len:48,once:1,hold:1,pose:f=>{const k=go(
f,0,7),b=bump(f,0,2,4,9),F=FLY(3),j=f>12?Math.sin(f*.9)*.6:0;return{dx:lerp2(0,-9,k),dy:lerp2(F.dy,-9,k),rot:74*DEG*k+j*DEG,sq:3*b,hx:lerp2(F.hx,-1,k)+5*b,hy:lerp2(F.hy,15,k),ha:-26*
k,face:1,wing:lerp2(.5,.3,k)+.5*b+.06*j,far:0,beak:lerp2(0,.6,b),l1x:lerp2(F.l1x,1,k),l2x:lerp2(F.l2x,3,k),l1y:-5+6*k,l2y:-5+7*k,eye:f<3?"wide":"x",noshadow:1}},fx:(d,f,P,o)=>{for(let i=0;i<
3;i++)plume(d,f-1-i*2,26+i*6,22+i%2*6,i%2?1:.6,o);f>9&&stars3(d,f,31,10)}}),add("land","You pick it up","Lands on his belly",{once:1,pose:f=>{const k=1-go(f,16,26);return{dy:f<2?-4:
0,by:6*k,hy:20*k*(f<2?.5:1),hx:-7*k,wing:.5*(1-go(f,2,10)),eye:f<14?"x":f<30?"wide":f<44?"mad":"calm",lean:f>28&&f<40?4*Math.sin(f*2):0,face:1}},fx:(d,f)=>dust(d,f-1,36,16)}),add("\
walk","Getting around","Waddles",{len:48,speed:1.2,pose:f=>{const g=f%8,t=g<3?-2*ease(g/3):-2+2*(g-3)/5;return{...step(f,1.2,16,4),lean:3*wave(f,3),hx:t,by:f%8<2?1:0,tail:wave(f,3)}}}),
add("run","Getting around","Runs at someone",{len:48,speed:2.8,pose:f=>({...step(f,2.4,8,5),dy:f%4<2?-1:0,hx:-5,hy:7,lean:-8,wing:.55+.3*wave(f,6),beak:f%24<12?1:.2,eye:"mad"}),fx:(d,f)=>{
for(const o of[0,6]){const k=(f+o)%12;k<7&&ell(d,52+k*2.4,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("sneak","Getting around","Sneaks",{len:48,speed:.6,pose:f=>({...step(f,.6,24,6),hx:-6+
wave(f,2),hy:12,lean:-6,by:2,eye:f%48>20&&f%48<34?"open":"calm",lx:f%48>26?1:-1})}),add("jump","Getting around","Jumps",{len:32,once:1,pose:f=>{const j=f>6&&f<22?arc((f-6)/16):0;return{
by:3*bump(f,0,4,5,7)+3*bump(f,21,23,24,30),hy:2*bump(f,0,4,5,8),dy:-20*j,dx:0,lean:f<14?8*j:-6*j,wing:f>5&&f<23?.5+.5*Math.sin((f-6)*1.2):0,l1y:3*j,l2y:3*j,l1x:3*j,eye:j?"open":"ca\
lm"}},fx:(d,f)=>dust(d,f-22,38,10)});const FLY=f=>{const s=Math.sin(TAU*f/12);return{dy:-12-Math.round(2*s),lean:0,hx:-7,hy:9,wing:.45+.6*s,l1x:9,l2x:13,l1y:-5,l2y:-5,noshadow:1}};
add("fly","Getting around","Flies",{len:48,speed:3.4,pose:f=>({...FLY(f),eye:"calm"})}),add("glide","Getting around","Glides",{len:48,speed:3,pose:f=>({...FLY(3),dy:-12+Math.round(
wave(f,1)),wing:.5+.03*wave(f,2),rot:3*DEG*wave(f,1),eye:"happy"})}),add("roof","Getting around","Sits up there",{len:96,pose:f=>({by:6,...breathe(f),hy:0,face:keys(f,[0,1],[20,1],
[26,.1],[54,.1],[60,-1],[86,-1],[94,1]),ha:0,ly:1,eye:f>40&&f<43?"shut":"open"})}),add("over","Looking after him","Peeks over the edge",{len:256,about:"Quiet hours: a periscope wit\
h a beak",pose:f=>({level:1,...glide(f,[0,{sunk:35,face:1}],[16,{sunk:35,face:1}],[30,{sunk:23,face:1,eye:"open"}],[58,{sunk:23,face:1,eye:"open"}],[74,{sunk:23,face:-1,eye:"open"}],
[98,{sunk:23,face:-1,eye:"half"}],[112,{sunk:14,face:-.6,eye:"open"}],[122,{sunk:12,face:0,eye:"open"}],[130,{sunk:12,face:0,eye:"wide"}],[140,{sunk:12,face:0,eye:"wide"}],[145,{sunk:36,
face:0,eye:"wide"}],[176,{sunk:36,face:-1}],[192,{sunk:23,face:-1,eye:"half"}],[214,{sunk:23,face:-1,eye:"half"}],[221,{sunk:23,face:0,eye:"open"}],[232,{sunk:23,face:0,eye:"open"}],
[238,{sunk:23,face:-1,eye:"half"}],[256,{sunk:35,face:.9}])}),intro:{len:26,pose:f=>({level:f>14,...glide(f,[0,{}],[6,{face:-1,eye:"open"}],[11,{face:-1,eye:"open"}],[16,{face:1,hy:-1,
eye:"open"}],[19,{face:1,hy:2,by:2,eye:"shut"}],[26,{sunk:35,face:1,eye:"shut"}])})},outro:{len:16,pose:f=>glide(f,[0,{sunk:35,face:1,eye:"open"}],[11,{hy:-2,face:1,eye:"open"}],[16,
{}])}}),add("peek","Getting around","Peeks round the corner",{len:96,pose:f=>{const k=bump(f,8,20,70,80);return{hx:lerp2(4,-9,k),hy:lerp2(8,5,k),ha:12*k,lean:-4*k,by:2,eye:f>40&&f<
43?"shut":k>.5?"open":"calm",lx:k>.8?flip(f,14):0}}});const inBeak=(n,k=1)=>(d,f,P,o)=>{const[x,y]=tip(P);hold(d,o?.item||n,x+1,y,k,8)};add("carry","Bringing you things","Brings yo\
u something",{speed:1.2,pose:f=>({...A.walk.pose(f),ha:4}),held:inBeak("gift")}),add("give","Bringing you things","Puts it down, unwillingly",{len:64,once:1,keep:1,pose:f=>{const k=bump(
f,6,16,26,34),t=bump(f,36,40,44,50);return{...pose({hx:-6,hy:15,ha:-18,lean:-10},Math.max(k,t*.8)),beak:f>18&&f<26?.5:0,face:1,eye:t>.3?"mad":"calm"}},held:(d,f,P,o)=>{f<20&&inBeak(
"gift",1-go(f,13,20))(d,f,P,o)},fx:(d,f,P,o)=>{f>19&&ITEMS[o?.item||"gift"](d,8,55)}}),add("take","Bringing you things","Picks it up",{len:32,once:1,keep:1,pose:f=>{const k=bump(f,
2,12,16,28);return{...pose({hx:-6,hy:15,ha:-18,lean:-10},k),beak:f>6&&f<14?.7:0}},held:(d,f,P,o)=>{f>13&&inBeak("gift",go(f,13,20))(d,f,P,o)},fx:(d,f,P,o)=>{f<14&&ITEMS[o?.item||"g\
ift"](d,8,55)}});const meal=(id,name,item,size)=>add(id,"Eating",name,{len:72,once:1,item,at:[8,55],pose:(f,o)=>{const n=Math.max(CROUCH*(given(o)?go(f,0,6):1)*(1-go(f,38,46)),...[
4,18,32].map(s=>bump(f,s,s+4,s+5,s+10)));return{...pose({hx:-5,hy:17,ha:-46,lean:-10},n),beak:n>.8?.6:f%14>9&&f<50&&f%4<2?.35:0,hy:17*n-3*bump(f,48,53,58,66),ha:-46*n+30*bump(f,48,
53,58,66),eye:f>46?"happy":"calm"}},fx:(d,f)=>{bitten(d,item,8,55,f<8?1:f<22?.7:f<36?.4:0);for(const s of[8,22,36]){const k=f-s;if(k>=0&&k<7)for(const i of[-1,0,1])raw(d,8+i*(2+k),
50-5*arc(k/7)+k*.6,size)}}});meal("eat","Eats some bread","bread","#e6b06a"),meal("eat-corn","Eats a corn cob","corn","#ffc94d"),meal("eat-grass","Eats grass","grass","#46b06a"),meal(
"eat-fish","Eats a fish","fish","#a9d1ff");for(const k of["eat","eat-corn","eat-grass","eat-fish"])A[k].back="gone";ITEMS.gone=()=>{},ITEMS.pail=(d,x,y)=>{part(d,l=>rect(l,x-4,y-7,
9,8),["#8a8c9c","#c3c6d4","#eef0f8"],{tidy:!1}),rect(d,x-4,y-6,9,2,"#5a5b67"),line(d,x-5,y-9,x+5,y-9,"#5a5b67")};const pool=(d,k)=>{k>.05&&(ell(d,6,56,11*k,1.8*Math.min(1,k*1.6),"#\
3568b8"),ell(d,6,55.6,9*k,Math.min(1,k*1.6),"#7cc7ff"))},LEAK=[0,9,17,24],leaked=f=>LEAK.reduce((n,s)=>n+go(f,s+8,s+13)/4,0);add("drink","Eating","Drinks what drips down",{len:72,once:1,
keep:1,bg:(d,f)=>pool(d,1-.35*go(f,14,24)-.65*go(f,40,56)),pose:f=>{const a=bump(f,8,14,18,24)+bump(f,34,40,44,50),b=bump(f,22,27,30,35)+bump(f,48,53,56,62);return{...pose({hx:-7,hy:18,
ha:-34,lean:-9},a),hy:18*a-3*b,ha:-34*a+46*b,beak:a>.8?.3:0,eye:a+b>.5?"shut":"calm"}},fx:(d,f)=>{for(const s of[14,40]){const k=f-s;k>0&&k<8&&(raw(d,3-k,55,WHITE),raw(d,9+k,55,WHITE))}},
intro:{len:38,bg:(d,f)=>pool(d,leaked(f)),pose:f=>({hx:-2*bump(f,4,8,32,38),hy:3*bump(f,4,8,32,38)*Math.abs(Math.sin(f*.37)),ha:12*bump(f,0,3,5,8),ly:LEAK.some(s=>f>=s&&f<s+5)?-1:1,
lx:-1,eye:"open"}),fx:(d,f)=>{for(const s of LEAK){const k=f-s;if(k>=0&&k<9)drop(d,6,-18+73*(k/9)**1.5);else if(k>=9&&k<13)for(const u of[-1,1])raw(d,6+u*(k-7),54-3*arc((k-9)/4),WHITE)}}},
outro:{len:1,pose:()=>({})}}),add("hungry","Hungry","Asks for bread",{len:96,pose:f=>{const k=bump(f,48,54,78,86);return{...breathe(f),face:1-.9*k,hy:1+2*k,beak:f>8&&f<44&&f%12<5?.7:
0,ha:f<46?10:0,eye:k>.5?"open":f<46?"sad":"calm"}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(d,-4,2,17,13,(x,y)=>ITEMS.bread(d,x+8,y+9),k)}}),add("tummy","Hun\
gry","His tummy rumbles",{len:48,pose:f=>({sq:(f>8&&f<24?Math.sin(f*2.4):0)>0?1:0,face:-1+2*(1-bump(f,4,10,34,44)),hx:4*bump(f,4,10,34,44),hy:12*bump(f,4,10,34,44),ly:1,eye:f>10&&f<
36?"open":"sad"}),fx:(d,f)=>{for(const s of[8,14,20]){const k=f-s;if(k>=0&&k<6)for(const[x,r]of[[16-k,[".#","#.",".#"]],[60+k,["#.",".#","#."]]])art(d,x,42,r,{"#":"#cfc8ff"})}}}),add(
"wilt","Hungry","Wastes away, allegedly",{len:112,once:1,pose:f=>{const k=bump(f,4,18,94,106),p=bump(f,58,60,74,76),m=bump(f,26,32,44,50);return{...pose({by:5,hx:-7,hy:21,wing:-.12},
k),ha:-4*k+16*m,beak:m*.7,eye:p>.5?"open":f>80&&f<96?"mad":m>.2?"sad":k>.5?"shut":"calm",lx:p>.5?-1:0,wing:-.12*k+.5*bump(f,8,12,16,22),tail:0}},fx:(d,f,P)=>{if(dust(d,f-17,36,18),
f>32&&f<45){const[x,y]=tip(P),k=f-32;y+3+k<55&&drop(d,x-2,y+3+k)}}}),ITEMS.bowl=(d,x,y)=>{part(d,l=>poly(l,[[x-7,y-5],[x+8,y-5],[x+5,y+.9],[x-4,y+.9]]),REDS,{tidy:!1}),rect(d,x-5,y-
5,12,1,INK)},add("beg","Hungry","Bangs his empty bowl",{len:48,item:"bowl",at:[7,55],bg:(d,f)=>{const k=[4,12,20].map(s=>f>=s&&f<s+6?arc((f-s)/6):0).reduce((a,b)=>a+b);part(d,l=>poly(
l,[[0,50-k*5],[15,50-k*5],[12,55.9-k*5],[3,55.9-k*5]]),REDS,{tidy:!1}),rect(d,2,50-k*5,12,1,INK)},pose:f=>{const k=[4,12,20].map(s=>f>=s-3&&f<s+4?arc((f-s+3)/7):0).reduce((a,b)=>a+
b),l=bump(f,26,31,40,46);return{hx:-4,hy:10+5*k-8*l,ha:-30+30*l,lean:-6,face:1-.9*l,eye:l>.5?"open":"mad"}}}),add("full","Looking after him","Full and happy",{len:96,pose:f=>({by:6,
sq:-1+(wave(f/2,2)>.2?1:0),hy:4,hx:2,eye:"happy",wing:f>40&&f<64?.08+.06*Math.sin(f):0,beak:f>78&&f<84?.8:0}),fx:(d,f,P)=>{if(f>78&&f<90){const[x,y]=tip(P),k=f-78;part(d,l=>ell(l,x-
2-k*.8,y-k*1.2,1.5+k*.1,1.5+k*.1),["#8fdc95"],{tidy:!1})}}}),add("ball","Looking after him","Plays football",{len:116,once:1,item:"ball",at:[14,55],pose:f=>{const k=bump(f,12,16,18,
24),h=bump(f,48,52,54,60),t=bump(f,72,76,84,92);return{l2x:-6*k+3*bump(f,8,12,13,15),l2y:-3*k,lean:8*k,hy:-4*h+0,hx:-3*h,ha:16*bump(f,26,40,60,70),wing:.3*k+.9*t,beak:t>.5?1:0,eye:t>
.3?"happy":"open",ly:f>20&&f<60?-1:0}},fx:(d,f)=>{const p=f<15?[14,55,0]:f<50?[lerp2(14,11,(f-15)/35),55-60*arc((f-15)/37),f/4]:f<72?[lerp2(11,-8,(f-50)/22),keys(f,[50,22],[58,12],
[72,55]),f/4]:f<88?[-8,55-4*arc(clamp((f-72)/8)),18]:[lerp2(-8,14,go(f,88,112)),55,lerp2(18,23.5,go(f,88,112))];ITEMS.ball(d,p[0],p[1],f<15?0:p[2])}}),add("grow","Looking after him",
"Grows a little",{len:56,once:1,pose:f=>{const k=bump(f,4,20,40,52),s=f>6&&f<30?Math.sin(f*2):0;return{sq:-2*k,hy:-5*k,by:0,wing:k*.5+.1*s,ha:20*k,eye:k>.4?"happy":"open"}},fx:(d,f)=>{
for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,38+26*Math.cos(i*2.4),52-k*2.2,k>5&&k<12?1:0)}confetti(d,f,38,12,28)}});const tied=d=>{rect(d,14,25,2,6,REDS[1]),rect(d,14,30,
2,1,REDS[0]),part(d,l=>{for(const k of[-1,1])poly(l,[[15,23.4],[15+k*4.4,20],[15+k*4.4,25.6]])},REDS,{tidy:!1}),rect(d,14,22,2,2,REDS[2])},strand=(d,x,y,f,k)=>{const l=5*k;for(const s of[
-1,1])for(let i=0;i<l;i++)rect(d,x+s*i*1.2,y+i*.9+Math.sin(f*.9+i)*1.2,2,2,REDS[i%3?1:2])},SITS={by:6,hy:3};add("quiet","Looking after him","Ties his beak shut",{len:96,pose:f=>({...SITS,
...breathe(f),eye:f>40&&f<46?"half":f%48<8?"shut":"calm",beak:0}),onHead:d=>tied(d),intro:{len:38,pose:f=>{const w=f>21&&f<34?Math.sin(f*1.5):0;return{...glide(f,[0,{}],[8,{...STASH,
by:2}],[11,{...STASH,by:2}],[19,{by:4,hy:1}],[38,SITS]),...w?{face:1-.5*Math.abs(w),hx:2.5*w,eye:"shut"}:{}}},held:(d,f,P)=>{if(f>8&&f<31){const[x,y]=tip(P);strand(d,x+1,y,f,ramp(f,
8,11)*(1-ramp(f,26,32)))}},onHead:(d,X,f)=>{f>23&&grow(d,ramp(f,23,32),15,28,l=>tied(l))}}});const mirrored=(d,x,on,fn)=>{if(!on)return fn(d);const t=layer(),c=Math.round(x)+16;fn(
t);for(let y=0;y<80;y++)for(let q=0;q<104;q++){const v=t[y*104+q],m=2*c-q;v&&m>=0&&m<104&&(d[y*104+m]=v)}},FLOCK=[[56,0],[67,1],[78,2]],DRAPED=["vampire","ghost","tree"],drapes=o=>wears(
o||{}).some(k=>DRAPED.includes(k)),ROUND=68;add("call","Using subagents","Calls the goslings",{len:64,once:1,keep:1,pose:f=>f<26?honking(f,2,22):{face:1-2*bump(f,28,34,56,63),hy:4*
bump(f,28,34,56,63),eye:"happy"},bg:(d,f,P,o)=>FLOCK.forEach(([x,k],i)=>{const far=!i&&drapes(o),t=far?ramp(f,24,44):ramp(f,26+(2-i)*3,40+i*4+6),u=lerp2(38,far?ROUND:x,t);t>0&&!(far&&
t===1)&&mirrored(d,u,t<1,l=>gosling(l,u,55,f+i*3,{kind:k,walk:t<1}))}),fx:(d,f,P,o)=>{f>=44&&drapes(o)&&gosling(d,lerp2(ROUND,FLOCK[0][0],ramp(f,44,56)),55,f,{kind:FLOCK[0][1],walk:f<
56}),P.beak>.5&&lines(d,P,f)}}),add("crew","Using subagents","Marches with the goslings",{len:48,speed:1,keep:1,pose:f=>({...step(f,1,16,4),hx:f%8<4?-1:0,hy:-2,lean:4,tail:wave(f,3),
eye:"calm"}),fx:(d,f)=>FLOCK.forEach(([x,k],i)=>gosling(d,x+(i===2?2*bump(f,10,20,24,36):0),55,f+i*3,{kind:k,walk:1}))}),add("teach","Using subagents","Teaches them to honk",{len:64,
keep:1,pose:f=>({face:-1,hx:5,hy:4,beak:bump(f,4,7,12,15),wing:.5*bump(f,4,8,12,16),eye:f>40&&f<60?"happy":"calm"}),fx:(d,f,P)=>{FLOCK.forEach(([x,k],i)=>{const t=20+i*10,on=f>t&&f<
t+8;gosling(d,x,55,0,{kind:k,open:on,up:on?1:0}),on&&art(d,x-8,42,["#..",".#."],{"#":"#cfc8ff"})})}}),add("thanks","Using subagents","Tucks them in behind him",{len:64,once:1,keep:1,
pose:f=>{const k=bump(f,2,10,50,62);return{face:1-2*k,hx:5*k,hy:4*k,wing:f>10&&f<48?.5+.2*Math.sin(f):.5*k,eye:"happy"}},bg:(d,f,P,o)=>FLOCK.forEach(([x,k],i)=>{const far=!i&&drapes(
o),t=far?ramp(f,20,40):ramp(f,14+i*5,34+i*6);t<1&&!(far&&f<20)&&gosling(d,lerp2(far?ROUND:x,38,t),55,f+i*3,{kind:k,walk:t>0})}),fx:(d,f,P,o)=>{if(f<20&&drapes(o)){const u=lerp2(FLOCK[0][0],
ROUND,ramp(f,8,20));mirrored(d,u,f>8,l=>gosling(l,u,55,f,{kind:FLOCK[0][1],walk:f>8}))}}}),add("puddle","Being a goose","Stamps in a puddle",{len:48,bg:(d,f)=>{ell(d,38,56,18,2.2,"\
#3568b8"),ell(d,38,55.6,15,1.3,"#7cc7ff")},pose:f=>{const s=wave(f,4);return{l1y:Math.min(0,6*s),l2y:Math.min(0,-6*s),lean:5*s,wing:.25+.15*Math.abs(s),eye:"happy",beak:f%24<8?.6:0}},
fx:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*6)%12;if(i%2===Math.floor((f+i*6)/12)%2&&k<9)for(const s of[-1,1])drop(d,(i%2?41:33)+s*(4+k*1.4),52-9*arc(k/9))}}}),add("window","Being\
 a goose","Drags in a window",{len:96,once:1,keep:1,pose:f=>{const t=f<60,k=bump(f,0,8,58,66),x=bump(f,80,85,86,92),s=step(-f,1.1,12,3),l=bump(f,65,70,76,80);return{...f>8&&f<58?{...s,
tail:wave(f,4)}:{},hx:-4*k-6*x,hy:8*k+5*x,lean:6*k-7*x,face:1-.9*l,eye:l>.4?"happy":x>.5?"mad":"calm",wing:0}},fx:(d,f,P)=>{const g=.12+.88*go(f,8,50);if(!(f<6)){if(f<60){const w=Math.
max(3,Math.round(25*g)),h=Math.max(3,Math.round(22*g)),u=11-w,v=Math.round(34-1*g);if(part(d,m=>rect(m,u,v,w,h),["#2e2b46","#3a3658","#3a3658"],{tidy:!1}),rect(d,u,v,w,Math.max(1,Math.
round(5*g)),"#6366f1"),g>.5){[["#ff6b7d",2],["#ffd166",5],["#4fd18b",8]].forEach(([c,i])=>rect(d,u+w-Math.round((i+2)*g),v+Math.round(2*g),g>.8?2:1,g>.8?2:1,c));for(const[q,n]of[[9,
14],[12,18],[15,10]])rect(d,u+Math.round(3*g),v+Math.round(q*g),Math.round(n*g),1,"#8f8bb8")}return}if(f>86){const t=ramp(f,86,94),w=Math.round(25*(1-ramp(t,.5,1))),h=Math.round(lerp2(
22,3,ramp(t,0,.5)));w>1&&part(d,m=>rect(m,-2-w/2,44-h/2,w,h),h>6?["#2e2b46","#3a3658","#3a3658"]:["#6366f1","#a5a7ff",WHITE],{tidy:!1}),h>6&&rect(d,-2-w/2,44-h/2,w,5,"#6366f1");return}
grow(d,1,-2,55,l=>{part(l,m=>rect(m,-14,33,25,22),["#2e2b46","#3a3658","#3a3658"],{tidy:!1}),rect(l,-14,33,25,5,"#6366f1"),[["#ff6b7d",2],["#ffd166",5],["#4fd18b",8]].forEach(([c,i])=>rect(
l,9-i,35,2,2,c));for(const[j,w]of[[9,14],[12,18],[15,10]])rect(l,-11,33+j,w,1,"#8f8bb8")})}}}),add("boots","Being a goose","Steals a shoe",{len:72,once:1,item:"shoe",at:[6,55],pose:f=>{
const k=bump(f,4,10,50,60),s=k>.95?Math.sin(f*1.7):0;return{hx:-5*k+3*s,hy:14*k,ha:-20*k+8*s,lean:-8*k,l1x:2*k,wing:.3*k,beak:k>.8?.4:0,eye:k>.5?"mad":"calm"}},fx:(d,f)=>{const k=f>
10&&f<50?Math.sin((f-1)*1.7):0;ITEMS.shoe(d,6+3*k,55-(Math.abs(k)>.7?1:0))}});const BLOWS=[8,34,60],drift=f=>{const i=f<34?0:f<60?1:2,a=[8,34,60][i],b=[34,60,88][i],k=ramp(f,i?a:4,
b),low=[55,25,25][i],end=[25,25,55][i],up=ramp(f,i?a:4,a+9),s=Math.sin(k*TAU*1.25);return[6+4*s*(1-(i===2?go(f,78,88):0)),up<1?lerp2(low,9,1-(1-up)**2):lerp2(9,end,ramp(f,a+9,b)**(i===
2?1.3:1)),(i||up>=1?1.2*s:lerp2(.5,1.2*s,up))*(1-(i===2?go(f,78,88):0))+.5*(i===2?go(f,78,88):0)]},letter=(d,x,y,k,tune)=>{const w=Math.round(lerp2(4,7,k)),h=Math.round(lerp2(9,16,
k));part(d,l=>rect(l,x-w,y-h,w*2+1,h+1),["#d9cfae",PAPER,WHITE],{tidy:!1});const n=h-3>>1;for(let i=0;i<n;i++)rect(d,x-w+2,y-h+2+i*2,i===n-1?w-1:w*2-3,1,tune?"#cfc7e6":"#8f8bb8");if(tune)
for(const[u,v]of[[-3,4],[0,8],[3,5],[-2,13],[3,12]])Math.abs(u)<w-1&&v<h&&(rect(d,x+u,y-h+v-2,1,3,INK),rect(d,x+u-1,y-h+v,2,1,INK))};add("story","Bringing you things","Reads a book",
{len:96,once:1,item:"book",at:[8,55],pose:f=>{const k=bump(f,2,14,80,92);return{...pose({hx:-5,hy:9,ha:-26,lean:-5},k),hx:k*(-5+2*wave(f,2)),ly:k>.4?1:0,eye:f>58&&f<82?"happy":k>.4?
"open":"calm"}},fx:(d,f)=>{const k=go(f,4,16)*(1-go(f,80,92));book(d,2,56,k,f)}}),add("letter","Bringing you things","Reads a note, and does not like it",{len:104,once:1,item:"note",
at:[8,55],pose:f=>{const k=bump(f,2,12,56,64),m=bump(f,60,66,84,94),s=f>64&&f<86?Math.sin(f*1.7):0;return{hx:-3*k+1.5*k*wave(f,3)+4*m,hy:7*k+(f>14&&f<56?Math.floor((f-14)/11):0)*k-
2*m,ha:-20*k+12*m+4*s,lean:-4*k,wing:.5*m+.12*s,beak:m>.6&&f%8<5?.8:0,ly:k>.4?1:0,eye:m>.4?"mad":f>42&&f<62?"wide":k>.4?"open":"calm"}},fx:(d,f,P)=>{letter(d,8,55,bump(f,6,16,84,94)),
P.beak>.5&&lines(d,P,f)}}),add("bucket","Bringing you things","Tips a bucket and stamps in it",{len:124,once:1,item:"puddle",back:"pail",at:[8,55],bg:(d,f)=>{const k=go(f,14,32)*(1-
go(f,92,114)),x=lerp2(16,34,go(f,14,32));k>0&&(ell(d,x,56,19*k,2.2*Math.min(1,k*2),"#3568b8"),ell(d,x,55.6,16*k,1.3*Math.min(1,k*2),"#7cc7ff"))},pose:f=>{const k=bump(f,2,10,18,28),
p=bump(f,32,38,82,92),s=p*wave(f,4),b=bump(f,94,102,110,120);return{...pose({hx:-5,hy:13,ha:-20,lean:-8},Math.max(k,b)),hx:-5*k+3*bump(f,10,16,18,24)-5*b,beak:k>.8&&f<14||b>.8?.4:f>
36&&f<86&&f%24<8?.6:0,l1y:Math.min(0,6*s),l2y:Math.min(0,-6*s),...p>0?{lean:5*s}:{},wing:p*(.25+.15*Math.abs(s)),eye:p>.5?"happy":"calm"}},fx:(d,f)=>{const t=go(f,10,18)*(1-go(f,98,
110));if(inFrame(0,0,90*DEG*t,12,55,()=>ITEMS[t>.3||f>30?"pail":"puddle"](d,8,55)),f>13&&f<30)for(let i=0;i<5;i++){const k=(f-13-i*2)/9;k>0&&k<1&&drop(d,16+(4+i*2)*k,50-5*arc(k)+5*
k)}if(f>38&&f<88)for(let i=0;i<4;i++){const k=(f+i*6)%12;if(i%2===Math.floor((f+i*6)/12)%2&&k<9)for(const s of[-1,1])drop(d,(i%2?41:33)+s*(4+k*1.4),52-9*arc(k/9))}}}),add("bury","B\
ringing you things","Buries your key",{len:120,once:1,item:"key",back:"gone",at:[8,55],pose:f=>{const g=f<44?bump(f%22,2,8,11,18):0,h=bump(f,46,54,60,68),s=f>70&&f<94?Math.max(0,wave(
f,4)):0,l=bump(f,96,102,112,119);return{hx:f<44?-3*g+3*bump(f,0,6,40,46):-8*h-3*bump(f,66,72,90,96),hy:24*g+14*h,ha:-56*g-22*h+12*l,lean:-14*g-10*h,tail:g>.6?2*Math.sin(f*1.5):0,l1y:-6*
s,l1x:-5*bump(f,68,72,92,97),face:1-1.9*l,eye:g>.5?"shut":f>70&&f<94?"mad":l>.5?"happy":"open",ly:h>.3?1:l>.5?-1:0}},bg:(d,f)=>{const k=go(f,4,34)*(1-go(f,60,72));k>0&&(ell(d,14,56,
9*k,1.7,INK),ell(d,14,56,7*k,1,"#4a3323"))},fx:(d,f)=>{const t=go(f,46,58),y=lerp2(55,66,go(f,54,60))-7*arc(ramp(f,46,56));if(f<60){const l=layer(),x=lerp2(8,14,t)-(f<44?6*go(f,3,9)*
(1-go(f,40,46)):0);ITEMS.key(l,x,y),l.forEach((c,i)=>{c&&(i/104|0)-20<=56&&(d[i]=c)})}const m=go(f,60,70)*(1-.55*go(f,72,92))*(1-go(f,108,119));m>0&&part(d,l=>ell(l,14,56,9*Math.min(
1,m*1.6),5*m),["#5b3a29","#8a5a3b","#a9744d"],{tidy:!1});for(let i=0;i<6;i++){const g=f<44?f%22:f-52,k=g-7-i*1.6;f<70&&k>0&&k<10&&rect(d,14+(i%2?1:-1)*k*(f<44?1.2:1.2-.12*k),53-11*
arc(k/10),2,2,i%2?"#6b4a30":"#8a5a3b")}}}),add("plume","Bringing you things","Keeps a feather in the air",{len:112,once:1,item:"feather",at:[8,55],pose:f=>{const n=BLOWS.map(s=>bump(
f,s-6,s,s+3,s+9)).reduce((a,b)=>Math.max(a,b)),g=bump(f,0,5,6,12),l=bump(f,86,92,100,110);return{hx:-4*n+3*bump(f,8,16,84,94)-3*g,hy:13*g-3*n+6*l,ha:26*n+10*bump(f,12,20,80,92)-16*
g-14*l,beak:n>.4?.7:0,wing:.15*n,eye:n>.6?"shut":f>86?"happy":"open",ly:f>10&&f<80?-1:1}},fx:(d,f,P,o)=>{const[x,y,a]=f<4?[6,55,.5]:f<88?drift(f):[6,55,.5];feather(d,x,y,a,o);for(const s of BLOWS){
const k=f-s;if(k>=0&&k<8){const[u,v]=tip(P);for(const i of[-1,0,1])raw(d,u-2-k*.8+i,v-3-k*1.6+Math.abs(i),"#cfc8ff")}}}}),add("sneeze","Being a goose","Sneezes himself backwards",{
len:48,once:1,pose:f=>{const k=bump(f,4,16,17,19),s=bump(f,17,19,23,30);return{ha:26*k-30*s,hy:-3*k+8*s,hx:3*k-5*s,dx:12*bump(f,17,22,32,46),beak:k*.6+s,wing:.7*s,l1x:f>32?2*wave(f,
6):0,l2x:f>32?-2*wave(f,6):0,eye:f>6&&f<25?"shut":f<38&&f>24?"wide":"calm"}},fx:(d,f,P,o)=>{const k=f-18;if(k>=0&&k<9)for(let i=0;i<6;i++)raw(d,12-k*(1.5+hash(i)),34+(i-2.5)*(1+k*.4),
i%2?WHITE:"#a9d1ff");for(let i=0;i<3;i++)plume(d,f-20-i*2,48,32+i*3,1,o)}}),add("golden",EGG,"The golden egg",{len:104,once:1,keep:1,pose:f=>{const s=bump(f,2,10,36,44),w=f>14&&f<34?
Math.sin(f*1.8):0,l=bump(f,48,54,86,94);return{by:6*s+6*bump(f,80,86,95,103),lean:3*w,hy:-2*s,tail:2*w,beak:f>26&&f<34?1:0,face:1-2*l,hx:7*l,hy2:0,eye:s>.5?f>24?"wide":"shut":l>.5?
f>60?"happy":"open":"calm",ly:l>.5?1:0}},bg:(d,f,P,o)=>{f<34||f>95||ITEMS.egg(d,lerp2(48,drapes(o)?71:62,go(f,36,48)*(1-go(f,82,92))),55,1)},fx:(d,f,P,o)=>{const n=drapes(o)?9:0;f>
46&&f<80&&twinkle(d,f,[[56+n,44,0],[68+n,46,16],[62+n,38,32]])}});const crate=(d,x,y)=>{part(d,l=>poly(l,[[x-19,y-26],[x+19,y-26],[x+19,y],[x-19,y]]),["#9a6b3c","#c89458","#e3b77c"],
{tidy:!1}),rect(d,x-19,y-15,38,1,"#9a6b3c"),rect(d,x-4,y-26,8,6,"#e8d9b0"),rect(d,x-13,y-19,9,2,INK)};add("crate",EGG,"Just a box",{len:112,once:1,keep:1,pose:f=>{const s=f>34&&f<76,
a=s?step(f,.9,12,2):{},h=go(f,13,18)*(1-go(f,93,99));return{...a,by:5*h,hy:17*h,hx:8*h,ly:f<13?-1:0,eye:f>4&&f<16?"wide":f>98?"calm":"open"}},fx:(d,f,P)=>{const y=f<22?lerp2(-22,57,
ramp(f,6,19)**2):f>90?lerp2(57,-22,ramp(f,90,108)**1.6):57,j=f>34&&f<76?f%6<3?-3:-2:0;if(y>-22&&crate(d,37,y+j),f>28&&f<90){const l=f>78&&f<88?1:0;rect(d,25+l*3,y+j-19,2,2,WHITE),rect(
d,29+l*2,y+j-19,2,2,WHITE)}const e=f-76;e>=0&&e<14&&grow(d,ramp(e,0,3)*(1-ramp(e,11,14)),37,26,l=>part(l,m=>{rect(m,35,14,4,8),rect(m,35,24,4,3)},REDS,{tidy:!1}))}}),add("ballet",EGG,
"Swan for a day",{len:96,once:1,keep:1,pose:f=>{const k=bump(f,4,12,82,92),s=f>24&&f<72,t=s?Math.cos(TAU*(f-24)/16):1;return{hy:-4*k,wing:.95*k,lean:16*k,l1y:0,l2y:-9*bump(f,14,22,
74,82),l2x:5*k,l1x:-3*k,face:t,dy:-2*k,eye:"shut",ha:8*k}},fx:(d,f,P)=>{const k=ramp(f,4,14)*(1-ramp(f,82,92));grow(d,k,40,44,l=>{const s=Math.sin(f/2)*(f>24&&f<72?1.5:0);part(l,m=>{
blob(m,[[22,42+s],[31,39],[47,41],[60,46-s],[53,49],[40,47],[29,47]]);for(let i=0;i<6;i++)ell(m,27+i*5,46.6+i*.5+i%2,2.6,2)},["#e39ab8","#ffc4d8","#ffe6ef"]);for(let i=0;i<6;i++)line(
l,32+i*3,41,26+i*5.4,47,"#f0a9c4")}),f>20&&f<80&&twinkle(d,f,[[8,20,0],[66,16,12],[60,34,24],[6,40,36]],"#ffc4d8")}}),add("wingman",EGG,"Somebody's wingman",{len:128,once:1,keep:1,
pose:f=>{const on=ramp(f,4,12)*(1-ramp(f,116,124)),fly=bump(f,26,40,96,110),r=f>56&&f<80?-TAU*ease(ramp(f,56,80)):0,p=FLY(f);return{...pose({...p,dy:p.dy-2-9*arc(ramp(f,56,80)),noshadow:0},
fly),rot:r+(fly>0&&fly<1?(f<60?14:-10)*DEG*arc(fly):0),wing:fly>.1?lerp2(0,.52+.1*wave(f,4),clamp(fly*2)):0,shades:Math.max(.001,on),l1x:f>14&&f<27?4*wave(f,6):9*fly,l2x:f>14&&f<27?
-4*wave(f,6):13*fly,eye:"calm",beak:f>112&&f<116?.5:0}},fx:(d,f,P)=>{if(f>38&&f<100)for(let i=0;i<12;i++){const k=i*3;f-38>i&&raw(d,60+k,42+P.dy+Math.round(Math.sin((f-i)/5)),i>7?"\
#8f8bab88":"#dcd8f0")}if(f>34&&f<104)for(let i=0;i<3;i++){const x=-30+(f*5+i*40)%120,y=[-12,8,50][i];x>-14&&x<76&&line(d,x,y,x+8,y,"#dcd8f088")}}}),A.wingman.pose=(p=>f=>{const q=p(
f);return(f<4||f>124)&&(q.shades=0),q})(A.wingman.pose),add("sling",EGG,"Launched at the pigs",{len:112,once:1,keep:1,pose:f=>{const p=go(f,10,34),b=bump(f,10,34,35,37),out=f>=37&&
f<52,back2=f>=66;if(f<37)return{dx:14*b,dy:0,by:3*b,lean:10*b,eye:f<12?"calm":"mad",hx:3*b,l1x:0};const w=ramp(f,37,56),t=1-ramp(f,66,82),q=f<60?w:t;return f<82?{dx:f<60?14*(1-ramp(
f,37,40))-36*w:-36*t,dy:-48*(f<60?1-(1-w)**2:1-(1-t)**2)+0,zoom:Math.max(.02,1-q),rot:f<60?-.25*ramp(f,37,39):TAU*2*t,wing:f<60?.1:.8,beak:1,eye:f<60?"mad":"x",l1x:8*Math.min(1,q*6),
l2x:9*Math.min(1,q*6),noshadow:f<60?1:0}:{wing:.5*(1-go(f,82,90)),by:5*bump(f,82,83,92,100),hy:8*bump(f,82,83,92,100),eye:f<96?"x":"calm"}},bg:(d,f,P)=>{const g=go(f,0,8)*(1-go(f,57,
66));rises(d,g,14,l=>{part(l,m=>{rect(m,13,40,3,16),line(m,14,42,9,34,1,3),line(m,14,42,19,32,1,3)},WOOD,{tidy:!1})}),f>8&&f<38&&line(d,20,33,22+P.dx,44,"#5b2a1f",2)},fx:(d,f,P)=>{
f>8&&f<38&&line(d,10,35,22+P.dx,45,"#7d3a2a",2),f>55&&f<66&&star(d,1,-5,f>57&&f<63?3:1),dust(d,f-82,38,14),f>82&&f<98&&stars3(d,f,24+P.hx,20+P.hy)}});const mirror=(l,f,o={})=>{if(part(
l,m=>ell(m,-3,31,12.5,24),GOLD),ell(l,-3,31,10,21.4,"#27406e"),ell(l,-3,31,9.4,20.8,"#3a5c96"),o.empty){l.forEach((c,i)=>{(c==="#27406e"||c==="#3a5c96")&&(l[i]=o.empty===2?"#3a5c96\
40":c)}),line(l,-9,21,-6,15,"#a9c6f4");return}const him=layer(),w=layer(),P={...REST,...A.mirror.pose(f),vx:0,vy:0};figure(him,P,{outfit:o.outfit,colour:o.colour,f});for(let y=0;y<
80;y++)for(let x=0;x<104;x++)if(him[y*104+x]){const u=49-x;u>=0&&u<104&&(w[y*104+u]=him[y*104+x])}const k=go(f,46,58)*(1-go(f,90,100));k>0&&!SUITS[wears(o)[0]]&&!wears(o).some(c=>HATS[c])&&
hatArt(w,"crown",-7-P.hx,lerp2(8,23+P.hy,k),!0);for(let i=0;i<w.length;i++){const x=i%104-16,y=(i/104|0)-20;w[i]&&((x+3)/9.4)**2+((y-31)/20.8)**2<1&&(l[i]=w[i])}line(l,-9,21,-6,15,
"#a9c6f4")};add("mirror",EGG,"What he sees in the mirror",{len:112,once:1,keep:1,pose:f=>{const k=bump(f,12,20,92,104);return{hx:k,hy:-2*k*(f>40?1.6:1),ha:12*bump(f,46,54,66,72),lean:5*
bump(f,40,50,88,98),wing:.25*bump(f,70,76,86,94),eye:f>24&&f<40?"wide":f>46?"happy":"open"}},bg:(d,f,P,o)=>{const g=go(f,0,10)*(1-go(f,101,111));rises(d,g,-3,l=>mirror(l,f,o))},fx:(d,f)=>{
f>48&&f<96&&twinkle(d,f,[[11,10,0],[-13,8,20],[12,46,34]])}});const KNIFE=["#8a93a8","#d7deea","#ffffff"],knifeIn=(d,P,g)=>{if(g<=.1)return;const[x,y]=tip(P),c=P.face,X=u=>x-u*c,Y=Math.
round(y);inFrame(0,0,P.ha*DEG,x,Y,()=>{part(d,l=>poly(l,[[X(-5),Y-1],[X(6),Y-1],[X(6),Y+2],[X(-5),Y+2]].map(([u,v])=>[x+(u-x)*g,v])),WOOD,{tidy:!1}),part(d,l=>poly(l,[[X(6),Y-1],[X(
18),Y-1],[X(20),Y],[X(16),Y+3],[X(12),Y+5],[X(6),Y+5]].map(([u,v])=>[x+(u-x)*g,Y+(v-Y)*Math.max(.5,g)])),KNIFE,{tidy:!1})})};add("knife",EGG,"Nobody knows where he got it",{len:112,
once:1,item:null,keep:1,pose:f=>{const b=bump(f,0,9,13,22),s=bump(f,28,36,90,98),e=bump(f,96,101,105,112),t=b+e,m=f>44&&f<88;return{face:1-2*(bump(f,0,6,14,21)+bump(f,96,100,106,112)),
hx:10*t-3*s,hy:12*t+4*s,ha:20*t,wing:.25*(bump(f,2,7,14,20)+bump(f,97,100,106,111)),...m?{l1y:Math.min(0,3*wave(f,4)),l2y:Math.min(0,-3*wave(f,4))}:{},lean:m?2*wave(f,4):0,eye:s>.4?
"mad":"calm",beak:.28*ramp(f,9,12)*(1-ramp(f,101,105))}},held:(d,f,P)=>knifeIn(d,P,ramp(f,9,14)*(1-ramp(f,100,105))),fx:(d,f,P)=>{const k=f-52;if(k>0&&k<16){const[x,y]=tip(P);star(
d,x-lerp2(4,17,k/16)*P.face,y,k>4&&k<11?2:1,WHITE)}}}),add("reeds",EGG,"It is laughing at you",{len:96,once:1,keep:1,noshadow:1,pose:f=>{const down=go(f,6,16)-go(f,80,92),up=bump(f,
28,36,66,74),l=f>38&&f<64;return{dy:Math.round(42*down-32*up),noshadow:down>.1?1:0,face:1-.92*bump(f,20,26,74,82),hy:-8*up+(l&&f%6<3?1:0),beak:l?f%6<3?1:.3:0,eye:l?"happy":"calm",wing:0}},
post:(d,f)=>{const g=ramp(f,0,6)*(1-ramp(f,88,95)),t=layer();g>0&&ground(t,l=>{if(g>.9)for(let x=9;x<70;x++)line(l,x,57,x,47+x*7%4,["#256b41","#2c7a4b","#34894f"][x%3]);for(let i=0;i<
24;i++){const x=8+i*2.6,h=(12+8*hash(i))*g,s=Math.sin(f/7+i)*1.4;line(l,x,56,x+s,56-h,["#2c7a4b","#46b06a","#69c57f"][i%3],2)}},56);for(let y=0;y<80;y++)for(let x=0;x<104;x++){const i=y*
104+x;y>76&&f>6&&f<92&&d[i]&&d[i].length===7&&(d[i]=null),t[i]&&(d[i]=t[i])}return d}});const flake=(d,x,y,n)=>art(d,x-2,y-2,n?["#.#.#",".###.","#####",".###.","#.#.#"]:["..#..",".\
#.#.","#.#.#",".#.#.","..#.."],{"#":"#dff5ff"});add("flake","In winter","Catches a snowflake",{len:72,once:1,pose:f=>({ha:24*bump(f,6,16,46,54),hy:-2*bump(f,6,16,46,54),beak:bump(f,
30,36,41,43),eye:f>44&&f<62?"happy":f>6&&f<44?"open":"calm",ly:f<40?-1:0,lean:3*bump(f,6,16,46,54)}),fx:(d,f,P)=>{const[x,y]=tip(P),k=ramp(f,0,41);f<42&&flake(d,lerp2(8,x+1,k)+5*Math.
sin(f/6)*(1-k),lerp2(-10,y-2,k),f%12<6),f>46&&f<66&&heart(d,16,22-(f-46)*.5,"#a9d1ff")}});const SNOW=["#a9bfe0","#f7fbff","#ffffff"];add("snowgoose","In winter","Builds a snow goos\
e",{len:112,once:1,keep:1,pose:f=>{const n=[10,28,46].map(s=>bump(f,s,s+4,s+6,s+11)).reduce((a,b)=>Math.max(a,b)),l=bump(f,70,78,94,104);return{...pose({hx:-4,hy:8,lean:-8,ha:-12},
n),wing:.7*l,eye:l>.4?"happy":"calm",beak:l>.5&&f%10<5?.8:0}},bg:(d,f)=>{const g=1-ramp(f,100,111),a=go(f,12,20),b=go(f,30,38),c=go(f,48,54);sunk(d,g,28,l=>{grow(l,a,-2,55,m=>part(
m,q=>blob(q,[[-13,47],[-4,44],[8,40],[9,47],[4,54],[-1,55.9],[-9,55.9],[-13,52]]),SNOW)),grow(l,b,-8,48,m=>part(m,q=>{curve(q,[[-8,49],[-13,43],[-6,38],[-9,33]],7,5),ell(q,-9,32,3.6,
3.4)},SNOW)),c>.1&&grow(l,c,-9,32,m=>{part(m,q=>rect(q,-8,32,6,2),OBK,{tidy:!1}),rect(m,-9,30,2,2,INK)})})}});const OBK=["#d2601f","#f78f35","#ffb766"];add("skate","In winter","Sli\
des over the ice",{len:48,speed:2.6,bg:(d,f)=>{for(let i=0;i<4;i++){const x=(f*2.6+i*31.2)%124.8-20,n=Math.min(6,(x+14)/2,(84-x)/2);n>1&&rect(d,x,57,n,1,"#bfe6ff")}},pose:f=>({lean:8*
wave(f,1),l1x:3+2*wave(f,1),l2x:-3-2*wave(f,1),wing:.5+.25*wave(f,3),hy:-1,hx:-3*wave(f,1),rot:5*DEG*wave(f,1,.25),eye:f%48<24?"wide":"happy"})}),add("off","Switched off","Goes to \
bed",{len:64,once:1,hold:1,pose:f=>{const a=bump(f,2,10,14,22),k=go(f,24,40);return{beak:a,ha:24*a+30*k,hy:13*k,hx:12*k,face:1-2*k,by:6*k,tuck:+(k>.7),eye:a>.3||k>.4?"shut":"calm"}}}),
A.faint.post=d=>{for(let y=77;y<80;y++)for(let x=0;x<104;x++)d[y*104+x]?.length===7&&(d[y*104+x]=null);for(let i=7904;i<8008;i++)d[i]?.length===7&&(d[i]=INK);return d};const EXTRA={
gosling,feather,coat,mirror,NEST,nestPic,nestLeft,torn,SWEEPS},FLATOUT={by:6,hx:-7,hy:20,wing:0},sweat=(d,f,x,y)=>{for(let i=0;i<3;i++){const k=(f+i*5)%15;k<10&&drop(d,x+[4,0,8][i]+
k*[.7,0,1][i],y-[2,4,0][i]-5*arc(k/14))}},sprint=(f,v=3)=>({...step(f,v*.85,8,5),dy:f%4<2?-1:0});add("sing","With the others","Sings along",{pose:f=>{const k=.5+.5*wave(f,4,-.2);return{
hy:-3-Math.round(k),hx:wave(f),ha:16+5*k,lean:5+2*wave(f),beak:.25+.65*k,wing:.1+.08*k,eye:"shut"}}}),add("scared","With the others","Sees what is coming",{pose:f=>({dx:f%4<2?1:0,hx:4,
hy:-3,lean:6,wing:.35+.1*wave(f,8),beak:f%24<12?1:.4,eye:"wide",lx:-1,tail:1.4*wave(f,8),l1x:1,l2x:1}),bg:(d,f,P)=>sweat(d,f,35+P.hx,22+P.hy)}),add("flee","With the others","Runs f\
or his life",{len:48,speed:3,pose:f=>{const back2=bump(f,20,24,36,40);return{...sprint(f),hx:-4+6*back2,hy:3,lean:-6,face:1-2*back2,wing:.7+.35*wave(f,8),beak:f%12<7?1:.4,eye:"wide"}},
bg:(d,f,P)=>sweat(d,f,36+P.hx,22+P.hy),fx:(d,f,P,o)=>{plume(d,f%24-2,58,34,1,o);for(const s of[0,4,8]){const k=(f+s)%12;k<8&&ell(d,52+k*2.6,54-k*.5,2.2-k*.2,2.2-k*.2,DUSTY)}}}),add(
"ko","With the others","Gets bowled over",{len:72,once:1,hold:1,pose:f=>{const t=ramp(f,3,21),k=go(f,17,22),b=arc(ramp(f,21,28));return{...pose(FLATOUT,k),rot:f<21?-2*TAU*ease(t):0,
dy:-24*arc(t)-4*b,sq:f>20&&f<24?2:0,wing:f<21?.9*bump(f,3,7,16,21):.35*(1-go(f,21,34)),beak:f<24?1:.3,eye:f<4?"wide":"x"}},fx:(d,f,P,o)=>{dust(d,f-21,36,20);for(let i=0;i<4;i++)plume(
d,f-6-i*3,34+i*5,26+i%2*5,i%2?1:-1,o);f>26&&stars3(d,f,24+P.hx,17+P.hy,8*ramp(f,26,34))}}),add("getup","With the others","Gets back up",{len:48,once:1,pose:f=>{const k=1-go(f,14,28),
s=f>28&&f<38?Math.sin(f*2):0;return{...pose(FLATOUT,k),lean:4*s,wing:.3*Math.abs(s),tail:2*s,beak:k?.3*k:0,eye:f<8?"x":f<16?"shut":f>38?"mad":s?"shut":"open"}},fx:(d,f,P,o)=>plume(
d,f-30,44,32,1,o)}),add("leap","With the others","Jumps off the edge",{len:28,once:1,pose:f=>{const c=bump(f,0,7,8,11),t=ramp(f,9,26),e=go(f,18,27);return{by:4*c,hy:4*c-e,lean:12*bump(
f,9,13,16,25),dy:f>9?-18*arc(t*.62)+9*e:0,rot:-14*DEG*e,wing:f>8?lerp2(.3+.7*Math.abs(Math.sin(f*.8)),1.05,e)*go(f,8,12):0,l1x:3*t,l1y:3*t,l2y:4*t,beak:go(f,16,22),eye:f<9?"open":f<
17?"calm":"wide",ly:f<9?1:0,noshadow:f>10?1:0}},fx:(d,f)=>dust(d,f-10,42,10)});const MICPAL={h:"#cfd5e6",g:"#8d93ad",m:"#4b5068",w:"#f6f8ff",l:"#787d99",k:"#3b3e54",r:"#ff5f7e"},MICPIC=[
"..hhh..",".hmhmg.","hmhmgmg","mhmgmgm","hmgmgmg",".gmgmg.","wwwwwww",".lkkkk.","..lkk..","..lkk..","..rkk..","..lkk..","..lkk.."],mike=(d,x,y,flat)=>inked(d,Math.round(x)-(flat?9:
3),Math.round(y)-3,flat?[...Array(7)].map((_,r)=>[...MICPIC].reverse().map(q=>q[r]).join("")):MICPIC,MICPAL),MIKE=[6,24],pole=(d,dx=0,holds=!0)=>{const x=MIKE[0]+dx,y=MIKE[1];part(
d,l=>{rect(l,x,y+9,1,21),rect(l,x-1,y+21,3,9)},["#6f7389","#a4a9c0","#d5d9e8"],{tidy:!1}),inked(d,x-6,y+29,["...ssssss....",".kkkkkkkkkkk.","kkkkkkkkkkkkk"],{s:"#a4a9c0",k:"#4b5068"}),
inked(d,x-1,y+20,["ooo","ooo"],{o:"#ffb02e"}),holds||inked(d,x-3,y+7,["k.....k","kk...kk",".kkkkk.","..kkk.."],{k:"#5a5f78"})},clip=(d,dx=0)=>inked(d,MIKE[0]-3+dx,MIKE[1]+8,["kk...\
kk",".kkkkk.","..kkk.."],{k:"#5a5f78"}),onStand=(d,dx=0)=>{mike(d,MIKE[0]+dx,MIKE[1]),clip(d,dx)},floats=(d,f,x)=>{for(const[o,w]of[[0,0],[32,7]]){const k=(f+o)%64;k<40&&art(d,Math.
max(-14,x-w+2*Math.sin(k/5)),16-k/2,[".##",".#.",".#.","##.","##."],{"#":o?"#b496f5":"#ffd166"})}};add("mic","With the others","Tries the microphone",{len:48,once:1,keep:1,pose:f=>{
const e=bump(f,14,18,28,36),t=bump(f,4,9,11,14);return{hx:3*e-2*t,hy:3*e,wing:.35*t,tail:e>.5?Math.sin(f*2):0,eye:e>.3?"shut":f>8&&f<14?"wide":"open"}},bg:(d,f)=>pole(d,f>9&&f<14?f%
2:0),fx:(d,f)=>{if(onStand(d,f>9&&f<14?f%2:0),f>13&&f<28)for(const s of[-1,1])for(let i=0;i<3;i++)put(d,MIKE[0]+s*(6+i*2+(f%4<2?0:1)),MIKE[1]-6+i%2*2,"#cfc8ff")}}),add("mic-wait","\
With the others","Waits for his turn to sing",{len:96,keep:1,pose:f=>({...breathe(f),hx:1-2*bump(f,60,66,72,78),hy:f%16<4?1:0,lx:f>20&&f<48?1.5:0,tail:f%32<6?2*Math.sin(f*1.5):0,l1y:f%
16<4?-1:0,eye:f%48>44?"shut":"open"}),bg:(d,f)=>pole(d),fx:(d,f)=>onStand(d)}),add("early","With the others","Comes in too soon",{len:96,once:1,keep:1,pose:f=>{const s=f<26&&f%8<6?
arc(f%8/6):0,h=bump(f,56,58,61,64),shy=bump(f,64,72,84,94);return{hx:2*shy+(f<26?-1:0),hy:-2*s+6*shy-1*h,ha:(f<26?10:0)*(1-ramp(f,26,28)),lean:3*s,beak:.9*s+.45*h,wing:.4*s,tail:shy>
.5?1:0,lx:f>34&&f<44?-2:f>43&&f<54?2:0,eye:f<26?"shut":f<56?"wide":shy>.3?"shut":"open"}},bg:(d,f)=>pole(d),fx:(d,f,P)=>{onStand(d),f<34&&floats(d,f,-8);const[x,y]=tip(P);if(f>34&&
f<54)for(const q of[0,6]){const k=(f-34+q)%12;put(d,x+14+q,y-7+k*.6,"#8fd4ee"),put(d,x+14+q,y-6+k*.6,"#8fd4ee")}f>56&&f<72&&shout(d,-12,8,"HONK",Math.min(ramp(f,56,59),1-ramp(f,68,
72)),"#b9b3d6")}});const LINE=[[1,1],[2,2],[4,2],[6,2],[8,3],[11,3],[14,2],[17,1],[18,2],[20,2],[22,2],[24,3],[27,3],[30,2],[33,1],[34,2],[36,2],[38,2],[40,3],[43,3],[46,2],[49,3],
[52,2],[54,2],[56,2],[58,2],[62,2]],sung=f=>{const n=LINE.find(([i,d])=>f>=i*2&&f<(i+d)*2);return n?1-.75*((f-n[0]*2)/(n[1]*2-1||1))**2:0};add("croon","With the others","Sings into\
 his microphone",{len:128,keep:1,pose:f=>{const k=sung(f),s=Math.sin(TAU*f/32),rest=f>119&&f<124,up=bump(f,64,70,84,92)+bump(f,122,124,126,128);return{hx:-1+.8*s,hy:-2-Math.round(k),
ha:10+4*k,lean:3+2*s,beak:.2+.75*k,wing:.12*k+.75*up,far:.3*up,l1y:f%8<3&&f<120?-2:0,tail:s,eye:rest?"open":f>123?"mad":"shut"}},bg:(d,f)=>pole(d),fx:(d,f)=>{onStand(d),floats(d,f,
-8),f>123&&lines(d,{...REST,hx:-2},f)}}),add("micdrop","With the others","Drops the microphone",{len:72,once:1,keep:1,pose:f=>{const g=bump(f,4,12,22,26),n=bump(f,32,38,60,68);return{
hx:-3*g+2*n,hy:1*g-4*n,ha:14*n,lean:4*n,wing:.5*bump(f,24,28,60,68),beak:g>.3?.3:0,face:1,tail:n>.5?2*Math.sin(f*1.4):0,eye:f<30?"calm":n>.2?"shut":"open"}},bg:(d,f)=>pole(d,0,f<10),
fx:(d,f,P)=>{const[x,y]=tip(P),hold2=go(f,8,14),t=clamp((f-24)/8),hop=f>32?arc(ramp(f,32,40))*7+arc(ramp(f,40,45))*2.5:0;f<10?onStand(d):f<24?mike(d,lerp2(MIKE[0],x-3,hold2),lerp2(
MIKE[1],y-7,hold2)-2*bump(f,8,14,20,24)):mike(d,x-3+5*ramp(f,24,32)+9*ramp(f,32,45),lerp2(y-7,51,t*t)-hop,f>29),dust(d,f-32,x-3,12),f>32&&f<38&&lines(d,{...P,hx:P.hx,hy:24},f)}}),add(
"cheer","With the others","Parties with everybody",{len:48,pose:f=>{const h=Math.abs(Math.sin(TAU*f/24)),s=wave(f,2),b=wave(f,4);return{dy:-8*h,by:h<.15?2:0,wing:.35+.65*h,lean:4*s,
hx:-3*b,hy:2*Math.abs(b),l1y:3*h,l2y:3*h,tail:2*b,beak:h>.5?1:0,eye:f%24<12?"happy":"shut"}},fx:(d,f)=>{for(const[x,o]of[[4,0],[62,24]]){const k=(f+o)%48;k<36&&art(d,x+2*Math.sin(k/
5),22-k/2,[".##",".#.",".#.","##.","##."],{"#":o?"#b496f5":"#ffd166"})}confetti(d,f,60,4,6),confetti(d,f,14,0,28)}});const rays=(d,k,x,y,c="#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){
const a=i*TAU/12,r=27+(i%2?4:0),u=[Math.cos(a),Math.sin(a)*.85];line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+7*k),y+u[1]*(r+7*k),c)}};add("hero","With the others","Stands with the heroes",{len:80,
once:1,pose:f=>{const k=bump(f,6,16,64,76),c=bump(f,0,5,6,10),w=f>14&&f<66?.05*Math.sin(f/2):0;return{by:3*c,lean:13*k,hy:-4*k+2*c,hx:1*k,wing:.62*k+w,l2x:-4*k,tail:k,ha:-2*k,eye:k>
.5?"mad":"calm"}},bg:(d,f)=>rays(d,bump(f,14,20,58,66),37,34),fx:(d,f)=>twinkle(d,f,[[6,12,0],[64,16,16]])}),add("takeoff","With the others","Takes off",{len:36,once:1,pose:f=>{const r=bump(
f,0,4,18,24),k=go(f,16,34),F=FLY(f+12),s=Math.sin(TAU*f/6);return{...f<20?step(f,2*r,8,4*r):{l1x:9*k,l2x:13*k,l1y:-5*k,l2y:-5*k},hx:lerp2(-4*r,F.hx,k),hy:lerp2(4*r,F.hy,k),lean:6*bump(
f,14,20,24,34),by:2*bump(f,12,15,16,19),dy:Math.round(F.dy*k),wing:lerp2((.45+.5*s)*r,F.wing,k),beak:f>14&&f<26?.8:0,eye:f<26?"mad":"calm",noshadow:k>.5?1:0}},fx:(d,f,P,o)=>{dust(d,
f-17,42,14),plume(d,f-18,46,36,1,o)}}),add("touchdown","With the others","Comes in to land",{len:44,once:1,pose:f=>{const k=1-go(f,0,16),F=FLY(f),s=Math.sin(TAU*f/5),b=bump(f,2,8,16,
26),q=bump(f,15,18,20,28);return{dy:Math.round(F.dy*k),hx:F.hx*k+3*b,hy:F.hy*k-2*b,lean:16*b,wing:lerp2(.7+.3*s,F.wing,k>.8?1:0)*(1-go(f,24,32)),l1x:9*k-6*b,l2x:13*k-7*b,l1y:-5*k,l2y:-5*
k,by:3*q,tail:f>30&&f<40?2*Math.sin(f*1.6):0,eye:f<18?"open":f<30?"shut":"calm",noshadow:k>.5?1:0}},fx:(d,f)=>{dust(d,f-15,30,12)}}),add("gum","Small moments","Blows a bubble",{len:96,
once:1,keep:1,pose:f=>{const b=bump(f,26,58,59,60);return{...breathe(f),beak:f<24?f%8<4?.3:0:f<60?.15:f>66&&f<90&&f%8<4?.3:0,hx:3*b,hy:-2*b,eye:f>40&&f<60?"open":f>=60&&f<70?"wide":
"calm",ha:6*b}},fx:(d,f,P)=>{const[x,y]=tip(P);if(f>24&&f<60){const r=lerp2(1.4,9,go(f,26,58))+(f>50?.5*Math.sin(f*2):0);part(d,l=>ell(l,x-r+1,y,r,r),["#e77fa4","#ff9db8","#ffd3e2"],
{n:2}),r>4&&rect(d,x-r*1.4,y-r*.5,2,2,WHITE)}if(f>=60&&f<68){const k=f-59;for(let i=0;i<9;i++){const a=i*TAU/9;rect(d,x-7+Math.cos(a)*(7+k*1.6),y+Math.sin(a)*(7+k*1.6),2,2,"#ff9db8")}}
if(f>=60&&f<84){const k=1-ramp(f,76,84);part(d,l=>blob(l,[[x-1,y-3*k],[x+6,y-4*k],[x+8,y],[x+5,y+3.4*k],[x,y+3*k]]),["#e77fa4","#ff9db8","#ffd3e2"],{tidy:!1})}}});const horn=(d,x,y,t=1,k=1)=>{
t=Math.abs(t)<.3?.3*(t<0?-1:1):t;const q=(u,v)=>[x+u*t*k,y+v*k],p=l=>l.map(([u,v])=>q(u,v)),[rx,ry]=q(-13,-13);part(d,l=>poly(l,p([[-2,-10],[2,-10],[2,-2],[4,-2],[4,0],[-4,0],[-4,-2],
[-2,-2]])),REDS,{tidy:!1}),part(d,l=>poly(l,p([[4,-15],[4,-11],[-3,-10],[-8,-8],[-13,-4.6],[-13,-21.4],[-8,-18],[-3,-16]])),["#b9c0dc","#f4f6fc","#ffffff"],{n:3}),part(d,l=>poly(l,
p([[7.4,-16],[7.4,-10],[4,-10.6],[4,-15.4]])),REDS,{tidy:!1}),part(d,l=>ell(l,rx,ry,3,9*k),REDS),k>.7&&ell(d,rx-.4*Math.sign(t),ry,1.4,6.4*k,"#5a1826")};ITEMS.horn=(d,x,y)=>horn(d,
x-6*TURN*GROWN*AWAY,y,TURN,GROWN);const blast=(d,x,y,f)=>{for(let i=0;i<2;i++){const r=5+(f+i*5)%10,a=.5;for(let t=-a;t<=a;t+=.06)raw(d,x+6-(r+6)*Math.cos(t),y+(r+8)*1.25*Math.sin(
t),r<11?"#ffffff":"#cfc8ff")}};add("loud","Small moments","Finds a megaphone",{len:92,once:1,item:"horn",at:[9,55],pose:f=>{const on=bump(f,20,24,40,45)+bump(f,55,58,78,82),air=bump(
f,9,17,20,24)+bump(f,45,52,55,58),low=Math.max(1-go(f,2,12),go(f,83,91)),j=on>.5&&f%4<2?1:0;return{hx:-1*on+5*air+2*low+j,hy:13*on+6*air+17*low,ha:-5*air-12*low,lean:-7*on+4*air-8*
low,face:1,beak:.9*clamp(on*1.4-.4)+.25*air,wing:on*(.85+.12*Math.sin(f*1.6)),far:.7*on,sq:air>.6?-1:0,eye:on>.3?"mad":air>.5?"shut":"calm"}},fx:(d,f)=>{const hit=f>23&&f<42||f>57&&
f<80,j=hit&&f%4<2?-1:0;horn(d,9+j,55),hit&&blast(d,-5+j,42,f);for(const[a,b,t,c,x,y]of[[23,43,"HONK","#ffd166",-13,13],[57,81,"HONK!!","#ff8a7a",-14,9]])f>a&&f<b&&shout(d,x+(f%4<2?
1:0),y,t,Math.min(ramp(f,a,a+4),1-ramp(f,b-4,b)),c)}});const phone=(d,x,y)=>{part(d,l=>rect(l,x-3,y-10,7,11),["#23253a","#3a3e5c","#62688f"],{tidy:!1}),rect(d,x-2,y-8,5,7,"#9fd4ff"),
rect(d,x+1,y-9,1,1,WHITE)};ITEMS.phone=phone,add("selfie","Small moments","Takes his own picture",{len:80,once:1,item:"phone",at:[4,55],pose:f=>{const n=f<26?0:f<50?1:2,on=bump(f,2,
8,70,78);return{hy:[-2,3,-4][n]*on,hx:[0,-2,1][n]*on,ha:[0,12,-8][n]*on,wing:[0,.6,0][n]*on,lean:[6,0,9][n]*on,eye:n===0?"open":n===1?"happy":"shut",beak:n===1&&f>30&&f<46?1:0,tail:n===
2?1:0}},fx:(d,f)=>{phone(d,4,55);for(const s of[18,42,64]){const k=f-s;if(k>=0&&k<5){part(d,l=>ell(l,6,45,3+k,3+k),[WHITE],{ink:null});for(let i=0;i<6;i++){const a=i*TAU/6+.3;line(
d,6+Math.cos(a)*(5+k*2),45+Math.sin(a)*(5+k*2),6+Math.cos(a)*(8+k*2.4),45+Math.sin(a)*(8+k*2.4),"#fff2ad")}}}}}),ITEMS.minnow=(d,x,y)=>{part(d,l=>{ell(l,x,y-1,2.4,1.6),rect(l,x+2,y-
2,2,3)},GOLD,{tidy:!1}),put(d,x-1,y-1,INK)},ITEMS.lavafish=(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),poly(l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},["#d8431a","#ff8a2a","#ffd45e"],{tidy:!1}),
rect(d,x,y-2,2,1,"#ffe9a0"),put(d,x-2,y-2,INK)},add("chase","With the others","Goes after someone",{len:48,speed:2.6,pose:f=>({...step(f,2.2,8,5),dy:f%4<2?-1:0,hx:-9+2*wave(f,4),hy:13+
wave(f,4),ha:-4,lean:-9,wing:.75+.2*wave(f,6),far:.8+.2*wave(f,6),beak:f%16<11?1:.3,eye:"mad"}),fx:(d,f,P)=>{f%24<14&&lines(d,P,f);for(const o of[0,4,8]){const k=(f+o)%12;k<8&&ell(
d,52+k*2.6,54-k*.5,2-k*.2,2-k*.2,DUSTY)}}});const caught=o=>o?.item&&ITEMS[o.item]?o.item:"fish",fishIn=(d,P,o,f)=>{const[x,y]=tip(P),w=f%6<3?1:0;inFrame(0,0,(w?-14:10)*DEG,x+2,y,()=>ITEMS[caught(
o)](d,x+1,y+4))};add("snatch","With the others","Takes your fish",{len:44,once:1,keep:1,pose:f=>{const b=bump(f,0,8,9,13),k=bump(f,9,14,18,30);return{hx:4*b-9*k,hy:5*b+5*k,lean:4*b-
10*k,ha:6*b,beak:f>8&&f<15?1:f<15?0:.25,wing:.5*k,eye:f<30?"mad":"happy",tail:f>30?2*Math.sin(f*1.4):0}},held:(d,f,P,o)=>{f>14&&fishIn(d,P,o,f)},fx:(d,f,P)=>{f>13&&f<20&&lines(d,P,
f)}}),add("gobble","With the others","Swallows it whole",{len:72,once:1,keep:1,pose:f=>{const up=bump(f,2,9,38,48),toss=bump(f,8,11,12,16),gulp=bump(f,30,33,35,40);return{hx:3*up,hy:-3*
up-3*toss+3*gulp,ha:52*up,lean:5*up,beak:f>9&&f<30?1:f<10?.25:0,wing:.3*toss,eye:f<30?"open":f<40?"shut":f<64?"happy":"calm",tail:f>46&&f<62?2*Math.sin(f*1.3):0}},held:(d,f,P,o)=>{
f<11&&fishIn(d,P,o,f)},mid:(d,f,P,o)=>{const k=ramp(f,31,48);if(k>0&&k<1){const[x,y]=along(neck(P),1-k);part(d,l=>ell(l,x,y,6.4,4.4),coat(o),{tidy:!1})}},fx:(d,f,P,o)=>{if(f>10&&f<
30){const k=(f-11)/18,[x,y]=tip(P);inFrame(0,0,(-90+20*Math.sin(f))*DEG*Math.min(1,k*2),x,lerp2(y+2,y+3,k)-20*arc(k),()=>ITEMS[caught(o)](d,x,lerp2(y+2,y+3,k)-20*arc(k)+2))}}});const eyeWhite=d=>{
const seen=new Set,eye2=new Set;return d.forEach((c,i)=>{if(c!==WHITE||seen.has(i))return;const patch=[i];seen.add(i);for(const p of patch)for(const n of[p-1,p+1,p-104,p+104])d[n]&&
d[n]!==INK&&!seen.has(n)&&(seen.add(n),patch.push(n));if(patch.length<26)for(const p of patch)eye2.add(p)}),eye2},heated=(d,k,y0,o)=>{const eye2=eyeWhite(d),suit=SUITS[wears(o||{}).
find(k2=>SUITS[k2])],his=[...COLOURS[o?.colour]||COLOURS.white,...suit?.c||[],...wears(o||{}).includes("bee")?[GOLD,["#1c1a2c","#2f2b45","#4d4868"]]:[]].flat();return d.map((c,i)=>{
if(!c||k<=0||c===INK||!his.includes(c)||eye2.has(i))return c;const y=Math.floor(i/104)-20,t=clamp((y-y0)/5)*k;return t>.1?mix(c,"#ff4a1f",.62*Math.round(t*3)/3):c})};add("burn","Wi\
th the others","That was a lava fish",{len:144,once:1,keep:1,pose:f=>{const up=go(f,18,40)*(1-go(f,100,112)),j=f>26&&f<48?f%4<2?1:-1:0,fire=bump(f,50,54,92,98),c=Math.max(bump(f,104,
107,108,112),bump(f,118,121,122,126)),hot=f>48&&f<100;return{hx:3*fire+j-3*c,hy:-3*up*(1-fire)+5*fire+5*c,ha:10*bump(f,34,44,48,52)-5*fire,lean:-5*fire+5*bump(f,36,44,48,52)-3*c,beak:fire>
.1?fire:c>.2?.7:0,wing:fire*(.75+.3*wave(f,8)),far:fire*(.8+.2*wave(f,8)),l1y:hot&&f%8<4?-4:0,l2y:hot&&f%8>=4?-4:0,dy:hot&&f%4<2?-1:0,eye:f<14?"happy":f<20?"open":f<100?"wide":f<128?
"sad":f<134?"shut":"calm"}},post:(d,f,P,o)=>heated(d,1-go(f,92,120),lerp2(52,12,go(f,18,46)),o),fx:(d,f,P)=>{const[x,y]=tip(P);f>30&&f<50&&smoke(d,f,25+P.hx,18+P.hy),f>20&&f<54&&sweat(
d,f,35+P.hx,22+P.hy);const n=bump(f,51,57,90,97);if(n>.1){const L=27*n,w=s=>Math.sin(TAU*(f*s/24));for(const[z,c]of[[1,["#dc3a1a","#ff7a1f","#ffb545"]],[.55,null]]){const p=[[x+1,y-
.6],[x-L*z*.4,y-4.6*z+w(3)],[x-L*z*.8,y-6*z+w(2)],[x-L*z-2*w(4),y+w(3)],[x-L*z*.8,y+6*z-w(3)],[x-L*z*.4,y+4.4*z],[x+1,y+1.4]];c?part(d,l=>blob(l,p),c,{ink:null,n:2}):blob(d,p,"#ffe\
18b")}for(let i=0;i<4;i++){const k=(f+i*5)%20/20;rect(d,x-L*(.6+k*.5),y-4-k*12+i*2,1,1,i%2?"#ffd45e":"#ff7a1f")}}for(const s of[106,120]){const k=(f-s)/14;if(k>0&&k<1){const z=3.4-
k*1.6;ell(d,x-3-k*7,y-k*9,z,z,"#5d5967"),ell(d,x-1-k*4,y+1-k*5,z*.6,z*.6,"#7d788f")}}}}),add("slip","With the others","Slips on the ice",{len:100,once:1,pose:f=>{const a=bump(f,0,3,
22,26),k=go(f,24,36),u=go(f,72,86),q=k*(1-u),s=f>88&&f<96?Math.sin(f*2):0;return{l1x:a*7*Math.sin(f*1.5)-8*q,l2x:-a*7*Math.sin(f*1.5)-5*q,l1y:a*Math.min(0,3*Math.cos(f*1.5)),l2y:-a*
Math.max(0,3*Math.cos(f*1.5)),lean:a*7*Math.sin(f/3)+3*s,rot:62*DEG*q,dy:-15*arc(ramp(f,24,38))+q-3*arc(ramp(f,38,44)),hx:a*3*Math.sin(f/2.4)+2*q,hy:4*a+q,wing:a*(.7+.3*wave(f,8))+
.45*q,far:a,beak:f<40?.9:0,eye:f<38?"wide":f<66?"x":f<74?"shut":f>86?"mad":"calm",tail:2*s}},fx:(d,f,P,o)=>{if(dust(d,f-37,44,12),f>42&&f<70&&stars3(d,f,48,14,8*Math.min(ramp(f,42,
48),1-ramp(f,64,70))),plume(d,f-38,58,44,1,o),f<24)for(let i=0;i<3;i++){const k=(f+i*4)%12/12;rect(d,44+k*12,55-5*arc(k),1,1,WHITE)}}}),Object.assign(LETTERS,{S:[".##","#..",".#.",
"..#","##."],T:["###",".#.",".#.",".#.",".#."],P:["##.","#.#","##.","#..","#.."],M:["#...#","##.##","#.#.#","#...#","#...#"],R:["##.","#.#","##.","#.#","#.#"]});const stands=(d,f,len,x,fn,y=56)=>rises(
d,go(f,0,9)*(1-go(f,len-10,len-1)),x,fn,y),TIMBER=["#5b3a29","#8a5a3b","#b98154"],STONE=["#5a5b67","#8a8c9c","#c3c6d4"],BLACK=["#15151f","#2b2c3b","#5a5c74"],wide=X=>{const c=X(24),
g=(X(34)-X(14))/20,s=(g<0?-1:1)*Math.max(.62,Math.abs(g));return x=>c+(x-24)*s},helmet=(d,X0,k)=>{if(k<=0)return;const X=wide(X0);(fn=>fn())(()=>grow(d,k,...at(24,24),l=>{part(l,m=>poly(
m,[[18,26],[18,21],[20,18.6],[23,17.4],[26,17.6],[29,19.6],[30,23],[31,27],[34,32],[26,32],[25,27.6],[18,27.6]].map(([x,y])=>[X(x),y])),BLACK,{n:2});for(const y of[0,1])rect(l,Math.
min(X(17),X(25)),23-y,9,1,y?"#5a5c74":BLACK[0]);part(l,m=>rect(m,Math.min(X(20),X(23)),24,4,2),["#ff5a5a"],{tidy:!1})}))},box=(l,x,y,w,h)=>poly(l,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]),
saber=(d,x,y,a,n,c)=>inFrame(0,0,a,x,y,()=>{n>=2&&(part(d,l=>box(l,x-1,y-8-n,3,n+2),[c[0],c[0],c[0]],{tidy:!1}),line(d,x+.5,y-7,x+.5,y-7-n,c[1])),part(d,l=>box(l,x-1,y-7,3,14),["#6\
f7287","#a9adbf","#e3e6f0"],{tidy:!1}),part(d,l=>box(l,x-1.5,y-8,4,2),BLACK,{tidy:!1})});add("father",EGG,"Somebody's father",{len:158,once:1,keep:1,pose:f=>{const k=bump(f,22,32,124,
134),h=bump(f,60,65,78,84),low=bump(f,0,8,14,24)+bump(f,136,144,147,157);return{hx:6*low-5*k-2*h,hy:10*low-4*k+4*h,ha:12*low,face:1-2*low,wing:.3*low+.5*h,lean:4*k-6*h,beak:.3*h,nohat:f>
9&&f<146?1:0,eye:k>.5?"calm":"open",sq:k>.9&&f%24<8?-1:0}},onHead:(d,X,f)=>helmet(d,X,bump(f,5,12,143,150)),held:(d,f,P)=>{const out=go(f,8,14)*(1-go(f,142,147));if(out<.1)return;const[
x,y0]=tip(P),y=y0+4*(1-Math.abs(P.face)),side=-88*(1-go(f,19,27)*(1-go(f,134,141)));grow(d,out,x,y-2.4,l=>saber(l,x,y-2.4,(side+6*wave(f,1)*bump(f,34,44,114,122))*DEG,20*bump(f,34,
44,114,122),["#ff3b4a","#ffd6d6"]))},fx:(d,f,P)=>{const x=lerp2(-24,0,ramp(f,2,22))-24*ramp(f,126,146),at2=Math.max(x,-11),no=f>88&&f<116,go2=f<22||f>126;sunk(d,1,0,m=>{const t=layer();
mirrored(t,at2+2,f<126,l=>chick(l,at2+2,55,f,{kind:0,open:no,up:no?2:0,walk:go2})),lower(m,t,(at2-x)*1.2)}),shout(d,36,4,"HONK",Math.min(ramp(f,60,64),1-ramp(f,80,85)),"#ff8a7a"),says(
d,-10,30,"NOO!",Math.min(ramp(f,88,92),1-ramp(f,112,116)))}});const KID=[["...r....","..rrr...",".rrrrr..","..sss...","..sks...","..bbb...",".sbbbs..","..ppp...","..p.p...","..o.o.\
.."],{r:"#d62f3f",s:"#f2c49a",k:INK,b:"#5b9bec",p:"#5a3a2a",o:"#3a2a22"}];add("nils",EGG,"A boy on his back",{len:176,once:1,keep:1,pose:f=>{const a=bump(f,34,52,134,152),g=FLY(8),
look=bump(f,4,12,22,30)+bump(f,154,160,168,175),s=Math.sin(TAU*f/24);return{dy:Math.round((g.dy-2+s)*a),hx:g.hx*a+5*look,hy:g.hy*a+3*look,face:1-2*Math.min(1,look),wing:a*(.5+.34*s),
l1x:g.l1x*a,l2x:g.l2x*a,l1y:g.l1y*a,l2y:g.l2y*a,by:3*bump(f,18,24,30,36),noshadow:a>.4?1:0,rider:f>24&&f<160?1:0,eye:a>.8?"happy":look>.4?"open":"calm"}},bg:(d,f)=>{const k=bump(f,
46,60,126,140);if(k>.1)for(const[o,y,z]of[[0,-8,1],[46,14,.8],[84,2,.7]]){const x=-12+(f*1.6+o)%100,e=Math.min(1,(x+12)/14,(88-x)/14)*k*z;grow(d,e,x,y+4,l=>part(l,m=>{ell(m,x,y,7,3),
ell(m,x+2,y-2,4,3)},["#c3cfe8","#eef3ff","#ffffff"],{ink:null}))}},fx:(d,f,P)=>{const up=ramp(f,22,32),off=ramp(f,150,160),rx=42,ry=38+P.by+P.dy;let x=rx,y=ry;f<22?(x=lerp2(94,62,ramp(
f,0,20)),y=55):up<1?(x=lerp2(62,rx,up),y=lerp2(55,ry,up)-12*arc(up)):off>0&&(x=lerp2(rx,66,off),y=lerp2(ry,55,off)-10*arc(off)),f>160&&(x=lerp2(66,94,ramp(f,161,175)));const b=(f<20||
f>161)&&f%6<3?1:0;climb(d,x,6,(l,x2)=>still(()=>inked(l,x2-3,y-9-b,KID[0],KID[1])),1.6)}});const quiff=(d,X0,k)=>{if(k<=0)return;const X=wide(X0),[u,v]=at(X(24),21);grow(d,k,u,v,l=>{
part(l,m=>blob(m,[[15,20.6],[12.8,17.4],[14.4,14],[20,12.6],[26,13.6],[30,17],[31,22],[30.6,28],[28,28],[27,23],[21,21.8]].map(([x,y])=>[X(x),y])),["#9a4a1e","#d8742c","#ffa85c"],{
n:2}),line(l,X(16),18,X(20),16,"#ffa85c"),line(l,X(20),16,X(26),17,"#ffa85c")})};add("roll",EGG,"He will never give you up",{len:128,once:1,keep:1,pose:f=>{const k=bump(f,14,22,108,
118),s=Math.sin(TAU*f/16)*k,t=Math.sin(TAU*f/32)*k,w=bump(f,0,6,10,18)+bump(f,112,118,122,127);return{hx:5*w-2*s,hy:9*w+(s>.3?1:0),face:1-2*Math.min(1,w),lean:7*s,l1x:3*t,l2x:-3*t,
l1y:Math.min(0,4*s),l2y:Math.min(0,-4*s),wing:k*(.3+.28*Math.max(0,t)),beak:k>.6&&f%12<7?.8:0,nohat:f>13&&f<119?1:0,eye:k>.5&&f%48<30?"happy":"calm"}},onHead:(d,X,f)=>quiff(d,X,bump(
f,8,16,114,124)),fx:(d,f)=>{if(stands(d,f,128,4,l=>{part(l,m=>rect(m,4,33,1.4,23),STONE,{tidy:!1}),part(l,m=>ell(m,4.5,56,5,1),BLACK,{tidy:!1}),part(l,m=>ell(m,4.6,31,2.4,3),BLACK,
{tidy:!1})}),f>24&&f<106)for(const[o,x,c]of[[0,-8,"#ffd166"],[16,60,"#b496f5"],[32,12,"#ff9db0"]]){const k=(f+o)%48;k<34&&art(d,x+2*Math.sin(k/5),20-k*.6,[".##",".#.",".#.","##.","\
##."],{"#":c})}}});const DOOR=[3,0,58,57],hole=(x,y,k)=>{const a=Math.atan2(y-27,x-24);return Math.hypot((x-24)/1.15,y-27)<(9.6+2.2*Math.sin(a*7))*k};add("door",EGG,"He is coming i\
n",{len:128,once:1,keep:1,pose:f=>{const b=[26,40,52].map(s=>bump(f,s-5,s,s+1,s+6)).reduce((a,c)=>Math.max(a,c)),k=bump(f,60,66,100,108);return{hx:-5*b*(1-k),hy:3*k,lean:-5*b,face:1-
.95*k,beak:k>.6?f>72&&f<94?1:.4:0,dx:k>.5&&f>72&&f<94&&f%4<2?1:0,eye:k>.4?"wide":"mad",nohat:(k>.2,0)}},post:(d,f,P)=>{const g=go(f,2,14)*(1-go(f,112,126));if(g<.1)return d;const t=layer(),
[x,y,w,h]=DOOR,k=f<26?0:f<40?.16:f<52?.4:lerp2(.4,1,go(f,58,64)),j=[26,40,52].some(s=>f>=s&&f<s+3)?-1:0;if(still(()=>{part(t,l=>rect(l,x+j,y,w,h),TIMBER,{tidy:!1,n:2});for(let i=1;i<
6;i++)rect(t,x+j+i*11,y+1,1,h-2,TIMBER[0]);for(const v of[6,46])part(t,l=>rect(l,x+j+1,y+v,w-2,4),["#6e4530","#9b6845","#c08a5c"],{tidy:!1});part(t,l=>ell(l,x+j+53,32,2,2),GOLD,{tidy:!1})}),
k>0)for(let q=0;q<80;q++)for(let p=0;p<104;p++){const u=p-16,v=q-20;t[q*104+p]&&hole(u,v,k)?t[q*104+p]=null:t[q*104+p]&&hole(u,v,k+.16)&&(t[q*104+p]=hole(u,v,k+.06)?INK:"#e3b98a")}
const o=d.slice(),cut=layer(),rise=Math.round((1-g)*h);for(let i=0;i<t.length;i++)t[i]&&i+rise*104<t.length&&(i/104|0)+rise<=77&&(cut[i+rise*104]=t[i]);for(let i=0;i<d.length;i++)cut[i]&&
(o[i]=cut[i]);for(const s of[26,40,52,61]){const n=f-s;if(n>=0&&n<12)for(let i=0;i<7;i++){const a=i*TAU/7+s;rect(o,22+Math.cos(a)*(5+n*2),26+Math.sin(a)*(4+n*1.4)+n*n*.12,2,1,i%2?"\
#e3b98a":TIMBER[1])}}return shout(o,15,41,"HONK!",Math.min(ramp(f,70,74),1-ramp(f,92,97))),o}});const bandOf=(d,X,k,f)=>{if(k<=0)return;const[u,v]=at(X(28),22);grow(d,k,u,v,l=>{const w=Math.
sin(f/3)*1.4;part(l,m=>{line(m,X(28.6),23,X(34),25+w,1,2),line(m,X(28.6),23,X(33),28+w,1,2)},REDS,{tidy:!1}),part(l,m=>poly(m,[[X(19),21.4],[X(29),21.4],[X(29.4),24],[X(19),24]]),REDS,
{tidy:!1})})};add("crane",EGG,"One leg, one kick",{len:128,once:1,keep:1,pose:f=>{const k=bump(f,20,34,104,116),j=f>70&&f<88?arc((f-70)/18):0,kick=bump(f,72,76,82,88),c=bump(f,62,68,
70,73),w=bump(f,0,6,10,18)+bump(f,116,120,122,127),t=k>.95&&f<64?wave(f,1):0;return{hx:6*w-1*k,hy:11*w-4*k+5*c,face:1-2*Math.min(1,w),wing:k*(.92-.5*c)+.04*t,far:k*(.92-.5*c),lean:8*
k-5*c+8*kick+2*t,l2y:-10*k*(1-kick)-12*kick,l2x:-2*k-13*kick,l1y:3*j,dy:-15*j,by:4*c,beak:kick,nohat:0,eye:k>.5?f>34&&f<60?"shut":"mad":"calm"}},onHead:(d,X,f)=>bandOf(d,X,bump(f,8,
16,116,125),f),bg:(d,f)=>stands(d,f,128,-4,l=>{for(const x of[-12,5])part(l,m=>rect(m,x,34,3,22),TIMBER,{tidy:!1});f<77&&part(l,m=>rect(m,-13,30,22,4),["#c08f3a","#e8c07a","#ffe3ae"],
{tidy:!1})}),fx:(d,f)=>{const n=f-77;if(n>=0){n<6&&star(d,1,30,4-(n>>1));for(const s of[-1,1]){const a=s*Math.sin(Math.PI*Math.min(1,n/16)),y=Math.min(54,31-n*1.2+n*n*.16),g=1-ramp(
f,117,127);grow(d,g,-2+s*(6+Math.min(n,9)*.6),y,l=>inFrame(0,0,a,-2+s*7,y,()=>part(l,m=>rect(m,-2+s*7-5,y-2,10,4),["#c08f3a","#e8c07a","#ffe3ae"],{tidy:!1})))}}dust(d,f-88,38,12)}});
const band=(d,x,y,f)=>{inked(d,x-3,y-6,["..ggh..",".g...g.","g.....h","g.....g","d.....g",".d...g.","..ddd.."],{g:GOLD[1],h:GOLD[2],d:GOLD[0]}),f%24<12&&star(d,x+3,y-6,f%24>2&&f%24<
9?2:1)},vanish=(d,k)=>k<=0?d:d.map((c,i)=>c&&hash(i*1.37)<k*1.05?null:c);add("ring",EGG,"His own, his precious",{len:160,once:1,keep:1,pose:f=>{const a=bump(f,10,20,24,32),h=bump(f,
32,40,62,68),z=bump(f,118,124,128,136);return{hx:-6*a-1*h-6*z,hy:15*a+8*h+14*z,ha:-18*a-6*h-16*z,lean:-9*a-4*h-8*z,by:2*h,beak:f>14&&f<21?.6:f>33&&f<60&&f%10<5?.4:0,tail:h>.6?2*Math.
sin(f):0,l1x:f>80&&f<108?3*wave(f,6):0,l2x:f>80&&f<108?-3*wave(f,6):0,noshadow:f>74&&f<114?1:0,eye:h>.4?"wide":f>134&&f<150?"sad":f>4&&f<30?"open":"calm"}},held:(d,f,P)=>{if(f>21&&
f<122){const[x,y]=tip(P);band(d,x+1,y+6,f)}},post:(d,f)=>vanish(d,bump(f,64,78,108,120)),fx:(d,f)=>{if(f<22&&climb(d,lerp2(-22,7,1-(1-ramp(f,0,12))**2),5,(l,x)=>band(l,x,55-4*arc(ramp(
f,3,9)),f)),f>120){const y=55-6*arc(ramp(f,122,130));climb(d,lerp2(7,-24,ramp(f,143,158)**1.5),5,(l,x)=>band(l,x,y,f))}says(d,-8,8,"MINE",Math.min(ramp(f,38,42),1-ramp(f,58,63)))}}),
A.ring.after=1,A.ring.over=(d,f)=>{if(f>80&&f<108){shout(d,2,14,"HONK?",Math.min(ramp(f,80,84),1-ramp(f,103,108)));for(const i of[0,1,2]){const k=f-82-i*8;k>0&&k<8&&dust(d,k,36+i*2,
3)}}},A.ring.post=(p=>(d,f,P,o)=>{const r=p(d,f,P,o);return A.ring.over(r,f),r})(A.ring.post);const PIPE=["#2c7a4b","#5cc06f","#b6f0a8"],tube=(d,x,y,down,k)=>{if(!(k<.05))if(down){
const h=30*k;part(d,l=>rect(l,x-6,-21,12,Math.max(1,y+21-5-30+h)),PIPE,{tidy:!1,n:3}),part(d,l=>rect(l,x-7,y-5-30+h,14,5),PIPE,{tidy:!1,n:3})}else{const t=lerp2(57,y,k);part(d,l=>rect(
l,x-6,t+4,12,Math.max(0,57-t-4)),PIPE,{tidy:!1,n:3}),t<53&&part(d,l=>rect(l,x-7,t,14,5),PIPE,{tidy:!1,n:3})}},SCORE=[[".####.","######","##..##","##..##","##..##","##..##","######",
".####."],["..##..",".###..","####..","..##..","..##..","..##..","######","######"],["#####.","######","....##",".#####","#####.","##....","######","######"]];add("flappy",EGG,"Bet\
ween the pipes",{len:144,once:1,keep:1,pose:f=>{const a=bump(f,4,18,108,112),n=(f-18)%18,up=f>18&&f<108?n/18:0,hop=5*arc(up),hit=f>108,fall=ramp(f,110,118),down=hit?1-go(f,126,140):
0,g=FLY(0);return{dy:Math.round(hit?lerp2(-13,0,fall*fall):(-11-hop)*a),rot:hit?-10*DEG*(1-fall):(up<.22?lerp2(-8,8,ease(up/.22)):lerp2(8,-8,(up-.22)/.78))*DEG*a*(f<108?1:0),wing:hit?
.5*down:a*(n<8&&f>18?1-n/8:.2)+.1*a,hx:hit?-7*down:g.hx*a,hy:hit?20*down:g.hy*a,by:hit?6*down*fall:0,l1x:(hit?0:g.l1x)*a,l2x:(hit?0:g.l2x)*a,l1y:g.l1y*a,l2y:g.l2y*a,beak:hit?.6*down:
n<6&&a>.8?.5:0,noshadow:a>.5&&!hit?1:0,eye:hit?f<130?"x":"calm":f>98?"wide":"open"}},bg:(d,f)=>{for(const[s,y]of[[22,45],[52,41],[82,25]]){const x=-10+(Math.min(f,108)-s)*(s===82?.62:
2.1),k=Math.min(clamp((f-s)/9),clamp((84-x)/14))*(1-go(f,118,132));f>s&&x<86&&(tube(d,x,y,0,k),tube(d,x,y-45,1,k))}},fx:(d,f,P)=>{const n=f<48?0:f<78?1:2;f>18&&f<116&&grow(d,Math.min(
ramp(f,18,24),1-ramp(f,110,116)),72,-10,l=>part(l,m=>{art(m,68,-17,SCORE[n],{"#":1})},[WHITE],{tidy:!1})),f>107&&f<113&&star(d,8,26,4),dust(d,f-118,38,16),f>118&&f<132&&stars3(d,f,
24+P.hx,17+P.hy)}});const brolly=(d,x,y,k,c=REDS)=>{line(d,x,y,x,y-25,"#5b3a29",1),part(d,l=>{rect(l,x,y,1,3),rect(l,x+1,y+2,2,1)},TIMBER,{tidy:!1});const w=lerp2(2,17,k),h=lerp2(16,
8,k),t=y-26-(1-k)*0;part(d,l=>{const p=[[x-w,t+h],[x-w*.75,t+h*.35],[x,t],[x+w*.75,t+h*.35],[x+w,t+h]];if(k>.5)for(let i=1;i<4;i++)p.push([x+w-i*w/2+w/4,t+h-1.6],[x+w-i*w/2,t+h]);blob(
l,p)},c,{n:2}),rect(d,x,t-3,1,3,INK)},drizzle=(d,f,k,gap)=>{if(!(k<=0))for(let i=0;i<26*k;i++){const p=(f*3.2+i*37)%76,x=-14+i*23.7%100,y=-20+p;gap&&gap(x,y)||(raw(d,x,y,"#a9d1ff"),
raw(d,x,y+1,"#a9d1ff"),raw(d,x,y+2,"#7cc7ff"))}};add("singin",EGG,"Singing in the puddles",{len:160,once:1,keep:1,pose:f=>{const w=bump(f,2,8,12,20)+bump(f,146,150,153,159),k=bump(
f,26,34,134,142),s=Math.sin(TAU*f/16)*k,sp=bump(f,78,86,118,126);return{hx:6*w-1*k,hy:11*w-2*k,face:1-2*Math.min(1,w),lean:5*k+5*s,l1y:Math.min(0,6*s),l2y:Math.min(0,-6*s),wing:.3*
w+sp*(.5+.3*Math.abs(s)),far:sp*.6,dy:-Math.round(3*Math.abs(s)*sp),beak:k>.5&&f%16<9?.4:0,eye:k>.4?"happy":"calm"}},bg:(d,f,P)=>{{const[x,y]=tip(P);drizzle(d,f,Math.min(ramp(f,12,
26),1-ramp(f,132,146)),(u,v)=>Math.abs(u-x)<19&&v>y-26)}stands(d,f,160,68,l=>{part(l,m=>{rect(m,67,2,3,54),rect(m,64,53,9,3)},BLACK,{tidy:!1}),part(l,m=>poly(m,[[64,2],[73,2],[72,-7],
[65,-7]]),["#e0a83a","#ffe08a","#fff6cf"],{tidy:!1}),part(l,m=>rect(m,64,-10,9,2),BLACK,{tidy:!1})});const k=bump(f,20,36,136,150);k>.1&&(ell(d,36,56,20*k,2.2,"#3568b8"),ell(d,36,55.6,
17*k,1.3,"#7cc7ff"))},held:(d,f,P)=>{const k=bump(f,14,20,142,148);if(k>.1){const[x,y]=tip(P);inFrame(0,0,-P.ha*DEG,x,y,()=>grow(d,k,...at(x,y),l=>brolly(l,x+1,y+1,bump(f,20,28,132,
140))))}},fx:(d,f)=>{if(f>36&&f<134)for(let i=0;i<4;i++){const q=(f+i*4)%16;if(q<9)for(const s of[-1,1])drop(d,(i%2?41:32)+s*(4+q*1.5),53-10*arc(q/9))}}});const motor=(d,x,y,f,c=BLUE,stop)=>{
part(d,l=>blob(l,[[x-13,y-4],[x-13,y-9],[x-7,y-10],[x-4,y-16],[x+5,y-16],[x+8,y-10],[x+13,y-8],[x+13,y-3],[x,y-3]]),c,{n:2}),part(d,l=>poly(l,[[x-3,y-10],[x-2,y-14],[x+4,y-14],[x+6,
y-10]]),["#8fd6ff","#cfeaff",WHITE],{tidy:!1});for(const i of[-7,7])part(d,l=>ell(l,x+i,y-2.6,3,3),BLACK,{tidy:!1}),put(d,x+i+(stop?0:Math.cos(f)),y-2.6+(stop?0:Math.sin(f)),WHITE);
rect(d,x+11,y-8,2,2,"#ffe08a")};add("road",EGG,"Make way",{len:176,once:1,keep:1,pose:f=>{const w=bump(f,0,6,10,18)+bump(f,160,165,168,175),k=bump(f,16,24,150,160),h=bump(f,64,67,76,
82),l=bump(f,90,98,126,134);return{hx:6*w-2*h,hy:11*w-3*k+3*h,face:1-2*Math.min(1,w)-1.9*l*(w>.1?0:1),lean:6*k-4*h,wing:.5*w*.5+.45*h,eye:h>.3?"mad":l>.5?"happy":"calm",beak:0}},bg:(d,f)=>{
for(let i=0;i<4;i++){const t=ramp(f,84+i*9,142+i*9),x=lerp2(94,-26,t);t>0&&t<1&&gosling(d,x,55,f+i*3,{kind:i,walk:1})}},held:(d,f,P)=>{const k=bump(f,10,16,158,164);if(k<=.1)return;
const[x,y]=tip(P);grow(d,k,x,y,l=>{part(l,m=>rect(m,x-1,y-14,2,18),GREY,{tidy:!1}),part(l,m=>blob(m,[[x-6,y-23],[x-2.6,y-26],[x+2.6,y-26],[x+6,y-23],[x+6,y-18],[x+2.6,y-14.6],[x-2.6,
y-14.6],[x-6,y-18]]),REDS,{tidy:!1}),rect(l,x-4,y-21,9,2,WHITE)})},fx:(d,f)=>{const x=lerp2(-34,0,go(f,26,54))-34*ramp(f,156,173)**1.6;if(climb(d,x,14,(l,x2)=>motor(l,x2,56-(f>54&&
f<60?1:0),f,BLUE,f>54)),f>56&&f<66)for(const j of[0,3,6])rect(d,-14-j/3,40+j,2,1,WHITE);shout(d,-14,20,"BEEP",Math.min(ramp(f,58,61),1-ramp(f,68,72)),"#8fd6ff"),says(d,34,8,"NO!",Math.
min(ramp(f,66,69),1-ramp(f,82,87)),-1)}});const PLANE=[["...yyyyyyy......","....d...d.......","k...d...d.....yy","kdyyyyyyyyyyyyyy","kyyyyyyyyyyyyyyd","k..ddddddddddd..","..yyyyyyy\
yy.....","....d...........","...kk..........."],{d:"#b8791e",y:"#ffd04f",k:INK}],tower=(d,y)=>{part(d,l=>poly(l,[[24,y],[51,y],[51,y+7],[55,y+7],[55,80],[20,80],[20,y+7],[24,y+7]]),
["#4a4e6c","#6d7296","#a3a9cc"],{n:2,tidy:!1});for(let j=0;j<8;j++)for(let i=0;i<6;i++)y+10+j*5<57&&rect(d,24+i*5,y+10+j*5,2,3,hash(i*7+j*3)>.4?"#ffe08a":"#3a3e5c")};add("kong",EGG,
"King of the skyline",{len:168,once:1,keep:1,pose:f=>{const r=Math.round(17*bump(f,6,26,144,162)),b=bump(f,34,38,60,66),s=f>36&&f<62?Math.sin(f*1.3):0,g=bump(f,82,88,92,100),n=bump(
f,112,116,130,136);return{dy:-r,noshadow:r>2?1:0,wing:b*(.6+.3*s)+.9*n,far:b*(.6-.3*s)+.85*n,lean:9*b-9*g+6*n,hy:-3*b+2*g,hx:-8*g,ha:10*b+12*n,beak:f>84&&f<90||f>114&&f<132?1:f>38&&
f<60&&f%8<5?.9:0,eye:b+g+n>.2?"mad":"open"}},fx:(d,f,P)=>{const t=lerp2(58,39,bump(f,4,26,144,164));t<57&&ground(d,l=>tower(l,t),57);const fly=(s,y,dir)=>{const k=(f-s)/44;if(k>0&&
k<1){const x=dir>0?lerp2(-6,78,k):lerp2(78,-6,k),v=lerp2(64,y,ease(Math.min(1,k*4.5,(1-k)*4.5)))+4*Math.sin(k*9);ground(d,l=>inked(l,x-8,v-4,PLANE[0],PLANE[1],dir>0),57)}};if(fly(32,
-6,-1),fly(50,-12,1),f>62&&f<89){const k=ramp(f,62,88),x=lerp2(-6,5,k),v=lerp2(64,8,ease(k));ground(d,l=>inked(l,x-8,v-4,PLANE[0],PLANE[1],!0),57)}f>60&&f<62},held:(d,f,P)=>{if(f>=
89&&f<112){const[x,y]=tip(P);inked(d,x-13,y-4,PLANE[0],PLANE[1],!0)}},bg:(d,f)=>{const k=f-112;if(k>=0&&k<27){const x=12-k*.8,y=12+k*k*.09;ground(d,l=>inFrame(0,0,-k*.18,x,y,()=>inked(
l,x-8,y-4,PLANE[0],PLANE[1],!0)),57),smoke(d,f,x+4,y-2)}}});const inPicture=(d,x0,y0,x1,y1,k,sky,frame2=GOLD)=>{grow(d,k,(x0+x1)/2,y1,l=>{part(l,m=>rect(m,x0,y0,x1-x0,y1-y0),frame2,
{tidy:!1,n:2});for(let y=y0+4;y<y1-4;y++)for(let x=x0+4;x<x1-4;x++)raw(l,x,y,x===x0+4||y===y0+4?INK:sky(x,y))})},DUSKY=["#d8432a","#f0702c","#ffa23f","#ffc861"];add("scream",EGG,"A\
 very famous painting",{len:128,once:1,keep:1,pose:f=>{const k=bump(f,22,34,104,116),s=k>.9&&f%4<2?1:0,j=bump(f,40,46,94,102);return{face:1-k,hx:6*k+s*j,hy:-1*k+2*j,lean:3*Math.sin(
f/5)*j,wing:.86*k,far:.86*k,beak:j,eye:j>.3?"wide":k>.3?"open":"calm"}},bg:(d,f)=>inPicture(d,-8,-14,74,57,go(f,2,16)*(1-go(f,112,126)),(x,y)=>{if(y>44){const r=Math.round(y-44);return(x+
r*2)%9<1?"#5b3a29":"#8a5a3b"}if(y>41)return y>42?"#5b3a29":"#b98154";const v=y+4*Math.sin(x/9+f/14)+3*Math.sin(x/5+y/7);return v>27?Math.floor(v/3)%2?"#27406e":"#3a5c96":DUSKY[(Math.
floor(v/4)%4+4)%4]}),fx:(d,f)=>{if(bump(f,42,48,92,98)>.3)for(let i=0;i<3;i++){const r=14+(f+i*6)%18;for(const s of[-1,1])for(let a=-.5;a<.5;a+=.09)raw(d,30+s*Math.cos(a)*r,29+Math.
sin(a)*r,r<24?WHITE:"#ffe9a0")}}});const blade=(d,x,y,a,k=1)=>inFrame(0,0,a,x,y,()=>{part(d,l=>ell(l,x+.5,y-7.5,2,1.8),GOLD,{tidy:!1}),part(d,l=>box(l,x-1,y-6,3,13),WOOD,{tidy:!1}),
part(d,l=>poly(l,[[x-1.5,y+8],[x+2.5,y+8],[x+2.5,y+24*k],[x+.5,y+27*k],[x-1.5,y+24*k]]),["#8a93a8","#d7deea","#ffffff"],{tidy:!1}),part(d,l=>box(l,x-4.5,y+6,10,2),GOLD,{tidy:!1})}),
inStone=(d,x,y)=>{const t=layer();blade(t,x,y,0);for(let i=0;i<6864;i++)t[i]&&(d[i]=t[i])},rock=(d,x)=>{part(d,l=>blob(l,[[x-13,56],[x-11,48],[x-5,44],[x+5,44],[x+11,49],[x+13,56]]),
STONE,{n:3}),rect(d,x-2,45,5,1,INK)};add("steal-sword",EGG,"One tug",{len:136,once:1,keep:1,pose:f=>{const a=bump(f,12,20,95,103),u=bump(f,27,32,81,90),l=bump(f,48,54,66,72),z=bump(
f,100,104,122,128);return{hx:keys(f,[12,0],[20,-10.5],[32,-10.5],[38,-6],[73,-6],[81,-10.5],[95,-10.5],[103,0])+2*z,hy:keys(f,[12,0],[20,-1],[27,-1],[32,-11],[38,-6],[73,-6],[81,-11],
[90,-1],[95,-1],[103,0])+(f>20&&f<27&&f%3<1?-1:0)-3*z,lean:-5*a+9*u+5*z,ha:14*z,beak:f>14&&f<21||f>92&&f<98?.6:z>.5&&f%10<6?.25:0,wing:.55*bump(f,27,31,38,46),lx:l>.5?1:z>.5?flip(f,
9,2):0,ly:l>.5?1:0,eye:f>26&&f<46?"wide":l>.3||z>.3?"open":"calm"}},bg:(d,f)=>{f>36&&f<74&&rays(d,bump(f,36,42,62,72),9,12),stands(d,f,136,4,l=>{rock(l,4),(f<20||f>92)&&inStone(l,4,
26)})},held:(d,f,P)=>{if(f<20||f>92)return;const[x,y]=tip(P),k=go(f,32,39)*(1-go(f,73,81));k>.02?blade(d,x,y-2.4,Math.PI*k,1-.22*Math.sin(Math.PI*k)):inStone(d,x,y-2.4)},fx:(d,f)=>{
const q=Math.min(ramp(f,50,55),1-ramp(f,66,71));if(bubble(d,34,-8,11,11,(x,y)=>word(d,x+4,y+3,"?","#5b55a0"),q,-1),f>102&&f<126){const k=(f-102)%24;art(d,4+2*Math.sin(k/4),14-k*.5,
[".##",".#.",".#.","##.","##."],{"#":"#cfc8ff"})}}});const upHat=(d,x,y)=>{part(d,l=>poly(l,[[x-8,y-13],[x+8,y-13],[x+7,y],[x-7,y]]),BLACK,{tidy:!1,n:2}),part(d,l=>rect(l,x-11,y-15,
23,3),BLACK,{tidy:!1}),rect(d,x-7,y-11,15,2,REDS[1])},slice=(d,x,y)=>{part(d,l=>{ell(l,x-2.2,y-2.4,2.8,2.4),ell(l,x+2.4,y-2.4,2.8,2.4),rect(l,x-4,y-2,9,6)},["#8a4f24","#b9743a","#d\
99a58"],{tidy:!1}),rect(d,x-3,y-2,7,5,"#f3d7a2"),rect(d,x-3,y-3,3,1,"#f3d7a2"),rect(d,x+1,y-3,3,1,"#f3d7a2"),raw(d,x-1,y,"#dbb277"),raw(d,x+2,y+1,"#dbb277")};add("steal-magic",EGG,
"What he keeps in a hat",{len:144,once:1,keep:1,pose:f=>{const a=bump(f,14,22,26,32),b=bump(f,58,64,78,84),e=bump(f,40,43,46,50),s=b>.9?Math.sin(f*1.6):0,w=bump(f,100,106,128,136);
return{hx:-11*a-11*b,hy:12*a+13*b-4*e-2*w,ha:-40*a-44*b+34*e,lean:-9*a-10*b+3*s+7*w,wing:.4*b+.7*w,tail:2*s,beak:f>48&&f<56&&f%4<2?.5:e>.5?.7:0,eye:w>.4||e>.3||f>46&&f<56?"happy":f>
84&&f<100?"wide":"calm"}},held:(d,f,P)=>{if(f>29&&f<44){const[x,y]=tip(P);slice(d,x-1,y+4)}},fx:(d,f)=>{const g=go(f,88,96)*(1-go(f,126,134));if(g>.05){const t=layer(),y=lerp2(56,42,
g)-(f>98&&f<124&&f%12<6?1:0);gosling(t,1,y,f,{kind:0,open:f>102&&f<120&&f%12<6,gear:(l,x,v)=>{for(const i of[-1,2])part(l,m=>rect(m,x+i,v-7,2,7),[WHITE],{tidy:!1}),rect(l,x+i,v-5,1,
4,"#ff9db0")}});for(let i=0;i<6448;i++)t[i]&&(d[i]=t[i])}stands(d,f,144,0,l=>upHat(l,0,56)),f>94&&f<124&&twinkle(d,f,[[-13,28,0],[10,20,16],[-2,12,30]])}});const goblet=(d,x,y)=>{part(
d,l=>{blob(l,[[x-4,y-14],[x+4,y-14],[x+3,y-8],[x,y-6],[x-3,y-8]]),rect(l,x-.5,y-7,2,6),rect(l,x-3,y-1,7,1)},["#9fc4ef","#dff0ff",WHITE],{tidy:!1}),rect(d,x-2,y-11,5,2,"#d62f3f")},ROSE=[
".rrr...","rRhRr..","rhRrrgg","rRrRr.g",".rrr..g"],rose=(d,x,y,i,a)=>inFrame(0,0,a,x,y,()=>{const c=[["#a81b2c","#e8505b","#ff9a94"],["#b8791e","#ffd04f","#fff0ae"],["#b8547a","#ff\
8fab","#ffd0dc"]][i];part(d,l=>{line(l,x+2,y,x+9,y,1),line(l,x+5,y,x+7,y-2,1)},["#2c7a4b","#46b06a","#8fdc95"],{tidy:!1}),part(d,l=>ell(l,x,y,2.6,2.6),c,{tidy:!1}),raw(d,x,y,c[0]),
raw(d,x+1,y-1,c[0]),raw(d,x-1,y+1,c[0])});add("steal-opera",EGG,"His big solo",{len:144,once:1,keep:1,pose:f=>{const p=bump(f,14,22,28,34),k=bump(f,40,50,92,98),s=k>.8?Math.sin(f*1.9):
0,b=bump(f,114,119,131,138);return{...pose({lean:12,hy:-4,ha:14},Math.max(p,k*.9)),hx:k+s*.8+2*b,hy:-4*Math.max(p,k)+24*b,beak:k>.3?lerp2(.4,1,go(f,44,80)):b>.8&&f%6<3?.7:0,wing:.55*
k+.08*s,far:.5*k,lean:12*Math.max(p,k)-7*b,dx:f>76&&f<94&&f%4<2?1:0,eye:k>.2||p>.4?"shut":f>96&&f<108?"open":"calm"}},bg:(d,f)=>stands(d,f,144,0,l=>{part(l,m=>{rect(m,-9,43,19,3),rect(
m,-6,46,2,10),rect(m,5,46,2,10)},TIMBER,{tidy:!1});const j=f>60&&f<88&&f%4<2?1:0;f<88?(goblet(l,j,43),f>74&&(line(l,-2+j,30,1+j,34,INK),line(l,1+j,34,-1+j,36,INK))):part(l,m=>{rect(
m,0,39,2,3),rect(m,-3,42,7,1)},["#9fc4ef","#dff0ff",WHITE],{tidy:!1})}),fx:(d,f,P)=>{if(f>44&&f<94){const[x,y]=tip(P);for(let i=0;i<3;i++){const r2=4+(f+i*6)%18,n2=.5;for(let t=-n2;t<=
n2;t+=.07)raw(d,x-2-r2*Math.cos(t),y+r2*Math.sin(t)*1.2,r2<13?WHITE:"#cfc8ff")}}const n=f-88;if(n>=0&&n<16)for(let i=0;i<9;i++){const a=i*TAU/9+.4;rect(d,Math.cos(a)*n*1.3,Math.min(
55,34+Math.sin(a)*n-3+n*n*.09),2,i%2?1:2,i%3?"#dff0ff":"#9fc4ef")}const r=f-104;if(r>0)for(let i=0;i<3;i++){const t=clamp((r-i*3)/11),eaten=120+i*4;if(t>0&&f<eaten){const x=lerp2(80,
14+i*5,t),y=lerp2(66,54,t)-34*arc(t);(t<.4?ground:(e,fn)=>fn(e))(d,l=>rose(l,x,y,i,(1-t)*5),57)}else if(f>=eaten&&f<eaten+6)for(const u of[-1,0,1])raw(d,15+i*3+u*(2+f-eaten),52-(f-
eaten)+Math.abs(u),["#e8505b","#ffd04f","#ff8fab"][i])}}});const toasts=(d,f,P,near)=>{const k=bump(f,28,42,92,102);if(k>.1)for(const i of[0,1,2]){const a=TAU*(f/60+i/3),s=Math.sin(
a);if((s>=0?1:-1)!==near)continue;const x=36+38*Math.cos(a),y=40+P.dy+7*s;grow(d,k,x,y,l=>slice(l,x,y))}};add("steal-zen",EGG,"Almost enlightened",{len:152,once:1,keep:1,pose:f=>{const k=bump(
f,14,32,104,110),c=bump(f,66,72,100,106),fall=f>104?1-go(f,126,142):0,s=Math.sin(TAU*f/6);return{dy:Math.round((-14+2*wave(f,1))*k*(1-ramp(f,104,110)**2)),by:6*Math.max(bump(f,4,12,
120,140),0),l1y:0,hy:2*k+14*fall,hx:-4*fall,wing:c*(.45+.45*s)+.4*fall*(1-go(f,110,118)),eye:f<14?"calm":f<50?"shut":f<66?f%8<40?"open":"shut":f<104?"wide":f<128?"x":"calm",lx:f>57?
1:-1,beak:f>100&&f<112?1:0,noshadow:0}},bg:(d,f,P)=>{const k=bump(f,26,40,96,106);k>.1&&grow(d,k,34,30+P.dy,l=>{for(let i=0;i<40;i++){const a=i*TAU/40;i%4!==Math.floor(f/6)%4&&rect(
l,34+Math.cos(a)*34,36+P.dy+Math.sin(a)*26,2,2,i%2?"#ffd166":"#ffe9a0")}}),toasts(d,f,P,-1)},fx:(d,f,P,o)=>{toasts(d,f,P,1),dust(d,f-110,38,18),f>74&&f<100&&sweat(d,f,32+P.hx,18+P.
dy);for(const i of[0,1,2])plume(d,f-108-i*3,[-7,53,65][i],30,1,o);f>112&&f<130&&stars3(d,f,24+P.hx,18+P.hy)}}),add("coin","Bringing you things","Digs up a coin",{len:54,once:1,keep:1,
pose:f=>{const k=bump(f,2,8,22,28),p=bump(f,32,38,41,46),j=f>7&&f<23?Math.sin(f*1.5):0;return{hx:-5*k-8*p,hy:20*k+16*p+j,ha:-58*k-20*p,lean:-16*k-9*p,tail:2*j,eye:k>.4?"shut":f>27&&
f<33?"open":"calm",lx:-1,ly:f>44?1:0,beak:p>.8&&f>38?.3:0}},bg:(d,f)=>{const k=bump(f,5,9,40,47);k>.1&&(ell(d,15,56,7*k,1.6*k,INK),ell(d,15,56,5.4*k,.9*k,"#4a3323"))},held:(d,f,P)=>{
if(f>21&&f<39){const[x,y]=tip(P);ITEMS.coin(d,x,Math.min(55,y+7))}},fx:(d,f)=>{f>38&&ITEMS.coin(d,3,55);for(let i=0;i<6;i++){const k=f-7-i*2.4;k>0&&k<10&&rect(d,15+(i%2?1:-1)*k*1.2,
53-12*arc(k/10),2,2,i%2?"#6b4a30":"#8a5a3b")}f>41&&f<54&&star(d,6,47,f<44||f>50?0:f<48?2:1,"#fff1a8")}}),add("shaken","You pick it up","Gets shaken, loudly",{pose:f=>{const s=wave(
f,6),l=wave(f,6,-.16),t=wave(f,6,-.3);return{dy:-8,dx:3*s,rot:-9*DEG*l,hx:-4*t,hy:1+2*Math.abs(l),ha:16*l,wing:.55+.4*wave(f,6,.2),far:.55-.35*wave(f,6,.2),tail:2*t,l1x:-4*t,l2x:-4*
l,l1y:3+wave(f,6,.1),l2y:3-wave(f,6,.1),beak:f%24<17?1:.35,eye:f%24<17?"wide":"x",lx:s>0?1:-1,noshadow:1}},fx:(d,f,P,o)=>{for(const i of[0,1,2])plume(d,(f+i*16)%48,[5,54,58][i],[34,
26,38][i],i?1:-.4,o);f%24<17&&lines(d,P,f),shout(d,-12,2,"HONK!",bump(f%24,0,4,15,19))}}),add("woozy","You pick it up","Dizzy, then cross",{len:44,once:1,pose:f=>{const k=1-go(f,18,
24),s=Math.sin(f*.55)*k*go(f,0,4),r=f>21&&f<29?Math.sin(f*2.1):0,m=bump(f,29,33,39,43);return{by:3*k*go(f,0,4),lean:6*s,dx:2*s,hx:5*s-6*m,hy:5*k*go(f,0,4)+3*Math.cos(f*.55)*k*go(f,
0,4)+3*m,ha:12*s,l1x:2*s,l2x:3*s,tail:2*r,wing:.3*Math.abs(r)+.12*k,beak:f<20?.4*go(f,0,4):f>32&&f<39?1:0,eye:f<20?"x":f<29?"shut":f<42?"mad":"calm"}},fx:(d,f,P,o)=>{f>2&&f<22&&stars3(
d,f,24+P.hx+P.dx,18+P.hy,8*bump(f,2,6,17,21)),f>32&&f<39&&lines(d,P,f),plume(d,f-24,46,30,1,o)}}),Object.assign(ITEMS,{feather:(d,x,y)=>feather(d,x-2,y,.5,LOOK),book:(d,x,y)=>slid(
d,x,7,l=>book(l,x-6,y+1,0,0)),egg:(d,x,y,gold)=>{part(d,l=>ell(l,x,y-3.4,3.4,4.2),gold?["#c98a1b","#ffc94d","#ffe9a0"]:["#c9b79a","#f4e7d0","#ffffff"])},puddle:(d,x,y)=>{part(d,l=>rect(
l,x-4,y-7,9,8),["#8a8c9c","#c3c6d4","#eef0f8"],{tidy:!1}),rect(d,x-4,y-6,9,2,"#7cc7ff"),line(d,x-5,y-9,x+5,y-9,"#5a5b67")}});const seal=d=>{const gap=i=>!d[i],shut=(i,but)=>[1,-1,104,
-104].every(k=>i+k===but||!gap(i+k));for(let y=1;y<79;y++)for(let x=1;x<103;x++){const i=y*104+x;if(gap(i)){if(shut(i))d[i]=INK;else for(const k of[1,104])if(gap(i+k)&&i+k+104<d.length&&
shut(i,i+k)&&shut(i+k,i)){d[i]=d[i+k]=INK;break}}}return d},fpsOf=id=>A[id].fps||16,ANIMS=Object.keys(A),inLen=id=>(A[id]?.item?PULL:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&
A[id].back!=="gone"?PULL:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?PULL:0)+A[id].len*cycles,GAZE=(P,{k,x,y})=>{const s=clamp(-x*
2.6,-1,1),up=clamp(-y,0,1),low=clamp(y,0,1);P.face=lerp2(P.face,s,k),P.ha=lerp2(P.ha,s*Math.abs(s)*(26*up-24*low),k),P.hx=lerp2(P.hx,(s>0?-3*low-1:4)*Math.abs(s),k),P.hy=lerp2(P.hy,
5*low-2*up,k),P.lx=P.ly=0,P.hatx=-.8*s*up*k,P.haty=-1.4*up*Math.abs(s)*k,k>.5&&P.eye==="calm"&&(P.eye="open")};function poseAt(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};
o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=PULL);const S=a.item?PULL:0,I=a.intro?.len||0,E=a.outro?.len||0,end=S+I+L*
n;if(f=Math.max(0,f),f<S?(phase="in",k=f/PULL):f<S+I?(part2=a.intro,g=f-S):f<end?g=f-S-I:f<end+E?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E+1)/PULL)):g=f-S-I-E,
phase==="loop"){if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,part2.pose(g,o)),part2===a.outro&&E&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)
P[key]=lerp2(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)
P[key]=lerp2(REST[key],q[key],m);P.sit=q.sit,it=pull(a,k,P,m)}P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.
ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.pose(a.once||part2!==a?Math.max(0,g-2):(g-2+L)%L,o)}:P;return P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*
.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),P._={id,g,f,phase,it,k,part:part2,age:f-S,left:total(id,n)-1-f},P}const HANDED=["mic","mic-wait","early","croon","mic\
drop","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+1)/
6,(P._.age+1)/6),upright=P=>{const u=ease(ramp(Math.abs(P.face),.3,.96));u>=1||P.level||(P.hy>4&&(P.hy=4+(P.hy-4)*u),P.hx>7&&(P.hx=7+(P.hx-7)*u),Math.abs(P.ha)>24&&(P.ha=Math.sign(
P.ha)*(24+(Math.abs(P.ha)-24)*u)),globalThis.SEEN?.(P))},peeping=(d,P,grip)=>{const l=layer(),k=Math.round(P.sunk)*104,end=7904;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip&&
still(()=>grip(l)),l};function render(P,o={}){LOOK=o,upright(P);const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,now=phase==="loop",size=sizeOf(a,P,o),props=fn=>{if(size>=
1)return fn(d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing=l=>still(()=>{it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.
item](l,it.x,it.y)}),him=(l,w)=>figure(l,P,{...o,f,held:now&&q.held?l2=>still(()=>q.held(l2,g,P,o)):it?.beak?thing:null,onHead:now&&q.onHead?(l2,X)=>q.onHead(l2,X,g,P,o):null,wear:now&&
q.neck?l2=>q.neck(l2,g,P,o):null,behind:it?.under?thing:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),own2=layer();P.zoom<1?grow(own2,P.zoom,SHADE+P.dx,43+P.dy,him):him(own2),seal(own2).forEach(
(c,i)=>{c&&(d[i]=c)}),it&&!it.under&&!it.beak&&it.size!==0&&grow(d,it.size??1,it.x,it.y,thing),now&&q.fx&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,SHADE+P.dx+(P.
sx||0),Math.max(5,WIDE+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.post&&!o.nopost?q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{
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
1,.5],paperplane:[1,.5],leaf:[1,.5],lily:[1,.7],cactus:[1,.75],plant:[1,.75],weight:[.5,.4],feather:[1,0],camera:[.7,0],level:[.7,0]},held={},holdOf=id=>held[id+MIRROR+(id==="feath\
er"?coat(LOOK):"")]??=(()=>{const pic=crop(l=>ITEMS[id](l,30,50)),own2=ITEMS[id].grip,[x,y,turn=0]=HOLDS[id]||HOLDS[id.split(" ").pop()]||[.5,0];return own2?{...pic,turn:0,x:46+own2[0]-
pic.x0,y:70+own2[1]-pic.y0}:{...pic,turn,x:Math.round(x*(pic.w-1)),y:Math.round(y*(pic.h-1))}})(),hold=(d,id,x,y,k=1,fx=0,fy=55)=>{if(!ITEMS[id])return;const p=holdOf(id),gx=Math.round(
lerp2(fx-(p.w>>1)+p.x,x,k)),gy=Math.round(Math.min(lerp2(fy-p.h+1+p.y,y,k),55-(p.turn&&k?0:p.h-1-p.y))),a=p.turn*k*Math.PI/2,c=Math.cos(a),s=Math.sin(a),r=p.w+p.h;for(let v=-r;v<=r;v++)
for(let u=-r;u<=r;u++){const i=Math.round(u*c+v*s)+p.x,j=Math.round(v*c-u*s)+p.y,q=i>=0&&j>=0&&i<p.w&&j<p.h&&p.px[j*p.w+i];q&&rect(d,gx+u,gy+v,1,1,q)}},kit2={as,turned:inFrame,REST,
INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,lerp:lerp2,ease,clamp,wave,ITEMS,frame,crop,picture,task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,
1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(
d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+
4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,group:A[k].group,once:!!A[k].once}])),introOf:inLen,outroOf:outLen,...EXTRA},api={id:ID,
name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,W:104,H:80,OX:16,OY:20,FPS:16,FLOOR:55,PULL,total,draw,things:(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P.
_,a=A[id],alone=fn=>{const l=layer();return still(()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","\
held","fx"].filter(k=>q[k]).map(k=>alone(l=>q[k](l,g,P,o)))},seams:id=>{const a=A[id],S=a.item?PULL:0,I=S+(a.intro?.len||0),E=I+a.len;return[S,I,E,E+(a.outro?.len||0)]},layer,paint,
Mascot,kit:kit2,tailor};typeof module<"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const rnd=n=>Math.random()*n,arch=t=>4*t*(1-
t),smooth=t=>t*t*(3-2*t),HIGH=36,SCENES={thief:async s=>{const p=s.pet,on=s.ground,q=s.world.look,at=s.inside(q?q.x:p.x+s.side(160)*160,50);s.set("stare"),await s.wait(500),await s.
walk(at+Math.sign(p.x-at)*Math.min(60,Math.abs(p.x-at))),await s.walk(at,"sneak"),await s.play("snap"),s.found();const left=at-on.x0>on.x1-at,far=left?Math.max(on.x0+50,at-230):Math.
min(on.x1-50,at+230);await s.walk(far,"mine"),await s.play("mine"),s.say("That one was a copy. Yours is boring.",4e3),await s.play("honk")},migrate:async s=>{const p=s.pet,u=s.u,on=s.
ground,back=p.x,y=Math.max(80,on.y*.32),T=6e3;[[0,0],[1,-1],[1,1],[2,-2],[2,2]].forEach(([a,b],i)=>s.actor("fly",T,t=>({x:s.w+80-(s.w+460)*t+a*30*u,y:y+b*13*u+5*Math.sin(t*20+i)}),
{colour:i?"grey":"brown",outfit:"plain"},.5)),p.dir=-1,s.set("stare"),await s.wait(1300),await s.play("flap"),await s.walk(s.inside(p.x-220,40),"run");const x0=p.x,y0=p.y;s.show(x0,
y0),s.set("fly"),await s.carry(1900,t=>{p.x=lerp(x0,-90,t),p.y=lerp(y0,y,smooth(t))}),s.hide(),await s.wait(1300),s.show(s.w+90,y),p.dir=-1,s.set("glide"),await s.carry(Math.max(1500,
(s.w-back)*3),t=>{p.x=lerp(s.w+90,back,t),p.y=lerp(y,on.y,smooth(t))}),s.land(on,back),await s.play("land"),s.say("Wrong flock.",3500),await s.play("proud")},choir:async s=>{const p=s.
pet,u=s.u,on=s.ground;await s.walk(lerp(on.x0,on.x1,.7)),p.dir=-1,s.set("idle");const crew=[],here=[];for(let i=0;i<5;i++){const x=p.x-52*u-i*17*u;if(x<on.x0+8*u)break;const l=s.little(
{look:i,x});l.dir=1,crew.push(l),here.push(l.rise().then(()=>{l.dir=1})),await s.wait(160)}await s.all(here);const honk=(l,i)=>{l.play("happy"),s.bit(l.x,on.y-16*u,{text:"honk",color:[
"#ffd166","#8fdc95","#ff9db0","#8fd6ff","#d6c6ff"][i%5],size:13,to:[[0,-14,1],[0,-30,0]],ms:900})};s.set("flap");for(let n=0;n<2;n++)for(let i=0;i<crew.length;i++)honk(crew[n?crew.
length-1-i:i],i),await s.wait(260);await s.wait(400),crew.forEach(honk),await s.wait(700);const solo=s.play("honk");await s.wait(520),s.shake(6),crew.forEach((l,i)=>l.jump(s.inside(
l.x-(16+i*7)*u,8),0,24).then(()=>{l.dir=1})),await solo,await s.play("proud")},feather:async s=>{const p=s.pet,x=s.inside(p.x+s.side(120)*110),low=s.ground.y;s.set("preen");let got=null;
if(await s.actor("feather",8e3,t=>({x:x+46*Math.sin(t*16),y:lerp(-20,low-8,t),turn:.7*Math.cos(t*16),fade:Math.min(1,(1-t)*10)}),{...p.player.dress,onclick:at=>(got=at,!0)}),!got){
await s.play("sulk");return}s.found(),s.burst(got.x,got.y,[...kit.coat(p.player.dress).slice(1),"#ffd166"],16,60,5),s.say("You can keep it. I have hundreds.",4e3),await s.play("hea\
rts")},wall:async s=>{s.pet.dir=s.pet.x<s.w/2?-1:1,await s.play("dizzy"),await s.play("snap"),await s.play("honk")},space:async s=>{s.say("Houston, honk.",3500),await s.play("dizzy"),
await s.play("proud")},clutch:async s=>{const p=s.pet,u=s.u;await s.play("golden");const l=s.little({look:rnd(5)|0,x:s.inside(p.x-p.dir*26*u),below:!0});l.dir=p.dir,await s._(l.rise()),
await s._(l.play("happy",2)),await s.play("hearts")}},{kit,COLOURS:FEATHERS,W:PIC_W,H:PIC_H,OX:LEFT,OY:TOP,FLOOR:GROUND,FPS:RATE,A:ANIM}=PIXEL_MASCOTS.gus,own=PIXEL_MASCOTS.gus,{lerp}=kit,
SNOWY=["winter","santa"],LOOKS=own.SLOTS,SOLO={feather:(f,o)=>{const l=kit.layer();return kit.feather(l,36,25,0,o),l}},KIDS=["yellow","grey","gold","pink","blue"];Object.assign(own,
{about:"A goose. He knows what he did",inspiredBy:"Desktop Goose and Untitled Goose Game",feet:{x:38+LEFT,y:GROUND+1+TOP},body:{seat:5,w:38,h:36,over:8,reach:30},turn:"flip",faces:-1,
anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?SOLO[id](f,o):kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,undo:!0,stands:id=>ANIM[id]?.at&&38-ANIM[id].at[0],fps:id=>ANIM[id]?.
fps||RATE,gaze:{speed:9,patience:12},peeks:.26,states:{idle:["idle","idle","sway","roof","stare"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump",
"drink","preen","yawn","flap","butterfly","puddle","sneeze","honk","nest","ball","oneleg","gum","loud","selfie"],thinking:["think","ponder","pace"],writing:["work","rush","scribe"],
tool:["read","dig","mend"],subagents:["scribe","pace","loud"],calling:["honk"],thanks:["proud"],compacting:["load","nest"],waiting:["honk","loud","wave","ask","knock"],done:["party",
"dance","proud"],failed:["tantrum","dizzy","faint","sulk"],asleep:["sleep","oneleg"],waking:["wake","stretch"],tap:["hearts","nuzzle","ruffle"],tickle:["ruffle","snap"],hungry:["hu\
ngry","tummy","wilt","beg"],full:["full"],kick:["flap"],growing:["grow"],hello:["wave"],coin:["coin"],meet:["honk","wave","nuzzle","dance"],give:["give"],take:["take"],drag:["drag"],
shaken:["shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["croon"],ready:["mic-wait"],early:["early"],mic:["mic"],micdrop:["micdrop"],scared:["scared"],snatch:["snatch"],
gobble:["gobble"],burn:["burn"],slip:["slip"],sing:["sing"],faint:["ko"],revive:["getup"],shout:["honk"],snubbed:["sulk"],leap:["leap"],party:["cheer"],hero:["hero"],takeoff:["take\
off"],touchdown:["touchdown"]},cheats:!0,plugs:{id:"loud",x:41,y:14,hits:30,out:59},glide:[44,60],pace:{id:"pace",speed:ANIM.pace.speed},moves:Object.fromEntries([["walk"],["run"],
["flee",{hidden:!0}],["chase",{hidden:!0}],["carry"],["sneak"],["fly",{level:2}],["glide",{hidden:!0}],["mine",{hidden:!0}],["skate",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,
speed:ANIM[k].speed,...more}])),foods:[{id:"bread",name:"Bread",eat:"eat"},{id:"corn",name:"Corn cob",eat:"eat-corn"},{id:"grass",name:"Grass",eat:"eat-grass"},{id:"fish",name:"Fis\
h",eat:"eat-fish",rarity:"common"}].map(f=>({...f,skip:!0})),things:[{id:"shoe",name:"Somebody's shoe",use:"boots",quick:!0},{id:"note",name:"A note",use:"letter",quick:!0,says:!0},
{id:"feather",name:"Feather",use:"plume",quick:!0},{id:"egg",name:"An egg",gives:"friend"},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"book",name:"Book",use:"story",quick:!0},
{id:"puddle",name:"Bucket of water",use:"bucket",quick:!0},{id:"key",name:"Your key",use:"bury",quick:!0},{id:"ball",name:"Ball",use:"ball",quick:!0}],thing:(id,o)=>kit.as(o,()=>kit.
crop(l=>kit.ITEMS[id](l,30,50))),lifts:{run:3,at:18},blamed:!0,pranks:{chase:4,wake:3,fish:3,hat:3},loves:["rain"],grabs:.34,copies:{"cobble:sword":"steal-sword","rollo:magic":"ste\
al-magic","moby:orchestra":"steal-opera","bruno:zen":"steal-zen"},nest:{...kit.NEST,build:"nest",sits:["nest","brood"],apart:"unnest",torn:kit.torn,pic:kit.nestPic,left:kit.nestLeft,
name:"A nest",tools:{sweep:kit.SWEEPS,loud:[24,36,59],knife:[44,60,84]},quiet:["knife"],mine:["That is MY nest.","Out. Now.","I built that. Myself.","Excuse me?"],back:["Mine.","St\
ill warm. Disgusting.","As it should be."],spite:["Then nobody gets it.","My nest, my rules."],top:["Fine. I have a cushion.","I can wait."]},steals:.75,costume:"bat",wear:[{id:"pl\
ain",name:"Just feathers"},{id:"bow",name:"Bow tie",rarity:"common"},{id:"tophat",name:"Top hat",rarity:"common"},{id:"tie",name:"Office tie",rarity:"common"},{id:"winter",name:"Wi\
nter scarf",rarity:"common",season:"winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",auto:!1},{id:"straw",name:"Straw hat",rarity:"uncommon"},{id:"bell",name:"\
Little bell",rarity:"uncommon"},{id:"sailor",name:"Sailor hat",rarity:"uncommon"},{id:"party",name:"Party hat",rarity:"common"},{id:"crown",name:"Crown",rarity:"rare"},{id:"glitter",
name:"Glitter top hat",rarity:"rare",season:"newyear"},{id:"post",name:"Love letters",rarity:"uncommon",season:"valentine"},{id:"rain",name:"Rain hat and boots",rarity:"rare",season:"\
spring"},{id:"shell",name:"Egg shell",rarity:"uncommon",season:"easter"},{id:"cap",name:"Cap and sunglasses",rarity:"uncommon",season:"summer"},{id:"flatcap",name:"Flat cap and sca\
rf",rarity:"uncommon",season:"autumn"},{id:"vampire",name:"Vampire cape",rarity:"rare",season:"halloween"},{id:"bee",name:"Bee suit",rarity:"epic"},{id:"bat",name:"Hero of the nigh\
t",rarity:"legendary"},{id:"peacock",name:"Peacock",rarity:"legendary",season:"newyear"},{id:"berry",name:"Dipped strawberry",rarity:"epic",season:"valentine"},{id:"daisy",name:"Da\
isy",rarity:"epic",season:"spring"},{id:"hen",name:"Mother hen",rarity:"epic",season:"easter"},{id:"flamingo",name:"Flamingo",rarity:"epic",season:"summer"},{id:"fox",name:"Fox in \
disguise",rarity:"legendary",season:"autumn"},{id:"ghost",name:"Bed sheet ghost",rarity:"epic",season:"halloween"},{id:"penguin",name:"Penguin",rarity:"epic",season:"winter"},{id:"\
tree",name:"Christmas tree",rarity:"legendary",season:"christmas"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[{id:"white",name:"White"},{id:"grey",
name:"Greylag",rarity:"common"},{id:"brown",name:"Brown",rarity:"common"},{id:"blossom",name:"Blossom",rarity:"uncommon"},{id:"lilac",name:"Lilac",rarity:"rare"},{id:"night",name:"\
Black swan",rarity:"rare"},{id:"gold",name:"Golden goose",rarity:"epic"}].map(c=>({swatch:FEATHERS[c.id][0][1],...c})),hands:{items:kit.ITEMS,rect:kit.rect,at:[-1,-8]},props:{mirror:(o={},f=0)=>({
...kit.crop(l=>kit.mirror(l,f,o)),from:[-40.5,0]})},mouth:[21,32],swim:{id:"walk",deep:9},watches:{notice:["flap","!"],warn:["honk"],ouch:["ruffle"],blame:["stare","Not me!"],gotcha:[
"proud","Ha!"],laugh:["party"]},crowd:{kong:"scared",scream:"scared",knife:"scared",roll:"dance",flappy:"laugh",wall:"laugh",sling:"laugh",crate:"scared",choir:"dance"},recalls:{odds:.5,
lines:["Oh. Right. Wings.","I can FLY?","Meant to do that.","Nearly forgot."]},pane:{odds:.05,hit:"splat",slide:13,after:["dizzy","honk"],lines:["Who put that there?","I meant to d\
o that.","That air was hard.","HONK. Move it.","Nobody saw that."]},shake:{after:["tantrum"]},slots:LOOKS,dress:(outfit,colour)=>({outfit,colour}),secrets:[{id:"father",name:"Someb\
ody's father",hint:"He breathes a bit heavily today"},{id:"nils",name:"All the way to the north",hint:"A very small boy wants to see the country"},{id:"roll",name:"Never going to g\
ive you up",hint:"You know the rules, and so does he"},{id:"door",name:"Here is Gus",hint:"The door is locked. That will not stop him"},{id:"crane",name:"The crane kick",hint:"If h\
e does it right, nobody can defend"},{id:"ring",name:"His precious",hint:"One ring to honk them all"},{id:"flappy",name:"One more try",hint:"Mind the gap"},{id:"singin",name:"Singi\
ng in the puddles",hint:"What a glorious feeling"},{id:"road",name:"Make way",hint:"Somebody small has to cross the road"},{id:"kong",name:"King of the skyline",hint:"He climbed th\
e tallest building he could find"},{id:"scream",name:"A very famous painting",hint:"It hangs in Oslo, usually without a goose"},{id:"thief",name:"He has your pointer",hint:"Do not \
leave things lying around",play:SCENES.thief},{id:"window",name:"Home delivery",hint:"He found it on the internet"},{id:"knife",name:"Nobody knows where he got it",hint:"Everybody \
stay calm"},{id:"crate",name:"Just a box",hint:"Nothing to see here"},{id:"mirror",name:"What he sees in the mirror",hint:"He is very sure of himself"},{id:"ballet",name:"Swan for \
a day",hint:"He has always wanted to dance"},{id:"wingman",name:"Talk to me, goose",hint:"He has a need for speed"},{id:"sling",name:"Launched at the pigs",hint:"They took the eggs"},
{id:"reeds",name:"It is laughing at you",hint:"Something hides in the reeds"},{id:"golden",name:"The golden egg",hint:"An old story, and he is in it",play:SCENES.clutch},{id:"migra\
te",name:"Wrong flock",hint:"Every autumn they fly past",play:SCENES.migrate},{id:"choir",name:"The choir",hint:"They have been practising",play:SCENES.choir},{id:"feather",name:"A\
 feather for you",hint:"Catch it before it lands",play:SCENES.feather,byHand:!0},{id:"wall",name:"Goose meets wall",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.
wall},{id:"space",name:"Higher than geese go",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"flake",name:"First snow",hint:"He needs something warm t\
o wear",wear:SNOWY},{id:"snowgoose",name:"A friend made of snow",hint:"Dress him for a whole day in the snow",wear:SNOWY}],achievements:[{id:"honk-25",name:"Honk",how:"Hear him hon\
k 25 times",when:{count:"anim:honk",of:25}},{id:"shoes-5",name:"Shoe collection",how:"Give him 5 shoes",when:{count:"item:shoe",of:5}},{id:"eggs-5",name:"Mother goose",how:"Hatch 5\
 eggs",when:{count:"item:egg",of:5}},{id:"keys-5",name:"Where are my keys",how:"Let him bury your key 5 times",when:{count:"item:key",of:5}},{id:"thrown",name:"Not that kind of fly\
ing",how:"Throw him into a wall and into space",when:{secretsOf:["wall","space"]}},{id:"trouble",name:"A horrible day",how:"See him steal, sneak and wave a knife",when:{secretsOf:[
"thief","crate","knife"]}},{id:"feathers",name:"Every feather",how:"Try on all of his colours",when:{each:["white","grey","brown","blossom","lilac","night","gold"].map(c=>"colour:"+
c)}},{id:"hats",name:"Well dressed",how:"Try on every hat",when:{each:LOOKS.head.map(c=>"wear:"+c)}}],post:["Honk. Your parcel. I only bit it once."],sayings:["Honk.","Your bread o\
r your semicolons.","I moved one of your brackets. Good luck.","It was like that when I got here.","Peace was never an option in this meeting.","This desk is mine now."],little:{names:KIDS,
w:28,h:22,feet:{x:14,y:21},gap:22,scale:1,speed:24,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir}={})=>({...kit.picture(28,22,l=>{const air=state==="jumping";
kit.gosling(l,2,0-(state==="happy"?Math.round(2*Math.abs(Math.sin(f/3))):0),f,{kind:i%5,walk:state==="walking"||air,open:(state==="happy"||state==="done")&&f%12<7,up:state==="happy"||
state==="done"?2:0}),state==="working"&&kit.task(l,i,-7,0,f)}),flip:dir>0})}}),PIXEL_MASCOTS.gus.acts=[{id:"lap",name:"Fly a round",play:async s=>{const p=s.pet,on=s.ground,x=p.x,high=Math.
max(p.crest,on.y-150*s.u);if(!p.flies){await s.play("flap");return}p.dir=x>s.w/2?1:-1,await s.fly(p.dir>0?s.w+70*s.u:-70*s.u,high);const from=p.dir>0?-70*s.u:s.w+70*s.u;s.show(from,
high),await s.fly(x,on.y),s.land(on,x),await s.play("land")}},{id:"pane",name:"Fly into the window",play:async s=>{s.pet.flies?await s.pane():await s.play("flap")}},{id:"honk",name:"\
HONK",play:async s=>{const h=s.play("honk");await s.wait(520),s.quake(.4),await h}},{id:"dance",name:"Dance",play:"dance"},{id:"puddle",name:"Jump in a puddle",play:"puddle"},{id:"\
chase",name:"Chase somebody",play:async s=>{await s.prank("chase")||await s.play("tantrum")}},{id:"wake",name:"Honk somebody awake",play:async s=>{await s.prank("wake")||await s.play(
"honk")}},{id:"fish",name:"Steal a fish",play:async s=>{await s.prank("fish")||await s.play("eat-fish")}}];{const BEAK=[[1050,290,1],[2025,380,.775],[3150,650,.4]],say=(k,at,d,lo,hi,{
rasp=.94}={})=>{const from=(lo+hi*.75)/2,up=[[0,from],[.12,(from*1.05+hi)/2],[.15,hi],[.62,hi*1.015],[1,hi*.76]],env=[[0,.775],[.2,1],[.79,.775],[1,.05]],air=[[0,3400],[.2,4700],[1,
3600]];return[k.chip(at,d,up,{w:k.throat(hi,BEAK,.175),arp:[1,1,rasp-.01],env,g:1.25}),k.chip(at,d,up,{duty:.125,arp:[1,.96],env,g:.3}),k.chip(at,.03,2400,{w:"noise",g:.24,env:k.DOWN}),
k.chip(at,d,air,{w:"noise",g:.14,env})]},again=(l,what)=>Object.fromEntries(l.map(f=>[f,what]));PIXEL_MASCOTS.gus.sounds={hello:"honk",little:"gosling",tone:66,sing:(k,n,d)=>k.chip(
0,d,[[0,k.note(n)*.88],[.05/d,k.note(n)],[1,k.note(n)]],{w:k.throat(k.note(n),BEAK,.25),vib:[6,.2],env:k.sung(d)}),make:{pane:k=>k.mix([k.chip(0,.16,[[0,240],[1,70]],{w:k.TRI,g:1.7,
env:k.DOWN}),k.chip(0,.45,[[0,1480],[1,1440]],{duty:.125,vib:[28,.5],g:.45,env:k.FADE}),k.chip(.01,.3,2210,{w:"metal",g:.35,env:k.FADE})],{loud:.85,echo:[.06,.25]}),skid:k=>k.mix([
[0,.42,1500],[.5,.5,1380],[1.12,.75,1240]].map(([t,d,f])=>k.chip(t,d,[[0,f],[.25,f*1.22],[1,f*.72]],{duty:.25,vib:[24,.7],env:k.SWELL})),{loud:.4}),breath:k=>k.mix([k.chip(0,.7,[[0,
700],[.6,1500],[1,1300]],{w:"noise",env:k.SWELL}),k.chip(.85,.8,[[0,1100],[1,420]],{w:"noise",env:k.SWELL})],{loud:.5,echo:[.05,.4]}),dancepop:k=>{const saw=k.table(t=>1-2*t),hz=k.
note,stay=[[0,1],[.7,.75],[1,0]],gate=[[0,1],[.8,.7],[.82,0],[1,0]],bass=[41,46,43,36,38,36],at=(i,d,f,o)=>k.chip(i*.125,d,f,o),fall=(i,from,to,d,g)=>at(i,d,[[0,from],[1,to]],{w:k.
TRI,g,env:k.DOWN}),kick=i=>fall(i,190,42,.13,1.9),snare=(i,g=1)=>[at(i,.2,5200,{w:"noise",g:.75*g,env:gate}),fall(i,260,150,.09,.9*g)],hat=i=>at(8+i*2,i%2?.07:.03,11e3,{w:"noise",g:i%
2?.34:.2,env:k.FADE}),clap=i=>[0,.096,.2].map((t,n)=>at(i+t,n<2?.012:.12,3200,{w:"noise",g:.5,env:k.DOWN})),brass=(i,notes,d,g=.36)=>notes.flatMap(n=>[.997,1.004].map(x=>at(8+i,d,hz(
n)*x,{w:saw,g,env:stay}))),honks=[[0,65,2.4],[3,65,2.4],[6,69,3],[16,67,2.4],[19,67,2.4],[22,70,3],[32,69,1.8],[34,69,1.8],[36,72,3.6],[40,70,1.8],[42,67,1.8],[44,64,3.4],[48,65,5]],
answers=[[10,.1,[70,74,77]],[11,.1,[70,74,77]],[13,.3,[74,77,82]],[26,.1,[67,72,76]],[27,.1,[67,72,76]],[29,.3,[72,76,79]]];return k.mix([[0,2,3,4,5].map((i,n)=>snare(i,.75+n*.08)),
[fall(5,330,200,.12,1.5),fall(6,250,140,.13,1.6),fall(7,180,90,.14,1.7)],Array.from({length:13},(_,b)=>kick(8+b*4)),[1,3,5,7,9,11].map(b=>snare(8+b*4)),Array.from({length:24},(_,i)=>hat(
i)),bass.map((low,c)=>[[0,2,3,4,6,7].map((i,n)=>at(8+c*8+i,.125*.92,hz(low+(n%2?12:0)),{w:saw,g:.95,env:k.DOWN})),clap(8+c*8+4)]),honks.map(([i,n,d])=>say(k,(8+i)*.125,d*.125,hz(n)*
.75,hz(n))),answers.map(([i,d,notes])=>brass(i,notes,d)),brass(48,[53,60,65,69],.6,.4),at(56,.6,hz(29),{w:saw,env:stay}),at(56,.6,8e3,{w:"noise",g:.4,env:k.FADE})].flat(4),{loud:.75,
echo:[.125*1.5,.12]})},honk:k=>k.mix(say(k,0,.285,312,467),{echo:[.1,.17]}),glad:k=>k.mix([say(k,0,.15,349,554),say(k,.19,.15,370,587),say(k,.38,.27,392,698)],{echo:[.11,.2]}),cross:k=>k.
mix([say(k,0,.3,262,415,{rasp:.84}),k.chip(0,.3,3400,{w:"noise",g:.3,env:k.DOWN})]),sorry:k=>k.mix(say(k,0,.2,262,349),{loud:.45}),protest:k=>k.mix([[0,.1,440],[.15,.1,440],[.3,.3,
587],[.72,.09,466],[.86,.36,622]].map(([t,d,f])=>say(k,t,d,f*.7,f)),{echo:[.1,.15]}),yelp:k=>k.mix(say(k,0,.17,440,784),{loud:.9}),mutter:k=>k.mix([say(k,0,.08,220,277),say(k,.13,.08,
208,262),say(k,.3,.11,220,294)],{loud:.55}),yawn:k=>k.mix(say(k,0,.85,330,415,{rasp:.97}),{loud:.7}),snap:k=>k.mix([k.chip(0,.09,[[0,6500],[1,3e3]],{w:"noise",g:.6}),k.chip(.085,.05,
[[0,1100],[1,180]],{duty:.5,env:k.FADE})],{loud:.6}),hiss:k=>k.mix([k.chip(0,.4,[[0,5200],[.5,9e3],[1,6500]],{w:"noise",env:k.SWELL})],{loud:.6}),sneeze:k=>k.mix([say(k,0,.14,392,440).
map(p=>({...p,x:p.x.map(v=>v*.5)})),k.chip(.2,.2,[[0,11e3],[1,2e3]],{w:"noise",env:k.FADE}),say(k,.2,.14,587,740)]),munch:k=>k.mix([0,.1].map((t,i)=>k.chip(t,.05,3300-i*900,{w:"met\
al",env:k.FADE})),{loud:.55}),blare:k=>k.mix([say(k,0,.22,294,466,{rasp:.79}),say(k,.28,.62,311,523,{rasp:.79})],{loud:.75,echo:[.13,.22]}),wail:k=>k.mix(k.chip(0,1.1,[[0,392],[.2,
830],[.8,784],[1,370]],{duty:.125,vib:[7,.8],env:k.DOWN}),{echo:[.2,.4]}),gosling:k=>k.mix([0,.12,.24].map(t=>k.chip(t,.07,[[0,1500],[.5,1900],[1,1600]],{duty:.5})),{loud:.5}),fire:k=>k.
mix(k.chip(0,.8,[[0,700],[.2,2200],[1,900]],{w:"noise",vib:[9,2],env:[[0,1],[.7,.7],[1,0]]}),{loud:.7})},cues:{mend:{18:"creak",32:"creak",46:"creak",57:"mutter",67:"pop",97:"thump",
100:"mutter"},mic:{10:"clink",14:"feedback"},early:{0:"honk",8:"honk",16:"honk",57:"sorry"},croon:{0:"part"},micdrop:{10:"clink",32:"micdrop"},run:{1:"honk",25:"honk",31:"hiss"},load:{
0:"flap",12:"flap",24:"flap",36:"flap"},fly:{1:"flap",13:"honk",25:"flap"},flee:{4:"yelp",16:"step",28:"yelp",40:"step"},honk:again([8,26],"honk"),party:{2:"pop",6:"glad",24:"honk",
37:"mutter"},tantrum:again([1,17,33],"cross"),loud:{22:"blare",56:"blare"},snap:{1:"hiss",8:"snap",18:"snap",28:"snap"},knock:again([6,12,18],"knock"),wave:{4:"mutter"},thanks:{6:"\
mutter",20:"gosling",32:"gosling",44:"gosling",56:"mutter"},proud:{64:"mutter"},dance:{2:"glad"},cheer:{4:"glad"},hero:{4:"fanfare",24:"heroic",56:"honk"},hearts:{6:"mutter",24:"mu\
tter",38:"mutter"},nuzzle:{8:"mutter",28:"glad"},ruffle:{2:"cross",14:"rustle",26:"rustle",38:"cross"},yawn:{5:"yawn"},flap:again([14,26],"flap"),sneeze:{6:"sneeze",18:"flap",34:"m\
utter"},puddle:{0:"splash",12:"splash",24:"splash",36:"splash"},gum:{14:"squeak",30:"squeak",46:"squeak",60:"pop",76:"cross"},call:{5:"honk",16:"honk",32:"gosling",44:"gosling",52:"\
gosling"},...Object.fromEntries(["eat","eat-corn","eat-grass","eat-fish"].map(a=>[a,{...again([8,22,36],"munch"),54:"gulp"}])),drink:again([28,54],"gulp"),tummy:{7:"tummy"},gobble:{
11:"gulp",33:"gulp",48:"glad"},snatch:{8:"hiss",11:"snap",26:"mutter"},burn:{26:"fire",53:"yelp",68:"fire",88:"honk",108:"fire",124:"mutter"},drag:{1:"yelp"},shaken:again([1,25],"h\
onk"),woozy:{4:"mutter",30:"cross"},fall:{1:"yelp"},land:{1:"thump",28:"cross"},wake:{5:"yelp",18:"flap",34:"mutter"},scared:{1:"yelp"},ko:{3:"yelp",21:"thump",31:"rustle",46:"cros\
s"},faint:{12:"yelp",16:"thump",40:"mutter"},slip:{1:"yelp",14:"flap",38:"thump",60:"mutter",84:"mutter"},splat:{1:"pane",4:"yelp",14:"skid"},takeoff:{2:"flap",16:"honk"},touchdown:{
1:"flap",16:"thump"},jump:{6:"hop",12:"flap",22:"thump"},leap:{9:"hop",14:"flap",19:"yelp"},ball:{15:"knock",50:"knock",72:"knock",77:"glad"},coin:{12:"rustle",26:"rustle",40:"coin"},
grow:{6:"levelup",20:"squeak",40:"glad"},scream:{14:"mutter",44:"wail",76:"wail",110:"mutter"},preen:{9:"rustle",24:"rustle",40:"rustle",50:"rustle",60:"rustle"},butterfly:{12:"twi\
nkle",24:"flap",34:"flap",49:"snap",66:"mutter"},nest:{9:"rustle",20:"rustle",28:"rustle",...again([40,48,56],"rustle"),70:"rustle",75:"glad",112:"rustle",126:"rustle"},brood:{34:"\
mutter",132:"mutter"},unnest:{10:"hiss",...again([17,26,35],"crumble"),52:"rustle",76:"rustle",90:"mutter"},sweep:{9:"rustle",18:"mutter",27:"whoosh",41:"whoosh",56:"hiss",64:"whoo\
sh",86:"rustle"},ask:{5:"mutter"},mine:{6:"snap",30:"snap"},dizzy:{3:"cross"},sulk:{4:"mutter"},stretch:{8:"creak",25:"creak",39:"flap",45:"yawn"},give:{11:"mutter",19:"glad",31:"t\
hump"},take:{14:"snap"},hungry:{12:"honk",26:"mutter",50:"tummy"},wilt:{7:"mutter",17:"thump",30:"wail",60:"snore",96:"mutter"},beg:{3:"clang",18:"clang",24:"honk",44:"clang"},full:{
14:"mutter",45:"mutter",70:"tummy",79:"honk"},crew:{1:"gosling",8:"honk",20:"gosling"},teach:{4:"honk",20:"gosling",30:"gosling",40:"gosling"},window:{4:"scrape",34:"creak",63:"thu\
mp",89:"glad"},boots:{8:"hiss",15:"snap",41:"thump",57:"glad"},golden:{8:"mutter",25:"pop",30:"choir",32:"twinkle",42:"fanfare"},crate:{7:"rustle",17:"thump",20:"tiptoe",76:"pop",97:"\
honk"},ballet:{8:"musicbox",86:"glad"},wingman:{20:"engine",21:"montage",59:"whoosh",72:"whoosh",112:"glad"},sling:{17:"creak",37:"boing",41:"yelp",66:"whoosh",82:"boom",88:"crumbl\
e"},mirror:{9:"mutter",40:"accordion",41:"twinkle",96:"honk"},knife:{15:"saber",18:"spy",98:"hiss"},reeds:{1:"rustle",14:"rustle",28:"mutter",40:"glad",50:"rustle",68:"rustle"},flake:{
13:"twinkle",42:"snap"},snowgoose:{12:"snowtune",13:"snow",31:"snow",37:"thump",80:"honk",91:"honk"},skate:{1:"waltz",2:"ice",32:"ice"},off:{7:"yawn",30:"thump"},getup:{19:"mutter",
26:"flap"},selfie:{7:"rustle",31:"honk",40:"rustle",50:"camera",69:"mutter"},chase:{8:"honk",20:"flap",32:"honk"},father:{10:"saber",31:"breath",34:"march",60:"honk",88:"wail",131:"\
breath"},nils:{8:"mutter",38:"flap",50:"whoosh",51:"romance",118:"glad",141:"thump"},roll:{4:"dancepop"},door:{2:"tiptoe",26:"knock",40:"knock",52:"crack",71:"blare",113:"creak"},crane:{
8:"wind",10:"dojo",74:"yelp",77:"crack",88:"thump"},ring:{22:"twinkle",38:"yelp",64:"tiptoe",70:"mutter",123:"clink",138:"yelp"},flappy:{6:"flap",8:"arcade",14:"honk",30:"flap",37:"\
coin",55:"flap",61:"coin",72:"yelp",91:"clang",97:"lose",118:"thump"},singin:{28:"ditty",64:"glad",84:"splash",100:"splash",116:"splash",129:"glad"},road:{15:"whistle",30:"engine",
58:"horn",66:"honk",88:"ragtime",90:"gosling",110:"gosling",128:"gosling",140:"gosling",153:"mutter"},kong:{9:"thump",30:"buzz",36:"monster",38:"drum",62:"buzz",85:"blare",89:"snap",
113:"whoosh",136:"boom",150:"thump"},"steal-sword":{16:"honk",30:"snap",37:"saber",40:"choir",75:"fanfare",94:"honk"},"steal-magic":{18:"rustle",19:"magicshow",43:"pop",61:"rustle",
90:"drum",102:"gosling",106:"twinkle"},"steal-opera":{10:"mutter",26:"opera",70:"wail",115:"clink",121:"cross"},"steal-zen":{6:"gong",8:"dojo",47:"mutter",66:"buzz",79:"snap",101:"\
yelp",110:"thump",126:"mutter"},letter:{11:"rustle",25:"page",40:"mutter",66:"cross",76:"rustle",87:"thump"},bucket:{14:"splash",42:"splash",54:"splash",66:"splash",78:"splash",94:"\
splash",114:"glad"},bury:{8:"rustle",30:"rustle",56:"clink",62:"thump",78:"thump",90:"thump",100:"mutter"},plume:{14:"whoosh",30:"whoosh",44:"whoosh",58:"whoosh",74:"whoosh",88:"mu\
tter"},story:{30:"page",50:"page",70:"mutter"}},ends:{work:{first:{45:"tick"},last:{19:"knock"}},rush:{first:{45:"tick"},last:{19:"knock"}},scribe:{first:{38:"rustle",58:"yelp"},last:{
24:"rustle"}},read:{first:{40:"page"}},dig:{first:{8:"rustle",16:"rustle"},last:{5:"rustle",12:"rustle"}},mend:{first:{39:"pop"}},proud:{first:{9:"rustle",33:"fanfare"},last:{24:"r\
ustle"}},ponder:{first:{8:"rustle",25:"rustle",42:"rustle"}}},soft:{idle:{13:"mutter"},sway:{10:"rustle",34:"rustle",50:"rustle",62:"rustle"},stare:{26:"mutter",50:"mutter",72:"mut\
ter"},think:{11:"mutter"},ponder:{3:"tick",15:"tick",27:"tick",39:"tick"},work:{0:"knock",6:"knock",12:"knock",18:"knock",24:"knock",30:"knock",36:"knock",42:"knock",48:"knock",54:"\
knock",60:"knock",89:"thump"},rush:{0:"knock",8:"knock",16:"knock",24:"knock",32:"knock",40:"knock"},scribe:{2:"scribble",20:"scribble",38:"scribble",80:"scribble"},read:{16:"page",
34:"page",60:"rustle",69:"munch",73:"munch",77:"munch",81:"munch",87:"gulp"},dig:{9:"rustle",15:"rustle",40:"whoosh",57:"rustle",63:"rustle",78:"mutter"},sleep:{11:"snore",35:"mutt\
er",59:"snore",83:"mutter"},oneleg:{23:"snore",70:"snore"},sneak:{11:"step",35:"step"},glide:{5:"wind"},roof:{26:"mutter",74:"mutter"},peek:{15:"mutter"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.
gus;export{stdin_default as default};
