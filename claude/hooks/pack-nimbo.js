/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
const PIXEL_MASCOTS={},HOME={PIXEL_MASCOTS};(function(globalThis,module){(root=>{const ID="nimbo",NAME="Nimbo",MID=[37,32],CLAY=!1,TOPY=7,COLOURS={sky:{skin:["#5266cc","#8196f3","#\
b9c7ff"],scr:["#39489c","#141830","#20274c"],glow:["#9ff3ff","#6fd3ea","#4fa9c9"]},fair:{skin:["#b4bfdc","#f1f4fc","#ffffff"],scr:["#8f9cc4","#1c2748","#2b3a66"],glow:["#a9e8ff","#\
7ccbf0","#5a9fc9"]},storm:{skin:["#3b4157","#5b637f","#858fb0"],scr:["#282d40","#0f1220","#181c30"],glow:["#ffe066","#f0b93a","#b98a2c"]},dusk:{skin:["#b5568f","#ef8fb4","#ffc6d2"],
scr:["#86396d","#2a1433","#43204d"],glow:["#ffd9a0","#f5ae6c","#c97f55"]},mint:{skin:["#2f9486","#62c9b4","#aeeedd"],scr:["#1f6b63","#0e2a2c","#173f41"],glow:["#d9ff9f","#aee06a","\
#7aa84c"]},lilac:{skin:["#7a55b8","#ab88e6","#d9c4ff"],scr:["#573a8c","#1d1336","#2f2054"],glow:["#ffb3f0","#e285d2","#a95f9f"]},terminal:{skin:["#1c2a26","#2f463e","#4c6d60"],scr:[
"#14201c","#060d0a","#0b1712"],glow:["#5dff8f","#36cf69","#228a47"]}},REST={sunk:0,dx:0,dy:0,rot:0,zoom:1,by:0,sq:0,lean:0,fat:0,face:.3,lx:0,ly:0,mouth:0,hat:0,off:0,gloom:0,hx:0,
hy:0,clear:0,a1x:0,a1y:0,a2x:0,a2y:0,f1x:0,f1y:0,f2x:0,f2y:0,tuck:0,scr:1},HANDS=[[13,44],[61,44]],SHOULDER=[[18.5,37],[55.5,37]],HIPS=[[27,6],[41,6]],PUFFS=[[55,31,7.6,8],[19,31,7.6,
8],[49.6,21,8.6,8.6],[24.4,21,8.6,8.6],[37,16,10.6,9],[26,41,9.4,6.6],[48,41,9.4,6.6],[37,43,10.6,6.4]],body=(l,P)=>{const g=1+P.fat,h=g*(1-P.sq),w=g*(1+P.sq*.5);for(const[x,y,a,b]of P.
puffs||PUFFS)ell(l,...B(P,x,y),a*w,b*h);poly(l,(P.slim?[[24,24],[50,24],[50,38],[24,38]]:[[20,21],[54,21],[54,41],[20,41]]).map(([x,y])=>B(P,x,y)))},handOf=()=>{},PANE=(x,y,w,h)=>[
[x-w+1,y-h+3],[x-w+5,y-h],[x+w-5,y-h],[x+w-1,y-h+3],[x+w,y],[x+w-1,y+h-3],[x+w-5,y+h],[x-w+5,y+h],[x-w+1,y+h-3],[x-w,y]],SCR=P=>[37-4.6*P.face,31.6];function eye(l,x,y,e,P,s,C,C2,C3){
const lx=clamp(Math.round(P.lx),-1,1),ly=clamp(Math.round(P.ly),-1,1),X=Math.round(x)-2,Y=Math.round(y)-2,bx=(a,b,w,h,c=C)=>box(l,X+a,Y+b,w,h,c),ball=(t,h)=>{bx(lx,t+ly,4,h),bx(lx,
t+ly,2,1,"#ffffff"),h>3&&bx(lx,t+ly+h-1,4,1,C2)};if(e==="calm")ball(0,4),bx(-1,-2,6,1,C3);else if(e==="open")ball(-1,5),bx(-1,-3,6,1,C3);else if(e==="wide")bx(0,-2,4,7),bx(-1,-1,6,
5),bx(1+lx,ly,2,3,P.pupil||"#141830");else if(e==="half")ball(1-ly,3),bx(-1,-1,6,1,C3);else if(e==="shut")bx(-1,1,6,1);else if(e==="happy")bx(-1,1,2,2),bx(0,0,4,1),bx(1,-1,2,1),bx(
3,1,2,2);else if(e==="mad"||e==="sad"){ball(1,3);for(let i=0;i<6;i++)bx(-1+i,-2+Math.round((s<0==(e==="mad")?i:5-i)*.5),1,1,e==="mad"?C:C3)}else if(e==="x")for(let i=0;i<5;i++)bx(i,
i-1,1,1),bx(4-i,i-1,1,1)}const EYES=P=>[[-6.5,-1],[6.5,1]].map(([o,s])=>{const[x,y]=SCR(P);return[...B(P,x+o-P.face,y-.6),s]}),W=136,H=92,OX=32,OY=32,FLOOR=55,FPS=16,LOOP=48,INK="#\
17131f",WHITE="#ffffff",PAPER="#fbf5ea",layer=()=>new Array(W*H).fill(null);let M=[1,0,0,1,0,0];const at=(x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],inFrame=(dx,dy,a,cx,cy,fn)=>{
const o=M,c=Math.cos(a),s=Math.sin(a),e=cx+dx-c*cx+s*cy,f=cy+dy-s*cx-c*cy;M=[o[0]*c+o[2]*s,o[1]*c+o[3]*s,-o[0]*s+o[2]*c,-o[1]*s+o[3]*c,o[0]*e+o[2]*f+o[4],o[1]*e+o[3]*f+o[5]],fn(),M=
o};let SC=.8,SX=37*(1-.8),SY=(FLOOR+1)*(1-.8);const PX=u=>(u+.5)*SC+SX-.5,PY=v=>(v+.5)*SC+SY-.5,UX=p=>(p+.5-SX)/SC-.5,UY=p=>(p+.5-SY)/SC-.5,scaled=(k,x,y,fn)=>{const o=[SC,SX,SY],[
u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(PY(v));SC=k,SX=0,SY=0,SX=p-PX(u),SY=q-PY(v);try{return fn()}finally{[SC,SX,SY]=o}},whole=(x,y,fn)=>scaled(1,x,y,fn),steady=(x,y,fn)=>scaled(
SC,x,y,fn),planted=(k,x,y,fn)=>{const o=M,z=[SC,SX,SY],a=Math.round(x),b=Math.round(y),[u,v]=at(x,y),p=Math.round(PX(u)),q=Math.round(PY(v));M=[...o.slice(0,4),37-o[0]*a-o[2]*b,FLOOR-
o[1]*a-o[3]*b],SC=k,SX=SY=0,SX=p-PX(37),SY=q-PY(FLOOR);try{return fn(a,b)}finally{M=o,[SC,SX,SY]=z}},still=fn=>{const o=M;M=[1,0,0,1,0,0],fn(),M=o},rawp=(l,x,y,c)=>{x=Math.round(x)+
OX,y=Math.round(y)+OY,x>=0&&y>=0&&x<W&&y<H&&(l[y*W+x]=c)},raw=(l,x,y,c)=>rawp(l,PX(SC===1?x:Math.round(x)),PY(SC===1?y:Math.round(y)),c),put=(l,x,y,c)=>{const[u,v]=at(x,y);raw(l,u,
v,c)},cell=(l,x,y)=>(x=Math.round(PX(x))+OX,y=Math.round(PY(y))+OY,x>=0&&y>=0&&x<W&&y<H?l[y*W+x]:null),tilted=(w,h)=>Math.abs(M[1])>.02&&w*h>4,leaning=(l,x,y,w,h,c)=>{const cx=x+(w-
1)/2,cy=y+(h-1)/2,a=Math.max(w,1/SC)/2,b=Math.max(h,1/SC)/2,[u,v]=at(cx,cy),D=M[0]*M[3]-M[1]*M[2],r=Math.ceil(Math.hypot(a,b)*SC)+1,m=Math.round(PX(u)),n=Math.round(PY(v));for(let q=n-
r;q<=n+r;q++)for(let p=m-r;p<=m+r;p++){const i=UX(p)-u,j=UY(q)-v,e=(i*M[3]-j*M[2])/D,f=(j*M[0]-i*M[1])/D;e>=-a&&e<a&&f>=-b&&f<b&&rawp(l,p,q,c)}},rect0=(l,x,y,w,h,c=1)=>{if(tilted(w,
h))return leaning(l,x,y,w,h,c);if(h===1&&w>3&&Math.abs(M[1])>.3)return line(l,x,y,x+w-1,y,c);let[u,v]=at(x,y);M[0]<-.7&&(u-=w-1,v-=h-1);const cut2=(a,n2,s)=>SC===1?[Math.round(a+s),
n2]:(p2=>[p2,Math.max(1,Math.round((Math.round(a)+n2)*SC+s+1e-6)-p2)])(Math.round(Math.round(a)*SC+s+1e-6)),[p,n]=cut2(u,w,SX),[q,m]=cut2(v,h,SY);for(let j=0;j<m;j++)for(let i=0;i<
n;i++)rawp(l,p+i,q+j,c)},art=(l,x,y,rows,pal,flip2)=>{if(SC!==1&&rows.length<9&&rows[0].length<12){const w=rows[0].length/2,h=rows.length/2;return whole(x+w,y+h,()=>art(l,x,y,rows,
pal,flip2))}if(M[0]<.85){const w=rows[0].length,h=rows.length,[u0,v0]=at(x+w/2,y+h/2),u2=PX(u0),v2=PY(v0),r=Math.ceil(Math.hypot(w,h)*SC/2)+1;for(let q=Math.round(v2)-r;q<=v2+r;q++)
for(let p=Math.round(u2)-r;p<=u2+r;p++){const a=(p-u2)/SC,b=(q-v2)/SC,i=Math.floor(a*M[0]+b*M[1]+w/2),j=Math.floor(a*M[2]+b*M[3]+h/2),k=rows[j]?.[flip2?w-1-i:i];pal[k]&&rawp(l,p,q,
pal[k])}return}const[u,v]=at(x,y).map(Math.round);if(SC!==1){const w=rows[0].length,h=rows.length,n=Math.round(w*SC),m=Math.round(h*SC),p=Math.round(PX(u+(w-1)/2)-(n-1)/2),q=Math.round(
PY(v+h-1))-m+1;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=Math.floor((i+.5)*w/n),k=rows[Math.floor((j+.5)*h/m)][flip2?w-1-a:a];pal[k]&&rawp(l,p+i,q+j,pal[k])}return}rows.forEach(
(r,j)=>[...r].forEach((k,i)=>{pal[k]&&raw(l,u+(flip2?r.length-1-i:i),v+j,pal[k])}))},fill=(l,p0,c)=>{const p=p0.map(([x,y])=>[PX(x),PY(y)]);let a=1e9,b=-1e9;for(const[,y]of p)a=Math.
min(a,y),b=Math.max(b,y);for(let y=Math.floor(a);y<=b;y++){const v=y+.01,cut2=[];for(let i=0,j=p.length-1;i<p.length;j=i++){const[m,n]=p[i],[q,r]=p[j];n>v!=r>v&&cut2.push((q-m)*(v-
n)/(r-n)+m)}cut2.sort((m,n)=>m-n);for(let i=0;i+1<cut2.length;i+=2)for(let x=Math.ceil(cut2[i]-.01);x<cut2[i+1]-.01;x++)rawp(l,x,y,c)}},poly=(l,p,c=1)=>fill(l,p.map(([x,y])=>at(x,y)),
c),blob=(l,p,c=1)=>{const o=[],n=p.length;for(let i=0;i<n;i++){const[a,b,d,e]=[-1,0,1,2].map(k=>p[(i+k+n)%n]);for(let t=0;t<.95;t+=.1)o.push([0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*t+(2*
a[k]-5*b[k]+4*d[k]-e[k])*t*t+(3*b[k]-a[k]-3*d[k]+e[k])*t**3)))}poly(l,o,c)},ell=(l,cx,cy,rx,ry,c=1)=>{const[u,v]=at(cx,cy);if(Math.abs(M[1])>.3&&Math.abs(rx-ry)>.5){const o=[];for(let i=0;i<
28;i++)o.push([cx+rx*Math.cos(i*TAU/28),cy+ry*Math.sin(i*TAU/28)]);return poly(l,o,c)}{const[a,b,p,q]=[PX(u),PY(v),rx*SC,ry*SC];for(let y=Math.ceil(b-q);y<=b+q;y++)for(let x=Math.ceil(
a-p);x<=a+p;x++)((x-a)/p)**2+((y-b)/q)**2<=1&&rawp(l,x,y,c)}},curve=(l,p,w0,w1,col=1)=>{const[a,b,c,d]=p.map(q=>at(...q)).map(([x,y])=>[PX(x),PY(y)]);for(let i=0;i<=60;i++){const t=i/
60,v=1-t,q=k=>v**3*a[k]+3*v*v*t*b[k]+3*v*t*t*c[k]+t**3*d[k],r=(w0+(w1-w0)*t)/2*SC,x=q(0),y=q(1);if(r<.8){rawp(l,x,y,col);continue}for(let Y=Math.floor(y-r);Y<=y+r;Y++)for(let X=Math.
floor(x-r);X<=x+r;X++)(X+.5-x)**2+(Y+.5-y)**2<=r*r+.2&&rawp(l,X,Y,col)}},line=(l,x0,y0,x1,y1,c=1,w=1)=>{const f=p=>{const[u,v]=at(...p);return SC===1?[u+SX,v+SY]:[PX(u),PY(v)]},a=f(
[x0,y0]),b=f([x1,y1]),n=Math.max(1,Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])))),m=Math.max(1,Math.round(w*SC));for(let i=0;i<=n;i++)for(let j=0;j<m;j++)rawp(l,a[0]+
(b[0]-a[0])*i/n+j,a[1]+(b[1]-a[1])*i/n,c)},tidy=(s,a,b,c,d)=>{for(let k=0;k<2;k++){const o=s.slice();for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const i=y*W+x,m=(x&&o[i-1]?1:0)+(x<W-
1&&o[i+1]?1:0)+(y&&o[i-W]?1:0)+(y<H-1&&o[i+W]?1:0);o[i]&&m<2?s[i]=null:!o[i]&&m>2&&(s[i]=o[i-1]||o[i+1])}}};function part(d,fn,ramp2,o={}){const s=layer();fn(s);let a=W,b=H,c=-1,e=-1;
for(let i=0;i<s.length;i++)if(s[i]){const x=i%W,y=(i-x)/W;x<a&&(a=x),x>c&&(c=x),y<b&&(b=y),y>e&&(e=y)}if(c<0)return s;a=Math.max(0,a-1),b=Math.max(0,b-1),c=Math.min(W-1,c+1),e=Math.
min(H-1,e+1),o.tidy!==!1&&tidy(s,a,b,c,e);const g=(x,y)=>x<0||y<0||x>=W||y>=H?null:s[y*W+x],[dk,base,hi]=ramp2.length>2?ramp2:ramp2.length>1?[ramp2[0],ramp2[1],ramp2[1]]:[ramp2[0],
ramp2[0],ramp2[0]],n=o.n??1,q=Math.ceil(n*.7),h=Math.max(1,n-1);for(let y=b;y<=e;y++)for(let x=a;x<=c;x++)g(x,y)?d[y*W+x]=s[y*W+x]!==1?s[y*W+x]:!g(x,y+n)||!g(x+h,y)||!g(x+q,y+q)?dk:
!g(x,y-1)||!g(x-1,y-1)?hi:base:o.ink!==null&&(g(x-1,y)||g(x+1,y)||g(x,y-1)||g(x,y+1))&&(d[y*W+x]=o.ink||INK);return s}const inked=(d,x,y,rows,pal,flip2)=>part(d,l=>art(l,x,y,rows,pal,
flip2),[WHITE],{tidy:!1}),shadow=(d,cx0,w0,k=1)=>{const cx=PX(cx0),w=w0*SC;for(let i=0;i<2;i++)for(let x=Math.round(cx-w);x<=cx+w;x++){const j=Math.round(FLOOR+1+i+OY)*W+x+OX;x+OX>=
0&&x+OX<W&&!d[j]&&Math.abs(x-cx)<=w-i*3&&(d[j]=k>.6?"#00000070":"#00000048")}},TAU=Math.PI*2,wave=(f,n=1,o=0)=>Math.sin(TAU*(f*n/LOOP+o)),DEG=Math.PI/180,lerp2=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.
max(a,Math.min(b,v)),ramp=(f,a,b)=>clamp((f-a)/(b-a)),ease=t=>t*t*(3-2*t),arc=t=>4*t*(1-t),snap=t=>1+2.3*(t-1)**3+1.3*(t-1)**2,go=(f,a,b)=>ease(ramp(f,a,b)),bump=(f,a,b,c,d)=>go(f,
a,b)*(1-go(f,c,d)),hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)},keys=(f,...k)=>{if(f<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(f<=k[i][0])return lerp2(
k[i-1][1],k[i][1],go(f,k[i-1][0],k[i][0]));return k[k.length-1][1]},flip=(f,n,w=5)=>{const s=Math.floor(f/n)%2?1:-1;return lerp2(-s,s,go(f%n,0,w))},hex=c=>[1,3,5].map(i=>parseInt(c.
slice(i,i+2),16)),mix=(a,b,t)=>{const p=hex(a),q=hex(b);return"#"+p.map((v,i)=>Math.round(lerp2(v,q[i],clamp(t))).toString(16).padStart(2,"0")).join("")},grow=(d,k,x,y,fn)=>{if(k>=
1)return fn(d);if(k<.1)return;const t=layer();fn(t);const cx=Math.round(PX(x))+OX,cy=Math.round(PY(y))+OY,s=layer(),side=(l,i)=>!l[i-1]||!l[i+1]||!l[i-W]||!l[i+W];let edge2=0,ink=0,
n=0;for(let i=W;i<W*H-W;i++)t[i]&&side(t,i)&&(edge2++,t[i]===INK&&ink++);for(let v=0;v<H;v++)for(let u=0;u<W;u++){const p=Math.round(cx+(u-cx)/k),q=Math.round(cy+(v-cy)/k),c=p>=0&&
q>=0&&p<W&&q<H&&t[q*W+p];c&&(s[v*W+u]=c,n++)}if(ink>edge2*.6){if(n<14)return;const o=s.slice();for(let i=W;i<W*H-W;i++)!s[i]&&[i-1,i+1,i-W,i+W].some(j=>s[j]&&s[j]!==INK)&&(o[i]=INK);
for(let i=0;i<o.length;i++)s[i]=o[i]}s.forEach((c,i)=>{c&&(d[i]=c)})},pieces=(d,t,k,free)=>{if(k<=0)return;const seen=new Uint8Array(W*H);for(let s=0;s<t.length;s++)if(t[s]&&!seen[s]){
const q=[s];seen[s]=1;let l=W,r=0,b=0;for(let h=0;h<q.length;h++){const x=q[h]%W,y=q[h]/W|0;l=Math.min(l,x),r=Math.max(r,x),b=Math.max(b,y);for(let v=y-1;v<y+2;v++)for(let u=x-1;u<
x+2;u++){const i=v*W+u;u>=0&&v>=0&&u<W&&v<H&&t[i]&&!seen[i]&&(seen[i]=1,q.push(i))}}const mine=new Set(q),m=(l+r)/2,w=Math.ceil((r-l)/2*k),top=Math.min(...q)/W|0;for(let y=b-Math.ceil(
(b-top)*k);y<=b;y++)for(let x=Math.round(m-w);x<=m+w;x++){const i=Math.round(b+(y-b)/k)*W+Math.round(m+(x-m)/k),j=y*W+x;mine.has(i)&&!(free&&d[j])&&(d[j]=t[i])}}},ground=(d,fn,y=FLOOR)=>{
const t=layer();fn(t);for(let i=0;i<W*(Math.round(PY(y))+OY+1);i++)t[i]&&(d[i]=t[i])},rises=(d,k,x,fn,y=56)=>{if(k<=0)return;const t=layer();fn(t);let top=0;for(;top<H&&!t.slice(top*
W,top*W+W).some(c=>c);)top++;const b=y+OY,s=k>=1?0:Math.round((b+1-top)*(1-k));for(let v=b;v-s>=top;v--)for(let u=0;u<W;u++){const c=t[(v-s)*W+u];c&&(d[v*W+u]=c)}if(k<1)for(const q of[
-1,1]){const z=1.6*arc(clamp(k));z>.6&&ell(d,x+q*(9+4*k),y-1,z,z*.7,DUSTY)}},GOLD=["#c98a1b","#ffc94d","#ffe9a0"],REDS=["#a81b2c","#d62f3f","#f0616a"],FUR=["#c9cbe6","#ffffff","#ff\
ffff"],WOOD=["#5b3a29","#8a5a3b","#b98154"],GREEN=["#2c7a4b","#46b06a","#8fdc95"],BLUE=["#3568b8","#5b9bec","#a9d1ff"],GREY=["#5a5b67","#8a8c9c","#c3c6d4"],DUSTY="#a09ab0",star=(d,x,y,n,c=GOLD[1])=>{
if(SC!==1)return whole(x,y,()=>star(d,x,y,n,c));for(let i=-n;i<=n;i++)raw(d,x+i,y,c),raw(d,x,y+i,c);raw(d,x,y,WHITE)},twinkle=(d,f,spots,c)=>{if(!(f<0))for(const[x,y,t]of spots){const k=(f+
t)%48;k<20&&star(d,x,y,k>4&&k<14?2:k>2&&k<18?1:0,c)}},heart=(d,x,y,c,big2)=>art(d,x,y,big2?[".##.##.","#######","#######",".#####.","..###..","...#..."]:["#.#","###",".#."],{"#":c}),
hearts=(d,f,x,y,n=3,a=4,step2=8)=>{for(let i=0;i<n;i++){const k=f-a-i*step2;k<0||k>24||heart(d,x+(i%2?7:-5)*(.4+k/40)+Math.sin(k/4+i)*1.5,y-k*.8,["#ff6b8a","#ff9db0","#ff4d6d"][i%3],
k>4&&k<18)}},zz=(d,f,x,y)=>{for(const o of[0,24]){const k=(f+o)%48;k<40&&art(d,x-k/7+Math.sin(k/6)*1.5,y-k/4,k>18?["####","..#.",".#..","####"]:["###",".#.","###"],{"#":k>32?"#6d6a\
94":"#cfc8ff"},MIRROR)}},dust=(d,k,x,w=12,y=FLOOR)=>{if(k>=0&&k<8)for(const s of[-1,1]){const z=1.8-k*.2;ell(d,x+s*(w+k*1.4),y-k*.5,z,z,DUSTY),k<6&&ell(d,x+s*(w-4+k),y-1-k*.8,z*.7,
z*.7,"#7d788f")}},smoke=(d,f,x,y,a=-1e9,b=1e9,c=["#5d5967","#3a3742"])=>{for(let i=0;i<3;i++){const p=(f+i*8)%24,k=p/24;if(f-p<a||f-p>b)continue;const z=1+k*1.8;ell(d,x+Math.sin(k*
4+i)*2,y-k*14,z,z,k>.6?c[1]:c[0])}},steam=(d,f,x,y,n=3,w=5)=>{for(let i=0;i<n;i++){const p=(f+i*48/n)%48,k=p/48;for(let j=0;j<4;j++)k>.05&&k<.9&&raw(d,x+(i-(n-1)/2)*w+Math.sin((y-k*
16-j)*.7+i)*1.4,y-k*16-j,k>.65?"#8f8bab88":"#dcd8f0")}},confetti=(d,f,x,y,k0)=>{const k=f-k0;if(!(k<0||k>20)){for(let i=0;i<14;i++){const a=i*TAU/14+.2,z=Math.sqrt(k)*4.2;raw(d,x+Math.
cos(a)*z,y+Math.sin(a)*z*.85+k*k*.03,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5]),k<15&&raw(d,x+Math.cos(a+.2)*z*.6,y+Math.sin(a+.2)*z*.5+k*k*.02,["#ffd166","#b496f5",
"#ff6b7d"][i%3])}k<2&&star(d,x,y,2)}};let ROOM=null;const onPage=(x,y,w,h,a=0,b=0)=>{if(!ROOM)return[x,UY(Math.max(PY(y+b)-b,TOP2-OY)+b)-b];const lo=36-ROOM[0]+2,hi=36+ROOM[1]-w-2;
return[UX(Math.max(lo,Math.min(PX(x+a)-a,Math.max(lo,hi)))+a)-a,UY(Math.max(PY(y+b)-b,FLOOR-ROOM[2]+2,TOP2-OY)+b)-b]},bubble=(d,x0,y0,w,h,draw2,k=1,tail=1)=>{const[x,y]=onPage(x0,y0,
w,h+2,tail>0?w-3:3,h+2);return whole(...(([p,q])=>[p,q])([tail>0?x+w-3:x+3,y+h+2]),()=>grow(d,k,tail>0?x+w-3:x+3,y+h+2,d2=>still(()=>{part(d2,t=>{rect(t,x+1,y,w-2,h,PAPER),rect(t,x,
y+1,w,h-2,PAPER),rect(t,tail>0?x+w-6:x+3,y+h,3,1,PAPER),put(t,tail>0?x+w-4:x+3,y+h+1,PAPER)},[PAPER],{tidy:!1}),k>=1&&draw2?.(x,y,d2)})))},LETTERS={H:["#.#","#.#","###","#.#","#.#"],
O:["###","#.#","#.#","#.#","###"],N:["#..#","##.#","#.##","#..#","#..#"],K:["#.#","#.#","##.","#.#","#.#"],"!":["#","#","#",".","#"],"?":["##.","..#",".#.","...",".#."],Z:["###",".\
.#",".#.","#..","###"],F:["###","#..","##.","#..","#.."],I:["#","#","#","#","#"],E:["###","#..","##.","#..","###"],".":[".",".",".",".","#"],Y:["#.#","#.#",".#.",".#.",".#."],B:["#\
#.","#.#","##.","#.#","##."],A:[".#.","#.#","###","#.#","#.#"],G:[".##","#..","#.#","#.#",".##"]," ":[".."]};let MIRROR=!1,LOOK={};const as=(o,fn)=>{const was=LOOK;LOOK=o||{};try{return fn()}finally{
LOOK=was}},word=(d,x,y,t,c=INK)=>{if(SC!==1)return whole(x,y,()=>word(d,x,y,t,c));for(const k of MIRROR?[...t].reverse():t)still(()=>art(d,x,y,LETTERS[k],{"#":c},MIRROR)),x+=LETTERS[k][0].
length+1},drop=(d,x,y,c="#7cc7ff")=>{if(SC!==1)return whole(x,y,()=>drop(d,x,y,c));raw(d,x,y-1,c),raw(d,x,y,c),raw(d,x-1,y,c)},stars3=(d,f,x,y,r=8)=>{for(let i=0;i<3;i++){const a=TAU*
(f/24+i/3);Math.sin(a)>-.95&&star(d,x+Math.cos(a)*r,y+Math.sin(a)*2.4,1)}},COIN=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..\
kkkkk.."],COINS={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},ITEMS={coin:(d,x,y)=>still(()=>art(d,Math.round(x)-4,Math.round(y)-8,COIN,COINS)),bread:(d,x,y)=>part(d,l=>{rect(l,
x-4,y-4,9,5),rect(l,x-3,y-6,7,2)},["#b9783a","#e6b06a","#f8d9a2"]),crumb:(d,x,y)=>part(d,l=>{rect(l,x-1,y-2,3,2),rect(l,x,y-1,3,2)},["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1}),grass:(d,x,y)=>part(
d,l=>{for(const[i,h]of[[-3,5],[-1,8],[1,7],[3,4]])line(l,x+i*.4,y,x+i,y-h,1,2)},GREEN,{tidy:!1}),corn:(d,x,y)=>{part(d,l=>ell(l,x,y-5,2.6,5),GOLD);for(let i=0;i<4;i++)put(d,x-1+i%2*
2,y-8+i*2,GOLD[0]);part(d,l=>blob(l,[[x-4,y-5],[x-1,y-2],[x+1,y-2],[x+4,y-5],[x+2,y+1],[x-2,y+1]]),GREEN)},melon:(d,x,y,k=3)=>{part(d,l=>poly(l,[[x-7,y-7],[x+8,y-7],[x+5,y-2],[x+2,
y+.9],[x-2,y+.9],[x-5,y-2]]),["#2c7a4b","#46b06a","#46b06a"]),poly(d,[[x-5,y-7],[x+6,y-7],[x+3,y-2],[x+1,y-.9],[x-1,y-.9],[x-3,y-2]],"#ff5f6d");for(const[i,j]of[[-2,-5],[1,-4],[3,-6],
[0,-2]])put(d,x+i,y+j,INK)},yuzu:(d,x,y)=>{part(d,l=>ell(l,x,y-3,3.4,3.2),["#d9821e","#ffb02e","#ffd98a"]),rect(d,x,y-7,2,1,"#46b06a")},mug:(d,x,y)=>{part(d,l=>{rect(l,x+3,y-5,3,1),
rect(l,x+5,y-5,1,4),rect(l,x+3,y-2,3,1)},BLUE,{tidy:!1}),part(d,l=>rect(l,x-3,y-7,7,8),BLUE,{tidy:!1}),rect(d,x-2,y-7,5,1,"#7a4a2a")},fish:(d,x,y)=>{part(d,l=>{ell(l,x,y-2,4,2.2),poly(
l,[[x+3,y-2],[x+7,y-5],[x+7,y+1]])},BLUE,{tidy:!1}),put(d,x-2,y-2,INK)},gift:(d,x,y)=>{part(d,l=>rect(l,x-5,y-8,11,9),REDS,{tidy:!1}),rect(d,x-5,y-9,11,2,REDS[2]),rect(d,x,y-9,2,10,
GOLD[1]),part(d,l=>{rect(l,x-3,y-12,3,2),rect(l,x+2,y-12,3,2)},GOLD,{tidy:!1})},egg:(d,x,y,gold)=>part(d,l=>ell(l,x,y-3.4,3.4,4.2),gold?GOLD:["#c9b79a","#f4e7d0","#ffffff"]),ball:(d,x,y,a=0)=>part(
d,l=>{const[u,v]=at(x,y-4);for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<=20&&raw(l,u+i,v+j,i*i+j*j<2?GOLD[1]:["#d62f3f","#ffffff"][Math.floor(((Math.atan2(j,i)-a)/TAU%1+2)*6)%
2])},REDS,{tidy:!1}),note:(d,x,y)=>{part(d,l=>rect(l,x-4,y-9,9,10),["#d9cfae",PAPER,WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-2,y-7+i*2,i===2?3:5,1,"#8f8bb8")},sock:(d,x,y)=>{
part(d,l=>{rect(l,x-1,y-9,4,7),rect(l,x-4,y-3,7,4)},BLUE,{tidy:!1}),rect(d,x-1,y-9,4,2,WHITE),rect(d,x-1,y-6,4,1,WHITE)},key:(d,x,y)=>part(d,l=>{ell(l,x,y-7,2.6,2.6),rect(l,x,y-5,2,
6),rect(l,x+2,y-1,2,1),rect(l,x+2,y-3,1,1)},GOLD,{tidy:!1}),shoe:(d,x,y)=>{part(d,l=>{rect(l,x,y-7,5,6),rect(l,x-5,y-3,10,3)},["#5a3fa8","#8b62e0","#b496f5"],{tidy:!1}),rect(d,x-5,
y,10,1,WHITE)}},laptop=(d,x,y,k,f,glow)=>{part(d,l=>rect(l,x,y-1,16,2),GREY,{tidy:!1});const a=lerp2(0,104,k)*DEG,c=Math.cos(a),s=-Math.sin(a),n=12;if(part(d,l=>{for(let i=0;i<=n;i++)
rect(l,x+1+c*i,y-2+s*i,2,1)},["#3c3e4c","#5a5b67","#8a8c9c"],{tidy:!1}),glow&&k>.9)for(let i=2;i<11;i++)put(d,x+3+c*i,y-2+s*i,(f+i)%12<6?"#8fd6ff":"#5b9bec")},book=(d,x,y,k,f)=>planted(
1,x,y,(x2,y2)=>{const w=Math.round(9.600000000000001),h=4,C=["#5a3fa8","#8b62e0","#b496f5"],LINES2="#a9a3c9",a=Math.PI*ease(clamp(k)),leaf=(u,v,n,tones2,opt,b=0)=>{const m=Math.round(
Math.abs(u)),up=c=>m?Math.round(v*c/m):0;return part(d,l=>{if(m<2)rect(l,x2,y2-b-n+1-v,1,n+v);else for(let c=0;c<=m;c++)rect(l,x2+Math.sign(u)*c,y2-b-n+1-up(c),1,n)},tones2,{tidy:!1,
...opt}),(from,to,j,c)=>{for(let i=from;i<=Math.min(to,m-1);i++)rect(d,x2+Math.sign(u)*i,y2-b-j-up(i),1,1,c)}},page=(on,n)=>{for(let j=2;j<=n;j++)on(1,w-2,j,PAPER);for(let j=n-1;j>
1;j-=2)on(3,w-4,j,LINES2)};if(k<.04){part(d,l=>rect(l,x2,y2-h+1,w,h),C,{tidy:!1}),rect(d,x2-1,y2-h+1,1,h,INK),rect(d,x2+Math.round(w*.35),y2-(h>>1),Math.round(w*.4),1,GOLD[1]);return}
if(page(leaf(w,0,h+1,C),h),k>=1)page(leaf(-w,0,h+1,C),h);else{const u=Math.cos(a)*w,v=Math.round(Math.sin(a)*w*.66),on=leaf(u,v,h,C);u<-2?page(on,h-1):u>3&&on(Math.round(u*.35),Math.
round(u*.75),h>>1,GOLD[1])}rect(d,x2,y2-h,1,h+1,C[0]);const p=f%24/9;if(k>.95&&p>0&&p<1){const t=Math.PI*p,u=Math.cos(t)*(w-2),on=leaf(u,Math.round(Math.sin(t)*w*.5),h-2,["#d9cfae",
PAPER,WHITE],{ink:"#8f8bb8"},3);Math.abs(u)>5&&on(3,w-5,1,LINES2)}}),flame=(d,f,x,y,h=9,w=4)=>{const s=(n,o)=>Math.sin(TAU*(f*n/24+o));part(d,l=>blob(l,[[x-w,y-2],[x-w*.8,y-h*.5],[
x-1+s(3,.2),y-h-s(2,0)],[x+w*.7,y-h*.55],[x+w,y-2],[x,y+.9]]),["#dc3a1a","#ff7a1f","#ffb545"],{ink:null}),blob(d,[[x-w*.5,y-1],[x+s(2,.4)*.6,y-h*.6-s(3,.1)],[x+w*.5,y-1],[x,y+.9]],
"#ffe08a")},bitten=(d,item,x,y,left)=>{if(left<=0)return;if(left>=1)return ITEMS[item](d,x,y);const t=layer();ITEMS[item](t,x,y);let a=W,b=0;for(let i=0;i<t.length;i++)t[i]&&(a=Math.
min(a,i%W),b=Math.max(b,i%W));const lim=v=>Math.round(lerp2(a,b+1,left))-[0,1,2,1,0][v%5];for(let i=0;i<t.length;i++){const u=i%W,v=i/W|0,l=lim(v);t[i]&&u<=l&&(d[i]=u===l?INK:t[i])}},
rect=(l,x,y,w,h,c=1)=>tilted(w,h)?leaning(l,x,y,w,h,c):Math.abs(M[1])>.3&&h>1&&w===1?line(l,x,y,x,y+h-1,c):Math.abs(M[1])>.3&&h>1?poly(l,[[x-.5,y-.5],[x+w-.5,y-.5],[x+w-.5,y+h-.5],
[x-.5,y+h-.5]],c):rect0(l,x,y,w,h,c),plot=(w,h,fn)=>Array.from({length:h},(_,j)=>Array.from({length:w},(_2,i)=>fn(i,j)||".").join("")),oval=(i,j,x,y,a,b)=>((i-x)/a)**2+((j-y)/b)**2<=
1,within=(x,y,p)=>{let r=!1;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,e]=p[j];b>y!=e>y&&x<(c-a)*(y-b)/(e-b)+a&&(r=!r)}return r},kept=fn=>{let r;return()=>r||=fn()},
stack=(w,h,l)=>{const g=Array.from({length:h},()=>Array(w).fill("."));for(const[x,y,rows]of l)rows.forEach((r,j)=>[...r].forEach((c,i)=>{c!=="."&&g[y+j]&&x+i>=0&&x+i<w&&(g[y+j][x+i]=
c)}));return g.map(r=>r.join(""))},HATS={tophat:kept(()=>[plot(23,14,(i,j)=>{const x=i-11;return j>10?Math.abs(x)<=(j===11||j===12?11:9)?j===11&&x<4?"h":"k":0:Math.abs(x)<=7?j>7?"r":
x<-4?"h":x>4?"d":"k":0}),{k:"#35334d",h:"#5f5d82",d:"#24223a",r:REDS[1]}]),crown:kept(()=>[plot(19,11,(i,j)=>{const x=i-9;if([[-8,1],[0,0],[8,1]].some(([a,b])=>oval(x,j,a,b+1,1.3,1.3)))
return"r";const t=Math.min(...[-8,0,8].map(a=>Math.abs(x-a)));return j<6?j>1&&t<=(j-2)*.9+.4?x<-4?"h":"y":0:j===8&&Math.abs(x)%6<1?x?"b":"r":j>9||x>6?"o":x<-6?"h":"y"}),{y:"#ffd045",
h:"#fff0ae",o:"#d08f1e",r:"#ff5d73",b:"#6cc4ec"}]),party:kept(()=>[plot(17,17,(i,j)=>{const x=i-8,w=(j-2)*.52;return oval(x,j,0,2,2.4,2.4)?x>0?"o":"y":j<3||Math.abs(x)>w?0:(x+j*1.2+
40)%8<3?x>w*.4?"d":"w":x>w*.45?"s":"p"}),{y:"#ffd84d",o:"#e0a02c",p:"#3fb6e8",s:"#2580b0",w:"#fff6d9",d:"#d9c9a0"}]),santa:kept(()=>[plot(26,16,(i,j)=>{if(oval(i,j,22,10.6,3,3))return i>
23||j>12?"v":"w";if(j>10)return Math.abs(i-10)<=(j>14?9:10)?j>13?"v":"w":0;const top=i<8?10.5-Math.sqrt(Math.max(0,81-(i-9)**2)):1+Math.max(0,i-11)**2*.055,low=i<19?11:9.4;return i>
0&&j>=top&&j<=low&&i<23?i>12&&j>top+3?"s":j<top+2&&i<12?"h":"r":0}),{r:"#d62f3f",h:"#f0616a",s:"#a81b2c",w:WHITE,v:"#c9cbe6"},10,3]),beanie:kept(()=>[plot(21,15,(i,j)=>{const x=i-10;
return oval(x,j,0,2.6,3,2.9)?x>1||j>4?"v":"w":j>10?Math.abs(x)<=10?(i+(j>12,0))%3?"c":"e":0:j>3&&oval(x,j,0,11,9.4,7.6)?j===7||j===8?(i+(j&1)*2)%4<2?"w":"p":x>5?"q":"p":0}),{w:WHITE,
v:"#c9cbe6",p:TWO[1],q:TWO[0],c:TWO[2],e:TWO[1]},10,3])},WORN={bowtie:{last:({d,on})=>{const[x,y]=on(37,CLAY?44.6:46);part(d,l=>{poly(l,[[x,y],[x-7,y-4],[x-7,y+4]]),poly(l,[[x,y],[
x+7,y-4],[x+7,y+4]])},REDS,{tidy:!1}),part(d,l=>ell(l,x,y,1.9,2.2),REDS,{tidy:!1})}},scarf:{over:X=>{const{d,s,P,on}=X,y0=CLAY?42.5:41.4,C=SCARF;X.repaint((x2,y2,n)=>y2>y0&&y2<y0+5.4?
Math.floor((x2+90)/4)%3===0?[mix(C[3],INK,.25),C[3],WHITE][n]:C[n]:0);const[x,y]=on(48,y0+5),end=(u,v,n,vx)=>{part(d,l=>poly(l,[[u-2.4,v-3],[u+3,v-3],[u+4.4-vx,v+n],[u-1.6-vx,v+n+.6]]),
C,{tidy:!1});for(const i of[-1,1,3])rect(d,u+i-vx,v+n+1,1,2,C[3])};if(turned()){const[u,v]=at(x,y);still(()=>end(u,v,Math.max(1,Math.min(7,FLOOR-2.6-v)),0))}else{const low=FLOOR-2.6-
(at(x,y)[1]-y)-y;end(x,y,Math.max(1,Math.min(7-P.vy,low)),P.vx)}}},shades:{last:X=>{const{d,P}=X,l=EYES(P).map(([x,y,s])=>[x,y-(CLAY?11:13)*P.clear,s]),top=5-!CLAY,h=CLAY?10:8,C=CLAY?
["#15151f","#262838","#6f86b8"]:["#c2375a","#ff6f91","#ffb0c0"],ink=CLAY?INK:"#f4f7ff",[[a,b],[c,e]]=l;if(line(d,a,b-4/.8,c,e-4/.8,ink,2),CLAY)for(const[[x,y],m]of[[l[0],-1],[l[1],
1]])only(d,X.s,t=>whole(x,y,()=>box(t,Math.round(x)+(m<0?-14:4),Math.round(y)-4,10,2,ink)));for(const[x,y]of l)whole(x,y,()=>{const u=Math.round(x)-4,v=Math.round(y)-top;part(d,m=>{
box(m,u,v,8,h-2),box(m,u+1,v+h-2,6,2)},C,{tidy:!1,ink}),box(d,u+2,v+1,2,1,"#dbe6ff"),box(d,u+1,v+2,2,1,"#dbe6ff")})}}},paintDots=(X,l)=>{for(const[x,y,r,c]of l){const[u,v]=X.on(x,y);
X.only(m=>ell(m,u,v,r,r,c))}},flower=(d,x,y,c,r=2.4,m="#ffc94d")=>{part(d,l=>{for(let i=0;i<5;i++)ell(l,x+Math.cos(i*TAU/5-1.57)*r*.8,y+Math.sin(i*TAU/5-1.57)*r*.8,r*.62,r*.62);ell(
l,x,y,r*.6,r*.6)},[c,c,c],{tidy:!1}),box(d,Math.round(x-.5),Math.round(y-.5),2,2,m)},heartOf=(d,x,y,c=["#c2375a","#ff5d7d","#ffc0cf"],z=1)=>part(d,l=>blob(l,[[0,4],[-5,-.6],[-4.6,-4],
[-2,-4.6],[0,-2.6],[2,-4.6],[4.6,-4],[5,-.6]].map(([a,b])=>[x+a*z,y+b*z])),c,{tidy:!1}),POST={b:"#33479c",h:"#6b82d6",s:"#22306e",r:"#dc4654",q:"#a82438",k:"#23222f",y:"#ffc83d",w:"\
#fff0b0"};HATS.postcap=kept(()=>[plot(33,13,(i,j)=>{const x=i-16,a=Math.abs(x),v=j-4;if(j>1&&j<9&&a<4.4){const t=[0,1.2,4.2,3.2,2.4,3,2.6][j-2],cut2=j>6&&a<j-6.4;if(a<=t&&!cut2)return x<
-1&&j<6?"w":"y"}return j>10?a<=15.5-(j-11)*1.5?"k":0:j>8?a<=12.6?x>6?"q":"r":0:oval(x,v,0,2,15.6,5.9)&&j<9?x>9?"s":j<2||x<-11?"h":"b":0}),POST,16,3]);const postbag=(X,bx,by)=>{const{
d,on,P}=X,[x,y]=on(bx,by),w=8.5,h=10,t=-(P.vx||0)*.3;part(d,l=>poly(l,[[x-5,y-3],[x+6,y-5],[x+7,y+2],[x-4,y+3]]),["#cfd6ea",WHITE,WHITE],{tidy:!1}),part(d,l=>poly(l,[[x-w,y],[x+w,y],
[x+w+t,y+h],[x-w+t,y+h]]),[POST.q,POST.r,"#ff8a86"],{tidy:!1});const a=Math.round(x+t*.5),b=Math.round(y+2);["...y...","..wyy..","wwyyyyy",".yyyyy.",".yy.yy."].forEach((r,j)=>[...r].
forEach((c,i)=>c!=="."&&box(d,a-3+i,b+j,1,1,POST[c])))},strap=(x,y,x0,y0,x1,y1)=>{const t=(y-y0)/(y1-y0);return t>=0&&t<=1?Math.abs(x-lerp2(x0,x1,t)):9},TWO=["#a8442e","#e0694a","#\
ffe9c9"],SCARF=["#a8442e","#e0694a","#ff9d7a","#ffe9c9"],tailor={bite:["eat-donut","donut"],head:(id,p)=>{p?HATS[id]=()=>[p.rows,p.pal,p.x,p.h-p.y]:delete HATS[id]},neck:(id,p)=>{p?
WORN[id]={last:({d,on})=>{const[u,v]=at(...on(37,CLAY?44.6:46));still(()=>inked(d,Math.round(u)-p.x,Math.round(v)-p.y,p.rows,p.pal))}}:delete WORN[id]},colour:(id,c,eye2)=>{c?COLOURS[id]=
{skin:c,scr:[mix(c[0],INK,.4),"#141830","#20274c"],glow:Object.values(COLOURS)[0].glow}:delete COLOURS[id]}},SLOTS={head:["propeller","tophat","party","dish","bulb","wizard","crown",
"beanie","santa","goblin","luckypig","arrow","frog","chicks","flamingo","owl","ghost","antlers"],neck:["bowtie","scarf","shades","headset","notes","bolts"],full:["thunder","afro","\
boxed","lantern","floss","rainbow","bush","scoop","gale","brain","beard","postie"]},GOBS={g:"#6fb544",G:"#4a8430",h:"#aee07a",y:"#ffe168",k:INK,w:WHITE,b:"#8a5a3b",c:"#5f3a24",p:"#\
d98aa8"},GOBLIN=f=>{const s=f%80<4;return["......hggggg......","g....hggggggG....g","gp..ggggggggGG..pG",".gpgggggggggGGgpG.",s?"..ggggggggggGGGG..":"..ggyyyggyyygGGG..",s?"...gkkk\
ggkkkgGG...":"...gykyggykygGG...","....gggghgggGG....","...gkgggggggkGG...","...ggkwkwkwkgGG...","....ggkkkkkgGG....","......ggggGG......","..ggbbbbbbbbcgG...","..g.bbbbbbbbc.G...",
"....bbbbbbbbc.....","....bbb..bbcc.....","....gg....gG......","...ggg...ggG......"]};Object.assign(HATS,{arrow:kept(()=>[plot(43,9,(i,j)=>{const y=j-4;if(i>12&&i<29)return 0;if(i<
8){const h=[0,1,2,3,4,4,3,0][i];return Math.abs(y)<=h-(i>5,0)&&!(i>5&&Math.abs(y)<1)?y<-1&&i>3?"h":y>1?"s":"r":i>5&&!y?"w":0}if(i>33&&Math.abs(y)&&Math.abs(y)<4){const u=i-34-Math.
abs(y);return u>=0&&u<6&&u!==3?y<0?"p":"q":0}return y?0:"w"}),{r:"#ff4d70",h:"#ffc0cf",s:"#c2305a",w:"#b98154",p:WHITE,q:"#cdd2e8"},21,11,0,1]),luckypig:f=>{const t=f%48<24;return[
[".....p...p.......",".....pp.pp.......","....pppppppppp..q","....pkpppkppppp.q","...nnnnppppppppq.","gg.nknknppppppppp","ggggnnnnppppppppp",".g.gpppppppppppss","gg...ppppppppsss.",
".....pp.pp.pp.pp.",".....ss.ss.ss.ss."],{p:"#ffb0c4",q:"#e07f9c",n:"#ff8fae",s:"#d9708f",k:INK,g:"#3fae55"},9,1,0,1]},frog:f=>{const b=f%72<5,e=b?"gggg":"gwkg",t=f%72>40&&f%72<52;
return[["...ggg...ggg....",b?"..ggggg.ggggg...":"..gwwwg.gwwwg...",b?"..gkkkg.gkkkg...":"..gkwwg.gkwwg...","..ggggggggggg...",".hggggggggggggs.",".gkgggggggggkgs.",".ggkkkkkkkkkggs\
.",t?"..lllllllllls...":"..llllllllllss..",t?".gllllllllllgs..":"..llllllllllgs..",".gg.gg...gg.ggs.","PPPPPPPPPPPPPPPP",".QQQQQQQQQQQQQQ."],{g:"#62c454",h:"#a8ee8a",s:"#3b8f3c",w:WHITE,
k:INK,l:"#e3f7b0",P:"#2f9a68",Q:"#1f6b4a"},8,2,0,1]},flamingo:kept(()=>[["....ppp..........","...ppppp.........","..hpkpppp........",".wwp..ppp........","kk.....pp........","k.....\
ppp........",".....hpp.........","....hpp..........","....hpp.....ss...","....hppppppppsss.","....hpphhhhpppss.","....pppphhhhpps..",".....ppppppppp...","......sssssss....","......\
..oo.......","........oo.......","........oo.......","......oooo......."],{p:"#ff7da8",h:"#ffc0d6",s:"#d94d80",w:"#fff0d9",k:"#2b2d3d",o:"#e8708f"},8,2,0,1]),ghost:f=>{const u=Math.
round(1.2*Math.sin(f/9)),w=f%24<12;return[[".....wwwww.....","...wwwwwwwww...","..wwwwwwwwwwv..","..wkkwwkkwwwv..","..wkkwwkkwwwv..",".wwkkwwkkwwwwv.","wwwwwwwwwwwwwwv","wwpwwkkwwp\
wwwvv",".v.wwkkwwwwwv.v","..wwwwwwwwwwv..","..wwwwwwwwwwv..",w?"..wwvwwwvwwvv..":"..wwwvwwwvwwv..",w?"..vv.vww.vv....":"...wv.vwv.vv..."],{w:"#f6f8ff",v:"#b9c4e6",k:"#2b2d3d",p:"#f\
fb0c8"},7,0-u,0,1]},antlers:f=>{const L=(k,c)=>Math.floor(f/12)%3===k?c.toUpperCase():c;return[[".b...b...........b...b.",".b...b..b.....b..b...b.",".bb..b.bb.....bb.b..bb.","..bbb\
bbb.......bbbbbb..",L(0,"r")+"...bbb.........bbb..."+L(1,"y"),L(0,"r")+"....bb.........bb...."+L(1,"y"),".....bb."+L(2,"g")+"....."+L(1,"r")+".bb.....",".....bbb.......bbb.....",".\
.hhhhhhhhhhhhhhhhhhh..","...ssssssssssssssssss.."],{b:"#a8703c",h:"#e0465a",s:"#a82438",r:"#d62f4f",y:"#e0a02c",g:"#2f9a55",R:"#ff9aa8",Y:"#fff0a0",G:"#a0ffb8"},11,2,0,1]},goblin:f=>[
GOBLIN(f).slice(0,13),GOBS,9,2,0,1],propeller:f=>{const k=[7,5,2,5][Math.floor(f/3)%4];return[plot(19,15,(i,j)=>{const x=i-9;return j<3?Math.abs(x)<=k&&Math.abs(j-1)<1.2?x<0?"w":"v":
0:j<6?x?0:"k":j>12?x<4&&x>-10?"s":Math.abs(x)<=8?"b":0:oval(x,j,0,13,8.4,7.6)?x<-3.4?"r":x<0?"y":x<4?"g":"b":0}),{w:WHITE,v:"#cdd2e8",k:"#5a5b67",r:"#ff5d73",y:"#ffd84d",g:"#5de08a",
b:"#5bb8ff",s:"#d62f3f"}]},dish:f=>[plot(29,23,(i,j)=>{const x=i-14,u=(x+1)*.8+(j-9)*.6,v=(j-9)*.8-(x+1)*.6;return j>19?Math.abs(x-1)<=5+(j-20)?j>21?"k":"g":0:oval(x,j,-9,2.4,2.2,2.2)?
f%24<12?"r":"d":((u-1)/4.4)**2+(v/9.4)**2<=1?((u-.2)/3)**2+(v/7.6)**2<=1?Math.abs(v)<.7||Math.abs(u)<.7?"g":"v":"w":((u-3)/5)**2+(v/7)**2<=1&&u>3||Math.abs(x+1-(j-9)*1.15)<1&&j<9?"\
k":Math.abs(x-2)<1.6&&j>12?"g":0}),{g:"#8a90a8",k:"#5a5f78",r:"#ff5d73",d:"#8a2a38",w:WHITE,v:"#c3cae0"}],bulb:f=>[plot(21,19,(i,j)=>{const x=i-10;if(oval(x,j,0,7.4,5.4,5.8))return Math.
abs(x)<2.4&&j>5&&(j<7||Math.abs(x)===2||!x)?"o":x<-2&&j<6?"w":"y";if(j>11&&Math.abs(x)<3.2)return j<15&&j%2?"g":"d";const r=Math.hypot(x,j-7.4),a=Math.atan2(j-7.4,x)/TAU*8;return f%
48<36&&j<12&&r>7.4&&r<9.8&&Math.abs(a-Math.round(a))<.1?"y":0}),{y:"#ffe168",w:"#fffbe0",o:"#f0923a",g:"#b9c0d8",d:"#6f7488"}],wizard:kept(()=>[plot(25,21,(i,j)=>{const x=i-12;if(j>
17)return Math.abs(x)<=[12,12,9][j-18]?j===18&&x<4?"h":"p":0;const w=j*.46+.6,c=Math.max(0,7-j)*.8;return Math.abs(x-c)>w?0:j>15?"g":[[-2,12],[3,9],[1,5],[4,14]].some(([a,b])=>Math.
abs(x-a)+Math.abs(j-b)<1.6)?"y":x-c>w*.4?"s":x-c<-w*.4?"h":"p"}),{p:"#3d3a9c",h:"#6a68d0",s:"#282668",g:"#ffd045",y:"#ffe9a0"},12,2]),chicks:f=>[stack(31,15,[[0,6],[21,6],[10,3]].map(
([x,y],i)=>{const u=(Math.floor(f/8)+i)%6===0?1:0;return[x,y-u,["...yy.....","..hyyyy...",".hyyyyyo..",".kyyykyo..",".ybbyyyo..","yyyyyyyyo.","yhyyyyyyo.",".yyyyyyo..","..yyyyo..."].
map(r=>r.slice(0,10))]})),{y:"#ffd84d",h:"#fff1a8",o:"#e0a02c",k:INK,b:"#ff8b3d"},15,3],owl:f=>{const s=f%96<74||f%96>90,t=0;return[plot(17,18,(i,j)=>{const x=i-8;if(j<4&&Math.abs(
Math.abs(x)-6+j*.5)<1.3)return"b";if(j>15)return Math.abs(Math.abs(x)-3)<1.6?"y":0;if(!oval(x,j,0,9,7.6,7.4))return 0;const e=Math.abs(Math.abs(x-t)-3.4);return j>3&&j<9&&Math.hypot(
e,j-6)<3?s?j===6?"k":"c":Math.hypot(Math.abs(x-t)-3,j-6)<1.3?"k":"y":Math.abs(x-t)<1.4&&j>7&&j<10?"o":Math.abs(x)>5?"d":j>10&&(i+j)%3?"c":"b"}),{b:"#9c6a45",d:"#6d4630",c:"#e3c39a",
y:"#ffd84d",k:INK,o:"#ff8b3d"},8,3]}}),Object.assign(WORN,{headset:{over:X=>{const{d,on,P}=X,p=i=>on(37+20.4*Math.sin(i),22-17*Math.cos(i));part(d,l=>{let was=p(-1.65);for(let i=-1.5;i<=
1.66;i+=.15){const q=p(i);line(l,...was,...q,1,3),was=q}},["#3a3f58","#5f6480","#9aa0c0"],{tidy:!1});for(const m of[-1,1]){const[a2,b2]=on(37+19.6*m,28);part(d,l=>blob(l,[[a2-4,b2-
5],[a2+4,b2-5],[a2+4.6,b2+5],[a2-4.6,b2+5]]),["#8a2a38","#e0465a","#ff9a96"],{tidy:!1})}const[a,b]=on(17,34),[c,e]=on(SCR(P)[0]-7,38.6);line(d,a,b,a+2,e-1,"#35334d",1),line(d,a+2,e-
1,c,e,"#35334d",1),part(d,l=>ell(l,c,e,2.4,1.8),["#1c1a26","#35334d","#5f5d82"],{tidy:!1})}},notes:{over:X=>{[[17,21,"#ffe168",-.1],[56.6,27,"#ff9db5",.12],[51,42,"#a5f0a0",-.08]].
forEach(([x,y,c,a])=>{const[u,v]=X.on(x,y),p=Math.round(u)-3,q=Math.round(v)-3;part(X.d,l=>box(l,p,q,7,7),[mix(c,INK,.2),c,c],{tidy:!1});for(const i of[2,4])box(X.d,p+1,q+i,i>2?3:5,
1,mix(c,INK,.5))})}},bolts:{over:X=>{for(const m of[-1,1]){const[x,y]=X.on(37+24*m,20);part(X.d,l=>poly(l,[[x-.4,y-2],[x+4.6,y-2],[x+1.8,y+4],[x+5,y+4],[x-3.6,y+14],[x-1,y+7.4],[x-
4.6,y+7.4]]),GOLD,{tidy:!1})}}}});const SUITS={thunder:{skin:["#8a1626","#d42a35","#f7706c"],limb:["#c98a1b","#ffc94d","#ffe9a0"],nocrease:!0,back:X=>{const{d,P,f,on}=X,w=Math.sin(
f/6)*1.6,cape=(g,top)=>[on(20,32),on(54,32),[on(68-g,0)[0]-P.vx*2+w,Math.min(54.6-g,on(0,46)[1])],[on(58-g,0)[0]-P.vx*2,Math.min(54.6-g,on(0,53)[1])],[on(37,0)[0]-P.vx,Math.min(54.6-
g,on(0,51)[1])],[on(16+g,0)[0]-P.vx*2,Math.min(54.6-g,on(0,53)[1])],[on(6+g,0)[0]-P.vx*2+w,Math.min(54.6-g,on(0,46)[1])]];part(d,l=>blob(l,cape(0)),GOLD,{tidy:!1});const t=layer();
blob(t,cape(2.2)),t.forEach((c,i)=>{c&&d[i]&&d[i]!==INK&&(d[i]=(i/W|0)-OY>PY(46)?"#d8dcea":"#fbfaf4")})},paint:X=>X.repaint((x,y,n)=>y>49.4&&y<52.4?y<50.4?"#ffe9a0":"#ffc94d":0),over:X=>{
const{d,on,f}=X,[x,y]=on(37,16.6),B1=[[3,-8],[-5,1],[-.6,1],[-3.6,8],[5,-2],[.8,-2]];part(d,l=>poly(l,B1.map(([a,b])=>[x+a,y+b])),["#e09a1b","#ffd23f","#fff3b0"],{tidy:!1});{const[
u,v]=on(37,51);part(d,l=>ell(l,u,v,3,2.4),["#c98a1b","#ffc94d","#fff0a0"],{tidy:!1})}const t=f%40;if(t<6){const s=f%80<40?1:-1,[a,b]=on(37+24*s,20);let p=[a,b];for(const[i,j]of[[3,
-3],[1,-6],[6,-11]]){const q=[a+i*s,b+j];line(d,...p,...q,t%2?WHITE:"#ffe168",1),p=q}}}},afro:{nocrease:1,skin:["#3a2430","#5a3a48","#7d5666"],limb:["#8a5fc0","#c79bff","#ecdcff"],
legs:["#8a5fc0","#c79bff","#ecdcff"],scr:["#d9923a","#2a1a3a","#4a2f66"],glow:["#ffb3f0","#ff7dd8","#c050a0"],paint:X=>X.repaint((x,y,n)=>{const h=hash(Math.round(x)*13+Math.round(
y)*7);return n&&h>.84?"#7d5666":n&&h<.14?"#452a38":0}),over:X=>{const{d,on}=X,[x,y]=on(52,12);inFrame(x,y,.5,0,0,()=>{part(d,l=>{poly(l,[[-3,-9],[4,-9],[4,-3],[-3,-3]]);for(const i of[
-3,-1,1,3])line(l,i,-3,i,5)},["#c2305a","#ff5d7d","#ffc0cf"],{tidy:!1})});const[a,b]=on(37,46.6);part(d,l=>{for(let i=0;i<5;i++)ell(l,a+Math.cos(i*TAU/5-1.57)*2.6,b+Math.sin(i*TAU/
5-1.57)*2.6,1.8,1.8);ell(l,a,b,2,2)},["#c98a1b","#ffd84d","#fff0ae"],{tidy:!1}),rect(d,a-1,b-1,2,2,"#ff7a2e")}},boxed:{back:X=>{const{d,on}=X,q=l=>l.map(([x,y])=>on(x,y));if(part(d,
l=>poly(l,q([[5,-9],[69,-9],[69,51],[5,51]])),["#c23a78","#ff6aa8","#ffb0d0"],{tidy:!1}),!turned()){const[a,b]=on(37,-5);word(d,a-9/.8,b,"NIMBO",WHITE)}const[u,v]=on(37,-9);part(d,
l=>blob(l,[[u-7,v+1],[u-5,v-5],[u+5,v-5],[u+7,v+1]]),["#c23a78","#ff6aa8","#ffb0d0"],{tidy:!1}),rect(d,u-3,v-2,6,2,INK)},last:X=>{const{d,on}=X;for(const[x,y,n]of[[9,-1,12],[9,2,7],
[62,40,6]])for(let i=0;i<n;i++){const[a2,b2]=on(x,y+i);(x<20||i<6)&&rect(d,a2,b2,1,1,"#ffffff")}const[a,b]=on(59,3);part(d,l=>ell(l,a,b,5.4,5.4),GOLD,{tidy:!1}),turned()||word(d,a-
3/.8,b-2.4,"3+")}},postie:{hat:"postcap",skin:["#b4bfdc","#f1f4fc","#ffffff"],limb:["#22306e","#33479c","#6b82d6"],legs:["#22306e","#33479c","#6b82d6"],scr:["#c98a1b","#1a2148","#2\
8326a"],glow:["#fff0a0","#ffd45e","#c9a04a"],paint:X=>X.repaint((x,y,n)=>{if(Math.hypot((x-37)/25.5,(y-30)/21.5)>.84){const k=(x+y*.8+400)%14;return k<4?n?POST.r:POST.q:k>7&&k<11?n?
"#4a63c0":POST.b:0}return 0}),last:X=>postbag(X,57,42)},lantern:{nocrease:1,skin:["#9c1626","#e0303e","#ff7a62"],limb:["#c98a1b","#ffd045","#fff0ae"],legs:["#c98a1b","#ffd045","#ff\
f0ae"],scr:["#c98a1b","#5a0f16","#7a1420"],glow:["#ffe99a","#ffc62e","#d9921a"],paint:X=>X.repaint((x,y,n)=>{const u=(x-37)/24,a=Math.asin(clamp(u,-1,1));return Math.abs(Math.sin(a*
5))>.965?"#a81b2c":n&&Math.hypot(x-37,y-30)<20+Math.sin(X.f/8)?"#f04a42":0}),over:X=>{const{d,on,P}=X;for(const[y,w]of[[8.4,10],[47.6,11]]){const[a2,b2]=on(37,y);part(d,l=>box(l,Math.
round(a2)-w,Math.round(b2)-2,w*2,4),GOLD,{tidy:!1})}const[a,b]=on(37,5);part(d,l=>curve(l,[[a-4,b],[a-5,b-7],[a+5,b-7],[a+4,b]],1.8,1.8),GOLD,{tidy:!1});const[u,v]=on(37,50);for(const i of[
-2,0,2])line(d,u+i,v,u+i-P.vx,Math.min(55,v+5),i?"#d9921a":"#ffd045",1)}},floss:{skin:["#d9709c","#ffaccb","#ffe0ec"],limb:["#d9709c","#ffaccb","#ffe0ec"],scr:["#b84f7d","#4a1a34",
"#6b2a4c"],glow:["#fff0f6","#ffc0d8","#d9709c"],paint:X=>X.repaint((x,y,n)=>{const r=Math.hypot(x-37,(y-30)*1.1),a=Math.atan2(y-30,x-37),k=(r*.28-a/TAU*2+20)%2;return n&&k<.3?"#ff9\
4bc":n&&k>1&&k<1.3?"#a9dcff":0}),over:X=>{const{d,on}=X,p=[on(26,42),on(48,42),on(43,0),on(31,0)],b=on(37,49)[1],s=part(d,l=>poly(l,[[on(24,43)[0],on(24,43)[1]],[on(50,43)[0],on(50,
43)[1]],[on(43,49)[0],b+2],[on(31,49)[0],b+2]]),["#c9cbe6",WHITE,WHITE],{tidy:!1});only(d,s,l=>{for(let i=-3;i<6;i++){const[a,c]=on(26+i*6,43);line(l,a,c,a+5,c+8,"#ff5d7d",2)}});for(const[
x,y,c]of[[22,22,"#ff5d7d"],[50,16,WHITE],[54,35,"#ff5d7d"]]){const[u,v]=on(x,y);heartOf(d,u,v,[c,c,c],.5)}}},rainbow:{skin:["#b4bfdc","#f1f4fc","#ffffff"],scr:["#8f9cc4","#1c2748",
"#2b3a66"],glow:["#fff0a0","#ffd45e","#c9a04a"],back:X=>{const{d,on,f}=X,[x,y]=on(37,32);part(d,l=>{ell(l,x,y-2,28.7,30.6)},["#ff5d73","#ff5d73","#ff5d73"],{tidy:!1}),[["#ff9a3d",27,
29],["#ffd84d",25,27],["#5de08a",23,25],["#5bb8ff",21,23],["#b48cf0",19,21]].forEach(([c2,a,b])=>ell(d,x,y-2,a,b,c2));const c=Math.round(PY(at(0,y+3)[1]))+OY;for(let i=c*W;i<d.length;i++)
d[i]=null},over:X=>{[[20,38,"#ff6b8a"],[27,45,"#ffd34d"],[48,45.4,"#c79bff"],[55,37.4,"#ff8b3d"]].forEach(([x,y,c])=>{const[u,v]=X.on(x,y);flower(X.d,u,v,c,2.6,c==="#ffd34d"?"#d970\
3a":"#ffc94d")})}},bush:{nocrease:1,skin:["#256b38","#43a052","#8fdc7a"],limb:["#5b3a29","#8a5a3b","#b98154"],legs:["#5b3a29","#8a5a3b","#b98154"],scr:["#1d5a2e","#0c2415","#143a20"],
glow:["#e6ff9f","#b4e06a","#7aa84c"],paint:X=>X.repaint((x,y,n)=>{const h=hash(Math.round(x/2)*17+Math.round(y/2)*5);return n&&h>.82?"#6cc462":n&&h<.16?"#2f8840":0}),over:X=>{[[19,
24,"#ff9db5",WHITE],[37,11.4,"#8fd6ff","#ffd84d"],[55,26,"#ffe168","#ff6b8a"],[24,44,"#c79bff",WHITE],[50,44.6,"#ff9a6b","#fff0a8"]].forEach(([x,y,c,c2],i)=>{const[a,b]=X.on(x,y),t=layer(),
s=part(t,l=>ell(l,a,b,3.6,4.8),[mix(c,INK,.22),c,mix(c,WHITE,.5)]);only(t,s,l=>{for(let q=-4;q<5;q++)rect(l,a+q,b-1+Math.round(a+q)%2,1,2,c2)});const cut2=Math.round(PY(at(a,b+2)[1]))+
OY;t.forEach((k,j)=>{const r=j/W|0;k&&(r<cut2||r===cut2&&j%3)&&(X.d[j]=k)})})}},scoop:{skin:["#4fae9a","#8fe3cc","#d3fbee"],limb:["#a86c30","#e6b06a","#f8d9a2"],legs:["#a86c30","#e\
6b06a","#f8d9a2"],scr:["#3a8a7a","#10302a","#1a4a40"],glow:["#ffe0ec","#ffaccb","#d9709c"],paint:X=>{X.repaint((x,y,n)=>(Math.round(x)*11+Math.round(y)*7)%41<1?"#4a2f22":0)},over:X=>{
const{d,on,f}=X,s=part(d,l=>poly(l,[on(20,43),on(54,43),[on(47,0)[0],on(0,51)[1]],[on(27,0)[0],on(0,51)[1]]]),["#a86c30","#e6b06a","#f8d9a2"],{tidy:!1});only(d,s,l=>{for(let i=-2;i<
12;i++){const[a2,b2]=on(20+i*5,43);line(l,a2,b2,a2+7,b2+9,"#c98a45",1),line(l,a2,b2,a2-7,b2+9,"#c98a45",1)}}),part(d,l=>{for(const[x,h]of[[22,3],[28,1],[34,4],[41,2],[47,4.4],[52,1.6]]){
const[a2,b2]=on(x,42);box(l,Math.round(a2)-3,Math.round(b2)-2,6,Math.round(2+h))}},["#4fae9a","#8fe3cc","#8fe3cc"],{ink:null,tidy:!1});const[a,b]=on(37,8);part(d,l=>ell(l,a-3,b-2,4,
4),REDS,{tidy:!1}),line(d,a-2,b-6,a,b-11,"#2f8840",1),part(d,l=>poly(l,[[a+7,b+2],[a+12,b-11],[a+17,b-9],[a+12,b+4]]),["#a86c30","#e6b06a","#f8d9a2"],{tidy:!1})}},gale:{skin:["#4a5\
068","#767f9c","#aab3cc"],scr:["#363b50","#10131e","#1c2030"],glow:["#ffb066","#f08a3a","#b8602a"],back:X=>leaves(X,0),last:X=>leaves(X,1)},brain:{nocrease:1,skin:["#b8557a","#f08f\
ae","#ffc4d3"],limb:["#5f9c4a","#8fd070","#c8f5a8"],legs:["#5f9c4a","#8fd070","#c8f5a8"],scr:["#7a3050","#240c18","#3a1626"],glow:["#b9ff7a","#8fe050","#5fa030"],paint:X=>X.repaint(
(x,y,n)=>{const u=Math.abs(x-37),w=Math.sin(x*.55+1.7*Math.sin(y*.42))+Math.sin(y*.62+1.3*Math.sin(u*.5));return n&&(u<.8&&y<22||Math.abs(w)<.2)?"#c9678a":0})},beard:{skin:["#b9c4d\
e","#f6f8fd","#ffffff"],limb:["#a81b2c","#d62f3f","#f0616a"],legs:["#1c1a26","#35334d","#5f5d82"],scr:["#d9a08a","#e8b49c","#fbd3bd"],glow:["#35222c","#4a303c","#ffffff"],pupil:"#f\
fffff",hat:"bigsanta",over:X=>{const{d,P,on,x,y}=X,[a,b]=on(x-P.face*2,y+5.2),u=1-P.clear;u>.2&&ell(d,a,b-1.6,2*u,1.8*u,"#f0907c"),u>.7&&rect(d,a-1,b-3,1,1,"#ffc0b0");for(const m of[
-1,1])part(d,l=>blob(l,[[a,b+1.6],[a+5*m,b],[a+10*m,b+2],[a+13*m,b-.6],[a+11*m,b+5],[a+5*m,b+5.6],[a,b+3.8]]),["#b9c4de",WHITE,WHITE],{tidy:!1})}}};HATS.bigsanta=kept(()=>[plot(44,
19,(i,j)=>{if(oval(i,j,38.6,13,4.4,4.4))return i>40||j>15?"v":"w";if(j>12)return Math.abs(i-18)<=(j>17?16:17.4)?j>16?"v":"w":0;const top=i<15?12.4-Math.sqrt(Math.max(0,144-((i-16)*
.8)**2)):.4+Math.max(0,i-19)**2*.024,low=i<34?13:11;return i>1&&j>=top&&j<=low&&i<40?i>22&&j>top+4?"s":j<top+2&&i<20?"h":"r":0}),{r:"#d62f3f",h:"#f0616a",s:"#a81b2c",w:WHITE,v:"#c9\
cbe6"},18,9]),SUITS.beard.over=(was=>X=>inFrame(0,8*X.P.clear,0,0,0,()=>was(X)))(SUITS.beard.over),SUITS.beard.opens=1;const leaves=({d,f,on},front)=>{for(let i=0;i<9;i++){const a=f/
48*TAU+i*TAU/9,z=Math.sin(a);if(z>0!=!!front)continue;const[x,y]=on(37+27*Math.cos(a),(i%2?8+i*.8:45+i*.5)+2.4*z),c=["#e8702a","#ffb02e","#c9402a"][i%3];inFrame(x,y,a*2+i,0,0,()=>part(
d,l=>blob(l,[[-3,0],[0,-2],[3.4,0],[0,2]]),[mix(c,INK,.3),c,mix(c,WHITE,.4)],{tidy:!1}))}},OUTFITS=["plain",...SLOTS.neck,...SLOTS.head,...SLOTS.full],wears=o=>(o?.outfit||"plain").
split("+"),hatOf=o=>wears(o).find(k=>HATS[k])||SUITS[wears(o)[0]]?.hat,turned=()=>Math.abs(M[1])>.3||M[0]<0;function box(l,x,y,w,h,c=1){turned()?poly(l,[[x-.5,y-.5],[x+w-.5,y-.5],[
x+w-.5,y+h-.5],[x-.5,y+h-.5]],c):rect(l,x,y,w,h,c)}const shape=P=>{const g=1+P.fat;return[g*(1+P.sq*.5),g*(1-P.sq),Math.tan(P.lean*DEG)]};function B(P,x,y){const[w,h,t]=shape(P),v=(49-
y)*h;return[37+(x-37)*w-v*t,49+P.by-v]}const inAll=(P,fn)=>inFrame(P.dx,P.dy,P.rot,MID[0],MID[1],fn),spot=(P,fn)=>{let r;return still(()=>inAll(P,()=>{r=at(...fn())})),r},crown=P=>spot(
P,()=>B(P,37,TOPY)),tip=P=>spot(P,()=>B(P,(CLAY?37:SCR(P)[0])-6*P.face,CLAY?41:39)),joint=(P,i)=>B(P,...SHOULDER[i]),hand9=(P,i)=>{const[x,y]=B(P,...HANDS[i]);return[x+P[i?"a2x":"a\
1x"],y+P[i?"a2y":"a1y"]]},between=(v,a,b)=>ease(clamp((v-a)/(b-a))),hand1=(P,i)=>{let[x,y]=hand9(P,i);if(!CLAY||P.free||!P.o||P[i?"z2":"z1"]===0)return[x,y];const s=i?1:-1;for(const[
u,v]of EYES(P)){const n=1-between(Math.abs(x-u+.5),5,11),q=y-v;if(!n||q<=-13||q>=13)continue;const k=between(q,-13,13);x=lerp2(x,u+s*Math.max(s*(x-u),36*k*(1-k)),n),y=lerp2(y,v+lerp2(
-13,13,k),n)}return[x,y]},hand0=(P,i)=>{const h=hand1(P,i),k=P.steady?.[i];return k?[h[0]+k[0],h[1]+k[1]]:h},under=(d,y,above=!1)=>{for(let q=0;q<H;q++){const v=UY(q-OY);(above?v<y:
v>y)&&d.fill(null,q*W,(q+1)*W)}},palm=(P,i)=>spot(P,()=>{const[x,y]=hand0(P,i),a=CLAY?aim(P,i):0;return CLAY?[x+Math.sin(a)*4,y-Math.cos(a)*4]:[x,y]}),only=(d,s,fn)=>{const m=layer();
fn(m),m.forEach((c,i)=>{c&&s[i]&&s[i]!==INK&&(d[i]=c)})},CORNERS=CLAY?[[16,21],[56,21],[56,49],[16,49]]:[[37,7],[16,21],[58,21],[11.6,31],[62.4,31],[17,45],[57,45],[37,49.4]],settle=r=>{
let m=-99;for(const[x,y]of CORNERS)m=Math.max(m,MID[1]+(x-MID[0])*Math.sin(r)+(y-MID[1])*Math.cos(r));return FLOOR+.6-m},mixAll=(r,to,k)=>k>.02?r.map((c,i)=>mix(c,to[i],k)):r,GLOOM=[
"#3b4157","#5b637f","#858fb0"],elbow=(P,i)=>{const s=joint(P,i).slice(),h=hand0(P,i),out=i?1:-1,dx=h[0]-s[0],dy=h[1]-s[1],r=Math.hypot(dx,dy)||1,a=[s[0]+dx*.15+out*5,s[1]+dy*.2+lerp2(
-1,2,between(-dy,-2,6))],b=[h[0]-dx*.25+out*Math.max(0,4-r*.1)*.4*(1-between(Math.abs(dx),5,13)),h[1]-dy*.3],up=between(32-h[1],0,12)*(1-(P.low||0)),n=CLAY?between(comeIn(P,i),-3,7)*
(1-up):0,k=CLAY?between(-out*dx,0,10):0;if(n&&(s[1]=lerp2(s[1],44,n),s[0]+=out*1.4*n,a[1]=lerp2(a[1],Math.max(a[1],45),n)),k){const[p,q]=[lerp2(s[1]+10,s[1]-22,up),lerp2(Math.max(47,
h[1]),h[1]-14,up)];a[0]=lerp2(a[0],s[0]+out*lerp2(2,12,up),k),a[1]=lerp2(a[1],p,k),b[0]=lerp2(b[0],h[0]+out*lerp2(8,3,up),k),b[1]=lerp2(b[1],q,k)}return[s,a,b,h]},aim=(P,i)=>{const c=elbow(
P,i),dx=c[3][0]-c[2][0],dy=c[3][1]-c[2][1];return P[i?"w2":"w1"]??Math.atan2(dx,-dy)},arm=(d,P,i,ramp2)=>{const c=elbow(P,i);CLAY?(part(d,l=>curve(l,c,5,4),ramp2,{n:1}),handOf(d,P,
i,c[3],aim(P,i),P.hand||(P.jacket?P.skin:ramp2))):part(d,l=>curve(l,[c[0],c[1],c[2],c[3]],5,6.4),ramp2,{n:1})},edge=(P,y)=>{if(CLAY)return 20*shape(P)[0];const[g,h]=shape(P);let m=0;
for(const[a,b,c,e]of P.puffs||PUFFS){const v=(y-B(P,a,b)[1])/(e*h);Math.abs(v)<1&&(m=Math.max(m,Math.abs(a-37)*g+c*g*Math.sqrt(1-v*v)))}return m},comeIn=(P,i)=>{const z=P[i?"z2":"z\
1"],[x,y]=hand0(P,i),m=edge(P,y)-Math.abs(x-B(P,37,y)[0]);return z===0?-9:Math.min(m,z?99:57-y,CLAY&&!P.free?y-TOPY-2:99)},inFront=(P,i)=>P[i?"z2":"z1"]??comeIn(P,i)>-3,step=n=>Math.
round(n*SC)/SC,topRise=P=>step(P.by+(49-TOPY)*(1-shape(P)[1])),repaint=(d,s,P,SKIN,fn)=>{const[a,b,c,e,tx,ty]=M,q=a*e-b*c,[w,h,t]=shape(P),firm=!turned(),up=topRise(P),low=step(P.by),
waist=(TOPY+49)/2;for(let i=0;i<s.length;i++)if(s[i]){const n=SKIN.indexOf(d[i]);if(n<0)continue;const X=UX(i%W-OX)-tx,Y=UY((i/W|0)-OY)-ty,u=(e*X-c*Y)/q,v=(a*Y-b*X)/q,k=49+P.by-v,y0=49-
k/h,y=firm?v-(y0<waist?up:low):y0,x=firm&&Math.abs(w-1)<.05?u+step(k*t):37+(u+k*t-37)/w,r=fn(x,y,n);r&&(d[i]=Array.isArray(r)?r[n]:r)}},SLEEVE=["#1c2a5c","#2f438c","#5a70c0"],jacket=(X,k)=>X.
repaint((x,y,n)=>{const u=Math.abs(x-36),v=48.6-y;return y<lerp2(50,39.2,k)?0:u<1.5&&y>40.6?u<.8&&y<43?"#ff8a8c":"#d62f3f":u<v*.72?n?"#ffffff":"#c9cbe6":u<v*.72+1.5?SLEEVE[2]:y>44&&
y<45.3&&x>46&&x<50?"#ffffff":u<3.2&&y>45&&x>36?"#ffd045":SLEEVE[n?1:0]}),GROUND2=OY+FLOOR+1;function figure(d,P,o={}){if(!(P.suit?[P.suit]:wears(o)).length&&!hatOf(o))return dress(
d,P,o);if(Math.abs(P.rot||0)>.3){const t2=layer(),up=30;dress(t2,{...P,dy:P.dy-up},{...o,held:void 0,onHead:void 0,behind:void 0});let i=t2.length-1;for(;i>0&&!t2[i];)i--;const deep=Math.
floor(i/W)+Math.round(up*.8)-GROUND2;deep>0&&(P.dy-=deep/.8)}const t=layer();dress(t,P,o);for(let y=GROUND2+1;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]&&(t[y*W+x]=null,y===GROUND2+1&&t[GROUND2*
W+x]&&(t[GROUND2*W+x]=INK));t.forEach((c,i)=>{c&&(d[i]=c)})}function dress(d,P,o={}){P.dx=Math.round(P.dx*.8)/.8,P.dy=Math.round(P.dy*.8)/.8,P.by=Math.round(P.by*.8*2)/2/.8;const f=o.
f||0,on=P.suit?[P.suit]:wears(o),suit=SUITS[on[0]],own2=COLOURS[o.colour]||Object.values(COLOURS)[0],hat=P.nohat?null:P.suit?suit?.hat:hatOf(o),SK0=suit?.skin||own2.skin,SKIN=CLAY?
P.gloom>.02?SK0.map(c=>mix(c,P.tint||"#ffffff",P.gloom)):SK0:mixAll(SK0,P.tint||GLOOM,P.gloom),LIMB=mixAll(suit?.limb||SKIN,SLEEVE,suit?.sleeves||P.jacket||0),DARK=LIMB.map((c,i)=>mix(
c,LIMB[0],i?.45:0)).map((c,i)=>i?c:mix(c,INK,.22));P.eyesAt=suit?.eyes,P.pupil=suit?.pupil,P.hand=suit?.sleeves?SKIN:0,P.skin=SKIN;const X={d,P,o,f,SKIN,own:own2,on:(x,y)=>B(P,x,y)};
inAll(P,()=>{o.behind?.(d,P),suit?.back?.(X);for(const k of on)WORN[k]?.back?.(X);const lift=P.tuck*5;[...HIPS.keys()].forEach(i=>{const[x,w]=HIPS[i],fx=P[`f${i+1}x`],fy=P[`f${i+1}\
y`]-lift,[hx]=B(P,x+w/2,49),y1=FLOOR+1+fy,y0=Math.min(49+P.by-4,y1-3),a=hx-w/2,b=x+fx*1;part(d,l=>{Math.abs(b-a)<1.2&&!turned()?rect(l,Math.round(b),Math.round(y0),w,Math.round(y1)-
Math.round(y0)):poly(l,[[a-.5,y0],[a+w-.5,y0],[b+w-.5,y1-.5],[b-.5,y1-.5]]),CLAY||box(l,Math.round(b)-1,Math.round(y1)-3,w+1,3)},suit?.legs||LIMB,{n:1})});const front=[inFront(P,0),
inFront(P,1)];if(!P.noarms)for(const i of[0,1])(!front[i]||comeIn(P,i)<9)&&arm(d,P,i,!CLAY&&i?DARK:LIMB);const s=part(d,l=>body(l,P),SKIN,{n:CLAY?2:3});X.s=s,X.repaint=fn=>repaint(
d,s,P,SKIN,fn),X.only=fn=>only(d,s,fn);const bodyOnly=P.bare&&d.slice(),fromTop=49-28*P.bare+P.dy+P.by,below=from=>s.forEach((c,i)=>{c&&(i/W|0)-OY>=fromTop&&(d[i]=from[i])});if(CLAY){
const T=suit?.skin?suit.top:P.gloom>.02?own2.top.map(c=>mix(c,P.tint||"#ffffff",P.gloom)):own2.top;T&&repaint(d,s,P,SKIN,(x,y,n)=>n&&y<21.9?T[1]:n&&y<23.9&&x>16.8?T[0]:0),own2.glaze&&
!suit?glaze(X,own2.glaze):P.join!==0&&P.dy>-40&&[...HIPS.keys()].forEach(i=>{if(Math.abs(P.rot)<.02&&P.by<4){const[hx]=B(P,HIPS[i][0]+2.5,49);only(d,s,l=>rect(l,Math.round(hx-2.5),
49+P.by-1,5,1,SKIN[1]))}})}else if(!suit?.nocrease)for(const[x,y,l]of[[34,10,[[-1,3],[-1,2],[0,1],[1,0],[2,0],[3,-1],[4,-1]]],[50,18,[[0,2],[1,1],[2,1],[3,1]]]])for(const[i,j]of l){
const[u,v]=B(P,x+i,y+j);only(d,s,m=>rect(m,u,v,1,1,SKIN[2]))}{const plain=X.repaint,to=P.tint?[P.tint,P.tint,P.tint]:GLOOM;!CLAY&&P.gloom>.02&&(X.repaint=fn=>plain((x,y,n)=>{const r=fn(
x,y,n),c=Array.isArray(r)?r[n]:r;return c?mix(c,to[n],P.gloom):0})),suit?.paint?.(X),X.repaint=plain}P.jacket&&jacket(X,P.jacket),P.bare&&below(bodyOnly),o.mark?.(X),P.mark?.(X);const e=P.
eye||"calm";if(CLAY){const EY=suit?.eye||own2.eye||INK,SH=suit?.shine||own2.shine||WHITE,kept2=P.bare&&d.slice();if(suit?.face?.(X),kept2&&(suit?.over?.(X),below(kept2)),P.noface||
only(d,s,l=>{for(const[x,y,k]of EYES(P))whole(x,y,()=>eye(l,x,y,e,P,k,EY,SH,SKIN[1]))}),P.mouth>.06){const[x,y]=B(P,37-5.6*P.face,42),h=Math.max(1,Math.round(P.mouth*5));only(d,s,l=>{
box(l,x-3,y-h/2,6,h,EY),h>3&&box(l,x-1,y-h/2+h-2,3,1,"#ff8fa3")})}}else{const face=(look,on2)=>{const[RIM,DK,SC2]=look?.scr||own2.scr,[G1,G2,G3]=(look?.glow||own2.glow).map(c=>mix(
DK,c,.25+.75*P.scr)),[x,y]=SCR(P),g=layer();X.G=[G1,G2,G3],X.DK=DK;const p=PANE(x,y,14.4,8.8).map(([a,b])=>B(P,a,b)),pane=part(g,l=>poly(l,p),[DK,SC2,SC2],{n:1,ink:RIM});g.forEach(
(c,i)=>{c&&s[i]&&on2(i)&&(d[i]=c)}),X.pane=pane,X.x=x,X.y=y;const scr2=fn=>{const m=layer();fn(m),m.forEach((c,i)=>{c&&pane[i]&&s[i]&&on2(i)&&(d[i]=c)})};X.scr=scr2,P.show?scr2(l=>P.
show(l,(a,b)=>B(P,x+a,y+b),X.G,f,X)):scr2(l=>{for(const[u2,v2,k]of EYES(P))whole(u2,v2,()=>eye(l,u2,v2,e,P,k,G1,G2,G3));const[u,v]=B(P,x-P.face*1.2,y+5.6),h=P.mouth*4.4;if(h<.7)box(
l,Math.round(u)-2,Math.round(v),5,1,G1);else{const w=2.5+P.mouth;box(l,Math.round(u-w),Math.round(v-h*.6),Math.round(w*2),Math.round(h)+1,G1),h>2.4&&box(l,Math.round(u-w)+1,Math.round(
v-h*.6)+1,Math.round(w*2)-2,Math.round(h)-1,DK)}})};if(face(suit,()=>!0),suit?.opens&&P.clear>.35){const a=X.pane.findIndex(c=>c)/W|0,b=X.pane.findLastIndex(c=>c)/W|0,y1=lerp2(a-2,
b+1,ramp(P.clear,.35,1));face(null,i=>(i/W|0)<=y1)}suit?.face?.(X)}o.onHim?.(d,P,X),P.bare||suit?.over?.(X);for(const k of on)WORN[k]?.over?.(X);if(hat&&putHat(X,hat),o.onHead?.(d,
P),!P.noarms){for(const i of[0,1])if(front[i]){o.held&&P.under&&o.held(d,P);const m=layer(),R=(comeIn(P,i)+3)*3.4*.8,[hx,hy]=at(...hand0(P,i)),qx=PX(hx)+OX,qy=PY(hy)+OY;arm(m,P,i,!CLAY&&
i?DARK:LIMB),m.forEach((c,j)=>{c&&(!s[j]||R>0&&Math.hypot(j%W-qx,(j/W|0)-qy)<R)&&(d[j]=c)})}}o.held&&!(P.under&&(front[0]||front[1]))&&o.held(d,P),suit?.last?.(X);for(const k of on)
WORN[k]?.last?.(X)})}const putHat=(X,name)=>{const[rows,pal,cx=rows[0].length>>1,deep=2,ox=0,full2]=HATS[name](X.f),sink2=deep+(!CLAY&&["tophat","wizard","beanie","postcap"].includes(
name)?2:0),draw2=(x2,y2,fn)=>full2?whole(x2,y2,fn):fn(),[x,y]=B(X.P,37+ox-0,TOPY),h=X.P.hat*16,k=X.P.off;if(k>0){const[u,v]=at(x,y),a=lerp2(X.P.rot,0,k),p=lerp2(u,W-OX-2-Math.max(cx,
rows[0].length-cx),k),q=lerp2(v,FLOOR+1-sink2,k)-9*Math.sin(Math.PI*k);still(()=>inFrame(0,0,Math.abs(a)<.05?0:a,p,q,()=>draw2(p,q,()=>inked(X.d,Math.round(p)-cx,Math.round(q)-rows.
length+sink2,rows,pal))));return}const go2=()=>draw2(x,y-h,()=>inked(X.d,Math.round(x)-cx,Math.round(y-h)-rows.length+sink2,rows,pal));if(turned())go2();else{const[u,v]=at(x,y-h).map(
Math.round);still(()=>draw2(u,v,()=>inked(X.d,u-cx,v-rows.length+sink2,rows,pal)))}},IN=[25,41],aside=(p,q,k)=>[lerp2(p[0],q[0],k),lerp2(p[1],q[1],k)],lump=(k,r=7.4)=>{const a=Math.
PI*(1.12+1.02*Math.sin(Math.PI*k));return[37+21*Math.cos(a),30+17*Math.sin(a),r,r]},pull=(a,k,P,m)=>{const h=a.high||TALL[a.item]||10,[tx,ty]=a.at,sit=P.a1x,sat=P.a1y,near=go(k,0,.14),
out=go(k,.56,.74),low=go(k,.74,.9),off=go(k,.93,1),s=clamp((k-.12)/.44),found=k>.46&&k<.62;s>0&&s<1&&(P.puffs=[...PUFFS,lump(s,7.6*Math.min(1,s*6,(1-s)*6)+1)]),k>.16&&k<.47&&(P.show=
(l,q2,G)=>loader(l,q2,G,Math.round(k*32))),P.lean+=5*bump(k,.1,.2,.24,.34)-5*bump(k,.26,.36,.4,.5),P.sq+=.05*bump(k,.5,.55,.57,.66),P.face=lerp2(P.face,.1,bump(k,0,.1,.5,.7)),P.lx=
k>.56&&k<.95?-1:0,P.ly=k>.7&&k<.95?1:0,P.eye=found?"wide":"calm";const[x,y]=aside(aside(aside(HANDS[0],IN,near),a.out||[clamp(tx+5,3,9),38],out),[tx+5,Math.min(52,ty-h*.4)],low),q=H1(
x,y);P.a1x=lerp2(q.a1x,sit,off),P.a1y=lerp2(q.a1y,sat,off),P.z1=k>.66&&k<.96?1:0;const[u,v]=palm(P,0),on=k>.9;return{x:on?tx:u-5*clamp((k-.56)/.15),y:on?ty:Math.min(55,v+h*.4),size:k<
.5?0:1,under:k<.68,beak:k>=.68}},A={},back=p=>Object.fromEntries(Object.entries(p).map(([k,v])=>[k,typeof v=="function"?(...a)=>{const i=k==="pose"?0:k==="onHead"?2:1;return a[i]=p.
len-1-a[i],v(...a)}:v])),add=(id,group,name,def)=>{A[id]={group,name,len:LOOP,...def,outro:def.outro||def.intro&&back(def.intro)}},EGG="Easter eggs",mul=(a,k)=>Object.fromEntries(Object.
entries(a).map(([n,v])=>[n,(REST[n]||0)+(v-(REST[n]||0))*k])),glide=(f,...k)=>{let i=0;for(;i<k.length-2&&f>=k[i+1][0];)i++;const[a,p]=k[i],[b,q]=k[i+1]||k[i],t=b>a?go(f,a,b):1,o={};
for(const n of new Set([...Object.keys(p),...Object.keys(q)]))n in REST?o[n]=lerp2(p[n]??REST[n],q[n]??REST[n],t):o[n]=/^w[12]$/.test(n)&&typeof p[n]=="number"&&typeof q[n]=="numbe\
r"?lerp2(p[n],q[n],t):(t<.5?p:q)[n];return o},H1=(x,y)=>({a1x:x-HANDS[0][0],a1y:y-HANDS[0][1]}),H2=(x,y)=>({a2x:x-HANDS[1][0],a2y:y-HANDS[1][1]}),UP1=CLAY?H1(6.6,21):H1(5,23),UP2=CLAY?
H2(65.4,21):H2(69,23),UP={...UP1,...UP2},breathe=f=>({sq:wave(f,1)>.3?.036:0}),onHat=o=>{const h=hatOf(o);if(h){const[rows,,,sink2=2]=HATS[h](0);return rows.length-sink2}return{robot:12,
toast:4,clock:11,flowerbox:14,eggs:9,castle:26,crate:12,telly:15,chimney:21,thunder:6,afro:4,lantern:10,rainbow:8,scoop:12,bush:3}[wears(o)[0]]||0},PHASE=CLAY?[0,.25,.5,.75]:[0,.5],
steps=(f,v,n,lift,phase=PHASE)=>{const P={};return phase.forEach((p,i)=>{const k=((f/n+p)%1+1)%1;P[`f${i+1}x`]=k<.5?v*n*(k-.25):v*n*(.75-k),P[`f${i+1}y`]=k<.5?0:-lift*arc((k-.5)*2)}),
P},feet=(x,y)=>Object.fromEntries(PHASE.flatMap((_,i)=>[[`f${i+1}x`,x],[`f${i+1}y`,y]])),over=(k,hop=8)=>{const r=Math.PI*k;return{rot:r,dy:k?settle(r)*Math.min(1,k*4)-(k<1?hop*arc(
k):0):0,off:ease(clamp((k-.3)/.6))}},mote=(d,x,y,r,c,e="#8f8bab")=>{part(d,l=>ell(l,x,y,r,r),[e,c,WHITE],{tidy:!1})},notes=(e,f,x,y,n=3,dir=-1)=>{for(let i=0;i<n;i++){const k=(f+i*
48/n)%48,u=x+dir*k*.45+Math.sin(k/5)*2,v=y-k*.5;k<40&&grow(e,Math.min(1,(k+1)/5,(40-k)/5),u+2,v+5,d=>art(d,u,v,i%2?[".##",".#.",".#.","##.","##."]:[".####",".#..#",".#..#","##.##",
"##.##"],{"#":["#ffd166","#a9e0ff","#ff9db0"][i%3]}))}},bang=(d,k,x,y,r=9)=>{if(k>=0&&k<5)for(let i=0;i<8;i++){const a=i*TAU/8+.3,z=r*(.7+k*.14);for(let q=0;q<2;q++)raw(d,x+Math.cos(
a)*(z+q),y+Math.sin(a)*(z+q),WHITE)}},shout=(d,x0,y0,t,k,c="#ffd45e")=>{const[x,y]=onPage(x0,y0,[...t].reduce((n,q)=>n+LETTERS[q][0].length+1,-1),5);return grow(d,k,x+9,y+5,l=>part(
l,m=>word(m,x,y,t,1),[c,c,c],{tidy:!1}))};Object.assign(LETTERS,{T:["###",".#.",".#.",".#.",".#."],U:["#.#","#.#","#.#","#.#","###"],S:["###","#..","###","..#","###"],P:["###","#.#",
"###","#..","#.."],C:["###","#..","#..","#..","###"],L:["#..","#..","#..","#..","###"],M:["#...#","##.##","#.#.#","#...#","#...#"],R:["##.","#.#","##.","#.#","#.#"],W:["#...#","#..\
.#","#.#.#","##.##","#...#"],D:["##.","#.#","#.#","#.#","##."],V:["#.#","#.#","#.#","#.#",".#."],X:["#.#","#.#",".#.","#.#","#.#"],J:["..#","..#","..#","#.#","###"],":":[".","#",".",
"#","."],"-":["...","...","###","...","..."],"%":["#.#","..#",".#.","#..","#.#"],0:["###","#.#","#.#","#.#","###"],1:[".#","##",".#",".#",".#"],2:["##.","..#",".#.","#..","###"],3:[
"###","..#",".##","..#","###"],4:["#.#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],6:["###","#..","###","#.#","###"],7:["###","..#",".#.",".#.",".#."],8:["###","#.#",
"###","#.#","###"],9:["###","#.#","###","..#","###"],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."],"/":["..#","..#",".#.","#..","#.."]});const TINTS={r:"#ff5d73",o:"\
#ff9d4d",y:"#ffd84d",g:"#5de08a",b:"#5bb8ff",w:"#ffffff",p:"#b496f5",k:"#0b0f20",n:"#b98154",m:"#ff9dbd",d:"#6d7596"},scr=(rows,dx=0,dy=0)=>(l,q,[G1,G2,G3])=>{const w=rows[0].length,
h=rows.length,[u,v]=q(dx,dy);art(l,Math.round(u-w/2),Math.round(v-h/2),rows,{...TINTS,"#":G1,"+":G2,"-":G3})},text=(t,dx=0,dy=0,c)=>(l,q,G)=>{const at0=q(dx,dy);if(SC!==1)return whole(
...at0,()=>text(t,dx,dy,c)(l,q,G));const w=[...t].reduce((a,k)=>a+LETTERS[k][0].length+1,-1),[u,v]=q(dx,dy),rows=Array.from({length:5},(_,j)=>[...t].map(k=>LETTERS[k][j]).join("."));
art(l,Math.round(u-w/2),Math.round(v-2.5),rows,{"#":c||G[0]},MIRROR)},both=(...l)=>(...a)=>l.forEach(fn=>fn?.(...a));add("idle","Waiting","Stands there",{pose:f=>({track:1,...breathe(
f)})}),add("sway","Waiting","Shifts his weight",{len:96,pose:f=>{const s=flip(f,24,8);return{lean:2.4*s,...CLAY?{f1y:s>.9?0:-2*arc(clamp((1-s)/2)),f4y:-2*arc(clamp((1+s)/2))}:{},sq:.03*
arc(clamp((s+1)/2)),face:REST.face-.3*s,a1x:-1*s,a2x:-1*s,eye:f%48===20||f%48===21?"shut":"calm"}}}),add("stare","Waiting","Looks at you",{len:96,pose:f=>{const k=bump(f,6,16,80,92);
return{...breathe(f),face:REST.face*(1-k),eye:f>28&&f<31||f>60&&f<63?"shut":k>.5?"open":"calm",lean:5*bump(f,40,48,70,78),sq:-.05*bump(f,40,48,70,78)}}});const moonOn=(l,q,G)=>{for(const[
i,j]of[[0,-3],[1,-3],[-1,-2],[0,-2],[-2,-1],[-1,-1],[-2,0],[-1,0],[-2,1],[-1,1],[0,1],[-1,2],[0,2],[1,2],[2,1],[3,1]]){const[u,v]=q(i,j);box(l,Math.round(u),Math.round(v),1,1,"#ffe\
08a")}for(const[i,j]of[[5,-2],[-6,0]]){const[u,v]=q(i,j);box(l,Math.round(u),Math.round(v),1,1,G[2])}};add("over","Waiting","Does as if he were a small cloud",{len:272,about:"Quiet\
 hours: nothing to see here, only weather",pose:f=>{const up=bump(f,56,76,196,214),x=glide(f,[0,{dx:0}],[24,{dx:-9}],[48,{dx:0}],[216,{dx:0}],[246,{dx:9}],[272,{dx:0}]).dx;return{sunk:lerp2(
31,14,up)+.7*wave(f/3,1),dx:x,face:0,noarms:1,lx:f>80&&f<116?flip(f,18):0,scr:.75,show:f>124&&f<172?moonOn:void 0,eye:f>118&&f<178?"shut":f>178&&f<192?"happy":f>192||f%50<3?"shut":
"open"}},intro:{len:30,pose:f=>({...glide(f,[0,{}],[10,{sq:.06,face:0}],[30,{sunk:31,face:0,scr:.75}]),eye:f>10?"shut":"open"})},outro:{len:20,pose:f=>({...glide(f,[0,{sunk:31,face:0,
scr:.75}],[14,{sq:-.05}],[20,{}]),eye:"open"})}}),add("quiet","Waiting","Sits down",{len:96,pose:f=>({by:5.5,sq:wave(f/2,1)>.2?.03:0,...H1(12,48),...H2(60,48),eye:f>40&&f<74||f%96===
10?"half":"calm"})});const spin=(d,x,y,w=1)=>{const n=Math.max(1,Math.round(4*Math.abs(w)));for(let j=0;j<9;j++)for(let i=-n;i<=n;i++){const k=COIN[j][n===4?i+4:Math.abs(i)===n?i<0?
COIN[j].search(/k/):COIN[j].lastIndexOf("k"):Math.round(i/n*4)+4];COINS[k]&&raw(d,Math.round(x)+i,Math.round(y)-4+j,COINS[k])}};add("coin","Small moments",CLAY?"Had a coin baked in\
to him":"It rains one coin",{len:64,once:1,pose:f=>{const a=bump(f,1,6,12,16);return CLAY?{...mul(H1(27,47),a),w1:lerp2(-2.9,-3.6,a),z1:1,sq:.05*bump(f,8,10,11,14),eye:f>13&&f<34?"\
wide":f>40?"happy":"calm",lx:f>13?-1:0,ly:f>26&&f<42?1:0}:{gloom:.5*bump(f,0,8,14,24),sq:.08*bump(f,6,9,10,14),eye:f>12&&f<36?"wide":f>40?"happy":"calm",lx:f>13?-1:0,ly:f<24&&f>13?
-1:f>26&&f<42?1:0}},fx:(d,f,P)=>{if(f<12)return;const[hx,hy]=CLAY?palm(P,0):[14,20],t=ramp(f,12,30),b=arc(ramp(f,30,36))*6+arc(ramp(f,36,40))*2,gone=ramp(f,46,63)**2;grow(d,Math.min(
1,(f-11)/4),CLAY?27:hx,CLAY?47:hy,l=>spin(l,lerp2(CLAY?27:hx,2,t)-30*gone,lerp2(CLAY?47:hy,51,t*t)-(CLAY?2:12)*arc(t)-b,f<38||gone?Math.cos((f-38-(gone?8:0))*.7):1)),f>40&&f<48?twinkle(
d,f-40,[[-6,42,0],[10,45,3]]):f>30&&dust(d,f-30,2,5)}}),add("yawn","Small moments","Yawns",{len:56,once:1,pose:f=>{const k=bump(f,4,16,32,44);return CLAY?{sq:-.16*k+.1*bump(f,40,45,
46,52),lean:-4*k,...mul({...UP1,...H2(66,30)},k),eye:k>.25?"shut":f>44?"half":"calm"}:{mouth:1.3*k,sq:-.08*k,fat:.04*k,...mul({...UP1,...H2(70,34)},k),eye:k>.25?"shut":f>44?"half":
"calm"}}}),add("sneeze","Small moments",CLAY?"Sneezes himself out of shape":"Sneezes a small storm",{len:60,once:1,pose:f=>{const k=bump(f,3,17,18,20),s=bump(f,18,20,24,30),w=f>24?
Math.sin((f-24)*.9)*(1-ramp(f,24,50)):0;return{lean:-9*k+14*s,sq:-.1*k+.26*s+.08*w,dx:3*s,fat:CLAY?0:.07*k-.06*s,mouth:CLAY?0:.4*k+.9*s,a1y:-5*k,a2y:-5*k,eye:f>5&&f<28?"shut":f>28&&
f<46?"wide":"calm"}},fx:(d,f)=>{const k=f-19;if(!(k<0||k>16))for(let i=0;i<12;i++){const r=hash(i+3),x=12-(6+26*r)*ramp(k,0,12),y=36-14*(hash(i)-.3)*ramp(k,0,12)+k*k*.07;k<10+6*r&&
(CLAY?rect(d,x,y,1+i%2,1+i%2,i%3?"#d97757":"#b4553a"):drop(d,x,y,i%3?"#8fd6ff":WHITE))}}});const dots=(d,f,x=CLAY?-8:-13,y=CLAY?5:-6,k=1)=>bubble(d,x,y,17,9,(x2,y2,d2)=>{for(let i=0;i<
3;i++)rect(d2,x2+3+i*4,y2+4-((f-i*4+48)%24<6?2:0),2,2,"#5b55a0")},k);add("pace","Thinking","Walks up and down",{len:120,pose:f=>{const g=(f+24)%60,back2=(f+24)%120>=60?-1:1,v=.5,w=Math.
min(g,48),t=go(g,48,60),on=clamp(Math.min(w,48-w)/3),q=steps(w+3,v,12,2.6),P={};for(const k in q)P[k]=q[k]*on*(k.endsWith("x")?back2:1);return g>48&&HIPS.forEach((_,i)=>{P[`f${i+1}\
y`]=-2.2*arc(clamp((g-48-i%2*5)/6))}),{...P,dx:back2*(12-v*w),face:back2*lerp2(1,-1,t)*(CLAY?.4:.65),lx:g>48?0:-back2,ly:1,lean:back2*2.4*on,dy:on&&g%6>1&&g%6<5?-1.25:0,a1x:-1.6*wave(
g,4)*on,a2x:1.6*wave(g,4)*on,eye:g>50&&g<57?"shut":"half"}}});const tap=(f,n)=>{const g=(f%n+n)%n;return g<2?1:g<3?.5:0},typing=(f,n,m)=>{const a=tap(f,n),b=tap(f+n/2,n);return{...H1(
4+Math.floor(f/n)%2*2,49+2*a),...H2(20+Math.floor(f/n)%3,49+2*b),z1:1,z2:1,w1:-2.6,w2:-2.5,lean:5,ly:1,lx:-1,face:.6,...m}};add("wave","Needs you","Waves",{pose:f=>{const s=Math.sin(
TAU*f/12);return{face:.1,lean:-3,...H1(6+3*s,CLAY?20:22),w1:CLAY?-.35+.4*s:void 0,eye:f%48<30?"happy":"open",sq:.02*s}}}),add("ask","Needs you","Has a question",{pose:f=>({...breathe(
f),lean:4*flip(f,24,8),...H1(8,22),eye:"open",ly:0}),fx:(d,f)=>bubble(d,CLAY?-10:-14,CLAY?-2:-8,11,11,(x,y,d2)=>word(d2,x+4,y+3,"?","#5b55a0"),1)}),add("knock","Needs you","Knocks \
on the glass",{len:56,pose:(f,o={})=>{const k=Math.max(...[8,14,20].map(s=>bump(f,s-3,s,s+1,s+3))),u=bump(f,0,5,24,32),w=bump(f,28,34,46,52);return o.side?{face:.6,lx:-1,zoom:1,...mul(
H1(1-5*k,33),u),z1:0,w1:CLAY?lerp2(-2.9,-1.6,u):void 0,sq:.02*k,lean:2*u,eye:"half"}:{face:0,zoom:1,...mul(H1(CLAY?36:23,CLAY?40:15),u),z1:u>.3||CLAY?1:0,w1:CLAY?lerp2(-2.9,-6.4,u):
void 0,a1y:(CLAY?2:-29)*u-3*(1-k)*u,sq:.03*k,lean:3*w,eye:w>.4?"wide":"open",lx:w>.4?flip(f,6,2):0}},fx:(d,f,P,o={})=>{if(!o.side)for(const s of[8,14,20])bang(d,f-s,CLAY?36:23,CLAY?
33:12,8)}}),add("party","Done","Jumps for joy",{len:64,once:1,pose:f=>{const g=f<44?f%22:99,h=g>4&&g<17?arc((g-4)/13):0,c=g<6?arc(g/6):g>15&&g<22?arc((g-15)/7):0;return{dy:-15*h,sq:.16*
c-.07*h,...mul(UP,Math.max(h,.6*go(f,0,7))*(1-ramp(f,46,60))),...h?feet(0,1.5):{},eye:f<54?"happy":"calm",face:0}},fx:(d,f)=>{dust(d,f-17,37,14),dust(d,f-39,37,14);for(const s of[6,
28])for(let i=0;i<54;i++){const k=f-s-i%11,x=15+i*17%45;if(k<0)continue;const y=38-8*hash(i)+.16*k*k+k*.5;y<55?rect(d,x+3*Math.sin(k/3+i),y,1+Math.floor(k/2+i)%2,1,["#ff6b7d","#ffd\
166","#4fd18b","#6cc4ec","#b496f5"][i%5]):k<40-i%9&&rect(d,x,55,2,1,["#ff6b7d","#ffd166","#4fd18b","#6cc4ec","#b496f5"][i%5])}}}),add("dizzy","Something failed","Sees stars",{pose:f=>({
lean:6*wave(f,1),dx:2*wave(f,1),sq:.05+.03*wave(f,2),...steps(f,.3,24,1),a1y:2,a2y:2,mouth:CLAY?0:.3,eye:"x"}),fx:(d,f,P,o)=>{const[x,y]=crown(P);stars3(d,f,x,y-4-onHat(o),12)}}),add(
"faint","Something failed","Tips over",{len:72,once:1,pose:f=>{const k=go(f,6,18)-go(f,56,70);return{...over(k),...feet(0,-3*bump(f,26,28,29,32)+3*bump(f,33,35,36,40)),a1x:-4*k,a2x:4*
k,eye:f<7?"wide":f<58?"x":"calm"}},fx:(d,f)=>{dust(d,f-18,37,18)}}),add("wake","Waking up","Wakes up all at once",{once:1,pose:f=>{const k=1-go(f,2,6),j=f>3&&f<17?arc((f-3)/14):0;return{
by:6*k,sq:.1*k+.12*bump(f,16,18,20,26)-.08*j,dy:-12*j,...mul(UP,j),eye:f<3?"shut":f<34?"wide":"calm",lx:f>18&&f<40?flip(f,5,2):0,scr:lerp2(1,.35,k)}},fx:(d,f)=>dust(d,f-17,37,16)}),
add("stretch","Waking up","Has a long stretch",{len:72,once:1,pose:f=>{const k=1-go(f,4,18),a=bump(f,16,28,44,52),b=bump(f,50,55,58,66);return{by:6*k,sq:.1*k-.2*a+.14*b,...mul({a1x:UP1.
a1x+4,a1y:UP1.a1y-4,a2x:UP2.a2x-4,a2y:UP2.a2y-4},a),lean:5*wave(f,2)*a,eye:f<14||a>.3?"shut":b>.2?"half":"calm",scr:lerp2(1,.35,k)}}}),add("hearts","You click","Likes you a lot",{len:56,
once:1,pose:f=>{const k=bump(f,2,9,40,52),s=Math.sin(f/1.8);return{face:REST.face*(1-k),lean:4*k*Math.sin(f/3.6),sq:.04*k*s,...mul({...H1(27,CLAY?44:46),...H2(CLAY?45:47,CLAY?44:46)},
k),z1:k>.4?1:0,z2:k>.4?1:0,w1:CLAY?lerp2(-3,.9,k):void 0,w2:CLAY?lerp2(3,-.9,k):void 0,eye:k>.5?"happy":"calm"}},fx:(d,f)=>hearts(d,f,37,CLAY?20:6)}),add("nuzzle","You click","Lean\
s in",{len:52,once:1,pose:f=>{const k=bump(f,2,10,36,48);return{dx:(-4+1.5*Math.sin(f/2.5))*k,lean:10*k+2*Math.sin(f/2.5)*k,sq:.05*k,eye:k>.4?"happy":"calm"}},fx:(d,f)=>hearts(d,f,
10,CLAY?20:8,2,14)}),add("ruffle","You keep clicking","Is ticklish",{len:56,once:1,pose:f=>{const k=bump(f,0,4,42,52),s=Math.sin(f*.95)*k;return{lean:5*s,sq:.07*Math.sin(f*1.9)*k,dx:s,
...mul({...H1(20,46),...H2(52,46)},k),a1y:2*s,a2y:-2*s,z1:k>.4?1:0,z2:k>.4?1:0,...steps(f,.4*k,8,2*k),mouth:CLAY?0:.55*k,eye:k>.3?"happy":"calm"}}}),add("drag","You pick it up","Da\
ngles",{pose:f=>({dy:-9,rot:5*DEG*wave(f,2),sq:-.05,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,1.6+1.6*Math.sin(TAU*(f/12+p))])),...mul(UP,.35),a1y:-7+4*wave(f,4),a2y:-7-4*
wave(f,4),eye:"wide",lx:flip(f,12),noshadow:1})}),add("shaken","You pick it up","Gets shaken",{len:24,pose:f=>{const t=f*TAU/8,a=Math.sin(t),b=Math.sin(t-1.1);return{dy:-9-1.5*Math.
cos(t*2),dx:3*a,rot:11*DEG*a,lean:14*b,sq:.08*Math.sin(t*2),...Object.fromEntries(PHASE.map((_,i)=>[`f${i+1}x`,-4*b])),...feet(-4*b,2),...mul(UP,.6),a1x:-6-6*b,a2x:6-6*b,gloom:CLAY?
0:.25,mouth:CLAY?0:.9,eye:"wide",lx:b>0?1:-1,ly:Math.cos(t)>0?1:-1,noshadow:1}},fx:CLAY?void 0:(d,f)=>{for(let i=0;i<8;i++){const k=(f+i*3)%24/24;k<.8&&drop(d,23+i*13%30,44+16*k,i%
3?"#8fd6ff":WHITE)}}}),add("woozy","You pick it up","Still turning after a good shake",{len:38,once:1,pose:f=>{const k=1-go(f,24,37),w=Math.sin(f*TAU/15)*k;return{lean:9*w,dx:2*w,sq:.08*
k+.04*Math.sin(f*TAU/7.5)*k,a1x:-3*k,a2x:3*k,...mul(steps(f,.5,15,1),k),mouth:CLAY?0:.3*k,eye:f<25?"x":f<31?"shut":"calm"}},fx:(d,f,P,o)=>{const[x,y]=crown(P);f<27&&stars3(d,f,x,y-
5-onHat(o),11)}}),add("fall","You pick it up","Falls",{pose:f=>({dy:-9,rot:4*DEG*wave(f,4),sq:-.08,...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(f,8),...Object.fromEntries(PHASE.map(
(p,i)=>[`f${i+1}y`,-1+2*Math.sin(TAU*(f/8+p))])),mouth:CLAY?0:.8,eye:"wide",noshadow:1})}),add("land","You pick it up",CLAY?"Is flat for a moment":"Lands softly, mostly",{len:56,once:1,
pose:f=>{const k=1-go(f,CLAY?20:8,CLAY?28:20),w=f>=18?.1*Math.sin((f-18)*.9)*(1-ramp(f,18,46)):0;return{by:6*k,sq:(CLAY?.55:.36)*k*(f<2?.5:1)+w,a1x:-5*k,a2x:5*k,a1y:4*k,a2y:4*k,eye:f<
16?"x":f<34?"wide":"calm"}},fx:(d,f)=>dust(d,f-1,37,24)});const WALK=5/6,RUN=CLAY?2:1.875;add("walk","Getting around",CLAY?"Scuttles":"Toddles",{len:48,speed:WALK,pose:f=>CLAY?{...steps(
f,WALK,12,2.4),face:.4,lx:-1,sq:f%6<3?.03:0,a1y:wave(f,4),a2y:-wave(f,4),eye:f%48===30?"shut":"calm"}:{...steps(f,WALK,12,3),face:.7,lx:-1,lean:2+1.8*wave(f,4),dy:f%6>1&&f%6<5?-1.25:
0,a1x:-2.4*wave(f+3,4),a2x:2.4*wave(f+3,4),a1y:-1,a2y:-1,eye:f%48===30?"shut":"calm"}}),add("run","Getting around","Is in a hurry",{len:48,speed:RUN,pose:f=>({...steps(f,RUN,CLAY?6:
8,3),face:CLAY?.4:.7,lean:7,dy:(CLAY?f%3>0:f%4===1||f%4===2)?-1.25:0,sq:(CLAY?f%3>0:f%4===1||f%4===2)?0:.04,...CLAY?{...mul(UP,.8),a1x:UP.a1x+2*wave(f,6),a2x:UP.a2x+2*wave(f,6)}:{a1x:-1-
2*wave(f+2,6),a2x:1+2*wave(f+2,6),a1y:-4,a2y:-4},eye:"open",lx:-1}),fx:(d,f)=>{for(const o of[0,6]){const k=(f+o)%12;k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,DUSTY)}}}),add("fle\
e","Getting around","Flees",{len:48,speed:3,pose:f=>{const g=f%12;return{dy:-7*arc(g/12),sq:g<2||g>10?.14:-.06,lean:10,...feet(3-g*.5,1),...UP,a1x:UP.a1x+2*wave(f,8),a2x:UP.a2x+2*wave(
f,8),mouth:CLAY?0:.8,eye:"wide",lx:1}},fx:(d,f)=>{for(const o of[0,5]){const k=(f+o)%12;k<8&&drop(d,60+k*2.4,20-4*arc(k/8)+o,"#8fd6ff"),k<7&&ell(d,60+k*2,54-k*.4,1.8-k*.2,1.8-k*.2,
DUSTY)}}}),add("sing","With the others",CLAY?"Hums along":"Sings along",{len:48,pose:f=>({lean:2.6*wave(f,1),face:.1,eye:f%48<24?"happy":"shut",...CLAY?{sq:.035*Math.max(0,wave(f,4)),
f2y:f%12<5?-2.6:0,a1y:-1.5*wave(f,2),a2y:1.5*wave(f,2)}:{mouth:.8*Math.max(0,wave(f,4)),a1y:-2+1.5*wave(f,2),a2y:-2-1.5*wave(f,2)}})}),add("sneak","Getting around","Creeps along",{
len:48,speed:.4,pose:f=>({...steps(f,.4,24,4),by:2+wave(f,2),sq:.08,...H1(CLAY?26:23,CLAY?48:47),...H2(CLAY?46:51,CLAY?48:47),z1:1,z2:1,w1:CLAY?.9:void 0,w2:CLAY?-.9:void 0,eye:"op\
en",lx:f%48>26?1:-1})}),add("jump","Getting around","Jumps",{len:36,once:1,pose:f=>{const h=f>7&&f<25?arc(ramp(f,7,25)):0,c=bump(f,0,5,6,8)+bump(f,24,26,27,34);return{dy:-20*h,sq:.2*
c-.08*h,...mul(UP,h*.8),...h?feet(0,2):{},eye:h?"open":"calm"}},fx:(d,f)=>dust(d,f-25,37,16)}),add("roof","Getting around","Sits up there",{len:96,pose:f=>({...breathe(f),by:5,...Object.
fromEntries(PHASE.map((p,i)=>[`f${i+1}y`,0])),face:keys(f,[0,.7],[18,.7],[28,.1],[56,.1],[66,.7]),ly:1,...H1(10,47),...H2(62,47),eye:f>40&&f<43?"shut":"open"})}),add("peek","Gettin\
g around","Peeks round the corner",{len:96,pose:f=>{const k=bump(f,8,20,70,82);return{dx:lerp2(6,-3,k),lean:13*k,...CLAY?{}:{},...H1(12-2*k,38),eye:f>40&&f<43?"shut":k>.5?"open":"c\
alm",lx:k>.8?flip(f,14):0}}});const FORK=CLAY?{...H1(8,44),w1:-Math.PI/2,z1:1}:{...H1(5,44),z1:1},onFork=P=>{const[x,y]=spot(P,()=>hand0(P,0));return[x-(CLAY?4:3),y-3]},forkOf=k=>({
a1x:FORK.a1x*k,a1y:FORK.a1y*k,w1:CLAY?lerp2(-2.9,FORK.w1,k):void 0,z1:1}),BAR={weight:4},barOf=o=>BAR[o?.item],hang=k=>({...H1(6,lerp2(38,46,k)),w1:-Math.PI,z1:1,under:1,by:3*k,lean:6*
k}),onBar=(P,o)=>{const[x,y]=palm(P,0);return[Math.round(x),y+barOf(o)]};add("carry","Bringing you things","Brings you something",{speed:WALK,pose:(f,o)=>({...A.walk.pose(f),...FORK,
...barOf(o)?{...hang(0),by:A.walk.pose(f).by??0,lean:A.walk.pose(f).lean??0}:{},eye:"calm"}),held:(n=>(d,f,P,o)=>{const[x,y]=barOf(o)?onBar(P,o):onFork(P);ITEMS[o?.item||n]?.(d,x,y)})(
"gift")});const lower=(k,t)=>({...forkOf(1),a1x:FORK.a1x+(6-FORK.a1x-HANDS[0][0]+(CLAY?4:3))*k,a1y:FORK.a1y+(49-HANDS[0][1]-FORK.a1y)*k,by:3*k,lean:6*k});add("give","Bringing you t\
hings","Puts it down",{len:56,once:1,keep:1,pose:(f,o)=>{const k=go(f,4,18)*(1-go(f,26,38)),b=go(f,26,40),q=barOf(o)?hang(k):lower(k);return{...q,...f>25?{a1x:lerp2(q.a1x,0,b),a1y:lerp2(
q.a1y,0,b),w1:CLAY?lerp2(q.w1,-2.9,b):void 0,z1:b<.6?1:0}:{},eye:f>34&&f<50?"happy":"calm",ly:k>.4?1:0,lx:k>.4?-1:0}},held:(d,f,P,o)=>{if(f<23){const[x,y]=barOf(o)?onBar(P,o):onFork(
P),k=go(f,4,18);ITEMS[o?.item||"gift"](d,lerp2(x,6,k),Math.min(55,lerp2(y,55,k*k)))}},fx:(d,f,P,o)=>{f>22&&ITEMS[o?.item||"gift"](d,6,55)}}),add("take","Bringing you things","Picks\
 it up",{len:32,once:1,keep:1,pose:(f,o)=>{const k=go(f,0,10)*(1-go(f,13,27)),a=go(f,0,10),q=barOf(o)?hang(k):lower(k);return{...q,...f<11?{a1x:q.a1x*a,a1y:q.a1y*a,w1:CLAY?lerp2(-2.9,
q.w1,a):void 0}:{},eye:"calm",ly:f<18?1:0,lx:f<18?-1:0}},fx:(d,f,P,o)=>{f<11&&ITEMS[o?.item||"gift"](d,6,55)},held:(d,f,P,o)=>{if(f>10){const[x,y]=barOf(o)?onBar(P,o):onFork(P),k=go(
f,12,26);ITEMS[o?.item||"gift"](d,lerp2(6,x,k),Math.min(55,lerp2(55,y,1-(1-k)**2)))}}}),add("hungry","Hungry","Thinks of food",{len:96,pose:f=>{const k=bump(f,48,56,78,88);return{...breathe(
f),face:REST.face*(1-.9*k),lean:3,lx:k>.5?0:-1,ly:k>.5?0:-1,eye:k>.5?"open":f<46?"half":"calm"}},fx:(d,f)=>{const k=Math.min(ramp(f,2,9),1-ramp(f,86,93));bubble(d,CLAY?-10:-15,CLAY?
0:-10,19,16,(x,y,d2)=>ITEMS[FAVOURITE](d2,x+9,y+12),k)}}),add("full","Looking after him","Full to the brim",{len:96,pose:f=>({fat:.1,by:1,sq:.04+(wave(f/2,2)>.2?.03:0),...H1(26,46.6+
1.5*Math.sin(f/4)),...H2(46,46.6-1.5*Math.sin(f/4)),z1:1,z2:1,w1:CLAY?.8:void 0,w2:CLAY?-.8:void 0,eye:"happy"})}),add("grow","Looking after him","Grows a little",{len:56,once:1,pose:f=>{
const k=bump(f,4,20,40,52),s=f>6&&f<30?Math.sin(f*2):0;return{fat:.14*k+.02*s,sq:-.05*k,...mul(UP,bump(f,24,30,42,52)),z1:0,z2:0,eye:k>.4?"happy":"open"}},fx:(d,f)=>{for(let i=0;i<
8;i++){const k=f-6-i*3;k>0&&k<18&&star(d,37+30*Math.cos(i*2.4),52-k*2.2,k>5&&k<12?1:0)}confetti(d,f,37,CLAY?10:0,30)}}),add("scared","Together","Gets a fright",{len:40,once:1,hold:1,
pose:f=>{const j=f<12?arc(f/12):0,k=go(f,0,6),s=f>12?Math.sin(f*2.2):0;return{dy:-10*j,sq:-.08*j+.1*bump(f,11,13,14,20),dx:s,...mul({...H1(CLAY?27:23,CLAY?47:44),...H2(CLAY?45:51,CLAY?
47:44)},k),z1:1,z2:1,w1:CLAY?.9:void 0,w2:CLAY?-.9:void 0,mouth:CLAY?0:.7*k,gloom:CLAY?0:.35*k,eye:"wide",lx:s>0?1:0}},fx:(d,f)=>{if(f<16)for(const s of[-1,1])line(d,37+s*28,20-f,37+
s*31,16-f,WHITE)}}),add("down","Together","Is knocked over",{len:32,once:1,hold:1,pose:f=>{const k=go(f,1,14);return{...over(k,12),...feet(0,2.5*bump(f,16,18,20,26)),a1x:-4*k,a2x:4*
k,eye:f<6?"wide":"x"}},fx:(d,f)=>dust(d,f-14,37,20)}),add("getup","Together","Gets up again",{len:40,once:1,pose:f=>{const k=1-go(f,8,24),w=f<9?Math.sin(f*1.4)*.12:0;return{...over(
k,10),rot:Math.PI*k+w,a1x:-4*k,a2x:4*k,sq:.1*bump(f,23,25,26,32),eye:f<8?"shut":f<30?"wide":"calm"}},fx:(d,f)=>dust(d,f-24,37,16)}),add("slip","Together","Slips on the ice",{len:60,
once:1,pose:f=>{const r=f<14?Math.sin(f*1.6):0,k=go(f,12,22)*(1-go(f,44,56));return{...over(k,12),...k<.05?{rot:r*.16,dx:3*r,...Object.fromEntries(PHASE.map((p,i)=>[`f${i+1}x`,4*Math.
sin(f*1.6+i*2)]))}:{},...mul(UP,Math.max(0,1-1.6*k)*go(f,0,6)*(1-go(f,50,59))),eye:f<20?"wide":f<40?"x":f<50?"half":"calm"}},fx:(d,f,P)=>{dust(d,f-22,37,20),f>24&&f<42&&stars3(d,f,
37,14,11)}}),add("diving","Together","Dives out of the way",{len:30,once:1,hold:1,pose:f=>{const h=f>5&&f<20?arc(ramp(f,5,20)):0,k=go(f,6,20);return{dy:-14*h+(f>19,0),dx:-4*k,sq:.16*
bump(f,0,4,5,7)+.3*go(f,19,21)-.12*bump(f,21,24,25,29),by:6*go(f,18,21),lean:16*bump(f,4,10,16,22),...mul({...H1(2,30),...H2(60,26)},h),...h?feet(5*h,-2*h):{},eye:f<20?"wide":"shut"}},
fx:(d,f)=>dust(d,f-20,33,22)}),add("off","Switched off","Switched off",{len:24,once:1,hold:1,pose:f=>{const k=go(f,2,18);return{by:6*k,sq:.1*k,eye:k>.4?"shut":"half",scr:lerp2(1,.1,
k),a1y:3*k,a2y:3*k}}}),add("skate","In winter","Skates",{len:48,speed:1.6,pose:f=>{const s=wave(f,1),u=Math.sin(TAU*f/48);return{lean:5+5*u,...Object.fromEntries(PHASE.map((p,i)=>[
`f${i+1}x`,(i%2?1:-1)*3*Math.abs(u)])),f1y:u>.4?-2*(u-.4):0,[`f${PHASE.length}y`]:u<-.4?2*(u+.4):0,...H1(6-2*u,36+4*u),...H2(66-2*u,36-4*u),eye:"happy"}},fx:(d,f)=>{for(let i=0;i<4;i++){
const k=(f+i*4)%16;k<10&&raw(d,56+k*1.8,55-4*arc(k/10)*hash(i+1),WHITE)}}});const rays=(d,k,x,y,c="#ffe08a")=>{if(k>.05)for(let i=0;i<12;i++){const a=i*TAU/12,r=34+(i%2?5:0),u=[Math.
cos(a),Math.sin(a)*.8];u[1]<.6&&line(d,x+u[0]*r,y+u[1]*r,x+u[0]*(r+9*k),y+u[1]*(r+9*k),c)}},FAVOURITE="cookie",RAIN=["#8fd6ff","#5b9bec",WHITE];Object.assign(ITEMS,{cookie:(d,x,y)=>{
part(d,l=>ell(l,x,y-5,6,6),["#a8682c","#dba25a","#f4cf94"]);for(const[i,j]of[[-3,-7],[1,-8],[3,-4],[-2,-3],[0,-5]])rect(d,x+i,y+j,2,2,"#5b3a29")},battery:(d,x,y)=>{part(d,l=>{rect(
l,x-4,y-11,9,12),rect(l,x-1,y-13,3,2)},["#3c3e4c","#5a5b67","#8a8c9c"],{tidy:!1}),rect(d,x-3,y-9,7,9,"#5de08a");for(const[i,j]of[[1,-8],[0,-7],[0,-6],[-1,-5],[0,-5],[1,-5],[0,-4],[
0,-3],[-1,-2]])put(d,x+i,y+j,WHITE)},chip:(d,x,y)=>{for(const i of[-4,-1,2])rect(d,x+i,y-12,1,13,"#c3c6d4"),rect(d,x+i+1,y-12,1,13,"#5a5b67");part(d,l=>rect(l,x-6,y-10,13,9),["#1c3\
a2a","#2c6b48","#46a06a"],{tidy:!1}),rect(d,x-2,y-8,5,5,"#14201c"),put(d,x-4,y-8,GOLD[1])},drop:(d,x,y)=>part(d,l=>blob(l,[[x,y-12],[x+4,y-5],[x+3,y],[x,y+.9],[x-3,y],[x-4,y-5]]),[
"#3f8fd0","#7cc7ff","#dff5ff"]),jar:(d,x,y,f=0)=>{part(d,l=>rect(l,x-5,y-10,11,11),["#6fa8c9","#bfe6f7","#f2fcff"]),rect(d,x-4,y-12,9,2,"#8a5a3b"),rect(d,x-4,y-13,9,1,INK);for(const[
i,j]of[[1,-9],[0,-8],[-1,-7],[0,-6],[1,-6],[1,-5],[0,-4],[-1,-3],[-1,-2]])rect(d,x+i,y+j,2,1,"#ffb020")},donut:(d,x,y)=>{part(d,l=>ell(l,x,y-5,6.4,6),["#b9783a","#e6b06a","#f8d9a2"]),
ell(d,x,y-5.6,5,4.6,"#ff8fb0"),part(d,l=>ell(l,x,y-5,1.6,1.6),[INK,INK,INK]);for(const[i,j,c]of[[-4,-7,"#5bb8ff"],[-1,-9,"#ffd84d"],[3,-7,WHITE],[3,-3,"#5de08a"],[-3,-3,WHITE]])put(
d,x+i,y+j,c)},cone:(d,x,y)=>{part(d,l=>poly(l,[[x-3,y-6],[x+4,y-6],[x+1,y+.9],[x,y+.9]]),["#b9783a","#e6b06a","#f8d9a2"],{tidy:!1}),part(d,l=>{ell(l,x-2,y-9,3.4,3),ell(l,x+3,y-9,3.4,
3),ell(l,x+.5,y-12,3.6,3)},["#c9cbe6",WHITE,WHITE])},pad:(d,x,y)=>{part(d,l=>blob(l,[[x-8,y-1],[x-7,y-7],[x-3,y-8],[x+3,y-8],[x+7,y-7],[x+8,y-1],[x+5,y+.6],[x+2,y-2],[x-2,y-2],[x-5,
y+.6]]),["#3c3e4c","#5a5f78","#8a90a8"],{tidy:!1}),rect(d,x-6,y-5,3,1,WHITE),rect(d,x-5,y-6,1,3,WHITE),put(d,x+3,y-5,"#ff5d73"),put(d,x+5,y-6,"#5de08a")},plug:(d,x,y)=>{part(d,l=>{
rect(l,x-3,y-7,7,6),rect(l,x-2,y-10,2,3),rect(l,x+1,y-10,2,3)},GREY,{tidy:!1}),curve(d,[[x,y-1],[x,y+2],[x+5,y-1],[x+9,y]],1.8,1.8,INK)},pinwheel:(d,x,y,a=0)=>{rect(d,x,y-10,2,11,WOOD[1]);
for(let i=0;i<4;i++)inFrame(x+1,y-12,a+i*Math.PI/2,0,0,()=>part(d,l=>poly(l,[[0,0],[0,-7],[5,-6]]),[mix(["#ff5d73","#ffd84d","#5bb8ff","#5de08a"][i],INK,.2),["#ff5d73","#ffd84d","#\
5bb8ff","#5de08a"][i],WHITE],{tidy:!1}));rect(d,x,y-13,2,2,WHITE)},bloom:(d,x,y)=>ITEMS.plant(d,x,y,1),plant:(d,x,y,k=0)=>{const h=3+11*k;if(line(d,x,y-6,x,y-6-h,GREEN[0],2),part(d,
l=>{ell(l,x-3,y-7-h*.5,3,1.8),ell(l,x+4,y-8-h*.7,3,1.8)},GREEN,{tidy:!1}),k>.6){const r=3.4*ramp(k,.6,1);part(d,l=>{for(let i=0;i<6;i++)ell(l,x+.5+Math.cos(i*TAU/6)*r,y-8-h+Math.sin(
i*TAU/6)*r,r*.6,r*.6)},["#c98a1b","#ffd84d","#fff0ae"],{tidy:!1}),ell(d,x+.5,y-8-h,r*.5,r*.5,"#8a5a3b")}part(d,l=>poly(l,[[x-5,y-6],[x+6,y-6],[x+4,y+.9],[x-3,y+.9]]),["#9c4731","#c\
9653f","#eb9a7c"],{tidy:!1})},camera:(d,x,y)=>{part(d,l=>{rect(l,x-7,y-8,15,9),rect(l,x-3,y-10,6,2)},["#3c3e4c","#5a5b67","#8a8c9c"],{tidy:!1}),part(d,l=>ell(l,x,y-4,3.6,3.6),["#23\
435a","#5bb8ff","#dff5ff"]),rect(d,x+4,y-7,3,2,"#ffe9a0")},umbrella:(d,x,y)=>{line(d,x,y-12,x,y-1,WOOD[1],2),rect(d,x-2,y,3,1,WOOD[1]),rect(d,x,y-24,1,3,INK),part(d,l=>blob(l,[[x-13,
y-11],[x-11,y-17],[x-5,y-21.5],[x+1,y-22.5],[x+7,y-21.5],[x+13,y-17],[x+15,y-11],[x+10,y-13],[x+5.5,y-11],[x+1,y-13],[x-3.5,y-11],[x-8,y-13]]),["#c98a1b","#ffd045","#fff0ae"]);for(const i of[
-4,5])line(d,x+i,y-13,x+1,y-21,"#c98a1b")},paperplane:(d,x,y)=>{part(d,l=>poly(l,[[x-9,y-3],[x+8,y-9],[x+2,y]]),["#c9cbe6",WHITE,WHITE],{tidy:!1}),line(d,x-8,y-3,x+7,y-8,"#8f8bb8"),
part(d,l=>poly(l,[[x+1,y-3],[x+3,y+.9],[x+4,y-4]]),["#8f8bb8","#c9cbe6","#c9cbe6"],{tidy:!1})},usb:(d,x,y)=>{part(d,l=>rect(l,x-7,y-6,9,7),BLUE,{tidy:!1}),part(d,l=>rect(l,x+2,y-5,
5,5),GREY,{tidy:!1}),rect(d,x+4,y-4,1,1,INK),rect(d,x+4,y-2,1,1,INK),rect(d,x-5,y-3,2,2,WHITE)},book:(d,x,y)=>book(d,x-6,y+1,0,0),gone:()=>{}});const TALL=(o=>Object.fromEntries(Object.
entries(o).map(([k,v])=>[k,v/.8])))({cookie:11,battery:13,chip:13,drop:12,jar:13,donut:11,cone:15,pad:9,plug:10,pinwheel:14,plant:12,bloom:26,camera:10,umbrella:24,paperplane:9,ball:9,
gift:13,book:7}),grip=(x,y,h)=>({...H1(x+5,Math.min(52,y-h*.4)),z1:1}),bolt=(d,x,y,h=14,k=1)=>{if(k<=0)return;const p=[[0,0],[-3,.4],[0,.42],[-4,1],[3,.34],[.6,.32],[3,0]].map(([a,
b])=>[x+a,y+b*h*k]);part(d,l=>poly(l,p),["#e0a02c","#ffe168",WHITE],{tidy:!1})},rain=(d,f,P,k=1,n=10)=>{for(let i=0;i<n*k;i++){const t=(f*1.6+i*7)%16,x=19+i*17%37+P.dx,y=48+P.dy+t;
y<55?(raw(d,x,y,RAIN[i%2]),raw(d,x,y+1,RAIN[1])):y<57&&(raw(d,x-1,54,RAIN[0]),raw(d,x+1,54,RAIN[0]))}},pool=(d,x,w,k=1,y=56)=>{k<=.05||(ell(d,x,y,w*k,1.9,BLUE[0]),ell(d,x,y-.4,w*k*
.85,1.1,"#7cc7ff"))},loader=(l,q,G,f,dx=0,dy=0)=>{for(let i=0;i<8;i++){const a=i*TAU/8,[u,v]=q(dx+Math.cos(a)*4.6,dy+Math.sin(a)*4.6),k=(i-Math.floor(f/3)%8+16)%8;box(l,Math.round(
u)-1,Math.round(v)-1,2,2,G[k<5?2:k<7?1:0])}},bar=(l,q,G,k,dy=3)=>{const[u,v]=q(-10,dy);box(l,Math.round(u),Math.round(v),21,4,G[2]),box(l,Math.round(u)+1,Math.round(v)+1,19,2,"#0b0\
f20"),k>.04&&box(l,Math.round(u)+1,Math.round(v)+1,Math.round(19*clamp(k)),2,G[0])},mini=(dy=-4,shut)=>(l,q,G,f)=>{for(const x of[-5,3]){const[u,v]=q(x,dy);box(l,Math.round(u),Math.
round(v)-(shut?-1:1),3,shut?1:3,G[0])}},PIX={heart:[".##.##.","#######","#######",".#####.","..###..","...#..."],smile:["#......#","#......#","........","#......#",".######."],bolt:[
"...##","..##.",".####","..##.",".##..",".#..."],tick:[".......#","......##","#....##.","##..##..",".####...","..##...."],cross:["##...##",".##.##.","..###..",".##.##.","##...##"],
bell:["...#...","..###..",".#####.",".#####.","#######","...#..."],wifi:["..#####..",".#.....#.","#..###..#","..#...#..","....#...."],sad:["#......#","#......#","........",".######\
.","#......#"],mug:["####..","######","####.#","######","####.."]};add("hover","Waiting","Hovers a little",{len:96,pose:f=>{const k=bump(f,6,22,74,90);return{dy:Math.round((-6+1.6*
wave(f,1))*k),tuck:.4*k,a1x:-2*k,a2x:2*k,a1y:-2*k+wave(f,2)*k,a2y:-2*k-wave(f,2)*k,f1y:1*k,f2y:1*k,...k>.2?feet(0,1.2*wave(f,1)):{},eye:k>.5&&f%48<26?"half":"calm"}}}),add("drizzle",
"Small moments","Has to rain for a moment",{len:88,once:1,bg:(d,f)=>pool(d,37,24,bump(f,22,44,70,86)),pose:f=>{const k=bump(f,4,18,58,72);return{gloom:.7*k,sq:-.03*k+.1*bump(f,64,68,
70,78),dy:-4*k,fat:.04*k-.05*bump(f,40,60,66,80),...k>.3?feet(0,1):{},eye:k>.6?"half":f>66&&f<82?"happy":"calm"}},fx:(d,f,P)=>{f>16&&f<62&&rain(d,f,P,bump(f,16,24,54,62))}}),add("s\
park","Small moments","Plays with a spark",{len:88,once:1,pose:f=>{const k=bump(f,4,14,72,82);return{...mul({...H1(6,28),...H2(68,28)},k),a1y:(-16+1.5*wave(f,3))*k,a2y:(-16-1.5*wave(
f,3))*k,eye:f>30&&f<70?"happy":"open",lx:f%24<12?-1:1,ly:-1*k,face:.1}},fx:(d,f,P)=>{if(f<14||f>72)return;const a=palm(P,0),b=palm(P,1);let p=[a[0],a[1]-4];for(let i=1;i<=9;i++){const t=i/
9,q=[lerp2(a[0],b[0],t),a[1]-4-26*arc(t)+(i<9?(hash(i+Math.floor(f/2)*7)-.5)*7:0)];line(d,...p,...q,f%4<2?"#ffe168":WHITE),p=q}for(const[x,y]of[a,b])star(d,x,y-4,f%4<2?2:1,"#ffe168")}}),
add("emoji","Small moments","Tries other faces",{len:112,once:1,pose:f=>{const n=Math.floor((f-10)/18),t=(f-10)%18;return{face:0,sq:f>10&&f<102?.05*bump(t,0,1,2,6):0,show:f>10&&f<100?
[scr(PIX.smile),text(":D",0,0),scr(["##....##","........","##....##","##....##","........","...##...","..#..#..","...##..."]),scr([".#....#.","#.#..#.#","........",".#.##.#.","..#.\
.#.."]),scr(PIX.heart.map(r=>r.replace(/#/g,"r")))][n]:void 0,eye:f>100?"half":"calm"}}}),add("signal","Small moments","Looks for a signal",{len:112,once:1,pose:f=>{const k=bump(f,
4,14,92,104),a=flip(f,28,10);return{...mul(H1(7,6),k),a1x:(-4+6*a)*k,a1y:-36*k,lean:5*a*k,dy:f>66&&f<92?-3:0,eye:f>70&&f<98?"happy":"open",ly:-1*k,...f>66&&f<92?feet(0,0):{}}},held:(d,f,P)=>{
const k=Math.min(ramp(f,4,12),1-ramp(f,94,102));if(k>.1){const[x,y]=palm(P,0);grow(d,k,x,y,l=>{part(l,m=>rect(m,x-3,y-11,7,11),["#23222c","#3d3b4a","#5f5c71"],{tidy:!1}),rect(l,x-2,
y-9,5,7,"#9ff3ff")})}},fx:(d,f,P)=>{if(f<12||f>96)return;const[x,y]=palm(P,0),n=f<66?f%28<14?1:0:3;for(let i=0;i<n;i++)for(let a=-3;a<=3;a++)raw(d,x+Math.sin(a*.28)*(4+i*3),y-13-Math.
cos(a*.28)*(4+i*3)+3,f>66?"#5de08a":"#ff5d73")}}),add("lowbatt","Small moments","Is at one percent",{len:128,once:1,pose:f=>{const k=go(f,8,40)*(1-go(f,92,104)),p=f>60&&f<96;return{
by:5*k,sq:.1*k-.1*bump(f,94,98,100,108),scr:f<90?1-.45*k:1,a1y:3*k,a2y:3*k,show:f>24&&f<98&&(f>50||f%12<8)?(l,q,G,g)=>{const c=f<66?"#ff5d73":"#5de08a",[u,v]=q(-8,-4),n=f<66?1:1+Math.
round(12*ramp(f,66,94));box(l,Math.round(u),Math.round(v),16,8,c),box(l,Math.round(u)+1,Math.round(v)+1,14,6,"#0b0f20"),box(l,Math.round(u)+16,Math.round(v)+2,2,4,c),box(l,Math.round(
u)+2,Math.round(v)+2,Math.max(1,n),4,c)}:void 0,eye:f<60?"half":f>98&&f<118?"wide":"calm",lx:0}},fx:(d,f,P)=>{const t=Math.min(ramp(f,50,62),1-ramp(f,104,116));if(t>0){const x=lerp2(
-40,12,ease(t));curve(d,[[-36,55],[-16,58],[x-12,50],[x-6,50]],2.2,2.2,INK),part(d,l=>{rect(l,x-7,47,5,6),rect(l,x-2,48,3,1),rect(l,x-2,51,3,1)},GREY,{tidy:!1}),bang(d,f-63,13,50,6)}}}),
add("fluff","Small moments","Fluffs himself up",{len:72,once:1,pose:f=>{const s=f>8&&f<44?Math.sin(f*1.05):0,k=bump(f,4,10,40,48),p=bump(f,44,49,56,66);return{...mul({...H1(14,24),
...H2(60,24)},k),a1y:(-20+5*s)*k,a2y:(-20-5*s)*k,z1:0,z2:0,lean:3*s,fat:.13*p,eye:p>.4?"wide":k>.4?"happy":"calm"}},fx:(d,f)=>{for(let i=0;i<6;i++){const t=f-14-i*5;if(t>0&&t<26){const s=i%
2?1:-1,r=2.2*(1-t/34);ell(d,37+s*(22+t*.7),24-t*.5+3*Math.sin(t/4),r,r,"#dfe6ff")}}}}),add("bow","Small moments","Makes a tiny rainbow",{len:104,once:1,pose:f=>{const k=bump(f,4,14,
84,96);return{...mul({...H1(3,40),...H2(71,40)},k),eye:f>24&&f<84?"happy":"open",ly:-1*bump(f,14,20,70,80),face:0,sq:.03*wave(f,2)}},bg:(d,f)=>{const n=ramp(f,14,40),o=ramp(f,64,84),
R=["#ff5d73","#ff9a3d","#ffd84d","#5de08a","#5bb8ff","#b48cf0"];if(n>o)for(let y=-8;y<=38;y++)for(let x=-3;x<=77;x++){const u=(x-37)/.97,v=(38-y)/1.15,i=Math.floor((37.5-Math.hypot(
u,v))/2),a=Math.atan2(v,-u)/Math.PI;R[i]&&a>=o&&a<=n&&raw(d,x,y,R[i])}}}),add("load","Loading a model","Is loading",{pose:f=>({...breathe(f),a1x:8,a1y:2,a2x:-8,a2y:2,z1:1,z2:1,face:0,
show:(l,q,G,g)=>{mini(-4.4,g%48<3)(l,q,G),bar(l,q,G,f%48/44,2)}})});const sheetAt=(d,x,y,sway2=0,h=7)=>planted(1,x,y,(x2,y2)=>{const n=Math.round(h),w=n>4?7:n>2?8:9,side=j=>Math.round(
sway2*(j/n-.5));part(d,l=>{for(let j=0;j<n;j++)rect(l,x2-4+side(j),y2-n+1+j,w,1)},["#d9cfae",PAPER,WHITE],{tidy:!1});for(let j=2;j<n-1;j+=2)rect(d,x2-2+side(j),y2-n+1+j,w-3-(j>3?1:
0),1,"#8f8bb8")}),PILE=-11,onPile=n=>55-n*3/SC,oldPapers=(d,n=3)=>{for(let i=0;i<n;i++)sheetAt(d,PILE,onPile(i),0,2)},flown=(d,t,n=3)=>{const x=lerp2(PILE,27,t),y=lerp2(onPile(n),45,
t)-7*arc(t);grow(d,1-.8*go(t,.7,1),x,y-3,l=>sheetAt(l,x,y,2.6*Math.sin(t*9)*arc(t),lerp2(2,7,go(t,0,.3))))},SPILL=[3,9,15],SUCK=[2,14,26],BACK=[58,67,76],spilt=(d,f,at2)=>at2.forEach(
(s,i)=>{const t=1-(f-s)/9;t<1&&t>0&&flown(d,t,i)});add("zip","Loading a model","Sucks up old papers",{len:96,intro:{len:26,bg:(d,f)=>oldPapers(d,SPILL.filter(s=>f>=s+9).length),pose:f=>({
lean:5*go(f,4,14),face:lerp2(.3,.6,go(f,4,14)),mouth:.6*bump(f,0,3,21,25),lx:-1,ly:1,eye:"open",...mul(H1(4,46),go(f,0,10))}),held:(d,f)=>spilt(d,f,SPILL)},pose:f=>{const s=SUCK.reduce(
(a,t)=>a+go(f,t+8,t+12),0)/3-BACK.reduce((a,t)=>a+go(f,t,t+5),0)/3,chew=f>38&&f<56?Math.sin((f-38)*1.05):0;return{lean:5,face:.6,mouth:f>54&&f<86?.6*bump(f,55,58,80,85):1.2*Math.max(
...SUCK.map(t=>bump(f,t-1,t+3,t+8,t+11))),fat:.07*s,sq:.04*chew,...H1(4,46),eye:f>38&&f<55?"happy":"open",lx:-1,ly:1}},bg:(d,f)=>oldPapers(d,3-SUCK.filter(s=>f>s).length+BACK.filter(
s=>f>=s+9).length),held:(d,f)=>{SUCK.forEach((s,i)=>{const t=(f-s)/11;t>0&&t<1&&flown(d,t,2-i)}),spilt(d,f,BACK)}}),add("think","Thinking","Thinks out loud",{pose:f=>({...breathe(f),
...H1(20,45),z1:1,face:.1,ly:-1,lx:-1,eye:f>30&&f<33?"shut":"open"}),fx:(d,f)=>dots(d,f)}),add("ponder","Thinking","Buffers",{len:72,pose:f=>({...breathe(f),lean:2*wave(f/1.5,1),face:0,
a1x:7,a2x:-7,a1y:2,a2y:2,z1:1,z2:1,show:(l,q,G,g)=>loader(l,q,G,f)})}),add("storm","Thinking","Has a brainstorm",{len:96,pose:f=>{const k=.75-.2*wave(f,1),z=[20,25,62].some(s=>f>=s&&
f<s+3);return{gloom:z?0:k,dy:Math.round(-3+wave(f,2)),tint:void 0,eye:z?"wide":"mad",ly:-1,a1y:-3,a2y:-3,...feet(0,1),dx:z?1:0}},fx:(d,f,P)=>{for(const[s,x]of[[20,10],[25,60],[62,4]]){
const k=f-s;k>=0&&k<5&&bolt(d,x,4-(x>30?6:0),17)}}}),ITEMS.tome=(d,x,y)=>book(d,x-6,y+1,0,0);const PAGE={lean:5,face:.6,lx:-1,ly:1,z1:1,...H1(11,47)},SCAN=f=>f<20?f/20:f<48?clamp((f-
28)/16):clamp((f-52)/12),flap=k=>{const a=Math.PI*ease(k);return[Math.cos(a)*12,52-Math.sin(a)*9]};add("read","Using tools","Scans it, and sums it up",{len:96,item:"tome",at:[6,55],
high:7,intro:{len:16,bg:(d,f)=>book(d,0,56,keys(f,[5,0],[13,1]),20),pose:f=>{const on=k=>{const[x,y]=flap(k);return{...PAGE,...H1(x+3,Math.min(49,y-1))}};return f<5?glide(f,[0,{z1:1}],
[5,on(0)]):f<13?on(keys(f,[5,0],[13,1])):glide(f,[13,on(1)],[16,PAGE])}},bg:(d,f)=>{book(d,0,56,1,f>20&&f<29?f-20:f>44&&f<53?f-44:20);const k=SCAN(f);if(k>0&&k<1){const x=lerp2(-11,
11,k);rect(d,x,47,2,10,"#9ff3ff"),rect(d,x+1,47,1,10,WHITE)}},pose:f=>{const t=f>20&&f<29?f-20:f>44&&f<53?f-44:-1,u=t<0?0:arc(t/9),sum=f>66&&f<90,w=f<66&&t<0;return{...PAGE,...sum?
{lean:0,face:0}:{},a1x:PAGE.a1x-9*u,a1y:PAGE.a1y-5*u,lean:5*(1-bump(f,62,68,88,95)),face:.6*(1-bump(f,62,68,88,95)),eye:f>89?"happy":"open",show:w?(l,q,G)=>{const n=Math.round(9*SCAN(
f));for(let i=0;i<5;i++)for(let j=0;j<9;j++)if(j<n&&(i*5+j*3)%7){const[a,b]=q(-11+j*2.6,-6+i*3);box(l,Math.round(a),Math.round(b),2,1,j===n-1?G[0]:G[2])}}:sum?text("TLDR",0,0,"#ffd\
84d"):void 0}},fx:(d,f)=>twinkle(d,f-66,[[66,8,0]])});const keysAt=(d,x,y,f,n)=>{part(d,l=>poly(l,[[x-11,y-3],[x+11,y-3],[x+14,y+.9],[x-14,y+.9]]),["#8a90a8","#dfe3f0","#ffffff"],{
tidy:!1});for(let i=0;i<8;i++)rect(d,x-10+i*2.7,y-2+(i%2,0),2,1,Math.floor(f/n)*5%8===i?"#6fd3ea":"#8a90a8");for(let i=0;i<4;i++)rect(d,x-8+i*4.4,y-0,3,1,"#8a90a8")};ITEMS.keyboard=
(d,x,y)=>keysAt(d,x,y,1e3,4);const DESK={item:"keyboard",at:[26,56],high:5,intro:{len:14,pose:f=>glide(f,[0,{z1:1,z2:1}],[9,{...keying(3,8),face:.2,ly:1}],[14,{...keying(3,8),face:.2}]),
fx:d=>keysAt(d,26,56,1e3,4)}},LINES=[[9,6,11],[5,12,7],[13,4,8],[7,10,9]],typed=(l,q,G,f,n=3)=>{const t=f/48*9;for(let r=0;r<4;r++){const row=Math.floor(t/3)+r-3,w=LINES[(row%4+4)%
4],k=r===3?t%3/3:1,[u,v]=q(-11,-6+r*3-0);let x=0;w.slice(0,2).forEach((m,i)=>{const len=Math.round(Math.min(m,Math.max(0,k*18-x)));len>0&&box(l,Math.round(u)+x,Math.round(v),len,2,
G[i?2:1]),x+=m+2}),r===3&&f%8<5&&box(l,Math.round(u)+Math.min(20,Math.round(k*18)+1),Math.round(v),1,2,G[0])}},keying=(f,n)=>{const a=tap(f,n),b=tap(f+n/2,n);return{...H1(13+Math.floor(
f/n)%2*3,49+3*a),...H2(41-Math.floor(f/n)%3*2,49+3*b),z1:1,z2:1}};add("work","Writing the answer","Types, you can read along",{len:96,...DESK,pose:f=>{const T=keying(f,8);if(f<72)return{
...T,face:.2,show:(l,q,G)=>typed(l,q,G,f)};const u=bump(f,72,78,82,84),hit=bump(f,83,84,86,94);return{...keying(3,8),a2x:H2(37,0).a2x+28*u,a2y:H2(0,49).a2y-21*u+2*hit,z1:1,z2:1,face:.2,
sq:.07*hit,eye:f>84?"happy":"open",show:f<84?(l,q,G)=>typed(l,q,G,71+f%2*0):void 0}},fx:(d,f)=>{keysAt(d,26,56,f<72?f:1e3,4);const k=f-84;if(k>=0&&k<5)for(const s of[-1,1])line(d,37+
s*4,52,37+s*(7+k),48-k,"#ffe168",1)}}),add("rush","Writing the answer","Types up a storm",{...DESK,pose:f=>({...keying(f,4),face:.2,gloom:.5,sq:.03*wave(f,12),eye:"mad",ly:1}),fx:(d,f)=>{
keysAt(d,26,56,f,2);for(let i=0;i<5;i++)if((f+i*3)%12<4){const x=14+(i*37+(f>>2)*11)%26;line(d,x,52,x+(i%2?2:-2),49,"#ffe168"),line(d,x+(i%2?2:-2),49,x,46,WHITE)}}}),add("scribe","\
Writing the answer","Writes it in the sky",{len:96,pose:f=>{const t=f<84?f/84:1,x=lerp2(-14,14,t),y=4+5*Math.sin(t*22)*(1-t*.3),r=go(f,84,95);return{...H1(lerp2(x,-14,r),lerp2(y,4,
r)+6+5*arc(r)),z1:0,lean:3,ly:-1,lx:-1,eye:f>84?"happy":"open"}},bg:(d,f)=>{const g=f>88?1-ramp(f,88,95):1;for(let i=0;i<Math.min(84,f);i++){const t=i/84,r=(1.8+.5*Math.sin(i))*g;r>
.4&&ell(d,lerp2(-14,14,t),2+5*Math.sin(t*22)*(1-t*.3),r,r,i%5?WHITE:"#dfe6ff")}}}),add("search","Using tools","Searches",{len:72,pose:f=>{const a=TAU*f/72;return{face:0,a1x:7,a2x:-7,
z1:1,z2:1,a1y:2,a2y:2,show:(l,q,G)=>{for(let r=0;r<4;r++)for(let i=0;i<4;i++){const[u2,v2]=q(-11+i*6,-6+r*3.6),w=2+(i*7+r*5)%4;box(l,Math.round(u2),Math.round(v2),w,1,G[2])}const[u,
v]=q(8*Math.cos(a),3*Math.sin(2*a));ell(l,u,v,4.4,4.4,G[0]),ell(l,u,v,3,3,"#0b0f20"),line(l,u+3,v+3,u+6,v+6,G[0],2),box(l,Math.round(u)-1,Math.round(v)-1,3,2,"#ffd84d")}}}});const cable=(d,i,c,x,y)=>{
curve(d,[[-25+i*3,57],[-23+i*3,51-i],[x-8,58-i],[x,y]],2,2,c),part(d,l=>rect(l,x-1,y-2,4,4),GREY,{tidy:!1})};add("cables","Using tools","Tries every cable",{len:72,intro:{len:16,pose:f=>glide(
f,[0,{z1:1}],[8,{lean:3,lx:-1,ly:1,eye:"open"}],[16,{...H1(8,48),a1x:-6,a1y:6,lean:3,z1:1,lx:-1,ly:1,eye:"open"}]),fx:(d,f)=>["#ff5d73","#ffd84d","#5de08a"].forEach((c,i)=>{rise(d,
go(f,i*2,11+i*2),10,l0=>cable(l0,i,c,-9+i*5,53))})},pose:f=>{const g=f%24,k=bump(g,2,8,12,18),n=Math.floor(f/24);return{...mul(H1(8,48),1),a1x:-6+6*k,a1y:6-3*k,a2x:0,lean:3,z1:1,eye:n===
2&&g>10?"happy":g>9&&g<16&&n<2?"x":"open",lx:-1,ly:1,dx:g>9&&g<15&&n<2?wave(f,16):0}},fx:(d,f,P)=>{const n=Math.floor(f/24),g=f%24;["#ff5d73","#ffd84d","#5de08a"].forEach((c,i)=>{const mine=i===
n,[x,y]=mine&&g<20?[palm(P,0)[0]-1,palm(P,0)[1]]:[-9+i*5,53];cable(d,i,c,x,y)}),g>9&&g<14&&bang(d,g-9,16,46,7)}}),add("ping","Needs you","You have a message",{len:64,pose:f=>{const s=f<
40?Math.sin(f*1.6)*(1-ramp(f,24,40)):0;return{face:0,lean:4*s,...mul(H1(6,24),bump(f,36,42,56,62)),eye:"open",show:f<38?(l,q,G)=>scr(PIX.bell,1.4*s,0)(l,q,["#ffd84d",G[1],G[2]]):void 0}},
fx:(d,f,P)=>{const[x,y]=B(P,54,14),k=Math.min(ramp(f,2,7),1-ramp(f,56,63))*(1+.15*Math.sin(f*1.6)*(f<30?1:0));grow(d,Math.min(1,k),x,y,l=>{part(l,m=>ell(m,x,y,5.4,5.4),REDS,{tidy:!1}),
word(l,Math.round(x),Math.round(y)-2,"1",WHITE)})}}),add("thunder","Needs you","Clears his throat",{len:64,pose:f=>{const k=bump(f,0,12,44,58);return{gloom:f>15&&f<19||f>21&&f<24?0:
.85*k,dy:-3*k,sq:.1*bump(f,15,16,18,26),...mul(UP,bump(f,8,14,34,44)),eye:k>.4?f>34?"open":"mad":"calm",mouth:.6*bump(f,14,16,26,32),...k>.3?feet(0,1):{}}},fx:(d,f)=>{for(const[s,x]of[
[15,6],[21,66]]){const k=f-s;k>=0&&k<6&&bolt(d,x,22,34),bang(d,k-1,x,54,7)}says(d,18,-19,"HELLO",Math.min(ramp(f,26,31),1-ramp(f,48,56)))}}),add("dance","Done","Sways to his own li\
ght show",{len:48,pose:f=>{const s=wave(f,4),u=wave(f,2);return{lean:7*u,dy:-2*Math.abs(s),...H1(6+3*u,26-10*u),...H2(68+3*u,26+10*u),...steps(f,.3,12,3),eye:"happy",face:.3*-u}},fx:(d,f)=>notes(
d,f,2,22,3)}),add("proud","Done","Fireworks on his screen",{len:80,pose:f=>{const k=bump(f,2,10,66,76);return{...mul(UP,k),a1x:(UP.a1x+1.5*wave(f,3))*k,a2x:(UP.a2x-1.5*wave(f,3))*k,
face:0,eye:"happy",show:f>8&&f<66?(l,q,G)=>{for(const[s,x,y,c]of[[8,-6,-2,"#ff5d73"],[22,6,-3,"#ffd84d"],[36,0,0,"#5de08a"],[50,-5,0,"#5bb8ff"],[50,7,-1,"#b496f5"]]){const t=f-s;if(!(t<
0||t>18))if(t<6){const[u,v]=q(x,8-(8-y)*t/6);box(l,Math.round(u),Math.round(v),1,2,WHITE)}else for(let i=0;i<10;i++){const a=i*TAU/10,r=Math.sqrt(t-5)*1.9,[u,v]=q(x+Math.cos(a)*r,y+
Math.sin(a)*r*.8+(t-6)*.1);box(l,Math.round(u),Math.round(v),1,1,t<15?c:G[2])}}}:void 0}},fx:(d,f)=>{}}),add("tick","Done","Tick. Next.",{len:56,once:1,pose:f=>({face:0,sq:.1*bump(
f,10,12,14,20),dy:-6*arc(ramp(f,14,26)),...mul(UP2,bump(f,16,22,40,50)),show:f>11&&f<42?(l,q,G)=>{const n=Math.round(8*ramp(f,11,17));scr(PIX.tick.map(r=>r.slice(0,n).padEnd(8,".")))(
l,q,["#5de08a",G[1],G[2]])}:void 0,eye:f>41?"happy":"calm"}),fx:(d,f)=>twinkle(d,f-12,[[8,6,0],[64,0,6]])}),add("tantrum","Something failed","Is a thunderstorm",{len:48,pose:f=>({gloom:f%
16<3?.2:1,dy:-4+Math.round(wave(f,4)),dx:.8*wave(f,12),a1y:-8+6*wave(f,6),a2y:-8-6*wave(f,6),...feet(0,1),mouth:.5,eye:"mad"}),fx:(d,f,P)=>{rain(d,f,P);const n=Math.floor(f/16);f%16<
5&&bolt(d,[4,64,12][n],[16,12,48][n],[22,26,7][n])}}),add("error","Something failed","Shows an error",{len:96,once:1,pose:f=>{const g=f>6&&f<22,s=f>22&&f<78;return{dx:g?(hash(f)-.5)*
4:0,face:0,sq:.04*bump(f,6,8,20,24),a1y:2,a2y:2,eye:f>78&&f<90?"sad":"calm",show:g?(l,q,G)=>{for(let i=0;i<10;i++){const[u,v]=q((hash(i+f*3)-.5)*26,(hash(i*5+f)-.5)*15);box(l,Math.
round(u),Math.round(v),2+hash(i+f)*8,1,i%2?G[0]:"#ff5d73")}}:s?(l,q,G)=>{scr(["....y....","...yyy...","...yky...","..yykyy..","..yykyy..",".yyyyyyy.",".yyykyyy.","yyyyyyyyy"],0,0)(
l,q,G)}:void 0}},fx:(d,f,P,o)=>{f>24&&f<84&&smoke(d,f,50,10-onHat(o)*.3,24,76,["#8a8c9c","#5a5b67"])}});const gloomy=(d,f,P,o,up=1,wet=1)=>{const y=lerp2(26,-9,up);if(up<1){const t=layer();
smallCloud(t,36,y,.5+.5*up),t.forEach((c,i)=>{c&&!d[i]&&(d[i]=c)})}else smallCloud(d,36,y,1);if(wet)for(let i=0;i<7;i++){const k=(f+i*5)%12;k<11&&(raw(d,27+i*3,-3+k,RAIN[0]),raw(d,
27+i*3,-2+k,RAIN[1]))}},smallCloud=(d,x,y,z)=>part(d,l=>{ell(l,x-7*z,y,6*z,4.4*z),ell(l,x+7*z,y,6*z,4.4*z),ell(l,x,y-3*z,7*z,5.4*z),rect(l,x-8*z,y,16*z,5*z)},GLOOM,{tidy:!1}),SULKS={
gloom:.8,by:5,sq:.06,ly:1,a1y:3,a2y:3,eye:"sad"};add("sulk","Something failed","Rains on himself",{len:48,pose:f=>({...SULKS,sq:.06+.02*wave(f,1),eye:f%48>36&&f%48<40?"shut":"sad"}),
bg:d=>pool(d,37,30),fx:(d,f,P,o)=>gloomy(d,f,P,o),intro:{len:34,pose:f=>{const k=go(f,16,32);return{...mul({gloom:.8,by:5,sq:.06,a1y:3,a2y:3},k),fat:.07*bump(f,0,6,8,12),gloom:.5*bump(
f,0,5,7,14)+.8*k,ly:f>7&&f<20?-1:f>26?1:0,eye:f<9?"shut":f<20?"open":"sad"}},bg:(d,f,P,o)=>{gloomy(d,f,P,o,go(f,6,18),0),pool(d,37,30,go(f,20,34))},fx:(d,f,P,o)=>{f>=18&&gloomy(d,f,
P,o,1,f>20)}}}),add("sleep","Asleep","Sleep mode",{len:96,pose:f=>{const b=Math.sin(TAU*f/48);return{by:5.6,sq:.1+.03*b,scr:.35+.12*b,a1y:5,a2y:5,a1x:3,a2x:-3,eye:"shut"}},fx:(d,f)=>zz(
d,f%48,8,14)}),add("snore","Asleep","Dreams of sheep",{len:96,pose:f=>({by:5.6,sq:.1+.03*Math.sin(TAU*f/48),a1y:5,a2y:5,a1x:3,a2x:-3,eye:"shut",scr:.6,face:0,show:(l,q,G)=>{const x=16-
f%48/48*32,j=arc(clamp((16-x-11)/10))*5,[u,v]=q(x,2-j),[a,b2]=q(0,5);box(l,Math.round(a),Math.round(b2)-4,1,7,G[2]),box(l,Math.round(a)+3,Math.round(b2)-4,1,7,G[2]),box(l,Math.round(
a)-1,Math.round(b2)-2,6,1,G[2]),box(l,Math.round(u)-3,Math.round(v)-2,6,4,WHITE),box(l,Math.round(u)-5,Math.round(v)-2,2,2,"#6d7596");for(const i of[-2,1])box(l,Math.round(u)+i,Math.
round(v)+2,1,2-(j>1?1:0),"#6d7596")}}),fx:(d,f)=>zz(d,f%48,8,14)}),add("zap","You keep clicking","Gives you a small shock",{len:52,once:1,pose:f=>{const a=bump(f,0,7,9,12),k=bump(f,
11,13,22,32);return{gloom:.5*bump(f,0,8,26,36),lean:-4*a+5*k,...mul(H1(-2,26),k),eye:f<28?"mad":f<46?"happy":"calm"}},fx:(d,f,P)=>{const k=f-12,[x,y]=palm(P,0);if(k>=0&&k<8){let p=[
x-2,y-2];for(let i=1;i<6;i++){const q=[x-2-i*3,y-2-i*2+(hash(i+Math.floor(k/2)*5)-.5)*8];line(d,...p,...q,k%4<2?"#ffe168":WHITE),p=q}bang(d,k,p[0],p[1],5)}}}),add("touch","You clic\
k","Is a touch screen",{len:60,once:1,pose:f=>({face:0,sq:.04*bump(f,0,2,3,8),show:f>1&&f<30?(l,q,G)=>{for(const o of[0,7]){const r=(f-2-o)*.7;if(r>0)for(let i=0;i<40;i++){const[u,
v]=q(Math.cos(i*TAU/40)*r,Math.sin(i*TAU/40)*r*.7);box(l,Math.round(u),Math.round(v),1,1,r>9?G[2]:G[0])}}}:f>29&&f<48?(l,q,G)=>scr(PIX.heart,0,.8*wave(f,6))(l,q,["#ff6b8a",G[1],G[2]]):
void 0,eye:"happy"}),fx:(d,f)=>hearts(d,f,37,4,2,30)}),add("rainon","You keep clicking","Rains on your hand",{len:72,once:1,pose:f=>{const k=bump(f,2,14,48,60);return{gloom:.5*k,dy:-9*
k,dx:-3*k,lean:4*k,...k>.2?feet(0,1.5):{},eye:k>.5?"happy":f>58?"half":"calm",ly:1,a1y:-4*k,a2y:-4*k}},bg:(d,f)=>pool(d,34,22,bump(f,24,40,56,70)),fx:(d,f,P)=>{f>12&&f<54&&rain(d,f,
P,bump(f,12,18,46,54),14)}}),add("roll","Getting around","Tumbles along",{len:48,speed:2.4,pose:f=>{const r=-TAU*f/48;return{rot:r,dy:settle(r)-2,tuck:1.2,a1x:3,a2x:-3,a1y:-4,a2y:-4,
z1:0,z2:0,eye:f>12&&f<36?"x":"happy"}}});const AIR=f=>({dy:-13-Math.round(2*wave(f,1)),lean:5,tuck:.3,...feet(2,1+.8*wave(f,2)),a1x:2,a2x:4,a1y:-4+2*wave(f,2),a2y:-5-2*wave(f,2),noshadow:1}),
breeze=(d,f,k=1)=>{for(let i=0;i<4;i++){const t=(f*2+i*13)%48;if(t<26*k){const x=66+t*.7;line(d,x,14+i*9,x+6-t*.1,14+i*9,"#cdd8ff")}}};add("fly","Getting around","Is a cloud after \
all",{len:48,speed:1.6,pose:f=>({...AIR(f),eye:"calm"}),fx:(d,f)=>breeze(d,f)}),add("takeoff","Together","Remembers he can float",{len:28,once:1,keep:1,pose:f=>{const k=go(f,8,27);
return{...mul(AIR(f+20),k),noshadow:k>.4,sq:.16*bump(f,0,5,7,11),eye:"calm"}},fx:(d,f)=>dust(d,f-8,37,16)}),add("touchdown","Together","Settles down again",{len:32,once:1,pose:f=>{
const k=1-go(f,0,14);return{...mul(AIR(f),k),noshadow:k>.4,sq:.12*bump(f,12,15,17,26),eye:f>12&&f<20?"shut":"calm"}},fx:(d,f)=>dust(d,f-14,37,18)});const SLOT=45,FLOAT=11,slot=k=>X=>{
const w=Math.round(17*k);w>1&&X.only(l=>{const[x,y]=X.on(37,SLOT);box(l,Math.round(x-w/2),Math.round(y)-1,w,3,X.SKIN[0]),box(l,Math.round(x-w/2)+1,Math.round(y),w-2,1,"#0b0f20")})},
gauge=(k,f,full2)=>(l,q,G)=>{mini(-4.4,f%48<3)(l,q,full2?["#a5f06a",G[1],G[2]]:G);const c=k<.3?"#ff5d73":k<.6?"#ffd84d":"#5de08a",[u,v]=q(-9,0).map(Math.round);box(l,u,v,17,7,c),box(
l,u+1,v+1,15,5,"#0b0f20"),box(l,u+17,v+2,2,3,c);for(let i=0;i<5;i++)(k*5>i+.5||k*5>i&&f%8<5)&&box(l,u+2+i*3-(i>3?1:0)*0,v+2,2,3,c)},mealOn=(id,name,item,after)=>{const h=TALL[item],
up=f=>go(f,6,20)*(1-go(f,62,76)),into=f=>go(f,27,43),where=f=>{const k=go(f,8,24),i=into(f);return[lerp2(2,37,k),Math.min(55,lerp2(55,SLOT-FLOAT+2+h,k))-i*(h+1)-2*Math.sin(Math.PI*
k)]};add(id,"Eating",name,{len:112,once:1,item,back:"gone",up:[18,999],at:[2,55],pose:f=>{const g=go(f,0,7),z=after==="zap"&&f>72&&f<86,u=up(f),dy=Math.round(-FLOAT*u),[x,y]=where(
f),t=H1(x+lerp2(5,-5,go(f,14,26)),y-dy+lerp2(-h*.4,2,go(f,8,20))),b=go(f,45,56),full2=f>46&&f<100;return{a1x:t.a1x*g*(1-b),a1y:Math.min(9,t.a1y)*g*(1-b),z1:1,under:1,dy,...u>.1?feet(
0,1.2*u+.6*wave(f,2)*u):{},lean:4*g*(1-go(f,9,20)),face:0,sq:.05*bump(f,42,44,46,52)+.09*bump(f,73,76,78,85)+(z?.06*wave(f,12):0),fat:(after==="drop"?.12:.05)*bump(f,66,74,88,102),
gloom:after==="drop"?.4*bump(f,66,74,88,102):0,dx:z?wave(f,16):0,mark:slot(go(f,12,20)*(1-go(f,46,54))),eye:z?"x":f>70?"happy":"open",ly:f<40?1:0,lx:f<14?-1:0,show:full2&&!z?gauge(
ramp(f,50,88),f,f>88):void 0}},held:(d,f)=>{if(f>43)return;const[x,y]=where(f),l=layer();ITEMS[item](l,Math.round(x),Math.round(y));const line3=Math.round(PY(SLOT-FLOAT+1));l.forEach(
(c,i)=>{c&&(f<24||(i/W|0)-OY>=line3)&&(d[i]=c)})},fx:(d,f)=>{if(after==="love"&&hearts(d,f,37,4,3,84),after==="zap"&&f>72&&f<88)for(const[i,s]of[[0,72],[1,76],[2,80]])f>=s&&f<s+6&&
bolt(d,[10,62,14][i],[8,14,34][i],12);if(after==="crumbs"&&f>27){const t=ramp(f,30,44);if(t<1)for(let i=0;i<5;i++)rect(d,37+(hash(i)-.5)*26*t,36+18*t*t-5*arc(t),2,1,"#dba25a")}}})};
mealOn("eat-battery","Slots in a battery","battery","zap"),mealOn("eat","Accepts all cookies","cookie","crumbs"),mealOn("eat-drop","Tops up his water","drop","drop"),mealOn("eat-do\
nut","Has a doughnut","donut","love"),mealOn("eat-jar","Has bottled lightning","jar","zap"),mealOn("eat-cone","Meets a very small cloud","cone","love"),add("drink","Eating","Drinks\
 the puddle",{len:88,once:1,keep:1,bg:(d,f)=>pool(d,6,18,ramp(f,4,16)*(1-ramp(f,26,58))),pose:f=>{const k=bump(f,10,18,56,66);return{lean:5*k,gloom:.5*bump(f,0,3,8,15),dx:-8*bump(f,
0,5,9,17),fat:.09*bump(f,20,56,66,82),eye:k>.5?"happy":"calm",ly:k>.3?1:0,lx:k>.3?-1:0,mouth:.7*k,sq:.05*bump(f,68,71,73,80)}},fx:(d,f,P)=>{for(let i=0;i<12;i++){const t=f-1-i*.9;if(t>
0&&t<9){const x=-4+i*7%24,y=lerp2(38+i%3*3,55,(t/9)**1.4);raw(d,x,y,RAIN[0]),raw(d,x,y+1,RAIN[1])}}if(f>18&&f<58)for(let i=0;i<8;i++){const t=(f+i*2)%16/16;drop(d,lerp2(6-i%3*3,31,
t)+3*Math.sin(t*9+i),lerp2(54,36,t),i%2?"#8fd6ff":WHITE)}}}),add("tummy","Hungry","Runs on fumes",{len:72,pose:f=>{const k=bump(f,4,14,54,66);return{...breathe(f),face:REST.face*(1-
k),scr:f>14&&f<52&&f%9<3?.3:1,...mul({...H1(27,46),...H2(47,46)},k),z1:1,z2:1,sq:f>16&&f<34?.03*Math.sin(f*2):0,eye:f>20&&f<40?"wide":"half",ly:k>.5?1:0}}}),add("beg","Hungry","Sho\
ws you an empty battery",{len:96,pose:f=>({face:0,a1x:4,a2x:-4,z1:1,z2:1,lean:2*wave(f/2,1),sq:.03*bump(f,8,20,70,80),eye:f>74?"sad":"calm",show:f>8&&f<72?(l,q,G)=>gauge(f%16<9?.15:
0,7,0)(l,q,G):void 0})}),add("fade","Hungry","Has almost evaporated",{len:112,once:1,pose:f=>{const k=go(f,4,40)*(1-go(f,84,98));return{fat:-.4*k+.06*bump(f,96,99,101,108),by:2*k+.5*
k*wave(f,1),a1y:3*k,a2y:3*k,gloom:.35*k,scr:1-.35*k,eye:f>98&&f<110?"wide":k>.4?f%40<3?"shut":"sad":"calm",lx:f>50&&f<80?flip(f,10,3):0}},fx:(d,f)=>{for(let i=0;i<9;i++){const t=(f-
6-i*5)/34;if(t<=0||t>=1)continue;const r=4.2*(1-t)**.8,x=37+(hash(i)-.5)*40*(1-.3*t)+2.5*Math.sin(f/6+i),y=26-34*t;r>.8&&part(d,l=>ell(l,x,y,r,r*.8),["#8f9cc4","#c9d4ff","#eef2ff"],
{tidy:!1})}}}),add("ball","Playing","Keeps the ball up with his breath",{len:112,once:1,item:"ball",at:[2,55],pose:f=>{const k=bump(f,14,22,86,96);return{lean:4*k,face:.7,mouth:.5*
k,fat:.03*wave(f,3)*k,ly:k>.3?-1:1,lx:-1,eye:f>50&&f<94?"happy":"open"}},fx:(d,f,P)=>{const u=go(f,8,26)*(1-go(f,88,106)),x=2+1.5*wave(f,2)*u,y=55-(34+5*wave(f,3))*u;if(ITEMS.ball(
d,x,y,f/5),u>.3)for(let i=0;i<4;i++){const t=(f*2+i*6)%24/24;raw(d,lerp2(22,x,t),lerp2(38,y+4,t*t)+2*Math.sin(i*3),"#cdd8ff"),raw(d,lerp2(22,x,t)-1,lerp2(38,y+4,t*t)+2*Math.sin(i*3),
"#cdd8ff")}}}),add("story","Bringing you things","Reads a book",{len:96,once:1,item:"tome",at:[6,55],high:7,pose:f=>{const k=bump(f,2,14,80,92);return{lean:5*k,face:lerp2(REST.face,
.6,k),lx:k>.4&&wave(f,2)>0?-1:0,ly:k>.4?1:0,eye:f>58&&f<82?"happy":k>.4?"open":"calm",...mul(H1(11,47-(f%24<6?5*Math.sin(f%24/6*Math.PI):0)),k)}},fx:(d,f)=>{const k=go(f,4,16)*(1-go(
f,80,92));book(d,0,56,k,f)}});const PONG=t=>(l,q,G)=>{const x=8-.8*Math.abs(t%40-20),y=5-Math.abs(t*.7%20-10),B2=(u,v,w,h,c)=>{const[a,b]=q(u,v);box(l,Math.round(a),Math.round(b),w,
h,c)};for(let i=-7;i<8;i+=3)B2(0,i,1,1,G[2]);B2(-11,clamp(y-2,-6,1),2,5,G[0]),B2(10,clamp(y-2+(t>60?6:0),-6,1),2,5,G[0]),B2(x,y,2.5,2.5,"#ffd84d")};add("recall","Bringing you thing\
s","Remembers something from an old chip",{len:136,once:1,item:"chip",at:[4,55],up:[16,120],pose:f=>{const g=go(f,0,7)*(1-go(f,126,135)),k=go(f,8,22)*(1-go(f,112,126)),h=grip(4,55,
13),a=k*bump(f,20,24,106,112);return{a1x:lerp2(h.a1x*g,H1(15,0).a1x,k),a1y:lerp2(h.a1y*g,H1(0,34).a1y,k),z1:1,face:lerp2(REST.face,0,k),dx:f>20&&f<30?Math.sin(f*2.4):0,eye:f>108?"h\
appy":f>20&&f<32?"wide":"open",...a>.5&&f>30&&f<106?{show:PONG(f-30)}:{}}},held:(d,f,P)=>{const k=go(f,8,22)*(1-go(f,112,126));ITEMS.chip(d,lerp2(4,11,k),lerp2(55,38,k)),f>19&&f<32&&
star(d,18,26,f%4<2?2:1,"#ffd84d")}}),add("game","Playing","Plays on his own face",{len:128,once:1,item:"pad",at:[2,55],up:[18,108],pose:f=>{const g=go(f,0,7),k=go(f,8,20)*(1-go(f,108,
122)),h=grip(2,55,9),s=f%6<2?1:0;return{a1x:lerp2(h.a1x*g,H1(20,0).a1x,k)*(f>122?1-ramp(f,122,127):1),a1y:lerp2(h.a1y*g,4+s,k)*(f>122?1-ramp(f,122,127):1),...mul(H2(41,48-s),k),z1:1,
z2:1,face:0,lean:3*wave(f,1)*k,eye:f>100?"happy":"open",show:f>22&&f<96?(l,q,G)=>{const t=f-22,px=-9,e=13-t*.9%28,j=arc(clamp((px+7-e+2)/14))*7,[gx,gy]=q(-14,6);box(l,Math.round(gx),
Math.round(gy),29,1,G[2]);const[a,b]=q(px,5-j);box(l,Math.round(a),Math.round(b)-3,4,4,G[0]),box(l,Math.round(a)+2,Math.round(b)-2,1,1,"#0b0f20");const[c,dd]=q(e,5);box(l,Math.round(
c),Math.round(dd)-3,2,4,"#5de08a"),box(l,Math.round(c)+2,Math.round(dd)-2,1,2,"#5de08a");const n=String(Math.floor(t/8)).padStart(2,"0");text(n,8,-5,G[1])(l,q,G)}:f>95&&f<112?text(
"WIN",0,0,"#ffd84d"):void 0}},held:(d,f,P)=>{const k=go(f,8,20)*(1-go(f,108,122));ITEMS.pad(d,lerp2(2,30+P.dx,k),lerp2(55,51,k))}});const PLUGIN=f=>go(f,8,22)*(1-go(f,92,108)),plugAt=f=>{
const k=PLUGIN(f);return[lerp2(2,9,k)+5*(k>=1?go(f,22,25)*(1-go(f,88,92)):0),lerp2(52,40,k),Math.PI/2*k]},cabled=(d,x,y,a,on,k=0,snack=!1,bx=-17)=>{const[u,v]=[x-5*Math.sin(a),y+4*
Math.cos(a)],way=[[bx+5,53],[bx+12,snack?57:58],[u-9,Math.min(snack?56:57,v+9)],[u,v]];curve(d,way,snack?4:2,snack?4:2,INK),snack&&curve(d,way,2,2,"#8fd6ff"),part(d,l=>rect(l,bx-5,
47,10,9),["#c3c6d4","#eef1fb",WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,bx-3+i*3,50,2,2,on&&k*3<3-i?"#5de08a":on?"#c3c6d4":"#5de08a");inFrame(x,y,a,0,0,()=>{part(d,l=>rect(l,-3,
-2,7,6),snack?GOLD:GREY,{tidy:!1}),rect(d,-2,-5,2,3,"#c3c6d4"),rect(d,1,-5,2,3,"#c3c6d4")})};ITEMS.plug=(d,x,y)=>cabled(d,x,y-3,0,!1,0,!1,x-19),ITEMS.cable=(d,x,y)=>cabled(d,x,y-3,
0,!1,0,!0,x-19),TALL.cable=10;const charging=(id,group,name,item)=>add(id,group,name,{len:116,once:1,item,at:[2,55],pose:f=>{const g=go(f,0,7)*(1-go(f,109,115)),[x,y]=plugAt(f),k=PLUGIN(
f),t=H1(lerp2(x+5,x-7,k),y+1),on=f>25&&f<90;return{a1x:t.a1x*g,a1y:t.a1y*g,z1:1,under:1,fat:on?.03+.012*wave(f,6):0,sq:.05*bump(f,24,26,27,32),face:.1,lean:3*bump(f,2,8,12,18),show:f>
27&&f<88?gauge(ramp(f,30,80),f,f>80):void 0,eye:f>87?"happy":f>23?"wide":"calm",ly:f<20?1:0,lx:f<26?-1:0}},held:(d,f)=>cabled(d,...plugAt(f),f>27,ramp(f,30,84)*(1-ramp(f,108,114)),
item==="cable"),fx:(d,f)=>bang(d,f-25,16,40,7)});charging("charge","Playing","Plugs himself in","plug"),charging("eat-cable","Eating","Charges up","cable");const cut=(d,x,y,a,w=0)=>{
const u=x-5*Math.sin(a),v=y+4*Math.cos(a);curve(d,[[u,v],[u-4*Math.sin(a)-1,v+1],[u-4+w,v+5],[u-5+2*w,Math.min(56,v+10)]],2,2,INK),rect(d,u-5+2*w,Math.min(56,v+10),1,1,"#ffb347"),inFrame(
x,y,a,0,0,()=>{part(d,l=>rect(l,-3,-2,7,6),GREY,{tidy:!1}),rect(d,-2,-5,2,3,"#c3c6d4"),rect(d,1,-5,2,3,"#c3c6d4")})};ITEMS.cord=(d,x,y)=>cut(d,x,y-3,0),TALL.cord=10,ITEMS.bank=(d,x,y)=>{
part(d,l=>rect(l,x-5,y-8,10,9),["#c3c6d4","#eef1fb",WHITE],{tidy:!1});for(let i=0;i<3;i++)rect(d,x-3+i*3,y-5,2,2,"#5de08a");curve(d,[[x+6,y-2],[x+9,y],[x+11,y-1],[x+13,y]],2,2,INK)},
TALL.bank=9,add("cutoff","With the others","Has been unplugged",{len:112,once:1,item:"cord",at:[2,55],up:[12,100],pose:f=>{const k=go(f,0,12)*(1-go(f,74,90)),p=plugAt(26),x=lerp2(2,
p[0],k),y=lerp2(52,p[1],k),z=go(f,30,40)*(1-go(f,60,66)),t=H1(lerp2(x+5,x-7,k),y+1),g=1-go(f,105,111);return{a1x:t.a1x*g,a1y:t.a1y*g,z1:1,under:1,face:.1,by:5*z,sq:.1*z-.1*bump(f,60,
64,66,72),scr:1-.7*z,lean:-3*bump(f,11,13,15,20),show:f>16&&f<34&&(f<28||f%6<4)?gauge(.55*(1-ramp(f,16,28)),f):void 0,eye:f<11?"open":f<17?"wide":z>.5?"shut":f<60?"sad":f<74?"wide":
"mad",ly:f>74?1:0,lx:f>60?-1:0}},held:(d,f)=>{const b=1-go(f,0,12)*(1-go(f,74,90)),z=go(f,30,40)*(1-go(f,60,66)),p=plugAt(26),q=[2,52,0];cut(d,lerp2(p[0],q[0],b),lerp2(p[1],q[1],b)+
5*z,lerp2(p[2],q[2],b),3*Math.sin(f/3)*Math.max(0,1-f/40))}}),add("pour","With the others","Rains on somebody",{len:48,pose:f=>({gloom:.6,dy:Math.round(1.4*wave(f,1)),...feet(0,1.5),
tuck:.5,noshadow:1,a1x:-2,a2x:2,a1y:-4+wave(f,2),a2y:-4-wave(f,2),face:0,ly:1,eye:f%48<30?"happy":"half"})}),add("breeze","Playing","Blows the pinwheel",{len:112,once:1,item:"pinwh\
eel",at:[0,55],pose:f=>{const n=Math.max(bump(f,10,16,32,38),bump(f,48,54,72,78));return{lean:7*n,mouth:.5*n,fat:.05*bump(f,4,9,12,20)+.05*bump(f,40,46,50,58),face:.7,ly:1,lx:-1,eye:n>
.4?"half":f>78&&f<104?"happy":"open"}},fx:(d,f)=>{const v=f<10?0:(f-10)*.32+Math.max(0,f-48)*.35;if(ITEMS.pinwheel(d,0,55,f>100?0:v),f>12&&f<36||f>50&&f<76)for(let i=0;i<4;i++){const t=(f*
2+i*6)%20/20;line(d,lerp2(24,6,t),39+i*1.6,lerp2(24,6,t)-3,39+i*1.6,"#cdd8ff")}}}),add("garden","Playing","Waters the plant",{len:144,once:1,item:"plant",back:"bloom",at:[2,55],pose:f=>{
const k=go(f,6,26)*(1-go(f,92,112));return{dx:-33*k,dy:-20*k-4*arc(k),lean:5*bump(f,6,14,20,28)-5*bump(f,92,100,106,114),gloom:.55*bump(f,24,34,84,94),...k>.1?feet(0,1.5):{},a1y:-3*
k,a2y:-3*k,ly:k>.5?1:0,eye:f>74&&f<136?"happy":"calm",noshadow:k>.3,face:f>112?.6:.3}},bg:(d,f)=>{ITEMS.plant(d,2,55,go(f,42,88))},fx:(d,f,P)=>{if(f>32&&f<86)for(let i=0;i<8;i++){const t=(f*
1.6+i*5)%22,x=-6+i*7%17,y=29+t;y<54&&(raw(d,x,y,RAIN[0]),raw(d,x,y+1,RAIN[1]))}}}),add("photo","Playing","Takes a picture of you",{len:120,once:1,item:"camera",at:[0,55],up:[20,999],
pose:f=>{const g=go(f,0,7),k=go(f,8,22)*(1-go(f,48,62)),h=grip(0,55,10);return{a1x:lerp2(h.a1x*g,H1(9,0).a1x,k)*(1-go(f,62,68)),a1y:lerp2(h.a1y*g,H1(0,30).a1y,k)*(1-go(f,62,68)),z1:1,
face:0,lean:3*bump(f,24,30,36,42),eye:f>36&&f<46?"shut":f>104?"happy":"open",show:f>70&&f<104?(l,q,G)=>{const[u,v]=q(-10,-7);box(l,Math.round(u),Math.round(v),21,14,WHITE),box(l,Math.
round(u)+1,Math.round(v)+1,19,10,"#8fd6ff");const[a,b]=q(0,-1);ell(l,a,b-1,3,3,"#f0c09a"),box(l,Math.round(a)-3,Math.round(b)-5,7,2,"#5b3a29"),box(l,Math.round(a)-5,Math.round(b)+2,
11,3,"#5a3fa8"),box(l,Math.round(a)-2,Math.round(b)-1,1,1,INK),box(l,Math.round(a)+1,Math.round(b)-1,1,1,INK)}:void 0}},held:(d,f,P)=>{const k=go(f,8,22)*(1-go(f,48,62));ITEMS.camera(
d,lerp2(0,4,k),lerp2(55,31,k))},fx:(d,f)=>{f>38&&f<43&&star(d,9,25,9-Math.abs(f-40)*2,WHITE)}}),add("shelter","Playing","Keeps himself dry",{len:112,once:1,item:"umbrella",at:[0,55],
up:[16,96],pose:f=>{const g=go(f,0,7),k=go(f,8,22)*(1-go(f,92,106)),h=grip(0,55,12),r=bump(f,26,34,78,90);return{a1x:lerp2(h.a1x*g,H1(9,0).a1x,k)*(f>106?1-ramp(f,106,111):1),a1y:lerp2(
h.a1y*g,H1(0,32).a1y,k)*(f>106?1-ramp(f,106,111):1),z1:1,gloom:.55*r,eye:f>60&&f<90?"half":r>.4?"happy":"calm",ly:f>58&&f<90?1:0}},held:(d,f,P)=>{const k=go(f,8,22)*(1-go(f,92,106));
ITEMS.umbrella(d,lerp2(0,5,k),lerp2(55,32,k))},bg:(d,f)=>pool(d,37,24,bump(f,40,56,84,100)),fx:(d,f,P)=>{f>30&&f<86&&rain(d,f,P,bump(f,30,38,78,86))}}),add("throw","Playing","Air m\
ail",{len:112,once:1,item:"paperplane",at:[0,55],up:[16,999,26],pose:f=>{const g=go(f,0,7),k=go(f,8,18),h=grip(0,55,9),o=go(f,30,40);return{a1x:lerp2(lerp2(h.a1x*g,H1(14,0).a1x,k),
0,o)-9*bump(f,22,26,28,34),a1y:lerp2(lerp2(h.a1y*g,H1(0,24).a1y,k),0,o),z1:1,lean:-4*bump(f,16,21,22,26)+6*bump(f,23,27,30,38),face:keys(f,[30,.5],[50,.9],[64,-.6],[84,.5]),lx:f>32&&
f<90?f<52?-1:f<68?1:-1:0,ly:f>30&&f<80?-1:f>80?1:0,eye:f>84?"happy":"open"}},held:(d,f,P)=>{if(f<26){const k=go(f,8,18),[x,y]=palm(P,0);ITEMS.paperplane(d,lerp2(0,x-4,k),lerp2(55,y,
k))}},bg:(d,f)=>{f>=55&&soar(d,f)},fx:(d,f)=>{f>=26&&f<55&&soar(d,f)}});function soar(d,f){const t=ramp(f,26,94),a=t*TAU;if(t>=1)return ITEMS.paperplane(d,0,55);const x=lerp2(2,0,t)+
34*Math.sin(a)*-1*(1-t*.3)+(t>.5,0)+30*arc(t),y=lerp2(22,54,t*t)-24*arc(t),back2=Math.cos(a)<0,m=layer();ITEMS.paperplane(m,0,0);const[p,q,u,v]=[PX(0),PY(0),PX(x),PY(y)].map(Math.round);
m.forEach((c,i)=>{c&&rawp(d,u+(i%W-OX-p)*(back2?-1:1),v+(i/W|0)-OY-q,c)})}const BABIES=[["#5266cc","#8196f3","#b9c7ff","#9ff3ff"],["#b4bfdc","#f1f4fc","#ffffff","#7ccbf0"],["#b5568\
f","#ef8fb4","#ffc6d2","#ffd9a0"],["#2f9486","#62c9b4","#aeeedd","#d9ff9f"],["#3b4157","#5b637f","#858fb0","#ffe066"]],KINDS=["sky","fair","dusk","mint","storm"],sink=(t,n)=>{const k=Math.
round(n)*W;if(k>0)for(let i=t.length-1;i>=0;i--)t[i]=i<k?null:t[i-k]},climb=(d,x,half,fn,rate=1.25,floor=57.4)=>{const at2=clamp(x,UX(-OX)+half+1,UX(W-OX)-half-2),down=Math.abs(x-at2)*
rate;if(down<.5)return fn(d,x);const t=layer();fn(t,at2),sink(t,down),under(t,floor),t.forEach((c,i)=>{c&&(d[i]=c)})},baby=(d,x,y,f=0,o={})=>climb(d,x,o.half||10,(l,a)=>tiny(l,a,y,
f,o)),tiny=(d,x,y,f=0,o={})=>{const me=COLOURS[LOOK.colour],k=(o.kind||0)%5,c=me&&!k?[...me.skin,me.glow[0]]:BABIES[KINDS[k]===LOOK.colour?0:k],h=o.walk?f%8<4?1:0:f%24<12?0:1,u=Math.
round(o.up||0),e=o.dir>0?2:0;x=Math.round(x),y=Math.round(y)-u,still(()=>{if(!o.fly)for(const i of[-3,2])part(d,l=>rect(l,x+i+(o.walk?i>0==f%8<4?-1:1:0),y-2,2,3),c,{tidy:!1});const t=y-
14+h;part(d,l=>{ell(l,x,t+4,4.6,4),ell(l,x-4,t+7,4,4),ell(l,x+4,t+7,4,4),ell(l,x,t+9,6,3.4),o.arms&&(rect(l,x-10,t+2,2,4),rect(l,x+9,t+2,2,4))},c,{tidy:!1}),rect(d,x-5+e,t+5,9,6,"#\
141830");for(const i of[-4+e,1+e])o.happy?(rect(d,x+i,t+7,2,1,c[3]),put(d,x+i-0,t+8,c[3])):o.shut||f%60<3?rect(d,x+i,t+8,2,1,c[3]):rect(d,x+i,t+7,2,2,c[3]);if(o.rain)for(let i=0;i<
4;i++){const k2=(f+i*3)%8;raw(d,x-4+i*3,y-1+k2*.5,RAIN[i%2])}o.gear?.(d,x,t)})},TEAM=[[0,0],[-13,1]];add("call","Using subagents","Splits off two small ones",{len:72,once:1,keep:1,
pose:f=>{const k=Math.max(bump(f,0,7,9,13),bump(f,22,29,31,35));return{fat:.09*k,sq:.07*bump(f,9,11,13,20)+.07*bump(f,31,33,35,42),lean:4*k,eye:k>.4?"shut":"happy",lx:-1,ly:1}},fx:(d,f)=>TEAM.
forEach(([x,k],i)=>{const s=[31,9][i],t=ramp(f,s,s+20);f>=s&&grow(d,.5+.5*clamp(t*2),lerp2(18,x,t),lerp2(40,55,t),l=>baby(l,lerp2(18,x,ease(t)),lerp2(44,55,t*t)-8*arc(t),f,{kind:k,
fly:t<1}))})}),add("crew","Using subagents","Drifts along with his team",{len:48,speed:WALK,keep:1,pose:f=>({...A.walk.pose(f),dx:-15,eye:"happy"}),fx:(d,f)=>[[60,0],[75,1]].forEach(
([x,k],i)=>baby(d,x,55,f+i*3,{kind:k,walk:1}))}),add("teach","Using subagents","Teaches them to rain",{len:96,keep:1,pose:f=>({...H1(8,28+2*wave(f,2)),ly:1,lx:-1,lean:3,gloom:.4*bump(
f,4,10,18,26),eye:f>36&&f<84?"happy":"calm"}),fx:(d,f)=>TEAM.forEach(([x,k],i)=>{const s=34+i*20,r=f>s&&f<s+22;baby(d,x,55,f,{kind:k,dir:1,up:5*bump(f,s-6,s,s+20,s+28),fly:f>s-5&&f<
s+27,rain:r,happy:r})})}),add("thanks","Using subagents","Showers them with hearts",{len:72,once:1,keep:1,pose:f=>{const k=bump(f,2,8,44,54);return{lean:5*k,...mul(H1(4,32),k),face:0,
eye:"happy",show:f>8&&f<44?(l,q,G)=>scr(PIX.heart,0,wave(f,6)*.8)(l,q,["#ff6b8a",G[1],G[2]]):void 0}},fx:(d,f)=>{TEAM.forEach(([x,k],i)=>{const t=ramp(f,48+i*2,71);baby(d,lerp2(x,-54,
t),55,f,{kind:k,dir:t>0?-1:1,walk:t>0,up:f<48&&(f+i*6)%12<6?2:0,happy:1,arms:f<46})}),f<60&&hearts(d,f,-4,34,4,8,10)}});const EXTRA={baby,BABIES,PIX};add("heropose","Together","Cal\
ls the lightning",{len:88,once:1,pose:f=>{const k=go(f,2,16)*(1-go(f,72,86)),a=bump(f,12,22,60,72),hit=f>25&&f<32;return{dy:Math.round((-9+1.4*wave(f,1))*k),tuck:.2*k,...k>.1?feet(
0,1.2*wave(f,1)):{},...mul({...H1(8,6),...H2(61,42)},a),z2:a>.1?1:0,dx:hit?wave(f,16)*.8:0,face:.4,eye:hit?"wide":k>.5?"mad":"calm",noshadow:k>.4}},bg:(d,f)=>rays(d,bump(f,14,20,66,
74),37,26),fx:(d,f,P)=>{f>12&&f<76&&twinkle(d,f,[[-4,26,0],[68,2,16],[78,30,34],[30,-10,28]]);const[x,y]=palm(P,0);if(f>23&&f<32){const h=f<26?.6:1,p=[[8,-24],[3,-15],[9,-13],[2,-3]].
map(([a,b])=>[x+a-2,lerp2(-22,y-3,(b+24)/21*h)]);for(const[w,c]of[[4,INK],[2.4,f%2?WHITE:"#ffe168"]])for(let i=1;i<4;i++)line(d,...p[i-1],...p[i],c,w)}if(f>=26&&f<70){const r=2.2+.8*
Math.sin(f)+(f<32?2:0),s=Math.min(1,ramp(f,26,28),1-ramp(f,62,70));ell(d,x,y-3,(r+1)*s,(r+1)*s,INK),ell(d,x,y-3,r*s,r*s,"#ffe168"),ell(d,x,y-3,r*.5*s,r*.5*s,WHITE);for(let i=0;i<4;i++){
const a=f*.9+i*1.6;raw(d,x+Math.cos(a)*7*s,y-3+Math.sin(a)*7*s,i%2?WHITE:"#ffe168")}}bang(d,f-26,x,y-3,11)}});const SYNTH=(d,f,k)=>rises(d,k,37,l=>{for(const s of[-1,1])line(l,37-12*
s,47,37+12*s,56,"#5f6680",1.6);part(l,q=>rect(q,15,43,44,6),["#23263c","#3a3f5e","#5a6088"],{tidy:!1});for(let i=0;i<14;i++){const on=[2,5,7,10,4,12,8,1][Math.floor(f/6)%8]===i;rect(
l,16+i*3,45,2,4,on?"#ffd84d":WHITE),i%7!==2&&i%7!==6&&rect(l,18+i*3,45,1,2,INK)}for(let i=0;i<5;i++)rect(l,17+i*3,43,2,1,(Math.floor(f/6)+i)%5?"#5a6088":["#ff5d73","#5de08a","#5bb8\
ff"][i%3])});add("keys","Small moments","Plays the synthesizer",{len:128,keep:1,pose:f=>{const n=Math.floor((f+2)/8),a=f<120&&f%8>3&&f%8<6?1:0;return{...H1(21+n%3*4,40+2*a),...H2(54-
n%4*3,40+2*a),z1:1,z2:1,lean:3*Math.sin(TAU*f/32),dy:-1.5*Math.abs(Math.sin(TAU*f/16)),eye:f>63&&f<96?"shut":"happy"}},fx:(d,f)=>notes(d,f,2,18,3),held:(d,f)=>SYNTH(d,f,1)}),add("k\
eys-wait","With the others","Waits at his synthesizer",{len:96,keep:1,pose:f=>({...H1(23,40),...H2(51,40+(f%16<4?1:0)),z1:1,z2:1,lean:1.5*wave(f,1),lx:f>20&&f<48?1.5:f>60&&f<86?-1.5:
0,eye:f%48>44?"shut":"open"}),held:d=>SYNTH(d,-1,1)}),Object.assign(LETTERS,{"'":["#","#",".",".","."],Q:["###","#.#","#.#","###","..#"],",":[".",".",".","#","#"],"+":["...",".#.",
"###",".#.","..."],"/":["..#","..#",".#.","#..","#.."],"=":["...","###","...","###","..."],"(":[".#","#.","#.","#.",".#"],")":["#.",".#",".#",".#","#."]});const wide=t=>[...t].reduce(
(a,k)=>a+LETTERS[k][0].length+1,-1),rise=(d,k,h,fn)=>{if(k<=.01)return;const t=layer();fn(t),sink(t,h*SC*(1-k)),under(t,57.4),t.forEach((c,i)=>{c&&(d[i]=c)})},cottage=(l,x,y,w,h,wall,roof,lit2)=>{
part(l,m=>rect(m,x,y-h,w,h),wall,{tidy:!1}),part(l,m=>poly(m,[[x-2,y-h],[x+w+1,y-h],[x+w/2,y-h-w*.8]]),roof,{tidy:!1});for(let v=y-h+3;v<y-4;v+=6)for(let u=x+2;u<x+w-2;u+=5)rect(l,
u,v,2,3,lit2(u,v)?"#ffd84d":"#2a2438")},says=(d,x,y,t,k=1,tail=1)=>{const w=wide(t)+8;bubble(d,x,y,w,11,(a,b,l)=>word(l,a+4,b+3,t),k,tail)},says2=(d,x,y,a,b,k=1,tail=1)=>{const w=Math.
max(wide(a),wide(b))+8;bubble(d,x,y,w,18,(p,q,l)=>{word(l,p+(w-wide(a)>>1),q+3,a),word(l,p+(w-wide(b)>>1),q+10,b)},k,tail)},note=(d,x,y,t,c=PAPER,k=1)=>whole(x,y+9,()=>{const w=wide(
t)+5;x=Math.round(x),y=Math.round(y),grow(d,k,x+w/2,y+9,l=>{part(l,m=>rect(m,x,y,w,9),[mix(c,INK,.25),c,WHITE],{tidy:!1}),word(l,x+3,y+2,t)})}),cross=(f,a,b,c,d)=>bump(f,a,b,c,d),GREYS=[
"#5a5b67","#8a8c9c","#c3c6d4"],full=(l,q,c,fn)=>{const p=[[-15,-9],[15,-9],[15,9],[-15,9]].map(([a,b])=>q(a,b));poly(l,p,c),fn?.()},sheep=(d,x,...o)=>climb(d,x,13,(l,a)=>lamb(l,a,...o)),
lamb=(d,x,y,f,walk,look=0,dir=-1)=>{const h=walk&&f%8<4?1:0;for(const[i,o]of[[-5,0],[-2,1],[3,0],[6,1]])rect(d,x+i+(walk?((f>>2)+o)%2:0),y-4,2,5,INK);part(d,l=>{for(const[a,b,r]of[
[-5,-8,4],[0,-10,5],[5,-8,4],[0,-6,5]])ell(l,x+a,y+b-h,r,r*.85)},["#b9bfd8","#f4f6fc",WHITE]),part(d,l=>ell(l,x+dir*(9-look),y-9-h,3.4,3),["#23222c","#3d3b4a","#5f5c71"],{tidy:!1}),
rect(d,x+dir*(11-look),y-10-h,1,2,WHITE),rect(d,x+dir*(8-look),y-10-h,1,2,WHITE)},drift=(f,k)=>({dy:Math.round((-12+1.6*wave(f,1))*k),tuck:.3*k,...k>.1?feet(0,1.2*wave(f,1)):{},noshadow:k>
.4}),CLIP=(d,x,y,f,sad)=>{const w=1.2*wave(f,1),v=w,p=[[x-8,y-7],[x-8+v,y-24],[x-5+v,y-27],[x+4+v,y-27],[x+7+v,y-24],[x+7,y-3],[x+4,y],[x,y],[x-3,y-3],[x-3+v*.7,y-18],[x-1+v*.7,y-20],
[x+1+v*.7,y-20],[x+2+v*.6,y-18],[x+2,y-8]];for(const[c,o]of[[INK,1],["#c3cae0",0]])for(let i=0;i<p.length-1;i++)for(let j=0;j<=24;j++)rect(d,Math.round(lerp2(p[i][0],p[i+1][0],j/24))-
o,Math.round(lerp2(p[i][1],p[i+1][1],j/24))-o,2+o*2,2+o*2,c);for(const o of[-4,4])ell(d,x+o+w,y-17,3.4,3.6,INK),ell(d,x+o+w,y-17,2.5,2.7,WHITE),rect(d,x+o+w,y-17+(sad?1:-1),2,2,INK),
line(d,x+o-3+w,y-23+(sad&&o>0?2:0),x+o+2+w,y-23+(sad&&o<0?2:0),INK,1)};add("clip",EGG,"It only wants to help",{len:176,once:1,keep:1,pose:f=>{const k=bump(f,96,108,138,148);return{
gloom:.6*k,...drift(f,.6*k),noshadow:0,dx:-10*k,face:.6,lx:-1,ly:f>20&&f<96?0:k>.3?1:0,eye:f<18?"calm":f<40?"open":f<98?"half":f<140?"mad":f<164?"happy":"calm"}},fx:(d,f,P)=>{const s=go(
f,8,22),t=ramp(f,128,164),x=lerp2(-54,-9,s)-52*t;if(f>4&&f<166&&climb(d,x,11,(l,a)=>CLIP(l,a,55-(t?3*Math.abs(Math.sin(f/2)):0),f,f>100)),f>26&&f<98&&says(d,-18,6,f<62?"NEED HELP?":
"ARE YOU SURE?",Math.min(ramp(f,26,31),1-ramp(f,92,98)),-1),f>104&&f<140)for(let i=0;i<12;i++){const y=(f*2+i*9)%26;raw(d,-14+i*13%34,30+y,RAIN[i%2]),raw(d,-14+i*13%34,31+y,RAIN[1])}}}),
add("bsod",EGG,"The oldest colour of trouble",{len:176,once:1,keep:1,pose:f=>{const on=f>18&&f<142;return{face:0,dx:f>10&&f<20?wave(f,14):0,a1y:3,a2y:3,by:on?2:0,eye:f>150&&f<166?"\
happy":"calm",show:f<12?void 0:f<18?(l,q,G)=>{for(let i=0;i<9;i++){const[u,v]=q((hash(i+f*3)-.5)*26,(i-4)*2);box(l,Math.round(u-6),Math.round(v),4+hash(i*f)*9,1,i%2?"#5bb8ff":WHITE)}}:
on?(l,q,G)=>full(l,q,"#1f6fd6",()=>{const[u,v]=q(0,0).map(Math.round),b=(x,y,w,h)=>box(l,u+x,v+y,w,h,WHITE);b(-5,-3,2,2),b(-5,2,2,2),b(2,-5,2,1),b(1,-4,2,2),b(0,-2,2,5),b(1,3,2,2),
b(2,5,2,1)}):f<150?(l,q,G)=>loader(l,q,G,f):void 0}}}),add("dialup",EGG,"Get off the phone",{len:192,once:1,keep:1,pose:f=>{const k=f>18&&f<140;return{face:0,sq:k?.02*wave(f,9):0,a1x:4,
a1y:-2,eye:f>140&&f<176?"half":"calm",lx:f>140?-1:0,dy:f>22&&f<26?-2:0,show:k?(l,q,G)=>{const s=f<46?0:f<80?1:2;for(let x=-11;x<=11;x++){const h=s===0?3*Math.sign(Math.sin((x+f)*1.1)):
s===1?4.6*Math.sin((x*1.7+f)*(1+.6*Math.sin(f/5))):5.4*(hash(x*3+f*7)*2-1),[u,v]=q(x,0);rect(l,u,Math.min(v,v+h),1,Math.abs(h)+1,["#5de08a","#ffd84d","#ff9dbd"][s])}}:f>139&&f<166?
(l,q,G)=>scr(PIX.cross)(l,q,["#ff5d73",G[1],G[2]]):void 0}},bg:(d,f)=>{const s=go(f,0,14)*(1-go(f,176,190)),x=lerp2(-62,-8,s),up=go(f,126,136)*(1-go(f,164,174));climb(d,x,12,(l0,x2)=>{
curve(l0,[[x2+8,52],[lerp2(x2+8,8,s),57],[lerp2(x2+8,10,s),48+8*(1-s)],[lerp2(x2+8,18,s),46+9*(1-s)]],2,2,INK),part(l0,l=>poly(l,[[x2-8,46],[x2+8,46],[x2+11,55.9],[x2-11,55.9]]),REDS,
{tidy:!1}),ell(l0,x2,51,3.6,3,"#fbf5ea"),ell(l0,x2,51,1.2,1,REDS[0]),inFrame(x2,43-15*up+(f>118&&f<126?wave(f,12):0),-.3*up,0,0,()=>part(l0,l=>{rect(l,-10,-2,20,3),rect(l,-11,-2,5,
6),rect(l,6,-2,5,6)},REDS,{tidy:!1}))})},fx:(d,f)=>{if(f>18&&f<126)for(let i=0;i<3;i++){const k=(f+i*8)%24;k<20&&art(d,62+k*.7,14-k*.8+i,[".#","#.",".#","#."],{"#":["#5de08a","#ffd\
84d","#ff9dbd"][i]})}f>136&&f<166&&says(d,-19,6,"HELLO? MUM?",Math.min(ramp(f,136,141),1-ramp(f,160,166)),-1)}}),add("captcha",EGG,"A very personal question",{len:192,once:1,keep:1,
pose:f=>{const t=[58,76,94].reduce((a,s)=>a+bump(f,s,s+4,s+6,s+10),0),c=bump(f,122,130,136,144);return{dx:5*Math.min(go(f,2,14),1-go(f,176,190)),face:.6,lx:-1,ly:f>116?1:0,...mul(H1(
8,26),Math.max(bump(f,48,56,104,112),0)),a1x:(H1(3,0).a1x-5*t)*bump(f,48,56,104,112)+(H1(-1,0).a1x-4*bump(f,131,133,134,137))*c,a1y:H1(0,[[30],[20],[32]][clamp(Math.floor((f-54)/18),
0,2)][0]).a1y*bump(f,48,56,104,112)+H1(0,47).a1y*c,eye:f<20?"open":f<110?"half":f<124?"wide":f>146&&f<178?"happy":"calm",lean:3*bump(f,48,56,104,112)}},bg:(d,f,P,o={})=>{if(o.board)
return;const k=Math.min(ramp(f,4,12),1-ramp(f,176,186));k<=0||rise(d,ease(k),52,l=>{const q=f>114;if(rect(l,-20,7,36,48,INK),rect(l,-18,9,32,44,WHITE),q)word(l,-14,14,"I AM","#3a3f\
55"),word(l,-14,22,"NOT A","#3a3f55"),word(l,-14,30,"ROBOT","#3a3f55"),rect(l,-14,41,9,9,"#8a90a8"),rect(l,-13,42,6,6,WHITE),f>134&&art(l,-13,41,["......#",".....#.","#...#..",".#.\
#...","..#...."],{"#":"#2ea05a"});else{rect(l,-18,9,32,9,"#3f7fe0"),word(l,-15,11,"CLOUDS",WHITE);for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=-17+c*10,y=19+r*11,i=r*3+c,on=[[4,
58],[1,76],[7,94]].some(([n,s])=>n===i&&f>s+5);rect(l,x,y,10,10,["#9fd8f7","#7cc4ec","#b8e4fa"][i%3]),i%3===1?(ell(l,x+4,y+5,3,2,WHITE),ell(l,x+6,y+5,2.6,2.6,WHITE)):i===2?(rect(l,
x+2,y+4,6,3,"#ff5d73"),rect(l,x+3,y+7,1,1,INK),rect(l,x+6,y+7,1,1,INK)):i===6?poly(l,[[x+1,y+9],[x+5,y+2],[x+9,y+9]],"#46b06a"):i%2?rect(l,x+3,y+3,4,7,"#c9653f"):rect(l,x,y+7,10,3,
"#e3bd80"),on&&(rect(l,x,y,10,1,"#3f7fe0"),rect(l,x,y+9,10,1,"#3f7fe0"),rect(l,x,y,1,10,"#3f7fe0"),rect(l,x+9,y,1,10,"#3f7fe0"),art(l,x+6,y+1,["..#","#.#",".#."],{"#":"#1f4fb0"}))}}})},
fx:(d,f,P,o={})=>{if(!o.board){if(f>112&&f<128)for(let i=0;i<3;i++)drop(d,60+i*4,14+(f+i*4)%12,"#8fd6ff");f>148&&f<176&&says(d,30,-14,"PHEW",Math.min(ramp(f,148,153),1-ramp(f,170,176)),
-1)}}}),add("hal",EGG,"The calmest voice on board",{len:176,once:1,keep:1,pose:f=>{const k=go(f,14,26)*(1-go(f,146,158));return{face:0,a1x:4*k,a2x:-4*k,sq:0,eye:f>156&&f<170?"happy":
"calm",show:k>.1?(l,q,G)=>{const[u,v]=q(0,0),g=.5+.5*Math.sin(f/7),r=7*k;ell(l,u,v,r+1,r+1,"#8a8c9c"),ell(l,u,v,r,r,"#1a0608"),ell(l,u,v,r*.75,r*.75,"#6e0f16"),ell(l,u,v,r*(.4+.12*
g),r*(.4+.12*g),"#ff3a2a"),ell(l,u,v,1.4,1.4,"#ffe168"),box(l,Math.round(u)-3,Math.round(v)-5,2,1,WHITE)}:void 0}},bg:(d,f)=>{const s=go(f,2,16)*(1-go(f,150,170)),o=0;climb(d,lerp2(
-46,-7,s),13,(d2,c)=>{const x=c-12;part(d2,l=>{rect(l,x,14,24,42)},GREYS,{tidy:!1}),part(d2,l=>{rect(l,x+4,20,16,36)},["#8a90a8","#dfe3f0",WHITE],{tidy:!1}),rect(d2,x+4,37,16,2,"#5\
a5b67"),rect(d2,x+7,24,10,8,"#23435a"),rect(d2,x+8,25,3,1,"#8fd6ff"),rect(d2,x+21,34,2,3,f>60&&f<136&&f%12<6?"#ff5d73":"#8a2f3a")},1.6)},fx:(d,f)=>{const s=go(f,2,16)*(1-go(f,150,170)),
k=go(f,26,40)*(1-go(f,130,148)),t=layer(),p=f>50&&f<124&&f%24<8;still(()=>{baby(t,lerp2(-44,9,k),55,f,{kind:1,dir:f>128?-1:1,walk:k>0&&k<1,up:p?1:0,arms:p})}),t.forEach((c,i)=>{c&&
(d[i]=c)}),f>40&&f<74&&says(d,-18,2,"OPEN IT?",Math.min(ramp(f,40,45),1-ramp(f,68,74)),-1),f>82&&f<132&&says(d,14,-14,"SORRY, NO.",Math.min(ramp(f,82,87),1-ramp(f,126,132)),-1)}}),
add("thumbs",EGG,"He will be back",{len:176,once:1,keep:1,pose:f=>{const s=go(f,24,112),u=go(f,138,154),h=go(f,50,76)*(1-u),dn=go(f,118,136);return{dy:62*s*(1-u)-8*arc(u),face:0,...mul(
H1(12,lerp2(-26,4,dn)),h),z1:0,eye:f<24?"open":f<60?"half":f>156&&f<168?"happy":"calm",sq:.1*bump(f,152,154,156,164),noshadow:f>20&&f<152,ly:0}},held:(d,f,P)=>{if(f>58&&f<138){const[
x,y]=palm(P,0),n=8*go(f,78,86);part(d,l=>{rect(l,x-4,y-4,9,7),n>2&&rect(l,x-4,y-4-n,4,n+2)},SUITS[wears(P.o||{})[0]]?.limb||SUITS[wears(P.o||{})[0]]?.skin||(COLOURS[P.o?.colour]||COLOURS.
sky).skin,{tidy:!1})}},post:(d,f)=>{const k=bump(f,4,20,146,168);if(k<.03)return d;const y0=Math.round(57-10*k);for(let y=y0-2;y<60;y++)for(let x=-20;x<92;x++){const e=Math.min(x+20,
91-x),s=y0+Math.sin(x/6+f/7)*1+Math.sin(x/2.3-f/9)*.6+(e<6?6-e:0);y>=s&&y<=57&&raw(d,x,y,y<s+1?"#ffe9a0":y<s+3?"#ffb347":hash(Math.floor(x/3+f/12)+y*9)>.9?"#ffd45e":"#f2662a")}return f>
20&&f<152&&under(d,57.9),d},fx:(d,f)=>{for(let i=0;i<5;i++){const k=(f+i*9)%40;f>20&&f<146&&k<24&&raw(d,-10+i*23+2*Math.sin(k/4),46-k,k<12?"#ffd45e":"#ff7a2a")}f>154&&steam(d,f,37,
4,3,10)}}),add("kinto",EGG,"Somebody small needs a lift",{len:160,once:1,keep:1,pose:f=>{const k=go(f,34,50)*(1-go(f,128,144));return{...drift(f,k),lean:7*k,face:.6,fat:0,sq:.16*k,
nohat:f>24&&f<138,a1x:3*k,a2x:6*k,a1y:-4*k,a2y:-6*k,ly:f>16&&f<34?-1:0,dx:5*wave(f,.5)*k,eye:k>.5?"happy":"open"}},bg:(d,f,P)=>{const k=bump(f,46,58,118,130);for(let i=0;i<6;i++){const t=(f+
i*4)%24/24,r=(7-6*t)*k;r>.6&&ell(d,58+P.dx+t*34,36+P.dy+3*Math.sin(i*2+f/8),r,r*.8,i%2?"#ffe9a0":"#fff6d8")}for(let i=0;i<4;i++)if(k>.5){const t=(f*4+i*31)%120;line(d,-20+t,-16+i*18,
-10+t,-16+i*18,"#cdd8ff")}},fx:(d,f,P,o={})=>{if(o.rider)return;const x0=f<30?lerp2(-52,34,go(f,2,30)):f>134?lerp2(34,-52,go(f,134,159)):34+P.dx,top=B(P,37,9)[1]+P.dy+1,y=f<14?55:f<
30?lerp2(55,top,go(f,14,28))-14*arc(ramp(f,14,30)):f>134?lerp2(top,55,ramp(f,134,146)**2):top;baby(d,x0,y,f,{kind:3,dir:f<30?1:-1,walk:f<14||f>146,happy:f>40&&f<130,gear:(l,x,t)=>{
rect(l,x-6,t+2,12,2,"#ff5a3a"),rect(l,x+5,t+3,4,1,"#ff5a3a"),line(l,x-10,t-4,x-9,t+14,INK,4),line(l,x-10,t-3,x-9,t+13,"#ff5a3a",1)}})}}),add("zeus",EGG,"The management",{len:176,once:1,
keep:1,pose:f=>{const k=go(f,18,34)*(1-go(f,142,156)),a=bump(f,60,72,78,82),t=bump(f,79,82,90,102);return{...drift(f,k),face:.3,...mul(H1(8,12),Math.max(0,a)),lean:-5*a+7*t,gloom:.15*
k,eye:f>82&&f<104?"mad":k>.5?"half":"calm",nohat:k>.2,...t>.05?mul(H1(-1,36),t):{},mouth:.3*t}},bg:(d,f)=>{const k=bump(f,4,30,146,172),M3=["#a9a2c0","#e4deee",WHITE];rise(d,k,84,l=>{
for(const x of[-2,65]){part(l,m=>rect(m,x,-10,10,64),M3,{tidy:!1});for(const i of[3,6])rect(l,x+i,-9,1,62,M3[0]);part(l,m=>{rect(m,x-2,-13,14,4),rect(m,x-2,53,14,4)},M3,{tidy:!1})}
part(l,m=>rect(m,-5,-17,82,4),M3,{tidy:!1}),part(l,m=>poly(m,[[-6,-18],[78,-18],[36,-28]]),M3,{tidy:!1})});for(const[x,r]of[[18,8],[55,8],[28,10],[46,10],[37,9]]){const q=k*r;q>1&&
part(d,l=>ell(l,x+1.5*wave(f+x*3,1),56-q*.35,q,q*.6),["#c3cbe4","#eef2fb",WHITE],{tidy:!1})}},held:(d,f,P)=>{if(f>56&&f<80){const[x,y]=palm(P,0);bolt(d,x,y-10,20*ramp(f,56,64))}},onHead:(d,P,f)=>{
const k=Math.min(go(f,20,36),1-go(f,138,150));if(k<.05)return;const s=SCR(P)[0],q=(x,y)=>B(P,x+s-37,y);part(d,l=>blob(l,[q(20,36),q(24,41),q(37,40.5),q(50,41),q(54,36),q(52,41+9*k),
q(44,42+12*k),q(37+1.4*wave(f,1),42+19*k),q(30,42+12*k),q(22,41+9*k)]),["#b9bfd8","#f4f6fc",WHITE]);const[a,b]=B(P,37,9);for(let i=-4;i<=4;i++){const y=b+3+Math.abs(i)*.9;ell(d,a+i*
4.4,y,2.2,1.6,i%2?"#ffc94d":"#c98a1b")}},fx:(d,f,P,o={})=>{if(f>=80&&f<90){const t=ramp(f,80,86);bolt(d,lerp2(-2,-14,t),lerp2(20,30,t),22)}bang(d,f-87,-14,54,10),f>88&&f<120&&smoke(
d,f,-14,52),f>106&&f<136&&!o.guest&&says(d,14,-18,"NEXT!",Math.min(ramp(f,106,111),1-ramp(f,130,136)),-1)}}),add("kite",EGG,"A man, a kite and a key",{len:176,once:1,keep:1,pose:f=>{
const k=go(f,12,28)*(1-go(f,142,156)),z=f>84&&f<100;return{gloom:z?0:.8*k,...drift(f,k),lx:-1,ly:1,face:.6,eye:f<60?"open":f<82?"half":z?"mad":f<140?"happy":"calm",dx:9*k,sq:z?.05*
wave(f,10):0}},fx:(d,f,P)=>{const s=go(f,6,26)*(1-go(f,146,172)),x=lerp2(-54,-11,s),u=go(f,24,56)*(1-go(f,128,148)),kx=lerp2(x+5,8,u)+2*wave(f,1),ky=lerp2(44,-12,u)+2*wave(f,1,.3),
z=f>84&&f<98;if(climb(d,x,12,(d2,a)=>{const e=a-x;(x2=>{u>.02&&curve(d2,[[x2+5,44],[x2+9,30],[kx-6,ky+24],[kx,ky+6]],1,1,z?f%4<2?"#ffe168":WHITE:"#e8d9b0"),inFrame(kx+e,ky,.35+.1*wave(
f,1),0,0,()=>{part(d2,l=>poly(l,[[0,-9],[6,-1],[0,9],[-6,-1]]),z?["#ffb020","#ffe168",WHITE]:["#a81b2c","#e8505e","#ff9d9d"],{tidy:!1}),line(d2,0,-8,0,8,"#fbf5ea"),line(d2,-5,-1,5,
-1,"#fbf5ea")});for(let i=1;i<4;i++)rect(d2,kx+e-3-i*2+wave(f,2,i*.2)*2,ky+8+i*4,3,2,i%2?"#5bb8ff":"#ffd84d");const g=z||f>98&&f<126?"#fff3b0":GOLD[1];ell(d2,x2+7,34,2.4,2.4,INK),ell(
d2,x2+7,34,1.6,1.6,g),rect(d2,x2+7,36,1,6,g),rect(d2,x2+8,40,2,1,g),baby(d2,x2,55,f,{kind:1,dir:f>145?-1:1,walk:s>0&&s<1,arms:z,happy:f>104&&f<140,up:z?3:0,gear:(l,a2,t)=>{part(l,m=>{
rect(m,a2-8,t,16,2),rect(m,a2-4,t-3,9,4)},["#3a2a1a","#6e4a2a","#9a6e40"],{tidy:!1})}})})(a)}),z){bolt(d,20,-18+P.dy,16);let p=[22,-4];for(let i=1;i<5;i++){const q=[lerp2(22,kx,i/4)+
(hash(i+f)-.5)*5,lerp2(-4,ky,i/4)+(hash(i*3+f)-.5)*5];line(d,...p,...q,f%4<2?"#ffe168":WHITE),p=q}star(d,x+7,34,4,"#ffe168")}f>102&&f<134&&says(d,-19,8,"AHA!",Math.min(ramp(f,102,107),
1-ramp(f,128,134)),-1)}}),add("clocktower",EGG,"Four minutes past ten",{len:192,once:1,keep:1,pose:f=>{const k=go(f,12,30)*(1-go(f,148,164));return{gloom:f>96&&f<108?0:.85*k,...drift(
f,k),dy:Math.round((-22+1.4*wave(f,1))*k),dx:12*k,face:.5,lx:-1,ly:f>60&&f<96?0:1,sq:-.05*bump(f,84,94,96,98),fat:.07*bump(f,78,94,97,104),eye:f<70?"open":f<110?"mad":f<156?"happy":
"calm"}},bg:(d,f)=>{const s=go(f,2,24)*(1-go(f,160,184)),y=Math.round(90*(1-s));part(d,l=>{rect(l,-18,-4+y,26,62),poly(l,[[-21,-4+y],[11,-4+y],[-5,-22+y]])},["#6b5a4a","#b9a58a","#\
e6d8bd"],{tidy:!1}),rect(d,-6,-28+y,2,7,"#c3c6d4");for(const x of[-15,-1])for(const v of[26,38])rect(d,x,v+y,5,7,"#3a3348");part(d,l=>ell(l,-5,9+y,9,9),["#c9b98a","#fff6d8",WHITE],
{tidy:!1});const m=f<90?3:4,a=m*6*DEG;line(d,-5,9+y,-5-4.4*Math.sin(-302*DEG*-1)*-1,9+y-4.4*Math.cos(302*DEG),INK,2),line(d,-5,9+y,-5+7*Math.sin(a+.1),9+y-7*Math.cos(a+.1),INK);for(let i=0;i<
12;i++)raw(d,-5+7.4*Math.sin(i*TAU/12),9+y-7.4*Math.cos(i*TAU/12),"#8a5a3b");if(s>.9){const zz1=f>96&&f<106;curve(d,[[-4,-26],[16,-10],[10,30],[24,54]],1,1,zz1?f%2?"#ffe168":WHITE:
INK)}},fx:(d,f,P)=>{if(f>95&&f<106){let p=[40,0];for(let i=1;i<6;i++){const q=[lerp2(40,-5,i/5),lerp2(4,-28,i/5)+(i<5?(hash(i+(f>>1)*3)-.5)*14:0)];line(d,...p,...q,f%4<2?"#ffe168":
WHITE,2),p=q}star(d,-5,-28,5,WHITE)}if(f>102&&f<146){const n=go(f,102,110);for(const y of[55,52])for(let x=14;x<90*n;x+=5){const h=(6-(55-y))*(1-ramp(f,116+(90-x)*.1,140));h>1.8&&flame(
d,f+x*3,x,y+1,h,2.4)}}if(f>100&&f<108)for(let i=0;i<5;i++)line(d,14+i*14,48-i,26+i*14,48-i,WHITE);f>116&&f<146&&says(d,26,-28,"ON TIME",Math.min(ramp(f,116,121),1-ramp(f,140,146)),
-1)}});const cow=(d,x,y,a)=>inFrame(x,y,a,0,0,()=>{for(const i of[-6,-3,3,6])part(d,l=>rect(l,i,3,2,5),["#b9bfd8","#f4f6fc",WHITE],{tidy:!1});part(d,l=>{rect(l,-7,-4,15,8),rect(l,-13,
-7,7,6)},["#b9bfd8","#f4f6fc",WHITE],{tidy:!1}),rect(d,-3,-3,4,3,INK),rect(d,3,0,4,3,INK),rect(d,-13,-4,3,3,"#ff9dbd"),rect(d,-10,-6,1,2,INK),rect(d,-12,-9,1,2,"#c98a1b"),rect(d,-8,
-9,1,2,"#c98a1b")});add("twister",EGG,"There goes the farm",{len:176,once:1,keep:1,pose:f=>{const k=go(f,14,40)*(1-go(f,132,152));return{dy:Math.round(-24*k),dx:9*Math.sin(f/9)*k,lean:8*
Math.sin(f/9+1)*k,gloom:.75*k,tuck:1.4*k,noarms:k>.5,face:Math.sin(f/3)*.3*k+.3*(1-k),fat:.06*k,eye:f>150&&f<166?"x":k>.4?"mad":"calm",noshadow:k>.1}},bg:(d,f,P)=>{const k=go(f,14,
40)*(1-go(f,132,152));if(!(k<.05)){for(let y=18;y<57;y+=2){const t=(y-18)/39,w=lerp2(24,4,t**.7)*k,x=37+P.dx*(1-t)+5*Math.sin(y/6-f/4)*t,C=["#5b637f","#858fb0","#3b4157"];rect(d,x-
w,y,w*2,2,C[1]);const u=(f*3+y*7)%40/40*2-1;rect(d,x-w,y,w*.5,2,C[0]),rect(d,x+u*w*.8-3,y,7,1,"#c3cbe6"),rect(d,x+w-2,y,2,2,C[2])}dust(d,f%8,37,6)}},fx:(d,f,P)=>{const k=bump(f,40,
56,120,136);if(k>.05)for(const[o,r,y,fn]of[[0,46,22,(x,v,a)=>cow(d,x,v,a)],[2.1,36,40,(x,v,a)=>inFrame(x,v,a,0,0,()=>{slab2(d,-5,-3,11,7),part(d,l=>poly(l,[[-8,-3],[9,-3],[0,-10]]),
WOOD,{tidy:!1})})],[4.2,42,6,(x,v,a)=>inFrame(x,v,a,0,0,()=>{rect(d,-5,0,11,2,WOOD[1]),rect(d,-4,-5,2,11,WOOD[1]),rect(d,3,-5,2,11,WOOD[1])})]]){const a=f/9+o,x=37+r*Math.cos(a)*(.4+
.6*k);Math.sin(a)<0&&Math.abs(x-37)<22||fn(clamp(x,-14,88),y+(y<40&&Math.abs(x-37)<32?26*(1-Math.abs(x-37)/32):0)+5*Math.sin(a)+(1-k)*60,a)}f>60&&f<90&&says(d,54,-28,"MOO",Math.min(
ramp(f,60,65),1-ramp(f,84,90)),1),f>150&&stars3(d,f,37,3,12)}});const slab2=(d,x,y,w,h)=>part(d,l=>rect(l,x,y,w,h),REDS,{tidy:!1});add("weather",EGG,"And tomorrow, more of him",{len:176,
once:1,keep:1,pose:f=>{const k=go(f,14,26)*(1-go(f,148,160)),u=[40,66,92].reduce((a,s,i)=>f>s-6?i:a,0);return{dx:16*k,face:f%40<26?.5:0,...mul(H1(lerp2(2,8,u/2),[18,30,42][u]+1.5*wave(
f,3)),k),lx:f%40<26?-1:0,mouth:k>.8&&f<124&&f%6<3?.3:0,eye:f>112&&f<148?"happy":"open"}},bg:(d,f)=>{const s=go(f,2,18)*(1-go(f,152,172)),y=0;rise(d,s,70,d2=>{rect(d2,-14,48,3,9,INK),
rect(d2,15,48,3,9,INK),part(d2,l=>rect(l,-19,-10+y,42,60),["#8a5a3b","#2f7fb8","#8fd0f0"],{tidy:!1}),part(d2,l=>blob(l,[[-15,-2],[-4,-6],[8,-4],[16,4],[12,18],[18,30],[8,44],[-6,42],
[-16,30],[-10,16]].map(([a,b])=>[a,b+y])),GREEN),[[40,6,0],[66,20,1],[92,34,2]].forEach(([t,v,i])=>{const k=ramp(f,t,t+6);k>0&&grow(d2,k,-2,v+y,l=>{if(i===0){for(let q=0;q<8;q++)line(
l,-2,v+y,-2+8*Math.cos(q*TAU/8+f/20),v+y+8*Math.sin(q*TAU/8+f/20),GOLD[1]);part(l,m=>ell(m,-2,v+y,5,5),GOLD,{tidy:!1})}else if(part(l,m=>{ell(m,-6,v+y+1,4,3.4),ell(m,2,v+y+1,4,3.4),
ell(m,-2,v+y-2,5,4)},i===1?FUR:(COLOURS[LOOK.colour]||COLOURS.sky).skin,{tidy:!1}),i===2){const{scr:scr2,glow}=COLOURS[LOOK.colour]||COLOURS.sky;rect(l,-6,v+y-2,8,5,scr2[1]),rect(l,
-5,v+y-1,2,2,glow[0]),rect(l,-1,v+y-1,2,2,glow[0])}})})})},fx:(d,f)=>{f>108&&f<146&&says(d,30,-14,"ME!",Math.min(ramp(f,108,113),1-ramp(f,140,146)),-1)}});const BROLLY=(d,hx,hy,o)=>{
const w=2+24*o;line(d,hx,hy+6,hx,hy-14,WOOD[1],2),part(d,l=>blob(l,[[hx-w,hy-12],[hx-w*.6,hy-21-2*(1-o)],[hx+1,hy-25-6*(1-o)],[hx+w*.6,hy-21],[hx+w,hy-12],[hx+w*.5,hy-14],[hx,hy-12],
[hx-w*.5,hy-14]]),["#17131f","#3d3b4a","#6b6880"]),art(d,Math.round(hx)-2,Math.round(hy)+5,[".##","###","#y.","##."],{"#":"#46b06a",y:"#ffb347"})},VALISE=(d,x,y)=>{part(d,l=>{rect(
l,x-8,y-10,17,10)},["#6e2f4a","#b0486e","#e07a9c"],{tidy:!1});for(let i=0;i<4;i++)ell(d,x-5+i*4,y-5+i%2*2,1.4,1.4,i%2?"#ffd84d":"#8fdc95");curve(d,[[x-4,y-10],[x-4,y-16],[x+5,y-16],
[x+5,y-10]],2,2,WOOD[1])},valise=(d,f,P)=>{const k=go(f,6,16)*(1-go(f,150,162));VALISE(d,lerp2(41,68,k)+P.dx,55+P.dy-14*(1-k))};add("poppins",EGG,"The wind is from the east",{len:176,
once:1,keep:1,pose:f=>{const y=-22*go(f,26,58)*(1-ramp(f,62,116)),k=f>=28&&f<116?1:0,b=go(f,0,8)*(1-go(f,156,166)),up=go(f,6,18)*(1-go(f,142,152));return{dy:y,rot:.06*wave(f,1)*bump(
f,30,44,104,116),...mul(H1(lerp2(12,20,up),lerp2(30,0,up)),b),z1:0,...mul(H2(64,48),go(f,8,16)*(1-go(f,148,158))),tuck:0,f1x:k?-2:0,f2x:k?2:0,eye:f<28?"open":f<118?"calm":f<160?"ha\
ppy":"calm",ly:f>14&&f<30?-1:0,sq:.05*bump(f,18,24,26,32)+.06*bump(f,115,117,119,126),face:.2,noshadow:f>30&&f<112}},bg:(d,f,P)=>{if(f>1&&f<165&&((f<16||f>150)&&valise(d,f,P),f<=8||
f>=150)){const k=go(f,0,8)*(1-go(f,152,164)),[hx,hy]=palm(P,0);BROLLY(d,lerp2(37,hx,k),lerp2(36,hy,k),0)}},held:(d,f,P)=>{if(f>8&&f<150){const[hx,hy]=palm(P,0);BROLLY(d,hx,hy,go(f,
18,28)*(1-ramp(f,126,142)))}},fx:(d,f,P)=>{if(f>=16&&f<=150&&valise(d,f,P),f>32&&f<110)for(let i=0;i<4;i++){const t=(f*2+i*23)%96;line(d,-18+t,-14+i*16,-8+t,-14+i*16,"#cdd8ff")}}}),
add("sheep",EGG,"One of the flock",{len:192,once:1,keep:1,pose:f=>{const p=f>104&&f<132;return{face:keys(f,[16,.3],[30,.8],[150,.8],[172,.3]),lx:-1,ly:1,eye:f<24?"calm":f<60?"half":
f<76?"wide":f<104?"half":f<160?"happy":"calm",mouth:.5*bump(f,106,109,122,128),lean:4*bump(f,104,108,124,132),sq:.05*bump(f,104,106,124,130),...p?{}:{}}},fx:(d,f)=>{const s=go(f,4,
40),o=go(f,146,184),x=lerp2(-56,0,s)-58*o,s2=go(f,28,66),x2=lerp2(-56,-11,s2)-58*o,to=f<146?1:-1;sheep(d,x2,50,f+6,s2<1||o>0,0,to),sheep(d,x,55,f,s<1||o>0,f>60&&f<146?1:0,to),f>62&&
f<98&&says(d,-18,18,"BAA?",Math.min(ramp(f,62,67),1-ramp(f,92,98)),-1),f>106&&f<138&&says(d,26,-14,"BEEP",Math.min(ramp(f,106,111),1-ramp(f,132,138)),-1),f>150&&f<184&&baby(d,14-70*
go(f,154,190),55,f,{kind:1,walk:1})}});const RAB=[[38,34,18,13],[38,28,16,12],[30,6,3.6,14],[42,6,3.6,14],[58,41,5,5],[38,40,16,8],[30,30,13,11],[46,32,13,11]],HRT=[[24.6,20,13,12],
[49.4,20,13,12],[37,26,14,10],[30,31,14,9],[44,31,14,9],[37,38,13,7],[37,45,6,6],[37,42,9,6]],SHIP=[[37,41,25,6],[58,37,8,5],[16,37,8,5],[37,26,5,14],[28,22,11,8],[44,24,10,9],[37,
43,20,6],[37,9,3,5]],morphTo=(a,b,k)=>a.map((p,i)=>p.map((v,j)=>lerp2(v,b[i][j],k)));add("shapes",EGG,"What do you see in him?",{len:192,once:1,keep:1,pose:f=>{const S=[PUFFS,RAB,HRT,
SHIP,PUFFS],T=[20,62,104,146],i=T.findIndex(t=>f<t+14),n=i<0?4:i,k=n<4?go(f,T[n],T[n]+14):0,p=n<4?morphTo(S[n],S[n+1],k):PUFFS,on=go(f,6,18)*(1-go(f,162,176)),raw1=n===0&&k===0||n>=
4;return{...drift(f,on),puffs:p,slim:on*(n<4&&!(n===0&&k<.5)&&!(n===3&&k>.5)?1:0),face:0,noarms:on>.6,nohat:on>.4,tuck:1.4*on,eye:f>170&&f<186?"happy":"calm",shape:!raw1}},fx:(d,f)=>{
const l=[[36,60,"RABBIT"],[78,102,"LOVE"],[120,144,"A SHIP"]];for(const[a,b,t]of l)f>a&&f<b&&says(d,-18,32,t,Math.min(ramp(f,a,a+4),1-ramp(f,b-4,b)),-1);const s=go(f,4,20)*(1-go(f,
170,188));baby(d,lerp2(-52,-10,s),55,f,{kind:3,dir:f>168?-1:1,walk:s>0&&s<1,arms:f>78&&f<100,happy:f>78&&f<146})}}),add("hamster",EGG,"What he runs on",{len:192,once:1,keep:1,pose:f=>{
const o=f>22&&f<166,dead=f>74&&f<110;return{face:0,by:4*bump(f,76,86,104,112),sq:.08*bump(f,76,86,104,112),a1y:dead?3:0,a2y:dead?3:0,...mul(H1(16,43),bump(f,90,102,108,118)),z1:f>90&&
f<118?1:void 0,eye:f>168&&f<184?"happy":"open",show:o?(l,q,G)=>{const open=Math.min(ramp(f,22,32),1-ramp(f,156,166));full(l,q,"#e8c88a");const[u,v]=q(1,1),run=f<70?1:f<112?0:1.7,a=f<
70?f/3:f<112?23:f/1.8;ell(l,u,v-1,8,8,"#8a90a8"),ell(l,u,v-1,6.8,6.8,"#c9a45a");for(let i=0;i<6;i++)line(l,u,v-1,u+7*Math.cos(a+i*TAU/6),v-1+7*Math.sin(a+i*TAU/6),"#8a90a8");const b=run?
(f>>1)%2:0,y=v+2;if(ell(l,u,y,4,3,"#c9703a"),ell(l,u-3,y-1.6,2.4,2.2,"#e0925a"),rect(l,u-5,y-2,1,1,INK),rect(l,u-3,y-5,2,1,"#ff9dbd"),rect(l,u-1,y+1,3,1,WHITE),run?(rect(l,u-3+b*2,
y+3,1,1,"#ff9dbd"),rect(l,u+2-b*2,y+3,1,1,"#ff9dbd")):f%16<8&&rect(l,u-3,y-2,2,1,INK),open<1){const w=15*(1-open);for(const s of[-1,1])for(let y2=-9;y2<=9;y2++)for(let x=0;x<w;x++){
const[m,n]=q(s*(15-x),y2);rect(l,m,n,1,1,"#20274c")}}}:void 0}},held:(d,f,P)=>{if(f>88&&f<112){const[x,y]=palm(P,0);ell(d,x-1,y-6,2,3,INK),ell(d,x-1,y-6,1.2,2.2,"#f4e6c0"),rect(d,x-
1,y-8,1,4,"#5a4a3a")}},fx:(d,f)=>{f>78&&f<100&&zz(d,f,8,12),f>114&&f<156&&twinkle(d,f,[[6,16,0],[68,10,12],[70,36,28]])}}),add("snake",EGG,"The smallest garden",{len:176,once:1,keep:1,
pose:f=>{const o=f>14&&f<150;return{face:0,a1x:7,a2x:-7,z1:1,z2:1,a1y:4+(f%12<3?1:0),a2y:4+(f%12>5&&f%12<9?1:0),dx:f>130&&f<138?wave(f,16):0,eye:f>150&&f<168?"half":"calm",show:o?(l,q,G)=>{
const t=Math.floor(Math.min(f,130)-14>>1),n=4+Math.floor(t/4)*2,at2=i=>(i=(i%34+34)%34,i<12?[i,0]:i<18?[11,i-12+1]:i<29?[11-(i-12-7+2),6]:[0,6-(i-24-7+3)]);full(l,q,"#a8c060");const sq=(c,r,k)=>{
const[u,v]=q(-11+c*2,-6+r*2);rect(l,u,v,2,2,k)};if(f<130||f%6<3)for(let i=0;i<Math.min(n,34);i++)sq(...at2(t-i),i?"#2c3a14":"#14200a");f<126&&sq(...[[5,3],[8,3],[3,3]][Math.floor(t/
14)%3],"#7a2a1a")}:void 0}},fx:(d,f)=>{f>134&&f<162&&says(d,14,-20,"OUCH",Math.min(ramp(f,134,139),1-ramp(f,156,162)),-1)}});const flakeAt=(d,x,y,r,a=0)=>{for(let i=0;i<6;i++){const q=a+
i*TAU/6;if(line(d,x,y,x+r*Math.cos(q),y+r*Math.sin(q),WHITE),r>4)for(const s of[-1,1])line(d,x+r*.6*Math.cos(q),y+r*.6*Math.sin(q),x+r*.6*Math.cos(q)+2.4*Math.cos(q+s),y+r*.6*Math.
sin(q)+2.4*Math.sin(q+s),"#c9ecff")}};add("snowfall",EGG,"It comes out white",{len:176,once:1,keep:1,pose:f=>{const k=go(f,10,26)*(1-go(f,138,152)),s=bump(f,26,30,36,42);return{...drift(
f,k),gloom:.5*bump(f,10,22,34,48),sq:s?.05*wave(f,9):0,ly:f>40&&f<140?1:0,eye:f<40?"half":f<56?"wide":f<160?"happy":"calm"}},bg:(d,f)=>{const h=9*go(f,50,124)*(1-go(f,150,174));if(h>
.5)for(let x=-16;x<=88;x++){const e=Math.min(1,(x+17)/14,(89-x)/14),y=Math.round(57-h*e*(.75+.25*Math.sin(x/9)));for(let v=y;v<=57;v++)raw(d,x,v,v===y?WHITE:v>55?"#c9d8ee":"#eef6fd")}},
fx:(d,f,P)=>{if(f>40&&f<144)for(let i=0;i<9;i++){const t=(f*.8+i*9)%34;f-t<38||f>138||flakeAt(d,20+i*13%36+3*Math.sin(t/5+i),34+t*.8,i%3?1:2,t/9)}f>60&&f<128&&flakeAt(d,10,6+(f-60)*
.55,7,f/20)}}),add("angel",EGG,"An angel with no shoulders",{len:160,once:1,keep:1,pose:f=>{const k=go(f,10,24)*(1-go(f,100,114)),w=f>30&&f<96?Math.sin((f-30)/5):0;return{dy:8*k-12*
arc(ramp(f,10,24))-10*arc(ramp(f,100,116))-0,sq:.12*k,face:0,...mul({...H1(3,34+11*w),...H2(71,34+11*w)},k),f1x:(-3-3*w)*k,f2x:(3+3*w)*k,f1y:-2*k,f2y:-2*k,eye:f<24?"open":f<100?k>.5&&
f%48<30?"happy":"shut":f<146?"happy":"calm",dx:0,noshadow:k>.1}},bg:(d,f)=>{const k=bump(f,0,12,142,158);if(k<.05)return;for(let y=28;y<=59;y++){const w=56*k*Math.sqrt(Math.max(0,1-
((y-46)/18)**2));for(let x=37-w;x<=37+w;x++)raw(d,x,y,y>57?"#c9d8ee":hash(Math.floor(x)+y*31)>.97?WHITE:"#eef6fd")}const p=go(f,28,60);if(p>.1){const C="#b9cde8";ell(d,37,30,15,11,
C),ell(d,37,46,20,10,C);for(const s of[-1,1])for(let i=0;i<10*p;i++)ell(d,37+s*(24+8*Math.cos((i-5)*.22)),41+(i-5)*2.4,6,2,C);poly(d,[[25,50],[49,50],[55,58],[19,58]],C),f>104&&(ell(
d,37,13,9,3,"#e0a52c"),ell(d,37,13,7,1.6,"#eef6fd"))}},post:(d,f)=>d,fx:(d,f)=>{for(let i=0;i<12;i++){const y=(f*.7+i*13)%84-28;raw(d,-16+i*31%104+2*Math.sin(y/7),y,WHITE)}f>116&&f<
146&&twinkle(d,f-112,[[8,10,0],[66,16,8]])}}),add("steal-wire",EGG,"Only wanted to help",{len:92,once:1,keep:1,pose:f=>{const k=bump(f,4,14,64,78),z=[20,36,52].map(t=>bump(f,t-1,t,
t+7,t+10)).reduce((a,b)=>Math.max(a,b));return{gloom:.5*k,lean:-2*k+2*z,...mul(H1(-1,27),k),sq:.03*z,eye:f<60?z>.4?"mad":"open":f<84?"happy":"calm",lx:-1}},fx:(d,f,P)=>{const t=[20,
36,52].find(t2=>f>=t2&&f<t2+9);if(t===void 0){if(f>12&&f<60){const[x2,y2]=palm(P,0);for(let i=0;i<3;i++)hash(i+Math.floor(f/2)*3)>.5&&raw(d,x2-3+6*(hash(i+f)-.5),y2-2+8*(hash(i*3+f)-
.5),"#ffe168")}return}const k=f-t,[x,y]=palm(P,0),n=Math.floor(k/2),to=[x-21,y-2];let p=[x-2,y-1];for(let i=1;i<=4;i++){const q=i<4?[lerp2(x-2,to[0],i/4),lerp2(y-1,to[1],i/4)+(i%2?
-4:4)*(.6+.6*hash(i+n*5))]:to;for(const j of[-3,3,-2,2,-1,1,0])line(d,p[0],p[1]+j,q[0],q[1]+j,Math.abs(j)>2?"#b4581c":Math.abs(j)>1?"#ffd23f":WHITE);p=q}bang(d,k,to[0],to[1],6)}}),
add("steal-rain",EGG,"He is the weather",{len:160,once:1,keep:1,pose:f=>{const k=go(f,10,24)*(1-go(f,132,148));return{...drift(f,k),dy:Math.round((-20+1.6*wave(f,1))*k),gloom:.6*k,
dx:lerp2(8,-8,ramp(f,24,130))*k,face:.4,ly:1,eye:f<100&&k>.4?"half":f<140&&k>.4?"happy":"calm",a1y:-3*k,a2y:-3*k}},bg:(d,f)=>pool(d,37,40,bump(f,40,90,130,154)),fx:(d,f,P)=>{if(f>24&&
f<134)for(let i=0;i<18;i++){const t=(f*2+i*7)%24,x=17+i*17%41+P.dx,y=31+t;y<55?(raw(d,x,y,RAIN[0]),raw(d,x,y+1,RAIN[1])):(raw(d,x-1,55,WHITE),raw(d,x+1,55,WHITE))}const g=bump(f,70,
92,130,148);for(const x of[-10,4,70,84])g>.1&&(line(d,x,56,x,56-9*g,"#2c7a4b",1),g>.7&&(ell(d,x,46,2.4,2.4,["#ff9dbd","#ffd84d","#b496f5","#ff9d4d"][Math.abs(x)%4]),raw(d,x,46,WHITE)))}}),
add("steal-runner",EGG,"He is the internet",{len:176,once:1,keep:1,pose:f=>{const o=f>14&&f<112;return{face:0,eye:f>112&&f<150?"happy":f>150?"calm":"half",...mul(H1(-4,26),bump(f,74,
86,98,108)),lean:2*bump(f,74,86,98,108),show:o?(l,q,G)=>{if(f<88)scr(PIX.wifi.map((r,i)=>(i<4-(f<24,0),r)),0,-1)(l,q,["#6d7596",G[1],G[2]]);else{const n=Math.floor((f-88)/5);scr(PIX.
wifi.map((r,i)=>i>=4-n?r:r.replace(/#/g,"-")),0,-1)(l,q,["#5de08a",G[1],"#3a4060"])}if(f<88&&f%16<10){const[u,v]=q(6,3);rect(l,u,v,2,3,"#ff5d73"),rect(l,u,v+4,2,1,"#ff5d73")}}:void 0}},
bg:(d,f)=>{const s=go(f,6,26)*(1-go(f,150,172));rect(d,-19,56,Math.round(109*s),1,"#6d7596");for(let i=0;i<9;i++)i/9<s&&rect(d,-17+i*23%100,58,3,1,"#6d7596");climb(d,78+44*(1-s),9,
(d2,x)=>part(d2,l=>{rect(l,x-2,38,4,18),rect(l,x-7,42,3,7),rect(l,x-7,47,6,3),rect(l,x+4,40,3,6),rect(l,x+1,44,5,3)},GREYS,{tidy:!1}))},fx:(d,f)=>{const k=go(f,94,104),x=-12;if(k>0&&
f<150){const o=1-ramp(f,142,150);for(let i=1;i<4;i++)if((f>>2)%4>=i)for(let a=-4;a<=4;a++)raw(d,x+6-Math.cos(a*.22)*i*5,26+Math.sin(a*.22)*i*5,o>.5?"#5de08a":"#6d7596")}f>30&&f<72&&
says(d,8,-18,"IT IS OFF?",Math.min(ramp(f,30,35),1-ramp(f,66,72)),-1),f>112&&f<144&&says(d,8,-18,"I WAS OFF.",Math.min(ramp(f,112,117),1-ramp(f,138,144)),-1)}}),add("steal-singin",
EGG,"Brings his own rain",{len:176,once:1,item:"umbrella",at:[0,55],up:[16,160],pose:f=>{const g=go(f,0,7),k=go(f,8,20)*(1-go(f,150,166)),h=grip(0,55,12),s=wave(f,2),sp=f>72&&f<104?
ramp(f,72,104):0;return{a1x:lerp2(h.a1x*g,H1(5,0).a1x,k)*(f>166?1-ramp(f,166,175):1),a1y:lerp2(h.a1y*g,H1(0,24).a1y,k)*(f>166?1-ramp(f,166,175):1),z1:1,gloom:.4*k,lean:6*s*k,dx:5*wave(
f,1)*k,dy:-3*Math.abs(wave(f,2))*k-10*arc(sp),...mul(H2(71,26+6*s),k),...steps(f,.3*k,12,4*k),face:sp?Math.cos(sp*TAU)*.6:.3,eye:k>.4?"happy":"open",mouth:k>.8&&f%24<14?.5:0}},held:(d,f,P)=>{
const k=go(f,8,20)*(1-go(f,150,166));if(k<1)ITEMS.umbrella(d,lerp2(0,1,k),lerp2(55,26,k));else{const[x,y]=palm(P,0);ITEMS.umbrella(d,x,y+3)}},bg:(d,f)=>pool(d,37,34,bump(f,26,44,146,
166)),fx:(d,f,P)=>{if(f>22&&f<154){for(let i=0;i<12;i++){const t=(f*2+i*7)%14,x=20+i*17%36+P.dx;raw(d,x,48+P.dy*.5+t*.6,RAIN[i%2])}notes(d,f,74,16,3,1);for(const s of[-1,1])f%12<5&&
drop(d,37+s*(14+f%12*2),53-6*arc(f%12/6),"#8fd6ff")}}}),add("steal-rainbow",EGG,"Flies it properly",{len:144,once:1,keep:1,pose:f=>{const k=go(f,6,22)*(1-go(f,118,136)),s=Math.floor(
f/6)%2;return{...drift(f,k),dy:-12*k+(k>.9?s*2:0),lean:6*k,face:.5,a1y:(-5+3*s)*k,a2y:(-2-3*s)*k,eye:"half",show:k>.9&&f>40&&f<104?(l,q,G)=>{["r","o","y","g","b","p"].forEach((c,i)=>{
for(let x=-14;x<=14;x++){const[u,v]=q(x,-6+i*2+((x+f)%8<4?0:1));rect(l,u,v,1,2,TINTS[c])}});for(const x of[-6,5]){const[u,v]=q(x,-1);rect(l,u,v,3,4,INK),rect(l,u,v,1,1,WHITE)}}:void 0}},
bg:(d,f,P)=>{const n=Math.round(64*go(f,20,40)),o=Math.round(64*go(f,100,120));for(let x=o;x<n;x++)["#ff5d73","#ff9d4d","#ffd84d","#5de08a","#5bb8ff","#b496f5"].forEach((c,i)=>rect(
d,40+x,22+P.dy+6+i*3+Math.floor((x-f+600)/6)%2,1,3,c));if(n-o>20)for(let i=0;i<7;i++)star(d,(f*3+i*27)%108-20,[-24,-6,50,6,-16,44,24][i],(f+i*3)%12<6?2:1,WHITE)},fx:(d,f)=>{f>104&&
f<136&&says(d,4,-20,"TOO LOUD",Math.min(ramp(f,104,109),1-ramp(f,130,136)),-1)}});const BERRY=(d,x,y,a)=>inFrame(x,y-10,a,0,0,()=>{const s=part(d,l=>blob(l,[[0,10],[-7,4],[-9.6,-3],
[-6,-8],[0,-8.6],[6,-8],[9.6,-3],[7,4]]),["#a81b2c","#e8354a","#ff8a8c"]);only(d,s,l=>{for(const[u,v]of[[-5,-3],[0,-4],[5,-3],[-3,1],[3,1],[0,5]])box(l,u,v,1,2,"#ffe9a0")}),part(d,
l=>{for(const[u,v]of[[-7,-7],[-3.4,-4.4],[0,-6],[3.4,-4.4],[7,-7]])poly(l,[[u*.3-2,-10],[u*.3+2,-10],[u,v]]);rect(l,-1,-13,2,4)},["#2f8840","#55b955","#a5e58a"],{tidy:!1})});add("s\
trawberry",EGG,"A hard question about a berry",{len:216,once:1,keep:1,pose:f=>{const w=f>112&&f<166,up=bump(f,172,178,192,202);return{dx:9*bump(f,6,24,196,212),face:f<104?.7:0,lx:f<
104?-1:w?Math.round((f-112)/18)-1:0,ly:w?-1:0,eye:f<20?"calm":f<58?"open":f<72?"shut":f<104?"happy":f<166?"wide":f<172?"half":f<200?"happy":"calm",...mul(UP1,up),gloom:0,sq:.05*bump(
f,104,106,108,114)}},bg:(d,f,P,o={})=>{if(o.taken)return;const x=f<100?lerp2(-64,-7,go(f,2,24)):o.kept?-7:lerp2(-7,-64,go(f,190,212));climb(d,x,12,(l,a)=>BERRY(l,a,55,(a+7)/10))},fx:(d,f)=>{
const say=(a,b)=>Math.min(ramp(f,a,a+5),1-ramp(f,b-5,b));if(f>26&&f<62&&says(d,-22,-5,"HOW MANY R?",say(26,62),-1),f>70&&f<102&&says(d,14,-8,"2",say(70,102),1),f>102&&f<170){const k=Math.
min(go(f,102,110),1-go(f,164,170));note(d,10,-14,"STRAWBERRY",PAPER,k),k>=1&&whole(10,-5,()=>[[8,0],[30,1],[34,2]].forEach(([x,i])=>{f>114+i*16&&(word(d,13+x,-12,"R","#e0303e"),bump(
f,114+i*16,118+i*16,160,164)>.5&&word(d,13+x,-22,String(i+1),"#e0303e"))}))}f>176&&f<200&&says(d,14,-8,"2!",say(176,200),1)}});const IMP=(d,x,y,f,flip2)=>whole(x,y,()=>{const r=GOBLIN(
f);inked(d,Math.round(x)-9,Math.round(y)-r.length+1,flip2?r.map(q=>[...q].reverse().join("")):r,GOBS)});add("goblins",EGG,"A word he may not say",{len:208,once:1,keep:1,pose:f=>{const n=f>
176&&f<188;return{face:f>44&&f<84?-.4:f>84&&f<128?.6:0,lx:f>44&&f<84?1:f>84&&f<128?-1:0,ly:f>160&&f<182?-1:0,a1x:wave(f,12)*bump(f,10,16,36,42)*2,...mul(H1(8,30),bump(f,10,16,36,42)),
eye:f<10?"calm":f<44?"happy":f<130?"open":f<160?"happy":n?"wide":f<200?"half":"calm"}},bg:(d,f)=>{const l=bump(f,46,56,72,80),r=bump(f,88,98,114,122),t=bump(f,128,142,180,188);l>.02&&
IMP(d,lerp2(26,4,l),55,f,1),r>.02&&IMP(d,lerp2(48,70,r),55,f),t>.02&&IMP(d,37,lerp2(36,14,t),f)},fx:(d,f)=>{const say=(a,b)=>Math.min(ramp(f,a,a+5),1-ramp(f,b-5,b));f>12&&f<46&&says(
d,8,-10,"NO GOBLINS HERE",say(12,46),-1),f>144&&f<178&&says(d,55,-2,"NOT ONE",say(144,178),-1)}});const CHART=(d,x,y,f,a)=>inFrame(x,y,a,0,0,()=>{for(const m of[-1,1])line(d,8*m,-4,
12*m,0,INK,2);part(d,l=>rect(l,-20,-46,40,42),["#b9c0d8","#ffffff",WHITE],{tidy:!1});const g=i=>go(f,34+i*10,46+i*10);[["52",27+13*go(f,128,146),"#c79bff"],["69",14,"#ff9db5"],["30",
14,"#ff9db5"]].forEach(([t,h,c],i)=>{const v=Math.round(h*g(i)),u=-17+i*12;if(v&&(rect(d,u,-13-v,10,v,c),rect(d,u,-13-v,2,v,mix(c,WHITE,.5))),g(i)>.9){const[p,q]=at(u+1,-11);still(
()=>word(d,p,q,t))}}),rect(d,-18,-13,36,1,INK)});add("chart",EGG,"Bigger is a feeling",{len:208,once:1,keep:1,pose:f=>{const p=bump(f,76,84,116,124),w=f>128&&f<156;return{dx:13*bump(
f,2,20,186,204),face:f>88&&f<124?0:.7,lx:f>88&&f<124?0:-1,ly:w?-1:f>160&&f<186?1:0,...mul(H1(9,24),p),eye:f<34?"calm":f<76?"open":f<126?"happy":w?"wide":f<190?"half":"calm",dy:-2*bump(
f,160,162,163,168)}},bg:(d,f)=>{const k=go(f,0,20)*(1-go(f,186,206));rise(d,k,50,l=>CHART(l,-2,55,f,0))},fx:(d,f)=>{f>88&&f<124&&says(d,34,-8,"OUR BEST CHART",Math.min(ramp(f,88,93),
1-ramp(f,119,124)),1),f<128&&twinkle(d,f-86,[[66,10,0],[70,26,6]])}});const BRUSH=f=>ramp(f,22,96);add("starry",EGG,"That famous night",{len:216,once:1,keep:1,pose:f=>{const k=go(f,
2,18)*(1-go(f,186,204)),p=clamp((BRUSH(f)-.3)*3.2)*(1-ramp(f,184,200));return{...drift(f,k),dy:Math.round((-7+1.4*wave(f,1))*k),eye:f<20?"calm":f<60?"open":f<104?"half":f<176?"happ\
y":"calm",lx:f>20&&f<104?Math.sign(Math.round(BRUSH(f)*6-3)):0,ly:f>20&&f<104?1:0,face:.1,mark:p>.02?X=>X.repaint((x,y,n)=>{if((x-10)/54+.12*Math.sin(y*1.3)>p*1.2)return 0;const s=Math.
sin(Math.hypot(x-32,y-24)*.95-Math.atan2(y-24,x-32)*2-f/7);return s>.4?n?"#dbe8ff":"#a9c0ee":s>-.35?n?"#7fa6ea":"#5a80cc":n?"#4568c0":"#3558b0"}):void 0}},bg:(d,f)=>{const p=BRUSH(
f)*1.1,out=1-go(f,186,206),wet=x=>clamp((p-(x+19)/109)*7)*out;if(!(out<=.02)){for(const[x0,y0,w,h]of[[-15,30,34,1],[16,-20,38,-1],[50,26,34,1]])for(let r=0;r<3;r++)for(let i=0;i<w;i++){
const x=x0+i;wet(x)<.3||(i+r*5+(f>>2))%9>6||rect(d,x,y0+r*3+h*4*Math.sin(i/w*TAU),1,2,["#3558b0","#7fa6ea","#dbe8ff"][r])}for(const[x,y,r]of[[-10,-12,8],[7,8,5.5],[10,-21,5],[59,-19,
5],[65,4,5.5]]){const q=wet(x)*r;if(!(q<1))for(let v=-9;v<=9;v+=.8)for(let u=-9;u<=9;u+=.8){const g=Math.hypot(u,v);if(g>q)continue;const s=Math.sin(g*1.7-Math.atan2(v,u)*2-f/6);g<
q*.34?rect(d,x+u,y+v,1,1,"#fff6c4"):s>-.25&&rect(d,x+u,y+v,1,1,s>.5?"#ffd84d":"#7fa6ea")}}{const q=wet(82);q>.1&&grow(d,q,81,-16,l=>part(l,m=>{for(let v=-9;v<=9;v++)for(let u=-9;u<=
9;u++)Math.hypot(u,v)<8&&Math.hypot(u+4,v+1)>6.4&&rect(m,81+u,-16+v,1,1)},["#d98f1f","#ffc94d","#fff0a0"],{tidy:!1}))}{const q=wet(74);rise(d,q,56,l=>{part(l,m=>poly(m,[[74,58],[73,
44],[76,32],[76,20],[80,4],[82,18],[85,30],[84,40],[88,50],[87,58]]),["#14301f","#24513a","#3f7a52"],{tidy:!1});for(const[x,y,h]of[[78,26,12],[81,16,14],[80,44,10],[84,40,12]])curve(
l,[[x,y+h],[x-2,y+h*.6],[x+2,y+h*.3],[x,y]],1.4,1,"#3f7a52")})}{const q=wet(-12);rise(d,q,34,l=>{cottage(l,-17,57,9,12,["#2f4a80","#4568a8","#7fa6ea"],["#4a2f3a","#7a4a52","#a86a6a"],
()=>!0),cottage(l,-6,57,7,17,["#2f4a80","#4568a8","#7fa6ea"],["#2c3f6e","#4a6cb0","#7f9ad8"],()=>!0)})}}},fx:(d,f,P)=>{const p=BRUSH(f),x=f<22?lerp2(-46,-20,go(f,6,22)):f<186?lerp2(
-20,82,p):lerp2(82,118,go(f,186,206)),walk=f<96||f>186,y=57,a=5*Math.sin(f*.8);if(f>5&&f<207&&baby(d,x,y,f,{half:11,kind:1,dir:1,walk,happy:f>104,arms:f>106&&f<184&&f%16<8,gear:(l,x2,t)=>{
rect(l,x2-5,t+8,10,3,"#d9702a"),rect(l,x2-8,t-1,16,2,INK),part(l,m=>{rect(m,x2-8,t-1,16,2),rect(m,x2-4,t-4,8,3)},["#b98f35","#e8c458","#fff0a0"],{tidy:!1}),f>20&&f<98&&(line(l,x2-8,
t+6,x2-11,t-7+a,"#8a5a3b",1.4),rect(l,x2-12,t-10+a,3,3,["#ffe168","#7fa6ea","#dbe8ff"][Math.floor(f/10)%3]))}}),f>112&&f<150&&says(d,24,-14,"SOLD!",Math.min(ramp(f,112,117),1-ramp(
f,143,150))),f>112&&f<180){const k=Math.min(ramp(f,112,118),1-ramp(f,174,180)),[x2,y2]=B(P,50,41);grow(d,k,x2,y2,l=>{ell(l,x2,y2,4.6,4.6,INK),ell(l,x2,y2,3.6,3.6,"#e0393f")})}}}),EXTRA.
BERRY=BERRY;const PLUGS=["...###...","..#rrr#..",".#rRrrr#.","#########",".#Rrrrd#.","##RrYrd##","#rRrrrdr#","##RrYrd##",".#Rrrrd#.",".#Rrrrd#.","#########","#rrrrrrd#","#########"],
BIN=["..#####..",".#rrrrr#.","#rRrrrrd#","#########","#wwwwwww#","#########","#RrrrrrD#","#Rrrrrrd#","#Rrrrrrd#","#Rrrrrrd#","#########"],HYDRA={"#":"#3b1420",r:"#e0303e",R:"#ff7f8\
6",d:"#a81b2c",D:"#a81b2c",Y:"#ffc94d",w:"#f3f5fb"},TICK=["......#",".....##","#...##.","##.##..",".###...","..#...."];EXTRA.HYDRANTS=(d,x,y,{page="grid",on=[]}={})=>whole(x,y,()=>{
const L=x-28,T=y-71;rect(d,x-20,y-6,4,7,INK),rect(d,x+16,y-6,4,7,INK),rect(d,L,T,57,66,INK),rect(d,L+1,T+1,55,64,WHITE);const mid=(t,v,c)=>word(d,x-(wide(t)>>1),v,t,c);if(page==="g\
rid"){rect(d,L+1,T+1,55,11,"#3f7fe0"),mid("HYDRANTS?",T+4,WHITE);const X=L+3,Y=T+13;rect(d,X,Y,51,51,"#a8dcf6"),rect(d,X,Y+9,51,24,"#e3bd80");for(const[u,v]of[[4,13],[38,13]])rect(
d,X+u,Y+v,9,9,"#5b7fa8"),rect(d,X+u+4,Y+v,1,9,"#f6dcaa");rect(d,X,Y+8,51,2,"#b4553a"),rect(d,X,Y+33,51,14,"#b9bfd0"),rect(d,X,Y+47,51,4,"#8a90a8");for(let i=5;i<51;i+=12)rect(d,X+i,
Y+33,1,14,"#a0a6bb");art(d,X+21,Y+13,PLUGS,HYDRA),rect(d,X+23,Y+26,5,6,"#a81b2c"),rect(d,X+21,Y+32,9,1,"#3b1420"),art(d,X+4,Y+36,PLUGS,HYDRA),art(d,X+38,Y+19,PLUGS,HYDRA),art(d,X+39,
Y+37,BIN,HYDRA);for(const i of[1,2])rect(d,X+i*17-1,Y,1,51,WHITE),rect(d,X,Y+i*17-1,51,1,WHITE);for(const i of on){const u=X+i%3*17,v=Y+Math.floor(i/3)*17;rect(d,u,v,16,2,"#3f7fe0"),
rect(d,u,v+14,16,2,"#3f7fe0"),rect(d,u,v,2,16,"#3f7fe0"),rect(d,u+14,v,2,16,"#3f7fe0"),rect(d,u+1,v+1,7,6,"#3f7fe0"),art(d,u+2,v+2,["....#","#..#.",".##.."],{"#":WHITE})}}else if(page===
"wrong"){rect(d,L+1,T+1,55,11,"#e0303e"),mid("WRONG",T+4,WHITE),mid("IT WAS",T+24,"#3a3f55");for(const[i,c]of[[0,"#e0303e"]])rect(d,x-5,T+36,11,3,c),rect(d,x+3,T+36,3,19,c),rect(d,
x-3,T+44,8,3,c),rect(d,x-5,T+52,11,3,c)}else if(page==="robot"){rect(d,L+1,T+1,55,11,"#3f7fe0"),mid("ONE MORE",T+4,WHITE),mid("ARE YOU",T+19,"#3a3f55"),mid("A ROBOT?",T+28,"#3a3f55");
for(const[u,t]of[[-23,"YES"],[3,"NO"]])rect(d,x+u,T+43,21,13,"#8a90a8"),rect(d,x+u+1,T+44,19,11,WHITE),word(d,x+u+11-(wide(t)>>1),T+47,t,"#3a3f55")}else rect(d,L+1,T+1,55,11,"#2ea0\
5a"),mid("CLOSE",T+20,"#3a3f55"),mid("ENOUGH",T+29,"#3a3f55"),art(d,x-7,T+42,TICK.flatMap(r=>{const k=[...r].map(c=>c+c).join("");return[k,k]}),{"#":"#2ea05a"})});const seal=d=>{for(let y=1;y<
H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(d[i]||!d[i-1]||!d[i-W])continue;const right=d[i+1],below=d[i+W];right&&below?d[i]=INK:below&&d[i+2]&&d[i+1+W]&&d[i+1-W]?d[i]=d[i+1]=
INK:right&&d[i+W+1]&&d[i+W-1]&&d[i+2*W]&&(d[i]=d[i+W]=INK)}return d},LONG=["keyboard","tome","book","cable","plug","cord","bank","gone","umbrella"];for(const k in ITEMS){const fn=ITEMS[k];
ITEMS[k]=Object.assign((d,x,y,...a)=>planted(LONG.includes(k)?SC:1,x,y,(x2,y2)=>fn(d,x2,y2,...a)),fn)}for(const a of Object.values(A))a.speed&&(a.speed=Math.round(a.speed*.8*1e3)/1e3);
const kick=(f,n=8)=>(1-(f%n+n)%n/n)**2,sway=f=>Math.sin(TAU*f/32),tapping=f=>f%16>7&&f%16<12?arc((f%16-7)/5):0,TONES=["#ffd166","#a9e0ff","#ff9db0","#c3a6ff"],tones=(d,f,spots)=>{for(const[
at2,x,y,dir,two,c]of spots){const k=f-at2;k>=0&&k<31&&art(d,Math.round(x+dir*k*.32+1.8*Math.sin(k/4.5)),Math.round(y-k*.7),two?[".####",".#..#",".#..#","##.##","##.##"]:[".##",".#.",
".#.","##.","##."],{"#":TONES[c]+(k>28?"55":k>25?"aa":"")})}},LAMPS=["#4fd18b","#4fd18b","#8fe05a","#ffd84d","#ff9a3d","#ff5d73"],loudness=(f,i)=>{const low=kick(f,16),mid=kick(f+8,
16),all=kick(f),hat=kick(f+4),tune=.5+.5*Math.sin(TAU*(f/32+i*.19));return clamp([.2+.8*low,.25+.7*Math.max(low,all*.6),.2+.45*all+.35*tune,.15+.8*tune,.2+.75*mid,.15+.6*mid+.25*tune,
.12+.6*hat+.2*mid][i])},lit=(f,i,on)=>Math.max(1,Math.round(loudness(f,i)*6*on)),equalizer=(on,f)=>(l,q)=>{const[u,v]=q(0,0);whole(u,v,()=>{const x=Math.round(u)-10,y=Math.round(v)+
5;for(let i=0;i<7;i++){const n=lit(f,i,on),top=on<1?n:Math.max(...[0,1,2,3,4,5].map(k=>lit(f-k+64,i,1)-(k>3?1:0)));for(let j=0;j<6;j++)rect(l,x+i*3,y-j*2,2,1,j<n?LAMPS[j]:j===top-1?
"#e8f7ff":"#262f5c")}})},booms=f=>({fat:.05*kick(f,16)+.02*kick(f),by:1.2*kick(f),lean:2.4*sway(f),a1x:-2*kick(f,16),a2x:2*kick(f,16),a1y:1,a2y:1});add("tunes","Listening to music",
"Turns into an equalizer",{len:64,keep:1,pose:f=>({...booms(f),face:0,eye:"shut",show:equalizer(1,f)}),bg:(d,f)=>tones(d,f,[[0,20,22,-1,0,1],[16,50,22,1,1,0],[32,26,20,-1,1,2]]),intro:{
len:18,pose:f=>({face:lerp2(.3,0,go(f,0,6)),eye:f<3?"half":"shut",show:f>7?equalizer(go(f,9,17),0):f>4?(l,q)=>{const[u,v]=q(0,0),w=f<6?6:11;whole(u,v,()=>rect(l,Math.round(u)-w,Math.
round(v),w*2,1,"#9ff3ff"))}:void 0})}}),add("nod","Listening to music","Sways along",{len:64,pose:f=>({lean:5*sway(f),by:1.2*kick(f),a1x:sway(f),a2x:sway(f),f2y:-2*tapping(f),eye:f>
40?"happy":"shut"}),bg:(d,f)=>tones(d,f,[[0,24,22,-1,0,0],[32,48,22,1,1,1]])});const YOURS="While you type",line2=f=>lerp2(-1,1,ramp(f%48,4,40))*(1-go(f%48,42,47))-go(f%48,42,47),waits=(f,at2)=>(l,q,G)=>{
const e=Math.round(at2?2*at2.x*at2.k:1.4*line2(f)),e2=at2?Math.round(2*at2.y*at2.k):0,shut=f%96>88&&f%96<92;for(const s of[-6.5,6.5]){const[u,v]=q(s,-2.4+e2);shut?box(l,Math.round(
u)-2+e,Math.round(v)+1,4,1,G[0]):(box(l,Math.round(u)-2+e,Math.round(v)-1,4,4,G[0]),box(l,Math.round(u)-2+e,Math.round(v)+2,4,1,G[1]),box(l,Math.round(u)-2+e,Math.round(v),2,1,"#ff\
ffff"))}for(let i=0;i<3;i++){const k=((f-i*4)%24+24)%24,[u,v]=q(-5+i*5,5);box(l,Math.round(u),Math.round(v)-(k<6?1:0),2,2,k<8?"#ffffff":G[2])}};add("mind",YOURS,"Waits, three dots \
on his face",{len:96,pose:(f,o={})=>({by:5.5,sq:wave(f/2,1)>.2?.03:0,...H1(12,48),...H2(60,48),face:.15,show:waits(f,o.gaze)})}),add("well",YOURS,"A tick on his face",{len:36,once:1,
pose:f=>({face:0,sq:.07*bump(f,6,8,9,15),show:f>6&&f<26?(l,q,G)=>{const n=Math.round(8*ramp(f,7,12));scr(PIX.tick.map(r=>r.slice(0,n).padEnd(8,".")))(l,q,["#5de08a",G[1],G[2]])}:void 0,
eye:f>25?"happy":"calm"})});const WETKEYS=[1,55],rained=f=>i=>((f-i[0]-9)%96+96)%96<5?1:0,FALLS=[[0,0],[7,3],[14,1],[21,4],[34,2],[41,0],[48,3],[55,1],[62,4],[76,2],[83,0]],wetkeys=(d,u,v,f=-1)=>planted(
1,u,v,(x,y)=>{rect(d,x-11,y-2,23,3,INK),rect(d,x-10,y-3,21,5,INK),rect(d,x-10,y-2,21,2,"#aeb6d0"),rect(d,x-10,y,21,1,"#5b6078");for(let i=0;i<5;i++){const p=f>=0&&FALLS.some(q=>q[1]===
i&&rained(f)(q))?1:0,X=x-9+i*4,Y=y-4+p,[low,mid]=p?["#2f7fd6","#7cc7ff"]:["#8a90a8","#f3f5fb"];rect(d,X-1,Y,5,3,INK),rect(d,X,Y-1,3,4,INK),rect(d,X,Y,3,3,mid),rect(d,X,Y+2,3,1,low),
rect(d,X,Y,1,1,WHITE)}});ITEMS.wetkeys=(d,x,y)=>wetkeys(d,x,y),add("types",YOURS,"Rains on the keys",{len:96,keep:1,item:"wetkeys",at:WETKEYS,high:6,pose:f=>({...H1(1+1.5*wave(f,2),
30+wave(f,4)),z1:0,lean:-4,face:.7,ly:1,lx:-1,eye:f>88?"happy":"calm"}),fx:(d,f,P)=>{wetkeys(d,...WETKEYS,f);for(const[s,i]of FALLS){const k=((f-s)%96+96)%96,x=WETKEYS[0]+(i*4-8)/SC;
if(k<9){const y=lerp2(36,50,(k/9)**1.6);rect(d,x-.5,y,2,3,"#7cc7ff"),rect(d,x,y-1,1,1,"#7cc7ff"),rect(d,x,y+1,1,1,WHITE)}else if(k<13)for(const u of[-1,1])raw(d,x+u*(k-7)*.7,49-(k-
9)*.8+(k>11?1:0),"#a9e0ff")}}});const fpsOf=id=>A[id].fps||FPS,ANIMS=Object.keys(A),inLen=id=>(A[id]?.item?32:0)+(A[id]?.intro?.len||0),outLen=id=>(A[id]?.item&&A[id].back!=="gone"?
32:0)+(A[id]?.outro?.len||0),total=(id,cycles=1,inHand)=>inLen(id)+outLen(id)-(inHand&&A[id].item?32:0)+A[id].len*cycles,ASIDE=9,GAZE=(P,{k,x,y})=>{P.face=lerp2(P.face,clamp(-x*.9,
-.9,.9),k),P.lean+=2.4*x*k,P.lx=1.5*x*k,P.ly=1.5*y*k},inHandAt=(a,g,o)=>{const P={...REST,...a.pose(g,o)},l=layer();P.o=o,still(()=>a.flies?a.fx(l,g,P,o):a.held(l,g,P,o));let x0=W,
x1=0,y1=0;return l.forEach((c,i)=>{c&&(x0=Math.min(x0,i%W),x1=Math.max(x1,i%W),y1=Math.max(y1,i/W|0))}),{l,P,x:UX((x0+x1)/2-OX),y:UY(y1-OY),palm:palm(P,0)}},moved=(d,{l,dx,dy})=>{for(let y=Math.
max(0,dy);y<Math.min(H,H+dy);y++)for(let x=Math.max(0,dx);x<Math.min(W,W+dx);x++){const c=l[(y-dy)*W+x-dx];c&&(d[y*W+x]=c)}},fetch=(a,k,g,P,o)=>{const h=inHandAt(a,g,o),low=go(k,.7,
1),was={...P},q=h.P,[e]=hand0(q,0),it=pull({...a,at:[-2,40],out:[clamp(e,3,7),39]},Math.min(k,.74),P,1),[u,v]=palm(P,0);k>.56&&(P.lx=k<.8?-1:0);for(const n of["lean","sq","face"])k>
.7&&(P[n]=lerp2(P[n],was[n],low));P.a1x=lerp2(P.a1x,q.a1x,low),P.a1y=lerp2(P.a1y,q.a1y,low),P.a2x=q.a2x*low,P.a2y=q.a2y*low,P.z1=low>.6?q.z1:k>.66?1:0,low>.5?P.under=q.under:delete P.
under;const[px,py]=palm(P,0),x=px+lerp2(it.x-u,h.x-h.palm[0],low),y=py+lerp2(it.y-v,h.y-h.palm[1],low);return{x,y,size:k<.5?0:1,under:k<.66,beak:k>=.66,l:h.l,dx:Math.round((x-h.x)*
.8),dy:Math.round((y-h.y)*.8)}};function posed(id,f,o={}){const a=A[id],L=a.len,n=o.cycles||1,P={...REST};o.undo&&(f=total(id,n,o.inHand)-1-f);let part2=a,phase="loop",g=f,it=null,
k=1;P.o=o,a.item&&o.inHand&&(f+=32);const there=o.lying||o.inHand,S=a.item?32:0,I=a.intro?.len||0,E=a.outro?.len||0,end=S+I+L*n;f=Math.max(0,f),f<S?(phase="in",k=f/32):f<S+I?(part2=
a.intro,g=f-S):f<end?g=f-S-I:f<end+E?(part2=a.outro,g=f-end):S?(phase="out",k=Math.max(0,1-(f-end-E+1)/32)):g=f-S-I-E;const U=!I&&!E&&a.up,last=S+L*(n-1),from=o.cut===void 0?U?.[1]??
0:Math.min(U?.[1]??0,L),way=U&&(f<S+U[0]&&!there?"in":f>=last+from?"out":""),done=f-last-from;if(way&&(phase=way,g=way==="in"?Math.max(0,f-S):o.cut??Math.min(L-1,f-last),k=way==="i\
n"?f/(S+U[0]):Math.max(0,1-done/(L-from+S-1))),way){const q={...REST,...a.pose(g,o)},m=way==="in"?go(f,S*.5,S):1-go(done,L-from,L-from+S*.5);Object.assign(P,q);for(const key in REST)
P[key]=lerp2(REST[key],q[key],m);it=fetch(a,k,way==="in"?U[0]:o.cut??U[1],P,o)}else if(phase==="loop"){if(g=part2!==a?g:a.once?Math.min(g,L-1):(g%L+L)%L,Object.assign(P,part2.pose(
g,o)),part2===a.outro&&E&&g<5){const q={...REST,...a.pose((o.cut??L-1)%L,o)};for(const key in REST)P[key]=lerp2(q[key],P[key],ease((g+1)/6))}}else{const q={...REST,...phase==="in"?
(a.intro||a).pose(0,o):(a.outro||a).pose((a.outro||a).len-1,o)},m=go(k,.55,1);for(const key in REST)P[key]=lerp2(REST[key],q[key],m);P.sit=q.sit,it=pull(a,k,P,m)}P.eye||(P.eye=phase===
"loop"&&!a.once&&(g%48===30||g%48===31)?"shut":"calm"),P.track&&o.lx!==void 0&&(P.lx=o.lx,P.ly=o.ly),o.gaze&&GAZE(P,o.gaze);const before=phase==="loop"?{...REST,...part2.pose(a.once||
part2!==a?Math.max(0,g-2):(g-2+L)%L,o)}:P;if(P.vx=clamp((P.dx+(P.hx-before.hx)-before.dx)*.8,-4,4),P.vy=clamp((P.dy+P.hy-(before.dy+before.hy))*.6,-4,4),phase==="loop")for(let n2=-ASIDE;n2<=
ASIDE;n2++){const h=a.once?g+n2:(g+n2+L)%L,q=h>=0&&h<L&&a.pose(h,o);q&&(q.show||q.bare)&&(P.clear=Math.max(P.clear,ease(1-Math.max(0,Math.abs(n2)-1)/ASIDE)))}return P._={id,g,f,phase,
it,k,part:part2,age:f-S,left:total(id,n)-1-f},P}const FAR=6,away=(P,i)=>P.noarms||P[i?"gone2":"gone1"];function poseAt(id,f,o={}){const P=posed(id,f,o),T=total(id,o.cycles||1,o.inHand),
near=new Map([[0,P]]),at2=n=>(near.has(n)||near.set(n,f+n<0||f+n>=T?null:posed(id,f+n,o)),near.get(n));P.steady=[0,1].map(i=>{let x=0,y=0;for(let n=-3;n<3;n++){const p=at2(n),q=at2(
n+1);if(!p||!q||away(p,i)||away(q,i))continue;const[a,b]=hand1(p,i),[c,e]=hand1(q,i),r=Math.hypot(c-a,e-b);if(r<=FAR)continue;const m=r>14?3:2,k2=(1-FAR/r)*(ease(clamp((m-.5-n)/(2*
m)))-(n<0?1:0));x+=(c-a)*k2,y+=(e-b)*k2}return x||y?[x,y]:null});const{it,k,phase}=P._,by=P.steady[0];return by&&it&&phase!=="loop"&&k>=.3&&(k<.84||it.l)&&(it.x+=by[0],it.y+=by[1],
it.l&&(it.dx=Math.round(it.dx+by[0]*.8),it.dy=Math.round(it.dy+by[1]*.8))),P}const HANDED=["keys","keys-wait","call","teach","crew","thanks","carry","give","take"],sizeOf=(a,P,o)=>o.
coming!==void 0&&!a.item&&!o.item?o.coming:a.item||a.intro||o.steady||a.keep?1:Math.min(1,(P._.left+1)/6,(P._.age+1)/6),GRAIN=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],TOP2=6,soft=(now,was)=>{
for(let y=0;y<TOP2;y++)for(let x=0;x<W;x++){const i=y*W+x;now[i]!==was[i]&&now[i]&&(y+.5)/TOP2<(GRAIN[(y&3)*4+(x&3)]+1)/17&&(now[i]=was[i])}},peeping=(d,P,grip2)=>{const l=layer(),
k=Math.round(P.sunk)*W,end=(56+OY)*W;for(let i=0;i+k<end;i++)d[i]&&(l[i+k]=d[i]);return grip2&&still(()=>grip2(l)),l};function render(P,o={}){LOOK=o;const d=layer(),{g,phase,it,f}=P.
_,a=A[P._.id],q=P._.part,own2=!!it?.l,now=phase==="loop"||own2&&f>=32&&g<a.len-1,size=sizeOf(a,P,o),props=fn=>{const was=d.slice();if(size>=1)fn(d);else{const t=layer();fn(t),pieces(
d,t,size)}soft(d,was)};M=[1,0,0,1,0,0],now&&q.bg&&props(l=>q.bg(l,g,P,o));const thing=l=>still(()=>{if(it?.l)return it.size!==0&&moved(l,it);it&&it.size!==0&&ITEMS[phase==="out"&&a.
back||a.item](l,it.x,it.y)}),him=(l,w)=>figure(l,P,{...o,f,held:own2?it.beak?thing:null:now&&q.held?l2=>still(()=>{if(size>=1||o.coming!==void 0&&a.item)return q.held(l2,g,P,o);const t=layer();
q.held(t,g,P,o),pieces(l2,t,size)}):it?.beak?thing:null,onHead:now&&q.onHead?(l2,X)=>q.onHead(l2,X,g,P,o):null,behind:it?.under?thing:now&&q.mid?l2=>q.mid(l2,g,P,o):null}),body2=layer();
P.zoom<1?grow(body2,P.zoom,37+P.dx,43+P.dy,him):him(body2),seal(body2).forEach((c,i)=>{c&&(d[i]=c)}),it&&!it.under&&!it.beak&&it.size!==0&&grow(d,it.size??1,it.x,it.y,thing),now&&q.
fx&&!(own2&&a.flies)&&props(l=>q.fx(l,g,P,o)),o.shadow!==!1&&!P.noshadow&&shadow(d,37+P.dx+(P.sx||0),Math.max(5,18+Math.min(0,P.dy)*.3),1+P.dy/40);const all=now&&q.post&&!o.nopost?
q.post(d,g,P,o):d;return P.sunk>.4?peeping(all,P,q.edge&&now?l=>q.edge(l,g,P,o):null):all}const around=(P,o)=>{const{id,g,phase,it,part:q}=P._,a=A[id],under2=layer(),over2=layer();
if(phase==="loop"?(q.bg?.(under2,g,P,o),q.mid?.(under2,g,P,o),q.fx?.(over2,g,P,o),q.held?.(over2,g,P,o)):it?.l?it.size!==0&&moved(over2,it):it&&it.size!==0&&ITEMS[phase==="out"&&a.
back||a.item](over2,it.x,it.y),phase==="loop"&&q.post){const p={...P},was=render(p,{...o,nopost:1});q.post(was.slice(),g,p,o).forEach((c,i)=>{c&&c!==was[i]&&(over2[i]=c)})}const none=layer();
return soft(under2,none),soft(over2,none),[under2,over2]},draw=(id,f,o)=>render(poseAt(id,f,o),o),paint=(canvas,d)=>{const x=canvas.getContext("2d"),img=x.createImageData(W,H);for(let i=0;i<
d.length;i++)if(d[i]){const c=d[i],j=i*4;img.data[j]=parseInt(c.slice(1,3),16),img.data[j+1]=parseInt(c.slice(3,5),16),img.data[j+2]=parseInt(c.slice(5,7),16),img.data[j+3]=c.length>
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
this.canvas,d),this.onframe?.(n,f)}destroy(){cancelAnimationFrame(this.raf)}}const kit2={as,turned:inFrame,SIZE:.8,REST,INK,WHITE,PAPER,layer,part,inked,ell,rect,line,blob,poly,still,
lerp:lerp2,ease,clamp,wave,ITEMS,whole,steady,cell,frame:(id,f,o={})=>{const was=o.from,k=was?.P?o.mix:1;MIRROR=o.flip??o.dir>0,ROOM=o.room;try{const P=poseAt(id,f,o);if(k<1){const e=ease(
k);for(const key in REST){let v=was.P[key];key==="rot"&&(v-=Math.round((v-P[key])/TAU)*TAU),P[key]=lerp2(v,P[key],e)}}if(k<1){was.P.shades&&!P.shades&&(P.shades=was.P.shades*(1-k)),
was.P.birdshades&&k<.6&&(P.birdshades=1);const w=was.P.wig;w&&!P.wig&&(P.wig=(d2,X,front)=>{const[u,v]=at(X(26),20);grow(d2,1-k,u,v,l=>w(l,X,front))})}const last=was?.P?._.id,d=render(
P,k<1&&last!==id&&!(HANDED.includes(last)&&HANDED.includes(id))?{...o,coming:k}:o);return k<1&&was.P._.left>5&&was.P._.id!==id&&(was.rest??=around(was.P,was.o),pieces(d,was.rest[0],
1-k,!0),pieces(d,was.rest[1],1-k)),d.P=P,d.o=o,d}finally{MIRROR=!1,ROOM=null}},crop:fn=>{const l=layer();fn(l);let x0=W,y0=H,x1=0,y1=0;l.forEach((c,i)=>{if(!c)return;const x=i%W,y=i/
W|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});const px=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)px.push(l[y*W+x]);return{w:x1-x0+1,h:y1-y0+1,
px}},picture:(w,h,fn)=>{const l=layer(),o=[SX,SY];SX=SY=0,fn(l),[SX,SY]=o;const px=[],a=OX-(w>>1),b=OY-h+2;for(let y=0;y<h;y++)for(let x=0;x<w;x++)px.push(x+a>=0?l[(y+b)*W+x+a]:null);
return{w,h,px}},task:(d,i,x,y,f)=>{const n=i%3;if(n===0)part(d,l=>rect(l,x-4,y,7,1),GREY,{tidy:!1}),part(d,l=>line(l,x-4,y-1,x-6,y-6,1,2),GREY,{tidy:!1}),f%12<7&&put(d,x-4,y-4,"#8f\
d6ff");else if(n===1)part(d,l=>{rect(l,x-5,y-1,9,2)},["#8b62e0"],{tidy:!1}),rect(d,x-4,y-2,3,1,PAPER),rect(d,x,y-2,3,1,PAPER),f%24<5&&line(d,x-1,y-2,x-1+f%24-2,y-5,WHITE);else{const u=x-
2+Math.round(2*Math.sin(f/6));part(d,l=>{rect(l,u-2,y-4,4,4),line(l,u+2,y,u+4,y+1)},["#a9e0ff"],{tidy:!1})}},infoOf:()=>Object.fromEntries(ANIMS.map(k=>[k,{name:A[k].name,group:A[k].
group,once:!!A[k].once}])),introOf:inLen,outroOf:outLen,...EXTRA},things=(id,f,o={})=>{const P=poseAt(id,f,o),{g,phase,it,part:q}=P._,a=A[id],alone=fn=>{const l=layer();return still(
()=>fn(l)),l};return phase!=="loop"?it&&it.size!==0?[alone(l=>ITEMS[phase==="out"&&a.back||a.item](l,it.x,it.y))]:[]:["bg","mid","held","fx"].filter(k=>q[k]).map(k=>alone(l=>q[k](l,
g,P,o)))},seams=id=>{const a=A[id],S=a.item?32:0,I=S+(a.intro?.len||0),E=I+a.len;return[S,I,E,E+(a.outro?.len||0)]};kit2.handsAt=(id,f)=>{const P=poseAt(id,f);return[0,1].map(i=>away(
P,i)?void 0:hand0(P,i))};const api={id:ID,name:NAME,OUTFITS,SLOTS,COLOURS,CREW:[],fpsOf,A,ANIMS,ITEMS,W,H,OX,OY,FPS,FLOOR,PULL:32,total,draw,things,seams,layer,paint,Mascot,kit:kit2,
tailor};typeof module<"u"?module.exports=api:(root.PIXEL_MASCOTS??={})[ID]=api})(typeof globalThis<"u"?globalThis:this);const rnd=n=>Math.random()*n,smooth=t=>t*t*(3-2*t),DROPS=["#\
8fd6ff","#5b9bec","#ffffff"],other=(s,id)=>{const q=s.world.together.others(s.pet,!0).find(x=>x.pack.id===id);return q&&s.invite(!0,q)[0]},fold=(v,l)=>l-Math.abs((v%(2*l)+2*l)%(2*l)-
l),clear=(s,a,b)=>{const l=s.invite(),[c,d]=[s.ground.x0,s.ground.x1];for(const g of l){const q=g.pet,h=q.half+6*s.u;if(q.key!==s.pet.key||q.x+h<a||q.x-h>b)continue;const left=a-h>
c+h,right=b+h<d-h,x=left&&(!right||q.x<(a+b)/2)?a-h:right?b+h:q.x;g.do(async z=>{await z.walk(x,"run"),z.dir=x<(a+b)/2?1:-1,z.loop(z.idle())})}return l},SCENES={snake:async s=>{const p=s.
pet,u=s.u,on=s.ground,G=8*u,y=on.y,half=Math.ceil((p.half+6*u)/G),top=Math.min(9,Math.floor(y/G)-1);await s.walk(s.inside(p.x,Math.min((on.x1-on.x0)/2,14*G)));const wide=Math.min(16,
Math.floor(Math.min(on.x1-p.x,p.x-on.x0)/G)-1),x0=p.x,d=p.dir,all=clear(s,x0-(half+6)*G,x0+(half+6)*G);s.set("snake"),await s.wait(3600),s.set("scared"),s.say("It got out.",2200);for(const g of all)
g.do(x=>x.act("scared"));const way=[[0,3],[half+1,3],[half+1,0],[wide,0],[wide,4],[half+2,4],[half+2,top],[-half-2,top],[-half-2,5],[-wide,5],[-wide,0],[-half+1,0]],path=[way[0]];for(const[
a,b]of way.slice(1))for(;;){const[m,n]=path[path.length-1];if(m===a&&n===b)break;path.push([m+Math.sign(a-m),n+Math.sign(b-n)])}const box=([a,b],css,k=1)=>{const e=s.box(0,0,G*k,G*
k,css);return e.go=([m,n])=>e.at(x0+d*m*G-G/2,y-(n+1)*G),e.go([a,b]),e},food=[path.length*.22,path.length*.45,path.length*.7].map(i=>Math.floor(i)).map(i=>[i,box(path[i],`backgroun\
d:#e0393f;border-radius:${3*u}px;box-shadow:inset 0 0 0 ${u}px #241822`)]),body=[];let long=4;const grow=i=>{for(;body.length<Math.min(long,i+1);)body.push(box(path[0],`background:${body.
length?"#7fc242":"#4f9a2a"};box-shadow:inset 0 0 0 ${u}px #241822`))};for(let i=0;i<path.length;i++){const hit=food.find(q=>q[0]===i);hit&&(hit[1].away(0),long+=4,s.burst(x0+d*path[i][0]*
G,y-(path[i][1]+.5)*G,["#e0393f","#ffffff"],8,30,2*u),s.world.sounds.effect("coin",{x:x0})),grow(i),body.forEach((e,k)=>e.go(path[Math.max(0,i-k)])),i===Math.floor(path.length*.5)&&
(p.dir=-d),await s.wait(66)}s.shake(5),s.burst(x0-d*half*G,y-6*u,DROPS,16,50,2*u);const ouch=s.play("zap");for(let i=0;i<6;i++){for(const e of body)e.el.style.opacity=i%2;await s.wait(
210)}for(const e of body)e.away(0);s.bit(x0,y-p.high-14*u,{text:"GAME OVER",color:"#7fc242",size:11*u,ms:1900,to:[[0,-8*u],[0,-12*u,0]]}),await ouch,p.dir=d,s.say("It bit me. New h\
igh score, though.",3200),await s.play("proud")},hamster:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,d=-s.side(110*u),low=y-6*u;p.dir=-d,s.set("hamster"),await s.wait(4200);const mid=[
p.x,y-p.high*.5];s.burst(...mid,["#e8c88a","#ffffff"],10,34,2*u);const far=-d>0?on.x1-14*u:on.x0+14*u,a=p.x-d*34*u,run=(x,z,ms2)=>s.actor("hammy",ms2,t=>({x:lerp(x,z,t),y:low-Math.
abs(Math.sin(t*ms2/90))*u,flip:z>x}),{onclick:q=>(s.burst(q.x,q.y-8*u,["#ffd84d","#ffffff"],7,26,2*u),s.world.sounds.effect("squeak",{x:q.x}),!1)});s.set("sleep"),await s.actor("ha\
mmy",420,t=>({x:lerp(mid[0],a,t),y:lerp(mid[1],low,t)-16*u*4*t*(1-t),flip:a>mid[0]}));const ms=z=>Math.max(600,Math.abs(z)/(150*u)*1e3);await run(a,far,ms(far-a)),await s.wait(500);
const other2=-d>0?on.x0+14*u:on.x1-14*u;await run(far,other2,ms(far-other2)),await run(other2,a,ms(other2-a)),s.says({x:a,y:low-12*u},"!",800),await s.actor("hammy",900,()=>({x:a,y:low,
flip:d>0}),{}),await s.actor("hammy",420,t=>({x:lerp(a,mid[0],t),y:lerp(low,mid[1],t)-16*u*4*t*(1-t),flip:d>0,size:1-.5*t})),await s.play("wake"),s.say("I feel fast today.",2600);const back=p.
x;for(const x of[Math.abs(far-back)>Math.abs(other2-back)?far:other2,back])await s._(p.stride(s.inside(x,p.half+4),{...p.pack.moves.flee,rate:2}));s.say("Do not ask who does the wo\
rk.",3200),await s.play("proud")},bsod:async s=>{const p=s.pet,u=s.u,on=s.ground,y=on.y,side=s.side(118*u);(side>0?on.x1-p.x:p.x-on.x0)<112*u&&await s.walk(s.inside(side>0?on.x1-118*
u:on.x0+118*u,p.half)),p.dir=-1;const near=p.x+side*(p.half+16*u),far=near+side*48*u,all=clear(s,Math.min(p.x-p.half,far-14*u),Math.max(p.x+p.half,far+14*u)),W=62*u,H=12*u,runs=s.play(
"bsod");await s.wait(1e3),s.shake(4);for(const g of all)g.do(q=>q.loop(q.pick("scared")));const l=[near,far].map((x,i)=>s.little({x:s.inside(x,10*u),look:i+1}));await s.all(l.map(async(q,i)=>{
await s.wait(i*220),await s._(q.rise()),q.dir=i?-side:side,q.set("happy")}));const mid=(near+far)/2,low=y-17*u-H,e=s.box(mid-W/2,low,W,H,`box-sizing:border-box;border:${2*u}px soli\
d #17131f;border-radius:${2*u}px;font:700 ${7*u}px/${8*u}px ui-monospace,Menlo,Consolas,monospace;text-align:center;color:#17131f;transform:scaleX(0);transition:transform .3s;point\
er-events:auto;cursor:pointer`);let n=0,over=!1;const show=()=>{e.el.textContent=n+" %",e.el.style.background=`linear-gradient(90deg,#5bb8ff ${n}%,#fbf5ea ${n}%)`};for(show(),await s.
wait(30),e.el.style.transform="scaleX(1)",e.el.onclick=()=>{over=!0},await s.wait(350);n<99&&!over;)n=Math.min(99,n+7+Math.floor(rnd(6))),show(),e.at(mid-W/2,low+n%2*u),await s.wait(
330);e.at(mid-W/2,low);for(let i=0;i<34&&!over;i++){if(i===6)for(const q of l)q.set("resting");i===12&&s.says({x:mid,y:low},"…",1300),await s.wait(90)}s.set("stare"),s.world.sounds.
effect("knock",{x:mid});const a=low;await s.carry(330,t=>{e.at(mid-W/2,lerp(a,y-H,t*t))}),s.shake(2),l[0].dir=-side,await s._(l[0].walk(p.x+side*(p.half+9*u))),await s._(l[0].over(
300,t=>{l[0].lift=9*u*4*t*(1-t)})),l[0].lift=0,s.world.sounds.effect("click",{x:p.x}),s.burst(p.x+side*p.half,y-12*u,["#fff0a0","#ffffff"],8,30,2*u),await runs,s.set("sleep"),await s.
wait(1100),e.away(300);for(const g of all)g.do(q=>q.loop(q.idle()));await s.play("wake"),s.say("Turned me off and on again. A classic.",3e3),l[0].set("happy"),l[1].set("happy"),await s.
play("proud")},zeus:async s=>{const p=s.pet,u=s.u,on=s.ground,side=s.side(125*u);(side>0?on.x1-p.x:p.x-on.x0)<118*u&&await s.walk(s.inside(side>0?on.x1-125*u:on.x0+125*u,p.half)),p.
dir=side;const at=i=>s.inside(p.x+side*(50+i*24)*u,10*u),l=[0,1,2].map(i=>s.little({x:at(i),look:i+1}));clear(s,Math.min(p.x,at(3)),Math.max(p.x,at(3)));const show=s.play("zeus");for(const q of l)
s._(q.rise()).then(()=>{q.dir=-side}),await s.wait(500);await s.wait(3900),l[0].set("happy"),s.burst(l[0].x,on.y-8*u,["#2a2230","#ffd84d","#ffffff"],16,50,2*u),s.shake(4),l[0].canvas.
style.filter="brightness(.25)",await s.wait(500),l[0].duck(),await s.wait(900),await s.all([l[1].walk(at(0)),l[2].walk(at(1))]);for(const q of l)q.dir=-side;await s.wait(500),s.says(
{x:l[1].x,y:on.y-20*u},"!",800),l[1].duck(),await s.wait(500),await s._(l[2].walk(at(0))),l[2].dir=-side,await show,p.dir=side,s.set("stare"),s.say("And what do you want?",1900),await s.
wait(1900),l[2].set("happy");const a=[l[2].x,on.y-10*u],b=[p.x+side*p.half*.6,p.y-p.high*.5];let on2=!0;const m=[.33,.66].map(k=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]),pts=[a,[m[0][0],
m[0][1]-9*u],[m[1][0],m[1][1]+8*u],b];for(let i=0;i<3;i++)s.line("#ffd84d",2.5*u,()=>on2?[...pts[i],...pts[i+1]]:null);s.shake(5),s.burst(...b,["#ffd84d","#ffffff"],18,60,2*u);const hit=s.
play("zap");await s.wait(260),on2=!1,await hit,s.say("Promoted.",2400),l[2].set("happy"),await s.play("bow")},popups:async s=>{const p=s.pet,u=s.u,on=s.ground,n=7,all=[],places=[3,
0,5,1,6,2,4];let hits=0;p.dir=p.x<s.w/2?1:-1,await s.play("error"),s.say("I only clicked on one thing.",3e3),s.set("scared");for(let i=0;i<n;i++){const x=34*u+(places[i]+.3+rnd(.4))/
n*Math.max(1,s.w-68*u),y=Math.max(24*u,on.y-(62+i%3*38+rnd(14))*u);all.push(s.actor("popup"+i%4,6500,t=>({x,y,size:Math.min(1,.3+t*12),fade:Math.min(1,(1-t)*10)}),{onclick:at=>(hits++,
s.burst(at.x,at.y,["#ffffff","#5bb8ff","#ffd84d"],8,34,4),!0)})),await s.wait(380)}if(await s.all(all),hits<n){s.say(hits?`${hits} of ${n}. I have a new toolbar now.`:"I have won e\
leven telephones.",3500),await s.play("sulk");return}s.found(),s.say("All closed. You are my firewall.",4e3),await s.play("proud")},corner:async s=>{const p=s.pet,u=s.u,on=s.ground,
C=p.pack.colours.map(c=>c.id),T=7600;await s.play("takeoff"),s.shade(.5);const L=s.w-2*p.half,H=Math.max(1,on.y-p.high-4),x0=p.x-p.half,y0=0;let turns=-1;const look=n=>{n!==turns&&
(turns=n,s.set("fly",n?{colour:C[n%C.length]}:void 0))};s.show(p.x,p.y),look(0);const left=x0>L/2,X=t=>fold(left?lerp(x0,2*L,t):lerp(x0,-L*2,t),L),Y=t=>fold(lerp(y0,3*H,t),H);let last=X(
0);await s.carry(T,t=>{const x=X(t);p.dir=x<last?-1:x>last?1:p.dir,last=x,p.x=p.half+x,p.y=on.y-Y(t),look(Math.floor(lerp(0,2.99,t))+(t>.5?1:0))}),s.shake(5),s.burst(p.x,p.y-p.high/
2,["#ff5d73","#ffd84d","#5de08a","#5bb8ff"],40,140,3*u),s.say("The corner!",2600),await s.wait(700),s.shade(0);const y=p.y,a=p.x,b=s.inside(a,p.half+6);await s.carry(1500,t=>{p.y=lerp(
y,on.y,smooth(t)),p.x=lerp(a,b,smooth(t))}),s.land(on,b),await s.play("touchdown"),await s.play("proud")},rival:async s=>{const p=s.pet,u=s.u,here=other(s,"brick"),g=here||await s.
visit("brick");if(!g){s.set("stare"),await s.wait(900),s.say("He is offline. Typical.",3500),await s.play("sulk");return}const q=g.pet;here&&await s.gather([g],20),p.dir=q.x<p.x?-1:
1;const both=(a,b)=>s.all([s.play(a),g.do(x=>x.play(b))]);s.set("stare"),g.do(x=>x.loop("stare")),await s.wait(1100),s.say("Nice corners.",1700),await s.wait(1300),g.do(async x=>{x.
say("Nice weather.",null,1700)}),await s.wait(1700),await both("rainon","stare"),g.do(async x=>{x.say("That tickled.",null,1700)}),await both("zap","click"),await s.wait(300),s.burst(
(p.x+q.x)/2,p.y-30*u,["#d97757","#8196f3","#ffffff"],18,60,2*u),await both("dance","dance"),s.say("We never speak of this.",3e3)},wall:async s=>{s.pet.dir=s.pet.x<s.w/2?-1:1,s.burst(
s.pet.x,s.pet.y-26*s.u,DROPS,18,60,2*s.u),await s.play("dizzy"),s.say("My screen is fine. Nobody asked, but it is fine.",3500),await s.play("drizzle")},space:async s=>{s.say("Up th\
ere I am just fog.",4e3),await s.play("signal"),await s.play("fluff")}},own=PIXEL_MASCOTS.nimbo,{kit,COLOURS:SKINS,W:PIC_W,H:PIC_H,OX:LEFT,OY:TOP,FLOOR:GROUND,FPS:RATE,A:ANIM}=own,
{lerp}=kit,SNOWY=["beanie","santa","scarf"],LOOKS=own.SLOTS,SOLO=Object.fromEntries([["#3f7fe0","#ffd84d"],["#d62f5f","#5de08a"],["#2ea06a","#ff9dbd"],["#8a5fc0","#5bb8ff"]].map(([
c,k],i)=>["popup"+i,()=>{const l=kit.layer(),x=PIC_W/2-LEFT-23,y=PIC_H/2-TOP-15;return kit.whole(x+23,y+15,()=>{kit.rect(l,x-1,y-1,48,32,kit.INK),kit.rect(l,x,y,46,30,"#eef1f8"),kit.
rect(l,x,y,46,7,c),kit.rect(l,x+38,y+1,6,5,"#ff5d73");for(const[a,b]of[[0,0],[1,1],[2,2],[2,0],[0,2]])kit.rect(l,x+40+a-0,y+2+b,1,1,kit.WHITE);kit.part(l,q=>i%2?kit.ell(q,x+11,y+18,
6,6):kit.poly(q,[[x+4,y+25],[x+11,y+11],[x+18,y+25]]),[k,k,kit.WHITE],{tidy:!1});for(const[j,w]of[[12,20],[16,16]])kit.rect(l,x+22,y+j,w,2,"#a9b2c8");kit.rect(l,x+24,y+21,14,6,c)}),
l}]));SOLO.hammy=(f=0)=>{const l=kit.layer(),u=PIC_W/2-LEFT,v=PIC_H/2-TOP,h=f%6<3?1:0,fur=["#a4552a","#d9803f","#f4a968"];return kit.whole(u,v,()=>{for(const x of[-4,3])kit.rect(l,
u+x+(h?1:-1),v+4,3,2,"#ff9dbd");kit.part(l,q=>{kit.ell(q,u+1,v,7,5),kit.ell(q,u-5,v-2,4.6,4.4),kit.rect(q,u-5,v-8,3,3)},fur,{tidy:!1}),kit.ell(l,u-6,v+1,2.4,1.8,"#fff0dc"),kit.rect(
l,u-7,v-3,2,2,kit.INK),kit.rect(l,u-10,v-1,1,1,"#ff9dbd"),kit.rect(l,u+9,v-1,1,2,"#ff9dbd")}),l};const hats=LOOKS.head.filter(c=>!["luckypig","arrow","frog","chicks","flamingo","ow\
l","ghost","antlers"].includes(c));Object.assign(own,{about:"Our take on ChatGPT: a small cloud with a screen for a face",basedOn:{what:"ChatGPT, and on the companion in the Codex \
app",owner:"OpenAI"},feet:{x:37+LEFT,y:GROUND+1+TOP},body:{w:40,h:38,over:8,reach:24},turn:"flip",faces:-1,anims:kit.infoOf(),draw:(id,f,o)=>SOLO[id]?SOLO[id](f):kit.frame(id,f,o),
intro:kit.introOf,outro:kit.outroOf,hold:id=>ANIM[id]?.up,undo:!0,stands:id=>ANIM[id]?.at&&(37-ANIM[id].at[0])*kit.SIZE,fps:id=>ANIM[id]?.fps||RATE,gaze:{speed:7,patience:16,turns:!1},
peeks:.03,states:{idle:["idle","idle","sway","roof","stare","hover"],quiet:["quiet","roof"],bedtime:["off"],peek:["peek"],over:["over"],moment:["jump","drink","drizzle","spark","em\
oji","signal","lowbatt","fluff","bow","yawn","sneeze","ball"],thinking:["think","ponder","storm","pace"],writing:["work","rush","scribe"],tool:["search","cables","read"],subagents:[
"cables","signal","work"],calling:["thunder"],thanks:["bow"],compacting:["zip","load"],waiting:["wave","ping","thunder","ask","knock"],done:["party","dance","proud","tick"],failed:[
"tantrum","dizzy","faint","error","sulk"],asleep:["sleep","snore"],waking:["wake","stretch"],tap:["hearts","nuzzle","touch"],tickle:["ruffle","zap","rainon"],hungry:["hungry","tumm\
y","beg","fade"],full:["full"],kick:["zap"],growing:["grow"],hello:["wave"],coin:["coin"],meet:["wave","emoji","nuzzle","dance"],give:["give"],take:["take"],drag:["drag"],shaken:["\
shaken"],woozy:["woozy"],air:["fall"],land:["land"],music:["keys"],listen:["tunes"],nod:["nod"],mind:["mind"],types:["types"],well:["well"],ready:["keys-wait"],scared:["scared"],slip:[
"slip"],faint:["down"],revive:["getup"],shout:["thunder"],party:["dance"],leap:["diving"],hero:["heropose"],takeoff:["takeoff"],touchdown:["touchdown"],pour:["pour"],sing:["sing"]},
glide:[26,38],pace:{id:"walk",speed:ANIM.walk.speed},moves:Object.fromEntries([["walk",{rate:1.7}],["run",{rate:1.7}],["carry",{rate:1.7}],["sneak"],["roll",{level:2}],["fly",{rate:1.7,
level:3}],["flee",{hidden:!0}],["skate",{wear:SNOWY,ice:!0}]].map(([k,more])=>[k,{id:k,speed:ANIM[k].speed,...more}])),cuts:{play:"steal-wire",bites:[20,36,52],at:[52,32],word:"ZAP",
sparks:!0,tell:"spark"},heavy:0,pranks:{soak:5,shock:4,fountain:3,wake:3},foods:[{id:"cookie",name:"Cookie",eat:"eat"},{id:"battery",name:"Battery",eat:"eat-battery"},{id:"cable",name:"\
Charging cable",eat:"eat-cable"},{id:"drop",name:"Big drop of water",eat:"eat-drop"},{id:"donut",name:"Doughnut",eat:"eat-donut"},{id:"cone",name:"A very small cloud",eat:"eat-cone",
rarity:"common"},{id:"jar",name:"Bottled lightning",eat:"eat-jar",rarity:"uncommon"}],things:[{id:"ball",name:"Ball",use:"ball",quick:!0},{id:"pad",name:"Game pad",use:"game",quick:!0},
{id:"plug",name:"Power bank",use:"charge",quick:!0},{id:"pinwheel",name:"Pinwheel",use:"breeze",quick:!0},{id:"plant",name:"Thirsty plant",use:"garden",quick:!0},{id:"camera",name:"\
Camera",use:"photo",quick:!0},{id:"umbrella",name:"Umbrella",use:"shelter",quick:!0},{id:"paperplane",name:"Paper plane",use:"throw",quick:!0},{id:"chip",name:"Old chip",use:"recal\
l",quick:!0,says:!0},{id:"usb",name:"Lost USB stick",use:"spark",gives:"friend"},{id:"gift",name:"Present",use:"party",gives:"snack"},{id:"book",name:"Book",use:"story",quick:!0}],
charges:{play:"charge",cut:"cutoff",item:"bank",at:41,from:55,to:104},chains:{charge:["cutoff"]},props:{berry:{...kit.crop(l=>kit.BERRY(l,-7,55,0)),from:[-34.5,0],grip:[8,12]},hydrants:o=>kit.
crop(l=>kit.HYDRANTS(l,36,55,o))},thing:id=>kit.crop(l=>kit.ITEMS[id](l,...id==="cable"||id==="plug"?[2,55]:[30,50])),wear:[{id:"plain",name:"Just cloud"},{id:"propeller",name:"Pro\
peller cap",rarity:"common"},{id:"tophat",name:"Top hat",rarity:"common"},{id:"party",name:"Party hat",rarity:"common"},{id:"dish",name:"Satellite dish",rarity:"uncommon"},{id:"bul\
b",name:"Bright idea",rarity:"uncommon"},{id:"wizard",name:"Wizard hat",rarity:"rare"},{id:"crown",name:"Crown",rarity:"rare"},{id:"goblin",name:"Certainly not a goblin",rarity:"ra\
re"},{id:"bowtie",name:"Bow tie",rarity:"common"},{id:"headset",name:"Headset",rarity:"uncommon"},{id:"shades",name:"Sunglasses",rarity:"uncommon"},{id:"notes",name:"Sticky notes",
rarity:"uncommon"},{id:"bolts",name:"Lightning earrings",rarity:"rare"},{id:"beanie",name:"Woolly hat",rarity:"common",season:"winter"},{id:"scarf",name:"Scarf",rarity:"common",season:"\
winter"},{id:"santa",name:"Santa hat",rarity:"uncommon",season:"christmas",auto:!1},{id:"antlers",name:"Decorated antlers",rarity:"uncommon",season:"christmas"},{id:"luckypig",name:"\
Lucky pig",rarity:"uncommon",season:"newyear"},{id:"arrow",name:"Hit by an arrow",rarity:"uncommon",season:"valentine"},{id:"frog",name:"Weather frog",rarity:"common",season:"sprin\
g"},{id:"chicks",name:"Three chicks",rarity:"uncommon",season:"easter"},{id:"flamingo",name:"Flamingo on one leg",rarity:"uncommon",season:"summer"},{id:"owl",name:"Sleepy owl",rarity:"\
common",season:"autumn"},{id:"ghost",name:"A very small ghost",rarity:"uncommon",season:"halloween"},{id:"lantern",name:"Paper lantern",rarity:"epic",season:"newyear"},{id:"floss",
name:"Candy floss",rarity:"epic",season:"valentine"},{id:"rainbow",name:"End of the rainbow",rarity:"epic",season:"spring"},{id:"bush",name:"Bush with hidden eggs",rarity:"epic",season:"\
easter"},{id:"scoop",name:"Scoop of ice cream",rarity:"epic",season:"summer"},{id:"gale",name:"Autumn gale",rarity:"epic",season:"autumn"},{id:"brain",name:"All brain, no jar",rarity:"\
epic",season:"halloween"},{id:"beard",name:"Father Christmas",rarity:"legendary",season:"christmas"},{id:"afro",name:"King of disco",rarity:"epic"},{id:"boxed",name:"Still in the b\
ox",rarity:"epic"},{id:"thunder",name:"Hero of lightning",rarity:"legendary"},{id:"postie",name:"Star postie",rarity:"legendary",reward:"shared"}],colours:[{id:"sky",name:"Sky"},{id:"\
fair",name:"Fair weather",rarity:"common"},{id:"storm",name:"Storm",rarity:"common"},{id:"dusk",name:"Dusk",rarity:"uncommon"},{id:"mint",name:"Mint",rarity:"uncommon"},{id:"lilac",
name:"Lilac",rarity:"rare"},{id:"terminal",name:"Terminal",rarity:"epic"}].map(c=>({swatch:SKINS[c.id].skin[1],...c})),costume:"thunder",hands:{items:kit.ITEMS,rect:kit.rect,at:[0,
-1],hook:[0,2],up:!0,whole:kit.whole,cell:kit.cell},mouth:[5,14],swim:{id:"walk",deep:12,say:"I made this."},watches:{notice:["ping"],warn:["wave","$!"],ouch:["scared","Need help?"],
blame:["think","Really?"],gotcha:["tick","Case closed."],laugh:["fluff"]},crowd:{twister:"scared",zeus:"scared",thumbs:"scared",bsod:"laugh",sheep:"laugh",clocktower:"scared",hamster:"\
laugh",strawberry:"laugh",goblins:"scared",chart:"laugh"},shake:{bits:["#8fd6ff","#5b9bec","#ffffff"],after:"drizzle"},slots:LOOKS,slotNames:{neck:"Face and front"},dress:(outfit,colour)=>({
outfit,colour}),secrets:[{id:"clip",name:"It only wants to help",hint:"It looks like you are looking for a secret"},{id:"bsod",name:"The oldest colour of trouble",hint:"Have you tr\
ied turning him off and on again?",play:SCENES.bsod},{id:"dialup",name:"Get off the phone",hint:"A song from before the internet was quiet"},{id:"captcha",name:"A very personal que\
stion",hint:"He has to prove that he is not one"},{id:"hal",name:"The calmest voice on board",hint:"There is a door he would rather not open"},{id:"thumbs",name:"He will be back",hint:"\
It gets very hot at the end of the film"},{id:"kinto",name:"Somebody small needs a lift",hint:"Only the pure of heart can ride him"},{id:"zeus",name:"The management",hint:"He gets \
a promotion, and a beard",play:SCENES.zeus},{id:"kite",name:"A man, a kite and a key",hint:"A bad day to be outside, a good day for science"},{id:"clocktower",name:"Four minutes pa\
st ten",hint:"Somebody needs exactly one bolt of lightning"},{id:"twister",name:"There goes the farm",hint:"He turns round too fast"},{id:"weather",name:"And tomorrow, more of him",
hint:"It is right after the news"},{id:"poppins",name:"The wind is from the east",hint:"Somebody comes down with a bag and an umbrella"},{id:"sheep",name:"One of the flock",hint:"A\
re they real, or do they run on batteries?"},{id:"shapes",name:"What do you see in him?",hint:"Lie on the grass and look up"},{id:"hamster",name:"What he runs on",hint:"Look behind\
 the screen",play:SCENES.hamster},{id:"snake",name:"The smallest garden",hint:"Everybody played it on the bus",play:SCENES.snake},{id:"starry",name:"That famous night",hint:"The sk\
y over a small town, in thick paint"},{id:"corner",name:"Exactly in the corner",hint:"Everybody has waited for this in front of a television",play:SCENES.corner},{id:"rival",name:"\
The one with the corners",hint:"There is somebody he does not like to talk about",play:SCENES.rival},{id:"popups",name:"You have won nothing",hint:"Close them all, quickly",play:SCENES.
popups,byHand:!0},{id:"wall",name:"Not a scratch",hint:"Throw him at the side of the window, hard",on:"wall",play:SCENES.wall},{id:"space",name:"Higher than weather goes",hint:"Thr\
ow him straight up, out of sight",on:"space",play:SCENES.space},{id:"snowfall",name:"It comes out white",hint:"He needs something warm to wear",wear:SNOWY},{id:"angel",name:"An ang\
el with no shoulders",hint:"Dress him for a whole day in the snow",wear:SNOWY},{id:"strawberry",name:"A hard question about a berry",hint:"He can count. Letters are something else"},
{id:"goblins",name:"A word he may not say",hint:"He was asked never to talk about them"},{id:"chart",name:"Bigger is a feeling",hint:"He has prepared a slide"}],copies:{"bruno:rain":"\
steal-rain","rollo:runner":"steal-runner","gus:singin":"steal-singin","moby:rainbow":"steal-rainbow"},achievements:[{id:"drizzle-25",name:"Chance of rain",how:"See him drizzle 25 t\
imes",when:{count:"anim:drizzle",of:25}},{id:"cookies-10",name:"Accept all",how:"Give him 10 cookies",when:{count:"feed:cookie",of:10}},{id:"plant-5",name:"Green fingers",how:"Give\
 him the plant 5 times",when:{count:"item:plant",of:5}},{id:"pad-5",name:"High score",how:"Give him the game pad 5 times",when:{count:"item:pad",of:5}},{id:"hats",name:"Head in the\
 clouds",how:"Try on every hat",when:{each:hats.map(c=>"wear:"+c)}},{id:"thrown",name:"Cloud storage",how:"Throw him into the wall and into space",when:{secretsOf:["wall","space"]}},
{id:"retro",name:"Born in the nineties",how:"Find the paperclip, the blue screen, the phone line and the snake",when:{secretsOf:["clip","bsod","dialup","snake"]}},{id:"skies",name:"\
Every kind of weather",how:"Try on all of his colours",when:{each:Object.keys(SKINS).map(c=>"colour:"+c)}}],post:["Air mail for you."],sayings:["It says: out of memory.","Holiday p\
ictures. None of them is mine.",'A password. It is "password".',"Final version 2, really final.","It is empty, but it feels backed up.","One file: read me. I did."],little:{names:[
"sky","fair","dusk","mint","storm"],w:34,h:24,feet:{x:17,y:23},gap:22,scale:1,speed:20,fps:RATE,total:(i,state)=>state==="happy"?24:48,draw:(i,state,f,{dir,like}={})=>({...kit.as(like,
()=>kit.picture(34,24,l=>{const air=state==="jumping",glad=state==="happy"||state==="done";kit.baby(l,1,0,f,{kind:i%5,walk:state==="walking"||air,up:state==="happy"?Math.round(3*Math.
abs(Math.sin(f/3))):0,happy:glad,arms:glad&&f%12<7}),state==="working"&&kit.task(l,i,-10,0,f)})),flip:dir>0})}}),PIXEL_MASCOTS.nimbo.acts=[{id:"rain",name:"Make it rain",play:async s=>{
const p=s.pet,u=s.u,on=s.ground;await s.play("takeoff");const x0=p.x,y0=p.y,y1=Math.max(Math.min(p.crest,y0),y0-46*u);s.show(x0,y0),s.set("fly"),await s.carry(900,t=>{p.y=lerp(y0,y1,
smooth(t))}),await s.carry(3600,t=>{p.x=s.inside(x0+60*u*Math.sin(t*Math.PI*2),p.half),Math.random()<.6&&s.bit(p.x+(rnd(2)-1)*20*u,p.y-4*u,{color:DROPS[Math.floor(rnd(3))],size:2*u,
to:[[0,on.y-p.y,.7]],ms:460,easing:"ease-in"})});const x=p.x;await s.carry(900,t=>{p.y=lerp(y1,on.y,smooth(t))}),s.land(on,x),await s.play("touchdown")}},{id:"thunder",name:"One th\
underclap",play:async s=>{const b=s.play("thunder");await s.wait(900),s.quake(.5),await b}},{id:"fireworks",name:"Fireworks",play:"proud"},{id:"argue",name:"Argue with Brick",play:SCENES.
rival}];{const again=(l,what)=>Object.fromEntries(l.map(f=>[f,what])),beep=(k,at,d,f,o={})=>k.chip(at,d,f,{w:k.TRI,env:k.FADE,...o}),plip=(k,at,f,g=1)=>k.chip(at,.05,[[0,f],[1,f*1.9]],
{w:k.TRI,env:k.DOWN,g}),meal={39:"pop",50:"data",88:"happy"};PIXEL_MASCOTS.nimbo.sounds={hello:"happy",little:"wisp",tone:71,sing:(k,n,d)=>beep(k,0,Math.max(d,.7),k.note(n+(n<72?12:
0))),make:{wisp:k=>k.mix([beep(k,0,.07,1047),beep(k,.08,.12,[[0,1319],[1,1568]])],{loud:.5,echo:[.1,.2]}),happy:k=>k.mix([beep(k,0,.08,659),beep(k,.09,.08,784),beep(k,.18,.2,1047)],
{loud:.55,echo:[.12,.25]}),poof:k=>k.mix([k.chip(0,.3,[[0,5200],[.3,2600],[1,1100]],{w:"noise",env:[[0,1],[.3,.55],[1,0]]}),k.chip(0,.16,[[0,330],[1,150]],{w:k.TRI,env:k.FADE,g:.9})],
{loud:.6}),fill:k=>k.mix([k.chip(0,.4,[[0,1500],[1,4200]],{w:"noise",env:k.SWELL,g:.6}),k.chip(.02,.36,[[0,170],[1,330]],{w:k.TRI,env:k.SWELL,g:.35})],{loud:.34}),squeak:k=>k.mix([
k.chip(0,.07,[[0,420],[1,760]],{w:k.TRI,env:k.DOWN}),k.chip(.05,.16,[[0,2200],[.5,5200],[1,2600]],{w:"noise",env:k.SWELL,g:.35})],{loud:.45}),hm:k=>k.mix([beep(k,0,.09,523),beep(k,
.11,.13,587)],{loud:.6,echo:[.12,.2]}),sad:k=>k.mix([beep(k,0,.15,523),beep(k,.17,.15,440),beep(k,.34,.35,[[0,349],[1,311]])],{loud:.65,echo:[.16,.3]}),yelp:k=>k.mix(beep(k,0,.2,[[
0,587],[.4,1319],[1,784]]),{loud:.7}),yawn:k=>k.mix(beep(k,0,.9,[[0,294],[.4,523],[1,196]],{env:k.SWELL,vib:[6,.4]}),{loud:.6,echo:[.2,.25]}),ping:k=>k.mix([beep(k,0,.12,1319),beep(
k,.12,.35,1760)],{loud:.65,echo:[.18,.3]}),error:k=>k.mix([k.chip(0,.13,233,{duty:.25}),k.chip(.16,.26,156,{duty:.25,env:k.FADE})],{loud:.65}),data:k=>k.mix([0,1,2,3,4,5,6].map(i=>k.
chip(i*.06,.04,[880,1175,988,1397,1047,1568,1319][i],{duty:.25,g:.7})),{loud:.5}),rain:k=>k.mix([k.chip(0,1.3,[[0,6e3],[.5,8e3],[1,5e3]],{w:"noise",env:k.SWELL,g:.5}),...[0,1,2,3,4,
5,6,7].map(i=>plip(k,.1+i*.13,700+210*(i*3%5),.5))],{loud:.5}),thunder:k=>k.mix([k.chip(0,.08,12e3,{w:"noise",g:1.3}),k.chip(.04,1.1,[[0,2400],[.2,900],[1,260]],{w:"noise",env:k.FADE,
g:1.2}),k.chip(.04,.7,[[0,110],[1,38]],{w:k.TRI,g:1.3,env:k.FADE})],{loud:.95,echo:[.22,.3]}),zap:k=>k.mix(k.chip(0,.2,[[0,1800],[.3,400],[.5,1500],[1,200]],{duty:.125,vib:[40,3],env:k.
FADE}),{loud:.6}),modem:k=>k.mix([k.chip(0,.35,350,{duty:.5,g:.5}),k.chip(0,.35,440,{duty:.5,g:.5}),...[0,1,2,3,4].map(i=>k.chip(.42+i*.09,.07,[697,852,1209,770,1336][i],{duty:.5,g:.7})),
k.chip(1,.4,2100,{w:k.TRI}),k.chip(1.42,.3,[[0,1200],[.5,2400],[1,1200]],{w:k.TRI,vib:[22,4]}),k.chip(1.75,.8,3400,{w:"noise",g:.6,env:k.FADE})],{loud:.5})},cues:{well:{8:"ping"},tunes:{
0:"groove"},nod:{0:"groove"},run:{20:"data"},flee:{2:"yelp",14:"whoosh",26:"yelp",38:"whoosh"},story:{6:"page",25:"page",49:"page",60:"happy",73:"page"},recall:{20:"zap",34:"arcade",
60:"ping",84:"ping",108:"happy"},strawberry:{28:"pop",71:"happy",114:"ping",130:"ping",146:"ping",177:"happy"},goblins:{13:"hm",47:"boing",89:"boing",130:"boing",145:"hm",181:"yelp"},
chart:{35:"pop",45:"pop",55:"pop",89:"fanfare",130:"slide"},wave:{2:"hm"},ask:{4:"hm"},hearts:{4:"hm",16:"ping",36:"ping"},nuzzle:{6:"hm",26:"hm"},ruffle:{3:"happy",18:"happy",36:"\
happy"},touch:{2:"ping",15:"ping",24:"ping",40:"ping"},ping:{4:"ping"},thunder:{15:"thunder"},knock:{8:"knock",14:"knock",20:"knock"},call:{9:"pop",31:"pop",48:"wisp",60:"wisp"},thanks:{
6:"happy",20:"wisp",34:"wisp",48:"wisp"},party:{4:"hop",10:"happy",17:"thump",26:"hop",39:"thump",50:"happy"},dance:{1:"data"},proud:{3:"fanfare",30:"fire",50:"fire"},heropose:{3:"\
wind",26:"thunder",34:"fanfare"},keys:{0:"part"},tick:{12:"ping",28:"tick",42:"happy"},drizzle:{20:"rain",41:"rain",80:"hm"},rainon:{14:"rain",33:"rain",58:"happy"},sulk:{2:"rain"},
tantrum:{1:"thunder"},storm:{20:"thunder",40:"rain",62:"thunder",84:"rain"},spark:{16:"zap",34:"zap",50:"zap",66:"zap"},"steal-wire":{20:"zap",36:"zap",52:"zap",66:"happy"},zap:{12:"\
zap",30:"happy"},signal:{12:"data",34:"data",50:"error",66:"ping",92:"happy"},lowbatt:{26:"error",42:"sad",63:"zap",96:"zap",108:"happy"},emoji:{11:"data",29:"ping",47:"ping",65:"p\
ing",83:"ping",101:"happy"},error:{7:"error",23:"error",50:"data",66:"hm"},dizzy:{2:"sad"},faint:{4:"yelp",18:"thump",36:"wind"},search:{3:"data"},load:{3:"data"},yawn:{5:"yawn",38:"\
wind"},sneeze:{19:"pop",21:"wind",34:"thunder"},wake:{4:"yelp",17:"thump",34:"hm"},stretch:{10:"yawn",28:"creak",48:"wind"},tummy:{8:"tummy"},full:{6:"hm"},drink:{20:"gulp",38:"gul\
p",52:"gulp",68:"happy"},...Object.fromEntries(["eat","eat-battery","eat-drop","eat-donut","eat-jar","eat-cone"].map(a=>[a,meal])),drag:{1:"yelp"},shaken:{1:"yelp"},fall:{1:"yelp"},
land:{0:"poof",18:"fill"},scared:{1:"yelp",14:"tick",26:"tick"},down:{1:"yelp",16:"poof"},slip:{1:"yelp",22:"poof",38:"fill"},diving:{5:"whoosh",20:"thump"},takeoff:{6:"whoosh"},touchdown:{
14:"poof"},jump:{7:"hop",25:"poof"},grow:{6:"levelup",18:"wind",46:"happy"},coin:{18:"rain",30:"rain",40:"coin"},game:{24:"data",25:"arcade",96:"levelup"},charge:{25:"zap",40:"data",
56:"data",70:"data",82:"happy",100:"ping"},cutoff:{13:"zap",30:"error",36:"powerdown",62:"startup"},pour:{1:"rain"},"eat-cable":{25:"zap",40:"data",56:"data",70:"data",82:"happy",100:"\
ping"},photo:{10:"hm",24:"tick",31:"tick",39:"camera",58:"whoosh",74:"rustle",104:"happy"},garden:{16:"hm",34:"rain",35:"island",62:"rain",112:"twinkle"},shelter:{18:"whoosh",32:"r\
ain",33:"lofi",49:"rain",66:"rain",100:"hm"},dialup:{20:"modem",46:"data",80:"modem",122:"data",137:"yelp",145:"error",164:"hm"},bsod:{14:"error",60:"data",61:"bossa",76:"data",125:"\
hm",150:"happy"},zeus:{4:"creak",10:"choir",30:"wind",60:"thunder",86:"thunder",106:"happy"},kite:{20:"wind",22:"tiptoe",48:"wind",85:"thunder",102:"happy",132:"zap",152:"happy"},clocktower:{
20:"tick",44:"tick",45:"chase",68:"tick",96:"thunder",117:"happy",138:"zap",160:"happy"},captcha:{20:"data",53:"tick",66:"data",80:"tick",84:"tiptoe",107:"tick",124:"tick",135:"pin\
g",148:"happy",178:"happy"},snake:{16:"arcade",78:"arcade",130:"error",135:"yelp"},hal:{12:"space",40:"hm",60:"buzz",84:"hm",120:"error",130:"sad",156:"slide"},twister:{30:"whoosh",
32:"chase",60:"moo",74:"whoosh",78:"chase",100:"whoosh",122:"whoosh",144:"moo"},"steal-rain":{26:"rain",60:"rain",94:"rain",130:"thunder",144:"happy"},"steal-singin":{24:"rain",40:"\
ditty",96:"splash",112:"rain",134:"splash",150:"happy"},"steal-runner":{31:"hm",60:"arcade",94:"ping",113:"happy"},"steal-rainbow":{24:"data",50:"banana",104:"yelp"},woozy:{8:"sad"},
give:{11:"hm",33:"thump"},take:{7:"pop"},hungry:{22:"tummy",48:"twinkle",70:"sad"},getup:{5:"hm",24:"thump",32:"happy"},off:{3:"error",9:"slide"},skate:{2:"ice",26:"ice"},fluff:{18:"\
whoosh",39:"whoosh",46:"pop"},bow:{11:"rain",25:"twinkle",26:"musicbox",83:"happy"},zip:{10:"slurp",22:"slurp",34:"slurp",67:"rustle",76:"rustle",85:"rustle"},snore:{4:"musicbox",11:"\
snore",59:"snore",72:"hm"},cables:{9:"zap",33:"zap",58:"ping"},roll:{3:"boing",30:"boing"},fly:{2:"wind",24:"wind"},beg:{9:"error",41:"sad"},fade:{10:"sad",31:"slide",64:"wind",76:"\
wind",88:"ping",95:"happy"},ball:{19:"whoosh",32:"knock",48:"whoosh",64:"knock",88:"happy"},breeze:{14:"wind",44:"wind",60:"wind",76:"happy",92:"wind"},throw:{17:"rustle",33:"whoos\
h",58:"happy",72:"whoosh",94:"ping"},crew:{4:"hm",28:"wisp"},teach:{10:"rain",30:"wisp",54:"wisp",78:"wisp"},clip:{16:"boing",20:"bossa",26:"hm",50:"ping",98:"error",114:"zap",146:"\
boing"},thumbs:{6:"fire",33:"clang",40:"march",64:"fire",80:"drum",106:"march",110:"bubbles",146:"bubbles",161:"ping"},kinto:{10:"whistle",14:"hop",29:"boing",40:"romance",42:"whoo\
sh",99:"happy",137:"wind"},weather:{10:"news",11:"data",50:"rain",90:"thunder",109:"happy",112:"news"},poppins:{12:"wind",60:"romance",81:"whoosh",116:"happy"},sheep:{14:"musicbox",
62:"baa",107:"error",147:"hm",168:"yelp"},shapes:{12:"bossa",14:"pop",60:"pop",99:"pop",102:"bossa",142:"happy",174:"pop"},hamster:{23:"creak",24:"ragtime",60:"creak",82:"data",107:"\
creak",108:"ragtime",166:"error"},starry:{14:"musicbox",60:"wind",106:"twinkle",107:"musicbox",152:"hm"},snowfall:{13:"hm",38:"snowtune",39:"snow",90:"twinkle",111:"snowtune",147:"\
happy"},angel:{11:"whoosh",23:"wind",40:"twinkle",60:"twinkle",61:"choir",102:"bell",115:"happy",146:"ping"},eat:{39:"pop",50:"data",70:"pop",88:"happy"},"eat-battery":{39:"pop",50:"\
data",70:"zap",88:"happy"},"eat-drop":{39:"pop",50:"data",70:"gulp",88:"happy"},"eat-donut":{39:"pop",50:"data",70:"pop",88:"happy"},"eat-jar":{39:"pop",50:"data",70:"thunder",88:"\
happy"},"eat-cone":{39:"pop",50:"data",70:"slurp",88:"happy"}},ends:{tunes:{first:{5:"tick",9:"fill"},last:{8:"data",13:"tick"}},read:{first:{40:"page"}},zip:{first:{12:"rustle",18:"\
rustle",24:"rustle"}}},soft:{types:{9:"drip",16:"drip",23:"drip",30:"drip",43:"drip",50:"drip",57:"drip",64:"drip",71:"drip",85:"drip",92:"drip"},idle:{3:"hm"},sway:{28:"hm",70:"wi\
nd"},stare:{29:"hm",52:"data",74:"hm"},read:{20:"page",44:"page",62:"ping"},sneak:{12:"step",36:"step"},roof:{22:"hm"},peek:{15:"hm"},hover:{19:"wind",60:"wind"},think:{3:"data",31:"\
data"},ponder:{12:"tick",22:"tick",36:"tick",51:"tick",62:"tick"},work:{0:"keys",8:"keys",16:"keys",24:"keys",32:"keys",40:"keys",48:"keys",56:"keys",64:"keys",84:"zap"},rush:{4:"k\
eys",14:"keys",24:"keys",36:"keys",44:"keys"},scribe:{3:"scribble",13:"scribble",25:"scribble",36:"scribble",47:"scribble",58:"scribble",69:"scribble",80:"scribble",91:"scribble"},
sleep:{24:"snore",48:"hm",72:"snore"}}}}})(HOME);var stdin_default=PIXEL_MASCOTS.nimbo;export{stdin_default as default};
