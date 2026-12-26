/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const ID="brick",NAME="Brick",MID=[36,38],CLAY=!0,TOPY=21,COLOURS={clay:{skin:["#b4553a","#d97757",
"#f2a283"],top:["#eb9a7c","#f9bfa5"]},sand:{skin:["#b98f55","#e3bd80","#f6dcaa"],top:["#efd09a","#fdebc8"]},slate:{skin:["#4b5468","#707c94","#9aa6bd"],top:["#8794ad","#b9c4d8"]},moss:{
skin:["#4c7446","#74a066","#a6cb8f"],top:["#8db87b","#c2e0ab"]},berry:{skin:["#8a3560","#b9527f","#de86a9"],top:["#cd6b95","#f0a9c5"]},china:{skin:["#b9c0d8","#f3f5fb","#ffffff"],top:[
"#ffffff","#ffffff"],glaze:"#3f62c9"},coal:{skin:["#23222c","#3d3b4a","#5f5c71"],top:["#514e61","#7b788f"],eye:"#ffb347",shine:"#fff0c4"}},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,drawer:0,
by:0,sq:0,lean:0,fat:0,face:.3,lx:0,ly:0,mouth:0,hat:0,off:0,gloom:0,hx:0,hy:0,clear:0,eyesUp:0,a1x:0,a1y:0,a2x:0,a2y:0,f1x:0,f1y:0,f2x:0,f2y:0,f3x:0,f3y:0,f4x:0,f4y:0,tuck:0},HANDS=[
[11.6,41.6],[60.4,41.6]],SHOULDER=[[18.4,35],[53.6,35]],HIPS=[[22,5],[29,5],[38,5],[45,5]],PIN=["##....","##..#.","##..##","######","######",".####."],body=(l,P)=>poly(l,[[18,21],[
54,21],[56,23],[56,47],[54,49],[18,49],[16,47],[16,23]].map(([x,y])=>B(P,x,y))),handOf=(d,P,i,h,a,ramp2,big2)=>{inFrame(h[0],h[1],a,0,0,()=>part(d,l=>art(l,-3,-5,i?PIN.map(r=>[...r].
reverse().join("")):PIN,{"#":1}),ramp2,{n:1}))};function eye(l,x,y,e,P,s,C,WHITEISH,SKIN){const lx=clamp(Math.round(P.lx),-1,1),ly=clamp(Math.round(P.ly),-1,1),X=Math.round(x)-2,Y=Math.
round(y)-4,bx=(a,b,w,h,c=C)=>box(l,X+a,Y+b,w,h,c),ball=(t,h)=>{bx(0,t,4,h),bx(lx>0?2:0,t+(ly>0&&h>5?2:h>3?1:0),2,h>4?2:1,WHITEISH)};if(e==="calm")ball(1,7),bx(-1,1,6,1);else if(e===
"open")ball(ly<0?0:1,7);else if(e==="wide")bx(-1,-1,6,10),bx(0,0,4,8,"#ffffff"),bx(lx>0?2:lx<0?0:1,3+ly*2,2,3);else if(e==="half")ball(4,4),bx(-1,3,6,1);else if(e==="shut")bx(-1,5,
6,1);else if(e==="happy")bx(-1,4,2,2),bx(0,3,4,1),bx(1,2,2,1),bx(3,4,2,2);else if(e==="mad"||e==="sad"){ball(3,5);for(let i=0;i<6;i++)bx(-1+i,1+Math.round((s<0==(e==="mad")?i:5-i)*
.5),1,1)}else if(e==="x")for(let i=0;i<5;i++)bx(i,2+i,1,1),bx(4-i,2+i,1,1),i<4&&(bx(i+1,2+i,1,1),bx(3-i,2+i,1,1))}const EYES=P=>{const[m,w,k]=P.eyesAt||[36,12,5.6];return[[-w,-1],[
w,1]].map(([o,s])=>[...B(P,m+o*(1-.12*Math.abs(P.face))-k*P.face,33-(P.eyesUp||0)),s])},W=136,H=92,OX=32,OY=32,FLOOR=55,FPS=16,LOOP=48,INK="#17131f",WHITE="#ffffff",PAPER="#fbf5ea",
layer=()=>new Array(W*H).fill(null);let M=[1,0,0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+
dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+o[2]*s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=o};let SC=.8,SX=36*(1-.8),SY=(FLOOR+1)*(1-
.8);const PX=u=>(u+.5)*SC+SX-.5,PY=v=>(v+.5)*SC+SY-.5,UX=p=>(p+.5-SX)/SC-.5,UY=p=>(p+.5-SY)/SC-.5,scaled=(k,x,y,fn)=>{const o=[SC,SX,SY],[u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(
PY(v));SC=k,SX=0,SY=0,SX=p-PX(u),SY=q-PY(v);try{return fn()}finally{[SC,SX,SY]=o}},whole=(x,y,fn)=>scaled(1,x,y,fn),steady=(x,y,fn)=>scaled(SC,x,y,fn),planted=(k,x,y,fn)=>{const o=M,
z=[SC,SX,SY],a=Math.round(x),b=Math.round(y),[u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(PY(v));M=[...o.slice(0,4),36-o[0]*a-o[2]*b,FLOOR-o[1]*a-o[3]*b],SC=k,SX=SY=0,SX=p-PX(36),
SY=q-PY(FLOOR);try{return fn(a,b)}finally{M=o,[SC,SX,SY]=z}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},rawp=(l,x,y,c)=>{x=Math.round(x)+OX,y=Math.round(y)+OY,x>=0&&y>=0&&x<W&&
y<H&&(l[y*W+x]=c)},raw=(l,x,y,c)=>rawp(l,PX(SC===1?x:Math.round(x)),PY(SC===1?y:Math.round(y)),c),put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,v,c)},cell=(l,x,y)=>(x=Math.round(PX(x))+
OX,y=Math.round(PY(y))+OY,x>=0&&y>=0&&x<W&&y<H?l[y*W+x]:null),tilted=(w,h)=>Math.abs(M[1])>.02&&w*h>4,leaning=(l,x,y,w,h,c)=>{const cx=x+(w-1)/2,cy=y+(h-1)/2,a=Math.max(w,1/SC)/2,b=Math.
max(h,1/SC)/2,[u,v]=at(cx,cy),D=M[0]*M[3]-M[1]*M[2],r=Math.ceil(Math.hypot(a,b)*SC)+1,m=Math.round(PX(u)),n=Math.round(PY(v));for(let q=n-r;q<=n+r;q++)for(let p=m-r;p<=m+r;p++){const i=UX(
p)-u,j=UY(q)-v,e=(i*M[3]-j*M[2])/D,f=(j*M[0]-i*M[1])/D;e>=-a&&e<a&&f>=-b&&f<b&&rawp(l,p,q,c)}},rect0=(l,x,y,w,h,c=1)=>{if(tilted(w,h))return leaning(l,x,y,w,h,c);if(h===1&&w>3&&Math.
abs(M[1])>.3)return line(l,x,y,x+w-1,y,c);let[u,v]=at(x,y);M[0]<-.7&&(u-=w-1,v-=h-1);const cut=(a,n2,s)=>SC===1?[Math.round(a+s),n2]:(p2=>[p2,Math.max(1,Math.round((Math.round(a)+n2)*
SC+s+1e-6)-p2)])(Math.round(Math.round(a)*SC+s+1e-6)),[p,n]=cut(u,w,SX),[q,m]=cut(v,h,SY);for(let j=0;j<m;j++)for(let i=0;i<n;i++)rawp(l,p+i,q+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(SC!==
1&&rows.length<9&&rows[0].length<12){const w=rows[0].length/2,h=rows.length/2;return whole(x+w,y+h,()=>art(l,x,y,rows,pal,flip2))}if(M[0]<.85){const w=rows[0].length,h=rows.length,
[u0,v0]=at(x+w/2,y+h/2),u2=PX(u0),v2=PY(v0),r=Math.ceil(Math.hypot(w,h)*SC/2)+1;for(let q=Math.round(v2)-r;q<=v2+r;q++)for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=(p-u2)/SC,b=(q-
v2)/SC,i=Math.floor(a*M[0]+b*M[1]+w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?w-1-i:i];pal[k]&&rawp(l,p,q,pal[k])}return}const[u,v]=at(x,y).map(Math.round);if(SC!==1){const w=rows[0].
length,h=rows.length,n=Math.round(w*SC),m=Math.round(h*SC),p=Math.round(PX(u+(w-1)/2)-(n-1)/2),q=Math.round(PY(v+h-1))-m+1;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=Math.floor(
(i+.5)*w/n),k=rows[Math.floor((j+.5)*h/m)][flip2?w-1-a:a];pal[k]&&rawp(l,p+i,q+j,pal[k])}return}rows.forEach((r,j)=>[...r].forEach((k,i)=>{pal[k]&&raw(l,u+(flip2?r.length-1-i:i),v+
j,pal[k])}))},fill=(l,p0,c)=>{const p=p0.map(([x,y])=>[PX(x),PY(y)]);let a=1e9,b=-1e9;for(const[,y]of p)a=Math.min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+
.01,cut=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const[m,n]=p[i],[q,r]=p[j];n>v!=r>v&&cut.push((q-m)*(v-n)/(r-n)+m)}cut.sort((m,n)=>m-n);for(let i=0;i+1<cut.length;i+=2)for(let x=Math.
ceil(cut[i]-.01);x<cut[i+1]-.01;x++)rawp(l,x,y,c)}},poly=(l,p,c=1)=>fill(l,p.map(([x,y])=>at(x,y)),c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,
0,1,2].map(k=>p[(i+k+n)%n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{
const[u,v]=at(cx,cy);if(Math.abs(M[1])>.3&&Math.abs(rx-ry)>.5){const o=[];for(let i=0;i<28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}{const[
a,b,p,q]=[PX(u),PY(v),rx*SC,ry*SC];for(let y=Math.ceil(b-q);y<=b+q;y++)for(let x=Math.ceil(a-p);x<=a+p;x++)((x-a)/p)**2+((y-b)/q)**2<=1&&rawp(l,x,y,c)}},curve=(l,p,w0,w1,col=1)=>{const[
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
(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(
f,a,b)),bump=(f,a,b,c,d)=>go(f,a,b)*(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.
length;i++)if(f<=k[i][0])return lerp2(k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,
w))},hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).
join("")},grow=(d,k,x,y,fn)=>{if(k>=1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(PX(x))+OX,cy=Math.round(PY(y))+OY,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||
!l[i-W]||!l[i+W];let edge2=0,ink=0,n=0;for(let i=W;i<W*H-W;i++)t[i]&&side(t,i)&&(edge2++,t[i]===INK&&ink++);for(let v=0;v<H;v++)for(let u=0;u<W;u++){const p=Math.round(cx+(u-cx)/k),
q=Math.round(cy+(v-cy)/k),c=p>=0&&q>=0&&p<W&&q<H&&t[q*W+p];c&&(s[v*W+u]=c,n++)}if(ink>edge2*.6){if(n<14)return;const o=s.slice();for(let i=W;i<W*H-W;i++)!s[i]&&[i-1,i+1,i-W,i+W].some(
j=>s[j]&&s[j]!==INK)&&(o[i]=INK);for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(W*H);for(let s=0;s<
t.length;s++)if(t[s]&&!seen[s]){const q=[s];seen[s]=1;let l=W,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%W,y=q[h]/W|0;l=Math.min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-
1;v<y+2;v++)for(let u=x-1;u<x+2;u++){const i=v*W+u;u>=0&&v>=0&&u<W&&v<H&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(
...q)/W|0;for(let y=b-Math.ceil((b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*W+Math.round(m+(x-m)/k),j=y*W+x;mine.has(i)&&!(free&&d[j])&&
(d[j]=t[i])}}},ground=(d,fn,y=FLOOR)=>{const t=layer();fn(t);for(let i=0;i<W*(Math.round(PY(y))+OY+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{if(k<=0)return;const t=layer();
fn(t);let top=0;for(;top<H&&!t.slice(top*W,top*W+W).some(c=>c);)top++;const b=y+OY,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)for(let u=0;u<W;u++){const c=t[(v-s)*
W+u];c&&(d[v*W+u]=c)}if(k<1)for(const q of[-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3\
f","#f0616a"],FUR=["#c9cbe6","#ffffff","#ffffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#\
8a8c9c","#c3c6d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{if(SC!==1)return whole(x,y,()=>star(d,x,y,n,c));for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},
twinkle=(d,f,spots,c)=>{if(!(f<0))for(const[x,y,t]of spots){const k=(f+t)%48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big2)=>art(d,x,y,big2?[".##.##.","######\
#","#######",".#####.","..###..","...#..."]:["#.#","###",".#."],{"#":c}),hearts=(d,f,x,y,n=3,a=4,step2=8)=>{for(let i=0;i<n;i++){const k=f-a-i*step2;k<0||k>24||heart(d,x+(i%2?7:-5)*
(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/
4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#6d6a94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=FLOOR)=>{if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(
d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%
24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+k*1.8;ell(d,x+Math.sin(k*4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;
for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{const k=f-k0;if(!(k<0||k>20)){for(let i=0;i<
14;i++){const a=i*TAU/14+.2,z=Math.sqrt(k)*4.2;raw(d,x+Math.cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5]),k<15&&raw(d,x+Math.cos(a+
.2)*z*.6,y+Math.sin(a+.2)*z*.5+k*k*.02,["#ffd166","#b496f5","#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h,a=0,b=0)=>{if(!ROOM)return[x,UY(Math.max(PY(y+
b)-b,TOP2-OY)+b)-b];const lo=36-ROOM[0]+2,hi=36+ROOM[1]-w-2;return[UX(Math.max(lo,Math.min(PX(x+a)-a,Math.max(lo,hi)))+a)-a,UY(Math.max(PY(y+b)-b,FLOOR-ROOM[2]+2,TOP2-OY)+b)-b]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{
const[x,y]=onPage(x0,y0,w,h+2,tail>0?w-3:3,h+2);return whole(...(([p,q])=>[p,q])([tail>0?x+w-3:x+3,y+h+2]),()=>grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,
y,w-2,h,PAPER),rect(t,x,y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw2?.(x,y,d2)})))},LETTERS={H:["#.#",
"#.#","###","#.#","#.#"],O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.","#.#","#.#"],"!":["#","#","#",".","#"],"?":["##.","..#",".#.",
"...",".#."],Z:["###","..#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..","##.","#..","###"],".":[".",".",".",".","#"],Y:["#.#","#.#",
".#.",".#.",".#."],B:["##.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"]," ":[".."]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;
LOOK=o||{};try{return fn()}finally{LOOK=was}},word=(d,x,y,t,c=INK)=>{if(SC!==1)return whole(x,y,()=>word(d,x,y,t,c));for(const k of MIRROR?[...t].reverse():t)still(()=>art(d,x,y,LETTERS[k],
{"#":c},MIRROR)),x+=LETTERS[k][0].length+1},drop=(d,x,y,c="#7cc7ff")=>{if(SC!==1)return whole(x,y,()=>drop(d,x,y,c));raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{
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
"#8fd6ff":"#5b9bec")},book=(d,x,y,k,f)=>planted(1,x,y,(x2,y2)=>{const w=Math.round(9.600000000000001),h=4,C=["#5a3fa8","#8b62e0","#b496f5"],LINES="#a9a3c9",a=Math.PI*ease(clamp(k)),
leaf=(u,v,n,tones2,opt,b=0)=>{const m=Math.round(Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.
sign(u)*c,y2-b-n+1-up(c),1,n)},tones2,{tidy:!1,...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=
n;j++)on(1,w-2,j,PAPER);for(let j=n-1;j>1;j-=2)on(3,w-4,j,LINES)};if(k<.04){part(d,l=>rect(l,x2,y2-h+1,w,h),C,{tidy:!1}),rect(d,x2-1,y2-h+1,1,h,INK),rect(d,x2+Math.round(w*.35),y2-
(h>>1),Math.round(w*.4),1,GOLD[1]);return}if(page(leaf(w,0,h+1,C),h),k>=1)page(leaf(-w,0,h+1,C),h);else{const u=Math.cos(a)*w,v=Math.round(Math.sin(a)*w*.66),on=leaf(u,v,h,C);u<-2?
page(on,h-1):u>3&&on(Math.round(u*.35),Math.round(u*.75),h>>1,GOLD[1])}rect(d,x2,y2-h,1,h+1,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*(w-2),on=leaf(u,
Math.round(Math.sin(t)*w*.5),h-2,["#d9cfae",PAPER,WHITE],{ink:"#8f8bb8"},3);Math.abs(u)>5&&on(3,w-5,1,LINES)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(
d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[x-1+s(3,.2),y-h-s(2,0)],[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,
y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],"#ffe08a")},bitten=(d,item,x,y,left)=>{if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=W,b=0;
for(let i=0;i<t.length;i++)t[i]&&(a=Math.min(a,i%W),b=Math.max(b,i%W));const lim=v=>Math.round(lerp2(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%W,v=i/W|0,l=lim(
v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},rect=(l,x,y,w,h,c=1)=>tilted(w,h)?leaning(l,x,y,w,h,c):Math.abs(M[1])>.3&&h>1&&w===1?line(l,x,y,x,y+h-1,c):Math.abs(M[1])>.3&&h>1?poly(l,[[x-
.5,y-.5],[x+w-.5,y-.5],[x+w-.5,y+h-.5],[x-.5,y+h-.5]],c):rect0(l,x,y,w,h,c),plot=(w,h,fn)=>Array.from({length:h},(_,j)=>Array.from({length:w},(_2,i)=>fn(i,j)||".").join("")),oval=(i,j,x,y,a,b)=>((i-
x)/a)**2+((j-y)/b)**2<=1,within=(x,y,p)=>{let r=!1;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,e]=p[j];b>y!=e>y&&x<(c-a)*(y-b)/(e-b)+a&&(r=!r)}return r},kept=fn=>{
let r;return()=>r||=fn()},stack=(w,h,l)=>{const g=Array.from({length:h},()=>Array(w).fill("."));for(const[x,y,rows]of l)rows.forEach((r,j)=>[...r].forEach((c,i)=>{c!=="."&&g[y+j]&&
x+i>=0&&x+i<w&&(g[y+j][x+i]=c)}));return g.map(r=>r.join(""))},HATS={tophat:kept(()=>[plot(23,14,(i,j)=>{const x=i-11;return j>10?Math.abs(x)<=(j===11||j===12?11:9)?j===11&&x<4?"h":
"k":0:Math.abs(x)<=7?j>7?"r":x<-4?"h":x>4?"d":"k":0}),{k:"#35334d",h:"#5f5d82",d:"#24223a",r:REDS[1]}]),crown:kept(()=>[plot(19,11,(i,j)=>{const x=i-9;if([[-8,1],[0,0],[8,1]].some(
([a,b])=>oval(x,j,a,b+1,1.3,1.3)))return"r";const t=Math.min(...[-8,0,8].map(a=>Math.abs(x-a)));return j<6?j>1&&t<=(j-2)*.9+.4?x<-4?"h":"y":0:j===8&&Math.abs(x)%6<1?x?"b":"r":j>9||
x>6?"o":x<-6?"h":"y"}),{y:"#ffd045",h:"#fff0ae",o:"#d08f1e",r:"#ff5d73",b:"#6cc4ec"}]),party:kept(()=>[plot(17,17,(i,j)=>{const x=i-8,w=(j-2)*.52;return oval(x,j,0,2,2.4,2.4)?x>0?"\
o":"y":j<3||Math.abs(x)>w?0:(x+j*1.2+40)%8<3?x>w*.4?"d":"w":x>w*.45?"s":"p"}),{y:"#ffd84d",o:"#e0a02c",p:"#3fb6e8",s:"#2580b0",w:"#fff6d9",d:"#d9c9a0"}]),santa:kept(()=>[plot(26,16,
(i,j)=>{if(oval(i,j,22,10.6,3,3))return i>23||j>12?"v":"w";if(j>10)return Math.abs(i-10)<=(j>14?9:10)?j>13?"v":"w":0;const top=i<8?10.5-Math.sqrt(Math.max(0,81-(i-9)**2)):1+Math.max(
0,i-11)**2*.055,low=i<19?11:9.4;return i>0&&j>=top&&j<=low&&i<23?i>12&&j>top+3?"s":j<top+2&&i<12?"h":"r":0}),{r:"#d62f3f",h:"#f0616a",s:"#a81b2c",w:WHITE,v:"#c9cbe6"},10,3]),beanie:kept(
()=>[plot(21,15,(i,j)=>{const x=i-10;return oval(x,j,0,2.6,3,2.9)?x>1||j>4?"v":"w":j>10?Math.abs(x)<=10?(i+(j>12,0))%3?"c":"e":0:j>3&&oval(x,j,0,11,9.4,7.6)?j===7||j===8?(i+(j&1)*2)%
4<2?"w":"p":x>5?"q":"p":0}),{w:WHITE,v:"#c9cbe6",p:TWO[1],q:TWO[0],c:TWO[2],e:TWO[1]},10,3])},WORN={bowtie:{last:({d,on})=>{const[x,y]=on(36,CLAY?44.6:46);part(d,l=>{poly(l,[[x,y],
[x-7,y-4],[x-7,y+4]]),poly(l,[[x,y],[x+7,y-4],[x+7,y+4]])},REDS,{tidy:!1}),part(d,l=>ell(l,x,y,1.9,2.2),REDS,{tidy:!1})}},scarf:{over:X=>{const{d,s,P,on}=X,y0=CLAY?42.5:41.4,C=SCARF;
X.repaint((x2,y2,n)=>y2>y0&&y2<y0+5.4?Math.floor((x2+90)/4)%3===0?[mix(C[3],INK,.25),C[3],WHITE][n]:C[n]:0);const[x,y]=on(47,y0+5),end=(u,v,n,vx)=>{part(d,l=>poly(l,[[u-2.4,v-3],[u+
3,v-3],[u+4.4-vx,v+n],[u-1.6-vx,v+n+.6]]),C,{tidy:!1});for(const i of[-1,1,3])rect(d,u+i-vx,v+n+1,1,2,C[3])};if(turned()){const[u,v]=at(x,y);still(()=>end(u,v,Math.max(1,Math.min(7,
FLOOR-2.6-v)),0))}else{const low=FLOOR-2.6-(at(x,y)[1]-y)-y;end(x,y,Math.max(1,Math.min(7-P.vy,low)),P.vx)}}},shades:{last:X=>{const{d,P}=X,l=EYES(P).map(([x,y,s])=>[x,y-(CLAY?11:13)*
P.clear,s]),top=5-!CLAY,h=CLAY?10:8,C=CLAY?["#15151f","#262838","#6f86b8"]:["#c2375a","#ff6f91","#ffb0c0"],ink=CLAY?INK:"#f4f7ff",[[a,b],[c,e]]=l;if(line(d,a,b-4/.8,c,e-4/.8,ink,2),
CLAY)for(const[[x,y],m]of[[l[0],-1],[l[1],1]])only(d,X.s,t=>whole(x,y,()=>box(t,Math.round(x)+(m<0?-14:4),Math.round(y)-4,10,2,ink)));for(const[x,y]of l)whole(x,y,()=>{const u=Math.
round(x)-4,v=Math.round(y)-top;part(d,m=>{box(m,u,v,8,h-2),box(m,u+1,v+h-2,6,2)},C,{tidy:!1,ink}),box(d,u+2,v+1,2,1,"#dbe6ff"),box(d,u+1,v+2,2,1,"#dbe6ff")})}}},paintDots=(X,l)=>{for(const[
x,y,r,c]of l){const[u,v]=X.on(x,y);X.only(m=>ell(m,u,v,r,r,c))}},flower=(d,x,y,c,r=2.4,m="#ffc94d")=>{part(d,l=>{for(let i=0;i<5;i++)ell(l,x+Math.cos(i*TAU/5-1.57)*r*.8,y+Math.sin(
i*TAU/5-1.57)*r*.8,r*.62,r*.62);ell(l,x,y,r*.6,r*.6)},[c,c,c],{tidy:!1}),box(d,Math.round(x-.5),Math.round(y-.5),2,2,m)},heartOf=(d,x,y,c=["#c2375a","#ff5d7d","#ffc0cf"],z=1)=>part(
d,l=>blob(l,[[0,4],[-5,-.6],[-4.6,-4],[-2,-4.6],[0,-2.6],[2,-4.6],[4.6,-4],[5,-.6]].map(([a,b])=>[x+a*z,y+b*z])),c,{tidy:!1}),POST={b:"#33479c",h:"#6b82d6",s:"#22306e",r:"#dc4654",
q:"#a82438",k:"#23222f",y:"#ffc83d",w:"#fff0b0"};HATS.postcap=kept(()=>[plot(33,13,(i,j)=>{const x=i-16,a=Math.abs(x),v=j-4;if(j>1&&j<9&&a<4.4){const t=[0,1.2,4.2,3.2,2.4,3,2.6][j-
2],cut=j>6&&a<j-6.4;if(a<=t&&!cut)return x<-1&&j<6?"w":"y"}return j>10?a<=15.5-(j-11)*1.5?"k":0:j>8?a<=12.6?x>6?"q":"r":0:oval(x,v,0,2,15.6,5.9)&&j<9?x>9?"s":j<2||x<-11?"h":"b":0}),
POST,16,3]);const postbag=(X,bx,by)=>{const{d,on,P}=X,[x,y]=on(bx,by),w=8.5,h=10,t=-(P.vx||0)*.3;part(d,l=>poly(l,[[x-5,y-3],[x+6,y-5],[x+7,y+2],[x-4,y+3]]),["#cfd6ea",WHITE,WHITE],
{tidy:!1}),part(d,l=>poly(l,[[x-w,y],[x+w,y],[x+w+t,y+h],[x-w+t,y+h]]),[POST.q,POST.r,"#ff8a86"],{tidy:!1});const a=Math.round(x+t*.5),b=Math.round(y+2);["...y...","..wyy..","wwyyy\
yy",".yyyyy.",".yy.yy."].forEach((r,j)=>[...r].forEach((c,i)=>c!=="."&&box(d,a-3+i,b+j,1,1,POST[c])))},strap=(x,y,x0,y0,x1,y1)=>{const t=(y-y0)/(y1-y0);return t>=0&&t<=1?Math.abs(x-
lerp2(x0,x1,t)):9},TWO=["#2c7a72","#43a89c","#e6fff8"],SCARF=["#2f6f9e","#4a9bd0","#9fd4f2","#ffd45e"],tailor={bite:["eat-waffle","waffle"],head:(id,p)=>{p?HATS[id]=()=>[p.rows,p.pal,
p.x,p.h-p.y]:delete HATS[id]},neck:(id,p)=>{p?WORN[id]={last:({d,on})=>{const[u,v]=at(...on(36,CLAY?44.6:46));still(()=>inked(d,Math.round(u)-p.x,Math.round(v)-p.y,p.rows,p.pal))}}:
delete WORN[id]},colour:(id,c,eye2)=>{c?COLOURS[id]={skin:c,top:[mix(c[1],c[2],.5),mix(c[2],WHITE,.35)],eye:eye2}:delete COLOURS[id]}},SLOTS={head:["hardhat","cone","tophat","party",
"duck","chef","tungsten","crown","beanie","santa","rocket","hearts","nest","chocbunny","dropped","squirrel","candle"],neck:["bowtie","scarf","shades","moustache","medal","lights"],
full:["hero","robot","blazer","toast","clock","letter","flowerbox","eggs","castle","crate","telly","chimney","postie"]},STAR=["....#....","....#....","...###...","#########",".####\
###.","..#####..","..##.##..",".##...##."],star5=(l,x,y,c)=>art(l,x-4,y-4,STAR,{"#":c}),shield=X=>{const k=ease(X.P.shield||0),[a,b]=X.on(48,27),[u,v]=palm(X.P,0),x=lerp2(a,u+1,k),
y=lerp2(b,v-1,k)-12*arc(k);whole(x,y,()=>{const p=Math.round(x),q=Math.round(y),w=Math.max(.25,Math.abs(Math.cos(k*TAU)));for(const[r,c]of[[12.4,INK],[11.4,"#d13a48"],[9,"#f3f4fb"],
[6.8,"#d13a48"],[4.8,"#2f5cb4"]])ell(X.d,p,q,r*w,r,c);if(w>.8){star5(X.d,p,q,WHITE);for(let i=0;i<9;i++){const t=3.6+i*.16;rect(X.d,p+10.4*Math.cos(t),q+10.4*Math.sin(t),1,1,"#ff9a\
9c")}}})};Object.assign(HATS,{duck:kept(()=>[["....yyyy.........","...yyyyyy........","..hykyyyyy.......","oooywyyyyy.......",".ooyyyyyyy....y..","...yyyyyy....yy..","..hyyyyyyyyyy\
yy..",".hyyyyyyyyyyyyyy.",".hyyysssyyyyyyyy.",".yyyyyssssyyyyys.","..yyyyyyyyyyyys..","...sssssssssss..."],{y:"#ffd43d",h:"#fff1a0",s:"#dd9f22",o:"#ff8b3d",k:INK,w:WHITE},8,1,0,1]),
tungsten:kept(()=>[["..hhhhhhhhhhhhh",".hhhhhhhhhhhhhd","hhhhhhhhhhhhhdd","gggggggggggggdd","gwwggggggggggdd","gwgggggggggggdd","gggkgggkgggggdd","gggkgkgkgggggdd","gggkkgkkgggggdd",
"gggkgggkgggggdd","gggggggggggggdd","gggggggggggggd.","ggggggggggggg.."],{h:"#b9bfd0",g:"#7d8398",d:"#4b5064",w:"#e6eaf6",k:"#33374a"},7,1,0,1]),nest:f=>[[".......bbbb......","....\
..bbbbbb.....","......bkbbbb.....","....oobbbbbb...b.",(f%60<6?1:0)?"....o.rrrbbbbbbb.":"......rrrbbbbbbb.","......rrrrbbbbb..","..nNn.rrrrrbbnNn.",".NnNnNnNnNnNnNnN.","nNnNnNNnNnN\
NnNnNn",".NnNnNnNnNnNnNnN.","..nNnNnNnNnNnNn..","....NnNnNnNnN...."],{b:"#7a5a48",r:"#ff7a3d",o:"#ffc62e",k:INK,n:"#c99a5a",N:"#8a6236"},8,2,0,1],chocbunny:kept(()=>[["..cc........\
.",".chcc...c.c..",".chcc..cdcdc.",".chcc..chcc..",".chcc..chcc..","..chc..chc...","..chccchhc...","..ccccccccc..",".chkccckcccd.",".chkccckcccd.",".cccccccccdd.",".ccccddccccd.","\
..cccccccdd..",".rrrryyrrrrr.","..rrryyrrrr..",".chccccccccd.",".chccccccccd.","chcccccccccdd"],{c:"#8a4f2c",h:"#c07a48",d:"#5f321a",k:"#2a1408",r:"#ff5d8a",y:"#ffd84d"},6,2,0,1]),
squirrel:f=>{const t=f%72<8?1:0;return[["..........rrrrr..","..r.r....rrhhrrr.","..rrrr..rrhhhhrrr",".rrrrrr.rrhhrhhrr",".rrkrrr..rr.rrhrr","krrrrrr.....rrhrr",".wwrrrr....rrhrr.",
t?"..wrrrrr..rrhrr..":".aaarrrr..rrhrr..",t?".aaawrrrrrrhrr...":"aaaawrrrrrrhrr...",t?"aaaawwrrrrrrr....":".bbrrwrrrrrrr....",t?".bbrrwrrrrrr.....":".bbwwrrrrrrr.....","..bwwrrrrrr\
r.....","..rrrrrrrrr......"],{r:"#c9602a",h:"#ff9a5a",w:"#ffe3c0",k:INK,a:"#6d4630",b:"#d9a05a"},7,1,0,1]},hardhat:kept(()=>[plot(27,12,(i,j)=>{const x=i-13;return j>8?Math.abs(x)<=
(j===11?11:13)?j===9&&x<5?"h":j===11?"o":"y":0:oval(x,j,0,9.4,10,9.2)?Math.abs(x)<2.6?x>1?"o":"h":Math.abs(x)===3||x>6?"o":x<-6?"h":"y":0}),{y:"#ffc62e",h:"#ffe58a",o:"#d9921a"},13,
3]),cone:kept(()=>[plot(23,22,(i,j)=>{const x=i-11;if(j>18)return Math.abs(x)<=11?j===19?"h":j>20?"s":"o":0;const w=1.6+j*.37;return Math.abs(x)>w?0:j>5&&j<9||j>12&&j<16?x>w*.4?"v":
"w":x>w*.4?"s":x<-w*.5?"h":"o"}),{o:"#ff7a2e",h:"#ffb27a",s:"#cc5116",w:WHITE,v:"#c9cbe6"},11,2]),chef:kept(()=>[plot(25,18,(i,j)=>{const x=i-12;return j>11?Math.abs(x)<=8?j===12||
x>5?"v":i%4?"w":"v":0:[[-6.6,6.6,5.6],[6.6,6.6,5.6],[0,5,5.4],[0,9,8]].some(([a,b,r])=>oval(x,j,a,b,r,r*.95))?x>7||j>8&&Math.abs(x)%5<1?"v":"w":0}),{w:WHITE,v:"#cdd2e8"}]),rocket:f=>[
plot(21,25,(i,j)=>{const x=i-10;if(j<7)return Math.abs(x)<=j*.8+.4?x>j*.3?"s":x<-j*.3?"h":"r":0;if(j<18)return Math.abs(x)>5?0:[[0,9],[-3,13],[3,15]].some(([a2,b])=>Math.abs(x-a2)+
Math.abs(j-b)<1.6)?"y":x>2?"n":x<-3?"l":"b";if(j<20)return Math.abs(x)<=4?"s":0;const q=Math.hypot(x-7,j-20.5),a=Math.atan2(j-20.5,x-7)/TAU*8+Math.floor(f/3)%2*.5;return q<1.2?"w":
q<3.7&&Math.abs(a-Math.round(a))<.17?"y":j===20&&x>0&&x<6||!x||x===-1?"k":0}),{r:"#ff5d73",h:"#ffb3bd",s:"#b52a40",b:"#4a7bdc",l:"#8fb4ff",n:"#2f55a8",y:"#ffe168",w:WHITE,k:"#b9815\
4"},10,3],hearts:f=>{const s=Math.round(Math.sin(f/5));return[plot(33,17,(i,j)=>{const x=i-16;if(j>14)return Math.abs(x)<=14?j>15?"s":"r":0;for(const[a,m]of[[-10+s,-1],[10-s,1]]){const u=Math.
abs(i-16-a),v=j-1;if(v>=0&&v<9&&u<=(v<4?5.4-(v?0:2):9.4-v)&&!(v<1&&u<1)&&!(v<2&&u<.5))return i-16-a>2?"s":i-16-a<-2&&v<4?"h":"r";if(v>=9&&Math.abs(i-16-a+(v-9)*m*.3)<.9)return"g"}return 0}),
{r:"#ff4d70",h:"#ffc0cf",s:"#c2305a",g:"#8a8c9c"},16,1]},dropped:kept(()=>[plot(27,26,(i,j)=>{const x=i-13;if(j<15){const w=j*.5+.6;return Math.abs(x)<=w?(i+j)%4===0||(i-j+40)%4===
0?"e":x>w*.3?"c":"b":0}return j<22&&oval(x,j,0,18,9.6,5.6)?x>5?"q":x<-4&&j<18?"w":(i*7+j*3)%19<1?"k":"p":[[-10,24],[-4,26],[2,23.6],[8,25.4]].some(([a,b])=>Math.abs(x-a)<2.4&&j<=b)||
j<23&&Math.abs(x)<11?x>6?"q":"p":0}),{b:"#e6b06a",c:"#c98a45",e:"#a86c30",p:"#ff9dbd",q:"#d96f95",w:"#ffdbe6",k:"#7a4a2a"},13,5]),candle:f=>[plot(23,21,(i,j)=>{const x=i-11,w=Math.
round(Math.sin(f/3)*1);if(j<9){const h=(8-j)/8,r=3*Math.sqrt(Math.max(0,Math.sin(Math.PI*Math.min(1,h*.8+.16))))*(1-h*.4),c=w*h;return Math.abs(x-c)<=r?Math.abs(x-c)<r*.45&&j>3?"y":
"o":0}return j===9?x?0:"k":j<17?Math.abs(x)<=4||j>11&&j<15&&x===5||j>10&&j<14&&x===-5?x>1?"v":"w":0:Math.abs(x)<=(j===17?7:j<20?10:8)?x>5?"v":"w":0}),{o:"#ff8a2e",y:"#fff0a8",k:INK,
w:"#fff6e0",v:"#d9c5a0"},11,3]}),Object.assign(WORN,{moustache:{last:({d,P,on})=>{const[x,y]=on(36-5.6*P.face,43.6);for(const m of[-1,1])part(d,l=>blob(l,[[x,y-1.6],[x+4*m,y-2.4],[
x+6.4*m,y-.4],[x+8.6*m,y-2.6],[x+8*m,y+1.6],[x+5*m,y+2.6],[x,y+1.4]]),["#3a2620","#5f3f30","#8a6248"],{tidy:!1})}},medal:{last:({d,on,only:only2})=>{for(const m of[-1,1]){const[a,b]=on(
36+5*m,21),[c,e]=on(36+m,38);only2(l=>{line(l,a,b,c,e,m<0?"#3f62c9":"#e8465a",2)})}const[x,y]=on(36,42);part(d,l=>ell(l,x,y,4.4,4.4),GOLD);const u=Math.round(x),v=Math.round(y);rect(
d,u,v-2,1,5,GOLD[0]),rect(d,u-1,v-1,1,1,GOLD[0])}},lights:{over:({d,f,on})=>{const L=["#ff5d73","#ffd84d","#5de08a","#5bb8ff"];for(const[y0,o]of[[21.2,0],[39.4,2]]){let was;for(let i=0;i<=
10;i++){const t=i/10,p=on(16.4+39.2*t,y0+(o?5:1.4)*arc(t)+(o?2:0)*(1-t));was&&line(d,...was,...p,"#24543a",1),was=p}for(let i=0;i<6;i++){const t=(i+.5)/6,[x,y]=on(16.4+39.2*t,y0+(o?
5:1.4)*arc(t)+(o?2:1.2)+(o?2:0)*(1-t)),k=(i+o+Math.floor(f/12))%4;part(d,l=>ell(l,x,y,1.5,2),[L[(i+o)%4]].map(c=>k?mix(c,INK,.35):mix(c,WHITE,.35)),{tidy:!1})}}}}});const CARD=["#a\
07848","#cfa36a","#e8c594"],bricky=(x,y)=>{const p=Math.round((x-36)*SC+.01)+80,q=Math.round((y-TOPY)*SC+.01)+78,r=Math.floor(q/4);return q%4===0||(p+r%2*4)%8===0},SUITS={postie:{hat:"\
postcap",limb:["#22306e","#33479c","#6b82d6"],paint:X=>X.repaint((x,y,n)=>{if(y<40)return 0;if(y<41.2)return POST.y;const k=strap(x,y,20,40,47,48);return k<2.2?POST.q:k<3.6?INK:Math.
abs(x-30)<1.1&&(Math.abs(y-44)<.8||Math.abs(y-47)<.8)?POST.y:[POST.s,POST.b,POST.h][n]}),last:X=>postbag(X,53,43)},blazer:{sleeves:1,legs:["#5a5b67","#8a8c9c","#c3c6d4"],paint:X=>jacket(
X,1)},hero:{skin:["#1f3a78","#2f5cb4","#6d97e4"],top:["#4f7fd4","#9dbdf4"],limb:["#8f1f2e","#d13a48","#f58a8c"],back:X=>{(X.P.shield||0)<.5&&shield(X)},last:X=>{(X.P.shield||0)>=.5&&
shield(X)},paint:X=>X.repaint((x,y,n)=>n?y>42.6?y<43.7?"#1f3a78":Math.floor((x-36+60)/4)%2?["#a02434","#d13a48","#f0686f"][n]:["#c9cbdc","#f3f4fb",WHITE][n]:y>38.4&&Math.abs(x-36)<
10?X.own.skin[n]:0:0),face:X=>{for(const[x,y]of EYES(X.P))X.only(l=>whole(x,y,()=>box(l,Math.round(x)-4,Math.round(y)-5,8,9,"#eef4ff")))},over:X=>{{const[x,y]=X.on(36,26.4);whole(x,
y,()=>star5(X.d,Math.round(x),Math.round(y),WHITE))}for(const s of[-1,1]){const[x,y]=X.on(36+19*s,26);part(X.d,l=>poly(l,[[0,3],[-1,-1],[6,-7],[5,-3],[8,-3],[4,1],[5,3]].map(([a,b])=>[
x+a*s,y+b])),["#aab4d0",WHITE,WHITE],{tidy:!1})}}},robot:{skin:CARD,top:["#e8c594","#f5dcb4"],limb:["#8a8c9c","#c3c6d4","#eceef6"],paint:X=>{X.repaint((x,y,n)=>n&&Math.abs(x-36)<.6&&
y<26?CARD[0]:n&&y>41&&y<47.4&&x>20&&x<52?y<42.2||y>46.2||x<21.2||x>50.8?"#5f4526":[0,1,2,3].some(i=>Math.abs(x-24.5-i*4)<1.4)?["#ff5d73","#ffd84d","#5de08a","#5bb8ff"][Math.round((x-
24.5)/4)]:x>41?Math.abs(y-44-1.4*Math.sin(x+X.f/2))<.8?"#5dff8f":"#1c2a26":"#e8dcc0":0)},face:X=>{for(const[x,y]of EYES(X.P))X.only(l=>whole(x,y,()=>{box(l,Math.round(x)-5,Math.round(
y)-6,10,12,"#8a8c9c"),box(l,Math.round(x)-4,Math.round(y)-6,8,11,"#eceef6")}))},over:X=>{const[x,y]=X.on(36,21);line(X.d,x,y-1,x,y-8,"#8a8c9c",1),part(X.d,l=>ell(l,x,y-10,2.4,2.4),
X.f%24<12?REDS:["#7a1420","#a81b2c","#d62f3f"],{tidy:!1});for(const m of[-1,1]){const[u,v]=X.on(36+21.4*m,27);part(X.d,l=>box(l,Math.round(u)-2,Math.round(v)-3,4,7),GREY,{tidy:!1})}}},
toast:{skin:["#a8682c","#f4d195","#ffe9c0"],top:["#c98a45","#a8682c"],limb:["#8a5222","#c98a45","#e6b06a"],paint:X=>{X.repaint((x,y,n)=>x<18.6||x>53.4||y<24||y>46.6?n?"#c98a45":0:(Math.
round(x)*7+Math.round(y)*13)%31<2&&n?"#e0b26e":0)},over:X=>{const{d,P,f}=X,[x,y]=X.on(38,22);part(d,l=>poly(l,[[x-9,y-4],[x+8,y-4],[x+10,y+2],[x-7,y+2]]),["#e0b23a","#ffe168","#fff\
6c0"],{tidy:!1});for(const[a,h]of[[-5,5],[2,8],[7,4]])X.only(l=>{box(l,Math.round(x+a)-1,y+2,3,h,"#ffe168")})}},clock:{skin:["#5b2f1c","#8a4a2b","#b5724a"],top:["#a55f3a","#c98a5c"],
limb:["#c98a1b","#ffd045","#fff0ae"],paint:X=>{X.repaint((x,y,n)=>{const u=Math.abs((x-36)/18.9),v=Math.abs((y-35.2)/12),r=(u**3+v**3)**(1/3);return r>1?n&&(x<17||x>55)&&y>25?"#6e3\
821":0:r>.92?x+y<70?"#fff0ae":"#ffd045":"#fff8e6"})},over:X=>{const{d,f}=X,[x,y]=X.on(36,20.6);part(d,l=>poly(l,[[x-17,y+1],[x-12,y-4],[x-6,y-7],[x+6,y-7],[x+12,y-4],[x+17,y+1]]),[
"#5b2f1c","#8a4a2b","#b5724a"],{tidy:!1});for(const m of[-1,1])part(d,l=>ell(l,x+7*m,y-9,3.4,2.8),GOLD,{tidy:!1});const s=Math.round(Math.sin(f/2));line(d,x,y-8,x+s,y-11,GOLD[0],1)},
face:X=>{const[x,y]=X.on(36,37.4),t=Math.floor(X.f/16)%2;X.only(l=>{for(const[a,b,w,h]of[[35.5,25.6,2,3],[35.5,43,2,2],[20.4,35,2,1],[50.6,35,2,1],[27,26,1,2],[45,26,1,2],[27,43.4,
1,1],[45,43.4,1,1]]){const[u,v]=X.on(a,b);box(l,Math.round(u),Math.round(v),w,h,"#b98a52")}line(l,x,y,x,y-6,INK,2),line(l,x,y,x-1.4+t*.6,y-9.6,"#e8465a",1),box(l,x-1,y-1,2,2,INK)})}},
letter:{skin:["#d9a9a9","#fff1ec","#ffffff"],top:["#ffffff","#ffffff"],limb:["#c2375a","#ff7d98","#ffc0cf"],paint:X=>{X.repaint((x,y,n)=>{const e=Math.abs(x-36),v=21+(20-e)*.62;return Math.
abs(y-v)<.8?"#d98f9c":n&&y<v?"#ffe0de":n&&y>47.6-(20-e)*0?0:(x<18.4||x>53.6)&&Math.floor((y+90)/3)%2?"#ff7d98":0})},over:X=>{const[x,y]=X.on(36,24.6);heartOf(X.d,x,y,["#8f1f3a","#d\
62f4f","#ff8a9c"],1.15);const[u,v]=X.on(50.4,44);part(X.d,l=>box(l,Math.round(u)-4,Math.round(v)-4,7,7),["#c9a9d8","#f3e6fa","#ffffff"],{tidy:!1}),heartOf(X.d,u-.4,v-.4,["#ff5d7d",
"#ff5d7d","#ff5d7d"],.4)}},flowerbox:{skin:["#8a5a3b","#b98154","#d9a878"],top:["#6d4630","#8a5a3b"],limb:["#2f8840","#55b955","#a5e58a"],paint:X=>X.repaint((x,y,n)=>n&&[30,40].some(
v=>Math.abs(y-v)<.6)?"#8a5a3b":0),over:X=>{const{d,f,on}=X;part(d,l=>{for(let i=0;i<9;i++){const[x,y]=on(18+i*4.5,20.4);ell(l,x,y-(i%2?1.6:.2),3.4,3.2)}},["#2f8840","#55b955","#a5e\
58a"],{tidy:!1}),[[19,11,"#ff6b8a",2.8],[26,8,"#ffffff",3],[33,11.6,"#ffd34d",2.8],[40,7,"#c79bff",3.2],[47,11,"#ff8b3d",2.8],[53,8.6,"#ff9db0",2.8]].forEach(([x,y,c,r],i)=>{const[
a,b]=on(x,y),[p,q]=on(x,19),w=Math.sin(f/9+i)*.8;line(d,p,q,a+w,b,"#2f8840",1),flower(d,a+w,b,c,r,c==="#ffd34d"?"#d9703a":"#ffc94d")});for(const[x,l]of[[17.4,10],[36,5],[54.8,13]])
for(let i=0;i<l;i+=2){const[a,b]=on(x,22+i);X.only(m=>ell(m,a,b,1.3,1.3,i%4?"#3f9f4a":"#6fcf62"))}}},eggs:{skin:["#8f9a86","#b9c4ac","#dbe3d0"],top:["#a5b098","#cdd6c0"],limb:["#8f\
9a86","#b9c4ac","#dbe3d0"],back:X=>{[[21,"#ff9db5","#ffffff"],[31,"#8fd6ff","#ffd84d"],[41,"#ffe168","#ff6b8a"],[51,"#b9f0a0","#7a55b8"]].forEach(([x,c,c2],i)=>{const[a,b]=X.on(x,17),
s=part(X.d,l=>ell(l,a,b,5,7),[mix(c,INK,.22),c,mix(c,WHITE,.55)]);only(X.d,s,l=>{for(let q=-5;q<6;q++){const z=Math.round(b-2+(i%2?Math.abs(q%4-2)*.8:Math.sin(q)*.8));rect(l,a+q,z,
1,2,c2)}})})},paint:X=>X.repaint((x,y,n)=>{const k=((x-16)%10+10)%10-5;return y<25&&(k/4.6)**2+((y-20.4)/3.6)**2<1?"#6f7a68":n&&y>27&&Math.abs(k)>4.2?"#a5b098":0})},castle:{skin:["\
#c99a4a","#efcf88","#fdeab8"],top:["#f6dc9c","#fff3cf"],limb:["#c99a4a","#efcf88","#fdeab8"],paint:X=>X.repaint((x,y,n)=>Math.abs(x-36)<3.6&&y>42.6&&((x-36)/3.6)**2+((y-46)/3.4)**2<
1.1?"#8a6428":n&&(Math.round(x)*5+Math.round(y)*11)%23<2?"#d9b468":0),over:X=>{const{d,f,on}=X,S=["#c99a4a","#efcf88","#fdeab8"];for(const[x,w2,h]of[[21,9,9],[51,9,9],[36,13,14]]){
const[a2,b2]=on(x,21.6);part(d,l=>{const u=Math.round(a2-w2/2),v=Math.round(b2-h);rect(l,u,v+3,w2,h-2);for(let i=0;i<w2;i+=4)rect(l,u+i,v,2,3);w2>9&&rect(l,u+w2-1,v,1,3)},S,{tidy:!1}),
rect(d,Math.round(a2)-1,Math.round(b2-h+6),2,3,"#8a6428")}const[a,b]=on(36,7.6);line(d,a,b,a,b-10,"#8a5a3b",1);const w=Math.round(Math.sin(f/4));part(d,l=>poly(l,[[a+1,b-10],[a+9,b-
7.6+w],[a+1,b-5]]),REDS,{tidy:!1});for(const[x,y,c]of[[23,44,"#ff9dbd"],[51,45.4,WHITE]]){const[u,v]=on(x,y);part(d,l=>blob(l,[[u-3,v],[u-2,v-2.6],[u+2,v-2.6],[u+3,v],[u,v+2.4]]),[
mix(c,INK,.2),c,WHITE],{tidy:!1})}}},crate:{skin:["#9c6a35","#d0995c","#eac088"],top:["#b98154","#d0995c"],limb:["#8a5a2b","#b98154","#d9a878"],back:X=>{[[21,18,0],[30,16.4,1],[39.4,
16.6,0],[49,17.8,2],[25.4,11.6,2],[35,10,0],[44.4,11.8,1]].forEach(([x,y,c])=>{const[a,b]=X.on(x,y);part(X.d,l=>{ell(l,a-1.6,b,3.8,4.4),ell(l,a+1.6,b,3.8,4.4)},[["#a81b2c","#e0394a",
"#ff9a96"],["#7a9a2a","#b4d34a","#e6f59a"],["#c98a1b","#ffc33d","#ffe9a0"]][c],{tidy:!1}),line(X.d,a,b-4,a+1,b-7,"#5b3a29",1),rect(X.d,a+2,b-7,2,1,"#55b955")})},paint:X=>X.repaint(
(x,y,n)=>[30.4,39.6].some(v=>Math.abs(y-v)<.7)||(Math.abs(x-19.4)<.8||Math.abs(x-52.6)<.8)&&Math.abs((y-21)%9.4-4.6)<1?"#6d4630":n&&(x<22||x>50)?[CARD[0],"#c08848","#dcae72"][n]:0)},
telly:{skin:["#4a2f3c","#75505f","#a07888"],top:["#8f6676","#b98fa0"],limb:["#3a3c4c","#5a5b67","#8a8c9c"],eye:"#10121c",shine:"#e8f4ff",eyes:[33.4,6.4,1.8],paint:X=>{const{f}=X;X.
repaint((x,y,n)=>{if(x>19&&x<47&&y>24.4&&y<45.6){if(Math.max(Math.abs(x-33)-11.6,0)+Math.max(Math.abs(y-35)-8.4,0)>2.6)return 0;if(x<20.4||x>45.6||y<25.6||y>44.4)return"#2a1a22";const h=hash(
Math.round(x)*3+Math.round(y)*57+Math.floor(f/3)*11);return Math.abs(y-26-f%48*.5)<1.6?"#e6f4ff":h>.7?"#c3d6ee":h<.16?"#7f97bd":"#a3b8d8"}return 0})},over:X=>{const{d,f,on}=X;for(const[
y,c]of[[29,"#ffd045"],[36,"#e8dcc0"]]){const[a2,b2]=on(51.2,y);part(d,l=>ell(l,a2,b2,2.2,2.2),[mix(c,INK,.3),c,WHITE],{tidy:!1})}for(const y of[41,43]){const[a2,b2]=on(49.6,y);rect(
d,a2,b2,4,1,"#4a2f3c")}const[a,b]=on(36,21);for(const m of[-1,1])line(d,a+m*2,b-1,a+m*11,b-13,"#8a8c9c",1),part(d,l=>ell(l,a+m*11,b-14,1.4,1.4),GREY,{tidy:!1});part(d,l=>blob(l,[[a-
5,b],[a-3,b-3.4],[a+3,b-3.4],[a+5,b]]),["#3a3c4c","#5a5b67","#8a8c9c"],{tidy:!1})},last:X=>{const{d,f}=X,a0=A[X.P._.id],k=a0.held||a0.item||X.P.bare?0:bump(f%96,40,52,74,86)*(1-X.P.
clear);if(k>.05){const[a,b]=X.on(24,47);part(d,l=>{curve(l,[[a,b-1],[a-1,b-2],[a-1,b+1],[a,b+5*k]],3,3);for(const i of[-2,0,2])k>.6&&rect(l,a+i,b+5*k,1,3)},["#9fb4d8","#dbe8fb",WHITE],
{tidy:!1})}}},chimney:{skin:["#8a2f28","#b5483a","#d9705c"],top:["#ffffff","#ffffff"],limb:["#8a2f28","#b5483a","#d9705c"],paint:X=>X.repaint((x,y,n)=>{const u=Math.round((x-36)*SC+
.01)/SC+36,q=Math.round((y-TOPY)*SC+.01),drip=Math.round((4.4+1.8*Math.sin(u*.7)+(Math.round(u)%9<3?1.6:0))*SC);return q<drip?q===drip-1?"#cdd6ee":WHITE:n&&bricky(x,y)?"#e3c3b4":0}),
back:X=>{const{d,f,on}=X,k=Math.sin(f/4),kick2=f%96<60?1:.2;for(const[m,o]of[[-1,0],[1,1.6]]){const[a,b]=on(36+5.4*m,20),s=Math.sin(f/4+o)*2.4*kick2;part(d,l=>curve(l,[[a,b+2],[a,b-
4],[a+s*.4,b-8],[a+s,b-12]],7,6),REDS,{tidy:!1}),part(d,l=>box(l,Math.round(a+s)-4,Math.round(b)-14,8,3),FUR,{tidy:!1}),part(d,l=>{box(l,Math.round(a+s)-3,Math.round(b)-19,6,5),box(
l,Math.round(a+s)-6,Math.round(b)-20,8,3)},["#1c1a26","#35334d","#5f5d82"],{tidy:!1})}},over:X=>{const[a,v]=X.on(36,21.4),b=turned()?v:21.4+topRise(X.P);steady(a,b,()=>part(X.d,l=>{
for(let i=-22;i<=22;i+=4)ell(l,a+i,b-(i%8?1:0),3,2.6)},["#cdd6ee",WHITE,WHITE],{tidy:!1}))}}},glaze=(X,c)=>X.repaint((x,y,n)=>{const u=Math.abs(x-36);if(y>45&&y<46.2||y>24&&y<25.2||
y>40.4&&y<45&&Math.abs((x+80)%6-3)+Math.abs(y-42.8)<2)return c;const r=Math.hypot(u-0,y-35),a=Math.atan2(y-35,x-36);return r<1.6||r<5.4&&r>1.6&&Math.abs((a/TAU*6+12)%1-.5)<.22?"#6f\
8fe0":0}),OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o?.outfit||"plain").split("+"),hatOf=o=>wears(o).find(k=>HATS[k])||SUITS[wears(o)[0]]?.hat,turned=()=>Math.
abs(M[1])>.3||M[0]<0;function box(l,x,y,w,h,c=1){turned()?poly(l,[[x-.5,y-.5],[x+w-.5,y-.5],[x+w-.5,y+h-.5],[x-.5,y+h-.5]],c):rect(l,x,y,w,h,c)}const shape=P=>{const g=1+P.fat;return[
g*(1+P.sq*.5),g*(1-P.sq),Math.tan(P.lean*DEG)]};function B(P,x,y){const[w,h,t]=shape(P),v=(49-y)*h;return[36+(x-36)*w-v*t,49+P.by-v]}const inAll=(P,fn)=>inFrame(P.dx,P.dy,P.rot,MID[0],
MID[1],fn),spot=(P,fn)=>{let r;return still(()=>inAll(P,()=>{r=at(...fn())})),r},crown=P=>spot(P,()=>B(P,36,TOPY)),tip=P=>spot(P,()=>B(P,(CLAY?36:SCR(P)[0])-6*P.face,CLAY?41:39)),joint=(P,i)=>B(
P,...SHOULDER[i]),hand9=(P,i)=>{const[x,y]=B(P,...HANDS[i]);return[x+P[i?"a2x":"a1x"],y+P[i?"a2y":"a1y"]]},between=(v,a,b)=>ease(clamp((v-a)/(b-a))),hand1=(P,i)=>{let[x,y]=hand9(P,
i);if(!CLAY||P.free||!P.o||P[i?"z2":"z1"]===0)return[x,y];const s=i?1:-1;for(const[u,v]of EYES(P)){const n=1-between(Math.abs(x-u+.5),5,11),q=y-v;if(!n||q<=-13||q>=13)continue;const k=between(
q,-13,13);x=lerp2(x,u+s*Math.max(s*(x-u),36*k*(1-k)),n),y=lerp2(y,v+lerp2(-13,13,k),n)}return[x,y]},hand0=(P,i)=>{const h=hand1(P,i),k=P.steady?.[i];return k?[h[0]+k[0],h[1]+k[1]]:
h},under=(d,y,above=!1)=>{for(let q=0;q<H;q++){const v=UY(q-OY);(above?v<y:v>y)&&d.fill(null,q*W,(q+1)*W)}},palm=(P,i)=>spot(P,()=>{const[x,y]=hand0(P,i),a=CLAY?aim(P,i):0;return CLAY?
[x+Math.sin(a)*4,y-Math.cos(a)*4]:[x,y]}),only=(d,s,fn)=>{const m=layer();fn(m),m.forEach((c,i)=>{c&&s[i]&&s[i]!==INK&&(d[i]=c)})},CORNERS=CLAY?[[16,21],[56,21],[56,49],[16,49]]:[[
37,7],[16,21],[58,21],[11.6,31],[62.4,31],[17,45],[57,45],[37,49.4]],settle=r=>{let m=-99;for(const[x,y]of CORNERS)m=Math.max(m,MID[1]+(x-MID[0])*Math.sin(r)+(y-MID[1])*Math.cos(r));
return FLOOR+.6-m},mixAll=(r,to,k)=>k>.02?r.map((c,i)=>mix(c,to[i],k)):r,GLOOM=["#3b4157","#5b637f","#858fb0"],elbow=(P,i)=>{const s=joint(P,i).slice(),h=hand0(P,i),out=i?1:-1,dx=h[0]-
s[0],dy=h[1]-s[1],r=Math.hypot(dx,dy)||1,a=[s[0]+dx*.15+out*5,s[1]+dy*.2+lerp2(-1,2,between(-dy,-2,6))],b=[h[0]-dx*.25+out*Math.max(0,4-r*.1)*.4*(1-between(Math.abs(dx),5,13)),h[1]-
dy*.3],up=between(32-h[1],0,12)*(1-(P.low||0)),n=CLAY?between(comeIn(P,i),-3,7)*(1-up):0,k=CLAY?between(-out*dx,0,10):0;if(n&&(s[1]=lerp2(s[1],44,n),s[0]+=out*1.4*n,a[1]=lerp2(a[1],
Math.max(a[1],45),n)),k){const[p,q]=[lerp2(s[1]+10,s[1]-22,up),lerp2(Math.max(47,h[1]),h[1]-14,up)];a[0]=lerp2(a[0],s[0]+out*lerp2(2,12,up),k),a[1]=lerp2(a[1],p,k),b[0]=lerp2(b[0],
h[0]+out*lerp2(8,3,up),k),b[1]=lerp2(b[1],q,k)}return[s,a,b,h]},aim=(P,i)=>{const c=elbow(P,i),dx=c[3][0]-c[2][0],dy=c[3][1]-c[2][1];return P[i?"w2":"w1"]??Math.atan2(dx,-dy)},arm=(d,P,i,ramp2)=>{
const c=elbow(P,i);CLAY?(part(d,l=>curve(l,c,5,4),ramp2,{n:1}),handOf(d,P,i,c[3],aim(P,i),P.hand||(P.jacket?P.skin:ramp2))):part(d,l=>curve(l,[c[0],c[1],c[2],c[3]],5,6.4),ramp2,{n:1})},
edge=(P,y)=>{if(CLAY)return 20*shape(P)[0];const[g,h]=shape(P);let m=0;for(const[a,b,c,e]of P.puffs||PUFFS){const v=(y-B(P,a,b)[1])/(e*h);Math.abs(v)<1&&(m=Math.max(m,Math.abs(a-36)*
g+c*g*Math.sqrt(1-v*v)))}return m},comeIn=(P,i)=>{const z=P[i?"z2":"z1"],[x,y]=hand0(P,i),m=edge(P,y)-Math.abs(x-B(P,36,y)[0]);return z===0?-9:Math.min(m,z?99:57-y,CLAY&&!P.free?y-
TOPY-2:99)},inFront=(P,i)=>P[i?"z2":"z1"]??comeIn(P,i)>-3,step=n=>Math.round(n*SC)/SC,topRise=P=>step(P.by+(49-TOPY)*(1-shape(P)[1])),repaint=(d,s,P,SKIN,fn)=>{const[a,b,c,e,tx,ty]=M,
q=a*e-b*c,[w,h,t]=shape(P),firm=!turned(),up=topRise(P),low=step(P.by),waist=(TOPY+49)/2;for(let i=0;i<s.length;i++)if(s[i]){const n=SKIN.indexOf(d[i]);if(n<0)continue;const X=UX(i%
W-OX)-tx,Y=UY((i/W|0)-OY)-ty,u=(e*X-c*Y)/q,v=(a*Y-b*X)/q,k=49+P.by-v,y0=49-k/h,y=firm?v-(y0<waist?up:low):y0,x=firm&&Math.abs(w-1)<.05?u+step(k*t):36+(u+k*t-36)/w,r=fn(x,y,n);r&&(d[i]=
Array.isArray(r)?r[n]:r)}},SLEEVE=["#1c2a5c","#2f438c","#5a70c0"],jacket=(X,k)=>X.repaint((x,y,n)=>{const u=Math.abs(x-36),v=48.6-y;return y<lerp2(50,39.2,k)?0:u<1.5&&y>40.6?u<.8&&
y<43?"#ff8a8c":"#d62f3f":u<v*.72?n?"#ffffff":"#c9cbe6":u<v*.72+1.5?SLEEVE[2]:y>44&&y<45.3&&x>46&&x<50?"#ffffff":u<3.2&&y>45&&x>36?"#ffd045":SLEEVE[n?1:0]}),DRAWER=[36,41.6],drawerTop=P=>Math.
round(4*Math.min(1,P.drawer))/SC,drawer=(d,P,SKIN,inside)=>{const t=inside&&layer();t&&inside(t),planted(SC,...B(P,...DRAWER),(x,y)=>{const k=clamp(P.drawer),o=drawerTop(P),w=24,top=y+
o,seam=mix(SKIN[0],INK,clamp(.25+k*2));if(part(d,l=>rect(l,x-w/2,y,w,o+2),[mix(SKIN[0],INK,.75),mix(SKIN[0],INK,.62),mix(SKIN[0],INK,.8)],{tidy:!1,ink:seam}),t){const v=Math.round(
PY(at(x,top)[1]))+OY;for(let i=0;i<v*W;i++)t[i]&&(d[i]=t[i])}part(d,l=>rect(l,x-w/2,top,w,6.5),SKIN,{tidy:!1,ink:seam}),rect(d,x-2,top+2,5,1,mix(SKIN[1],"#c3c6d4",clamp(k*3))),rect(
d,x-2,top+3.3,5,1,mix(SKIN[1],INK,.55*clamp(k*3)))})},GROUND2=OY+FLOOR+1;function figure(d,P,o={}){if(!(P.suit?[P.suit]:wears(o)).length&&!hatOf(o))return dress(d,P,o);if(Math.abs(
P.rot||0)>.3){const t2=layer(),up=30;dress(t2,{...P,dy:P.dy-up},{...o,held:void 0,onHead:void 0,behind:void 0});let i=t2.length-1;for(;i>0&&!t2[i];)i--;const deep=Math.floor(i/W)+Math.
round(up*.8)-GROUND2;deep>0&&(P.dy-=deep/.8)}const t=layer();dress(t,P,o);for(let y=GROUND2+1;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]&&(t[y*W+x]=null,y===GROUND2+1&&t[GROUND2*W+x]&&(t[GROUND2*
W+x]=INK));t.forEach((c,i)=>{c&&(d[i]=c)})}function dress(d,P,o={}){P.dx=Math.round(P.dx*.8)/.8,P.dy=Math.round(P.dy*.8)/.8,P.by=Math.round(P.by*.8*2)/2/.8;const f=o.f||0,on=P.suit?
[P.suit]:wears(o),suit=SUITS[on[0]],own2=COLOURS[o.colour]||Object.values(COLOURS)[0],hat=P.nohat?null:P.suit?suit?.hat:hatOf(o),SK0=suit?.skin||own2.skin,SKIN=CLAY?P.gloom>.02?SK0.
map(c=>mix(c,P.tint||"#ffffff",P.gloom)):SK0:mixAll(SK0,P.tint||GLOOM,P.gloom),LIMB=mixAll(suit?.limb||SKIN,SLEEVE,suit?.sleeves||P.jacket||0),DARK=LIMB.map((c,i)=>mix(c,LIMB[0],i?
.45:0)).map((c,i)=>i?c:mix(c,INK,.22));P.eyesAt=suit?.eyes,P.pupil=suit?.pupil,P.hand=suit?.sleeves?SKIN:0,P.skin=SKIN;const X={d,P,o,f,SKIN,own:own2,on:(x,y)=>B(P,x,y)};inAll(P,()=>{
o.behind?.(d,P),suit?.back?.(X);for(const k of on)WORN[k]?.back?.(X);const lift=P.tuck*5;[...HIPS.keys()].forEach(i=>{const[x,w]=HIPS[i],fx=P[`f${i+1}x`],fy=P[`f${i+1}y`]-lift,[hx]=B(
P,x+w/2,49),y1=FLOOR+1+fy,y0=Math.min(49+P.by-4,y1-3),a=hx-w/2,b=x+fx*1;part(d,l=>{Math.abs(b-a)<1.2&&!turned()?rect(l,Math.round(b),Math.round(y0),w,Math.round(y1)-Math.round(y0)):
poly(l,[[a-.5,y0],[a+w-.5,y0],[b+w-.5,y1-.5],[b-.5,y1-.5]]),CLAY||box(l,Math.round(b)-1,Math.round(y1)-3,w+1,3)},suit?.legs||LIMB,{n:1})});const front=[inFront(P,0),inFront(P,1)];if(!P.
noarms)for(const i of[0,1])(!front[i]||comeIn(P,i)<9)&&arm(d,P,i,!CLAY&&i?DARK:LIMB);const s=part(d,l=>body(l,P),SKIN,{n:CLAY?2:3});X.s=s,X.repaint=fn=>repaint(d,s,P,SKIN,fn),X.only=
fn=>only(d,s,fn);const bodyOnly=P.bare&&d.slice(),fromTop=49-28*P.bare+P.dy+P.by,below=from=>s.forEach((c,i)=>{c&&(i/W|0)-OY>=fromTop&&(d[i]=from[i])});if(CLAY){const T=suit?.skin?
suit.top:P.gloom>.02?own2.top.map(c=>mix(c,P.tint||"#ffffff",P.gloom)):own2.top;T&&repaint(d,s,P,SKIN,(x,y,n)=>n&&y<21.9?T[1]:n&&y<23.9&&x>16.8?T[0]:0),own2.glaze&&!suit?glaze(X,own2.
glaze):P.join!==0&&P.dy>-40&&[...HIPS.keys()].forEach(i=>{if(Math.abs(P.rot)<.02&&P.by<4){const[hx]=B(P,HIPS[i][0]+2.5,49);only(d,s,l=>rect(l,Math.round(hx-2.5),49+P.by-1,5,1,SKIN[1]))}})}else if(!suit?.
nocrease)for(const[x,y,l]of[[34,10,[[-1,3],[-1,2],[0,1],[1,0],[2,0],[3,-1],[4,-1]]],[50,18,[[0,2],[1,1],[2,1],[3,1]]]])for(const[i,j]of l){const[u,v]=B(P,x+i,y+j);only(d,s,m=>rect(
m,u,v,1,1,SKIN[2]))}{const plain=X.repaint,to=P.tint?[P.tint,P.tint,P.tint]:GLOOM;!CLAY&&P.gloom>.02&&(X.repaint=fn=>plain((x,y,n)=>{const r=fn(x,y,n),c=Array.isArray(r)?r[n]:r;return c?
mix(c,to[n],P.gloom):0})),suit?.paint?.(X),X.repaint=plain}P.jacket&&jacket(X,P.jacket),P.bare&&below(bodyOnly),o.mark?.(X),P.mark?.(X);const e=P.eye||"calm";if(CLAY){const EY=suit?.
eye||own2.eye||INK,SH=suit?.shine||own2.shine||WHITE,kept2=P.bare&&d.slice();if(suit?.face?.(X),kept2&&(suit?.over?.(X),below(kept2)),P.noface||only(d,s,l=>{for(const[x,y,k]of EYES(
P))whole(x,y,()=>eye(l,x,y,e,P,k,EY,SH,SKIN[1]))}),P.mouth>.06){const[x,y]=B(P,36-5.6*P.face,42),h=Math.max(1,Math.round(P.mouth*5));only(d,s,l=>{box(l,x-3,y-h/2,6,h,EY),h>3&&box(l,
x-1,y-h/2+h-2,3,1,"#ff8fa3")})}}else{const face=(look,on2)=>{const[RIM,DK,SC2]=look?.scr||own2.scr,[G1,G2,G3]=(look?.glow||own2.glow).map(c=>mix(DK,c,.25+.75*P.scr)),[x,y]=SCR(P),g=layer();
X.G=[G1,G2,G3],X.DK=DK;const p=PANE(x,y,14.4,8.8).map(([a,b])=>B(P,a,b)),pane=part(g,l=>poly(l,p),[DK,SC2,SC2],{n:1,ink:RIM});g.forEach((c,i)=>{c&&s[i]&&on2(i)&&(d[i]=c)}),X.pane=pane,
X.x=x,X.y=y;const scr2=fn=>{const m=layer();fn(m),m.forEach((c,i)=>{c&&pane[i]&&s[i]&&on2(i)&&(d[i]=c)})};X.scr=scr2,P.show?scr2(l=>P.show(l,(a,b)=>B(P,x+a,y+b),X.G,f,X)):scr2(l=>{
for(const[u2,v2,k]of EYES(P))whole(u2,v2,()=>eye(l,u2,v2,e,P,k,G1,G2,G3));const[u,v]=B(P,x-P.face*1.2,y+5.6),h=P.mouth*4.4;if(h<.7)box(l,Math.round(u)-2,Math.round(v),5,1,G1);else{
const w=2.5+P.mouth;box(l,Math.round(u-w),Math.round(v-h*.6),Math.round(w*2),Math.round(h)+1,G1),h>2.4&&box(l,Math.round(u-w)+1,Math.round(v-h*.6)+1,Math.round(w*2)-2,Math.round(h)-
1,DK)}})};if(face(suit,()=>!0),suit?.opens&&P.clear>.35){const a=X.pane.findIndex(c=>c)/W|0,b=X.pane.findLastIndex(c=>c)/W|0,y1=lerp2(a-2,b+1,ramp(P.clear,.35,1));face(null,i=>(i/W|
0)<=y1)}suit?.face?.(X)}o.onHim?.(d,P,X),P.bare||suit?.over?.(X);for(const k of on)WORN[k]?.over?.(X);if(P.drawer>.02&&drawer(d,P,SKIN,o.inside),hat&&putHat(X,hat),o.onHead?.(d,P),
!P.noarms){for(const i of[0,1])if(front[i]){o.held&&P.under&&o.held(d,P);const m=layer(),R=(comeIn(P,i)+3)*3.4*.8,[hx,hy]=at(...hand0(P,i)),qx=PX(hx)+OX,qy=PY(hy)+OY;arm(m,P,i,!CLAY&&
i?DARK:LIMB),m.forEach((c,j)=>{c&&(!s[j]||R>0&&Math.hypot(j%W-qx,(j/W|0)-qy)<R)&&(d[j]=c)})}}o.held&&!(P.under&&(front[0]||front[1]))&&o.held(d,P),suit?.last?.(X);for(const k of on)
WORN[k]?.last?.(X)})}const putHat=(X,name)=>{const[rows,pal,cx=rows[0].length>>1,deep=2,ox=0,full]=HATS[name](X.f),sink2=deep+(!CLAY&&["tophat","wizard","beanie","postcap"].includes(
name)?2:0),draw2=(x2,y2,fn)=>full?whole(x2,y2,fn):fn(),[x,y]=B(X.P,36+ox-0,TOPY),h=X.P.hat*16,k=X.P.off;if(k>0){const[u,v]=at(x,y),a=lerp2(X.P.rot,0,k),p=lerp2(u,W-OX-2-Math.max(cx,
rows[0].length-cx),k),q=lerp2(v,FLOOR+1-sink2,k)-9*Math.sin(Math.PI*k);still(()=>inFrame(0,0,Math.abs(a)<.05?0:a,p,q,()=>draw2(p,q,()=>inked(X.d,Math.round(p)-cx,Math.round(q)-rows.
length+sink2,rows,pal))));return}const go2=()=>draw2(x,y-h,()=>inked(X.d,Math.round(x)-cx,Math.round(y-h)-rows.length+sink2,rows,pal));if(turned())go2();else{const[u,v]=at(x,y-h).map(
Math.round);still(()=>draw2(u,v,()=>inked(X.d,u-cx,v-rows.length+sink2,rows,pal)))}},IN=[35,45],aside=(p,q,k)=>[lerp2(p[0],q[0],k),lerp2(p[1],q[1],k)],pull=(a,k,P,m)=>{const h=a.high||
TALL[a.item]||10,[tx,ty]=a.at,sit=P.a1x,sat=P.a1y,tug=bump(k,.1,.14,.15,.18),far=bump(k,0,.12,.5,.68),near=go(k,.14,.28),up=go(k,.3,.46),low=go(k,.5,.82),off=go(k,.86,1),shut=bump(
k,.5,.55,.56,.64);P.drawer=Math.max(.22*bump(k,.06,.13,.5,.62),bump(k,.18,.3,.48,.6)),P.lean+=-5*tug+3*shut,P.sq+=.05*shut,P.face=lerp2(P.face,.1,bump(k,0,.1,.4,.6)),P.ly=k<.9?1:0,
P.lx=k>.5&&k<.9?-1:0,Object.assign(P,mul(H2(lerp2(46,43,tug),47+4*bump(k,.18,.25,.5,.55)),far)),P.w2=lerp2(2.9,1.5*Math.PI,far),P.z2=1;let[x,y]=aside(aside(HANDS[0],[IN[0]-1,IN[1]-
2],near),[IN[0]-1,IN[1]-5-h],up);[x,y]=aside([x,y],[tx+1,ty-h-3],low),y+=6*arc(low);const q=H1(x,y);P.a1x=lerp2(q.a1x,sit,off),P.a1y=lerp2(q.a1y,sat,off),P.w1=lerp2(-2.9,DOWN,near),
k>.94&&delete P.w1,P.z1=1,P.low=1,P.eye=tug>.1||k>.14&&k<.2?"mad":"calm";const[u,v]=palm(P,0);return k<.3?{x:IN[0],y:IN[1]+h,inside:1}:{x:k<.84?u:tx,y:k<.84?Math.min(ty,v+h-1):ty,inside:k<
.44,beak:k>=.44}},A={},back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.len-1-a[i],v(...a)}:
v])),add=(id,group,name,def)=>{A[id]={group,name,len:LOOP,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",mul=(a,k)=>Object.fromEntries(Object.entries(a).map(
([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;for(;i<k.length-2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],t=b>a?go(f,a,b):1,o={};for(const n of new Set(
[...Object.keys(p),...Object.keys(q)]))n in REST?o[n]=lerp2(p[n]??REST[n],q[n]??REST[n],t):o[n]=/^w[12]$/.test(n)&&typeof p[n]=="number"&&typeof q[n]=="number"?lerp2(p[n],q[n],t):(t<
.5?p:q)[n];return o},H1=(x,y)=>({a1x:x-HANDS[0][0],a1y:y-HANDS[0][1]}),H2=(x,y)=>({a2x:x-HANDS[1][0],a2y:y-HANDS[1][1]}),UP1=CLAY?H1(6.6,21):H1(5,23),UP2=CLAY?H2(65.4,21):H2(69,23),
UP={...UP1,...UP2},breathe=f=>({sq:wave(f,1)>.3?.036:0}),onHat=o=>{const h=hatOf(o);if(h){const[rows,,,sink2=2]=HATS[h](0);return rows.length-sink2}return{robot:12,toast:4,clock:11,
flowerbox:14,eggs:9,castle:26,crate:12,telly:15,chimney:21,thunder:6,afro:4,lantern:10,rainbow:8,scoop:12,bush:3}[wears(o)[0]]||0},PHASE=CLAY?[0,.25,.5,.75]:[0,.5],steps=(f,v,n,lift,phase=PHASE)=>{
const P={};return phase.forEach((p,i)=>{const k=((f/n+p)%1+1)%1;P[`f${i+1}x`]=k<.5?v*n*(k-.25):v*n*(.75-k),P[`f${i+1}y`]=k<.5?0:-lift*arc((k-.5)*2)}),P},feet=(x,y)=>Object.fromEntries(
PHASE.flatMap((_,i)=>[[`f${i+1}x`,x],[`f${i+1}y`,y]])),over=(k,hop=8)=>{const r=Math.PI*k;return{rot:r,dy:k?settle(r)*Math.min(1,k*4)-(k<1?hop*arc(k):0):0,off:ease(clamp((k-.3)/.6))}},
mote=(d,x,y,r,c,e="#8f8bab")=>{part(d,l=>ell(l,x,y,r,r),[e,c,WHITE],{tidy:!1})},notes=(e,f,x,y,n=3,dir=-1)=>{for(let i=0;i<n;i++){const k=(f+i*48/n)%48,u=x+dir*k*.45+Math.sin(k/5)*
2,v=y-k*.5;k<40&&grow(e,Math.min(1,(k+1)/5,(40-k)/5),u+2,v+5,d=>art(d,u,v,i%2?[".##",".#.",".#.","##.","##."]:[".####",".#..#",".#..#","##.##","##.##"],{"#":["#ffd166","#a9e0ff","#\
ff9db0"][i%3]}))}},bang=(d,k,x,y,r=9)=>{if(k>=0&&k<5)for(let i=0;i<8;i++){const a=i*TAU/8+.3,z=r*(.7+k*.14);for(let q=0;q<2;q++)raw(d,x+Math.cos(a)*(z+q),y+Math.sin(a)*(z+q),WHITE)}},
shout=(d,x0,y0,t,k,c="#ffd45e")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))};
Object.assign(LETTERS,{T:["###",".#.",".#.",".#.",".#."],U:["#.#","#.#","#.#","#.#","###"],S:["###","#..","###","..#","###"],P:["###","#.#","###","#..","#.."],C:["###","#..","#..",
"#..","###"],L:["#..","#..","#..","#..","###"],M:["#...#","##.##","#.#.#","#...#","#...#"],R:["##.","#.#","##.","#.#","#.#"],W:["#...#","#...#","#.#.#","##.##","#...#"],D:["##.","#\
.#","#.#","#.#","##."],V:["#.#","#.#","#.#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],J:["..#","..#","..#","#.#","###"],":":[".","#",".","#","."],"-":["...","...","###","...",
"..."],"%":["#.#","..#",".#.","#..","#.#"],0:["###","#.#","#.#","#.#","###"],1:[".#","##",".#",".#",".#"],2:["##.","..#",".#.","#..","###"],3:["###","..#",".##","..#","###"],4:["#.\
#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],6:["###","#..","###","#.#","###"],7:["###","..#",".#.",".#.",".#."],8:["###","#.#","###","#.#","###"],9:["###","#.#","\
###","..#","###"],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."],"/":["..#","..#",".#.","#..","#.."]});const TINTS={r:"#ff5d73",o:"#ff9d4d",y:"#ffd84d",g:"#5de08a",b:"\
#5bb8ff",w:"#ffffff",p:"#b496f5",k:"#0b0f20",n:"#b98154",m:"#ff9dbd",d:"#6d7596"},scr=(rows,dx=0,dy=0)=>(l,q,[G1,G2,G3])=>{const w=rows[0].length,h=rows.length,[u,v]=q(dx,dy);art(l,
Math.round(u-w/2),Math.round(v-h/2),rows,{...TINTS,"#":G1,"+":G2,"-":G3})},text=(t,dx=0,dy=0,c)=>(l,q,G)=>{const at0=q(dx,dy);if(SC!==1)return whole(...at0,()=>text(t,dx,dy,c)(l,q,
G));const w=[...t].reduce((a,k)=>a+LETTERS[k][0].length+1,-1),[u,v]=q(dx,dy),rows=Array.from({length:5},(_,j)=>[...t].map(k=>LETTERS[k][j]).join("."));art(l,Math.round(u-w/2),Math.
round(v-2.5),rows,{"#":c||G[0]},MIRROR)},both=(...l)=>(...a)=>l.forEach(fn=>fn?.(...a));add("idle","Waiting","Stands there",{pose:f=>({track:1,...breathe(f)})}),add("sway","Waiting",
"Shifts his weight",{len:96,pose:f=>{const s=flip(f,24,8);return{lean:2.4*s,...CLAY?{f1y:s>.9?0:-2*arc(clamp((1-s)/2)),f4y:-2*arc(clamp((1+s)/2))}:{},sq:.03*arc(clamp((s+1)/2)),face:REST.
face-.3*s,a1x:-1*s,a2x:-1*s,eye:f%48===20||f%48===21?"shut":"calm"}}}),add("stare","Waiting","Looks at you",{len:96,pose:f=>{const k=bump(f,6,16,80,92);return{...breathe(f),face:REST.
face*(1-k),eye:f>28&&f<31||f>60&&f<63?"shut":k>.5?"open":"calm",lean:5*bump(f,40,48,70,78),sq:-.05*bump(f,40,48,70,78)}}});const hangs=(k,a=1,b=1,m={})=>({sunk:k,...H1(13,lerp2(76,
51,a)-k),...H2(59,lerp2(76,51,b)-k),w1:-.5,w2:.5,z1:1,z2:1,face:0,...m});add("over","Waiting","Pulls himself up to have a look",{len:256,about:"Quiet hours: he hangs on by his pinc\
ers",pose:f=>{const a=go(f,10,15)*(1-go(f,246,252)),b=go(f,22,27)*(1-go(f,236,242)),slip=f>128&&f<152?bump(f,129,132,144,150):0,up=bump(f,32,54,206,226),pull2=f>32&&f<54,k=lerp2(30,
12,up)+5*slip+(pull2?1.2*wave(f,6):0);return hangs(k,a,b*(1-slip),{lean:-7*slip+(pull2?wave(f,6):0),lx:f>62&&f<124?flip(f,30):0,eye:pull2?"mad":slip>.2?"wide":f>150&&f<160?"mad":f%
70<3||f>212?"shut":f>170?"half":"open"})},intro:{len:30,pose:f=>f<12?{sunk:0,ly:f>4?1:0,sq:.08*bump(f,6,10,11,12),eye:"open"}:hangs(lerp2(0,30,go(f,12,26)),1-go(f,25,30),1-go(f,22,
27),{eye:"shut"})},outro:{len:24,pose:f=>f<18?hangs(lerp2(30,0,go(f,6,18)),go(f,0,4),go(f,2,6),{eye:"mad"}):glide(f,[18,hangs(0,1,1)],[24,{}])}}),add("quiet","Waiting","Sits down",
{len:96,pose:f=>({by:5.5,sq:wave(f/2,1)>.2?.03:0,...H1(12,48),...H2(60,48),eye:f>40&&f<74||f%96===10?"half":"calm"})});const spin=(d,x,y,w=1)=>{const n=Math.max(1,Math.round(4*Math.
abs(w)));for(let j=0;j<9;j++)for(let i=-n;i<=n;i++){const k=COIN[j][n===4?i+4:Math.abs(i)===n?i<0?COIN[j].search(/k/):COIN[j].lastIndexOf("k"):Math.round(i/n*4)+4];COINS[k]&&raw(d,
Math.round(x)+i,Math.round(y)-4+j,COINS[k])}};add("coin","Small moments",CLAY?"Had a coin baked into him":"It rains one coin",{len:64,once:1,pose:f=>{const a=bump(f,1,6,12,16);return CLAY?
{...mul(H1(33,42),a),w1:lerp2(-2.9,DOWN,a),z1:1,drawer:bump(f,3,7,13,18),sq:.05*bump(f,8,10,11,14),eye:f>13&&f<34?"wide":f>40?"happy":"calm",lx:f>13?-1:0,ly:f>26&&f<42?1:0}:{gloom:.5*
bump(f,0,8,14,24),sq:.08*bump(f,6,9,10,14),eye:f>12&&f<36?"wide":f>40?"happy":"calm",lx:f>13?-1:0,ly:f<24&&f>13?-1:f>26&&f<42?1:0}},inside:(d,f,P)=>{f>6&&f<12&&spin(d,33,45,1)},fx:(d,f,P)=>{
if(f<12)return;const[hx,hy]=CLAY?palm(P,0):[14,20],t=ramp(f,12,30),b=arc(ramp(f,30,36))*6+arc(ramp(f,36,40))*2,gone=ramp(f,46,63)**2;grow(d,1,0,0,l=>spin(l,lerp2(CLAY?33:hx,2,t)-30*
gone,lerp2(CLAY?45:hy,51,t*t)-(CLAY?14:12)*arc(t)-b,f<38||gone?Math.cos((f-38-(gone?8:0))*.7):1)),f>40&&f<48?twinkle(d,f-40,[[-6,42,0],[10,45,3]]):f>30&&dust(d,f-30,2,5)}}),add("ya\
wn","Small moments","Yawns",{len:56,once:1,pose:f=>{const k=bump(f,4,16,32,44);return CLAY?{sq:-.16*k+.1*bump(f,40,45,46,52),lean:-4*k,...mul({...UP1,...H2(66,30)},k),eye:k>.25?"sh\
ut":f>44?"half":"calm"}:{mouth:1.3*k,sq:-.08*k,fat:.04*k,...mul({...UP1,...H2(70,34)},k),eye:k>.25?"shut":f>44?"half":"calm"}}}),add("sneeze","Small moments",CLAY?"Sneezes himself \
out of shape":"Sneezes a small storm",{len:60,once:1,pose:f=>{const k=bump(f,3,17,18,20),s=bump(f,18,20,24,30),w=f>24?Math.sin((f-24)*.9)*(1-ramp(f,24,50)):0;return{lean:-9*k+14*s,
sq:-.1*k+.26*s+.08*w,dx:3*s,fat:CLAY?0:.07*k-.06*s,mouth:CLAY?0:.4*k+.9*s,a1y:-5*k,a2y:-5*k,eye:f>5&&f<28?"shut":f>28&&f<46?"wide":"calm"}},fx:(d,f)=>{const k=f-19;if(!(k<0||k>16))
for(let i=0;i<12;i++){const r=hash(i+3),x=12-(6+26*r)*ramp(k,0,12),y=36-14*(hash(i)-.3)*ramp(k,0,12)+k*k*.07;k<10+6*r&&(CLAY?rect(d,x,y,1+i%2,1+i%2,clayOf(LOOK)[i%3?1:0]):drop(d,x,
y,i%3?"#8fd6ff":WHITE))}}});const dots=(d,f,x=CLAY?-8:-13,y=CLAY?5:-6,k=1)=>bubble(d,x,y,17,9,(x2,y2,d2)=>{for(let i=0;i<3;i++)rect(d2,x2+3+i*4,y2+4-((f-i*4+48)%24<6?2:0),2,2,"#5b5\
5a0")},k);add("pace","Thinking","Walks up and down",{len:120,pose:f=>{const g=(f+24)%60,back2=(f+24)%120>=60?-1:1,v=.5,w=Math.min(g,48),t=go(g,48,60),on=clamp(Math.min(w,48-w)/3),q=steps(
w+3,v,12,2.6),P={};for(const k in q)P[k]=q[k]*on*(k.endsWith("x")?back2:1);return g>48&&HIPS.forEach((_,i)=>{P[`f${i+1}y`]=-2.2*arc(clamp((g-48-i%2*5)/6))}),{...P,dx:back2*(12-v*w),
face:back2*lerp2(1,-1,t)*(CLAY?.4:.65),lx:g>48?0:-back2,ly:1,lean:back2*2.4*on,dy:on&&g%6>1&&g%6<5?-1.25:0,a1x:-1.6*wave(g,4)*on,a2x:1.6*wave(g,4)*on,eye:g>50&&g<57?"shut":"half"}}});
const tap=(f,n)=>{const g=(f%n+n)%n;return g<2?1:g<3?.5:0},typing=(f,n,m)=>{const a=tap(f,n),b=tap(f+n/2,n);return{...H1(4+Math.floor(f/n)%2*2,49+2*a),...H2(20+Math.floor(f/n)%3,49+
2*b),z1:1,z2:1,w1:-2.6,w2:-2.5,lean:5,ly:1,lx:-1,face:.6,...m}};add("wave","Needs you","Waves",{pose:f=>{const s=Math.sin(TAU*f/12);return{face:.1,lean:-3,...H1(6+3*s,CLAY?20:22),w1:CLAY?
-.35+.4*s:void 0,eye:f%48<30?"happy":"open",sq:.02*s}}}),add("ask","Needs you","Has a question",{pose:f=>({...breathe(f),lean:4*flip(f,24,8),...H1(8,22),eye:"open",ly:0}),fx:(d,f)=>bubble(
d,CLAY?-10:-14,CLAY?-2:-8,11,11,(x,y,d2)=>word(d2,x+4,y+3,"?","#5b55a0"),1)}),add("knock","Needs you","Knocks on the glass",{len:56,pose:(f,o={})=>{const k=Math.max(...[8,14,20].map(
s=>bump(f,s-3,s,s+1,s+3))),u=bump(f,0,5,24,32),w=bump(f,28,34,46,52);return o.side?{face:.6,lx:-1,zoom:1,...mul(H1(1-5*k,33),u),z1:0,w1:CLAY?lerp2(-2.9,-1.6,u):void 0,sq:.02*k,lean:2*
u,eye:"half"}:{face:0,zoom:1,...mul(H1(CLAY?36:23,CLAY?40:15),u),z1:u>.3||CLAY?1:0,w1:CLAY?lerp2(-2.9,-6.4,u):void 0,a1y:(CLAY?2:-29)*u-3*(1-k)*u,sq:.03*k,lean:3*w,eye:w>.4?"wide":
"open",lx:w>.4?flip(f,6,2):0}},fx:(d,f,P,o={})=>{if(!o.side)for(const s of[8,14,20])bang(d,f-s,CLAY?36:23,CLAY?33:12,8)}}),add("party","Done","Jumps for joy",{len:64,once:1,pose:f=>{
const g=f<44?f%22:99,h=g>4&&g<17?arc((g-4)/13):0,c=g<6?arc(g/6):g>15&&g<22?arc((g-15)/7):0;return{dy:-15*h,sq:.16*c-.07*h,...mul(UP,Math.max(h,.6*go(f,0,7))*(1-ramp(f,46,60))),...h?
feet(0,1.5):{},eye:f<54?"happy":"calm",face:0,drawer:bump(f,2,5,12,16)+bump(f,24,27,34,38)}},fx:(d,f,P)=>{dust(d,f-17,36,14),dust(d,f-39,36,14);for(const s of[5,27])for(let i=0;i<26;i++){
const k=f-s-i%5,a=(hash(i+s)-.5)*2,v=2.6+1.6*hash(i*3+s);if(k<0||k>34)continue;const x=36+a*k*1.5+2*Math.sin(k/3+i),y=40+P.dy*(k<2?1:0)-v*k*1.35+.075*k*k;y<55&&rect(d,x,y,1+Math.floor(
k/3+i)%2,1,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5])}}}),add("dizzy","Something failed","Sees stars",{pose:f=>({lean:6*wave(f,1),dx:2*wave(f,1),sq:.05+.03*wave(f,2),
...steps(f,.3,24,1),a1y:2,a2y:2,mouth:CLAY?0:.3,eye:"x"}),fx:(d,f,P,o)=>{const[x,y]=crown(P);stars3(d,f,x,y-4-onHat(o),12)}}),add("faint","Something failed","Tips over",{len:72,once:1,
pose:f=>{const k=go(f,6,18)-go(f,56,70);return{...over(k),...feet(0,-3*bump(f,26,28,29,32)+3*bump(f,33,35,36,40)),a1x:-4*k,a2x:4*k,eye:f<7?"wide":f<58?"x":"calm"}},fx:(d,f)=>{dust(
d,f-18,36,18)}}),add("wake","Waking up","Wakes up all at once",{once:1,pose:f=>{const k=1-go(f,2,6),j=f>3&&f<17?arc((f-3)/14):0;return{by:6*k,sq:.1*k+.12*bump(f,16,18,20,26)-.08*j,
dy:-12*j,...mul(UP,j),eye:f<3?"shut":f<34?"wide":"calm",lx:f>18&&f<40?flip(f,5,2):0,scr:lerp2(1,.35,k)}},fx:(d,f)=>dust(d,f-17,36,16)}),add("stretch","Waking up","Has a long stretc\
h",{len:72,once:1,pose:f=>{const k=1-go(f,4,18),a=bump(f,16,28,44,52),b=bump(f,50,55,58,66);return{by:6*k,sq:.1*k-.2*a+.14*b,...mul({a1x:UP1.a1x+4,a1y:UP1.a1y-4,a2x:UP2.a2x-4,a2y:UP2.
a2y-4},a),lean:5*wave(f,2)*a,eye:f<14||a>.3?"shut":b>.2?"half":"calm",scr:lerp2(1,.35,k)}}}),add("hearts","You click","Likes you a lot",{len:56,once:1,pose:f=>{const k=bump(f,2,9,40,
52),s=Math.sin(f/1.8);return{face:REST.face*(1-k),lean:4*k*Math.sin(f/3.6),sq:.04*k*s,...mul({...H1(27,CLAY?44:46),...H2(CLAY?45:47,CLAY?44:46)},k),z1:k>.4?1:0,z2:k>.4?1:0,w1:CLAY?
lerp2(-3,.9,k):void 0,w2:CLAY?lerp2(3,-.9,k):void 0,eye:k>.5?"happy":"calm"}},fx:(d,f)=>hearts(d,f,36,CLAY?20:6)}),add("nuzzle","You click","Leans in",{len:52,once:1,pose:f=>{const k=bump(
f,2,10,36,48);return{dx:(-4+1.5*Math.sin(f/2.5))*k,lean:10*k+2*Math.sin(f/2.5)*k,sq:.05*k,eye:k>.4?"happy":"calm"}},fx:(d,f)=>hearts(d,f,10,CLAY?20:8,2,14)}),add("ruffle","You keep\
 clicking","Is ticklish",{len:56,once:1,pose:f=>{const k=bump(f,0,4,42,52),s=Math.sin(f*.95)*k;return{lean:5*s,sq:.07*Math.sin(f*1.9)*k,dx:s,...mul({...H1(20,46),...H2(52,46)},k),a1y:2*
s,a2y:-2*s,z1:k>.4?1:0,z2:k>.4?1:0,...steps(f,.4*k,8,2*k),mouth:CLAY?0:.55*k,eye:k>.3?"happy":"calm"}}}),add("drag","You pick it up","Dangles",{pose:f=>({dy:-9,rot:5*DEG*wave(f,2),
sq:-.05,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,1.6+1.6*Math.sin(TAU*(f/12+p))])),...mul(UP,.35),a1y:-7+4*wave(f,4),a2y:-7-4*wave(f,4),eye:"wide",lx:flip(f,12),noshadow:1})}),
add("shaken","You pick it up","Gets shaken",{len:24,pose:f=>{const t=f*TAU/8,a=Math.sin(t),b=Math.sin(t-1.1);return{dy:-9-1.5*Math.cos(t*2),dx:3*a,rot:11*DEG*a,lean:14*b,sq:.08*Math.
sin(t*2),...Object.fromEntries(PHASE.map((_,i)=>[`f${i+1}x`,-4*b])),...feet(-4*b,2),...mul(UP,.6),a1x:-6-6*b,a2x:6-6*b,gloom:CLAY?0:.25,mouth:CLAY?0:.9,eye:"wide",lx:b>0?1:-1,ly:Math.
cos(t)>0?1:-1,noshadow:1}},fx:CLAY?void 0:(d,f)=>{for(let i=0;i<8;i++){const k=(f+i*3)%24/24;k<.8&&drop(d,22+i*13%30,44+16*k,i%3?"#8fd6ff":WHITE)}}}),add("woozy","You pick it up","\
Still turning after a good shake",{len:38,once:1,pose:f=>{const k=1-go(f,24,37),w=Math.sin(f*TAU/15)*k;return{lean:9*w,dx:2*w,sq:.08*k+.04*Math.sin(f*TAU/7.5)*k,a1x:-3*k,a2x:3*k,...mul(
steps(f,.5,15,1),k),mouth:CLAY?0:.3*k,eye:f<25?"x":f<31?"shut":"calm"}},fx:(d,f,P,o)=>{const[x,y]=crown(P);f<27&&stars3(d,f,x,y-5-onHat(o),11)}}),add("fall","You pick it up","Falls",
{pose:f=>({dy:-9,rot:4*DEG*wave(f,4),sq:-.08,...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(f,8),...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,-1+2*Math.sin(TAU*(f/8+p))])),mouth:CLAY?
0:.8,eye:"wide",noshadow:1})}),add("land","You pick it up",CLAY?"Is flat for a moment":"Lands softly, mostly",{len:56,once:1,pose:f=>{const k=1-go(f,CLAY?20:8,CLAY?28:20),w=f>=18?.1*
Math.sin((f-18)*.9)*(1-ramp(f,18,46)):0;return{by:6*k,sq:(CLAY?.55:.36)*k*(f<2?.5:1)+w,a1x:-5*k,a2x:5*k,a1y:4*k,a2y:4*k,eye:f<16?"x":f<34?"wide":"calm"}},fx:(d,f)=>dust(d,f-1,36,24)});
const WALK=5/6,RUN=CLAY?2:1.875;add("walk","Getting around",CLAY?"Scuttles":"Toddles",{len:48,speed:WALK,pose:f=>CLAY?{...steps(f,WALK,12,2.4),face:.4,lx:-1,sq:f%6<3?.03:0,a1y:wave(
f,4),a2y:-wave(f,4),eye:f%48===30?"shut":"calm"}:{...steps(f,WALK,12,3),face:.7,lx:-1,lean:2+1.8*wave(f,4),dy:f%6>1&&f%6<5?-1.25:0,a1x:-2.4*wave(f+3,4),a2x:2.4*wave(f+3,4),a1y:-1,a2y:-1,
eye:f%48===30?"shut":"calm"}}),add("run","Getting around","Is in a hurry",{len:48,speed:RUN,pose:f=>({...steps(f,RUN,CLAY?6:8,3),face:CLAY?.4:.7,lean:7,dy:(CLAY?f%3>0:f%4===1||f%4===
2)?-1.25:0,sq:(CLAY?f%3>0:f%4===1||f%4===2)?0:.04,...CLAY?{...mul(UP,.8),a1x:UP.a1x+2*wave(f,6),a2x:UP.a2x+2*wave(f,6)}:{a1x:-1-2*wave(f+2,6),a2x:1+2*wave(f+2,6),a1y:-4,a2y:-4},eye:"\
open",lx:-1}),fx:(d,f)=>{for(const o of[0,6]){const k=(f+o)%12;k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("flee","Getting around","Flees",{len:48,speed:3,pose:f=>{const g=f%
12;return{dy:-7*arc(g/12),sq:g<2||g>10?.14:-.06,lean:10,...feet(3-g*.5,1),...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(f,8),mouth:CLAY?0:.8,eye:"wide",lx:1}},fx:(d,f)=>{for(const o of[
0,5]){const k=(f+o)%12;k<8&&drop(d,60+k*2.4,20-4*arc(k/8)+o,"#8fd6ff"),k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("sing","With the others",CLAY?"Hums along":"Sings \
along",{len:48,pose:f=>({lean:2.6*wave(f,1),face:.1,eye:f%48<24?"happy":"shut",...CLAY?{sq:.035*Math.max(0,wave(f,4)),f2y:f%12<5?-2.6:0,a1y:-1.5*wave(f,2),a2y:1.5*wave(f,2)}:{mouth:.8*
Math.max(0,wave(f,4)),a1y:-2+1.5*wave(f,2),a2y:-2-1.5*wave(f,2)}})}),add("sneak","Getting around","Creeps along",{len:48,speed:.4,pose:f=>({...steps(f,.4,24,4),by:2+wave(f,2),sq:.08,
...H1(CLAY?26:23,CLAY?48:47),...H2(CLAY?46:51,CLAY?48:47),z1:1,z2:1,w1:CLAY?.9:void 0,w2:CLAY?-.9:void 0,eye:"open",lx:f%48>26?1:-1})}),add("jump","Getting around","Jumps",{len:36,
once:1,pose:f=>{const h=f>7&&f<25?arc(ramp(f,7,25)):0,c=bump(f,0,5,6,8)+bump(f,24,26,27,34);return{dy:-20*h,sq:.2*c-.08*h,...mul(UP,h*.8),...h?feet(0,2):{},eye:h?"open":"calm"}},fx:(d,f)=>dust(
d,f-25,36,16)}),add("roof","Getting around","Sits up there",{len:96,pose:f=>({...breathe(f),by:5,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,0])),face:keys(f,[0,.7],[18,.7],
[28,.1],[56,.1],[66,.7]),ly:1,...H1(10,47),...H2(62,47),eye:f>40&&f<43?"shut":"open"})}),add("peek","Getting around","Peeks round the corner",{len:96,pose:f=>{const k=bump(f,8,20,70,
82);return{dx:lerp2(6,-3,k),lean:13*k,...CLAY?{}:{},...H1(12-2*k,38),eye:f>40&&f<43?"shut":k>.5?"open":"calm",lx:k>.8?flip(f,14):0}}});const FORK=CLAY?{...H1(8,44),w1:-Math.PI/2,z1:1}:
{...H1(5,44),z1:1},onFork=P=>{const[x,y]=spot(P,()=>hand0(P,0));return[x-(CLAY?4:3),y-3]},forkOf=k=>({a1x:FORK.a1x*k,a1y:FORK.a1y*k,w1:CLAY?lerp2(-2.9,FORK.w1,k):void 0,z1:1}),BAR={
weight:4},barOf=o=>BAR[o?.item],hang=k=>({...H1(6,lerp2(38,46,k)),w1:-Math.PI,z1:1,under:1,by:3*k,lean:6*k}),onBar=(P,o)=>{const[x,y]=palm(P,0);return[Math.round(x),y+barOf(o)]};add(
"carry","Bringing you things","Brings you something",{speed:WALK,pose:(f,o)=>({...A.walk.pose(f),...FORK,...barOf(o)?{...hang(0),by:A.walk.pose(f).by??0,lean:A.walk.pose(f).lean??0}:
{},eye:"calm"}),held:(n=>(d,f,P,o)=>{const[x,y]=barOf(o)?onBar(P,o):onFork(P);ITEMS[o?.item||n]?.(d,x,y)})("gift")});const lower=(k,t)=>({...forkOf(1),a1x:FORK.a1x+(6-FORK.a1x-HANDS[0][0]+
(CLAY?4:3))*k,a1y:FORK.a1y+(49-HANDS[0][1]-FORK.a1y)*k,by:3*k,lean:6*k});add("give","Bringing you things","Puts it down",{len:56,once:1,keep:1,pose:(f,o)=>{const k=go(f,4,18)*(1-go(
f,26,38)),b=go(f,26,40),q=barOf(o)?hang(k):lower(k);return{...q,...f>25?{a1x:lerp2(q.a1x,0,b),a1y:lerp2(q.a1y,0,b),w1:CLAY?lerp2(q.w1,-2.9,b):void 0,z1:b<.6?1:0}:{},eye:f>34&&f<50?
"happy":"calm",ly:k>.4?1:0,lx:k>.4?-1:0}},held:(d,f,P,o)=>{if(f<23){const[x,y]=barOf(o)?onBar(P,o):onFork(P),k=go(f,4,18);ITEMS[o?.item||"gift"](d,lerp2(x,6,k),Math.min(55,lerp2(y,
55,k*k)))}},fx:(d,f,P,o)=>{f>22&&ITEMS[o?.item||"gift"](d,6,55)}}),add("take","Bringing you things","Picks it up",{len:32,once:1,keep:1,pose:(f,o)=>{const k=go(f,0,10)*(1-go(f,13,27)),
a=go(f,0,10),q=barOf(o)?hang(k):lower(k);return{...q,...f<11?{a1x:q.a1x*a,a1y:q.a1y*a,w1:CLAY?lerp2(-2.9,q.w1,a):void 0}:{},eye:"calm",ly:f<18?1:0,lx:f<18?-1:0}},fx:(d,f,P,o)=>{f<11&&
ITEMS[o?.item||"gift"](d,6,55)},held:(d,f,P,o)=>{if(f>10){const[x,y]=barOf(o)?onBar(P,o):onFork(P),k=go(f,12,26);ITEMS[o?.item||"gift"](d,lerp2(6,x,k),Math.min(55,lerp2(55,y,1-(1-k)**
2)))}}}),add("hungry","Hungry","Thinks of food",{len:96,pose:f=>{const k=bump(f,48,56,78,88);return{...breathe(f),face:REST.face*(1-.9*k),lean:3,lx:k>.5?0:-1,ly:k>.5?0:-1,eye:k>.5?
"open":f<46?"half":"calm"}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(d,CLAY?-10:-15,CLAY?0:-10,19,16,(x,y,d2)=>ITEMS[FAVOURITE](d2,x+9,y+12),k)}}),add("full",
"Looking after him","Full to the brim",{len:96,pose:f=>({fat:.1,by:1,sq:.04+(wave(f/2,2)>.2?.03:0),...H1(26,46.6+1.5*Math.sin(f/4)),...H2(46,46.6-1.5*Math.sin(f/4)),z1:1,z2:1,w1:CLAY?
.8:void 0,w2:CLAY?-.8:void 0,eye:"happy"})}),add("grow","Looking after him","Grows a little",{len:56,once:1,pose:f=>{const k=bump(f,4,20,40,52),s=f>6&&f<30?Math.sin(f*2):0;return{fat:.14*
k+.02*s,sq:-.05*k,...mul(UP,bump(f,24,30,42,52)),z1:0,z2:0,eye:k>.4?"happy":"open"}},fx:(d,f)=>{for(let i=0;i<8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,36+30*Math.cos(i*2.4),52-k*2.2,
k>5&&k<12?1:0)}confetti(d,f,36,CLAY?10:0,30)}}),add("scared","Together","Gets a fright",{len:40,once:1,hold:1,pose:f=>{const j=f<12?arc(f/12):0,k=go(f,0,6),s=f>12?Math.sin(f*2.2):0;
return{dy:-10*j,sq:-.08*j+.1*bump(f,11,13,14,20),dx:s,...mul({...H1(CLAY?27:23,CLAY?47:44),...H2(CLAY?45:51,CLAY?47:44)},k),z1:1,z2:1,w1:CLAY?.9:void 0,w2:CLAY?-.9:void 0,mouth:CLAY?
0:.7*k,gloom:CLAY?0:.35*k,eye:"wide",lx:s>0?1:0}},fx:(d,f)=>{if(f<16)for(const s of[-1,1])line(d,36+s*28,20-f,36+s*31,16-f,WHITE)}}),add("down","Together","Is knocked over",{len:32,
once:1,hold:1,pose:f=>{const k=go(f,1,14);return{...over(k,12),...feet(0,2.5*bump(f,16,18,20,26)),a1x:-4*k,a2x:4*k,eye:f<6?"wide":"x"}},fx:(d,f)=>dust(d,f-14,36,20)}),add("getup","\
Together","Gets up again",{len:40,once:1,pose:f=>{const k=1-go(f,8,24),w=f<9?Math.sin(f*1.4)*.12:0;return{...over(k,10),rot:Math.PI*k+w,a1x:-4*k,a2x:4*k,sq:.1*bump(f,23,25,26,32),eye:f<
8?"shut":f<30?"wide":"calm"}},fx:(d,f)=>dust(d,f-24,36,16)}),add("slip","Together","Slips on the ice",{len:60,once:1,pose:f=>{const r=f<14?Math.sin(f*1.6):0,k=go(f,12,22)*(1-go(f,44,
56));return{...over(k,12),...k<.05?{rot:r*.16,dx:3*r,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}x`,4*Math.sin(f*1.6+i*2)]))}:{},...mul(UP,Math.max(0,1-1.6*k)*go(f,0,6)*(1-go(f,
50,59))),eye:f<20?"wide":f<40?"x":f<50?"half":"calm"}},fx:(d,f,P)=>{dust(d,f-22,36,20),f>24&&f<42&&stars3(d,f,36,14,11)}}),add("diving","Together","Dives out of the way",{len:30,once:1,
hold:1,pose:f=>{const h=f>5&&f<20?arc(ramp(f,5,20)):0,k=go(f,6,20);return{dy:-14*h+(f>19,0),dx:-4*k,sq:.16*bump(f,0,4,5,7)+.3*go(f,19,21)-.12*bump(f,21,24,25,29),by:6*go(f,18,21),lean:16*
bump(f,4,10,16,22),...mul({...H1(2,30),...H2(60,26)},h),...h?feet(5*h,-2*h):{},eye:f<20?"wide":"shut"}},fx:(d,f)=>dust(d,f-20,32,22)}),add("off","Switched off","Switched off",{len:24,
once:1,hold:1,pose:f=>{const k=go(f,2,18);return{by:6*k,sq:.1*k,eye:k>.4?"shut":"half",scr:lerp2(1,.1,k),a1y:3*k,a2y:3*k}}}),add("skate","In winter","Skates",{len:48,speed:1.6,pose:f=>{
const s=wave(f,1),u=Math.sin(TAU*f/48);return{lean:5+5*u,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}x`,(i%2?1:-1)*3*Math.abs(u)])),f1y:u>.4?-2*(u-.4):0,[`f${PHASE.length}y`]:u<
-.4?2*(u+.4):0,...H1(6-2*u,36+4*u),...H2(66-2*u,36-4*u),eye:"happy"}},fx:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*4)%16;k<10&&raw(d,56+k*1.8,55-4*arc(k/10)*hash(i+1),WHITE)}}});const rays=(d,k,x,y,c="\
#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){const a=i*TAU/12,r=34+(i%2?5:0),u=[Math.cos(a),Math.sin(a)*.8];u[1]<.6&&line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+9*k),y+u[1]*(r+9*k),c)}},FAVOURITE="\
bread",CLAYS=["#b4553a","#d97757","#f2a283"],BRK=["#8a2f28","#c4553f","#e58a70"],clayOf=o=>SUITS[wears(o||{})[0]]?.skin||(COLOURS[o?.colour]||COLOURS.clay).skin,sq1=(l,x,y,w,h)=>rect(
l,x,y,w,h);Object.assign(ITEMS,{cheese:(d,x,y)=>{part(d,l=>poly(l,[[x-7,y-3],[x+6,y-9],[x+7,y-3],[x+7,y+.9],[x-7,y+.9]]),["#d99526","#ffc94d","#ffe9a0"],{tidy:!1});for(const[i,j]of[
[-2,-1],[3,-2],[2,-6]])rect(d,x+i,y+j,2,2,"#d99526")},waffle:(d,x,y)=>{part(d,l=>rect(l,x-6,y-10,13,11),["#a8682c","#e6a94f","#ffd68a"]);for(let j=0;j<3;j++)for(let i=0;i<4;i++)rect(
d,x-4+i*3,y-8+j*3,2,2,"#b9783a");rect(d,x-1,y-7,4,3,"#fff0a8")},cake:(d,x,y)=>{part(d,l=>rect(l,x-6,y-7,13,8),["#d9709c","#ffd9e4","#ffffff"],{tidy:!1}),rect(d,x-6,y-4,13,2,"#ff8fb\
0");for(let i=0;i<4;i++)rect(d,x-5+i*3,y-7,2,2+i%2,"#ff5d7d");part(d,l=>ell(l,x,y-9,1.8,1.8),REDS,{tidy:!1})},lump:(d,x,y)=>{part(d,l=>blob(l,[[x-6,y-1],[x-5,y-5],[x-1,y-7],[x+3,y-
5.4],[x+6,y-2],[x+4,y+.9],[x-4,y+.9]]),["#5c7fa8","#8fb0d6","#c3daf0"],{tidy:!1})},soup:(d,x,y)=>{part(d,l=>poly(l,[[x-7,y-6],[x+8,y-6],[x+5,y+.9],[x-4,y+.9]]),["#4a6a8a","#7fa3c4",
"#c3dbf0"],{tidy:!1}),rect(d,x-6,y-6,13,2,"#ff9d4d"),rect(d,x-3,y-6,2,1,"#ffd84d"),rect(d,x+2,y-5,2,1,"#8fdc95")},bricks:(d,x,y)=>{for(const[i,j]of[[-5,0],[4,0],[0,-5]])part(d,l=>rect(
l,x+i-4,y+j-3,8,4),BRK,{tidy:!1})},weight:(d,x,y)=>{rect(d,x-5,y-5,11,2,"#c3c6d4"),rect(d,x-5,y-3,11,1,"#5a5b67");for(const i of[-9,5])part(d,l=>rect(l,x+i,y-8,4,9),["#23222c","#4a\
4c5c","#7b7e92"],{tidy:!1})},paint:(d,x,y)=>{curve(d,[[x-5,y-7],[x-4,y-13],[x+5,y-13],[x+6,y-7]],1,1,"#8a8c9c"),part(d,l=>rect(l,x-5,y-7,12,8),GREY,{tidy:!1}),rect(d,x-4,y-7,10,2,"\
#5b9bec"),rect(d,x-2,y-5,2,3,"#5b9bec"),rect(d,x+3,y-5,1,2,"#5b9bec")},level:(d,x,y)=>{part(d,l=>rect(l,x-11,y-4,23,5),["#c98a1b","#ffc62e","#ffe58a"],{tidy:!1}),rect(d,x-4,y-3,9,3,
"#2c5a2a"),rect(d,x-3,y-3,7,2,"#a5f06a"),rect(d,x,y-3,2,1,WHITE)},cup:(d,x,y)=>{part(d,l=>{rect(l,x+4,y-6,3,1),rect(l,x+6,y-6,1,4),rect(l,x+4,y-3,3,1)},FUR,{tidy:!1}),part(d,l=>{poly(
l,[[x-5,y-7],[x+5,y-7],[x+4,y-1],[x-4,y-1]]),rect(l,x-7,y-1,14,2)},FUR,{tidy:!1}),rect(d,x-4,y-7,8,1,"#a8682c"),rect(d,x-3,y-4,6,1,"#5b9bec")},yoyo:(d,x,y)=>{part(d,l=>ell(l,x,y-3.6,
4,4),REDS),part(d,l=>ell(l,x,y-3.6,1.4,1.4),GOLD,{ink:null,tidy:!1})},cactus:(d,x,y)=>{part(d,l=>{rect(l,x-2,y-15,5,11),rect(l,x-6,y-11,3,4),rect(l,x-5,y-9,4,2),rect(l,x+4,y-13,3,4),
rect(l,x+2,y-11,4,2)},GREEN,{tidy:!1});for(const[i,j]of[[-1,-13],[1,-10],[-1,-7]])put(d,x+i,y+j,WHITE);put(d,x,y-16,"#ff9db0"),part(d,l=>poly(l,[[x-5,y-5],[x+5,y-5],[x+4,y+.9],[x-4,
y+.9]]),["#9c4731","#c9653f","#eb9a7c"],{tidy:!1})},jar:(d,x,y)=>{part(d,l=>blob(l,[[x-4,y-9],[x+4,y-9],[x+6,y-5],[x+3,y+.9],[x-3,y+.9],[x-6,y-5]]),CLAYS),part(d,l=>rect(l,x-4,y-11,
9,3),CLAYS,{tidy:!1}),rect(d,x-4,y-5,9,1,"#ffd45e")},book:(d,x,y)=>book(d,x-6,y+1,0,0),bowl:(d,x,y)=>{part(d,l=>poly(l,[[x-8,y-6],[x+8,y-6],[x+5,y+.9],[x-5,y+.9]]),BLUE,{tidy:!1}),
rect(d,x-3,y-3,6,1,WHITE)},gone:()=>{}});const big=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,v/.8])),TALL=big({bread:7,cheese:9,waffle:11,cake:11,lump:7,soup:7,crumb:3,
weight:5,paint:13,level:5,cup:8,yoyo:8,cactus:16,jar:12,book:7,bowl:7,ball:9,gift:13});TALL.bricks=9;const grip=(x,y,h,a=Math.PI+.35)=>({...H1(x+1,y-h-3),w1:a,z1:1}),crumbs=(d,k,x,y,c=clayOf(
LOOK),n=9,w=16)=>{if(!(k<0||k>16))for(let i=0;i<n;i++){const s=(hash(i+2)-.5)*2,t=k/14,py=y-(8+10*hash(i+7))*arc(Math.min(1,t))*.8+(55-y)*t*t;t<1&&rect(d,x+s*w*t,Math.min(55,py),1+
(i%3?1:0),1+i%2,c[i%3])}},DOWN=-Math.PI,RIGHT=-1.5*Math.PI,toward=w=>[Math.sin(w),-Math.cos(w)],holding=(cx,cy,w,r)=>{const[a,b]=toward(w);return{...H1(cx-a*(4+r),cy-b*(4+r)),w1:w,
z1:1}},heldAt=(P,w,r)=>{const[x,y]=palm(P,0),[a,b]=toward(w);return[x+a*r,y+b*r]},crane=(f,h,o,up,down,x=36)=>{const top=20-onHat(o),T=(g2,a,b)=>[keys(g2,[1,4],[7,-5],[18,x]),keys(
g2,[0,55],[10,top-5],[17,top-5],[22,top])],g=f<down?f-up:down+22-f;return T(g)},HAUL=22,hung=(c,h)=>({...H1(c[0],c[1]-h-3),w1:DOWN,z1:1}),hauling=(f,h,o,up,down,stay,x)=>{const c=crane(
f,h,o,up,down,x),p=hung(c,h),a=go(f,0,up),z=1-go(f,down+HAUL+1,down+HAUL+7),off=stay?0:bump(f,up+HAUL+1,up+HAUL+11,down-11,down-1),k=a*z*(1-off),lift=10*Math.sin(Math.PI*off);if(off>
0){const s=off,X=lerp2(p.a1x,lerp2(p.a1x,0,s),1),side=Math.sin(Math.PI*s);return{a1x:X*(1-.3*side)-10*side,a1y:lerp2(p.a1y,0,s**2),w1:lerp2(DOWN,-2.9,s),z1:1}}return{...p,a1x:p.a1x*
k,a1y:p.a1y*k,w1:lerp2(-2.9,DOWN,k)}},hauled=(f,h,o,up,down,P,x=36)=>{const[hx,hy]=palm(P,0),[cx,cy]=crown(P);if(f<=up||f>=down+HAUL)return[4,55];if(f>up+HAUL&&f<down)return[cx+x-36,
cy-1-onHat(o)];const k=Math.min(1,(f-up)/4,(down+HAUL-f)/4),t=f<down?ramp(f,up+18,up+HAUL):1-ramp(f,down,down+4),u=[lerp2(4,hx,k),lerp2(55,hy+h-1,k)];return[lerp2(u[0],cx+x-36,t),lerp2(
u[1],cy-1-onHat(o),t)]},got=(P,g)=>g<6?IN:palm(P,0),TAKE=16,takes=(f,s,use)=>{const g=f-s,a=go(g,0,5),b=go(g,6,TAKE),I=H1(IN[0],IN[1]-4);return{...use,a1x:lerp2(I.a1x*a,use.a1x??0,
b),a1y:lerp2(I.a1y*a,use.a1y??0,b)-12*arc(b**.6),w1:lerp2(lerp2(-2.9,DOWN,a),use.w1??-2.9,b),z1:b>=1?use.z1??1:1,drawer:bump(g,0,4,9,13),ly:1}},taken=(f,s)=>f<s+3?0:f<s+9?1:2,fetched=(f,s,e,use)=>f<
(s+e)/2?takes(f,s,use):takes(s+e-f,s,use),showing=(f,s,e)=>taken(f<(s+e)/2?f:s+e-f,s),nip=f=>f%8<3?.5:-.2,snaps=(d,k,x,y)=>{if(k>=0&&k<4)for(const[i,j]of[[-3,-3],[0,-5],[3,-3]])for(let q=0;q<
2;q++)raw(d,x+i*(1+k*.3)+q*Math.sign(i),y+j*(1+k*.3)-q*(i?0:1),WHITE)};add("click","Small moments","Clicks his pincers",{len:64,once:1,pose:f=>{const k=bump(f,2,10,50,60),s=Math.floor(
(f-10)/8)%2?1:0,b=k>.9?bump((f-10)%8,0,1,2,5):0;return{...mul({...H1(7,26),...H2(65,26)},k),w1:lerp2(-2.9,-.25+.3*b*(s?0:1),k),w2:lerp2(2.9,.25-.3*b*s,k),a1y:-15.6*k-(s?0:3*b),a2y:-15.6*
k-(s?3*b:0),sq:.04*b,lean:k*(s?-3:3),eye:f>34&&f<52?"happy":"calm",lx:s?1:-1}},fx:(d,f,P)=>{for(let i=0;i<5;i++){const k=f-10-i*8,[x,y]=palm(P,i%2);snaps(d,k,x,y-2)}}}),add("bits",
"Small moments","Loses a corner, puts it back",{len:104,once:1,pose:f=>{const r=go(f,26,38),g=go(f,42,50),l=go(f,50,64),b=go(f,74,88),h=grip(6,55,3);return{ly:f>10&&f<50?1:0,lx:f>10&&
f<66?-1:0,eye:f>8&&f<26?"wide":f>66&&f<84?"half":"calm",lean:7*r*(1-l),by:3*r*(1-l),...f<50?{a1x:h.a1x*r,a1y:h.a1y*r,w1:lerp2(-2.9,-Math.PI+.35,r),z1:1}:{a1x:lerp2(lerp2(h.a1x,H1(15,
0).a1x,l),0,b),a1y:lerp2(lerp2(h.a1y,H1(0,17).a1y,l),0,b),w1:lerp2(lerp2(-Math.PI+.35,.5,l),-2.9,b),z1:1},sq:.05*bump(f,63,65,67,72)}},held:(d,f,P)=>{if(f>6&&f<66){const[x,y]=f<46?
[lerp2(17,6,ramp(f,6,16)),lerp2(24,54,ramp(f,6,16)**2)-2*arc(ramp(f,16,21))]:palm(P,0);part(d,l=>rect(l,x-2,y-3,5,4),clayOf(P.o),{tidy:!1})}},post:(d,f,P)=>{if(f>6&&f<65){const[x,y]=B(
P,16,21),u=Math.round(PX(x+P.dx))+OX,v=Math.round(PY(y+P.dy))+OY;for(let j=-1;j<4;j++)for(let i=-1;i<5;i++){const q=(v+j)*W+u+i;i+j<3?d[q]=null:(i+j===3||i+j===4)&&(d[q]=INK)}}return d},
fx:(d,f)=>crumbs(d,f-7,16,24,clayOf(LOOK),4,6)}),add("dent","Small moments","Pokes himself, leaves a dent",{len:80,once:1,pose:f=>{const k=go(f,4,14)*(1-go(f,26,36)),p=bump(f,14,17,
20,24);return{...mul(H1(35,34),k),w1:lerp2(-2.9,-Math.PI,k),z1:k>.2?1:0,a1y:-27.6*k+4*p,sq:.06*bump(f,15,18,20,26)-.08*bump(f,56,58,60,66),fat:.02*bump(f,56,58,60,66),eye:f>16&&f<24?
"shut":f>28&&f<54?"half":f>55&&f<66?"wide":"calm",face:0,ly:f>28&&f<54?1:0}},mark0:1,onHead:(l,X,f,P,o)=>{const k=go(f,15,18)*(1-go(f,54,57));if(k>.1){const c=clayOf(o),[x,y]=B(P,36,
26);part(l,m=>ell(m,x,y,3*k+.4,2.6*k+.3),[c[0],mix(c[0],INK,.15),c[0]],{ink:null,tidy:!1}),rect(l,x-1,y+2.6*k,3,1,c[2])}},fx:(d,f)=>bang(d,f-56,36,27,6)}),add("tall","Small moments",
"Tries being tall",{len:88,once:1,pose:f=>{const k=go(f,6,22)*(1-go(f,62,68)),w=f>66?Math.sin((f-66)*.9)*(1-ramp(f,66,84)):0;return{sq:-.62*k+.12*w,z1:0,z2:0,...mul({a1x:-2,a1y:-4,
a2x:2,a2y:-4},k),eye:f>30&&f<58?"open":f>62&&f<74?"wide":"calm",ly:0,lx:f>34&&f<56?flip(f,11,3):0,lean:2*Math.sin(f/3)*bump(f,30,40,56,62)}},fx:(d,f)=>dust(d,f-67,36,20)}),add("mea\
sure","Small moments","Checks if he is level",{len:104,once:1,item:"level",at:[4,55],up:[12,83],pose:(f,o)=>{const on=f>30&&f<72;return{...hauling(f,5,o,5,74),lean:on?6*bump(f,32,36,
38,44)-4*bump(f,44,48,50,56)+2*bump(f,56,59,60,66):0,eye:f>62&&f<78?"happy":"calm",ly:f>18&&f<64?-1:0,face:.1}},held:(d,f,P,o)=>{const[x,y]=hauled(f,5,o,5,74,P),on=f>27&&f<74;inFrame(
x,y,on?-P.lean*DEG*.6:0,0,0,()=>{ITEMS.level(d,0,0),on&&(rect(d,-3,-3,7,2,"#a5f06a"),rect(d,Math.round(clamp(P.lean*.5,-3,3)),-3,2,1,WHITE))})}}),add("groove","Small moments","Has \
a song stuck in him",{len:96,pose:f=>{const s=Math.abs(wave(f,4)),u=flip(f,12,5);return{sq:.07*s,lean:3*u,a1y:-4*s,a2y:-4*s,a1x:2*u,a2x:2*u,eye:f>40&&f<80?"happy":"half"}},fx:(d,f)=>notes(
d,f,6,30,2)}),add("pebble","Small moments","Finds a small relative",{len:112,once:1,pose:f=>{const k=bump(f,8,20,84,98),p=bump(f,40,48,60,70);return{lean:8*k,by:3*k,face:.6,ly:1,lx:-1,
...mul(H1(8,47),p),w1:lerp2(-2.9,-2.6,p),a1y:5*p+2*Math.sin(f*.8)*p,z1:1,eye:f>70&&f<100?"happy":f>14?"open":"calm"}},fx:(d,f)=>{const s=f>58&&f<104&&f%16<8?1:0,x=-2;grow(d,Math.min(
ramp(f,0,6),1-ramp(f,104,111)),x,55,l=>{part(l,m=>rect(m,x-4,49+s,9,7-s),clayOf(LOOK),{tidy:!1}),f>26&&(rect(l,x-2,51+s,1,f%40<3?1:2,INK),rect(l,x+2,51+s,1,f%40<3?1:2,INK))}),f>70&&
hearts(d,f,-2,44,2,72)}}),add("load","Loading a model","Gets baked",{pose:f=>{const k=.5+.5*Math.sin(TAU*f/48-1.57);return{gloom:.5*k,tint:"#ff8a3d",sq:-.03*k+.02*wave(f,6),dx:.5*wave(
f,12)*k,eye:k>.55?"shut":"half",by:2}},intro:{len:12,pose:f=>({ly:1,eye:f>6?"wide":"open",by:2*go(f,0,12)}),bg:(d,f)=>{for(let i=0;i<6;i++)f>i&&flame(d,f+i*5,14+i*9,57,10*ramp(f,i,
i+6),4.6*ramp(f,i-2,i+5))}},bg:(d,f)=>{for(let i=0;i<6;i++)flame(d,f+i*5,14+i*9,57,10+4*Math.sin(f/5+i*2),4.6)},fx:(d,f)=>{for(let i=0;i<5;i++)flame(d,f+i*7+3,18+i*9,57,6,3.4);steam(
d,f,36,18,3,13)}});const sheetAt=(d,x,y,sway2)=>planted(1,x,y+3,(x2,y2)=>{const side=j=>Math.round(sway2*(j/7-.5));part(d,l=>{for(let j=0;j<7;j++)rect(l,x2-4+side(j),y2-6+j,7,1)},[
"#d9cfae",PAPER,WHITE],{tidy:!1});for(const j of[2,4])rect(d,x2-2+side(j),y2-6+j,j>3?3:4,1,"#8f8bb8")});add("press","Loading a model","Presses papers into a brick",{len:48,pose:f=>{
const u=bump(f,0,12,18,22),s=bump(f,21,23,27,34);return{dy:-13*u,sq:.22*s,...mul(UP,u),eye:f>20&&f<30?"shut":"mad",ly:1,...u>.2?feet(0,1.5):{}}},bg:(d,f)=>{if(f<23)for(let i=0;i<4;i++){
const k=ramp(f,i*1.5,10+i*1.5),low=f>20?(f-20)*1.5:0;if(k>0){const l=layer();sheetAt(l,lerp2(-16-i*4,27+i*6,k),lerp2(64,52-i,k)+low-26*arc(k),2.6*Math.sin(k*9+i)*arc(k)),under(l,57.4),
l.forEach((c,i2)=>{c&&(d[i2]=c)})}}},fx:(d,f)=>{if(dust(d,f-22,36,22),f>26){const t=ramp(f,26,47);rise(d,1-ramp(f,41,47),8,d2=>part(d2,l=>rect(l,Math.round(lerp2(48,94,t)),51-5*Math.
abs(Math.sin(t*7))*(1-t),9,5),BRK,{tidy:!1}))}}}),add("think","Thinking","Taps his forehead",{pose:f=>{const s=f%12<3?1:0;return{...breathe(f),...H1(28,14+s),w1:-Math.PI,z1:1,face:0,
ly:-1,lx:-1,eye:f>30&&f<33?"shut":"open"}},fx:(d,f)=>dots(d,f)}),add("ponder","Thinking","Turns it over in his mind",{len:96,pose:f=>{const q=Math.floor(f/24),t=go(f%24,6,18),r=-(q+
t)*Math.PI/2,e=Math.abs(Math.sin(2*r));return{rot:r,dy:Math.abs(Math.sin(r))>.01||Math.cos(r)<0?settle(r)-0*e:0,tuck:1.6,by:0,...q===0&&t===0?{}:{},dx:0,a1x:4,a2x:-4,z1:0,z2:0,eye:"\
half",ly:-1}},fx:(d,f)=>dots(d,f,-14,0)}),ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0);const flap=k=>{const a=Math.PI*ease(k);return[Math.cos(a)*12,53-Math.sin(a)*9]},PAGE={lean:5,face:.6,
lx:-1,ly:1,z1:1,w1:-2.7,...H1(12,46)};add("read","Using tools","Reads the last page first",{len:96,item:"tome",at:[6,55],high:7,bg:(d,f)=>book(d,0,56,1,f<8?20:f<24?f*3%24<12?f*3%24*
.75:20:f<66?20:f<84?9-f*3%12*.75:20),pose:f=>{const r=f>7&&f<24||f>65&&f<84;return{...{...PAGE,...H1(lerp2(12,2,r?.5+.5*Math.sin(f*1.05):0),r?44:46)},lx:r?f%4<2?-1:0:f>24&&f<66?wave(
f,2)>0?-1:0:-1,eye:r?"half":f>46&&f<60?"wide":f>59&&f<66?"shut":"open",sq:.05*bump(f,46,47,49,54)}},intro:{len:18,bg:(d,f)=>book(d,0,56,keys(f,[5,0],[14,1]),20),pose:f=>{const at0=k=>{
const[x,y]=flap(k);return{...PAGE,...H1(x+2,Math.min(47,y-3)),w1:lerp2(-2.7,-1.8,k)}};return f<5?glide(f,[0,{w1:-2.9,z1:1}],[5,at0(0)]):f<14?at0(keys(f,[5,0],[14,1])):glide(f,[14,at0(
1)],[18,{...PAGE,eye:"half"}])}}}),ITEMS.laptop=(d,x,y)=>laptop(d,x-8,y,0,0);const lidEnd=k=>{const a=104*k*DEG;return[-7+12*Math.cos(a),53-12*Math.sin(a)]},onLid=k=>{const[x,y]=lidEnd(
k);return{...H1(x+3,Math.min(49,y-1)),w1:lerp2(-2.4,-1.6,k),z1:1,lean:5,ly:1,lx:-1,face:.6}},LAID={item:"laptop",at:[-1,55],high:5,intro:{len:24,bg:(d,f)=>laptop(d,-9,55,keys(f,[6,
0],[16,1]),f,f>19),pose:f=>f<6?glide(f,[0,{w1:-2.9,z1:1}],[6,onLid(0)]):f<17?onLid(keys(f,[6,0],[16,1])):glide(f,[16,onLid(1)],[24,{...typing(3,8),eye:"calm"}])},outro:{len:24,bg:(d,f)=>laptop(
d,-9,55,1-ramp(f,9,14)**2,f,f<8),pose:f=>({...glide(f,[0,typing(3,8)],[8,{...H1(0,34),w1:-2.2,z1:1,lean:3,face:.6,lx:-1,ly:1}],[14,{...H1(3,46),w1:DOWN,z1:1,lean:6,face:.6,lx:-1,ly:1}],
[24,{}]),eye:f>12&&f<17?"shut":"calm"}),fx:(d,f)=>dust(d,f-14,-1,8)}},CHOP={...H1(6.6,19),w1:-.5,z1:0,lean:-5,face:.5,lx:-1,ly:1},HIT={...H1(6,47),w1:-2.2,z1:1,lean:8,face:.6,lx:-1,
ly:1};add("work","Writing the answer","Types, and chops Enter",{len:96,...LAID,bg:(d,f)=>laptop(d,-9,55-3*arc(ramp(f,76,82)),1,f,1),pose:f=>{if(f<48)return typing(f,8,{eye:"calm"});
const T={...typing(3,8),eye:"calm"};return{...glide(f,[48,T],[58,{...CHOP,eye:"half"}],[62,{...CHOP,a1y:CHOP.a1y-2,eye:"shut"}],[72,{...CHOP,a1y:CHOP.a1y-3,eye:"shut"}],[75,HIT],[84,
{...HIT,eye:"half"}],[96,T]),eye:f>60&&f<73?"shut":f>72&&f<80?"mad":f<92&&f>79?"half":"calm",sq:.07*bump(f,74,76,77,83)}},fx:(d,f)=>{bang(d,f-75,2,49,9),dust(d,f-76,-1,10)}}),add("\
rush","Writing the answer","Types with all six",{...LAID,bg:(d,f)=>laptop(d,-9,55,1,f,1),pose:f=>typing(f,4,{eye:"mad",dx:.6*wave(f,12),f1x:-7,f1y:-2*tap(f+1,4),f3y:-1.5*tap(f,6)}),
fx:(d,f)=>{for(let i=0;i<4;i++){const k=(f+i*3)%12;if(k<10){const x=1+i*4+(i%2?1:-1)*k*.8,y=51-14*arc(k/13);part(d,l=>rect(l,x,y,2,2),GREY,{tidy:!1})}}}});const SANDY=["#b98f55","#\
e3bd80","#f6dcaa"],TAB=(d,f,n,k=1,wiped=-99)=>{const w=lerp2(5,10,k),h=lerp2(8.9,14,k),r=1-k;part(d,l=>blob(l,[[-4-w+1+r,55.9-h],[-4+w-1-r,55.9-h],[-4+w,55.9-h*.7],[-4+w+k,55.9],[-4-
w-k,55.9],[-4-w,55.9-h*.7]]),SANDY);for(let i=0;i<n;i++){const x=-11+i%4*4,y=44+Math.floor(i/4)*3;x<wiped||(rect(d,x,y,2,1,"#8a6428"),rect(d,x+i%2,y+1,1,1,"#8a6428"))}};ITEMS.clay=
(d,x,y)=>{part(d,l=>blob(l,[[x-3,y-8],[x+3,y-8],[x+5,y-5.33],[x+5,y+.9],[x-5,y+.9],[x-5,y-5.33]]),SANDY)};const SIGN=i=>[-9+i%4*4,44+Math.floor(i/4)*3],SLAP=[6,14,22],slapped=f=>SLAP.
reduce((a,s)=>a+ramp(f,s,s+2)/3,0),SCRIBE={...H1(5,36),w1:-2.3,z1:1,lean:6,ly:1,lx:-1,face:.6},slaps=f=>{const s=SLAP.find(s2=>f<s2+6)??22,u=go(f,s-5,s-1)*(1-ramp(f,s-1,s+1));return{
...SCRIBE,...H1(3-3*u,lerp2(40+2*slapped(f)*-3,22,u)),w1:lerp2(-3,-2,u),sq:.05*bump(f,s,s+1,s+2,s+5),eye:u>.5?"mad":"calm"}};add("scribe","Writing the answer","Presses it into clay",
{len:96,item:"clay",at:[-4,55],high:9,bg:(d,f)=>TAB(d,f,clamp(Math.floor((f-5)/4.4),0,16),1,f>81?lerp2(-13,6,ramp(f,82,93)):-99),pose:f=>{if(f>75)return{...glide(f,[75,{...SCRIBE,...H1(
9,49)}],[81,{...SCRIBE,...H1(-10,47),w1:-2.6}],[93,{...SCRIBE,...H1(8,47),w1:-2.6}],[96,SCRIBE]),a1y:glide(f,[75,H1(9,49)],[81,H1(-10,45)],[93,H1(8,45)],[96,H1(5,36)]).a1y+4*(f>81&&
f<93?Math.sin(f*1.6):0),eye:"half"};const q=clamp((f-5)/4.4,0,15),i=Math.floor(q),g=q-i,m=go(g,.45,1),[x0,y0]=SIGN(i),[x1,y1]=SIGN(Math.min(15,i+1)),x=lerp2(x0,x1,m),y=lerp2(y0,y1,
m),e=1-go(f,0,5);return{...SCRIBE,...H1(lerp2(x+6,5,e),lerp2(y-3-3*arc(m),36,e)),eye:"calm"}},intro:{len:32,bg:(d,f)=>TAB(d,f,0,slapped(f)),pose:f=>f<28?{...slaps(f),...f<5?mul({lean:6,
face:.6},go(f,0,5)):{}}:glide(f,[28,slaps(28)],[32,SCRIBE]),fx:(d,f)=>{for(const s of SLAP)bang(d,f-s-1,-4,46,11),dust(d,f-s-1,-4,9)}},outro:{len:26,bg:(d,f)=>TAB(d,f,0,1-ramp(f,7,
9)/2-ramp(f,15,17)/2),pose:f=>({...glide(f,[0,SCRIBE],[6,{...SCRIBE,...H1(12,40),lean:0}],[9,{...SCRIBE,...H1(5,47),w1:-1.6,lean:7}],[13,{...SCRIBE,...H1(13,42),lean:0}],[17,{...SCRIBE,
...H1(4,48),w1:-1.6,lean:7}],[26,{}]),eye:f>6&&f<18?"mad":"calm"}),fx:(d,f)=>{dust(d,f-9,-4,9),dust(d,f-17,-4,8)}}});const mallet=(d,x,y,a)=>inFrame(x,y,a,0,0,()=>{part(d,l=>rect(l,
-1,-11,3,13),WOOD,{tidy:!1}),part(d,l=>{rect(l,-5,-15,11,6)},GREY,{tidy:!1}),rect(d,5,-14,2,1,INK)}),plank=(d,x,y,h)=>{part(d,l=>rect(l,x-8,y-2,16,3),WOOD,{tidy:!1}),part(d,l=>{rect(
l,x-1,y-2-h,2,h),rect(l,x-3,y-3-h,6,2)},GREY,{tidy:!1})};ITEMS.plank=(d,x,y)=>plank(d,x,y,9);const AIM={a1x:2,a1y:-1,w1:-1.9,z1:1,lean:6,ly:1,lx:-1},nailAt=f=>f<50?9-2*[8,24,40].filter(
s=>f>s).length:lerp2(3,9,go(f,62,74)),headed=(d,P,more=0)=>{const[x,y]=palm(P,0);mallet(d,x,y,P.w1+.15+more)};add("hammer","Using tools","Hits it in, and pulls it out again",{len:88,
item:"plank",at:[-6,55],high:13,bg:(d,f)=>plank(d,-6,55,nailAt(f)),pose:f=>{if(f<48){const g=f%16,k=g<8?go(g,0,7):1-ramp(g,8,10);return{a1x:lerp2(2,0,k),a1y:lerp2(-1,-20,k),w1:lerp2(
-1.9,.2,k),z1:1,lean:lerp2(6,-4,k),ly:1,lx:-1,sq:.05*bump(g,9,10,11,14),eye:"mad"}}const p=go(f,62,74);return{...glide(f,[48,AIM],[54,{...AIM,lean:2,a1y:-6}],[60,{...AIM,a1x:3,a1y:3}],
[74,{...AIM,a1x:5,a1y:-5,lean:-6}],[80,{...AIM,a1x:4,a1y:-5,lean:-2}],[88,AIM]),dx:p>0&&p<1?.9*wave(f,14):0,eye:f<60?"half":f<75?"mad":"happy"}},held:(d,f,P)=>headed(d,P),fx:(d,f)=>{
f<48&&bang(d,f%16-10,-6,42+Math.floor(f/16)*2,8),snaps(d,f-74,-6,42)},intro:{len:18,bg:d=>plank(d,-6,55,9),pose:f=>takes(f,1,AIM),inside:(d,f,P)=>{if(taken(f,1)===1){const[x,y]=got(
P,f-1);mallet(d,x,y+14,0)}},held:(d,f,P)=>{taken(f,1)===2&&headed(d,P,lerp2(DOWN*-1-.15,0,go(f,8,16)))}}});const borer=(d,x,f)=>{part(d,l=>{rect(l,x-4,39,12,6),rect(l,x+3,44,5,7)},
["#c98a1b","#ffc62e","#ffe58a"],{tidy:!1}),part(d,l=>rect(l,x-8,40,4,4),GREY,{tidy:!1});for(let i=0;i<6;i++)rect(d,x-14+i,41+(i+f)%3,1,1,i%2?"#c3c6d4":"#5a5b67")},block=(d,k=1)=>rises(
d,k,-16.5,l=>part(l,q=>rect(q,-20,26,7,30),["#5a5f78","#8a90a8","#c3cae0"],{tidy:!1})),BORE={...H1(7,46),w1:-1.7,z1:1,lean:6,ly:1,lx:-1};add("drill","Using tools","Drills into it",
{pose:f=>({...BORE,dx:.8*wave(f,16),a2x:-30,a2y:4,z2:1,w2:-1.2,eye:f%48<34?"mad":"open"}),held:(d,f,P)=>borer(d,P.dx+1,f),bg:d=>block(d),fx:(d,f)=>{for(let i=0;i<5;i++){const k=(f+
i*3)%12;raw(d,-12+k*1.1,42+(i-2)*k*.3+k*k*.06,i%2?"#ffd45e":WHITE)}},intro:{len:26,bg:(d,f)=>block(d,go(f,0,14)),pose:f=>({...takes(f,2,BORE),...mul({a2x:-30,a2y:4},go(f,18,26)),z2:1,
w2:lerp2(2.9,-1.2,go(f,18,26))}),inside:(d,f,P)=>{if(taken(f,2)===1){const[x,y]=got(P,f-2);inFrame(x-7,y-43,0,0,0,()=>borer(d,1,0))}},held:(d,f,P)=>{if(taken(f,2)===2){const[x,y]=palm(
P,0);inFrame(x-3,y-46,0,0,0,()=>borer(d,1,0))}}}});const LIDS=(d,P)=>{for(const i of[0,1]){const[x,y]=palm(P,i),m=i?-1:1;part(d,l=>ell(l,x+3*m,y-1,2.6,8),GOLD,{tidy:!1}),rect(d,x+(i?
-1:0),y-2,2,3,GOLD[0])}},lidsOut=f=>f<4||f>55?0:f<9||f>50?1:2;add("clang","Needs you","Bangs two lids",{len:60,pose:f=>{const k=Math.max(...[20,29,38].map(s=>bump(f,s-5,s,s+1,s+5))),
a=go(f,0,6)*(1-go(f,53,59)),u=ramp(f,7,15)*(1-ramp(f,44,52)),X=lerp2(29,7+20*k,go(u,.4,1)),Y=lerp2(42,9,u);return{free:1,drawer:bump(f,2,6,12,16)+bump(f,43,47,54,58),a1x:(X-HANDS[0][0])*
a,a1y:(Y-HANDS[0][1])*a,a2x:(72-X-HANDS[1][0])*a,a2y:(Y-HANDS[1][1])*a,w1:lerp2(lerp2(-2.9,DOWN,a),.5,u),w2:lerp2(lerp2(2.9,-DOWN,a),-.5,u),z1:1,z2:1,sq:.05*k,eye:k>.6?"shut":"open",
face:0}},inside:(d,f,P)=>{lidsOut(f)===1&&LIDS(d,P)},held:(d,f,P)=>{lidsOut(f)===2&&LIDS(d,P)},fx:(d,f)=>{for(const s of[20,29,38])bang(d,f-s,36,4,12);f>20&&f<54&&says(d,24,-21,"HE\
Y",Math.min(ramp(f,20,25),1-ramp(f,46,53)))}}),add("stomp","Needs you","Stamps all four feet",{len:48,pose:f=>{const u=i=>5*Math.max(0,Math.sin(TAU*(f/12+i/4)));return{f1y:-u(0),f2y:-u(
1),f3y:-u(2),f4y:-u(3),sq:.03*wave(f,8),a1y:-3+3*wave(f,4),a2y:-3-3*wave(f,4),a1x:-2,a2x:2,eye:f%48>30?"open":"mad",face:0}},fx:(d,f)=>{dust(d,f%6,36,12)}}),add("dance","Done","Dan\
ces sideways",{len:48,pose:f=>{const s=wave(f,4),g=Math.floor(f/24)%2?-1:1,t=f%24;return{dx:g*lerp2(-7,7,t/24),dy:-2*Math.abs(s),...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,
-3*Math.max(0,Math.sin(TAU*(f/6+p)))])),...H1(7,24+3*s),...H2(65,24-3*s),w1:-.2+.4*s,w2:.2+.4*s,lean:4*s,eye:"happy",face:.3*-g}},fx:(d,f)=>notes(d,f,4,26,3)}),add("proud","Done","\
Is a monument",{len:80,pose:f=>{const k=bump(f,6,14,62,74);return{dy:-9*k,...mul(UP2,k),w2:lerp2(2.9,.1,k),...mul(H1(15,42),k),w1:lerp2(-2.9,1.1,k),z1:k>.3?1:0,z2:0,sq:-.03*k,eye:k>
.5?"happy":"calm",face:.4,noshadow:k>.3}},bg:(d,f)=>{const k=bump(f,6,14,62,74),h=Math.round(9*k);h>1&&ground(d,l=>{part(l,m=>{rect(m,12,57-h,49,12)},["#8a8c9c","#c3c6d4","#eceef6"],
{tidy:!1}),rect(l,30,60-h,13,3,"#c98a1b")},56)},fx:(d,f)=>{twinkle(d,f,[[6,10,0],[66,2,16],[70,30,32]])}}),add("tantrum","Something failed","Is steaming",{len:48,pose:f=>({sq:.05*wave(
f,6),dy:-2*Math.abs(wave(f,6)),gloom:.4+.1*wave(f,4),tint:"#e8303a",...mul(UP,.8),a1x:UP.a1x+3*wave(f,8),a2x:UP.a2x-3*wave(f,8),eye:"mad",face:0}),fx:(d,f)=>{for(const x of[22,50])
smoke(d,f+x,x,18,-1e9,1e9,["#eceef6","#8a8c9c"])}}),add("crack","Something failed","Gets a crack, glues it",{len:112,once:1,pose:f=>{const p=f>38&&f<82,k=bump(f,34,44,78,90);return{
...mul(H1(28,40),k),a1y:(p?4+3*Math.sin((f-38)/5):3)*k,w1:lerp2(-2.9,1.1,k),z1:1,face:-.2,eye:f>7&&f<26?"wide":f>84&&f<104?"happy":k>.4?"half":"calm",sq:.05*bump(f,6,7,9,13),lx:0,dx:f>
6&&f<12?wave(f,12):0}},onHead:(l,X,f,P,o)=>{const n=clamp((f-6)/8)*(f>100?1-ramp(f,100,110):1),c=clayOf(o),pts=[[36,21],[34,25],[38,28],[35,32],[39,36],[37,40]],g=ramp(f,46,78),m=Math.
round(n*5);for(let i=0;i<m;i++){const a=B(P,...pts[i]),b=B(P,...pts[i+1]),fixed=i<g*5;line(l,...a,...b,fixed?"#ffd45e":mix(c[0],INK,.5),fixed?2:1)}},fx:(d,f)=>{crumbs(d,f-7,36,24,clayOf(
LOOK),5,8),f>84&&twinkle(d,f-84,[[42,24,0],[30,36,6]])}}),add("sulk","Something failed","Is a brick now",{len:96,pose:f=>({by:6,a1x:6,a1y:2,a2x:-6,a2y:2,z1:0,z2:0,noarms:0,sq:.02*wave(
f/2,1),eye:f>44&&f<70?"open":"sad",lx:f>48&&f<66?flip(f,9,3):0,ly:f>44&&f<70?0:1}),fx:(d,f)=>{const k=f%96;if(k>4){const x=98-(k-4)*1.42;inFrame(x,52-3*Math.abs(Math.sin(k/3)),k*.3,
0,0,()=>{for(let i=0;i<7;i++){const a=i*TAU/7;line(d,0,0,Math.cos(a)*4,Math.sin(a)*4,"#b98154")}})}}}),add("sleep","Asleep","Sleeps like a stone",{len:96,pose:f=>({by:6,sq:.1+.03*Math.
sin(TAU*f/48),a1x:5,a1y:5,a2x:-5,a2y:5,z1:0,z2:0,eye:"shut"}),fx:(d,f)=>zz(d,f%48,12,26)}),add("snore","Asleep","Snores himself round",{len:96,pose:f=>{const b=.5-.5*Math.cos(TAU*f/
48);return{by:6-2*b,fat:.1*b,sq:.12-.1*b,a1x:4,a1y:5,a2x:-4,a2y:5,eye:"shut",dy:0}},fx:(d,f)=>{const b=.5-.5*Math.cos(TAU*f/48),t=f%48;if(t<26){const r=1+3.6*t/26;part(d,l=>ell(l,32-
r*.3,43+r*.1,r,r),["#6fb4e6","#a9e0ff",WHITE],{tidy:!1})}else t<30&&bang(d,t-26,31,43,6);zz(d,t,6,24)}}),add("pinch","You keep clicking","Pinches you",{len:48,once:1,pose:f=>{const a=bump(
f,0,7,9,12),k=bump(f,11,13,22,32);return{lean:-4*a+8*k,...mul(H1(-4,22),k),a1x:-15.6*k+4*a,a1y:-19.6*k-6*a,w1:lerp2(-2.9,-.8,Math.max(a,k)),z1:1,eye:f<28?"mad":f<44?"happy":"calm"}},
fx:(d,f,P)=>{const[x,y]=palm(P,0);snaps(d,f-13,x-3,y-3),bang(d,f-14,x-3,y-3,7)}}),add("block","With the others","Stands in the way",{len:48,pose:f=>({...breathe(f),face:0,a1x:H1(-3,
34).a1x,a1y:H1(-3,34).a1y+wave(f,2),a2x:H2(75,34).a2x,a2y:H2(75,34).a2y-wave(f,2),w1:-1.2,w2:1.2,eye:f%48===30||f%48===31?"shut":"calm"})}),add("snip","With the others","Snips some\
thing",{len:56,once:1,pose:f=>{const a=bump(f,0,8,10,14),k=bump(f,12,16,30,42);return{lean:-4*a+7*k,...mul(H1(-8,47),k),w1:lerp2(-2.9,-1.7,Math.max(a,k)),z1:1,eye:f>34&&f<50?"happy":
"calm",ly:f<34?1:0,lx:f<34?-1:0}},fx:(d,f,P)=>{const[x,y]=palm(P,0);snaps(d,f-17,x,y)}}),add("poked","You click","Has your fingerprint now",{len:64,once:1,pose:f=>({sq:.1*bump(f,0,
3,5,10)-.06*bump(f,48,50,52,58),lean:-3*bump(f,0,3,8,16),face:0,ly:f>12&&f<46?-1:0,eye:f<6?"shut":f<46?"open":f<60?"happy":"calm"}),onHead:(l,X,f,P,o)=>{const k=go(f,1,4)*(1-go(f,46,
50)),c=clayOf(o);if(k>.1){const[x,y]=B(P,36,28);if(part(l,m=>ell(m,x,y,4.6*k,4.6*k),[c[0],c[0],mix(c[0],INK,.2)],{ink:null,tidy:!1}),k>.8)for(const r of[1.4,3.2])for(let i=0;i<12;i++)
raw(l,x+P.dx+Math.cos(i/2)*r,y+P.dy+Math.sin(i/2)*r,mix(c[0],INK,.28))}}}),add("roll","Getting around","Tumbles like a dice",{len:64,speed:2.1,pose:f=>{const q=Math.floor(f/16),t=f%
16/16,r=-(q+t*t*(3-2*t))*Math.PI/2;return{rot:r,dy:settle(r),dx:0,tuck:1.6,a1x:4,a2x:-4,a1y:-4,a2y:-4,z1:0,z2:0,eye:f%64>16&&f%64<48?"shut":"happy"}},fx:(d,f)=>dust(d,f%16,36,16)});
const BALL=["#ff5d73","#ffd84d","#5bb8ff"],balloons=(d,f,x,y,k=1,w=0)=>{for(let i=0;i<3;i++){const u=x+(i-1)*11*k+2*Math.sin(f/8+i)+w,v=y-22*k-(i===1?6:0)+Math.sin(f/6+i*2);line(d,
x,y,u,v+5,"#cdd2e8"),grow(d,clamp(k),u,v+6,l=>part(l,m=>{ell(m,u,v,5.4,6.4),rect(m,u-1,v+6,2,1)},[mix(BALL[i],INK,.25),BALL[i],mix(BALL[i],WHITE,.6)]))}},AIR=f=>({dy:-13-Math.round(
2*wave(f,1)),lean:3*wave(f,1),...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,1+1.4*Math.sin(TAU*(f/16+p))])),a1y:-4+2*wave(f,2),a2y:-4-2*wave(f,2),a1x:-3,a2x:3,noshadow:1});add(
"fly","Getting around","Hangs from three balloons",{len:48,speed:1.6,pose:f=>({...AIR(f),eye:f%48>30?"open":"calm",ly:f%48>30?1:0}),fx:(d,f,P,o)=>{const[x,y]=crown(P);balloons(d,f,
x,y-Math.min(16,onHat(o)),1,3)}}),add("takeoff","Together","Lets the balloons do it",{len:28,once:1,keep:1,pose:f=>{const k=go(f,10,27);return{...mul(AIR(f+20),k),noshadow:k>.4,sq:.12*
bump(f,4,8,10,15),eye:"open",ly:f<16?-1:1}},fx:(d,f,P,o)=>{const[x,y]=crown(P);f>1&&balloons(d,f+20,x,y-onHat(o),go(f,1,13),3*ramp(f,14,26))}}),add("touchdown","Together","Lands an\
d lets go",{len:32,once:1,keep:1,pose:f=>{const k=1-go(f,0,11);return{...mul(AIR(f),k),noshadow:k>.4,sq:.16*bump(f,9,12,14,22),eye:f>14?"calm":"open",ly:f>12&&f<26?-1:0}},fx:(d,f,P,o)=>{
const[x,y]=crown(P),t=Math.max(0,f-12);balloons(d,f,x+t*.4,y-onHat(o)-t*t*.28,1,3),dust(d,f-11,36,18)}});const FOODW=big({bread:11,cheese:16,waffle:14,cake:14,lump:13}),chewed=(d,item,cx,cy,n)=>{
const t=layer(),y1=cy+TALL[item]/2,h=TALL[item]*.8,w=FOODW[item]*.8,x0=cx,y0=y1;n*=.8,still(()=>whole(cx,y1,()=>{if(ITEMS[item](t,cx,y1),n>0){const edge2=x0+w/2+1-n,s=t.slice(),out=(x,y)=>x>
edge2-1.6*Math.abs(Math.sin((y-y0)*.75));for(let y=y0-h-4;y<y0+3;y++)for(let x=x0-w;x<x0+w;x++)cell(t,x,y)&&(out(x,y)?raw(s,x,y,null):out(x+1,y)&&raw(s,x,y,INK));s.forEach((c,i)=>{
c&&(d[i]=c)})}else t.forEach((c,i)=>{c&&(d[i]=c)})}))},BITES=[30,46,62],meal=(id,name,item,after)=>{const h=TALL[item],w=FOODW[item],full=w+3,eaten=f=>f>63?full:f>47?Math.round(w*.66):
f>31?Math.round(w*.33):0,MX=36-.5,MY=45,hold=f=>{const k=go(f,8,25),n=BITES.reduce((a,s,i)=>a+w*.33*go(f,s+6,s+14)*(i<2?1:0),0),jab=BITES.reduce((a,s)=>a+bump(f,s-4,s,s+1,s+6),0),W1=lerp2(
DOWN,RIGHT,k),r=lerp2(h/2,w/2,k)-1.5,near=MX-w/2-1+n;return{w:W1,r,cx:lerp2(6,near-1.5+3.5*jab,k)-6*arc(k),cy:lerp2(55-h/2,MY+1.5,k)}};add(id,"Eating",name,{len:104,once:1,item,back:"\
gone",up:[24,999],at:[6,55],pose:f=>{const g=go(f,0,7),q=hold(f),H3=holding(q.cx,q.cy,q.w,q.r),b=go(f,66,78),open=BITES.reduce((a,s)=>a+bump(f,s-6,s-1,s,s+2),0),chew=f>31&&f<92&&!BITES.
some(s=>f>s-7&&f<s+2)?.5+.5*Math.sin(f*1.25):0,away2=go(f,90,98);return{a1x:H3.a1x*g*(1-b),a1y:H3.a1y*g*(1-b),w1:lerp2(lerp2(-2.9,H3.w1,g),-2.9,b),z1:1,lean:4*g*(1-go(f,9,20)),face:.3*
(1-go(f,8,22))+.3*go(f,92,103),mouth:Math.max(.95*open,(.22+.34*chew)*go(f,20,24)*(1-away2)),sq:.035*chew*(1-away2)+.05*bump(f,90,92,94,99),fat:.03*go(f,32,36)*(1-go(f,88,96)),eye:after===
"odd"&&f>84?"wide":f>76?"happy":"open",ly:f<26?1:0,lx:f<16?-1:0,gloom:after==="blue"?.55*bump(f,70,82,92,103):0,tint:"#8fb0d6"}},held:(d,f,P)=>{if(f>63)return;const q=hold(f);let[x,
y]=heldAt(P,q.w,q.r);const k=go(f,2,7);x=lerp2(6,x,k),y=lerp2(55-h/2,y,k),chewed(d,item,x,y,eaten(f))},fx:(d,f)=>{const c={bread:["#b9783a","#e6b06a","#f8d9a2"],cheese:["#d99526","\
#ffc94d","#ffe9a0"],waffle:["#a8682c","#e6a94f","#ffd68a"],cake:["#ff8fb0","#ffd9e4","#ff5d7d"],lump:["#5c7fa8","#8fb0d6","#c3daf0"]}[item];for(const s of BITES)crumbs(d,f-s-1,MX,48,
c,5,9);if(after==="love"&&hearts(d,f,36,20,3,78),after==="odd"&&f>85){const t=ramp(f,86,101);if(t<1)for(const i of[0,1,2])rect(d,MX-1+(i-1)*14*t,46-5*arc(t)+9*t*t,2,2,"#d99526")}}})};
meal("eat","Eats a loaf of bread","bread"),meal("eat-cheese","Eats the cheese, not the holes","cheese","odd"),meal("eat-waffle","Has a waffle","waffle","love"),meal("eat-cake","Has\
 cake","cake","love"),meal("eat-lump","Eats blue clay","lump","blue");const glass=(d,x,y,a,full,c=["#5bb8ff","#a9e0ff"])=>inFrame(x,y,a,0,0,()=>{part(d,l=>poly(l,[[-4.5,-6],[4.5,-6],
[3.5,6],[-3.5,6]]),["#9fb8d8","#e4f0fb",WHITE],{tidy:!1});const h=Math.round(9*full);for(let j=0;j<h;j++)box(d,-3,4-j,6,1,j===h-1?c[1]:c[0])}),basin=(d,x,y,a,full)=>inFrame(x,y,a,0,
0,()=>{part(d,l=>poly(l,[[-7,-3],[8,-3],[5,3.9],[-4,3.9]]),["#4a6a8a","#7fa3c4","#c3dbf0"],{tidy:!1}),full>.1&&(box(d,-6,-3,13,full>.5?2:1,"#ff9d4d"),full>.5&&(box(d,-3,-3,2,1,"#ff\
d84d"),box(d,2,-2,2,1,"#8fdc95")))});Object.assign(ITEMS,{water:(d,x,y)=>glass(d,x,y-5,0,1),emptyglass:(d,x,y)=>glass(d,x,y-5,0,0),emptybowl:(d,x,y)=>basin(d,x,y-3,0,0)}),Object.assign(
TALL,big({water:12,emptyglass:12,emptybowl:7}));const SIPS=[30,43,56],sip=(id,name,item,back2,w,draw2,hot)=>{const h=TALL[item],left=f=>1-SIPS.reduce((a,s)=>a+ramp(f,s,s+8)/3,0),hold=f=>{
const k=go(f,8,24)*(1-go(f,72,88));return{t:bump(f,26,31,64,70),w:lerp2(DOWN,RIGHT,k),r:lerp2(h/2,w/2,k)-1.5,cx:lerp2(5,36-1.5-w/2+(hot?1:0),k)-7*arc(k),cy:lerp2(56-h/2,hot?47:48,k)}};
add(id,"Eating",name,{len:104,once:1,item,back:back2,up:[24,79],at:[5,55],pose:f=>{const g=go(f,0,7)*(1-go(f,90,99)),q=hold(f),H3=holding(q.cx,q.cy,q.w,q.r),gulp=SIPS.reduce((a,s)=>a+
bump(f,s+1,s+3,s+5,s+9),0);return{a1x:H3.a1x*g,a1y:H3.a1y*g,w1:lerp2(-2.9,H3.w1,g),z1:1,face:.3*(1-bump(f,8,20,78,92)),mouth:.5*bump(f,22,27,66,70),sq:.04*gulp,lean:2*bump(f,26,32,
62,70),eye:f>27&&f<68?"shut":f>70?"happy":"open",ly:f<24?1:0,lx:f<16?-1:0,gloom:hot?.45*bump(f,68,76,88,102):0,tint:"#ff8a3d"}},held:(d,f,P)=>{const q=hold(f);let[x,y]=heldAt(P,q.w,
q.r);const k=go(f,2,7)*(1-go(f,89,92));{const u=lerp2(5,x,k),v=lerp2(56-h/2,y,k);whole(u,v,()=>draw2(d,u,v,(hot?.3:.55)*q.t,left(f)))}hot&&f<22&&steam(d,f,x,y-5,2,5)},fx:(d,f)=>{hot?
f>74&&steam(d,f,36,18,3,11):f>72&&twinkle(d,f-72,[[14,16,0],[60,14,5]])}})};sip("drink","Has a glass of water","water","emptyglass",9,glass),sip("eat-soup","Drinks up his soup","so\
up","emptybowl",15,basin,1),add("tummy","Hungry","Sounds hollow",{len:64,pose:f=>{const k=bump(f,4,12,44,54),t=f>12&&f<42&&f%10<3?1:0;return{...mul(H1(24,44),k),a1x:(12.4+2*t)*k,w1:lerp2(
-2.9,1.3,k),z1:1,face:REST.face*(1-k),ly:k>.5?1:0,eye:f>44?"half":"open"}},fx:(d,f)=>{for(const s of[12,22,32]){const k=f-s;if(k>=0&&k<8)for(let a=-2;a<3;a++)raw(d,33+k*1.6+0-Math.
abs(a)*.6,44+a*1.6,"#ffe9a0")}}}),add("beg","Hungry","Puts his bowl on his head",{len:104,once:1,item:"bowl",at:[4,55],up:[12,83],pose:(f,o)=>({...hauling(f,7,o,5,76),face:REST.face*
(1-.9*bump(f,34,42,70,78)),sq:.06*bump(f,26,27,28,34),eye:f>34&&f<76?"sad":"calm"}),held:(d,f,P,o)=>{const[x,y]=hauled(f,7,o,5,76,P),t=go(f,12,22)*(1-go(f,81,91));inFrame(x,y-3,Math.
PI*t,0,0,()=>ITEMS.bowl(d,0,3-.6*t))}}),add("melt","Hungry","Gives up his shape",{len:112,once:1,pose:f=>{const k=go(f,4,26)*(1-go(f,92,104)),p=bump(f,54,58,74,78);return{sq:.5*k,by:6*
k,a1x:-6*k,a1y:9*k,a2x:6*k,a2y:9*k,w1:lerp2(-2.9,-1.6,k),w2:lerp2(2.9,1.6,k),eye:p>.5?"open":k>.3?"half":"calm",lx:p>.5?-1:0}}}),add("ball","Playing","Heads the ball",{len:112,once:1,
item:"ball",at:[5,55],up:[7,999],flies:1,pose:f=>{const n=f>22&&f<86?(f-22)%16:8,b=bump(n,0,1,2,7),k=go(f,2,8)*(1-go(f,10,18));return{...mul(H1(6,50),k),lean:5*k,sq:.1*b,dx:f>22&&f<
86?2*Math.sin(f/9):0,face:0,ly:f>12?-1:1,eye:f>50&&f<96?"happy":"open"}},fx:(d,f,P,o)=>{const[cx,cy]=crown(P),top=cy-onHat(o);let x,y;if(f<22){const t=ramp(f,6,22);x=lerp2(5,cx,t),
y=lerp2(55,top,t)-26*arc(t)}else if(f<86){const n=(f-22)%16/16;x=cx,y=top-17*arc(n)}else{const t=ramp(f,86,104);x=lerp2(cx,5,t),y=lerp2(top,55,t*t)-8*arc(t)}ITEMS.ball(d,x,y,f/6)}});
const WALL=[[-1,55],[8,55],[4,50],[-10,55],[-5,50],[0,45]],one=(d,x,y,r=0)=>inFrame(x,y-1.5,r,0,0,()=>part(d,l=>r?box(l,-4,-2,8,4):rect(l,-4,-2,8,4),BRK,{tidy:!1})),LAY=f=>{const n=clamp(
Math.floor((f-2)/32),0,2),g=f-2-n*32;return{n,g}},letter=(d,x,y,k,tune)=>{const w=Math.round(lerp2(4,7,k)),h=Math.round(lerp2(9,16,k));part(d,l=>rect(l,x-w,y-h,w*2+1,h+1),["#d9cfae",
PAPER,WHITE],{tidy:!1});const n=h-3>>1;for(let i=0;i<n;i++)rect(d,x-w+2,y-h+2+i*2,i===n-1?w-1:w*2-3,1,tune?"#cfc7e6":"#8f8bb8");if(tune)for(const[u,v]of[[-3,4],[0,8],[3,5],[-2,13],
[3,12]])Math.abs(u)<w-1&&v<h&&(rect(d,x+u,y-h+v-2,1,3,INK),rect(d,x+u-1,y-h+v,2,1,INK))};add("story","Bringing you things","Reads a book",{len:96,once:1,item:"tome",at:[6,55],high:7,
pose:f=>{const k=bump(f,2,14,80,92);return{lean:5*k,face:lerp2(REST.face,.6,k),lx:k>.4&&wave(f,2)>0?-1:0,ly:k>.4?1:0,eye:f>58&&f<82?"happy":k>.4?"open":"calm",...mul(H1(11,47-(f%24<
6?5*Math.sin(f%24/6*Math.PI):0)),k)}},fx:(d,f)=>{const k=go(f,4,16)*(1-go(f,80,92));book(d,0,56,k,f)}}),add("memo","Bringing you things","Takes a note out of the jar",{len:120,once:1,
item:"jar",at:[4,55],pose:f=>{const a=bump(f,0,10,100,112),k=bump(f,14,28,88,102);return{...mul(H1(11,40-6*k),a),w1:lerp2(-2.9,-2.1,a),lean:4*a,face:lerp2(REST.face,.6,a),lx:a>.4?k>
.6&&wave(f,3)>0?0:-1:0,ly:a>.4&&k<.6?1:0,eye:f>70&&f<104?"happy":a>.4?"open":"calm"}},fx:(d,f)=>{const k=bump(f,10,28,88,106);k>0&&letter(d,4,lerp2(54,43,k),bump(f,24,36,80,92)),ITEMS.
jar(d,4,55)}}),add("bricks","Playing","Builds a small wall",{len:136,once:1,item:"bricks",at:[4,55],pose:f=>{const{n,g}=LAY(f),[x,y]=WALL[3+n],t=go(f,100,110)*(1-go(f,122,132)),a=go(
g,0,5),b=go(g,6,13),c=go(g,12,19),z=go(g,21,30),way=[lerp2(lerp2(IN[0],-3,b),x,c),lerp2(lerp2(IN[1]-4,30,b),y-7,c)],w=lerp2(-2.9,DOWN,a);return f>98?{...mul(UP,t),eye:"happy",lx:-1}:
{a1x:(way[0]-HANDS[0][0])*a*(1-z),a1y:(way[1]-HANDS[0][1])*a*(1-z),w1:lerp2(w,-2.9,z),z1:1,drawer:bump(g,1,4,8,12),lean:4*bump(g,10,18,21,28),eye:"calm",ly:g>8?1:0,lx:-1}},inside:(d,f,P)=>{
const{n,g}=LAY(f);if(f<98&&g>=3&&g<8){const[x,y]=palm(P,0);one(d,x,y+3)}},fx:(d,f,P)=>{const{n,g}=LAY(f),t=f>112?f-112:0;if(WALL.forEach(([x,y],i)=>{i<3?one(d,x,y):(i-3<n||f>=98||g>=
20&&i-3===n)&&rise(d,1-ramp(t,(5-i)*2,(5-i)*2+9)**2,18,l=>one(l,x,y))}),f<98&&g>=8&&g<20){const[x,y]=palm(P,0);one(d,x,y+3)}f>96&&f<116&&twinkle(d,f-96,[[-12,34,0],[8,36,6]])}}),add(
"lift","Playing","Lifts weights",{len:116,once:1,item:"weight",at:[4,55],up:[12,95],pose:(f,o)=>{const r=f>34&&f<82?.5-.5*Math.cos(TAU*(f-34)/16):0,s=f>58&&f<82?Math.sin(f*2.6):0,w=go(
f,26,33)*(1-go(f,80,87)),p=hauling(f,5,o,5,88,1),top=20-onHat(o)-8,q=H2(44,top-9*r);return{...p,a1x:p.a1x-8*w,a1y:p.a1y-9*r,a2x:q.a2x*w+6*arc(w),a2y:q.a2y*Math.min(1,w*1.5),w2:lerp2(
2.9,Math.PI,w),z2:0,sq:.08*(1-r)*w,dx:s*.8,gloom:.35*ramp(f,48,80)*(1-go(f,88,104)),tint:"#e8303a",eye:f>60&&f<86?"shut":"mad"}},held:(d,f,P,o)=>{const on=f>27&&f<88,[x,y]=hauled(f,
5,o,5,88,P),r=f>34&&f<82?.5-.5*Math.cos(TAU*(f-34)/16):0;ITEMS.weight(d,Math.round(x),Math.round(y-(on?9*r:0)))},fx:(d,f)=>{if(f>60&&f<90)for(const i of[0,1]){const k=(f+i*8)%16;k<
12&&drop(d,14+i*44+(i?k:-k)*.6,22+k*.7)}}});const brush=(d,P)=>{const[x,y]=palm(P,0);inFrame(x,y,P.w1,0,0,()=>{part(d,l=>rect(l,-1,-7,2,10),WOOD,{tidy:!1}),part(d,l=>rect(l,-3,-11,
6,5),["#3568b8","#5b9bec","#a9d1ff"],{tidy:!1})})};add("paint","Playing","Wants to be blue",{len:136,once:1,item:"paint",at:[-2,55],pose:f=>{const p=ramp(f,26,74),use=f<24||f>76?{...H1(
3,35),w1:-3.3}:{...H1(lerp2(3,32,Math.sin(p*Math.PI*3)*.5+.5)*bump(f,24,32,68,76)+3*(1-bump(f,24,32,68,76)),lerp2(35,49-2*wave(f,6),bump(f,24,32,68,76))),w1:lerp2(-3.3,-5,bump(f,24,
32,68,76))};return{...fetched(f,2,100,use),gloom:.75*p*(1-go(f,112,132)),tint:"#4a8fe8",face:0,ly:f>14&&f<76?1:0,eye:f>80&&f<110?"happy":f>110&&f<128?"half":"calm",dx:f>112&&f<124?
wave(f,14):0}},inside:(d,f,P)=>{showing(f,2,100)===1&&brush(d,P)},held:(d,f,P)=>{showing(f,2,100)===2&&brush(d,P)},fx:(d,f)=>{if(ITEMS.paint(d,-2,55),f>112&&f<126)for(let i=0;i<10;i++){
const t=ramp(f,112,126);drop(d,36+(hash(i)-.5)*2*(24+22*t),34-20*hash(i+4)*arc(t)+20*t*t,i%3?"#5b9bec":"#a9d1ff")}}}),add("tea","Playing","Is a table",{len:120,once:1,item:"cup",at:[
4,55],up:[12,99],pose:(f,o)=>({...hauling(f,8,o,5,88),by:3*bump(f,30,38,78,86),face:0,eye:f>44&&f<80?f>58&&f<62?"shut":"half":"open",ly:f>14&&f<40?-1:0}),held:(d,f,P,o)=>{const[x,y]=hauled(
f,8,o,5,88,P);ITEMS.cup(d,x,y),f>28&&f<86&&steam(d,f,x,y-8,2,5)}}),add("yoyo","Playing","Is good with a yo-yo",{len:128,once:1,item:"yoyo",at:[4,55],up:[14,108],pose:f=>{const g=go(
f,0,6),k=go(f,6,16)*(1-go(f,110,122)),h=grip(4,55,8),y=26+3*Math.sin((f-16)/24*TAU);return{a1x:lerp2(h.a1x*g,H1(2,0).a1x,k),a1y:lerp2(h.a1y*g,H1(0,y).a1y,k),w1:lerp2(-Math.PI+.35,-1.7,
k),z1:1,lean:4,ly:Math.sin((f-16)/24*TAU)>0?1:0,lx:-1,eye:f>60&&f<90?"happy":"open"}},held:(d,f,P)=>{const[x,y]=palm(P,0),k=go(f,6,16)*(1-go(f,110,122)),n=(f-16)%24/24,loop=f>64&&f<
88,r=23*arc(clamp(n));let u=x,v=y+7+r;if(loop){const a=TAU*ramp(f,64,88);u=x-12*Math.sin(a)*Math.min(1,arc(ramp(f,64,88))*2),v=y+7+4*Math.cos(a)+14*Math.cos(a)*Math.min(1,arc(ramp(
f,64,88))*2)}k<1?(u=lerp2(4,x,k),v=lerp2(55,y+7,k)):!loop&&(f<16||f>110)&&(v=y+7),line(d,x,y,u,v-6,WHITE),ITEMS.yoyo(d,u,Math.min(55,v))}}),add("hug","Playing","Hugs the cactus",{len:112,
once:1,item:"cactus",at:[4,55],pose:f=>{const k=go(f,6,18)*(1-go(f,54,58)),b=bump(f,56,58,60,70),w=go(f,64,76)*(1-go(f,96,108));return{dx:-10*k+5*b,lean:8*k-4*b,...mul(H1(7,45),k),
w1:lerp2(-2.9,-4.68,k),z1:0,eye:k>.6&&f<48?"happy":f>47&&f<74?"wide":w>.5?"half":"calm",dy:-7*arc(ramp(f,55,64)),sq:.06*bump(f,63,65,66,72),ly:w>.4?1:0,lx:w>.4?-1:0}},onHead:(l,X,f,P)=>{
if(f>54&&f<104)for(const[x,y]of[[17,28],[18,34],[17,40],[22,44],[21,25]]){const[a,b]=B(P,x,y),k=f>86?ramp(f,86+(x+y)%9,92+(x+y)%9):0;k<1&&line(l,a-k*10,b+k*6,a-4-k*10,b-1+k*6,WHITE)}},
fx:(d,f)=>{ITEMS.cactus(d,4,55),bang(d,f-55,14,36,9),f>24&&f<48&&hearts(d,f,10,24,2,24)}}),add("potter","Playing","Puts the jar on, twice",{len:120,once:1,item:"jar",at:[4,55],up:[
12,99],pose:(f,o)=>{const w=wave(f,1.5)*bump(f,30,36,78,86),k=bump(f,32,38,76,84),p=hauling(f,12,o,5,88);return{...p,lean:5*w,dx:-3*w,...k>0?{a1x:p.a1x-4*k,a1y:p.a1y-8*k}:{},a2x:4*
k,a2y:-8*k,eye:f>28&&f<88?Math.abs(w)>.8?"wide":"open":"calm",ly:f>12&&f<90?-1:0,face:0}},held:(d,f,P,o)=>{const[x,y]=hauled(f,12,o,5,88,P);inFrame(x,y,.05*P.lean,0,0,()=>ITEMS.jar(
d,0,0))}});const BABIES=[["#b4553a","#d97757","#f2a283"],["#3568b8","#5b9bec","#a9d1ff"],["#c98a1b","#ffc94d","#ffe9a0"],["#2c7a4b","#46b06a","#8fdc95"],["#8a5fc0","#b496f5","#dccf\
ff"]],sink=(t,n)=>{const k=Math.round(n)*W;if(k>0)for(let i=t.length-1;i>=0;i--)t[i]=i<k?null:t[i-k]},climb=(d,x,half,fn,rate=1.25,floor=57.4)=>{const at2=clamp(x,UX(-OX)+half+1,UX(
W-OX)-half-2),down=Math.abs(x-at2)*rate;if(down<.5)return fn(d,x);const t=layer();fn(t,at2),sink(t,down),under(t,floor),t.forEach((c,i)=>{c&&(d[i]=c)})},baby=(d,x,y,f=0,o={})=>climb(
d,x,o.half||10,(l,a)=>tiny(l,a,y,f,o)),tiny=(d,x,y,f=0,o={})=>{const c=o.skin||(o.kind?BABIES[o.kind%5]:COLOURS[LOOK.colour]?.skin||BABIES[0]),eye2=!o.kind&&COLOURS[LOOK.colour]?.eye||
INK,h=o.walk?f%8<4?1:0:f%24<12?0:1,u=Math.round(o.up||0),q=o.flat||0,e=o.dir>0?2:0;x=Math.round(x),y=Math.round(y)-u,still(()=>{for(const i of[-4,2])part(d,l=>rect(l,x+i+(o.walk?i>
0==f%8<4?-1:1:0),y-2,2,3),c,{tidy:!1});const t=y-11+(o.walk,h)+q;part(d,l=>{rect(l,x-6,t,12,y-1-t),o.arms?(rect(l,x-9,t-1,2,4),rect(l,x+7,t-1,2,4)):(rect(l,x-8,t+5,2,3),rect(l,x+6,
t+5,2,3))},c,{tidy:!1}),rect(d,x-5,t,10,1,c[2]);for(const i of[-4+e,1+e])o.happy?(rect(d,x+i,t+3,2,1,eye2),put(d,x+i-1,t+4,eye2),put(d,x+i+2,t+4,eye2)):rect(d,x+i,t+(o.shut||f%60<3?
4:3),o.shut||f%60<3?2:1,o.shut||f%60<3?1:3,eye2);o.gear?.(d,x,t)})},TEAM=[[2,0],[-12,1]];add("call","Using subagents","Breaks two off",{len:72,once:1,keep:1,pose:f=>{const k=bump(f,
0,6,8,12)+bump(f,24,30,32,36);return{sq:.1*bump(f,8,10,12,18)+.1*bump(f,32,34,36,42),dx:2*k,lean:-5*k,eye:k>.4?"shut":"happy",lx:-1,ly:1}},fx:(d,f)=>TEAM.forEach(([x,k],i)=>{const s=[
32,9][i],t=ramp(f,s,s+15);f>=s&&grow(d,(f-s+1)/6,lerp2(16,x,t),55-14*arc(t),l=>baby(l,lerp2(16,x,t),55,f,{kind:k,walk:t<1,up:14*arc(t)})),crumbs(d,f-s,16,40,clayOf(LOOK),5,8)})}),add(
"crew","Using subagents","Walks with his team",{len:48,speed:WALK,keep:1,pose:f=>({...A.walk.pose(f),dx:-15,eye:"happy"}),fx:(d,f)=>[[58,0],[73,1]].forEach(([x,k],i)=>baby(d,x,55,f+
i*3,{kind:k,walk:1}))}),add("teach","Using subagents","Teaches them to stack",{len:96,keep:1,pose:f=>({...H1(9,30),w1:-.9,a1y:-11+2*wave(f,2),z1:1,ly:1,lx:-1,lean:3,eye:f>40&&f<74?
"happy":"calm"}),fx:(d,f)=>{const t=ramp(f,16,32),b=ramp(f,72,88),u=f<60?t:1-b;baby(d,2,55,f,{kind:0,dir:1,shut:u>.6&&f%30<6}),baby(d,lerp2(-12,2,u),55-11*(u>=1?1:ease(u))-6*arc(u),
f,{kind:1,dir:f<72?1:-1,walk:u>0&&u<1,arms:u>=1,happy:u>=1})}}),add("thanks","Using subagents","High fives for everybody",{len:72,once:1,keep:1,pose:f=>{const k=Math.max(bump(f,4,10,
12,20),bump(f,22,28,30,38));return{...mul(H1(6,38),k),w1:lerp2(-2.9,-1,k),z1:1,lean:7*k,eye:"happy",...f>44?{a1y:-14*bump(f,44,50,62,70)+3*Math.sin(f),a1x:-4*bump(f,44,50,62,70),w1:lerp2(
-2.9,-.4,bump(f,44,50,62,70))}:{}}},fx:(d,f)=>{TEAM.forEach(([x,k],i)=>{const t=ramp(f,46+i*2,71),j=arc(ramp(f,6+i*18,18+i*18));baby(d,lerp2(x+(i&&f>20&&f<44?8*bump(f,18,22,34,40):
0),-52,t),55,f,{kind:k,dir:t>0?-1:1,walk:t>0,up:8*j,arms:j>.1,happy:1})}),bang(d,f-12,2,38,7),bang(d,f-30,2,38,7)}});const EXTRA={baby,BABIES,BRK};add("heropose","Together","Lands \
like a hero",{len:88,once:1,pose:f=>{const up=f<9?ease(ramp(f,2,9)):1-ramp(f,9,14)**2,k=go(f,26,38)*(1-go(f,76,86)),h=bump(f,14,15,24,34),a=bump(f,40,48,62,72);return{dy:-26*up,sq:.12*
bump(f,0,2,3,6)+.24*h-.07*k,...mul({...H1(10,46),...H2(68,26)},h),...h<.02?mul({...H1(lerp2(15,9,a),lerp2(42,8,a)),...H2(57,42)},k):{},z1:1,z2:1,w1:k>.02?lerp2(-3,lerp2(1.1,.2,a),k):
void 0,w2:k>.02?lerp2(3,-1.1,k):void 0,face:.4,eye:h>.5?"half":k>.4||f<14?"mad":"calm",ly:h>.4?1:-1*k,shield:ramp(f,36,48)*(1-ramp(f,64,76)),noshadow:up>.3}},bg:(d,f)=>rays(d,bump(
f,15,21,68,76),36,36),fx:(d,f)=>{if(f>14&&twinkle(d,f,[[-4,24,0],[70,12,16],[77,36,34],[24,4,28]]),dust(d,f-14,36,22),bang(d,f-14,36,52,24),f>14&&f<34)for(const s of[-1,1])for(let i=0;i<
4;i++)rect(d,36+s*(16+i*4),56+i%2,3,1,INK);f>46&&f<60&&star(d,0,-6,f<50||f>56?2:4,"#fff0a0")}});const HITS=f=>f<0||f>121?[0,0,0]:f>117?[0,0,1]:f>111?[f%4<2,f%4>1,0]:[f%16<2,f%16>7&&
f%16<10,0],KIT=(d,f,k)=>{if(k<1)return rises(d,k,36,l=>KIT(l,f,1),57);const[hitL,hitR,c]=HITS(f);grow(d,k,80,56,l=>{rect(l,81,30,1,26,"#8d90a5"),line(l,81,50,77,56,"#8d90a5",1),line(
l,81,50,85,56,"#8d90a5",1),part(l,q=>poly(q,[[73,29+2*c],[81,26],[89,29-2*c],[81,31]]),GOLD,{tidy:!1})});for(const[x,hit,c2]of[[13,hitL,REDS],[59,hitR,["#1f5f9a","#3f8fd0","#8fd0f7"]]])
grow(d,k,x,56,l=>{const y=45+(hit?1:0);part(l,q=>rect(q,x-9,y,18,56-y),c2,{tidy:!1}),part(l,q=>ell(q,x,y,9.4,2.4),["#cfc8b8","#f4f1ea",WHITE],{tidy:!1}),rect(l,x-9,54,18,1,"#e8c458")})},
sticks=(d,f,P)=>{const[a,b,c]=HITS(f);for(const[i,x,y]of[[0,13,44],[1,c?79:58,c?27:44]]){const[u,v]=palm(P,i),hit=i?b||c:a,L=13,q=Math.atan2(y-v-(hit?0:9),x-u);line(d,u,v,u+Math.cos(
q)*L,v+Math.sin(q)*L,INK,2.6),line(d,u,v,u+Math.cos(q)*L,v+Math.sin(q)*L,"#e8c08a",1)}};add("drums","Small moments","Plays the drums",{len:128,keep:1,pose:f=>{const[l,r,c]=HITS(f),
up=f>121?.6:0;return{...H1(5,25+9*(l?1:f%16>11?.1:.5)-up),...H2(c?70:67,c?17:25+9*(r?1:f%16>3&&f%16<8?.1:.5)),z1:1,z2:1,w1:.8,w2:-.8,by:l||r?1.4:0,lean:2*flip(f,16,5),face:.3*flip(
f,32,6),eye:f>63&&f<96?"shut":"happy"}},held:sticks,fx:(d,f)=>{KIT(d,f,1),notes(d,f,0,20,2)}}),add("drums-wait","With the others","Waits at his drums",{len:96,keep:1,pose:f=>({...H1(
5,30+(f%16<4?1:0)),...H2(67,30),z1:1,z2:1,w1:.8,w2:-.8,face:.45*(f>20&&f<48?1:f>60&&f<86?-1:0),eye:f%48>44?"shut":"open"}),held:(d,f,P)=>sticks(d,-1,P),fx:d=>KIT(d,-1,1)}),Object.assign(
LETTERS,{"'":["#","#",".",".","."],Q:["###","#.#","#.#","###","..#"],",":[".",".",".","#","#"],"+":["...",".#.","###",".#.","..."],"/":["..#","..#",".#.","#..","#.."],"=":["...","#\
##","...","###","..."],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."]});const wide=t=>[...t].reduce((a,k)=>a+LETTERS[k][0].length+1,-1),rise=(d,k,h,fn)=>{if(k<=.01)return;
const t=layer();fn(t),sink(t,h*SC*(1-k)),under(t,57.4),t.forEach((c,i)=>{c&&(d[i]=c)})},cottage=(l,x,y,w,h,wall,roof,lit)=>{part(l,m=>rect(m,x,y-h,w,h),wall,{tidy:!1}),part(l,m=>poly(
m,[[x-2,y-h],[x+w+1,y-h],[x+w/2,y-h-w*.8]]),roof,{tidy:!1});for(let v=y-h+3;v<y-4;v+=6)for(let u=x+2;u<x+w-2;u+=5)rect(l,u,v,2,3,lit(u,v)?"#ffd84d":"#2a2438")},says=(d,x,y,t,k=1,tail=1)=>{
const w=wide(t)+8;bubble(d,x,y,w,11,(a,b,l)=>word(l,a+4,b+3,t),k,tail)},says2=(d,x,y,a,b,k=1,tail=1)=>{const w=Math.max(wide(a),wide(b))+8;bubble(d,x,y,w,18,(p,q,l)=>{word(l,p+(w-wide(
a)>>1),q+3,a),word(l,p+(w-wide(b)>>1),q+10,b)},k,tail)},note=(d,x,y,t,c=PAPER,k=1)=>whole(x,y+9,()=>{const w=wide(t)+5;x=Math.round(x),y=Math.round(y),grow(d,k,x+w/2,y+9,l=>{part(l,
m=>rect(m,x,y,w,9),[mix(c,INK,.25),c,WHITE],{tidy:!1}),word(l,x+3,y+2,t)})}),cross=(f,a,b,c,d)=>bump(f,a,b,c,d),GREYS=["#5a5b67","#8a8c9c","#c3c6d4"],slab=(d,x,y,w,h,r=BRK)=>part(d,
l=>rect(l,x,y,w,h),r,{tidy:!1,n:1}),SANDS=["#b98f55","#e3bd80","#f6dcaa"],TOWER=(d,x,y,n,gap,sway2=0)=>{for(let i=0;i<n;i++){const o=Math.round(sway2*(i/n)**2),v=y-i*5;if(i%2)for(let j=0;j<
3;j++)i===gap&&j===2||slab(d,x+o+j*6,v-4,6,5,WOOD.map(c=>mix(c,"#ffe0a8",.45)));else slab(d,x+o,v-4,18,5,WOOD.map(c=>mix(c,"#ffe0a8",.35)))}};add("jenga",EGG,"The steady hand",{len:160,
once:1,keep:1,pose:f=>{const g=go(f,14,28),p=go(f,34,62),b=go(f,104,116),hit=f>88&&f<96;return{...H1(lerp2(12,lerp2(0,14,p),g),lerp2(42,lerp2(40,34,p),g)),...b?mul(H1(lerp2(0,14,1),
34),1-b):{},w1:lerp2(-2.9,-Math.PI/2,g*(1-b)),z1:1,lean:4*g*(1-p),sq:.08*bump(f,89,91,94,104),lx:-1,ly:f>60&&f<90?-1:f>96?1:0,eye:f<14?"calm":f<62?"half":f<74?"happy":f<96?"wide":f<
140?"half":"calm",dx:hit?wave(f,14):0,face:f>118&&f<146?0:.4}},bg:(d,f)=>{if(f<88){const s=go(f,0,12),w=f>62?6*Math.sin((f-62)/3)*ramp(f,62,84)-4*ramp(f,78,88):0;rise(d,s,54,l=>TOWER(
l,-18,55,10,f>34?3:-1,w))}else{const out=go(f,134,156);rise(d,1-out,24,d2=>{for(let i=0;i<26;i++){const t=ramp(f,88,98+i%5),r=hash(i),X=lerp2(-14+i%3*6,-18+i*11%34,t),Y=lerp2(55-Math.
floor(i/3)*5,54-i%3*4-(i%7===0?4:0),t*t);Y>57||inFrame(X,Y,t*(r-.5)*3,0,0,()=>slab(d2,-4,-2,9,5,WOOD.map(c=>mix(c,"#ffe0a8",.4))))}})}},held:(d,f,P)=>{if(f>34&&f<104){const[x,y]=palm(
P,0);slab(d,x-6,y-2,9,5,WOOD.map(c=>mix(c,"#ffe0a8",.45)))}},fx:(d,f)=>{if(f>103&&f<158){const t=ramp(f,104,113),x=lerp2(4,-4,t);rise(d,1-go(f,134,156),24,d2=>inFrame(x,lerp2(33,51,
t*t)-4*arc(t),6.283*t,0,0,()=>slab(d2,-4,-2,9,5,WOOD.map(c=>mix(c,"#ffe0a8",.45)))))}if(bang(d,f-90,-8,44,14),f>90&&f<100)for(const x of[-16,-2,10])ell(d,x,54-(f-90),5-(f-90)*.4,4-
(f-90)*.3,"#d8d3df")}});const tablet=(d,x,y,a=0)=>inFrame(x,y,a,0,0,()=>{part(d,l=>blob(l,[[-7,-9],[0,-10],[7,-9],[8,0],[7,9],[0,10],[-7,9],[-8,0]]),SANDS);for(let j=-6;j<8;j+=3)for(let i=-5;i<
6;i+=3)put(d,i,j,"#8a6a3a"),put(d,i+1,j,"#8a6a3a"),put(d,i,j+1,"#8a6a3a")});add("copper",EGG,"One star, bad copper",{len:168,once:1,keep:1,pose:f=>{const k=go(f,26,38)*(1-go(f,86,98)),
h=bump(f,100,108,142,156);return{...mul(H1(8,44),k),w1:lerp2(-2.9,-1.4,k),z1:1,face:h>.3?.1:.5,lx:f<84?-1:f>104&&f<140?flip(f,9,3):0,ly:k>.5?1:0,eye:f>60&&f<84?"half":f>104&&f<146?
"calm":f>6&&f<26?"open":"calm",dy:0,sq:.05*bump(f,14,15,17,22)+.05*bump(f,106,107,109,114)+.05*bump(f,120,121,123,128)}},bg:(d,f)=>{const s=go(f,0,12)*(1-go(f,150,166));rise(d,s,12,
d2=>{for(const[x,y]of[[72,55],[80,55],[76,50]])part(d2,l=>poly(l,[[x-5,y],[x-3,y-4],[x+4,y-4],[x+6,y]].map(([a,b])=>[a,b+.9])),["#a34a2a","#d97a3a","#ffb070"],{tidy:!1})})},held:(d,f,P)=>{
if(f>27&&f<98){const[x,y]=palm(P,0),t=go(f,28,40)*(1-go(f,84,96));tablet(d,lerp2(-7,x-4,t),lerp2(47,y-6,t),lerp2(.3,-.1,t))}},fx:(d,f)=>{const fall=(a,x,r,o=170)=>{if(f>=a&&f<o){const t=ramp(
f,a,a+9),g=go(f,150,164);rise(d,1-g,24,l=>tablet(l,x,lerp2(-50,47,t*t),r)),bang(d,f-a-9,x,54,9)}};fall(6,-7,.3,28),f>97&&f<166&&rise(d,1-go(f,150,164),24,l=>tablet(l,-7,47,.3)),fall(
98,-8,.25),fall(112,2,-.5),fall(124,-13,1.2),f>48&&f<90&&says(d,14,-4,"BAD COPPER",Math.min(ramp(f,48,53),1-ramp(f,84,90)),-1),f>128&&f<156&&says(d,22,-4,"NO REFUND",Math.min(ramp(
f,128,133),1-ramp(f,150,156)),-1)}});const clawAt=(d,x,y,o)=>{rect(d,x,-80,1,Math.max(0,y+80),INK),part(d,l=>{rect(l,x-4,y,9,5)},GREYS,{tidy:!1});for(const s of[-1,1]){const a=s*(6+
9*o);part(d,l=>curve(l,[[x+s*3,y+4],[x+a,y+5],[x+a+s*4,y+12],[x+s*(5+10*o),y+19]],3.4,2.4),GREYS,{tidy:!1})}},CLAWY=f=>keys(f,[4,-96],[36,4],[48,4],[84,-20],[100,-20],[128,-96]);add(
"claw",EGG,"The claw has chosen",{len:144,once:1,keep:1,pose:f=>{const y=CLAWY(f),up=f>=48&&f<98,fall=ramp(f,98,106),h=f<48?0:f<98?y-4:-24*(1-fall*fall);return{dy:h,rot:up?.09*Math.
sin((f-48)/5)*ramp(f,48,60):0,ly:f<48?-1:up?f>84?1:0:f<126?-1:0,eye:f<48?"open":f<90?"happy":f<108?"wide":f<134?"half":"calm",sq:.18*bump(f,105,107,109,118),tuck:up?-.2:0,face:0,noshadow:h<
-3}},fx:(d,f)=>{clawAt(d,36,CLAWY(f),f<38?1:f<46?1-go(f,38,46)*.15:f<94?.85:lerp2(.85,1.1,go(f,94,98))),dust(d,f-106,36,18),f>110&&f<132&&says(d,17,-17,"ONE MORE",Math.min(ramp(f,110,
115),1-ramp(f,126,132)))}});const facebrick=(d,x,y)=>{slab(d,x-6,y-8,13,9,BRK),rect(d,x-4,y-6,9,6,"#7d1f1a");for(const i of[-2,2])rect(d,x+i,y-5,1,2,"#f2a283");rect(d,x-1,y-2,3,1,"\
#f2a283")};add("wilson",EGG,"His best friend floats away",{len:252,once:1,keep:1,pose:f=>{const c=go(f,90,104)*(1-go(f,166,180));return{lean:7*c,face:keys(f,[10,.3],[24,.7],[232,.7],
[246,.3]),lx:-1,ly:f<80?1:0,...mul(H1(-2,30),c),w1:lerp2(-2.9,-.9,c),mouth:.8*bump(f,100,104,116,122)+.4*bump(f,26,28,34,36)+.4*bump(f,40,42,48,50),by:3*bump(f,136,146,172,182),eye:f>
24&&f<74?"happy":f>84&&f<134?"wide":f>134&&f<184?"sad":f>183&&f<200?"open":f>199&&f<236?"happy":"calm"}},bg:(d,f)=>{const k=bump(f,0,14,232,248);rise(d,k,62,l=>{const sway2=.8*wave(
f,1),LEAF=["#2c6b3a","#3f9a54","#7ccf7a"],tx=68+sway2;part(l,m=>curve(m,[[72,55],[75,36],[73,18],[tx,4]],5.5,3.6),["#5f3d26","#94633f","#bd8a5c"],{tidy:!1});for(let i=0;i<6;i++)rect(
l,71+(i>3?0:1),13+i*7,3,1,"#5f3d26");for(const[a,b]of[[-19,7],[-15,-5],[-2,-12],[12,-7],[17,6]])part(l,m=>curve(m,[[tx,4],[tx+a*.4,b-7],[tx+a*.8,b-5],[tx+a+sway2,4+b]],5,1.8),LEAF,
{tidy:!1});for(const[x,y]of[[-3,6],[2,7]])part(l,m=>ell(m,tx+x,y,2.4,2.4),["#4a2f1e","#7a5233","#a87a50"],{tidy:!1});part(l,m=>ell(m,50,59,41,7),["#c99a55","#f0cf94","#ffe9b8"],{tidy:!1})}),
rise(d,k,10,l=>{for(let i=0;i<3;i++)for(let x=-18+i*2;x<20-i*3;x++){const y=53+i*2+Math.round(Math.sin(x/3.2+f/6+i*2));rect(l,x,y,1,58-y,i===0?"#2f7fb8":i===1?"#4aa3da":"#6fc0ea"),
Math.sin(x/3.2+f/6+i*2)>.75&&rect(l,x,y,1,1,WHITE)}})},fx:(d,f)=>{const t=go(f,72,164),x=lerp2(-4,-15,t),y=53+1.2*wave(f,1)*go(f,72,90)-5*t;t<.98&&grow(d,Math.min(ramp(f,2,12),1-.95*
t),x,y,l=>facebrick(l,Math.round(x),Math.round(y)));{const q=go(f,170,204),u=Math.round(lerp2(-15,-8,q)),v=Math.round(lerp2(47,54,q)+1.2*wave(f,1)*(1-q));f>170&&f<247&&grow(d,Math.
max(.05,q)*(1-ramp(f,236,246)),u,v,l=>{part(l,m=>rect(m,u-10,v,21,3),WOOD,{tidy:!1}),rect(l,u+9,v-20,1,20,"#5b3a29"),part(l,m=>poly(m,[[u+9,v-20],[u+9,v-8],[u-1,v-10]]),["#c9cbe6",
WHITE,WHITE],{tidy:!1}),facebrick(l,u-2,v),rect(l,u-6,v-6,9,1,INK),rect(l,u-6,v-5,4,2,INK),rect(l,u-1,v-5,4,2,INK)})}f>206&&f<238&&says(d,-16,12,"NICE SEA",Math.min(ramp(f,206,211),
1-ramp(f,232,238)),-1),f>26&&f<70&&says(d,4,2,"NICE SEA",Math.min(ramp(f,26,31),1-ramp(f,62,70)),-1),f>102&&f<134&&says(d,-4,-15,"COME BACK!",Math.min(ramp(f,102,107),1-ramp(f,126,
134)))}}),add("another",EGG,"Just another one in the wall",{len:160,once:1,keep:1,pose:f=>{const k=go(f,60,72)*(1-go(f,98,104)),o=f>104&&f<118;return{a1x:8*k,a2x:-8*k,a1y:-4*k,a2y:-4*
k,z1:0,z2:0,face:.3*(1-k),lx:f<60?flip(f,12):f>70&&f<96?flip(f,9,2):0,sq:o?.06*wave(f,9):0,dx:f>94&&f<106?wave(f,16):0,...f>104?mul(UP,bump(f,104,112,130,142)):{},mouth:.9*bump(f,102,
106,118,126),eye:f<60?"open":f<94?"half":f<128?"mad":f<146?"happy":"calm"}},bg:(d,f)=>{let n=0;for(let r=0;r<12;r++)for(let c=-1;c<10;c++){const x=-18+c*12+r%2*6,y=51-r*7;if(x<-20||
x>80||x+11>18&&x<54&&r<5&&f>40&&r>0&&x>16&&x+11<56)continue;n++;const s=4+r*4.6+c*5%7,t=ramp(f,s,s+6),b=f-104-Math.hypot(x-30,y-34)*.12;if(!(t<=0))if(b>0){const q=b/16;if(q<1.6){const X=x+
(x-30)*q*.9,Y=y-14*arc(Math.min(1,q))+60*q*q;Y<58&&inFrame(X+6,Y+3,q*(hash(n)-.5)*5,0,0,()=>slab(d,-6,-3,12,7,["#8d8fa0","#dfe1ec",WHITE]))}}else slab(d,x,Math.round(y-96*(1-t)**2),
12,7,["#8d8fa0","#dfe1ec",WHITE])}},fx:(d,f)=>{bang(d,f-104,36,34,30),f>106&&f<130&&says(d,23,-21,"HEY!",Math.min(ramp(f,106,110),1-ramp(f,124,130)))}}),add("qblock",EGG,"Good for \
one coin",{len:160,once:1,keep:1,pose:f=>{const up=go(f,6,22)*(1-go(f,134,144)),h=[44,68,92].reduce((a,s)=>a+bump(f,s,s+2,s+3,s+8),0),done=f>92&&f<132;return{dy:-30*up-6*h,tuck:.9*
up,a1x:9*up,a2x:-9*up,a1y:-5*up,a2y:-5*up,z1:0,z2:0,face:0,eye:h>.3?"shut":done?"half":f>24&&f<92?"calm":"open",ly:up>.8&&!done?1:0,noshadow:up>.1,mark:up>.3?X=>{const Q=done?["#5b\
3a29","#8a5a3b","#b98154"]:["#c98a1b","#ffc94d","#ffe9a0"];X.repaint((x,y,n)=>Q[n]),X.only(l=>{for(const[x,y]of[[18,23],[52,23],[18,45],[52,45]]){const[a,b]=X.on(x,y);rect(l,a,b,2,
2,Q[0])}if(!done){const[a,b]=X.on(36,43);art(l,Math.round(a)-2,Math.round(b)-4,[".###.","#...#","...#.","..#..",".....","..#.."],{"#":"#8a5a10"})}})}:void 0}},fx:(d,f,P)=>{const j=[
40,64,88].reduce((a,s)=>a+(f>s-4&&f<s+14?arc(ramp(f,s-4,s+14)):0),0),x=f<32?lerp2(-52,36,go(f,6,34)):lerp2(36,-48,go(f,116,146)),w=f<34||f>114;f>10&&f<148&&baby(d,x,55,f,{kind:1,dir:f>
114?-1:1,walk:w,up:14*j,happy:f>96&&f<116,arms:j>.3});for(const s of[45,69,93]){const t=ramp(f,s,s+22);t>0&&t<1&&(s<90?grow(d,Math.min(1,t*6,(1-t)*5),36,-8,l=>spin(l,36,-8-14*arc(Math.
min(.8,t)),Math.cos(t*14))):says(d,28,-20,"EMPTY",Math.min(1,t*6,(1-t)*5),-1))}}}),add("golem",EGG,"The word on his forehead",{len:160,once:1,keep:1,pose:f=>{const g=go(f,34,44)*(1-
go(f,122,130)),s=[58,74,90,106].reduce((a,t)=>a+bump(f,t,t+2,t+3,t+8),0),w=f>48&&f<116;return{face:0,ly:f>8&&f<34?-1:0,fat:.1*g,a1x:-4*g,a2x:4*g,a1y:-13*g,a2y:-13*g,w1:lerp2(-2.9,-.4,
g),w2:lerp2(2.9,.4,g),lean:w?5*Math.sin((f-50)/16*Math.PI)*g:0,sq:.07*s,dy:w?-3*Math.abs(Math.sin((f-50)/16*Math.PI))*g:0,eye:f>130&&f<146?"wide":g>.5?"mad":f>8?"open":"calm",noface:g>
.3,mark:g>.02||f>24&&f<124?X=>{X.repaint((x,y,n)=>mix(X.SKIN[n],["#6b5a3a","#94805a","#bfae84"][n],g)),X.only(l=>{if(g>.3)for(const[x,y]of EYES(X.P))rect(l,x-2,y-3,6,5,"#ff7a2a"),rect(
l,x-1,y-2,4,3,"#ffe168");if(f>26){const[a,b]=X.on(36,24.6);for(const i of[-5,-1,3])rect(l,a+i,b-1,3,1,g>.5?"#ffe168":"#3a2a1a"),rect(l,a+i+(i?2:0),b-1,1,4,g>.5?"#ffe168":"#3a2a1a")}
if(g>.4)for(const p of[[[20,47],[24,43],[22,40]],[[52,46],[49,42],[51,39]]])for(let i=0;i<2;i++)line(l,...X.on(...p[i]),...X.on(...p[i+1]),"#5a4a2c")})}:void 0}},bg:(d,f)=>{const S=[
58,74,90,106],hop=i=>S.reduce((a,t)=>a+3*arc(ramp(f,t+1+i,t+7+i)),0),lit=(u,v)=>f>58&&(hash(u*3+v)>.35||f>90);[[-18,11,17,0],[-6,9,25,2],[67,9,23,1],[78,11,15,3]].forEach(([x,w,h,i])=>rise(
d,bump(f,26+i*3,42+i*3,124+i*2,140+i*2),40,m=>cottage(m,x,Math.round(57-hop(i)),w,h,i%2?["#a08a78","#d6bfa4","#f0dfc6"]:["#8a8296","#bdb4c8","#dfd8e8"],i%2?["#5a2a2a","#8f4038","#b\
d6350"]:["#2f3a5a","#4a5a86","#7586b5"],lit)))},fx:(d,f)=>{const t=go(f,0,24);if(f<32){const x=lerp2(-22,36,t),y=lerp2(66,24,t)-46*arc(t),l=layer();grow(l,1-ramp(f,26,32),x,y,m=>note(
m,x-8,y-5,"EM",PAPER)),y>44&&under(l,57.4),l.forEach((c,i)=>{c&&(d[i]=c)})}for(const s of[58,74,90,106])bang(d,f-s,36,55,24),dust(d,f-s,36,26);if(f>120&&f<142){const k=ramp(f,120,141),
l=layer();note(l,lerp2(28,-22,k),lerp2(18,60,k**2.4)-13*arc(Math.min(1,k/.75)),"EM",PAPER),under(l,57.4),l.forEach((c,i)=>{c&&(d[i]=c)})}}});const BRONZE=["#2f4a40","#5c8068","#a3c\
49a"];add("thinker",EGG,"Has been thinking since 1904",{len:176,once:1,keep:1,pose:f=>{const k=go(f,8,28)*(1-go(f,150,166)),g=ramp(f,44,74)*(1-ramp(f,138,144));return{dy:-9*k,by:0,
...mul(H1(24,47),k),w1:lerp2(-2.9,.5,k),z1:1,...mul(H2(50,47),k),w2:lerp2(2.9,-1.8,k),z2:1,lean:5*k,f1y:2*k,f2y:2*k,f3y:4*k,f4y:4*k,ly:1,face:.5,eye:f>134&&f<152?"wide":k>.6?"half":
"calm",noshadow:k>.2,mark:g>0?X=>X.repaint((x,y,n)=>y>50-32*g+2*Math.sin(x)?BRONZE[n]:0):void 0}},bg:(d,f)=>{const k=go(f,2,16)*(1-go(f,156,172));k>.02&&ground(d,l=>{const y=58-12*
k;part(l,m=>blob(m,[[14,60],[16,y+2],[26,y],[48,y],[57,y+3],[59,60]]),GREYS)},57)},fx:(d,f,P,o={})=>{const k=f<100?go(f,74,96):1-go(f,134,152);if(f>74&&f<152&&!o.seat){const x=lerp2(
96,36,k),y=lerp2(-20,11,k),up=k<1&&f%6<3;part(d,l=>{ell(l,x,y-3,5,3.4),ell(l,x-5,y-7,2.4,2.4),rect(l,x+3,y-4,5,2)},["#5a5f78","#9aa6c4","#d3dbec"],{tidy:!1}),rect(d,x-9,y-7,2,1,"#f\
fb347"),raw(d,x-6,y-8,INK),k<1&&part(d,l=>poly(l,up?[[x-1,y-4],[x+4,y-4],[x+5,y-12]]:[[x-1,y-3],[x+4,y-3],[x+5,y+3]]),["#5a5f78","#7d88a8","#d3dbec"],{tidy:!1})}f>104&&f<132&&dots(
d,f,-10,0,Math.min(1,ramp(f,104,110),1-ramp(f,125,132)))}}),add("shuffle",EGG,"You cannot touch this",{len:144,once:1,keep:1,pose:(f,o={})=>{const k=bump(f,8,16,126,138),b=Math.floor(
f/4),s=b%2?1:-1,x=o.duel&&f>44?-14*Math.cos(Math.min(48,f-44)/24*Math.PI)*(1-go(f,92,122)):keys(f,[12,0],[36,-14],[44,-14],[84,16],[92,16],[122,0]),m=f>12&&f<122;return{dx:m?x:0,dy:m?
-Math.abs(Math.sin(f/4*Math.PI))*2:0,...m?{f1x:2*s,f2x:-2*s,f3x:2*s,f4x:-2*s,f1y:s>0?-2:0,f3y:s>0?-2:0,f2y:s<0?-2:0,f4y:s<0?-2:0}:{},...mul({...H1(3,34+3*s),...H2(69,34-3*s)},k),w1:lerp2(
-2.9,-1.2,k),w2:lerp2(2.9,1.2,k),eye:k>.4?"half":"calm",face:f<44?.6:f<92?-.6:.3,lean:4*s*k}},fx:(d,f,P)=>{const k=Math.min(ramp(f,2,12),1-ramp(f,132,142));if(k>.05){const x=36+P.dx,
s=Math.round(P.f1x);grow(d,k,x,55,l=>{part(l,m=>{poly(m,[[x-20,44],[x+20,44],[x+25+s,51],[x+12,55.6],[x+5,52],[x,47],[x-5,52],[x-12,55.6],[x-25+s,51]])},["#c98a1b","#ffcb45","#fff0\
ae"]);for(const i of[-17,-10,9,16])line(l,x+i,47,x+i+s,53,"#e0a52c");rect(l,x-20,44,41,2,"#fff0ae"),rect(l,x-3,43,7,4,"#c98a1b")})}twinkle(d,f,[[10,14,0],[64,8,20],[4,40,34]]),f>94&&
f<128&&says(d,18,-15,"STOP!",Math.min(ramp(f,94,98),1-ramp(f,122,128)))}});const FACES=["#f2f2f5","#ff5a4a","#4a8cff","#ffcf3a","#45c46a","#ff9a3a"];add("rubik",EGG,"Forty-three qu\
intillion ways",{len:176,once:1,keep:1,pose:f=>{const on=ramp(f,6,20)*(1-ramp(f,168,175)),n=clamp(Math.floor((f-26)/14),0,8),t=f>26&&f<138?go((f-26)%14,0,9):1;return{face:0,sq:.03*
bump((f-26)%14,0,2,4,9)*(f>26&&f<138?1:0),lean:f>26&&f<138?3*(n%2?1:-1)*arc(t):0,...mul(UP,bump(f,140,146,156,166)),dy:-8*arc(ramp(f,140,152)),ly:f>154&&f<172?1:0,lx:f>154&&f<172?-1:
0,eye:f>138&&f<154?"happy":f>153&&f<164?"wide":f>163&&f<172?"half":f>26&&f<138?n%3===2?"x":"open":"calm",noshadow:f>141&&f<151,bare:on,mark:on>0?X=>X.repaint((x,y,q)=>{if(y<21+28*(1-
on))return 0;const row=clamp(Math.floor((y-21)/9.4),0,2),turn=n<8&&n%3===row?(1-t)*40*(n%2?1:-1):0,u=((x-16+turn)%40+40)%40,col=Math.floor(u/13.4),gx=u%13.4,gy=(y-21)%9.4;if(gx<1.2||
gx>12.6||gy<1.1)return"#1c1a26";const c=n>=8?row===2&&col===0?FACES[2]:FACES[1]:FACES[Math.floor(hash(row*7+col*3+(n-(n%3<row?1:0))*5+2)*6)];return q===0?mix(c,INK,.25):c}):void 0}},
fx:(d,f)=>{confetti(d,f,36,8,142),confetti(d,f,8,14,148)}});const hole=(d,y,c,k,f)=>{if(k<.05)return;const w=27*k;ell(d,36,y,w,4.6*Math.min(1,k*1.5),c[0]),ell(d,36,y,w-2,3.2,c[1]),
ell(d,36,y,w-4,2,"#1a1626");for(let i=0;i<5;i++){const a=f/5+i*TAU/5;raw(d,36+Math.cos(a)*w,y+Math.sin(a)*5,c[2])}};add("portal",EGG,"The cube is his friend",{len:160,once:1,keep:1,
pose:f=>{const u=f-34,fall=f>=34&&f<118;let y=0;if(fall){const s=u*u*.06+u*1.2;y=s<34?s:(s-34)%92-62}else if(f>=118){const t=ramp(f,118,124);y=-34*(1-t*t)}return{dy:y,face:0,ly:f>14&&
f<34?1:0,a1x:fall?9:0,a2x:fall?-9:0,z1:0,z2:0,tuck:fall?.8:0,eye:f<14?"calm":f<60?"wide":f<118?"half":f<130?"shut":"calm",sq:.2*bump(f,123,125,127,138),noshadow:f>20&&f<122,mark:X=>{
const k=Math.min(ramp(f,2,12),1-ramp(f,146,158));X.repaint((x,y2,n)=>{if(hash(Math.floor(x/3)+Math.floor(y2/3)*31)>k)return 0;const cx=Math.min(x-16,56-x),cy=Math.min(y2-21,49-y2);
return cx<9&&cy<7&&!(cx>7&&cy>5)?["#8a90a8","#c3cadb","#eef1f8"][n]:["#5a6078","#7b839c","#a4acc4"][n]}),k>.8&&X.only(l=>{const[a,b]=X.on(36,42);heart(l,Math.round(a)-3,Math.round(
b)-3,"#ff8fb8",1)})}}},post:(d,f,P)=>{const k=bump(f,16,28,118,128);if(k>.05){under(d,56.9),f>33&&f<125&&under(d,-26,!0);const keep=d.slice(),t=layer();hole(t,55,["#1f78d8","#6fc0f\
f","#d8f0ff"],k,f),hole(t,-26,["#d8661f","#ffb35a","#ffe9c0"],k,f),t.forEach((c,i)=>{const y=UY((i/W|0)-OY);c&&!(keep[i]&&(y<55&&y>40||y>-26&&y<0)&&P.dy>-70)&&(d[i]=c)});for(let y=57;y<
60;y++)for(let x=-20;x<92;x++)cell(t,x,y)||raw(d,x,y,null)}return d},fx:(d,f)=>{dust(d,f-124,36,20)}}),add("dig",EGG,"Two thousand years later",{len:176,once:1,keep:1,pose:f=>{const k=go(
f,6,26),u=go(f,126,142);return{by:0,dy:26*k*(1-u)-6*arc(u),eye:f>104&&f<126?"open":f<26||f>132?"calm":"shut",face:0,lx:f>104&&f<126?-1:0,ly:0,noshadow:k>.1&&u<1,...mul(UP,bump(f,128,
136,146,158)),a1y:UP.a1y*bump(f,128,136,146,158),noarms:k>.97&&u<.02}},post:(d,f,P)=>{const k=go(f,6,26)*(1-go(f,140,158)),c=go(f,52,100);if(k<.02)return d;const top=x=>57-25*k+3*Math.
sin(x/7)+c*9*k*Math.exp(-(((x-36)/22)**2));for(let x=-19;x<=90;x++){const e=Math.min(x+19,90-x),y0=Math.round(Math.max(top(x),57-e*1.6));for(let y=y0;y<=57;y++){const h=y-y0;raw(d,
x,y,h===0?"#8a5a3b":h%9===7?"#6e4630":hash(x*3+y*17)>.94?"#c9a27a":"#a06a44")}}return P.noshadow&&under(d,57.9),d},fx:(d,f)=>{const k=f<60?go(f,28,48):1-go(f,146,168),x=lerp2(-52,6,
k),w=f>50&&f<104,y=34+2*k;if(f>28&&f<168){const by=f>140?lerp2(38,55,go(f,140,156)):lerp2(55,38,go(f,36,48));if(baby(d,x,by,f,{kind:2,dir:f>146?-1:1,walk:k<1&&k>0,happy:f>104&&f<146,
gear:(l,a,t)=>{if(part(l,m=>{rect(m,a-7,t-1,15,2),rect(m,a-4,t-4,9,4)},["#8a6a3a","#c9a45a","#ead09a"],{tidy:!1}),w){const s=2*Math.sin(f);line(l,a+6,t+8,a+11+s,t+7,WOOD[1],2),rect(
l,a+11+s,t+5,2,5,"#f4e6c0")}}}),w)for(let i=0;i<4;i++){const q=(f+i*3)%12;raw(d,x+14+q,34-q*.8+q*q*.12,"#c9a27a")}}f>106&&f<142&&says(d,-18,4,"IT BLINKED",Math.min(ramp(f,106,111),
1-ramp(f,136,142)),-1)}}),add("anvil",EGG,"Harder than it looks",{len:144,once:1,keep:1,pose:f=>{const h=bump(f,52,54,57,68);return{sq:.3*h,ly:f>14&&f<52?-1:f>74&&f<112?1:0,lx:f>76&&
f<112?flip(f,12,3):0,face:0,eye:f<14?"calm":f<36?"half":f<54?"open":f<64?"shut":f<112?"half":"calm",a1y:3*h,a2y:3*h,...mul(UP2,bump(f,98,104,116,126))}},bg:(d,f)=>{const z=ramp(f,12,
52)*(1-ramp(f,53,60));if(f>12&&f<60)for(let x=-22*z;x<=22*z;x++)for(let y=-2;y<2;y++)raw(d,36+x,56+y*.8,"#2a2438")},fx:(d,f)=>{const G=["#2a2c38","#4a4e60","#8a90a8"],half=(l,s)=>part(
l,m=>{s<0?poly(m,[[-15,-8],[0,-8],[-1,-5],[2,-2],[-1,1],[1,5],[-9,5],[-7,1],[-9,-3]]):poly(m,[[1,-8],[12,-8],[12,-4],[7,-2],[7,1],[10,5],[2,5],[0,1],[3,-2],[0,-5]])},G,{tidy:!1});if(f>
40&&f<53){const y=lerp2(-60,15,ramp(f,40,53)**1.5);inFrame(36,y,0,0,0,()=>{half(d,-1),half(d,1),rect(d,-6,-6,13,11,G[1])})}if(f>=53)for(const s of[-1,1]){const t=ramp(f,53,72),o=go(
f,124,142),x=36+s*(6+31*t),y=lerp2(15,47.5,t*t)-22*arc(t)*(1-t*.3);rise(d,1-o,26,d2=>inFrame(x,y,s*1.4*t,0,0,()=>half(d2,s))),f>70&&dust(d,f-72,x,6)}bang(d,f-53,36,20,16),f>100&&f<
124&&says(d,6,-6,"NEXT",Math.min(ramp(f,100,105),1-ramp(f,118,124)),-1)}}),add("kiln",EGG,"A thousand degrees",{len:176,once:1,keep:1,pose:f=>{const g=f>92&&f<166?1:0;return{face:g?
0:.3,dy:0,eye:f<40?"open":f>112&&f<126?"wide":f>126&&f<156?"happy":"calm",...mul(UP,bump(f,122,130,150,160)),ly:f>108&&f<122?1:0,mark:g?X=>{const k=1-ramp(f,158,166),S=COLOURS.china.
skin;X.repaint((x,y,n)=>hash(Math.floor(x)+Math.floor(y)*57)<k?S[n]:0),k>.9&&glaze(X,"#3f62c9")}:void 0}},post:(d,f)=>{const inn=go(f,6,28),up=go(f,92,108),k=inn*(1-up);if(k<.01)return d;
const y0=Math.round(lerp2(-54,0,k)-0),t=layer(),hot=bump(f,34,48,78,90),dy=Math.round((1-k)*90),wall=part(t,l=>{rect(l,4,6+dy,65,50),ell(l,36.5,8+dy,32,14),rect(l,56,-26+dy,9,26)},
BRK,{tidy:!1});if(only(t,wall,l=>{for(let r=0;r<9;r++)for(let c=0;c<8;c++)rect(l,5+c*9-r%2*4,4+r*6+dy,7,1,BRK[0])}),part(t,l=>{ell(l,36.5,34+dy,17,15),rect(l,20,34+dy,34,20)},["#2a\
2c38",mix("#4a4e60","#ff7a2a",hot*.5),"#8a90a8"],{tidy:!1}),rect(t,23,28+dy,27,11,mix("#1a1626",f%6<3?"#ffb040":"#ff9a3a",hot*.85)),f>28&&f<92)for(const x of[27,41])rect(t,x,29+dy,
5,f%40<3?2:8,f%40<3?"#1a1626":hot>.3?"#2a1016":"#f4f1ff"),f%40>2&&rect(t,x+1+(f%48<24?1:0),31+dy,2,hot>.3?2:4,hot>.3?WHITE:"#15151f");return rect(t,48,40+dy,3,5,GOLD[1]),under(t,57.4),
t.forEach((c,i)=>{c&&(d[i]=c)}),hot>.3&&smoke(d,f,60,-26),d},fx:(d,f)=>{f>104&&f<122&&steam(d,f,36,18,4,9),twinkle(d,f-124,[[8,14,0],[66,10,8],[60,40,14]]),dust(d,f-28,36,32)}}),add(
"igloo",EGG,"Bricks of snow",{len:160,once:1,keep:1,pose:f=>({face:0,lx:f>20&&f<78?flip(f,14,5):0,ly:f>20&&f<78?1:0,...mul(UP,bump(f,126,130,142,152)),sq:.06*bump(f,122,124,126,132),
eye:f>84&&f<118?"happy":f>122&&f<146?"wide":"open"}),post:(d,f)=>{const t=layer();let i=0;for(let r=0;r<7;r++){const y=51-r*7,w=36*Math.sqrt(Math.max(0,1-(r/7.4)**2));for(let x=-w;x<
w-2;x+=11){const cx=36+x+(r%2?4:0);i++;const s=6+i*2,a=ramp(f,s,s+7),door=r<5&&cx+11>18&&cx<55,b=f-124;if(!(a<=0||door&&f<124)&&!door)if(b>0){const q=b/15,X=cx+x*q*1.1,Y=y-16*arc(Math.
min(1,q))+46*q*q;Y<54&&slab(t,Math.round(X),Math.round(Y),10,7,["#9fb8d8","#e4f0fb",WHITE])}else slab(t,Math.round(cx),Math.round(y-96*(1-a)**2),11,7,["#9fb8d8","#e4f0fb",WHITE])}}
return t.forEach((c,i2)=>{c&&(d[i2]=c)}),d},fx:(d,f)=>{for(let i=0;i<12;i++){const y=(f*.7+i*13)%84-28;raw(d,-16+i*31%104+2*Math.sin(y/7),y,WHITE)}f>90&&f<120&&steam(d,f,36,0,3,9)}});
const HATWAY=f=>{const q=go(f,52,65);return[lerp2(14,-6,q),lerp2(34,24,q)-15*arc(q)]},HATTED=f=>{const[x,y]=HATWAY(f),a=H1(x+9,y+1),b=H1(8+3*wave(f,4),42+3*wave(f,4,.25)),t=go(f,48,
55)*(1-go(f,67,80));return Object.fromEntries(Object.keys(a).map(k=>[k,lerp2(b[k],f<55?Math.max(a[k],b[k]-14):a[k],t)]))};add("snowcube",EGG,"A snowman with corners",{len:160,once:1,
keep:1,pose:f=>{const p=f>14&&f<78,k=bump(f,10,20,78,88),h=bump(f,92,100,132,146);return{...mul(H1(8+3*wave(f,4),42+3*wave(f,4,.25)),k),...mul(H1(4,36),h),...f>48&&f<80?HATTED(f):{},
w1:lerp2(-2.9,-1.4,Math.max(k,h)),face:.6,lx:-1,ly:p?1:0,dx:9*go(f,0,12)*(1-go(f,146,159)),eye:h>.3?"happy":"open",lean:3*k}},bg:(d,f)=>{const S=["#a9c0de","#eef6fd",WHITE],o=1-go(
f,146,158),n=[ramp(f,10,28),ramp(f,34,48),ramp(f,54,66)];rise(d,o,48,d2=>{if(ell(d2,-6,57,14*go(f,2,14),2.4,"#eef6fd"),[[-16,38,20,18],[-13,25,14,13]].forEach(([x,y,w,h],i)=>{const g=Math.
round(h*n[i]);g>1&&slab(d2,x,y+h-g,w,g,S)}),n[2]>0){grow(d2,n[2],-6,30,l=>{rect(l,-10,29,2,3,INK),rect(l,-4,29,2,3,INK),rect(l,-10,34,6,1,INK);for(const y of[42,47])rect(l,-7,y,2,2,
INK)});for(const[a,b]of[[-17,-20],[4,8]])grow(d2,n[2],a,45,l=>line(l,a,45,b,37,WOOD[1],2))}if(f>51){const[hx,hy]=HATWAY(f);part(d2,l=>{rect(l,hx-10,hy,20,2),rect(l,hx-6,hy-8,12,8)},
["#17131f","#3d3b4a","#6b6880"],{tidy:!1}),rect(d2,hx-6,hy-2,12,2,"#d62f3f")}})},fx:(d,f)=>{for(let i=0;i<12;i++){const y=(f*.7+i*13)%84-28;raw(d,-16+i*31%104+2*Math.sin(y/7),y,WHITE)}
f>98&&f<132&&hearts(d,f,-4,14,3,100,8)}}),add("steal-sword",EGG,"He is the stone",{len:152,once:1,keep:1,pose:f=>{const t=[58,72,86].reduce((a,s)=>a+bump(f,s,s+4,s+6,s+10),0),out=go(
f,104,112);return{sq:.18*bump(f,18,20,23,30)-.1*t-.06*bump(f,104,107,109,116),face:0,dy:-4*t,ly:f>6&&f<104?-1:0,eye:f<16?"open":f<30?"wide":f<104?"half":f<136?"happy":"calm",...mul(
UP1,bump(f,114,120,134,144))}},fx:(d,f,P)=>{const t=[58,72,86].reduce((a,s)=>a+bump(f,s,s+4,s+6,s+10),0),y=f<20?lerp2(-90,22,ramp(f,8,20)**2):22-5*t,sword=(l,x,b)=>{part(l,m=>rect(
m,x-2,b-22,4,23),["#8a90a8","#dfe6f5",WHITE],{tidy:!1}),part(l,m=>{rect(m,x-8,b-24,16,3)},GOLD,{tidy:!1}),rect(l,x-1,b-32,2,8,WOOD[1]),part(l,m=>ell(m,x-.5,b-33,2,2),GOLD,{tidy:!1})};
if(f>6&&f<104){const m=layer();sword(m,36,Math.round(y)),m.forEach((c,i)=>{c&&UY((i/W|0)-OY)<=21+P.dy&&(d[i]=c)})}if(bang(d,f-20,36,20,12),f>36&&f<146){const k=f<60?go(f,32,54):1-go(
f,114,142),bx=lerp2(-54,22,k),by=lerp2(55,20,f<60?go(f,36,44):1-go(f,121,130));climb(d,bx,20,(l,x)=>{if(tiny(l,x,by,f,{kind:1,dir:f<114?1:-1,walk:k<1,arms:f>54,up:4*t,happy:f>106&&
f<130,gear:f>106?(l2,x2,y2)=>art(l2,x2-4,y2-4,["#.#.#.#","#######","#######"],{"#":GOLD[1]}):void 0}),f>=104){const u=go(f,104,114);sword(l,Math.round(lerp2(36-bx,-11,u)+x),Math.round(
lerp2(22,14,u)+by-20-16*arc(u)))}},1.9)}f>108&&f<140&&twinkle(d,f-106,[[14,-6,0],[58,-10,8]])}}),add("steal-blocks",EGG,"Everybody waits for the long one. He is square",{len:160,once:1,
keep:1,pose:f=>({dy:f<14?0:f<40?-64*go(f,14,40):f<96?lerp2(-64,0,Math.floor((f-40)/7)/8):0,face:0,tuck:f>14&&f<96?.8:0,a1x:f>14&&f<96?9:0,a2x:f>14&&f<96?-9:0,z1:0,z2:0,noshadow:f>16&&
f<96,ly:f>40&&f<96?1:0,sq:.1*bump(f,96,98,100,106),eye:f>40&&f<70?"open":f>70&&f<98?"half":f>108&&f<146?"happy":"calm",...mul(UP,bump(f,110,116,138,150))}),bg:(e,f)=>ground(e,d=>{const C=[
"#5bb8ff","#ffd84d","#5de08a","#b496f5","#ff9d4d"],s=go(f,14,36),done=f>102&&f<114,o=f>114?1:0;for(let r=0;r<4;r++)for(const x of[-19,-12,-5,2,9,57,64,71,78,85]){if(o)continue;const y=Math.
round(50-r*7+40*(1-s));if(y>57||Math.abs(x+3-36)<4+56*ramp(f,108,115))continue;const c=done&&f%4<2?WHITE:C[Math.abs(Math.round(x/14)+r*2)%5];slab(d,x,y,7,7,[mix(c,INK,.3),c,mix(c,WHITE,
.5)])}},57),fx:(d,f)=>{f>112&&f<142&&shout(d,22,-14,"+400",Math.min(ramp(f,112,117),1-ramp(f,136,142)),"#ffd84d"),bang(d,f-97,36,54,24),confetti(d,f,4,40,112),confetti(d,f,68,40,112)}}),
add("steal-slab",EGG,"A visitor from quite near",{len:160,once:1,keep:1,pose:f=>{const k=go(f,14,40)*(1-go(f,126,146));return{sq:-.62*k,fat:-.12*k,face:0,a1x:6*k,a2x:-6*k,z1:0,z2:0,
a1y:-8*k,a2y:-8*k,eye:f>96&&f<124?"open":k>.3?"shut":"calm",lx:f>96&&f<124?flip(f,8,2):0,mark:X=>X.repaint((x,y,n)=>mix(X.SKIN[n],["#0d0b14","#1c1a26","#3d3b4a"][n],k))}},bg:(d,f)=>{
const k=bump(f,8,40,122,146);for(let i=0;i<9;i++){if(!i||i===8)continue;const a=Math.PI*(1+(i+.5)/9),q=k*bump(f,34,46,118,128),r=46+(f+i*5)%10*.3;q>.1&&line(d,36+r*Math.cos(a),57+r*
Math.sin(a),36+(r+9*q)*Math.cos(a),57+(r+9*q)*Math.sin(a),i%2?"#ffb45e":"#ffd98a",2.4)}rise(d,k,44,l=>part(l,m=>ell(m,36,58,41,41),["#f29a3f","#ffc562","#ffe9a0"],{tidy:!1}))},fx:(d,f)=>{
const k=go(f,30,58)*(1-go(f,120,146));[[2,3],[-12,0],[74,4]].forEach(([x,i])=>baby(d,x+(x<30?-50:50)*(1-k),55,f+i*5,{kind:i,dir:x<30==f<120?1:-1,walk:k>0&&k<1,arms:f>62&&f<96&&(f+i*
4)%16<8,up:f>62&&f<96?3*arc((f+i*4)%16/16):0})),f>100&&f<124&&says(d,38,-20,"HI",Math.min(ramp(f,100,105),1-ramp(f,118,124)),-1)}});const SHEARS=24,shears=(d,x,y,k)=>{for(const s of[
1,-1]){const a=s*(.06+.42*k),c=Math.cos(a),z=Math.sin(a),q=(u,v)=>[x-5-u*c-v*z,y+u*z-v*c];part(d,l=>blob(l,[q(-9,-s*1),q(-6,-s*4),q(-2,-s*3),q(0,0),q(-5,s*.6)]),["#e8505b","#b8343f"]),
part(d,l=>poly(l,[q(-1,-1.6),q(9,-2.2),q(SHEARS,s*1.4),q(9,2.2),q(-1,1.6)]),["#f4f6ff","#b9c1d8","#8b93ad"])}rect(d,Math.round(x)-6,Math.round(y)-1,2,2,INK)},cutting=f=>{const l=[30,
46,62];let k=bump(f,14,22,76,82);for(const t of l)k*=1-bump(f,t-4,t,t+3,t+9);return k};add("steal-wire",EGG,"It has no permit",{len:100,once:1,keep:1,pose:f=>{const back2=bump(f,0,
7,9,15)+bump(f,80,87,90,98),out=bump(f,9,18,78,86),bite=[30,46,62].map(t=>bump(f,t-4,t,t+3,t+9)).reduce((a,b)=>Math.max(a,b)),u=mul(H1(-2,28),out),v=mul(H1(24,38),back2*(1-out));return{
a1x:u.a1x+v.a1x,a1y:u.a1y+v.a1y,lean:-3*out-3*bite,w1:lerp2(-2.9,-1.57,out),z1:1,sq:.03*bite,eye:f>66&&f<84?"happy":bite>.5?"mad":"calm",lx:-1,ly:f<66?-.5:0}},bg:(d,f,P)=>{(f>5&&f<=
12||f>83&&f<90)&&shears(d,...palm(P,0),0)},fx:(d,f,P)=>{f>12&&f<=83&&shears(d,...palm(P,0),cutting(f))}}),add("steal-boulder",EGG,"It stops when it meets him",{len:144,once:1,keep:1,
pose:f=>{const h=bump(f,48,50,52,60);return{lean:-5*h,dx:3*h,face:.5,lx:-1,ly:f>60&&f<108?-1:0,eye:f<12?"calm":f<46?"half":f<54?"shut":f<80?"half":f<130?"happy":"calm",...mul(H1(2,
34),bump(f,78,84,96,106)),w1:lerp2(-2.9,-1.5,bump(f,78,84,96,106))}},fx:(d,f)=>{const x=f<48?lerp2(-84,-8,(f/48)**1.2):f<60?lerp2(-8,-11,ramp(f,48,54)):f<86?-11:lerp2(-11,-84,ramp(
f,86,122)**1.6),r=20,a=x/r*1;if(climb(d,x,21,(d2,x2)=>inFrame(x2,36,a,0,0,()=>{part(d2,l=>blob(l,Array.from({length:11},(_,i)=>{const q=i*TAU/11,z=r*(.95+.07*Math.sin(i*5));return[
Math.cos(q)*z,Math.sin(q)*z]})),GREYS),line(d2,-10,-6,-2,-2,GREYS[0]),line(d2,-2,-2,3,-10,GREYS[0]),line(d2,6,6,12,2,GREYS[0]),ell(d2,-4,9,2,1.6,GREYS[0])})),bang(d,f-48,14,36,14),
f>10&&f<46)for(let i=0;i<3;i++)raw(d,20+i*14+hash(f+i)*6,54-hash(f*3+i)*5,"#d8d3df");f>88&&dust(d,f-88,-8,10)}}),add("right",EGG,"He never says no",{len:176,once:1,keep:1,pose:f=>{
const a=bump(f,52,58,84,90),b=bump(f,122,128,154,162),k=Math.max(a,b);return{face:f<48||f>92&&f<118?.6:0,lx:f<48||f>92&&f<118?-1:0,...mul(UP,k),sq:-.05*k+.05*Math.max(bump(f,48,51,
52,56),bump(f,118,121,122,126)),dy:-3*k*Math.abs(wave(f,6)),eye:f<8?"calm":f<24?"open":f<50?"half":k>.3?"happy":f<120?"half":"calm"}},fx:(d,f,P,o={})=>{const say=(a,b)=>Math.min(ramp(
f,a,a+5),1-ramp(f,b-5,b));f>8&&f<50&&!o.asked&&says(d,-26,24,"2+2=5",say(8,50),-1),f>54&&f<90&&says2(d,0,-14,"YOU'RE","ABSOLUTELY RIGHT!",say(54,90),-1),f>90&&f<122&&!o.asked&&says(
d,-26,24,"NO, 4",say(90,122),-1),f>124&&f<162&&says2(d,0,-14,"YOU'RE","ABSOLUTELY RIGHT!",say(124,162),-1),f<92&&twinkle(d,f-58,[[4,8,0],[68,6,6]]),f<170&&twinkle(d,f-128,[[6,4,0],
[66,10,6]])}});const COUNTER=(d,x,broke)=>{const C=["#5b3a29","#8a5a3b","#b98154"];for(const m of[-1,1])inFrame(x+12*m*(1+broke*.25),0,m*broke*1.1,0,55,()=>slab(d,-2,46,4,10,C));if(broke)
for(const m of[-1,1])inFrame(x,0,-m*.42*broke,0,44+6*broke,()=>slab(d,m<0?-17:0,42+6*broke,17,5,C));else slab(d,x-17,41,34,5,C)},CUBE=(d,x,y)=>whole(x,y,()=>{const r=HATS.tungsten()[0];
inked(d,Math.round(x)-7,Math.round(y)-r.length+1,r,HATS.tungsten()[1])});add("tungsten",EGG,"Management of a very small shop",{len:208,once:1,keep:1,pose:f=>{const h=bump(f,58,60,61,
68),b=bump(f,132,134,135,144);return{jacket:bump(f,18,34,186,200),dx:12*bump(f,6,20,186,202),dy:-2.5*Math.max(h,b),sq:.06*Math.max(h,b),face:f>150&&f<184?0:.7,lx:f>150&&f<184?0:-1,
ly:f>52&&f<66?-1:f>130&&f<150?1:0,eye:f<18?"calm":f<50?"happy":f<72?"open":f<126?"half":f<148?"wide":f<190?"half":"calm",...mul(H1(8,36),bump(f,74,80,88,96)),w1:-1.4*bump(f,74,80,88,
96)-.001}},bg:(d,f)=>{const s=go(f,0,18)*(1-go(f,186,206)),x=-13,broke=go(f,126,132),y=f<58?lerp2(-60,41,ramp(f,46,58)**2):lerp2(41,55,ramp(f,126,132)**2);rise(d,s,f>100?34:18,l=>{
COUNTER(l,x,broke),f>46&&CUBE(l,x,y)}),f>78&&f<132&&note(d,x-9,9,f<100?"20.-":"5.-",f<100?PAPER:"#ffe168",Math.min(ramp(f,78,82),1-ramp(f,126,131))*(f>97&&f<103?Math.abs(f-100)/3:1))},
fx:(d,f)=>{dust(d,f-132,-13,14),bang(d,f-58,-13,34,12),f>152&&f<186&&says(d,4,-4,"SOLD AT A LOSS",Math.min(ramp(f,152,157),1-ramp(f,181,186)),-1)}}),add("bridge",EGG,"For one day h\
e was a bridge",{len:200,once:1,keep:1,pose:f=>{const k=bump(f,20,44,168,186);return{face:0,a1x:5*k,a2x:-5*k,z1:0,z2:0,eye:f<20?"calm":f<60?"open":f<100?"half":f<160?"happy":"calm",
mark:X=>X.repaint((x,y,n)=>mix(X.SKIN[n],["#8f2f1c","#c8452a","#e8694a"][n],k))}},bg:(d,f)=>{const t=go(f,24,52)*(1-go(f,164,186)),R=["#8f2f1c","#c8452a","#e8694a"],c=go(f,56,72)*(1-
go(f,152,162)),q=go(f,48,60)*(1-go(f,160,168));for(const x of[-4,75])rise(d,t,76,l=>{part(l,m=>{rect(m,x-4,-14,3,72),rect(m,x+2,-14,3,72);for(const y of[-14,-2,9,34])rect(m,x-4,y,9,
3)},R,{tidy:!1})});if(c>.02)for(let x=-14;x<=85;x++){if(Math.abs(x-36)>51*c)continue;const m=x<-4?(x+26)/22:x>75?(97-x)/22:Math.abs(x-36)/39.5,y=lerp2(15,-12,m*m);rect(d,x,y,1,2,R[1]),
(x+60)%6===0&&rect(d,x,y,1,18-y,R[1])}q>.02&&part(d,l=>rect(l,36-51*q,17,102*q,4),R,{tidy:!1})},fx:(d,f,P,o={})=>{if(f>74&&f<158&&!o.closed){const lane=layer();for(const[c,o2,v]of[
["#ffd84d",0,1.7],["#f3f5fb",40,1.7],["#5bb8ff",74,1.7]]){const x=90-(f-74-o2*.5)*v;x<90&&x>-20&&(rect(lane,x-4,13,8,3,c),rect(lane,x-2,11,4,2,"#24314f"),rect(lane,x-3,16,2,2,INK),
rect(lane,x+2,16,2,2,INK))}for(let i=0;i<lane.length;i++)lane[i]&&i%W>Math.round(PX(-15))+OX&&i%W<Math.round(PX(87))+OX&&(d[i]=lane[i])}const g=go(f,14,34)*(1-go(f,172,192));for(const[
x,w]of[[-15,1],[87,-1]])rise(d,g,54,l=>{part(l,m=>{poly(m,[[x-4,58],[x-3,14],[x,7],[x+3,9],[x+4,58]]),poly(m,[[x+w*2,58],[x+w*3,34],[x+w*9,58]])},["#4c6b4a","#6f9a62","#9cc486"],{tidy:!1})});
const fog=bump(f,100,120,144,164);if(fog>.05)for(const[x,r,v]of[[-8,7,1],[4,9,0],[20,6,1],[50,7,1],[66,9,0],[80,7,1]]){const u=x+3*wave(f+x*4,1);part(d,l=>ell(l,u,57-r*.45*fog,r*fog,
r*.55*fog),["#c6d3e6","#eaf1f9",WHITE],{tidy:!1})}f>104&&f<160&&says(d,4,-4,"I AM THE BRIDGE",Math.min(ramp(f,104,109),1-ramp(f,155,160)),-1)}});const FALLEN=(d,x,y,a)=>inFrame(x,y,
a,0,0,()=>{part(d,l=>rect(l,6,-40,6,12),BRK,{tidy:!1}),part(d,l=>rect(l,-15,-24,30,24),["#a9a08c","#e0d8c2","#f8f3e4"],{tidy:!1});for(let i=0;i<4;i++)rect(d,-14,-20+i*5,28,1,"#c4bb\
a4");part(d,l=>poly(l,[[-19,-23],[0,-38],[19,-23]]),["#4a5a80","#6d82b0","#94a8d4"],{tidy:!1}),rect(d,-11,-15,8,15,"#7d1f1a"),rect(d,-5,-8,1,2,"#ffd84d"),rect(d,3,-17,8,8,"#23435a"),
rect(d,6,-17,1,8,"#f8f3e4"),rect(d,3,-14,8,1,"#f8f3e4")}),RUBY=(d,x,y,f)=>{x=Math.round(x),y=Math.round(y),rect(d,x,y-2,5,3,"#d62f4f"),rect(d,x,y-2,2,1,"#ff8fa3"),f%14<3&&raw(d,x+3,
y-2,WHITE)},LEG4=[-19,-12,-5,2];add("oz",EGG,"Four red shoes",{len:208,once:1,keep:1,pose:f=>{const c=[104,118,132].reduce((a,s)=>a+bump(f,s,s+3,s+5,s+8),0),up=bump(f,146,156,164,172),
r=f>146&&f<174?ramp(f,146,174):0,put2=bump(f,68,72,86,92);return{dx:16*go(f,0,12)*(1-go(f,176,194)),...f<12||f>176&&f<194?mul(steps(f,1,12,3),1):{},...c>.01?{f1x:3.6*c,f2x:1.2*c,f3x:-1.2*
c,f4x:-3.6*c}:{},sq:.14*bump(f,25,27,29,36)-.06*c-.05*put2,dy:-4*arc(ramp(f,25,33))-14*up,lean:10*Math.sin(r*TAU*2),face:r?Math.cos(r*TAU*2):f>98&&f<146?0:.7,lx:f<98?-1:0,ly:f<26?-1:
f>46&&f<140?1:0,eye:f<22?"open":f<46?"wide":f<62?"half":f<86?"open":f<142?"happy":f<174?"shut":f<190?"wide":"calm",noshadow:up>.1}},bg:(d,f)=>{const fall=ramp(f,14,25),out=ramp(f,140,
166),y=f<25?lerp2(-60,50,fall*fall):lerp2(50,-90,out*out);if(!(f<14||out>=1)){if(f>=25){const h=Math.round(6*(1-go(f,92,100)));for(const[i,x]of LEG4.entries())for(let j=0;j<h;j++)rect(
d,x+1+(f<60&&f%10<5&&i%2,0),50+j,3,1,j%2?INK:"#f4f1ff")}FALLEN(d,-7,y,f<25?.2*Math.sin(f/2):.05+out*9)}},fx:(d,f,P)=>{for(const[i,x]of LEG4.entries()){const t=ramp(f,62+i*6,73+i*6),
a=x,b=HIPS[i][0]+(P[`f${i+1}x`]||0)+P.dx,end=ramp(f,198,206);if(f<25||end>=1)continue;const[u,v]=[lerp2(a,b,t),lerp2(56,FLOOR+(P[`f${i+1}y`]||0)+P.dy,t)-24*arc(t)];(t<1||!P.rot)&&RUBY(
d,u,v+(end>.5?1:0),f+i*4)}dust(d,f-25,-8,22),bang(d,f-25,-7,52,14);for(const s of[106,120,134])f>=s&&f<s+8&&star(d,36+P.dx,54,f-s<4?4:2,"#ffd84d");if(f>140&&f<172)for(let i=0;i<7;i++){
const a=f/2.4+i*.9,w=6+i*3.4,y=56-i*8;line(d,-7+Math.cos(a)*w,y,-7+Math.cos(a+1.4)*w,y-1,i%2?"#b9c2d8":"#8f98b4",1.4)}f>176&&f<202&&says(d,18,0,"HOME",Math.min(ramp(f,176,181),1-ramp(
f,196,202)),-1)}}),add("dominos",EGG,"Somebody pushed the first one",{len:96,once:1,keep:1,pose:f=>{const r=go(f,10,24),b=go(f,68,84),a=1.571*r*(1-b);return{rot:a,dy:Math.abs(a)>.02?
settle(a):0,face:f<10?.6:0,lx:f<20?-1:0,a1y:-4*bump(f,0,5,10,16),eye:f<26?"wide":f<70?"half":"calm"}},fx:(d,f)=>{if(bang(d,f-10,14,34,9),f>24&&f<30)for(const s of[-1,1])ell(d,36+s*
(16+f-24),53,3,2.4,DUSTY)}}),add("rave",EGG,"The crabs are gone",{len:144,once:1,keep:1,pose:f=>{const k=bump(f,4,12,130,142),s=wave(f,6);return{dx:9*(Math.floor(f/32)%2?-1:1)*Math.
cos(f%32/32*Math.PI)*-1*k,dy:-2.5*Math.abs(s)*k,...mul({...H1(6,20+4*s),...H2(66,20+4*s)},k),w1:lerp2(-2.9,.3*s,k),w2:lerp2(2.9,.3*s,k),...Object.fromEntries(PHASE.map((p,i)=>[`f${i+
1}y`,-4*k*Math.max(0,Math.sin(TAU*(f/6+p)))])),eye:k>.4?f%32<16?"happy":"shut":"calm",face:0}},fx:(d,f)=>{const k=bump(f,2,12,130,142);if(k>.1)for(const[x,i]of[[-6,1],[78,3]])baby(
d,x+(x<0?-34:34)*(1-k),55,f+i*3,{kind:i,up:3*Math.abs(wave(f,6)),arms:1,happy:1})}});const seal=d=>{for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(d[i]||!d[i-1]||!d[i-
W])continue;const right=d[i+1],below=d[i+W];right&&below?d[i]=INK:below&&d[i+2]&&d[i+1+W]&&d[i+1-W]?d[i]=d[i+1]=INK:right&&d[i+W+1]&&d[i+W-1]&&d[i+2*W]&&(d[i]=d[i+W]=INK)}return d},
LONG=["bricks","laptop","tome","book","clay","plank","cable","plug","cord","bank","gone","umbrella"];for(const k in ITEMS){const fn=ITEMS[k];ITEMS[k]=Object.assign((d,x,y,...a)=>planted(
LONG.includes(k)?SC:1,x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}for(const a of Object.values(A))a.speed&&(a.speed=Math.round(a.speed*.8*1e3)/1e3);const kick=(f,n=8)=>(1-(f%n+n)%n/n)**2,sway=f=>Math.
sin(TAU*f/32),tapping=f=>f%16>7&&f%16<12?arc((f%16-7)/5):0,TONES=["#ffd166","#a9e0ff","#ff9db0","#c3a6ff"],tones=(d,f,spots)=>{for(const[at2,x,y,dir,two,c]of spots){const k=f-at2;k>=
0&&k<31&&art(d,Math.round(x+dir*k*.32+1.8*Math.sin(k/4.5)),Math.round(y-k*.7),two?[".####",".#..#",".#..#","##.##","##.##"]:[".##",".#.",".#.","##.","##."],{"#":TONES[c]+(k>28?"55":
k>25?"aa":"")})}},speakers=(d,f,P,k)=>{k<=0||planted(1,...B(P,36,43.2),(x,y)=>{const X=x-14,Y=y-6,open=Math.round(11*k),t=layer(),z=kick(f,16)>.35?1:0;part(t,l=>rect(l,X,Y,28,11),[
"#2b2836","#3b3849","#4d4a60"],{tidy:!1});for(const s of[0,1]){const cx=X+(s?22.5:4.5),cy=Y+5;ell(t,cx,cy,4.4,4.4,"#a9abba"),ell(t,cx,cy,3.6,3.6,"#17131f"),ell(t,cx,cy,2.1+z*.9,2.1+
z*.9,"#5a5b67"),ell(t,cx,cy,1+z*.5,1+z*.5,"#c3c6d4"),rect(t,cx-1,cy-1,1,1,"#ffffff")}rect(t,X+10,Y+1,8,5,"#ffe9a0"),rect(t,X+11,Y+2,6,2,"#17131f");for(const s of[0,1])rect(t,X+11+s*
4+(Math.floor(f/4)+s)%2,Y+2+Math.floor(f/8)%2,1,1,"#ffffff");rect(t,X+11,Y+5,6,1,"#d6573a");for(let i=0;i<4;i++){const n=clamp(Math.round(3*[kick(f,16),kick(f+8,16),kick(f),kick(f+
4)][i]),1,3);for(let j=0;j<3;j++)rect(t,X+10+i*2,Y+9-j,1,1,j<n?j>1?"#ff5d73":"#5de08a":"#17131f")}const low=Y+11-open+OY;t.forEach((c,i)=>{const r=i/W|0;c&&r>=low-(k>=1?1:0)?d[i]=c:
c&&r===low-1&&(d[i]=INK)})})},bagged=o=>/postie/.test(o?.outfit),LIFT=5.4;add("tunes","Listening to music","Has loudspeakers built in",{len:64,keep:1,pose:f=>{const k=kick(f,16),s=tapping(
f);return{sq:.06*k,fat:.02*k,lean:1.6*sway(f),a1y:-3-3*s,a2y:-3-3*s,face:0,eyesUp:LIFT,eye:f>40?"happy":"half"}},onHead:(l,X,f,P,o)=>{bagged(o)&&speakers(l,f,P,1)},bg:(d,f)=>tones(
d,f,[[0,22,26,-1,0,1],[16,48,26,1,1,0],[32,26,26,-1,1,2]]),fx:(d,f,P,o)=>{bagged(o)||speakers(d,f,P,1);for(const s of[0,1]){const g=f%16-8,[x,y]=palm(P,s);snaps(d,g,x+(s?2:-2),y-3)}},
intro:{len:28,pose:f=>{const p=bump(f,0,6,12,18);return{face:.3-.3*go(f,0,6),sq:.05*bump(f,3,6,7,10),ly:f<18?1:0,eyesUp:LIFT*go(f,5,14),eye:f>3&&f<6?"mad":f>20?"half":"open",a1y:-4*
p-3*go(f,18,27),a2y:-4*p-3*go(f,18,27)}},onHead:(l,X,f,P,o)=>{bagged(o)&&speakers(l,12,P,go(f,7,20))},fx:(d,f,P,o)=>{bagged(o)||speakers(d,12,P,go(f,7,20))}}}),add("nod","Listening\
 to music","Clicks along",{len:64,pose:f=>{const s=tapping(f);return{by:1.1*kick(f),lean:4*sway(f),a1y:-5-2*s,a1x:-1,a2y:0,w1:-2.6,eye:f>40?"happy":"half"}},bg:(d,f)=>tones(d,f,[[0,
26,26,-1,0,0],[32,46,26,1,1,1]]),fx:(d,f,P)=>{const[x,y]=palm(P,0);snaps(d,f%16-9,x-2,y-3)}});const YOURS="While you type",line2=f=>lerp2(-1,1,ramp(f%48,4,40))*(1-go(f%48,42,47))-go(
f%48,42,47);add("mind",YOURS,"Lifts a pincer at every new line",{len:96,pose:f=>({by:5.5,lean:1.5*wave(f,1),...breathe(f),...H1(12-3*bump(f%48,35,39,42,47),48-20*bump(f%48,35,39,42,
47)),...H2(60,48),ly:1,lx:line2(f),face:0,eye:f>84&&f<88?"shut":"calm"})}),add("well",YOURS,"Clicks, done",{len:32,once:1,pose:f=>{const k=bump(f,0,7,22,31);return{a1x:-4*k,a1y:-22*
k-(f>10&&f<14?1:0),w1:lerp2(-2.9,0,k),sq:.05*bump(f,9,11,12,16),eye:f>9&&f<24?"happy":"calm"}}});const TRAY=f=>(d,_,P)=>{part(d,l=>rect(l,25,40.8,22,6),["#1d2233","#2f3750","#59648\
c"],{tidy:!1});for(let i=0;i<9;i++)for(let j=0;j<2;j++)rect(d,25+1.6+i*2.35+j*.6,40.8+1.2+j*2.4,1,1,f>=0&&(Math.floor(f/6)*5+2)%18===i+j*9?"#ffd45e":"#8fa0d8")},TRAYS=f=>{const a=tap(
f,12),b=tap(f+6,12);return{drawer:1,...H1(29+Math.floor(f/12)%2*2,39+2*a),...H2(43-Math.floor((f+6)/12)%2*2,39+2*b),z1:1,z2:1,w1:-2.7,w2:2.7,low:1,face:0,ly:1,by:0}};add("types",YOURS,
"Pulls out his keyboard drawer",{len:96,keep:1,pose:f=>({...TRAYS(f),lx:line2(f),eyesUp:3,eye:f>84&&f<88?"shut":"calm"}),inside:(d,f,P)=>TRAY(f)(d,f,P),intro:{len:16,pose:f=>{const T=TRAYS(
0);return{...glide(f,[0,{}],[4,{}],[15,{...T,drawer:0}]),drawer:keys(f,[1,0],[9,1]),z1:1,z2:1,low:1,ly:1}},inside:(d,f,P)=>TRAY(-99)(d,f,P)}});const fpsOf=id=>A[id].fps||FPS,ANIMS=Object.
keys(A),inLen=id=>(A[id]?.item?28:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!=="gone"?28:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-
(inHand&&A[id].item?28:0)+A[id].len*cycles,ASIDE=9,GAZE=(P,{k,x,y})=>{P.face=lerp2(P.face,clamp(-x,-.95,.95),k),P.lean+=6*x*k,P.sq+=.08*y*k,P.a1y+=2*y*k,P.a2y+=2*y*k},inHandAt=(a,g,o)=>{
const P={...REST,...a.pose(g,o)},l=layer();P.o=o,still(()=>a.flies?a.fx(l,g,P,o):a.held(l,g,P,o));let x0=W,x1=0,y1=0;return l.forEach((c,i)=>{c&&(x0=Math.min(x0,i%W),x1=Math.max(x1,
i%W),y1=Math.max(y1,i/W|0))}),{l,P,x:UX((x0+x1)/2-OX),y:UY(y1-OY),palm:palm(P,0)}},moved=(d,{l,dx,dy})=>{for(let y=Math.max(0,dy);y<Math.min(H,H+dy);y++)for(let x=Math.max(0,dx);x<
Math.min(W,W+dx);x++){const c=l[(y-dy)*W+x-dx];c&&(d[y*W+x]=c)}},turnTo=(a,b,k)=>lerp2(a,b-Math.round((b-a)/TAU)*TAU,k),fetch=(a,k,g,P,o)=>{const h=inHandAt(a,g,o),low=go(k,.48,1),
was={...P},it=pull({...a,at:[11,46]},Math.min(k,.5),P,1),q=h.P,[u,v]=palm(P,0),far=bump(k,0,.12,.5,.72);if(k>.5){P.lx=0,P.ly=0,P.drawer=bump(k,0,.01,.5,.64);for(const n of["lean","\
sq","face"])P[n]=lerp2(P[n],was[n],low)}if(P.a1x=lerp2(P.a1x,q.a1x,low),P.a1y=lerp2(P.a1y,q.a1y,low)+clamp(56-h.y,0,8)*arc(low),P.w1=turnTo(P.w1,aim(q,0),low),P.z1=low>.97?q.z1:1,P.
free=low>.97?q.free:0,P.low=1-low,low>.5?P.under=q.under:delete P.under,k>.5){const s=H2(46,47),e=1-far;P.a2x=lerp2(s.a2x,q.a2x,e),P.a2y=lerp2(s.a2y,q.a2y,e),P.w2=turnTo(1.5*Math.PI,
q.w2??2.9,e),P.z2=e<1?1:q.z2,e===1&&q.w2===void 0&&delete P.w2}const[px,py]=palm(P,0),x=k<.3?it.x:px+lerp2(it.x-u,h.x-h.palm[0],low),y=k<.3?it.y:py+lerp2(it.y-v,h.y-h.palm[1],low);
return{x,y,inside:it.inside&&k<.5,beak:k>=.44,l:h.l,dx:Math.round((x-h.x)*.8),dy:Math.round((y-h.y)*.8)}};function posed(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};
o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,k=1;P.o=o,a.item&&o.inHand&&(f+=28);const there=o.lying||o.inHand,S=a.item?28:0,I=a.intro?.len||0,E=a.outro?.
len||0,end=S+I+L*n;f=Math.max(0,f),f<S?(phase="in",k=f/28):f<S+I?(part2=a.intro,g=f-S):f<end?g=f-S-I:f<end+E?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E+1)/28)):
g=f-S-I-E;const U=!I&&!E&&a.up,last=S+L*(n-1),from=o.cut===void 0?U?.[1]??0:Math.min(U?.[1]??0,L),way=U&&(f<S+U[0]&&!there?"in":f>=last+from?"out":""),done=f-last-from;if(way&&(phase=
way,g=way==="in"?Math.max(0,f-S):o.cut??Math.min(L-1,f-last),k=way==="in"?f/(S+U[0]):Math.max(0,1-done/(L-from+S-1))),way){const q={...REST,...a.pose(g,o)},m=way==="in"?go(f,S*.5,S):
1-go(done,L-from,L-from+S*.5);Object.assign(P,q);for(const key in REST)P[key]=lerp2(REST[key],q[key],m);it=fetch(a,k,way==="in"?U[0]:o.cut??U[1],P,o)}else if(phase==="loop"){if(g=part2!==
a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,part2.pose(g,o)),part2===a.outro&&E&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)P[key]=lerp2(q[key],
P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)P[key]=lerp2(REST[key],
q[key],m);P.sit=q.sit,it=pull(a,k,P,m)}P.eye||(P.eye=phase==="loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.gaze&&GAZE(P,o.gaze);
const before=phase==="loop"?{...REST,...part2.pose(a.once||part2!==a?Math.max(0,g-2):(g-2+L)%L,o)}:P;if(P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-
(before.dy+before.hy))*.6,-4,4),phase==="loop")for(let n2=-ASIDE;n2<=ASIDE;n2++){const h=a.once?g+n2:(g+n2+L)%L,q=h>=0&&h<L&&a.pose(h,o);q&&(q.show||q.bare)&&(P.clear=Math.max(P.clear,
ease(1-Math.max(0,Math.abs(n2)-1)/ASIDE)))}return P._={id,g,f,phase,it,k,part:part2,age:f-S,left:total(id,n)-1-f},P}const FAR=6,away=(P,i)=>P.noarms||P[i?"gone2":"gone1"];function poseAt(id,f,o={}){
const P=posed(id,f,o),T=total(id,o.cycles||1,o.inHand),near=new Map([[0,P]]),at2=n=>(near.has(n)||near.set(n,f+n<0||f+n>=T?null:posed(id,f+n,o)),near.get(n));P.steady=[0,1].map(i=>{
let x=0,y=0;for(let n=-3;n<3;n++){const p=at2(n),q=at2(n+1);if(!p||!q||away(p,i)||away(q,i))continue;const[a,b]=hand1(p,i),[c,e]=hand1(q,i),r=Math.hypot(c-a,e-b);if(r<=FAR)continue;
const m=r>14?3:2,k2=(1-FAR/r)*(ease(clamp((m-.5-n)/(2*m)))-(n<0?1:0));x+=(c-a)*k2,y+=(e-b)*k2}return x||y?[x,y]:null});const{it,k,phase}=P._,by=P.steady[0];return by&&it&&phase!=="\
loop"&&k>=.3&&(k<.84||it.l)&&(it.x+=by[0],it.y+=by[1],it.l&&(it.dx=Math.round(it.dx+by[0]*.8),it.dy=Math.round(it.dy+by[1]*.8))),P}const HANDED=["drums","drums-wait","call","teach",
"crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),GRAIN=[
0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],TOP2=6,soft=(now,was)=>{for(let y=0;y<TOP2;y++)for(let x=0;x<W;x++){const i=y*W+x;now[i]!==was[i]&&now[i]&&(y+.5)/TOP2<(GRAIN[(y&3)*4+(x&3)]+
1)/17&&(now[i]=was[i])}},peeping=(d,P,grip2)=>{const l=layer(),k=Math.round(P.sunk)*W,end=(56+OY)*W;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip2&&still(()=>grip2(l)),l};
function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P._,a=A[P._.id],q=P._.part,own2=!!it?.l,now=phase==="loop"||own2&&f>=28&&g<a.len-1,size=sizeOf(a,P,o),props=fn=>{const was=d.
slice();if(size>=1)fn(d);else{const t=layer();fn(t),pieces(d,t,size)}soft(d,was)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing2=l=>still(()=>{if(it?.l)return it.size!==
0&&moved(l,it);it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y)}),him=(l,w)=>figure(l,P,{...o,f,held:own2?it.beak?thing2:null:now&&q.held?l2=>still(()=>{if(size>=
1||o.coming!==void 0&&a.item)return q.held(l2,g,P,o);const t=layer();q.held(t,g,P,o),pieces(l2,t,size)}):it?.beak?thing2:null,inside:it?.inside?thing2:now&&q.inside?l2=>still(()=>q.
inside(l2,g,P,o)):null,onHead:now&&q.onHead?(l2,X)=>q.onHead(l2,X,g,P,o):null,behind:it?.under?thing2:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),body2=layer();P.zoom<1?grow(body2,P.zoom,
36+P.dx,43+P.dy,him):him(body2),seal(body2).forEach((c,i)=>{c&&(d[i]=c)}),it&&!it.under&&!it.beak&&!it.inside&&it.size!==0&&grow(d,it.size??1,it.x,it.y,thing2),now&&q.fx&&!(own2&&a.
flies)&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,36+P.dx+(P.sx||0),Math.max(5,23+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.post&&!o.nopost?q.post(d,g,P,o):
d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under2=layer(),over2=layer();if(phase==="loop"?
(q.bg?.(under2,g,P,o),q.mid?.(under2,g,P,o),q.fx?.(over2,g,P,o),q.held?.(over2,g,P,o)):it?.l?it.size!==0&&moved(over2,it):it&&it.size!==0&&ITEMS[phase==="out"&&a.back||a.item](over2,
it.x,it.y),phase==="loop"&&q.post){const p={...P},was=render(p,{...o,nopost:1});q.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over2[i]=c)})}const none=layer();return soft(
under2,none),soft(over2,none),[under2,over2]},draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(W,H);for(let i=0;i<d.
length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>
7?parseInt(c.slice(7,9),16):255}x.putImageData(img,0,0)};class Mascot{constructor(canvas,opts={}){this.canvas=canvas,canvas.width=W,canvas.height=H,this.opts=opts,this.still=opts.still??
matchMedia("(prefers-reduced-motion: reduce)").matches,this.onframe=null,this.id="idle",this.t0=performance.now(),this.last=-1,this.o={},this.end=null,this.blend=0;const tick=now=>{
this.raf=requestAnimationFrame(tick),this.step(now)};this.raf=requestAnimationFrame(tick)}play(id,o={}){if(!A[id])throw new Error("No animation called "+id);this.end?.(!1),this.from=
this.pose;const p=this.pose?._;return p&&p.left>5&&id!==this.id&&(this.rest={l:around(this.pose,{...this.opts,...this.o}),n:5}),this.blend=this.pose?6:0,this.id=id,this.o={cycles:1,
...o},this.forever=o.cycles===0,this.forever&&(this.o.cycles=1e6),this.t0=performance.now(),this.last=-1,new Promise(r=>{this.end=ok=>{this.end=null,r(ok)}})}look(x,y){this.lx=x,this.
ly=y}step(now){let f=Math.floor((now-this.t0)/1e3*fpsOf(this.id)*(this.opts.speed||1));if(f===this.last||f<0)return;const n=f-this.last;this.last=f;const a=A[this.id],len=total(this.
id,this.o.cycles,this.o.inHand);if(!this.forever&&f>=len){if(a.hold)f=len-1;else{const end=this.end;if(end&&(end(!0),this.end||this.last===-1))return;f=a.once?len-1:f%len}a.hold&&this.
end?.(!0)}const o={...this.opts,...this.o};this.lx!==void 0&&(o.lx=this.lx,o.ly=this.ly);const P=poseAt(this.id,this.still?inLen(this.id)?inLen(this.id)+20:a.once?Math.min(20,a.len-
1):20:f,o);if(this.blend>0&&this.from&&!this.still){const t=ease(1-this.blend/7);for(const k in REST){let v=this.from[k];k==="rot"&&(v-=Math.round((v-P[k])/TAU)*TAU),P[k]=lerp2(v,P[k],
t)}this.blend-=1}this.pose=P;const d=render(P,o);if(this.rest&&!this.still){const{l,n:n2}=this.rest;pieces(d,l[0],n2/6,!0),pieces(d,l[1],n2/6),--this.rest.n<1&&(this.rest=null)}paint(
this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const kit2={as,turned:inFrame,clayOf,SIZE:.8,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,
still,lerp:lerp2,ease,clamp,wave,ITEMS,whole,steady,cell,frame:(id,f,o={})=>{const was=o.from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){
const e=ease(k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/TAU)*TAU),P[key]=lerp2(v,P[key],e)}}if(k<1){was.P.shades&&!P.shades&&(P.shades=was.P.
shades*(1-k)),was.P.birdshades&&k<.6&&(P.birdshades=1);const w=was.P.wig;w&&!P.wig&&(P.wig=(d2,X,front)=>{const[u,v]=at(X(26),20);grow(d2,1-k,u,v,l=>w(l,X,front))})}const last=was?.
P?._.id,d=render(P,k<1&&last!==id&&!(HANDED.includes(last)&&HANDED.includes(id))?{...o,coming:k}:o);return k<1&&was.P._.left>5&&was.P._.id!==id&&(was.rest??=around(was.P,was.o),pieces(
d,was.rest[0],1-k,!0),pieces(d,was.rest[1],1-k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop:fn=>{const l=layer();fn(l);let x0=W,y0=H,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;
const x=i%W,y=i/W|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*W+x]);return{w:x1-
x0+1,h:y1-y0+1,px}},picture:(w,h,fn)=>{const l=layer(),o=[SX,SY];SX=SY=0,fn(l),[SX,SY]=o;const px=[],a=OX-(w>>1),b=OY-h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+
b)*W+x+a]:null);return{w,h,px}},task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(
d,x-4,y-4,"#8fd6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{
const u=x-2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,
group:A[k].group,once:!!A[k].once}])),introOf:inLen,outroOf:outLen,...EXTRA},things=(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone2=fn=>{const l=layer();
return still(()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone2(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).map(k=>alone2(
l=>q[k](l,g,P,o)))},seams=id=>{const a=A[id],S=a.item?28:0,I=S+(a.intro?.len||0),E=I+a.len;return[S,I,E,E+(a.outro?.len||0)]};kit2.handsAt=(id,f)=>{const P=poseAt(id,f);return[0,1].
map(i=>away(P,i)?void 0:hand0(P,i))};const api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,W,H,OX,OY,FPS,FLOOR,PULL:28,total,draw,things,seams,layer,paint,Mascot,
kit:kit2,tailor};typeof module<"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const rnd=n=>Math.random()*n,smooth=t=>t*t*(3-2*t),
HIGH=42,DUST=["#f2a283","#d97757","#b4553a"],other=(s,id)=>{const q=s.world.together.others(s.pet,!0).find(x=>x.pack.id===id);return q&&s.invite(!0,q)[0]},thing=(id,f)=>{const l=own.
draw(id,f);return kit.crop(q=>l.forEach((c,i)=>{c&&(q[i]=c)}))},leap=async(s,x,y,high,ms=520)=>{const p=s.pet,a=p.x,b=p.y;Math.abs(x-a)>2&&(p.dir=x<a?-1:1),s.show(a,b),s.set("divin\
g"),await s.carry(ms,t=>{p.x=lerp(a,x,t),p.y=lerp(b,y,t)-high*4*t*(1-t)})},clear=(s,a,b)=>{const l=s.invite(),[c,d]=[s.ground.x0,s.ground.x1];for(const g of l){const q=g.pet,h=q.half+
6*s.u;if(q.key!==s.pet.key||q.x+h<a||q.x-h>b)continue;const left=a-h>c+h,right=b+h<d-h,x=left&&(!right||q.x<(a+b)/2)?a-h:right?b+h:q.x;g.do(async z=>{await z.walk(x,"run"),z.dir=x<
(a+b)/2?1:-1,z.loop(z.idle())})}return l},SCENES={pyramid:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,W=on.x1-on.x0,N=W>230*u?4:3,half=N*9*u,side=p.x>(on.x0+on.x1)/2?1:-1,c=s.
inside((on.x0+on.x1)/2-side*10*u,half+14*u),spots=[],built=[];for(let r=0;r<N-1;r++)for(let i=0;i<N-r;i++)spots.push([c+(i-(N-r-1)/2)*18*u,y-r*10*u]);const all=clear(s,c-half-70*u,
c+half+60*u);await s.walk(s.inside(c+side*(half+38*u),p.half+4)),p.dir=-side,s.set("clang"),s.say("Left a bit. No, the other left.",2600);const pic=thing("stone"),from=-side,lay=async([
x,foot],i)=>{await s.wait(i*430);const x0=from<0?Math.min(on.x0-24*u,c-half-60*u):Math.max(on.x1+24*u,c+half+60*u),x1=c+from*(half+14*u),low2=y-6*u,back=from<0;await s.actor("haul",
Math.max(700,Math.abs(x1-x0)/(95*u)*1e3),t=>({x:lerp(x0,x1,t),y:low2,flip:back,fade:Math.min(1,t*8)})),s.actor("mate",1500,t=>({x:lerp(x1+from*15*u,x0,t),y:low2,flip:!back,fade:Math.
min(1,(1-t)*8)})),await s.actor("stone",360,t=>({x:lerp(x1,x,t),y:lerp(low2+u,foot-5*u,t)-26*u*4*t*(1-t)})),built.push([s.prop(pic,x,foot,"pxm-back"),x,foot]),s.shake(2)};await s.all(
spots.map(lay));const top=y-(N-1)*10*u;s.set("proud"),await s.wait(700),await leap(s,c,top,34*u),s.shake(4),s.burst(c,top,DUST,12,50,2*u),s.set("proud"),s.say("And I am the last st\
one.",2600),await s.wait(2500),s.set("stare");for(let i=0;i<3;i++)s.shake(3),await s.wait(330);const door=built[Math.floor(N/2)-(N%2?0:1)],dx=door[1];door[0].away(0),s.box(dx-8*u,y-
10*u,16*u,10*u,"background:#2a2230").el.classList.add("pxm-back"),s.burst(dx,y-5*u,["#b98f55","#e3bd80","#f6dcaa"],18,60,2*u);for(const g of all)g.do(x=>x.act("scared"));s.set("sca\
red");const out=c-side*(half+16*u);await s.actor("mummy",1700,t=>({x:lerp(dx,out,t),y:y-9*u,flip:out>dx,size:Math.min(1,.7+t)})),s.say("Nobody told me that it was taken.",2600);const flees=(async()=>{
await leap(s,c+side*(half+30*u),y,26*u,460),s.land(on,p.x),await s.walk(s.inside(p.x+side*50*u,p.half+4),"flee"),p.dir=-side,s.set("scared")})();await s.actor("mummy",700,t=>({x:lerp(
out,c,t),y:lerp(y-9*u,top-9*u,t)-30*u*4*t*(1-t),flip:out<c}));const king=s.prop(thing("throne"),c,top);s.shake(3),await flees,await s.wait(1500),s.set("stare"),s.quake(.5);const H=(N-
1)*10*u+20*u;let low=0;await s.carry(2200,t=>{low=H*t;for(const[q,x,foot]of built)q.at(x,foot+low,Math.max(0,foot+low-y));king.at(c,top+low,Math.max(0,top+low-y))}),s.say("Four tho\
usand years, and he still pays no rent.",3200),await s.play("stare")},claw:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,side=s.side(110*u);p.dir=side,(side>0?on.x1-p.x:p.x-on.x0)<
110*u&&await s.walk(s.inside((on.x0+on.x1)/2-side*50*u,p.half)),clear(s,Math.min(p.x-24*u,p.x+side*92*u),Math.max(p.x+24*u,p.x+side*92*u));const small=[0,1].map(i=>s.little({x:s.inside(
p.x+side*(44+i*30)*u,12*u),look:i+1}));s.set("stare"),await s.all(small.map(l=>l.rise()));for(const l of small)l.dir=-side,l.set("happy");const high=Math.max(y-118*u,30*u),mid=p.x+
side*40*u,jaws=[thing("clawopen"),thing("clawshut")],at={x:mid,y:high,lies:0};let shut=0,now2=-1,tool,click=null,on2=!0;s.line("#3a3f55",1.5*u,()=>on2?[at.x,-4,at.x,at.y-24*u]:null),
s.tick(()=>on2?(now2!==shut&&(now2=shut,tool?.away(0),tool=s.prop(jaws[shut],at.x,at.y,"pxm-front"),tool.el.classList.add("pxm-press"),tool.el.onclick=()=>click?.()),tool.at(at.x,at.
y),!0):!1),s.say("It is coming. Look happy.",2400);let caught=[],goes=0;const slide=async(ms,x1,y1)=>{const a=at.x,b=at.y;await s.carry(ms,t2=>{at.x=lerp(a,x1,smooth(t2)),at.y=lerp(
b,y1,smooth(t2))})};for(;goes<3&&caught.length<2;goes++){let picked=!1;const aim=small.find(l=>!caught.includes(l)),t0=performance.now(),chosen=new Promise(ok=>{click=()=>{picked=!0,
ok()}}),swing=t2=>mid+62*u*Math.sin((t2-t0)/620+goes);let going=!0;s.tick(t2=>going?(at.x=swing(t2),t2-t0>3600&&Math.abs(at.x-aim.x)<3*u&&click(),!picked):!1),await s._(chosen),going=
!1,click=null;const x=at.x,hit=small.find(l=>!caught.includes(l)&&Math.abs(l.x-x)<13*u);if(hit&&(at.x=hit.x),await slide(560,hit?hit.x:x,y-3*u),shut=1,s.shake(2),await s.wait(260),
!hit){s.say(Math.abs(x-p.x)<24*u?"Careful. I am not a prize. Not yet.":"It has chosen the floor.",2200),await slide(600,x,high),shut=0;continue}caught.push(hit),hit.set("happy");const a=at.
y;await s.carry(900,t2=>{at.y=lerp(a,-30*u,smooth(t2)),hit.lift=Math.max(0,y-at.y-3*u)}),hit.canvas.style.visibility="hidden",await s.wait(200),shut=0,at.x=mid,await slide(500,mid,
high),caught.length<2&&s.say("He goes to a better place.",2200)}s.set("proud"),s.say("My turn.",1800),await s.wait(700);const t=y-14*u;await slide(700,p.x,high),await slide(620,p.x,
t),s.shake(3),s.set("diving"),await s.wait(350),s.show(p.x,y);for(const k of[7,3,11]){const a=at.y-t;await s.carry(330,q=>{const v=lerp(a,-k*u,q);at.y=t+v,p.y=y+v}),await s.wait(120)}
s.set("scared");{const a=at.y-t;await s.carry(180,q=>{const v=lerp(a,0,q*q);at.y=t+v,p.y=y+v})}s.land(on,p.x),s.quake(1.1),shut=0;const x2=p.x+side*36*u;on2=!1,tool.away(0);const wreck=s.
prop(jaws[0],p.x,t,"pxm-front");await s.carry(420,q=>wreck.at(lerp(p.x,x2,q),lerp(t-10*u,y,q*q)-20*u*4*q*(1-q))),s.burst(x2,y-8*u,["#a9b0c6","#e0393f","#ffd84d"],24,90,2*u),s.set("\
stare"),await s.wait(500),await s.all(caught.map(async(l,i)=>{await s.wait(i*260),l.x=s.inside(p.x-side*(40+i*26)*u,12*u),l.canvas.style.visibility="",await s._(l.over(520,q=>{l.lift=
lerp(y,0,q*q)})),l.lift=0,l.set("happy"),s.shake(2)})),s.say(caught.length?"I weigh more than the machine. Everybody is free.":"I weigh more than the machine.",3600),await s.play("\
proud")},rave:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,W=on.x1-on.x0,side=s.side(60*u);s.shade(.55);let lit=!0;const H=Math.min(y,230*u),beams=["#ff3d9a","#4de3ff","#ffe14d",
"#7dff5b"].map((c,i)=>{const b=s.box(0,0,46*u,H*1.15,`background:linear-gradient(${c}aa,${c}00);clip-path:polygon(47% 0,53% 0,100% 100%,0 100%);transform-origin:50% 0;mix-blend-mod\
e:screen;opacity:0;transition:opacity .4s`);return b.el.classList.add("pxm-back"),b}),t0=performance.now();s.tick(t=>(beams.forEach((b,i)=>{b.el.style.opacity=lit&&Math.floor((t-t0)/
480+i)%4!==3?1:0,b.el.style.transform=`translate(${on.x0+(i+.5)/4*W-23*u}px,${y-H}px) rotate(${.5*Math.sin((t-t0)/700+i*1.7)}rad)`}),!0));const guests=s.invite(),n=Math.max(2,Math.
min(7,Math.floor(W/(46*u)))),small=[];for(let i=0;i<n;i++){const x=on.x0+(i+.5)/n*W;Math.abs(x-p.x)>38*u&&!guests.some(g=>Math.abs(g.pet.x-x)<g.pet.half+12*u)&&small.push(s.little(
{x,look:i}))}for(const g of guests)g.do(x=>x.loop(x.pick("party")));s.all(small.map(async(l,i)=>{await s.wait(i*160),await s._(l.rise()),l.set("happy")})),await s.play("rave"),lit=
!1,s.shade(.3);for(const g of guests)g.do(x=>x.loop(x.idle()));const last=small.sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];for(const l of small)l!==last&&l.set("resting");
if(!last)return s.play("sulk");s.set("stare"),p.dir=last.x<p.x?-1:1;const spot=s.box(last.x-24*u,y-70*u,48*u,70*u,"background:linear-gradient(#fff6c800,#fff6c866);clip-path:polygon\
(40% 0,60% 0,100% 100%,0 100%)");await s.wait(1300);for(const l of small)l!==last&&(l.duck(),await s.wait(140));s.say("The music has stopped.",2300),await s.wait(2500),s.say("He ha\
s not noticed.",2e3),await s.wait(1900),s.say("Fine. One more.",2e3),s.shade(0),spot.away(400),await s.play("dance")},dominos:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,from=p.
x>(on.x0+on.x1)/2?-1:1,start=from<0?on.x0:on.x1,gap=17*u,pic=thing("domino"),row=[],d=-from;p.dir=-d,s.set("stare");const near=p.x+from*(p.half+5*u),n=Math.min(26,Math.max(3,Math.floor(
(Math.abs(near-start)-8*u)/gap))),first=near+from*(n-1)*gap,after=Math.min(22,Math.max(0,Math.floor((Math.abs((from<0?on.x1:on.x0)-p.x)-p.high*1.05)/gap))),guests=s.invite().filter(
g=>g.pet.key===p.key),taken=x=>guests.some(g=>Math.abs(g.pet.x-x)<g.pet.half+7*u),put=x=>{if(taken(x))return null;const it=s.prop(pic,x,y,"pxm-back");it.x=x,row.push(it),it.el.style.
transformOrigin=(d>0?100:0)+"% 100%";const pose=a=>{it.el.style.transform=`translate(${it.x-pic.w*u/2}px,${y-pic.h*u}px) rotate(${d*a}rad)`};return it.pose=pose,pose(0),it},before=[],
behind=[];for(let i=0;i<n;i++)before.push(put(first-from*i*gap)),(!(n+after>12)||i%2)&&await s.wait(70);for(let i=0;i<after;i++)behind.push(put(p.x+d*(p.high*1.02+i*gap))),i%2&&await s.
wait(60);s.say("Do not touch anything.",2200),await s.wait(1700);const small=s.little({x:s.inside(first+from*16*u,10*u),look:1});await s._(small.rise()),small.dir=d,await s.wait(400),
small.set("happy"),await s.wait(500);const LEAN=1.13,down=new Set,tip=(it,x,end)=>{for(const g of guests)!down.has(g)&&(x-g.pet.x)*d>-g.pet.half&&(down.add(g),Math.abs(g.pet.x-x)<60*
u&&g.do(z=>z.act("faint")));if(!it)return;const t0=performance.now();s.tick(t=>{const k=Math.min(1,(t-t0)/330);return it.pose(end*k*k),k<1})};for(let i=0;i<n;i++)tip(before[i],first-
from*i*gap,i===n-1?.5:LEAN),i%3===0&&s.world.sounds.effect("knock",{x:p.x}),await s.wait(i>n-4?150:95);const falls=s.play("dominos");await s.wait(1150),s.shake(5);for(let i=0;i<after;i++)
tip(behind[i],p.x+d*(p.high*1.02+i*gap),i===after-1?1.57:LEAN),i%3===0&&s.world.sounds.effect("knock",{x:p.x}),await s.wait(85);await falls,p.dir=from,s.set("stare"),await s.wait(500),
s.say("Who was that?",1800),await s.wait(1200),small.set("resting"),await s.wait(700),small.duck(),await s.wait(900),s.say("It was never anybody.",2600),await s.play("sulk")},army:async s=>{
const p=s.pet,u=s.u,on=s.ground,back=p.x,T=6400;s.shade(.35),s.set("stare"),await s.wait(300);const n=Math.max(3,Math.min(7,Math.floor(s.w/(64*u)))),odd=1+Math.floor(rnd(n-2));for(const[
row,z]of[[1,.8],[0,1]])for(let i=0;i<n;i++){const x=(i+.5+(row?.5:0))/(n+.5)*s.w;if(Math.abs(x-p.x)<(row?38:52)*u)continue;const mine=!row&&i===odd;s.actor(mine?"peek":"off",T,t=>({
x,y:on.y-(HIGH+row*16)*u*z+60*u*(1-smooth(Math.min(1,t*9)))+60*u*smooth(Math.max(0,t*9-8)),fade:(row?.75:1)*Math.min(1,t*12,(1-t)*12)}),{colour:"sand",outfit:"plain"},z)}await s.wait(
1500),s.set("sneak"),await s.walk(s.inside(back+s.side()*9*u),"sneak"),s.set("stare"),await s.wait(700),s.say("One of them moved.",2600),await s.play("scared"),await s.wait(600),s.
shade(0),await s.walk(back)},stack:async s=>{const p=s.pet,u=s.u,on=s.ground,side=s.side(130*u);let hits=0,mid=s.inside(p.x+side*78*u,40*u);p.dir=side,s.set("stare"),s.say("Click, \
and it falls. Stack them straight.",3200),await s.wait(500);const TALL=13,n=5,ends=[];let foot=mid;for(let i=0;i<n;i++){let at=null,done;const got=new Promise(ok=>{done=ok}),y=on.y-
(74+i*8)*u,home=mid,swing=t=>home+46*u*Math.sin(t*28+i);s.actor("slab"+i%3,8e3,t=>at={x:swing(t),y},{onclick:q=>(done(q.x),!0)}).then(()=>done(null));const x=await s._(got);if(x===
null)break;const good=Math.abs(x-home)<19*u,floor=on.y-(TALL*hits+6.5)*u,low=good?floor:on.y-6.5*u;await s.actor("slab"+i%3,420,t=>({x,y:lerp(y,low,t*t),turn:good?0:.6*t}),{}),good?
(hits||(foot=x),hits++,mid=x,ends.push(s.actor("slab"+i%3,8e3*(n-i)+2600,t=>({x,y:floor,fade:Math.min(1,(1-t)*16)}),{})),s.shake(3)):s.burst(x,on.y-6*u,DUST,14,60,2*u)}if(hits<4){s.
say(hits?`${hits} of ${n}. I would not live in it.`:"That is not a tower. That is gravel.",3500),await s.play("sulk");return}s.found(),s.burst(mid,on.y-TALL*hits*u,["#ffd45e","#fff\
fff","#f2a283"],24,80,2*u),s.say(hits<n?"Good enough to live in.":Math.abs(mid-foot)<14*u?"Straight. I am moving in.":"It leans. People will come and take pictures.",4e3),await s.play(
"proud")},rival:async s=>{const p=s.pet,u=s.u,here=other(s,"nimbo"),g=here||await s.visit("nimbo");if(!g){s.set("stare"),await s.wait(900),s.say("He is not even here. That is so li\
ke him.",3500),await s.play("sulk");return}const q=g.pet;here&&await s.gather([g],20),p.dir=q.x<p.x?-1:1;const both=(a,b)=>s.all([s.play(a),g.do(x=>x.play(b))]);s.set("stare"),g.do(
x=>x.loop("stare")),await s.wait(1200),s.say("I was here first.",1700),await s.wait(1100),g.do(async x=>{x.say("I was here first.",null,1700)}),await s.wait(1500),await both("stomp",
"thunder"),await both("tall","storm"),s.say("Same time?",1500),await s.wait(1100),s.burst((p.x+q.x)/2,p.y-30*u,["#d97757","#8196f3","#ffffff"],18,60,2*u),await both("dance","dance"),
s.say("This changes nothing.",3e3)},wall:async s=>{s.pet.dir=s.pet.x<s.w/2?-1:1,s.burst(s.pet.x,s.pet.y-20*s.u,DUST,16,60,2*s.u),await s.play("stare"),s.say("Hello, wall. You look \
well.",3500),await s.play("knock")},space:async s=>{s.say("From up there you can see one thing that people built. It was me.",4500),await s.play("dizzy"),await s.play("proud")}},own=PIXEL_MASCOTS.
brick,{kit,COLOURS:SKINS,W:PIC_W,H:PIC_H,OX:LEFT,OY:TOP,FLOOR:GROUND,FPS:RATE,A:ANIM}=own,{lerp}=kit,SNOWY=["beanie","santa","scarf"],LOOKS=own.SLOTS,SOLO=Object.fromEntries([["#b4\
553a","#d97757","#f2a283"],["#b98f55","#e3bd80","#f6dcaa"],["#8a2f28","#c4553f","#e58a70"]].map((c,i)=>["slab"+i,()=>{const l=kit.layer(),u=PIC_W/2-LEFT,v=PIC_H/2-TOP;return kit.whole(
u,v,()=>{kit.part(l,q=>kit.rect(q,u-16,v-5,32,10),c,{tidy:!1});for(const x of[-10,0,10])kit.rect(l,u+x-2,v-2,3,3,c[0])}),l}])),MIDX=PIC_W/2-LEFT,MIDY=PIC_H/2-TOP,alone=fn=>(f=0)=>{
const l=kit.layer();return kit.whole(MIDX,MIDY,()=>fn(l,MIDX,MIDY,f)),l},LIMESTONE=["#b98f55","#e3bd80","#f6dcaa"],LINEN=["#b3a98c","#e6dfc6","#fbf7e8"],STEEL=["#6d748c","#a9b0c6",
"#e2e6f2"],stone=(l,u,v)=>{kit.part(l,q=>kit.rect(q,u-9,v-5,18,10),LIMESTONE,{tidy:!1});for(const[x,y]of[[-5,-1],[3,2],[1,-3]])kit.rect(l,u+x,v+y,2,1,LIMESTONE[0])},mummy=(l,u,v,f,sits)=>{
const h=!sits&&f%8<4?1:0,y=v-h;if(!sits)for(const[x,on]of[[-4,h],[2,!h]])kit.part(l,q=>kit.rect(q,u+x,v+5-(on?1:0),3,4),LINEN,{tidy:!1});kit.part(l,q=>kit.rect(q,u-7,y-8+(sits?3:0),
14,14),LINEN,{tidy:!1});const t=y-8+(sits?3:0);kit.rect(l,u-6,t+4,12,4,"#2a2230");for(const x of[-4,2])kit.rect(l,u+x,t+5,2,f%40<3?1:2,"#ffd84d");for(const[x,b]of[[-6,2],[1,9],[-6,
11]])kit.rect(l,u+x,t+b,6,1,LINEN[0]);kit.part(l,q=>kit.rect(q,u-13,t+7+(sits?2:h),7,3),LINEN,{tidy:!1}),kit.rect(l,u+7,t+10,2,1,LINEN[1]),kit.rect(l,u+9,t+11+h,3,1,LINEN[1])},claw=(l,u,v,o)=>{
for(const s of[-1,1])for(const[k,c]of[[3,kit.INK],[1,STEEL[2]]]){const a=[[u+s*3,v-9],[u+s*(8+5*o),v-6],[u+s*(9+6*o),v+3],[u+s*(3+7*o),v+9]];for(let i=1;i<a.length;i++)kit.line(l,...a[i-
1],...a[i],c,k)}kit.part(l,q=>kit.rect(q,u-5,v-13,10,6),STEEL,{tidy:!1}),kit.rect(l,u-2,v-11,4,2,"#e0393f")};Object.assign(SOLO,{stone:alone(stone),haul:alone((l,u,v,f)=>{kit.baby(
l,u+15,v+6,f,{kind:2,walk:!0}),stone(l,u,v)}),mate:alone((l,u,v,f)=>kit.baby(l,u,v+6,f,{kind:2,walk:!0})),mummy:alone((l,u,v,f)=>mummy(l,u,v,f)),throne:alone((l,u,v,f)=>mummy(l,u,v,
f,!0)),domino:alone((l,u,v)=>{kit.part(l,q=>kit.rect(q,u-4,v-13,8,26),["#b9bccb","#f4f1ea","#ffffff"],{tidy:!1}),kit.rect(l,u-3,v,6,1,"#8d90a5");for(const[x,y]of[[-2,-10],[1,-5],[-2,
-5],[1,-10],[0,6]])kit.rect(l,u+x,v+y,2,2,"#2a2230")}),clawopen:alone((l,u,v)=>claw(l,u,v,1)),clawshut:alone((l,u,v)=>claw(l,u,v,0))});const hats=LOOKS.head.filter(c=>!["rocket","h\
earts","nest","chocbunny","dropped","squirrel","candle"].includes(c));Object.assign(own,{about:"Our take on Claude: a small block of clay, solid in every sense",basedOn:{what:"Clau\
de, and on Clawd, the mascot of Claude Code",owner:"Anthropic"},feet:{x:36+LEFT,y:GROUND+1+TOP},body:{w:34,h:28,over:8,reach:24},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?
SOLO[id](f):kit.frame(id,f,o),intro:kit.introOf,outro:kit.outroOf,hold:id=>ANIM[id]?.up,undo:!0,stands:id=>ANIM[id]?.at&&(36-ANIM[id].at[0])*kit.SIZE,fps:id=>ANIM[id]?.fps||RATE,gaze:{
speed:5,patience:14,turns:!1},peeks:0,states:{idle:["idle","idle","sway","roof","stare"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","click","\
bits","dent","tall","measure","groove","pebble","yawn","sneeze","ball","yoyo"],thinking:["think","ponder","pace"],writing:["work","rush","scribe"],tool:["hammer","drill","read"],subagents:[
"hammer","measure","work"],calling:["clang"],thanks:["party"],compacting:["press","load"],waiting:["wave","clang","ask","knock"],done:["party","dance","proud"],failed:["tantrum","d\
izzy","faint","crack","sulk"],asleep:["sleep","snore"],waking:["wake","stretch"],tap:["hearts","nuzzle","poked"],tickle:["ruffle","pinch"],hungry:["hungry","tummy","beg","melt"],full:[
"full"],kick:["stomp"],growing:["grow"],hello:["wave"],coin:["coin"],meet:["wave","click","nuzzle","dance"],give:["give"],take:["take"],drag:["drag"],shaken:["shaken"],woozy:["wooz\
y"],air:["fall"],land:["land"],music:["drums"],listen:["tunes"],nod:["nod"],mind:["mind"],types:["types"],well:["well"],ready:["drums-wait"],scared:["scared"],slip:["slip"],unmoved:[
"stare"],faint:["down"],revive:["getup"],shout:["clang"],stomp:["stomp"],party:["dance"],leap:["diving"],hero:["heropose"],takeoff:["takeoff"],touchdown:["touchdown"],block:["block"],
sing:["sing"],snip:["snip"],wet:["melt"]},glide:[26,38],pace:{id:"walk",speed:ANIM.walk.speed},moves:Object.fromEntries([["walk",{rate:1.7}],["run",{rate:1.7}],["carry",{rate:1.7}],
["sneak"],["roll",{level:2}],["fly",{rate:1.7,level:3}],["flee",{hidden:!0}],["skate",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),cuts:{play:"ste\
al-wire",bites:[30,46,62],at:[50,29],word:"SNIP",tell:"click"},heavy:.7,insulated:!0,pranks:{unplug:5,block:4,tower:3,campfire:2},foods:[{id:"bread",name:"Loaf of bread",eat:"eat"},
{id:"water",name:"Glass of water",eat:"drink"},{id:"cheese",name:"Cheese",eat:"eat-cheese"},{id:"waffle",name:"Waffle",eat:"eat-waffle"},{id:"soup",name:"Hot soup",eat:"eat-soup"},
{id:"cake",name:"Slice of cake",eat:"eat-cake",rarity:"common"},{id:"lump",name:"Lump of clay",eat:"eat-lump",rarity:"uncommon"}],things:[{id:"bricks",name:"Small bricks",use:"bric\
ks",quick:!0},{id:"weight",name:"Dumbbell",use:"lift",quick:!0},{id:"paint",name:"Pot of paint",use:"paint",quick:!0},{id:"level",name:"Spirit level",use:"measure",quick:!0},{id:"c\
up",name:"Cup of tea",use:"tea",quick:!0},{id:"yoyo",name:"Yo-yo",use:"yoyo",quick:!0},{id:"cactus",name:"Cactus",use:"hug",quick:!0},{id:"ball",name:"Ball",use:"ball",quick:!0},{id:"\
jar",name:"Jar of notes",use:"memo",quick:!0,says:!0},{id:"bowl",name:"Crooked bowl",use:"potter",gives:"friend"},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"book",name:"\
Book",use:"story",quick:!0}],thing:id=>kit.crop(l=>kit.ITEMS[id](l,30,50)),wear:[{id:"plain",name:"Just clay"},{id:"hardhat",name:"Hard hat",rarity:"common"},{id:"cone",name:"Traff\
ic cone",rarity:"common"},{id:"party",name:"Party hat",rarity:"common"},{id:"tophat",name:"Top hat",rarity:"common"},{id:"duck",name:"Rubber duck",rarity:"uncommon"},{id:"chef",name:"\
Chef hat",rarity:"uncommon"},{id:"crown",name:"Crown",rarity:"rare"},{id:"tungsten",name:"Tungsten cube",rarity:"rare"},{id:"bowtie",name:"Bow tie",rarity:"common"},{id:"shades",name:"\
Sunglasses",rarity:"uncommon"},{id:"moustache",name:"Moustache",rarity:"rare"},{id:"medal",name:"Medal",rarity:"rare"},{id:"beanie",name:"Woolly hat",rarity:"common",season:"winter"},
{id:"scarf",name:"Scarf",rarity:"common",season:"winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",auto:!1},{id:"lights",name:"String of lights",rarity:"un\
common",season:"christmas"},{id:"rocket",name:"New Year rocket",rarity:"uncommon",season:"newyear"},{id:"hearts",name:"Two bouncing hearts",rarity:"uncommon",season:"valentine"},{id:"\
nest",name:"Nest with a robin",rarity:"common",season:"spring"},{id:"chocbunny",name:"Bitten chocolate bunny",rarity:"uncommon",season:"easter"},{id:"dropped",name:"Dropped ice cre\
am",rarity:"uncommon",season:"summer"},{id:"squirrel",name:"Squirrel with an acorn",rarity:"common",season:"autumn"},{id:"candle",name:"Dripping candle",rarity:"uncommon",season:"h\
alloween"},{id:"clock",name:"Two minutes to midnight",rarity:"epic",season:"newyear"},{id:"letter",name:"Love letter",rarity:"epic",season:"valentine"},{id:"flowerbox",name:"Window\
 box",rarity:"epic",season:"spring"},{id:"eggs",name:"Box of eggs",rarity:"epic",season:"easter"},{id:"castle",name:"Sandcastle",rarity:"epic",season:"summer"},{id:"crate",name:"Ha\
rvest crate",rarity:"epic",season:"autumn"},{id:"telly",name:"Haunted television",rarity:"epic",season:"halloween"},{id:"chimney",name:"Chimney with a visitor",rarity:"legendary",season:"\
christmas"},{id:"toast",name:"Slice of toast",rarity:"epic"},{id:"blazer",name:"Shopkeeper",rarity:"epic"},{id:"robot",name:"Giant robot",rarity:"epic"},{id:"hero",name:"Shield cap\
tain",rarity:"legendary"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[{id:"clay",name:"Clay"},{id:"sand",name:"Sandstone",rarity:"common"},{id:"sl\
ate",name:"Slate",rarity:"common"},{id:"moss",name:"Moss",rarity:"uncommon"},{id:"berry",name:"Berry",rarity:"uncommon"},{id:"china",name:"Blue china",rarity:"rare"},{id:"coal",name:"\
Glowing coal",rarity:"epic"}].map(c=>({swatch:SKINS[c.id].skin[1],...c})),costume:"hero",hands:{items:kit.ITEMS,rect:kit.rect,at:[0,-1],hook:[0,2],up:!0,whole:kit.whole,cell:kit.cell},
mouth:[5,11],swim:{id:"walk",sinks:!0,after:"melt",say:"I do not float."},watches:{notice:["tall","!"],warn:["wave","$!"],ouch:["dent"],blame:["click","Again?"],gotcha:["stomp","Ah\
a!"],laugh:["ruffle"]},crowd:{claw:"scared",anvil:"scared",jenga:"laugh",shuffle:"dance",rave:"dance",golem:"scared",rubik:"laugh",dominos:"laugh",right:"laugh",tungsten:"scared",bridge:"\
laugh"},shake:{bits:o=>kit.clayOf(o),after:"stare"},slots:LOOKS,slotNames:{neck:"Face and front"},dress:(outfit,colour)=>({outfit,colour}),secrets:[{id:"pyramid",name:"Wonder numbe\
r eight",hint:"One stone was still missing at the top",play:SCENES.pyramid},{id:"jenga",name:"The steady hand",hint:"He only takes one. It is always the wrong one"},{id:"copper",name:"\
One star, bad copper",hint:"The oldest complaint in the world has reached him"},{id:"army",name:"Guarded for two thousand years",hint:"He has a lot of cousins under a field",play:SCENES.
army},{id:"claw",name:"The claw has chosen",hint:"He looks up, and is full of hope",play:SCENES.claw},{id:"rave",name:"The crabs are gone",hint:"Somebody has to keep the beach danc\
ing",play:SCENES.rave},{id:"wilson",name:"His best friend floats away",hint:"He has been on the island for too long"},{id:"oz",name:"Four red shoes",hint:"Follow the road. He has t\
he shoes for it"},{id:"another",name:"Just another one",hint:"He did not need any education"},{id:"qblock",name:"Good for one coin",hint:"He hangs around until somebody jumps"},{id:"\
golem",name:"The word on his forehead",hint:"An old story from Prague"},{id:"thinker",name:"Thinking since 1904",hint:"He sits down and turns into art"},{id:"shuffle",name:"You can\
not touch this",hint:"The trousers came first"},{id:"rubik",name:"Forty-three quintillion ways",hint:"And only one of them is right"},{id:"portal",name:"The cube is his friend",hint:"\
Speedy thing goes in, speedy thing comes out"},{id:"dig",name:"Two thousand years later",hint:"Dig carefully, he is asleep"},{id:"dominos",name:"Who pushed the first one?",hint:"It\
 started a long way from here",play:SCENES.dominos},{id:"anvil",name:"Harder than it looks",hint:"In cartoons it always hits somebody"},{id:"kiln",name:"A thousand degrees",hint:"H\
e goes in dull and comes out shiny"},{id:"rival",name:"The one with the screen",hint:"There is somebody he does not like to talk about",play:SCENES.rival},{id:"stack",name:"A strai\
ght tower",hint:"Help him, with a steady finger",play:SCENES.stack,byHand:!0},{id:"wall",name:"Among friends",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.
wall},{id:"space",name:"Seen from very far away",hint:"Throw him straight up, out of sight",on:"space",play:SCENES.space},{id:"igloo",name:"Bricks of snow",hint:"He needs something\
 warm to wear",wear:SNOWY},{id:"snowcube",name:"A snowman with corners",hint:"Dress him for a whole day in the snow",wear:SNOWY},{id:"right",name:"He never says no",hint:"Tell him \
that two and two is five"},{id:"tungsten",name:"Management of a very small shop",hint:"He sells one thing, and it is heavy"},{id:"bridge",name:"For one day he was a bridge",hint:"I\
t is long, it is orange, and it is often in the fog"}],copies:{"cobble:sword":"steal-sword","moby:blocks":"steal-blocks","bruno:slab":"steal-slab","cobble:boulder":"steal-boulder"},
achievements:[{id:"click-25",name:"Click, click",how:"See him snap his pincers 25 times",when:{count:"anim:click",of:25}},{id:"lump-5",name:"You are what you eat",how:"Give him 5 l\
umps of clay",when:{count:"feed:lump",of:5}},{id:"bricks-10",name:"Building permit",how:"Give him small bricks 10 times",when:{count:"item:bricks",of:10}},{id:"cactus-5",name:"Free\
 hugs",how:"Give him the cactus 5 times",when:{count:"item:cactus",of:5}},{id:"hats",name:"A flat place for a hat",how:"Try on every hat",when:{each:hats.map(c=>"wear:"+c)}},{id:"t\
hrown",name:"Flies like a brick",how:"Throw him into the wall and into space",when:{secretsOf:["wall","space"]}},{id:"museum",name:"Museum piece",how:"Find the pyramid, the army, t\
he thinker and the dig",when:{secretsOf:["pyramid","army","thinker","dig"]}},{id:"glazes",name:"Every glaze",how:"Try on all of his colours",when:{each:own.OUTFITS&&Object.keys(SKINS).
map(c=>"colour:"+c)}}],post:["A parcel for you. Very good corners."],sayings:["It says: this side up.","I kept this one. It is flat.","Measure twice. Then ask somebody.","A list of\
 walls I like. It is long.","Good corners. That is all it says.","Dear Brick, please get off my foot."],little:{names:["clay","blue","yellow","green","violet"],w:34,h:24,feet:{x:17,
y:23},gap:22,scale:1,speed:20,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir,like}={})=>({...kit.as(like,()=>kit.picture(34,24,l=>{const air=state==="jumping",
glad=state==="happy"||state==="done";kit.baby(l,1,0,f,{kind:i%5,walk:state==="walking"||air,up:state==="happy"?Math.round(3*Math.abs(Math.sin(f/3))):0,happy:glad,arms:glad&&f%12<7}),
state==="working"&&kit.task(l,i,-10,0,f)})),flip:dir>0})}}),PIXEL_MASCOTS.brick.acts=[{id:"drop",name:"Drop like a brick",play:async s=>{const p=s.pet,on=s.ground,y=p.y,x=p.x,high=Math.
min(100*s.u,y-p.high-8);s.show(x,y),s.set("fall"),await s.carry(480,t=>{p.y=y-high*(1-(1-t)**2)}),await s.carry(220,t=>{p.y=y-high*(1-t*t)}),s.land(on,x),s.quake(1.2),s.burst(x,y-3*
s.u,DUST,20,80,s.u*2),await s.play("land")}},{id:"dance",name:"Dance sideways",play:"dance"},{id:"kiln",name:"Go and get glazed",play:"kiln"},{id:"argue",name:"Argue with Nimbo",play:SCENES.
rival}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),say=(k,at,d,f,o={})=>k.chip(at,d,f,{duty:.5,env:k.FADE,...o}),tock=(k,at,f=300,g=1)=>[k.chip(at,.07,[[0,f],[1,
f*.55]],{w:k.TRI,env:k.DOWN,g:1.4*g}),k.chip(at,.015,6e3,{w:"metal",g:.5*g})],meal={30:"crunch",46:"crunch",62:"crunch"};PIXEL_MASCOTS.brick.sounds={hello:"click",little:"lump",tone:52,
sing:(k,n,d)=>say(k,0,d,k.note(n),{env:k.sung(d*.85)}),make:{lump:k=>k.mix([say(k,0,.06,523),say(k,.09,.09,[[0,587],[1,698]])],{loud:.5}),click:k=>k.mix([tock(k,0,900),tock(k,.11,1100)].
flat(),{loud:.55}),hm:k=>k.mix([say(k,0,.08,196),say(k,.1,.12,220)],{loud:.6}),happy:k=>k.mix([say(k,0,.07,262),say(k,.09,.07,330),say(k,.18,.16,392)],{loud:.75}),sad:k=>k.mix([say(
k,0,.14,220),say(k,.17,.3,[[0,185],[1,147]])],{loud:.65}),yelp:k=>k.mix(say(k,0,.16,[[0,262],[.4,587],[1,392]]),{loud:.75}),yawn:k=>k.mix(say(k,0,.8,[[0,147],[.4,247],[1,110]],{env:k.
SWELL}),{loud:.55}),clang:k=>k.mix([k.chip(0,.5,1240,{w:"metal",env:k.DOWN}),k.chip(0,.5,[[0,523],[1,519]],{duty:.125,env:k.DOWN,g:.8})],{loud:.85,echo:[.14,.25]}),hammer:k=>k.mix(
[k.chip(0,.06,[[0,330],[1,120]],{w:k.TRI,g:1.6,env:k.DOWN}),k.chip(0,.1,2600,{w:"metal",g:.5,env:k.DOWN})],{loud:.75}),crack:k=>k.mix([0,.05,.13].map((t,i)=>k.chip(t,.05,7e3-i*1500,
{w:"noise",env:k.DOWN})).concat(tock(k,.02,420)),{loud:.8}),crunch:k=>k.mix([0,.09].map((t,i)=>k.chip(t,.06,1700-i*400,{w:"noise",env:k.FADE})),{loud:.6}),rubble:k=>k.mix([0,.06,.11,
.19,.27,.38].flatMap((t,i)=>[...tock(k,t,260-i*22,1-i*.1),k.chip(t,.06,1500,{w:"noise",env:k.FADE,g:.5})]),{loud:.9}),squish:k=>k.mix([k.chip(0,.18,[[0,180],[.5,420],[1,140]],{w:k.
TRI}),k.chip(0,.16,[[0,900],[1,2400]],{w:"noise",g:.3,env:k.SWELL})],{loud:.65})},cues:{well:{11:"click"},tunes:{0:"groove"},nod:{0:"groove"},run:{20:"click"},flee:{2:"yelp",14:"kn\
ock",26:"yelp",38:"knock"},story:{6:"page",25:"page",49:"page",60:"happy",73:"page"},memo:{16:"clink",27:"rustle",50:"hm",72:"happy",92:"rustle",104:"clink"},right:{10:"pop",54:"ha\
ppy",92:"pop",124:"happy"},tungsten:{58:"thump",79:"click",100:"click",132:"rubble",153:"sad"},bridge:{14:"creak",30:"squish",58:"clang",76:"horn",105:"happy"},click:{4:"click",24:"\
click",36:"click",46:"click"},dance:{1:"click",13:"click",25:"click",37:"click"},hammer:{10:"hammer",26:"hammer",42:"hammer",63:"creak",75:"pop"},clang:{20:"clang",29:"clang",38:"c\
lang",44:"yelp"},stomp:{9:"thump"},"steal-wire":{30:"click",46:"click",62:"click"},snip:{17:"click",28:"click",38:"click"},crack:{8:"crack",28:"yelp",48:"squish",74:"squish",100:"h\
m"},dent:{16:"squish",32:"hm",56:"pop"},tall:{12:"squish",34:"squish",50:"squish",67:"thump",70:"yelp",78:"squish"},press:{10:"page",22:"thump"},pinch:{13:"click",28:"happy"},poked:{
1:"squish",20:"yelp",50:"squish"},melt:{20:"squish",40:"squish",60:"bubbles",78:"squish",98:"hm"},wave:{2:"hm"},ask:{4:"hm"},hearts:{4:"hm",16:"hm",36:"hm"},nuzzle:{6:"hm",26:"hm"},
ruffle:{3:"happy",18:"happy",34:"happy"},knock:{8:"knock",14:"knock",20:"knock"},call:{3:"clang",20:"squish",36:"lump",48:"lump"},thanks:{6:"happy",12:"click",30:"click",52:"lump"},
party:{4:"hop",10:"happy",17:"thump",26:"hop",39:"thump",50:"happy"},proud:{12:"fanfare",36:"twinkle",58:"twinkle"},heropose:{2:"hop",14:"thump",36:"fanfare",47:"twinkle"},drums:{0:"\
part"},hug:{8:"accordion",55:"yelp",72:"sad",92:"happy"},lift:{28:"montage",40:"thump",54:"creak",72:"creak",111:"thump"},tantrum:{1:"sad"},dizzy:{2:"sad"},sulk:{4:"sad"},faint:{4:"\
yelp",18:"thump",36:"hm"},yawn:{5:"yawn",34:"hm"},sneeze:{13:"pop",30:"squish",44:"squish"},wake:{4:"yelp",17:"thump",34:"hm"},stretch:{10:"yawn",22:"creak",40:"squish",60:"hm"},tummy:{
8:"tummy"},full:{6:"hm"},drink:{14:"clink",31:"gulp",44:"gulp",57:"gulp",72:"hm"},...Object.fromEntries(["eat","eat-cheese","eat-waffle","eat-cake","eat-lump"].map(a=>[a,meal])),"e\
at-soup":{14:"clink",31:"gulp",44:"gulp",57:"gulp",72:"hm"},drag:{1:"yelp"},shaken:{1:"yelp"},fall:{1:"yelp"},land:{0:"thump",24:"squish",42:"hm"},scared:{1:"yelp",14:"tick",26:"ti\
ck"},down:{1:"yelp",16:"thump"},slip:{1:"yelp",22:"thump",38:"hm"},diving:{5:"whoosh",20:"thump"},takeoff:{6:"whoosh"},touchdown:{11:"thump"},jump:{7:"hop",25:"thump"},grow:{6:"lev\
elup",22:"squish",44:"happy"},coin:{14:"squish",24:"squish",40:"coin"},jenga:{12:"tiptoe",26:"scrape",74:"scrape",88:"rubble",114:"yelp"},another:{10:"hammer",22:"hammer",34:"hamme\
r",46:"hammer",62:"disco",104:"rubble",107:"yelp",117:"happy"},igloo:{8:"snowtune",26:"snow",40:"snow",78:"snow",124:"rubble",136:"hm"},anvil:{20:"hm",38:"creak",53:"clang",72:"thu\
mp",100:"happy",120:"squish"},qblock:{6:"arcade",45:"coin",67:"arcade",69:"coin",93:"knock",116:"coin",134:"happy"},golem:{10:"toccata",20:"scribble",30:"creak",58:"thump",74:"thum\
p",90:"thump",106:"thump",130:"hm"},claw:{16:"arcade",20:"engine",60:"creak",106:"thump",111:"happy"},copper:{15:"thump",20:"desert",36:"hm",48:"yelp",62:"scribble",88:"scribble",107:"\
thump",121:"thump",133:"thump",146:"sad"},dominos:{2:"hm",12:"knock",24:"thump",70:"squish"},rubik:{26:"tiptoe",30:"click",44:"click",58:"click",72:"click",86:"click",100:"click",114:"\
click",128:"click",142:"fanfare",156:"hm"},oz:{8:"wind",25:"thump",30:"magicshow",50:"twinkle",70:"clink",104:"click",118:"click",132:"click",146:"wind",176:"happy"},portal:{20:"la\
ser",21:"space",60:"whoosh",90:"laser",104:"whoosh",124:"thump",136:"happy"},"steal-blocks":{20:"arcade",40:"hm",56:"hm",70:"hm",97:"thump",112:"levelup"},"steal-boulder":{8:"templ\
e",10:"rubble",48:"thump",90:"rubble",110:"hm"},"steal-sword":{20:"clang",32:"creak",60:"choir",76:"creak",108:"fanfare",120:"happy"},woozy:{8:"sad"},give:{11:"thump",30:"hm"},take:{
14:"click"},hungry:{22:"tummy",48:"twinkle",70:"sad"},getup:{7:"hm",24:"thump"},off:{3:"click",15:"thump"},skate:{2:"ice",26:"ice"},bits:{9:"crack",32:"knock",55:"sad",72:"click",86:"\
happy"},measure:{9:"hm",35:"clink",48:"hm",72:"clink",93:"happy"},groove:{4:"lofi"},pebble:{14:"knock",47:"hm",64:"lump",96:"happy"},load:{4:"fire",34:"hm"},drill:{5:"buzz",35:"buz\
z"},snore:{11:"snore",36:"squish",67:"snore"},block:{3:"thump",22:"hm"},roll:{4:"rubble",29:"rubble",46:"rubble",61:"thump"},fly:{7:"squeak",31:"wind"},beg:{27:"clang",40:"hm",62:"\
sad"},ball:{23:"knock",39:"boing",55:"knock",71:"boing",83:"happy"},bricks:{18:"knock",30:"scrape",49:"knock",62:"scrape",81:"knock",106:"thump",127:"happy"},paint:{28:"scribble",47:"\
scribble",74:"squish",88:"squish",114:"happy"},tea:{10:"clink",32:"slurp",60:"hm",85:"clink",108:"hm"},yoyo:{13:"whoosh",24:"whoosh",42:"whoosh",61:"whoosh",76:"whoosh",90:"click",
111:"happy"},potter:{8:"ragtime",35:"squish",49:"clang",64:"yelp",82:"happy",96:"happy"},crew:{3:"hm",21:"lump"},teach:{32:"thump",38:"lump",60:"lump",86:"happy"},rave:{10:"techno",
64:"techno",120:"happy"},wilson:{6:"island",9:"waves",27:"hm",66:"waves",102:"yelp",118:"waves",138:"sad",170:"waves",186:"island",200:"happy"},thinker:{14:"tiptoe",80:"hm",81:"lof\
i",110:"tick",158:"click"},shuffle:{14:"funk",94:"click",104:"funk"},dig:{8:"rustle",10:"temple",24:"rustle",40:"hammer",60:"hammer",68:"temple",90:"scrape",106:"yelp",122:"scrape",
137:"twinkle",151:"happy"},kiln:{17:"creak",28:"thump",36:"savanna",40:"fire",60:"fire",86:"fire",110:"bell",130:"happy",158:"hm"},snowcube:{6:"snow",8:"snowtune",30:"snow",57:"thu\
mp",81:"snowtune",82:"snow",100:"hm",112:"snow",128:"squish",150:"happy"},"steal-slab":{17:"space",60:"hm",101:"happy",137:"thump"},eat:{30:"crunch",46:"crunch",62:"crunch",78:"hm",
92:"happy"},"eat-cheese":{30:"crunch",46:"crunch",62:"crunch",78:"hm",92:"happy"},"eat-waffle":{30:"crunch",46:"crunch",62:"crunch",78:"hm",92:"happy"},"eat-cake":{30:"crunch",46:"\
crunch",62:"crunch",78:"hm",92:"happy"},"eat-lump":{30:"crunch",46:"crunch",62:"crunch",78:"squish",92:"happy"}},ends:{types:{first:{2:"slide"},last:{5:"slide"}},tunes:{first:{4:"c\
reak",15:"knock",21:"tick"},last:{6:"creak",14:"knock"}},work:{first:{4:"creak",15:"knock",44:"tick"},last:{14:"knock"}},rush:{first:{4:"creak",15:"knock",44:"tick"},last:{14:"knoc\
k"}},scribe:{first:{4:"creak",15:"knock",35:"squish",43:"squish",51:"squish"},last:{9:"squish",17:"squish"}},read:{first:{4:"creak",15:"knock",41:"page"}},hammer:{first:{4:"creak",
15:"knock"}}},soft:{types:{0:"key",6:"key",12:"key",18:"key",24:"key",30:"key",36:"key",42:"key",48:"key",54:"key",60:"key",66:"key",72:"key",78:"key",84:"key",90:"key"},idle:{3:"h\
m"},sway:{25:"knock"},stare:{29:"hm",74:"hm"},read:{8:"page",16:"page",48:"hm",68:"page",75:"page",82:"page"},sneak:{9:"step",24:"step",40:"step"},roof:{22:"hm",50:"knock"},peek:{15:"\
hm"},think:{3:"knock",22:"knock"},ponder:{12:"creak",38:"hm",74:"hm"},work:{0:"keys",8:"keys",16:"keys",24:"keys",32:"keys",40:"keys",75:"hammer"},rush:{4:"keys",18:"keys",30:"keys",
47:"keys"},scribe:{5:"squish",14:"squish",23:"squish",32:"squish",40:"squish",49:"squish",58:"squish",67:"squish",84:"scrape"},sleep:{23:"snore",71:"snore"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.
brick;export{stdin_default as default};
