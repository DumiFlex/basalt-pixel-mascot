/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const ID="nook",NAME="Nook",MID=[36,32.3],TOPY=13.6,COLOURS={paper:{f:["#a9a29f","#f1ecec","#ffffff"],
s:["#5d5757","#8b8483","#a39c9b"],g:["#4a4646","#6b6666","#8b8585"],dark:"#17131f",wall:"#37323b"},night:{f:["#1f1c22","#3b373f","#5a5560"],s:["#0f0d12","#232027","#38343d"],g:["#a\
9a29f","#dcd6d5","#ffffff"],dark:"#0b0910",wall:"#2a2630"},oak:{f:["#8a5a34","#c98f56","#ecc08a"],s:["#4f3220","#7a4f30","#99683f"],g:["#2f6b4a","#4f9a68","#86c98f"],dark:"#1c1214",
wall:"#40291f"},barn:{f:["#8c1f2b","#cf3f45","#f0787a"],s:["#561420","#872330","#a8363f"],g:["#b98f55","#f0d49a","#fff0cf"],dark:"#210d15",wall:"#471c26"},harbour:{f:["#5b93b8","#a\
5d8ec","#dcf4fb"],s:["#2c5473","#47799c","#6096b8"],g:["#c2562f","#f08a4b","#ffc08a"],dark:"#122033",wall:"#274260"},plum:{f:["#6f4a9c","#a97fd6","#d6b8f2"],s:["#3b2560","#5b3d8a",
"#7553a6"],g:["#2f8f86","#5cc9b8","#a8eede"],dark:"#1a1030",wall:"#38265a"},gold:{f:["#b9781c","#f7c344","#fff0ae"],s:["#7a4710","#b8741c","#d99832"],g:["#5a3416","#8a5526","#b9804\
4"],dark:"#2a1608",wall:"#5a3714"}},REST={lid:0,sunk:0,dx:0,dy:0,rot:0,zoom:1,by:0,sq:0,lean:0,fat:0,face:.3,lx:0,ly:0,mouth:0,hat:0,hatx:0,off:0,gloom:0,hx:0,hy:0,clear:0,a1x:0,a1y:0,
a2x:0,a2y:0,f1x:0,f1y:0,f2x:0,f2y:0,tuck:0,scr:1,in:0,side:0,blind:0,light:0,out:0},HX=24,HY=22,HW=24,HH=30,OPX=30,OPY=28,OPW=12,OPH=18,SILL=46,HANDS=[[29.25,43.6],[41.75,43.6]],SHOULDER=[
[30.5,42.4],[40.5,42.4]],HIPS=[[25.6,7.5],[41.8,7.5]],bow=P=>{const k=P.bow||0;return[6*ramp(k,0,.35),Math.cos(Math.PI*ease(ramp(k,.35,1)))]},pixels=fn=>{const o=[SC,SX,SY];SC=1,SX=
SY=0;try{return still(fn)}finally{[SC,SX,SY]=o}},facing=P=>P.face>.55?-1:P.face<-.35?1:0,FELLOW=P=>[OPX+clamp(Math.round(P.side+facing(P)),-11,11),OPY+3+Math.round(P.in)];function eye(l,x,y,e,P,s,W1="\
#ffffff",K=INK){const lx=clamp(Math.round(P.lx),-1,1),ly=clamp(Math.round(P.ly),-1,1),r=(a,b,w,h,c)=>rect(l,x+a,y+b,w,h,c),ball=(t,h,lid)=>{r(0,t,4,h,W1),r(1+lx,clamp(t+(h>4?1:0)+ly,
t,t+h-Math.min(3,h)),2,Math.min(3,h),K),lid&&r(0,t-1,4,1,K)};if(e==="wide")r(0,-1,4,7,W1),r(1+lx,1+ly,2,3,K);else if(e==="half")ball(2,3,1);else if(e==="open")ball(0,5,0);else if(e===
"shut")r(0,3,4,1,K);else if(e==="happy")r(0,2,1,2,K),r(1,1,2,1,K),r(3,2,1,2,K);else if(e==="mad"||e==="sad"){ball(1,4,0);for(let i=0;i<4;i++)r(i,(s<0==(e==="mad")?i:3-i)>>1,1,1,K)}else if(e===
"x")for(const[a,b]of[[0,1],[1,2],[2,2],[3,1],[0,4],[1,3],[2,3],[3,4]])r(a,b,1,1,K);else{if(e==="none")return;ball(0,5,1)}}const W=136,H=92,OX=32,OY=32,FLOOR=55,FPS=16,LOOP=48,INK="\
#17131f",WHITE="#ffffff",PAPER="#fbf5ea",layer=()=>new Array(W*H).fill(null);let M=[1,0,0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{
const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+o[2]*s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=
o};let SC=.8,SX=36*(1-.8),SY=(FLOOR+1)*(1-.8);const PX=u=>(u+.5)*SC+SX-.5,PY=v=>(v+.5)*SC+SY-.5,UX=p=>(p+.5-SX)/SC-.5,UY=p=>(p+.5-SY)/SC-.5,scaled=(k,x,y,fn)=>{const o=[SC,SX,SY],[
u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(PY(v));SC=k,SX=0,SY=0,SX=p-PX(u),SY=q-PY(v);try{return fn()}finally{[SC,SX,SY]=o}},whole=(x,y,fn)=>scaled(1,x,y,fn),steady=(x,y,fn)=>scaled(
SC,x,y,fn),planted=(k,x,y,fn)=>{const o=M,z=[SC,SX,SY],a=Math.round(x),b=Math.round(y),[u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(PY(v));M=[...o.slice(0,4),36-o[0]*a-o[2]*b,FLOOR-
o[1]*a-o[3]*b],SC=k,SX=SY=0,SX=p-PX(36),SY=q-PY(FLOOR);try{return fn(a,b)}finally{M=o,[SC,SX,SY]=z}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},rawp=(l,x,y,c)=>{x=Math.round(x)+
OX,y=Math.round(y)+OY,x>=0&&y>=0&&x<W&&y<H&&(l[y*W+x]=c)},raw=(l,x,y,c)=>rawp(l,PX(SC===1?x:Math.round(x)),PY(SC===1?y:Math.round(y)),c),put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,
v,c)},cell=(l,x,y)=>(x=Math.round(PX(x))+OX,y=Math.round(PY(y))+OY,x>=0&&y>=0&&x<W&&y<H?l[y*W+x]:null),rect0=(l,x,y,w,h,c=1)=>{if(h===1&&w>3&&Math.abs(M[1])>.02)return line(l,x,y,x+
w-1,y,c);let[u,v]=at(x,y);M[0]<-.7&&(u-=w-1,v-=h-1);const cut=(a,n2,s)=>SC===1?[Math.round(a+s),n2]:(p2=>[p2,Math.max(1,Math.round((Math.round(a)+n2)*SC+s+1e-6)-p2)])(Math.round(Math.
round(a)*SC+s+1e-6)),[p,n]=cut(u,w,SX),[q,m]=cut(v,h,SY);for(let j=0;j<m;j++)for(let i=0;i<n;i++)rawp(l,p+i,q+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(SC!==1&&rows.length<9&&rows[0].length<
12){const w=rows[0].length/2,h=rows.length/2;return whole(x+w,y+h,()=>art(l,x,y,rows,pal,flip2))}if(M[0]<.85){const w=rows[0].length,h=rows.length,[u0,v0]=at(x+w/2,y+h/2),u2=PX(u0),
v2=PY(v0),r=Math.ceil(Math.hypot(w,h)*SC/2)+1;for(let q=Math.round(v2)-r;q<=v2+r;q++)for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=(p-u2)/SC,b=(q-v2)/SC,i=Math.floor(a*M[0]+b*M[1]+
w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?w-1-i:i];pal[k]&&rawp(l,p,q,pal[k])}return}const[u,v]=at(x,y).map(Math.round);if(SC!==1){const w=rows[0].length,h=rows.length,
n=Math.round(w*SC),m=Math.round(h*SC),p=Math.round(PX(u+(w-1)/2)-(n-1)/2),q=Math.round(PY(v+h-1))-m+1;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=Math.floor((i+.5)*w/n),k=rows[Math.
floor((j+.5)*h/m)][flip2?w-1-a:a];pal[k]&&rawp(l,p+i,q+j,pal[k])}return}rows.forEach((r,j)=>[...r].forEach((k,i)=>{pal[k]&&raw(l,u+(flip2?r.length-1-i:i),v+j,pal[k])}))},fill=(l,p0,c)=>{
const p=p0.map(([x,y])=>[PX(x),PY(y)]);let a=1e9,b=-1e9;for(const[,y]of p)a=Math.min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+.01,cut=[];for(let i=0,j=p.length-
1;i<p.length;j=i++){const[m,n]=p[i],[q,r]=p[j];n>v!=r>v&&cut.push((q-m)*(v-n)/(r-n)+m)}cut.sort((m,n)=>m-n);for(let i=0;i+1<cut.length;i+=2)for(let x=Math.ceil(cut[i]-.01);x<cut[i+
1]-.01;x++)rawp(l,x,y,c)}},poly=(l,p,c=1)=>fill(l,p.map(([x,y])=>at(x,y)),c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,0,1,2].map(k=>p[(i+k+n)%
n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{const[
u,v]=at(cx,cy);if(Math.abs(M[1])>.02&&Math.abs(rx-ry)>.5){const o=[];for(let i=0;i<28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}{const[a,b,
p,q]=[PX(u),PY(v),rx*SC,ry*SC];for(let y=Math.ceil(b-q);y<=b+q;y++)for(let x=Math.ceil(a-p);x<=a+p;x++)((x-a)/p)**2+((y-b)/q)**2<=1&&rawp(l,x,y,c)}},curve=(l,p,w0,w1,col=1)=>{const[
a,b,c,d]=p.map(q=>at(...q)).map(([x,y])=>[PX(x),PY(y)]);for(let i=0;i<=60;i++){const t=i/60,v=1-t,q=k=>v**3*a[k]+3*v*v*t*b[k]+3*v*t*t*c[k]+t**3*d[k],r=(w0+(w1-w0)*t)/2*SC,x=q(0),y=q(
1);if(r<.8){rawp(l,x,y,col);continue}for(let Y=Math.floor(y-r);Y<=y+r;Y++)for(let X=Math.floor(x-r);X<=x+r;X++)(X+.5-x)**2+(Y+.5-y)**2<=r*r+.2&&rawp(l,X,Y,col)}},line=(l,x0,y0,x1,y1,c=1,w=1)=>{
const f=p=>{const[u,v]=at(...p);return SC===1?[u+SX,v+SY]:[PX(u),PY(v)]},a=f([x0,y0]),b=f([x1,y1]),n=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])))),m=Math.
max(1,Math.round(w*SC));for(let i=0;i<=n;i++)for(let j=0;j<m;j++)rawp(l,a[0]+(b[0]-a[0])*i/n+j,a[1]+(b[1]-a[1])*i/n,c)},tidy=(s,a,b,c,d)=>{for(let k=0;k<2;k++){const o=s.slice();for(let y=b;y<=
d;y++)for(let x=a;x<=c;x++){const i=y*W+x,m=(x&&o[i-1]?1:0)+(x<W-1&&o[i+1]?1:0)+(y&&o[i-W]?1:0)+(y<H-1&&o[i+W]?1:0);o[i]&&m<2?s[i]=null:!o[i]&&m>2&&(s[i]=o[i-1]||o[i+1])}}};function part(d,fn,ramp2,o={}){
const s=layer();fn(s);let a=W,b=H,c=-1,e=-1;for(let i=0;i<s.length;i++)if(s[i]){const x=i%W,y=(i-x)/W;x<a&&(a=x),x>c&&(c=x),y<b&&(b=y),y>e&&(e=y)}if(c<0)return s;a=Math.max(0,a-1),
b=Math.max(0,b-1),c=Math.min(W-1,c+1),e=Math.min(H-1,e+1),o.tidy!==!1&&tidy(s,a,b,c,e);const g=(x,y)=>x<0||y<0||x>=W||y>=H?null:s[y*W+x],[dk,base,hi]=ramp2.length>2?ramp2:ramp2.length>
1?[ramp2[0],ramp2[1],ramp2[1]]:[ramp2[0],ramp2[0],ramp2[0]],n=o.n??1,q=Math.ceil(n*.7),h=Math.max(1,n-1);for(let y=b;y<=e;y++)for(let x=a;x<=c;x++)g(x,y)?d[y*W+x]=s[y*W+x]!==1?s[y*
W+x]:!g(x,y+n)||!g(x+h,y)||!g(x+q,y+q)?dk:!g(x,y-1)||!g(x-1,y-1)?hi:base:o.ink!==null&&(g(x-1,y)||g(x+1,y)||g(x,y-1)||g(x,y+1))&&(d[y*W+x]=o.ink||INK);return s}const inked=(d,x,y,rows,pal,flip2)=>part(
d,l=>art(l,x,y,rows,pal,flip2),[WHITE],{tidy:!1}),shadow=(d,cx0,w0,k=1)=>{const cx=PX(cx0),w=w0*SC;for(let i=0;i<2;i++)for(let x=Math.round(cx-w);x<=cx+w;x++){const j=Math.round(FLOOR+
1+i+OY)*W+x+OX;x+OX>=0&&x+OX<W&&!d[j]&&Math.abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.sin(TAU*(f*n/LOOP+o)),DEG=Math.PI/180,lerp2=(a,b,t)=>a+
(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,a,b)*
(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp2(
k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.
slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=
1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(PX(x))+OX,cy=Math.round(PY(y))+OY,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-W]||!l[i+W];let edge2=0,ink=0,
n=0;for(let i=W;i<W*H-W;i++)t[i]&&side(t,i)&&(edge2++,t[i]===INK&&ink++);for(let v=0;v<H;v++)for(let u=0;u<W;u++){const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&
q>=0&&p<W&&q<H&&t[q*W+p];c&&(s[v*W+u]=c,n++)}if(ink>edge2*.6){if(n<14)return;const o=s.slice();for(let i=W;i<W*H-W;i++)!s[i]&&[i-1,i+1,i-W,i+W].some(j=>s[j]&&s[j]!==INK)&&(o[i]=INK);
for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(W*H);for(let s=0;s<t.length;s++)if(t[s]&&!seen[s]){
const q=[s];seen[s]=1;let l=W,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%W,y=q[h]/W|0;l=Math.min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)for(let u=x-1;u<
x+2;u++){const i=v*W+u;u>=0&&v>=0&&u<W&&v<H&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/W|0;for(let y=b-Math.ceil(
(b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*W+Math.round(m+(x-m)/k),j=y*W+x;mine.has(i)&&!(free&&d[j])&&(d[j]=t[i])}}},GOLD=["#c98a1b","\
#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568\
b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{if(SC!==1)return whole(x,y,()=>star(d,x,y,n,c));for(let i=-n;i<=n;i++)raw(d,
x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots,c)=>{if(!(f<0))for(const[x,y,t]of spots){const k=(f+t)%48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big2)=>art(
d,x,y,big2?[".##.##.","#######","#######",".#####.","..###..","...#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step=8)=>{for(let i=0;i<n;i++){const k=f-a-i*step;k<0||
k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[0,24]){const k=(f+o)%48;k<40&&art(d,
x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=FLOOR)=>{if(k>=0&&k<8)for(const s of[
-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d5967","#3a3742"])=>{for(let i=0;i<
3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{for(let i=0;i<n;i++){const p=(f+
i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{const k=f-k0;
if(!(k<0||k>20)){for(let i=0;i<14;i++){const a=i*TAU/14+.2,z=Math.sqrt(k)*4.2;raw(d,x+Math.cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%
5]),k<15&&raw(d,x+Math.cos(a+.2)*z*.6,y+Math.sin(a+.2)*z*.5+k*k*.02,["#ffd166","#b496f5","#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h,a=0,b=0)=>{if(!ROOM)
return[x,UY(Math.max(PY(y+b)-b,TOP2-OY)+b)-b];const lo=36-ROOM[0]+2,hi=36+ROOM[1]-w-2;return[UX(Math.max(lo,Math.min(PX(x+a)-a,Math.max(lo,hi)))+a)-a,UY(Math.max(PY(y+b)-b,FLOOR-ROOM[2]+
2,TOP2-OY)+b)-b]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(x0,y0,w,h+2,tail>0?w-3:3,h+2);return whole(...(([p,q])=>[p,q])([tail>0?x+w-3:x+3,y+h+2]),()=>grow(d,k,tail>
0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],
{tidy:!1}),k>=1&&draw2?.(x,y,d2)})))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.","#.#",
"#.#"],"!":["#","#","#",".","#"],"?":["##.","..#",".#.","...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..","##.",
"#..","###"],".":[".",".",".",".","#"],Y:["#.#","#.#",".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"]," ":[
".."]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{if(SC!==1)return whole(x,y,()=>word(d,x,y,t,c));for(const k of MIRROR?
[...t].reverse():t)still(()=>art(d,x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{if(SC!==1)return whole(x,y,()=>drop(d,x,y,c));raw(d,x,y-1,c),
raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{for(let i=0;i<3;i++){const a=TAU*(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".\
khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(
d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),bread:(d,x,y)=>part(d,l=>{rect(l,x-4,y-4,9,5),rect(l,x-3,y-6,7,2)},["#b9783a","#e6b06a","#f8d9a2"]),crumb:(d,x,y)=>part(d,l=>{rect(l,
x-1,y-2,3,2),rect(l,x,y-1,3,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1}),grass:(d,x,y)=>part(d,l=>{for(const[i,h]of[[-3,5],[-1,8],[1,7],[3,4]])line(l,x+i*.4,y,x+i,y-h,1,2)},GREEN,
{tidy:!1}),corn:(d,x,y)=>{part(d,l=>ell(l,x,y-5,2.6,5),GOLD);for(let i=0;i<4;i++)put(d,x-1+i%2*2,y-8+i*2,GOLD[0]);part(d,l=>blob(l,[[x-4,y-5],[x-1,y-2],[x+1,y-2],[x+4,y-5],[x+2,y+1],
[x-2,y+1]]),GREEN)},melon:(d,x,y,k=3)=>{part(d,l=>poly(l,[[x-7,y-7],[x+8,y-7],[x+5,y-2],[x+2,y+.9],[x-2,y+.9],[x-5,y-2]]),["#2c7a4b","#46b06a","#46b06a"]),poly(d,[[x-5,y-7],[x+6,y-
7],[x+3,y-2],[x+1,y-.9],[x-1,y-.9],[x-3,y-2]],"#ff5f6d");for(const[i,j]of[[-2,-5],[1,-4],[3,-6],[0,-2]])put(d,x+i,y+j,INK)},yuzu:(d,x,y)=>{part(d,l=>ell(l,x,y-3,3.4,3.2),["#d9821e",
"#ffb02e","#ffd98a"]),rect(d,x,y-7,2,1,"#46b06a")},mug:(d,x,y)=>{part(d,l=>{rect(l,x+3,y-5,3,1),rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,
8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2a")},fish:(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),poly(l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},BLUE,{tidy:!1}),put(d,x-2,y-2,INK)},gift:(d,x,y)=>{
part(d,l=>rect(l,x-5,y-8,11,9),REDS,{tidy:!1}),rect(d,x-5,y-9,11,2,REDS[2]),rect(d,x,y-9,2,10,GOLD[1]),part(d,l=>{rect(l,x-3,y-12,3,2),rect(l,x+2,y-12,3,2)},GOLD,{tidy:!1})},egg:(d,x,y,gold)=>part(
d,l=>ell(l,x,y-3.4,3.4,4.2),gold?GOLD:["#c9b79a","#f4e7d0","#ffffff"]),ball:(d,x,y,a=0)=>part(d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<=20&&raw(
l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["#d9cfae",PAPER,WHITE],
{tidy:!1});for(let i=0;i<3;i++)rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(d,x-1,y-9,4,2,WHITE),
rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>{part(d,l=>{rect(l,
x,y-7,5,6),rect(l,x-5,y-3,10,3)},["#5a3fa8","#8b62e0","#b496f5"],{tidy:!1}),rect(d,x-5,y,10,1,WHITE)}},VIOLET=["#5a3fa8","#8b62e0","#b496f5"],book=(d,x,y,k,C=VIOLET,turn=0)=>planted(
1,x,y,(x2,y2)=>{const o=ease(clamp(k)),a=Math.PI*o,s=x2-5+Math.round(5*o),LINES="#8f8bb8",leaf=(u2,v,n,b,tones)=>{const m=Math.round(Math.abs(u2)),up=c=>m?Math.round(v*c/m):0;return part(
d,l=>{if(m<2)rect(l,s,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,s+Math.sign(u2)*c,y2-b-n+1-up(c),1,n)},tones,{tidy:!1}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)
rect(d,s+Math.sign(u2)*i,y2-b-j-up(i),1,1,c)}},page=(on2,n,b)=>{for(let j=b;j<=n;j++)on2(1,9,j,PAPER);for(let j=n-1,i=0;j>b;j-=2,i++)on2(2,8-i%2*2,j,LINES)},gold=(on2,u2)=>{on2(Math.
round(u2*.3),Math.round(u2*.7),7,GOLD[1]),on2(Math.round(u2*.4),Math.round(u2*.6),5,GOLD[1])};if(o<.04)return gold(leaf(10,0,10,0,C),10);page(leaf(10,0,10,0,C),9,1);const u=Math.cos(
a)*10,on=leaf(u,Math.round(Math.sin(a)*4),10,0,C);if(u<-2?page(on,9,1):u>3&&gold(on,u),rect(d,s,y2-10+1,1,10,"#a9a3c9"),turn>0&&turn<1){const t=Math.PI*turn,u2=Math.cos(t)*9,on2=leaf(
u2,Math.round(Math.sin(t)*4),8,1,["#d9cfae",PAPER,WHITE]);if(Math.abs(u2)>5)for(const j of[2,4])on2(3,6,j,LINES)}}),bitten=(d,item,x,y,left)=>{if(left<=0)return;if(left>=1)return ITEMS[item](
d,x,y);const t=layer();ITEMS[item](t,x,y);let a=W,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%W),b=Math.max(b,i%W));const lim=v=>Math.round(lerp2(a,b+1,left))-[0,1,2,1,0][v%
5];for(let i=0;i<t.length;i++){const u=i%W,v=i/W|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},rect=(l,x,y,w,h,c=1)=>Math.abs(M[1])>.02&&h>1&&w===1?line(l,x,y,x,y+h-1,c):Math.abs(
M[1])>.02&&h>1?poly(l,[[x-.5,y-.5],[x+w-.5,y-.5],[x+w-.5,y+h-.5],[x-.5,y+h-.5]],c):rect0(l,x,y,w,h,c),plot=(w,h,fn)=>Array.from({length:h},(_,j)=>Array.from({length:w},(_2,i)=>fn(i,
j)||".").join("")),oval=(i,j,x,y,a,b)=>((i-x)/a)**2+((j-y)/b)**2<=1,kept=fn=>{let r;return()=>r||=fn()},stack=(w,h,l)=>{const g=Array.from({length:h},()=>Array(w).fill("."));for(const[
x,y,rows]of l)rows.forEach((r,j)=>[...r].forEach((c,i)=>{c!=="."&&g[y+j]&&x+i>=0&&x+i<w&&(g[y+j][x+i]=c)}));return g.map(r=>r.join(""))},TWO=["#a8442e","#e0694a","#ffe9c9"],SLOTS={
head:["tophat","party","crown","cat","vane","aerial","washing","beanie","santa","stuck","horseshoe","lovebirds","stork","ears","parasol","swallows","witch"],neck:["bowtie","number",
"open","shades","curtains","ivy","scarf","wreath"],full:["caped","arcade","fridge","stand","lovelock","birdhouse","rabbit","beachhut","treehouse","haunted","igloo","gingerbread","p\
ostie"]},HATS={tophat:kept(()=>[plot(23,14,(i,j)=>{const x=i-11;return j>10?Math.abs(x)<=(j===11||j===12?11:9)?j===11&&x<4?"h":"k":0:Math.abs(x)<=7?j>7?"r":x<-4?"h":x>4?"d":"k":0}),
{k:"#35334d",h:"#5f5d82",d:"#24223a",r:REDS[1]}]),crown:kept(()=>[plot(23,12,(i,j)=>{const x=i-11,a=Math.abs(x),S=[[-10,1],[-5,2],[0,0],[5,2],[10,1]];for(const[u,v]of S)if(Math.abs(
x-u)<1.5&&(j===v||j===v+1))return x>u?"d":"c";if(j>10)return a<9?"o":0;const lit=x<-7?"h":x>7||j>9?"o":"y";return j<6?S.some(([u,v])=>j>v&&Math.abs(x-u)<=(j-v)*.62)?lit:0:j===6?"h":
j===8&&a%5<1||j>6&&j<9&&!x?a%10<1?"c":"b":lit}),{y:"#ffd045",h:"#fff0ae",o:"#d08f1e",c:"#ff5d73",d:"#c2305a",b:"#4aa3e8"},11,3]),party:kept(()=>[plot(17,17,(i,j)=>{const x=i-8,w=(j-
2)*.52;return oval(x,j,0,2,2.4,2.4)?x>0?"o":"y":j<3||Math.abs(x)>w?0:(x+j*1.2+40)%8<3?x>w*.4?"d":"w":x>w*.45?"s":"p"}),{y:"#ffd84d",o:"#e0a02c",p:"#3fb6e8",s:"#2580b0",w:"#fff6d9",
d:"#d9c9a0"}]),santa:kept(()=>[plot(26,16,(i,j)=>{if(oval(i,j,22,10.6,3,3))return i>23||j>12?"v":"w";if(j>10)return Math.abs(i-10)<=(j>14?9:10)?j>13?"v":"w":0;const top=i<8?10.5-Math.
sqrt(Math.max(0,81-(i-9)**2)):1+Math.max(0,i-11)**2*.055,low=i<19?11:9.4;return i>0&&j>=top&&j<=low&&i<23?i>12&&j>top+3?"s":j<top+2&&i<12?"h":"r":0}),{r:"#d62f3f",h:"#f0616a",s:"#a\
81b2c",w:WHITE,v:"#c9cbe6"},10,3]),beanie:kept(()=>[plot(25,16,(i,j)=>{const x=i-12,a=Math.abs(x);return oval(x,j,0,2.6,3.3,3)?x>1||j>4?"v":"w":j>11?a<=12-(j>14?3:0)?(x+60)%3<1?"e":
x>8||j>14?"d":"c":0:j<4||!oval(x,j,0,12.4,12-.4,8.6)?0:j===8||j===9?(x+60+(j&1)*2)%4<2?"w":"p":x>12*.5?"q":"p"}),{w:WHITE,v:"#c9cbe6",p:TWO[1],q:TWO[0],c:TWO[2],e:TWO[1],d:mix(TWO[2],
TWO[1],.4)},12,4])},WORN={},SUITS={},POST={b:"#33479c",h:"#6b82d6",s:"#22306e",r:"#dc4654",q:"#a82438",k:"#23222f",y:"#ffc83d",w:"#fff0b0"};HATS.postcap=kept(()=>[plot(33,13,(i,j)=>{
const x=i-16,a=Math.abs(x),v=j-4;if(j>1&&j<9&&a<4.4){const t=[0,1.2,4.2,3.2,2.4,3,2.6][j-2],cut=j>6&&a<j-6.4;if(a<=t&&!cut)return x<-1&&j<6?"w":"y"}return j>10?a<=15.5-(j-11)*1.5?"\
k":0:j>8?a<=12.6?x>6?"q":"r":0:oval(x,v,0,2,15.6,5.9)&&j<9?x>9?"s":j<2||x<-11?"h":"b":0}),POST,16,3]);const CHIM=["#8c3a2c","#c25a42","#e88a6c"];Object.assign(HATS,{cat:f=>{const u=f%
48<24,t=f%96>70,r=[".....................","...g..g..............","..gGggGg....ggg......","..gggggg..gggggggg...","..gkkgkkgggdggdgggg..","..gpwwpggggdggdggggg.","...ggggggggggggg\
ggggg","..ggggggggggggggggggg","..wwgwwggggggggggddgg","................gggg."],t1=t?[...r.slice(0,9),"............gggggg..."]:r;return[u?t1:[...t1.slice(1,6),t1[5].replace(/[kpw]/g,
"g"),...t1.slice(6)].slice(-10),{g:"#f0a04b",G:"#ffc78a",d:"#c26f22",k:INK,w:"#fff0dc",p:"#ff9dbd"},11,1]},vane:f=>{const k=[0,1,2,1][Math.floor(f/12)%4],w=[9,7,3,7][k||0],body=[".\
...rr.........","...yyr.....yy..","..oyyyy...yyyy.","...yyyyyyyyyyy.","....yyyyyyyyy..",".....yyyyyy....","......yy......."];return[[...k===2?body.map(r=>"......"+(r.trim(".").includes(
"r")?"rr":"yy")+"......."):k===1?body.map(r=>".."+[...r].filter((c,i)=>i%3!==1).join("")+"..."):body,".......k.......","rrrrrrrkrrrrrrr",".......k.......",".......k.......",".....k\
kkkk....."],{y:"#ffc94d",o:"#ff8b3d",r:"#d62f3f",k:"#5a5b67"},7,1]},aerial:f=>{const s=f%72<8?1:0;return[stack(25,20,[[0,8,["k.k.k.k.k.k.k.k.k.k.k.k.k","kkkkkkkkkkkkkkkkkkkkkkkkk",
"k.k.k.k.k.k.k.k.k.k.k.k.k"]],[12,11,Array(9).fill("k")],[10,18,["kkkkk","kkkkk"]],[13,0+s,["...bbb....","..obwbb...","...bbbb...","...vgvbbb.","...bbbbbbb","...bbbbdd.","....bbbd.\
.",".....o.o.."].slice(0,8-s)]]),{k:"#8a8c9c",b:"#8fa0c4",v:"#8b62c9",g:"#4fb08a",d:"#5b6b94",w:"#ffb347",o:"#ff8b5a"},12,1]},washing:f=>{const u=f%24<12,q=u?1:0;return[stack(27,22,
[[0,0,Array(22).fill("w")],[26,0,Array(18).fill("w")],[1,1,["kk"+".".repeat(21)+"kk",".."+"k".repeat(21)+".."]],[2,3,["rrrrrrr","rrrrrrr",".rrrrr.",".rrrrr.",".rrrrr.",".rrrrr."].map(
(r,j)=>j>3&&q?"."+r.slice(0,6):r)],[11,3,["bb","bb","bb","bb","bbb","bbb"].map((r,j)=>j>3&&q?"."+r:r)],[17,3,["ppppppp","pwppppp","ppppwpp",".pp.pp.",".pp.pp."].map((r,j)=>j>3&&q?"\
."+r.slice(0,6):r)]]),{w:"#9a6e40",k:"#dcd8f0",r:"#e8505e",b:"#5bb8ff",p:"#ffd84d"},14,5]},stuck:f=>{const a=f%16<8;return[stack(19,21,[[0,11,["wwwwwwwwwwwwwwwwwww","wwwwwwwwwwwwww\
wwwwv",".wvcccwwvccccwvccd.",".ccccccccdccccccdd.",".dccccdccccccdccdd.",".cccccccccccccccdd.",".cccdcccccdcccccdd.",".cccccccccccccccdd.",".ccdccccdccccccddd.",".ccccccccccccccddd\
."]],[a?3:4,a?0:1,["kkkk.","kkkk.",".kkk.",".www.",".rrr.",".rrr.",".rrr.",".rrrr","..rrr","..rrr","..rrr"].slice(0,a?11:10)],[a?11:10,a?1:0,[".kkkk",".kkkk",".kkk.",".www.",".rrr.",
".rrr.",".rrr.","rrrr.","rrr..","rrr..","rrr.."].slice(0,a?10:11)]]),{w:"#ffffff",v:"#c9cbe6",c:CHIM[1],d:CHIM[0],k:"#2b2938",r:"#d62f3f"},9,1]},horseshoe:kept(()=>[plot(23,22,(i,j)=>{
const x=i-11,y=j-10.6,a=Math.abs(x),R=y<0?10.6-y*y*.022:10.6,q=y<0?R-5+Math.max(0,-y-7)*.5:0;if(j<2)return a>5&&a<11?j?"o":"h":0;const out=y<0?a<=R:oval(x,y,0,0,10.8,10.8),hole=y<0?
a<q:oval(x,y,0,0,5.6,5.2);if(!out||hole)return 0;const m=y<0?a-q:(Math.hypot(x,y)-5.4)*.95;return m>1.6&&m<3.2?y<0?j%4===1?"k":"o":[[-7,4],[-3,7],[3,7],[7,4]].some(([u,v])=>Math.abs(
x-u)<1&&Math.abs(y-v)<1)?"k":"o":x<0&&m>=3.2||x>0&&y<2&&m<=1.6?"h":x>0&&m>=3.2?"s":"y"}),{y:"#ffc94d",h:"#ffefb0",o:"#dc9a28",s:"#b87716",k:"#5a3210"},11,1]),lovebirds:f=>{const k=f%
48<24?0:1,bird=c=>["..."+c+c+c+"..",".."+c+"k"+c+c+c+".",".o"+c+c+c+c+c+".",".."+c+"www"+c+c,".."+c+"www"+c+c,"..."+c+c+c+c+c,"....o.o."+c].map(r=>r.padEnd(9,"."));return[stack(21,
15,[[8,k,["pp.pp","ppppp","ppppp",".ppp.","..p.."]],[0,8,(l=>l.map(r=>[...r].reverse().join("")))(bird("b"))],[12,8,bird("r")]]),{p:"#ff5d7d",b:"#5bb8ff",r:"#ff8b6a",w:"#fff6e0",k:INK,
o:"#ffb020"},10,1]},stork:f=>{const c=f%96>76&&f%8<4;return[stack(23,26,[[0,21,[".nnnnnnnnnnnnnnnnnnnn..","nnNnnnNnnnnNnnnnNnnnnn.",".nnnNnnnNnnnnNnnnNnnn..","..nnnnnnnnnnnnnnnnnn.\
..","....nnnnnnnnnnnnnn....."]],[0,0,[".......wwww..","......wwkwww.",c?"rrrrrr.wwwww.":"rrrrrrrwwwww.",c?"...rrrr.wwww.":".........www.",c?"rrr.....wwww.":"........wwww.",".......\
.www..","........wwww.","........wwwww"]],[8,7,[".wwwwwww......","wwwwwwwwwww...","wwwwvvvvwkkkk.",".wwwvvvvvkkkkk","..wwwwwwkkkkk.","....wwww......",".....r..r.....",".....r..r...\
..",".....r..r.....",".....r..r.....",".....r..r.....",".....r..r.....","....rr.rr.....","....rr.rr....."]]]),{w:"#ffffff",v:"#c9cbe6",k:"#35334d",r:"#f0563a",n:"#a8763f",N:"#d9a76\
5"},11,2]},ears:f=>{const d=f%96>66&&f%96<80?4:0,e=[".ww..ww..",".wpw.wpw.",".wpw.wpw.",".wpw.wpw.",".wpw.wpw.",".wpwwwpw.","..wwwwww.",".wwwwwwww",".wkwwwkww",".wwwpwwww"].slice(0,
10-d);return[stack(17,20,[[4,d,e],[0,10,["ccccccccccccccccc","CCCCCCCCCCCCCCCCd",".cccdcccccdccccd.",".ccccccccccccccd.",".dcccccdcccccdcd.",".ccccccccccccccd.",".cccdcccccdccccd.",
".ccccccccccccccd.",".cccccccccccccdd.",".cccccccccccccdd."]]]),{w:"#ffffff",p:"#ffb0c8",k:INK,c:CHIM[1],C:CHIM[2],d:CHIM[0]},8,1]},parasol:kept(()=>[plot(33,22,(i,j)=>{const x=i-16;
if(j<2)return Math.abs(x)<1.2?"y":0;if(j<12){const w=Math.sqrt(Math.max(0,1-((12-j)/10.4)**2))*16.4;return Math.abs(x)>w?0:Math.floor((x/Math.max(1,w)+1)*3.5)%2?x>w*.5?"v":"w":x>w*
.5?"s":"r"}return j===12?Math.abs(x)<16&&Math.abs(x)%5<3?Math.floor((x+16)/5)%2?"w":"r":Math.abs(x)<1?"k":0:Math.abs(x)<1.2?"k":0}),{y:"#ffc94d",r:"#ff6b5a",s:"#c9402f",w:"#fff6e0",
v:"#d9cbb0",k:"#b98154"},16,1]),swallows:f=>{const bird=i=>((f+i*21)%64<6?["b.......b","bbb...bbb",".bbkkkbb.","..krkrk..","..krrrk..","..kwwwk..","...www...","...b.b...","...b.b..\
."]:[".........","..bbbb...",".bbkbbb..","okrrbbb..","..rrbbbb.","..wwbbbb.","..wwwbbb.","...ww.bb.","...b...bb"]).map(r=>i===2&&(f+i*21)%64>=6?[...r].reverse().join(""):r);return[
stack(29,25,[[0,7,Array(18).fill("n")],[28,7,Array(14).fill("n")],[1,8,["ll.......................ll","..lllll.............lllll..",".......lllllllllllll......."]],[1,1,bird(0)],[10,
2,bird(1)],[19,1,bird(2)]]),{n:"#9a6e40",l:"#dcd8f0",k:INK,b:"#3f58b0",r:"#e8505e",w:"#fff6e0",o:"#ffb020"},15,5]},witch:f=>{const u=f%12<6?0:1;return[stack(27,24,[[5,14,["CCCCCCCC\
CCCCCC","ccccdccccccccd","cccccccdccccdd","cdcccccccccccd","ccccdcccccdcdd","cccccccccccccd","ccdccccccccccd","cccccccdccccdd","ccccccccccccdd","ccccccccccccdd"]],[7,1+u,["kkkkk","\
.kkkk","..kkk","..ogo","..gog","..ogo","..gog","..ogog","...gogp","..ppppp",".pppppp","ppppppp","ppppppp"].slice(0,13-u)],[14,2-u,[".kkkkk",".kkkk.",".kkk..",".ogo..",".gog..",".og\
o..","ogog..","gog...","ppp...","pppp..","ppppp.","ppppp.","ppppp."].slice(0,13)],[0,9,["yy.........................","yyyy.......................",".yyyywww...................",".\
..yyyy.www.............www","....yy.....wwwwwwwwwwwwww.."].map(r=>r.slice(0,27))]]),{k:"#2b2740",o:"#ff8b3d",g:"#5a3f8a",p:"#4a2f78",y:"#ffc94d",w:"#9a6e40",c:"#6b6478",C:"#9a93ac",
d:"#48425a"},12,1]}}),Object.assign(WORN,{bowtie:{last:({d})=>{part(d,l=>{poly(l,[[36,49],[29.4,49-3.4],[29.4,49+3.4]]),poly(l,[[36,49],[42.6,49-3.4],[42.6,49+3.4]])},REDS,{tidy:!1}),
part(d,l=>rect(l,35,48,3,3),REDS,{tidy:!1})}},scarf:{paint:X=>X.repaint((x,y,n)=>y>24&&y<29?Math.floor((x+(y&1))/3)%4===3?"#ffe9c9":[TWO[0],TWO[1],"#ff9d7a"][n]:0),over:({d,P})=>{const v=Math.
round(clamp(P.vx||0,-2,2));part(d,l=>poly(l,[[42,47],[47,47],[48-v,53],[43-v,53]]),[TWO[0],TWO[1],"#ff9d7a"],{tidy:!1}),rect(d,43-v,52,5,1,"#ffe9c9");for(const i of[0,2,4])rect(d,43-
v+i,54,1,1,"#ffe9c9")}},shades:{over:({d,P})=>{const y=31-Math.round(12*P.clear),G=["#15151f","#2b2e44","#7f96c8"];rect(d,HX-1,y,HW+2,2,INK);for(const x of[27,37]){part(d,l=>{rect(
l,x,y-1,8,7),rect(l,x+1,y+6,6,1)},G,{tidy:!1});for(let i=0;i<3;i++)rect(d,x+1+i,y+3-i,2,1,"#9fb4e8")}}},number:{over:({d})=>{part(d,l=>rect(l,24,24,5,0),GOLD),part(d,l=>{ell(l,27,26,
3,3)},BLUE,{tidy:!1}),rect(d,27,25,1,3,WHITE),put(d,26,25,WHITE),part(d,l=>rect(l,44,34,2,3),GOLD,{tidy:!1})}},open:{over:({d,P})=>{const u=Math.round(clamp(P.vx||0,-1,1));line(d,30,
47,28+u,49,"#5a5b67"),line(d,41,47,44+u,49,"#5a5b67"),part(d,l=>rect(l,26+u,48,20,7),["#1f7a4a","#2fae68","#7fe0a4"],{tidy:!1}),word(d,29+u,49,"OPEN",WHITE)}},curtains:{over:({d,P})=>{
const k=Math.round(clamp(P.vx||0,-1,1));part(d,l=>rect(l,27,25,18,2),GOLD,{tidy:!1});for(const[x,m]of[[28,1],[43,-1]])part(d,l=>poly(l,[[x-1,27],[x+1+m,27],[x+3.4*m,30],[x+m+k*.5,38],
[x+2*m+k,45],[x-1.6*m,45],[x-1.6*m,27]].map(([a,b])=>[a,b])),["#a02a4a","#dc4a6c","#ff93a8"],{tidy:!1}),rect(d,x-1,38,3,1,GOLD[1]);part(d,l=>{for(let i=0;i<4;i++)ell(l,30.6+i*3.7,27.4,
1.9,1.9)},["#a02a4a","#dc4a6c","#ff93a8"],{tidy:!1})}},ivy:{over:({d})=>{const L=[[24,51],[25,47],[23,43],[25,39],[23,35],[25,31],[24,27],[27,24],[31,23],[35,24],[39,22],[44,47],[46,
51],[47,43]];line(d,24,52,24,26,GREEN[0]),L.forEach(([x,y],i)=>{part(d,l=>art(l,x-1,y-1,i%2?["##.","###",".#."]:[".##","###",".#."],{"#":1}),GREEN,{tidy:!1})});for(const[x,y]of[[26,
36],[30,25],[46,46]])rect(d,x,y,2,2,"#ff9dbd")}},wreath:{over:({d,f})=>{for(let i=0;i<12;i++){const a=i*TAU/12;part(d,l=>ell(l,36+6.5*Math.cos(a)-.5,25+2.6*Math.sin(a)+1,2,2),GREEN,
{ink:null,tidy:!1})}const s=layer();for(let i=0;i<30;i++){const a=i*TAU/30;ell(s,35.5+6.8*Math.cos(a),25.6+2.8*Math.sin(a),2,1.8)}for(let i=W;i<d.length-W;i++)!s[i]&&(s[i-1]||s[i+1]||
s[i-W]||s[i+W])&&(d[i]=INK);for(const[x,y,k]of[[30,25,0],[34,23,1],[40,24,2],[42,26,0],[33,28,2]])rect(d,x,y,2,2,(f/12+k|0)%3?"#e0303e":"#ffd84d");part(d,l=>{rect(l,32,28,3,3),rect(
l,37,28,3,3),rect(l,35,28,2,2)},REDS,{tidy:!1})}}});const roofed=(l,pts,c,o)=>part(l,m=>poly(m,pts),c,{tidy:!1,...o});Object.assign(SUITS,{caped:{f:["#a01522","#e02c36","#ff7a72"],
s:["#5e0c18","#971724","#bd2a34"],g:["#24408c","#3f6ad8","#8fb0ff"],dark:"#2a0b12",wall:"#5a1822",sleeve:["#24408c","#3f6ad8","#8fb0ff"],legs:["#5e0c18","#971724","#bd2a34"],back:({
d,f,P})=>{const w=Math.sin(f/5),v=clamp(P.vx||0,-3,3)*2;part(d,l=>blob(l,[[43,21],[52,24],[60-v,32+w],[66-v,45+2*w],[63-v,52-w],[57-v,50+w],[50,52]]),["#c9890f","#ffc62e","#ffe98f"],
{tidy:!1})},over:({d})=>{part(d,l=>{rect(l,26,18,22,5),rect(l,29,15,17,3),rect(l,33,13,9,2)},["#a01522","#e02c36","#ff7a72"],{tidy:!1}),rect(d,28,19,18,3,WHITE);for(const x of[29,31,
34,36,39,41,43])rect(d,x,20,1,1,"#a01522");part(d,l=>poly(l,[[31,47],[41,47],[42,49],[36,54.4],[30,49]]),["#c9890f","#ffd23f","#fff0a0"],{tidy:!1}),art(d,34,48,["###","#..","###","\
#..","#.."].slice(0,4),{"#":"#c21f2b"})},him:(t,x,y)=>{rect(t,x,y+3,11,5,"#1c2f6e")}},arcade:{f:["#3b2a8c","#6a4ae0","#a58bff"],s:["#1d1550","#33238a","#4a35b8"],g:["#1f7a5a","#46d\
18a","#a8ffd0"],dark:"#0a0c1e",wall:"#1c2146",over:({d,f})=>{part(d,l=>poly(l,[[23,23],[25,13],[52,13],[53,23]]),["#a8286e","#ff4fa0","#ffa6d0"],{tidy:!1}),rect(d,27,15,22,7,"#2a12\
40");const on=f%24<14;art(d,29,16,["#.#.###.###","#.#.#.#.#.#","#.#.#.#.###","###.#.#.#..",".#..###.#.."].slice(0,0),{}),word(d,30,16,"PLAY",on?"#ffe168":"#b98a2c"),part(d,l=>rect(
l,23,46,25,4),["#1d1550","#4a35b8","#8a72f0"],{tidy:!1}),rect(d,28,44,1,3,"#c3c6d4"),part(d,l=>ell(l,28,43,1.6,1.6),REDS,{tidy:!1});for(const[x,c]of[[36,"#ffe168"],[39,"#5de08a"],[
42,"#ff5d73"]])rect(d,x,47,2,2,c);rect(d,42,51,3,1,"#ffe168")},paint:X=>X.repaint((x,y,n,s)=>s?0:x<4&&(x+y)%6<2?"#ff4fa0":x>19&&(y-x+40)%6<2?"#5bd8ff":0)},fridge:{f:["#7fb8ae","#c4\
ebe2","#f0fffb"],s:["#4a7f78","#74a9a0","#93c4bb"],g:["#c2752a","#f0a94b","#ffd793"],dark:"#dfeefa",wall:"#b4cfe4",white:"#ffffff",over:({d,f})=>{rect(d,24,25,24,1,"#4a7f78"),part(
d,l=>rect(l,44,29,2,9),GREY,{tidy:!1}),part(d,l=>rect(l,44,20,2,4),GREY,{tidy:!1});for(const[x,y,c]of[[26,30,"#ff5d73"],[27,35,"#ffd84d"],[26,41,"#5bb8ff"]])rect(d,x,y,2,2,c);if(part(
d,l=>rect(l,31,13,12,6),["#a86c30","#e6b06a","#f8d9a2"],{tidy:!1}),word(d,33,14,"EGG","#7a4a2a"),f%48<30)for(let i=0;i<3;i++)raw(d,28-(f+i*8)%24/3,47+i+(f+i*8)%24/6,"#dff3ff")},walls:(l,c)=>{
walls(l,c),part(l,m=>{rect(m,26,17,24,6),rect(m,27,16,22,1)},c.f,{n:2})},paint:X=>X.repaint((x,y,n,s)=>0)},stand:{f:["#23346e","#3a56a8","#7f9be8"],s:["#131d44","#21326c","#30488e"],
g:["#8a8c9c","#dcdfea","#ffffff"],dark:"#160f2c",wall:"#33265a",back:({d})=>{for(const[x,y,c,a]of[[28,10,REDS,-.1],[36,6,GOLD,0],[44,9,GREEN,.12]])inFrame(x,y,a,0,0,()=>{rect(d,0,6,
1,12,"#b98154"),part(d,l=>rect(l,-2,0,5,8),c,{tidy:!1}),part(d,l=>poly(l,[[-3,0],[4,0],[.5,-5]]),c===GOLD?REDS:GOLD,{tidy:!1})})},over:({d,f})=>{const R=[["#b3202e","#e8404c","#ff8\
a86"],["#c9cbe6","#ffffff","#ffffff"]],flap=i=>[18.4+i*5.2,23.6+i*5.2];rect(d,24,27,24,2,"#23346e");for(let i=0;i<7;i++){const[a,b]=flap(i);part(d,l=>ell(l,(a+b)/2-.5,25.4,2.7,3),R[i%
2],{tidy:!1})}part(d,l=>poly(l,[[24,15],[49,15],[54.8,25.4],[18.4,25.4]]),R[0],{tidy:!1});for(let y=15;y<26;y++)for(let x=18;x<56;x++){const i=(y+OY)*W+x+OX,k=(y-15)/10.4,u=(x-lerp2(
24,18.4,k))/(lerp2(49,54.8,k)-lerp2(24,18.4,k))*7;d[i]&&d[i]!==INK&&u>=0&&u<7&&Math.floor(u)%2&&(d[i]=y>23?"#c9cbe6":"#ffffff")}for(const[x,y,t]of[[26,34,0],[45,38,9],[27,49,18],[44,
49,27]])star(d,x,y,(f+t)%36<8?2:1,"#ffe168")}},lovelock:{f:["#b9781c","#f0b93a","#ffe79a"],s:["#7a4710","#b8741c","#d99832"],g:["#a8305a","#f06a94","#ffb3c8"],dark:"#38180f",wall:"\
#6b3a1c",hatch:1,back:({d,P})=>part(d,l=>{const[up,c]=bow(P);for(let y=-11;y<15;y++)for(let x=5;x<53;x++){const u=Math.abs(c)<.25?Math.abs(x-28)<3?x-38:99:28.5+(x-28.5)/c-38,v=Math.
min(0,y+up-8),r=Math.hypot(u,v),t=(r-9.6)/2.6;if(Math.abs(t)>1||u>0&&y+up>15)continue;const n=-(u*c*.8+v*.6)/r*t;rect(l,x,y,1,1,n>.5?"#eef1fa":n>.05?"#b9bed2":n>-.5?"#8a8c9c":"#5a5\
b67")}},GREY,{tidy:!1}),walls:(l,c)=>{part(l,m=>poly(m,[[26,17],[29,13],[49,13],[53,16],[53,48],[48,52],[27,52]]),c.s,{n:2,tidy:!1}),part(l,m=>{rect(m,24,19,24,30),rect(m,25,17,22,
34),rect(m,27,16,18,36)},c.f,{n:2,tidy:!1})},over:({d})=>{for(const x of[28,48])part(d,l=>rect(l,x-3,13,7,2),["#8a5312","#e0a52e","#ffe79a"],{tidy:!1});for(const[x,y]of[[26,18],[45,
18],[26,48],[45,48]])rect(d,x,y,2,2,"#9c6214"),rect(d,x,y,1,1,"#fff6d0");word(d,28,20,MIRROR?"B":"A","#7a4710"),word(d,41,20,MIRROR?"A":"B","#7a4710"),art(d,32,19,[".rr.rr.","rwrrr\
rr","rrrrrrr",".rrrrq.","..rrq..","...q..."],{r:"#e8305a",w:"#ffc4d2",q:"#a81b40"}),inked(d,32,46,["wwwwwww","wgkkkgd","wgkkkgd","wggkggd","wgkkkgd",".wgggd.","..ddd.."],{w:"#eef1f\
a",g:"#a9aec4",d:"#6d7086",k:INK})},last:({d,P})=>{const v=Math.round(clamp(P.vx||0,-1,1)),C=["#a8264c","#e8456c","#ff9db4"],[up,c]=bow(P),X=Math.round(20.5*(c-1)),tie=fn=>part(d,l=>inFrame(
X,-Math.round(up),0,0,0,()=>fn(l)),C,{tidy:!1});tie(l=>poly(l,[[48,12],[51,12],[53-v,24],[51-v,22],[49-v,24]]));for(const m of[-1,1])tie(l=>poly(l,[[49,11],[49+5*m,7],[49+6*m,8],[49+
6*m,13],[49+5*m,14.4]]));tie(l=>rect(l,48,10,3,3))}},birdhouse:{f:["#4f8a4a","#8fc46a","#cdeea0"],s:["#2f5a34","#4a7f45","#5f9c55"],g:["#c98a1b","#ffd045","#fff0ae"],dark:"#1c1a14",
wall:"#3a3426",paint:X=>X.repaint((x,y,n,s)=>y%7===6?s?"#2f5a34":"#6fa554":0),over:({d,f})=>{roofed(d,[[37,5],[58,20],[55,25],[37,12],[19,25],[16,20]],["#8c3f2a","#c96a45","#f0a07a"],
{n:2}),roofed(d,[[37,12],[52,23],[22,23]],["#4f8a4a","#8fc46a","#cdeea0"]),ell(d,36.5,18.6,2.4,2.4,INK),part(d,l=>rect(l,34,47,4,3),WOOD,{tidy:!1})},air:({d,f},k=0)=>{const u=k>.02?
Math.round(1.5*Math.sin(f*.7)):f%40<6?1:0,up=k>.02&&f%6<3;inked(d,Math.round(47-36*k),Math.round(6-u-13*arc(k)),up?["..bbb..",".bkbww.","oobbww.",".bbbbbb",".bbbbb.","..bbb.."]:[".\
.bbb..",".bkbbb.","oobbbb.",".bwwbbb",".bwwbb.","..bbb..",...k>.02?[]:["..o.o.."]],{b:"#5bb8ff",w:"#fff6e0",o:"#ffb020",k:INK})},him:(t,x,y)=>{rect(t,x+5,y-2,1,2,"#ffd045")},him2:(t,x,y)=>{
rect(t,x+3,y+9,5,3,INK),rect(t,x+4,y+9,3,2,"#ff8b3d")}},rabbit:{f:["#c3bcd4","#f7f4fc","#ffffff"],s:["#9d95b4","#cfc8de","#e4deee"],g:["#c2587e","#ff9dbd","#ffd0e0"],dark:"#4a2238",
wall:"#6e3550",legs:["#c3bcd4","#f7f4fc","#ffffff"],back:({d})=>{part(d,l=>ell(l,54,45,5,5),["#c3bcd4","#ffffff","#ffffff"])},over:({d,f})=>{const t=f%60<6?2:0;for(const[x,a]of[[30,
-.12],[43,.16+t*.1]])inFrame(x,21,a,0,0,()=>{part(d,l=>ell(l,0,-9,4,11),["#c3bcd4","#f7f4fc","#ffffff"],{n:1}),ell(d,0,-8,1.8,8,"#ffb3cc")});part(d,l=>{rect(l,25,20,24,2)},["#c3bcd\
4","#f7f4fc","#ffffff"],{ink:null,tidy:!1});for(const s of[-1,1])for(const j of[0,3])line(d,36+s*8-(s<0?0:1),40+j,36+s*14,39+j*1.4,"#9d95b4");part(d,l=>{rect(l,33,47,3,4),rect(l,36,
47,3,4)},["#c9cbe6",WHITE,WHITE],{tidy:!1})}},beachhut:{f:["#b7c6d6","#ffffff","#ffffff"],s:["#2f6f9c","#4a94c4","#66acd6"],g:["#c2562f","#f08a4b","#ffc08a"],dark:"#173048",wall:"#\
2c5474",paint:X=>X.repaint((x,y,n,s)=>s?0:x%8<4?["#2f7fb8","#5bb4ea","#8fd4ff"][n]:0),over:({d,f})=>{roofed(d,[[36,8],[52,21],[20,21]],["#2f7fb8","#5bb4ea","#8fd4ff"]);for(let i=0;i<
4;i++)rect(d,28+i*5,21-Math.round(12-Math.abs(28+i*5+1-36)*.85),2,Math.max(1,Math.round(12-Math.abs(28+i*5+1-36)*.85)),WHITE);part(d,l=>{line(l,35,6,17,21,1,4),line(l,35,6,54,21,1,
4)},["#c9402f","#ff6b5a","#ffb0a0"],{tidy:!1});for(let i=0;i<5;i++)roofed(d,[[24+i*5,24],[28+i*5,24],[26+i*5,27.6]],[["#ffd84d"],["#5de08a"],["#ff6b8a"],["#ffd84d"],["#5de08a"]][i]);
part(d,l=>ell(l,53,38,5,5),["#c9402f","#ff6b5a","#ffb0a0"]),ell(d,53,38,2,2,"#4a94c4");for(const[a,b]of[[-4,0],[3,0],[0,-4],[0,3]])rect(d,53+a,38+b,2,2,WHITE)}},treehouse:{f:["#7a4\
a2a","#b57a48","#dca873"],s:["#46291a","#6b4329","#865738"],g:["#a8531c","#e8863a","#ffbe80"],dark:"#1c110d",wall:"#422a1e",paint:X=>X.repaint((x,y,n,s)=>y%6===5?"#7a4a2a":!s&&y%6===
2&&(x+y*5)%23<5?"#99643a":0),over:({d,f})=>{part(d,l=>{for(const[x,y,r]of[[24,17,8],[34,10,10],[46,11,9],[54,19,7],[38,18,10],[28,21,5],[47,21,5]])ell(l,x,y,r,r*.85)},["#b8441f","#\
ee7a2a","#ffb45a"],{n:3});for(const[x,y,c]of[[25,14,"#ffd04d"],[34,6,"#ffd04d"],[42,14,"#d9482b"],[50,11,"#ffd04d"],[30,20,"#d9482b"],[54,20,"#ffd04d"],[38,20,"#ffd04d"]])rect(d,x,
y,3,2,c);for(const x of[25,28])rect(d,x,47,1,9,"#e8c08a");for(const y of[48,50,52,54])rect(d,25,y,4,1,"#e8c08a")},air:({d,f},open)=>{for(let i=0;i<3;i++){const k=(f+i*16)%48,x=22+i*
15+3*Math.sin(k/6);k<40&&(!open||f-k<OPENS||f-k>SHUT)&&rect(d,x,24+k*.75,2,2,["#ff9a3d","#ffd04d","#d9482b"][i])}}},haunted:{f:["#4a3a6e","#75619e","#a592cc"],s:["#261c40","#3e2f62",
"#54417e"],g:["#a8b4dc","#f0f4ff","#ffffff"],dark:"#3a2a10",wall:"#8a6a1c",paint:X=>X.repaint((x,y,n,s)=>y%6===5||(x+(y/6|0)*4)%9===0?s?"#261c40":"#5a4884":0),over:({d,f})=>{roofed(
d,[[41,-4],[46,9],[55,22],[18,22],[31,11]],["#2a1c4a","#4b3480","#7a5fc0"],{n:2}),part(d,l=>rect(l,25,8,6,9),["#48425a","#6b6478","#9a93ac"],{tidy:!1});const w=f%48<40;part(d,l=>ell(
l,38,14,3.4,3.6),["#8a6a1c",w?"#ffd45e":"#6b5320",w?"#fff0a8":"#6b5320"],{tidy:!1}),rect(d,38,11,1,7,INK),rect(d,35,14,7,1,INK),line(d,47,40,45,43,"#4a3a6e"),line(d,45,43,47,47,"#4\
a3a6e")},air:({d,f})=>{for(const[o,r]of[[0,1],[30,-1]]){const a=f/48*TAU*r+o,x=37+22*Math.cos(a),y=4+5*Math.sin(a),k=f%8<4;art(d,x-4,y,k?["#.....#","##.#.##",".#####.","...#..."]:[
"..#.#..",".#####.","#######","#..#..#"],{"#":"#2a1c4a"})}}},igloo:{f:["#9cc4e4","#e4f4ff","#ffffff"],s:["#6a9ac8","#a4cbea","#c0def4"],g:["#34549c","#5b86dc","#a4c2ff"],dark:"#162\
64a",wall:"#2b4478",legs:["#6a9ac8","#a4cbea","#c0def4"],walls:(l,c)=>{const s=part(l,m=>{ell(m,39,40,23,23)},c.f,{n:3});for(let i=0;i<l.length;i++)(i/W|0)-OY>51&&(l[i]=null);for(let x=0;x<
W;x++){const i=(52+OY)*W+x;l[i-W]&&(l[i]=INK)}for(let j=0;j<6;j++){const y=23+j*5;for(let x=14;x<64;x++){const i=(y+OY)*W+x+OX;l[i]&&l[i]!==INK&&(l[i]="#b4d6ef");for(let k=1;k<5;k++)
if((x+j%2*5)%10===0){const q=i+k*W;l[q]&&l[q]!==INK&&(l[q]="#b4d6ef")}}}part(l,m=>{rect(m,25,27,22,25),rect(m,27,25,18,2),rect(m,29,24,14,1)},c.f,{n:2})},over:({d})=>{part(d,l=>{rect(
l,45,8,1,11)},WOOD,{tidy:!1}),part(d,l=>poly(l,[[46,8],[56,11],[46,14]]),REDS,{tidy:!1});for(const[x,y]of[[26,35],[45,41],[26,47]])rect(d,x,y,2,1,"#b4d6ef")}},gingerbread:{f:["#8a4\
a1f","#c9793a","#eba868"],s:["#56290f","#864a20","#a25f2c"],g:["#a81b2c","#e0404c","#ff8a86"],dark:"#2c130a",wall:"#5a2c14",back:({d})=>part(d,l=>rect(l,46,6,7,12),["#8a4a1f","#c97\
93a","#eba868"],{tidy:!1}),paint:X=>X.repaint((x,y,n,s)=>!s&&y>27?"#ffffff":0),over:({d,f})=>{part(d,l=>rect(l,45,4,9,3),FUR,{tidy:!1}),roofed(d,[[36,5],[57,23],[16,23]],["#c9cbe6",
"#ffffff","#ffffff"],{n:2}),part(d,l=>{for(const[x,h]of[[18,3],[23,5],[28,2],[33,4],[38,2],[43,5],[48,3],[53,2]])rect(l,x,22,4,h)},["#ffffff","#ffffff","#ffffff"],{ink:null,tidy:!1}),
[[36,9,"#e0303e"],[31,14,"#5de08a"],[41,14,"#ffd84d"],[26,19,"#ff9dbd"],[36,19,"#5bb8ff"],[46,19,"#e0303e"]].forEach(([x,y,c])=>{ell(d,x,y,1.9,1.9,mix(c,INK,.25)),ell(d,x,y,1.4,1.4,
c),put(d,x-1,y-1,WHITE)});for(const m of[26,44])for(let j=0;j<17;j++)rect(d,m,29+j,2,1,(j+(m>30?2:0))%4<2?"#e0303e":WHITE);for(const[x,c]of[[28,"#5de08a"],[36,"#e0303e"],[43,"#ffd8\
4d"]])ell(d,x,49,1.6,1.6,c)},air:({d,f},open)=>{!open||f<SHUT?smoke(d,f,49,3,-1e9,open?OPENS:1e9,["#efe9ff","#b9b2cf"]):smoke(d,f,49,3,SHUT,1e9,["#efe9ff","#b9b2cf"])}},postie:{hat:"\
postcap",f:["#22306e","#33479c","#6b82d6"],s:["#141d48","#22306e","#2d3f88"],g:["#c98a1b","#ffd45e","#fff0a0"],dark:"#0e1430",wall:"#222d58",sleeve:["#22306e","#33479c","#6b82d6"],
paint:X=>X.repaint((x,y,n,s)=>y>26&&y<29?n?POST.r:POST.q:0),last:X=>{const{d,P}=X,t=-(P.vx||0)*.4,x=50,y=40;for(let i=0;i<=22;i++)rect(d,Math.round(lerp2(27,47,i/22)),Math.round(lerp2(
24,40,i/22))-0,0,0,POST.q);part(d,l=>poly(l,[[x-4,y-3],[x+4,y-5],[x+5,y+2],[x-3,y+3]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,[[x-6,y],[x+7,y],[x+7+t,y+9],[x-6+t,y+9]]),
[POST.q,POST.r,"#ff8a86"],{tidy:!1});const a=Math.round(x+t*.5),b=y+2;["...y...","..wyy..","wwyyyyy",".yyyyy.",".yy.yy."].forEach((r,j)=>[...r].forEach((c,i)=>c!=="."&&rect(d,a-3+i,
b+j,1,1,POST[c])))}}});const OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o?.outfit||"plain").split("+"),hatOf=o=>wears(o).find(k=>HATS[k])||SUITS[wears(o)[0]]?.
hat,turned=()=>Math.abs(M[1])>.02||M[0]<0;function box(l,x,y,w,h,c=1){turned()?poly(l,[[x-.5,y-.5],[x+w-.5,y-.5],[x+w-.5,y+h-.5],[x-.5,y+h-.5]],c):rect(l,x,y,w,h,c)}const dip=P=>clamp(
P.by+Math.max(-.05,P.sq)*26,-2.5,5),tilt=P=>{const a=-P.lean*.5;return Math.abs(a)<2.2?0:a*DEG},EDGE=[[UX(HX),51],[UX(HX+HW+4),51]];function B(P,x,y){const a=tilt(P);if(y+=dip(P),!a)
return[x,y];const[u,v0]=EDGE[a<0?0:1],v=v0+dip(P),c=Math.cos(a),s=Math.sin(a);return[u+(x-u)*c-(y-v)*s,v+(x-u)*s+(y-v)*c]}const inAll=(P,fn)=>inFrame(P.dx,P.dy,P.rot,MID[0],MID[1],
fn),spot=(P,fn)=>{let r;return still(()=>inAll(P,()=>{r=at(...fn())})),r},crown=P=>spot(P,()=>B(P,36,TOPY)),hand9=(P,i)=>{const[x,y]=B(P,...HANDS[i]);return[x+P[i?"a2x":"a1x"],y+P[i?
"a2y":"a1y"]]},soft=(v,a,b)=>ease(clamp((v-a)/(b-a))),hand1=(P,i)=>{const[x,y]=hand9(P,i),near=P.free?0:1-soft(Math.abs(x-36),10,15);if(!near)return[x,y];const v=y-B(P,36,0)[1];if(v<=
12||v>=41)return[x,y];const k=soft(v,13,27),out=60*k*(1-k),s=i?1:-1,low=v>27?Math.max(v,lerp2(12,41,k)):Math.min(v,lerp2(12,41,k));return[lerp2(x,36+s*Math.max(s*(x-36),out),near),
y+(low-v)*near]},hand0=(P,i)=>{const h=hand1(P,i),k=P.even?.[i];return k?[h[0]+k[0],h[1]+k[1]]:h},under=(d,y,above=!1)=>{for(let q=0;q<H;q++){const v=UY(q-OY);(above?v<y:v>y)&&d.fill(
null,q*W,(q+1)*W)}},palm=(P,i)=>spot(P,()=>hand0(P,i)),only=(d,s,fn)=>{const m=layer();fn(m),m.forEach((c,i)=>{c&&s[i]&&s[i]!==INK&&(d[i]=c)})},CORNERS=[[21,13.6],[54,13.6],[21,51],
[54,51],[24,56],[50,56]],settle=r=>{let m=-99;for(const[x,y]of CORNERS)m=Math.max(m,MID[1]+(x-MID[0])*Math.sin(r)+(y-MID[1])*Math.cos(r));return FLOOR+.6-m},rests=(P,i)=>Math.hypot(
P[i?"a2x":"a1x"],P[i?"a2y":"a1y"])<4,elbow=(P,i)=>{const s=B(P,...SHOULDER[i]),h=hand0(P,i),out=i?1:-1,dy=h[1]-s[1],dx=h[0]-s[0],far=out*dx,mid=(p,q,k)=>p.map((v,j)=>lerp2(v,q[j],k)),
join=(a2,b2,k)=>[mid(a2[0],b2[0],k),mid(a2[1],b2[1],k)],level=[[s[0]+dx*.3,s[1]+2*clamp(far/8)],[s[0]+dx*.7,h[1]+1]],down=[[s[0]+out*clamp(far*.6,3,9),s[1]-2],[h[0]-out,h[1]-5]],close=[
[s[0]+out*20,s[1]+5],[36+out*Math.max(21,out*(h[0]-36)+5),h[1]+6]],wide2=[[s[0]+out*12,s[1]+4],[h[0],h[1]+9]],[a,b]=join(join(level,down,soft(dy,2,10)),join(wide2,close,1-soft(far,
10,22)),soft(-dy,4,16));return[s,a,b,h]},grown=(P,i)=>{const[x,y]=B(P,...HANDS[i]),h=hand0(P,i);return clamp((Math.hypot(h[0]-x,h[1]-y)-2)/9)},arm=(d,P,i,ramp2)=>{const h=hand0(P,i),
out=clamp((Math.hypot(P[i?"a2x":"a1x"],P[i?"a2y":"a1y"])-3)/6),c=elbow(P,i).map(p=>p.map((v,j)=>lerp2(h[j],v,out))),k=grown(P,i);part(d,l=>{curve(l,c,lerp2(3,5,k),lerp2(3,5,k)),ell(
l,c[3][0],c[3][1],lerp2(2.5,3.6,k),lerp2(1.9,3.4,k))},ramp2,{n:1})},paw=(d,P,i,ramp2)=>{const[x,y]=B(P,HANDS[i][0]+P[i?"a2x":"a1x"],HANDS[i][1]+P[i?"a2y":"a1y"]);part(d,m=>box(m,x-
2,y-1,4.4,3.2),ramp2,{n:1,tidy:!1})},edge=()=>15,lookOf=o=>{const suit=SUITS[wears(o)[0]],own2=COLOURS[o?.colour]||COLOURS.paper;return{f:suit?.f||own2.f,s:suit?.s||own2.s,g:suit?.
g||own2.g,dark:suit?.dark||own2.dark,wall:suit?.wall||own2.wall}},walls=(l,c)=>{part(l,m=>poly(m,[[HX+1,HY+1],[HX+5,HY-3],[HX+HW+3,HY-3],[HX+HW+5,HY-1],[HX+HW+5,HY+HH-4],[HX+HW,HY+
HH],[HX+2,HY+HH]]),c.s,{n:2}),part(l,m=>{rect(m,HX,HY+1,HW,HH-2),rect(m,HX+1,HY,HW-2,HH)},c.f,{n:2,ink:null});for(let j=1;j<HH-1;j++)put(l,HX-1,HY+j,INK);put(l,HX,HY,INK),put(l,HX,
HY+HH-1,INK);for(let i=1;i<HW;i++)put(l,HX+i,HY+HH,INK)},inside=(X,c)=>{const{d,P,f}=X,t=layer(),lit=P.light;rect(d,OPX-1,OPY-1,OPW+2,OPH+2,INK),rect(t,OPX,OPY,OPW,OPH,lit>.02?mix(
c.dark,"#ffd45e",lit):c.dark),rect(t,OPX+OPW-2,OPY,2,OPH,lit>.02?mix(c.wall,"#c98a2c",lit):c.wall),P.room?.(t,f,X);const bare=t.slice(),him=layer();P.show?P.show(t,f,X):P.in<20&&!P.
away&&(fellow(him,X,c),him.forEach((q,i)=>{q&&(t[i]=q)}),X.him={bare,him,both:t.slice(),at:FELLOW(P)}),P.front?.(t,f,X);for(let y=OPY;y<SILL;y++)for(let x=OPX;x<OPX+OPW;x++){const i=(y+
OY)*W+x+OX;t[i]&&(d[i]=t[i])}const b=Math.round(OPH*clamp(P.blind));if(b){for(let j=0;j<b;j++)rect(d,OPX,OPY+j,OPW,1,j===b-1?"#8b8483":(b-j)%3===0?"#b9b2af":"#d8d2d0");b<OPH&&rect(
d,OPX,OPY+b,OPW,1,INK),rect(d,OPX+5,OPY+b-1,2,1,INK)}},fellow=(t,X,c)=>{const{P}=X,[x,y]=FELLOW(P),e=P.eye||"calm",G=P.tint?c.g.map(q=>mix(q,P.tint,P.gloom)):c.g;if(part(t,l=>{rect(
l,x,y+1,11,26),rect(l,x+1,y,9,1)},G,{n:1}),X.suit?.him?.(t,x,y,X),!P.noface){for(const[u,s]of[[1,-1],[6,1]])eye(t,x+u,y+3,e,P,s,X.suit?.white);const m=P.mouth;P.chew?rect(t,x+4,y+10,
3,P.chew>1?2:1,INK):m>.85?(rect(t,x+3,y+10,5,4,INK),rect(t,x+4,y+12,3,2,"#e0656f")):m>.25?rect(t,x+4,y+9+(m>.5?0:1),3,m>.5?3:2,INK):(rect(t,x+4,y+10,3,1,INK),e==="happy"||P.smile?(put(
t,x+3,y+9,INK),put(t,x+7,y+9,INK)):e==="sad"&&(put(t,x+3,y+11,INK),put(t,x+7,y+11,INK)))}X.suit?.him2?.(t,x,y,X)},place=(d,l,P,X)=>{const[ax,ay]=at(...B(P,36,51)),[bx,by]=at(...B(P,
36,41)),a=Math.atan2(ax-bx,by-ay)+Math.PI,c=Math.cos(a),s=Math.sin(a),px=Math.round(PX(ax)),py=Math.round(PY(ay)),cx=Math.round(PX(36)),cy=Math.round(PY(51));if(Math.abs((a+3*Math.
PI)%TAU-Math.PI)<.015){const dx=Math.round(px-cx),dy=Math.round(py-cy);for(let i=0;i<l.length;i++)l[i]&&rawp(d,i%W-OX+dx,(i/W|0)-OY+dy,l[i]);return}let y1=H,y2=0,x1=W,x2=0;l.forEach(
(q,i)=>{if(q){const x=i%W,y=i/W|0;x1=Math.min(x1,x),x2=Math.max(x2,x),y1=Math.min(y1,y),y2=Math.max(y2,y)}});const h=X.him,C=h&&Math.round(Math.cos(Math.round(a/(Math.PI/2))*Math.PI/
2)),S=h&&Math.round(Math.sin(Math.round(a/(Math.PI/2))*Math.PI/2)),[ex,ey]=h?[h.at[0]+5,h.at[1]+6]:[],mx=h&&Math.round(px+(ex-cx)*c-(ey-cy)*s),my=h&&Math.round(py+(ex-cx)*s+(ey-cy)*
c),free=i=>h&&h.both[i]&&l[i]===h.both[i],ofHim=(x,y)=>{const u=x-mx,v=y-my;return h.him[(ey-u*S+v*C+OY)*W+ex+u*C+v*S+OX]};for(let y=-OY;y<H-OY;y++)for(let x=-OX;x<W-OX;x++){const u=x-
px,v=y-py,p=Math.round(u*c+v*s+cx)+OX,q=Math.round(-u*s+v*c+cy)+OY;if(p<x1||p>x2||q<y1||q>y2)continue;const i=q*W+p,k=free(i)?ofHim(x,y)||h.bare[i]:l[i];k&&rawp(d,x,y,k)}},GROUND2=OY+
FLOOR+1;function figure(d,P,o={}){if(Math.abs(P.rot||0)>.3){const t2=layer(),up=30;dress(t2,{...P,dy:P.dy-up},{...o,held:void 0,onHead:void 0,behind:void 0});let i=t2.length-1;for(;i>
0&&!t2[i];)i--;const deep=Math.floor(i/W)+Math.round(up*.8)-GROUND2;deep>0&&(P.dy-=deep/.8)}const t=layer();dress(t,P,o);for(let y=GROUND2+1;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]&&(t[y*
W+x]=null,y===GROUND2+1&&t[GROUND2*W+x]&&(t[GROUND2*W+x]=INK));t.forEach((c,i)=>{c&&(d[i]=c)})}function dress(d,P,o={}){P.dx=Math.round(P.dx*.8)/.8,P.dy=Math.round(P.dy*.8)/.8;const f=o.
f||0,on=P.suit?[P.suit]:wears(o),suit=SUITS[on[0]],hat=P.nohat?null:P.suit?suit?.hat:hatOf(o),c=lookOf(P.suit?{outfit:P.suit,colour:o.colour}:o);if(!P.steady){P.in+=clamp(-(P.vy||0)*
.9,-3,4);const t=facing(P),own2=P.side+t;P.side+=clamp(-(P.vx||0)*.5,-2,2),own2>=-1&&own2<=2&&(P.side=clamp(P.side,-1-t,2-t))}const l=layer(),X={d:l,P,o,f,c,suit,on:(x,y)=>[x,y],pixels},
s=layer();X.s=s,X.repaint=fn=>{for(let y=-4;y<HH;y++)for(let x=0;x<HW+6;x++){if(x>=OPX-HX&&x<OPX-HX+OPW&&y>=OPY-HY&&y<OPY-HY+OPH)continue;const i=(HY+y+OY)*W+HX+x+OX,q=l[i];if(!q||
q===INK)continue;const a=c.f.indexOf(q),b=c.s.indexOf(q);if(a<0&&b<0)continue;const front=x<HW&&y>=0,r=fn(x,y,front?a<0?1:a:b<0?1:b,!front);r&&(l[i]=Array.isArray(r)?r[front?a:b]||
r[1]:r)}},X.only=fn=>only(l,s,fn),pixels(()=>{suit?.back?.(X);for(const k of on)WORN[k]?.back?.(X);{(suit?.walls||walls)(l,c,X),l.forEach((q,i)=>{q&&(s[i]=q)}),suit?.paint?.(X);for(const k of on)
WORN[k]?.paint?.(X);inside(X,c)}suit?.over?.(X),P.lid<1&&suit?.air?.(X),o.mark?.(X),P.mark?.(X);for(const k of on)WORN[k]?.over?.(X);hat&&putHat(X,hat),suit?.last?.(X);for(const k of on)
WORN[k]?.last?.(X)}),inAll(P,()=>{o.behind?.(d,P);const lift=P.tuck*5,L=suit?.legs||c.s;P.nolegs||[...HIPS.keys()].forEach(i=>{const[x,w]=HIPS[i],fx=P[`f${i+1}x`],fy=Math.min(0,P[`\
f${i+1}y`])-lift+Math.max(0,P[`f${i+1}y`]),hx=x+w/2,y0=51+dip(P)-4,y1=Math.max(FLOOR+1+fy,y0+5),b=hx+fx;part(d,m=>poly(m,[[hx-w/2+.6,y0],[hx+w/2-.6,y0],[b+w/2,y1-2.6],[b+w/2+.4,y1-
.5],[b-w/2-1.8,y1-.5],[b-w/2-1.6,y1-2.6]]),L,{n:1,tidy:!1})}),place(d,l,P,X),o.onHim?.(d,P,X);const hid=P.in>9&&!P.reach,G=c.g;o.onHead&&o.onHead(d,P);const paws=()=>{for(const i of[
0,1])rests(P,i)&&!hid&&!P.noarms&&P.blind<.8&&!P[i?"gone2":"gone1"]&&paw(d,P,i,G)};if(P.under||paws(),o.held&&P.under&&o.held(d,P),P.under&&paws(),!P.noarms)for(const i of[0,1])rests(
P,i)||arm(d,P,i,suit?.sleeve||G);o.held&&!P.under&&o.held(d,P)})}const putHat=(X,name)=>{const[rows,pal,cx=rows[0].length>>1,deep=2,ox=0]=HATS[name](X.f),x=PX(36)+2+ox+Math.round(X.
P.hatx),y=HY-3-Math.round(X.P.hat*12);pixels(()=>inked(X.d,Math.round(x)-cx,y-rows.length+deep,rows,pal))},inOpening=(d,P,fn)=>{const t=layer(),dy=Math.round((P.dy+dip(P))*.8),dx=Math.
round(P.dx*.8);fn(t);for(let y=OPY;y<SILL;y++)for(let x=OPX;x<OPX+OPW;x++){const i=(y+dy+OY)*W+x+dx+OX;t[i]&&(d[i]=t[i])}},MIDDLE=UX(OPX+OPW/2),SILLY=UY(SILL),pull=(a,k,P)=>{const[
tx,ty]=a.at,down=bump(k,0,.2,.3,.48),t=go(k,.5,.88),x=lerp2(MIDDLE,tx,t),y=lerp2(SILLY,ty,t*t)-7*arc(t)*(1-t)+16*(1-go(k,.32,.5)),w=bump(k,.36,.5,.9,1);return P.in=Math.max(P.in,18*
down),P.reach=k>.34,P.a1x=lerp2(P.a1x,x+4-HANDS[0][0],w),P.a1y=lerp2(P.a1y,Math.min(SILLY+3,y)-5*t-HANDS[0][1],w),P.eye=k<.5?"calm":"open",P.lx=k>.5&&k<.95?-1:0,P.ly=t>.3&&k<.95?1:
0,{x,y,size:k<.3?0:lerp2(.72,1,clamp(t*1.6)),within:t<.1,k:go(k,.9,1),under:!1}},inHandAt=(a,g,o)=>{const P={...REST,...a.pose(g,o)},l=layer();P.o=o,still(()=>a.flies?a.fx(l,g,P,o):
inAll(P,()=>a.held(l,g,P,o)));let x0=W,x1=0,y1=0;return l.forEach((c,i)=>{c&&(x0=Math.min(x0,i%W),x1=Math.max(x1,i%W),y1=Math.max(y1,i/W|0))}),{l,x:(x0+x1)/2,y:y1,under:P.under,hands:[
0,1].map(i=>!rests(P,i)&&palm(P,i))}},fetch=(a,k,g,P,o)=>{const h=inHandAt(a,g,o),t=go(k,.5,1),down=bump(k,0,.2,.3,.48),w=go(k,.34,.46),sx=OX+OPX+OPW/2-.5+P.dx*.8,sy=OY+SILL-1+(P.dy+
dip(P))*.8,dx=Math.round(lerp2(sx-h.x,0,t)),dy=Math.round(lerp2(sy-h.y,0,t)-Math.min(3,Math.hypot(h.x-sx,h.y-sy)/5)*arc(t)+22*(1-go(k,.32,.5)));P.in=Math.max(P.in,18*down),P.reach=
k>.34,P.under=h.under;for(const n of["a1x","a1y","a2x","a2y"])P[n]=0;return h.hands.forEach((q,i)=>{if(!q)return;const x=q[0]+dx/.8,y=Math.min(lerp2(HANDS[i][1]+P.dy,q[1],soft(t,0,
.7))+dy/.8*soft(t,0,.7),SILLY+4+9*t),[u,v]=B(P,...HANDS[i]);P[i?"a2x":"a1x"]=(x-P.dx-u)*w,P[i?"a2y":"a1y"]=(y-P.dy-v)*w}),down>.1&&(P.eye="calm"),k>.3&&k<.95&&(P.lx=0,P.ly=1),{x:UX(
h.x+dx-OX),y:UY(h.y+dy-OY),l:h.l,dx,dy,size:k<.3?0:1,within:t<.06,beak:!0}},moved=(d,{l,dx,dy})=>{for(let y=Math.max(0,dy);y<Math.min(H,H+dy);y++)for(let x=Math.max(0,dx);x<Math.min(
W,W+dx);x++){const c=l[(y-dy)*W+x-dx];c&&(d[y*W+x]=c)}},A={},add=(id,group,name,def)=>{A[id]={group,name,len:LOOP,...def}},EGG="Easter eggs",mul=(a,k)=>Object.fromEntries(Object.entries(
a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),H1=(x,y)=>({a1x:x-HANDS[0][0],a1y:y-HANDS[0][1]}),H2=(x,y)=>({a2x:x-HANDS[1][0],a2y:y-HANDS[1][1]}),UP1=H1(5,23),UP2=H2(69,23),
UP={...UP1,...UP2},breathe=f=>({sq:wave(f,1)>.3?.036:0}),onHat=o=>{const h=hatOf(o);if(h){const[rows,,,sink2=2]=HATS[h](0);return rows.length-sink2}return{robot:12,toast:4,clock:11,
flowerbox:14,eggs:9,castle:26,crate:12,telly:15,chimney:21,thunder:6,afro:4,lantern:10,rainbow:8,scoop:12,bush:3}[wears(o)[0]]||0},PHASE=[0,.5],steps=(f,v,n,lift,phase=PHASE)=>{const P={};
return phase.forEach((p,i)=>{const k=((f/n+p)%1+1)%1;P[`f${i+1}x`]=k<.5?v*n*(k-.25):v*n*(.75-k),P[`f${i+1}y`]=k<.5?0:-lift*arc((k-.5)*2)}),P},feet=(x,y)=>Object.fromEntries(PHASE.flatMap(
(_,i)=>[[`f${i+1}x`,x],[`f${i+1}y`,y]])),over=(k,hop=8)=>{const r=Math.PI*k;return{rot:r,dy:k?settle(r)*Math.min(1,k*4)-(k<1?hop*arc(k):0):0,off:ease(clamp((k-.3)/.6))}},notes=(e,f,x,y,n=3,dir=-1)=>{
for(let i=0;i<n;i++){const k=(f+i*48/n)%48,u=x+dir*k*.45+Math.sin(k/5)*2,v=y-k*.5;k<40&&grow(e,Math.min(1,(k+1)/5,(40-k)/5),u+2,v+5,d=>art(d,u,v,i%2?[".##",".#.",".#.","##.","##."]:
[".####",".#..#",".#..#","##.##","##.##"],{"#":["#ffd166","#a9e0ff","#ff9db0"][i%3]}))}},bang=(d,k,x,y,r=9)=>{if(k>=0&&k<5)for(let i=0;i<8;i++){const a=i*TAU/8+.3,z=r*(.7+k*.14);for(let q=0;q<
2;q++)raw(d,x+Math.cos(a)*(z+q),y+Math.sin(a)*(z+q),WHITE)}};Object.assign(LETTERS,{T:["###",".#.",".#.",".#.",".#."],U:["#.#","#.#","#.#","#.#","###"],S:["###","#..","###","..#","\
###"],P:["###","#.#","###","#..","#.."],C:["###","#..","#..","#..","###"],L:["#..","#..","#..","#..","###"],M:["#...#","##.##","#.#.#","#...#","#...#"],R:["##.","#.#","##.","#.#","\
#.#"],W:["#...#","#...#","#.#.#","##.##","#...#"],D:["##.","#.#","#.#","#.#","##."],V:["#.#","#.#","#.#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],J:["..#","..#","..#","#.#","\
###"],":":[".","#",".","#","."],"-":["...","...","###","...","..."],"%":["#.#","..#",".#.","#..","#.#"],0:["###","#.#","#.#","#.#","###"],1:[".#","##",".#",".#",".#"],2:["##.","..#",
".#.","#..","###"],3:["###","..#",".##","..#","###"],4:["#.#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],6:["###","#..","###","#.#","###"],7:["###","..#",".#.",".#.",
".#."],8:["###","#.#","###","#.#","###"],9:["###","#.#","###","..#","###"],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."],"/":["..#","..#",".#.","#..","#.."]});const TINTS={
r:"#ff5d73",o:"#ff9d4d",y:"#ffd84d",g:"#5de08a",b:"#5bb8ff",w:"#ffffff",p:"#b496f5",k:"#0b0f20",n:"#b98154",m:"#ff9dbd",d:"#6d7596"},text=(t,dx=0,dy=0,c)=>(l,q,G)=>{const at0=q(dx,
dy);if(SC!==1)return whole(...at0,()=>text(t,dx,dy,c)(l,q,G));const w=[...t].reduce((a,k)=>a+LETTERS[k][0].length+1,-1),[u,v]=q(dx,dy),rows=Array.from({length:5},(_,j)=>[...t].map(
k=>LETTERS[k][j]).join("."));art(l,Math.round(u-w/2),Math.round(v-2.5),rows,{"#":c||G[0]},MIRROR)};add("idle","Waiting","Stands there",{pose:f=>({track:1,...breathe(f)})}),add("swa\
y","Waiting","Shifts his weight",{len:96,pose:f=>{const s=flip(f,24,8);return{lean:2.4*s,sq:.03*arc(clamp((s+1)/2)),face:REST.face-.3*s,a1x:-1*s,a2x:-1*s,eye:f%48===20||f%48===21?"\
shut":"calm"}}}),add("stare","Waiting","Looks at you",{len:96,pose:f=>{const k=bump(f,6,16,80,92);return{...breathe(f),face:REST.face*(1-k),eye:f>28&&f<31||f>60&&f<63?"shut":k>.5?"\
open":"calm",lean:5*bump(f,40,48,70,78),sq:-.05*bump(f,40,48,70,78)}}}),add("quiet","Looking after him","Sits down",{len:96,pose:f=>({by:5.5,sq:wave(f/2,1)>.2?.03:0,...H1(12,48),...H2(
60,48),eye:f>40&&f<74||f%96===10?"half":"calm"})});const spin=(d,x,y,w=1)=>{const n=Math.max(1,Math.round(4*Math.abs(w)));for(let j=0;j<9;j++)for(let i=-n;i<=n;i++){const k=COIN[j][n===
4?i+4:Math.abs(i)===n?i<0?COIN[j].search(/k/):COIN[j].lastIndexOf("k"):Math.round(i/n*4)+4];COINS[k]&&raw(d,Math.round(x)+i,Math.round(y)-4+j,COINS[k])}},dots=(d,f,x=-13,y=-6,k=1)=>bubble(
d,x,y,17,9,(x2,y2,d2)=>{for(let i=0;i<3;i++)rect(d2,x2+3+i*4,y2+4-((f-i*4+48)%24<6?2:0),2,2,"#5b55a0")},k);add("pace","Thinking","Walks up and down",{len:120,pose:f=>{const g=(f+24)%
60,back=(f+24)%120>=60?-1:1,v=.5,w=Math.min(g,48),t=go(g,48,60),on=clamp(Math.min(w,48-w)/3),q=steps(w+3,v,12,2.6),P={};for(const k in q)P[k]=q[k]*on*(k.endsWith("x")?back:1);return g>
48&&HIPS.forEach((_,i)=>{P[`f${i+1}y`]=-2.2*arc(clamp((g-48-i%2*5)/6))}),{...P,dx:back*(12-v*w),face:back*lerp2(1,-1,t)*.65,lx:g>48?0:-back,ly:1,lean:back*2.4*on,dy:on&&g%6>1&&g%6<
5?-1.25:0,a1x:-1.6*wave(g,4)*on,a2x:1.6*wave(g,4)*on,eye:g>50&&g<57?"shut":"half"}}});const tap=(f,n)=>{const g=(f%n+n)%n;return g<2?1:g<3?.5:0};add("ask","Needs you","Has a questi\
on",{pose:f=>({...breathe(f),lean:4*flip(f,24,8),...H1(8,22),eye:"open",ly:0}),fx:(d,f)=>bubble(d,-14,-8,11,11,(x,y,d2)=>word(d2,x+4,y+3,"?","#5b55a0"),1)}),add("knock","Needs you",
"Knocks on the glass",{len:56,pose:(f,o={})=>{const k=Math.max(...[8,14,20].map(s=>bump(f,s-3,s,s+1,s+3))),u=bump(f,0,5,24,32),w=bump(f,28,34,46,52);return o.side?{face:.6,lx:-1,zoom:1,
...mul(H1(1-5*k,33),u),z1:0,w1:void 0,sq:.02*k,lean:2*u,eye:"half"}:{face:0,zoom:1,...mul(H1(23,15),u),z1:u>.3?1:0,w1:void 0,a1y:-29*u-3*(1-k)*u,sq:.03*k,lean:3*w,eye:w>.4?"wide":"\
open",lx:w>.4?flip(f,6,2):0}},fx:(d,f,P,o={})=>{if(!o.side)for(const s of[8,14,20])bang(d,f-s,23,12,8)}}),add("dizzy","Something failed","Sees stars",{pose:f=>({lean:6*wave(f,1),dx:2*
wave(f,1),sq:.05+.03*wave(f,2),...steps(f,.3,24,1),a1y:2,a2y:2,mouth:.3,eye:"x"}),fx:(d,f,P,o)=>{const[x,y]=crown(P);stars3(d,f,x,y-4-onHat(o),12)}}),add("faint","Something failed",
"Tips over",{len:72,once:1,pose:f=>{const k=go(f,6,18)-go(f,56,70);return{...over(k),...feet(0,-3*bump(f,26,28,29,32)+3*bump(f,33,35,36,40)),a1x:-4*k,a2x:4*k,eye:f<7?"wide":f<58?"x":
"calm"}},fx:(d,f)=>{dust(d,f-18,36,18)}}),add("wake","Waking up","Wakes up all at once",{once:1,pose:f=>{const k=1-go(f,2,6),j=f>3&&f<17?arc((f-3)/14):0;return{by:6*k,sq:.1*k+.12*bump(
f,16,18,20,26)-.08*j,dy:-12*j,...mul(UP,j),eye:f<3?"shut":f<34?"wide":"calm",lx:f>18&&f<40?flip(f,5,2):0,scr:lerp2(1,.35,k)}},fx:(d,f)=>dust(d,f-17,36,16)}),add("stretch","Waking u\
p","Has a long stretch",{len:72,once:1,pose:f=>{const k=1-go(f,4,18),a=bump(f,16,28,44,52),b=bump(f,50,55,58,66);return{by:6*k,sq:.1*k-.2*a+.14*b,...mul({a1x:UP1.a1x+4,a1y:UP1.a1y-
4,a2x:UP2.a2x-4,a2y:UP2.a2y-4},a),lean:5*wave(f,2)*a,eye:f<14||a>.3?"shut":b>.2?"half":"calm",scr:lerp2(1,.35,k)}}}),add("hearts","You click","Likes you a lot",{len:56,once:1,pose:f=>{
const k=bump(f,2,9,40,52),s=Math.sin(f/1.8);return{face:REST.face*(1-k),lean:4*k*Math.sin(f/3.6),sq:.04*k*s,...mul({...H1(27,46),...H2(47,46)},k),z1:k>.4?1:0,z2:k>.4?1:0,w1:void 0,
w2:void 0,eye:k>.5?"happy":"calm"}},fx:(d,f)=>hearts(d,f,36,6)}),add("nuzzle","You click","Leans in",{len:52,once:1,pose:f=>{const k=bump(f,2,10,36,48);return{dx:(-4+1.5*Math.sin(f/
2.5))*k,lean:10*k+2*Math.sin(f/2.5)*k,sq:.05*k,eye:k>.4?"happy":"calm"}},fx:(d,f)=>hearts(d,f,10,8,2,14)}),add("ruffle","You keep clicking","Is ticklish",{len:56,once:1,pose:f=>{const k=bump(
f,0,4,42,52),s=Math.sin(f*.95)*k;return{lean:5*s,sq:.07*Math.sin(f*1.9)*k,dx:s,...mul({...H1(20,46),...H2(52,46)},k),a1y:2*s,a2y:-2*s,z1:k>.4?1:0,z2:k>.4?1:0,...steps(f,.4*k,8,2*k),
mouth:.55*k,eye:k>.3?"happy":"calm"}}}),add("drag","You pick it up","Dangles",{pose:f=>({dy:-9,rot:5*DEG*wave(f,2),sq:-.05,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,1.6+1.6*
Math.sin(TAU*(f/12+p))])),...mul(UP,.35),a1y:-7+4*wave(f,4),a2y:-7-4*wave(f,4),eye:"wide",lx:flip(f,12),noshadow:1})}),add("shaken","You pick it up","Gets shaken",{len:24,pose:f=>{
const t=f*TAU/8,a=Math.sin(t),b=Math.sin(t-1.1);return{dy:-9-1.5*Math.cos(t*2),dx:3*a,rot:11*DEG*a,lean:14*b,sq:.08*Math.sin(t*2),...Object.fromEntries(PHASE.map((_,i)=>[`f${i+1}x`,
-4*b])),...feet(-4*b,2),...mul(UP,.6),a1x:-6-6*b,a2x:6-6*b,gloom:.25,mouth:.9,eye:"wide",lx:b>0?1:-1,ly:Math.cos(t)>0?1:-1,noshadow:1}},fx:((d,f)=>{for(let i=0;i<8;i++){const k=(f+
i*3)%24/24;k<.8&&drop(d,22+i*13%30,44+16*k,i%3?"#8fd6ff":WHITE)}})}),add("woozy","You pick it up","Still turning after a good shake",{len:38,once:1,pose:f=>{const k=1-go(f,24,37),w=Math.
sin(f*TAU/15)*k;return{lean:9*w,dx:2*w,sq:.08*k+.04*Math.sin(f*TAU/7.5)*k,a1x:-3*k,a2x:3*k,...mul(steps(f,.5,15,1),k),mouth:.3*k,eye:f<25?"x":f<31?"shut":"calm"}},fx:(d,f,P,o)=>{const[
x,y]=crown(P);f<27&&stars3(d,f,x,y-5-onHat(o),11)}}),add("fall","You pick it up","Falls",{pose:f=>({dy:-9,rot:4*DEG*wave(f,4),sq:-.08,...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(
f,8),...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,-1+2*Math.sin(TAU*(f/8+p))])),mouth:.8,eye:"wide",noshadow:1})}),add("land","You pick it up","Lands softly, mostly",{len:56,
once:1,pose:f=>{const k=1-go(f,8,20),w=f>=18?.1*Math.sin((f-18)*.9)*(1-ramp(f,18,46)):0;return{by:6*k,sq:.36*k*(f<2?.5:1)+w,a1x:-5*k,a2x:5*k,a1y:4*k,a2y:4*k,eye:f<16?"x":f<34?"wide":
"calm"}},fx:(d,f)=>dust(d,f-1,36,24)});const WALK=5/6,RUN=1.875;add("walk","Getting around","Toddles",{len:48,speed:WALK,pose:f=>({...steps(f,WALK,12,3),face:.7,lx:-1,lean:2+1.8*wave(
f,4),dy:f%6>1&&f%6<5?-1.25:0,a1x:-2.4*wave(f+3,4),a2x:2.4*wave(f+3,4),a1y:-1,a2y:-1,eye:f%48===30?"shut":"calm"})}),add("run","Getting around","Is in a hurry",{len:48,speed:RUN,pose:f=>({
...steps(f,RUN,8,3),face:.7,lean:7,dy:f%4===1||f%4===2?-1.25:0,sq:f%4===1||f%4===2?0:.04,a1x:-1-2*wave(f+2,6),a2x:1+2*wave(f+2,6),a1y:-4,a2y:-4,eye:"open",lx:-1}),fx:(d,f)=>{for(const o of[
0,6]){const k=(f+o)%12;k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("flee","Getting around","Flees",{len:48,speed:3,pose:f=>{const g=f%12;return{dy:-7*arc(g/12),sq:g<
2||g>10?.14:-.06,lean:10,...feet(3-g*.5,1),...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(f,8),mouth:.8,eye:"wide",lx:1}},fx:(d,f)=>{for(const o of[0,5]){const k=(f+o)%12;k<8&&drop(
d,60+k*2.4,20-4*arc(k/8)+o,"#8fd6ff"),k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("sing","With the others","Sings along",{len:48,pose:f=>({lean:2.6*wave(f,1),face:.1,
eye:f%48<24?"happy":"shut",mouth:.8*Math.max(0,wave(f,4)),a1y:-2+1.5*wave(f,2),a2y:-2-1.5*wave(f,2)})}),add("sneak","Getting around","Creeps along",{len:48,speed:.4,pose:f=>({...steps(
f,.4,24,4),by:0,dy:-1.5+.5*wave(f,2),...H1(23,47),...H2(51,47),z1:1,z2:1,w1:void 0,w2:void 0,eye:"open",lx:f%48>26?1:-1})}),add("jump","Getting around","Jumps",{len:36,once:1,pose:f=>{
const h=f>7&&f<25?arc(ramp(f,7,25)):0,c=bump(f,0,5,6,8)+bump(f,24,26,27,34);return{dy:-20*h,sq:.2*c-.08*h,...mul(UP,h*.8),...h?feet(0,2):{},eye:h?"open":"calm"}},fx:(d,f)=>dust(d,f-
25,36,16)}),add("roof","Getting around","Sits up there",{len:96,pose:f=>({...breathe(f),by:5,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,0])),face:keys(f,[0,.7],[18,.7],[28,
.1],[56,.1],[66,.7]),ly:1,...H1(10,47),...H2(62,47),eye:f>40&&f<43?"shut":"open"})}),add("peek","Getting around","Peeks round the corner",{len:96,pose:f=>{const k=bump(f,8,20,70,82);
return{dx:lerp2(6,-3,k),lean:13*k,...H1(12-2*k,38),eye:f>40&&f<43?"shut":k>.5?"open":"calm",lx:k>.8?flip(f,14):0}}});const FORK={...H1(5,44),z1:1},onFork=P=>{const[x,y]=spot(P,()=>hand0(
P,0));return[x-3,y-3]},forkOf=k=>({a1x:FORK.a1x*k,a1y:FORK.a1y*k,w1:void 0,z1:1}),BAR={weight:4},barOf=o=>BAR[o?.item],hang=k=>({...H1(6,lerp2(38,46,k)),w1:-Math.PI,z1:1,under:1,by:3*
k,lean:4.2*k}),onBar=(P,o)=>{const[x,y]=palm(P,0);return[Math.round(x),y+barOf(o)]};add("carry","Bringing you things","Brings you something",{speed:WALK,keep:1,pose:(f,o)=>({...A.walk.
pose(f),...FORK,...barOf(o)?{...hang(0),by:A.walk.pose(f).by??0,lean:A.walk.pose(f).lean??0}:{},eye:"calm"}),held:(n=>(d,f,P,o)=>{const[x,y]=barOf(o)?onBar(P,o):onFork(P);ITEMS[o?.
item||n]?.(d,x,y)})("gift")});const lower=(k,t)=>({...forkOf(1),a1x:FORK.a1x+(6-FORK.a1x-HANDS[0][0]+3)*k,a1y:FORK.a1y+(49-HANDS[0][1]-FORK.a1y)*k,by:3*k,lean:4.2*k});add("give","B\
ringing you things","Puts it down",{len:56,once:1,keep:1,pose:(f,o)=>{const k=go(f,4,18)*(1-go(f,26,38)),b=go(f,26,40),q=barOf(o)?hang(k):lower(k);return{...q,...f>25?{a1x:lerp2(q.
a1x,0,b),a1y:lerp2(q.a1y,0,b),w1:void 0,z1:b<.6?1:0}:{},eye:f>34&&f<50?"happy":"calm",ly:k>.4?1:0,lx:k>.4?-1:0}},held:(d,f,P,o)=>{if(f<23){const[x,y]=barOf(o)?onBar(P,o):onFork(P),
k=go(f,4,18);ITEMS[o?.item||"gift"](d,lerp2(x,6,k),Math.min(55,lerp2(y,55,k*k)))}},fx:(d,f,P,o)=>{f>22&&ITEMS[o?.item||"gift"](d,6,55)}}),add("take","Bringing you things","Picks it\
 up",{len:32,once:1,keep:1,pose:(f,o)=>{const k=go(f,0,10)*(1-go(f,13,27)),a=go(f,0,10),q=barOf(o)?hang(k):lower(k);return{...q,...f<11?{a1x:q.a1x*a,a1y:q.a1y*a,w1:void 0}:{},eye:"\
calm",ly:f<18?1:0,lx:f<18?-1:0}},fx:(d,f,P,o)=>{f<11&&ITEMS[o?.item||"gift"](d,6,55)},held:(d,f,P,o)=>{if(f>10){const[x,y]=barOf(o)?onBar(P,o):onFork(P),k=go(f,12,26);ITEMS[o?.item||
"gift"](d,lerp2(6,x,k),Math.min(55,lerp2(55,y,1-(1-k)**2)))}}}),add("hungry","Hungry","Thinks of food",{len:96,pose:f=>{const k=bump(f,48,56,78,88);return{...breathe(f),face:REST.face*
(1-.9*k),lean:3,lx:k>.5?0:-1,ly:k>.5?0:-1,eye:k>.5?"open":f<46?"half":"calm"}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(d,-15,-10,19,16,(x,y,d2)=>ITEMS[FAVOURITE](
d2,x+9,y+12),k)}}),add("full","Looking after him","Full to the brim",{len:96,pose:f=>({fat:.1,by:1,sq:.04+(wave(f/2,2)>.2?.03:0),...H1(26,46.6+1.5*Math.sin(f/4)),...H2(46,46.6-1.5*
Math.sin(f/4)),z1:1,z2:1,w1:void 0,w2:void 0,eye:"happy"})}),add("grow","Looking after him","Grows a little",{len:56,once:1,pose:f=>{const k=bump(f,4,20,40,52),s=f>6&&f<30?Math.sin(
f*2):0;return{fat:.14*k+.02*s,sq:-.05*k,...mul(UP,bump(f,24,30,42,52)),z1:0,z2:0,eye:k>.4?"happy":"open"}},fx:(d,f)=>{for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,36+30*Math.
cos(i*2.4),52-k*2.2,k>5&&k<12?1:0)}confetti(d,f,36,0,30)}}),add("scared","With the others","Gets a fright",{len:40,once:1,hold:1,pose:f=>{const j=f<12?arc(f/12):0,k=go(f,0,6),s=f>12?
Math.sin(f*2.2):0;return{dy:-10*j,sq:-.08*j+.1*bump(f,11,13,14,20),dx:s,...mul({...H1(23,44),...H2(51,44)},k),z1:1,z2:1,w1:void 0,w2:void 0,mouth:.7*k,gloom:.35*k,eye:"wide",lx:s>0?
1:0}},fx:(d,f)=>{if(f<16)for(const s of[-1,1])line(d,36+s*28,20-f,36+s*31,16-f,WHITE)}}),add("down","With the others","Is knocked over",{len:32,once:1,hold:1,pose:f=>{const k=go(f,
1,14);return{...over(k,12),...feet(0,2.5*bump(f,16,18,20,26)),a1x:-4*k,a2x:4*k,eye:f<6?"wide":"x"}},fx:(d,f)=>dust(d,f-14,36,20)}),add("getup","With the others","Gets up again",{len:40,
once:1,pose:f=>{const k=1-go(f,8,24),w=f<9?Math.sin(f*1.4)*.12:0;return{...over(k,10),rot:Math.PI*k+w,a1x:-4*k,a2x:4*k,sq:.1*bump(f,23,25,26,32),eye:f<8?"shut":f<30?"wide":"calm"}},
fx:(d,f)=>dust(d,f-24,36,16)}),add("slip","With the others","Slips on the ice",{len:60,once:1,pose:f=>{const r=f<14?Math.sin(f*1.6):0,k=go(f,12,22)*(1-go(f,44,56));return{...over(k,
12),...k<.05?{rot:r*.16,dx:3*r,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}x`,4*Math.sin(f*1.6+i*2)]))}:{},...mul(UP,Math.max(0,1-1.6*k)*go(f,0,6)*(1-go(f,50,59))),eye:f<20?"wi\
de":f<40?"x":f<50?"half":"calm"}},fx:(d,f,P)=>{dust(d,f-22,36,20),f>24&&f<42&&stars3(d,f,36,14,11)}}),add("diving","With the others","Dives out of the way",{len:30,once:1,hold:1,pose:f=>{
const h=f>5&&f<20?arc(ramp(f,5,20)):0,k=go(f,6,20);return{dy:-14*h+(f>19,0),dx:-4*k,sq:.16*bump(f,0,4,5,7)+.3*go(f,19,21)-.12*bump(f,21,24,25,29),by:6*go(f,18,21),lean:16*bump(f,4,
10,16,22),...mul({...H1(2,30),...H2(60,26)},h),...h?feet(5*h,-2*h):{},eye:f<20?"wide":"shut"}},fx:(d,f)=>dust(d,f-20,32,22)}),add("off","Switched off","Switched off",{len:24,once:1,
hold:1,pose:f=>{const k=go(f,2,18);return{by:6*k,sq:.1*k,eye:k>.4?"shut":"half",scr:lerp2(1,.1,k),a1y:3*k,a2y:3*k}}}),add("skate","In winter","Skates",{len:48,speed:1.6,pose:f=>{const s=wave(
f,1),u=Math.sin(TAU*f/48);return{lean:5+5*u,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}x`,(i%2?1:-1)*3*Math.abs(u)])),f1y:u>.4?-2*(u-.4):0,[`f${PHASE.length}y`]:u<-.4?2*(u+.4):
0,...H1(6-2*u,36+4*u),...H2(66-2*u,36-4*u),eye:"happy"}},fx:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*4)%16;k<10&&raw(d,56+k*1.8,55-4*arc(k/10)*hash(i+1),WHITE)}}});const rays=(d,k,x,y,c="\
#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){const a=i*TAU/12,r=34+(i%2?5:0),u=[Math.cos(a),Math.sin(a)*.8];u[1]<.6&&line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+9*k),y+u[1]*(r+9*k),c)}},FAVOURITE="\
cookie",win=(t,x,y,w,h,c)=>rect(t,OPX+x,OPY+y,w,h,c),pic=(t,x,y,rows,pal,fl)=>art(t,OPX+Math.round(x),OPY+Math.round(y),rows,{...TINTS,"#":INK,...pal},fl),wrd=(t,x,y,s,c)=>word(t,OPX+
Math.round(x),OPY+Math.round(y),s,c),onWall=fn=>X=>pixels(()=>fn(X.d,X));Object.assign(ITEMS,{cookie:(d,x,y)=>{part(d,l=>ell(l,x,y-5,6,6),["#a8682c","#dba25a","#f4cf94"]);for(const[
i,j]of[[-3,-7],[1,-8],[3,-4],[-2,-3],[0,-5]])rect(d,x+i,y+j,2,2,"#5b3a29")},tin:(d,x,y)=>part(d,l=>poly(l,[[x-8,y-5],[x+9,y-5],[x+6,y+.9],[x-5,y+.9]]),GREY,{tidy:!1}),pie:(d,x,y)=>{
ITEMS.tin(d,x,y),part(d,l=>{ell(l,x+.5,y-6,8,3.6),rect(l,x-8,y-6,17,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1});for(const i of[-4,0,4])rect(d,x+i,y-8+Math.abs(i)/4,2,2,"#c2375a")},
pickle:(d,x,y)=>{part(d,l=>blob(l,[[x-3,y-1],[x-4,y-6],[x-2,y-12],[x+2,y-14],[x+4,y-11],[x+2,y-6],[x+3,y-1],[x,y+.9]]),["#2f6b2c","#5fa83c","#a5d86a"]);for(const[i,j]of[[-2,-4],[0,
-7],[1,-11],[1,-3],[-1,-10]])rect(d,x+i,y+j,1,1,"#2f6b2c")},sandwich:(d,x,y)=>{const B2=["#b9783a","#e6b06a","#f8d9a2"];part(d,l=>rect(l,x-7,y-2,15,3),B2,{tidy:!1}),rect(d,x-7,y-4,
15,1,"#e0303e"),rect(d,x-7,y-3,15,1,"#ffd84d");for(let i=0;i<8;i++)rect(d,x-8+i*2,y-5+i%2,2,1,"#5fbf4a");part(d,l=>{rect(l,x-7,y-8,15,3),rect(l,x-5,y-9,11,1)},B2,{tidy:!1})},soup:(d,x,y)=>{
part(d,l=>{rect(l,x-7,y-7,15,4),rect(l,x-5,y-3,11,3),rect(l,x-3,y,7,1)},BLUE,{tidy:!1}),rect(d,x-6,y-7,13,1,"#ff8b3d"),rect(d,x-3,y-7,2,1,"#ffd84d"),rect(d,x+2,y-7,2,1,"#5fbf4a")},
noodles:(d,x,y)=>{part(d,l=>poly(l,[[x-5,y-9],[x+6,y-9],[x+4,y+.9],[x-3,y+.9]]),[REDS[0],"#fff6e9",WHITE],{tidy:!1}),rect(d,x-3,y-5,7,3,"#d62f3f");for(let i=0;i<5;i++)rect(d,x-4+i*
2,y-11+i%2,2,2,i%2?"#ffd84d":"#ffe99a");line(d,x+2,y-10,x+7,y-16,"#b98154",1),line(d,x+4,y-10,x+9,y-15,"#8a5a3b",1)},book:(d,x,y)=>book(d,x,y,0),brush:(d,x,y)=>{brushAt(d,x+3,y-15,
3.2),potAt(d,x,y)},scope:(d,x,y)=>{for(const i of[-4,0,4])line(d,x,y-6,x+i,y,WOOD[1],1);inFrame(x,y-8,.5,0,0,()=>{part(d,l=>{rect(l,-8,-2,8,5),rect(l,0,-1,7,3)},["#5a3fa8","#8b62e0",
"#b496f5"],{tidy:!1})}),rect(d,x-1,y-7,3,2,GOLD[1])},can:(d,x,y)=>{part(d,l=>{rect(l,x-4,y-7,9,8)},GREEN,{tidy:!1}),line(d,x+5,y-3,x+9,y-8,INK,3),line(d,x+5,y-3,x+9,y-8,GREEN[1],1),
rect(d,x+8,y-10,3,3,GREEN[2]),curve(d,[[x-4,y-7],[x-4,y-13],[x+5,y-13],[x+5,y-7]],3,3,INK),curve(d,[[x-4,y-7],[x-4,y-13],[x+5,y-13],[x+5,y-7]],1.2,1.2,GREEN[1])},mat:(d,x,y)=>{part(
d,l=>poly(l,[[x-9,y-4],[x+10,y-4],[x+13,y+.9],[x-12,y+.9]]),["#7a4a2a","#b98154","#d9a765"],{tidy:!1});for(let i=0;i<5;i++)rect(d,x-7+i*3,y-2,2,1,"#5b3a29")},roll:(d,x,y)=>{part(d,
l=>ell(l,x,y-3,4,4),["#7a4a2a","#b98154","#d9a765"]),ell(d,x,y-3,2,2,"#7a4a2a"),ell(d,x,y-3,1,1,"#d9a765")},duck:(d,x,y)=>{part(d,l=>{ell(l,x+1,y-3,5,3.6),ell(l,x-2,y-8,3.4,3.2),poly(
l,[[x+4,y-5],[x+8,y-7],[x+6,y-2]])},["#d9981b","#ffd23f","#fff0a0"]),rect(d,x-7,y-8,3,2,"#ff8b3d"),rect(d,x-3,y-9,1,2,INK)},record:(d,x,y)=>{part(d,l=>ell(l,x,y-6,7,7),["#17131f","\
#35334d","#5f5d82"]),ell(d,x,y-6,2.6,2.6,"#ff6b5a"),rect(d,x,y-6,1,1,WHITE)},domino:(d,x,y)=>{part(d,l=>rect(l,x-3,y-11,7,12),["#c9cbe6","#fff6e0",WHITE],{tidy:!1}),rect(d,x-2,y-5,
5,1,INK);for(const[i,j]of[[-1,-9],[1,-7],[-1,-3],[1,-1]])rect(d,x+i,y+j,1,1,INK)},spare:(d,x,y)=>ITEMS.key(d,x,y),blooming:(d,x,y)=>flowerbox(d,x,y,1),gone:()=>{}});const TALL=(o=>Object.
fromEntries(Object.entries(o).map(([k,v])=>[k,v/.8])))({cookie:11,pie:11,pickle:15,sandwich:10,soup:8,noodles:12,brush:9,scope:14,can:9,mat:6,duck:11,record:13,key:10,ball:9,gift:13,
book:10,mug:8}),grip=(x,y,h)=>({...H1(x+5,Math.min(52,y-h*.4)),z1:1}),flowerbox=(d,x,y,k=1,w=13)=>{for(let i=0;i<3;i++){const u=x-4+i*4,h=7*clamp(k*1.5-i*.2);if(h>1&&(rect(d,u,y-4-
h,1,h,GREEN[0]),h>5)){const c=["#ff6b8a","#ffd84d","#8b9cff"][i];rect(d,u-1,y-5-h,3,3,c),rect(d,u,y-4-h,1,1,WHITE)}}part(d,l=>rect(l,x-(w>>1),y-4,w,5),["#9c4731","#c9653f","#eb9a7c"],
{tidy:!1})},PAGE=(n,s=0,c=PAPER)=>onWall(d=>{const x=OPX+2;if(!(n<1)){rect(d,x-1,SILL-1,10,n+2,INK),rect(d,x,SILL-1,8,n+1,c);for(let j=0;j<n;j++)if(((j-Math.floor(s))%2+2)%2===0){const r=Math.
floor((j-Math.floor(s))/2);rect(d,x+1,SILL+j,2+(r*5%4+4)%4,1,["#5b55a0","#2f8f86","#a8445a"][(r%3+3)%3])}}});add("lounge","Waiting","Leans out for some air",{len:112,pose:f=>{const k=bump(
f,6,22,88,104);return{...breathe(f),side:-1*k,in:1.4*k,lx:f>40&&f<60?1:f>66&&f<86?-1:0,face:0,eye:k>.6&&f%48<20?"half":"calm"}}}),add("hide","Waiting","Is not in. Is in",{len:96,pose:f=>{
const k=go(f,6,14)*(1-go(f,62,72)),p=bump(f,34,40,52,56);return{in:18*k-8.6*p,side:0,lx:f>42&&f<48?-1:f>47&&f<54?1:0,eye:p>.4?"open":f>72&&f<90?"happy":"calm"}}}),add("coin","Small\
 moments","Finds one behind the sofa",{len:72,once:1,pose:f=>{const k=go(f,2,10)*(1-go(f,20,28)),a=bump(f,25,31,37,45);return{in:18*k,side:k?1.5*Math.sin(f):0,reach:0,...mul(H1(14,
30),a),eye:f>26&&f<40?"open":f>44&&f<66?"happy":"calm",lx:f>34?-1:0,ly:f>40&&f<50?1:0}},fx:(d,f,P)=>{if(f<26)return;const[hx,hy]=f<34?palm(P,0):[14,30],t=ramp(f,34,46),b=arc(ramp(f,
46,51))*5+arc(ramp(f,51,54))*2,gone=ramp(f,57,71)**2;grow(d,Math.min(1,(f-25)/4),hx,hy,l=>spin(l,lerp2(hx,2,t)-32*gone,lerp2(hy-6,51,t*t)-10*arc(t)-b,f<34?1:Math.cos((f-34)*.7))),f>
46&&dust(d,f-46,2,5),f>50&&f<58&&twinkle(d,f-48,[[-6,42,0],[10,45,3]])}}),add("yawn","Small moments","Yawns",{len:56,once:1,pose:f=>{const k=bump(f,4,16,32,44);return{mouth:1.3*k,in:-1*
k,...mul(H2(66,30),k),eye:k>.25?"shut":f>44?"half":"calm"}}}),add("sneeze","Small moments","Sneezes until the blind comes down",{len:88,once:1,pose:f=>{const k=bump(f,3,17,18,20),s=bump(
f,18,20,24,30),b=f<26?0:keys(f,[26,0],[32,1],[35,.84],[38,1],[58,1],[68,0]);return{in:-1.2*k+3*s,lean:-4*k+7*s,dx:-2*s,mouth:.5*k+.9*s,blind:b,eye:f>5&&f<28?"shut":f<78?"wide":"cal\
m"}},fx:(d,f)=>{const k=f-19;if(k>=0&&k<14)for(let i=0;i<10;i++)drop(d,26-(6+26*hash(i+3))*ramp(k,0,12),36-12*(hash(i)-.3)*ramp(k,0,12)+k*k*.07,i%3?"#8fd6ff":WHITE)}}),add("blinds",
"Small moments","Plays with the blind",{len:104,once:1,pose:f=>({blind:keys(f,[4,0],[14,1],[26,1],[32,.35],[46,.35],[52,.9],[60,.9],[70,0]),...mul(H2(49,20),bump(f,0,5,68,78)),eye:f>
30&&f<50?"half":f>66&&f<96?"happy":"open",in:f>28&&f<52?3.5:0,lx:f>36&&f<46?-1:0}),held:(d,f,P)=>{if(f>3&&f<74){const[x,y]=palm(P,1);line(d,x,y,48,16,INK)}}}),add("switch","Small m\
oments","Tries the light",{len:104,once:1,pose:f=>{const l=[10,24,34,62].filter(s=>f>=s).length%2,n=f>=62&&f<90?1:l;return{light:n,side:0,...n||f<6||f>90?{}:{},a2x:0,a2y:[10,24,34,
62,90].some(s=>f>=s-2&&f<s+2)?3:0,eye:n?f>66?"happy":"open":"calm",lx:1,ly:f%24<12?0:-1}}}),add("mouse","Small moments","Has a lodger",{len:120,once:1,pose:f=>{const x=ramp(f,14,52),
y=ramp(f,66,102);return{lx:f>12&&f<54?x<.4?-1:x<.65?0:1:f>64&&f<104?y<.4?1:y<.65?0:-1:0,ly:f>12&&f<104?1:0,eye:f>20&&f<104?"open":f>104?"half":"calm",mark:onWall(d=>{const t=f<60?x:
1-y,u=Math.round(lerp2(HX+1,HX+HW-7,t));if(!(f>12&&f<104)||f>52&&f<66&&f%2>2)return;const s=f<60,r=["..##...",".#gg##.","#gggggt",".#g#g#."];f>14&&f<102&&art(d,u,SILL-1+3,s?r.map(q=>[
...q].reverse().join("")):r,{"#":INK,g:"#d9c9b8",t:"#ff9dbd"}),s||rect(d,u+1,SILL,2,2,"#ffd84d")})}}}),add("water","Small moments","Has flowers on the sill for a minute",{len:112,once:1,
pose:f=>{const k=go(f,2,10)*(1-go(f,18,26)),o=go(f,88,96)*(1-go(f,100,110));return{in:14*Math.max(k,o),side:0,noarms:0,eye:f>50&&f<88?"happy":"open",ly:f>26&&f<88?1:0,mark:f>20&&f<
98?onWall(d=>{const u=Math.round(12*(1-go(f,20,27)+go(f,90,97))),t=layer();flowerbox(t,OPX+5,SILL+5+u,clamp(ramp(f,30,60)),11);for(let y=0;y<SILL+6;y++)for(let x=OPX-1;x<OPX+OPW+1;x++){
const i=(y+OY)*W+x+OX;t[i]&&(d[i]=t[i])}}):void 0}}}),add("bird","Small moments","Has a visitor on the roof",{len:136,once:1,pose:f=>({in:-1*bump(f,24,32,100,110),ly:f>20&&f<112?-1:
0,lx:(f>20&&f<112,0),eye:f>60&&f<104?"happy":f>18?"open":"calm",mouth:f>66&&f<90&&f%10<5?.4:0}),fx:(d,f,P,o)=>{const[cx,cy]=crown(P),top=cy-onHat(o)-1,a=go(f,2,22),b=go(f,108,132),
x=f<60?lerp2(-26,cx-4,a):lerp2(cx-4,92,b),y=f<60?lerp2(-18,top,a)-6*arc(a):lerp2(top,-22,b*b),fly=a<1||b>0,u=f%6<3;whole(x,y,()=>inked(d,Math.round(x)-5,Math.round(y)-7,fly?u?["bb.\
....bb",".bb...bb.","..bbbbb..","...bwko..","....w...."]:[".........","...bbb...",".bbbbbko.","bb.www...","........."]:f>30&&f<100&&f%40>34?["....bbb..","...bbkbo.",".bbbbwb..","bb\
bbbww..","..bbww...","...o.o..."]:[".....bbb.","....bbkbo","..bbbbwb.","bbbbbww..","..bbww...","...o.o..."],{b:"#5bb8ff",w:"#fff6e0",k:INK,o:"#ffb020"},(f>=60,!1))),(f>34&&f<60||f>
72&&f<96)&&notes(d,f,cx+10,top-6,2,1)}}),add("load","Loading a model","Goes up bit by bit",{len:48,pose:f=>{const k=Math.floor(Math.min(f,41)/6)/7;return{blind:f>44?1:.95-.95*k,eye:k>
.55?"happy":"calm",...f>44?{}:{}}}});const crate2=(d,x,y,c,s)=>{part(d,l=>rect(l,x-5,y-8,11,9),c,{tidy:!1}),rect(d,x,y-8,2,9,c[2]),s&&rect(d,x-3,y-5,2,2,INK)};add("think","Thinking",
"Thinks out loud",{pose:f=>({...breathe(f),side:-1,face:.1,ly:-1,lx:-1,eye:f>30&&f<33?"shut":"open"}),fx:(d,f)=>dots(d,f,-9,-5)}),add("rounds","Thinking","Walks up and down in ther\
e",{len:96,pose:f=>{const s=f<48?lerp2(-13,13,f/48):lerp2(13,-13,(f-48)/48);return{side:clamp(s,-11,11),steady:1,in:f%8<4?0:1,face:0,noarms:1,lx:f<48?1:-1,ly:1,eye:"half"}}}),add("\
lamp","Thinking","Has the light on late",{len:96,pose:f=>({light:[30,34,70].some(s=>f>=s&&f<s+2)?.2:.8,in:1,side:0,lx:f%48<24?-1:1,ly:1,eye:"half"}),fx:(d,f)=>{for(let i=0;i<2;i++){
const a=f*.13+i*3;raw(d,36+13*Math.cos(a*1.7),18+6*Math.sin(a*2.3),"#ffe9a0")}}});const sheetAt=(d,x,y,sway)=>planted(1,x,y+3,(x2,y2)=>{const side=j=>Math.round(sway*(j/7-.5));part(
d,l=>{for(let j=0;j<7;j++)rect(l,x2-4+side(j),y2-6+j,7,1)},["#d9cfae",PAPER,WHITE],{tidy:!1});for(const j of[2,4])rect(d,x2-2+side(j),y2-6+j,j>3?3:4,1,"#8f8bb8")}),tool=(d,i,x,y,a)=>inFrame(
x,y,a,0,0,()=>{i===0?(part(d,l=>{rect(l,-1,-3,3,10)},WOOD,{tidy:!1}),part(d,l=>rect(l,-4,-6,9,4),GREY,{tidy:!1})):i===1?part(d,l=>{rect(l,-1,-3,3,8),rect(l,-3,-6,2,4),rect(l,2,-6,2,
4)},GREY,{tidy:!1}):(rect(d,0,-6,1,6,"#c3c6d4"),part(d,l=>rect(l,-1,0,3,6),REDS,{tidy:!1}))});add("wave","Needs you","Waves from the window",{pose:f=>{const s=Math.sin(TAU*f/12);return{
...H1(6+3*s,20),eye:f%48<30?"happy":"open",side:s>0?0:-1}}});const bellAt=(d,x,y,a)=>inFrame(x,y,a,0,0,()=>{part(d,l=>rect(l,-1,-2,3,6),WOOD,{tidy:!1}),part(d,l=>poly(l,[[-3,4],[4,
4],[6,12],[-5,12]]),GOLD,{tidy:!1}),ell(d,.5,13,1.4,1.4,INK)});add("bell","Needs you","Rings for you",{len:64,pose:f=>{const k=f<40?1:1-bump(f,40,44,58,63)*.8,s=f<40?Math.sin(f*.8):
0;return{...H1(5+2*s,26+3*(1-k)),eye:f<40?"open":"half",lx:f>42?-1:0}},held:(d,f,P)=>{const[x,y]=palm(P,0);bellAt(d,x,y,f<40?.6*Math.cos(f*.8):0)},fx:(d,f)=>{if(f<40)for(let i=0;i<
2;i++){const k=(f+i*8)%16;if(k<10)for(const s of[-1,1])for(let q=-2;q<=2;q++)raw(d,5+s*(8+k*.7-Math.abs(q)*.8),38+q*2,"#ffe168")}}}),add("sign","Needs you","Holds up a sign",{len:64,
pose:f=>({...H1(8,30+(f%32<4?1:0)),eye:f%64<30?"open":"calm",lx:0}),held:(d,f,P)=>{const[x,y]=palm(P,0);part(d,l=>rect(l,x-1,y-14,2,19),WOOD,{tidy:!1}),whole(x,y-14,()=>{const u=Math.
round(x),v=Math.round(y-14);part(d,l=>rect(l,u-11,v-11,22,13),["#d9cfae",PAPER,WHITE],{tidy:!1}),word(d,u-7,v-7,f%64<32?"OK?":"HEY",f%64<32?"#5b55a0":"#d62f3f")})}}),add("rave","Do\
ne","Has a party in there",{len:48,pose:f=>{const s=Math.floor(f/6)%4,u=wave(f,4);return{room:t=>win(t,0,0,12,18,["#ff4fa0","#5bb8ff","#ffd84d","#5de08a"][s]),in:1.5+1.5*Math.sin(f*
TAU/12),side:2*wave(f,2),dy:-1.5*Math.abs(u),...steps(f,.3,12,2.5),...f%24<12?H1(7,20):H2(65,20),eye:"happy"}},fx:(d,f)=>{notes(d,f,4,18,2),notes(d,f+12,66,16,2,1)}}),add("burnt","\
Something failed","Has burnt something",{len:96,once:1,pose:f=>{const s=f>10&&f<74,w=f>24&&f<66?Math.sin(f):0;return{in:2,eye:f<14?"open":f<74?f%24<8?"shut":"x":f<90?"sad":"calm",...mul(
H2(62+3*w,30),bump(f,20,26,64,72)),room:s?t=>win(t,0,0,12,18,"#4a4550"):void 0,front:s?t=>{for(let i=0;i<4;i++){const k=(f+i*6)%24/24;ell(t,OPX+2+i*3,OPY+4-6*k,2.4,2.2,i%2?"#6d6878":
"#8f8a9c")}}:void 0}},fx:(d,f)=>{for(const x of[31,38])smoke(d,f,x,20,8,66,["#8f8a9c","#5d5967"]);f>12&&f<60&&smoke(d,f+4,35,14,8,60,["#6d6878","#3a3742"])}}),add("slam","Something\
 failed","Shuts up shop",{len:88,once:1,pose:f=>{const b=keys(f,[10,0],[14,1],[17,.9],[20,1],[66,1],[78,0]),j=f>13&&f<20?1:0,p=bump(f,40,46,56,60);return{blind:b-.38*p,in:p>.1?5:0,
dx:j?wave(f,16):0,eye:f<66?"mad":"half",lx:p?f<51?-1:1:0,...mul(H2(47,20),bump(f,2,8,12,20))}},fx:(d,f)=>{bang(d,f-14,36,34,18),dust(d,f-14,36,16)}}),add("error","Something failed",
"Has a window that says no",{len:96,once:1,pose:f=>({...f>8&&f<76?{blind:0,dx:f<14?wave(f,16):0,noarms:0,show:t=>{win(t,0,0,12,18,"#c21f2b"),win(t,0,0,12,3,"#7a1220"),win(t,9,1,1,1,
WHITE),f%24<16&&(win(t,5,5,2,6,WHITE),win(t,5,13,2,2,WHITE))}}:{},eye:f<76?"wide":"sad"}),fx:(d,f)=>{for(let i=0;i<4;i++){const s=20+i*9,k=Math.min(ramp(f,s,s+3),1-ramp(f,74+i,80+i));
k>0&&whole(2-i*4,28+i*6,()=>{const x=2-i*5,y=24+i*6;grow(d,k,x,y+6,l=>{part(l,m=>rect(m,x-7,y-5,16,12),["#c9cbe6","#f3f5fb",WHITE],{tidy:!1}),rect(l,x-7,y-5,16,3,"#c21f2b"),rect(l,
x+6,y-4,1,1,WHITE),rect(l,x-4,y,9,1,"#8f8bb8"),rect(l,x-4,y+2,5,1,"#8f8bb8")})})}}}),add("sleep","Asleep","Has pulled the blind down",{len:96,pose:f=>{const b=Math.sin(TAU*f/48);return{
by:5,blind:.3+.03*b,in:3+.8*b,eye:"shut",a1y:2,a2y:2,steady:1}},fx:(d,f)=>zz(d,f%48,12,14)}),add("snore","Asleep","Snores the blind up and down",{len:96,pose:f=>{const b=.5-.5*Math.
cos(TAU*f/48);return{by:5,blind:.75-.45*b,in:4-.8*b,mouth:b>.5?.5:0,eye:"shut",steady:1,noarms:1}},fx:(d,f)=>zz(d,f%48,12,14)}),add("nightcap","Asleep","Has gone upstairs",{len:96,
pose:f=>({by:5,in:18,light:f%96<40?.5:0,noarms:1,show:t=>{win(t,0,8,12,10,"#24203a"),win(t,1,11,10,5,"#5a4aa0"),win(t,1,10,4,3,"#f3f5fb");const b=f%48<24?0:1;win(t,4,9-b+1,7,4+b,"#\
7a68c8"),win(t,1,9,4,2,LOOK&&(COLOURS[LOOK.colour]||COLOURS.paper).g[1]),win(t,0,16,12,1,"#8a5a3b"),win(t,8,2,3,3,"#ffe9a0"),win(t,9,2,3,2,"#17131f")}}),fx:(d,f)=>zz(d,f%48,12,14)}),
add("ring","You click","Has a doorbell",{len:72,once:1,pose:f=>({in:18*(go(f,0,3)*(1-go(f,22,30))),steady:1,eye:f>26&&f<58?"open":f>=58?"happy":"calm",lx:f>34&&f<44?-1:f>43&&f<52?1:
0,side:f>34&&f<44?-1:f>43&&f<52?1:0}),fx:(d,f)=>{const k=Math.min(ramp(f,1,4),1-ramp(f,20,25));k>0&&says(d,8,-4,f<11?"DING":"DONG",k)}}),add("bucket","You keep clicking","Empties a\
 bucket on you",{len:96,once:1,pose:f=>{const k=go(f,2,9)*(1-go(f,16,23)),a=bump(f,16,24,50,62);return{in:18*k,reach:0,...mul({...H1(9,30)},a),eye:f<34?"half":f<52?"mad":f<86?"happ\
y":"calm",lx:-1,ly:f>24&&f<60?1:0,lean:3*bump(f,30,35,42,52)}},held:(d,f,P)=>{if(f<17||f>60)return;const[x,y]=palm(P,0),a=-1.9*go(f,30,36)*(1-go(f,46,54));grow(d,Math.min(ramp(f,16,
21),1-ramp(f,54,60)),x,y,l=>inFrame(x-4,y-2,a,0,0,()=>{part(l,m=>poly(m,[[-6,-7],[6,-7],[4,4],[-4,4]]),GREY,{tidy:!1}),f<36&&rect(l,-5,-7,11,2,"#7cc7ff")}))},fx:(d,f)=>{const t=ramp(
f,33,45);t>0&&t<1&&part(d,l=>blob(l,[[-2,28+18*t],[-8,30+22*t],[-9,40+16*t],[-4,44+12*t],[1,40+14*t]].map(([a,b])=>[a,Math.min(56,b)])),["#3f8fd0","#7cc7ff","#dff5ff"],{tidy:!1});const k=f-
43;if(k>0&&k<16)for(let i=0;i<10;i++){const s=(hash(i)-.5)*2,y=54-14*Math.abs(hash(i+9))*arc(k/16);drop(d,-4+s*k*1.3,y,i%3?"#8fd6ff":WHITE)}const w=bump(f,42,48,70,90);w>.1&&(ell(d,
-4,56,13*w,1.8,BLUE[0]),ell(d,-4,55.6,11*w,1,"#7cc7ff"))}}),add("tickled","You keep clicking","Knows somebody is at the door",{len:72,once:1,pose:f=>{const n=Math.floor(f/12),g=f%12,
e=f<60,k=e?bump(g,0,3,8,11):0;return{side:(n%2?9:-9)*k,in:2*k,steady:1,noarms:k>.2,eye:k>.5?"wide":"open",lx:n%2?1:-1}}}),add("roll","Getting around","Moves house the hard way",{len:48,
speed:2.4,pose:f=>{const r=-TAU*f/48;return{rot:r,dy:settle(r)-1.5,tuck:1,steady:1,side:1.5*Math.sin(r),in:1.5-1.5*Math.cos(r),a1x:0,a2x:0,eye:f>12&&f<36?"x":"wide"}}});const HOLD={
pickle:6,noodles:8,sandwich:11,pie:11,soup:11},mealAt=(id,name,item,after)=>{const h=TALL[item],B2=[28,42,56,70],n=f=>B2.filter(b=>f>=b).length,where=f=>{const k=go(f,8,24),z=Math.
max(...B2.map(b=>bump(f,b-6,b-1,b+1,b+6)));return[lerp2(2,35.5,k),lerp2(55,51,k)-9*arc(k)-Math.max(0,Math.min(3,h-9))*0-(item==="pickle"?0:3)*z,z]};add(id,"Eating",name,{len:112,once:1,
item,back:"gone",at:[2,55],up:[24,999],pose:f=>{const g=go(f,0,7),[x,y,z]=where(f),k=go(f,10,24),q=1-go(f,76,86),l=H1(x-lerp2(-5,HOLD[item]||9,k),y-lerp2(h*.4,3,k)),c=f>28&&f<88&&z<
.3;return{a1x:l.a1x*g*q,a1y:l.a1y*g*q,under:1,in:z>.2?1:0,lean:3*g*(1-go(f,9,20)),chew:c?f%6<3?1:2:0,mouth:z>.5?.9:0,eye:f>84||c&&f%28>12?"happy":"open",ly:f<24?1:0,lx:f<18?-1:0}},
held:(d,f)=>{const[x,y]=where(f),left=1-n(f)/4;left>0&&(after==="sip"?f<74&&grow(d,1-ramp(f,70,74),x,y,l=>ITEMS[item](l,Math.round(x),Math.round(y))):bitten(d,item,Math.round(x),Math.
round(y),left))},fx:(d,f)=>{const[x,y]=where(f);(after==="hot"||after==="sip")&&f>20&&f<68&&steam(d,f,x-12,y-6,1,4);for(const b of B2){const t=f-b;if(after!=="sip"&&t>=0&&t<10)for(let i=0;i<
4;i++)rect(d,x+(hash(i+b)-.5)*14*(t/6+.4),Math.min(55,48+t*t*.1-2*arc(t/10)),1,1,after==="green"?"#a5d86a":"#e6b06a")}after==="love"&&f>84&&hearts(d,f,36,6,3,84)}})};mealAt("eat","\
Has a cookie at the window","cookie","love"),mealAt("eat-pie","Eats the pie that was meant to cool","pie","hot"),mealAt("eat-pickle","Has a very big pickle","pickle","green"),mealAt(
"eat-sandwich","Gets a sandwich made","sandwich","crumbs"),mealAt("eat-soup","Has soup with things in it","soup","sip"),mealAt("eat-noodles","Noodles, standing up","noodles","sip"),
add("drink","Eating","Has a cup of tea",{len:96,once:1,item:"mug",at:[2,55],back:"mug",up:[22,74],pose:f=>{const g=go(f,0,7)*(1-go(f,88,95)),k=go(f,8,22)*(1-go(f,74,88)),z=Math.max(
bump(f,28,33,40,45),bump(f,52,57,64,69)),l=H1(lerp2(7,28,k),lerp2(51,45-3*z,k));return{a1x:l.a1x*g,a1y:l.a1y*g,under:1,eye:z>.4?"shut":f>44&&f<74?"happy":"calm",mouth:0,ly:f<20?1:0}},
held:(d,f)=>{const k=go(f,8,22)*(1-go(f,74,88)),z=Math.max(bump(f,28,33,40,45),bump(f,52,57,64,69));ITEMS.mug(d,Math.round(lerp2(2,34,k)),Math.round(lerp2(55,49-3*z,k)-8*arc(k)))},
fx:(d,f)=>{f>18&&f<74&&steam(d,f,24,40,1,4)}}),add("tummy","Hungry","Hears his stomach",{len:72,pose:f=>{const k=bump(f,4,14,54,66);return{...breathe(f),dx:f>20&&f<36?.8*Math.sin(f*
2.2):0,eye:f>20&&f<42?"wide":"half",ly:k>.5?1:0}},fx:(d,f)=>{const k=Math.min(ramp(f,20,24),1-ramp(f,38,44));k>0&&says(d,2,-4,"GRRR",k)}}),add("beg","Hungry","Holds out an empty pl\
ate",{len:96,pose:f=>({...H1(8,43+(f%24<4?1.5:0)),eye:f%96>40?"sad":"open",lx:f%48<24?-1:0,ly:f%48<24?1:0}),held:(d,f,P)=>{const[x,y]=palm(P,0);part(d,l=>{ell(l,x-4,y-3,8,2.4)},["#\
c9cbe6","#f3f5fb",WHITE],{tidy:!1}),ell(d,x-4,y-3.4,4.6,.9,"#c9cbe6")}});const THROWS=[[8,2,55],[18,8,40],[30,16,14],[56,16,14],[82,16,14],[94,8,40],[105,2,55]],ballAt=f=>{const i=THROWS.
findIndex(p=>f<=p[0]);if(i<0)return[2,55];if(!i)return[2,55];const a=THROWS[i-1],b=THROWS[i],t=ramp(f,a[0],b[0]);return[lerp2(a[1],b[1],t),Math.min(55,lerp2(a[2],b[2],t)-(i>2&&i<5?
26:4)*arc(t))]};add("ball","Toys and hobbies","Plays catch with himself",{len:128,once:1,item:"ball",at:[2,55],up:[18,94],flies:1,pose:f=>{const g=go(f,0,7)*(1-go(f,18,26))+go(f,86,
93)*(1-go(f,108,116)),b=ballAt(f),c=[30,56,82].map(s=>bump(f,s-6,s-1,s,s+7)).reduce((a,b2)=>Math.max(a,b2)),h=grip(b[0],b[1],9),l=H1(18,24);return{a1x:h.a1x*g+l.a1x*c,a1y:h.a1y*g+l.
a1y*c,eye:f>26&&f<112?"happy":"open",lx:f<20?-1:0,ly:f>14&&f<104?-1:1,dy:-2*c}},fx:(d,f)=>{const[x,y]=ballAt(f);ITEMS.ball(d,x,y,f<8||f>105?0:f/5)}}),add("story","Bringing you thin\
gs","Reads you a chapter",{len:112,once:1,item:"book",at:[5,55],up:[20,92],pose:f=>{const g=go(f,0,7)*(1-go(f,104,111)),k=go(f,8,20)*(1-go(f,92,106)),l=H1(lerp2(9,26,k),51),r=H2(48,
51);return{a1x:l.a1x*g,a1y:l.a1y*g,a2x:r.a2x*k,a2y:r.a2y*k,eye:k>.6?f>66&&f<84?"happy":"open":"calm",lx:k>.6?wave(f,2)>0?-1:1:0,ly:k>.4?1:0,mouth:k>.9&&f%10<4?.3:0}},held:(d,f)=>{const k=go(
f,8,20)*(1-go(f,92,106));book(d,lerp2(5,LAP[0],k),lerp2(55,LAP[1],k)-6*arc(k),go(f,20,30)*(1-go(f,82,92)),VIOLET,Math.max(ramp(f,40,50)%1,ramp(f,62,72)%1))}});const PINKS=[["#c2507\
a","#ff8fb4","#ffd0e0"],["#8a3558","#c2587e","#dc7a9c"]];add("paint","Toys and hobbies","Paints his own house",{len:152,once:1,stays:1,item:"brush",at:[2,55],pose:f=>{const k=go(f,
6,16)*(1-go(f,84,96)),t=ramp(f,18,80),w=go(f,116,146),s=Math.sin(f*.55);return{...mul(H1(14+5*s,lerp2(14,46,t)),k),...k<.02?{a1x:0,a1y:0}:{},eye:f>90&&f<140?"happy":"open",lx:f<86?
-1:0,ly:t>.5&&f<86?1:0,mark:X=>{f<18||X.repaint((x,y,n,sd)=>{const e=-4+38*t+x*7%5-2;return y>e&&t<1||w>0&&y<-4+40*w+x*5%4?0:PINKS[sd?1:0][n]})}}},held:(d,f,P)=>{if(f>7&&f<92){const[
x,y]=palm(P,0),k=Math.min(ramp(f,7,12),1-ramp(f,86,92));grow(d,k,x,y,l=>inFrame(x,y,.9,0,0,()=>{part(l,m=>rect(m,-1,-9,3,11),WOOD,{tidy:!1}),part(l,m=>rect(m,-3,-14,7,5),PINKS[0],{
tidy:!1})}))}},fx:(d,f)=>ITEMS.brush(d,2,55)}),add("stargaze","Toys and hobbies","Looks at the moon",{len:136,once:1,item:"scope",at:[4,55],pose:f=>{const k=go(f,8,24)*(1-go(f,112,
128));return{side:-1.4*k,in:0,...mul(H1(18,38),k),eye:k>.6?f>66&&f<100?"happy":"half":"open",lx:-1,ly:-1}},bg:(d,f)=>{const k=bump(f,26,44,100,118);if(k>.05){const y=lerp2(-6,-14,k);
grow(d,k,-14,y,l=>{part(l,m=>ell(m,-14,y,8,8),["#d9c98a","#fff6d8",WHITE]);for(const[a,b,r]of[[-17,-2,1.6],[-11,3,2],[-13,-5,1]])ell(l,a,y+b,r,r,"#e0d09a")}),twinkle(d,f,[[10,-16,0],
[30,-22,14],[58,-14,28],[74,2,40]],"#cdd8ff")}},fx:(d,f)=>ITEMS.scope(d,4,55)}),add("garden","Toys and hobbies","Waters the window box",{len:144,once:1,item:"can",at:[2,55],up:[24,
78],pose:f=>{const g=go(f,0,7)*(1-go(f,100,108)),k=go(f,8,24)*(1-go(f,78,96)),l=H1(lerp2(2,12,k)+.5,lerp2(55,42,k)-11/.8);return{a1x:l.a1x*g,a1y:l.a1y*g,eye:f>60&&f<136?"happy":"op\
en",ly:1,lx:-1,mark:f>18&&f<138?onWall(d=>{const u=Math.min(ramp(f,18,28),1-ramp(f,128,138)),k2=ramp(f,44,86);if(u<.5){const t=layer();flowerbox(t,OPX+6,SILL+8-12*ease(u*2),k2,11);
for(let y=OPY;y<SILL;y++)for(let x=OPX;x<OPX+OPW;x++){const i=(y+OY)*W+x+OX;t[i]&&(d[i]=t[i])}}else flowerbox(d,OPX+6,SILL-4+10*ease(u*2-1),k2,13)}):void 0}},held:(d,f,P)=>{const k=go(
f,8,24)*(1-go(f,78,96)),a=go(f,28,34)*(1-go(f,72,78)),x=lerp2(2,12,k),y=lerp2(55,42,k);if(inFrame(x,y,0,0,0,()=>whole(0,0,()=>{const l=layer();ITEMS.can(l,0,0);{const m=layer();ITEMS.
can(m,0,0),m.forEach((c,i)=>{c&&(d[i]=c)})}})),a>.9)for(let i=0;i<6;i++){const t=(f*2+i*5)%20/20;drop(d,lerp2(x+9,30+i%3*2,t),lerp2(y-9,45,t*t)-4*arc(t),i%2?"#8fd6ff":WHITE)}}}),add(
"locked","Toys and hobbies","Locks up, from the inside",{len:144,once:1,item:"key",at:[2,55],up:[20,124],pose:f=>{const g=go(f,0,7)*(1-go(f,136,143)),k=go(f,8,20)*(1-go(f,124,138)),
l=H1(lerp2(7,21,k),lerp2(51,47,k)),b=keys(f,[30,0],[38,1],[112,1],[122,0]),p=bump(f,58,64,76,80)+bump(f,90,95,100,104);return{a1x:l.a1x*g*(f>28&&f<124?0:1),a1y:l.a1y*g*(f>28&&f<124?
0:1),blind:b-.4*p,in:p>.1?5:0,eye:f<40?"happy":f<108?"wide":f<122?"open":"half",dx:f>80&&f<90?wave(f,16):0,lx:p?-1:0,ly:p?1:0}},held:(d,f)=>{const k=go(f,8,20)*(1-go(f,124,138));ITEMS.
key(d,lerp2(2,23,k),lerp2(55,53,k)-6*arc(k))},fx:(d,f)=>{f>60&&f<82&&says(d,0,-6,"THE KEY",Math.min(ramp(f,60,64),1-ramp(f,76,82))),bang(d,f-24,23,48,5)}}),add("welcome","With the \
others","Puts the mat out",{len:128,once:1,stays:1,item:"mat",at:[0,55],pose:f=>{const g=go(f,0,7)*(1-go(f,100,110)),w=f>22&&f<40?Math.sin(f*1.3)*3:0;return{...mul(H1(9+w,50),g*(1-
go(f,44,52))),eye:f>50&&f<118?"happy":"open",ly:f<48?1:0,lx:f<48?-1:0,...f>52&&f<100?mul(H1(6+3*Math.sin(f/2),22),bump(f,52,58,88,98)):{}}},bg:(d,f)=>{const k=f>62&&f<122;if(ITEMS.
mat(d,0,55),k){const x=keys(f,[62,-56],[80,-2],[98,-2],[120,-57]);baby(d,x,52,f,{kind:2,walk:f<80?1:f>98?-1:0,look:1,happy:f>80})}}}),add("bath","Toys and hobbies","Takes the duck \
in for a bath",{len:152,once:1,item:"duck",at:[2,55],up:[20,132],pose:f=>{const g=go(f,0,7)*(1-go(f,144,151)),k=go(f,8,22)*(1-go(f,128,144)),o=f>24&&f<128,l=H1(lerp2(7,29,k),lerp2(
51,45,k));return{under:1,a1x:o?0:l.a1x*g,a1y:o?0:l.a1y*g,in:o?2:0,eye:o?"happy":"open",front:f>24&&f<128?t=>{const h=Math.round(6*go(f,26,44)*(1-go(f,112,126)));if(h>0){win(t,0,18-
h,12,h,"#7cc7ff");for(let i=0;i<5;i++)ell(t,OPX+i*3,OPY+18-h,2,1.8+.5*Math.sin(f/5+i),i%2?WHITE:"#e4f4ff");if(h>3){const u=2+2*Math.sin(f/9);pic(t,u,18-h-4+Math.round(Math.sin(f/6)),
[".yy...","okyy..",".yyyyy",".yyyy."],{k:INK,o:"#ff8b3d"})}}}:void 0}},held:(d,f)=>{if(f<25||f>127){const k=go(f,8,22)*(1-go(f,128,144));grow(d,f>20&&f<132?.6:1,lerp2(2,36,k),lerp2(
55,44,k),l=>ITEMS.duck(l,lerp2(2,36,k),lerp2(55,44,k)-6*arc(k)))}},fx:(d,f)=>{if(f>40&&f<124)for(let i=0;i<5;i++){const t=(f+i*11)%44/44,r=1.4+i%3*.7;if(t<.92){const x=30+i*4+4*Math.
sin(t*6+i)-10*t,y=40-44*t;(y<20||x<24)&&(ell(d,x,y,r+.6,r+.6,"#8fd6ff"),ell(d,x,y,r-.2,r-.2,"#e4f4ff"))}}}}),add("gramophone","Toys and hobbies","Plays you a record",{len:144,once:1,
item:"record",at:[2,55],up:[20,123],pose:f=>{const g=go(f,0,7)*(1-go(f,136,143)),k=go(f,8,22)*(1-go(f,118,136)),o=f>30&&f<118,s=o?wave(f,2):0,l=H1(lerp2(7,29,k),lerp2(50,45,k));return{
under:1,a1x:o?0:l.a1x*g,a1y:o?0:l.a1y*g,side:1.6*s,in:o?1+.8*Math.sin(f/2):0,lean:2*s,eye:o?"happy":"open",...o?steps(f,.2,24,2):{}}},held:(d,f,P)=>housed(d,f,P,"record",[8,20,26],
[118,123,136]),fx:(d,f)=>{const k=go(f,20,32)*(1-go(f,112,122));k>.05&&grow(d,k,23,46,l=>{curve(l,[[27,47],[20,47],[17,42],[12,38]],3.4,5,INK),curve(l,[[27,47],[20,47],[17,42],[12,
38]],1.8,3.4,GOLD[1]),part(l,m=>{inFrame(8,34,-.75,0,0,()=>poly(m,[[-8,-5],[8,-5],[2,6],[-2,6]]))},GOLD,{tidy:!1})}),f>34&&f<114&&notes(d,f,-2,24,3)}});const KINDS=["paper","harbou\
r","barn","oak","plum"],baby=(d,x,y,f=0,o={})=>{if(x<BRINK)return come(d,x,(l,u)=>baby(l,u,y,f,{...o,walk:0,look:o.walk||o.look}));if(o.walk&&kit2.walked?.(o.kind,x,o.walk),!(o.walk?
o.walk>0:o.look>0))return little(d,x,y,f,o);const t=layer();little(t,x,y,f,o);const c=2*(Math.round(PX(at(Math.round(x),0)[0]))+OX);t.forEach((p,i)=>{const u=i%W,v=c-u;p&&v>=0&&v<W&&
(d[i-u+v]=p)})},trip=(s,e)=>s<1?1:e>0?-1:0,BRINK=-34,sink=(d,n,fn)=>{const t=layer();n=Math.round(n),fn(t);for(let y=0;y+n<=FLOOR+OY;y++)for(let x=0;x<W;x++){const c=y+n>=0&&t[y*W+
x];c&&(d[(y+n)*W+x]=c)}},come=(d,x,fn,from=BRINK)=>x>=from?fn(d,x):sink(d,(from-x)*1.1,l=>fn(l,from)),little=(d,x,y,f=0,o={})=>{const own2=COLOURS[LOOK.colour]?LOOK.colour:"paper",
k=(o.kind||0)%5,c=COLOURS[k?KINDS[k]===own2?"paper":KINDS[k]:own2],h=o.walk&&f%8<4?1:0,u=Math.round(o.up||0),n=o.hide||0;still(()=>whole(x,y,()=>{if(x=Math.round(x),y=Math.round(y)-
u,!o.fly)for(const i of[-4,2])rect(d,x+i-1,y-2+(o.walk&&i>0==f%8<4?-1:0),4,3,INK),rect(d,x+i,y-2+(o.walk&&i>0==f%8<4?-1:0),2,2,c.s[1]);const t=y-14-h,l=x-6;if(part(d,m=>{poly(m,[[l+
1,t+1],[l+3,t-1],[l+11,t-1],[l+12,t+1],[l+12,t+10],[l+9,t+12],[l+1,t+12]])},c.s,{tidy:!1}),rect(d,l,t,10,12,c.f[1]),rect(d,l,t,10,1,c.f[2]),rect(d,l,t+11,10,1,c.f[0]),rect(d,l+9,t,
1,12,c.f[0]),rect(d,l+2,t+2,6,8,INK),n<8){rect(d,l+2,t+3+n,6,Math.max(0,7-n),c.g[1]);const e=t+5+n;if(e<t+9)for(const i of[2,5])o.happy?(rect(d,l+i,e,3,1,INK),rect(d,l+i+1,e,1,1,c.
g[1]),rect(d,l+i+1,e-1,1,1,INK)):o.shut||f%60<3?rect(d,l+i,e+1,2,1,INK):(rect(d,l+i,e,3,2,WHITE),rect(d,l+i,e,1,2,INK))}if(o.arms)for(const i of[-2,11])rect(d,l+i,t+1,3,5,INK),rect(
d,l+i+(i<0?0:1)+(i<0?1:0)-(i<0,0),t+2,1,4,c.g[1]);o.gear?.(d,x,t)}))},hopIn=(d,P,j,x,fn)=>{const u=lerp2(x,MIDDLE,ease(ramp(j,0,.6))),v=j<.6?lerp2(55,SILLY-1,j/.6)-9*arc(j/.6):SILLY-
1+17*ramp(j,.6,1)**1.5,go2=l=>fn(l,u,v);j>.6?inOpening(d,P,go2):go2(d)},TEAM=[[0,0],[-15,1]];add("call","Using subagents","Has two small ones in there",{len:72,once:1,keep:1,pose:f=>{
const k=Math.max(bump(f,0,7,9,13),bump(f,22,29,31,35));return{in:12*k,eye:k>.3?"shut":"happy",lx:-1,ly:1,lean:2*k}},fx:(d,f)=>TEAM.forEach(([x,k],i)=>{const s=[31,9][i],t=ramp(f,s,
s+20);f>=s&&grow(d,.4+.6*clamp(t*1.6),lerp2(34,x,t),lerp2(42,55,t),l=>baby(l,lerp2(34,x,ease(t)),lerp2(43,55,t*t)-12*arc(t),f,{kind:k,fly:t<1}))})}),add("crew","Using subagents","G\
oes out with the whole street",{len:48,speed:WALK,keep:1,pose:f=>({...A.walk.pose(f),dx:-15,eye:"happy"}),fx:(d,f)=>[[60,0],[77,1]].forEach(([x,k],i)=>baby(d,x,55,f+i*3,{kind:k,walk:-1}))}),
add("teach","Using subagents","Teaches them hide and seek",{len:96,keep:1,pose:f=>{const k=bump(f,6,12,30,36);return{...H1(9,28+2*wave(f,2)),in:0,blind:.5*k,eye:k>.4?"shut":f>60?"h\
appy":"open",lx:-1,ly:1}},fx:(d,f)=>TEAM.forEach(([x,k],i)=>{const s=12+i*5,h=8*go(f,s,s+5)*(1-go(f,62+i*14,66+i*14));baby(d,x,55,f,{kind:k,hide:Math.round(h),up:3*arc(ramp(f,66+i*
14,74+i*14)),happy:f>66+i*14})})}),add("thanks","Using subagents","Gives them a sweet each",{len:80,once:1,keep:1,pose:f=>{const k=bump(f,2,8,44,54);return{...mul(H1(lerp2(12,2,bump(
f,24,28,32,38)),38),k),lx:-1,ly:1,eye:"happy",lean:2*k}},fx:(d,f)=>{TEAM.forEach(([x,k],i)=>{const t=ramp(f,54+i*2,79);baby(d,lerp2(x,-56,t),55,f,{kind:k,walk:t>0?-1:0,up:f<54&&f>20+
i*14&&f%10<5?2:0,happy:f>20+i*14});const s=8+i*16,g=ramp(f,s,s+12);if(f>=s&&g<1){const u=lerp2(10,x,g),v=lerp2(36,40,g)-8*arc(g);rect(d,u-3,v-1,7,3,INK),rect(d,u-1,v-2,3,5,INK),rect(
d,u-1,v-1,3,3,["#ff6b8a","#5bb8ff"][i]),rect(d,u-2,v,5,1,["#ffd0e0","#dff5ff"][i])}}),f>30&&f<70&&hearts(d,f,-6,34,3,32,10)}});const EXTRA={baby,KINDS};add("heropose","With the oth\
ers","Somebody is home",{len:88,once:1,pose:f=>{const k=go(f,2,16)*(1-go(f,72,86)),a=bump(f,12,22,60,72);return{dy:-7*arc(ramp(f,3,17)),light:k,...mul({...H1(8,6),...H2(62,40)},a),
eye:k>.5?"mad":"calm",lean:2*a}},bg:(d,f)=>rays(d,bump(f,14,20,66,74),38,26),fx:(d,f)=>{dust(d,f-17,36,18),f>14&&f<76&&twinkle(d,f,[[-4,26,0],[70,2,16],[78,30,34],[30,-12,28]])}});
const SQUEEZE=(d,x0,x1,y,f)=>{const w=(x1-x0)/7;part(d,l=>{for(let i=0;i<7;i++)poly(l,[[x0+i*w,y-8+i%2],[x0+(i+1)*w,y-8+(i+1)%2],[x0+(i+1)*w,y+8-(i+1)%2],[x0+i*w,y+8-i%2]])},["#8c1\
f2b","#cf3f45","#f0787a"],{tidy:!1});for(let i=1;i<7;i++)line(d,x0+i*w,y-7,x0+i*w,y+7,"#8c1f2b");for(const[x,s]of[[x0,-1],[x1,1]]){part(d,l=>rect(l,x+(s<0?-5:0),y-9,6,18),["#2b2938",
"#4a4866","#77759a"],{tidy:!1});for(let i=0;i<4;i++)rect(d,x+(s<0?-3:2),y-6+i*4,2,2,f>=0&&Math.floor(f/6)%4===i?"#ffd84d":WHITE)}},pulled=f=>5+4*Math.sin(TAU*f/32);add("squeeze","S\
mall moments","Plays the accordion",{len:128,keep:1,pose:f=>{const k=pulled(f);return{...H1(20-k,48),...H2(52+k,48),lean:2.5*Math.sin(TAU*f/32),dy:-1.25*Math.abs(Math.sin(TAU*f/16)),
eye:f>63&&f<96?"shut":"happy",side:Math.sin(TAU*f/32)}},fx:(d,f)=>notes(d,f,2,18,3),held:(d,f,P)=>SQUEEZE(d,22-pulled(f),50+pulled(f),48,f)}),add("squeeze-wait","With the others","\
Waits with his accordion",{len:96,keep:1,pose:f=>({...H1(18,48),...H2(54,48),lx:f>20&&f<48?1:f>60&&f<86?-1:0,eye:f%48>44?"shut":"open"}),held:d=>SQUEEZE(d,20,52,48,-1)});const POSED=(q,k)=>{
const r={};for(const n in q)typeof q[n]=="number"&&n in REST&&(r[n]=lerp2(REST[n],q[n],k));return r},bring=(id,thing,{low=2,n=38,ready=10,eye2="open"}={})=>({len:n,pose:f=>{const down=go(
f,0,5)*(1-go(f,12,18)),k=go(f,19,27),q=A[id].pose(0,{});return{...POSED(q,k),in:Math.max(18*down,(q.in||0)*k),side:down>.9?1.6*Math.sin(f*1.7):(q.side||0)*k,z1:q.z1,reach:f>11?1:0,
eye:k>.8?q.eye||eye2:f>13?"happy":"open",lx:f>18?-1:0,ly:0}},held:(d,f,P)=>{if(f<12)return;const[px,py]=palm(P,0),t=go(f,19,24),x=lerp2(MIDDLE,px,t),y=lerp2(SILLY-low+18*(1-go(f,12,
18)),py,t),draw2=l=>thing(l,x,y,go(f,n-1-ready,n-1),0,P);f<19?inOpening(d,P,draw2):draw2(d)}}),CRASH=["CRASH","CLANG","BONK"],toss=(id,thing,{ready=7,word:w=0,soft:soft2=!1}={})=>({
len:soft2?24:44,pose:f=>{const q=A[id].pose(A[id].len-1,{}),k=1-go(f,ready,ready+7),j=!soft2&&f>22&&f<30?Math.sin(f*2.4):0;return{...POSED(q,k),z1:q.z1,reach:1,dx:j,eye:f<ready?q.eye||
"open":f<22||soft2?"happy":f<34?"wide":f<40?"shut":"calm",lx:f>22&&f<40&&!soft2?1:0,ly:f>22&&f<34&&!soft2?1:0,side:-1.5*bump(f,22,25,34,40)*(soft2?0:1)}},held:(d,f,P)=>{const t=go(
f,ready,ready+7),g=ramp(f,ready+7,ready+13);if(g>=1)return;const[px,py]=palm(P,0),x=lerp2(px,MIDDLE,t),y=lerp2(py,SILLY-8,t)-5*arc(t)+26*g*g,draw2=l=>thing(l,x,y,1-go(f,0,ready),0,
P);g>0?inOpening(d,P,draw2):draw2(d)},fx:(d,f)=>{!soft2&&f>21&&f<38&&says(d,4,-6,CRASH[w],Math.min(ramp(f,21,24),1-ramp(f,34,38)))}}),again=(id,m)=>{Object.assign(A[id],m)},cloth=(d,x,y,u,f)=>{
const s=Math.cos(f*1.1)*4*u,h=5+7*u;part(d,m=>poly(m,[[x-4,y-1],[x+3,y-1],[x+4+u+s*.5,y+h-1],[x-4-2*u+s,y+h]]),["#c98a1b","#ffd84d","#fff0ae"],{tidy:!1}),rect(d,x-2,y+2,2,2,"#ff6b5\
a"),u>.5&&rect(d,x+1+s*.3,y+7,2,2,"#ff6b5a")};add("dusting","Small moments","Shakes out the duster",{len:56,once:1,pose:f=>({...H1(4,34+5*Math.sin(f*1.1)*ramp(f,0,6)*(1-ramp(f,50,55))),
eye:f>8&&f<46?"shut":"open",lean:2}),held:(d,f,P)=>cloth(d,...palm(P,0),1,f),fx:(d,f)=>{if(f>4&&f<54)for(let i=0;i<7;i++){const t=(f+i*5)%20/20;f-t*20>3&&ell(d,2-14*t-i%3*2,40+8*(hash(
i)-.5)+8*t,1.6*(1-t*.6),1.4*(1-t*.6),i%2?"#c9cbe6":"#a09ab0")}}}),again("dusting",{intro:bring("dusting",cloth,{low:6}),outro:toss("dusting",cloth,{soft:!0})});{const SNOWS=["#b9cd\
f2","#e6f0ff",WHITE],spade=(d,x,y,a,load)=>inFrame(x,y,a,0,0,()=>{part(d,l=>rect(l,-1,-11,2,15),WOOD,{tidy:!1}),part(d,l=>{rect(l,-3,3,7,6),rect(l,-2,9,5,1)},GREY,{tidy:!1}),load&&
part(d,l=>ell(l,.5,4,4,2.8),SNOWS,{tidy:!1})}),heap=(d,k)=>{if(k<.04)return;const n=Math.max(1,Math.round(9*k));part(d,l=>{for(let r=0;r<n;r++){const w=Math.round(12*Math.sqrt(k)*Math.
sqrt(1-(r/n)**2));rect(l,4-w,56-r,2*w+1,1)}},SNOWS,{tidy:!1})},left=f=>f<92?1-.333*(go(f,8,13)+go(f,35,40)+go(f,62,67)):ramp(f,92,95),dig=f=>{const t=f<81?f%27:0,down=bump(t,1,7,12,
18),up=bump(t,12,18,21,26);return{x:lerp2(lerp2(8,5,down),1,up),y:lerp2(lerp2(38,44,down),28,up),a:lerp2(lerp2(.1,.35,down),1.15,up),load:t>10&&t<19,t}},cap=(d,P,o,k)=>{if(onHat(o)||
k<.15)return;const[cx,cy]=crown(P);part(d,l=>{rect(l,cx-11,cy-2-3*k,28,1+3*k),rect(l,cx-8,cy-3-3*k,20,2)},SNOWS,{tidy:!1})};add("shovel","In winter","Clears the path",{len:116,once:1,
pose:f=>{const g=dig(f),hit=f>91;return{...H1(g.x,g.y),z1:1,lx:-1,ly:f<86?1:f<91?-1:1,lean:g.t>6&&g.t<18?-2:0,dy:f>91&&f<95?-1.5:0,eye:hit?f<99?"wide":f<110?"mad":"calm":f>72?"happ\
y":"open"}},bg:(d,f)=>heap(d,left(f)),held:(d,f,P)=>{const g=dig(f);spade(d,...palm(P,0),g.a,g.load)},fx:(d,f,P,o)=>{cap(d,P,o,f<86?ramp(f,-30,70):0);const t=f%27;if(f<81&&t>17)for(let i=0;i<
5;i++){const u=(t-17)/10,x=-6-(16+5*i)*u,y=30+i-14*arc(u)+24*u*u;y<55&&ell(d,x,y,2.2-i*.25,2-i*.25,i%2?WHITE:"#dbe8ff")}if(f>=86&&f<93){const u=(f-86)/7;part(d,l=>{ell(l,lerp2(24,5,
Math.sqrt(u)),lerp2(11,50,u*u),9,3.5)},SNOWS,{tidy:!1})}f>91&&dust(d,f-86-6,5,6)}}),again("shovel",{intro:{...bring("shovel",(d,x,y,u)=>spade(d,x,y,.1*u),{low:2}),bg:(d,f)=>heap(d,
ramp(f,2,34)),fx:(d,f,P,o)=>{cap(d,P,o,.3*ramp(f,4,38));for(let i=0;i<12;i++){const y=-28+(f*2.2+hash(i)*90)%90;f<36&&y<54&&y>-28+1.2*f&&rect(d,-30+100*hash(i+9)+2*Math.sin(f/5+i),
y,1,1,WHITE)}}},outro:{...toss("shovel",(d,x,y)=>spade(d,x,y,.1),{word:1}),bg:(d,f)=>heap(d,1-ramp(f,14,43))}})}const CRATES=[["#8a5a3b","#c98f56","#ecc08a"],BLUE,["#a02a4a","#dc4a\
6c","#ff93a8"]],walkBox=(d,x,y,i,walk,f)=>{if(x<BRINK)return come(d,x,(l,u2)=>walkBox(l,u2,y,i,!1,f));const u=Math.round(PX(x)),v=Math.round(PY(y));for(const s of[0,1]){const up=walk&&
f%8<4==!!s?1:0;pixels(()=>{rect(d,u-3+s*5,v-2-up,3,3,INK),rect(d,u-2+s*5,v-2-up,1,2,CRATES[i%3][0])})}crate2(d,x,y-2-(walk&&f%4<2?.6:0),CRATES[i%3],1)},QUEUE=(d,f,at0=0)=>{const g=f%
24,n=Math.floor(f/24),on=g>13&&g<24;for(let i=0;i<3;i++)walkBox(d,-16-i*13+13*go(g,14,24)-at0,55,n+1+i,on||at0>0,f)};add("unpack","Loading a model","The boxes let themselves in",{len:72,
pose:f=>{const g=f%24,k=bump(g,0,5,9,14),s=3*Math.sin(g*.9);return{...mul(H1(10+s,30),k),in:4*bump(g,12,14,16,21),eye:g<12?"open":"happy",lx:-1,ly:g<12?1:0}},bg:(d,f)=>QUEUE(d,f),fx:(d,f,P)=>{
const g=f%24,n=Math.floor(f/24),t=ramp(g,2,13);if(g>13)return;const x=lerp2(-3,MIDDLE,go(t,0,.8)),y=t<.75?lerp2(55,SILLY,t/.75)-16*arc(t/.75*.8)+t/.75*10*.64:SILLY+18*ramp(t,.75,1),
fn=l=>walkBox(l,x,y,n,!1,0);t<.75?fn(d):inOpening(d,P,fn)}}),again("unpack",{intro:{len:36,pose:f=>({eye:f<20?"open":"happy",lx:-1,ly:1,...mul(H1(7+3*Math.sin(f*.7),24),bump(f,4,10,
24,33))}),bg:(d,f)=>{QUEUE(d,0,36*(1-ramp(f,0,35))),walkBox(d,-3-36*(1-ramp(f,0,35)),55,0,f<35,f)}},outro:{len:30,pose:f=>({eye:"happy",lx:-1,ly:1,...mul(H1(7+3*Math.sin(f*.7),24),
bump(f,2,8,18,27))}),bg:(d,f)=>{const t=ramp(f,2,29);for(let i=0;i<4;i++)walkBox(d,-3-i*13-46*t,55,i,t<1,f)}}});const pileOf=(d,k,f)=>{if(k<.1)return;const w=6*k;if(part(d,l=>poly(
l,[[35-w,53],[35+w,53],[32.5+w*.9,57],[30-w,57]]),["#d9cfae",PAPER,WHITE],{tidy:!1}),k>.8)for(let i=0;i<2;i++)rect(d,28+i*2-(f>>3&1),54+i*2,5-i,1,"#8f8bb8")},typed=(f,n)=>({a1y:5*tap(
f,n),a2y:5*tap(f+n/2,n),in:1,ly:1}),PAPERS=(id,n)=>({intro:{len:34,pose:f=>{const c=bump(f,1,6,11,16),j=f>7&&f<11?.8*Math.sin(f*3):0;return{...f<17?mul({...H1(33+j,50),...H2(39-j,50)},
c):typed(f,n),in:1,eye:f>6&&f<12?"shut":"open",ly:f>16?1:0,mark:PAGE(Math.round(7*ramp(f,17,28)),0)}},fx:(d,f)=>pileOf(d,ramp(f,27,33),0)},outro:{len:24,pose:f=>{const t=ramp(f,2,14);
return{in:1+2*(f%4<2?1:0)*(t<1?1:0),eye:f<16?"mad":"happy",a1y:f<15&&f%6<3?4:0,a2y:f<15&&f%6>2?4:0,ly:f<15?1:0,mark:PAGE(Math.round(7*(1-ramp(f,7,15))),f)}},fx:(d,f)=>pileOf(d,1-ramp(
f,1,7),f)}});add("work","Writing the answer","Prints it out as he goes",{pose:f=>({...typed(f,8),lx:f%24<12?-1:0,eye:f%48===30?"shut":"open",mark:PAGE(7,-f/4)}),fx:(d,f)=>pileOf(d,
1,f)}),again("work",PAPERS("work",8));const LYING=i=>[13+i*6,57-3*(i%2)],sheetOn=(d,i)=>{const[x,y]=LYING(i),u=x-5;part(d,l=>poly(l,[[u,y-3],[u+10,y-4],[u+9,y],[u-1,y]]),["#d9cfae",
PAPER,WHITE],{tidy:!1}),rect(d,u+2,y-2,4,1,"#8f8bb8")},GARDEN=(d,f)=>{for(let i=0;i<5;i++){const s=2+i*6,t=ramp(f,s,s+9),[x,y]=LYING(i);t>=1?sheetOn(d,i):f>s&&sheetAt(d,lerp2(24,x,
t),lerp2(44,y-2,t*t)-16*arc(t),2.6*Math.sin(t*9)*arc(t))}};add("rush","Writing the answer","Buries the garden in it",{pose:f=>({...typed(f,4),in:1+(f%4<2?0:1),eye:"mad",mark:PAGE(7,
-f/1.5)}),fx:(d,f)=>{GARDEN(d,99);for(let i=0;i<3;i++){const t=(f+i*16)%48/40,[x,y]=LYING(i);t<1&&t>.02&&sheetAt(d,lerp2(24,x,t),lerp2(44,y-2,t*t)-26*arc(t),2.6*Math.sin(t*9)*arc(t))}}}),
again("rush",{intro:{len:36,pose:f=>({...typed(f,4),in:1+(f%4<2?0:1),eye:"mad",mark:PAGE(Math.round(7*ramp(f,24,35)),-f/1.5)}),fx:GARDEN},outro:{len:40,pose:f=>({...mul(H1(lerp2(4,
26,f%6/5),44),bump(f,0,3,30,36)),in:f%6>3&&f<32?2:0,eye:f<30?"open":"happy",lx:-1,ly:1,mark:PAGE(Math.round(7*(1-ramp(f,0,6))),0)}),fx:(d,f)=>GARDEN(d,34*(1-ramp(f,2,33)))}});const sheetHung=(d,u,v,i)=>{
part(d,l=>rect(l,u-5,v+1,11,13),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let j=0;j<4;j++)rect(d,u-3,v+4+j*2,7-(i+j*3)%4,1,"#8f8bb8");rect(d,u,v-1,1,4,"#ff6b5a")},POLE=(d,k)=>{const x=lerp2(
24,-33,k);part(d,l=>rect(l,x,13,30-x,2),WOOD,{tidy:!1}),part(d,l=>ell(l,x,16,2.4,2.4),GREY,{tidy:!1}),curve(d,[[x,18],[lerp2(24,-14,k),18+4*k],[lerp2(24,4,k),18+4*k],[23,18]],1,1,"\
#dcd8f0")},hangs=u=>18+3*arc(clamp((u+34)/56))-.5*Math.max(0,-30-u),LINE=(d,s,n,g=-1)=>{for(let i=0;i<4;i++){const u=26-i*20-s;if(!(u>=24))if(i<3||g<0)u>-52&&sheetHung(d,u,hangs(Math.
max(u,-30)),n+9-i);else{const t=ramp(g,0,28);t<1&&sink(d,16*ramp(t,.75,1),l=>inFrame(-33+3*Math.sin(t*9),lerp2(hangs(-30),42,ramp(t,0,.8)),.4*Math.sin(t*9),0,0,()=>sheetHung(l,0,0,
n+6)))}}};add("scribe","Writing the answer","Hangs the pages out to dry",{len:64,pose:f=>{const g=f%32;return{...H1(lerp2(18,6,go(g,2,18))+12*go(g,20,32),21),eye:g>20?"open":"happy",
lx:-1,ly:-1,lean:2*bump(g,4,12,16,26)}},bg:(d,f)=>{POLE(d,1),LINE(d,20*go(f%32,2,18),Math.floor(f/32),f%32)}}),again("scribe",{intro:{len:44,pose:f=>({...mul(H1(18,21),go(f,1,7)),...f>
6&&f<40?H1(18-8*bump(f%12,0,4,6,11),21):{},eye:f>12?"happy":"open",lx:-1,ly:-1}),bg:(d,f)=>{POLE(d,go(f,5,18)),f>14&&LINE(d,-60*(1-go(f,14,43)),0)}}});const TORCH=(f,on)=>t=>{const x=5.5+
4.5*Math.sin(TAU*f/48),y=9+5*Math.sin(TAU*f/96*3);win(t,0,0,12,18,"#0b0910");const m=layer(),s=layer();on&&ell(m,OPX+x,OPY+y,5,5,1),win(s,0,0,12,18,"#4a4032"),win(s,0,5,12,1,"#8a5a\
3b"),win(s,0,12,12,1,"#8a5a3b"),[[0,2,"#ff5d73"],[2,1,"#5bb8ff"],[4,2,"#ffd84d"],[8,1,"#5de08a"],[10,2,"#b496f5"]].forEach(([u,v,c])=>win(s,u,v,2,5-v,c)),win(s,1,8,4,4,"#c9653f"),win(
s,7,9,3,3,"#c3cae0"),win(s,2,14,3,4,"#ffd84d"),win(s,8,15,3,3,"#ff9dbd"),m.forEach((c,i)=>{c&&s[i]&&(t[i]=s[i])});const e=Math.round((x-5.5)/4);for(const u of[1,6]){const b=f%48>44;
win(t,u+e,b?15:13,3,b?1:3,WHITE),b||win(t,u+1+e,14,1,2,INK)}},flick=(f,a)=>3*bump(f,a-2,a,a+1,a+4);add("torch","Using tools","Looks for it in the dark",{len:96,pose:f=>({noarms:1,show:TORCH(
f,1)})}),again("torch",{intro:{len:26,pose:f=>f<8?{a2y:flick(f,7),lx:1,eye:"open"}:{noarms:1,show:TORCH(0,f>19)}},outro:{len:24,pose:f=>f<9?{noarms:1,show:TORCH(95,0)}:{a2y:flick(f,
9),lx:f<14?1:0,eye:f<12?"shut":"happy"}}});const TOME=["#2c7a4b","#46b06a","#8fdc95"],tome=(d,x,y,u,f)=>book(d,x,y,u,TOME,(f%48-11)/11),LAP=[MIDDLE,UY(SILL+6)],bookPose=f=>{const g=f%
48;return{...H1(...g<6?[lerp2(26,33,arc(g/6)),lerp2(51,47,arc(g/6))]:g<24?[lerp2(47,25,go(g,10,22))-(g<10?21*(1-go(g,6,10)):0),50-3*arc(clamp((g-10)/12))]:[26,51]),...H2(48,51),z1:1,
eye:g<6?"half":g>40&&f>48?"happy":"open",lx:g<24?g<11?1:-1:g%12<6?-1:1,ly:1,mouth:g>24&&g%8<3?.3:0}};add("read","Using tools","Looks it up in a dusty old book",{len:96,keep:1,pose:bookPose,
held:(d,f)=>tome(d,...LAP,1,f)}),again("read",{intro:{len:46,pose:f=>{const down=go(f,0,5)*(1-go(f,11,17)),k=go(f,18,24),q=bookPose(0),b=bump(f,25,28,32,34);return{...POSED(q,k),in:18*
down+1*b,side:down>.9?1.6*Math.sin(f*1.7):0,reach:f>10?1:0,mouth:b,eye:b>.3?"shut":f>33?"open":"calm",ly:f>17?1:0}},held:(d,f,P)=>{if(f<11)return;const t=go(f,18,24),fn=l=>tome(l,LAP[0],
lerp2(SILLY-1+14*(1-go(f,11,17)),LAP[1],t),ramp(f,36,45),0);f<18?inOpening(d,P,fn):fn(d)},fx:(d,f)=>{if(f>27&&f<45)for(let i=0;i<9;i++){const t=ramp(f,27+i%3,38+i%5);t>0&&t<1&&ell(
d,34+(hash(i)-.6)*40*t,44-12*t*hash(i+4),2.2*(1-t*.7),2*(1-t*.7),i%2?"#c9cbe6":"#a09ab0")}}},outro:{len:34,pose:f=>{const k=1-go(f,12,18),s=f>6&&f<10;return{...mul({...H1(26,51),...H2(
48,51)},k),in:18*bump(f,16,20,24,31),eye:s?"wide":f<12?"shut":"happy",dx:s?.8*Math.sin(f*3):0,ly:f<8?1:0,reach:f<18?1:0}},held:(d,f,P)=>{const t=go(f,10,14),g=ramp(f,14,20);if(g>=1)
return;const fn=l=>tome(l,LAP[0],lerp2(LAP[1],SILLY-1,t)+16*g,1-ramp(f,3,7),0);g>0?inOpening(d,P,fn):fn(d)},fx:(d,f)=>{if(bang(d,f-6,MIDDLE,48,12),f>6&&f<20)for(let i=0;i<6;i++){const t=ramp(
f,6,15+i);t<1&&ell(d,MIDDLE+(i-2.5)*6*t,46-9*t*hash(i),2*(1-t*.7),1.8*(1-t*.7),"#c9cbe6")}}}});const DROPS=[[-3,53],[-10,52],[-17,53]],magnet=(d,x,y)=>inFrame(x,y,0,0,0,()=>{part(d,
l=>{rect(l,-5,-3,4,8),rect(l,2,-3,4,8),rect(l,-5,-6,11,4)},REDS,{tidy:!1}),rect(d,-5,3,4,2,"#e8eaf5"),rect(d,2,3,4,2,"#e8eaf5")}),STUCK=[[-5,9,.3],[1,11,-.1],[6,9,-.4]],magPos=f=>{
const t=go(f,58,66)*(1-go(f,82,90));return[lerp2(MIDDLE,7,t),lerp2(SILLY-7+20*(1-go(f,50,57))+24*go(f,90,95),32,t)]};add("toolbox","Using tools","Cannot find the right one",{len:104,
pose:f=>{const g=f<36?f%12:0,[x,y]=magPos(f),h=f>57&&f<90;return{in:f<36?12+5*Math.sin(TAU*f/12)*go(f,0,4)-12*(1-go(f,0,6)):18*(f<90?1-go(f,50,57):0)*go(f,36,42)+12*(1-go(f,36,42))+
12*bump(f,89,94,97,103),side:f<50?1.5*Math.sin(f)*go(f,0,6):0,...h?H1(x,y-6):{},reach:h?1:0,eye:h?f>72?"happy":"mad":"open",lx:h?-1:0,ly:h?1:0,dy:f>68&&f<80&&f%5<2?-.8:0}},fx:(d,f,P)=>{
const m=magPos(f),all=l=>{for(let i=0;i<3;i++){const s=6+i*12,t=ramp(f,s,s+13),b=69+i*4,r=ramp(f,b,b+5),D=DROPS[i],S=[m[0]+STUCK[i][0],m[1]+STUCK[i][1]];r>0&&tool(l,i,lerp2(D[0],S[0],
r*r),lerp2(D[1],S[1],r*r),lerp2(8+i,STUCK[i][2]+Math.round((8+i)/TAU)*TAU,r))}f>49&&f<96&&magnet(l,...m)};for(let i=0;i<3;i++){const s=6+i*12,t=ramp(f,s,s+13),b=69+i*4,D=DROPS[i];if(f<
s||f>b)continue;const fn=l=>tool(l,i,lerp2(MIDDLE,D[0],t),lerp2(SILLY+4,D[1],t*t)-34*arc(t),t*(8+i));t<.16?inOpening(d,P,fn):fn(d),t>=1&&f<s+20&&dust(d,f-s-13,D[0],4)}f<58||f>89?inOpening(
d,P,all):all(d)}});const hammerAt=(d,x,y,a,nail)=>inFrame(x,y,a,0,0,()=>{part(d,l=>rect(l,-1,-10,2,13),WOOD,{tidy:!1}),part(d,l=>rect(l,-4,-13,9,4),GREY,{tidy:!1}),nail&&rect(d,5,-12,
3,1,GREY[2])}),swing=f=>bump(f%12,4,7,8,12);add("hammer","Using tools","Nails down what is loose",{len:48,pose:f=>{const k=swing(f);return{...H1(lerp2(4,12,k),lerp2(16,27,k)),z1:1,
eye:k>.5?"shut":"open",lx:-1,lean:1.5*k}},held:(d,f,P)=>hammerAt(d,...palm(P,0),lerp2(-.7,.7,swing(f))),fx:(d,f)=>{rect(d,18,20,4,1,GREY[2]),f%12>=7&&f%12<11&&bang(d,f%12-7,18,21,5)}});
{const B2=bring("hammer",()=>{},{n:40}),T=toss("hammer",(d,x,y,u)=>hammerAt(d,x,y,lerp2(.3,-.7,u)),{word:1}),nail=(d,x,y,a)=>inFrame(x,y,a,0,0,()=>rect(d,0,0,4,1,GREY[2]));again("h\
ammer",{intro:{...B2,held:(d,f,P)=>{if(f<12)return;const[px,py]=palm(P,0),t=go(f,19,24),x=lerp2(MIDDLE,px,t),y=lerp2(SILLY-3+18*(1-go(f,12,18)),py,t),fn=l=>hammerAt(l,x,y,lerp2(.3,
-.7,t),f<29);f<19?inOpening(d,P,fn):fn(d)},fx:(d,f,P)=>{if(f<29)return;const t=ramp(f,29,34),[x,y]=palm(P,0);nail(d,lerp2(x-4,18,t),lerp2(y-13,20,t)-5*arc(t),6*(1-t)),bang(d,f-34,18,
20,4)}},outro:{...T,fx:(d,f,P)=>{T.fx(d,f);const t=ramp(f,1,9),g=ramp(f,9,13),fn=l=>nail(l,lerp2(18,MIDDLE-2,t),lerp2(20,SILLY-6,t)-9*arc(t)+14*g,7*t);g<1&&(g>0?inOpening(d,P,fn):fn(
d))}}})}again("bell",{held:(d,f,P)=>bellAt(d,...palm(P,0),.6*Math.cos(f*.8)*(1-go(f,40,44)*(1-go(f,58,63)))),intro:bring("bell",(d,x,y,u)=>bellAt(d,x,y,.6*u),{low:14,n:32,ready:6}),
outro:toss("bell",(d,x,y)=>bellAt(d,x,y,.6),{ready:2,word:1})});const signAt=(d,x,y,u,t="OK?",c="#5b55a0")=>{const L=Math.round(3+11*ramp(u,0,.5)),k=ramp(u,.5,1);part(d,l=>rect(l,x-
1,y-L,2,L+5),WOOD,{tidy:!1}),whole(x,y-L,()=>{const a=Math.round(x),v=Math.round(y-L);part(d,l=>rect(l,a-1,v-11,11,13),["#d9cfae",PAPER,WHITE],{tidy:!1});const w=Math.round(11*Math.
abs(2*k-1));k<.5?w&&part(d,l=>rect(l,a-1,v-11,w,13),["#b9b2af","#d9cfae",PAPER],{tidy:!1}):(w>1&&part(d,l=>rect(l,a-w,v-11,w+10,13),["#d9cfae",PAPER,WHITE],{tidy:!1}),k>.9&&word(d,
a-7,v-7,t,c))})};again("sign",{held:(d,f,P)=>signAt(d,...palm(P,0),1,f%64<32?"OK?":"HEY",f%64<32?"#5b55a0":"#d62f3f"),intro:bring("sign",(d,x,y,u)=>signAt(d,x,y,u),{low:5,n:44,ready:18}),
outro:toss("sign",(d,x,y,u)=>signAt(d,x,y,u,"HEY","#d62f3f"),{ready:14,word:2})});const flagAt=(d,x,y,u,f=0)=>{const L=Math.round(8+22*ramp(u,0,.5)),n=Math.round(20*ramp(u,.45,1)),
w=q=>n>6?1.4*Math.sin(f/3-q/3):0,roll=n<18;if(part(d,l=>rect(l,x-1,y-L,2,L+4),WOOD,{tidy:!1}),ell(d,x,y-L-1,1.6,1.6,REDS[1]),n>0){part(d,m=>{for(let q=0;q<n;q++)rect(m,x-2-q,y-L+1+
w(q),1,11)},["#c9cbe6",WHITE,WHITE],{tidy:!1});for(let q=0;q<n;q++)for(let r=0;r<3;r++)(r+(q>>2))%2&&rect(d,x-2-q,y-L+1+r*4+w(q),1,r<2?4:3,INK)}roll&&part(d,l=>rect(l,x-4-n,y-L+(u<
.1?0:1),4,Math.min(11,L+2)),["#8f8bab","#c9cbe6",WHITE],{tidy:!1})};add("flag","Done","Puts the flag out",{len:56,once:1,pose:f=>({...H1(8,26),eye:"happy",dy:-3*arc(ramp(f,4,12))-3*
arc(ramp(f,12,20))}),held:(d,f,P)=>flagAt(d,...palm(P,0),1,f),fx:(d,f,P)=>{const[x,y]=palm(P,0);confetti(d,f,x,y-32,5)}}),again("flag",{intro:bring("flag",(d,x,y,u)=>flagAt(d,x,y,u,
0),{low:4,n:46,ready:20}),outro:toss("flag",(d,x,y,u)=>flagAt(d,x,y,u,0),{ready:12,soft:!0})});const scissorsAt=(d,x,y,o)=>{for(const s of[-1,1])line(d,x,y,x+9,y+s*5*o,INK,2.4),line(
d,x,y,x+9,y+s*5*o,GREY[2],1);part(d,l=>{ell(l,x-2,y-3,1.8,1.8),ell(l,x-2,y+3,1.8,1.8)},REDS,{tidy:!1})};add("ribbon","Done","Declares it open",{len:120,once:1,keep:1,pose:f=>{const a=go(
f,0,3)*(1-go(f,15,20)),k=bump(f,36,42,54,60),z=bump(f,60,66,84,92);return{in:18*bump(f,18,23,27,33),...mul(H2(lerp2(UX(OPX+1),UX(HX+HW+2),go(f,2,14)),49),a),...mul(H1(24,47),k),...f>
59?mul(UP,z):{},reach:f>28&&f<60?1:0,dy:-5*arc(ramp(f,62,72)),eye:f>52&&f<100?"happy":"open",ly:f<50?1:0,lx:f<14?1:0}},mark:void 0,fx:(d,f,P)=>{const l=UX(OPX-1),r=UX(HX+HW+1),y=47+
P.dy,k=go(f,2,14),cut=f>49,t=go(f,50,60),away2=go(f,98,114),ribbon=(x,n,a)=>inFrame(x,y,a,0,0,()=>{n>.5&&(rect(d,0,0,n,4,INK),rect(d,0,1,n,2,"#e0303e"))});if(!cut)ribbon(l,(r-l)*k,
0),k>.98&&part(d,m=>{ell(m,40,47,2.4,2),ell(m,45,47,2.4,2),rect(m,41,47,3,6)},REDS,{tidy:!1});else for(const s of[0,1]){const n=(r-l)*(s?.55:.45)*(1-away2),w=.12*Math.sin(f/4)*t;ribbon(
s?r:l,n,s?Math.PI-1.4*t+w:1.4*t+w)}},held:(d,f,P)=>{if(f<27||f>66)return;const[px,py]=palm(P,0),t=go(f,34,40)*(1-go(f,56,61)),o=f>42&&f<51?Math.abs(Math.sin(f*.9)):.15,x=lerp2(MIDDLE-
3,px,t),y=lerp2(SILLY-6+18*(1-go(f,27,33))+20*go(f,61,66),py,t),fn=l=>scissorsAt(l,x,y,o);t<.05?inOpening(d,P,fn):fn(d)}}),add("party","Done","Throws confetti out of the window",{len:64,
once:1,pose:f=>{const g=f<44?f%22:99,h=g>4&&g<17?arc((g-4)/13):0,c=g<6?arc(g/6):g>15&&g<22?arc((g-15)/7):0;return{dy:-15*h,sq:.16*c-.07*h,in:9*c,...mul(UP,h*1.1>1?1:h*1.1),...h?feet(
0,1.5):{},eye:f<54?"happy":"calm",face:0}},fx:(d,f)=>{dust(d,f-17,36,14),dust(d,f-39,36,14);for(const s of[10,32])for(const[x,y]of[[4,6],[70,6]])confetti(d,f,x,y,s)}});const popUp=(d,x,y)=>whole(
x,y,()=>{part(d,m=>rect(m,x-6,y-5,13,12),["#c9cbe6","#f3f5fb",WHITE],{tidy:!1}),rect(d,x-6,y-5,13,3,"#c21f2b"),rect(d,x+4,y-4,1,1,WHITE),rect(d,x-4,y,9,1,"#8f8bb8"),rect(d,x-4,y+2,
5,1,"#8f8bb8")});again("error",{keep:1,fx:(d,f,P)=>{for(let i=0;i<4;i++){const s=18+i*9,t=go(f,s,s+9)*(1-go(f,68+i*3,76+i*3));if(t<.01)continue;const x=lerp2(MIDDLE,4-i*6,t),y=lerp2(
40,26+i*6,t)-8*arc(t),fn=l=>grow(l,lerp2(.7,1,clamp(t*2)),x,y,m=>popUp(m,x,y));t<.15?inOpening(d,P,fn):fn(d)}}}),again("sleep",{intro:{len:52,pose:f=>({by:5*go(f,34,44),in:3*go(f,40,
50),side:1.5*(bump(f,13,17,20,24)-bump(f,1,5,9,13)),lx:f<13?-1:f<25?1:0,eye:f<25?"open":f<36?"half":"shut",mouth:1.1*bump(f,25,29,33,37),...mul(H2(47,20),bump(f,34,38,43,48)),blind:keys(
f,[38,0],[43,.55],[46,.3]),a1y:2*go(f,44,50),...f>48?{a2y:2}:{}})},outro:{len:1,pose:()=>A.sleep.pose(95)}});const upstairs=f=>t=>{win(t,0,8,12,10,"#24203a"),win(t,1,11,10,5,"#5a4a\
a0"),win(t,1,10,4,3,"#f3f5fb");const b=f%48<24?0:1;win(t,4,9-b+1,7,4+b,"#7a68c8"),win(t,1,9,4,2,LOOK&&(COLOURS[LOOK.colour]||COLOURS.paper).g[1]),win(t,0,16,12,1,"#8a5a3b"),win(t,8,
2,3,3,"#ffe9a0"),win(t,9,2,3,2,"#17131f")};again("nightcap",{intro:{len:44,pose:f=>({by:5*go(f,6,14),blind:keys(f,[4,0],[10,1],[32,1],[42,0]),eye:f<5?"half":"shut",light:f>14?.5:0,
...mul(H2(47,20),bump(f,0,4,9,13)),...f>12?{in:18,noarms:1,show:upstairs(f)}:{}})},outro:{len:1,pose:()=>A.nightcap.pose(95)}});const plateAt=(d,x,y)=>{part(d,l=>ell(l,x-4,y-3,6.5,
2.4),["#c9cbe6","#f3f5fb",WHITE],{tidy:!1}),ell(d,x-4,y-3.4,3.8,.9,"#c9cbe6")};again("beg",{held:(d,f,P)=>plateAt(d,...palm(P,0)),intro:bring("beg",(d,x,y,u,f,P)=>plateAt(d,x+4*(1-
go(P._.g,19,24)),y),{low:1,n:28,ready:2}),outro:toss("beg",(d,x,y)=>plateAt(d,x+2,y),{ready:1})});const LARDER=f=>t=>{win(t,0,0,12,18,"#3a2c24");for(const y of[5,11])win(t,2,y,10,1,
"#8a5a3b");win(t,9,3,1,2,"#ffd84d"),pic(t,8,7,[".d..","dgd.",".d.."],{d:"#6d6878",g:"#c3cae0"}),win(t,9,6,1,1,"#c3cae0")};add("bare","Hungry","Shows you the larder",{len:96,pose:f=>({
side:-6,steady:1,noarms:1,eye:f%48<24?"sad":"half",lx:f%48<24?1:0,room:LARDER(f)})}),again("bare",{intro:{len:26,pose:f=>({blind:keys(f,[2,0],[7,1],[15,1],[22,0]),eye:f<8?"open":"s\
ad",...f<11?mul(H2(47,20),bump(f,0,3,6,10)):{side:-6,steady:1,noarms:1,lx:1,room:LARDER(f)}})}});const bucketAt=(d,x,y,a,full)=>inFrame(x-4,y-2,a,0,0,()=>{part(d,m=>poly(m,[[-6,-7],
[6,-7],[4,4],[-4,4]]),GREY,{tidy:!1}),full&&rect(d,-5,-7,11,2,"#7cc7ff")});again("bucket",{keep:1,held:(d,f,P)=>{if(f<14||f>68)return;const[px,py]=palm(P,0),t=go(f,17,24)*(1-go(f,51,
60)),x=lerp2(MIDDLE+4,px,t),y=lerp2(SILLY-1+16*(1-go(f,14,20))+22*go(f,62,68),py,t),a=-1.9*go(f,30,36)*(1-go(f,46,54)),fn=l=>bucketAt(l,x,y,a,f<36);t<.05?inOpening(d,P,fn):fn(d)}});
{const own2=A.bucket.pose;again("bucket",{pose:f=>({...own2(f),reach:f>14?1:0,...f>68&&f<76?{eye:"wide",dx:Math.sin(f*2.4),lx:1,ly:1}:{}})})}const brushAt=(d,x,y,a)=>inFrame(x,y,a,
0,0,()=>{part(d,m=>rect(m,-1,-9,3,11),WOOD,{tidy:!1}),part(d,m=>rect(m,-3,-14,7,5),PINKS[0],{tidy:!1})}),potAt=(d,x,y)=>{part(d,l=>rect(l,x-5,y-7,10,8),GREY,{tidy:!1}),rect(d,x-4,y-
7,8,2,"#ff6b8a"),rect(d,x-3,y-5,2,3,"#ff6b8a")};{const own2=A.paint.pose,DIP=[2+3/.8,55-15/.8];again("paint",{pose:f=>{const q=own2(f),a=go(f,1,7)*(1-go(f,9,17))+go(f,82,90)*(1-go(
f,93,100)),s=Math.sin(f*.55),t=ramp(f,18,80),k=go(f,9,17)*(1-go(f,82,90)),h=H1(14+5*s,lerp2(14,46,t)),b=H1(...DIP);return{...q,a1x:h.a1x*k+b.a1x*a,a1y:h.a1y*k+b.a1y*a}},held:(d,f,P)=>{
if(f>7&&f<92){const[x,y]=palm(P,0);whole(x,y,()=>brushAt(d,x,y,lerp2(3.2,.9,go(f,9,16)*(1-go(f,82,90))))),(f<12||f>86)&&whole(2,55,()=>potAt(d,2,55))}},bg:(d,f)=>f>7&&f<92?whole(2,
55,()=>potAt(d,2,55)):ITEMS.brush(d,2,55),fx:void 0})}const SCOPED=f=>{const k=go(f,8,22)*(1-go(f,112,127));return[lerp2(4,24,k),lerp2(55,SILLY,k)-7*arc(k)]};again("stargaze",{up:[
18,118],pose:f=>{const k=go(f,0,8)*(1-go(f,128,135)),[x,y]=SCOPED(f),h=H1(x-3,y-8);return{a1x:h.a1x*k,a1y:h.a1y*k,in:4*go(f,18,26)*(1-go(f,108,116)),side:-1.4*go(f,18,26)*(1-go(f,108,
116)),eye:f>24&&f<110?f>66&&f<100?"happy":"half":"open",lx:-1,ly:f<20||f>114?1:-1}},fx:void 0,held:(d,f)=>ITEMS.scope(d,...SCOPED(f)),bg:(d,f)=>{const k=go(f,22,48)*(1-go(f,100,126));
if(k>0){const x=lerp2(38,-14,k),y=lerp2(36,-14,Math.sin(k*Math.PI/2));part(d,m=>ell(m,x,y,8,8),["#d9c98a","#fff6d8",WHITE]);for(const[a,b,r]of[[-3,-2,1.6],[3,3,2],[1,-5,1]])ell(d,x+
a,y+b,r,r,"#e0d09a")}f>40&&f<112&&twinkle(d,f,[[10,-16,0],[30,-22,14],[58,-14,28],[74,2,40]],"#cdd8ff")}});{const own2=A.garden.pose;again("garden",{pose:f=>{const up=f<30?go(f,20,
30):1-go(f,126,138),out=f<34?go(f,29,34):1-go(f,121,126),k=f<60?go(f,12,18)*(1-go(f,22,28)):go(f,126,132)*(1-go(f,137,143));return{...own2(f),in:12*k,mark:f>19&&f<139?onWall(d=>{const y=lerp2(
SILL+10,SILL-1,up)+7*out,t=layer();flowerbox(t,OPX+6,y,ramp(f,48,90)*(f>120?1-.4*ramp(f,121,126):1),11);for(let i=0;i<t.length;i++)t[i]&&(out>.05||(i/W|0)<SILL+OY)&&(d[i]=t[i])}):void 0}}})}
const housed=(d,f,P,item,[a,b,c],[e,g,h])=>{const k=go(f,a,b)*(1-go(f,g,h)),s=go(f,b,c)*(1-go(f,e,g));if(s>=1)return;const fn=l=>ITEMS[item](l,lerp2(2,MIDDLE,k),lerp2(55,SILLY-1,k)-
6*arc(k)+18*s);s>0?inOpening(d,P,fn):fn(d)};{const own2=A.bath.pose,wet=f=>6*go(f,28,44)*(1-go(f,112,124));again("bath",{pose:f=>{const q=own2(f),h=Math.round(wet(f));return{...q,in:0,
side:3*go(f,26,32)*(1-go(f,122,128)),front:h>0?t=>{win(t,0,18-h,12,h,"#7cc7ff");for(let i=0;i<5;i++)ell(t,OPX+i*3,OPY+18-h,2,1.8+.5*Math.sin(f/5+i),i%2?WHITE:"#e4f4ff")}:void 0}},held:(d,f,P)=>{
housed(d,f,P,"duck",[8,21,27],[125,131,144]);const h=wet(f);h>1&&inOpening(d,P,l=>{ITEMS.duck(l,MIDDLE-2+.8*Math.sin(f/9),SILLY-1+14*(1-go(f,34,48)*(1-go(f,106,116)))+.7*Math.sin(f/
6));for(let y=SILL-Math.round(h)+1;y<H-OY;y++)for(let x=0;x<W;x++)l[(y+OY)*W+x]=null})}})}again("gramophone",{fx:(d,f)=>{const k=go(f,18,26)*(1-go(f,116,124)),u=go(f,25,33)*(1-go(f,
109,117));if(k>.02){const e=[lerp2(30,12,k),lerp2(46,38,k)];curve(d,[[30,47],[lerp2(30,22,k),48],[lerp2(30,17,k),lerp2(47,43,k)],e],3.4,4.4,INK),curve(d,[[30,47],[lerp2(30,22,k),48],
[lerp2(30,17,k),lerp2(47,43,k)],e],1.8,2.8,GOLD[1]),part(d,m=>inFrame(lerp2(30,8,k),lerp2(44,34,k),-.75,0,0,()=>{const w=lerp2(1.6,8,u);poly(m,[[-w,-5],[w,-5],[2,6],[-2,6]])}),GOLD,
{tidy:!1})}f>34&&f<108&&notes(d,f,-2,24,3)}});{const M0=ITEMS.mat;ITEMS.mat=(d,x,y,k=1)=>{if(k>=1)return M0(d,x,y);if(k<=.02)return ITEMS.roll(d,x,y);const l=layer();M0(l,x,y);const e=PX(
lerp2(x+4,x-13,k))+OX;l.forEach((c,i)=>{c&&i%W>=e&&(d[i]=c)}),ITEMS.roll(d,lerp2(x+4,x-10,k),y-.5)},A.welcome.unroll=1}again("call",{fx:(d,f,P)=>TEAM.forEach(([x,k],i)=>{const s=[31,
9][i],t=ramp(f,s,s+20),r=ramp(f,s-6,s);if(r<=0)return;const u=lerp2(MIDDLE,x,ease(t)),v=lerp2(SILLY+16*(1-r),55,t*t)-12*arc(t),fn=l=>baby(l,u,v,f,{kind:k,fly:t>0&&t<1});t<.06?inOpening(
d,P,fn):fn(d)})}),again("coin",{keep:1,fx:(d,f,P)=>{if(f<22)return;const[hx,hy]=f<34?palm(P,0):[14,30],t=ramp(f,34,46),b=arc(ramp(f,46,51))*5+arc(ramp(f,51,54))*2,gone=ramp(f,57,70)**
2,m=go(f,26,29),x=f<34?lerp2(MIDDLE,hx,m):lerp2(hx,2,t)-52*gone,y=f<34?lerp2(SILLY-3+12*(1-go(f,22,26)),hy-6,m):lerp2(hy-6,51,t*t)-10*arc(t)-b,fn=(l,u=x)=>spin(l,u,y,f<34?1:Math.cos(
(f-34)*.7));f<27?inOpening(d,P,fn):come(d,x,fn),f>46&&dust(d,f-46,2,5),f>50&&f<58&&twinkle(d,f-48,[[-6,42,0],[10,45,3]])}});const putIn=(d,f,P,item)=>{const g=ramp(f,76,84),fn=l=>ITEMS[item](
l,35,Math.round(lerp2(48,SILLY-1,go(f,70,76))+18*g));g<1&&(g>0?inOpening(d,P,fn):fn(d))};for(const n of["soup","noodles"]){const own2=A["eat-"+n].held;again("eat-"+n,{held:(d,f,P)=>f<
70?own2(d,f,P):putIn(d,f,P,n)})}{const own2=A["eat-pie"].held;again("eat-pie",{held:(d,f,P)=>{if(f>=70)return putIn(d,f,P,"tin");if(f<28)return own2(d,f,P);const l=layer(),whole1=ITEMS.
pie;ITEMS.pie=(a,x,y)=>{ITEMS.tin(l,x,y),whole1(a,x,y);const t=layer();ITEMS.tin(t,x,y),t.forEach((c,i)=>{c&&a[i]===c&&(a[i]=null)})};try{const u=layer();own2(u,f,P),l.forEach((c,i)=>{
c&&(d[i]=c)}),u.forEach((c,i)=>{c&&(d[i]=c)})}finally{ITEMS.pie=whole1}}})}again("grow",{fx:(d,f)=>{for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,36+30*Math.cos(i*2.4),52-
k*2.2,k>5&&k<12?1:0)}}});const BELLOWS=(d,x,y,w,f)=>SQUEEZE(d,x-w,x+w,y,f),opened=u=>lerp2(1.5,16,u);{const at0={len:34,pose:f=>{const k=go(f,19,26),w=go(f,25,33),q={...H1(34-opened(
w),49),...H2(38+opened(w),49)};return{in:18*go(f,0,5)*(1-go(f,12,18)),...mul(q,k),reach:f>11?1:0,eye:"open",ly:k>0?1:0}},held:(d,f,P)=>{if(f<12)return;const k=go(f,19,25),w=go(f,25,
33),y=lerp2(SILLY-9+20*(1-go(f,12,18)),49,k),fn=l=>BELLOWS(l,36,y,opened(w),-1);f<19?inOpening(d,P,fn):fn(d)}},wide2=f=>12.5+3.5*Math.cos(TAU*f/32);add("squeeze","Small moments","P\
lays the accordion",{len:128,keep:1,intro:at0,pose:f=>{const w=wide2(f);return{...H1(34-w,49),...H2(38+w,49),lean:2.5*Math.sin(TAU*f/32),dy:-1.25*Math.abs(Math.sin(TAU*f/16)),eye:f>
63&&f<96?"shut":"happy",side:Math.sin(TAU*f/32)}},fx:(d,f)=>{f>3&&f<124&&notes(d,f,2,18,3)},held:(d,f)=>BELLOWS(d,36,49,wide2(f),f)}),add("squeeze-wait","With the others","Waits wi\
th his accordion",{len:96,keep:1,intro:at0,pose:f=>({...H1(18,49),...H2(54,49),lx:f>20&&f<48?1:f>60&&f<86?-1:0,eye:f%48>44?"shut":"open"}),held:d=>BELLOWS(d,36,49,16,-1)})}for(const[
id,name]of[["land","Lands on both feet"],["walk","Goes for a walk, house and all"],["off","Nobody home"],["faint","Falls over, foundations up"]])A[id].name=name;Object.assign(LETTERS,
{"'":["#","#",".",".","."],Q:["###","#.#","#.#","###","..#"],",":[".",".",".","#","#"],"+":["...",".#.","###",".#.","..."],"/":["..#","..#",".#.","#..","#.."],"=":["...","###","...",
"###","..."],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."]});const wide=t=>[...t].reduce((a,k)=>a+LETTERS[k][0].length+1,-1),says=(d,x,y,t,k=1,tail=1)=>{const w=wide(
t)+8;bubble(d,x,y,w,11,(a,b,l)=>word(l,a+4,b+3,t),k,tail)},says2=(d,x,y,a,b,k=1,tail=1)=>{const w=Math.max(wide(a),wide(b))+8;bubble(d,x,y,w,18,(p,q,l)=>{word(l,p+(w-wide(a)>>1),q+
3,a),word(l,p+(w-wide(b)>>1),q+10,b)},k,tail)},note=(d,x,y,t,c=PAPER,k=1)=>whole(x,y+9,()=>{const w=wide(t)+5;x=Math.round(x),y=Math.round(y),grow(d,k,x+w/2,y+9,l=>{part(l,m=>rect(
m,x,y,w,9),[mix(c,INK,.25),c,WHITE],{tidy:!1}),word(l,x+3,y+2,t)})}),say=(f,a,b)=>Math.min(ramp(f,a,a+5),1-ramp(f,b-5,b)),twin=(d,dx,pose={},o={})=>figure(d,{...REST,eye:"calm",steady:1,
vx:0,vy:0,...pose,dx},{...LOOK,...o}),loose=(d,x,y,h,eye2="calm",o={})=>whole(x,y,()=>{x=Math.round(x),y=Math.round(y);const c=(SUITS[wears(LOOK)[0]]||COLOURS[LOOK.colour]||COLOURS.
paper).g;if(o.feet)for(const i of[1,6])rect(d,x+i-1,y+h-1,5,4,INK),rect(d,x+i,y+h-1,3,3,c[1]);part(d,l=>{rect(l,x,y+1,11,h-1),rect(l,x+1,y,9,1)},c,{n:1});for(const[u,s]of[[1,-1],[6,
1]])eye(d,x+u,y+3,eye2,{lx:o.lx||0,ly:o.ly||0},s);o.mouth>.5?(rect(d,x+3,y+10,5,3,INK),rect(d,x+4,y+12,3,1,"#e0656f")):rect(d,x+4,y+10,3,1,INK)}),RAINGLYPHS=[["##",".#","##"],["#.",
"##",".#"],[".#","##","#."],["##","#.","##"]];add("matrix",EGG,"He sees it now",{len:176,once:1,keep:1,pose:f=>{const o=f>12&&f<150,k=bump(f,70,80,116,126);return{steady:1,in:4*bump(
f,6,14,146,154),room:o?t=>{win(t,0,0,12,18,"#06140c");for(let c=0;c<4;c++)for(let r=0;r<7;r++){const p=(f*.5+c*7-r*3.4+60)%30;p<18&&pic(t,c*3,p,RAINGLYPHS[(c*3+r*5+(f>>3))%4],{"#":r?
r>3?"#0f5a30":"#2fae68":"#c8ffd8"})}}:void 0,front:o?t=>{win(t,0,0,0,0,INK);const[x,y]=FELLOW(P0({in:4}));for(const u of[1,6])rect(t,x+u-1,y+3,5,4,INK),rect(t,x+u,y+4,2,1,"#5de08a");
rect(t,x,y+3,11,1,INK)}:void 0,...mul(H1(6,34),k),eye:o?"calm":f>150&&f<168?"happy":"open"}},fx:(d,f,P)=>{const w=go(f,8,30),h=go(f,120,146),a=lerp2(-58,-32,w)-26*h;f>8&&f<146&&baby(
d,a+([40,46,52].some(s=>f>=s&&f<s+3)?-1:0),55,f,{kind:3,walk:trip(w,h),look:1,arms:f>34&&f<60,gear:(l,u,t)=>{rect(l,u+2,t+5,6,2,INK),rect(l,u+6,t+5,1,1,"#5de08a")}});for(let i=0;i<
3;i++){const s=40+i*6,t=ramp(f,s,88),x=lerp2(-21,-1-i*6,Math.sqrt(t)),y=lerp2(45,30+i*5%9,Math.sqrt(t)),dn=ramp(f,118+i*3,128+i*3);if(f>s&&f<172){const v=Math.min(54,y+30*dn*dn);if(come(
d,x-52*ramp(f,134+i*3,171)**1.6,(l,u)=>{rect(l,u-2,v-1,6,4,INK),rect(l,u-1,v,4,2,GOLD[1]),rect(l,u+2,v,1,2,GOLD[2])}),t<1)for(let j=1;j<4;j++)x-j*6>-22&&ring(d,x-j*6,v+1,3,"#8fd6ff");else
dn||ring(d,x+1,v+1,4+f%8*.6,"#8fd6ff")}}f>88&&f<116&&says(d,12,-6,"NO.",say(f,88,116))}});const P0=o=>({...REST,...o}),ring=(d,x,y,r,c)=>{for(let i=0;i<16;i++)raw(d,x+r*.5*Math.cos(
i*TAU/16),y+r*Math.sin(i*TAU/16),c)};add("lighthouse",EGG,"A light for the ships",{len:176,once:1,keep:1,pose:f=>{const k=go(f,14,26)*(1-go(f,146,160));return{light:k,side:0,lx:f<96?
-1:0,eye:f>118&&f<164?"happy":k>.5?"half":"open",in:1}},bg:(d,f)=>{const k=bump(f,2,18,152,172),a=Math.sin(f/13);if(k<.05)return;const y0=Math.round(57-9*k);for(let y=y0;y<58;y++)for(let x2=-40;x2<
112;x2++)x2<y0-y-37||x2>108+y-y0||y===y0&&Math.sin(x2/4+f/6)<0||raw(d,x2,y,y<y0+2?"#7cc7ff":y<y0+5?"#3f7fc0":"#2c5a98");if(f>22&&f<152){const w=9+5*Math.abs(a),t=layer();poly(t,[[26,
27],[26,33],[-39,34+18*a+w],[-39,34+18*a-w]],"#ffe9a0"),t.forEach((c,i)=>{c&&(i%W+(i/W|0))%2===0&&(d[i]=c)})}const x=keys(f,[22,38],[82,-16],[106,-16],[164,38]),u=Math.round(wave(f,
2));if(f>20&&f<168){const v=y0+1+u;part(d,l=>poly(l,[[x-13,v-6],[x+13,v-6],[x+9,v+1],[x-9,v+1]]),REDS,{tidy:!1}),rect(d,x,v-24,1,18,INK),part(d,l=>poly(l,[[x+1,v-23],[x+11,v-9],[x+
1,v-9]]),["#c9cbe6",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,[[x-1,v-21],[x-9,v-9],[x-1,v-9]]),["#d9a94a","#ffe08a",WHITE],{tidy:!1})}},fx:(d,f)=>{f>86&&f<116&&says(d,-24,2,"THANKS\
!",say(f,86,116),-1)}}),add("vim",EGG,"He cannot get out",{len:208,once:1,keep:1,pose:f=>{const o=f>10&&f<164,T=[[10,30,""],[30,46,":Q"],[46,58,"!"],[58,78,":Q!"],[78,90,"!"],[90,110,
"ZZ"],[110,122,"?"],[122,164,"AAA"]].find(([a,b])=>f>=a&&f<b),bad=T&&(T[2]==="!"||T[2]==="?");return{...o?{show:t=>{win(t,0,0,12,18,bad?"#3a1020":"#10131f");for(let i=0;i<3;i++)win(
t,1,2+i*3,2,1,"#5b86dc");const s=T[2];if(s){const w=wide(s);wrd(t,w>11?0:6-(w>>1),11,s,bad?"#ff5d73":"#5de08a")}f%10<5&&win(t,9,2,2,3,"#dcd6d5")}}:{},a1y:o?5*tap(f,f>122?4:8):0,a2y:o?
5*tap(f+3,f>122?4:8):0,dx:f>126&&f<160?.8*wave(f,12):0,blind:0,eye:f>164&&f<180?"x":f>180&&f<200?"happy":"open"}},fx:(d,f)=>{f>62&&f<92&&says(d,-2,-6,"HOW DO I",say(f,62,92)),f>96&&
f<128&&says(d,-4,-6,"LEAVE THIS",say(f,96,128));const s=go(f,128,152),x=lerp2(-58,8,s)-66*go(f,176,204);f<160&&says(d,Math.max(x,BRINK)-8,20,"MOVE",say(f,136,160),1),f>128&&f<206&&
come(d,x,(d2,x2)=>{baby(d2,x2,55,f,{kind:1,walk:trip(s,f>176),look:1,arms:1,happy:f>164});const k=go(f,152,159)*(1-go(f,170,175)),g=f>176?-1:1,t=clamp(f-160,0,12);f>=160&&f<172&&bang(
d2,f-162,19,52,7),inFrame(lerp2(x2+9*g,15,k),lerp2(47,50+t*.4,k),lerp2(-1.3,.4+t*.2,k),0,0,()=>part(d2,l=>{rect(l,-3,-2,6,5),rect(l,3,-2,3,1),rect(l,3,1,3,1),rect(l,-8,-1,6,3)},GREY,
{tidy:!1}))})}}),add("sudo",EGG,"You have to ask properly",{len:216,once:1,keep:1,pose:f=>{const dn=go(f,124,132)*(1-go(f,146,154)),g=bump(f,146,156,172,182);return{in:18*dn,reach:0,
...mul(H1(8,44),g),lx:-1,ly:1,eye:f<50?"calm":f<84?"half":f<122?"open":f>154&&f<206?"happy":"calm",blind:0}},fx:(d,f,P)=>{const s=go(f,2,20),x=lerp2(-58,-8,s)-56*go(f,186,214),got=f>
170;come(d,x,(d2,x2)=>{baby(d2,x2,55,f,{kind:2,walk:trip(s,f>186),look:1,happy:got,up:f>172&&f<184&&f%8<4?2:0}),got&&ITEMS.sandwich(d2,x2,f>172?37-(f<184&&f%8<4?2:0):39)}),f>22&&f<
56&&says2(d,-38,-18,"MAKE ME","A SANDWICH",say(f,22,56),-1),f>58&&f<82&&says(d,8,-6,"NO.",say(f,58,82)),f>84&&f<120&&says2(d,-38,-18,"SUDO MAKE ME","A SANDWICH",say(f,84,120),-1),f>
112&&f<126&&says(d,6,-6,"OKAY.",say(f,112,128))},held:(d,f,P)=>{if(f>148&&f<=170){const[u,v]=palm(P,0);ITEMS.sandwich(d,u-6,v-2)}}});const BIGFORK=(d,x,y,a)=>inFrame(x,y,a,0,0,()=>part(
d,l=>{rect(l,-2,10,5,26),rect(l,-6,4,13,7);for(const i of[-6,-1,4])rect(l,i,-8,3,13)},GREY,{tidy:!1}));add("fork",EGG,"Somebody forked him",{len:208,once:1,keep:1,pose:f=>{const h=f>
26&&f<34,m=go(f,160,178);return{dx:14*go(f,34,56)*(1-m),eye:f<26?f>10?"open":"calm":f<46?"wide":f<180?"open":f<200?"happy":"calm",lx:-1,ly:f<26?1:0,dy:h?-3*arc((f-26)/8):0,sx:0}},bg:(d,f)=>{
if(f<30||f>178)return;const m=go(f,160,178),x=lerp2(0,-34,go(f,34,56))*(1-m),rise=24*(1-go(f,31,42)*(1-go(f,168,178))),g=layer();twin(g,x,{eye:f<60?"wide":f%48<3?"shut":f>90&&f<154?
"happy":"open",lx:1,...f>72&&f<150?mul(H2(62,24),bump(f,72,80,140,150)):{}},{colour:"plum",outfit:"party"}),sink(d,rise,l=>g.forEach((c,i)=>{l[i]=c}))},fx:(d,f)=>{const s=go(f,1,18),
e=go(f,34,52),a=go(f,15,21)*(1-go(f,31,36));f<53&&come(d,lerp2(-74,-33,s)+8*bump(f,23,27,29,33)-41*e,(l,x)=>{baby(l,x,55,f,{kind:2,walk:trip(s,e),look:1,arms:1}),inFrame(x+9,lerp2(
46,51,a),Math.PI/2*a,0,0,()=>BIGFORK(l,0,-27,0))}),bang(d,f-27,19,45,9),f>84&&f<116&&says(d,-26,-16,"MINE HAS HATS",say(f,84,116),-1),f>122&&f<156&&says(d,34,-8,"MERGE?",say(f,122,
156),-1),bang(d,f-176,36,30,20),f>176&&confetti(d,f,36,-4,178)}});const HALL=(t,f)=>{win(t,0,0,12,18,"#5a2a3a");for(let i=5;i>=0;i--){const k=(i+1-f/16%1)/6,w=12*k,h=18*k,C=["#7a3a\
4a","#93505a","#c98a5a","#e6b06a","#ffd98a","#fff0b8"];rect(t,OPX+6-w/2,OPY+8-h*.45,Math.max(1,w),Math.max(1,h),INK),rect(t,OPX+6-w/2+(k>.3?1:0),OPY+8-h*.45+(k>.3?1:0),Math.max(1,w-
(k>.3?2:0)),Math.max(1,h),C[5-i])}};add("rooms",EGG,"Bigger on the inside",{len:208,once:1,keep:1,pose:f=>{const o=f>138&&f<184;return{eye:f<130||f>184&&f<202?"happy":"open",side:0,
in:18*go(f,128,138)*(1-go(f,184,194)),blind:0,room:f>126&&f<194?t=>HALL(t,f):void 0,...f<126?mul(H2(64,24+3*wave(f,4)),bump(f,4,12,114,124)):{},lx:-1,front:o?t=>{for(let i=0;i<5;i++){
const u=1+(i*5+Math.floor(f/8)*(i%2?1:-1)+40)%10,v=16-i*1.6;rect(t,OPX+u,OPY+v,2,2,[COLOURS.harbour,COLOURS.barn,COLOURS.oak,COLOURS.plum,COLOURS.gold][i].f[1]),rect(t,OPX+u,OPY+v,
1,1,INK)}}:void 0}},fx:(d,f,P)=>{for(let i=0;i<5;i++){const s=6+i*20,x=lerp2(-58,14,ramp(f,s,s+30)),j=ramp(f,s+30,s+40);f>s&&j<1&&hopIn(d,P,j,x,(l,u,v)=>baby(l,u,v,f,{kind:i,walk:j?
0:1,look:1,fly:j>0,happy:j>0}))}f>142&&f<182&&says2(d,-8,-14,"THERE ARE","NINE ROOMS",say(f,142,182))}});const HEN=(f,i)=>{const t=f<40||f>100?-1:f<68?(f-40)/14-i*.5:i?-1:(f-68)/16,
k=(t%1+1)%1;return t<0?[0,0]:f<68?[0,k<.5?7*arc(k*2):0]:k<.4?[-9*ease(k/.4),6*arc(k/.4)]:k<.75?[-9+15*ramp(k,.4,.75),0]:[6*(1-ramp(k,.75,1)),4*arc(ramp(k,.75,1))]};add("baba",EGG,"\
On chicken legs",{len:192,once:1,keep:1,pose:f=>{const k=go(f,8,28)*(1-go(f,160,180)),c=bump(f,112,120,134,142),z=bump(f,68,74,96,102);return{nolegs:k>.12,noshadow:k>.12,dy:-25*k+13*
c+3*z-(f>40&&f<68?2*Math.abs(Math.sin((f-40)/14*TAU)):0),dx:3*z,eye:f<20?"open":f<40?"wide":f>142||f>72&&f<100?"happy":"open",lx:z>.5?-1:0,ly:k>.5?1:0,chick:k}},bg:(d,f,P)=>{if(go(
f,8,28)*(1-go(f,160,180))<.12){f>160&&f<190&&ITEMS.egg(d,38,55-14*go(f,178,189));return}const Y=["#c9761b","#ffb02e","#ffdc8a"];for(const i of[0,1]){const[ox,up]=HEN(f,i),hx=[30,46][i]+
P.dx,hy=50+P.dy+dip(P),fx=[30,46][i]+ox,fy=55-up,kx=(hx+fx)/2+6,ky=(hy+fy)/2;line(d,hx,hy,kx,ky,INK,5),line(d,kx,ky,fx,fy,INK,5),line(d,hx+1,hy,kx+1,ky,Y[1],2.4),line(d,kx+1,ky,fx+
1,fy,Y[1],2.4),part(d,l=>{rect(l,fx-6,fy-1,12,2),rect(l,fx-7,fy,3,2),rect(l,fx-2,fy,3,2),rect(l,fx+4,fy,3,2)},Y,{tidy:!1})}shadow(d,38,16,1),f>122&&ITEMS.egg(d,38,lerp2(50+P.dy+dip(
P),55,ramp(f,124,132)**2));for(const s of[76,92]){const t=(f-s)/14;if(t>0&&t<1)for(let j=0;j<6;j++)rect(d,34+(14+j*6)*t,54-(8+j*5%9)*arc(t),2,2,j%2?"#8a5a3b":"#6b452c")}},fx:(d,f)=>{
f>142&&f<160&&says(d,4,-26,"OH.",say(f,142,164))}});const WOLF=(d,x,y,o={})=>{const C=o.red>.3?["#a8384a","#e0606a","#ff9a9a"]:["#4a4e66","#737a96","#a5acc6"],p=o.puff||0;if(o.flat)
return inFrame(x,y,-Math.PI/2,0,0,()=>WOLF(d,7,-2,{...o,flat:0}));part(d,l=>blob(l,[[x-12,y-6],[x-20,y-14],[x-24,y-12],[x-20,y-5]]),C,{tidy:!1});for(const i of[-7,2])part(d,l=>rect(
l,x+i,y-5,5,6),C,{tidy:!1});if(part(d,l=>ell(l,x-2,y-13,9+4*p,10+2*p),C),part(d,l=>{ell(l,x+1,y-28,8,7),poly(l,[[x-6,y-32],[x-6,y-42],[x,y-34]]),poly(l,[[x+2,y-34],[x+6,y-42],[x+8,
y-31]]),rect(l,x+6,y-29,9-2*p,6)},C,{tidy:!1}),rect(d,x+13-2*p,y-30,3,3,INK),o.x)for(const[a,b]of[[0,0],[2,0],[1,1],[0,2],[2,2]])rect(d,x+2+a,y-32+b,1,1,INK);else rect(d,x+1,y-32,4,
4,WHITE),rect(d,x+3,y-31,2,3,INK);o.blow?ell(d,x+15,y-25,1.8,1.8,INK):rect(d,x+7,y-24,6,1,INK),part(d,l=>rect(l,x-5,y-21,13,3),REDS,{tidy:!1})};add("bigbad",EGG,"Huff, and also puf\
f",{len:208,once:1,keep:1,pose:f=>{const b=f>66&&f<96||f>118&&f<150;return{blind:0,side:b?1:0,eye:f<24?"calm":f<60||b?"half":f>166&&f<200?"happy":"open",lx:-1,ly:0,a1y:(f>126&&f<146,
0),...f>150&&f<180?{}:{}}},fx:(d,f)=>{const s=go(f,2,26),x=lerp2(-52,-16,s)-36*go(f,188,207),p1=bump(f,48,64,68,92),p2=bump(f,100,116,120,148),fl=go(f,156,166),y=(f>184,55);f>3&&(fl<
.5?come(d,x,(l,u)=>WOLF(l,u,55,{puff:Math.max(p1,p2),red:p2,blow:f>66&&f<92||f>118&&f<148,x:f>148}),-16):f<206&&come(d,x,l=>WOLF(l,8,55,{flat:1,x:1}),-16)),dust(d,f-160,-20,20),f>166&&
f<188&&stars3(d,f,-18,32,9);for(const[a,b]of[[66,94],[118,150]])if(f>a&&f<b)for(let i=0;i<14;i++){const t=((f-a)*2.4+i*17)%80,yy=28+(i-6.5)*(.6+t*.06)*1.1;if((f-a)*2.4<t)continue;const u=0+
t,out=yy<9||yy>53;for(let q=0;q<8;q++)(out||u+q<19||u+q>58)&&raw(d,u+q,yy,"#cdd8ff")}f>28&&f<50&&says(d,-22,-6,"HUFF",say(f,28,50),-1),f>94&&f<116&&says(d,-22,-6,"PUFF",say(f,94,116),
-1),f>166&&f<196&&says(d,4,-8,"WAS THAT ALL?",say(f,166,196))}}),add("rear",EGG,"Across the courtyard",{len:224,once:1,keep:1,pose:f=>{const g=bump(f,16,26,150,158),h=f>168&&f<196;
return{dx:14*bump(f,2,16,206,220),in:h?18*bump(f,168,172,188,196):0,front:g>.5&&f<158?t=>{const[x,y]=[OPX,OPY+3+3];for(const u of[0,6])rect(t,x+u,y-1,5,6,INK),rect(t,x+u+1,y,3,4,f%
40<20?"#8fd6ff":"#5b9bec"),rect(t,x+u+1,y,1,1,WHITE);rect(t,x+5,y+1,1,2,INK)}:void 0,eye:f>158?"wide":"open",lx:-1,side:0}},bg:(d,f)=>{const k=go(f,2,18)*(1-go(f,202,222)),y0=Math.
round(100*(1-k));k<.02||inFrame(0,y0,0,0,0,()=>{part(d,l=>rect(l,-38,-28,52,90),["#5e2f38","#8a4a4c","#b06a62"],{tidy:!1});for(let r=0;r<15;r++)for(let c=0;c<5-r%2;c++)rect(d,-36+c*
10+r%2*5,-24+r*6,5,1,"#744046");const look=f>158;for(let i=0;i<6;i++){const x=-33+i%2*24,y=-21+(i>>1)*25;rect(d,x-2,y-2,20,19,INK),rect(d,x-1,y-1,18,17,"#e8dcc8");const lit=["#ffd9\
8a","#8fd6ff","#ffc0d0","#ffe9a0","#c8b8ff","#a8e8c0"][i];rect(d,x,y,16,15,i===3&&f>120&&!look?"#2a2438":lit);const p=(a,b,w,h,c)=>rect(d,x+a,y+b,w,h,c);if(look){p(4,5,9,10,["#8a5f\
c0","#3f7fe0","#c2507a","#2f8f86","#c9653f","#3a3f55"][i]),p(5,7,3,3,WHITE),p(9,7,3,3,WHITE),p(7,8,1,2,INK),p(11,8,1,2,INK);continue}const s=Math.sin(f/3+i);if(i===0){const u=6+3*s;
p(u,5,5,10,"#8a5fc0"),p(u,3,5,3,"#f0c09a"),p(u+(s>0?5:-2),4,2,4,"#f0c09a")}else i===1?(p(2,11,12,1,"#8a5a3b"),p(4,6,6,5,"#3f7fe0"),p(5,3,4,3,"#f0c09a"),p(10,8+(f%6<3?0:1),3,2,WHITE)):
i===2?(p(3,9,8,5,"#3a3f55"),p(9,6,4,4,"#3a3f55"),p(9,5,1,1,"#3a3f55"),p(12,5,1,1,"#3a3f55"),p(1,6+(f%32<16?0:2),2,5,"#3a3f55")):i===3?f<120&&(p(6,4,5,11,"#c9653f"),p(6,2,5,3,"#f0c0\
9a"),p(3,7+2*s,3,1,"#c3cae0")):i===4?(p(2,4,1,11,"#c98a1b"),p(1,12,3,3,"#c98a1b"),p(8,6,5,9,"#2f8f86"),p(8,3,5,3,"#f0c09a"),p(5+s,9,6,1,WHITE)):(p(4,8,8,6,"#5de08a"),p(5,9,6,4,f%8<
4?WHITE:"#8fd6ff"),p(3,14,10,1,"#8a5a3b"))}})},fx:(d,f)=>{f>194&&f<218&&says(d,24,-10,"NICE EVENING",say(f,194,218))}});const MALLET=(d,x,y,a,g)=>inFrame(x,y,a,0,0,()=>inFrame(0,-g,
0,0,0,()=>{part(d,l=>rect(l,-1,0,4,26),WOOD,{tidy:!1}),part(d,l=>rect(l,-10,-12,21,14),REDS,{tidy:!1}),rect(d,-7,-12,2,14,"#ffd84d"),rect(d,7,-12,2,14,"#ffd84d")}));add("whack",EGG,
"One of these times",{len:200,once:1,keep:1,pose:f=>{const H3=[30,56,82,108],h=H3.find(s=>f>=s-5&&f<s+14),v=h?Math.min(go(f,h-5,h-2),1-go(f,h+8,h+14)):0,z=f>134&&f<176;return{in:18*
v,steady:1,eye:f<120?h?"wide":"happy":z?"happy":f<134?"open":"calm",lx:h&&Math.floor(f/26)%2?1:-1,ly:-1,dy:H3.some(s=>f>=s&&f<s+3)?1.25:0,blind:0,...mul(H1(lerp2(-11,-2,go(f,132,140)),
lerp2(34,26,go(f,132,140))),bump(f,122,131,163,172)),front:z?t=>{rect(t,OPX-1,OPY+1,13,4,INK),rect(t,OPX,OPY,11,4,"#ffd23f")}:void 0}},fx:(d,f,P)=>{const H3=[30,56,82,108],n=H3.find(
s2=>f<s2+12)??108,k=f>n+12?0:Math.min(ramp(f,n-5,n)**2,1-go(f,n+3,n+12)),s=go(f,2,20),e=go(f,140,160),x=lerp2(-74,-16,s)-40*e,[u,v]=palm(P,0),t=ramp(f,164,184);if(f<160&&come(d,x,(l,x2)=>{
baby(l,x2,55,f,{kind:1,walk:trip(s,e),look:1,arms:1,up:f>132&&f<140?2:0}),f<132&&MALLET(l,x2+8,46,lerp2(-.25,.95,k),24)}),f<120)for(const h of H3)bang(d,f-h,24,36,9);f>=132&&f<184&&
sink(d,0,l=>MALLET(l,f<164?u:lerp2(-2,-16,t),f<164?v:26-14*arc(t)+66*t*t,f<164?lerp2(-.25,-.12,go(f,132,140))+.1*wave(f,2)*bump(f,138,142,158,164):-.12-5*t,12)),f>138&&f<166&&says(
d,24,-8,"MY TURN",say(f,138,166))}}),add("puppet","Toys and hobbies","He is behind you",{len:208,once:1,keep:1,pose:f=>{const o=f>16&&f<172,k=Math.min(go(f,16,26),1-go(f,162,172));
return{in:18*k,noarms:o,eye:f>172&&f<200?"happy":"calm",front:o?t=>{const c=bump(f,58,74,118,126),b=Math.sin(f*.7)>0?1:0,u=18*(1-k),hit=f>128&&f<156&&f%8<3;win(t,0,0,12,2,"#c2375a"),
win(t,0,0,1,18,"#c2375a"),win(t,11,0,1,18,"#c2375a"),pic(t,5,5+b+u,[".rrr..","rrrry.",".fkf..","fffff.",".fmf..",".bbb..","bbybb.","bbybb.",".bbb..",".bbb..",".bbb..",".bbb.."],{r:"\
#e0303e",y:"#ffd84d",f:"#f0c09a",k:INK,m:"#a81b2c",b:"#3f7fe0"},f<122);const x=f<128?lerp2(-7,0,c):0;f<158&&pic(t,x,(f<128?8:9)+(hit?3:0)+u,f%12<6&&f<128?[".wk...","gggggg","gwwwww",
"......","gwwww.",".gggg.",".ggg..",".ggg.."]:[".wk...","gggggg","gwwwww",".gggg.",".ggg..",".ggg..",".ggg..",".ggg.."],{g:"#46b06a",w:WHITE,k:INK}),f>124&&f<160&&win(t,1,hit?8:3,6,
2,"#c98f56")}:void 0}},mid:void 0,fx:(d,f)=>{const s=go(f,2,18),e=go(f,184,206);for(const[i,x]of[[1,-6],[3,-22]])baby(d,lerp2(-60+x,x,s)-60*e,55,f+i*5,{kind:i,walk:trip(s,e),look:1,
happy:f>128&&f<184,arms:f>72&&f<120,up:f>72&&f<184&&(f+i*4)%12<6?2:0});f>76&&f<118&&says(d,-30,-8,"BEHIND YOU!",say(f,76,118),-1),f>128&&f<156&&bang(d,f%8,34,32,6)}}),add("train",EGG,
"He got the window seat",{len:224,once:1,keep:1,pose:f=>{const v=go(f,14,40)*(1-go(f,176,200)),tun=f>104&&f<128,x=f<40?0:f;return{dy:v>.5&&f%12<2?-1.25:0,eye:tun?"wide":f>60&&f<170?
"happy":"open",lx:v>.2?f%24<14?-1:1:0,side:0,in:2,light:tun?.4:0,room:v>.02&&!tun?t=>{const u=f*1.6;win(t,0,0,12,18,"#a8dcf6");for(let i=0;i<12;i++){const h=5+2.4*Math.sin((i+u*.25)/
3.2);win(t,i,10-h,1,14,"#7fb8d8");const g=3+1.6*Math.sin((i+u*.6)/2.4+1);win(t,i,12-g,1,14,"#5fbf6a")}for(let i=0;i<2;i++){const p=12-(u*1.5+i*20)%40;win(t,p,2,1,16,"#7a4a2a"),win(
t,p-1,3,3,1,"#7a4a2a")}}:void 0}},bg:(d,f)=>{const k=go(f,4,18)*(1-go(f,204,222)),v=f<40?0:Math.min(f,188)*3;for(let i=0;i<14;i++){const x=(i*12+v)%168-48;Math.abs(x+3-36)<74*k&&rect(
d,x,56,6,2,WOOD[0])}if(rect(d,36-77*k,55,154*k,1,"#c3cae0"),f>34&&f<190)for(let i=0;i<6;i++){const t=(f+i*6)%36/36,r=2+5*t;ell(d,40+64*t,4-16*t+2*Math.sin(i*2),r,r*.8,t>.6?"#c9cbe6":
"#eef2fb")}},fx:(d,f,P,o)=>{const[cx,cy]=crown(P);if(f>20&&f<204){const k=Math.min(ramp(f,20,28),1-ramp(f,196,204)),y=cy-onHat(o);grow(d,k,46,y+1,l=>part(l,m=>{rect(m,43,y-7,7,8),rect(
m,41,y-10,11,4)},GREY,{tidy:!1}))}f>24&&f<48&&says(d,-8,22,"CHOO",say(f,24,48)),f>178&&f<208&&says2(d,-19,18,"MIND","THE GAP",say(f,178,208))}});const FLOORS=[null,t=>{win(t,0,0,12,
18,"#2f6b8a");for(let i=0;i<4;i++)win(t,2+i*3,14-i*5%11,1,1,"#a8dcf6");pic(t,0,6,["rr......rr","r..r..r..r","rr.w..w.rr",".rrkrrkrr.","..rrrrrr..",".rrrkkrrr.","r..rrrr..r","..r.rr\
.r.."],{r:"#ff6b5a",w:WHITE,k:INK}),win(t,0,16,12,2,"#e3bd80")},t=>{win(t,0,0,12,18,"#2a1c4a"),pic(t,1,3,[".wwwwwwww.","wwwwwwwwww","wkkkwwkkkw","wkkkwwkkkw","wwwwkkwwww",".wwwwwww\
w.",".wkwkwkww.","..wwwwww..","....ww....",".wwwwwwww.","....ww....",".wwwwwwww.","....ww....","..wwwwww..","....ww...."],{w:"#f0eee6",k:INK})},t=>{win(t,0,0,12,18,"#ffc0d0"),pic(t,
1,1,[".ww....ww.",".wp....pw.",".wp....pw.",".wp....pw.",".wwwwwwww.","wwwwwwwwww","wwkwwwwkww","wwkwwwwkww","wwwwppwwww",".wwwwwwww.","..wwwwww..",".wwwwwwww.","wwwwwwwwww","wwwww\
wwwww","wwwwwwwwww","wwwwwwwwww","wwwwwwwwww"],{w:"#f7f4fc",p:"#ff9dbd",k:INK})}];add("lift",EGG,"There are other tenants",{len:224,once:1,keep:1,pose:f=>{const T=[[14,58,1,"B"],[58,
100,2,"7"],[100,142,3,"3"],[142,186,0,"1"]],c=T.find(([a,b])=>f>=a&&f<b),door=f<14?go(f,8,14):f>=186?1-go(f,186,192):c?1-go(f,c[0]+10,c[0]+16)*(1-go(f,c[1]-7,c[1]-1)):0,show=c&&c[2];
return{dy:c&&f<c[0]+9&&f%2?-1.25:0,noarms:f>8&&f<192&&!(c&&!show&&door<.4),eye:f>142&&f<180?"half":"happy",...show?{show:FLOORS[show]}:{},front:t=>{const w=Math.round(6*door);if(w>
0)for(const s of[0,1]){const x=s?12-w:0;win(t,x,0,w,18,"#c3cae0"),win(t,s?x:x+w-1,0,1,18,INK),w>3&&win(t,s?x+2:x+w-3,8,1,3,"#8a90a8")}},mark:f>6&&f<198?onWall(d=>{rect(d,OPX+1,OPY-
6,10,5,"#2b1a1a");const n=c?c[3]:"1";if(!(c&&f<c[0]+9)||f%6<3)for(let i=0;i<1;i++){const x=OPX+5;art(d,x,OPY-6,LETTERS[n],{"#":"#ff8b3d"},MIRROR)}}):void 0}},fx:(d,f)=>{for(const[a,
t]of[[28,"DING"],[72,"DING"],[114,"DING"]])f>a&&f<a+22&&says(d,-2,-10,t,say(f,a,a+22));f>154&&f<188&&says(d,-2,-10,"GOING UP?",say(f,154,188))}});const DOORS=[t=>{win(t,0,0,12,18,"\
#24408c"),star(t,OPX+6,OPY+8,4,"#ffe168"),star(t,OPX+2,OPY+3,1,WHITE),star(t,OPX+10,OPY+14,1,WHITE)},t=>{win(t,0,0,12,18,"#a81b2c"),pic(t,2,4,["...gg...","..yyyy..",".yyyyyy.",".yy\
yyyy.",".yyyyyy.","yyyyyyyy","oooooooo","...kk..."],{g:"#46b06a",y:"#ffd23f",o:"#c98a1b",k:INK})},t=>{win(t,0,0,12,18,"#a8dcf6"),pic(t,1,2,["....y.....","....g.....","...ggg....","\
...rgg....","..ggggg...","....g.....","..ggggy...",".gggggg...",".gbggggg..","....g.....","..gggggg..",".gygggrgg.","gggggggggg","....n.....","....n....."],{y:"#ffd23f",g:"#2c7a4b",
r:"#e0303e",b:"#5bb8ff",n:"#7a4a2a"}),win(t,0,16,12,2,WHITE)}];add("advent","In winter","One for every day",{len:208,once:1,keep:1,pose:f=>{const T=[[8,50,"1"],[50,92,"9"],[92,134,
"17"],[134,196,"24"]],i=T.findIndex(([a,b2])=>f>=a&&f<b2),c=T[i],b=c?keys(f,[c[0],0],[c[0]+5,1],[c[0]+15,1],[c[0]+22,0],[c[1]-1,0]):0,shown=c&&i<3&&f>c[0]+4;return{blind:b,noarms:f>
10&&f<146,...shown||i>0&&f<=c[0]+4?{show:DOORS[shown?i:i-1]}:{},front:i===3&&f>138?t=>{rect(t,OPX-1,OPY+1,13,4,"#d62f3f"),rect(t,OPX,OPY+4,12,2,WHITE)}:void 0,mark:c&&b>.7?onWall(d=>{
const w=wide(c[2]);rect(d,OPX+5-(w>>1),OPY+5,w+2,7,"#d8d2d0"),word(d,OPX+6-(w>>1),OPY+6,c[2],"#c21f2b")}):void 0,eye:f>150?"happy":"calm",in:0}},bg:(d,f)=>{const k=bump(f,0,14,190,
206);for(let i=0;i<16*k;i++){const y=(f*.7+i*13)%88-32;raw(d,-30+i*37%132+2*Math.sin(y/7),y,WHITE)}},fx:(d,f)=>{f>156&&confetti(d,f,36,-4,158),f>158&&f<192&&says2(d,0,-20,"IT WAS M\
E","ALL ALONG",say(f,158,192))}}),add("narnia","In winter","Through the wardrobe",{len:208,once:1,keep:1,pose:f=>{const o=f>24&&f<172,k=go(f,10,24),far=bump(f,40,84,110,150);return{
side:f>8&&f<28?3*Math.sin(f/2):0,in:o?18:f<28?18*go(f,16,26):18*(1-go(f,172,182)),steady:1,noarms:o,room:f>16&&f<176?t=>{win(t,0,0,12,18,"#24406e"),win(t,0,11,12,7,"#e4f0fb");for(const[
x,h]of[[0,7],[3,5],[9,8]])for(let j=0;j<h;j++)win(t,x+1-(j%4>>1)-(j>4?1:0),12-h+j,1+(j%4>>1)*2+(j>4?2:0),1,"#1c5a40");win(t,6,5,1,9,INK),win(t,5,3,3,3,f%40<36?"#ffe168":"#c98a1b"),
win(t,5,2,3,1,INK);for(let i=0;i<6;i++)win(t,(i*5+(f>>3))%12,(f*.4+i*5)%18,1,1,WHITE);if(o){const s=lerp2(1,.35,far),w=Math.max(3,Math.round(9*s)),h=Math.round(13*s),x=Math.round(lerp2(
1,8,far)),y=Math.round(lerp2(17,14,far))-h;if(win(t,x,y,w,h,(COLOURS[LOOK.colour]||COLOURS.paper).g[1]),f>104&&(win(t,x+1,y+Math.round(h*.3),Math.max(1,w*.25),Math.max(1,h*.2),WHITE),
win(t,x+w-1-Math.max(1,Math.round(w*.25)),y+Math.round(h*.3),Math.max(1,w*.25),Math.max(1,h*.2),WHITE),w>6))for(const q of[x+2,x+w-2])win(t,q,y+Math.round(h*.3)+1,1,1,INK)}}:void 0,
front:f>170&&f<200?t=>{const y=OPY+3+18*(1-go(f,172,182));rect(t,OPX,y-2,11,2,WHITE),rect(t,OPX+2,y-3,6,1,WHITE)}:void 0,eye:f>178?"happy":"open",lx:0}},fx:(d,f,P)=>{if(f>28&&f<176)
for(let i=0;i<5;i++){const t=(f+i*9)%45/45;raw(d,30-26*t,32+20*t+3*Math.sin(t*7+i),WHITE)}const h=5*bump(f,40,120,176,200);if(h>.6)for(let x=14;x<50;x++){const y=57-h*Math.sin((x-13)/
38*Math.PI);for(let v=Math.round(y);v<58;v++)raw(d,x,v,WHITE)}f>112&&f<144&&says(d,0,-8,"IT IS SNOWING",say(f,112,144))}}),add("tumble",EGG,"Forty degrees",{len:200,once:1,keep:1,pose:f=>{
const o=f>14&&f<148,v=o?f<40?ramp(f,14,40):f>112?1.6:1:0,a=f<112?f/5:f/2.4;return{dx:v>.9?(f>112?1.4:.7)*Math.sin(f*2.3):0,dy:f>112&&f<146&&f%4<2?-1.25:0,noarms:f>8&&f<156,...o?{show:t=>{
win(t,0,0,12,18,"#5b9bec");const L=[[0,null],[TAU/3,"#ff6b5a"],[TAU*2/3,"#ffd84d"]];win(t,0,0,12,4,"#a8dcf6");for(const[p,c]of L){const x=5+3.6*Math.cos(a+p),y=9+5*Math.sin(a+p);if(c)
win(t,x-1,y-2,3,5,c),win(t,x-3,y+1,4,2,c),win(t,x-1,y-2,3,1,WHITE);else{win(t,x-3,y-4,8,9,(COLOURS[LOOK.colour]||COLOURS.paper).g[1]);for(const u of[-2,2])win(t,x+u,y-2,2,3,WHITE),
win(t,x+u+(f%8<4?0:1),y-1,1,1,INK)}}for(let i=0;i<5;i++)win(t,(i*5+(f>>2))%12,(i*7+f)%16,2,2,WHITE)}}:{},mark:f>6&&f<158?onWall(d=>{const c="#c3cae0";for(const[x,y,w,h]of[[-2,-2,16,
2],[-2,18,16,2],[-2,0,2,18],[12,0,2,18]])rect(d,OPX+x,OPY+y,w,h,c);for(const[x,y]of[[0,0],[11,0],[0,17],[11,17]])rect(d,OPX+x,OPY+y,1,1,c);rect(d,HX+2,HY+2,3,2,f%12<6?"#5de08a":"#2\
f6b4a"),rect(d,HX+18,HY+1,4,3,INK),rect(d,HX+19,HY+2,2,1,"#ffd84d")}):void 0,tint:"#ff9dbd",gloom:f>150?1-go(f,184,198):0,eye:f>150&&f<172?"x":f<190?"half":"calm"}},fx:(d,f)=>{if(f>
30&&f<150)for(let i=0;i<5;i++){const t=(f+i*9)%45/45,r=1+i%3;ell(d,22-16*t+3*Math.sin(t*6+i),50-30*t,r+.5,r+.5,"#8fd6ff"),ell(d,22-16*t+3*Math.sin(t*6+i),50-30*t,r-.3,r-.3,WHITE)}f>
160&&f<190&&says(d,0,-6,"WHO PUT RED",say(f,160,190))}}),add("tap",EGG,"He left the tap running",{len:208,once:1,keep:1,pose:f=>{const h=20*go(f,16,76)*(1-go(f,124,140)),fl=h>14;return{
in:fl?1+2*Math.sin(f/7):0,side:fl?1.5*Math.sin(f/9):0,steady:1,eye:f<30?"calm":f<70?"open":f<124?"wide":f<160?"shut":"half",noarms:f>60&&f<140,lx:f>80&&f<124?Math.sin(f/10)>0?1:-1:
0,ly:f>24&&f<66?1:0,mouth:f>76&&f<124?.4:0,front:h>.5?t=>{for(let y=Math.max(0,Math.round(18-h));y<18;y++)for(let x=0;x<12;x++){const i=(OPY+y+OY)*W+OPX+x+OX;y===Math.round(18-h)?t[i]=
"#dff5ff":t[i]=mix(t[i]||"#17131f","#5bb8ff",.5)}if(f>66&&f<128){const x=13-(f-66)*.45%20;pic(t,x,12+Math.sin(f/4),[".oo..o","okoooo",".oo..o"],{o:"#ff8b3d",k:INK});for(let i=0;i<3;i++)
win(t,3+i*3,17-(f*.5+i*6)%17,1,1,WHITE)}}:void 0}},bg:(d,f)=>{const k=bump(f,126,142,176,204);k>.05&&(ell(d,14,56,46*k,2.6,BLUE[0]),ell(d,14,55.6,43*k,1.6,"#7cc7ff"))},fx:(d,f)=>{if(f>
122&&f<146){const k=Math.min(ramp(f,122,126),1-ramp(f,138,146));part(d,l=>blob(l,[[30,43],[42,43],[40,50],[26,56],[6-10*k,57],[14,50],[24,45]].map(([a,b])=>[lerp2(34,a,k),b])),["#3\
f8fd0","#7cc7ff","#dff5ff"],{tidy:!1});for(let i=0;i<8;i++)drop(d,20-(f-122)*(.6+hash(i)),48-12*arc((f+i*3)%12/12),i%2?"#8fd6ff":WHITE)}if(f>134&&f<200){const y=54-Math.abs(Math.sin(
f/4))*7*(1-ramp(f,176,190));f<198&&whole(-6,y,()=>inked(d,-10,y-5,["..ooo...o",".okoooooo","ooooooo..",".oooooooo","..ooo...o"],{o:"#ff8b3d",k:INK}))}f>162&&f<192&&says(d,0,-8,"STA\
Y FOR TEA",say(f,162,192))}}),add("magritte",EGG,"Whatever this is",{len:192,once:1,keep:1,pose:f=>{const k=bump(f,10,24,150,164),a=f>40&&f<132,b=f>104?Math.min(3,Math.floor((f-104)/
9)):0;return{steady:1,room:k>.3?t=>{win(t,0,0,12,18,"#8fc8ec");for(const[x,y]of[[0,3],[8,10],[6,1]])win(t,(x+(f>>4))%14-1,y,5,2,WHITE),win(t,(x+(f>>4))%14,y-1,3,1,WHITE)}:void 0,in:2,
front:f>20&&f<156?t=>{const y=OPY+5-Math.round(12*(1-Math.min(go(f,20,34),1-go(f,146,156))));if(rect(t,OPX-1,y+1,13,1,INK),rect(t,OPX+1,y-4,9,5,"#2b2938"),rect(t,OPX+1,y-1,9,1,"#5b\
5870"),a){const v=OPY+13+Math.round(Math.sin(f/9)),u=OPX+5;b<3&&(ell(t,u,v,3.4,3.2,INK),ell(t,u,v,2.6,2.4,"#5fbf4a"),rect(t,u-1,v-2,1,1,"#c8f0a0"),rect(t,u,v-4,1,2,"#7a4a2a"),rect(
t,u+1,v-4,2,1,"#2c7a4b"),b&&rect(t,u+3-b*2,v-3,b*2+1,7,(COLOURS[LOOK.colour]||COLOURS.paper).g[1]))}}:void 0,chew:f>106&&f<140?f%6<3?1:2:0,eye:f>104&&f<180?"happy":"half",lx:f>60&&
f<100?flip(f,14,4):0}},fx:(d,f)=>{const k=Math.min(go(f,48,58),1-go(f,138,148));if(k>.05){const[x,y]=[-31,-8];note(d,x,y,"THIS IS NOT","#f4e6c0",k),note(d,x+6,y+11,"A HOUSE","#f4e6\
c0",k)}}});const INTO=(t,z,first)=>{const at2=(u,v,n)=>{const x=(u-6)*z+12,y=(v-9)*z+15,look2=(x2,y2,n2)=>{const c=COLOURS[["paper","harbour","barn","oak","plum"][(first+n2)%5]];return x2<
-1||y2<-1||x2>26||y2>31?n2?COLOURS[["paper","harbour","barn","oak","plum"][(first+n2-1)%5]].dark||INK:"#a8dcf6":x2<0||y2<0||x2>25||y2>30?INK:x2>=24?c.s[1]:x2>=6&&x2<18&&y2>=6&&y2<24?
n2<6?look2((x2-12)*2+12,(y2-15)*1.67+15,n2+1):c.dark:x2>=5&&x2<19&&y2>=5&&y2<25?INK:x2<1||y2<1?c.f[2]:x2>22||y2>28?c.f[0]:c.f[1]};return look2(x,y,0)};for(let v=0;v<18;v++)for(let u=0;u<
12;u++)win(t,u,v,1,1,at2(u+.5,v+.5))};add("droste",EGG,"All the way down",{len:192,once:1,keep:1,pose:f=>{const o=f>26&&f<150,g=(f-26)/24;return{in:f<26?18*go(f,14,24):f>150?18*(1-
go(f,152,162)):18,noarms:o,steady:1,...o?{show:t=>INTO(t,2**(1-g%1),1+Math.floor(g))}:{},eye:f>162&&f<184?"x":"open",lx:0}},fx:(d,f,P)=>{if(f>60&&f<96&&says(d,4,-6,"HELLO?",say(f,60,
96)),f>78&&f<112&&says(d,-14,12,"HELLO?",.7*say(f,78,112)),f>162&&f<184){const[x,y]=crown(P);stars3(d,f,x,y-5,11)}}}),add("jack",EGG,"Wait for it",{len:208,once:1,keep:1,pose:f=>{const o=f>
96&&f<176;return{blind:f<10?go(f,2,9):f<96?1:0,in:o||f<98&&f>9?20:18*(1-go(f,176,188)),noarms:f>6&&f<186,dx:f>78&&f<95?.8*wave(f,12):0,lean:f>97&&f<128?3*Math.sin((f-97)/2.6)*(1-ramp(
f,97,128)):0,eye:"happy",reach:0}},bg:(d,f)=>{const c=Math.min(ramp(f,6,12),1-ramp(f,186,194)),a=f<84?f/4:21;c>0&&inFrame(-13*(1-ease(c)),0,0,0,0,()=>{const l=d;rect(l,57,38,5,3,INK),
rect(l,57,39,5,1,GREY[1]);const x=62,y=39+6*Math.sin(a);line(l,x,39,x,y,INK,3),line(l,x+1,39,x+1,y,GREY[2],1),part(l,m=>rect(m,x-1,y-2,6,4),REDS,{tidy:!1})})},fx:(d,f)=>{if(f>10&&f<
82&&notes(d,f,10,22,2),f>96&&f<182){const t=f-97,h=f<170?1+.35*Math.exp(-t/14)*Math.cos(t*.75):1-go(f,170,180),sw=7*Math.sin(t*.42)*Math.exp(-t/30)+2*Math.sin(f/8),k=Math.min(1,t/4)*
h,x1=31+sw-10*k,y1=40-50*k,n=9;let p=[36,42];for(const[w,c2]of[[3.4,INK],[1.4,"#c3cae0"]]){p=[36,42];for(let i=1;i<=n*2;i++){const q=[lerp2(36,x1+6,i/(n*2))+(i%2?4:-4),lerp2(42,y1+
15,i/(n*2))];line(d,...p,...q,c2,w),p=q}}loose(d,x1,y1,14,t<24?"wide":"happy",{mouth:1}),t<16&&bang(d,t,36,18,18)}const s=go(f,14,32),j=arc(ramp(f,97,109)),e=go(f,178,206);baby(d,lerp2(
-56,-12,s)-50*e-6*ramp(f,97,109),55-14*j,f,{kind:1,walk:trip(s,e),arms:j>0,happy:f>126,look:1}),f>110&&f<146&&says(d,-40,12,"EVERY TIME",say(f,112,146),-1)}}),add("rmrf",EGG,"Read \
it before you press enter",{len:224,once:1,keep:1,pose:f=>{const g=f<120?ramp(f,44,74):1-ramp(f,150,182),gone=g>.02;return{eye:f<40?"open":f<60?"wide":f>184&&f<214?"happy":"open",steady:1,
noarms:gone,nolegs:g>.5,away:gone,lx:f<40?-1:0,mark:gone?X=>{for(let i=0;i<X.d.length;i++)if(X.d[i]){const x=i%W-OX,y=(i/W|0)-OY;hash((x>>1)*7+(y>>1)*31)*.8+(y+6)/60*.2<g*1.02&&(X.
d[i]=null)}}:void 0}},fx:(d,f)=>{if((f<120?ramp(f,44,74):1-ramp(f,150,182))>.02){const leaf=f>84&&f<158;loose(d,UX(OPX),UY(31),24,f<84?"wide":f%40<20?"open":"half",{feet:1,lx:f>90?
f%40<20?-1:1:0}),leaf&&whole(36,52,()=>inked(d,32,44,["...gg...",".gggggg.","gglgglgg",".gggggg.","..gggg.."],{g:"#46b06a",l:"#8fdc95"}))}f>6&&f<44&&says(d,-26,-4,"RM -RF /",say(f,
6,44)),f>88&&f<118&&says(d,6,6,"BIT DRAUGHTY",say(f,88,118)),f>122&&f<156&&says(d,-28,-4,"GIT RESTORE .",say(f,122,156)),f>186&&f<216&&says(d,4,-8,"PHEW",say(f,186,216))}});const QUACK=(d,x,y)=>{
part(d,l=>{blob(l,[[x-12,y-8],[x-9,y-14],[x+4,y-13],[x+13,y-17],[x+12,y-5],[x+6,y+.9],[x-6,y+.9]]),ell(l,x-5,y-20,9,8.4)},["#d9981b","#ffd23f","#fff0a0"],{n:2}),part(d,l=>blob(l,[[
x+1,y-10],[x+9,y-11],[x+7,y-5],[x+2,y-5]]),["#c98a1b","#f0b92e","#ffd23f"],{tidy:!1}),part(d,l=>rect(l,x+3,y-20,7,4),["#c9501b","#ff8b3d","#ffc08a"],{tidy:!1}),rect(d,x-2,y-24,3,4,
INK),rect(d,x-2,y-24,1,1,WHITE)};add("rubber",EGG,"It never says a word",{len:216,once:1,keep:1,pose:f=>{const t=f>34&&f<118;return{lx:-1,ly:f%48<24?1:0,mouth:t&&f%8<4?.5:0,...mul(
H1(10+3*wave(f,3),30),t?bump(f,34,42,108,118):0),eye:f<30?"calm":f<118?"open":f<138?"half":f<156?"wide":f<206?"happy":"calm",dy:-5*arc(ramp(f,142,152)),light:f>140&&f<200?1:0}},bg:(d,f)=>{
come(d,lerp2(-50,-14,go(f,2,24))-36*go(f,192,212),(l,x)=>QUACK(l,x,55),-26)},fx:(d,f)=>{for(const[a,b,w]of[[36,60,3],[64,88,5],[92,116,4]])f>a&&f<b&&bubble(d,10,-10,26,5+w*3,(x,y,l)=>{
for(let i=0;i<w;i++)rect(l,x+3,y+3+i*3,Math.min(20,Math.max(0,(f-a-i*4)*3))-i*5%7,1,["#8f8bb8","#5b55a0"][i%2])},say(f,a,b));f>118&&f<140&&says(d,-20,12,"...",say(f,118,140),-1),f>
142&&f<160&&says(d,18,-8,"!",say(f,142,162)),f>164&&f<192&&says(d,-2,-8,"YOU ARE RIGHT",say(f,164,192))}}),add("demons",EGG,"Yes, it runs on him",{len:208,once:1,keep:1,pose:f=>{const o=f>
14&&f<164,sh=[58,76,94,120].some(s=>f>=s&&f<s+3),v=f<46||f>128;return{...o?{show:t=>{win(t,0,0,12,15,"#2a2420"),win(t,0,0,12,5,"#4a3a34"),win(t,0,9,12,6,"#6b5a48");const m=v?f/7%1:
0;for(const s of[0,1])for(let i=0;i<4;i++){const h=[14,11,8,6][i],x=s?11-i:i;win(t,x,7-h/2,1,h,(Math.floor(f/7)*(v?1:0)+i)%2?"#7a2a22":"#9a4632")}win(t,4,5,4,4,INK);const e=f>46&&f<
98?1:f>100&&f<124?2:0;if(e){const c=e>1?"#c98f56":"#c2553a",y=f>94&&f<98?2:0;win(t,4,4+y,4,5-y,c),win(t,3,5+y,6,2,c),win(t,4,3+y,1,1,WHITE),win(t,7,3+y,1,1,WHITE),win(t,4,5+y,1,1,"\
#ffe168"),win(t,7,5+y,1,1,"#ffe168")}sh&&(win(t,4,8,4,3,"#ffe168"),win(t,5,7,2,5,WHITE)),win(t,5,11+(sh?1:0),2,4,"#3a3f55"),win(t,4,13,4,2,"#f0c09a"),win(t,0,15,12,3,"#8a8578"),win(
t,1,16,2,1,"#e0303e"),win(t,9,16,2,1,"#e0303e"),win(t,5,15,3,3,"#f0c09a"),win(t,5+(f%32<16?0:1),16,1,1,INK)}}:{},a1y:o&&f%10<3?5:0,a2y:sh?5:0,dx:sh?.8:0,eye:f>164&&f<196?"happy":"o\
pen"}},fx:(d,f)=>{f>24&&f<54&&says(d,-8,-8,"DOES IT RUN?",say(f,24,54)),f>168&&f<198&&says(d,2,-8,"IT RUNS",say(f,168,198))}}),add("football",EGG,"Can we have it back?",{len:224,once:1,
keep:1,pose:f=>{const h=f>=44&&f<74;return{in:h?18:f>73&&f<86?18*(1-go(f,74,84)):0,steady:1,blind:f>156?keys(f,[156,0],[160,1],[196,1],[206,0]):0,dx:f>=44&&f<52||f>172&&f<178?wave(
f,16):0,...mul(H1(1,30),bump(f,88,92,114,122)),noarms:h,eye:f<40?"calm":f<96?"x":f<122?"half":f<160?"happy":"half",lx:-1,room:void 0}},fx:(d,f,P)=>{const s=go(f,2,20),k1=f>32&&f<38||
f>164&&f<169;come(d,lerp2(-58,-20,s)-46*go(f,200,222),(d2,x)=>{f<32&&ITEMS.ball(d2,x+10,55,f/4),baby(d2,x,55,f,{kind:2,walk:trip(s,f>200),look:1,up:k1?3:0,arms:f>122&&f<150,happy:f>
118&&f<170})});const pos=f<32?null:f<44?[lerp2(-10,36,ramp(f,32,44)),lerp2(55,38,ramp(f,32,44))-16*arc(ramp(f,32,44))]:f<88?null:f<110?[...palm(P,0).map((v,i)=>v-(i?1:0))]:f<130?[lerp2(
1,-10,ramp(f,110,130)),Math.min(55,lerp2(29,55,ramp(f,110,124)**2))-8*arc(ramp(f,124,130))]:f<164?[-10,55]:f<174?[lerp2(-10,26,ramp(f,164,174)),lerp2(55,38,ramp(f,164,174))-14*arc(
ramp(f,164,174))]:[lerp2(26,-34,ramp(f,174,196))-40*go(f,200,222),Math.min(55,38+17*ramp(f,174,186)**2)-10*arc(ramp(f,186,194))];if(pos&&come(d,pos[0],(l,x)=>ITEMS.ball(l,x,pos[1],
f/4)),bang(d,f-44,36,34,14),bang(d,f-174,26,34,10),f>80&&f<98){const[x,y]=crown(P);stars3(d,f,x,y-5,11)}f>54&&f<86&&says(d,-30,14,"SORRY!",say(f,54,86),-1),f>176&&f<200&&says(d,4,-8,
"AGAIN?",say(f,176,202))}}),add("balcony",EGG,"Wherefore",{len:216,once:1,keep:1,pose:f=>{const k=bump(f,102,112,120,130);return{blind:f<12?0:keys(f,[12,0],[18,.9],[56,.9],[68,0]),
ly:1,lx:-1,side:f>70?-1:0,...mul(H1(8,30),k),light:.8*bump(f,58,66,186,200),eye:f>74&&f<200?"happy":f>56?"open":"half"}},bg:(d,f)=>{const k=bump(f,4,18,192,210);f>4&&f<210&&(still(
()=>part(d,m=>{for(let v=-8;v<=8;v++)for(let u=-8;u<=8;u++)Math.hypot(u,v)<8&&Math.hypot(u+4,v+2)>6.6&&rect(m,lerp2(40,76,k)+u,lerp2(32,-12,k)+v,1,1)},GOLD,{tidy:!1})),twinkle(d,f,
[[-10,-18,0],[14,-26,20],[58,-20,34]],"#cdd8ff"))},fx:(d,f,P)=>{const s=go(f,2,22),e=go(f,192,214),x=lerp2(-60,-14,s)-52*e,pl=f>24&&f<100||f>142&&f<188;if(baby(d,x,55,f,{kind:2,walk:trip(
s,e),look:1,happy:f>70,up:pl&&f%12<6?1:0,gear:(l,a,t)=>{f>122&&(rect(l,a+6,t-5,1,6,GREEN[0]),rect(l,a+5,t-8,3,3,"#e0303e")),part(l,m=>{ell(m,a-1,t+9,3.6,3)},WOOD,{tidy:!1}),line(l,
a+2,t+7,a+10,t+1,INK,2),rect(l,a-1,t+8,2,2,INK)}}),pl&&notes(d,f,x+4,28,3,.4),f>108&&f<124){const t=ramp(f,112,123),[px,py]=f<113?palm(P,0):[lerp2(8,-8,t),lerp2(28,34,t)-10*arc(t)];
inFrame(px,py,-t*4,0,0,()=>{rect(d,0,0,1,8,GREEN[0]),part(d,l=>rect(l,-2,-3,5,4),REDS,{tidy:!1})})}f>126&&hearts(d,f,-10,30,4,126,9),f>34&&f<60&&says(d,-34,8,"O NOOK",say(f,34,62),
-1)}});const NOTE=[UX(HX+1),UY(HY+21)],noteAt=(d,x,y)=>whole(x,y,()=>{rect(d,x,y,10,8,INK),rect(d,x+1,y+1,8,6,"#ffd84d"),rect(d,x+2,y+2,6,1,INK),rect(d,x+2,y+4,4,1,INK)});add("parc\
el",EGG,"He was in the whole day",{len:208,once:1,keep:1,pose:f=>{const w=f>24&&f<96,r=bump(f,142,150,176,186);return{...f>172?mul(H1(lerp2(NOTE[0]+3,MIDDLE-3,go(f,184,194)),lerp2(
NOTE[1]+6,SILLY-5,go(f,184,194))),bump(f,173,183,195,203)):{},...w?mul(H2(64,22+4*wave(f,5)),bump(f,24,32,86,96)):{},lx:f<140?-1:0,ly:f>142&&f<178?1:0,eye:f<60?"happy":f<110?"open":
f<142?"wide":f<160?"half":f<200?"mad":"calm"}},fx:(d,f,P)=>{const s=go(f,2,28),e=go(f,96,134),x=lerp2(-68,8,s)-78*e,cap=(l,a,t)=>{part(l,m=>{rect(m,a-6,t-4,11,4),rect(m,a-9,t-1,6,2)},
["#7a4a2a","#b57a48","#dca873"],{tidy:!1}),f>4&&(part(l,m=>rect(m,a-5,t-16,12,11),["#8a5a3b","#c98f56","#ecc08a"],{tidy:!1}),rect(l,a,t-16,2,11,"#fff0dc"))};f<136&&come(d,x,(l,x2)=>{
baby(l,x2,55,f,{kind:3,walk:trip(s,e),look:1,arms:1,gear:cap}),f>4&&f<70&&noteAt(l,x2-1,26)});{const h=go(f,70,82),t=go(f,184,194),z=go(f,194,201),fn=l=>noteAt(l,lerp2(lerp2(x-1,NOTE[0],
h),MIDDLE-5,t),lerp2(lerp2(26,NOTE[1],h),SILLY-9,t)+12*z);f>=70&&z<1&&(z>0?inOpening(d,P,fn):fn(d))}f>34&&f<62&&says(d,40,-8,"HELLO!",say(f,34,62),-1),f>66&&f<96&&says(d,-30,-10,"N\
OBODY HOME",say(f,66,98),-1),f>148&&f<186&&says2(d,-4,-16,"I WAS","RIGHT HERE",say(f,148,186))}}),add("steal-wire",EGG,"Cuts it from the window",{len:92,once:1,keep:1,pose:f=>{const k=bump(
f,4,13,68,78),z=[20,36,52].map(t=>bump(f,t-4,t,t+1,t+6)).reduce((a,b)=>Math.max(a,b));return{...mul(H1(-1-2*z,27),k),lean:2*k,eye:f<60?z>.4?"mad":"open":f<84?"happy":"calm",lx:-1}},
held:(d,f,P)=>{const u=go(f,0,4)*(1-go(f,78,84)),k=go(f,4,13)*(1-go(f,68,78));if(u<=0)return;const[px,py]=palm(P,0),x=lerp2(MIDDLE+6,px,k),y=lerp2(SILLY-3+14*(1-u),py,k),t=[20,36,52].
find(t2=>f>=t2-6&&f<t2+5),o=.15+.85*go(f,12,15)*(1-go(f,63,68))*(t===void 0?1:Math.min(1,Math.abs(f-t)/5)),fn=l=>{for(const s of[-1,1])line(l,x,y,x-17,y+s*7*o-1,INK,4),line(l,x,y,x-
16,y+s*7*o-1,GREY[2],1.6);part(l,m=>{ell(m,x+3,y-3,2.6,2.4),ell(m,x+3,y+3,2.6,2.4)},REDS,{tidy:!1})};k>0?fn(d):inOpening(d,P,fn)},fx:(d,f,P)=>{const[x,y]=palm(P,0);for(const t of[20,
36,52])bang(d,f-t,x-15,y-1,6)}}),add("steal-door",EGG,"It was open",{len:176,once:1,keep:1,pose:f=>({blind:keys(f,[4,0],[12,1],[92,1],[102,0]),noarms:f>6&&f<96,eye:f>100&&f<164?"ha\
lf":"calm",lx:-1,dx:[36,54,72].some(s=>f>=s&&f<s+3)?1:0,...mul(H1(9,42),bump(f,112,120,146,156))}),fx:(d,f)=>{const H3=[36,54,72],s=go(f,8,26),e=go(f,150,174),x=lerp2(-66,-8,s)-58*
e,n=H3.find(h=>f<h+8),k=n?bump(f,n-7,n,n+1,n+7):0;come(d,x,(d2,x2)=>{baby(d2,x2,55,f,{kind:1,walk:trip(s,e),look:1,arms:k>.4,shut:f>104&&f<130}),inFrame(x2+9,42,lerp2(-.5,1.1,k),0,
0,()=>{part(d2,l=>rect(l,-1,-13,3,16),WOOD,{tidy:!1}),part(d2,l=>poly(l,[[2,-15],[8,-17],[8,-6],[2,-8]]),GREY,{tidy:!1})})});for(const h of H3)bang(d,f-h,21,34,7);f>104&&f<146&&says(
d,-4,-8,"IT WAS OPEN.",say(f,104,146))}}),add("steal-hal",EGG,"Opens it, of course",{len:160,once:1,keep:1,pose:f=>{const o=f>20&&f<60;return{blind:keys(f,[6,0],[14,1],[64,1],[72,0]),
noarms:f>8&&f<66,eye:f>70&&f<150?"happy":"calm",lx:-1,...mul(H1(8,34+3*wave(f,4)),bump(f,74,82,104,112)),mark:f>12&&f<66?onWall(d=>{const g=.5+.5*Math.sin(f/5);ell(d,OPX+5.5,OPY+8,
4.4,4.4,INK),ell(d,OPX+5.5,OPY+8,3.4,3.4,"#6e0f16"),ell(d,OPX+5.5,OPY+8,1.6+g*.8,1.6+g*.8,"#ff3a2a"),rect(d,OPX+5,OPY+7,1,1,"#ffe168")}):void 0}},fx:(d,f,P)=>{const s=go(f,4,24),j=ramp(
f,116,128),x=lerp2(-60,6,s);j<1&&hopIn(d,P,j,x,(l,u,v)=>baby(l,u,v,f,{kind:1,walk:s<1?1:0,fly:j>0,look:1,happy:f>84})),f>28&&f<58&&says(d,-24,-6,"OPEN IT?",say(f,28,58),-1),f>68&&f<
112&&says(d,6,-8,"SURE.",say(f,68,112))}}),add("steal-pass",EGG,"Everybody may pass",{len:176,once:1,keep:1,pose:f=>{const k=go(f,7,17)*(1-go(f,158,169));return{...mul(H1(2,26),k),
eye:f>44?"happy":"mad",lx:-1,ly:f>50?1:0,dy:f>28&&f<32?-2.5:0,light:0}},held:(d,f,P)=>{const u=go(f,2,6)*(1-go(f,170,175)),o=go(f,7,17)*(1-go(f,158,169)),v=go(f,17,25)*(1-go(f,149,
158));if(u>0){const[x,y]=palm(P,0),l=layer();inFrame(lerp2(MIDDLE+26,x,o),lerp2(SILLY-4+14*(1-u),y,o),-Math.PI/2*(1-v),0,0,()=>{part(l,m=>rect(m,-1,-20,3,50),WOOD,{tidy:!1}),part(l,
m=>ell(m,.5,-22,4,4),["#c98a1b","#ffe168",WHITE],{tidy:!1})}),o>0?l.forEach((c,i)=>{c&&(v>0||i%W<OPX+OPW+OX)&&(d[i]=c)}):inOpening(d,P,m=>l.forEach((c,i)=>{m[i]=c})),f>26&&f<40&&star(
d,x,y-22,6-Math.abs(f-32)*.6,WHITE)}},fx:(d,f,P)=>{f>20&&f<50&&says(d,8,-10,"YOU SHALL",say(f,20,50)),f>52&&f<84&&says(d,12,-10,"COME IN",say(f,52,84));for(let i=0;i<3;i++){const s=48+
i*22,x=lerp2(-60,16,ramp(f,s,s+34)),j=ramp(f,s+34,s+46);f>s&&j<1&&hopIn(d,P,j,x,(l,u,v)=>baby(l,u,v,f,{kind:i+1,walk:j?0:1,fly:j>0,happy:1,look:1}))}}}),add("steal-qblock",EGG,"Pay\
s out at the window",{len:176,once:1,keep:1,pose:f=>{const h=go(f,6,24)*(1-go(f,142,158)),H3=[56,82,108],b=H3.find(s=>f>=s&&f<s+8);return{dy:-24*h-(b?4*arc((f-b)/8):0)+1*wave(f,1)*
h,tuck:.8*h,eye:b?"wide":f>114?"happy":"open",ly:1,noshadow:h>.2}},fx:(d,f,P)=>{const s=go(f,14,40),e=go(f,140,172),H3=[56,82,108],j=H3.find(s2=>f>=s2-7&&f<s2+8),y=j?12*arc((f-j+7)/
15):0;baby(d,lerp2(-60,36,s)-96*e,57-y,f,{kind:2,walk:trip(s,e),look:1,happy:1,fly:y>0,shut:y>8});for(const h of H3){const t=f-h;if(t>=0&&t<30){const q=t/30,u=lerp2(MIDDLE,-4,q),v=18-
30*arc(Math.min(1,q*1.2))*(q<.84?1:0)+46*Math.max(0,(q-.42)/.58)**2,fn=l=>spin(l,u,v,Math.cos(t*.8));t<3?inOpening(d,P,fn):sink(d,0,fn)}}f>112&&f<140&&says(d,-14,-30,"NO CHANGE",say(
f,112,140))}});const seal=d=>{for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(d[i]||!d[i-1]||!d[i-W])continue;const right=d[i+1],below=d[i+W];right&&below?d[i]=INK:below&&
d[i+2]&&d[i+1+W]&&d[i+1-W]?d[i]=d[i+1]=INK:right&&d[i+W+1]&&d[i+W-1]&&d[i+2*W]&&(d[i]=d[i+W]=INK)}return d},LONG=["cable","plug","cord","bank","gone","umbrella"];for(const k in ITEMS){
const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(LONG.includes(k)?SC:1,x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}for(const a of Object.values(A))a.speed&&(a.speed=Math.round(
a.speed*.8*1e3)/1e3);const LIDS={birdhouse:{cut:21,low:26},beachhut:{cut:22},treehouse:{cut:25},haunted:{cut:22},gingerbread:{cut:23,low:24},igloo:{cut:26,x0:20,x1:58},postie:{cut:23}},
OPENS=34,SHUT=194,lidOf=o=>LIDS[wears(o)[0]],ON_POSTS=["washing","swallows"],SHOVED={tophat:11,beanie:13,santa:10,crown:13,lovebirds:11,cat:11,stork:11,stuck:9,witch:13},DEEP=33,LID=8,
RISE=14,RIM=21,hatch=o=>!SUITS[wears(o)[0]]||!!SUITS[wears(o)[0]].hatch,aside=o=>hatch(o)&&hatOf(o)&&!ON_POSTS.includes(hatOf(o)),farOf=o=>SHOVED[hatOf(o)]||8,downTo=o=>hatch(o)?DEEP-
LID:lidOf(o)?47-lidOf(o).cut:DEEP,waits=o=>aside(o)||hatch(o)&&!!SUITS[wears(o)[0]],UPP=(f,o)=>{const k=waits(o)?8:0;return go(f,42+k,54+k)*(1-bump(f,82,86,96,110))*(1-go(f,172-k,184-
k))},PUSHED=f=>go(f,32,41)*(1-go(f,186,195)),GRIP=f=>bump(f,27,31,41,45)+bump(f,182,186,195,199),unroofed=(d,f,P,o)=>pixels(()=>{const{cut,low=cut,x0=23,x1=53}=lidOf(o),suit=SUITS[wears(
o)[0]],rim=cut+1,X={d,f,P,o},open=go(f,OPENS,48)*(1-ramp(f,180,SHUT)**2),a=(open*90+6*bump(f,45,49,50,54)+5*bump(f,SHUT,SHUT+2,SHUT+3,SHUT+5))*DEG,up=go(f,50,62)*(1-bump(f,82,86,96,
110))*(1-go(f,164,176)),arm2=bump(f,29,OPENS,50,57)+bump(f,172,178,SHUT-2,SHUT+3);if(a>.01){const lid=layer(),c=Math.cos(a),s=Math.sin(a),hx=x1,hy=cut;for(let y=-OY;y<=low;y++)for(let x=-OX;x<
W-OX;x++)if(y<=cut||x<x0||x>x1){const i=(y+OY)*W+x+OX;lid[i]=d[i],d[i]=null}for(let x=x0;x<=x1;x++)for(const[y,q]of[[cut,INK],[cut-1,suit.dark],[cut-2,suit.wall]])(x>x0&&x<x1||y===
cut)&&(lid[(y+OY)*W+x+OX]=q);const deep=5;rect(d,x0,rim-deep,x1-x0+1,deep+1,INK),rect(d,x0+1,rim-deep+1,x1-x0-1,1,suit.f[2]),rect(d,x0+1,rim-deep+1,2,deep,suit.f[1]),rect(d,x1-2,rim-
deep+1,2,deep,suit.s[1]),rect(d,x0+3,rim-deep+2,x1-x0-5,deep-1,suit.wall),rect(d,x0+3,rim-1,x1-x0-5,1,suit.dark);for(let y=-OY;y<rim+8;y++)for(let x=-OX;x<W-OX;x++){const u=x-hx,v=y-
hy,q=lid[(Math.round(-u*s+v*c+hy)+OY)*W+Math.round(u*c+v*s+hx)+OX];q&&(x>x1||y<rim)&&rawp(d,x,y,q)}const l=layer(),g=suit.g;if(up>.05){const x=x0+(x0<23?11:7),y=rim-Math.round(RISE*
up);loose(l,x,y,RISE+4,f>82&&f<96?"wide":f>147&&f<151?"shut":f>102&&f<120?"half":"open",{lx:f<66?0:f<80?-1:f<118?0:f<134?1:f<152?-1:0}),suit.him?.(l,x,y),suit.him2?.(l,x,y)}if(arm2>
.05){const k=clamp(arm2),px=lerp2(hx-13,hx-12*c-s*2,k),py=lerp2(rim+5,hy-12*s+c*2,k);part(l,m=>{line(m,hx-13,rim+5,px,py,1,3),rect(m,Math.round(px)-1,Math.round(py)-1,4,4)},g,{n:1})}
for(let y=-OY;y<rim;y++)for(let x=x0-2;x<W-OX;x++){const q=l[(y+OY)*W+x+OX];q&&rawp(d,x,y,q)}}suit.air?.(X,wears(o)[0]==="birdhouse"?go(f,24,38)*(1-go(f,196,212)):1)});add("over","\
Waiting","Has a look through the roof",{len:224,keep:1,steady:1,about:"Quiet hours: the house stays down, and he opens the hatch",pose:(f,o)=>{const up=go(f,10,28)*(1-go(f,198,216));
return{sunk:hatch(o)||lidOf(o)?downTo(o):lerp2(DEEP,14,up),bow:go(f,26,40)*(1-go(f,188,202)),lid:lidOf(o)?1:0,in:lidOf(o)?20*go(f,24,32)*(1-go(f,198,206)):0,hatx:aside(o)?farOf(o)*
PUSHED(f):0,noshadow:1,lx:f>60&&f<168?f%60<30?-1:1:0,eye:f%70<3?"shut":"open"}},fx:(d,f,P,o)=>{if(lidOf(o))return unroofed(d,f,P,o);if(!hatch(o))return;const c=SUITS[wears(o)[0]]||
COLOURS[o.colour]||COLOURS.paper,by=aside(o),k=waits(o)?8:0,open=go(f,34+k,42+k)*(1-go(f,182-k,190-k)),t=UPP(f,o),low=ON_POSTS.includes(hatOf(o)),x=by?25:32,grip2=by?GRIP(f):0,gone=by?
farOf(o)*PUSHED(f):17;open<.05&&grip2<.05||pixels(()=>{const l=layer(),tall=Math.round((low?7:12)*open),y=RIM-Math.round((low?9:RISE)*t);if(tall){part(l,m=>rect(m,x,RIM-tall,17,tall+
1),c.s,{tidy:!1});for(let i=0;i<(RIM-1+OY)*W;i++)d[i]&&(l[i]=0)}if(rect(l,x,RIM-1,open>.05?17:Math.round(gone)+3,2,INK),t>.05&&loose(l,x+3,y,RISE+4,f>74&&f<88?"wide":f>147&&f<151?"\
shut":f>94&&f<116?"half":"open",{lx:f<60?0:f<74?-1:f<116?0:f<134?1:f<152?-1:0}),grip2>.05){const hx=x+Math.round(gone),hy=RIM-Math.round(7*grip2);part(l,m=>{rect(m,hx,hy+1,4,9),rect(
m,hx+1,hy,2,1)},c.g,{n:1})}const end=(RIM+1+OY)*W;for(let i=0;i<end;i++)l[i]&&(d[i]=l[i])})}}),again("over",{intro:{len:30,pose:(f,o)=>({sunk:lerp2(0,downTo(o||{}),go(f,10,28)),ly:f>
3?1:0,noshadow:f>10})},outro:{len:26,pose:(f,o)=>({sunk:lerp2(downTo(o||{}),0,go(f,2,20)),noshadow:f<16,eye:f>18?"happy":"open"})}});const fpsOf=id=>A[id].fps||FPS,ANIMS=Object.keys(
A),intoOf=a=>a?.item?24:a?.intro?.len||0,awayOf=a=>a?.item?a.back==="gone"?0:24:(a?.outro||a?.intro)?.len||0,total=(id,cycles=1,inHand)=>intoOf(A[id])-(A[id].item&&inHand?24:0)+A[id].
len*cycles+awayOf(A[id]),ASIDE=9,GAZE=((P,{k,x,y})=>{P.side+=1.6*x*k,P.in-=y<-.4?k:0,P.lx=1.5*x*k,P.ly=1.5*y*k});function posed(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};
let phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=24);const there=o.lying||o.inHand;a.item&&(f<24?(phase="in",k=f/24):f>=24+L*n?(phase="out",k=Math.max(0,1-(f-24-L*n+1)/
24)):g=f-24);const from=o.cut===void 0?a.up?.[1]??0:Math.min(a.up?.[1]??0,L),way=a.up&&!(phase==="in"&&there)&&(f<24+a.up[0]&&!there?"in":f>=24+L*(n-1)+from?"out":""),done=f-24-L*(n-
1)-from;way&&(phase=way,g=way==="in"?Math.max(0,f-24):o.cut??Math.min(L-1,f-24-L*(n-1)),k=way==="in"?f/(24+a.up[0]):Math.max(0,1-done/(L-from+24-1)));let part2=null,back=!1;const into=a.
item?0:intoOf(a);if(into?(g=f-into,f<into?(phase="part",part2=a.intro,g=f):f>=into+L*n&&(phase="part",part2=a.outro||a.intro,back=!a.outro,g=Math.min(part2.len-1,f-into-L*n),back&&
(g=part2.len-1-g))):a.outro&&f>=L*n&&(phase="part",part2=a.outro,g=Math.min(part2.len-1,f-L*n)),part2)Object.assign(P,part2.pose(g,o));else if(phase==="loop")g=a.once?Math.min(g,L-
1):(g%L+L)%L,Object.assign(P,a.pose(g,o));else if(way){const q={...REST,...a.pose(g,o)},m=way==="in"?go(f,24*.5,24):1-go(done,L-from,L-from+24*.5);Object.assign(P,q);for(const key in REST)
P[key]=lerp2(REST[key],q[key],m);it=fetch(a,k,way==="in"?a.up[0]:o.cut??a.up[1],P,o)}else{const q={...REST,...a.pose(phase==="in"?0:L-1,o)},m=go(k,.55,1);for(const key in REST)P[key]=
lerp2(REST[key],q[key],m);P.sit=q.sit,it=pull(a,k,P,m)}P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.
gaze&&GAZE(P,o.gaze);const before=part2?{...REST,...part2.pose(clamp(g+(back?2:-2),0,part2.len-1),o)}:phase==="loop"?{...REST,...a.pose(a.once?Math.max(0,g-2):(g-2+L)%L,o)}:P;if(P.
vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),phase==="loop")for(let n2=-ASIDE;n2<=ASIDE;n2++){const h=a.once?g+n2:(g+n2+
L)%L,q=h>=0&&h<L&&a.pose(h,o);q&&(q.show||q.bare)&&(P.clear=Math.max(P.clear,ease(1-Math.max(0,Math.abs(n2)-1)/ASIDE)))}return P._={id,g,f,phase,part:part2,it,k,age:f-(a.item?24:into),
left:total(id,n)-1-f},P}const FAR=6,away=(P,i)=>P.noarms||P[i?"gone2":"gone1"],NEXT=6,posing=(id,f,o)=>{const P=posed(id,f,o),{phase,k,g}=P._;if(!A[id].stays||o.inHand||!(phase==="\
in"&&k>.9||phase==="loop"&&g<NEXT&&f<24+NEXT))return P;const from=Math.ceil(24*.9),p=posed(id,from,o),q=posed(id,24+NEXT,o),t=ease((f-from)/(24+NEXT-from));return P.a1x=lerp2(p.a1x,
q.a1x,t),P.a1y=lerp2(p.a1y,q.a1y,t),P};function poseAt(id,f,o={}){const P=posing(id,f,o),T=total(id,o.cycles||1,o.inHand),near=new Map([[0,P]]),at2=n=>(near.has(n)||near.set(n,f+n<
0||f+n>=T?null:posing(id,f+n,o)),near.get(n));P.even=[0,1].map(i=>{let x=0,y=0;for(let n=-3;n<3;n++){const p=at2(n),q=at2(n+1);if(!p||!q||away(p,i)||away(q,i))continue;const[a,b]=hand1(
p,i),[c,e]=hand1(q,i),r=Math.hypot(c-a,e-b);if(r<=FAR)continue;const m=r>14?3:2,k2=(1-FAR/r)*(ease(clamp((m-.5-n)/(2*m)))-(n<0?1:0));x+=(c-a)*k2,y+=(e-b)*k2}return x||y?[x,y]:null});
const{it,k,phase}=P._,by=P.even[0];return by&&it&&phase!=="loop"&&k>=.3&&(k<.84||it.l)&&(it.x+=by[0],it.y+=by[1],it.l&&(it.dx=Math.round(it.dx+by[0]*.8),it.dy=Math.round(it.dy+by[1]*
.8))),P}const peeping=(d,P)=>{const l=layer(),k=Math.round(P.sunk)*W,end=(FLOOR+1+OY)*W;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return l},HANDED=["squeeze","squeeze-wait","call",
"teach","crew","thanks","carry","give","take"],TOP2=6,sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!a.intro&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+
1)/6,(P._.age+1)/6);function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=P._.part||A[P._.id],own2=!!it?.l,now=phase==="loop"||phase==="part"||own2&&f>=24&&g<a.len-1,
size=sizeOf(A[P._.id],P,o),props=fn=>{if(size>=1)return fn(d);const t=layer();fn(t),pieces(d,t,size)};M=[1,0,0,1,0,0],now&&a.bg&&props(l=>a.bg(l,g,P,o));const thing=l=>still(()=>{if(it?.
l)return it.size&&(it.within?inOpening(l,P,m=>moved(m,it)):moved(l,it));it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y,a.unroll?it.k:void 0)}),him=(l,w)=>figure(
l,P,{...o,f,held:own2?thing:now&&a.held?l2=>still(()=>{if(size>=1||o.coming!==void 0&&a.item)return a.held(l2,g,P,o);const t=layer();a.held(t,g,P,o),pieces(l2,t,size)}):it?.beak?thing:
null,onHead:now&&a.onHead?(l2,X)=>a.onHead(l2,X,g,P,o):null,behind:it?.under?thing:now&&a.mid?l2=>a.mid(l2,g,P,o):null}),body=layer();P.zoom<1?grow(body,P.zoom,38+P.dx,43+P.dy,him):
him(body),seal(body).forEach((c,i)=>{c&&(d[i]=c)}),it&&!it.under&&!it.beak&&it.size!==0&&(it.within?inOpening(d,P,l=>grow(l,it.size??1,it.x,it.y,thing)):grow(d,it.size??1,it.x,it.y,
thing)),now&&a.fx&&!(own2&&a.flies)&&props(l=>a.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,38+P.dx+(P.sx||0),Math.max(5,17+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&a.post&&
!o.nopost?a.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P):all}const around=(P,o)=>{const{id,g,phase,it,part:part2}=P._,a=part2||A[id],under2=layer(),over2=layer();if(phase==="loo\
p"||part2?(a.bg?.(under2,g,P,o),a.mid?.(under2,g,P,o),a.fx?.(over2,g,P,o),a.held?.(over2,g,P,o)):it?.l?it.size&&moved(over2,it):it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](
over2,it.x,it.y),phase==="loop"&&a.post){const p={...P},was=render(p,{...o,nopost:1});a.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over2[i]=c)})}return[under2,over2]},
draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(W,H);for(let i=0;i<d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=
parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>7?parseInt(c.slice(7,9),16):255}x.putImageData(img,
0,0)};class Mascot{constructor(canvas,opts={}){this.canvas=canvas,canvas.width=W,canvas.height=H,this.opts=opts,this.still=opts.still??matchMedia("(prefers-reduced-motion: reduce)").
matches,this.onframe=null,this.id="idle",this.t0=performance.now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick=now=>{this.raf=requestAnimationFrame(tick),this.step(
now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=this.pose;const p=this.pose?._;return p&&p.left>
5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,...o},this.forever=o.cycles===0,this.forever&&(this.
o.cycles=1e6),this.t0=performance.now(),this.last=-1,new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*
fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.id,this.o.cycles,this.o.inHand);if(!this.forever&&
f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.end?.(!0)}const o={...this.opts,...this.o};this.
lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(this.id,this.still?a.item?44:a.once?Math.min(20,a.len-1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.
blend/7);for(const k in REST){let v=this.from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp2(v,P[k],t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.
still){const{l,n:n2}=this.rest;pieces(d,l[0],n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(
this.raf)}}const kit2={as,turned:inFrame,SIZE:.8,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,lerp:lerp2,ease,clamp,wave,ITEMS,whole,steady,cell,frame:(id,f,o={})=>{
const was=o.from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.
round((v-P[key])/TAU)*TAU),P[key]=lerp2(v,P[key],e)}}if(k<1){was.P.shades&&!P.shades&&(P.shades=was.P.shades*(1-k)),was.P.birdshades&&k<.6&&(P.birdshades=1);const w=was.P.wig;w&&!P.
wig&&(P.wig=(d2,X,front)=>{const[u,v]=at(X(26),20);grow(d2,1-k,u,v,l=>w(l,X,front))})}const last=was?.P?._.id,d=render(P,k<1&&last!==id&&!(HANDED.includes(last)&&HANDED.includes(id))?
{...o,coming:k}:o);return k<1&&was.P._.left>5&&was.P._.id!==id&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),d.P=P,d.o=o,d}finally{MIRROR=
!1,ROOM=null}},crop:fn=>{const l=layer();fn(l);let x0=W,y0=H,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%W,y=i/W|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.
max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*W+x]);return{w:x1-x0+1,h:y1-y0+1,px}},picture:(w,h,fn)=>{const l=layer(),o=[SX,SY];SX=SY=0,fn(l),[
SX,SY]=o;const px=[],a=OX-(w>>1),b=OY-h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*W+x+a]:null);return{w,h,px}},task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,
l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],
{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),
line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,group:A[k].group,once:!!A[k].once}])),introOf:id=>intoOf(A[id]),outroOf:id=>awayOf(
A[id]),...EXTRA},tailor={bite:["eat-sandwich","sandwich"],head:(id,p)=>{p?HATS[id]=()=>[p.rows,p.pal,p.x,p.h-p.y]:delete HATS[id]},neck:(id,p)=>{p?WORN[id]={last:({d})=>pixels(()=>inked(
d,Math.round(PX(36))-p.x,Math.round(PY(46))-p.y,p.rows,p.pal))}:delete WORN[id]},colour:(id,c)=>{c?COLOURS[id]={...COLOURS.paper,f:c,s:c.map(x=>mix(x,INK,.4)),dark:mix(c[0],INK,.8),
wall:mix(c[0],INK,.6)}:delete COLOURS[id]}};kit2.handsAt=(id,f)=>{const P=poseAt(id,f);return[0,1].map(i=>P.noarms||P[i?"gone2":"gone1"]||rests(P,i)&&(P.blind>=.8||P.in>9&&!P.reach)?
void 0:hand0(P,i))};const api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,W,H,OX,OY,FPS,FLOOR,PULL:24,total,draw,layer,paint,Mascot,kit:kit2,tailor};typeof module<
"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const until=async(s,f)=>{for(;s.pet.player.f<f;)await s.wait(30)},SCENES={lighthouse:async s=>{
s.shade(.45);const l=s.invite();for(const g of l)g.do(async x=>{await x.wait(1600+Math.random()*900),x.dir=x.x<s.pet.x?1:-1,await x.act("meet"),x.loop(x.idle())},12e3);const show=s.
play("lighthouse");await until(s,152),s.shade(0),await show},bigbad:async s=>{const p=s.pet,u=s.u,on=s.ground,side=p.dir,l=s.invite(),show=s.play("bigbad"),gust=(far,ms)=>{for(const g of l){
const q=g.pet;q.key!==p.key||(q.x-p.x)*side>0||g.do(async x=>{const a=x.x,b=x.pack.heavy>.9?a:Math.min(on.x1-x.half,Math.max(on.x0+x.half,a-side*far*u));x.dir=side,x.loop(x.pick("s\
cared")),await x.over(ms,t=>{x.x=a+(b-a)*t*(2-t)}),x.loop(x.idle())},6e3)}for(let i=0;i<16;i++)s.bit(p.x-side*(p.half+4*u),p.y-(4+Math.random()*40)*u,{color:i%3?"#cdd8ff":"#7fbf5a",
size:2*u,delay:i*70,to:[[-side*(90+Math.random()*90)*u,(Math.random()*20-14)*u,0]],ms:900})};await until(s,66),gust(26,1700),await until(s,118),gust(48,2e3),await until(s,160),s.shake(
4),s.react("laugh"),await show},train:async s=>{const p=s.pet,on=s.ground,far=444*.8*p.cell,m=p.half+60*s.u,[a,b]=p.range(),round=on.x1-on.x0>s.w*.85,look=p.dir,left=look<0?p.x-a:b-
p.x,back=look<0?b-p.x:p.x-a;!round&&left<far&&back>left&&(p.dir=-look);const d=p.dir,x0=p.x,off=s.danger(()=>p.x,p.half*1.1),show=s.play("train");await until(s,40),(round||Math.max(
left,back)>=far)&&await s.carry(148/16*1e3,t=>{let x=x0+d*far*t;if(round){const w=on.x1-on.x0+2*m,z=on.x0-m;x=z+((x-z)%w+w)%w}p.x=x,s.rides?.()}),off();const[c,e]=p.range();p.x<c||
p.x>e?(await show,await s.walk(Math.max(c,Math.min(e,p.x)))):await show},wall:async s=>{const p=s.pet,u=s.u;p.dir=p.x<s.w/2?-1:1,s.shake(6),s.burst(p.x+p.dir*p.half,p.y-20*u,["#c98\
f56","#8b8483","#ffffff"],18,60,2*u),await s.play("dizzy"),s.say("Semi-detached. Very sought after.",3500),await s.play("hammer")},space:async s=>{s.say("Lovely view up there. Terr\
ible heating.",4e3),await s.play("sneeze"),s.say("And no neighbours at all.",3e3),await s.play("blinds")}},own=PIXEL_MASCOTS.nook,{kit,COLOURS:SKINS,W:PIC_W,H:PIC_H,OX:LEFT,OY:TOP,
FLOOR:GROUND,FPS:RATE,A:ANIM}=own,{lerp}=kit,SNOWY=["beanie","santa","scarf","stuck"],LOOKS=own.SLOTS,hats=LOOKS.head.filter(c=>!["beanie","santa","stuck","horseshoe","lovebirds","\
stork","ears","parasol","swallows","witch"].includes(c));Object.assign(own,{about:"Our take on OpenCode: a small house on two legs, and somebody is home",basedOn:{what:"the OpenCod\
e logo",owner:"the OpenCode project"},feet:{x:38+LEFT,y:GROUND+1+TOP},body:{w:31,h:37,over:8,reach:24},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>kit.frame(id,f,o),intro:kit.
introOf,outro:kit.outroOf,hold:id=>ANIM[id]?.up,stands:id=>ANIM[id]?.at&&(38.5-ANIM[id].at[0])*kit.SIZE,fps:id=>ANIM[id]?.fps||RATE,gaze:{speed:6,patience:18,turns:!1},peeks:.03,states:{
idle:["idle","idle","sway","lounge","stare","hide"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","drink","yawn","sneeze","blinds","switch","mou\
se","water","bird","dusting","ball"],thinking:["think","rounds","lamp","pace"],writing:["work","rush","scribe"],tool:["torch","read","toolbox","hammer"],subagents:["toolbox","work",
"hammer"],calling:["bell"],thanks:["flag"],compacting:["load","unpack"],waiting:["wave","bell","sign","ask","knock"],done:["party","rave","flag","ribbon"],failed:["burnt","slam","e\
rror","dizzy","faint"],asleep:["sleep","snore","nightcap"],waking:["wake","stretch"],tap:["hearts","nuzzle","ring","tickled"],tickle:["ruffle","bucket"],hungry:["hungry","tummy","b\
eg","bare"],full:["full"],kick:["slam"],growing:["grow"],hello:["wave"],coin:["coin"],meet:["wave","welcome","nuzzle","ring"],give:["give"],take:["take"],drag:["drag"],shaken:["sha\
ken"],woozy:["woozy"],air:["fall"],land:["land"],music:["squeeze"],ready:["squeeze-wait"],scared:["scared"],slip:["slip"],faint:["down"],revive:["getup"],snubbed:["slam"],hide:["hi\
de"],party:["rave"],leap:["diving"],hero:["heropose"],pour:["bucket"],sing:["sing"]},glide:[22,44],pace:{id:"walk",speed:ANIM.walk.speed},moves:Object.fromEntries([["walk",{rate:1.9}],
["run",{rate:1.7}],["carry",{rate:1.9}],["sneak"],["roll",{level:2}],["flee",{hidden:!0}],["skate",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),cuts:{
play:"steal-wire",bites:[20,36,52],at:[44,23],word:"SNIP",tell:"hide"},heavy:.7,pranks:{housecall:5,campfire:3,fountain:3,tower:2,wake:2},foods:[{id:"cookie",name:"Cookie",eat:"eat"},
{id:"pie",name:"Pie from the window sill",eat:"eat-pie"},{id:"pickle",name:"Very big pickle",eat:"eat-pickle"},{id:"sandwich",name:"Sandwich",eat:"eat-sandwich"},{id:"soup",name:"S\
oup of the day",eat:"eat-soup"},{id:"noodles",name:"Noodles to take away",eat:"eat-noodles",rarity:"common"},{id:"mug",name:"Cup of tea",eat:"drink",rarity:"common"}],things:[{id:"\
ball",name:"Ball",use:"ball",quick:!0},{id:"book",name:"Book",use:"story",quick:!0,says:!0},{id:"brush",name:"Pot of paint",use:"paint",quick:!0},{id:"scope",name:"Telescope",use:"\
stargaze",quick:!0},{id:"can",name:"Watering can",use:"garden",quick:!0},{id:"key",name:"His own key",use:"locked",quick:!0},{id:"mat",name:"Welcome mat",use:"welcome",quick:!0,gives:"\
friend"},{id:"duck",name:"Rubber duck",use:"bath",quick:!0},{id:"record",name:"Record",use:"gramophone",quick:!0},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"domino",
name:"Lost domino",use:"ribbon",gives:"friend"}],thing:id=>kit.crop(l=>kit.ITEMS[id](l,30,50)),wear:[{id:"plain",name:"Just the house"},{id:"tophat",name:"Top hat",rarity:"common"},
{id:"party",name:"Party hat",rarity:"common"},{id:"vane",name:"Weathercock",rarity:"uncommon"},{id:"aerial",name:"Aerial",rarity:"uncommon"},{id:"cat",name:"A cat on the roof",rarity:"\
uncommon"},{id:"washing",name:"Washing day",rarity:"rare"},{id:"crown",name:"Crown",rarity:"rare"},{id:"bowtie",name:"Bow tie",rarity:"common"},{id:"number",name:"House number",rarity:"\
common"},{id:"curtains",name:"Curtains",rarity:"uncommon"},{id:"shades",name:"Sunglasses",rarity:"uncommon"},{id:"ivy",name:"Ivy",rarity:"uncommon"},{id:"open",name:"Open for busin\
ess",rarity:"rare"},{id:"beanie",name:"Woolly hat",rarity:"common",season:"winter"},{id:"scarf",name:"Scarf",rarity:"common",season:"winter"},{id:"santa",name:"Santa hat",rarity:"u\
ncommon",season:"christmas",auto:!1},{id:"stuck",name:"Somebody is stuck in the chimney",rarity:"rare",season:"christmas"},{id:"wreath",name:"Wreath",rarity:"uncommon",season:"chri\
stmas"},{id:"horseshoe",name:"Lucky horseshoe",rarity:"uncommon",season:"newyear"},{id:"lovebirds",name:"Lovebirds",rarity:"uncommon",season:"valentine"},{id:"stork",name:"Stork an\
d nest",rarity:"uncommon",season:"spring"},{id:"ears",name:"Easter ears",rarity:"uncommon",season:"easter"},{id:"parasol",name:"Parasol",rarity:"uncommon",season:"summer"},{id:"swa\
llows",name:"Swallows, about to leave",rarity:"common",season:"autumn"},{id:"witch",name:"She missed the turn",rarity:"uncommon",season:"halloween"},{id:"stand",name:"Firework stan\
d",rarity:"epic",season:"newyear"},{id:"lovelock",name:"Love lock",rarity:"epic",season:"valentine"},{id:"birdhouse",name:"Birdhouse",rarity:"epic",season:"spring"},{id:"rabbit",name:"\
Easter rabbit",rarity:"epic",season:"easter"},{id:"beachhut",name:"Beach hut",rarity:"epic",season:"summer"},{id:"treehouse",name:"Tree house",rarity:"epic",season:"autumn"},{id:"h\
aunted",name:"Haunted house",rarity:"epic",season:"halloween"},{id:"igloo",name:"Igloo",rarity:"epic",season:"winter"},{id:"gingerbread",name:"Gingerbread house",rarity:"legendary",
season:"christmas"},{id:"arcade",name:"Arcade machine",rarity:"epic"},{id:"fridge",name:"Fridge with a light in it",rarity:"epic"},{id:"caped",name:"Safe house",rarity:"legendary"},
{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[{id:"paper",name:"Paper"},{id:"night",name:"Night",rarity:"common"},{id:"oak",name:"Oak",rarity:"commo\
n"},{id:"barn",name:"Barn",rarity:"uncommon"},{id:"harbour",name:"Harbour",rarity:"uncommon"},{id:"plum",name:"Plum",rarity:"rare"},{id:"gold",name:"Gold",rarity:"epic"}].map(c=>({
swatch:SKINS[c.id].f[1],...c})),costume:"caped",hands:{items:kit.ITEMS,rect:kit.rect,at:[0,-1],hook:[0,2],up:!0,whole:kit.whole,cell:kit.cell},mouth:[3,15],swim:{id:"walk",deep:12,
say:"We have a pool now."},watches:{notice:["lounge"],warn:["wave","$! Behind you!"],ouch:["scared","Come in and sit down."],blame:["blinds","I saw everything."],gotcha:["switch","\
I had the light on."],laugh:["ruffle"]},crowd:{bigbad:"scared",baba:"scared",whack:"laugh",puppet:"laugh",jack:"scared",football:"laugh",rmrf:"scared",tap:"laugh",rooms:"laugh",lift:"\
laugh"},shake:{bits:dress=>{const c=SKINS[dress?.colour]||SKINS.paper;return[c.f[1],c.s[1],"#c98f56"]},after:"hammer"},slots:LOOKS,slotNames:{head:"On the roof",neck:"On the front"},
dress:(outfit,colour)=>({outfit,colour}),secrets:[{id:"matrix",name:"He sees it now",hint:"It is raining, but only in there, and it is green"},{id:"lighthouse",name:"A light for th\
e ships",hint:"Somebody out there is looking for the way home",play:SCENES.lighthouse},{id:"vim",name:"How do I leave this",hint:"It is easy to get in"},{id:"sudo",name:"The magic \
word",hint:"You have to ask properly"},{id:"fork",name:"Now there are two",hint:"Open source means that anybody may do this to him"},{id:"rooms",name:"Bigger on the inside",hint:"H\
ow many fit in there?"},{id:"baba",name:"On chicken legs",hint:"He has a relative in the woods"},{id:"bigbad",name:"Huff, and also puff",hint:"His third cousin was made of straw",play:SCENES.
bigbad},{id:"rear",name:"Across the courtyard",hint:"It is hot, he has nothing to do, and there are other windows"},{id:"whack",name:"One of these times",hint:"He is quicker than a\
 hammer"},{id:"puppet",name:"He is behind you",hint:"The window is just the right size for a small theatre"},{id:"train",name:"The window seat",hint:"Not every house stays where it\
 is",play:SCENES.train},{id:"lift",name:"There are other tenants",hint:"Going up?"},{id:"tumble",name:"Forty degrees",hint:"Somebody has to do the washing"},{id:"tap",name:"Indoor \
pool",hint:"He left the tap running"},{id:"magritte",name:"Whatever this is",hint:"Somebody painted him with an apple in the way"},{id:"droste",name:"All the way down",hint:"What d\
oes a house with somebody in it have in it?"},{id:"jack",name:"Wait for it",hint:"There is a handle on the side, and a tune you know"},{id:"rmrf",name:"Read it before you press ent\
er",hint:"The shortest way to a very big garden"},{id:"rubber",name:"The best colleague he has",hint:"It never says a word, and it is always right"},{id:"demons",name:"Yes, it runs\
 on him",hint:"It runs on everything with a screen"},{id:"football",name:"Can we have it back?",hint:"The children next door have a good left foot"},{id:"balcony",name:"Wherefore",
hint:"A window, a moon, and somebody below with a lute"},{id:"parcel",name:"We missed you today",hint:"He was in the whole day"},{id:"wall",name:"Semi-detached",hint:"Throw him at \
the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",name:"A room with a view",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"advent",
name:"One for every day",hint:"Dress him warmly, and count to twenty-four",wear:SNOWY},{id:"narnia",name:"Through the wardrobe",hint:"In the cold months the wardrobe is longer than\
 it looks",wear:SNOWY}],copies:{"gus:door":"steal-door","nimbo:hal":"steal-hal","cobble:pass":"steal-pass","brick:qblock":"steal-qblock"},achievements:[{id:"pies-10",name:"Left out\
 to cool",how:"Give him 10 pies",when:{count:"feed:pie",of:10}},{id:"rings-25",name:"Ding dong ditch",how:"Ring his doorbell 25 times",when:{count:"anim:ring",of:25}},{id:"mats-5",
name:"Open house",how:"Give him the welcome mat 5 times",when:{count:"item:mat",of:5}},{id:"garden-5",name:"Best kept window box",how:"Give him the watering can 5 times",when:{count:"\
item:can",of:5}},{id:"hats",name:"Under one roof",how:"Try on everything for the roof",when:{each:hats.map(c=>"wear:"+c)}},{id:"thrown",name:"Moving house",how:"Throw him into the \
wall and into space",when:{secretsOf:["wall","space"]}},{id:"shell",name:"Read the manual",how:"Find how to leave, how to ask, the other one and the empty lot",when:{secretsOf:["vi\
m","sudo","fork","rmrf"]}},{id:"painted",name:"Seven coats of paint",how:"Try on all of his colours",when:{each:Object.keys(SKINS).map(c=>"colour:"+c)}}],post:["It did not fit thro\
ugh my door. So it must be yours."],sayings:["It ends well. They get a bigger kitchen.","Chapter one: the door. Chapter two: the window.","The butler lived in the wall the whole ti\
me.","A thriller about damp. I could not put it down.","It says: location, location, location.","The cat did it. The one on the roof."],little:{names:["paper","harbour","barn","oak",
"plum"],w:34,h:24,feet:{x:17,y:23},gap:22,scale:1,speed:20,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir,like}={})=>({...kit.as(like,()=>kit.picture(34,24,l=>{
const air=state==="jumping",glad=state==="happy"||state==="done";kit.baby(l,1,0,f,{kind:i%5,walk:state==="walking"||air,up:state==="happy"?Math.round(3*Math.abs(Math.sin(f/3))):0,happy:glad,
arms:glad&&f%12<7}),state==="working"&&kit.task(l,i,-10,0,f)})),flip:dir>0})}}),PIXEL_MASCOTS.nook.acts=[{id:"invite",name:"Have somebody in",play:async s=>{if(await s.prank("house\
call"))return;const l=["brick","nimbo","cobble","gus","bruno","rollo"].sort(()=>Math.random()-.5);let v=null;for(const id of l)if(v=await s.visit(id))break;if(!v){await s.play("wav\
e"),s.say("Nobody about. More soup for me.",3e3),await s.play("lounge");return}await s.play("ring"),v.say("Is this a bad time?",null,1900),await s.play("switch"),s.say("Never. Mind\
 the step.",2200),await s.all([s.play("rave"),v.do(x=>x.act("party"))]),await s.play("wave")}},{id:"party",name:"Throw a house party",play:async s=>{await s.play("switch"),await s.
everybody("party"),await s.play("rave")}},{id:"train",name:"Take the train",play:SCENES.train},{id:"squeeze",name:"Play the accordion",play:"squeeze"},{id:"shovel",name:"Clear the \
path",play:"shovel"},{id:"ribbon",name:"Declare himself open",play:"ribbon"}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),talk=(k,at,d,l,o={})=>{const p=[l].flat(),
f=p.length<2?p[0]:p.map((v,i)=>[i/(p.length-1),v]);return k.chip(at,d,f,{w:k.throat(p[p.length>>1],[[480,220,1],[1150,300,.45]],.7),env:k.FADE,...o})},say=(k,l,loud=.65)=>k.mix(l.map(
([at,d,f,o])=>talk(k,at,d,f,o)),{loud,echo:[.07,.22]}),wood=(k,at,f,g=1)=>[k.chip(at,.07,[[0,f*1.6],[1,f]],{w:k.TRI,env:k.DOWN,g:1.3*g}),k.chip(at,.03,2600,{w:"noise",env:k.DOWN,g:.5*
g})],slats=(k,n,a,b)=>Array.from({length:n},(_,i)=>k.chip(i*.035,.022,a+(b-a)*i/n,{w:"noise",env:k.DOWN,g:.8})),meal={39:"munch",50:"munch",70:"munch",88:"happy"},got={5:"rummage",
14:"pop"},thrown={9:"whoosh",21:"crash",34:"hm"},put={9:"whoosh",17:"thump"};PIXEL_MASCOTS.nook.sounds={hello:"doorbell",little:"cheep",tone:64,sing:(k,n,d)=>talk(k,0,d,k.note(n),{
env:k.sung(d),g:1.1}),make:{cheep:k=>k.mix([talk(k,0,.07,[880,1047]),talk(k,.09,.12,[988,1319])],{loud:.5,echo:[.07,.2]}),happy:k=>say(k,[[0,.09,330],[.1,.09,415],[.2,.2,[494,523]]]),
hm:k=>say(k,[[0,.1,262],[.12,.17,[277,311]]]),sad:k=>say(k,[[0,.16,330],[.18,.16,294],[.36,.36,[262,208]]]),yelp:k=>say(k,[[0,.22,[392,880,587]]],.72),yawn:k=>say(k,[[0,.95,[208,370,
330,147],{env:k.SWELL,vib:[5,.4]}]]),chuckle:k=>say(k,[0,1,2,3,4].map(i=>[i*.1,.07,[494,440,523,440,392][i]]),.6),grumble:k=>say(k,[[0,.12,[175,156]],[.15,.1,165],[.28,.28,[156,117]]],
.7),munch:k=>k.mix([0,.11,.22].flatMap(at=>[k.chip(at,.06,1500,{w:"noise",env:k.DOWN,g:.8}),talk(k,at,.05,220,{g:.6})]),{loud:.55}),doorbell:k=>k.mix([[0,659],[.32,523]].flatMap(([
at,f])=>[k.chip(at,.7,f,{w:k.TRI,env:k.FADE}),k.chip(at,.3,f*4,{w:k.TRI,env:k.DOWN,g:.25})]),{loud:.65,echo:[.16,.25]}),blind:k=>k.mix([...slats(k,9,2600,1500),...wood(k,.33,170,.8)],
{loud:.55}),blindup:k=>k.mix(slats(k,11,1400,4200),{loud:.5}),door:k=>k.mix([k.chip(0,.06,[[0,210],[1,60]],{w:k.TRI,env:k.DOWN,g:1.7}),k.chip(0,.12,1900,{w:"noise",env:k.DOWN,g:.9}),
...wood(k,.13,140,.4)],{loud:.8,echo:[.09,.25]}),rummage:k=>k.mix([[0,180],[.09,260],[.16,150],[.27,300],[.36,200]].flatMap(([at,f],i)=>[...wood(k,at,f,.7),i%2?k.chip(at,.05,5200,{
w:"metal",env:k.DOWN,g:.4}):[]]),{loud:.55}),crash:k=>k.mix([k.chip(0,.3,[[0,5200],[1,900]],{w:"noise",env:k.DOWN,g:1.1}),...wood(k,0,110,1.2),...[.05,.13,.2,.31,.46].map((at,i)=>k.
chip(at,.09,[1900,2600,2200,3100,2700][i],{w:"metal",env:k.DOWN,g:.8-i*.1})),...wood(k,.52,240,.5)],{loud:.75,echo:[.08,.2]}),snip:k=>k.mix([k.chip(0,.05,[[0,3200],[1,5200]],{w:"me\
tal",env:k.DOWN}),k.chip(.07,.05,6200,{w:"metal",env:k.DOWN,g:1.2})],{loud:.6}),click:k=>k.mix([0,.045].map((t,i)=>k.chip(t,.018,1900+1300*i,{w:"metal",env:k.FADE})),{loud:.4}),ding:k=>k.
mix([k.chip(0,.6,1175,{w:k.TRI,env:k.FADE}),k.chip(0,.25,3525,{w:k.TRI,env:k.DOWN,g:.3})],{loud:.6,echo:[.1,.25]}),floor:k=>k.mix([k.chip(0,.16,[[0,150],[1,45]],{w:k.TRI,env:k.DOWN,
g:1.8}),k.chip(0,.07,1300,{w:"noise",env:k.DOWN,g:.7}),k.chip(.1,.05,4200,{w:"metal",env:k.DOWN,g:.3}),k.chip(.17,.05,4700,{w:"metal",env:k.DOWN,g:.2})],{loud:.8}),cluck:k=>k.mix([
0,.12,.22].flatMap((at,i)=>k.chip(at,i<2?.07:.2,i<2?520:[[0,560],[.4,900],[1,620]],{duty:.25,env:k.DOWN,g:.9})),{loud:.55}),blast:k=>k.mix([k.chip(0,.05,6e3,{w:"noise",g:1.2}),k.chip(
.01,.4,[[0,3e3],[1,300]],{w:"noise",env:k.FADE}),k.chip(.01,.2,[[0,160],[1,50]],{w:k.TRI,env:k.DOWN,g:1.5})],{loud:.8})},ends:{bell:{first:got,last:thrown},sign:{first:{...got,30:"\
slide"},last:thrown},beg:{first:got,last:thrown},hammer:{first:{...got,31:"tick"},last:thrown},work:{first:{6:"crack",14:"crack",26:"creak"},last:{4:"slide"}},rush:{first:{4:"keys",
16:"keys",27:"creak"},last:{6:"rustle",18:"rustle",30:"thump"}},scribe:{first:{6:"creak",20:"rustle"},last:{10:"rustle",30:"creak"}},torch:{first:{7:"click",20:"click"},last:{9:"cl\
ick"}},read:{first:{5:"rummage",13:"pop",28:"wind"},last:{6:"thump",18:"whoosh",25:"thump"}},bare:{first:{4:"blind",18:"blindup"},last:{4:"blind",18:"blindup"}},dusting:{first:got,
last:put},flag:{first:got,last:put},shovel:{first:got,last:thrown},squeeze:{first:got,last:put},unpack:{first:{6:"patter"},last:{8:"patter"}},sleep:{first:{6:"hm",18:"yawn",40:"bli\
nd"}},nightcap:{first:{6:"yawn",34:"click"}}},cues:{run:{10:"rummage"},shovel:{8:"rustle",18:"whoosh",35:"rustle",45:"whoosh",62:"rustle",72:"happy",86:"whoosh",92:"floor",99:"grum\
ble"},roll:{0:"floor",12:"thump",24:"crash",30:"yelp",36:"thump"},flee:{2:"yelp",26:"yelp",38:"rummage"},dizzy:{2:"sad",26:"creak"},faint:{5:"yelp",18:"crash",40:"hm",66:"floor"},wake:{
4:"yelp",17:"floor",32:"hm"},stretch:{8:"yawn",30:"creak",54:"happy"},ask:{4:"hm"},knock:{8:"knock",14:"knock",20:"knock"},hearts:{6:"happy",26:"chuckle"},nuzzle:{6:"creak",26:"hm"},
ruffle:{3:"chuckle",22:"chuckle",40:"happy"},tickled:{6:"doorbell",26:"chuckle",50:"happy"},ring:{3:"doorbell",28:"hm",58:"happy"},bucket:{6:"rummage",33:"splash",44:"crackle",60:"\
chuckle"},drag:{1:"yelp",25:"creak"},shaken:{1:"crash"},woozy:{4:"sad",20:"rummage"},fall:{1:"yelp"},land:{1:"floor",14:"rummage",36:"hm"},jump:{7:"hop",25:"floor"},give:{8:"creak",
23:"thump",40:"happy"},take:{10:"pop"},hungry:{8:"tummy",52:"hm"},full:{8:"hm",52:"creak"},tummy:{20:"tummy"},grow:{6:"levelup",26:"creak",44:"happy"},scared:{1:"yelp",14:"rummage",
27:"rummage"},down:{1:"yelp",14:"crash"},getup:{6:"hm",24:"floor",32:"happy"},slip:{1:"yelp",22:"crash",46:"grumble"},diving:{5:"whoosh",20:"floor"},off:{3:"click",9:"blind"},skate:{
2:"ice",26:"ice"},coin:{8:"rummage",34:"whoosh",46:"coin"},yawn:{5:"yawn"},sneeze:{6:"yawn",19:"pop",32:"blind",58:"hm"},blinds:{5:"blind",27:"blindup",47:"blind",61:"blindup",76:"\
happy"},switch:{10:"click",24:"click",34:"click",62:"click",70:"happy",90:"click"},mouse:{14:"squeak",58:"crackle",68:"squeak",106:"hm"},water:{6:"rummage",27:"thump",40:"drip",52:"\
twinkle",92:"creak"},bird:{6:"flap",22:"hop",36:"whistle",66:"happy",78:"whistle",110:"flap"},dusting:{6:"rustle",18:"rustle",30:"rustle",42:"rustle"},wave:{2:"happy"},bell:{2:"bel\
l",18:"bell"},sign:{4:"thump",34:"hm"},slam:{6:"grumble",14:"door",44:"blindup",58:"blind"},burnt:{12:"fire",26:"yelp",44:"buzz",76:"sad"},error:{9:"buzz",22:"pop",31:"pop",40:"pop",
49:"pop",78:"sad"},beg:{6:"tummy",44:"hm"},rave:{0:"techno"},flag:{4:"whoosh",24:"happy"},ribbon:{10:"whoosh",24:"rummage",50:"snip",62:"fanfare"},party:{4:"happy",17:"floor",39:"f\
loor",50:"chuckle"},heropose:{3:"wind",17:"floor",28:"fanfare"},call:{9:"boing",28:"cheep",31:"boing",50:"cheep"},crew:{2:"cheep"},teach:{8:"hm",34:"tiptoe",66:"cheep",80:"cheep"},
thanks:{8:"pop",20:"cheep",24:"pop",36:"cheep"},squeeze:{0:"part"},ball:{18:"whoosh",30:"thump",56:"thump",82:"thump",106:"pop",114:"happy"},story:{20:"page",36:"hm",52:"page",66:"\
chuckle",84:"page",90:"knock"},paint:{18:"scribble",34:"scribble",50:"scribble",66:"scribble",90:"happy",124:"bubbles"},stargaze:{10:"creak",30:"tick",44:"twinkle",66:"happy",90:"t\
winkle"},garden:{24:"thump",32:"drip",44:"bubbles",60:"twinkle",90:"happy"},locked:{20:"click",24:"click",36:"blind",52:"hm",60:"yelp",82:"rummage",113:"blindup",124:"hm"},welcome:{
16:"whoosh",30:"thump",56:"happy",82:"cheep"},bath:{22:"splash",34:"bubbles",50:"squeak",66:"ditty",118:"gulp",130:"happy"},gramophone:{22:"creak",30:"crackle",36:"waltz",122:"scra\
tch",134:"happy"},drink:{20:"slurp",32:"gulp",56:"gulp",78:"happy"},eat:meal,"eat-pie":meal,"eat-pickle":{...meal,50:"crack"},"eat-sandwich":{...meal},"eat-soup":{39:"slurp",56:"sl\
urp",72:"gulp",88:"happy"},"eat-noodles":{39:"slurp",54:"slurp",70:"slurp",88:"happy"},matrix:{12:"techno",44:"whoosh",56:"whoosh",90:"hm",118:"drip",126:"tick",152:"happy"},lighthouse:{
8:"waves",22:"horn",40:"shanty",90:"bell",122:"happy",150:"waves"},vim:{12:"keys",32:"buzz",46:"buzz",60:"keys",79:"buzz",96:"keys",111:"buzz",124:"keys",138:"cheep",162:"crack",182:"\
happy"},sudo:{24:"cheep",60:"grumble",86:"cheep",113:"hm",130:"rummage",172:"cheep"},fork:{6:"slide",27:"clang",40:"boing",66:"pop",86:"happy",124:"hm",162:"whoosh",176:"tada"},rooms:{
6:"ragtime",36:"boing",56:"boing",76:"boing",96:"boing",116:"boing",144:"choir",186:"happy"},baba:{10:"cluck",40:"organ",72:"cluck",80:"rustle",96:"rustle",116:"creak",126:"pop",142:"\
hm",150:"cluck"},bigbad:{4:"monster",50:"hm",66:"wind",82:"wind",118:"wind",134:"wind",160:"boom",170:"chuckle",188:"slide"},rear:{6:"rummage",20:"suspense",70:"tick",120:"click",158:"\
sting",170:"yelp",198:"hm"},whack:{6:"arcade",30:"thump",56:"thump",82:"thump",108:"thump",116:"chuckle",140:"happy",168:"whoosh"},puppet:{18:"ragtime",76:"cheep",90:"cheep",132:"t\
hump",140:"thump",148:"thump",176:"happy"},train:{22:"creak",26:"whistle",44:"engine",72:"montage",104:"whistle",134:"happy",180:"bell"},lift:{10:"door",16:"bossa",28:"ding",72:"di\
ng",78:"disco",114:"ding",156:"hm",188:"door"},advent:{10:"musicbox",24:"blindup",66:"blindup",108:"blindup",150:"blindup",158:"tada",176:"happy"},narnia:{10:"rummage",24:"creak",34:"\
snowtune",60:"snow",84:"snow",122:"hm",178:"happy"},tumble:{8:"door",18:"bubbles",40:"waltz",60:"splash",112:"engine",130:"rummage",148:"ding",162:"sad"},tap:{6:"drip",14:"drip",24:"\
waves",50:"bubbles",72:"gulp",84:"bubbles",126:"splash",134:"flap",164:"happy"},magritte:{12:"romance",34:"hm",60:"hm",106:"munch",122:"munch",150:"happy"},droste:{16:"rummage",28:"\
space",62:"hm",80:"hm",100:"wind",154:"boing",164:"sad"},jack:{8:"blind",14:"musicbox",80:"rummage",97:"boing",100:"cheep",112:"chuckle",172:"creak",188:"happy"},rmrf:{8:"keys",42:"\
click",48:"slide",90:"wind",124:"keys",150:"magic",188:"happy"},rubber:{6:"squeak",36:"hm",50:"hm",66:"hm",80:"hm",94:"hm",142:"ding",166:"happy",200:"squeak"},demons:{16:"riff",50:"\
grumble",58:"blast",76:"blast",94:"blast",104:"monster",120:"blast",168:"happy"},football:{34:"thump",44:"crack",46:"crash",58:"cheep",84:"grumble",112:"whoosh",130:"cheep",158:"bl\
ind",164:"thump",174:"thump"},balcony:{14:"blind",26:"romance",58:"blindup",72:"happy",112:"whoosh",126:"cheep",142:"romance"},parcel:{34:"happy",66:"cheep",86:"rustle",128:"hm",150:"\
grumble",186:"rustle"},"steal-wire":{20:"snip",36:"snip",52:"snip",66:"happy"},"steal-door":{6:"blind",36:"crack",54:"crack",72:"crack",96:"blindup",106:"grumble"},"steal-hal":{8:"\
space",30:"cheep",64:"blindup",72:"happy",118:"boing",128:"cheep"},"steal-pass":{14:"heroic",30:"thump",54:"happy",84:"boing",106:"boing",128:"boing"},"steal-qblock":{8:"slide",20:"\
arcade",56:"coin",82:"coin",108:"coin",122:"hm",156:"floor"}},soft:{idle:{30:"hm"},sway:{24:"creak",72:"creak"},sneak:{12:"creak",36:"creak"},roof:{34:"hm"},peek:{14:"hm",72:"creak"},
lounge:{10:"creak",46:"whistle"},hide:{8:"rummage",38:"hm",66:"chuckle"},load:{0:"creak",12:"creak",24:"creak",36:"creak"},think:{4:"hm"},rounds:again([4,12,20,28,36,52,60,68,76,84],
"step"),lamp:{30:"click",34:"click",52:"hm"},work:{4:"keys",20:"keys",36:"keys"},rush:{2:"keys",12:"keys",22:"keys",32:"keys",42:"keys"},scribe:{6:"creak",26:"rustle",38:"creak",58:"\
rustle"},unpack:{13:"thump",37:"thump",61:"thump"},torch:{6:"tick",48:"hm"},read:{6:"page",40:"hm",66:"page"},toolbox:{6:"clink",18:"clang",30:"clink",52:"rummage",70:"clink",74:"c\
lang",78:"clink",94:"thump"},hammer:{7:"knock",19:"knock",31:"knock",43:"knock"},bare:{4:"creak",60:"hm"},sleep:{24:"snore",72:"snore"},snore:{8:"snore",30:"blindup",56:"snore",78:"\
blind"},nightcap:{24:"snore",72:"snore"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.nook;export{stdin_default as default};
