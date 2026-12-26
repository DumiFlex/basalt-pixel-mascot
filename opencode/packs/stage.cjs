/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
var __defProp=Object.defineProperty;var __getOwnPropDesc=Object.getOwnPropertyDescriptor;var __getOwnPropNames=Object.getOwnPropertyNames;var __hasOwnProp=Object.prototype.hasOwnProperty;var __export=(target,all2)=>{for(var name2 in all2)__defProp(target,name2,{get:all2[name2],enumerable:!0})},__copyProps=(to,from,except,desc)=>{if(from&&typeof from=="object"||typeof from==
"function")for(let key of __getOwnPropNames(from))!__hasOwnProp.call(to,key)&&key!==except&&__defProp(to,key,{get:()=>from[key],enumerable:!(desc=__getOwnPropDesc(from,key))||desc.
enumerable});return to};var __toCommonJS=mod=>__copyProps(__defProp({},"__esModule",{value:!0}),mod);var play_exports={};__export(play_exports,{ask:()=>ask,createActor:()=>createActor,createPlay:()=>createPlay,createStage:()=>createStage,hits:()=>hits,ink:()=>ink,landscape:()=>landscape,
menuOf:()=>menuOf,packs:()=>packs,picture:()=>picture5,reuse:()=>reuse,sign:()=>sign,straight:()=>straight,turned:()=>turned});module.exports=__toCommonJS(play_exports);var timers=new Map,frames=new Map,ids=0,later=(fn2,ms=0,every2=0)=>(timers.set(++ids,{fn:fn2,at:performance.now()+(+ms||0),every:every2}),ids),setTimeout=(fn2,ms)=>later(fn2,ms),setInterval=(fn2,ms)=>later(
fn2,ms,Math.max(4,ms||0)),clearTimeout=id3=>{timers.delete(id3)},clearInterval=clearTimeout,requestAnimationFrame=fn2=>(frames.set(++ids,fn2),ids),cancelAnimationFrame=id3=>{frames.
delete(id3)};function run(t=performance.now()){for(let[id3,q]of[...timers].filter(([,q2])=>q2.at<=t).sort((a,b)=>a[1].at-b[1].at))timers.has(id3)&&(q.every?q.at=t+q.every:timers.delete(
id3),q.fn());let l=[...frames.values()];frames.clear();for(let fn2 of l)fn2(t);for(let a of[...moving])a.step(t)}var ears=new Map,addEventListener=(name2,fn2)=>{ears.has(name2)||ears.
set(name2,new Set),ears.get(name2).add(fn2)},removeEventListener=(name2,fn2)=>{ears.get(name2)?.delete(fn2)},emit=(name2,e={})=>{for(let fn2 of[...ears.get(name2)||[]])fn2({type:name2,
preventDefault(){},...e})},moving=new Set,Motion=class{constructor(e,keys2,o){let n=keys2.length-1;this.keys=keys2.map((k,i)=>({at:k.offset??i/n,m:k.transform&&matrix(k.transform,e),
o:k.opacity})),Object.assign(this,{e,ms:o.duration||1,delay:o.delay||0,fill:o.fill,easing:o.easing,t0:performance.now()}),moving.add(this)}step(t){let past=t-this.t0-this.delay;if(past<
0&&this.fill!=="both")return;let k=Math.max(0,Math.min(1,past/this.ms)),over5=k===1;this.easing==="ease-out"?k=1-(1-k)**2:this.easing==="ease-in"?k*=k:/ease/.test(this.easing)&&(k=
k*k*(3-2*k));let i=Math.max(0,this.keys.findLastIndex(q2=>q2.at<=k)),a=this.keys[i],b=this.keys[Math.min(i+1,this.keys.length-1)],q=b.at>a.at?(k-a.at)/(b.at-a.at):0,mix3=(x,y)=>x+(y-
x)*q;this.now={m:a.m&&a.m.map((v,j)=>mix3(v,(b.m||a.m)[j])),o:a.o===void 0?void 0:mix3(+a.o,+(b.o??a.o))},this.e.motion=this,over5&&(moving.delete(this),(!this.fill||this.fill==="n\
one"||this.fill==="backwards")&&this.cancel(),this.onfinish?.())}cancel(){moving.delete(this),this.e.motion===this&&(this.e.motion=null)}},times=(p,q)=>[p[0]*q[0]+p[2]*q[1],p[1]*q[0]+
p[3]*q[1],p[0]*q[2]+p[2]*q[3],p[1]*q[2]+p[3]*q[3],p[0]*q[4]+p[2]*q[5]+p[4],p[1]*q[4]+p[3]*q[5]+p[5]],ONE=[1,0,0,1,0,0],known=new Map;function matrix(text4,e){if(!text4)return ONE;let m=known.
get(text4);if(m&&!text4.includes("%"))return m;m=ONE;for(let[,name2,args]of text4.matchAll(/(\w+)\(([^)]*)\)/g)){let raw=args.split(","),size2=[e?.offsetWidth||0,e?.offsetHeight||0],
v=raw.map((x,i)=>x.includes("%")?parseFloat(x)/100*size2[name2==="translateY"?1:i]:parseFloat(x)),turn=raw[0].includes("deg")?v[0]*Math.PI/180:v[0];m=times(m,name2==="translate"?[1,
0,0,1,v[0],v[1]||0]:name2==="translateX"?[1,0,0,1,v[0],0]:name2==="translateY"?[1,0,0,1,0,v[0]]:name2==="rotate"?[Math.cos(turn),Math.sin(turn),-Math.sin(turn),Math.cos(turn),0,0]:
name2==="scale"?[v[0],0,0,v[1]??v[0],0,0]:name2==="scaleX"?[v[0],0,0,1,0,0]:name2==="scaleY"?[1,0,0,v[0],0,0]:name2==="skewX"?[1,0,Math.tan(turn),1,0,0]:ONE)}return known.size>4e3&&
known.clear(),known.set(text4,m),m}var inks=new Map,ink=c=>{let v=inks.get(c);if(v===void 0){let h=c.length<6?"#"+[...c.slice(1)].map(x=>x+x).join(""):c,at4=i=>parseInt(h.slice(i,i+
2)||"ff",16);inks.set(c,v=(at4(7)<<24|at4(5)<<16|at4(3)<<8|at4(1))>>>0)}return v},over=(a,b)=>{let k=(a>>>24)/255;if(k===1||!b)return a;if(!k)return b;let kb=(b>>>24)/255,o=k+kb*(1-
k),ch=s=>Math.round(((a>>>s&255)*k+(b>>>s&255)*kb*(1-k))/o)<<s;return(Math.round(o*255)<<24|ch(16)|ch(8)|ch(0))>>>0},inked=new WeakMap,Paint=class{constructor(c){Object.assign(this,
{c,m:ONE,box:null,stack:[],fillStyle:"#000"})}createImageData(w,h){return{width:w,height:h,data:new Uint8ClampedArray(w*h*4)}}putImageData(img){let q=new Uint32Array(img.data.buffer);
this.c.px=q.slice(),this.c.turn++}save(){this.stack.push([this.m,this.box])}restore(){[this.m,this.box]=this.stack.pop()||[ONE,null]}translate(x,y){this.m=times(this.m,[1,0,0,1,x,y])}scale(x,y){
this.m=times(this.m,[x,0,0,y,0,0])}beginPath(){}rect(...r){this.path=r}clip(){this.box=this.path}dot(x,y,v){let{c,box:b}=this;if(x<0||y<0||x>=c.width||y>=c.height||b&&(x<b[0]||y<b[1]||
x>=b[0]+b[2]||y>=b[1]+b[3]))return;let i=y*c.width+x;c.px[i]=over(v,c.px[i])}fillRect(x,y,w,h){let v=ink(this.fillStyle);for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)this.dot(a+this.
m[4],b+this.m[5],v);this.c.turn++}drawImage(from,x,y,w=from.width,h=from.height){let n=from.width/w;for(let b=0;b<h;b++)for(let a=0;a<w;a++){let v=from.px[Math.floor(b*n)*from.width+
Math.floor(a*n)],X=x+a;v&&this.dot(this.m[0]<0?this.m[4]-X-1:this.m[4]+X,this.m[5]+y+b,v)}this.c.turn++}},LEVELS={"pxm-front":5,"pxm-back":0,"pxm-top":3,"pxm-behind":1,"pxm-among":2,
"pxm-shade":0,"pxm-say":6},FIRST={"pxm-pet":2,"pxm-thing":4,"pxm-ball":4,"pxm-little":4,"pxm-extra":4},camel=k=>k.startsWith("--")?k:k.replace(/-(\w)/g,(_,x)=>x.toUpperCase()),Style=class{constructor(e){
Object.defineProperty(this,"e",{value:e,enumerable:!1})}setProperty(k,v){this[camel(k)]=v}set cssText(text4){for(let s of text4.split(";")){let i=s.indexOf(":");i>0&&(this[camel(s.
slice(0,i).trim())]=s.slice(i+1).trim())}}},letters={w:8,h:16,most:30};function lines(text4,most=letters.most){if(String(text4).includes(`
`))return text4.split(`
`).flatMap(l2=>lines(l2,most+8));let out=[],l="";for(let w of String(text4).split(/\s+/)){for(;w.length>most;)l&&out.push(l),out.push(w.slice(0,most)),w=w.slice(most),l="";l&&l.length+
1+w.length>most?(out.push(l),l=w):l=l?`${l} ${w}`:w}return l&&out.push(l),out}var count=0,Element=class{constructor(tag){Object.assign(this,{tagName:tag.toUpperCase(),kids:[],parentElement:null,
names:new Set,told:{},style:new Style(this),n:++count}),this._text="",this.fades=null,tag==="canvas"&&Object.assign(this,{px:new Uint32Array(300*150),_w:300,_h:150,turn:0});let s=this.
names;this.classList={add:(...l)=>l.forEach(x=>this.gets(x)),remove:(...l)=>l.forEach(x=>s.delete(x)),contains:x=>s.has(x),toggle:(x,on=!s.has(x))=>(on?this.gets(x):s.delete(x),on)}}gets(x){
!x||this.names.has(x)||(this.names.add(x),x==="pxm-fade"&&(this.fades={from:this.opacity(),to:0,t0:performance.now(),ms:200}))}get className(){return[...this.names].join(" ")}set className(v){
this.names.clear();for(let x of v.split(/\s+/))x&&this.names.add(x)}get textContent(){return this._text||this.kids.map(k=>k.textContent).join("")}set textContent(v){this.replaceChildren(),
this._text=String(v)}get width(){return this._w}set width(v){this._w=v|0,this.blank()}get height(){return this._h}set height(v){this._h=v|0,this.blank()}blank(){this.px&&(this.px=new Uint32Array(
this._w*this._h),this.turn++)}show(w,h,px){if(this._w=w,this._h=h,!(px instanceof Uint32Array)){let q=inked.get(px);q||inked.set(px,q=Uint32Array.from(px,c=>c?ink(c):0)),px=q}this.
px!==px&&this.turn++,this.px=this.whole=px}getContext(){return this.pen||=new Paint(this)}put(e,i){e.remove(),this.kids.splice(i,0,e),e.parentElement=this}append(...l){for(let e of l)
e.remove(),this.put(e,this.kids.length)}prepend(e){this.put(e,0)}before(e){e!==this&&(e.remove(),this.parentElement?.put(e,this.parentElement.kids.indexOf(this)))}after(e){e!==this&&
(e.remove(),this.parentElement?.put(e,this.parentElement.kids.indexOf(this)+1))}remove(){let l=this.parentElement?.kids;l&&l.splice(l.indexOf(this),1),this.parentElement=null}replaceChildren(){
for(let k of[...this.kids])k.remove()}get isConnected(){let e=this;for(;e.parentElement;)e=e.parentElement;return!!e.root}contains(e){for(;e;e=e.parentElement)if(e===this)return!0;
return!1}compareDocumentPosition(e){let p=this.parentElement?.kids||[];return p.indexOf(e)>p.indexOf(this)?4:2}getElementsByTagName(tag){let out=[],T=tag.toUpperCase(),go=e=>{for(let k of e.
kids)k.tagName===T&&out.push(k),go(k)};return go(this),out}matches(){return!1}closest(){return null}setAttribute(k,v){this.told[k]=String(v)}getAttribute(k){return this.told[k]??null}get offsetWidth(){
if(this.names.has("pxm-say"))return Math.max(...this.said.map(l=>l.length))*letters.w+2*letters.w;if(this._text)return this._text.length*letters.w;let w=parseFloat(this.style.width);
return Number.isFinite(w)?w:this.px?this._w:0}get offsetHeight(){if(this.names.has("pxm-say"))return this.said.length*letters.h;if(this._text)return letters.h;let h=parseFloat(this.
style.height);return Number.isFinite(h)?h:this.px&&this._w?this.offsetWidth*this._h/this._w:0}get said(){return(this.wrapped?.text===this.textContent?this.wrapped:this.wrapped={text:this.
textContent,l:lines(this.textContent)}).l}get clientWidth(){return this.offsetWidth}get clientHeight(){return this.offsetHeight}get level(){let z=this.style.zIndex;if(z!==void 0&&z!==
"")return+z;for(let k in LEVELS)if(this.names.has(k))return LEVELS[k];for(let k in FIRST)if(this.names.has(k))return FIRST[k];return 0}matrix(){let s=this.style,m=this.motion?.now?.
m||matrix(s.transform,this);if(s.scale){let[a,b=a]=String(s.scale).split(" ").map(Number);m=times([a,0,0,b,0,0],m)}if(m!==ONE&&s.transformOrigin&&!/^0 0/.test(s.transformOrigin)){let size2=[
this.offsetWidth,this.offsetHeight],[x,y]=s.transformOrigin.split(" ").map((v,i)=>v.includes("%")?parseFloat(v)/100*size2[i]:parseFloat(v));m=times(times([1,0,0,1,x,y],m),[1,0,0,1,
-x,-y])}return m}opacity(t=performance.now()){let s=this.style.opacity,o=s===void 0||s===""?this.names.has("pxm-shade")?0:1:+s;if(this.motion?.now?.o!==void 0)return this.motion.now.
o;let slow=/opacity ([\d.]+)(ms|s)/.exec(this.style.transition||""),ms=this.names.has("pxm-shade")?700:slow?slow[1]*(slow[2]==="s"?1e3:1):0;this.names.has("pxm-fade")?o=0:ms&&this.
fades?.to!==o&&(this.fades={from:this.fades?this.shown??o:this.names.has("pxm-shade")?0:1,to:o,t0:t,ms});let f=this.fades;if(f&&(ms||this.names.has("pxm-fade"))){let k=Math.min(1,(t-
f.t0)/f.ms);o=f.from+(f.to-f.from)*k}return this.shown=o}getBoundingClientRect(){let w=this.offsetWidth,h=this.offsetHeight,m=this.matrix();for(let p=this.parentElement;p;p=p.parentElement)
m=times(p.matrix(),m);let xs=[m[4],m[4]+m[0]*w,m[4]+m[2]*h,m[4]+m[0]*w+m[2]*h],ys=[m[5],m[5]+m[1]*w,m[5]+m[3]*h,m[5]+m[1]*w+m[3]*h],left2=Math.min(...xs),right=Math.max(...xs),top=Math.
min(...ys),bottom=Math.max(...ys);return{left:left2,right,top,bottom,x:left2,y:top,width:right-left2,height:bottom-top}}getClientRects(){return this.isConnected?[this.getBoundingClientRect()]:
[]}checkVisibility(){return!0}animate(keys2,o){return new Motion(this,keys2,typeof o=="number"?{duration:o}:o)}setPointerCapture(){hand.on=this}},layer=new Element("div");layer.root=
!0;var under=[],document={hidden:!1,visibilityState:"visible",baseURI:"https://localhost/",body:layer,createElement:tag=>new Element(tag),hasFocus:()=>layer.focused!==!1,addEventListener,
removeEventListener,elementsFromPoint:(x,y)=>under.filter(e=>x>=e.left&&x<=e.right&&y>=e.top&&y<=e.bottom)},getComputedStyle=()=>({backgroundColor:"transparent",cursor:"auto"}),devicePixelRatio=2,
setDensity=n=>{devicePixelRatio=n},matchMedia=void 0,kept=new Map,cupboard={onWrite:null},localStorage={getItem:k=>kept.get(k)??null,setItem:(k,v)=>{kept.set(k,v),cupboard.onWrite?.(
k,v)},removeItem:k=>kept.delete(k)},hand={on:null,pressed:null},SOLID=["pxm-hit","pxm-more","pxm-thing","pxm-coin","pxm-ball","pxm-little","pxm-press"];function grip(e){if(e.style.
pointerEvents==="none"||e.style.visibility==="hidden"||e.names.has("pxm-more")&&!e.parentElement.names.has("pxm-near")||!(e.names.has("pxm-say")&&e.tagName==="BUTTON")&&!SOLID.some(
c=>e.names.has(c))||e.names.has("pxm-picked"))return null;let r=e.getBoundingClientRect();return e.kids[0]?.px&&!r.height&&(r=e.kids[0].getBoundingClientRect()),e.names.has("pxm-mo\
re")&&(r={...r,right:r.left+dots(e)+8,bottom:r.top+dots(e)+8}),r}var touches=(e,x,y)=>{let r=grip(e);return!!r&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom},dots=e=>parseFloat(e.style["\
--dots"])||22;function at(x,y){let best=null,go=(e,z)=>{touches(e,x,y)&&(!best||z>=best.z)&&(best={e,z});for(let k of e.kids)go(k,e===layer?k.level:z)};for(let k of layer.kids)go(k,
k.level);return best?.e||null}function hits(){let out=[],go=(e,z)=>{let r=grip(e);r&&out.push({n:e.n,z,x:r.left,y:r.top,w:r.right-r.left,h:r.bottom-r.top,dots:e.names.has("pxm-more")});
for(let k of e.kids)go(k,z)};for(let k of layer.kids)go(k,k.level);return out.sort((a,b)=>a.z-b.z)}function point(type,x,y,button=0){let target=hand.on||at(x,y),e={type:"pointer"+type,
clientX:x,clientY:y,button,buttons:type==="up"?0:hand.pressed||type==="down"?1:0,pointerType:"mouse",pointerId:1,isTrusted:!0,target,preventDefault(){}};if(type==="down"&&(hand.pressed=
target),emit(e.type,e),type==="down"&&button===2){hand.pressed=null,target?.oncontextmenu?.(e);return}if(target?.["on"+e.type]?.(e),type!=="up")return;let was=hand.pressed;hand.on=
hand.pressed=null,was&&at(x,y)===was&&(emit("click",{...e,type:"click"}),was.onclick?.(e))}var import_node_crypto=require("node:crypto");var ROAM={none:0,little:.16,some:.45,lots:1},PAUSE={none:45,little:40,some:20,lots:5},CROWD={none:.25,little:.25,some:.25,lots:.08},pauseOf=(wander,n,rnd8=Math.random)=>PAUSE[wander]*
(1+CROWD[wander]*(n-1))*(.6+rnd8()*.9),SMALL={fetch:.12,old:.14,lurk:.04,stroll:.28},GAP={egg:{never:1/0,rarely:45,sometimes:15,often:5},scene:10,steal:90},BUSY={none:1.5,little:1.5,
some:1,lots:.25},MORE=.15,REST=2,WAKE={minutes:15,chance:.6},HUNGER=12,RARE={early:{chance:.25,hours:20},cheat:{chance:.35,hours:6},plug:{chance:.3,hours:20}},NEST={sits:[2,5],away:[
1,3],empty:[1.5,5],visits:[1,3],notice:[6,14],old:20,packs:.2,undoes:.15,spite:.15},AGAIN={egg:8,scene:6},KEPT=60,HOUR=3600,isTime=n=>Number.isFinite(n)&&n>=0&&n<1e10;function cleanPace(raw){
let r=raw&&typeof raw=="object"?raw:{},times2=(o,ids2)=>Object.fromEntries(ids2.filter(k=>isTime(o?.[k])).map(k=>[k,Math.round(o[k])]));return{t:isTime(r.t)?Math.round(r.t):0,due:times2(
r.due,["egg","scene","steal"]),rare:times2(r.rare,Object.keys(RARE)),past:(Array.isArray(r.past)?r.past:[]).filter(x=>typeof x=="string"&&x.length<80).slice(-KEPT)}}function mergePace(a,b){
let[far,near3]=a.t>=b.t?[a,b]:[b,a],rare={...near3.rare};for(let[k,t]of Object.entries(far.rare))rare[k]=Math.max(t,rare[k]??0);return{...far,rare}}var Odds=class{constructor(world,rnd8=Math.
random){this.world=world,this.rnd=rnd8,this.t=world.save.pace?.t||0,this.quiet=0,this.lead=""}get pace(){return this.world.save.pace||=cleanPace()}step(dt){return this.t=Math.max(this.
t+dt,this.pace.t),this.t-this.pace.t<600?!1:(this.pace.t=Math.round(this.t),!0)}pause(){return this.t-this.pace.t<5?!1:(this.pace.t=Math.round(this.t),!0)}gap(id3){let{surprises}=this.
world.settings,n=Math.max(0,this.world.pets.length-(id3==="egg"?1:2));return(id3==="egg"?GAP.egg[surprises]:GAP[id3])*60*this.busy/(1+MORE*n)}due(id3){let gap=this.gap(id3),{due}=this.
pace;return Number.isFinite(gap)?(due[id3]??=Math.round(this.t+gap*(.3+this.rnd()*.7)),due[id3]=Math.min(due[id3],Math.round(this.t+gap*1.5)),this.t>=due[id3]&&(id3==="steal"||this.
t>=this.quiet)):!1}took(id3,what2,asked){let p=this.pace;p.t=Math.round(this.t),asked||(p.due[id3]=Math.round(this.t+this.gap(id3)*(.6+this.rnd()*.8))),what2&&(p.past=[...p.past.filter(
x=>x!==what2),what2].slice(-KEPT)),this.quiet=this.t+REST*60*this.busy,this.world.store?.()}get busy(){return BUSY[this.world.settings.wander]}fresh(kind,list3,key){let last=this.pace.
past.filter(x=>x.startsWith(kind)),n=Math.min(AGAIN[kind.split(":")[0]],list3.length-1),out=n>0?last.slice(-n):[];return list3.filter(x=>!out.includes(kind+key(x)))}rare(id3,asked){
let{chance,hours}=RARE[id3],at4=this.pace.rare[id3];return!asked&&at4!==void 0&&this.t-at4<hours*HOUR*this.busy||(asked||at4===void 0)&&this.rnd()>=chance?!1:(asked||(this.pace.rare[id3]=
Math.round(this.t)),!0)}};var MAX_THINGS=8,MAX_HELPERS=8,MAX_VOLUME=10,MAX_LEVEL=20,MAX_SNACKS=99,DEFAULTS={on:!0,pets:[],muted:[],places:[],size:"medium",wander:"some",side:"auto",things:3,tidy:5,helpers:4,
surprises:"sometimes",sleep:5,quiet:"off",panel:"side",quietTyping:!0,quietFrom:"",quietTo:"",bubbles:!0,eyes:!0,through:!1,shake:!1,snacks:!0,hunger:!0,unlocked:!1,season:!0,sound:!1,
volume:5,ears:"single",updates:!0,post:null,without:[],rival:""},isForeign=x=>typeof x=="string"&&/^[a-z][a-z0-9-]{0,30}:[a-z][a-z0-9-]{0,30}$/.test(x),CHOICES={size:["small","comp\
act","medium","large","huge"],wander:["none","little","some","lots"],side:["auto","left","middle","right"],tidy:[1,5,15,0],surprises:["never","rarely","sometimes","often"],sleep:[1,
5,15,0],quiet:["off","calm","peek","hidden"],panel:["side","window"],ears:["stereo","single"]},SWITCHES=["on","bubbles","quietTyping","eyes","through","shake","snacks","hunger","se\
ason","unlocked","sound","updates"],clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),one=list3=>list3[Math.floor(Math.random()*list3.length)],isTime2=t=>typeof t=="string"&&/^([01]\d|2[0-3]):[0-5]\d$/.
test(t),text=(v,n)=>typeof v=="string"?v.replace(/[\u0000-\u001f\u007f]/g,"").trim().slice(0,n):"",isAward=x=>typeof x=="string"&&/^[a-z][\w-]{0,40}$/i.test(x),isId=x=>/^[a-z][\w-]{0,40}$/i.
test(x),count2=v=>Number.isFinite(v)?clamp(Math.floor(v),0,1e7):0,only=(list3,known5)=>known5.filter(x=>Array.isArray(list3)&&list3.includes(x));function cleanSettings(raw,{ids:ids2,
places,defaults={},fresh=[]}){let s=raw&&typeof raw=="object"?raw:{},out={...DEFAULTS,pets:ids2.slice(0,1),places:places.slice(0,1),...defaults};for(let k in CHOICES)CHOICES[k].includes(
s[k])&&(out[k]=s[k]);s.ears==="stereo"&&s.ownEars!==!0?out.ears=defaults.ears||DEFAULTS.ears:s.ears==="stereo"&&(out.ownEars=!0);for(let k of SWITCHES)typeof s[k]=="boolean"&&(out[k]=
s[k]);Number.isFinite(s.things)&&(out.things=clamp(Math.round(s.things),0,MAX_THINGS)),Number.isFinite(s.helpers)&&(out.helpers=clamp(Math.round(s.helpers),0,MAX_HELPERS)),Number.isFinite(
s.volume)&&(out.volume=clamp(Math.round(s.volume),0,MAX_VOLUME)),typeof s.rival=="string"&&/^[a-z]{0,20}$/.test(s.rival)&&(out.rival=s.rival);for(let k of["quietFrom","quietTo"])isTime2(
s[k])&&(out[k]=s[k]);s.post&&typeof s.post=="object"&&/^[\w.+-]{1,40}$/.test(s.post.v)&&(out.post={v:s.post.v,at:s.post.at>0&&Number.isFinite(s.post.at)?s.post.at:0,done:s.post.done===
!0,hid:s.post.hid===!0}),Array.isArray(s.pets)&&(out.pets=[...only(s.pets,ids2),...[...new Set(s.pets)].filter(x=>typeof x=="string"&&isId(x)&&!ids2.includes(x)).slice(0,40)]),Array.
isArray(s.muted)&&(out.muted=[...new Set(s.muted)].filter(k=>typeof k=="string"&&/^[\w-]{1,40}:[\w-]{1,40}$/.test(k)).slice(0,2e3)),Array.isArray(s.without)&&(out.without=[...new Set(
s.without)].filter(x=>typeof x=="string"&&isId(x)).slice(0,40));let absent=l=>Array.isArray(l)?[...new Set(l)].filter(x=>isForeign(x)&&!places.includes(x)).slice(0,60):[],saved=only(
s.places,places),later2=places.filter(p=>(Array.isArray(s.knows)?!s.knows.includes(p):fresh.includes(p))&&defaults.places?.includes(p));return saved.length&&(out.places=only([...saved,
...later2],places)),out.places=[...only(out.places,places),...absent(s.places)],out.knows=[...places,...absent(s.knows)],out}function along(x,was,is,half=0){let a=was.x0+half,b=was.
x1-half,a2=is.x0+half,b2=is.x1-half;return x<=a||b<=a?x+is.x0-was.x0:x>=b?x+is.x1-was.x1:b2>a2?a2+(x-a)/(b-a)*(b2-a2):(a2+b2)/2}function carriedAlong(x,was,is,half=0){let off2=p=>Math.
max(p.x0-x,x-p.x1,0),from=was.parts.reduce((p,q)=>off2(q)<off2(p)?q:p),to=is.parts.find(p=>p.key===from.key);if(to)return along(x,from,to,half);let[a,b]=[is.x0+half,is.x1-half];return b>
a?Math.min(b,Math.max(a,x)):(a+b)/2}var TOOLS=4,XP={done:6,tool:1,helper:2,fed:3,play:2,secret:5,thing:2,badge:8},levelXp=level=>15*(level-1)**2,levelOf=xp=>Math.min(MAX_LEVEL,1+Math.
floor(Math.sqrt(Math.max(0,xp)/15))),progress=xp=>{let l=levelOf(xp);return l>=MAX_LEVEL?1:(xp-levelXp(l))/(levelXp(l+1)-levelXp(l))},ROOMS=[3,7,12,18],STEP=7,roomAt=n=>ROOMS[n-1]??
ROOMS[ROOMS.length-1]+STEP*(n-ROOMS.length),levelsOf=save=>save.met.reduce((n,id3)=>n+levelOf(save.pets[id3].xp),0);function roomFor(save){let sum=levelsOf(save),n=1;for(;sum>=roomAt(
n);)n++;return n}var allowed=(thing,level)=>(thing.level||1)<=level,RARITY={common:{price:1,colour:"#667085",ink:"#ffffff",from:2},uncommon:{price:2,colour:"#2e7d4f",ink:"#ffffff",
from:4},rare:{price:3,colour:"#2b6cb0",ink:"#ffffff",from:6},epic:{price:5,colour:"#7c3fc4",ink:"#ffffff",from:8},legendary:{price:8,colour:"#f2b632",ink:"#2a1c04",from:9}},TIERS=Object.
keys(RARITY),DEAREST=Math.max(...Object.values(RARITY).map(r=>r.price)),MASCOT_PRICE=5,LUCKY=1,KINDS=["wear","colours","foods"],levelCoins=level=>level-1+2*Math.floor(level/5),rarityOf=thing=>Object.
hasOwn(RARITY,thing.rarity||"")?thing.rarity:"common",priceOf=thing=>thing.rarity&&!thing.reward?RARITY[rarityOf(thing)].price:0,byRarity=list3=>[...list3].sort((a,b)=>!!a.rarity-!!b.
rarity||TIERS.indexOf(rarityOf(a))-TIERS.indexOf(rarityOf(b))),keyOf=(kind,id3)=>`${kind}:${id3}`,bought=(kind,thing,own2,settings)=>keyOf(kind,thing.id)in own2.bought||!thing.reward&&
(settings.unlocked||!priceOf(thing)),onShow=(kind,thing,own2)=>!thing.reward||keyOf(kind,thing.id)in own2.bought;function rewards(pack,own2,awards){let l=KINDS.flatMap(k=>pack[k].filter(
x=>awards.includes(x.reward)&&!(keyOf(k,x.id)in own2.bought)).map(x=>[k,x]));for(let[k,x]of l)own2.bought[keyOf(k,x.id)]=0;return l.map(x=>x[1])}var purse=save=>[...Object.values(save.
pets),...Object.values(save.away)].reduce((n,p)=>n+levelCoins(levelOf(p.xp))-Object.values(p.bought||{}).reduce((a,b)=>a+b,0),save.purse.found+save.purse.made-Object.values(save.purse.
rooms).reduce((a,b)=>a+b,0)),coinsOf=save=>Math.max(0,purse(save)),isChristmas=d=>d.getMonth()===11||d.getMonth()===0&&d.getDate()<=6,minutes=t=>+t.slice(0,2)*60+ +t.slice(3);function inQuietHours(s,d){
if(!s.quietFrom||!s.quietTo||s.quietFrom===s.quietTo)return!1;let n=d.getHours()*60+d.getMinutes(),a=minutes(s.quietFrom),b=minutes(s.quietTo);return a<b?n>=a&&n<b:n>=a||n<b}var quietMode=(s,d=new Date)=>s.
quiet!=="off"?s.quiet:inQuietHours(s,d)?"peek":"off",isWinter=d=>[11,0,1].includes(d.getMonth());function easter(year){let a=year%19,b=Math.floor(year/100),c=year%100,h=(19*a+b-Math.
floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return new Date(year,Math.floor(n/
31)-1,n%31+1)}var day=d=>(d.getMonth()+1)*100+d.getDate(),sinceEaster=d=>Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-easter(d.getFullYear()))/864e5),SEASONS={newyear:{
on:!0,is:d=>day(d)>=1231||day(d)<=102,big:()=>!0},valentine:{on:!0,is:d=>day(d)>=207&&day(d)<=215,big:d=>day(d)===214},easter:{on:!0,is:d=>{let n=sinceEaster(d);return n>=-14&&n<=1},
big:d=>sinceEaster(d)>=0},halloween:{on:!0,is:d=>day(d)>=1015&&day(d)<=1031,big:d=>day(d)>=1030},christmas:{on:!0,is:isChristmas,big:d=>day(d)>=1224&&day(d)<=1226},winter:{on:!0,is:isWinter},
spring:{is:d=>[2,3,4].includes(d.getMonth())},summer:{is:d=>[5,6,7].includes(d.getMonth())},autumn:{is:d=>[8,9,10].includes(d.getMonth())}},isNow=(x,now2=new Date)=>!!SEASONS[x.season]?.
is(now2);function gifts(pack,own2,now2=new Date){let l=KINDS.flatMap(k=>pack[k].filter(x=>priceOf(x)&&isNow(x,now2)&&!(keyOf(k,x.id)in own2.bought)).map(x=>[k,x]));for(let[k,x]of l)
own2.bought[keyOf(k,x.id)]=0;return l.map(x=>x[1])}function festive(pack,settings,now2=new Date){let other2;for(let s of settings.season?Object.keys(SEASONS):[]){let{on,is,big}=SEASONS[s];
if(!on||!is(now2))continue;let all2=pack.wear.filter(x=>x.season===s&&x.auto!==!1),l=all2.filter(x=>!!pack.slots?.full?.includes(x.id)==!!big?.(now2));if(l.length)return l[now2.getDate()%
l.length];big&&(other2||=all2[now2.getDate()%all2.length])}return other2}var SLOTS=["neck","head","hand"],pieces=wear=>String(wear||"").split("+"),has=(wear,list3)=>list3.includes(
wear)||pieces(wear).some(x=>list3.includes(x)),slotOf=(pack,id3)=>SLOTS.findIndex(k=>pack.slots?.[k]?.includes(id3));function fits(pack,wear){let l=pieces(wear);if(!l.every(x=>pack.
wear.some(w=>w.id===x)))return!1;if(l.length===1)return!0;let at4=l.map(x=>slotOf(pack,x));return!l.includes(pack.wear[0].id)&&at4.every((n,i)=>n>=0&&(!i||n>at4[i-1]))}var fitsLater=(pack,wear)=>{
let l=pieces(wear),here=l.filter(x=>!isForeign(x)||pack.wear.some(w=>w.id===x));return l.length<=SLOTS.length&&(!here.length||fits(pack,here.join("+")))};function putOn(pack,now2,id3){
let bare=pack.wear[0].id,slot=slotOf(pack,id3);if(slot<0)return id3;let on=SLOTS.map((_,n)=>pieces(now2).find(x=>x!==bare&&slotOf(pack,x)===n));return on[slot]=id3===bare||on[slot]===
id3?void 0:id3,on.filter(Boolean).join("+")||bare}function isOn(pack,now2,id3){let l=pieces(now2),slot=slotOf(pack,id3);return l.includes(id3)?!0:id3===pack.wear[0].id&&slot>=0&&l.
every(x=>slotOf(pack,x)>=0&&slotOf(pack,x)!==slot)}var BARE_DAYS=45;function wearing(pack,own2,settings,now2=new Date){let auto2=festive(pack,settings,now2),open2=id3=>{let x=pack.
wear.find(w=>w.id===id3);return!!x&&(x===auto2||bought("wear",x,own2,settings))},here=own2.wear&&pieces(own2.wear).filter(x=>!isForeign(x)||pack.wear.some(w=>w.id===x));return here&&
!here.length?pack.wear[0].id:here&&fits(pack,here.join("+"))&&here.every(open2)?here.join("+"):((own2.bare?(now2-new Date(`${own2.bare}T00:00`))/864e5:BARE_DAYS)<BARE_DAYS?pack.wear[0]:
auto2||pack.wear[0]).id}var coloured=(pack,own2,settings)=>pack.colours.find(x=>x.id===own2.colour&&bought("colours",x,own2,settings))?.id||pack.colours[0]?.id||"",dayOf=d=>`${d.getFullYear()}\
-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;function greet(own2,now2=new Date){let today=dayOf(now2),y=new Date(now2);return y.setDate(y.getDate()-
1),own2.day===today?!1:(own2.days=own2.day===dayOf(y)?own2.days+1:1,own2.day=today,!0)}var HUNGRY=90,hungry=(own2,settings)=>settings.hunger&&own2.empty>=HUNGRY,counters=raw=>Object.
fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k,v])=>/^[a-z][\w:-]{0,40}$/.test(k)&&count2(v)>0).slice(0,200).map(([k,v])=>[k,count2(v)])),BOND=12,FRIENDS=5,
RIVALS=-5,pair=(a,b)=>[a,b].sort().join("|"),BORN={"brick|nimbo":-6,"brick|nook":4,"nimbo|nook":2},bondOf=(save,k)=>save.bonds[k]??BORN[k]??0,bonds=raw=>{let out={};for(let[k,n]of Object.
entries(raw&&typeof raw=="object"?raw:{}).slice(0,1e3)){let[a,b]=k.split("|");b&&isId(a)&&isId(b)&&a!==b&&pair(a,b)===k&&Number.isFinite(n)&&n&&(out[k]=clamp(Math.round(n),-BOND,BOND))}
return out},paid=(raw,ok)=>Object.fromEntries(Object.entries(raw&&typeof raw=="object"?raw:{}).filter(([k])=>ok(k)).map(([k,v])=>[k,Math.min(DEAREST,count2(v))])),isDay=d=>/^\d{4}-\d\d-\d\d$/.
test(d),cleanPurse=raw=>{let p=raw&&typeof raw=="object"?raw:{};return{found:count2(p.found),made:count2(p.made),rooms:paid(p.rooms,isId),day:isDay(p.day)?p.day:"",lucky:count2(p.lucky)}};
function cleanSave(raw,packs3){let s=raw&&typeof raw=="object"?raw:{},out={v:1,met:[],anew:count2(s.anew),pets:{},away:{},purse:cleanPurse(s.purse),bonds:bonds(s.bonds)};s.pace&&(out.
pace=cleanPace(s.pace)),out.awards=Array.isArray(s.awards)?[...new Set(s.awards.filter(isAward))].slice(0,40):[];for(let p of packs3){let q=s.pets?.[p.id]||s.away?.[p.id]||{};out.pets[p.
id]={name:text(q.name,24),xp:count2(q.xp),wear:q.wear&&fitsLater(p,q.wear)?q.wear:"",colour:p.colours.some(c=>c.id===q.colour)||isForeign(q.colour)?q.colour:"",snacks:{...Object.fromEntries(
Object.entries(q.snacks||{}).filter(([k,v])=>isForeign(k)&&count2(v)>0).slice(0,100).map(([k,v])=>[k,Math.min(MAX_SNACKS,count2(v))])),...Object.fromEntries(p.foods.map((f,i)=>[f.id,
q.snacks?Math.min(MAX_SNACKS,count2(q.snacks[f.id])):i===0?3:0]))},empty:Math.min(HUNGRY,count2(q.empty)),place:text(q.place,24),at:Number.isFinite(q.at)?clamp(q.at,0,1):null,secrets:only(
q.secrets,p.secrets.map(x=>x.id)),badges:only(q.badges,p.achievements.map(x=>x.id)),n:counters(q.n),again:count2(q.again),bare:isDay(q.bare)?q.bare:"",day:isDay(q.day)?q.day:"",days:count2(
q.days)};let own2=out.pets[p.id],all2=Object.fromEntries(KINDS.flatMap(k=>p[k].map(x=>[keyOf(k,x.id),x])));own2.bought=q.bought?paid(q.bought,k=>k in all2||isForeign(k.slice(k.indexOf(
":")+1))):Object.fromEntries(Object.entries(all2).filter(([,x])=>priceOf(x)&&levelOf(own2.xp)>=(x.level||RARITY[rarityOf(x)].from)).map(([k])=>[k,0])),rewards(p,own2,out.awards)}for(let[
id3,q]of Object.entries({...s.away,...s.pets}).slice(0,60))!out.pets[id3]&&isId(id3)&&q&&typeof q=="object"&&(out.away[id3]={...q,xp:count2(q.xp),bought:q.bought&&paid(q.bought,()=>!0),
here:q.here??!!s.met?.includes?.(id3)});let ids2=packs3.filter(p=>!p.custom).map(p=>p.id);return out.met=Array.isArray(s.met)?[...new Set([...s.met,...ids2.filter(id3=>s.away?.[id3]?.
here)])].filter(x=>ids2.includes(x)):ids2.some(id3=>out.pets[id3].xp>0)?ids2:[],out}function mergeSaves(a,b,packs3){let out=cleanSave(a,packs3),other2=cleanSave(b,packs3);out.met=out.
anew===other2.anew?[...new Set([...out.met,...other2.met])]:out.anew>other2.anew?out.met:other2.met;let known5=s=>Object.values(s.pets).reduce((n,p)=>n+p.xp,0),again=(s,k)=>k.split(
"|").reduce((n,id3)=>n+(s.pets[id3]?.again||s.away[id3]?.again||0),s.anew*1e6),ahead=known5(other2)>known5(out),[mine,theirs]=[out.bonds,other2.bonds];out.bonds={};for(let k of new Set(
[...Object.keys(mine),...Object.keys(theirs)])){let later2=again(other2,k)-again(out,k),n=later2>0?theirs[k]:later2<0?mine[k]:ahead?theirs[k]??mine[k]:mine[k]??theirs[k];n&&(out.bonds[k]=
n)}if(other2.anew>out.anew)out.away=other2.away;else if(other2.anew===out.anew)for(let[id3,q]of Object.entries(other2.away))out.away[id3]?.xp>=q.xp||(out.away[id3]=q);let[c,d]=[out.
purse,other2.purse];if(other2.anew>out.anew)out.purse=d;else if(other2.anew===out.anew){let late2=c.day>=d.day?c:d;out.purse={found:Math.max(c.found,d.found),made:Math.max(c.made,d.
made),rooms:{...d.rooms,...c.rooms},day:late2.day,lucky:c.day===d.day?Math.max(c.lucky,d.lucky):late2.lucky}}out.pace&&other2.pace?out.pace=mergePace(out.pace,other2.pace):other2.pace&&
(out.pace=other2.pace),out.anew=Math.max(out.anew,other2.anew);for(let p of packs3){let x=out.pets[p.id],y=other2.pets[p.id],z=out.pets[p.id]=y.xp>x.xp?y:x;if(x.again!==y.again){out.
pets[p.id]=x.again>y.again?x:y;continue}z.n=Object.fromEntries([...new Set([...Object.keys(x.n),...Object.keys(y.n)])].map(k=>[k,Math.max(x.n[k]||0,y.n[k]||0)]));for(let k of["secr\
ets","badges"])z[k]=p[k==="badges"?"achievements":k].map(s=>s.id).filter(s=>x[k].includes(s)||y[k].includes(s));z.bought={...y.bought,...x.bought};let late2=x.day>y.day?x:x.day<y.day?
y:x.days>y.days?x:y;[z.day,z.days]=[late2.day,late2.days]}out.awards=[...new Set([...out.awards,...other2.awards])];for(let p of packs3)rewards(p,out.pets[p.id],out.awards);return out}
var called=(text4,was,name2)=>!text4||!was||name2===was||name2.includes(was)&&text4.includes(name2)?text4:text4.replaceAll(was,()=>name2).replaceAll(was.toUpperCase(),()=>name2.toUpperCase());var DRIFTS={cobble:["campfire","marshmallow","tale"],moby:["full","load","over","ponder","proud","rush","scribe","shaken","shower","snore","sulk","teach"]},LIVELY={cobble:["flowers",
"none","moss","clay","disco","quartz","cauldron"],bruno:["goldbow","butterfly"],gus:["glitter","peacock","hen","tree"],moby:["scarf","monocle","firework","cupid","meadow","balloons"],
brick:"lights rocket hearts nest squirrel candle clock flowerbox castle telly chimney robot".split(" "),nimbo:"propeller dish bulb goblin antlers frog chicks owl ghost lantern gale\
 thunder".split(" "),nook:"vane aerial cat washing stuck wreath lovebirds stork ears swallows witch stand birdhouse rabbit treehouse haunted gingerbread arcade fridge caped".split(
" ")},WORN=["outfit","hat","neck","suit","face"],CALM=[...WORN,"colour","lava","dir","flip","shadow","laid"],calm=(pack,o)=>Object.keys(o).every(k=>CALM.includes(k)||o[k]===void 0||
o[k]===null||o[k]===!1)&&!WORN.some(k=>o[k]&&`${o[k]}`.split("+").some(x=>x.includes(":")||LIVELY[pack.id]?.includes(x)))&&!`${o.colour||""}`.includes(":");function round(pack,id3,f,cycles=1){
if(DRIFTS[pack.id]?.includes(id3))return;let into=pack.intro(id3),loop2=pack.total(id3,2)-pack.total(id3,1);if(!(!(loop2>0)||f<into+loop2||f>=pack.total(id3,cycles)-pack.outro(id3)-
loop2))return into+loop2+(f-into)%loop2}var nameOf=v=>{if(v===null||["string","number","boolean","undefined"].includes(typeof v))return typeof v=="string"?JSON.stringify(v):`${v}`;
if(Array.isArray(v)){let l=v.map(nameOf);return l.includes("")?"":`[${l}]`}if(typeof v!="object"||Object.getPrototypeOf(v)!==Object.prototype)return"";let s="{";for(let k in v){if(v[k]===
void 0)continue;let n=nameOf(v[k]);if(!n)return"";s+=`${k}:${n},`}return s+"}"},watch=room2=>{let seen={asked:!1},l=[];return room2.forEach((v,i)=>Object.defineProperty(l,i,{enumerable:!0,
get:()=>(seen.asked=!0,v)})),[seen,l]},Kept=class{constructor(w,h,x,y,wide2,inks4,dots2){Object.assign(this,{w,h,x,y,wide:wide2,inks:inks4,dots:dots2})}get bytes(){return 120+this.
dots.length+this.inks.length*4}fill(q){let{w,x,y,wide:wide2,inks:inks4,dots:dots2}=this;for(let i=0,at4=y*w+x;i<dots2.length;at4+=w)for(let a=0;a<wide2;a++,i++)q[at4+a]=inks4[dots2[i]]}like(o){
let same2=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);return this.w===o.w&&this.h===o.h&&this.x===o.x&&this.y===o.y&&this.wide===o.wide&&same2(this.inks,o.inks)&&same2(this.
dots,o.dots)}};function keep(px,w,h,ink3){let x0=w,x1=-1,y0=h,y1=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++)px[i]&&(x<x0&&(x0=x),x>x1&&(x1=x),y<y0&&(y0=y),y1=y);if(x1<0)return new Kept(
w,h,0,0,0,Uint32Array.of(0),new Uint8Array);let wide2=x1-x0+1,dots2=new Uint8Array(wide2*(y1-y0+1)),inks4=[0],at4=new Map;for(let y=y0,i=0;y<=y1;y++)for(let x=x0;x<=x1;x++,i++){let c=px[y*
w+x];if(!c)continue;let n=at4.get(c);if(n===void 0){if(inks4.length>255)return null;at4.set(c,n=inks4.length),inks4.push(ink3(c))}dots2[i]=n}return new Kept(w,h,x0,y0,wide2,Uint32Array.
from(inks4),dots2)}var isKept=px=>px instanceof Kept,ROOM=Symbol("it depends on the room"),Album=class{constructor(ink3,most=6e6){Object.assign(this,{ink:ink3,most,bytes:0,named:new Map,
alike:new Map,ids:new WeakMap,count:0})}clear(){this.named.clear(),this.alike.clear(),this.bytes=0}name(pack,id3,f,o){let{cycles,room:room2,from,mix:mix3,...look2}=o;if(from||!pack.
anims[id3])return"";let n=nameOf(look2),at4=n&&calm(pack,look2)?round(pack,id3,f,cycles):void 0;if(!n)return"";let p=this.ids.get(pack);return p||this.ids.set(pack,p=++this.count),
`${p} ${id3} ${at4??`${f}!`} ${cycles} ${n}`}get(pack,id3,f,o){let name2=o.gaze||o.lx!==void 0||pack.custom?"":this.name(pack,id3,f,o);if(!name2)return{drawn:pack.draw(id3,f,o)};let kept2=this.
find(name2);if(kept2===ROOM&&(kept2=this.find(name2+=` ${o.room}`)),kept2)return{kept:kept2};let[seen,room2]=o.room?watch(o.room):[],drawn3=pack.draw(id3,f,room2?{...o,room:room2}:
o);return seen?.asked&&!name2.endsWith(` ${o.room}`)&&(this.put(name2,ROOM),name2+=` ${o.room}`),{drawn:drawn3,kept:this.put(name2,keep(drawn3,pack.W,pack.H,this.ink))}}find(name2){
let x=this.named.get(name2);if(x)return this.named.delete(name2),this.named.set(name2,x),x}put(name2,x){if(x){if(x!==ROOM){let sum=x.x*31+x.y;for(let i=0;i<x.dots.length;i++)sum=Math.
imul(sum,31)+x.dots[i]|0;let was=this.alike.get(sum);was?.like(x)?x=was:(x.sum=sum,x.names=0,this.alike.set(sum,x),this.bytes+=x.bytes),x.names++}for(this.named.set(name2,x),this.bytes+=
name2.length+120;this.bytes>this.most&&this.named.size>1;){let[old,y]=this.named.entries().next().value;this.named.delete(old),this.bytes-=old.length+120,!(y===ROOM||--y.names)&&(this.
bytes-=y.bytes,this.alike.get(y.sum)===y&&this.alike.delete(y.sum))}return x}}};var NEVER=new Promise(()=>{});var now=()=>performance.now(),DAY=864e5,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t),hill=t=>4*t*(1-t),row=(pets,x,d,space=1/0,k=.92)=>{let need=pets.reduce((n,p,i)=>n+(i?p.half+pets[i-
1].half:0),0)*k,tight=need>space?Math.max(0,space/need):1,places=new Map;return pets.forEach((p,i)=>{i&&(x+=d*(p.half+pets[i-1].half)*k*tight),places.set(p,x)}),places},el=(tag,cls,parent)=>{
let e=document.createElement(tag);return e.className=cls,tag==="button"&&(e.type="button"),parent?.append(e),e},known2=1,density=()=>{let n=devicePixelRatio;return n>0?known2=n:known2},
crisp=v=>{let dpr=density();return Math.round(v*dpr)/dpr},SIZES={small:1,medium:1.5,large:2,huge:3};function unitOf(size2){if(size2==="compact")return(unitOf("small")+unitOf("mediu\
m"))/2;let dpr=density(),n=0;for(let k in SIZES)if(n=Math.max(n+1,Math.round(SIZES[k]*dpr)),k===size2)break;return n/dpr}var cellOf=(unit,scale=1)=>{let dpr=density();return scale===
1?unit:Math.max(1,Math.round(unit*scale*dpr))/dpr};function cutAt({left:left2,wide:wide2,side,edge:edge2,flip,low=0}){if(!side)return low?`inset(-40px -40px ${low}px)`:"";let out=Math.
max(0,side>0?left2+wide2-edge2:edge2-left2),right=side>0!=!!flip;return`inset(-40px ${right?out:-40}px ${low}px ${right?-40:out}px)`}var inks2=new Map,ink2=c=>{let v=inks2.get(c);if(v===void 0){let h=c.length<6?"#"+[...c.slice(1)].map(x=>x+x).join(""):c,at4=i=>parseInt(h.slice(i,i+2)||"ff",16);inks2.set(c,v=(at4(
7)<<24|at4(5)<<16|at4(3)<<8|at4(1))>>>0)}return v},album=new Album(ink2),drawn=new WeakMap;function paint(canvas,w,h,px){if(canvas.show)return canvas.show(w,h,px);let n=drawn.get(canvas)?.
n||1,W2=w*n;drawn.set(canvas,{w,h,px,n}),(canvas.width!==W2||canvas.height!==h*n)&&(canvas.width=W2,canvas.height=h*n);let x=canvas.getContext("2d"),img=x.createImageData(W2,h*n),q=new Uint32Array(
img.data.buffer),to=n===1?q:new Uint32Array(w*h);if(isKept(px))px.fill(to);else for(let i=0;i<to.length;i++)to[i]=px[i]?ink2(px[i]):0;if(n>1)for(let b=0,i=0;b<h;b++){let from=b*W2*
n;for(let a=0;a<w;a++,i++)to[i]&&q.fill(to[i],from+a*n,from+a*n+n);for(let k=1;k<n;k++)q.copyWithin(from+k*W2,from,from+W2)}x.putImageData(img,0,0)}function sharp(canvas,cell){let d=drawn.
get(canvas),size2=cell*density();if(!d||!(size2>0))return;let even=Math.abs(size2-Math.round(size2))<.01,n=even||size2<1?1:Math.abs(size2*2-Math.round(size2*2))<.02?Math.round(size2*
2):Math.ceil(size2)*2;canvas.style.imageRendering=even?"":"auto",n!==d.n&&(d.n=n,paint(canvas,d.w,d.h,d.px))}function sharpen(layer2){for(let c of layer2.getElementsByTagName("canv\
as")){let d=drawn.get(c);d&&sharp(c,parseFloat(c.style.width)/d.w)}}var STEPS=5,ON_AND_ON=1e6,Animator=class{constructor(pack,canvas,still=()=>!1){Object.assign(this,{pack,canvas,holds:still,
dress:{},id:"",opts:{},cycles:0,rate:1,f:-1,t0:0,mix:1,pic:null,from:null,done:null}),canvas.addEventListener?.("contextrestored",()=>{drawn.delete(canvas),this.redraw=!0})}get still(){
return this.holds()}get pic(){return this.picture||=this.shown&&this.pack.draw(...this.shown)}set pic(px){this.picture=px,this.shown=null}play(id3,{cycles=1,rate=1,skip=!1,on=!1,stay=null,
at:at4=0,...opts}={},now2=performance.now()){return this.settle(!1),this.pack.anims[id3]||(id3=this.pack.states.idle[0]),this.from=this.pic,this.mix=this.pic&&!this.still?0:1,skip&&
(opts.lying=!0),Object.assign(this,{id:id3,opts,on,stay,rate,cycles:cycles||ON_AND_ON,f:at4-1,t0:now2-(skip?this.pack.intro(id3):at4)/this.pack.fps(id3)/rate*1e3}),this.begun?.(),new Promise(
ok=>{this.done=ok})}go(f,now2=performance.now()){this.stay=null,f!==void 0&&(this.f=f-1,this.t0=now2-f/this.pack.fps(this.id)/this.rate*1e3,this.redraw=!0)}forget(){this.pic=this.from=
null,this.mix=1}settle(ok){let d=this.done;this.done=null,d?.(ok)}get length(){return this.pack.total(this.id,this.cycles)-(this.on?this.pack.outro(this.id):0)}finish(rate=2,now2=performance.
now()){if(!this.id||this.opts.laid)return!1;let p=this.pack,[into,last,thrown=1/0]=p.hold?.(this.id)||[0,1/0],round2=p.total(this.id)-p.intro(this.id)-p.outro(this.id),gets=p.intro(
this.id)+(this.opts.lying?0:into),out=this.on?0:p.outro(this.id)+Math.max(0,round2-last),f=Math.max(0,this.f),end=this.length-out;if(this.still||f>=end||this.opts.undo||!out&&!p.undo)
return!1;if(p.undo&&f<gets)return this.opts={...this.opts,undo:!0},this.cycles=1,this.on=!1,this.stay=null,this.f=this.length-f-1,this.rate=Math.max(this.rate,rate),this.t0=now2-(this.
f+1)/p.fps(this.id)/this.rate*1e3,!0;if(!out)return!1;if(f-p.intro(this.id)>=thrown)return this.stay=null,this.cycles=Math.min(this.cycles,Math.floor((f-p.intro(this.id))/round2)+1),
this.rate=Math.max(this.rate,rate),this.t0=now2-(f+1)/p.fps(this.id)/this.rate*1e3,!0;let k=Math.min(1,f/(gets||out));return f>=(gets||out)&&round2>0&&(this.opts={...this.opts,cut:(f-
p.intro(this.id))%round2}),this.cycles=1,this.stay=null,this.f=this.length-Math.max(1,Math.round(out*k))-1,this.rate=Math.max(this.rate,rate),this.t0=now2-(this.f+1)/p.fps(this.id)/
this.rate*1e3,!0}step(now2,look2){let fps=this.pack.fps(this.id)*this.rate,f=Math.floor((now2-this.t0)/1e3*fps);if(this.stay&&f>=this.stay[1]){let[a,b]=this.stay,back2=Math.ceil((f-
b+1)/(b-a))*(b-a);this.t0+=back2/fps*1e3,this.f-=back2,f-=back2}if(f<=this.f&&!this.redraw)return 0;this.redraw=!1;let n=this.f<0?1:Math.max(0,f-this.f),len=this.length;if(f>this.f&&
this.heard?.(this.f+1,Math.min(f,len-1)),this.f=f,f>=len){let id3=this.id;if(this.settle(!0),this.id!==id3||this.f!==f)return 0}return this.draw(this.still?Math.min(len-1,this.pack.
intro(this.id)+(this.pack.states?.over?.includes(this.id)?this.up:20)):f<len?f:this.pack.anims[this.id].once||this.pack.outro(this.id)?len-1:f%len,look2),n}get up(){let p=this.pack,
id3=this.id;return Math.round((p.total(id3)-p.intro(id3)-p.outro(id3))*.55)}draw(f,look2){let o={...this.dress,...this.opts,...look2,cycles:this.cycles};this.mix<1&&(this.mix=Math.
min(1,this.mix+1/STEPS),o.from=this.from,o.mix=this.mix);let{W:W2,H:H3}=this.pack;if(this.canvas.show)return this.pic=this.pack.draw(this.id,f,o),paint(this.canvas,W2,H3,this.pic);
let{drawn:px,kept:kept2}=album.get(this.pack,this.id,f,o);this.pic=px,this.shown=[this.id,f,o],(!kept2||drawn.get(this.canvas)?.px!==kept2)&&paint(this.canvas,W2,H3,kept2||px)}};var CHORDS=[[48,[60,64,67]],[45,[60,64,69]],[41,[60,65,69]],[43,[59,62,67]]],STOP=60,TUNE=[[0,76,2],[2,79,2],[4,76,2],[6,72,2],[8,74,3],[11,76,3],[14,67,2],[16,72,2],[18,76,2],[20,
72,2],[22,69,2],[24,71,3],[27,72,3],[30,76,2],[32,77,2],[34,81,2],[36,77,2],[38,72,2],[40,74,3],[43,77,3],[46,81,2],[48,79,4],[52,77,2],[54,74,2],[56,71,2],[58,74,2]],every=l=>CHORDS.
flatMap(([low,chord],b)=>l.map(([i,d,n,up=0])=>[b*16+i,(n<0?low:chord[n])+up,d])),strum=(steps3,d,up=0)=>every(steps3.flatMap(i=>[0,1,2].map(n=>[i,d,n,up]))),DOWN=[[0,1],[1,.3]],RING=[
[0,1],[.2,.55],[1,0]],HOLD=[[0,.6],[.1,1],[.8,.8],[1,0]],guitar=(k,at4,d,n)=>[k.chip(at4,d,k.note(n),{duty:.5,env:HOLD,vib:d>.3?[6,.25]:[0,0],g:.7}),k.chip(at4,d,k.note(n)*1.006,{duty:.25,
env:HOLD,g:.6}),k.chip(at4,d,k.note(n-5),{duty:.25,env:DOWN,g:.35})],marimba=(k,at4,d,n)=>[k.chip(at4,.24,k.note(n),{w:k.TRI,env:RING,g:1.2}),k.chip(at4,.05,k.note(n+24),{w:k.TRI,env:RING,
g:.5})],trumpet=(k,at4,d,n)=>{let f=[[0,k.note(n)*.93],[Math.min(.4,.035/d),k.note(n)],[1,k.note(n)]],env=[[0,.75],[.12,1],[.6,.7],[1,0]];return[k.chip(at4,d,f,{duty:.25,env,vib:d>
.3?[6,.2]:[0,0],g:.8}),k.chip(at4,d,f,{w:k.TRI,env,g:.6})]},accordion=(k,at4,d,n)=>[.994,1.006].map(x=>k.chip(at4,d,k.note(n)*x,{duty:.5,env:HOLD,vib:d>.3?[7,.2]:[0,0],g:.55})),tuba=(k,at4,d,n)=>[
k.chip(at4,d,k.note(n),{w:k.TRI,env:HOLD,g:1.5}),k.chip(at4,d,k.note(n),{w:k.throat(k.note(n),[[260,160,1],[620,260,.5]],.5),env:HOLD,g:.8})],keys=(k,at4,d,n)=>[.996,1.005].map(x=>k.
chip(at4,d,k.note(n)*x,{w:k.table(t=>1-2*t),env:DOWN,g:.6})),kit=k=>{let at4=(i,d,f,o)=>k.chip(i*.125,d,f,o),drop2=(i,a,b,d,g)=>at4(i,d,[[0,a],[1,b]],{w:k.TRI,env:k.DOWN,g}),kick=i=>drop2(
i,180,42,.14,1.8),snare=i=>[at4(i,.13,4200,{w:"noise",env:k.DOWN,g:.8}),drop2(i,250,150,.08,.8)],hat=i=>at4(i,i%4===2?.06:.03,11e3,{w:"noise",env:k.FADE,g:i%4===2?.35:.22}),out=[];
for(let b=0;b<4;b++){let o=b*16,last=b===3;out.push(kick(o),kick(o+7),kick(o+8),snare(o+4));for(let i=0;i<(last?8:16);i+=2)out.push(hat(o+i));last?out.push([snare(o+8),snare(o+9),snare(
o+10)],[240,190,140].map((f,i)=>drop2(o+10+i/2,f*1.6,f*.6,.13,1.5)),kick(o+11),at4(o+11,.12,8e3,{w:"noise",env:k.FADE,g:.6})):out.push(snare(o+12),b%2?kick(o+14):[])}return out},BEAK=[
[1050,290,1],[2025,380,.775],[3150,650,.4]],beak=(k,at4,d,n,mean)=>[k.chip(at4,d,[[0,k.note(n)*.84],[Math.min(.3,.04/d),k.note(n)],[.8,k.note(n)],[1,k.note(n)*(mean?.8:.94)]],{w:k.
throat(k.note(n),BEAK,.175),arp:mean?[1,1,.93]:[1],vib:d>.3&&!mean?[6,.2]:[0,0],env:[[0,.8],[.15,1],[.8,.8],[1,0]],g:1.25}),k.chip(at4,.03,2400,{w:"noise",env:DOWN,g:.2})],HONK=[62,
67,2.4],SUNG=TUNE.map(([i,n,d])=>i%16?[i,n-12,d]:[i+1,n-12,d-1]),WITH={trumpet:{play:trumpet,own:every([[0,6,1,12],[6,4,2,12],[10,5,1,12]]),up:0,loud:.56},guitar:{play:guitar,own:every(
[[0,2,0,-12],[3,2,0,-12],[6,2,2,-12],[8,3,0,-12],[11,2,2,-12],[14,2,1,-12]]),up:0,loud:.6},keys:{play:keys,own:strum([2,6,10,14],1.4),up:0,loud:.68},marimba:{play:marimba,own:every(
[[0,1,0],[2,1,1],[3,1,2],[5,1,1],[6,1,0],[8,1,2],[10,1,1],[11,1,0],[13,1,1],[14,1,2]].map(([i,d,n])=>[i,d,n,12])),up:12,loud:.62},tuba:{play:tuba,own:every([[0,3,-1],[3,2,-1],[6,2,
-1,12],[8,3,-1,7],[11,2,-1],[14,2,-1,12]]),up:-24,loud:.75},accordion:{play:accordion,own:strum([0,8],4),up:0,loud:.5},drums:{loud:1},microphone:{loud:1.3}},PLAYS={bruno:"trumpet",
cobble:"guitar",nimbo:"keys",rollo:"marimba",moby:"tuba",brick:"drums",gus:"microphone",nook:"accordion"},INSTRUMENTS=Object.keys(WITH),played=who2=>PLAYS[who2]||who2,sings=who2=>played(
who2)==="microphone",guest=sing=>({play:(k,at4,d,n)=>[sing(k,n,d)].flat(3).map(c=>({...c,at:c.at+at4})),own:every([[0,7,0],[8,6,2]]),up:0,loud:.6}),LEADS=["trumpet","guitar","accor\
dion","keys","marimba","microphone","tuba"],leadOf=l=>LEADS.map(i=>l.find(who2=>played(who2)===i)).find(Boolean)??l[0];function partOf(k,who2,lead,sing){let i=played(who2);if(i==="\
drums")return kit(k);let goose=who2==="gus",singer=i==="microphone",w=goose?{play:beak}:!singer&&WITH[i]||guest(sing);return[...(singer?SUNG:lead?TUNE.map(([at4,n,d])=>[at4,n+w.up,
d]):w.own).filter(([i2])=>i2<STOP).map(([i2,n,d])=>w.play(k,i2*.125,Math.min(d,STOP-i2)*.125*.94,n)),...goose?w.play(k,HONK[0]*.125,HONK[2]*.125,HONK[1],!0):[]]}var loudOf=(who2,lead,sung2)=>(WITH[played(
who2)]?.loud??.6)+(lead&&!sung2?.15:0),loop=(x,rate)=>{let n=Math.round(8*rate),out=new Float32Array(n);for(let i=0;i<x.length;i++)out[i%n]+=x[i];return out};var WORDS=["hello","happy","sad","scared","yawn","hm","laugh","angry","effort","call"],POP=[[0,1],[.6,.7],[1,0]],OPEN=[[0,.3],[.2,1],[.7,.7],[1,0]],voice=(name2,about,tone,say2,words,{
loud=.65,echo,ring=0}={})=>({name:name2,about,tone,sing:(k,n,d)=>say2(k,0,Math.max(d,ring),k.note(n),k.note(n),{env:k.sung(d),sung:!0}),make:Object.fromEntries(WORDS.map(w=>[w,k=>k.
mix(words[w].map(([at4,d,h,more={}])=>{let l=[h].flat(),f=l.length<2?k.note(tone+l[0]):l.map((n,i)=>[i/(l.length-1),k.note(tone+n)]);return say2(k,at4,d,f,k.note(tone+l[l.length>>1]),
more)}),{loud,...echo&&{echo}})]))}),noise=(k,at4,d,f,g,env=k.DOWN)=>k.chip(at4,d,f,{w:"noise",env,g}),VOICES={robot:voice("Robot","Clean beeps in small steps, every word a little \
code",72,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{duty:.25,env,g}),sung2?[]:k.chip(at4,.012,5200,{w:"metal",g:.3*g})],{hello:[[0,.08,0],[.1,.08,7],[.2,.17,12]],happy:[
[0,.06,7],[.07,.06,12],[.14,.06,7],[.21,.06,12],[.28,.15,19]],sad:[[0,.16,3],[.19,.16,-2],[.38,.36,-7]],scared:[[0,.05,17],[.06,.05,12],[.12,.05,17],[.18,.05,12],[.24,.05,18],[.3,.12,
21]],yawn:[[0,.75,[-7,2,7,0,-12],{env:OPEN}],[.82,.07,-12]],hm:[[0,.09,-5],[.13,.17,0]],laugh:[[0,.06,12],[.09,.06,9],[.18,.06,12],[.27,.06,9],[.36,.06,7],[.45,.11,4]],angry:[[0,.1,
-10],[.13,.1,-10],[.26,.26,[-9,-15]]],effort:[[0,.32,[-12,-5,2],{env:OPEN}],[.36,.09,12]],call:[[0,.13,12],[.18,.13,7],[.42,.13,12],[.6,.22,7]]},{loud:.55}),ghost:voice("Ghost","A \
hollow wobble that floats up and down, with an echo",64,(k,at4,d,f,mid,{env=OPEN,vib=[6,.45],g=1})=>[k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.12*Math.sin(18.85*t)),vib,env,
g}),noise(k,at4,d,Array.isArray(f)?f.map(([t,x])=>[t,x*5]):f*5,.05*g,env)],{hello:[[0,.6,[0,7,4]]],happy:[[0,.24,[5,12]],[.22,.42,[9,17,14]]],sad:[[0,.95,[5,6,0,-4]]],scared:[[0,.55,
[7,19,17],{vib:[13,1.1]}]],yawn:[[0,1.05,[-3,4,7,-5,-10]]],hm:[[0,.32,[-4,-5,-1],{vib:[5,.2]}]],laugh:[[0,.17,[9,5]],[.19,.17,[11,6]],[.38,.17,[9,4]],[.57,.3,[7,0]]],angry:[[0,.7,[
-5,2,-9],{vib:[9,.9]}]],effort:[[0,.42,[-7,-5,3],{vib:[8,.3]}],[.42,.2,[5,0]]],call:[[0,.32,[0,9]],[.34,.75,[9,14,12,2]]]},{echo:[.19,.38],loud:.62}),kitten:voice("Kitten","Small m\
ews that open and close, and a chirp when it is glad",73,(k,at4,d,f,mid,{env=OPEN,g=1,shut,sung:sung2})=>[k.chip(at4,d,f,{w:k.TRI,env,vib:sung2?[5.5,.2]:[0,0],g:.9*g}),shut?[]:k.chip(
at4+d*.15,d*.8,Array.isArray(f)?f.map(([t,x])=>[Math.max(0,(t-.15)/.8),x]):f,{w:k.throat(mid,[[1150,420,1],[2600,700,.55]],.4),vib:sung2?[5.5,.2]:[0,0],env:[[0,0],[.3,1],[.65,.7],[
1,0]],g:.75*g})],{hello:[[0,.3,[0,6,1]]],happy:[[0,.09,[3,9],{shut:1}],[.1,.09,[5,11],{shut:1}],[.21,.26,[7,13,9]]],sad:[[0,.62,[4,6,2,-5]]],scared:[[0,.1,[10,17]],[.1,.3,[17,19,12]]],
yawn:[[0,.62,[-2,6,8,-4]],[.64,.12,[-3,-7],{shut:1,g:.6}]],hm:[[0,.22,[-5,-3,2],{shut:1}]],laugh:[[0,.08,[9,6]],[.11,.08,[11,8]],[.22,.08,[9,6]],[.33,.08,[11,8]],[.44,.13,[8,3]]],angry:[
[0,.16,[2,8]],[.17,.4,[8,5,-4]]],effort:[[0,.2,[-4,-1],{shut:1}],[.2,.18,[2,7,3]]],call:[[0,.26,[0,5,3]],[.32,.5,[2,9,7,3]]]}),puppy:voice("Puppy","Short yaps and little whines, al\
ways a bit too eager",62,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2,whine})=>[k.chip(at4,d,f,{w:k.throat(mid,[[720,260,1],[1500,380,.7]],.4),env:whine?OPEN:env,vib:sung2?[5,.15]:whine?
[7,.2]:[0,0],g}),sung2||whine?[]:noise(k,at4,Math.min(d,.05),3e3,.4*g)],{hello:[[0,.09,[2,9,0]],[.16,.12,[4,12,2]]],happy:[[0,.07,[5,12,4]],[.11,.07,[5,12,4]],[.22,.07,[7,14,6]],[.33,
.12,[9,16,7]]],sad:[[0,.34,[14,16,10],{whine:1}],[.38,.42,[12,13,5],{whine:1}]],scared:[[0,.08,[12,20,14]],[.1,.34,[19,21,13],{whine:1}]],yawn:[[0,.7,[4,14,17,6],{whine:1}],[.74,.07,
[2,-3],{g:.6}]],hm:[[0,.24,[2,0,7],{whine:1}]],laugh:[[0,.05,[6,2],{g:.8}],[.09,.05,[8,4]],[.18,.05,[6,2],{g:.8}],[.27,.05,[8,4]],[.36,.05,[6,2],{g:.8}],[.45,.09,[9,3]]],angry:[[0,
.22,[-9,-7,-8],{g:.7}],[.26,.11,[-2,5,-4]],[.42,.13,[-1,6,-5]]],effort:[[0,.24,[-5,-3,3],{g:.7}],[.27,.08,[3,10,2]]],call:[[0,.1,[2,10,1]],[.15,.1,[2,10,1]],[.42,.32,[5,13,11,3],{env:OPEN}]]}),
frog:voice("Frog","Round croaks in two halves, the second one always higher",50,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.throat(mid,[[430,150,1],[1250,260,.75]],
.45),arp:sung2?[1]:[1,1.07],pace:2,env,vib:sung2?[5,.15]:[0,0],g}),k.chip(at4,d,f,{w:k.TRI,env,g:.7*g})],{hello:[[0,.1,[0,5]],[.13,.15,[7,14]]],happy:[[0,.08,[2,7]],[.1,.1,[9,16]],
[.25,.08,[4,9]],[.35,.14,[11,19]]],sad:[[0,.26,[5,7,2]],[.3,.5,[3,4,-4],{env:OPEN}]],scared:[[0,.07,[12,20]],[.08,.07,[14,22]],[.17,.18,[16,24,19]]],yawn:[[0,.85,[-2,7,11,0,-6],{env:OPEN}]],
hm:[[0,.1,[0,-2]],[.13,.16,[0,4]]],laugh:[[0,.08,[7,12]],[.12,.08,[5,10]],[.24,.08,[7,12]],[.36,.08,[5,10]],[.48,.14,[3,8]]],angry:[[0,.14,[2,-3]],[.17,.34,[6,7,-5]]],effort:[[0,.3,
[-3,0,6],{env:OPEN}],[.32,.12,[12,19]]],call:[[0,.11,[0,5]],[.14,.2,[7,14]],[.48,.11,[0,5]],[.62,.3,[7,15,13]]]},{loud:.68}),monster:voice("Little monster","Deep grumbles from some\
thing that would like to be bigger",43,(k,at4,d,f,mid,{env=OPEN,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.throat(mid,[[360,170,1],[820,260,.6]],.55),vib:sung2?[4.5,.15]:[11,.55],env,g}),
sung2?[]:noise(k,at4,d,Array.isArray(f)?f.map(([t,x])=>[t,x*9]):f*9,.16*g,env)],{hello:[[0,.2,[0,4]],[.22,.32,[7,9,2]]],happy:[[0,.13,[5,10]],[.15,.13,[7,12]],[.3,.34,[10,17,12]]],
sad:[[0,.8,[9,10,4,-1]]],scared:[[0,.12,[14,22]],[.13,.32,[22,24,15]]],yawn:[[0,1,[0,9,13,3,-4]]],hm:[[0,.36,[2,0,4]]],laugh:[[0,.13,[5,1]],[.17,.13,[7,3]],[.34,.13,[5,1]],[.51,.26,
[4,-3]]],angry:[[0,.75,[2,8,7,-4],{g:1.2}]],effort:[[0,.4,[-2,0,7]],[.42,.12,[5,0]]],call:[[0,.24,[2,9]],[.26,.62,[9,12,10,1]]]},{loud:.75}),slime:voice("Slime","Wet little bubbles\
 that pop at the end of every word",60,(k,at4,d,f,mid,{env=POP,g=1,sung:sung2})=>[k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)+.35*Math.sin(12.566*t)),vib:sung2?[7,.3]:[16,.7],env,
g}),k.chip(at4+d*.8,.045,[[0,mid*1.5],[1,mid*4]],{w:k.TRI,env:k.DOWN,g:(sung2?.25:.7)*g})],{hello:[[0,.12,[0,9]],[.18,.16,[4,14]]],happy:[[0,.08,[2,10]],[.12,.08,[5,13]],[.24,.08,[
8,16]],[.36,.14,[11,21]]],sad:[[0,.3,[7,3]],[.36,.44,[4,-7]]],scared:[[0,.06,[10,20]],[.08,.06,[12,22]],[.16,.06,[10,20]],[.24,.16,[14,26]]],yawn:[[0,.8,[-5,5,9,-9],{env:OPEN}]],hm:[
[0,.24,[-2,-6,1]]],laugh:[[0,.07,[12,7]],[.11,.07,[10,5]],[.22,.07,[12,7]],[.33,.07,[10,5]],[.44,.12,[7,14]]],angry:[[0,.13,[3,-8]],[.16,.13,[4,-7]],[.33,.28,[5,-12]]],effort:[[0,.36,
[-10,-7,4],{env:OPEN}],[.42,.08,[4,14]]],call:[[0,.2,[0,12]],[.3,.2,[0,12]],[.6,.32,[3,15,10]]]}),fairy:voice("Fairy","Tiny bells, a word is a handful of them",79,(k,at4,d,f,mid,{env=k.
FADE,g=1,sung:sung2})=>[k.chip(at4,sung2?d:Math.max(d,.22),f,{w:k.TRI,env,g}),k.chip(at4,Math.min(d,.16),Array.isArray(f)?f.map(([t,x])=>[t,x*3]):f*3,{w:k.TRI,env:k.FADE,g:.32*g})],
{hello:[[0,.2,0],[.09,.2,4],[.18,.36,9]],happy:[[0,.16,0],[.06,.16,4],[.12,.16,7],[.18,.16,12],[.3,.16,9],[.36,.4,16]],sad:[[0,.3,5],[.2,.3,3],[.42,.5,-4]],scared:[[0,.1,12],[.05,.1,
13],[.1,.1,12],[.15,.1,13],[.2,.1,15],[.25,.26,[18,21]]],yawn:[[0,.7,[0,5,7,-5],{env:OPEN}],[.62,.3,-7,{g:.5}]],hm:[[0,.2,-3],[.14,.3,2]],laugh:[[0,.12,14],[.08,.12,11],[.16,.12,14],
[.24,.12,9],[.32,.12,11],[.4,.28,7]],angry:[[0,.14,-4],[.01,.14,2],[.16,.14,-4],[.17,.14,2],[.32,.3,[-5,-10]]],effort:[[0,.3,[-8,-5,2],{env:OPEN}],[.3,.12,7],[.36,.26,14]],call:[[0,
.3,7],[.16,.34,12],[.44,.3,7],[.6,.44,12]]},{echo:[.12,.3],loud:.55}),elder:voice("Old one","Mumbles through a long beard, and has seen it all before",46,(k,at4,d,f,mid,{env=OPEN,g=1,
sung:sung2,ah})=>k.chip(at4,d,f,{w:k.throat(mid,ah?[[640,170,1],[1080,220,.7]]:[[300,110,1],[2100,420,.22]],.5),vib:sung2?[5,.2]:[4,.2],env,g}),{hello:[[0,.16,[2,0]],[.18,.13,[3,5],
{ah:1}],[.33,.34,[5,3,-2],{ah:1}]],happy:[[0,.16,[3,7],{ah:1}],[.19,.12,[5,4]],[.33,.4,[7,12,7],{ah:1}]],sad:[[0,.3,[3,2]],[.34,.62,[4,0,-5],{ah:1}]],scared:[[0,.09,[7,10],{ah:1}],
[.12,.09,[8,11],{ah:1}],[.24,.32,[12,17,14],{ah:1}]],yawn:[[0,.8,[0,7,10,2,-5],{ah:1}],[.84,.24,[-3,-6]]],hm:[[0,.2,[0,-1]],[.24,.3,[2,5,1]]],laugh:[[0,.1,[7,4],{ah:1}],[.15,.1,[6,
3],{ah:1}],[.3,.1,[5,2],{ah:1}],[.45,.24,[4,-2]]],angry:[[0,.12,[4,3],{ah:1}],[.14,.1,[4,3]],[.26,.42,[7,9,-1],{ah:1}]],effort:[[0,.44,[-2,0,4]],[.46,.2,[5,-1],{ah:1}]],call:[[0,.24,
[3,4]],[.27,.66,[9,10,6,4],{ah:1}]]},{loud:.75}),whistler:voice("Whistler","Whistles instead of talking, and every word is a small tune",77,(k,at4,d,f,mid,{env=OPEN,g=1,sung:sung2})=>[
k.chip(at4,d,f,{w:k.table(t=>Math.sin(6.2832*t)),vib:d>.2||sung2?[6,.25]:[0,0],env,g}),noise(k,at4,d,9e3,.05*g,env)],{hello:[[0,.14,[-2,0]],[.16,.3,[2,9,7]]],happy:[[0,.09,[0,4]],[
.1,.09,[4,7]],[.2,.09,12],[.31,.32,[9,16,12]]],sad:[[0,.28,[4,3]],[.3,.6,[3,2,-5]]],scared:[[0,.07,[9,14]],[.08,.07,[9,14]],[.16,.07,[9,14]],[.24,.24,[12,19]]],yawn:[[0,.9,[-5,2,7,
2,-8]]],hm:[[0,.16,[-3,-5]],[.18,.2,[-3,2]]],laugh:[[0,.07,[12,9]],[.09,.07,[9,7]],[.18,.07,[12,9]],[.27,.07,[9,7]],[.36,.2,[7,0]]],angry:[[0,.1,[5,0]],[.12,.1,[5,0]],[.25,.32,[7,8,
-5]]],effort:[[0,.34,[-7,-5,0]],[.36,.14,[4,12]]],call:[[0,.3,[-5,7]],[.34,.5,[7,0,12]]]},{loud:.55})};var FORMAT=1,LIMITS={file:8*1024*1024,unpacked:24*1024*1024,files:40,side:8192,area:16e6,cell:128,frames:400,steps:400,deep:6},STATES={idle:"Standing there",quiet:"Standing there w\
hile you type or in quiet mode",moment:"Something small it does by itself now and then",thinking:"A chat is thinking",writing:"A chat is writing",tool:"A chat uses a tool",subagents:"\
Helpers are at work",calling:"Calls its helpers",thanks:"Thanks somebody",compacting:"A chat tidies up what it knows",waiting:"A chat needs you",done:"An answer is finished",failed:"\
Something went wrong",asleep:"Sleeping",waking:"Waking up",tap:"You clicked it",tickle:"You clicked it many times",drag:"You carry it",shaken:"You hold it and shake it. Without it:\
 drag, only faster",woozy:"It is dizzy from that. Without it: failed",air:"Falling or jumping",land:"Its feet touch the ground",kick:"Kicks or throws something",hungry:"Dreams of f\
ood",full:"Has eaten well",growing:"A new level",hello:"Has just arrived",meet:"Says hello to one of the others",give:"Puts down what it brought",coin:"Has found a coin",party:"Dan\
ces with the others",scared:"Gets a fright",sing:"Sings along with the others",music:"Plays its instrument. Without it: stands there with the one it `plays`",ready:"Waits with its \
instrument until it is its turn",faint:"Falls over and stays there",revive:"Gets up again",leap:"Crouches and jumps",hero:"Strikes a pose",slip:"Slips on ice",shout:"Makes a noise",
snubbed:"Is offended",take:"Takes something in its hand",peek:"Looks in from the side of the page",over:"Looks over the edge in quiet hours. Without it: stands there, only lower",bedtime:"\
Goes to bed",goodbye:"Leaves for good",takeoff:"Runs up before it flies",snowy:"Something it only does in winter",wet:"Somebody poured water on it",catch:"Stands in goal, or catche\
s something",robbed:"Somebody took its thing",pour:"Pours water on somebody from above, for `soak`",block:"Stands in the way with its arms out, for `block`",snip:"Cuts or pulls a c\
able, for `unplug`"},GROUPS={walk:"Walking. Needed",run:"Running. Without it, it walks faster",carry:"Walking with something in its hand",sneak:"Walking on tiptoe",flee:"Running fr\
om something",fly:'Flying, for one with "flies"',swim:"When the page is under water",work:"For thinking, writing and tool",read:"For tool",sleep:"For asleep and compacting",happy:"\
For done, thanks, party, hello, tap and other good moments",sad:"For failed, hungry and snubbed",fall:"For air and drag",jump:"For leap and air",wave:"For hello, waiting, calling a\
nd meet",eat:"Eating"},MOTIONS={hop:"Little jumps",nod:"Rocks from side to side",shake:"Trembles",squash:"Squashed and back",droop:"Sinks into itself",fall:"Falls over",getup:"Gets\
 up from lying there",grow:"Swells up and back",lean:"Leans forward and back",spin:"Turns a somersault",duck:"Makes itself flat",doze:"Breathes slowly",munch:"Chews"},PICTURES=["gi\
ft","flower","egg","cookie","apple","heart","star","note","drop","snowball"],NOISES={step:"A foot comes down",patter:"Little feet, quickly",gallop:"A few heavy steps",hop:"Jumps of\
f",boing:"Bounces",thump:"Something heavy lands",knock:"Knocks",pop:"Pops up or out",whoosh:"Something quick goes by",flap:"Wings",slide:"Slides or drops, whistling",gulp:"Swallows",
slurp:"Drinks",tummy:"An empty stomach",snore:"Asleep",giggle:"Giggles in its own voice",squeak:"Squeaks in its own voice",splash:"Water",drip:"One drop",bubbles:"Under water",waves:"\
The sea",wind:"Wind",rustle:"Leaves or paper",page:"Turns a page",scribble:"Writes by hand",key:"One key",keys:"Typing",tick:"A clock",camera:"Takes a picture",bell:"A small bell",
gong:"A large one",clink:"Glass",clang:"Metal",twinkle:"Something magic",coin:"A coin",levelup:"A new level",fanfare:"Ta-da, on trumpets",tada:"Look at that",lose:"Didn’t work",aww:"\
What a pity",crowd:"People cheer",boo:"People don’t",whistle:"Whistles after somebody",drum:"A few beats",drumroll:"What is it going to be?",crack:"Something breaks",crumble:"And\
 falls apart",boom:"An explosion",fire:"Fire",crackle:"A small one",laser:"Pew",saber:"A sword made of light",ufo:"Not from here",engine:"An engine",horn:"A car",creak:"An old door",
scrape:"Something is pushed along",splat:"Something soft hits a wall",snow:"Steps in the snow",ice:"Skates",buzz:"A bee",moo:"A cow",baa:"A sheep"},TUNES=["heroic","funk","techno",
"surfrock","riff","waltz","ditty","west","lullaby","suspense","organ","strings","spy","march","monster","shanty","banana","disco","lofi","romance","savanna","montage","temple","bos\
sa","news","musicbox","toccata","opera","desert","magicshow","chase","arcade","accordion","dojo","space","tiptoe","choir","island","ragtime","snowtune","showdown"],PLACES={them:"Be\
side the other one","on-them":"On top of the other one","past-them":"On the other side of the other one",me:"Beside your mascot, for who: them","on-me":"On top of your mascot","pas\
t-me":"On the other side of your mascot",start:"Where it was at the beginning",left:"The left end",right:"The right end",middle:"The middle"},bad=(c,at4,text4)=>void c.problems.push(
{at:at4,text:text4,level:"error"}),tip=(c,at4,text4)=>void c.problems.push({at:at4,text:text4,level:"tip"}),show=v=>{let s=JSON.stringify(v)??String(v);return s.length>40?s.slice(0,
39)+"…":s},plain=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g," ").trim(),text2=(max=80,min=1)=>({check:(v,at4,c)=>{if(typeof v!="str\
ing")return bad(c,at4,`should be a text in quotes, not ${show(v)}`);let s=plain(v);return s.length<min?bad(c,at4,"is empty"):(s.length>max&&tip(c,at4,`is longer than ${max} letters\
, the rest is cut off`),s.slice(0,max))},schema:()=>({type:"string",maxLength:max}),says:`text, up to ${max} letters`}),number=(min,max,whole3=!1)=>({check:(v,at4,c)=>typeof v!="nu\
mber"||!Number.isFinite(v)?bad(c,at4,`should be a number, not ${show(v)}`):v<min||v>max?bad(c,at4,`is ${v}, but has to be from ${min} to ${max}`):whole3&&!Number.isInteger(v)?bad(c,
at4,`is ${v}, but has to be a whole number`):v,schema:()=>({type:whole3?"integer":"number",minimum:min,maximum:max}),says:`${whole3?"whole number":"number"} from ${min} to ${max}`}),
whole=(min,max)=>number(min,max,!0),yes={check:(v,at4,c)=>typeof v=="boolean"?v:bad(c,at4,`should be true or false, not ${show(v)}`),schema:()=>({type:"boolean"}),says:"true or fal\
se"},colour={check:(v,at4,c)=>typeof v=="string"&&/^#[0-9a-f]{6}$/i.test(v)?v.toLowerCase():bad(c,at4,`should be a colour like "#ffd45e", not ${show(v)}`),schema:()=>({type:"string",
pattern:"^#[0-9a-fA-F]{6}$"}),says:'colour like "#ffd45e"'},ID=/^[a-z][a-z0-9-]{0,30}$/,goodId=v=>typeof v=="string"&&ID.test(v)&&!(v in{}),id={check:(v,at4,c)=>goodId(v)?v:bad(c,at4,
`should be a short name in small letters, digits and dashes, like "big-hat", not ${show(v)}`),schema:()=>({type:"string",pattern:ID.source}),says:"short name: small letters, digits\
, dashes"};function closest(word3,list3){let far=(a,b)=>{let row3=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let next=[i];for(let j=1;j<=b.length;j++)next[j]=
Math.min(row3[j]+1,next[j-1]+1,row3[j-1]+(a[i-1]===b[j-1]?0:1));row3=next}return row3[b.length]},w=String(word3).slice(0,40),[best,n]=list3.filter(x=>typeof x=="string").map(x=>[x,
far(w,x)]).sort((a,b)=>a[1]-b[1])[0]||[];return n<=Math.max(1,Math.floor(w.length/3))?best:""}var maybe=(word3,list3)=>{let x=closest(word3,list3);return x?`. Did you mean "${x}"?`:
""},word=(list3,more="")=>({check:(v,at4,c)=>typeof v=="string"&&list3.includes(v)?v:bad(c,at4,`can't be ${show(v)}${maybe(v,list3)||(list3.length>30?". The guide has a list of the\
m":`. It has to be one of: ${list3.join(", ")}`)}`),schema:()=>({enum:list3}),says:more||list3.map(x=>`\`${x}\``).join(" ")}),list=(of,max,min=0)=>({check:(v,at4,c)=>Array.isArray(
v)?(v.length>max&&bad(c,at4,`has ${v.length} entries, ${max} is the most`),v.length<min?bad(c,at4,`needs at least ${min}`):v.slice(0,max).map((x,i)=>of.check(x,`${at4}[${i}]`,c)).filter(
x=>x!==void 0)):bad(c,at4,`should be a list in [ ], not ${show(v)}`),of:[of],schema:()=>({type:"array",items:of.schema(),maxItems:max,...min&&{minItems:min}}),says:`list of: ${of.says}`}),
some=(n,of,says4)=>({check:(v,at4,c)=>{if(!Array.isArray(v)||v.length!==n)return bad(c,at4,`should be ${says4}, not ${show(v)}`);let l=v.map((x,i)=>of.check(x,`${at4}[${i}]`,c));return l.
includes(void 0)?void 0:l},schema:()=>({type:"array",items:of.schema(),minItems:n,maxItems:n}),says:says4}),map=(of,max,key=id)=>({check:(v,at4,c)=>{if(!v||typeof v!="object"||Array.
isArray(v))return bad(c,at4,`should be names and values in { }, not ${show(v)}`);let keys2=Object.keys(v),out=Object.create(null);keys2.length>max&&bad(c,at4,`has ${keys2.length} e\
ntries, ${max} is the most`);for(let k of keys2.slice(0,max)){if(key.check(k,`${at4}.${k}`,c)===void 0)continue;let x=of.check(v[k],`${at4}.${k}`,c);x!==void 0&&(out[k]=x)}return out},
of:[of],schema:()=>({type:"object",additionalProperties:of.schema()}),says:`names, each with: ${of.says}`}),object=(fields,title)=>({fields,check:(v,at4,c)=>{if(!v||typeof v!="obje\
ct"||Array.isArray(v))return bad(c,at4,`should be ${title||"fields"} in { }, not ${show(v)}`);let out={},p=at4?at4+".":"";for(let k of Object.keys(v))!Object.hasOwn(fields,k)&&k!==
"$schema"&&!k.startsWith("//")&&tip(c,p+plain(k).slice(0,40),`is not a field here, so it does nothing${maybe(k,Object.keys(fields))}`);for(let[k,[type,,need]]of Object.entries(fields)){
if(!Object.hasOwn(v,k)){need&&bad(c,p+k,"is missing");continue}let x=type.check(v[k],p+k,c);x!==void 0&&(out[k]=x)}return out},schema:()=>({type:"object",properties:Object.fromEntries(
Object.entries(fields).map(([k,[type,about]])=>[k,{...type.schema(),description:about.replace(/`/g,"")}])),required:Object.keys(fields).filter(k=>fields[k][2]),additionalProperties:!1,
patternProperties:{"^//":{}}}),says:title||"fields"}),either=(...l)=>({check:(v,at4,c)=>{let x=l.find(([is])=>is(v));return x?x[1].check(v,at4,c):bad(c,at4,`should be ${l.map(y=>y[1].
says).join(", or ")}, not ${show(v)}`)},of:l.map(x=>x[1]),schema:()=>({anyOf:l.map(x=>x[1].schema())}),says:l.map(x=>x[1].says).join(", or ")}),isText=v=>typeof v=="string",isNumber=v=>typeof v==
"number",isOff=v=>v===!1,off={check:()=>!1,schema:()=>({const:!1}),says:"false"},steps={check:(v,at4,c)=>{if(!Array.isArray(v))return bad(c,at4,`should be a list of steps in [ ], n\
ot ${show(v)}`);if((c.deep=(c.deep||0)+1)>LIMITS.deep)return c.deep--,bad(c,at4,`is ${LIMITS.deep+1} lists deep, ${LIMITS.deep} is the most`);let out=[];return v.slice(0,100).forEach(
(x,i)=>{let p=`${at4}[${i}]`;if(!x||typeof x!="object"||Array.isArray(x))return bad(c,p,'should be a step like { "do": "wait", "ms": 500 }');if(typeof x.do!="string"||!Object.hasOwn(
STEPS2,x.do))return bad(c,`${p}.do`,`can't be ${show(x.do)}${maybe(x.do,Object.keys(STEPS2))||`. It has to be one of: ${Object.keys(STEPS2).join(", ")}`}`);let{do:what2,...rest}=x,
s=STEPS2[what2].type.check(rest,p,c);s&&out.push({do:what2,...s})}),v.length>100&&bad(c,at4,`has ${v.length} steps, 100 is the most`),c.deep--,out},schema:()=>({$ref:"#/$defs/steps"}),
says:"list of steps"},who=[word(["me","them"]),"`them` is the other one in a scene. Without it, it is your mascot"],place=either([isNumber,number(-400,400)],[isText,word(Object.keys(
PLACES))]),picture={...id,says:"name of a picture"},what={...id,says:"name of an animation or a state"},HEARD=[...WORDS,...Object.keys(NOISES)],heard=word(HEARD,"a word of its voic\
e or a noise"),cond=object({level:[whole(1,20),"From this level on"],mood:[word(["friends","rivals","neither"]),"How the two get along"],wears:[id,"It has this outfit on"],here:[id,
"This mascot is out as well"],hour:[some(2,whole(0,24),"two hours like [22, 6]"),"From this hour to that one, also over midnight"],season:[word(Object.keys(SEASONS)),"In this seaso\
n"],room:[whole(0,2e3),"So many drawn pixels free in front of it"],chance:[number(0,1),"So often, 0.5 is every other time"]},"conditions"),step=(about,fields)=>({about,type:object(
fields)}),STEPS2={play:step("Plays an animation to its end",{what:[what,"One of your animations, or a state. The other one only knows states",!0],or:[word(Object.keys(STATES),"a st\
ate"),"For `them`: this instead when it has no such animation"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],times:[whole(
1,20),"How often"],who}),keep:step("Starts an animation and goes on with the next step while it plays",{what:[what,"As in `play`",!0],or:[word(Object.keys(STATES),"a state"),"As in\
 `play`"],move:[word(Object.keys(MOTIONS)),"Moves the drawing as well"],rate:[number(.25,4),"How fast, 1 is normal"],who}),walk:step("Walks there",{to:[place,"A place, or how many \
drawn pixels forward",!0],who}),run:step("Runs there",{to:[place,"As in `walk`",!0],who}),jump:step("Jumps, up and down again where it is, or to a place",{to:[place,"As in `walk`"],
high:[whole(4,160),"How high, in drawn pixels"],who}),fly:step("Flies there. One that has no wings jumps",{to:[place,"As in `walk`",!0],who}),leave:step("Goes out of sight by the n\
earer side",{who}),return:step("Comes back in",{who}),turn:step("Turns round",{to:[word(["them","me","left","right","round"]),"Which way it looks then",!0],who}),wait:step("Waits",
{ms:[whole(0,1e4),"Thousandths of a second",!0]}),say:step("Says something in a bubble",{text:[either([isText,text2(120)],[Array.isArray,list(text2(120),20,1)]),"The words, or a li\
st to take one from",!0],ms:[whole(500,1e4),"How long it stays there"],who}),burst:step("Little squares fly off",{colours:[list(colour,12,1),"Which colours they have",!0],from:[word(
["head","middle","feet","front"]),"Where they come from"],count:[whole(1,40),"How many"],far:[whole(10,200),"How far they fly"],who}),throw:step("Throws a picture",{picture:[picture,
"What it throws",!0],at:[word(["them","me","ahead","up"]),"Where to"],count:[whole(1,12),"How many, one after another"],who}),show:step("Puts a picture there. It goes when the scen\
e ends",{picture:[picture,"What to show",!0],at:[word(["here","front","behind","above","left","right","middle"]),"Where"],ms:[whole(100,3e4),"How long it stays. Without it: to the \
end"],who}),shake:step("The ground shakes",{force:[whole(1,10),"How hard"]}),dark:step("Darkens the page behind them",{how:[number(0,.8),"0 is light again",!0]}),grow:step("Gets bi\
gger or smaller. It is back to normal when the scene ends",{size:[number(.4,2.5),"1 is normal",!0],ms:[whole(0,4e3),"How long that takes"],who}),little:step("Little ones of its own\
 come, do something and go again",{act:[word(["happy","jumping","working","resting"]),"What they do"],count:[whole(1,5),"How many"],ms:[whole(500,15e3),"How long they stay"]}),sound:step(
"Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the file. For what belongs to a drawing, use `sounds` of that animation",{what:[word([...HEARD,...TUNES],"a \
word of its voice, a noise or a tune"),"What is heard",!0],pitch:[number(.5,2),"Higher or lower, 1 is normal"],loud:[number(.1,1),"How loud. 0.8 without it"],who}),everybody:step("\
All who are free join in",{what:[word(["party","race","heroes","snow"]),"What they do",!0]}),repeat:step("Does some steps several times",{times:[whole(1,20),"How often",!0],steps:[
steps,"What",!0]}),all:step("Does several steps at the same time",{steps:[steps,"What",!0]}),"one-of":step("Takes one of several lists by chance",{lists:[list(steps,8,1),"The lists\
 of steps",!0]}),if:step("Only when something is so",{is:[cond,"All of these",!0],then:[steps,"What it does then",!0],else:[steps,"What it does otherwise"]})},point2=some(2,number(
-64,512),"two numbers like [24, 45]"),file={check:(v,at4,c)=>typeof v=="string"&&/^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(v)?v:bad(c,at4,`should be the name of a .png or .webp bes\
ide mascot.json, not ${show(v)}`),schema:()=>({type:"string",pattern:"\\.(png|webp)$"}),says:"name of a .png or .webp"},nth=(v,at4,c)=>/^(0|[1-9]\d{0,2})$/.test(v)?v:bad(c,at4,`sho\
uld be the number of a picture like "3", the first one is "0", not ${show(v)}`),animation=object({row:[whole(0,200),"Which row of the sheet, the top one is 0"],from:[whole(0,200),"\
The first column, when it isn’t 0"],frames:[either([isNumber,whole(1,60)],[Array.isArray,list(whole(0,400),120,1)]),"How many pictures, or their columns in the order they play, l\
ike `[0, 1, 2, 1]`. Without it: all that are drawn in the row"],fps:[number(1,30),"Pictures per second. 8 without it"],times:[list(whole(20,5e3),120,1),"How long each picture stays\
, in ms, instead of `fps`"],once:[yes,"Ends on its last picture instead of starting over"],intro:[whole(0,60),"So many pictures at the start play only once, such as taking somethin\
g out"],outro:[whole(0,60),"So many at the end play only once, such as putting it away"],speed:[number(.05,12),"For walking: drawn pixels it moves per picture, so the feet don’t sl\
ide"],for:[list(word(Object.keys(STATES)),40),"Moments it is used for, on top of the one it is named after"],name:[text2(40),"What it is called in lists"],head:[either([isOff,off],
[Array.isArray,list(point2,120,1)]),"Where the head is in each picture, for hats. `false`: no hat here"],neck:[either([isOff,off],[Array.isArray,list(point2,120,1)]),"The same for \
what goes round the neck"],hand:[either([isOff,off],[Array.isArray,list(point2,120,1)]),"The same for what it holds"],sounds:[either([isOff,off],[()=>!0,map(heard,60,{...whole(0,119),
check:nth})]),'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. Without it they are put where the mouth opens and the feet come down. `false`: s\
ilent']},"an animation"),goods={id:[id,"A name for the file",!0],name:[text2(40),"What people see",!0]},shop={rarity:[word(Object.keys(RARITY)),"Costs coins: 1, 2, 3, 5 or 8. Witho\
ut it, it is there from the start"],season:[word(Object.keys(SEASONS)),"A present once this season has begun"]},egg={play:[what,"One animation, when that is all"],steps:[steps,"Or \
several steps"]},TIE=["anyone","everybody","one-that-flies","one-that-hangs","a-heavy-one","a-light-one"],NEWER=["shock","soak","block","unplug"],GAMES={chase:"runs after somebody",
wake:"wakes whoever sleeps",fish:"steals a fish",lullaby:"sings somebody to sleep",tower:"they stand on each other",campfire:"lights a fire",fountain:"plays in the water",bath:"tak\
es a bath with somebody",ride:"gives them a ride",hat:"takes a hat",shock:"rubs its feet and gives somebody a shock",soak:"pours water on somebody, with an animation `pour`",block:"\
stands in the way, with an animation `block`",unplug:"cuts a cable, with an animation `snip`"},NEEDS={soak:"pour",block:"block",unplug:"snip"},EVENTS={done:"an answer is finished",
failed:"something went wrong",thanks:"the helpers are done",tap:"you click it",tickle:"you click it many times",waking:"it wakes up",full:"it has eaten well",hungry:"it is hungry",
growing:"it reaches a new level",hello:"it has just arrived",idle:"nothing is going on",arrives:"somebody else arrives",secret:"it watches somebody else’s easter egg"},when={check:(v,at4,c)=>{
let x=WHEN.check(v,at4,c);return x&&(x.count!==void 0&&x.of===void 0?bad(c,`${at4}.of`,"is missing: how often?"):["count","secrets","secretsOf","level","days"].some(k=>x[k]!==void 0)?
x:bad(c,at4,"says nothing it could be reached with"))},schema:()=>WHEN.schema(),says:"what has to be reached",get fields(){return WHEN.fields}},WHEN=object({count:[{check:(v,at4,c)=>typeof v==
"string"&&/^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,at4,`should be a counter like "tap" or "feed:apple", not ${show(v)}`),schema:()=>({type:"string"}),says:"counter"},
"`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `anim:<animation>`"],of:[whole(1,1e4),"How often"],secrets:[whole(1,60),"\
So many easter eggs found"],secretsOf:[list(id,60,1),"These easter eggs found"],level:[whole(2,20),"This level"],days:[whole(2,365),"So many days in a row"]}),types={bad,text:text2,
number,whole,yes,colour,id,word,list,some,map,object,either,steps},MASCOT=object({format:[whole(1,99),`The version of this format: ${FORMAT}`,!0],id:[id,"A name nobody else has. Pr\
ogress is kept under it, so don’t change it later",!0],name:[text2(24),"What it is called",!0],about:[text2(120),"One line about it"],by:[text2(60),"Who made it"],sheet:[object({
file:[file,"The picture with all animations",!0],cell:[some(2,whole(8,512),"width and height like [48, 48]"),"Size of one picture in the sheet"],shrink:[whole(1,8),"For large drawi\
ngs: 3 makes one pixel out of 3 by 3"],aseprite:[{check:(v,at4,c)=>typeof v=="string"&&/^[\w][\w .()-]{0,60}\.json$/i.test(v)?v:bad(c,at4,`should be the name of a .json, not ${show(
v)}`),schema:()=>({type:"string",pattern:"\\.json$"}),says:"name of a .json"},"The JSON that Aseprite exported with it. Every tag is an animation then, and `cell` and `row` aren’t \
needed"]},"the sheet"),"Where the drawings are",!0],feet:[point2,"Where it touches the ground, seen from the top left of a picture. Found by itself without it"],body:[some(2,whole(
4,512),"width and height like [36, 38]"),"How large the part is you can press. Found by itself without it"],faces:[word(["right","left"]),"Which way it looks in the drawings. `righ\
t` without it"],points:[object({head:[point2,"Where hats sit: the middle of the top of the head"],neck:[point2,"Where scarves sit"],hand:[point2,"Where it holds things"],mouth:[point2,
"Where food goes"]},"points"),"Places on the first standing picture. They move along with it; an animation can say it more exactly"],animations:[map(animation,80),"By name. `idle` \
and `walk` are needed",!0],pictures:[map(object({file:[file,"Another file. Without it, the sheet"],at:[some(4,whole(0,8192),"left, top, width, height"),"Which part of it"]},"a pict\
ure"),80),`Small pictures for things, food and outfits. Always there: ${PICTURES.join(", ")}`],sound:[object({voice:[word([...Object.keys(VOICES),"none"]),`How it talks: ${Object.entries(
VOICES).map(([k,v])=>`\`${k}\` ${v.about[0].toLowerCase()}${v.about.slice(1)}`).join("; ")}; \`none\` only makes noises. Without it, it gets one of them`],pitch:[number(-12,12),"Ha\
lf tones higher, or lower with a minus. 12 is twice as high"],speed:[number(.6,1.7),"How fast it talks, 1 is normal"],plays:[word([...INSTRUMENTS,"voice"]),"Its instrument when the\
y are a band. `microphone`: it is the singer. `voice` without it: it hums along"],enters:[word(TUNES),"The tune when it walks in and steals the show"]},"its sound"),"What it sounds\
 like. People switch sounds on in the settings"],nature:[object({weight:[word(["light","heavy","very-heavy"]),"What a heavy one lands on shakes, and the others go up in the air"],flies:[
yes,"Has wings. Needs an animation `fly`"],hangs:[yes,"Can hang from the top of the page, upside down"],sinks:[yes,"Stays at the bottom when the page is under water"],chased:[word(
["run","ignore","hide","hit-back"]),"What it does when somebody chases it"],steals:[number(0,1),"How often it walks off with somebody else’s thing"],starts:[map(whole(0,5),16,word(
Object.keys(GAMES),"a game")),`What it likes to start with the others, 1 to 5: ${Object.entries(GAMES).map(([k,v])=>`\`${k}\` ${v}`).join(", ")}. ${NEWER.map(k=>`\`${k}\``).join(",\
 ")} need version 1.2.0 of the plugin`]},"its nature"),"What it is like"],looks:[object({eyes:[list(some(4,whole(0,512),"left, top, width, height"),6,1),"Boxes round its eyes on th\
e first standing picture, a little larger than the eyes. What is inside moves towards the pointer"],ahead:[text2(40),"An animation for when the pointer is in front of it, instead o\
f moving the eyes"],up:[text2(40),"The same for above it"],down:[text2(40),"The same for below it"],behind:[text2(40),"The same for behind it. After a moment it turns round by itse\
lf"],quick:[whole(1,5),"How quick it is about it: 1 is slow, 5 is quick, 3 without it"],off:[yes,"It doesn’t care about the pointer"]},"how it looks"),"How it looks at the pointe\
r while it has nothing to do. Without it, it leans over a little and turns round. Needs version 1.2.0 of the plugin for more"],things:[list(object({...goods,picture:[picture,"What \
it looks like",!0],use:[what,"The animation when somebody clicks it"],steps:[steps,"Or several steps"],gives:[word(["snack","friend"]),"You get a snack, or a little one comes out"],
says:[yes,"It says one of its `sayings`"]}),16),"What it brings you. Without any: a present, a flower and an egg"],foods:[list(object({...goods,picture:[picture,"What it looks like",
!0],...shop}),16),"What it eats. Without any: a cookie and an apple"],outfits:[list(object({...goods,on:[word(["head","neck","hand","full"]),"Where it goes. One of each can be on a\
t once, `full` goes alone",!0],picture:[picture,"The hat, scarf or stick"],pin:[point2,"The spot of that picture which sits on the head, neck or hand"],behind:[yes,"Behind the body\
, such as a cape"],hero:[yes,"Its costume when they are heroes"],sheet:[file,"For `full`: the whole sheet again in other clothes, laid out the same"],auto:[yes,"`false`: it doesn’t\
 put this on by itself in its season"],...shop}),40),"Clothes"],colours:[list(object({...goods,swatch:[colour,"The dot in the list",!0],swap:[map(colour,64,colour),"Colours of the \
drawing and what they turn into",!0],...shop}),24),"Other colours for it"],sayings:[list(text2(120),60),"For things with `says`"],secrets:[list(object({...goods,hint:[text2(100),"W\
hat people read before they have found it",!0],...egg,on:[word(["wall","space"]),"Found by throwing it at the side of the window, or up out of it"],level:[whole(1,20),"From this le\
vel on"],wear:[id,"Only with this outfit on"],others:[word(["scared","laugh","dance"]),"How the others take it. They watch without it"],stolen:[object({by:[{check:(v,at4,c)=>TIE.includes(
v)&&v!=="everybody"||goodId(v)?v:bad(c,at4,`should be ${TIE.filter(x=>x!=="everybody").join(", ")}, or the name of a mascot, not ${show(v)}`),schema:()=>({type:"string"}),says:`${TIE.
filter(x=>x!=="everybody").map(x=>`\`${x}\``).join(" ")}, or the id of a mascot`},"Who can. `anyone` without it"],often:[number(0,1),"How often somebody does, when somebody is ther\
e. 0.5 without it"],nice:[yes,"It doesn’t mind"],steps:[steps,"What happens instead. `them` is who steals it",!0]},"another ending"),"Another ending: somebody walks in and steals\
 the show"]}),60),"Easter eggs: they happen by themselves now and then. Without any it gets three simple ones"],tricks:[list(object({...goods,...egg}),24),"What people can ask it f\
or, a button each"],when:[list(object({on:[word(Object.keys(EVENTS)),`When: ${Object.entries(EVENTS).map(([k,v])=>`\`${k}\` ${v}`).join(", ")}`,!0],of:[{check:(v,at4,c)=>typeof v==
"string"&&/^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(v)?v:bad(c,at4,`should be a mascot like "gus", or one of its easter eggs like "gus:flood", not ${show(v)}`),schema:()=>({
type:"string"}),says:"mascot, or `mascot:easter-egg`"},"For `arrives` and `secret`: only with this one"],often:[number(0,1),"How often, 0.5 is every other time. Always without it"],
if:[cond,"Only when all of this is so"],steps:[steps,"What it does",!0]}),40),"How it reacts to what happens"],together:[list(object({...goods,with:[{check:(v,at4,c)=>TIE.includes(
v)||goodId(v)?v:bad(c,at4,`should be one of ${TIE.join(", ")}, or the name of a mascot, not ${show(v)}`),schema:()=>({type:"string"}),says:`${TIE.map(x=>`\`${x}\``).join(" ")}, or \
the id of a mascot`},"Who with. `anyone` without it"],only:[word(["friends","rivals"]),"Only with those"],starts:[word(["me","them"]),"`them`: the others walk up and start it, such\
 as using something it offers"],often:[whole(1,5),"How much it likes to. 2 without it"],mood:[whole(-4,4),"What it does to how they get along: more than 0 makes friends"],if:[cond,
"Only when all of this is so"],steps:[steps,"What happens",!0]}),30),"Scenes with the others"],achievements:[list(object({...goods,how:[text2(100),"How to get it",!0],when:[when,"W\
hat has to be reached",!0]}),40),"On top of the ones everybody has"]},"a mascot"),LISTS=["things","foods","outfits","colours","secrets","tricks","together","achievements"],cost=(l=[])=>l.
reduce((n,x)=>n+1+(x.do==="repeat"?(x.times||1)*cost(x.steps):x.do==="all"?cost(x.steps):x.do==="one-of"?Math.max(0,...(x.lists||[]).map(y=>cost(y))):x.do==="if"?Math.max(cost(x.then),
cost(x.else)):0),0),inside=(l,at4,fn2)=>l.forEach((x,i)=>{let p=`${at4}[${i}]`;fn2(x,p),x.steps&&inside(x.steps,`${p}.steps`,fn2),x.lists?.forEach((y,k)=>inside(y,`${p}.lists[${k}]`,
fn2)),x.then&&inside(x.then,`${p}.then`,fn2),x.else&&inside(x.else,`${p}.else`,fn2)});function check(raw,{taken=[],known:known5=[],aseprite=!1}={}){let c={problems:[]},m=MASCOT.check(
raw,"",c);if(!m)return{mascot:null,problems:c.problems};m.format>FORMAT&&bad(c,"format",`is ${m.format}, this version knows ${FORMAT}. The mascot is newer than the plugin: update t\
he plugin`),taken.includes(m.id)&&bad(c,"id",`can't be "${m.id}", that is one of the built-in mascots`),m.sheet&&!m.sheet.cell&&!m.sheet.aseprite&&bad(c,"sheet.cell","is missing: h\
ow large is one picture, like [48, 48]?");let k=m.sheet?.shrink||1;for(let[i,n]of(m.sheet?.cell||[]).entries())n/k>LIMITS.cell&&bad(c,`sheet.cell[${i}]`,`is ${n}, the largest is ${LIMITS.
cell}. Add "shrink": ${Math.ceil(n/LIMITS.cell)} to make it smaller`);let A=m.animations||{};if(m.animations&&!aseprite)for(let x of["idle","walk"])!A[x]&&!c.problems.some(p=>p.at.
startsWith(`animations.${x}`))&&bad(c,`animations.${x}`,"is missing. Every mascot needs idle and walk");for(let[n,a]of Object.entries(A)){let p=`animations.${n}`,l=Array.isArray(a.
frames)?a.frames.length:a.frames;a.row===void 0&&!aseprite&&bad(c,`${p}.row`,"is missing: which row of the sheet?"),a.fps&&a.times&&tip(c,`${p}.fps`,'does nothing beside "times"'),
l&&a.times&&a.times.length!==l&&a.times.length!==1&&bad(c,`${p}.times`,`has ${a.times.length} entries, but there are ${l} pictures`);let most=l?l-1:119,late2=Object.keys(a.sounds||
{}).find(i=>i>most);late2&&tip(c,`${p}.sounds.${late2}`,`is never heard, the last picture is ${most}`),l&&(a.intro||0)+(a.outro||0)>=l&&bad(c,`${p}.intro`,"and outro leave nothing \
in between that could go on and on"),!Object.hasOwn(STATES,n)&&!Object.hasOwn(GROUPS,n)&&!a.for&&(a.own=!0)}for(let l of LISTS){let seen=new Set;m[l]?.forEach((x,i)=>{x.id&&seen.has(
x.id)&&bad(c,`${l}[${i}].id`,`"${x.id}" is there twice`),seen.add(x.id)})}let anims=[...Object.keys(A),...Object.keys(STATES)],pics=[...PICTURES,...Object.keys(m.pictures||{})],wear=(m.
outfits||[]).map(x=>x.id),anim=(x,at4)=>x&&!anims.includes(x)&&!aseprite&&bad(c,at4,`there is no animation "${x}"${maybe(x,anims)}`),pic2=(x,at4)=>x&&!pics.includes(x)&&bad(c,at4,`\
there is no picture "${x}"${maybe(x,pics)}`),outfit=(x,at4)=>x&&!wear.includes(x)&&bad(c,at4,`there is no outfit "${x}"${maybe(x,wear)}`),run2=(l,at4,them)=>{if(!l)return;!l.length&&
!c.problems.some(p=>p.at.startsWith(at4))&&bad(c,at4,"is empty");let n=cost(l);n>LIMITS.steps&&bad(c,at4,`comes to ${n} steps with everything that repeats, ${LIMITS.steps} is the m\
ost`),inside(l,at4,(x,p)=>{(x.who==="them"||[x.to,x.at].some(y=>typeof y=="string"&&y.endsWith("them"))||x.do==="if"&&x.is?.mood)&&!them&&bad(c,p,'speaks of "them", but nobody else\
 is in this. That works in "together"'),(x.do==="play"||x.do==="keep")&&(x.who!=="them"?anim(x.what,`${p}.what`):!Object.hasOwn(STATES,x.what)&&!x.or&&bad(c,`${p}.what`,`the other \
one may not have "${x.what}". Add "or" with a state everybody has, like "party"${maybe(x.what,Object.keys(STATES)).replace(". Did",", or did")}`)),(x.do==="throw"||x.do==="show")&&
pic2(x.picture,`${p}.picture`),x.do==="throw"&&(x.at||"ahead")===(x.who||"me")&&bad(c,`${p}.at`,"can't be the one who throws"),x.do==="if"&&outfit(x.is?.wears,`${p}.is.wears`),["wa\
lk","run","jump","fly","turn"].includes(x.do)&&typeof x.to=="string"&&new RegExp(`${x.who||"me"}$`).test(x.to)&&x.to!=="start"&&bad(c,`${p}.to`,`can't be "${x.to}" for ${x.who==="t\
hem"?"them":"your own mascot"}`)})};for(let way of["ahead","up","down","behind"])m.looks?.[way]&&!A[m.looks[way]]&&!aseprite&&bad(c,`looks.${way}`,`there is no animation "${m.looks[way]}\
"${maybe(m.looks[way],Object.keys(A))}`);let[cellW,cellH]=m.sheet?.cell||[];for(let[i,e]of(m.looks?.eyes||[]).entries())(!e[2]||!e[3]||cellW&&(e[0]+e[2]>cellW||e[1]+e[3]>cellH))&&bad(
c,`looks.eyes[${i}]`,e[2]&&e[3]?"goes past the edge of the picture":"needs a width and a height");let act=(x,at4,need=!0)=>{anim(x.play,`${at4}.play`),run2(x.steps,`${at4}.steps`),
need&&!x.play&&!x.steps&&!anims.includes(x.id)&&bad(c,at4,'does nothing: give it "play" or "steps"')};m.things?.forEach((x,i)=>{pic2(x.picture,`things[${i}].picture`),anim(x.use,`t\
hings[${i}].use`),run2(x.steps,`things[${i}].steps`)}),m.foods?.forEach((x,i)=>pic2(x.picture,`foods[${i}].picture`)),m.foods?.length&&m.foods.every(x=>x.rarity)&&bad(c,"foods","al\
l cost coins. One has to be there from the start"),m.outfits?.forEach((x,i)=>{let p=`outfits[${i}]`;pic2(x.picture,`${p}.picture`),x.id==="plain"&&bad(c,`${p}.id`,`can't be "plain"\
, that is what it wears without anything`),(x.on==="full"?!x.sheet&&!x.picture:x.on&&!x.picture)&&bad(c,p,x.on==="full"?'needs a "sheet" or a "picture"':'needs a "picture"'),x.sheet&&
x.on!=="full"&&tip(c,`${p}.sheet`,'is only for "on": "full"')}),m.colours?.forEach((x,i)=>x.id==="own"&&bad(c,`colours[${i}].id`,`can't be "own", that is the colour it is drawn in`)),
m.secrets?.forEach((x,i)=>{act(x,`secrets[${i}]`,!x.on),outfit(x.wear,`secrets[${i}].wear`),x.stolen?.by===m.id&&bad(c,`secrets[${i}].stolen.by`,"is the mascot itself"),x.stolen&&run2(
x.stolen.steps,`secrets[${i}].stolen.steps`,!0),x.stolen&&x.on&&tip(c,`secrets[${i}].stolen`,"does nothing: this one happens when you throw it")}),m.tricks?.forEach((x,i)=>act(x,`t\
ricks[${i}]`)),m.when?.forEach((x,i)=>{outfit(x.if?.wears,`when[${i}].if.wears`);let other2=["arrives","secret"].includes(x.on);x.of&&!other2&&tip(c,`when[${i}].of`,`does nothing f\
or "${x.on}"`),x.of?.includes(":")&&x.on==="arrives"&&bad(c,`when[${i}].of`,"should only be a mascot here"),run2(x.steps,`when[${i}].steps`,x.on==="arrives")}),m.together?.forEach(
(x,i)=>{outfit(x.if?.wears,`together[${i}].if.wears`),x.with===m.id?bad(c,`together[${i}].with`,"is the mascot itself"):x.with&&!TIE.includes(x.with)&&known5.length&&!known5.includes(
x.with)&&tip(c,`together[${i}].with`,`there is no mascot "${x.with}" here right now${maybe(x.with,[...known5,...TIE])}. The scene waits until it moves in`),x.starts==="them"&&x.with===
"everybody"&&bad(c,`together[${i}].starts`,`can't be "them" when it is with everybody`),run2(x.steps,`together[${i}].steps`,!0)}),m.achievements?.forEach((x,i)=>x.when?.secretsOf?.
forEach(y=>m.secrets?.some(s=>s.id===y)||bad(c,`achievements[${i}].when.secretsOf`,`there is no easter egg "${y}"`)));for(let k2 of Object.keys(m.nature?.starts||{}))NEEDS[k2]&&!A[NEEDS[k2]]&&
!Object.values(A).some(a=>a.for?.includes(NEEDS[k2]))&&!aseprite&&tip(c,`nature.starts.${k2}`,`needs an animation "${NEEDS[k2]}". Without one it never starts it`);m.nature?.flies&&
!A.fly&&!aseprite&&bad(c,"nature.flies",'needs an animation "fly"'),m.things?.some(x=>x.says)&&!m.sayings?.length&&bad(c,"sayings","is missing: one of the things says something");let files=[
...new Set([m.sheet?.file,...Object.values(m.pictures||{}).map(x=>x.file),...(m.outfits||[]).map(x=>x.sheet)].filter(Boolean))];return{mascot:c.problems.some(p=>p.level==="error")?
null:m,files,problems:c.problems,draft:m}}var TAU=Math.PI*2,MOVE_FPS=20,MOVE_FRAMES=28,MOVES={hop:t=>({up:9*Math.abs(Math.sin(t*TAU)),sy:1+.07*Math.cos(t*TAU*2),sx:1-.05*Math.cos(t*TAU*2)}),nod:t=>({turn:.075*Math.sin(t*TAU)}),
shake:t=>({side:Math.round(1.4*Math.sin(t*TAU*6))}),squash:t=>({sy:1-.24*hill(t)*Math.cos(t*6),sx:1+.15*hill(t)*Math.cos(t*6)}),droop:t=>({sy:1-.15*Math.sin(Math.min(1,t*1.4)*Math.
PI),turn:.05*hill(t)}),fall:t=>({turn:TAU/4*Math.min(1,t*2.2)**2}),getup:t=>({turn:TAU/4*(1-Math.min(1,t*1.5))**1.5}),grow:t=>({sx:1+.16*hill(t),sy:1+.16*hill(t)}),lean:t=>({turn:.2*
hill(t)}),spin:t=>({spin:TAU*t*t*(3-2*t),up:14*hill(t)}),duck:t=>({sy:1-.68*Math.min(1,t*5,(1-t)*5),sx:1+.16*Math.min(1,t*5,(1-t)*5)}),doze:t=>({sy:.93+.03*Math.sin(t*TAU),sx:1.03-
.015*Math.sin(t*TAU)}),munch:t=>({sy:1-.07*Math.abs(Math.sin(t*TAU*2)),sx:1+.04*Math.abs(Math.sin(t*TAU*2))})},mover=({W:W2,H:H3,fx,fy,faces,bw,bh})=>(src,{up=0,side=0,sx=1,sy=1,turn=0,
spin=0})=>{let out=new Array(W2*H3).fill(null),a=-(turn+spin)*faces,c=Math.cos(a),s=Math.sin(a),cy=spin?bh/2:0,lift=up+Math.abs(Math.sin(turn))*bw*.42;for(let y=0;y<H3;y++)for(let x=0;x<
W2;x++){let p=x+.5-fx-side,q=y+.5-fy+lift+cy,u=Math.floor((p*c-q*s)/sx+fx),v=Math.floor((p*s+q*c-cy)/sy+fy);u>=0&&v>=0&&u<W2&&v<H3&&(out[y*W2+x]=src[v*W2+u])}return out};var common=pack=>[{id:"first-secret",name:"First secret",how:"Find one secret",when:{secrets:1}},{id:"half-secrets",name:"Halfway there",how:"Find half of the secrets",when:{secrets:"\
half"}},{id:"all-secrets",name:"Nothing left to hide",how:"Find every secret",when:{secrets:"all"}},{id:"fed-1",name:"First meal",how:"Give one snack",when:{count:"feed",of:1}},{id:"\
fed-50",name:"Good cook",how:"Give 50 snacks",when:{count:"feed",of:50}},{id:"menu",name:"Tried everything",how:"Give every kind of snack",when:{each:pack.foods.map(f=>"feed:"+f.id)}},
{id:"things",name:"Show and tell",how:"Use every kind of thing it brings",when:{each:pack.things.map(t=>"item:"+t.id)}},{id:"tap-100",name:"Tickle fight",how:"Click it 100 times",when:{
count:"tap",of:100}},{id:"play-10",name:"Good throw",how:"Pass the ball 10 times",when:{count:"play",of:10}},{id:"wake-10",name:"Rude awakening",how:"Wake it up 10 times",when:{count:"\
wake",of:10}},{id:"crew-5",name:"Full house",how:"See five little helpers at once",when:{count:"crew",of:5}},{id:"answers-100",name:"A hundred answers",how:"Finish 100 answers toge\
ther",when:{count:"done",of:100}},{id:"party-5",name:"Party animal",how:"Be at 5 parties with the others",when:{count:"party",of:5}},{id:"friend",name:"Best friends",how:"Become fr\
iends with one of the others",when:{count:"friend",of:1}},{id:"stage",name:"Thank you, thank you",how:"Steal the show in somebody else's secret",when:{count:"stage",of:1}},{id:"pho\
to",name:"Everybody say cheese",how:"Be in 3 group photos",when:{count:"photo",of:3}},{id:"hidden",name:"Ready or not",how:"Be the last one found at hide and seek",when:{count:"hid\
den",of:1}},{id:"goals",name:"Top scorer",how:"Score 5 goals",when:{count:"goals",of:5}},{id:"bowled",name:"Did not see it coming",how:"Get bowled over by something big",when:{count:"\
bowled",of:1}},{id:"days-7",name:"Good company",how:"Meet on 7 days in a row",when:{days:7}},{id:"wardrobe",name:"Dressed for everything",how:"Try on every outfit that is there all\
 year",when:{each:pack.wear.map(w=>"wear:"+w.id)}},{id:"coins",name:"Finders keepers",how:"Bring you 10 coins",when:{count:"coin",of:10}},{id:"grown",name:"All grown up",how:`Reach\
 level ${MAX_LEVEL}`,when:{level:"max"}}],achievementsFor=pack=>{let later2=pack.wear.filter(w=>w.season||w.reward).map(w=>"wear:"+w.id);return[...common(pack),...pack.achievements||
[]].map(a=>a.when.each?{...a,when:{...a.when,each:a.when.each.filter(k=>!later2.includes(k))}}:a)};function reach(pack,own2,when2){let all2=pack.secrets.length;if(when2.count)return[
Math.min(own2.n[when2.count]||0,when2.of),when2.of];if(when2.each)return[when2.each.filter(k=>own2.n[k]>0).length,when2.each.length];if(when2.secretsOf)return[when2.secretsOf.filter(
k=>own2.secrets.includes(k)).length,when2.secretsOf.length];if(when2.secrets){let of=when2.secrets==="all"?all2:when2.secrets==="half"?Math.ceil(all2/2):when2.secrets;return[Math.min(
own2.secrets.length,of),of]}if(when2.level){let of=when2.level==="max"?MAX_LEVEL:when2.level;return[Math.min(levelOf(own2.xp),of),of]}return when2.days?[Math.min(own2.days,when2.days),
when2.days]:[0,1]}function collect(pack,own2){let fresh=pack.achievements.filter(a=>{if(own2.badges.includes(a.id))return!1;let[n,of]=reach(pack,own2,a.when);return n>=of});return own2.
badges.push(...fresh.map(a=>a.id)),fresh}var named=(pack,own2,x)=>Object.fromEntries(["name","hint","how"].filter(k=>x[k]).map(k=>[k,called(x[k],pack.name,own2.name||pack.name)])),
secretsOf=(pack,own2)=>pack.secrets.map(s=>({...s,...named(pack,own2,s),found:own2.secrets.includes(s.id),locked:(s.level||1)>levelOf(own2.xp)})),achievementsOf=(pack,own2)=>pack.achievements.
map(a=>{let[n,of]=reach(pack,own2,a.when),got=own2.badges.includes(a.id);return{...a,...named(pack,own2,a),got,n:got?of:n,of}}),watched=pack=>new Set(pack.achievements.flatMap(a=>[
a.when.count,...a.when.each||[]]).filter(k=>k?.startsWith("anim:")).map(k=>k.slice(5)));var COLOURS={k:"#17131f",w:"#ffffff",W:"#c9d1e8",h:"#8f97b5",H:"#5d6385",j:"#3a3d58",r:"#e8494f",R:"#a82a42",q:"#ff9db0",Q:"#d9668a",o:"#ff9238",O:"#c65a24",y:"#ffd34d",Y:"#d99526",
c:"#fff1c2",n:"#56c06a",N:"#2c8050",l:"#b0e86f",b:"#4a9df0",B:"#2a60b8",a:"#a6e2ff",v:"#9b74f0",V:"#5f3fae",u:"#d3bfff",m:"#a9683a",M:"#6d3f28",t:"#e3b277"},TILES={shared:["#46568c",
"#6b7db8","#303c66"],cobble:["#6a4f96","#9174c4","#49346c"],rollo:["#33784f","#56a673","#215338"],bruno:["#9a6540","#c78e5f","#6d4328"],gus:["#a04a60","#cf7487","#713043"],moby:["#\
23749a","#4aa3c8","#17506d"],brick:["#8a6a4a","#b8946c","#5f4630"],nimbo:["#3f4a8a","#6b78c0","#2a3262"],nook:["#5c5a63","#8a8792","#403e47"]},GOLD=["#ffd34d","#ffe48a","#d99526"],
ICONS={shared:{"first-secret":"106.4k19.k4qk17.kw5qk15.k3w5qk13.k2qw7qk12.k4qw5qk12.kwq5w2qwk11.k12wk10.k12wk10.k5wq6wk11.kqw5q2wqk12.k10qk12.k10bk13.k8bk15.k6qk17.k4qk19.4k","half\
-secrets":"106.4k19.k2nkWk17.kw2nk2Wk15.k3wnk3Wk13.k2nw2nk4Wk12.k4nyk2WhWk12.kyn3yk4Wk11.k6yk5Wk10.k6yk5Wk10.k5ynk2Wh2Wk11.kny3nk4Wk12.k5nk4Wk12.k5rkWh2Wk13.k4rk3Wk15.k3nk2Wk17.k2n\
kWk19.4k","all-secrets":"*31.k3.k3.k14.krk.krk.krk13.k2yk3yk2yk13.k9yk13.k9Yk10.c3.9k10.cwc3.k6yk11.c3.ky2c5yk14.ky2c5yk13.k2y2c4yYyk12.k2y2c5yYk12.k5yo3yYk12.k2oy5oyok12.k10ok12.k\
5oy4ok2.c9.k2yo5yoYk.cwc9.k7yYk3.c10.k6y2Yk15.k3y3Yk17.k3yYk19.4k","fed-1":"105.5k7.t9.2k5tk3.t11.k7tk14.kt3c5tk12.kt5c4t2k3.t7.k2t3c3tM3t3k7.k2tM6tM5tmk6.k2tM2t2M8tmk6.k5t2M6tMtmk\
6.k15tmk6.k10t2M2t2mk6.k2t2M6t2M2t2mk7.k12t2mk8.k4t3M5t2mk9.k9t3mk11.ktm4t4mk13.2k6m2k16.6k","fed-50":"59.3k19.2k3w2k16.k7wk13.2k9w2k10.k13wk8.k15wk6.k17wk5.k11w3W3wk5.k6wW2wWw3W3w\
k6.k5wW2wWw3W2wk8.k4wW2wWw3Wwk10.k3wW2wWw3Wk11.k8w3Wk11.k11Wk11.k8w3Wk11.k8w3Wk11.k11rk11.k11rk12.11k",menu:"107.2k21.k2yk20.k2yk18.2k4h2k15.kw4W3hk13.k3w5W2hk11.kW4w5W2hk9.khW4w5W\
3hk8.k2W4w6W2hk8.k2W4w6W2hk7.kh2W3w7W3hk6.kh3W2w7W3hk5.20k3.ky7c4y8Yk2.k12y8Yk3.20k",things:"53.5k4.2k12.k5rk2.k2yk10.k2rq4r3k2y3k8.k2rq3rk8yk7.k7rk6yk8.k7r2k4yk10.k5r2k2y2Y2yk10.2\
kW2k.kyY2kYyk11.kWk3.2k2.2k8.20k3.k3ck12Mk3ck2.k4ck11Mk3ck2.5ck7t3mk5c2.3c2k8t4m2k3c2.3k4t4M2t6m3k4.k4t4M2t6mk6.k10t6mk6.k10t6mk6.k10t6mk7.16k","tap-100":"34.y23.y4.y13.y8.y15.y26.\
2k21.k2wk20.k2wk15.3y2.k2w2k2.3y14.k4w2k16.2k2wW3w2k13.k2wkwWwW3wk12.k4wWwWwW2wk12.k3wWwWwW2wk13.k7w2Wk13.k7wWk15.k5w2Wk15.k5wWk17.6k","play-10":"107.7k16.k7rk14.krq5r2wk12.k2r2q4r\
2wWk11.k2rq4r2wWRk10.k7r2wWr2Rk9.k5r3wW2r2Rk9.k4r2w2W3r2Rk6.2c.k2r3wW5r2Rk4.2c4.k3wW5r2Rk11.kw2W5r3Rk10.c.k6r3Rk9.2c3.k7Rk8.2c6.7k17.c21.2c20.2c","wake-10":"59.2k16.6k2y6k9.k5y4k5y\
k7.k5y6k5yk6.k4yk6rk4yk6.k3yk8rk3yk7.kyk2r2w2h2w2rkyk9.k2r3wk4w2rk9.k2r4wk5w2rk8.k2r4wk6wrk8.k2rh3wk4whwrk8.k2rh3w4kwh2wk8.k2r12wk8.k2r12wk9.k2r10wk11.k2r2w2h4wk12.2k2r6w2k11.kh2k3\
r3w2khk9.khk2.6k2.khk9.k12.k","crew-5":"103.k8.2k11.2ky2k5.k2bk9.k5yk3.k4bk7.k7yk.k6bk6.kyk2yk2yk.kbk2bkbk6.kyk2yk2yk.kbk2bkbk6.k7y3k6bk7.3k2y2k3rk2b3k8.k2n2k6r2k3vk6.k4nk6rk5vk4.k\
5nkrk2rk2rk4vk4.knk2nk2rk2rk2r2k2vkvk3.knk2nk8r2k2vkvk3.k5nk7rk5vk3.k5nk6rk5vk5.k4n2k5rk5vk6.k2nk2.k2r2k.k3vk8.2k4.2k4.3k","answers-100":"76.16k7.k16wk5.k18wk4.k18wk4.k2w2n2w3nw3n2\
wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwn2wN2wk4.k3wn2wnwnwnwnwN3wk4.k2w3nw3nw3n2wN2wk4.k18wk4.k18wk4.k18wk5.k16Wk7.2k5w9k9.k4wk18.k2w2k19.kwk22.k","party-5":"\
58.4k17.a.k4yk18.k4yk18.k4yk3.2l8.2q3.6k3.2l8.2q3.k4vk17.ky5vk16.k3y3vkw15.k5yvk15.k7yvk2.2o6.2a2.k2v5yvk2.2o9.k2r3v4yvk12.k4r3v2yvk12.k7r3vk11.kv9r2vk10.k3v9rk9.k5v8rvk8.k7v7rk9.1\
4k",friend:"60.2k3.2k16.k2qk.k2qk14.k4qk4qk12.k2qw8qk11.k11qk11.k10qQk7.2k3.2k7qQk7.k2rk.k2rk5qQk7.k4rk4rk3qQk7.k2rw8rkqQk8.krw9rkQk9.k10rR2k10.k10rRk12.k8rRk14.k6rRk16.k4rRk18.k2r\
Rk20.kRk22.k",stage:"51.18k5.k18rk4.k18rk4.k18Rk4.k2rRyjy2j2y2jyjyR2rk4.k2rRr3j4H3jrR2rk4.k2rRr3j4H3jrR2rk4.k2rRr2j2H2y2H2jrR2rk4.k2rRr2j2H2y2H2jrR2rk4.k2rRrj8yjrR2rk4.k2rRrjH6yHjr\
R2rk4.k2rRrj2H4y2HjrR2rk4.k2rRr2H2y2Y2y2HrR2rk4.k4r2HyY2HYy2H4rk4.k2rj12Hj2rk4.k2rj12Hj2rk4.k2r14y2rk4.k2j14y2jk5.18k",photo:"90.c13.8k.cwc11.k8hk.c12.k8hk10.18k5.k7h4k7hk4.k6hk4Wk\
6hk4.k2H2rHk2W2B2WkH2y2Hk4.k4Hk2W2a2B2Wk2y2Hk4.k4HkWB2ak2BWk4Hk4.k4HkWB4kBWk4Hk4.k4HkW2B2k2BWk4Hk4.k4Hk2W4B2Wk4Hk4.k5Hk2W2B2Wk5Hk4.k6jk4Wk6jk4.k7j4k7jk5.18k",hidden:"81.6k17.kn2l3n\
k3.2q9.3kl6n2kqyq8.k12nk2q7.knl7n2l3nk7.knl14nk6.k16nk6.k3n10k3nk6.k3nk3w2k3wknlnk5.k2nlnkw4kw3k2nlnk4.knl2nkw4kw3k5nk2.k5n10k5nk2.k20nk2.kN5nN6nN6nk3.knN2nNnN4nNnN2nNnk4.k18Nk5.k1\
6Nk7.16k",goals:"81.6k16.2kw4kw2k13.k4w2h4wk11.k5w2h5wk9.k6w2h6wk7.k7w2h7wk6.3k4w4k4w3k6.3kh2w6k2wh3k5.4kw2h6k2hw4k4.4k2w8k2w4k4.3k4w6k3wW3k5.k5wh4kh3w2Wk6.k5wh5whw3Wk6.k3wkh6whk3W\
k7.5k6w5k9.5k3wW5k11.4k5W3k13.2k2w4W2k16.6k",bowled:"63.2k17.y3.k2w2k15.y3.k4wk9.y5.y2.k4wk10.y4.y2.k4wk11.y6.k2r2wk12.y5.k2w2rk7.2y.5k3.k3wWwk8.k3b2Bk.k4w2Wk7.k2bk3bB2k4w3Wk5.k3bk\
bkb2Bk4w3Wk4.k6bk2b2Bk3w3Wk4.k3bk5b2Bk2w3Wk5.k9b2Bk2w3Wk5.kB7b3Bk2w3Wk5.kB7b3Bk2w2Wk7.k2B3b4B3kw2Wk8.k7Bk3.3k10.k5Bk18.5k","days-7":"55.2k6.2k13.k2hk4.k2hk10.3k2h6k2h3k7.k2rk2hk4rk\
2hk2rk6.k2rk2hk4rk2hk2rk6.k3r2k6r2k3rk6.k16rk6.k16wk6.k4w7B5wk6.k4w7B5wk6.k8w3B5wk6.k7w3B6wk6.k6w3B7wk6.k6w3B7wk6.k6w3B7wk6.k16wk6.k16Wk6.k16Wk7.16k",wardrobe:"35.3k20.k3wk18.kw2kw\
k19.3kwk19.k2wk18.8k14.2kbB4aBb2k11.k4bB2aB4bk8.2k5bB2aB5b2k5.k8b2B8bk3.k13b3B4bk3.k12b3B3bk5.k11b3B3bk5.k2b12w2bk7.kb12wbk9.k9b3Bk10.k9b3Bk10.k9b3Bk10.k9b3Bk10.k9b3Bk11.12k",coins:"\
57.6k17.k6yk15.ky2c5yk.c11.ky2c3Y2yYycwc10.k2y2c2Y3yYkc10.ck4y2Y3yYk12.k4y2Y2y2Yk12.k4y2Y2y2Yk12.k4y2Yy3Yk13.kyY2y4Yk11.9k2Yk11.k3c6y2k12.k9y8k6.k8Yk3c5yk4.kc9k8Yk4.k3c6yk8yk4.k9Yk\
8Yk4.k9Yk8Yk5.9k.8k",grown:"*55.10k13.k7y3Yk10.3ky2c4y3Y3k7.k4y2c2y2w3Y3yk6.k4y2cy4w2Y3yk6.k2yky2cy4w2Yk2yk6.k2yky2c2y2w3Yk2yk6.k2yky2c4y3Yk2yk7.k9y3Y2yk8.k9y3Y2yk9.3k6y2Y3k12.k6y2\
Yk15.2k4y2k17.k4yk18.k4yk16.3k4y3k13.k10yk12.k10Yk12.k10Yk13.10k"},cobble:{movies:"66.3k15.6k3jk8.6k3j2w3jwk5.3k3j2w3j2w4jwk4.k2w3j2w4j2w3j2wk4.kw4j2w3j2w3j3k5.kw3j2w3j6k8.k3j15k5.\
4k15jk4.k18jk4.k18jk4.k3j8h4y3jk4.k11j4y3jk4.k3j5h3j4y3jk4.k11j4y3jk4.k18jk4.20k4.20k5.18k","lava-10":"84.o18.y3.3o16.3r2.oyo16.3r2.oyo16.3r3.o39.13k10.ko8y4o4k6.k13ok3hk5.k13o2k2h\
k5.k2h2o3h2oh3H2Vkhk5.k2h2o6h3H2Vkhk5.k2h2o6h3H2Vkhk5.k10h3H2k2hk5.k5h2o3h3Hk3hk5.k5h2o3h3H4k6.k10h3Hk9.k10h3Hk10.13k","marsh-5":"37.k5.2kmk12.2kWk3.k2mk11.2k4W3km2k11.k3w3Wk2mk12.\
k4w4W2k14.k4w3Wtk14.kt4wW2tk14.2k2tw5tk11.2k2mk3tm2tk11.k2m3k3mt2k11.km2k3.kt2k14.k5.2k17.k3.kok3.k12.kok2.k2ok.kok11.k2o2k4ok3ok9.k4ok8ok9.k5o4y5ok9.k3o6y3ok10.k3o6y3ok11.k3o4y3ok\
13.10k","pebble-5":"64.4w22.w22.w22.4w16.3w22.w22.3w17.7k15.2k5W2h2k12.k9W2hk10.k11W2hk8.k5W5h2W3hk6.khWhkhk3hkhk5hk5.k4hk5hk6hk5.k2hq9hq4hk6.k14hHk8.kH11hHk10.k2H7h2Hk12.2k7H2k15.\
7k","cairn-3":"82.4k19.k4Wk17.k6Wk16.k6Wk17.k4h2k16.kh4k2hk14.k9hk14.k7hk14.3k5H2k13.k3W5k2Wk11.k12Wk10.k2W8h2Wk11.k10hk11.5k4h5k9.k5h4k5hk7.k16hk6.k16hk7.k14Hk9.4k6h4k14.6k",thrown:"\
44.2k19.3k2rk15.3k2r2ork4.w8.2k3r3ork13.k3r2o2york8.u3.k2r2o3yo2rk10.2k2ro4y2ork10.k2ro6yo2rk9.5k5y2o2rk8.k3W2hk3y2o2rk8.k6Whky2o3rk7.k7W2hk2o2rk7.k3WH2WhHW2hk3rk7.k4W4hH2hk2rk8.k3\
W8hkrk9.kh2W8hkrk9.kh2W2H5hH2k11.k8hH2k5.w7.k2H3h2Hk16.kh3Hhk6.u11.5k"},rollo:{hats:"51.8k2.8k5.k8a2y8qk4.k8a2y8qk5.8k2H8k13.k2Hk18.2ky2ky2k14.2kq6yr2k11.krqr6yr2bk10.krqr6yr2bk9.k\
rq2r6yr3bk8.k3r8y3bk7.k4r8y4bk6.k4r8y4bk6.k4r8y4bk6.2k3r8y3b2k5.k18Bk4.k18Bk5.18k",hat:"39.k15.3k3.2kwk3.k9.k3wk.k3wk.2kvk8.k3wk.kwqw2k2vk9.kwqwk.kwqwk.kvk9.kwqwk.kwqwk.kvk9.kwq2w2\
kwqwk.kvk9.kw2qwkw2qw2kvk7.18k5.k3H12k3Hk4.k3H12k3Hk5.3k12j3k8.k12rk10.k12rk10.k12rk10.kj2H9jk10.kj2H9jk10.kj2H9jk10.kj2H9jk10.kj2H9jk11.12k","coffee-10":"79.w4.w19.w4.w18.w4.w17.w\
4.w39.13k10.kw11MW3k7.k10w3Wk2wk6.k10w3Wk2wk6.k5w3n2w3WNkwk6.k4w5nw3WNkwk6.k4w5nw3WNkwk6.k4w5nw3Wk2wk6.k5w3n2w3Wk2wk6.k10w3W3k7.k10w3Wk10.k9w2Wk12.11k","fish-1":"28.w23.w23.w23.w23\
.w8.2k13.w5.3k2bk12.w4.k5bk5.k6.w4.3k3bk4.kBk5.w3.k4bB2bk2.k2Bk5.w2.k5aBa2b2k3Bk5.w.kb2w4aB3b4Bk5.wk2bkw4bB3b4Bk5.wkh7bB3b4Bk5.hkhb6aB3b4Bk6.hk7aB2ab4Bk8.k5aB3a2k3Bk9.k4aB2ak2.k2Bk\
10.7k4.kBk22.k","fish-huff-5":"35.khk21.khk21.khk21.khk14.r.r4.khk4.r.r8.r5.khk5.r8.r.r4.kWk4.r.r9.2k3.kWk15.k2w2k.kW3k5.k6.k5wk2wk2w2k2.kwk4.k6wk2wk2wkw2k2wk3.k2w2k3wk2wk2wkwk3wk3\
.k2w2k15wk3.k19wk3.k7wk2Wk2WkW2k2Wk3.k7Wk2Wk2WkW2k2Wk4.k6Wk2Wk2W2k2.kWk5.2k2W2k.2k.2k5.k8.2k",colours:"105.6k16.2k6t2k13.k4t3b3tk11.k5tbwb4tk9.k2tn3t3b5tk7.k2tw2n7t3vmk6.k2t2n8tvwv\
tk5.k13t3vtmk4.k17tmk4.k2t3r12tmk5.ktrwr11tmk6.kt3r2t3yt3k2tmk7.k5tywyt3ktmk9.km3t3y3t2mk11.k2m5t3mk13.2k6m2k16.6k"},bruno:{"baths-10":"78.a10.wa10.awa9.2a10.3a2.5k2.2a11.a2.k5wk13\
.4k7w3k9.k14wk7.k16wk6.k5w9a2wk5.kmk4wak3ak3a2w2k4.k2t5kt3kt5ktk4.k4tm3tm3tm5tk4.k18hk4.k4tm3tm3tm5tk4.k4tm3tm3tm5tk4.k18hk4.k4tm3tm3tm5tk4.k4tm3tm3tm5tk5.18k","tea-10":"81.w5.w16.\
w5.w18.w5.w17.w5.w16.w5.w36.18k5.k2w14l2wk4.k18wk5.k12b4Bk6.k12b4Bk6.k2bwbw2bwbw2b4Bk7.k2bw4bw3b3Bk8.k11b3Bk9.k10b2Bk11.k9bBk13.k8Bk14.k8Bk15.8k","pups-5":"81.6k16.2k6M2k13.k10Mk11\
.k4M4k4Mk9.kMkM2k.k.3k3Mk8.2km4kmkM4kMk7.kMk5tk6mkMk6.kMk2tk2tk3mk2mkMk6.2k2m4tk5m2M2k6.18k5.k18ck4.k18tk5.k16tk6.k2t2m2t2m2t2m2tmtk6.k16tk6.k2m2t2m2t2m2t2m2tk6.k16tk6.k16tk7.16k",
"sit-5":"111.2k21.k2Mk11.9k2MqMk9.k9m4Mk8.km8t6mk6.k16mk5.k3M15mk4.k4M14mk4.kMk3M2m5k6mk4.kMk3M3mw2k6mMk4.k5M3mw2k6mMk4.k5M12mMk4.k6M6m2q3mMk4.kM6k5m2q2m2Mk4.k6M9m3Mk5.k4M7m5Mk7.k3\
M3m8Mk9.14k",thrown:"57.6k16.2k6W2k13.k3W4B3Wk11.k2Ww3B2M2B2Wk9.kWBw4B2M4BWk7.k2Ww9m2B2Wk6.kWw3m5t3m2BWk5.k2WwM10m2B2Wk4.kWBMjM10m2BWk4.kWBMjM2m3k5m2BWk4.kWB3M2mw2k4mM2BWk4.k2W3M9m\
MB2Wk5.kW4M4m2q2mMBWk6.kW5k3m2qm2M2Wk7.k4M6m2MBWk9.k3M4m3M2Wk11.12k11.k12Wk10.k3h2rh3n3hk10.k12hk11.12k",movies:"35.2k21.k2yk20.kcyk19.k4yk18.kc3yk12.6kyc4y6k5.k18yk5.18k7.2k2a3k2y\
k2a4k9.ka4k2yka4k10.6k2y6k11.k10yk11.k4y4k4yk10.k4yY2yY4yk9.k3y2Yy2ky2Y3yk8.k2yYy2k2.2kyY2yk8.k2Y2k6.2k2Yk9.2k10.2k",furs:"45.k11.5k6.ktk8.2k5h2k2.2k2tk7.k2h5k2h2khk2tk6.kh2k5.3k2h\
2tk7.khk7.k5hk5.3kh8k2q3hk5.k2q8wk4qhk6.k9qk5q2k6.k10qk3qkqk7.kW2q2W2q2Wqkqkhk8.kW2q2W2q2W2qk2hk8.kW2q2W2q2W2qQ2hk8.kW2q6W2qQ2hk8.kW2q6W2qQ2hk8.kW2q6W2qQ2hk8.k9W2qQ2hk8.k9h5Hk8.k9h\
5Hk8.k9h5Hk9.14k",hats:"85.k20.3ky3k16.k6yYk14.k7y2Yk13.k7y2Yk12.k8y3Yk11.k8y3Yk11.k11rk8.4k11r3k5.k18yk4.k18Yk5.18k8.k2yk19.k4yk16.2k6r2k13.k10yk12.k10Yk13.10k"},gus:{"honk-25":"4\
6.y20.k.y12.2k5.2kok10.3k2w2k.2k3ok9.k6w2k5ok9.k5wk6ok9.k4wk2wk3o2y.2y7.k4wk2wko2k11.k7wkO2k12.k5w2Wk3O2k10.k5wWk6O2k9.k4w2W2k6Ok8.k4w2Wk.3k2Ok9.k4w2Wk4.2k2.y7.k4w2Wk9.y6.k4w2Wk15.\
k8rk14.k8rk15.k4w2Wk16.k4w2Wk16.k4w2Wk17.6k","shoes-5":"172.6k17.k6wk16.k6wrk15.k7rk15.k6rwrk14.k7rwr4k10.k8rw4r2k8.k14rwk7.k6R7r3wk6.k6R6r5wk5.k6R6r5wk4.k18wk4.k18wk4.k18Wk5.18k",
"eggs-5":"84.k22.kyk19.2k2y2k17.k6yk15.k8yk14.k8yk13.k2yk4yk2yk12.k2yk4yk2yk12.ko3y2o3yok11.k.ky2k3y3k11.kwk.k2wkyk2wk11.kwk.k2wkyk2wk.k9.k2wk4wk3wWkwk9.k8wqw2Wk10.k2wq6w3Wk11.k8w2\
Wk13.k3wq2w2Wk15.k2w4Wk17.6k","keys-5":"58.4k19.k4yk14.c2.k6yk15.k8yk.c12.k2y4kyYk13.k3yk2.ky2Yk13.k2y4k2Yk14.k6y2Yk15.k3y3Yk17.kY2yY2k18.k5yk12.c4.k5yk17.k2y3k2.c15.k2y2Yk16.8k13.\
3k8m3k9.k3m8M3mk7.k8Mt7Mk5.k4Mt8Mt4Mk3.k8Mt11Mk3.20k",thrown:"26.9kh10k3.k7hHhk4hH5hk2.k7hHkyk3hH5hk2.k3hk3hHkyk3hH2hk2hk2.k2hky2khHk2yk2hH2kykhk2.k3hk2y2k3ykh2k3ykhk2.k3Hk6y3k4yk2\
Hk2.k3hHk2y3k3wk3yk2hk2.k3hHkyk4w2Wk2ykH2hk2.k3h2kyk2wkw3WkykH2hk2.kh2ky2k2o3k3Wk2y2khk2.2k2yk4owkw3Wk4y2k2.kH2ky2k2o3w2Wk6yk2.k3h2kyk4w2Wk3y4k2.k5h2k4wWk2y2k3hk2.k5hky5k3yk4hk2.k5\
hk10yk3hk2.k4hk5yk5yk3hk2.k4Hk3y2kH2k3yk3Hk2.k4hky2k5h2kyk3hk2.k5hk9hk4hk3.20k",trouble:"28.2k21.k2Wk5.5k10.k2Wk4.k5wk8.kw3Wk2.k7wk2.k4.kw3Wk.k9w4k3.kw3W15k4.kw3W4kbw9k4.kw3W4kbw9k\
4.kw3W16k3.4kW2k2ok8w2k4.k3mk4ok4w3Wk6.kmtmk4ok4w3Wk6.k3m5k5w2Wk7.k3mk3.k5w2Wk7.k3mk3.k5w2Wk8.3k4.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk15.k5w2Wk16.7k",feathers:"35.k22.kvk15.2\
k3.kvuvk5.2k6.kWw2k.kvu2vk2.2koyk5.kW3wk2vu3v2k2oyok5.kwW2wk2vu3v2k2oyok5.kwW2wk2vu3vk2oy2ok5.kwW2wk2vu3vk2oyok6.k2wWwk2vu2vk2oy2ok6.k2wWwk2vu2vk2oy2ok6.k3wWk2vuvk2oy3ok7.k2wWwkvuv\
k2oy2ok9.kwWwkvu2vky2ok11.kwW2kuv2kyok13.2kW5kok14.kW2kuky2k16.kWkukyk17.kWkukyk18.kWuyk19.kWuyk20.kuyk21.2k",hats:"105.6k15.3k2wk3w3k11.k4wkyk2w3Wk9.k4wk3ykw4Wk7.k5w2ky2kw5Wk6.k4w\
kykykyk5Wk5.k6wk3ykw6Wk5.k6w3k2w5Wk6.k11w5Wk7.k14wk8.k14Bk8.k14Bk8.k13y2k8.k12BkBk9.12kBkBk19.kBkBk20.kBkBk19.kB2k21.k"},moby:{"spout-25":"53.2k2.2k2.2k13.kwa2k2w2kawk12.kak2a2w2ak\
ak12.ka3k2w3kak11.kak2.k2ak2.kak10.kak2.kwak2.kak11.k3.k2ak3.k4.2k10.k2ak6.2k2bk9.k2ak5.k4bk8.7k3.k4bk6.2kb6a3k5bk5.k3b7abk5bk4.k17bk4.k3bk14bk4.k3bk5W8bk5.kb11W5bk5.5k10Wkbk7.2k11\
Wk.k10.2k7W2k15.7k","krill-10":"51.k6.5k11.krk3.2kqr3q2k10.krk.k3qr3qrqk8.k.kr2k3qr3qr2qk6.kr2k2qk3qr2qr3qrk6.k2r9qr2qr2qk6.2k4qkr2k3qr3qk8.3kr2k2.kqr4qk11.k4.kq5rk16.k5qk8.16k7.k1\
6ck6.k16ck6.k12y4Yk6.k12r4Yk7.k11y3Yk9.k10y2Yk11.k9yYk13.k8Yk15.8k","bottles-5":"42.kmk20.k3mk18.k5mk16.knk5m15.k3nk3mk13.2k5nkmk12.2kn2k5nk12.knlcn2k3nk11.2knl3cN2knk11.k2nl3c3N2k\
10.2kn2l4c4Nk9.k2nl2cm2c4Nk9.k2nl4cmc4Nk9.knl3cm2c4Nk10.k2ncm2cmc3Nk11.k2n2cm2c4Nk11.k3n2cmc3Nk13.k3nc4Nk15.k7Nk16.k5Nk18.5k","clams-5":"56.k.4k.k14.2kuku2vuku2k11.kv4u2v4uvk9.k2uv\
3u2v3uv2uk8.k2uv3u2v3uv2uk7.k4uv2u2v2uv4uk5.kv4uv2u2v2uv4uvk4.kuv4uv4kv4uvuk4.ku6k4w6kuk5.k5jk4wk5jk6.k4jk3w2Wwk4jk6.kj4Qk2w2Wk4Qjk6.7k2w2W7k5.k3uv3u4k3uv3uk4.k4uv3u2v4uv3uk5.k3uv3\
u2v3uv3uk7.k3uv2u2v3uv2uk9.k2uv2u2v2uv2uk11.3k2u2v2u3k15.6k",hats:"83.2k21.k2yk20.k2yk19.ky2jyk14.2k2.ky2jyk2.2k9.k2y2ky3wjy2k2yk8.kyj2y5w3yjyk7.ky4jwkwkw5jyk6.ky4j5w5jyk6.ky5j3w6j\
yk5.ky6jwjw7jyk4.ky16jyk4.k18jk3.k20yk2.k20yk3.20k",bath:"103.4k19.k4yk17.ky2c3yk15.k2y3k3yk12.4ky3k3yk11.k4okyk4yk7.k3.k4ok6yk6.kyk3.k3Ok6y4k.2k2yk4.4k10yk4yk6.k16yk5.k8y5Y3yk5.k8\
y6Y3yk5.k9y5Y3yk5.k5y9Y3yk6.ky14Yk8.k13Yk10.2k9Y2k13.9k",thrown:"37.2k21.k2y2k18.u.k3y2kw8.w9.6k18.k4b2k10.5k2.k4b2k8.2k5b2k5bkyk6.k13bk2yk5.k2bk11bk3yk4.k2bk10bk4yk4.k2b7W3bk5yk5.\
k9Wbk6yk6.2k5W3k7yk8.6k8yk12.2k8yYk7.5k9yYk7.k13y2Yk6.w.k11y2Yk10.2k4y5Y2k13.2k3y2Y2k3.u13.5k",inside:"26.20k3.2k9wk9wk2.kRk4wk2wkRk2w2k4wk2.kRk3w2kwkR2kwkRk3w2k2.k2Rk2wkRkRkw2k3Rk\
2w2k2.k2Rkwk3RkM2wk3RkwkRk2.k3Rk3RkWM3wk3Rk2Rk2.k6Rk2WM4wk5Rk2.k5Rk3WM4wk5Rk2.k4Rk4WM5wk4Rk2.k3Rk5WM6wk3Rk2.k3R6kM7k3Rk2.k2Rk14tk2Rk2.kR2Qk13mkQRk2.kR2Qk12mk2QRk2.kR3Qk11mk2QRk2.kR\
Qkqk10mkqkQRk2.kRkwkq10kqkwkRk2.kRk2wk10qk3w2k2.2k3wk10qk3w2k2.2k4wk8qk5wk3.20k",kinds:"129.6k16.2k6r2k13.k3r4o3rk11.k2r8o2rk9.k2r3o4y3o2rk7.k2r2o8y2o2rk6.kr2o2y6n2y2ork5.k2r2oy3n2\
v3ny2o2rk4.6kn6vny5k4.k5w9k4wk3.k10wk9wk2.k7bw4bw7bk2.k3ba3ba3ba3b2a3bk2.kb2ab3ab3ab3a2b2abk2.k20Bk2.k20Bk3.20k"},brick:{"click-25":"32.w3.w3.w16.w2.w3.w18.kw2.w17.2kok2.k15.2k3ok.\
kok13.k5ok.k2ok12.kot2ok2.k3ok10.kot3ok.k5ok9.kot2ok2.k6ok7.kot3ok.k7ok7.kot2o2k.k7ok6.kot5ok8ok6.k16ok6.k16ok6.k16ok6.k15ok7.k15ok7.k14Ok8.k14Ok8.k13Ok10.13k","lump-5":"141.o9.3k1\
9.2k3o4k5.o8.k3ot5ok13.ko5t3ok12.k2o5t4ok4.o6.k3o3t4oO2k10.k11oOo3k7.k11oO2oOok5.k15oO2ok5.k7o7O2ok6.k4o12Ok6.k3o13Ok7.k2o12Ok9.2ko9O2k12.2ko5O2k16.6k","bricks-10":"56.7k16.k7yk15.\
k7yk15.k7yk14.2k7Y2k12.k11yk12.11k13.k9qk13.k9rk13.k9rk13.k9Rk13.k9Rk9.19k4.k9qk9qk3.k9rk9rk3.k9rk9rk3.k9Rk9Rk3.k9Rk9Rk4.9k.9k","cactus-5":"81.5k18.k3n2Nk17.k3n2Nk.3k13.kncn2N2k3nk\
8.3k.k3n2N2kncnk7.k3n2k3n2N2k3nk7.kncn2kncn2N5nk7.k3n2k3n2N5nk7.k8n2N3n2k8.k7nc2N3k11.2k6n2Nk15.3k3n2Nkr.r12.9k3r11.k10ork11.k11ok11.k11Ok12.k9Ok13.k9Ok13.k9Ok14.9k",hats:"82.4k19.\
k4yk17.2k4y2k15.k3cw4yk13.ky3c6yk11.ky5c6yk10.ky4cw6yk9.k2y5c7yk8.k3y3c8yk8.k3y3c8yk6.20k3.k20yk2.k20yk2.k20Yk2.k20Yk3.20k",thrown:"38.8k15.k3rR4rk14.k3rR4rk14.k3rR4rk14.k3rR4rk14.\
k3rR4rk2.2w.8k.k8Rk4.k8o2k5rR2rk4.k8o2k5rR2rk4.k2ok2ok2o2k5rR2rk2.2wk2ok2ok2o2k5rR2rk4.k8o2k8Rk4.k8O2k3rR4rk4.k8O2k3rR4rk2.2w.8k.k3rR4rk14.k3rR4rk14.k8Rk14.k5rR2rk14.k5rR2rk14.k5rR\
2rk14.k5rR2rk15.8k",museum:"35.2k20.2k2c2k17.k6ck14.2k8c2k11.k12ck8.2k14c2k5.k18tk3.k20tk3.20k5.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ct\
k.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk6.k2ctk.k2c2tk.k2ctk5.20k3.k20ck2.k20tk2.k20tk3.20k",glazes:"79.10k13.k9wWk12.k2wa6wWk13.k3a5wWk13.k3a5wk14.k3a5wk13.k2wa6wWk1\
2.k9b2Wk10.k10b2Wk9.k11w3Wk8.k11w3Wk8.k2wb3wb3wb3Wk9.k2wbwbwbwbw3Wk9.k3wb3wb2w2Wk10.k10w2Wk10.k10w2Wk11.k9BWk13.k8wk15.k6wk17.6k"},nimbo:{"drizzle-25":"36.k20.3kW3k16.k5w2Wk14.k7w2\
Wk11.2kW7w3Wk9.k4W5w5Wk7.k16Wk5.k18Wk4.k18Wk4.k18Wk5.k16hk7.k14hk9.14k35.a4.a4.a13.a4.a4.a12.a4.a4.a13.a3.ba3.ba17.b4.b17.b4.b18.b4.b","cookies-10":"55.5k17.2k5t2k14.k9tk12.k11tk10\
.k7t2M4tk9.k3t2M2t2M2tmtk8.k4t2M7tmtk7.k13t2mk7.k13t4k6.k7t2M3tk4nk5.k3t2M2t2M2tkn2l3nk5.k2t2M5tkn5l2nk4.k8tkn6lw2nk4.k2tm4tkn5lw3nk5.k2t4mknlw3lw3nk6.2kt3mk2nlwlwl3nk8.5k3nlw5nk13\
.k8nk15.k6nk17.k4nk19.4k","plant-5":"34.4k19.k4yk17.k6yk15.k8yk14.k3y2m3yk14.k2y4m2yk14.k3y2m3yk14.k8yk13.3k6yk13.k3nk4y5k9.k5n4k5nk9.k5nN7nk10.5kNnk5nk10.13k10.k12ok10.k12ok11.k10\
Ok12.k10Ok12.k10Ok13.k8Ok14.k8Ok15.8k","pad-5":"57.y.y.y19.5y65.10k12.2k10u2k9.k14uk7.k3v2k5v2k4vk6.k2vk2w2k2vk2rk3vk6.kvk5wkvk2r2k2vk6.kvk5wk2v3kykvk6.k2vk2w2k5vkykvk5.k4v2k8vk3vk\
4.k18vk4.k6v6k6vk4.k6vk5.k5vk4.k5vk6.k5vk5.2k2vk8.k2v2k8.2k10.2k",hats:"32.8k15.k8jk14.k8jk14.k8jk14.k8jk14.k8jk14.k8rk12.3k8r3k9.k14jk9.14k10.3k5a3b3k9.k2b10k2bk7.k2b12k2bk5.k3b3k\
2a2k2a3k3bk4.k3b3k2a2k2a3k3bk4.k3b3k2a2k2a3k3bk5.k2b12k2bk7.k2b10k2bk9.k12bk11.12k",thrown:"33.5k17.2k3w2W2k14.k7w2Wk11.3k7w2W4k7.k3W7w6Wk5.k6W3w9Wk3.k20Wk2.k20Wk2.k20Wk3.k6W6k6Wk5\
.k4Wk3n2Nnk4Wk7.5k3n2Nn5k12.k3n2Nnk13.4k3n2Nn4k9.k7n2N5nk9.2k5n2N4nk12.k4n2N3nk14.k3n2N2nk16.k2n2Nnk18.k3nk20.knk22.k",retro:"27.16k7.k4b9W3bk6.k4b5W2j2W4bk5.k4b5W2j2W5bk4.k4b5W2j2\
W3b3Bk3.k4b5W2j2W3b3Bk3.k4b5W2j2W3b3Bk3.k4b9W3b3Bk3.k16b3Bk3.k16b3Bk3.k16b3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b2w9h2w3Bk3.k3b13w3Bk3.k3b13w3Bk3.k3b2w7h4w3Bk3.k3b13w3Bk3.k3b13w3\
Bk3.k3b13w3Bk4.19k",skies:"54.3k19.2k3y2k16.ky3c3yk14.ky5c3yk13.k7c2yk12.ky7c3y3k9.ky7cy2k3W2k7.k2y5cykW3w3Wk7.k2y3c2kW5w3Wk6.k4yk4W3w4Wk7.k2yk13Wk7.2k15Wk7.k16Wk6.k16Wk7.k14hk9.k1\
3hk10.5k2y6k12.a2.3y2.a15.a2.4y.a14.a2.4y.a20.y22.y"},nook:{"pies-10":"61.w17.w5.w.w16.w3.w3.w15.w7.w17.4k16.4k4t4k11.kt4c2Rc4tk9.k2c2R2c2R2c2R2tk7.k3t2R2c2Rct2R3tk6.k3t2R6t2R3tk5.\
2k16t2k4.kW2k12t2kWk5.k2h3k6t3k2hk6.k5h6k5hk7.k14hk8.k14hk9.k12hk10.k12hk11.12k","rings-25":"29.13k10.k2t9m2Mk9.k2t9m2Mk9.k2ty7my2Mk9.k2t9m2Mk9.k2t9m2Mk9.k2t3m4k2m2Mk9.k2t2mk4ykm2M\
k7.w.k2tmk6yk2Mk.w5.w.k2tk6yYykMk.w5.w.k2tk3yqr2yYkMk.w5.w.k2tk2y4ryYkMk.w5.w.k2tk3y2ry2YkMk.w5.w.k2tk5y3YkMk.w7.k2tmky5Yk2Mk9.k2t2mky3Ykm2Mk9.k2t3m4k2m2Mk9.k2t9m2Mk9.k2ty7my2Mk9.k\
2t9m2Mk9.k2t9m2Mk10.13k","mats-5":"103.4k2.4k13.k4o2k4ok12.k4o2k4ok12.k4r2k4rk12.k4r2k4rk10.3k4r2k4r3k7.k2tk4r2k4rk2tk6.k2mk4r2k4rk2mk5.k3mk5rk5rk2mk4.k3mk5rk6rkmk4.k2mqk5wk5wrkmk3\
.k3mqtk4r2k4rk3mk2.k2m2q2t4k2t4k2q2mk2.k2m16q2mk2.m20Mm2.22m2.22k","garden-5":"36.k21.2ky2k18.k5yk17.k2yw2yk13.3k.k2yw2y4k9.k3q2k5yk3bk7.k2qw2q2k3yk2bw2bk6.k2qw2qk.kN2k2bw2bk7.k3qk\
2.kNk.k3bk9.kNk3.kNk2.kNk10.kNk3.kNk2.kNk10.kNk3.kNk2.kNk10.kNk3.kNk2.kNk8.3kN5kN4kN3k5.k3ok5ok4ok3ok4.k18ok4.k18Ok4.k18Ok4.k18Ok4.k18Rk5.18k",hats:"32.8k15.k8jk14.k8jk14.k8jk14.k8\
jk14.k8rk13.2k8r2k11.k12jk10.k12jk11.12k13.2k7h2k11.2k11hk9.k14h2k5.2k17Hk3.k2H16w2Hk3.2k6w4k6w2k5.k6w4k6wk6.k6w4k6wk6.k6w4k6wk6.k6W4k6Wk7.16k",thrown:"103.11k8.5k8w3hk6.k4ak8w3hk7\
.5k3w4kw3hk6.6k3w4kw3hk6.5ak3wk2hkw3hk6.6k3wk2hkw3hk7.5k3w4kw3hk6.k4ak3w4kw3hk7.5k3w4kw3hk12.k2H4k2H2k13.k2Hk2.k2Hk14.k2Hk2.k2Hk15.2k4.2k12.16k7.k16nk6.k16Nk6.k16Nk7.16k",shell:"74\
.20k3.k20hk2.k2hrhyhn13hk2.k20hk2.k20jk2.k20jk2.k3jl16jk2.k4jl8j4w3jk2.k5jl7j4w3jk2.k4jl8jw2kw3jk2.k3jl9jw2kw3jk2.k7j5ljw2kw3jk2.k13jw2kw3jk2.k13jw2kw3jk2.k20jk2.k20jk2.k20jk3.20k",
painted:"41.kmtk19.kmtk19.kmtk19.kmtk19.kmtk10.10kmt2k9.k10y2k2yk8.k2W5qW3v3Wk8.k2W5qW3v3Wk9.19k5.k3W7h2Hk5ok4.k3W7h2Hk5ok4.k3W7h2Hk5ok4.k3W7h2Hk5nk4.k3W7h2Hk5nk4.k3W7h2Hk5nk4.k3W7\
h2Hk5bk4.k3W7h2Hk5bk4.k3W7h2Hk5bk4.k3W7h2H6k6.12k"},unknown:{unknown:"129.6k17.k6wk15.k8wk14.k3w2k3wk15.3k.k3wk18.k3wk18.k3wk19.k2wk21.2k21.k2wk20.k2wk21.2k"}};var LATER=["#5c6173","#787d8f","#424656"],LATER_GOLD=["#969bac","#b4b9c8","#6e7384"],N=24,own=(o,k)=>o&&Object.hasOwn(o,k)?o[k]:void 0,find=(pack,id3)=>own(own(ICONS,pack),id3)||own(
ICONS.shared,id3);var grey=hex=>{let[r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)),l=.16+(r*.3+g*.59+b*.11)/255*.62;return"#"+[235,240,255].map(v=>Math.round(l*v).toString(16).padStart(2,"0")).
join("")};function badge(pack,id3,got=!0){let runs4=find(pack,id3)||ICONS.unknown.unknown,gold=runs4[0]==="*",px=[],tile=got?own(TILES,own(own(ICONS,pack),id3)?pack:"shared")||TILES.
shared:LATER,rim=got?GOLD:LATER_GOLD;gold&&(runs4=runs4.slice(1));for(let[,n,c]of runs4.matchAll(/(\d*)(\D)/g))for(let i=0;i<(+n||1);i++)px.push(c);let at4=(x,y)=>{let c=px[y*N+x]||
".",corner=Math.min(x,N-1-x)+Math.min(y,N-1-y);return corner<2?"":c!=="."?got?COLOURS[c]:grey(COLOURS[c]):x&&y&&x<N-1&&y<N-1&&corner>2?tile[0]:gold?x+y<14?rim[1]:x+y<30?rim[0]:rim[2]:
x+y<N-1?tile[1]:tile[2]};return{w:N,h:N,px:Array.from({length:N*N},(_,i)=>at4(i%N,i/N|0))}}function draw(pack,id3,got){let{px}=badge(pack,id3,got),paths=new Map;for(let y=0;y<N;y++)
for(let x=0,w;x<N;x+=w){let c=px[y*N+x];for(w=1;x+w<N&&px[y*N+x+w]===c;)w++;c&&paths.set(c,`${paths.get(c)||""}M${x} ${y}h${w}v1h-${w}z`)}let body=[...paths].map(([c,d])=>`<path fi\
ll="${c}" d="${d}"/>`).join("");return`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 ${N} ${N}" shape-renderi\
ng="crispEdges">${body}</svg>`)}`}var made=new Map;function icon(pack,id3,got=!0){let key=`${pack}:${id3}:${got?1:0}`;return made.has(key)||made.set(key,draw(pack,id3,!!got)),made.
get(key)}var ROWS=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],INK={k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},N2=ROWS.
length,COIN={w:N2,h:N2,px:[...ROWS.join("")].map(c=>INK[c]||null)},coinIcon=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"\
 viewBox="-1 -1 ${N2+2} ${N2+2}" shape-rendering="crispEdges">${COIN.px.map((c,i)=>c?`<path fill="${c}" d="M${i%N2} ${Math.floor(i/N2)}h1v1h-1z"/>`:"").join("")}</svg>`)}`;var SAID={moment:"hm",thinking:"hm",writing:"scribble",tool:"key",subagents:"hm",calling:"call",thanks:"happy",compacting:"rustle",waiting:"call",done:"happy",failed:"sad",asleep:"\
snore",bedtime:"yawn",waking:"yawn",tap:"laugh",tickle:"laugh",drag:"effort",shaken:"scared",woozy:"hm",kick:"effort",hungry:"tummy",full:"happy",growing:"levelup",hello:"hello",meet:"\
hello",goodbye:"hello",give:"pop",take:"effort",coin:"coin",party:"happy",scared:"scared",faint:"sad",revive:"effort",leap:"effort",hero:"call",slip:"slide",shout:"call",snubbed:"a\
ngry",wet:"angry",robbed:"sad",peek:"hm",pour:"splash",block:"angry",snip:"clink",music:"part",fly:"flap",swim:"bubbles",work:"scribble",read:"page",sleep:"snore",happy:"happy",sad:"\
sad",fall:"scared",jump:"effort",wave:"hello",eat:"gulp",chase:"angry",hide:"scared",stomp:"thump"},SILENT=["idle","quiet","ready","sing","air","land"],SOFT=["idle","quiet","thinki\
ng","writing","tool","subagents","compacting","asleep","moment"],PACES=["walk","run","carry","sneak","flee","chase"],MOVED={hop:[[0,"hop"],[.5,"step"]],spin:[[0,"whoosh"],[.95,"ste\
p"]],fall:[[.45,"thump"]],munch:[[.25,"gulp"],[.75,"gulp"]]};function auto(shots,{name:name2,also=[],floor,heavy:heavy3=!1}){let out={},n=shots.length,set=(i,what2)=>out[(i%n+n)%n]??=
what2,word3=SAID[name2]??SAID[also.find(s=>SAID[s])]??(PACES.includes(name2)||SILENT.includes(name2)?"":"hm");if(word3){let differs=shots.map(s=>s.mouth.reduce((sum,c,i)=>sum+(c!==
shots[0].mouth[i]),0)),most=Math.max(...differs);set(most>2?differs.indexOf(most):0,word3)}if(["fly","swim","walk","run","carry"].includes(name2))return out;let up=shots.map(s=>s.bottom<
floor-2);if(up.includes(!0)&&up.includes(!1))for(let i=0;i<n;i++)up[i]&&!up[(i+n-1)%n]&&set(i,"hop"),!up[i]&&up[(i+n-1)%n]&&set(i,heavy3?"thump":"step");else if(PACES.includes(name2)){
let low=shots.map(s=>s.top),down2=low.flatMap((y,i)=>y>low[(i+n-1)%n]&&y>=low[(i+1)%n]?[i]:[]);for(let i of down2.length?down2:n>1?[0,n>>1]:[0])set(i,"step")}return out}function moved(state,move,frames2){
let out={};SAID[state]&&state!=="eat"&&(out[state==="music"?0:2]=SAID[state]);for(let[t,what2]of MOVED[move]||[])out[Math.round(t*(frames2-1))]??=what2;return out}var shifted=(k,pitch,speed)=>{
let up=2**(pitch/12);return{...k,chip:(at4,d,f,o)=>k.chip(at4/speed,d/speed,Array.isArray(f)?f.map(([t,x])=>[t,x*up]):f*up,o)}},voiceFor=id3=>{let l=Object.keys(VOICES);return l[[...id3].
reduce((n,c)=>n*31+c.charCodeAt(0)>>>0,7)%l.length]};function speech(id3,{voice:voice2=voiceFor(id3),pitch=0,speed=1,plays="voice",enters:enters2}={}){let v=VOICES[voice2],key=`${v?
voice2:"none"}/${pitch}/${speed}/${plays}`;if(!v)return{key,plays,enters:enters2,make:{},words:[]};let say2=(w,p=pitch,s=speed)=>k=>v.make[w](shifted(k,p,s));return{key,plays,enters:enters2,
voice:voice2,hello:"hello",little:"little",tone:v.tone+pitch,sing:v.sing,make:{...Object.fromEntries(WORDS.map(w=>[w,say2(w)])),little:say2("happy",pitch+7,speed*1.35)}}}var INK2={k:"#2b2433",r:"#e2495b",R:"#a82c47",p:"#ff8fa8",y:"#ffd45e",Y:"#d99526",w:"#ffffff",c:"#f1e3c4",g:"#6fbf5a",G:"#3f8449",b:"#6cc4ec",B:"#3f86c0",o:"#c98647",O:"#8a5428"},picture2=(...rows)=>{
let w=Math.max(...rows.map(r=>r.length));return{w,h:rows.length,px:rows.flatMap(r=>[...r.padEnd(w,".")].map(c=>INK2[c]||null))}},PICS={gift:picture2("..kk.kk..",".kyykyyk.","..kyyy\
k..","kkkkkkkkk","krrryrrrk","kkkkykkkk","krrryrrrk","krrryrrRk","krrryrRRk","kkkkkkkkk"),flower:picture2("..kkk..",".kpppk.","kppyppk","kpyyypk","kppyppk",".kpppk.","..kgk..",".kk\
gkk.","kGkgkGk",".kkgkk.","..kgk.."),egg:picture2("...kkk...","..kwwck..",".kwwwcck.",".kwbwcck.","kwwwwbcck","kwwwwwcck","kwbwwwcck","kcwwwbcck",".kccccck.","..kkkkk.."),cookie:picture2(
"..kkkkk..",".kooooOk.","kookooook","koooookOk","kokooooOk","kooookoOk","koookooOk",".koooOOk.","..kkkkk.."),apple:picture2("....kk...","...kGk...",".kkkOkkk.","krrrOrrRk","krwrrrr\
Rk","krwrrrrRk","krrrrrrRk","krrrrrRRk",".krrrRRk.","..kkkkk.."),heart:picture2(".kk...kk.","krrk.krrk","krwrkrrrk","krrrrrrRk","krrrrrrRk",".krrrrRk.","..krrRk..","...kRk...","...\
.k...."),star:picture2("....k....","...kyk...","...kyk...","kkkyyykkk","kyyyyyyYk",".kyyyyYk.","..kyyYk..",".kyyYyYk.",".kyYkkYk.",".kkk..kk."),note:picture2("...kkkkk","...kbbbk",
"...kbkbk","...kbkbk","...kbkbk",".kkkbkbk","kbbbkbbk","kbbBkbBk",".kkk.kk."),drop:picture2("...k...","..kbk..","..kbk..",".kbbbk.",".kwbbk.","kbwbbBk","kbbbbBk",".kbbBk.","..kkk.."),
snowball:picture2(".kkkk.","kwwwbk","kwwwbk","kwwbbk","kbbbbk",".kkkk.")},pair2=(at4,a,b=a)=>({at:at4,shots:[picture2(...a),picture2(...b)]}),PLAYED={accordion:pair2("hand",[".kkkk\
kkkkkkkkkk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kbRkbBbBbkRRRk..",".kwRkbBbBbkRRyk..",".kkkkkkkkkkkkkk.."],["kkk\
kkkkkkkkkkkkk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kbRkbBbBbBbkRRRk.","kwRkbBbBbBbkRRyk.","kkkkkkkkkkkkkkkk."]),guitar:pair2(
"hand",["...............kk","..............kOk","....kkk......kOk.","..kkoookk...kOk..",".koooooookkkOk...",".koookkooOOOk....","koookwwkOOkk.....","kooowOOwook......","koookwwkook\
......","koooOkkoook......",".kooooooOk.......","..kkooOkk........","....kkk.........."]),trumpet:pair2("mouth",["....k...k....kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyy\
yyk","k.kYkkkkkkYkyyk","..kYk.....Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"],["......k......kk","....k.k.k...kyk","k..kkkkkkkkkyyk","kyyyyyyyyyyyyyk","k.kYkkkkkkYkyyk","..kYk.....\
Ykyyk","...kYYYYYYk.kYk","....kkkkkk...kk"]),tuba:pair2("mouth",[".....kkkkkkk....","....kyyyyyyyk...",".....kYyyyYk....","......kYyYk.....","kk....kyYYk.....","kykkkkkyYYkkk...","\
.kyyyyyyYYyyyk..","..kkkykkkkkkyyk.","....kyk.k.k.kyk.","....kyk.k.k.kyk.","....kyykkkkkyYk.",".....kyyyyyyYk..","......kkkkkkk..."]),microphone:pair2("mouth",["..kkkk.",".kwbbbk",
".kbBbBk",".kBbBBk",".kkkkk.","kRRk...","kRk....","kk....."]),drums:pair2("floor",[".kkkkkk..................","kyyyyyYk.................",".kkkkkk......kk..........","...k........\
kok..........","...k.......kok...........","...k......kok....kk......","...k..kkkkkkkkkkkok......","...k.kwwwwwwwwwwwwwk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk....\
.","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k.k.k.kk.......kk......."],[".kkkkkk..................","kyyyyy\
Yk.........kk......",".kkkkkk.........kok......","...k...........kok.......","...k..........kok........","...k..kk......kk.........","...k..kokkkkkkkkkk.......","...k.kwwwwwwwwwwww\
wk.....","...k.krkkkkkkkkkkkRk.....","...k.krrrrrwwwrrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrwwwwwrrRRk.....","...k.krrrrrwwwrrrRRk.....","..kkk.kkkkkkkkkkkkk......",".k\
.k.k.kk.......kk......."]),keys:pair2("floor",["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kwkwwkwkwkwwkwkwwkwwk","kwwwwwwwwwwwwwwwwwwwk","kkkkkkkkkkkk\
kkkkkkkkk","...kk...........kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","\
......kk.....kk......"],["kkkkkkkkkkkkkkkkkkkkk","kBBBBBBBBBBBBBBBBBBBk","kwkwwkwkwkwwkwkwwkwwk","kbkwwkwkwkwbkwkwwkwwk","kbbwwwwwwwwbwwwwwwwwk","kkkkkkkkkkkkkkkkkkkkk","...kk.....\
......kk...","....kk.........kk....",".....kk.......kk.....","......kk.....kk......",".......kk...kk.......","........kkkkk........",".......kk...kk.......","......kk.....kk......"]),
marimba:pair2("floor",["....rr................","....rrk...............",".....kok......rr......","......kok....krr......",".......kk...kok.......","kkkkkkkkkkkkkkkkkkkkkk","koOkoO\
koOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........kk..",".kkk.......\
.......kk..",".kk...............kk.."],["..............rr......",".............krr......","......rr....kok.......","......rrk..kok........",".......kok.kk.........","kkkkkkkkkkkkkk\
kkkkkkkk","koOkoOkoOkoOkoOkoOkoOk","koOkoOkoOkoOkoOkoOkoOk","kkkkkkkkkkkkkkkkkkkkkk",".kwk.kwk.kwk.kwk..kk..",".kwk.kwk.kwk.kkk..kk..",".kwk.kwk.kkk......kk..",".kwk.kkk..........k\
k..",".kkk..............kk..",".kk...............kk.."])},larger=(p,k)=>k<2?p:{w:p.w*k,h:p.h*k,px:Array.from({length:p.w*p.h*k*k},(_,i)=>p.px[Math.floor(i/(p.w*k)/k)*p.w+Math.floor(
i%(p.w*k)/k)])},MARKS={thinking:[picture2(".....",".....","w...."),picture2(".....",".....","w.w.."),picture2(".....",".....","w.w.w"),picture2(".....",".w...","w.w.w")],writing:[picture2(
"...rr","..yyr",".yyy.","cyy..","kc..."),picture2("....rr","...yyr","..yyy.",".cyy..","wkc...")],tool:[picture2(".b.b.","bBBBb",".BwB.","bBBBb",".b.b."),picture2("b.b.b",".BBB.","b\
BwBb",".BBB.","b.b.b")],asleep:[picture2("ww.",".w.","ww."),picture2("....ww",".....w","....ww","ww....",".w....","ww....")],waiting:[picture2("yy","yy","yy","..","yy"),picture2("w\
w","ww","ww","..","ww")],failed:[picture2(".b.","bbb","bwb",".b."),picture2("...",".b.","bbb","bwb",".b.")],hungry:[PICS.cookie],singing:[PICS.note,picture2("...kk....","...kyk...",
"...kykk..","...kyYk..",".kkkk....","kyyyk....","kyyYk....",".kkk.....")],tap:[picture2("r.r","rrr",".r."),picture2("r.r","rrr","rrr",".r.")],done:[picture2("..y..","..y..","yywyy",
"..y..","..y.."),picture2(".....","..y..",".ywy.","..y..",".....")]},mirrored=p=>({...p,px:p.px.map((_,i)=>p.px[i-i%p.w+p.w-1-i%p.w])});var TALKS=/^(happy|done|tap-)/,TALK=24,Little=class{constructor(world,pet,{look:look2=0,x=pet.x,surface=pet.key,sink=1,below=!1}={}){Object.assign(this,{world,pet,pack:pet.pack.little,
look:look2,x,surface,sink,below,side:0,pace:1,lift:0,back:0,size:1,dir:-1,state:"resting",opts:{},left:1/0,f:0,seen:-1,start:now(),moves:[],alive:!0,done:null}),this.canvas=el("can\
vas","pxm-little",world.layer),this.canvas.onclick=()=>{world.touched=now(),this.onclick?this.onclick():this.lift===0&&!this.leaving&&this.hop()},world.littles.add(this)}get cell(){
return cellOf(this.world.unit,this.pack.scale)}get ground(){return this.world.surface(this.surface)}set(state,opts={},loops=1/0){return this.done?.(),this.done=null,Object.assign(this,
{state,opts,start:now(),seen:-1,left:loops===1/0?1/0:loops*this.pack.total(this.look,state)}),this}play(state,loops=1,opts){return this.set(state,opts,loops),new Promise(ok=>{this.
done=ok})}tempo(pace){let t=now();this.start=t-(t-this.start)*this.pace/pace,this.pace=pace}over(ms,fn2){return new Promise(ok=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,
fn:fn2,ok}),this.world.wake?.()})}get aside(){return!this.below&&!this.lift&&!!this.ground&&!this.world.still}get nearer(){return this.world.nearer(this.ground,this.x)}past(side){let s=this.
ground,p=this.pack;return side>0?s.x1+p.w*this.cell:s.x0-p.w*this.cell}async scurry(x){let a=this.x,ms=Math.abs(x-a)/(this.pack.speed*this.cell)*1e3;this.dir=x>a?1:-1,this.pace=clamp(
ms/1500,1,4),this.set("walking"),this.canvas.classList.add("pxm-back"),this.way=[a,x],await this.over(Math.min(1500,ms),t=>{this.x=lerp(...this.way,t)}),this.canvas.classList.remove(
"pxm-back"),this.pace=1}ledge(side){return this.world.ledge(this.ground,side)}async leap(side,out){let s=this.ground,p=this.pack,a=side>0?s.x1-6:s.x0+6,b=a+side*46*this.world.unit,
deep=this.world.layer.clientHeight-s.y+p.h*this.cell,ms=clamp(260+Math.sqrt(deep)*26,420,1e3);this.dir=out?side:-side,this.set("jumping"),this.sink=0,await this.over(ms,k=>{let t=out?
k:1-k;this.x=lerp(a,b,t),this.lift=26*this.world.unit*hill(Math.min(1,t*1.6))-deep*Math.max(0,t*1.25-.25)**2}),out||(this.lift=0)}async rise(from=0){if(!this.aside||this.sink!==1)return this.
up();let x=this.x,side=from||this.nearer;if(this.ledge(side)){await this.leap(side,!1),await this.scurry(x),this.set("resting");return}this.x=this.past(side),this.side=side,this.sink=
0,await this.scurry(x),this.side=0,this.set("resting")}async duck(to=0){if(!this.aside||this.sink)return this.under();let side=this.side||to||this.nearer;if(!this.side&&this.ledge(
side)){await this.scurry(side>0?this.ground.x1-6:this.ground.x0+6),this.ground&&await this.leap(side,!0),this.lift=0,this.sink=1;return}this.side=side,await this.scurry(this.past(side)),
this.sink=1,this.side=0}up(){let a=this.sink;return this.over(300,t=>{this.sink=lerp(a,0,t)})}under(){let a=this.sink;return this.over(300,t=>{this.sink=lerp(a,1,t)})}async walk(x,state="\
walking",opts){let a=this.x,far=Math.abs(x-a);far<3||(this.dir=x>a?1:-1,this.set(state,opts),this.way=[a,x],await this.over(far/(this.pack.speed*this.cell)*1e3,t=>{this.x=lerp(...this.
way,t)}),this.set("resting"))}async jump(x,lift=0,high=30){let a=this.x,b=this.lift;Math.abs(x-a)>4&&(this.dir=x>a?1:-1),this.set("jumping"),this.world.sounds.effect("hop",{x:a,loud:.35,
pitch:1.5}),this.way=[a,x],await this.over(420,t=>{this.x=lerp(...this.way,t),this.lift=lerp(b,lift,t)+high*hill(t)}),this.set("resting")}async hop(high=22){let was=this.state,o=this.
opts,b=this.lift;this.set("happy"),await this.over(420,t=>{this.lift=b+high*hill(t)}),this.state==="happy"&&this.set(was,o)}async leave(){if(this.leaving)return;this.leaving=!0,this.
moves=[];let b=this.lift;b&&await this.over(260,t=>{this.lift=b*(1-t*t)}),await this.duck(this.on),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.canvas.
remove()}step(t){if(this.moves.length){let l=this.moves;this.moves=[];for(let m of l){let k2=Math.min(1,(t-m.t0)/m.ms);m.fn(k2),k2<1?this.moves.push(m):m.ok()}}if(!this.alive)return;
let p=this.pack,f=this.world.still?20:Math.floor((t-this.start)/1e3*p.fps*this.pace),k=this.cell*this.size,s=this.ground,c=this.canvas.style;if(f>=this.left){let d=this.done;this.done=
null,this.left=1/0,this.set("resting"),d?.();return}if(f!==this.seen||k!==this.wide){let calls=Math.min(3,Math.floor(f/TALK)+1);TALKS.test(this.state)&&(this.seen<0||Math.floor(this.
seen/TALK)+1<calls)&&this.world.sounds.small(this),this.seen=f,this.wide=k;let pic2=p.draw(this.look,this.state,f,{dir:this.dir,like:this.pet.player?.dress,...this.opts});paint(this.
canvas,pic2.w,pic2.h,pic2.px),c.width=pic2.w*k+"px",this.flip=pic2.flip}if(!s){c.visibility="hidden";return}let low=ease(this.sink)*p.feet.y*k;c.visibility=this.sink>=1?"hidden":"",
c.transform=`translate(${crisp(this.x-p.feet.x*k)}px,${crisp(s.y-p.feet.y*k-this.lift-this.back+low)}px)${this.flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,c.clipPath=cutAt(
{left:this.x-(this.flip?p.w-p.feet.x:p.feet.x)*k,wide:p.w*k,side:this.side,edge:this.side>0?s.x1:s.x0,flip:this.flip,low:low&&Math.max(0,(p.h-p.feet.y)*k+low)})}},Crew=class{constructor(world){
this.world=world,this.jobs=new Map,this.trail=new WeakMap}sync(ids2){let w=this.world,pet=w.pets[0];for(let[id3,l]of this.jobs)(!pet||!ids2.includes(id3)||l.pet!==pet)&&(this.jobs.
delete(id3),this.home(l));if(pet){for(let id3 of ids2)if(!this.jobs.has(id3)){let slots=[...this.jobs.values()].map(l2=>l2.slot),slot=0;for(;slots.includes(slot);)slot++;let l=new Little(
w,pet,{look:w.nextLook()});l.slot=slot,l.on=this.trail.get(pet)?.dir?-this.trail.get(pet).dir:slot%2?-1:1,l.x=pet.x+l.on*1e4,this.jobs.set(id3,l),l.due=!0}this.jobs.size&&w.most(pet,
"crew",this.jobs.size)}}async home(l){l.busy=!0,l.state==="walking"&&this.stop(l),await l.play("done"),await new Promise(ok=>setTimeout(ok,(l.slot||0)*160)),await l.leave()}friend(pet,x){
let l=new Little(this.world,pet,{look:this.world.nextLook(),x,below:!0});return l.slot=this.jobs.size,l.on=x<pet.x?-1:1,l.friend=now()+6e4,this.jobs.set("friend"+l.friend,l),l}places(pet){
let s=pet.ground,l=[...this.jobs.values()].filter(q=>q.pet===pet),at4=new Map;if(!s||!l.length)return at4;let gap=l[0].pack.gap*l[0].cell,a=s.x0+gap/2,b=s.x1-gap/2,far=i=>pet.half+
gap*(i+.7),rows=new Map([-1,1].map(d=>[d,l.filter(q=>q.on===d).sort((q,r)=>(q.x-r.x)*d)])),fits2=(d,i)=>d>0?pet.x+far(i)<=b:pet.x-far(i)>=a;if(!this.trail.get(pet)?.dir)for(let d of[
-1,1])for(let[mine,other2]=[rows.get(d),rows.get(-d)];mine.length&&!fits2(d,mine.length-1)&&fits2(-d,other2.length);){let q=mine.pop();q.on=-d,other2.push(q)}for(let d of[-1,1])rows.
get(d).forEach((q,i)=>at4.set(q,clamp(pet.x+d*far(i),a,b)));return at4}going(pet,dt){let w=this.trail.get(pet),v=w&&w.key===pet.key?pet.x-w.x:0;return!w||w.key!==pet.key?(this.trail.
set(pet,{key:pet.key,x:pet.x,way:0,dir:0,speed:0,rest:0}),0):(w.x=pet.x,Math.abs(v)<.05?(w.rest+=dt,w.rest>.25&&(w.dir=w.way=w.speed=0)):(w.rest=0,w.way=Math.sign(v)===Math.sign(w.
way)?w.way+v:v,w.speed=Math.abs(v)/dt,Math.abs(w.way)>5*this.world.unit&&(w.dir=Math.sign(v))),w.dir)}step(t){let dt=clamp((t-(this.t??t))/1e3,.001,.1);this.t=t;for(let pet of new Set(
[...this.jobs.values()].map(l=>l.pet)))this.follow(pet,dt,t)}follow(pet,dt,t){let u=this.world.unit,out=!pet.on||pet.held||pet.air||pet.roof||pet.sink,dir=this.going(pet,dt),s=pet.
ground;if(dir&&!out){for(let l of this.jobs.values())if(l.pet===pet&&l.on===dir){let back2=pet.x-dir*(pet.half+l.pack.gap*l.cell*.7);back2>=s.x0&&back2<=s.x1&&(l.on=-dir)}}let at4=this.
places(pet);for(let[id3,l]of this.jobs){if(l.pet!==pet)continue;if(l.friend&&t>l.friend){this.jobs.delete(id3),this.home(l);continue}if(l.due){if(pet.side)continue;l.due=!1,l.surface=
pet.key,l.x=at4.get(l)??pet.x,l.rise(l.on)}if(l.busy||l.moves.length)continue;if(l.surface!==pet.key&&pet.on&&!pet.roof){l.busy=!0,l.duck().then(()=>(l.surface=pet.key,l.x=this.places(
pet).get(l)??l.x,l.rise(l.on))).then(()=>{l.busy=!1});continue}if(out||!at4.has(l)){l.state==="walking"&&this.stop(l);continue}let left2=at4.get(l)-l.x,far=Math.abs(left2),way=Math.
sign(left2);if(this.world.still)l.x=at4.get(l);else if(far>(l.state==="walking"?1:dir?4:l.friend?24:10)){let own2=l.pack.speed*l.cell,clear=pet.half+l.pack.gap*l.cell*.5,past=(l.x-
pet.x)*l.on,round2=past<clear,v=Math.max(own2,(this.trail.get(pet).speed||0)*1.15,round2?own2*3.5:Math.min(far*3,own2*3));l.state!=="walking"&&l.set("walking"),l.dir=way,l.tempo(clamp(
v/own2,1,3)),l.x+=way*Math.min(far,v*dt),l.back=round2?4*u*hill(clamp((past+clear)/(2*clear),0,1)):0,l.canvas.classList.toggle("pxm-back",round2);continue}if(l.state==="walking"&&this.
stop(l),dir)continue;l.dir=pet.x>l.x?1:-1;let want=l.friend?"resting":"working";l.state!==want&&l.state!=="happy"&&l.set(want)}}stop(l){l.tempo(1),l.back=0,l.canvas.classList.remove(
"pxm-back"),l.set("resting")}};var LONGEST=45e3,GROUND=4;function runner({pics,mixed,has:has7}){let ok=(is,pet,them)=>{let w=pet.world,s=pet.ground,d=new Date,other2=Array.isArray(them)?them[0]:them,q=other2?.pet||
other2;if(!is)return!0;if(is.level&&pet.level<is.level||is.wears&&!has(pet.wears,[is.wears])||is.here&&!w.pets.some(p=>p.id===is.here&&p!==pet&&!p.gone)||is.mood&&(q?w.together.tie(
pet.id,q.id)||"neither":"")!==is.mood)return!1;if(is.hour){let[a,b]=is.hour,h=d.getHours();if(a<=b?h<a||h>=b:h<a&&h>=b)return!1}return is.season&&!SEASONS[is.season].is(d)||is.room&&
(pet.dir>0?s.x1-pet.x:pet.x-s.x0)-pet.half<is.room*w.unit?!1:is.chance===void 0||Math.random()<is.chance};async function run2(s,steps3,me,them){let guest2=g=>g?.pet?g:null,mine={pet:guest2(
me)?.pet||me||s.pet,guest:guest2(me)},others=(Array.isArray(them)?them:them?[them]:[]).map(g=>({pet:guest2(g)?.pet||g,guest:guest2(g)})),starts=new Map([mine,...others].map(a=>[a,a.
pet.x])),end=now()+LONGEST,u=s.u,tell=(a,fn2)=>a.guest?s._(a.guest.do(fn2,15e3)):a.pet===s.pet?s._(fn2(a.pet)):s._(),each=(x,fn2)=>x.who==="them"?s.all(others.map((a,i)=>tell(a,p=>fn2(
p,a,i)))):tell(mine,p=>fn2(p,mine,0)),facing2=a=>a===mine?[...others].sort((p,q)=>Math.abs(p.pet.x-a.pet.x)-Math.abs(q.pet.x-a.pet.x))[0]?.pet:mine.pet,spot2=(to,a,i=0)=>{let p=a.pet,
[x0,x1]=p.range();if(typeof to=="number")return p.x+p.dir*to*u;if(to==="left")return x0;if(to==="right")return x1;if(to==="middle")return(x0+x1)/2;if(to==="start")return starts.get(
a);let q=/them$/.test(to)?facing2(a):mine.pet;if(!q)return p.x;if(to.startsWith("on-"))return q.x;let side=(p.x<q.x?-1:1)*(to.startsWith("past-")?-1:1)*(i%2?-1:1),gap=(p.half+q.half)*
.95+(i>>1)*p.half*1.8,x=q.x+side*gap;return x<x0-2||x>x1+2?clamp(q.x-side*gap,x0,x1):x},down2=async p=>{p.air&&await p.fall(0,0,p.hopped||null),p.gone&&await p.rise()},look2=(p,x)=>{
Math.abs(x-p.x)>4&&(p.dir=x>p.x?1:-1)},anim=(x,p,a)=>{let own2=a===mine&&has7(x.what),id3=own2||p.pack.anims[x.what]&&!p.pack.states[x.what]&&a!==mine?x.what:p.pick(p.pack.states[x.
what]?x.what:x.or||"moment");return x.move&&a===mine?mixed(own2?x.what:id3,x.move):id3},leap=async(x,p,a,i)=>{let on=typeof x.to=="string"&&x.to.startsWith("on-"),key=p.on||p.hopped||
p.key,from2=[p.x,p.y],q=on&&(x.to==="on-me"?mine.pet:facing2(a)),high=(x.high||26)*u,to=x.to===void 0?p.x:clamp(spot2(x.to,a,i),...p.range(p.world.surface(key)||p.ground)),floor=p.
world.surface(key)?.y??p.ground.y,y=q?q.y-(q.pack.body.h-(q.pack.body.over||0))*q.cell*.9:x.to===void 0?p.y:floor,air=p.air&&x.to===void 0;if(await p.away(),look2(p,to),p.air=!0,p.
on="",p.hopped=key,p.jumps=p.pick("air"),p.loop(p.jumps),p.world.sounds.cue(p,"hop"),await p.over(clamp(240+Math.sqrt(high)*34,320,900),t=>{p.x=lerp(from2[0],to,t),p.y=lerp(from2[1],
y,t)-high*hill(t)}),q||air){p.loop(p.pick("quiet"));return}p.land(p.world.surface(key)||p.fallback(),to),await p.touch()},from=(p,where)=>{let h=p.pack.body.h*p.cell;return where===
"head"?[p.x,p.y-h]:where==="feet"?[p.x,p.y-GROUND]:where==="front"?[p.x+p.dir*p.reach,p.y-h*.4]:[p.x,p.y-h*.5]},DO={wait:x=>s.wait(x.ms),play:x=>each(x,async(p,a)=>{p.gone&&await p.
rise();for(let i=0;i<(x.times||1);i++)await p.play(anim(x,p,a),{rate:x.rate||1})}),keep:x=>each(x,async(p,a)=>{await p.away(),p.loop(anim(x,p,a),{rate:x.rate||1})}),walk:x=>each(x,
async(p,a,i)=>{await down2(p),await p.walk(spot2(x.to,a,i),"walk"),p.rest()}),run:x=>each(x,async(p,a,i)=>{await down2(p),await p.walk(spot2(x.to,a,i),"run"),p.rest()}),jump:x=>each(
x,(p,a,i)=>leap(x,p,a,i)),fly:x=>each(x,async(p,a,i)=>{if(!p.flies||String(x.to).startsWith("on-"))return leap({...x,high:60},p,a,i);let key=p.on||p.hopped||p.key,to=clamp(spot2(x.
to,a,i),...p.range(p.world.surface(key)||p.ground));await p.flap(to,(p.world.surface(key)||p.ground).y),p.land(p.world.surface(key)||p.fallback(),to),await p.touch()}),leave:x=>each(
x,async p=>p.gone?void 0:(await down2(p),p.duck())),return:x=>each(x,p=>p.gone?p.rise():void 0),turn:x=>each(x,(p,a)=>{if(x.to==="round")p.dir=-p.dir;else if(x.to==="left"||x.to===
"right")p.dir=x.to==="left"?-1:1;else{let q=x.to==="me"?mine.pet:facing2(a);q&&look2(p,q.x)}}),say:x=>{let say2=p=>p.say(Array.isArray(x.text)?one(x.text):x.text,null,x.ms||2600);for(let a of x.
who==="them"?others.slice(0,1):[mine])say2(a.pet);return s._()},burst:x=>{for(let a of x.who==="them"?others:[mine])s.burst(...from(a.pet,x.from||"middle"),x.colours,x.count||16,(x.
far||45)*u,2*u);return s._()},throw:async x=>{let pic2=pics[x.picture];await s.all((x.who==="them"?others:[mine]).map(async a=>{for(let i=0;i<(x.count||1);i++){let p=a.pet,q=x.at===
"them"?facing2(a):x.at==="me"?mine.pet:null;q&&look2(p,q.x);let[x0,y0]=from(p,"front"),far=90*u,[x1,y1]=q?from(q,"middle"):x.at==="up"?[p.x,p.y-p.high-far]:[clamp(p.x+p.dir*far*1.6,
8,s.w-8),p.y];tell(a,z=>z.play(z.pick("kick"),{rate:1.6})),await s.wait(200);let it=s.prop(pic2,x0,y0);await fly(480,t=>it.at(lerp(x0,x1,t),lerp(y0,y1,t)-(x.at==="up"?0:46*u*hill(t))+
it.h/2*(q?1:0))),x.at==="ahead"||!x.at?s.wait(700).then(()=>it.down()):it.away(120)}}))},show:x=>{for(let a of x.who==="them"?others:[mine]){let p=a.pet,g=p.world.surface(p.on)||p.
ground,side=x.at==="behind"?-1:1,px=x.at==="left"?g.x0+24*u:x.at==="right"?g.x1-24*u:x.at==="middle"?(g.x0+g.x1)/2:x.at==="front"||x.at==="behind"?p.x+p.dir*side*(p.reach+6*u):p.x,
it=s.prop(pics[x.picture],px,x.at==="above"?p.y-p.high-6*u:p.air?p.y:g.y),lies2=x.at!=="above"&&!p.air;lies2&&it.up(),x.ms&&setTimeout(()=>lies2?it.down():it.away(),s.still?300:x.ms)}
return s._()},sound:x=>{let by=x.who==="them"?others[0]?.pet:mine.pet;return by&&s.world.sounds.effect(x.what,{by,loud:x.loud??.8,pitch:x.pitch}),s._()},shake:x=>(s.shake(x.force?x.
force*1.5:5),s._()),dark:x=>(s.shade(x.how),s._()),grow:x=>each(x,p=>{let a=p.size;return p.over(x.ms??400,t=>{p.size=lerp(a,x.size,t*t*(3-2*t))})}),little:async x=>{let p=mine.pet,
n=x.count||1,l=Array.from({length:n},(_,i)=>{let side=i%2?-1:1,q=new Little(s.world,p,{surface:p.key,look:s.world.nextLook(),x:clamp(p.x+side*(p.half+(14+18*(i>>1))*u),...p.range())});
return s.extras.add(q),q.onclick=()=>q.set("happy",{},1),q});await s.all(l.map(q=>q.rise()));for(let q of l)q.set(x.act||"happy");await s.wait(x.ms||3e3);for(let q of l)q.alive&&q.
leave()},everybody:x=>s.everybody(x.what),repeat:async x=>{for(let i=0;i<x.times;i++)await go(x.steps)},all:x=>s.all(x.steps.map(y=>go([y]))),"one-of":x=>go(one(x.lists)),if:x=>ok(
x.is,mine.pet,others[0]?.pet)?go(x.then):go(x.else||[])},fly=(ms,fn2)=>s._(new Promise(done=>{let t0=now();s.tick(t=>{let k=s.still?1:clamp((t-t0)/ms,0,1);return fn2(k),k<1?!0:(done(),
!1)})})),go=async l=>{for(let x of l){if(now()>end)return;await s._(DO[x.do](x))}};await s._(Promise.race([go(steps3),s.wait(LONGEST)])),s.shade(0)}return run2.ok=ok,run2}var STAND={idle:{},quiet:{use:["idle"]},moment:{use:["happy","wave"],move:"nod"},thinking:{use:["work"],move:"nod",slow:2,mark:"thinking"},writing:{use:["work"],move:"nod",mark:"wr\
iting"},tool:{use:["read","work"],move:"lean",slow:1.6,mark:"tool"},subagents:{use:["work","wave"],move:"nod",slow:2},calling:{use:["wave","shout","happy"],move:"hop"},thanks:{use:[
"happy","wave"],move:"nod",mark:"done"},compacting:{use:["sleep","work"],move:"doze",slow:3},waiting:{use:["wave"],move:"hop",mark:"waiting"},done:{use:["happy","jump"],move:"hop",
mark:"done"},failed:{use:["sad"],move:"droop",slow:1.6,mark:"failed"},asleep:{use:["sleep"],move:"doze",slow:3,mark:"asleep"},waking:{move:"squash"},tap:{use:["happy"],move:"squash",
mark:"tap"},tickle:{use:["happy"],move:"shake"},drag:{use:["fall"],move:"shake"},air:{use:["fall","jump"],still:!0},land:{move:"squash",once:!0,quick:!0},kick:{move:"lean",quick:!0},
hungry:{use:["sad"],move:"droop",slow:1.6,mark:"hungry"},full:{use:["happy"],move:"grow"},growing:{use:["happy"],move:"grow",mark:"done"},hello:{use:["wave","happy"],move:"hop"},meet:{
use:["wave","happy"],move:"nod"},give:{move:"lean",item:"down"},coin:{move:"lean",item:"coin"},party:{use:["happy"],move:"hop"},scared:{move:"shake"},faint:{move:"fall",once:!0},revive:{
move:"getup",once:!0},leap:{use:["jump"],move:"squash",once:!0},hero:{use:["happy"],move:"grow"},slip:{move:"fall",once:!0},snubbed:{use:["sad"],move:"droop"},sing:{move:"nod",mark:"\
singing",open:"shout"},music:{move:"nod",plays:!0},ready:{plays:!0,still:!0}},LYING=[14,27],EGGS=[{id:"flip",name:"Did you see that?",hint:"It has been practising",steps:[{do:"play",
what:"idle",move:"spin",rate:1.2},{do:"wait",ms:250},{do:"play",what:"idle",move:"spin",rate:1.6,times:2},{do:"burst",colours:["#ffd45e","#ffffff","#ff8fa8"],from:"head",count:18},
{do:"play",what:"done"}]},{id:"big",name:"Everybody is big sometimes",hint:"It ate something odd",steps:[{do:"grow",size:2.2,ms:700},{do:"shake",force:5},{do:"play",what:"hero"},{do:"\
grow",size:.5,ms:500},{do:"wait",ms:900},{do:"grow",size:1,ms:400},{do:"play",what:"tap"}]},{id:"gang",name:"The whole gang",hint:"It has a few friends about its own shape",steps:[
{do:"play",what:"calling"},{do:"all",steps:[{do:"little",act:"happy",count:4,ms:5e3},{do:"play",what:"party",times:4}]}]}],HEX=Array.from({length:256},(_,i)=>i.toString(16).padStart(
2,"0"));function cut(img,x0,y0,w,h,k=1,coarse=!1){let W2=Math.ceil(w/k),H3=Math.ceil(h/k),out=new Array(W2*H3).fill(null),d=img.data;for(let y=0;y<H3;y++)for(let x=0;x<W2;x++){let r=0,
g=0,b=0,a=0;for(let j=0;j<k;j++)for(let i=0;i<k;i++){let p=x0+x*k+i,q=y0+y*k+j;if(p<0||q<0||p>=img.width||q>=img.height)continue;let n=(q*img.width+p)*4,s=d[n+3];r+=d[n]*s,g+=d[n+1]*
s,b+=d[n+2]*s,a+=s}let solid=a/(k*k);if(k>1?solid<110:solid<12)continue;let c=v=>HEX[coarse?Math.min(255,Math.round(v/a/8)*8):Math.round(v/a)];out[y*W2+x]="#"+c(r)+c(g)+c(b)+(k>1||
solid>243?"":HEX[Math.round(solid)])}return{w:W2,h:H3,px:out}}var empty=p=>!p.px.some(Boolean),bounds=p=>{let x0=p.w,x1=-1,y0=p.h,y1=-1;return p.px.forEach((c,i)=>{if(!c)return;let x=i%
p.w,y=i/p.w|0;x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)}),x1<0?null:{x0,x1,y0,y1}};function shiftEye(px,W2,left2,top,w,h,wx,wy){let at4=(c,r)=>(top+r)*
W2+left2+c,count4=new Map;for(let r=0;r<h;r++)for(let c=0;c<w;c++)count4.set(px[at4(c,r)],(count4.get(px[at4(c,r)])||0)+1);let plain3=[...count4].sort((a,b)=>b[1]-a[1])[0][0],seen=new Set,
parts2=[];for(let r=0;r<h;r++)for(let c=0;c<w;c++){if(px[at4(c,r)]===plain3||seen.has(at4(c,r)))continue;let part2=[],todo=[[c,r]];for(seen.add(at4(c,r));todo.length;){let[a,b]=todo.
pop();part2.push([a,b,px[at4(a,b)]]);for(let[d,e]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]])d<0||e<0||d>=w||e>=h||seen.has(at4(d,e))||px[at4(d,e)]===plain3||(seen.add(at4(d,e)),todo.push(
[d,e]))}parts2.push(part2)}let free2=parts2.filter(p=>p.every(([c,r])=>c>0&&r>0&&c<w-1&&r<h-1)),eye=(free2.length?free2:parts2).flat(),own2=new Set(eye.map(([c,r])=>at4(c,r))),open2=(a,b)=>a>=
0&&b>=0&&a<w&&b<h&&(px[at4(a,b)]===plain3||own2.has(at4(a,b))),against=(dx2,dy2)=>eye.reduce((n,[c,r])=>n+[at4(c+dx2+1,r+dy2),at4(c+dx2-1,r+dy2),at4(c+dx2,r+dy2+1),at4(c+dx2,r+dy2-
1)].filter(i=>px[i]!==plain3&&!own2.has(i)).length,0),rest=against(0,0),fits2=(dx2,dy2)=>eye.every(([c,r])=>open2(c+dx2,r+dy2))&&against(dx2,dy2)<=rest,dx=Math.round(wx),dy=Math.round(
wy);for(;dx&&!fits2(dx,0);)dx-=Math.sign(dx);for(;dy&&!fits2(dx,dy);)dy-=Math.sign(dy);if(!(!dx&&!dy)){for(let i of own2)px[i]=plain3;for(let[c,r,v]of eye)px[at4(c+dx,r+dy)]=v}}var crown=p=>{
let b=bounds(p);if(!b)return[0,0];let n=0,sum=0;for(let y=b.y0;y<Math.min(p.h,b.y0+5);y++)for(let x=0;x<p.w;x++)p.px[y*p.w+x]&&(n++,sum+=x);return[sum/n,b.y0]},rich=img=>{let seen=new Set;
for(let i=0;i<img.data.length;i+=28)img.data[i+3]>12&&seen.add(img.data[i]<<16|img.data[i+1]<<8|img.data[i+2]);return seen.size>1500};function custom(m,images,tags=null){let problems=[],
bad3=(at4,text4)=>void problems.push({at:at4,text:text4,level:"error"}),tip2=(at4,text4)=>void problems.push({at:at4,text:text4,level:"tip"}),stop=()=>({pack:null,problems}),sheet2=images[m.
sheet.file];if(!sheet2)return bad3("sheet.file",`there is no ${m.sheet.file} beside mascot.json`),stop();let k=m.sheet.shrink||1,coarse=new Map,soft2=img=>(coarse.has(img)?coarse:coarse.
set(img,rich(img))).get(img),[cw,ch]=m.sheet.cell||tags?.size||[0,0];if(!cw||!ch)return bad3("sheet.cell","is missing: how large is one picture, like [48, 48]?"),stop();if(cw/k>LIMITS.
cell||ch/k>LIMITS.cell)return bad3("sheet.cell",`is ${cw} by ${ch}, the largest is ${LIMITS.cell}. Add "shrink": ${Math.ceil(Math.max(cw,ch)/LIMITS.cell)}`),stop();let columns=Math.
floor(sheet2.width/cw),rows=Math.floor(sheet2.height/ch);if(!tags&&(columns<1||rows<1))return bad3("sheet.cell",`is ${cw} by ${ch}, but the whole sheet is only ${sheet2.width} by ${sheet2.
height}`),stop();!tags&&(sheet2.width%cw||sheet2.height%ch)&&tip2("sheet.cell",`is ${cw} by ${ch}, and the sheet is ${sheet2.width} by ${sheet2.height}: that leaves a strip over. I\
s the size right?`);let A=Object.create(null),cells2=new Map,[sw,sh]=[cw,ch],cell=(r,file2=m.sheet.file)=>{let key=`${file2}:${r.x},${r.y}`;if(!cells2.has(key)){let img=images[file2],
p=cut(img,r.x,r.y,r.w??sw,r.h??sh,k,k>1||soft2(img));if(r.dx||r.dy||p.w!==Math.ceil(sw/k)){let W3=Math.ceil(sw/k),H4=Math.ceil(sh/k),px=new Array(W3*H4).fill(null),dx=Math.round((r.
dx||0)/k),dy=Math.round((r.dy||0)/k);p.px.forEach((c,i)=>{let x=i%p.w+dx,y=(i/p.w|0)+dy;c&&x>=0&&y>=0&&x<W3&&y<H4&&(px[y*W3+x]=c)}),cells2.set(key,{w:W3,h:H4,px})}else cells2.set(key,
p)}return cells2.get(key)},drawn3=tags?{...Object.fromEntries(Object.keys(tags.anims).map(n=>[n,{}])),...m.animations}:m.animations,count4=0;for(let[n,a]of Object.entries(drawn3)){
let p=`animations.${n}`,l,times2;if(tags&&a.row===void 0){let t=tags.anims[n];if(!t){bad3(p,`there is no tag "${n}" in the Aseprite file. It has: ${Object.keys(tags.anims).join(", ")}`);
continue}l=t.map(x=>x.at),times2=a.fps?null:a.times||t.map(x=>x.ms)}else{if(a.row>=rows){bad3(`${p}.row`,`is ${a.row}, but the sheet only has the rows 0 to ${rows-1}`);continue}let from=a.
from||0,at4=c=>({x:c*cw,y:a.row*ch});if(Array.isArray(a.frames))l=a.frames;else{let last=columns;for(;last>from&&empty(cell(at4(last-1)));)last--;let there=last-from;if(there<1){bad3(
`${p}.row`,`is ${a.row}, and that row is empty${from?` from column ${from} on`:""}`);continue}if(a.frames>columns-from){bad3(`${p}.frames`,`is ${a.frames}, but row ${a.row} only ha\
s room for ${columns-from}`);continue}a.frames>there&&tip2(`${p}.frames`,`is ${a.frames}, but row ${a.row} has ${there} drawings: the rest would be invisible, so it stops there`),l=
Array.from({length:Math.min(a.frames||there,there)},(_,i)=>from+i)}let off2=l.find(c=>c>=columns);if(off2!==void 0){bad3(`${p}.frames`,`names column ${off2}, but the sheet only has\
 0 to ${columns-1}`);continue}l=l.map(at4),times2=a.times}if(count4+=l.length,l.every(r=>empty(cell(r)))){bad3(p,"is empty: nothing is drawn there");continue}let fps=a.fps||8,hold2=l.
map(()=>1);if(times2){let t=l.map((_,i)=>times2[i]??times2[times2.length-1]),tick=clamp(Math.min(...t),33,500);hold2=t.map(x=>clamp(Math.round(x/tick),1,60)),fps=1e3/tick}let seq=l.
flatMap((_,i)=>new Array(hold2[i]).fill(i)),sum=(from,to)=>hold2.slice(from,to).reduce((s,x)=>s+x,0),intro=Math.min(a.intro||0,l.length-1),outro=Math.min(a.outro||0,l.length-1-intro);
A[n]={...a,first:l.map((_,i)=>sum(0,i)),at:l,seq,fps,intro:sum(0,intro),outro:outro?sum(-outro):0,frames:l.length}}count4>LIMITS.frames&&bad3("animations",`come to ${count4} pictur\
es, ${LIMITS.frames} is the most`);for(let n of["idle","walk"])!A[n]&&!problems.some(p=>p.at.startsWith(`animations.${n}`)&&p.level==="error")&&bad3(`animations.${n}`,tags?`is miss\
ing. Name one of the tags "${n}": there are ${Object.keys(tags.anims).join(", ")||"none"}`:"is missing. Every mascot needs idle and walk");if(m.nature?.flies&&!A.fly&&bad3("nature.\
flies",'needs an animation "fly"'),problems.some(p=>p.level==="error"))return stop();cw=Math.ceil(cw/k),ch=Math.ceil(ch/k);let still=cell(A.idle.at[0]),box=bounds(still)||bounds(cell(
A.idle.at.find(r=>!empty(cell(r))))),given=(v,by=k)=>v&&v.map(x=>Math.round(x/by)),foot=given(m.feet)||[Math.round((box.x0+box.x1+1)/2),box.y1+1],feet=[clamp(foot[0],0,cw),clamp(foot[1],
1,ch)],[bw,bh]=m.body?given(m.body).map((v,i)=>clamp(v,6,i?ch:cw)):[Math.max(8,box.x1-box.x0+1),Math.max(8,box.y1-box.y0+1)],faces=m.faces==="left"?-1:1,top0=crown(still),pt=m.points||
{},points={head:given(pt.head)||[Math.round(top0[0]),box.y0],neck:given(pt.neck)||[feet[0],Math.round(feet[1]-bh*.5)],hand:given(pt.hand)||[Math.round(feet[0]+faces*(bw*.5+3)),Math.
round(feet[1]-bh*.36)],mouth:given(pt.mouth)||[Math.round(feet[0]+faces*bw*.34),Math.round(feet[1]-bh*.55)]};(feet[0]<box.x0-4||feet[0]>box.x1+4)&&tip2("feet",`is at ${feet.join(",\
 ")}, and the drawing is somewhere else (${box.x0} to ${box.x1} across). It will stand beside itself`);let need=Math.max(46,bh+8),ox=Math.max(6,need-feet[0]),right=Math.max(6,need-
(cw-feet[0])),oy=Math.max(26,Math.ceil(bh*.2)+18),W2=cw+ox+right,H3=Math.ceil(oy+feet[1]+Math.max(4,ch-feet[1])),fx=feet[0]+ox,fy=feet[1]+oy,pics=Object.create(null);for(let[n,p]of Object.
entries(PICS))pics[n]=p;for(let[n,p]of Object.entries(m.pictures||{})){let at4=`pictures.${n}`,img=images[p.file||m.sheet.file];if(!img){bad3(`${at4}.file`,`there is no ${p.file} b\
eside mascot.json`);continue}let[x,y,w,h]=p.at||[0,0,img.width,img.height],s=p.file?1:k;x+w>img.width||y+h>img.height||!w||!h?bad3(`${at4}.at`,`goes past the edge of the picture, w\
hich is ${img.width} by ${img.height}`):w/s>LIMITS.cell||h/s>LIMITS.cell?bad3(`${at4}.at`,`is ${w} by ${h}, the largest is ${LIMITS.cell}`):empty(pics[n]=cut(img,x,y,w,h,s,soft2(img)))&&
bad3(at4,"is empty: nothing is drawn there")}let outfits=Object.create(null);for(let[i,o]of(m.outfits||[]).entries()){if(outfits[o.id]=o,!o.sheet)continue;let img=images[o.sheet];img?
(img.width!==sheet2.width||img.height!==sheet2.height)&&bad3(`outfits[${i}].sheet`,`is ${img.width} by ${img.height}, but has to be as large as the sheet, ${sheet2.width} by ${sheet2.
height}`):bad3(`outfits[${i}].sheet`,`there is no ${o.sheet} beside mascot.json`)}if(problems.some(p=>p.level==="error"))return stop();let put2=(out,pic2,x,y)=>{for(let i=0;i<pic2.
px.length;i++){let c=pic2.px[i];if(!c)continue;let a=x+i%pic2.w,b=y+(i/pic2.w|0);a>=0&&b>=0&&a<W2&&b<H3&&(out[b*W2+a]=c)}},PIN={head:p=>[p.w/2,p.h-1],neck:p=>[p.w/2,1],hand:p=>[p.w/
2,p.h/2],full:p=>[p.w/2,p.h]},spot2=(a,i,on,px)=>{if(on==="full")return feet;let own2=a[on];if(own2===!1)return null;if(own2)return given(own2[Math.min(i,own2.length-1)]);let[x,y]=crown(
px),share={head:1,neck:.7,hand:.4,mouth:.9}[on];return[points[on][0]+Math.round((x-top0[0])*share),points[on][1]+Math.round((y-top0[1])*share)]},made2=new Map,KEEP=Math.max(24,Math.
floor(16e5/(W2*H3))),base=(n,i,wear,colour3)=>{let a=A[n],r=a.at[i],key=`${n},${i},${wear},${colour3}`,out=made2.get(key);if(out)return out;let on=wear.split("+").map(x=>outfits[x]).
filter(Boolean),suit=on.find(x=>x.sheet),px=cell(r,suit?.sheet),plain3=suit?cell(r):px,swap=(m.colours||[]).find(c=>c.id===colour3)?.swap,dress=back2=>{for(let o of on){if(!o.picture||
!!o.behind!==back2)continue;let at4=spot2(a,i,o.on,plain3),pic2=pics[o.picture],pin=o.at||given(o.pin,m.pictures?.[o.picture]?.file?1:k)||PIN[o.on](pic2);at4&&put2(out,pic2,ox+Math.
round(at4[0]-pin[0]),oy+Math.round(at4[1]-pin[1]))}};return out=new Array(W2*H3).fill(null),dress(!0),put2(out,swap?{...px,px:px.px.map(c=>c&&swap[c]||c)}:px,ox,oy),dress(!1),made2.
size>=KEEP&&made2.delete(made2.keys().next().value),made2.set(key,out),out},moved2=mover({W:W2,H:H3,fx,fy,faces,bw,bh}),leaned=(src,n)=>{let by=Math.sign(n),rows2=[];for(let q=Math.
round(fy-bh*.85);q<fy-bh*.12;q++){let d=0;for(let c=1;c<W2-1;c++){let under2=src[(q+1)*W2+c];d+=(src[q*W2+c-by]!==under2)-(src[q*W2+c]!==under2)}rows2.push([d,q])}rows2.sort((a,b)=>a[0]-
b[0]);let steps3=[];for(let[,q]of rows2)steps3.length<Math.abs(n)&&steps3.every(r=>Math.abs(r-q)>bh*.15)&&steps3.push(q);if(!steps3.length)return src;let out=src.slice();for(let y=0;y<
H3;y++){let go=by*steps3.filter(q=>y<=q).length;if(go)for(let x=0;x<W2;x++)out[y*W2+x]=src[y*W2+x-go]&&x>=go&&x-go<W2?src[y*W2+x-go]:null}return out},tall=(src,n)=>{let out=src;for(let r=Math.
abs(n);r>0;r--){let row3=0,best=1/0;for(let q=Math.round(fy-bh*.7);q<fy-bh*.15;q++){let d=0;for(let c=0;c<W2;c++)d+=out[q*W2+c]!==out[(q+1)*W2+c];d<best&&([best,row3]=[d,q])}let next=out.
slice();n>0?next.splice(0,row3*W2,...out.slice(W2,(row3+1)*W2)):next.splice(0,(row3+1)*W2,...new Array(W2).fill(null),...out.slice(0,row3*W2)),out=next}return out},looks=m.looks||{},
eyes=(looks.eyes||[]).map(e=>given(e)).map(([x,y,w,h])=>[x,y,Math.max(1,w),Math.max(1,h)]),looking=({k:k2,x,y})=>{if(k2<.5)return null;let ahead=x*faces,way=Math.abs(y)>Math.abs(x)?
y<0?"up":"down":ahead>0?"ahead":"behind",n=Math.max(Math.abs(x),Math.abs(y))>.3&&looks[way];return n&&A[n]?n:null},follow=(src,a,i,{k:k2,x,y})=>{let out=src;if(eyes.length){let[hx,
hy]=crown(cell(a.at[i])),[mx,my]=[ox+Math.round(hx-top0[0]),oy+Math.round(hy-top0[1])];out=src.slice();for(let[l,t,w,h]of eyes)shiftEye(out,W2,mx+l,my+t,w,h,x*k2*clamp(Math.round(w*
.3),1,3),y*k2*clamp(Math.round(h*.25),1,2))}return tall(leaned(out,Math.round(x*k2*clamp(bh*.06,1,4))),-Math.round(y*k2*clamp(bh*.05,1,3)))},plan=Object.create(null),anims=Object.create(
null),states=Object.create(null),title=n=>n[0].toUpperCase()+n.slice(1).replace(/-/g," ");for(let[n,a]of Object.entries(A)){plan[n]={a:n,fps:a.fps},anims[n]={name:a.name||STATES[n]||
title(n),group:"Drawn",once:!!a.once};for(let s of new Set([...a.for||[],...Object.hasOwn(STATES,n)?[n]:[]]))(states[s]||=[]).push(n)}let missing=[],standIn=(s,from,x)=>{let n=`aut\
o-${s}`,fps=x.move?MOVE_FPS:A[from].fps;return plan[n]={...x,a:from,fps:fps*(x.quick?1.6:1)},anims[n]={name:STATES[s]||title(s),group:"Stand-in",once:!!x.once},n};for(let[s,x]of Object.
entries(STAND)){if(states[s])continue;let own2=(x.use||[]).find(n=>A[n]||states[n]);if(own2)states[s]=A[own2]?[own2]:states[own2];else{let open2=x.open&&[x.open,...states[x.open]||
[]].find(n=>A[n]);states[s]=[standIn(s,open2||"idle",{...x,end:!!open2})],missing.push(s)}}let voice2=speech(m.id,m.sound),toy=PLAYED[voice2.plays],big=Math.max(1,Math.round(bh/44)),
band=toy&&{at:toy.at,mid:{trumpet:.45,tuba:.4,microphone:.2}[voice2.plays]??.5,shots:toy.shots.map(s=>larger(faces<0?mirrored(s):s,big))};if(!band)for(let s of["music","ready"])missing.
includes(s)&&(states[s]=s==="music"?states.sing:states.quiet);A.eat?plan["auto-eat"]={a:"eat",fps:A.eat.fps,item:"mouth"}:plan["auto-eat"]={a:"idle",fps:MOVE_FPS,move:"munch",item:"\
mouth",rounds:2},anims["auto-eat"]={name:"Eating",group:A.eat?"Drawn":"Stand-in",once:!1};let chased=m.nature?.chased;chased==="ignore"&&(states.unmoved||=states.quiet),chased==="h\
ide"&&(states.hide||=[standIn("hide","idle",{move:"duck",slow:2.4})]),chased==="hit-back"&&(states.stomp||=[standIn("stomp","idle",{move:"squash",once:!0})]);let length=(n,cycles=1)=>{
let p=plan[n],a=A[p.a];return p.move?Math.round(MOVE_FRAMES*(p.slow||1))*(p.rounds||1)*cycles:p.still?(p.plays?40:1)*cycles:a.intro+(a.seq.length-a.intro-a.outro)*cycles+a.outro},cues={},
daily={},ends={},placed={},known5=new Set([...HEARD,...TUNES].filter(w=>voice2.make[w]||!WORDS.includes(w))),shot=(a,i)=>{let p=cell(a.at[i]),b=bounds(p)||{y0:0,y1:0},[x,y]=spot2(a,
i,"mouth",p),r=Math.max(2,Math.round(bh/9));return{top:b.y0,bottom:b.y1+1,mouth:Array.from({length:(2*r+1)**2},(_,j)=>p.px[(y-r+(j/(2*r+1)|0))*p.w+x-r+j%(2*r+1)]||"")}};for(let[n,a]of Object.
entries(A)){let own2=a.sounds===!1?{}:a.sounds||auto(a.at.map((_,i)=>shot(a,i)),{name:n,also:a.for,floor:feet[1],heavy:!!m.nature?.weight&&m.nature.weight!=="light"}),len=a.seq.length;
placed[n]={sounds:own2,auto:a.sounds===void 0,pictures:a.at.length,seq:a.seq};let into=SOFT.includes(n)||(a.for||[]).some(s=>SOFT.includes(s))||["walk","sneak","work","read","sleep"].
includes(n)?daily:cues;for(let[i,what3]of Object.entries(own2)){let t=a.first[i];t===void 0||!known5.has(what3)||(t<a.intro?((ends[n]||={}).first||={})[t]=what3:t>=len-a.outro?((ends[n]||=
{}).last||={})[t-len+a.outro]=what3:(into[n]||={})[t-a.intro]=what3)}}for(let[s,x]of Object.entries(STAND)){let id3=`auto-${s}`;plan[id3]&&x.move&&!x.still&&((SOFT.includes(s)?daily:
cues)[id3]=moved(s,x.move,length(id3)))}if(A.eat)for(let l of[cues,ends])l.eat&&(l["auto-eat"]=l.eat);else cues["auto-eat"]=moved("eat","munch",Math.round(MOVE_FRAMES));let mixed=(n,move)=>{
let id3=`${n}~${move}`;if(!plan[id3]){let p=plan[n]||plan[states[n]?.[0]]||plan.idle;plan[id3]={...p,move,fps:MOVE_FPS},anims[id3]={name:`${anims[n]?.name||title(n)}, ${MOTIONS[move].
toLowerCase()}`,group:"Stand-in",once:["fall","getup"].includes(move)},cues[id3]=moved(p.a,move,Math.round(MOVE_FRAMES*(p.slow||1)))}return id3},wide2=n=>{let l=Object.entries(placed[n].
sounds).filter(([,w])=>WORDS.includes(w)),[i]=l.find(([,w])=>w==="call")||l.at(-1)||[A[n].at.length-1];return Math.min(+i,A[n].at.length-1)},draw2=(id3,f,o={})=>{let roof2=id3.startsWith(
"roof:"),n=roof2?id3.slice(5):id3,p=plan[n]||plan.idle,a=A[p.a],cycles=o.cycles||1,all2=length(plan[n]?n:"idle",cycles),wear=o.outfit||"plain",colour3=o.colour||"own",t=0,i;if(p.move){
let round_=Math.round(MOVE_FRAMES*(p.slow||1));t=p.once||anims[n]?.once?Math.min(1,f/(round_-1)):f%round_/round_,i=p.end?wide2(p.a):a.seq[Math.floor(f*a.fps/MOVE_FPS)%a.seq.length]}else if(p.
still)i=a.seq[Math.min(a.seq.length-1,Math.floor(a.seq.length/2))];else{let loop2=a.seq.length-a.intro-a.outro,j=Math.min(f,all2-1),x=j<a.intro?j:j>=all2-a.outro?a.seq.length-(all2-
j):a.intro+(j-a.intro)%loop2;i=a.seq[clamp(x,0,a.seq.length-1)]}let gaze=!p.move&&!roof2&&o.gaze,turned2=gaze&&looking(gaze),out=turned2?base(turned2,A[turned2].seq[Math.floor(f*A[turned2].
fps/a.fps)%A[turned2].seq.length],wear,colour3):base(p.a,i,wear,colour3);gaze&&!turned2&&(out=follow(out,a,i,gaze)),o.mix<1&&!p.move&&(out=moved2(out,{sy:1-.09*hill(o.mix),sx:1+.05*
hill(o.mix)}));let own2=out,write=()=>out===own2?out=out.slice():out;p.move&&(out=moved2(out,MOVES[p.move](t)));let lent2=Object.hasOwn(hands.items,o.item||"")&&hands.items[o.item],
pic2=p.item==="coin"?COIN:!lent2&&o.item&&thing(o.item);if(lent2){let[x,y]=spot2(a,i,"hand",cell(a.at[i]))||points.hand;lent2(write(),ox+x,oy+y)}if(p.plays&&band){let{at:at4,shots}=band,
shot2=shots[p.still?0:Math.floor(t*8)%2],[x,y]=at4==="floor"?[feet[0]+faces*(bw/2-2),feet[1]]:spot2(a,i,at4,cell(a.at[i]))||points[at4],left2=Math.round(ox+x+(at4==="hand"?-shot2.w/
2:faces>0?0:-shot2.w)),up=p.still||at4==="floor"?0:Math.floor(t*8)%2;put2(write(),shot2,left2,Math.round(oy+y-(at4==="floor"?shot2.h:shot2.h*band.mid))-up)}if(pic2){let plain3=cell(
a.at[i]),at4=spot2(a,i,p.item==="mouth"?"mouth":"hand",plain3)||points.hand,[x,y]=[ox+at4[0],oy+at4[1]],e=clamp((t||f/Math.max(1,all2-1))*1.7,0,1),down2=e*e*(3-2*e);p.item==="down"&&
(y+=(fy-pic2.h/2-y)*down2),p.item==="coin"&&(x+=(fx+faces*34.5-x)*down2,y+=(fy-pic2.h/2-y)*down2);let q=p.item==="mouth"?clamp(Math.floor((f+1)/all2*5)/4,0,1)*pic2.w:0,left2=q&&{...pic2,
px:pic2.px.map((c,j)=>(faces>0?j%pic2.w:pic2.w-1-j%pic2.w)<q?null:c)};put2(write(),left2||pic2,Math.round(x-pic2.w/2),Math.round(y-pic2.h/2))}if(p.mark&&o.shadow!==!1){let l=MARKS[p.
mark],mark=l[Math.floor(f/9)%l.length],at4=[ox+points.head[0]+faces*9,oy+points.head[1]-3],pic3=o.flip?mirrored(mark):mark,rim={...pic3,px:pic3.px.map(c=>c&&"#2b2433")},x=Math.round(
at4[0]-pic3.w/2),y=Math.round(at4[1]-pic3.h);write();for(let[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1]])put2(out,rim,x+dx,y+dy);put2(out,pic3,x,y)}if(!roof2)return out;let over5=new Array(
W2*H3);for(let y=0;y<H3;y++)for(let x=0;x<W2;x++)over5[(H3-1-y)*W2+x]=out[y*W2+x];return over5},hands={items:Object.create(null),at:[0,0],up:!0,rect:(d,x,y,w,h,c)=>{for(let j=Math.
max(0,y);j<Math.min(H3,y+h);j++)for(let i=Math.max(0,x);i<Math.min(W2,x+w);i++)d[j*W2+i]=c}},thing=n=>{let x=goods4.find(y=>y.id===n);return pics[x?.picture]||pics.gift},pace=n=>A[n]?.
speed||clamp(bw*.7/(A[n]||A.walk).seq.length,.4,4),moves={walk:{id:"walk",speed:pace("walk")}};moves.run=A.run?{id:"run",speed:A.run.speed||pace("walk")*1.8}:{...moves.walk,rate:1.9},
moves.carry=A.carry?{id:"carry",speed:pace("carry")}:{...moves.walk};for(let n of["sneak","flee"])A[n]&&(moves[n]={id:n,speed:pace(n),hidden:!0});m.nature?.flies&&(moves.fly={id:"f\
ly",speed:A.fly.speed||3,hidden:!0});let hang=m.nature?.hangs&&{feet:{x:fx,y:H3-fy},up:states.air[0],walk:{id:"roof:walk",speed:pace("walk")},states:Object.fromEntries(["idle","qui\
et","moment","thinking","writing","tool","subagents","waiting","asleep","waking","tap","tickle","done","failed","thanks"].map(s=>[s,states[s].map(n=>`roof:${n}`)]))};if(hang)for(let n of new Set(
["walk",...Object.values(hang.states).flat().map(x=>x.slice(5))])){anims[`roof:${n}`]={...anims[n],name:`${anims[n].name}, upside down`};for(let l of[cues,daily,ends])l[n]&&(l[`roo\
f:${n}`]=l[n])}let run2=runner({id:m.id,pics,mixed,has:n=>!!A[n]}),scene2=l=>s=>run2(s,l),what2=(x,more={})=>({...more,play:x.steps?scene2(x.steps):A[x.play||x.id]?x.play||x.id:states[x.
play||x.id]?.[0]}),foods=m.foods?.length?m.foods:[{id:"cookie",name:"Cookie",picture:"cookie"},{id:"apple",name:"Apple",picture:"apple"}],things=m.things?.length?m.things:[{id:"gif\
t",name:"Present",picture:"gift",use:"party",gives:"snack"},{id:"flower",name:"Flower",picture:"flower",use:"thanks"},{id:"egg",name:"Egg",picture:"egg",gives:"friend"}],goods4=[...things,
...foods],eggs=m.secrets?.length?m.secrets:EGGS,named2=(l,on)=>l.filter(x=>x.on===on).map(x=>x.id),keep2=(x,...ks)=>Object.fromEntries(ks.filter(q=>x[q]!==void 0).map(q=>[q,x[q]])),
firstOf=l=>{let s=l.find(q=>(q.do==="play"||q.do==="keep")&&q.who!=="them");return s?A[s.what]?s.what:states[s.what]?.[0]||"idle":states.done[0]},half=Math.max(2,Math.round(bh/17)),
small={w:Math.ceil(cw/half),h:Math.ceil(ch/half)},smallOf=r=>{let key=`small:${r.x},${r.y}`;if(!cells2.has(key)){let p=cell(r);cells2.set(key,{...small,px:Array.from({length:small.
w*small.h},(_,i)=>p.px[Math.min(ch-1,(i/small.w|0)*half+(half>>1))*cw+Math.min(cw-1,i%small.w*half+(half>>1))]||null)})}return cells2.get(key)},LITTLE={walking:"walk",working:"work",
done:"happy",happy:"happy",jumping:"jump"},smallAnim=s=>A[LITTLE[s]]?LITTLE[s]:"idle",pack={custom:!0,id:m.id,name:m.name,about:m.about||"",by:m.by||"",W:W2,H:H3,feet:{x:fx,y:fy},body:{
w:bw,h:bh,over:2,reach:Math.max(bw*.5+4,Math.abs(points.hand[0]-feet[0]))},turn:"flip",faces,standing:{...still,by:k},gaze:m.looks?.off?!1:m.looks?.quick?{speed:[0,2,3,5,7,9][m.looks.
quick]}:{},anims,states,moves,draw:draw2,total:(n,cycles)=>length(n.startsWith("roof:")?n.slice(5):n,cycles),intro:n=>plan[n.replace("roof:","")]?.move||plan[n.replace("roof:","")]?.
still?0:A[plan[n.replace("roof:","")].a].intro,outro:n=>plan[n.replace("roof:","")]?.move||plan[n.replace("roof:","")]?.still?0:A[plan[n.replace("roof:","")].a].outro,fps:n=>plan[n.
replace("roof:","")].fps,thing,things:things.map(x=>({...keep2(x,"id","name","gives","says"),use:x.steps?scene2(x.steps):A[x.use]?x.use:(states[x.use]||states.party)[0]})),foods:foods.
map(x=>({...keep2(x,"id","name","rarity","season"),eat:"auto-eat"})),wear:[{id:"plain",name:"As it is"},...(m.outfits||[]).map(x=>keep2(x,"id","name","rarity","season","auto"))],colours:[
{id:"own",name:"Its own",swatch:main(still)},...(m.colours||[]).map(x=>keep2(x,"id","name","swatch","rarity","season"))],dress:(outfit,colour3)=>({outfit,colour:colour3}),tailor:{...Object.
fromEntries(["head","neck"].map(on=>[on,(id3,p)=>{p?(outfits[id3]={on,picture:id3,at:[p.x,p.y]},pics[id3]=p):(delete outfits[id3],delete pics[id3]),made2.clear()}])),food:(id3,p)=>{
goods4.splice(0,goods4.length,...goods4.filter(x=>x.id!==id3),...p?[{id:id3,picture:id3}]:[]),p?pics[id3]=p:delete pics[id3]},bite:["auto-eat"]},mouth:[Math.abs(points.mouth[0]-feet[0]),
feet[1]-points.mouth[1]],heavy:{heavy:.5,"very-heavy":1}[m.nature?.weight]||0,steals:m.nature?.steals??.2,pranks:{...m.nature?.starts},sayings:m.sayings?.length?m.sayings:["…"],secrets:eggs.
map(x=>({...what2(x),...x.steps&&{like:firstOf(x.steps)},...x.stolen&&{stolen:{...keep2(x.stolen,"nice"),by:x.stolen.by||"anyone",often:x.stolen.often??.5,play:(s,g)=>run2(s,x.stolen.
steps,s.pet,g)}},...keep2(x,"id","name","hint","on","level"),...x.wear&&{wear:[x.wear]}})),crowd:Object.fromEntries(eggs.filter(x=>x.others).map(x=>[x.id,x.others])),acts:(m.tricks||
[]).map(x=>({id:x.id,name:x.name,...what2(x)})),scenes:(m.together||[]).map(x=>({...keep2(x,"id","name","only","starts","mood","if"),with:x.with||"anyone",often:x.often||2,play:(s,me,them)=>run2(
s,x.steps,me,them)})),reacts:(m.when||[]).map(x=>({...keep2(x,"on","of","if"),often:x.often??1,play:(s,them)=>run2(s,x.steps,void 0,them)})),achievements:m.achievements||[],...hang&&
{hang},sounds:{...voice2,cues,soft:daily,ends},placed,hands,...band&&{stand:[band.at==="hand"?0:band.shots[0].w,0]},...m.outfits?.some(x=>x.hero)&&{costume:m.outfits.find(x=>x.hero).
id},...(missing.includes("slip")||A.slip?.once)&&{glide:missing.includes("slip")?LYING:[length("slip")-1,length("slip")]},...m.outfits?.length&&{slots:Object.fromEntries(["head","n\
eck","hand","full"].map(q=>[q,named2(m.outfits,q)]).filter(q=>q[1].length))},...(A.swim||m.nature?.sinks)&&{swim:m.nature?.sinks?{sinks:!0}:{id:"swim",deep:Math.round(bh*.3)}},little:{
names:["small"],...small,feet:{x:Math.round(feet[0]/half),y:Math.round(feet[1]/half)},gap:small.w+6,scale:1,speed:26,fps:8,total:(_,s)=>A[smallAnim(s)].seq.length,draw:(_,s,f,{dir}={})=>{
let a=A[smallAnim(s)];return{...smallOf(a.at[a.seq[f%a.seq.length]]),flip:dir*faces<0}}},drawn:Object.keys(A),missing,ok:(is,pet,them)=>run2.ok(is,pet,them)},blank={n:{},secrets:[],
badges:[],xp:0,days:0};return pack.achievements=achievementsFor(pack).filter(a=>{let[n,of]=reach(pack,blank,a.when);return of>0&&n<of&&(a.id!=="wardrobe"||pack.wear.length>1)}),pack.
badge=(a,got)=>badge(m.id,a,got),{pack,problems}}var main=p=>{let n=new Map;for(let c of p.px)c&&n.set(c.slice(0,7),(n.get(c.slice(0,7))||0)+1);let l=[...n].sort((a,b)=>b[1]-a[1]),
light=c=>[1,3,5].reduce((s,i)=>s+parseInt(c.slice(i,i+2),16),0);return(l.find(([c])=>light(c)>150&&light(c)<700)||l[0])[0]};var MB=n=>`${Math.round(n/1048576*10)/10} MB`,oops=(at4,text4)=>({at:at4,text:text4,level:"error"}),Unreadable=class extends Error{},no=(text4,named2)=>{throw new Unreadable(named2?
text4:`The file ${text4}`)},u16=(b,i)=>b[i]|b[i+1]<<8,u32=(b,i)=>(u16(b,i)|u16(b,i+2)<<16)>>>0,isZip=b=>u32(b,0)===67324752;async function inflate(bytes,most){let reader=new Blob([
bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),parts2=[],n=0;for(;;){let{done,value}=await reader.read();if(done)break;(n+=value.length)>most&&(reader.
cancel().catch(()=>{}),no(`unpacks to more than ${MB(LIMITS.unpacked)}`)),parts2.push(value)}let out=new Uint8Array(n),at4=0;for(let p of parts2)out.set(p,at4),at4+=p.length;return out}
async function unzip(b){let end=b.length-22;for(;end>=0&&end>b.length-65600&&u32(b,end)!==101010256;)end--;(end<0||u32(b,end)!==101010256)&&no("is cut off or damaged: the end of th\
e zip is missing");let count4=u16(b,end+10),out=[],at4=u32(b,end+16),left2=LIMITS.unpacked;count4>500&&no(`holds ${count4} files, that is no mascot`);for(let i=0;i<count4;i++){(at4+
46>b.length||u32(b,at4)!==33639248)&&no("is damaged");let flags=u16(b,at4+8),how=u16(b,at4+10),size2=u32(b,at4+20),named2=u16(b,at4+28),name2=new TextDecoder().decode(b.subarray(at4+
46,at4+46+named2)),head=u32(b,at4+42);at4+=46+named2+u16(b,at4+30)+u16(b,at4+32);let base=name2.split(/[\\/]/).pop();if(!base||base.startsWith(".")||name2.startsWith("__MACOSX")||!/\.(json|png|webp)$/i.
test(base))continue;out.length>=LIMITS.files&&no(`holds more than ${LIMITS.files} files`),flags&1&&no("has a password"),(head+30>b.length||u32(b,head)!==67324752)&&no("is damaged");
let from=head+30+u16(b,head+26)+u16(b,head+28),raw=b.subarray(from,from+size2);how&&how!==8&&no("is packed in a way that can’t be read here. Make a normal zip"),!how&&raw.length>
left2&&no(`unpacks to more than ${MB(LIMITS.unpacked)}`);let bytes=raw;if(how)try{bytes=await inflate(raw,left2)}catch(e){if(e instanceof Unreadable)throw e;no(`is damaged: ${base}\
 can’t be unpacked`)}left2-=bytes.length,out.push({name:base,bytes})}return out}var table,crc=b=>{table||=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?3988292384^
n>>>1:n>>>1;return n});let c=-1;for(let i=0;i<b.length;i++)c=table[(c^b[i])&255]^c>>>8;return~c>>>0};function zip(files){let heads=[],parts2=[],at4=0;for(let{name:name2,bytes}of files){
let n=new TextEncoder().encode(name2),h=new DataView(new ArrayBuffer(46));h.setUint32(0,33639248,!0),h.setUint16(4,20,!0),h.setUint16(6,20,!0),h.setUint16(8,2048,!0),h.setUint16(14,
33,!0),h.setUint32(16,crc(bytes),!0),h.setUint32(20,bytes.length,!0),h.setUint32(24,bytes.length,!0),h.setUint16(28,n.length,!0),h.setUint32(42,at4,!0);let front=new Uint8Array(30);
front.set(new Uint8Array(h.buffer,6,26),4),new DataView(front.buffer).setUint32(0,67324752,!0),parts2.push(front,n,bytes),heads.push(new Uint8Array(h.buffer),n),at4+=30+n.length+bytes.
length}let size2=heads.reduce((s,x)=>s+x.length,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,101010256,!0),end.setUint16(8,files.length,!0),end.setUint16(10,files.length,
!0),end.setUint32(12,size2,!0),end.setUint32(16,at4,!0);let out=new Uint8Array(at4+size2+22),to=0;for(let p of[...parts2,...heads,new Uint8Array(end.buffer)])out.set(p,to),to+=p.length;
return out}function sizeOf(b){let be=i=>(b[i]<<24|b[i+1]<<16|b[i+2]<<8|b[i+3])>>>0,word3=i=>String.fromCharCode(...b.subarray(i,i+4));if(b.length>24&&be(0)===2303741511&&be(4)===218765834&&
word3(12)==="IHDR")return{type:"image/png",w:be(16),h:be(20)};if(b.length>30&&word3(0)==="RIFF"&&word3(8)==="WEBP"){let u24=i=>b[i]|b[i+1]<<8|b[i+2]<<16,kind=word3(12);if(kind==="V\
P8X")return{type:"image/webp",w:u24(24)+1,h:u24(27)+1};if(kind==="VP8 ")return{type:"image/webp",w:u16(b,26)&16383,h:u16(b,28)&16383};if(kind==="VP8L"){let n=u32(b,21);return{type:"\
image/webp",w:(n&16383)+1,h:(n>>>14&16383)+1}}}return null}async function pixels(bytes,type){let img=await createImageBitmap(new Blob([bytes],{type}),{premultiplyAlpha:"none",colorSpaceConversion:"\
none"}),c=Object.assign(document.createElement("canvas"),{width:img.width,height:img.height}),g=c.getContext("2d",{willReadFrequently:!0});return g.drawImage(img,0,0),img.close(),{
width:c.width,height:c.height,data:g.getImageData(0,0,c.width,c.height).data}}var NAMES={stand:"idle",standing:"idle",walking:"walk",move:"walk",running:"run",sleeping:"sleep",jumping:"\
jump",falling:"fall",flying:"fly",waving:"wave",eating:"eat",working:"work",reading:"read",swimming:"swim"},slug=s=>s.normalize("NFKD").replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase().
replace(/[^a-z0-9]+/g,"-").replace(/^[-0-9]+|-+$/g,"").slice(0,30).replace(/-+$/,"");function tagsOf(json){let list3=Array.isArray(json?.frames)?json.frames:json?.frames&&typeof json.
frames=="object"?Object.values(json.frames):[];if(!list3.length||list3.length>LIMITS.frames)return`has ${list3.length} frames`;let frames2=[];for(let f of list3){let r=f?.frame,s=f?.
spriteSourceSize||{},n=v=>Number.isInteger(v)&&v>=0&&v<=LIMITS.side?v:null;if(!r||[r.x,r.y,r.w,r.h].some(v=>n(v)===null))return"has a frame without a place on the sheet";if(f.rotated)
return'has turned frames. Export it again without "Rotated"';frames2.push({ms:Math.min(5e3,Math.max(20,Number(f.duration)||100)),at:{x:r.x,y:r.y,w:r.w,h:r.h,dx:n(s.x)||0,dy:n(s.y)||
0},size:[n(f.sourceSize?.w)||r.w,n(f.sourceSize?.h)||r.h]})}let anims=Object.create(null),tags=Array.isArray(json.meta?.frameTags)?json.meta.frameTags:[];for(let t of tags.slice(0,
80)){let name2=typeof t?.name=="string"&&slug(t.name),id3=NAMES[name2]||name2;if(!id3||!Number.isInteger(t.from)||!Number.isInteger(t.to)||t.from<0||t.to>=frames2.length||t.to<t.from)
continue;let l=frames2.slice(t.from,t.to+1);/reverse/.test(t.direction)&&l.reverse(),/^pingpong/.test(t.direction)&&l.length>2&&(l=[...l,...l.slice(1,-1).reverse()]),anims[id3]||=l}
return tags.length||(anims.idle=frames2),{size:frames2[0].size,anims}}var CODEX={w:192,h:208,columns:8},ROWS2={idle:{row:0,frames:6,times:[280,110,110,140,140,320]},walk:{row:1,frames:8,
fps:9},run:{row:1,frames:8,fps:14},wave:{row:3,frames:4,times:[140,140,140,280]},jump:{row:4,frames:5,times:[140,140,140,140,280]},sad:{row:5,frames:8,times:[140,140,140,140,140,140,
140,240]},waiting:{row:6,frames:6,times:[150,150,150,150,150,260]},work:{row:7,frames:6,times:[120,120,120,120,120,220]},read:{row:8,frames:6,times:[150,150,150,150,150,280]}},isCodex=s=>s&&
s.w===CODEX.w*CODEX.columns&&s.h%CODEX.h===0&&s.h>=CODEX.h*9,free=(id3,taken)=>{let s=goodId(id3)?id3:"my-mascot";return taken.includes(s)?`${s.slice(0,26)}-pet`:s},line=(v,n)=>typeof v==
"string"?v.replace(/\s+/g," ").trim().slice(0,n):"";async function open(files,opts={}){try{return await read(files,opts)}catch(e){if(e instanceof Unreadable)return{pack:null,mascot:null,
file:null,from:"",problems:[oops("",e.message)]};throw e}}async function read(files,{taken=[],known:known5=[],decode=pixels}){let total=files.reduce((n,f)=>n+f.bytes.length,0);(!files.
length||!total)&&no("is empty"),total>LIMITS.file&&no(`is ${MB(total)}, the most is ${MB(LIMITS.file)}`);let packed=files.find(f=>f.bytes.length>22&&isZip(f.bytes));packed&&(files=
await unzip(packed.bytes));let at4=new Map;for(let f of files)at4.set(f.name.toLowerCase(),f);let get=n=>at4.get(n?.toLowerCase()),json=f=>{try{return JSON.parse(new TextDecoder().
decode(f.bytes))}catch(e){let n=+/position (\d+)/.exec(e.message)?.[1],row3=Number.isFinite(n)?new TextDecoder().decode(f.bytes).slice(0,n).split(`
`).length:+/line (\d+)/.exec(e.message)?.[1];no(`${f.name} can’t be read${row3?`, look at line ${row3}`:""}. Often a comma is missing or there is one too many`,!0)}},pictures=files.
filter(f=>/\.(png|webp)$/i.test(f.name)),jsons=files.filter(f=>/\.json$/i.test(f.name)),raw,from="mascot",tags=null,own2=get("mascot.json")||jsons.find(f=>/"format"\s*:/.test(new TextDecoder().
decode(f.bytes.subarray(0,4e3)))&&json(f)?.sheet),pet=get("pet.json"),codex=pictures.find(p=>isCodex(sizeOf(p.bytes)));if(own2)raw=json(own2);else if(codex&&(pet||pictures.length===
1)){let p=pet?json(pet):{},sheet2=get(typeof p.spritesheetPath=="string"?p.spritesheetPath.split(/[\\/]/).pop():"")||codex,plain3=codex.name.replace(/\.\w+$/,""),name2=line(p.displayName,
24)||(/^(sprite)?sheet$/i.test(plain3)?"My pet":line(plain3,24));from="codex",raw={format:FORMAT,id:free(slug(line(p.id,60)||name2),taken),name:name2,...line(p.description,120)&&{about:line(
p.description,120)},sheet:{file:sheet2.name,cell:[CODEX.w,CODEX.h],shrink:3},animations:ROWS2}}else{let ase=jsons.find(f=>json(f)?.frames);if(ase){let j=json(ase),sheet2=get(typeof j.
meta?.image=="string"?j.meta.image.split(/[\\/]/).pop():"")||pictures.length===1&&pictures[0],plain3=ase.name.replace(/\.\w+$/,"");sheet2||no(`${ase.name} is from Aseprite, but its\
 picture isn’t here. Choose both files together`,!0),from="aseprite",raw={format:FORMAT,id:free(slug(plain3),taken),name:line(plain3,24)||"My mascot",sheet:{file:sheet2.name,aseprite:ase.
name},animations:{}};let s=tagsOf(j).size,big=s&&Math.ceil(Math.max(...s)/LIMITS.cell);big>1&&(raw.sheet.shrink=big)}else pet?no("has a pet.json, but no sheet of 1536 by 1872 besid\
e it"):jsons.length?no("holds no mascot.json"):pictures.length?no("is only a picture. It needs a mascot.json beside it that says where the animations are, or the JSON that Aseprite\
 exports. Choose both files together"):no("is no mascot. It should be a .mascot file, or a zip with a mascot.json in it")}if(raw?.sheet?.aseprite){let f=get(raw.sheet.aseprite),t=f?
tagsOf(json(f)):"isn’t here";if(typeof t=="string")return{pack:null,mascot:null,file:null,from,problems:[oops("sheet.aseprite",`${raw.sheet.aseprite} ${t}`)]};tags=t}let{mascot,files:need=[],
problems}=check(raw,{taken,known:known5,aseprite:!!tags}),done=more=>({pack:null,mascot,file:null,from,problems:[...problems,...more||[]]});if(!mascot)return done();let images={},keep2=[];
for(let n of need){let f=get(n),s=f&&sizeOf(f.bytes);if(f){if(!s)return done([oops(n,"is no PNG or WebP picture")]);if(!s.w||!s.h||s.w>LIMITS.side||s.h>LIMITS.side||s.w*s.h>LIMITS.
area)return done([oops(n,`is ${s.w} by ${s.h}: too large. ${LIMITS.side} on a side is the most, and ${LIMITS.area/1e6} million pixels in all`)]);try{images[n]=await decode(f.bytes,
s.type)}catch{return done([oops(n,"can’t be opened, the picture is damaged")])}keep2.push({name:n,bytes:f.bytes})}}let made2=custom(mascot,images,tags);if(problems.push(...made2.
problems),!made2.pack)return done();let text4=new TextEncoder().encode(JSON.stringify(raw,null,2)+`
`);return tags&&keep2.push({name:raw.sheet.aseprite,bytes:get(raw.sheet.aseprite).bytes}),{pack:made2.pack,mascot,file:zip([{name:"mascot.json",bytes:own2?own2.bytes:text4},...keep2]),
from,problems}}var GAP2=2e4,MOST={outfits:40,colours:16,snacks:16,tricks:24,animations:40,places:12,mascots:4},LARGEST={head:[44,32],neck:[44,32],snack:[16,16],frame:[128,128],prop:[64,64]},{bad:bad2,
text:text3,number:number2,whole:whole2,yes:yes2,colour:colour2,id:id2,word:word2,list:list2,some:some2,map:map2,object:object2,either:either2,steps:steps2}=types,fn={check:(v,at4,c)=>typeof v==
"function"?v:bad2(c,at4,"should be a function"),says:"function"},isText2=v=>typeof v=="string",isThing=v=>!!v&&typeof v=="object",drawing={check:(v,at4,c)=>{if(Array.isArray(v?.rows)){
let rows=v.rows,w=Math.max(0,...rows.map(r=>isText2(r)?r.length:0));if(!rows.every(isText2)||!w)return bad2(c,`${at4}.rows`,"should be a list of texts, one for each row");if(w>256||
rows.length>256)return bad2(c,at4,"is larger than 256 by 256");let key=map2(colour2,64,{check:k=>k}).check(v.colours||{},`${at4}.colours`,c);if(!key)return;let none=[...new Set(rows.
join(""))].filter(k=>k!=="."&&k!==" "&&!key[k]);return none.length?bad2(c,`${at4}.colours`,`has no colour for "${none[0]}"`):{w,h:rows.length,px:rows.flatMap(r=>[...r.padEnd(w,".")].
map(k=>key[k]||null))}}return isThing(v)&&v.w>0&&v.h>0&&v.w<=256&&v.h<=256&&v.px?.length===v.w*v.h?{w:v.w,h:v.h,px:Array.from(v.px,x=>/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(x)?x:null)}:
bad2(c,at4,'should be a picture: { rows: ["..k..", ...], colours: { k: "#17131f" } }')},says:"picture"},image=[either2([isText2,id2],[isThing,drawing]),"A picture, or the name of o\
ne in `pictures`",!0],point3=some2(2,number2(-64,256),"two numbers like [8, 11]"),goods2={id:[id2,"",!0],name:[text3(40),"",!0]},forWhom={for:[list2(id2,40,1),"Only for these masco\
ts"]},price={rarity:[word2(Object.keys(RARITY)),""]},piece=either2([isText2,id2],[isThing,object2({picture:image,pin:[point3,""]})]),DESCRIPTION=object2({id:[id2,"",!0],name:[text3(
40),"",!0],pictures:[map2(drawing,80),""],places:[list2(object2({...goods2,elements:[fn,"",!0],at:[fn,""],hang:[yes2,""],on:[yes2,""]}),MOST.places),""],avoid:[fn,""],outfits:[list2(
object2({...goods2,on:[word2(["head","neck","full"]),"",!0],picture:[image[0],""],pin:[point3,""],head:[piece,""],neck:[piece,""],tones:[some2(3,colour2,"three colours, from dark t\
o light"),""],...forWhom,...price}),MOST.outfits),""],colours:[list2(object2({...goods2,tones:[some2(3,colour2,"three colours, from dark to light"),"",!0],...forWhom,...price}),MOST.
colours),""],snacks:[list2(object2({...goods2,picture:image,...forWhom,...price}),MOST.snacks),""],animations:[list2(object2({id:goods2.id,name:[text3(40),""],frames:[list2(image[0],
120,1),"",!0],feet:[point3,""],fps:[number2(1,30),""],once:[yes2,""],moments:[list2(word2(Object.keys(STATES)),20),""],for:[list2(id2,40,1),"",!0]}),MOST.animations),""],tricks:[list2(
object2({...goods2,steps:[steps2,"",!0],...forWhom}),MOST.tricks),""],mascots:[list2({check:(v,at4,c)=>isText2(v)||v instanceof Uint8Array?v:bad2(c,at4,"should be the address of a \
.mascot, or its bytes")},MOST.mascots),""]}),REACT=object2({who:[id2,""],text:[text3(160),""],asked:[yes2,""],onClick:[fn,""]}),fail=c=>{let l=c.problems.filter(p=>p.level==="error");
if(l.length)throw new Error(`pixelMascots: ${l.map(p=>`${p.at} ${p.text}`).join("; ")}`)};function sewn(pic2,pin,flip){let p=flip?mirrored(pic2):pic2,pal={},names=new Map,rows=[];for(let y=0;y<
p.h;y++)rows.push(p.px.slice(y*p.w,(y+1)*p.w).map(c=>{if(!c)return".";if(!names.has(c)){let k=String.fromCharCode(57344+names.size);names.set(c,k),pal[k]=c.slice(0,7)}return names.
get(c)}).join(""));let x=Math.round(pin[0]);return{...p,rows,pal,x:flip?p.w-1-x:x,y:Math.round(pin[1])}}var dark=c=>[.3,.59,.11].reduce((n,k,i)=>n+k*parseInt(c.slice(1+i*2,3+i*2),16),
0)<80,EYE="#ffe08a",lent=new WeakMap;function lend(pack){if(lent.has(pack))return lent.get(pack);let own2=Object.fromEntries(["draw","total","fps","intro","outro","dress","thing"].
map(k=>[k,pack[k]])),plan=Object.create(null),suits=Object.create(null),food=Object.create(null),{W:W2,H:H3,feet,body}=pack,[base,stands2]=pack.tailor?.bite||[],moved2=mover({W:W2,
H:H3,fx:feet.x,fy:feet.y,faces:pack.faces||1,bw:body.w,bh:body.h}),still=o=>({...o,from:void 0,mix:1});pack.draw=(n,f,o={})=>{o.from&&!o.from.P&&!pack.custom&&(o=still(o));let p=plan[n];
if(p?.move){let at4=Math.floor(f*pack.fps(p.of)/MOVE_FPS)%pack.total(p.of),t=p.once?Math.min(1,f/(MOVE_FRAMES-1)):f%MOVE_FRAMES/MOVE_FRAMES;return moved2(pack.draw(p.of,at4,still(o)),
MOVES[p.move](t))}if(p){let pic2=p.frames[p.once?Math.min(f,p.frames.length-1):f%p.frames.length],out=new Array(W2*H3).fill(null),x0=feet.x-Math.round(pic2.at[0]),y0=feet.y-Math.round(
pic2.at[1]);return pic2.px.forEach((c,i)=>{let x=x0+i%pic2.w,y=y0+Math.floor(i/pic2.w);c&&x>=0&&y>=0&&x<W2&&y<H3&&(out[y*W2+x]=c)}),out}let items=pack.hands?.items;if(n!==base||!stands2||
!food[o.item]||!items?.[o.item])return own2.draw(n,f,o);let mine=items[stands2];items[stands2]=items[o.item];try{return own2.draw(n,f,o)}finally{items[stands2]=mine}},pack.total=(n,cycles=1)=>plan[n]?
(plan[n].move?MOVE_FRAMES:plan[n].frames.length)*(plan[n].once?1:cycles):own2.total(n,cycles),pack.fps=n=>plan[n]?plan[n].move?MOVE_FPS:plan[n].fps:own2.fps(n),pack.intro=n=>plan[n]?
0:own2.intro(n),pack.outro=n=>plan[n]?0:own2.outro(n),pack.dress=(wear,tint)=>{let s=suits[wear];return s?own2.dress(s.wear||pack.wear[0].id,s.colour||tint):own2.dress(wear,tint)},
pack.thing=(n,o)=>food[n]||own2.thing(n,o);let host={plan,suits,food,base,mixed:(n,move)=>{let name2=`${n}~${move}`;if(!plan[name2]){let once=["fall","getup"].includes(move);plan[name2]=
{of:n,move,once},pack.anims[name2]={name:`${pack.anims[n].name}, ${MOTIONS[move].toLowerCase()}`,group:"Stand-in",once}}return name2}};return lent.set(pack,host),host}var drop=(l,x)=>{
let i=l?l.indexOf(x):-1;i>=0&&l.splice(i,1)},Addon=class{constructor(d,store){Object.assign(this,{d,id:d.id,name:d.name,store,on:!1,undo:new Map,last:-1e9,packs:[]}),this.from={id:d.
id,name:d.name},this.pics=Object.assign(Object.create(null),PICS,d.pictures),this.moves=new Set((d.animations||[]).map(a=>a.id)),this.clothes=new Set((d.outfits||[]).map(a=>a.id))}get counts(){
return Object.fromEntries(["places","outfits","colours","snacks","tricks","mascots"].filter(k=>this.d[k]?.length).map(k=>[k,this.d[k].length]))}named(x){return`${this.id}:${x}`}check(c){
let pic2=(v,at4,[w,h])=>{let p=isText2(v)?this.pics[v]:v;return p?p.w>w||p.h>h?bad2(c,at4,`is ${p.w} by ${p.h}, the largest is ${w} by ${h}`):p.px.some(Boolean)?p:bad2(c,at4,"is em\
pty: nothing is drawn there"):bad2(c,at4,`is "${v}", and there is no such picture`)},names=(k,l)=>{let seen=new Set;for(let[i,x]of(l||[]).entries())seen.has(x.id)&&bad2(c,`${k}[${i}\
].id`,`is "${x.id}", and another one is called that too`),seen.add(x.id)};for(let k of["places","outfits","colours","snacks","animations","tricks"])names(k,this.d[k]);let sat=(v,on,at4,pin)=>{
let o=isText2(v)||v?.rows||v?.px?{picture:v,pin}:v,p=pic2(o.picture,at4,LARGEST[on]);return p&&{pic:p,pin:o.pin||(on==="head"?[(p.w-1)/2,p.h-1]:[(p.w-1)/2,1])}};this.wear=(this.d.outfits||
[]).map((o,i)=>{let at4=`outfits[${i}]`;return o.on==="full"?(!o.head&&!o.neck&&!o.tones&&bad2(c,at4,"is a whole costume, and needs `head`, `neck` or `tones`"),{...o,head:o.head&&sat(
o.head,"head",`${at4}.head`),neck:o.neck&&sat(o.neck,"neck",`${at4}.neck`)}):o.picture?{...o,[o.on]:sat(o.picture,o.on,`${at4}.picture`,o.pin)}:bad2(c,`${at4}.picture`,"is missing")}),
this.eats=(this.d.snacks||[]).map((x,i)=>({...x,pic:pic2(x.picture,`snacks[${i}].picture`,LARGEST.snack)})),this.films=(this.d.animations||[]).map((a,i)=>({...a,frames:a.frames.map(
(x,n)=>{let p=pic2(x,`animations[${i}].frames[${n}]`,LARGEST.frame);return p&&{...p,at:a.feet||[p.w/2,p.h]}})})),this.acts=(this.d.tricks||[]).map((x,i)=>({...x,steps:this.known(x.
steps,c,`tricks[${i}].steps`)}))}known(l,c,at4){return l.map((x,i)=>{let y={...x},here=`${at4}[${i}]`;x.what&&this.moves.has(x.what)&&(x.do==="play"||x.do==="keep")&&(y.what=this.named(
x.what)),x.picture&&!this.pics[x.picture]&&bad2(c,`${here}.picture`,`is "${x.picture}", and there is no such picture`),x.is?.wears&&this.clothes.has(x.is.wears)&&(y.is={...x.is,wears:this.
named(x.is.wears)});for(let k of["steps","then","else"])x[k]&&(y[k]=this.known(x[k],c,`${here}.${k}`));return x.lists&&(y.lists=x.lists.map((q,n)=>this.known(q,c,`${here}.lists[${n}\
]`))),y})}play(pack,l){let{mixed}=lend(pack);return stage2=>runner({id:pack.id,pics:this.pics,mixed,has:n=>!!pack.anims[n]})(stage2,l)}fit(pack){if(this.undo.has(pack)||!pack.tailor)
return;let{from}=this,host=lend(pack),out=[],may=x=>!x.for||x.for.includes(pack.id),flip=(pack.faces||1)<0,put2=(l,x)=>{l.push(x),out.push(()=>drop(l,x))},keep2=(x,name2)=>({id:name2,
name:x.name,from,auto:!1,...x.rarity&&{rarity:x.rarity}}),slot=(on,name2)=>{pack.slots||(pack.slots={},out.push(()=>delete pack.slots));let l=pack.slots;l[on]||(l[on]=[],out.push(()=>delete l[on])),
put2(l[on],name2)},sew=(on,name2,x)=>{out.push(()=>pack.tailor[on](name2,null)),pack.tailor[on](name2,sewn(x.pic,x.pin,flip)),slot(on,name2)},dye=(name2,tones)=>{out.push(()=>pack.
tailor.colour(name2,null)),pack.tailor.colour(name2,tones,dark(tones[1])?EYE:void 0)};for(let x of this.wear.filter(may)){let name2=this.named(x.id);if(x.on!=="full"){sew(x.on,name2,
x[x.on]),put2(pack.wear,keep2(x,name2));continue}let parts2=["neck","head"].filter(on=>x[on]),dyed=x.tones&&pack.tailor.colour;if(!(!parts2.length&&!dyed)){for(let on of parts2)sew(
on,`${name2}.${on}`,x[on]);dyed&&dye(name2,x.tones),host.suits[name2]={wear:parts2.map(on=>`${name2}.${on}`).join("+"),colour:dyed&&name2},out.push(()=>delete host.suits[name2]),slot(
"full",name2),put2(pack.wear,keep2(x,name2))}}for(let x of pack.tailor.colour?(this.d.colours||[]).filter(may):[]){let name2=this.named(x.id);dye(name2,x.tones),put2(pack.colours,{
...keep2(x,name2),swatch:x.tones[1]})}for(let x of this.eats.filter(may)){let name2=this.named(x.id),items=!pack.custom&&pack.hands?.items,own2=pack.foods.find(f=>f.eat===host.base)||
pack.foods[0];if(host.food[name2]=x.pic,items){let{rect,whole:large}=pack.hands,{w,h,px}=x.pic;items[name2]=(d,a,b)=>{let x0=Math.round(a)-(w>>1),y0=Math.round(b)-h+1,draw2=()=>px.
forEach((c,i)=>c&&rect(d,x0+i%w,y0+Math.floor(i/w),1,1,c));large?large(a,b,draw2):draw2()}}pack.tailor.food?.(name2,x.pic);let mine=this.store.save.pets[pack.id];mine&&(mine.snacks[name2]??=
0),put2(pack.foods,{...keep2(x,name2),eat:host.base||own2.eat,...own2.skip&&{skip:!0}}),out.push(()=>pack.tailor.food?.(name2,null))}for(let x of this.films.filter(may)){let name2=this.
named(x.id);host.plan[name2]={fps:x.fps||8,once:!!x.once,frames:x.frames.map(p=>flip?{...mirrored(p),at:[p.w-p.at[0],p.at[1]]}:p)},pack.anims[name2]={name:x.name||x.id,group:this.name,
once:!!x.once};for(let s of x.moments||[])Array.isArray(pack.states[s])&&put2(pack.states[s],name2);out.push(()=>delete pack.anims[name2])}for(let x of this.acts.filter(may))pack.acts||
(pack.acts=[],out.push(()=>delete pack.acts)),put2(pack.acts,{id:this.named(x.id),name:x.name,from,play:this.play(pack,x.steps)});this.undo.set(pack,out),album.clear()}strip(pack){
let l=this.undo.get(pack);if(this.undo.delete(pack),l)for(let fn2 of l.reverse())fn2()}};function createAddons({store,places,rules}){let all2=[],spots2=(x,on)=>{for(let p of x.d.places||
[]){let id3=x.named(p.id);if(on){let safe=(f,none)=>f&&(e=>attempt(x,()=>f(e))??none);places.push({...p,id:id3,from:x.from,elements:safe(p.elements,[]),at:safe(p.at)}),rules.places.
push(id3),rules.defaults.places??=[places[0].id],p.on!==!1&&rules.defaults.places.push(id3)}else drop(places,places.find(q=>q.id===id3)),drop(rules.places,id3),drop(rules.defaults.
places,id3)}},attempt=(x,f)=>{try{return f()}catch(e){x.told||console.error(`pixel mascots: ${x.name}`,e),x.told=!0;return}},bytesOf=async v=>isText2(v)?new Uint8Array(await(await fetch(
v)).arrayBuffer()):v,invite=async x=>{for(let v of x.d.mascots||[])try{let{pack,problems}=await open([{name:"guest.mascot",bytes:await bytesOf(v)}],{known:store.packs.map(p=>p.id)});
if(!x.on||!all2.includes(x))return;if(!pack)throw new Error(problems.map(p=>`${p.at} ${p.text}`).join("; "));if(store.pack(pack.id)){console.warn(`pixel mascots: ${x.name} brings "${pack.
id}", and one with that name lives here already`);continue}pack.from=x.from,x.packs.push(pack),store.add(pack)}catch(e){console.error(`pixel mascots: ${x.name}`,e)}},start=x=>{x.on=
!0,spots2(x,!0);for(let p of store.packs)x.fit(p);invite(x)},stop=x=>{x.on=!1,spots2(x,!1);for(let p of x.packs.splice(0))store.pack(p.id)===p&&store.remove(p.id,!1);for(let p of[...x.
undo.keys()])x.strip(p)},who2=(x,{who:id3,asked})=>{let w=store.world;if(!x.on||!all2.includes(x)||!w||w.gone||w.calm(asked)||!asked&&now()-x.last<GAP2)return null;let l=w.pets.filter(
p=>(!id3||p.id===id3)&&!p.gone&&!p.dead&&!p.held&&!p.silent);return l.length?{w,l}:null},checked=(type,v)=>{let c={problems:[]},out=type.check(v,"",c);return fail(c),out};return{list:all2,
avoid:()=>all2.flatMap(x=>x.on&&x.d.avoid&&attempt(x,()=>[...x.d.avoid()])||[]),fit:pack=>all2.forEach(x=>x.on&&x.fit(pack)),strip:pack=>all2.forEach(x=>x.strip(pack)),tune(without2){
let l=all2.filter(x=>x.on===without2.includes(x.id));for(let x of l)(x.on?stop:start)(x);return!!l.length},extend(raw){let c={problems:[]},d=DESCRIPTION.check(raw,"",c);if(fail(c),
d.id==="roof"||all2.some(x2=>x2.id===d.id))throw new Error(`pixelMascots: "${d.id}" is taken already`);let x=new Addon(d,store);x.check(c),fail(c),all2.push(x),store.retune();let react=(what2,opts={})=>{
let o=checked(REACT,opts),l=what2;if(isText2(what2)){if(l=x.acts.find(a=>a.id===what2)?.steps,!l)throw new Error(`pixelMascots: there is no trick "${what2}"`)}else if(what2){let p2={
problems:[]};l=x.known(steps2.check(what2,"steps",p2)||[],p2,"steps"),fail(p2)}let free2=who2(x,o);if(!free2)return!1;let{w}=free2,p=l&&one(free2.l.filter(q=>q.pack.tailor&&w.free(
q,!0))),words=w.settings.bubbles&&o.text,click=o.onClick||!1;if(!p&&!words)return!1;if(x.last=now(),p){let play=x.play(p.pack,l);w.scene(stage2=>(words&&p.say(words,o.onClick||null,
5e3),play(stage2)),{lead:p,busy:!0})}else w.news(one(free2.l),words,"","",click);return!0};return{react,say:(words,opts={})=>react(null,{...opts,text:words}),remove:()=>{if(!all2.includes(
x))return;let was=x.on;x.on=!1,drop(all2,x),was&&stop(x),store.retune()}}}}}var PARTS={melody:`G4:1.5 A4:.5 G4 E4:3 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 B4:3 | C5:2 C5 G4:3 | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3
    | A4:2 A4 C5:1.5 B4:.5 A4 | G4:1.5 A4:.5 G4 E4:3 | D5:2 D5 F5:1.5 D5:.5 B4 | C5:3 E5:3 | C5:1.5 G4:.5 E4 G4:1.5 F4:.5 D4 | C4:6`,alto:`E4:1.5 F4:.5 E4 C4:3 | E4:1.5 F4:.5 E4 C4\
:3 | B4:2 B4 G4:3 | E4:2 E4 E4:3 | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3
    | F4:2 F4 A4:1.5 G4:.5 F4 | E4:1.5 F4:.5 E4 C4:3 | B4:2 B4 D5:1.5 B4:.5 G4 | G4:3 G4:3 | E4:1.5 E4:.5 C4 D4:1.5 D4:.5 B3 | C4:3 E4:3`,bass:`C3:3 G2:3 | C3:3 G2:3 | G2:3 B2:3 | \
C3:3 E3:3 | F3:3 F2:3 | C3:3 G2:3
    | F3:3 F2:3 | C3:3 G2:3 | G2:3 B2:3 | C3:3 C3:3 | G2:3 G2:3 | C3:6`,tenor:`C4:1.5 C4:.5 C4 G3:3 | C4:1.5 C4:.5 C4 G3:3 | F4:2 F4 D4:3 | G3:2 G3 C4:3 | C4:2 C4 C4:1.5 C4:.5 C4 |\
 C4:1.5 C4:.5 C4 G3:3
    | C4:2 C4 C4:1.5 C4:.5 C4 | C4:1.5 C4:.5 C4 G3:3 | G3:2 G3 B3:1.5 B3:.5 D4 | E4:3 C4:3 | C4:1.5 C4:.5 G3 B3:1.5 B3:.5 G3 | G3:6`,bells:`-:3 G5 C6 E6 | -:3 G5 C6 E6 | -:3 G5 B5 \
D6 | -:3 G5 C6 E6 | -:3 A5 C6 F6 | -:3 G5 C6 E6
    | -:3 A5 C6 F6 | -:3 G5 C6 E6 | -:3 G5 B5 D6 | G5 C6 E6 G6:3 | -:3 G5 B5 D6 | E6 G6 C7:4`,high:"-:6 | -:6 | -:6 | -:6 | A5:3 C6:3 | G5:3 E5:3 | A5:3 C6:3 | G5:3 E5:3 | D6:2 D6 \
F6:1.5 D6:.5 B5 | C6:3 E6:3 | C6:3 B5:3 | G5:6",drone:"C3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | F3:3 -:3 | C3:3 -:3 | G3:3 -:3 | C3:3 G3:3 | G3:3 G3:3 | C3\
:6"},WORDS2=[[0,"Silent night,"],[1,"holy night"],[2,"All is calm,"],[3,"all is bright"],[4,"Round yon Virgin"],[5,"Mother and Child"],[6,"Holy Infant so"],[7,"tender and mild"],[8,
"Sleep in heavenly peace"],[10,"Sleep in heavenly peace"]],FIRST2={melody:["gus","rollo","brick","nimbo","nook","bruno","cobble","moby"],alto:["brick","nook","rollo","nimbo","cobbl\
e","bruno","moby","gus"],bass:["moby","bruno","cobble"],tenor:["bruno","nook","cobble","brick","moby"],bells:["nimbo","rollo","brick"],high:["rollo","nimbo","brick","gus"],drone:["\
cobble","moby","bruno"]},LOW=["bass","tenor","drone"],HIGH=["bells","high"],LOUD={melody:1,alto:.62,bass:.8,tenor:.5,bells:.3,high:.34,drone:.45},STEP2={C:0,D:2,E:4,F:5,G:7,A:9,B:11},
read2=text4=>{let at4=0;return text4.split(/[\s|]+/).flatMap(w=>{let[name2,beats=1]=w.split(":"),start=at4;return at4+=beats*.35,name2==="-"?[]:[{at:start,d:beats*.35,n:12*(+name2[1]+
1)+STEP2[name2[0]]}]})},NOTES=Object.fromEntries(Object.entries(PARTS).map(([k,text4])=>[k,read2(text4)]));function castCarol(ids2,heights2={}){let left2=[...new Set(ids2)],out=new Map;
for(;left2.length;)for(let part2 of Object.keys(FIRST2).slice(0,left2.length)){let guests=left2.filter(x=>!FIRST2.melody.includes(x)),id3=FIRST2[part2].find(x=>left2.includes(x))||
guests.find(x=>LOW.includes(part2)?heights2[x]<56:HIGH.includes(part2)&&heights2[x]>68)||guests[0]||left2[0];left2.splice(left2.indexOf(id3),1),out.set(id3,{part:part2,loud:LOUD[part2],
notes:NOTES[part2]})}return out}function carolFor(ids2,heights2){return{length:72*.35,words:WORDS2.map(([bar,text4])=>[bar*6*.35,text4]),parts:Object.fromEntries([...castCarol(ids2,
heights2)].map(([id3,{notes}])=>[id3,notes.map(({at:at4,d})=>[at4,d])]))}}var hum=(k,n,d)=>k.chip(0,d,k.note(n),{w:k.TRI,vib:[5,.12],env:k.sung(d)});var tunesOf=({chip:chip2,mix:mix3,note:note3,TRI:TRI2,DOWN:DOWN3,FADE:FADE2,SWELL:SWELL2})=>{let STEP4={C:0,D:2,E:4,F:5,G:7,A:9,B:11},half=s=>12*(+s.at(-1)+1)+STEP4[s[0]]+(s[1]==="\
#"?1:s[1]==="b"?-1:0),line3=(text4,step2,o)=>{let at4=0;return text4.split(/\s+/).flatMap(w=>{let[name2,n=1]=w.split(":"),d=n*step2,from=at4;return at4+=d,name2==="-"?[]:[chip2(from,
d*(o.short||.95),note3(half(name2)),{env:DOWN3,...o})]})},HIT={k:at4=>chip2(at4,.11,[[0,170],[1,45]],{w:TRI2,env:DOWN3,g:1.5}),s:at4=>chip2(at4,.11,3400,{w:"noise",env:DOWN3,g:.6}),
h:at4=>chip2(at4,.035,9e3,{w:"noise",env:DOWN3,g:.3})},song=(step2,lead,bass,{drums="",lead2,loud=.65,echo,low={},...o}={})=>mix3([line3(lead,step2,{duty:.25,vib:[6,.12],...o}),lead2?
line3(lead2,step2,{duty:.125,g:.45,...o}):[],bass?line3(bass,step2,{w:TRI2,g:1.2,...low}):[],[...drums].flatMap((c,i)=>HIT[c]?[HIT[c](i*step2)]:[])],{loud,echo});return{"enter-cobb\
le":()=>song(.1,"E3:2 E3 G3:2 A3:3 E3 G3 E4:5","E2:5 A2:4 E2:6",{duty:.5,drums:"k.ss.k.ss.k",loud:.7}),"enter-rollo":()=>song(.09,"E5 G5 B5 A5:2 F#5 G5 E6:2 - C#6 D6:5","E3:3 A3:3 \
E3:3 D3:6",{duty:.25,vib:[8,.5],drums:"h.kh.hk.h",loud:.6}),"enter-bruno":()=>song(.14,"C4:2 E4:2 G4:3 - F4 E4:4","C3:2 G3:2 C3:4 C3:5",{w:TRI2,lead2:"-:9 C7 - C7:2",loud:.65}),"en\
ter-gus":()=>song(.09,"G4 G4 - G4 - Bb4:2 A4 - G4 F#4 - C5:5","G2:3 D3:3 G2:3 D3:3 C3:5",{duty:.125,drums:"k.sk.sk.sk.k",loud:.7}),"enter-moby":()=>song(.16,"C3:2 G3:3 F3 E3:2 C4:5",
"C2:5 G2:3 C2:5",{w:TRI2,vib:[4,.4],g:1.3,loud:.65,echo:[.16,.3]}),"enter-brick":()=>song(.11,"C4 C4 - F4 - C4 - G4 F4 - F4:5","F2:3 C2:3 F2:4 F2:5",{duty:.5,drums:"kk.s.k.kk.s",loud:.65}),
"enter-nimbo":()=>song(.08,"C5 E5 G5 B5 E6 B5 G5 B5 D6 F#6 A6:2 G6:6","C3:5 D3:5 G3:7",{duty:.125,loud:.55,echo:[.12,.35]}),"enter-nook":()=>song(.1,"E5 C5 - E5 C5 - G4 C5 E5 G5:2 \
F5 E5:4","C3:3 C3:3 E3:2 G2:4 C3:3",{duty:.25,drums:"k.kk.k.s.s.h",loud:.6}),spy:()=>song(.13,"E4 G4 -:2 Bb4 A4 -:2 E4 G4 -:2 C5:2 B4:2 Bb4 -:3 E5 -:3 E4:4","E2:2 E3:2 F2:2 F3:2 F#\
2:2 F#3:2 F2:2 F3:2 E2:2 E3:2 F2:2 F3:2 E2:4",{duty:.125,drums:"h.hhh.hhh.hhh.hhh.hhh.hh"}),march:()=>song(.12,"D4:3 D4 D4:2 F4:2 E4:3 C#4 D4:4 D4:3 F4 A4:2 G4:2 F4:2 E4:2 D4:6","D\
2:4 D2:4 A2:4 D2:4 Bb2:4 G2:4 A2:4 D2:6",{duty:.5,drums:"k.ssk.k.k.ssk.k.k.ssk.k.k.ssk.k.",loud:.7}),monster:()=>song(.15,"C3:3 -  C3:3 - Eb3:2 D3:2 C#3:4 C3:3 - F#3:3 - F3:2 E3:2 \
C3:6","C2:4 C2:4 Eb2:4 C#2:4 C2:4 F#2:4 F2:4 C2:6",{duty:.5,drums:"k...k...k...k...k...k...k...k",loud:.75}),shanty:()=>song(.11,"D5:2 A4 D5:2 E5 F5:2 E5 D5:3 C5:2 G4 C5:2 D5 E5:2 \
D5 C5:3 D5:2 A4 D5:2 E5 F5:2 G5 A5:3 G5:2 E5 C5:2 E5 D5:6","D3:3 A2:3 D3:3 A2:3 C3:3 G2:3 C3:3 G2:3 D3:3 A2:3 F3:3 D3:3 C3:3 A2:3 D3:6",{duty:.5,loud:.6}),banana:()=>song(.1,"G4 - \
C5 - E5 E5 - C5 D5 - B4 - G4:3 - G4 - B4 - D5 D5 - B4 C5 - E5 - G5:3 - G5 G5 - E5 F5 - D5 - C5 - E5 - C5:4","C3:3 C3 G2:2 C3:2 G2:3 G2 D3:2 G2:2 G2:3 G2 D3:2 G2:2 C3:3 C3 G2:2 C3:2\
 G2:3 G2 D3:2 G2:2 C3:3 C3 C3:4",{duty:.5,drums:"k.hsk.shk.hsk.shk.hsk.shk.hsk.shk.hsk.sh",loud:.6}),disco:()=>song(.12,"A4 - C5 D5 - E5 - D5 C5 - A4:2 -:4 A4 - C5 D5 - E5 - G5 A5:\
3 G5 E5:4 A5:4","A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2:4",{drums:"k.h.s.h.k.h.s.h.k.h.s.h.k.h.s.h.k",loud:.7}),lofi:()=>song(
.19,"E5:3 D5 B4:2 G4:2 A4:3 B4 G4:4 E5:3 D5 B4:2 D5:2 A4:6","C3:4 B2:4 A2:4 E2:4 C3:4 G2:4 D3:6",{w:TRI2,drums:"k..hs..hk.khs..hk..hs..hk.khs",loud:.5,echo:[.19,.25]}),romance:()=>song(
.24,"E5:3 F5 G5:2 C5:2 A5:3 G5 E5:4 D5:3 E5 F5:2 B4:2 C5:5","C3:4 E3:4 F3:4 C3:4 G2:4 G2:4 C3:5",{w:TRI2,vib:[5,.35],loud:.6,echo:[.24,.3],low:{duty:.5,w:"pulse",g:.35}}),savanna:()=>song(
.17,"G4:4 A4:2 C5:6 D5:2 C5:2 A4:4 G4:4 A4:2 C5:2 E5:4 D5:2 C5:6","C3:2 G3:2 C3:2 G3:2 F3:2 C4:2 F3:2 C4:2 F3:2 C4:2 C3:2 G3:2 F3:2 C4:2 G3:2 D4:2 C3:8",{duty:.5,drums:"k..k.hk..k.\
hk..k.hk..k.hk..k.hk..k.h",loud:.6,echo:[.17,.2]}),montage:()=>song(.12,"E4 - E4 G4 - A4:3 E4 - E4 G4 - B4:3 E4 - E4 G4 - A4 - B4 D5:3 B4 A4:2 G4:2 E5:5","E2 E2 E2 E2 E2 E2 E2 E2 G\
2 G2 G2 G2 G2 G2 G2 G2 A2 A2 A2 A2 A2 A2 A2 A2 B2 B2 B2 B2 B2 B2 B2 B2 E2:5",{duty:.5,drums:"k.h.s.hkk.h.s.h.k.h.s.hkk.h.s.ssk",loud:.7}),temple:()=>song(.12,"A4:2 A4 C5:3 E5:2 D5:\
2 D5 F5:3 A5:2 G5:2 E5 C5:3 D5:2 E5:6","A2:3 A2:3 A2:2 D3:3 D3:3 D3:2 C3:3 C3:3 G2:2 A2:6",{drums:"k..k..s.k..k..s.k..k..s.k",loud:.7}),bossa:()=>song(.14,"E5:2 G5 - E5:3 D5 - C5:2\
 A4 C5:4 D5:2 F5 - D5:3 C5 - B4:2 G4 B4:4 C5:5","C3:3 G2 G2:2 C3:2 A2:3 E2 E2:2 A2:2 D3:3 A2 A2:2 D3:2 G2:3 D3 D3:2 G2:2 C3:5",{w:TRI2,drums:"h.kh.hkhh.kh.hkhh.kh.hkhh.kh.hkh",loud:.5}),
news:()=>song(.1,"G5 G5 G5 - C6:2 G5:2 A5 A5 A5 - D6:2 A5:2 B5 B5 C6 - D6 - E6:6","C3:4 C3:4 D3:4 D3:4 G2:3 G2:3 C3:6",{duty:.5,drums:"k.hhk.hhk.hhk.hhk.hk.k",loud:.6}),musicbox:()=>song(
.2,"E6:2 G6 C6:2 G5 A5 B5 C6 D6:3 F6:2 D6 B5:2 G5 A5 B5 D6 C6:4","C4:3 E4:3 F4:3 G4:3 D4:3 G4:3 G4:3 C4:4",{w:TRI2,env:FADE2,vib:[0,0],loud:.5,echo:[.2,.3],low:{g:.6,env:FADE2}}),toccata:()=>song(
.11,"E5 D5 E5:5 - B4 C5 D5 C5 B4 A4:4 - G#4 A4 B4 C5 D5 E5 F5 E5:3 D5 C5 B4 A4:7","A2:8 E3:6 A2:6 E2:4 A2:4 E2:3 A2:7",{duty:.5,loud:.65,echo:[.11,.35],low:{duty:.25,w:"pulse",g:.6}}),
opera:()=>song(.2,"C5:2 E5 G5:4 F5 E5 F5:2 A5:5 G5:2 F5 E5:2 D5:2 G5:2 C6:7","C3 E3 G3 C3 E3 G3 C3 E3 G3 F3 A3 C4 F3 A3 C4 F3 G2 B2 D3 C3 E3 G2 B2 D3 G2 C3:7",{duty:.125,vib:[6,.8],
loud:.65,echo:[.2,.25]}),desert:()=>song(.15,"E4:3 F4 G#4:2 A4:2 G#4:2 F4:2 E4:4 B4:2 C5 B4 A4 G#4 F4:2 G#4 F4 E4:6","E2:3 E3 E2:2 E3:2 E2:3 E3 E2:4 A2:3 A3 F2:2 F3:2 F2:2 E2:6",{drums:"\
k..hk.h.k..hk.h.k..hk.h.k",loud:.6,vib:[6,.5]}),magicshow:()=>song(.12,"C5 - G4 - C5 - E5 - Eb5 - C5 - Eb5:3 - D5 - B4 - D5 - F5 - E5:2 G5:2 C6:5","C3:2 G2:2 C3:2 G2:2 Ab2:2 Eb3:2 \
Ab2:2 Eb3:2 G2:2 D3:2 G2:2 D3:2 C3:2 G2:2 C3:5",{duty:.5,drums:"k.s.k.s.k.s.k.s.k.s.k.s.ssssk",loud:.6}),chase:()=>song(.075,"E5 D#5 E5 B4 E5 D#5 E5 B4 G5 F#5 E5 D#5 E5:3 - A5 G#5 \
A5 E5 A5 G#5 A5 E5 C6 B5 A5 G5 F#5 - B5 - E6:5","E3 - B2 - E3 - B2 - E3 - B2 - E3 - B2 - A2 - E3 - A2 - E3 - B2 - F#3 - B2 - B2 - E3:5",{duty:.125,drums:"k.s.k.s.k.s.k.s.k.s.k.s.k.\
s.ssssk",loud:.6}),arcade:()=>song(.09,"C5 E5 G5 E5 A5:2 G5:2 F5 A5 C6 A5 G5:4 D5 F5 A5 F5 B5:2 A5:2 G5 B5 D6 B5 C6:4 E6 C6 G5 E5 C6:5","C3:2 C4:2 C3:2 C4:2 F3:2 F4:2 C3:2 C4:2 D3:\
2 D4:2 G3:2 G4:2 G3:2 G4:2 C3:2 C4:2 C3:2 G3:2 C3:5",{duty:.5,loud:.55}),accordion:()=>song(.17,"E5:2 D#5 E5:3 C5:2 A4 E4:3 F4 A4 D5 C5:3 B4:2 G#4 A4:5","A2 E3 E3 A2 E3 E3 A2 E3 E3\
 A2 E3 E3 D3 A3 A3 D3 A3 A3 E3 B3 B3 A2:5",{duty:.5,vib:[7,.5],lead2:"C5:2 C5 C5:3 A4:2 E4 C4:3 D4 F4 F4 F4:3 E4:2 E4 E4:5",loud:.55}),dojo:()=>song(.17,"A4:2 C5 D5:3 E5:2 G5 E5:3 \
D5:2 C5 A4 G4 A4:8","A2:6 A2:6 D3:3 G2:2 A2:8",{duty:.125,vib:[5,.6],drums:"k.....k.....k..k.k",loud:.6,echo:[.17,.3]}),space:()=>song(.22,"B4:2 F#5:4 E5 D5 C#5:4 G#5:3 F#5 E5:6","\
B2:6 A2:6 E2:4 F#2:6",{w:TRI2,vib:[7,.9],loud:.6,echo:[.22,.45]}),tiptoe:()=>song(.14,"C5 - Eb5 - D5 - B4 - C5 - G4 - Ab4 - G4 - C5 - Eb5 - F#5 - G5 - Ab5 - B4 - C5:3","C3 -:3 G2 -\
:3 C3 -:3 F2 - G2 - C3 -:3 Eb3 - D3 - Ab2 - G2 - C3:3",{duty:.125,short:.55,loud:.5}),choir:()=>song(.3,"G4:2 C5:2 E5:4 D5:2 F5:2 E5:5","C3:4 C3:4 G2:4 C3:5",{duty:.5,vib:[5,.25],env:SWELL2,
lead2:"E4:2 G4:2 C5:4 B4:2 D5:2 C5:5",loud:.55,echo:[.15,.4]}),island:()=>song(.16,"G4 B4 D5 G5:2 F#5 E5:2 D5:4 - C5 E5 A5:2 G5 E5:2 D5:5","G2:2 D3 D3 G2:2 D3 D3 G2:2 D3 D3 C3:2 G3\
 G3 C3:2 G3 G3 G2:5",{w:TRI2,loud:.55}),ragtime:()=>song(.1,"E5 F5 F#5 G5:2 C6 - G5 A5 G5 E5 C5:3 -:2 D5 E5 F5 A5:2 D6 - C6 B5 G5 A5 B5 C6:4","C3 G3 C3 G3 E3 G3 C3 G3 A2 E3 A2 E3 A\
2 E3 A2 E3 D3 A3 D3 A3 F3 A3 D3 A3 G2 G3 G2 G3 C3:4",{duty:.25,short:.8,loud:.6}),snowtune:()=>song(.15,"G5 E5 C5 E5 G5:2 A5 G5 F5 D5:3 F5 D5 B4 D5 F5:2 G5 F5 E5 C5:3 C6:4","C3:3 G\
2:3 F2:3 G2:3 G2:3 D3:3 C3:3 G2:3 C3:4",{w:TRI2,env:FADE2,loud:.5,echo:[.15,.25],drums:"h.hh.hh.hh.hh.hh.hh.hh.hh"}),showdown:()=>song(.16,"A4 -  E5:3 D5 C5 B4:5 G4 - D5:3 C5 B4 A4\
:7","A2:2 A2 A2 A2:2 A2 A2 E2:2 E2:2 G2:2 G2 G2 G2:2 G2 A2:7",{w:TRI2,vib:[5,.5],loud:.65,echo:[.24,.45],drums:"k.hhk.hhk.hhk.hhk.hhk"})}};var RATE=44100,TAU2=Math.PI*2,line2=(p,t,log)=>{if(!Array.isArray(p))return p;let i=0;for(;i<p.length-1&&p[i+1][0]<=t;)i++;let a=p[i],b=p[i+1];if(!b||t<=a[0])return a[1];let k=(t-a[0])/
(b[0]-a[0]);return log?a[1]*(b[1]/a[1])**k:a[1]+(b[1]-a[1])*k},edge=(n,N4,a,r)=>Math.min(1,n/(a*RATE+1),(N4-n)/(r*RATE+1)),FRAME=1/60,LEVELS2=15,WIDE=32,table2=fn2=>{let l=Array.from(
{length:WIDE},(_,i)=>fn2(i/WIDE)),top=Math.max(...l.map(Math.abs));return l.map(v=>Math.round((v/top+1)/2*LEVELS2)/LEVELS2*2-1)},TRI=table2(t=>1-4*Math.abs(t-.5)),throat=(f,form,roll=.6)=>{
let amp=Array.from({length:15},(_,i)=>form.reduce((m,[c,wide2,k])=>m+k/(1+(((i+1)*f-c)/wide2)**2),.03)/(i+1)**roll);return table2(t=>amp.reduce((v,k,i)=>v+k*Math.sin(TAU2*(i+1)*t+i*
i*.35),0))},soft=(p,w)=>p<w?2*(p/w)-(p/w)**2-1:p>1-w?((p-1)/w)**2+2*(p-1)/w+1:0,read3=(w,p,plain3)=>{let i=Math.floor(p*WIDE);return plain3?w[i]+(w[(i+1)%WIDE]-w[i])*(p*WIDE-i)*plain3:
w[i]};function chip(at4,d,f,{w="pulse",duty=.5,arp=[1],pace=1,vib=[0,0],env,g=1}={}){let N4=Math.round(d*RATE),x=new Float32Array(N4),duties=[duty].flat(),span=Math.round(FRAME*RATE),
noise2=w==="noise"||w==="metal",p=0,bits=32767,turn=0,up=0,half=.5,amp=0,plain3=0,still=0;for(let n=0;n<N4;n++){if(n%span===0){let i=n/span,t=Math.min(1,n/N4);turn=line2(f,t,!0)*arp[Math.
floor(i/pace)%arp.length]*2**(vib[1]*Math.sin(TAU2*vib[0]*i*FRAME)/12)/RATE,plain3=clamp((280-turn*RATE)/100,0,1),half=duties[Math.min(i,duties.length-1)],amp=Math.round(clamp(env?
line2(env,t):1,0,1)*LEVELS2)/LEVELS2}if(still+=(amp-still)*.02,p+=turn,noise2)for(;p>=1;){p-=1;let b=(bits^bits>>1)&1;bits=bits>>1|b<<14,w==="metal"&&(bits=bits&-65|b<<6),up=bits&1?
1:-1}else p-=Math.floor(p);let v=noise2?up:w==="pulse"?(p<half?1:-1)+soft(p,turn)-soft((p+1-half)%1,turn)+1-2*half:read3(w,p,plain3);x[n]=v*g*still*Math.min(1,(N4-n)/90)}return{at:at4,
x}}var tune=(at4,notes,o={})=>{let t=at4;return notes.flatMap(([n,long])=>{let from=t;return t+=long*FRAME,n==null?[]:[chip(from,long*FRAME,note(n),{env:DOWN2,...o})]})},note=n=>440*
2**((n-69)/12),DOWN2=[[0,1],[1,.35]],FADE=[[0,1],[1,0]],SWELL=[[0,.2],[.4,1],[1,0]];function mix(parts2,{loud=1,echo}={}){parts2=[parts2].flat(3);let N4=Math.max(...parts2.map(p=>Math.
round(p.at*RATE)+p.x.length)),gap=echo?Math.round(echo[0]*RATE):0,out=new Float32Array(N4+2*gap);for(let{at:at4,x}of parts2)for(let i=0,o=Math.round(at4*RATE);i<x.length;i++)out[o+
i]+=x[i];for(let i=gap;gap&&i<out.length;i++)out[i]+=out[i-gap]*echo[1];let W2=RATE/20,e=new Float32Array(out.length),dull=0,flat=0,last=0,sum=0,top=1e-6,peak=1e-6;for(let i=0;i<out.
length;i++){let was=flat;dull+=(out[i]-dull)*.68,flat=dull-last+.995*flat,last=dull,out[i]=flat,e[i]=3*(flat-.86*was)**2,sum+=e[i]-(i>=W2?e[i-W2]:0),top=Math.max(top,sum/W2),peak=Math.
max(peak,Math.abs(flat))}let k=Math.min(.1*loud/Math.sqrt(top),1.5/peak);for(let i=0;i<out.length;i++)out[i]=Math.tanh(out[i]*k*1.1)*.82*edge(i,out.length,0,.01);return out}var sung=d=>[
[0,.25],[Math.min(.3,.06/d),1],[Math.max(.5,1-.12/d),.8],[1,0]],KIT={sung,chip,tune,mix,throat,table:table2,note,TRI,DOWN:DOWN2,FADE,SWELL},SHARED={...tunesOf(KIT),scratch:()=>mix(
[chip(0,.14,[[0,900],[1,4200]],{w:"metal",env:SWELL}),chip(.13,.2,[[0,3800],[1,420]],{w:"metal",env:SWELL,g:1.2}),chip(.05,.28,[[0,240],[.3,760],[1,90]],{duty:.25,env:DOWN2,g:.6})],
{loud:.7}),feedback:()=>mix([chip(0,.32,[[0,1250],[.7,1720],[1,1650]],{w:TRI,vib:[9,.3],env:[[0,0],[.45,1],[.7,.8],[1,0]]})],{loud:.4}),micdrop:()=>mix([chip(0,.13,[[0,260],[1,60]],
{w:TRI,env:DOWN2,g:1.8}),chip(0,.06,2600,{w:"noise",env:DOWN2,g:.7}),chip(.5,.08,[[0,230],[1,80]],{w:TRI,env:DOWN2,g:.9}),chip(.81,.06,[[0,210],[1,90]],{w:TRI,env:DOWN2,g:.5})],{loud:.8,
echo:[.13,.2]}),referee:()=>mix([[0,.09],[.13,.34]].map(([t,d])=>[chip(t,d,[[0,2450],[.15,2900],[1,2800]],{w:TRI,vib:[27,1.1],env:[[0,.3],[.1,1],[.85,.8],[1,0]]}),chip(t,d,6200,{w:"\
noise",env:SWELL,g:.14})]),{loud:.62,echo:[.09,.15]}),twang:()=>mix([chip(0,.03,7e3,{w:"metal",env:DOWN2,g:.8}),chip(.01,.42,[[0,1180],[.12,760],[1,590]],{w:TRI,vib:[19,1.5],env:DOWN2,
g:1.2}),chip(.01,.2,[[0,2360],[1,1300]],{duty:.25,vib:[19,1.5],env:FADE,g:.35}),chip(.05,.16,[[0,2200],[.5,7600],[1,3400]],{w:"noise",env:SWELL,g:.35})],{loud:.65}),rolling:()=>mix(
[[0,.07,.145,.225,.315,.415,.525,.65].map((t,i)=>[chip(t,.045,[[0,(i%2?390:440)-12*i],[1,210]],{w:TRI,env:DOWN2}),chip(t,.03,3200-150*i,{w:"noise",env:FADE,g:.25})]),[.8,.9,.98,1.04,
1.085,1.12].map((t,i)=>chip(t,.04,[[0,i%2?620:540],[1,300]],{w:TRI,env:DOWN2,g:.9-.12*i}))],{loud:.55}),cricket:()=>mix([0,.62].map(t=>[0,.05,.1].map(u=>chip(t+u,.035,[[0,4100],[1,
4350]],{w:TRI,env:SWELL}))),{loud:.42}),sting:()=>mix([chip(0,.34,[[0,150],[.15,82],[1,52]],{w:TRI,env:DOWN2,g:1.5}),chip(0,.16,[[0,620],[.3,430],[1,330]],{w:TRI,env:DOWN2,g:.7}),chip(
0,.07,[[0,2400],[1,700]],{w:"noise",env:FADE,g:.8})],{loud:.9}),magic:()=>mix([chip(0,.2,[[0,260],[1,1560]],{duty:.25,env:SWELL,g:.7}),chip(.17,.12,[[0,8e3],[1,2600]],{w:"noise",env:FADE,
g:.5}),[84,91,88,96].map((n,i)=>chip(.18+i*.055,.15,note(n),{w:TRI,env:FADE}))],{loud:.6,echo:[.09,.22]}),drumroll:()=>mix([Array.from({length:26},(_,i)=>chip(i*.045,.05,2300+i%2*500,
{w:"noise",env:DOWN2,g:.25+i*.022})),Array.from({length:13},(_,i)=>chip(i*.09,.06,[[0,210],[1,150]],{w:TRI,env:DOWN2,g:.3+i*.03}))],{loud:.6}),yellowcard:()=>mix([chip(0,.09,note(67),
{duty:.25,env:DOWN2}),chip(.11,.34,note(63),{duty:.25,vib:[6,.25],env:DOWN2}),chip(.11,.3,note(48),{w:TRI,env:DOWN2})],{loud:.6}),redcard:()=>mix([[[60,63,66],0,.16],[[59,62,65],.2,
.16],[[54,57,60],.4,.75]].map(([l,t,d])=>l.map(n=>chip(t,d,note(n),{duty:.25,vib:d>.3?[5,.3]:[0,0],env:DOWN2,g:.6}))).concat([chip(.4,.5,[[0,120],[1,40]],{w:TRI,env:DOWN2,g:1.8}),chip(
.4,.4,5e3,{w:"noise",env:FADE,g:.4})]),{loud:.75}),boo:()=>mix([0,1,2,3,4,5].map(i=>chip(i*.05,1-i*.03,[[0,150+i*17],[.25,172+i*19],[1,118+i*14]],{w:throat(160+i*17,[[330,130,1],[780,
240,.4]],.6),vib:[4+i*.6,.35],env:SWELL,g:.6})),{loud:.65,echo:[.07,.25]}),tada:()=>mix([[60,64,67,72].map(n=>chip(0,.1,note(n),{duty:.25,env:DOWN2})),[65,69,72,77].map(n=>chip(.14,
.6,note(n),{duty:.25,vib:[6,.2],env:DOWN2})),chip(.14,.5,9e3,{w:"noise",env:FADE,g:.5})],{loud:.75}),powerdown:()=>mix([chip(0,1.3,[[0,520],[.25,430],[1,38]],{duty:.25,env:[[0,1],[
.7,.8],[1,0]]}),chip(.05,1.2,[[0,262],[1,30]],{w:TRI,vib:[5,.8],env:DOWN2})],{loud:.7}),startup:()=>mix([tune(0,[[60,6],[67,6],[72,6],[76,6],[79,30]],{w:TRI,env:FADE}),chip(.4,.7,note(
84),{duty:.125,env:FADE,g:.4}),chip(.4,.7,note(88),{duty:.125,env:FADE,g:.4})],{loud:.7,echo:[.14,.3]}),snooze:()=>mix([chip(0,.42,[[0,88],[.6,112],[1,96]],{w:TRI,arp:[1,1.3],pace:2,
env:SWELL,g:1.4}),chip(.02,.4,[[0,900],[1,1500]],{w:"noise",env:SWELL,g:.3})],{loud:.6}),crowd:()=>mix([chip(0,1.7,[[0,1500],[.2,3600],[.6,3e3],[1,1400]],{w:"noise",env:SWELL,g:.9}),
[0,1,2,3,4,5].map(i=>chip(.05+i*.07,1.2-i*.08,[[0,330+47*i],[.3,520+61*i],[1,430+40*i]],{duty:.25,vib:[7+i,.7],env:SWELL,g:.3})),[.2,.55,.95].map(t=>chip(t,.16,[[0,1500],[1,2300]],
{w:TRI,env:SWELL,g:.5}))],{loud:.7}),groan:()=>mix([chip(0,1.1,[[0,1700],[1,600]],{w:"noise",env:SWELL,g:.5}),[0,1,2,3,4].map(i=>chip(i*.03,1.1,[[0,300+36*i],[.25,290+34*i],[1,170+
22*i]],{duty:.25,vib:[5+i,.4],env:SWELL,g:.45}))],{loud:.65}),coin:()=>mix([tune(0,[[81,5],[88,18]],{env:FADE,duty:.5})],{loud:.7}),hop:()=>mix([chip(0,.17,[[0,210],[.3,260],[1,620]],
{duty:.25,env:DOWN2})],{loud:.65}),thump:()=>mix([chip(0,.17,[[0,190],[1,45]],{w:TRI,g:1.6,env:DOWN2}),chip(0,.1,[[0,2400],[1,500]],{w:"noise",env:FADE})],{loud:.85}),knock:()=>mix(
[chip(0,.06,[[0,420],[1,210]],{w:TRI,g:1.5,env:FADE}),chip(0,.02,5200,{w:"metal",g:.5})],{loud:.75}),pop:()=>mix([chip(0,.03,9e3,{w:"noise"}),chip(.02,.09,[[0,900],[1,260]],{duty:.5,
env:FADE,g:.7})],{loud:.75}),gulp:()=>mix([chip(0,.1,[[0,300],[1,130]],{w:TRI}),chip(.12,.1,[[0,150],[1,420]],{w:TRI,env:DOWN2})],{loud:.75}),splash:()=>mix([chip(0,.34,[[0,9e3],[.25,
4200],[1,1300]],{w:"noise",env:FADE}),[0,1,2].map(i=>chip(.1+i*.07,.05,[[0,500+170*i],[1,1e3+260*i]],{w:TRI,g:.7}))],{loud:.7}),flap:()=>mix([0,1,2].map(i=>chip(i*.13,.09,[[0,900],
[.5,2600],[1,1e3]],{w:"noise",env:SWELL})),{loud:.5}),whoosh:()=>mix([chip(0,.36,[[0,700],[.6,5200],[1,1500]],{w:"noise",env:SWELL})],{loud:.5}),tummy:()=>mix([[1,1],[4,.45]].map(([
up,g])=>chip(0,.7,[[0,70*up],[.25,104*up],[.5,66*up],[.75,116*up],[1,72*up]],{w:TRI,arp:[1,1.19],pace:2,env:[[0,.5],[.3,1],[.8,.9],[1,.1]],g})),{loud:.95}),levelup:()=>mix([tune(0,
[[67,5],[71,5],[74,5],[79,5],[83,5],[86,22]],{duty:.25}),tune(0,[[55,15],[62,10],[67,22]],{w:TRI,g:1.2})],{loud:.85}),fanfare:()=>mix([tune(0,[[72,6],[null,1],[72,4],[null,1],[72,4],
[76,9],[79,24]],{duty:.25}),tune(0,[[60,7],[null,9],[64,9],[60,24]],{w:TRI,g:1.2})],{loud:.8}),step:()=>mix([chip(0,.04,[[0,300],[1,140]],{w:TRI,env:DOWN2}),chip(0,.03,[[0,900],[1,
600]],{w:TRI,env:FADE,g:.5})],{loud:.5}),patter:()=>mix([0,.09,.18,.27].flatMap((t,i)=>[chip(t,.05,[[0,i%2?420:360],[1,150]],{w:TRI,g:1.3,env:DOWN2}),chip(t,.03,2600,{w:"noise",g:.5,
env:FADE})]),{loud:.6}),gallop:()=>mix([0,.1,.24].map((t,i)=>chip(t,.09,[[0,i>1?230:190],[1,60]],{w:TRI,g:i>1?1.6:1.2,env:DOWN2})).concat([0,.1,.24].map(t=>chip(t,.05,[[0,760],[1,480]],
{w:TRI,g:.7,env:FADE})),[0,.1,.24].map(t=>chip(t,.03,2300,{w:"noise",g:.8,env:FADE}))),{loud:.7}),key:()=>mix([chip(0,.02,5200,{w:"metal",env:FADE}),chip(0,.03,[[0,900],[1,500]],{duty:.25,
g:.3})],{loud:.6}),keys:()=>mix([0,.09,.15,.26,.33].map((t,i)=>chip(t,.02,4300+500*(i*3%4),{w:"metal",env:FADE})),{loud:.4}),scribble:()=>mix([0,.1,.2,.31].map((t,i)=>chip(t,.07,i%
2?[[0,5200],[1,8e3]]:[[0,8e3],[1,5e3]],{w:"noise",env:SWELL})),{loud:.42}),page:()=>mix([chip(0,.16,[[0,3e3],[.6,9e3],[1,5e3]],{w:"noise",env:SWELL}),chip(.15,.03,2600,{w:"noise",env:FADE})],
{loud:.55}),rustle:()=>mix([0,.07,.17,.25].map((t,i)=>chip(t,.06,3200+1400*(i%3),{w:"noise",env:SWELL})),{loud:.5}),snore:()=>mix([chip(0,.7,[[0,62],[1,78]],{w:TRI,arp:[1,1.3],pace:2,
env:SWELL}),chip(.85,.5,[[0,1500],[1,700]],{w:"noise",env:SWELL,g:.4})],{loud:.5}),camera:()=>mix([chip(0,.025,7e3,{w:"metal",env:FADE}),chip(.07,.05,[[0,9e3],[1,3e3]],{w:"noise",env:FADE}),
chip(.2,.22,[[0,1500],[1,4200]],{duty:.125,env:FADE,g:.35})],{loud:.7}),bell:()=>mix([chip(0,.5,note(88),{w:TRI,env:FADE}),chip(0,.3,note(100),{duty:.25,env:FADE,g:.3})],{loud:.55,
echo:[.16,.25]}),gong:()=>mix([chip(0,1.1,[[0,112],[1,106]],{duty:.25,vib:[6,.3],env:FADE}),chip(0,.7,900,{w:"metal",env:FADE,g:.4})],{loud:.75,echo:[.21,.3]}),twinkle:()=>mix([91,
95,98,103].map((n,i)=>chip(i*.07,.12,note(n),{duty:.5,env:FADE,g:.8})),{loud:.45,echo:[.13,.35]}),tick:()=>mix([chip(0,.02,1800,{duty:.5}),chip(.25,.02,1350,{duty:.5})],{loud:.35}),
crackle:()=>mix([0,.06,.19,.24,.41,.52].map((t,i)=>chip(t,.03,2400+1300*(i*2%5),{w:"noise",env:FADE,g:1-i%3*.25})),{loud:.4}),crumble:()=>mix([0,.05,.12,.2,.29,.4].flatMap((t,i)=>[
chip(t,.07,2200-i*260,{w:"noise",env:FADE}),chip(t,.06,[[0,210-i*16],[1,90]],{w:TRI,g:1.2})]),{loud:.8}),crack:()=>mix([0,.05].map((t,i)=>chip(t,.05,8e3-i*3500,{w:"noise",env:DOWN2})).
concat(chip(.01,.05,[[0,500],[1,180]],{w:TRI})),{loud:.7}),boom:()=>mix([chip(0,.9,[[0,5e3],[.15,1300],[1,200]],{w:"noise",env:FADE,g:1.2}),chip(0,.5,[[0,130],[1,32]],{w:TRI,g:1.6,
env:DOWN2})],{loud:1}),clink:()=>mix([chip(0,.13,2350,{duty:.5,env:FADE}),chip(.03,.16,3130,{duty:.25,env:FADE,g:.6})],{loud:.5}),clang:()=>mix([chip(0,.35,1500,{w:"metal",env:FADE}),
chip(0,.3,[[0,740],[1,730]],{duty:.125,env:FADE,g:.8})],{loud:.7,echo:[.12,.2]}),drip:()=>mix([chip(0,.07,[[0,620],[1,1500]],{w:TRI,env:DOWN2})],{loud:.45,echo:[.15,.3]}),bubbles:()=>mix(
[0,.09,.21,.29].map((t,i)=>chip(t,.06,[[0,380+130*(i*3%4)],[1,900+200*(i*3%4)]],{w:TRI,env:DOWN2})),{loud:.5}),waves:()=>mix([chip(0,1.2,[[0,1400],[.45,5200],[1,1100]],{w:"noise",env:SWELL})],
{loud:.4}),wind:()=>mix([chip(0,1.1,[[0,900],[.3,2300],[.6,1500],[.8,2600],[1,800]],{w:"noise",env:SWELL})],{loud:.4}),engine:()=>mix([chip(0,.7,[[0,55],[.3,92],[1,78]],{duty:.25,arp:[
1,1.03,.97],env:SWELL}),chip(0,.7,700,{w:"noise",g:.3,env:SWELL})],{loud:.6}),boing:()=>mix([chip(0,.4,[[0,180],[.12,520],[.3,260],[.5,430],[.75,300],[1,360]],{duty:.25,env:DOWN2})],
{loud:.6}),whistle:()=>mix([chip(0,.18,[[0,1100],[1,1900]],{w:TRI}),chip(.22,.32,[[0,1900],[.3,2100],[1,1250]],{w:TRI,env:DOWN2})],{loud:.5}),slide:()=>mix([chip(0,.6,[[0,1500],[1,
240]],{w:TRI,env:DOWN2})],{loud:.55}),drum:()=>mix([0,.16,.24,.4].map((t,i)=>chip(t,.1,[[0,i%3?260:170],[1,60]],{w:TRI,g:1.4,env:DOWN2})).concat([.08,.32].map(t=>chip(t,.04,9e3,{w:"\
noise",env:FADE,g:.5}))),{loud:.7}),saber:()=>mix([chip(0,.6,[[0,90],[.3,180],[.7,120],[1,130]],{duty:.25,arp:[1,1.5],env:SWELL}),chip(0,.3,[[0,2e3],[1,7e3]],{w:"noise",g:.2,env:SWELL})],
{loud:.6}),laser:()=>mix([chip(0,.26,[[0,2600],[1,260]],{duty:.25,env:DOWN2})],{loud:.5}),creak:()=>mix([chip(0,.6,[[0,130],[.4,210],[.6,180],[1,290]],{duty:.125,arp:[1,0],env:SWELL})],
{loud:.45}),snow:()=>mix([0,.05,.1].map((t,i)=>chip(t,.07,1500+500*i,{w:"noise",env:FADE})),{loud:.45}),ice:()=>mix([chip(0,.5,[[0,5e3],[.5,8500],[1,4e3]],{w:"noise",env:SWELL,g:.6}),
chip(.05,.3,[[0,1900],[1,2300]],{duty:.125,env:SWELL,g:.2})],{loud:.65}),fire:()=>mix([chip(0,.8,[[0,700],[.2,2400],[1,900]],{w:"noise",vib:[9,2],env:FADE})],{loud:.6}),splat:()=>mix(
[chip(0,.14,[[0,2600],[1,500]],{w:"noise",env:FADE}),chip(.02,.14,[[0,380],[1,90]],{w:TRI,env:DOWN2})],{loud:.7}),squeak:()=>mix([chip(0,.09,[[0,1300],[1,2300]],{duty:.5}),chip(.12,
.09,[[0,2200],[1,1300]],{duty:.5,env:DOWN2})],{loud:.45}),ufo:()=>mix([chip(0,1,[[0,620],[1,760]],{w:TRI,vib:[7,3.5],env:SWELL})],{loud:.5,echo:[.17,.3]}),organ:()=>mix([[45,57,60,
64],[44,56,59,64]].flatMap((l,i)=>l.map(n=>chip(i*.4,i?.7:.38,note(n+12),{duty:.5,env:DOWN2,g:.6}))),{loud:.75,echo:[.18,.3]}),suspense:()=>mix([tune(0,[[45,10],[48,10],[46,10],[51,
26]],{duty:.25})],{loud:.65,echo:[.2,.3]}),waltz:()=>mix([tune(0,[[76,12],[79,6],[83,12],[81,6],[79,18]],{duty:.5}),tune(0,[[52,6],[64,6],[64,6],[50,6],[62,6],[62,24]],{w:TRI})],{loud:.55}),
riff:()=>mix([tune(0,[[64,6],[67,6],[null,3],[69,6],[67,3],[72,14]],{duty:.25}),tune(0,[[40,9],[40,6],[45,9],[43,14]],{w:TRI,g:1.4})],{loud:.6}),ditty:()=>mix([tune(0,[[72,9],[74,5],
[76,9],[81,5],[79,14],[76,5],[77,9],[74,5],[72,9],[71,5],[72,30]],{w:TRI,vib:[6,.25],g:1.2}),tune(0,[48,60,53,57,55,59,48].map(n=>[n,14]),{duty:.125,g:.4})],{loud:.6}),funk:()=>mix(
[tune(0,[[41,7],[null,7],[41,4],[44,7],[46,7],[null,5],[41,5],[51,7],[48,7],[null,4],[46,5],[41,24]],{w:TRI,g:1.6}),...[0,.47,.93,1.4].map((t,i)=>i%2?chip(t,.12,3200,{w:"noise",env:DOWN2,
g:.7}):chip(t,.12,[[0,180],[1,45]],{w:TRI,env:DOWN2,g:1.6})),chip(.7,.07,note(75),{duty:.25,arp:[1,1.2,1.5]}),chip(1.17,.07,note(75),{duty:.25,arp:[1,1.2,1.5]})],{loud:.75}),techno:()=>mix(
[...[0,1,2,3,4,5].map(i=>chip(i*.44,.13,[[0,190],[1,42]],{w:TRI,env:DOWN2,g:1.7})),...[0,1,2,3,4,5].map(i=>chip(i*.44+.22,.05,9e3,{w:"noise",env:DOWN2,g:.4})),...[57,57,60,57,64,57,
62,60,57,57,60,57,67,64,62,60,57,57,60,57,64,69].map((n,i)=>chip(i*.11,.09,note(n),{duty:.25,env:DOWN2,g:.7}))],{loud:.7}),surfrock:()=>mix([tune(0,[[64,5],[64,5],[67,5],[67,5],[71,
5],[71,5],[74,5],[74,5],[73,5],[73,5],[69,5],[69,5],[71,28]],{duty:.125,vib:[9,.3]}),tune(0,[[40,10],[47,10],[43,10],[47,10],[45,10],[45,10],[40,28]],{w:TRI,g:1.4})],{loud:.65,echo:[
.14,.3]}),moo:()=>mix([chip(0,.9,[[0,150],[.2,185],[.7,175],[1,120]],{duty:.25,vib:[5,.3],env:SWELL})],{loud:.6}),baa:()=>mix([chip(0,.6,[[0,360],[.2,420],[1,350]],{duty:.125,vib:[
9,1.2],env:DOWN2})],{loud:.5}),lullaby:()=>mix([tune(0,[[79,12],[76,12],[74,12],[72,26]],{w:TRI})],{loud:.45,echo:[.2,.35]}),strings:()=>mix([chip(0,.5,note(69),{duty:.5,vib:[6,.4],
env:SWELL}),chip(.42,.5,note(68),{duty:.5,vib:[6,.4],env:SWELL}),chip(.84,.9,note(64),{duty:.5,vib:[6,.4],env:SWELL})],{loud:.5,echo:[.17,.25]}),heroic:()=>mix([tune(0,[[67,8],[64,
5],[69,8],[71,5],[76,33]],{duty:.25}),tune(0,[[48,16],[55,13],[60,30]],{w:TRI,g:1.2})],{loud:.7,echo:[.15,.2]}),west:()=>mix([tune(0,[[76,10],[83,5],[81,5],[78,10],[71,26]],{w:TRI,
vib:[6,.3]})],{loud:.55,echo:[.24,.45]}),bleeps:()=>mix([tune(0,[[72,4],[79,4],[76,4],[84,8]],{duty:.5})],{loud:.45}),lose:()=>mix([tune(0,[[71,7],[67,7],[64,7],[59,20]],{duty:.5})],
{loud:.55}),aww:()=>mix([tune(0,[[62,14],[61,14],[60,14]],{duty:.25,vib:[5,.2]}),chip(.7,.7,[[0,note(59)],[1,note(56)]],{duty:.25,vib:[7,.8],env:DOWN2})],{loud:.55}),slurp:()=>mix(
[chip(0,.4,[[0,900],[.8,3800],[1,5200]],{w:"noise",arp:[1,.6],env:SWELL})],{loud:.45}),scrape:()=>mix([chip(0,.4,[[0,900],[.5,1500],[1,800]],{w:"metal",arp:[1,.8],env:SWELL})],{loud:.4}),
buzz:()=>mix([chip(0,.45,[[0,190],[.5,230],[1,175]],{duty:.125,vib:[22,.7],env:SWELL})],{loud:.4}),horn:()=>mix([chip(0,.16,392,{duty:.25}),chip(0,.16,494,{duty:.25}),chip(.22,.3,392,
{duty:.25,env:DOWN2}),chip(.22,.3,494,{duty:.25,env:DOWN2})],{loud:.65})},LATE=1500,IDLE=6e4,ROUNDS=4,VOICES2=4,STEPS3=[.6,.4,.25,.12],TOLD=[1,.8,.6,.45,.35],AGAIN2=[1,.75,.55,.4],
REST2=15e3,TUNE2=2.4,FULL=.8,gainOf=volume=>FULL*(clamp(volume,0,MAX_VOLUME)/MAX_VOLUME)**1.6,ROOM2=4,lean=v=>{let a=Math.abs(v);return a<=.6?v:Math.sign(v)*(.6+.37*Math.tanh((a-.6)/
.37))},LEAN=Float32Array.from({length:8193},(_,i)=>lean((i/4096-1)*ROOM2)),at2=(l,i)=>l[Math.min(i,l.length-1)],told=pet=>!!(pet.scene||pet.cast||pet.part),getsAbout=(pack,id3)=>id3===
"pace"||id3===pack.hang?.walk?.id||Object.values(pack.moves||{}).some(m=>m.id===id3);function cuesIn(pack,id3,from,to,all2=1/0){let loud=pack.sounds?.cues[id3],cues=loud||pack.sounds?.
soft?.[id3],skip=loud?2:4,ends=pack.sounds?.ends?.[id3];if(!cues&&!ends)return[];let a=pack.intro(id3),len=pack.total(id3)-a-pack.outro(id3),out=[],end=all2-pack.outro(id3);for(let f=from;ends&&
f<=to;f++){let name2=f<a?ends.first?.[f]:f>=end&&ends.last?.[f-end];name2&&out.push(name2)}for(let f=Math.max(a,from);cues&&f<=to&&f<end;f++){let round2=Math.floor((f-a)/len),name2=cues[(f-
a)%len];name2&&(pack.anims[id3].once?!round2:round2<ROUNDS||round2%skip===0)&&out.push(name2)}return out}var SAYS={giggle:[[0,.08,0],[.11,.08,4],[.22,.08,0],[.33,.08,5],[.44,.14,2]],
squeak:[[0,.06,7],[.07,.12,14]]},said=({sing=hum,tone=60}={},name2)=>SAYS[name2]&&(k=>k.mix(SAYS[name2].flatMap(([at4,d,n])=>[sing(k,tone+n,d)].flat(3).map(c=>({...c,at:c.at+at4}))))),
keyOf2=({id:id3,sounds})=>sounds?.key||id3,parts=new Map,partFor=pack=>{let{id:id3,sounds}=pack,k=keyOf2(pack);return parts.has(k)||parts.set(k,()=>loop(mix(partOf(KIT,sounds?.plays||
id3,!1,sounds?.sing||hum),{loud:.7}),RATE)),parts.get(k)},recipe=(pack,name2)=>(name2==="part"&&pack.id?partFor(pack):0)||pack.sounds?.make?.[name2]||pack.id&&said(pack.sounds,name2)||
SHARED[name2],pause=(ms=0)=>new Promise(done=>setTimeout(done,ms)),Sounds=class{constructor(world,{Context=globalThis.AudioContext||globalThis.webkitAudioContext,time=()=>performance.
now()}={}){Object.assign(this,{world,Context,time,ready:new Map,last:new Map,muted:new Set,ways:new WeakMap,music:new WeakMap,out:null,tune:null}),this.voices=[],this.pressed=-1/0}get on(){
return!!this.Context&&this.world.settings.on!==!1&&this.world.settings.sound&&this.world.settings.volume>0}get may(){return this.free||=this.out?.state==="running",this.touched||!!globalThis.
navigator?.userActivation?.hasBeenActive||this.free}probe(){if(!(this.probed||this.may)&&(this.probed=!0,globalThis.navigator?.getAutoplayPolicy?.("audiocontext")!=="disallowed"))try{
this.out||=new this.Context}catch{this.Context=null}}touch(e){e?.isTrusted!==!1&&(this.touched=!0,e&&e.type!=="keydown"&&(this.pressed=this.time()),this.on&&this.wake())}get clicked(){
return this.time()-this.pressed<250}quiet(pet){let{heard:heard2}=this.world;return this.world.calm(pet?.answers)||document.hidden||!((heard2?heard2():document.hasFocus())||pet?.answers)}frames(pet,from,to){
if(!this.on)return;let{player}=pet,t=this.tune;if(t?.pet===pet&&(t.id!==player.id||this.quiet(pet))&&this.end(.08),t?.pet===pet&&(t.seen=this.time()),this.settle(pet),this.resume(pet),
pet.jumps===player.id||player.id===pet.pack.moves?.sneak?.id&&!told(pet)&&!pet.answers)return;let{pack}=pet,len=pack.total(player.id)-pack.intro(player.id)-pack.outro(player.id),round2=pack.
anims[player.id].once?0:Math.max(0,Math.floor((to-pack.intro(player.id))/len)),way=getsAbout(pack,player.id)&&this.under(pet);for(let name2 of cuesIn(pack,player.id,Math.max(from,to-
4),to,player.on?1/0:player.length))this.cue(pet,name2,way||name2==="step"?this.tread(pet):pet.answers||told(pet)?1:at2(AGAIN2,round2))}under(pet){let t=this.time(),w=this.ways.get(
pet);return(!w||t-w.t>REST2)&&this.ways.set(pet,w={n:0}),w.t=t,w}tread(pet){let n=this.under(pet).n++,crowd=pet.answers?1:1+.25*Math.max(0,this.world.pets.length-1);return pet.answers||
told(pet)?at2(TOLD,n)/crowd:(n&&pet.player.id===pet.pack.moves?.run?.id?0:STEPS3[n]||0)/crowd}settle(pet){let{id:id3}=pet.player,packing=this.packing(pet);for(let v of this.voices)
v.pet===pet&&this.leave(v,v.id!==id3?.35:packing&&!v.packing?.8:1/0);packing&&this.tune?.pet===pet&&this.tune.id===id3&&this.leave(this.tune,.2)}packing({pack,player:{id:id3,f,on,length=pack.
total(id3)}}){let out=on?0:pack.outro(id3);return out>0&&f+1>=length-out}resume(pet){let m=this.music.get(pet);m&&(m.id!==pet.player.id?this.music.delete(pet):!this.tune&&!this.song&&
this.lasts(pet)&&this.cue(pet,m.name))}leave(v,most){v.left||!(v.over-v.c.currentTime>most)||(v.left=!0,v===this.tune&&(this.tune=null),this.fade(v,.12))}obey(){let was=this.silent;
this.silent=!this.on||!!this.world.calm(!0)||document.hidden,this.silent&&was===!1&&this.hush()}cut(scene2){for(let v of this.voices)v.scene===scene2&&this.leave(v,.2)}cue(pet,name2,ease3=1){
if(!this.on||this.sings(pet)||!this.may||this.quiet(pet))return;let{pack,player}=pet,{soft:soft2}=pack.sounds||{},asked=pet.answers,still=[...pack.states.idle,...pack.states.quiet||
[]].includes(player.id),music=this.ready.get(`${keyOf2(pack)} ${name2}`)?.duration>TUNE2;!asked&&(still&&soft2?.[player.id]||!music&&this.voices.length>=VOICES2-1)||this.play(pack,
name2,this.side(pet),{loud:soft2?.[player.id]&&!asked?.65:1,ease:ease3,pet})}effect(name2,{x,by,loud=.7,pitch,asked=by?.answers,scene:scene2}={}){let t=this.time(),k=by?`${by.pack.
id} ${name2}`:name2;!this.on||!this.may||this.quiet({answers:asked})||t-(this.last.get(k)??-1e9)<90||this.voices.length>=VOICES2&&!asked||(this.last.set(k,t),this.play(by?.pack||{id:""},
name2,by||x!==void 0?this.side({x:x??by.x}):0,{loud,pitch,scene:scene2}))}enter(pet,asked){this.end(),this.music=new WeakMap,this.effect("scratch",{x:pet.x,loud:.9,asked});let name2=pet.
pack.sounds?.enters||`enter-${pet.pack.id}`;setTimeout(()=>this.effect(SHARED[name2]?name2:"fanfare",{x:pet.x,loud:.8,asked}),380)}small(l){let t=this.time(),{pack}=l.pet,name2=pack.
sounds?.little;if(!name2||this.sings(l.pet)||!this.on||!this.may||this.quiet(l.pet))return;let at4=Math.max(t,this.chatter||0);if(at4-t>600)return;this.chatter=at4+150;let say2=()=>this.
on&&!this.quiet(l.pet)&&this.play(pack,name2,this.side(l),{pitch:.88+l.look%5*.09,loud:.8});at4>t?setTimeout(say2,at4-t):say2()}stage(c,k){let all2=c.createGain(),vol=()=>this.on&&
!this.quiet({answers:!0})?gainOf(this.world.settings.volume)*k:0,watch2=setInterval(()=>{all2.gain.setTargetAtTime(vol(),c.currentTime,.08),this.ears()},200);return all2.gain.value=
vol(),all2.connect(this.desk(c)),clearTimeout(this.nap),{add:(buffer,{loud=1,side=0,loop:loop2=!1,at:at4=0}={})=>{let s=c.createBufferSource(),g=c.createGain(),pan=c.createStereoPanner?.();
return Object.assign(s,{buffer,loop:loop2}),g.gain.value=loud,pan&&(pan.pan.value=side),s.connect(g),(pan?g.connect(pan):g).connect(all2),s.start(at4),Object.assign(s,{loud:g.gain})},
end:()=>{clearInterval(watch2),all2.gain.setTargetAtTime(0,c.currentTime,.1),c===this.out&&this.wake()}}}async clear(song,work){if(this.song?.stop(),!this.on||!this.may||!song.pets.
size)return null;this.song=song,this.hush();let c=this.wake();c&&await work(c);for(let i=0;c&&c.state!=="running"&&i<20;i++)await pause(50);return this.song!==song?null:c&&c===this.
out&&!this.world.gone?c:(this.song=null,null)}async sing(pets){let cast2=castCarol(pets.map(p=>p.pack.id),Object.fromEntries(pets.map(p=>[p.pack.id,p.pack.sounds?.tone]))),song={pets:new Set(
pets),stop(){}},notes=[],c=await this.clear(song,async c2=>{for(let p of pets){let{notes:l,loud}=cast2.get(p.pack.id)||{notes:[]},voice2=p.pack.sounds?.sing||hum;for(let{at:at4,d,n}of l){
let k=`${keyOf2(p.pack)} sings ${n} ${d.toFixed(3)}`;this.ready.has(k)||(this.ready.set(k,this.buffer(c2,mix(voice2(KIT,n,d),{loud:.8}))),await pause()),notes.push({at:at4,buffer:this.
ready.get(k),loud,side:this.side(p)})}}});if(!c)return{stop(){}};let{add,end}=this.stage(c,1/(1+.16*(cast2.size-1))),from=c.currentTime+.05,singing=notes.map(({at:at4,buffer,loud,side})=>add(
buffer,{loud,side,at:from+at4})),done=setTimeout(()=>song.stop(),Math.max(...notes.map(n=>n.at+n.buffer.duration))*1e3+200);return song.stop=()=>{if(this.song===song){this.song=null,
clearTimeout(done),end();for(let s of singing)s.stop(c.currentTime+.6)}},song}async jam(pets){let none={join(){},rest(){},again(){},stop(){}},song={...none,pets:new Set(pets)},band=pets.
map(p=>p.pack.sounds?.plays||p.pack.id),lead=band.indexOf(leadOf(band)),parts2=new Map,c=await this.clear(song,async c2=>{song.pets.clear();for(let[i,p]of pets.entries()){let{sounds}=p.
pack,first=i===lead,x=mix(partOf(KIT,band[i],first,sounds?.sing||hum),{loud:.8});parts2.set(p,{x:this.buffer(c2,loop(x,RATE)),loud:loudOf(band[i],first,band.some(sings))}),await pause()}});
if(!c)return none;let{add,end}=this.stage(c,1/(1+.14*(pets.length-1))),now2=()=>Math.max(from,c.currentTime),from;return song.again=()=>{if(this.song===song){from=c.currentTime+.05,
song.pets.clear();for(let[p,v]of parts2)v.play?.stop(from),v.play=add(v.x,{loud:0,side:this.side(p),loop:!0,at:from})}},song.again(),song.join=p=>{let v=parts2.get(p);!v||this.song!==
song||song.pets.has(p)||(song.pets.add(p),v.play.loud.setTargetAtTime(v.loud,from+Math.ceil((now2()-from)/.5-.1)*.5,.004))},song.rest=p=>{song.pets.delete(p)&&parts2.get(p).play.loud.
setTargetAtTime(0,c.currentTime,.02)},song.stop=()=>{if(this.song===song){this.song=null,end();for(let{play}of parts2.values())play.stop(c.currentTime+.6)}},song}score(name2,{loud=.7,
loop:again=!1,asked}={}){let none={stop(){},slow(){}};if(this.song||!this.on||!this.may||this.quiet({answers:asked}))return none;let x=this.samples({id:""},name2),c=x&&this.wake();
if(!c)return none;this.end(),this.music=new WeakMap;let{add,end}=this.stage(c,loud),from=add(x,{loop:again}),voice2={name:name2},quit=(dead=!1)=>{voice2.over||(voice2.over=!0,this.
tune===voice2&&(this.tune=null),end(),dead&&from.loud.setTargetAtTime(0,c.currentTime,.006),from.stop(c.currentTime+(dead?.05:.5)))};return voice2.quit=quit,from.onended=()=>quit(),
this.tune=voice2,{stop:quit,slow:(k,s)=>from.playbackRate.setTargetAtTime(k,c.currentTime,s/3)}}sings(pet){return!!(this.song?.pets.has(pet)||this.muted.has(pet))}desk(c){if(this.table?.
c===c)return this.ears(),this.table.into;let into=c.createGain(),bend=c.createWaveShaper?.();return bend?(into.gain.value=1/ROOM2,bend.curve=LEAN,into.connect(bend).connect(c.destination)):
into.connect(c.destination),this.table={c,into},this.ears(),into}ears(){let into=this.table?.into,n=this.world.settings.ears==="single"?1:2;!into||into.channelCount===n||(into.channelCount=
n,into.channelCountMode="explicit")}side(pet){let w=this.world.layer?.clientWidth;return w?clamp(pet.x/w*2-1,-1,1)*.5:0}lasts(pet){let p=pet.player,left2=p.length-(p.on?0:pet.pack.
outro(p.id))-p.f;return!pet.gone&&!pet.pack.anims[p.id].once&&left2/(pet.pack.fps(p.id)*p.rate)>=1}goes({pet,id:id3,seen}){return pet?.player.id===id3&&this.time()-seen<=500&&this.
lasts(pet)}play(pack,name2,side=0,{pitch=1,loud=1,ease:ease3=1,pet,scene:scene2}={}){if(!this.on)return 0;let x=this.samples(pack,name2),tune2=x?.duration>TUNE2;tune2||(loud*=ease3);
let c=x&&loud>0&&this.wake();if(!c)return 0;let now2=this.tune;if(tune2&&this.song||tune2&&now2&&(now2.pet===pet?now2.name===name2:!pet?.answers))return 0;if(tune2)this.end();else for(;this.
voices.length>=VOICES2;)this.fade(this.voices.shift());if(c.state!=="running")for(let v of this.voices.splice(0))v.gain.disconnect?.();let from=c.createBufferSource(),gain=c.createGain(),
pan=c.createStereoPanner?.(),voice2={from,gain,c,packing:!!pet&&this.packing(pet)};return from.buffer=x,from.playbackRate.value=pitch*(tune2?1:.96+Math.random()*.08),gain.gain.value=
loud*gainOf(this.world.settings.volume)/(1+this.voices.length*.3),pan&&(pan.pan.value=side),from.connect(gain),(pan?gain.connect(pan):gain).connect(this.desk(c)),tune2&&pet&&this.music.
set(pet,{id:pet.player.id,name:name2}),tune2?this.tune=Object.assign(voice2,{pet,name:name2,id:pet?.player.id,seen:this.time()}):this.voices.push(Object.assign(voice2,{pet,id:pet?.
player.id,scene:scene2})),from.onended=()=>{let over5=this.tune===voice2;over5&&(this.tune=null),this.voices=this.voices.filter(v=>v!==voice2),over5&&this.goes(voice2)&&this.cue(pet,
name2)},voice2.over=c.currentTime+x.duration/from.playbackRate.value,from.start(),voice2.late=c.state!=="running"&&setTimeout(()=>c.state!=="running"&&this.lost(c),LATE),x.duration/
from.playbackRate.value}wake(){if(!this.may)return null;let t=this.time(),c=this.out;if(c?.state==="running"&&this.seen&&t-this.seen.t>1e3&&(c.currentTime<=this.seen.at?(this.lost(
c),c=null):this.seen={t,at:c.currentTime}),!c)try{c=this.out=new this.Context}catch{return this.Context=null,null}return c.state!=="running"||this.napping?(this.napping=!1,this.seen=
null,c.resume().then(()=>c===this.out&&!this.napping&&(this.seen={t:this.time(),at:c.currentTime}),()=>{})):this.seen||={t,at:c.currentTime},clearTimeout(this.nap),this.nap=setTimeout(
()=>{this.napping=!0,this.seen=null,c.suspend?.().catch(()=>{})},IDLE),c}lost(c){c===this.out&&(clearTimeout(this.nap),this.voices=[],this.tune=this.out=this.seen=null,this.napping=
!1,c.close?.().catch(()=>{}))}fade({from,gain,c,late:late2},soft2=.02){clearTimeout(late2),gain.gain.setTargetAtTime(0,c.currentTime,soft2),from.stop(c.currentTime+6*soft2)}end(soft2){
this.tune?.quit?this.tune.quit():this.tune&&this.fade(this.tune,soft2),this.tune=null}hush(){this.end(),this.music=new WeakMap;for(let v of this.voices.splice(0))this.fade(v)}buffer(c,x){
let b=c.createBuffer(1,x.length,RATE);return b.copyToChannel(x,0),b}samples(pack,name2){let k=`${keyOf2(pack)} ${name2}`,make=recipe(pack,name2);if(!this.ready.has(k)&&make){let c=this.
wake();if(!c)return null;let x=make(KIT),b=this.buffer(c,x);this.ready.set(k,b)}return this.ready.get(k)}prepare(pet,id3){let{pack}=pet;if(!this.on||this.quiet(pet)||(this.probe(),
!this.may))return;let{cues,soft:soft2,ends}=pack.sounds||{},names=[cues?.[id3],soft2?.[id3],ends?.[id3]?.first,ends?.[id3]?.last].flatMap(x=>Object.values(x||{}));if(!names.length)
return;this.wake();let l=[...new Set(names)].filter(n=>!this.ready.has(`${keyOf2(pack)} ${n}`));if(!l.length)return;let later2=(fn2=>setTimeout(fn2,30)),next=()=>{let n=l.shift();!n||
!this.on||this.world.gone||(this.samples(pack,n),l.length&&later2(next,{timeout:200}))};later2(next,{timeout:200})}sample(){clearTimeout(this.soon),this.on&&(this.touch(),this.soon=
setTimeout(()=>{let pet=one(this.world.pets.filter(p=>p.pack.sounds)),pack=pet?.pack||this.world.packs.find(p=>p.sounds);!this.on||!pack||this.world.calm(!0)||(this.hush(),this.play(
pack,pack.sounds.hello,pet?this.side(pet):0))},150))}hello(pack){let name2=pack?.sounds?.hello;!name2||!this.on||this.world.calm(!0)||document.hidden||(clearTimeout(this.soon),this.
touch(),!this.song&&(this.hush(),this.play(pack,name2)))}close(){this.song?.stop(),clearTimeout(this.nap),clearTimeout(this.soon);for(let v of[...this.voices,...this.tune?[this.tune]:
[]])clearTimeout(v.late);this.hush(),this.out?.close?.().catch(()=>{}),this.out=this.seen=null,this.napping=!1,this.ready.clear()}};var asleep=p=>!p.moves.length&&!p.held&&!p.air&&!p.scene&&!p.shake&&!p.side&&!p.leaving&&!(p.part&&p.part.open)&&p.busy!=="group"&&!(p.gaze&&(p.gaze.k>.001||p.gaze.qk>.001||p.gaze.
mid.k>.001||p.gaze.back));function calm2(w,t){return t-w.stirred>300&&!w.parting.size&&!w.littles.size&&!w.toy&&!w.nest?.hop&&!(w.nest?.alt>0)&&!w.water&&!w.tag.on&&!w.together.dangers.
size&&!w.together.ice.list.size&&w.things.all.every(q=>!q.by&&!q.vx&&!(q.alt>0))&&w.pets.every(asleep)}function nap(w,t){if(!calm2(w,t))return 0;let next=t+100;for(let{player:q}of w.
pets){let each=1e3/(q.pack.fps(q.id)*q.rate),due=q.t0+(q.f+1)*each,on=Math.ceil(due/each-.01)*each;on-due>1&&(q.t0+=on-due),next=Math.min(next,q.redraw?t:Math.max(due,on))}return next-
t>20?next-t:0}var NEAR=360,FULL2=160,TEMPER={speed:5,patience:14,turns:!0},REST3=25,BEHIND=.9,ease2=(dt,speed)=>1-Math.exp(-dt*speed),Gaze=class{constructor(temper){this.temper={...TEMPER,...temper},
this.k=this.qk=this.x=this.y=this.qx=this.qy=0,this.mid={k:0,x:0,y:0},this.spent=this.rest=this.back=0}step(dt,at4,unit,dir){let{speed,patience,turns}=this.temper,near3=at4&&Math.hypot(
at4.dx,at4.dy)<NEAR*Math.max(1,unit);this.rest>0?this.rest=Math.max(0,this.rest-dt):near3?(this.spent+=dt,this.spent>patience&&([this.rest,this.spent]=[REST3,0])):this.spent=Math.max(
0,this.spent-dt/2);let on=near3&&!this.rest,{mid}=this,a=ease2(dt,speed*2);if(on){let x=clamp(at4.dx/FULL2,-1,1),y=clamp(at4.dy/FULL2,-1,1);this.k<.02&&mid.k<.02&&(Object.assign(mid,
{x,y}),Object.assign(this,{x,y,qx:x,qy:y}));let q=ease2(dt,speed*3);this.qx+=(x-this.qx)*q,this.qy+=(y-this.qy)*q,mid.x+=(x-mid.x)*a,mid.y+=(y-mid.y)*a}this.x+=(mid.x-this.x)*a,this.
y+=(mid.y-this.y)*a,this.qk+=((on?1:0)-this.qk)*ease2(dt,speed*3),mid.k+=((on?1:0)-mid.k)*a,this.k+=(mid.k-this.k)*a;let side=on&&at4.dx*dir<-45*unit;return this.back=side?this.back+
dt:0,!turns||this.back*speed<BEHIND*TEMPER.speed?0:(this.back=0,-dir)}stop(){this.k=this.qk=this.mid.k=this.back=0}view(flip){if(this.k<.01&&this.qk<.01)return;let s=flip?-1:1;return{
k:this.k,x:this.x*s,y:this.y,qk:this.qk,qx:this.qx*s,qy:this.qy}}};var Visitor=class{constructor(world,pack,surface){Object.assign(this,{world,pack,surface,x:0,dir:1,lift:0,side:0,alive:!0,moves:[],bubble:null,scene:!0}),this.canvas=el("canvas","p\
xm-extra",world.layer),this.canvas.ariaHidden="true",this.canvas.style.visibility="hidden",this.player=new Animator(pack,this.canvas,()=>world.still),this.pet=this,this.loop(pack.states.
idle[0]),world.littles.add(this)}get name(){return this.world.save.pets[this.pack.id]?.name||this.pack.name}get high(){return this.pack.body.h*this.cell}get y(){return this.ground.
y-this.lift}get cell(){return this.world.unit}get half(){return this.pack.body.w/2*this.cell}get ground(){return this.world.surface(this.surface)}hop(){}play(id3,o){return this.player.
play(id3,o,now())}loop(id3,o={}){this.player.play(id3,{...o,cycles:0},now())}do(fn2,most=9e3){return Promise.race([Promise.resolve(fn2(this)),new Promise(ok=>setTimeout(ok,most))])}over(ms,fn2){
return new Promise(ok=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn:fn2,ok})})}say(text4,act,ms=4500){if(this.hush(),!this.world.settings.bubbles||this.leaving)return;let b=this.
bubble=el("div","pxm-say",this.world.layer);b.setAttribute("role","status"),b.textContent=this.world.line(text4),setTimeout(()=>{this.bubble===b&&this.hush()},ms)}hush(){let b=this.
bubble;this.bubble=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.remove(),200))}ledge(side){return this.world.ledge(this.ground,side)}past(side){let s=this.ground;return side>
0?s.x1+this.pack.feet.x*this.cell:s.x0-this.pack.feet.x*this.cell}async walk(x,kind="walk"){let a=this.x,m=this.pack.moves[kind]||this.pack.moves.walk;Math.abs(x-a)<1||(this.dir=x>
a?1:-1,this.loop(m.id),this.way=[a,x],await this.over(Math.abs(x-a)/(m.speed*this.cell*this.pack.fps(m.id))*1e3,t=>{this.x=lerp(...this.way,t)}),this.way=null,this.loop(this.pack.states.
idle[0]))}async leap(side,out){let s=this.ground,a=side>0?s.x1-this.half:s.x0+this.half,b=a+side*80*this.cell,deep=this.world.layer.clientHeight-s.y+this.pack.H*this.cell;this.dir=
out?side:-side,this.loop(this.pack.states.leap[0]),await this.over(clamp(300+Math.sqrt(deep)*28,500,1100),k=>{let t=out?k:1-k;this.x=lerp(a,b,t),this.lift=34*this.cell*hill(Math.min(
1,t*1.6))-deep*Math.max(0,t*1.25-.25)**2}),out||(this.lift=0)}async arrive(x,side){this.world.still?(this.x=x,this.dir=-side):this.ledge(side)?(this.x=this.past(side),await this.leap(
side,!1)):(this.x=this.past(side),this.side=side),await this.walk(x,"run"),this.side=0,this.dir=-side}async leave(side){if(this.leaving)return;this.leaving=!0,this.moves=[],this.hush();
let s=this.ground;s&&!this.world.still&&(side=this.side||side||this.world.nearer(s,this.x),!this.side&&this.ledge(side)?(await this.walk(side>0?s.x1-this.half:s.x0+this.half),this.
ground&&await this.leap(side,!0)):(this.side=side,await this.walk(this.past(side),"run"))),this.remove()}remove(){this.alive=!1,this.world.littles.delete(this),this.player.settle(!1),
this.canvas.remove(),this.hush()}step(t){let l=this.moves;this.moves=[];for(let m of l){let k2=Math.min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(Math.max(0,k2)),k2<1?this.moves.push(m):m.
ok()}if(!this.alive)return;let p=this.pack,k=this.cell,s=this.ground,c=this.canvas.style,flip=p.turn==="flip"&&this.dir*p.faces<0;if(flip!==this.flip&&(this.player.redraw=!0),this.
flip=flip,this.player.step(t,{flip}),!s)return this.remove();c.visibility=this.world.mode()==="hidden"?"hidden":"",c.width=p.W*k+"px",c.transform=`translate(${crisp(this.x-p.feet.x*
k)}px,${crisp(s.y-p.feet.y*k-this.lift)}px)${flip?` translateX(${2*p.feet.x*k}px) scaleX(-1)`:""}`,c.clipPath=cutAt({left:this.x-(flip?p.W-p.feet.x:p.feet.x)*k,wide:p.W*k,side:this.
side,edge:this.side>0?s.x1:s.x0,flip});let b=this.bubble;if(b){let w=this.world.layer.clientWidth,x=clamp(this.x-b.offsetWidth/2,6,Math.max(6,w-b.offsetWidth-6)),y=Math.max(6,s.y-this.
lift-(p.body.h+5)*k-b.offsetHeight);b.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`}}};var showOf=p=>{if(p.busy!=="secret"&&p.busy!=="group")return null;let s=p.scene?.open?p.scene:p.part?.open?p.part:null;return s&&!s.crowd?.has(p)?s:null},shows=pets=>[...new Set(pets.
map(showOf).filter(Boolean))],wanted=pets=>{let on=pets.some(showOf);return pets.map(p=>{let s=showOf(p);return p.held||s&&(s.thief===p||s.star===p)?3:s||!on?2:1})},owners=new WeakMap,
carried=(e,p)=>{owners.get(e)!==p&&(owners.set(e,p),p.root.after(e));let z=p.tier??2;e.style.zIndex!=z&&(e.style.zIndex=z)},touch=(p,q)=>!p.gone&&!q.gone&&Math.abs(p.x-q.x)<(p.half+
q.half)*1.2&&Math.abs(p.y-q.y)<Math.max(p.high,q.high);function order(pets){let want=wanted(pets),main2=p=>p.held||showOf(p),ahead=(a,i,b,j)=>a>b||a===b&&i>j;pets.forEach((p,i)=>{let was=p.
tier??2,to=want[i];was===to||pets.some((q,j)=>{let at4=q.tier??2;return q!==p&&!main2(p)&&!main2(q)&&ahead(was,i,at4,j)!==ahead(to,i,at4,j)&&touch(p,q)})||(p.tier=to,p.root.classList.
toggle("pxm-behind",to===1),p.root.classList.toggle("pxm-top",to===3))})}var wide=p=>Math.max(p.half,(p.pack.body.reach||0)*p.cell),middle=(s,pets)=>{let l=pets.filter(p=>showOf(p)===
s&&!p.gone&&!p.side&&p!==s.apart&&p.key===s.pet.key),u=s.world.unit,a=1/0,b=-1/0;for(let p of l){let r=p===s.pet&&p.busy==="secret"?Math.max(p.half,p.pack.W/2*p.cell*.8):wide(p)+2*
u;a=Math.min(a,p.x-r),b=Math.max(b,p.x+r)}return[a,b]},outside=(p,[a,b],[x0,x1])=>p.x+p.half<=a||p.x-p.half>=b?void 0:[a-p.half-4,b+p.half+4].filter(x=>x>=x0&&x<=x1).sort((x,y)=>Math.
abs(x-p.x)-Math.abs(y-p.x))[0];function trim({w,h,px}){let x0=w,x1=0,y0=h,y1=0;px.forEach((c,i)=>{if(!c)return;let x=i%w,y=Math.floor(i/w);x0=Math.min(x0,x),x1=Math.max(x1,x),y0=Math.min(y0,y),y1=Math.max(y1,y)});
let n=x1-x0+1,m=y1-y0+1;return{w:n,h:m,px:Array.from({length:n*m},(_,i)=>px[(y0+Math.floor(i/n))*w+x0+i%n])}}var lies=(pack,id3)=>!!pack.hands&&!pack.hands.up&&["umbrella","pinwhee\
l","marsh"].includes(id3);function borrow(pack,owner,id3,dress){let{hands}=pack;if(!hands)return"";if(pack===owner)return id3;let look2=dress&&owner.thing.length>1?Object.values(dress).
join(",")+" ":"",name2=owner.id+" "+look2+id3;return hands.items[name2]||lend2(pack,name2,owner.thing(id3,dress)),name2}function lend2({hands},name2,picture6){let pic2=picture6&&trim(
picture6);return hands.items[name2]=(d,x,y)=>{if(!pic2)return;let a=Math.round(x)-(pic2.w>>1),b=Math.round(y)-pic2.h+1,draw2=()=>pic2.px.forEach((c,i)=>c&&hands.rect(d,a+i%pic2.w,b+
Math.floor(i/pic2.w),1,1,c));hands.whole?hands.whole(x,y,draw2):draw2()},name2}var mouth=p=>{let[x,y]=p.pack.mouth||[p.pack.body.w*.4,p.pack.body.h*.5];return[p.x+p.dir*x*p.cell,p.
y-y*p.cell]},DOTS=[0,1,-1,2,-2,3,-3,4,-4].map(y=>[y,"#01020"+(y+5)]),grips=new WeakMap,floors=new WeakMap,floorOf=pack=>{let h=pack.hands,id3=pack.states.give?.[0];if(!floors.has(pack)&&
id3){let row3=1/0;h.items.floor=(d,x,y)=>row3=Math.round(y),pack.draw(id3,pack.total(id3)-1,{item:"floor",had:!0,steady:!0,dir:pack.turn==="dir"?1:pack.faces}),floors.set(pack,row3)}
return floors.get(pack)??1/0},holds=q=>{let{pack}=q,h=pack.hands;if(!h)return mouth(q);grips.has(pack)||grips.set(pack,{});let known5=grips.get(pack),dir=pack.turn==="dir"?q.dir:pack.
faces;if(!(dir in known5)){h.items.nothing??=()=>{},h.items.dot??=(d,x,y)=>{let draw2=()=>DOTS.forEach(([v,c])=>h.rect(d,Math.round(x+h.at[0]),Math.round(y+h.at[1])+v,1,1,c));h.whole?
h.whole(x,y,draw2):draw2()},h.items.dot.grip=h.at;let px=pack.draw(pack.moves.carry.id,0,{item:"dot",had:!0,steady:!0,cycles:1e6,dir}),seen=DOTS.map(([v,c])=>[v,px.indexOf(c)]).find(
([,i])=>i>=0);known5[dir]=seen?[seen[1]%pack.W+.5-pack.feet.x,pack.feet.y-Math.floor(seen[1]/pack.W)-.5+seen[0]]:null}let at4=known5[dir];return at4?[q.x+(q.mirrored?-1:1)*at4[0]*q.
cell,q.y-at4[1]*q.cell]:mouth(q)};function bottomOf(q,item){let{pack}=q,dir=pack.turn==="dir"?q.dir:pack.faces,draw2=item2=>pack.draw(pack.moves.carry.id,0,{item:item2,had:!0,steady:!0,
cycles:1e6,dir}),empty2=draw2(lend2(pack,"nothing")),t=draw2(item),x0=1/0,x1=-1,y1=-1;return t.forEach((c,i)=>{if(c===empty2[i])return;let x=i%pack.W;x0=Math.min(x0,x),x1=Math.max(
x1,x),y1=Math.floor(i/pack.W)}),x1<0?holds(q):[q.x+(q.mirrored?-1:1)*((x0+x1+1)/2-pack.feet.x)*q.cell,q.y-(pack.feet.y-y1-1)*q.cell]}var spots=new WeakMap;function spotOf(pack,id3,item,dir,last=!1){
spots.has(pack)||spots.set(pack,new Map);let known5=spots.get(pack),d=pack.turn==="dir"?dir:pack.faces,key=`${id3} ${item} ${d} ${last}`;return known5.has(key)||known5.set(key,look(
pack,id3,item,d,last)),known5.get(key)}function look(pack,id3,item,dir,last){let t=trim(pack.thing(item)),px=last?pack.draw(id3,pack.total(id3)-1,{item,dir,had:!0,steady:!0}):pack.
draw(id3,pack.intro(id3),{item,dir,lying:!0}),{W:W2,feet}=pack,all2=t.px.filter(Boolean).length,best=0,at4=0;for(let y=feet.y-t.h-3;y<=feet.y-t.h+3;y++)for(let x=0;x<=W2-t.w;x++){let n=0;
for(let i=0;i<t.px.length;i++)t.px[i]&&px[(y+Math.floor(i/t.w))*W2+x+i%t.w]===t.px[i]&&n++;n<=best||(best=n,at4=(x+t.w/2-feet.x)*(pack.turn==="dir"?1:dir))}return best>all2*.7&&at4>
pack.body.w*.4?at4:0}var rnd=(a,b)=>a+Math.random()*(b-a),has2=(p,state)=>!!p.pack.states[state],quick=p=>p.pack.moves.chase||p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,away=p=>p.pack.moves.
flee||p.pack.moves.run||p.pack.moves.walk,secs=(p,id3)=>p.pack.total(id3)/p.pack.fps(id3),beside=(p,q,k=.95)=>(p.half+q.half)*k,face=(p,q)=>{p.dir=q.x<p.x?-1:1},until=(p,ok,most=8e3)=>{
let t0=now();return p.every(()=>ok()||now()-t0>most)},shout=p=>p.act(has2(p,"shout")?"shout":"hello",{rate:1.3}),after=(p,q,m,stop=()=>!1,k=.95)=>(p.loop(m.id,{rate:m.rate}),p.each(
n=>{let d=q.x-p.x,gap=beside(p,q,k);return stop()||Math.abs(d)<=gap+1?!0:(p.dir=Math.sign(d),p.x=clamp(p.x+p.dir*Math.min(Math.abs(d)-gap,m.speed*p.cell*Math.min(n,4)),...p.range()),
p.x===p.range()[p.dir>0?1:0])})),flung=async(p,dir,force=1)=>{await p.fall(dir*240*force,-520*force)},aside=(s,a,b)=>{let[x0,x1]=[s.ground.x0,s.ground.x1],ends={"-1":a,1:b},left2=a-
x0>60*s.u,right=x1-b>60*s.u,all2=s.invite(!1),wide2=all2.reduce((n,g)=>n+g.pet.half*2.1,0),air=all2.length?clamp(((left2?a-x0:0)+(right?x1-b:0)-wide2)/all2.length,0,16*s.u):0;for(let g of all2.
sort((p,q)=>Math.abs(p.pet.x-(a+b)/2)-Math.abs(q.pet.x-(a+b)/2))){s.crowd.add(g.pet);let p=g.pet,near3=p.x<(a+b)/2?-1:1,d=near3<0?left2?-1:right?1:-1:right?1:left2?-1:1,to=clamp(ends[d]+
d*(p.half+air),...p.range());ends[d]=to+d*p.half*1.05,g.do(async x=>{await x.walk(to,"run"),x.dir=-d,x.loop(x.idle())});let since=0;g.rest=async x=>{let out=s.world.together.inMiddle(
x);if(out===void 0){since=0;let to2=s.eyes()-x.x;Math.abs(to2)>x.half&&(x.dir=Math.sign(to2))}else since?now()-since>500&&(await x.walk(out),since=0,x.dir=x.x<s.pet.x?1:-1,x.loop(x.
idle())):since=now()}}},TAKES={unmoved:async(s,p,g)=>{let q=g.pet;g.do(async x=>{face(x,p),x.loop(x.pick("unmoved")),await x.wait(2e4)},100),await s._(after(p,q,quick(p))),await s.
_(shout(p)),await s.wait(700),await s._(p.walk(p.x+(Math.sign(p.x-q.x)||1)*26*s.u)),face(p,q),await s._(p.act(has2(p,"snubbed")?"snubbed":"failed"))},hide:async(s,p,g)=>{let q=g.pet,
d=Math.sign(q.x-p.x)||1,id3=q.pick("hide"),there=!1,gone=g.do(async x=>{there=!0,await x.play(id3),await x.act("tickle")},14e3);await until(p,()=>there,1500),await s.wait(500);let m=quick(
p),[a,b]=p.range(),far=d>0?b:a;await s._(p.stride(clamp(q.x+d*beside(p,q,1.6),Math.min(a,far),Math.max(b,far)),m)),p.loop(p.pick("thinking")),await s.wait(1100),p.dir=-d,await s.wait(
900),await s._(gone),await s._(p.act("scared",{rate:1.4}))},stomp:async(s,p,g)=>{let q=g.pet;await flight(s,p,g,1);let id3=q.pick("stomp"),hit=!1;g.do(async x=>{face(x,p),x.loop(id3),
await x.wait(secs(x,id3)*400),hit=!0,x.pack.quakes?.[id3]||x.world.quake(x,Math.max(.5,x.pack.heavy||0)),await x.wait(secs(x,id3)*600),await x.act("tickle")},100),p.loop(p.pick("sc\
ared")),await s._(until(p,()=>hit,2500)),await s._(flung(p,Math.sign(p.x-q.x)||1)),await s._(p.act("failed"))},run:async(s,p,g)=>{await flight(s,p,g,2+Math.round(Math.random())),g.
here&&(face(p,g.pet),g.do(x=>x.act("scared",{rate:1.3})),await s._(p.act("kick",{rate:1.4})),await s._(p.act("done")))}};async function flight(s,p,g,legs){let q=g.pet,u=s.u,run2=!0,
d=Math.sign(q.x-p.x)||1;g.do(async x=>{let[a,b]=x.range();(d>0?b-x.x<60*u:x.x-a<60*u)&&(d=-d,x.loop(x.pick("scared")),await x.wait(350),await x.jump(x.ground,x.x+d*beside(x,p,2.4),
{high:p.high+14*u}));for(let i=0;i<legs;i++){let[c,e]=x.range(),to=(d>0?e:c)-d*rnd(0,40)*u;if(await x.stride(clamp(to,c,e),away(x)),i===legs-1)break;face(x,p),x.loop(x.pick("scared")),
await until(x,()=>Math.abs(p.x-x.x)<beside(x,p,1.5),2500),d=-d,await x.jump(x.ground,x.x+d*beside(x,p,2.6),{high:p.high+14*u})}face(x,p),x.loop(x.pick("scared"))},16e3).then(()=>run2=
!1);let m=quick(p);for(;run2&&g.here&&(await s._(after(p,q,m,()=>!run2||q.air,1.15)),!!run2);)p.loop(p.idle()),await s._(until(p,()=>!run2||!q.air&&Math.abs(q.x-p.x)>beside(p,q,1.3),
1500));g.here&&await s._(after(p,q,m))}var take=q=>{let l=["unmoved","hide","stomp"].filter(k=>has2(q,k));return l.length&&(l[0]==="unmoved"||Math.random()<.6)?one(l):"run"},PRANKS={
chase:{lead:p=>!!p.pack.pranks?.chase,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);g&&(q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x))),face(p,q),g.do(async x=>{x.loop(x.
idle()),await x.wait(700),face(x,p)}),await s._(shout(p)),await s._(TAKES[take(q)](s,p,g)),s.world.count(p,"chased"))}},wake:{lead:p=>!!p.pack.pranks?.wake,sleepers:!0,play:async(s,q)=>{
let p=s.pet;if(!q.asleep){if(await s._(until(p,()=>!q.air,3e3)),q.key!==p.key){let here=!1;if(q.go(async()=>{await q.jump(p.ground,q.x),here=!0},"group"),await s._(until(p,()=>here,
4e3)),!here)return}q.sleep(),await s.wait(2200)}let d=Math.sign(p.x-q.x)||1,[a,b]=p.range(),side=q.x+d*beside(p,q)>b?-1:q.x+d*beside(p,q)<a?1:d,there=q.x+side*beside(p,q,1.05),far=q.
x+side*(q.half+p.half*2+50*s.u);if(aside(s,Math.min(q.x-side*q.half,far),Math.max(q.x-side*q.half,far)),await s._(p.walk(there+side*45*s.u)),await s._(p.walk(there,"sneak")),face(p,
q),p.loop(p.idle()),await s.wait(900),!q.asleep)return;let id3=p.pick(has2(p,"shout")?"shout":"hello"),call=s.play(id3);await s.wait(secs(p,id3)*350);let[g]=q.asleep?s.invite(!0,q):
[];if(!g)return;let own2=take(q),up=g.do(async x=>{if(own2==="unmoved")return face(x,p),x.act("unmoved");if(await x.fall(-side*40,-560),await x.act("waking",{rate:1.3}),face(x,p),own2!==
"stomp")return x.act("scared",{rate:1.3})},12e3);await s._(call),own2!=="unmoved"&&p.loop(p.pick("tickle")),await s._(up),own2==="unmoved"?await s._(p.act(has2(p,"snubbed")?"snubbe\
d":"failed")):own2==="stomp"?await s._(TAKES.stomp(s,p,g)):await s._(p.stride(p.x+side*60*s.u,away(p))),s.world.count(p,"honked")}},fish:{lead:p=>!!p.pack.pranks?.fish,with:p=>!!p.
pack.fishes,play:async(s,q)=>{let p=s.pet,u=s.u,F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)return;let turns=q.pack.turn!=="dir",dir=turns&&q.x>(a+b)/2?-1:1,side=Math.
sign(F.at)*(turns?dir:1),reach2=Math.abs(F.at)*u,room2=reach2+p.half*2+70*u,x0=clamp(side>0?Math.min(q.x,b-room2):Math.max(q.x,a+room2),a,b);aside(s,Math.min(x0-side*q.half,x0+side*
room2),Math.max(x0-side*q.half,x0+side*room2));let caught=!1,gone=!1,fishing=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=dir;for(let id3 of F.first)
await x.play(id3,{on:!!x.pack.chains?.[id3]});caught=!0,x.loop(x.pick("catch")),await until(x,()=>gone,9e3),gone?await x.act("robbed"):await x.act("done")},3e4),lurk=clamp(x0+side*
(reach2+66*u),...p.range());await s._(p.walk(lurk)),p.dir=side,p.loop(p.idle());let t0=now();for(;!caught&&g.here&&now()-t0<24e3&&(await s.wait(1300),!caught);)p.dir=Math.random()<
.5?side:-side;if(!caught)return;await s.wait(500);let spot2=x0+side*(reach2+p.reach*.8);p.dir=-side;let creep=p.pack.moves.sneak||p.pack.moves.walk,sneaky=s.music("tiptoe",{loop:!0,
loud:.6}),loud=s.mute([p]);await s._(p.stride(spot2+side*14*u,creep)),await s._(p.stride(spot2,quick(p))),p.dir=-side;let own2=has2(p,"snatch"),item=own2?F.item:"fish",grab=own2?p.
pick("snatch"):p.pick("take"),got=s.play(grab,{item});await s.wait(secs(p,grab)*1e3*(p.pack.grabs??.45)),gone=!0,sneaky.stop(!0),loud(),await s._(got);let after2=s.music("chase",{loop:!0,
loud:.65});p.item=item,await s._(p.stride(p.room(clamp(p.x+side*80*u,...p.range())),{...p.pack.moves.carry,rate:2})),p.item=null,p.dir=-side,after2.stop(),await s._(own2?p.act("gob\
ble",{item}):p.act("full")),s.world.count(p,"fishes"),F.item!=="fish"?(g.do(x=>(face(x,p),x.act("tickle"))),await s._(p.act(own2?"burn":"failed"))):await s._(p.act("done")),await s.
_(fishing)}},ice:{lead:p=>!!slider(p),several:!0,play:async(s,l)=>{let p=s.pet,m=slider(p),[a,b]=p.range(),left2=p.x-a<b-p.x,from=left2?a:b,wide2=Math.min(b-a,320*s.u),d=left2?1:-1,
to=from+d*wide2,all2=l.map(g=>g.pet),waits=row(all2,from,d,wide2*.6),ends=row([p,...all2],to,-d,wide2*.85);for(let g of l)g.pet.clumsy=!1;let ready=l.map(g=>g.do(async x=>{x.key!==
p.key&&await x.jump(p.ground,from),await x.walk(clamp(waits.get(x),...x.range()),"run"),x.dir=d,x.loop(x.idle())}));await s._(p.walk(from,"run")),await s.all(ready),await s.wait(300),
await s._(p.stride(to,m)),face(p,l[0].pet),p.loop(p.pick("party"));let falls=Math.floor(Math.random()*l.length);await s.all(l.map(async(g,i)=>{await s.wait(300+i*900),g.pet.clumsy=
i===falls||Math.random()<.5,await g.do(async x=>{await x.stride(clamp(ends.get(x),...x.range()),x.pack.moves.run||x.pack.moves.walk),x.clumsy=!1,face(x,p),x.loop(x.idle())},14e3)})),
await s._(p.act("tickle"))}},lullaby:{lead:p=>!!p.pack.pranks?.lullaby,several:!0,play:async(s,l)=>{let p=s.pet;await s.gather(l),p.loop("song");let box=s.music("musicbox",{loop:!0,
loud:.65}),choir=l.map(g=>g.pet),loud=s.mute([p,...choir]);box.slow(.45,1500+l.length*1100+2600);let all2=l.map((g,i)=>g.do(async x=>{face(x,p),x.loop(x.idle()),await x.wait(rnd(1800,
2600)+i*1100),x.loop(x.pick("asleep"))}));await s.all(all2),await s.wait(2600),box.stop();let beat=0,asleep2=!0;s.every(700,()=>{if(beat++,!!asleep2)for(let[i,q]of choir.entries())
beat%2===i%2&&s.sound("snooze",{by:q,x:q.x,loud:.55,pitch:2**(((q.pack.sounds?.tone??57)-57)/24)})}),await s._(p.act("done")),p.loop(p.idle()),await s.wait(1300),loud();let id3=p.pick(
has2(p,"shout")?"shout":"hello"),call=s.play(id3);await s.wait(secs(p,id3)*400),asleep2=!1,await s.all(l.map(g=>g.do(async x=>{await x.fall(0,-rnd(380,520)),await x.act("waking",{rate:1.3}),
await x.act("party",{rate:1.1})}))),await s._(call),s.world.count(p,"sung")}},tower:{lead:p=>!!p.pack.pranks?.tower,several:!0,play:async(s,l)=>{let guest2=p=>l.find(g=>g.pet===p),
size2=p=>(p.pack.heavy||0)*1e4+p.pack.body.w*p.pack.body.h,all2=[s.pet,...l.map(g=>g.pet)].sort((a2,b2)=>size2(b2)-size2(a2)),tell=(p,fn2,most)=>p===s.pet?s._(fn2(p)):guest2(p).do(
fn2,most),[base]=all2,[a,b]=s.pet.range(),room2=Math.min(150*s.u,(b-a)/2);await s.walk(clamp(s.pet.x,a+room2,b-room2),"run"),await s.gather(l),base!==s.pet&&await s._(tell(base,x=>x.
walk(clamp(x.x,a+room2,b-room2)))),face(base,all2[1]);let mid=base.x,tops=[0];for(let p of all2)tops.push(tops.at(-1)+(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86);let floor=base.
y,sway=0,t0=now(),down2=!1,lean2=i=>Math.sin((now()-t0)/230)*sway*i*i*2.2*s.u,holding=[];for(let i=1;i<all2.length;i++){let p=all2[i];if(floor-tops[i+1]<10||p!==s.pet&&!guest2(p).here)
break;let on=!1,stays=async x=>{let xa=x.x,ya=x.y;face(x,base),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(620,t2=>{x.x=lerp(xa,mid+lean2(i),t2),x.y=lerp(ya,floor-tops[i],
t2)-40*s.u*hill(t2)}),x.dir=base.dir,x.loop(i===all2.length-1?x.pick("party"):x.idle()),on=!0,await x.every(()=>(x.x=mid+lean2(i),down2)),await x.wait((all2.length-i)*40);let d=(i%
2?1:-1)*base.dir;await x.fall(d*(90+70*i),-160-60*i)};holding.push(tell(p,stays,2e4));let t=now();for(;!on&&now()-t<1500;)await s.wait(60);await s.wait(260)}let top=all2[holding.length];
s.burst(mid,floor-tops[holding.length+1],["#ffd45e","#ff5f6d","#6cc4ec"],18,70,s.u*2),has2(top,"shout")&&top.loop(top.pick("shout")),await s.wait(1500),base!==s.pet?guest2(base).do(
async x=>x.loop(x.pick("scared"))):base.loop(base.pick("scared")),t0=now(),s.carry(1700,t=>sway=ease(t)),await s.wait(1750),down2=!0,await s.all(holding);for(let p of all2)s.world.
count(p,"tower");await s.wait(400),await s.all(all2.map(p=>tell(p,async x=>{x!==base&&await x.walk(x.room()),await x.act("tickle",{rate:1.2})},9e3)))}},campfire:{lead:p=>!!p.pack.pranks?.
campfire,several:!0,play:async(s,l)=>{let p=s.pet,{x1}=s.ground;await s.walk(Math.min(p.x,x1-p.half-56*s.u),"run"),await s.gather(l,52*s.u),p.dir=1,s.shade(.4);let dim=s.glow(p.x+13*
s.u,s.ground.y,.8);l.forEach((g,i)=>g.do(async x=>{face(x,p),x.loop(x.pick("quiet")),await x.wait(5200+i*1500),x.loop(x.pick("asleep"))})),s.little({x:s.inside(p.x+42*s.u)}).rise(),
await s.play("marshmallow"),p.loop("campfire"),await s.wait(6500),s.shade(0),dim(),await s.wait(900),await s.all(l.map(g=>g.do(x=>x.act("waking",{rate:1.2}))));for(let x of[p,...l.
map(g=>g.pet)])s.world.count(x,"campfire")}}};function slider(p){return Object.values(p.pack.moves).find(m=>m.ice)}var MELTS=24e3,Ice=class{constructor(world){this.world=world,this.
list=new Set}lay(p){if(this.world.still||p.roof||!p.on)return;let s=p.ground,i=[...this.list].find(q=>q.by===p&&q.key===s.key&&!q.shut),x=p.x-s.x0;i||(i={by:p,key:s.key,a:x,b:x,seen:new Map,
el:el("div","pxm-extra pxm-ice",this.world.layer)},this.list.add(i)),i.a=clamp(Math.min(i.a,x-p.half*.7),0,s.x1-s.x0),i.b=clamp(Math.max(i.b,x+p.half*.7),0,s.x1-s.x0),i.t=now()}at(s,x){
return[...this.list].some(i=>i.key===s.key&&x>s.x0+i.a&&x<s.x0+i.b)}spray(p,n,d=0){let u=this.world.unit;for(let i=0;i<n;i++){let e=el("div","pxm-extra",this.world.layer),x=p.x+rnd(
-.5,.5)*p.half,dx=(d*rnd(6,26)+rnd(-10,10))*u;e.style.cssText=`width:${u}px;height:${u}px;background:${one(["#f4fbff","#bfe4f8","#8fc3e6"])}`,e.animate([{transform:`translate(${x}p\
x,${p.y-u}px)`},{transform:`translate(${x+dx*.6}px,${p.y-rnd(5,14)*u}px)`,easing:"ease-in"},{transform:`translate(${x+dx}px,${p.y}px)`,opacity:0}],{duration:rnd(320,600),easing:"ea\
se-out"}).onfinish=()=>e.remove()}}under(p){if(p.roof||p.item||!p.on||p.side||p.asleep)return!1;for(let i of this.list){let x=p.x-p.ground.x0;if(i.by===p||i.key!==p.key||p.clumsy===
!1||x<i.a+6||x>i.b-6)continue;i.seen.has(p)||i.seen.set(p,p.clumsy||Math.random()<.45?x+p.dir*rnd(8,Math.min(140*this.world.unit,(i.b-i.a)*.5)):null);let at4=i.seen.get(p);if(!(at4===
null||(at4-x)*p.dir>0))return i.seen.set(p,null),!0}return!1}async slip(p){let own2=has2(p,"slip"),x0=p.x,far=40*this.world.unit*p.dir;p.over(1e3,t=>{p.x=clamp(x0+far*ease(t),...p.
range())}),await p.act(own2?"slip":has2(p,"faint")?"faint":"failed",{rate:1.1}),!own2&&has2(p,"faint")&&await p.act("revive",{rate:1.3}),this.world.count(p,"slipped")}step(t){let u=this.
world.unit;for(let i of this.list){let s=this.world.surface(i.key),age=t-i.t;if(age>400&&(i.shut=!0),!s||age>MELTS){i.el.remove(),this.list.delete(i);continue}let st=i.el.style;st.
width=Math.max(0,i.b-i.a)+"px",st.height=2*u+"px",st.transform=`translate(${Math.round(s.x0+i.a)}px,${Math.round(s.y-u)}px)`,st.opacity=String(clamp((MELTS-age)/3e3,0,1))}}};var W=44,H=46,FEET=22,INK3="#17131f",CARDS={yellow:["#ffd43d","#ffe98c","#e0a51c"],red:["#e5343f","#ff7f7f","#a81d2c"]},CARD=[12,16],picture3=(pack,f,{fly,card,up=0,blow})=>{let from=pack.
draw("bird",f,{colour:"brown",fly,shadow:!1}),px=Array(W*H).fill(null),put2=(x,y,c)=>{x>=0&&x<W&&y>=0&&y<H&&(px[Math.round(y)*W+Math.round(x)]=c)},low=0,left2=1e9;from.forEach((c,i)=>{
c&&(low=Math.max(low,Math.floor(i/pack.W)),left2=Math.min(left2,i%pack.W))});let x0=FEET-8,y0=H-1-low;if(card&&up>0){let[w,h]=CARD,cx=x0+9,cy=Math.round(lerp(H-10,H-30,up)),[main2,
light,dark2]=CARDS[card];for(let y=0;y<h;y++)for(let x=0;x<w;x++){let rim=!x||!y||x===w-1||y===h-1;(!x||x===w-1)&&(!y||y===h-1)||put2(cx+x,cy+y,rim?INK3:x===1||y===1?light:x===w-2||
y===h-2?dark2:main2)}}from.forEach((c,i)=>{if(!c)return;let x=i%pack.W-left2,y=Math.floor(i/pack.W);put2(x0+x,y0+y,c!==INK3&&x>6&&!/^#f/.test(c)?x%4<2?"#f7f7fb":"#34303f":c)});let wy=y0+
low-(fly?8:6);for(let[x,y,c]of[[-1,0,"#c9cde4"],[-2,0,"#8e93b5"],[-3,0,"#8e93b5"],[-2,1,"#8e93b5"],[-3,1,"#5c617f"]])put2(x0+x,wy+y,c);if(blow)for(let[x,y]of[[-6,-1],[-7,1],[-6,3]])
put2(x0+x-(f%6<3?1:0),wy+y,"#ffffff");return px},Referee=class{constructor(s,pack){this.s=s,this.pack=pack,this.cell=s.u,this.o={fly:1},this.dir=-1,this.el=el("canvas","pxm-extra p\
xm-top",s.world.layer),this.el.style.width=W*this.cell+"px",s.parts.add(this.el),this.home=s.world.pets.find(p=>p.id==="bruno"&&p.on===s.pet.key)||null,this.home&&this.lone(!0),s.risks.
push(()=>this.home&&this.lone(!1));let last="";s.steps.add(t=>{if(this.gone)return!1;let f=Math.floor(t/1e3*30),o=this.o,key=JSON.stringify([o.fly?f%12:0,o])+(o.blow?f:"");key!==last&&
(last=key,paint(this.el,W,H,picture3(pack,f%60,o)));let bob=o.fly?2*this.cell*Math.sin(t/260):0;return this.el.style.transformOrigin="50% 100%",this.el.style.transform=`translate(${this.
x-W*this.cell/2}px,${this.y-H*this.cell+bob}px) scaleX(${-this.dir})`,!0})}lone(on){let p=this.home;p.player.dress={...p.player.dress,nobird:on},p.player.redraw=!0}async fly(x,y,ms){
let{s}=this,a=this.x,b=this.y,far=Math.hypot(x-a,y-b);this.o={fly:1},Math.abs(x-a)>4&&(this.dir=x>a?1:-1),await s.carry(ms??clamp(far*2.2,260,1100),t=>{let k=ease(t);this.x=lerp(a,
x,k),this.y=lerp(b,y,k)-Math.min(40,far*.12)*hill(t)})}async come(x,y){let{s,home}=this;this.x=home?home.x:x<s.w/2?-40:s.w+40,this.y=home?home.y-home.high*.8:y-60,this.post=[x,y],await this.
fly(x,y)}whistle(){return this.o={...this.o,blow:!0},this.s.world.sounds.effect("referee",{x:this.x,loud:.8,scene:this.s}),this.s.wait(750).then(()=>this.o={...this.o,blow:!1})}async foul(p,tell){
let{s}=this,book=s.world.together.book,red=(book.get(p.id)||0)>0,card=red?"red":"yellow",side=p.x>s.w/2?-1:1,sound=(name2,o)=>s.world.sounds.effect(name2,{x:p.x,scene:s,...o});red?
book.delete(p.id):book.set(p.id,1),await this.whistle(),tell(p,async x=>{x.dir=side,x.loop(x.pick("quiet"))}),await this.fly(p.x+side*(p.half+14*s.u),p.y+(p.lane||0)-p.high*.55),this.
dir=-side,sound("drumroll",{loud:.6}),await s.wait(1200),sound(red?"redcard":"yellowcard",{loud:.85}),await s.carry(140,t=>this.o={fly:1,card,up:Math.ceil(t*5)/5}),p.pack.sounds?.make?.
protest&&setTimeout(()=>s.open&&s.world.sounds.cue(p,"protest"),red?1100:550),red&&setTimeout(()=>s.open&&s.world.sounds.effect("boo",{loud:.5,scene:s}),700);let kind=p.id==="bruno";
kind&&s.burst(p.x,p.y-p.high,["#ff7d9c","#ffb3c4"],10,40*s.u,2*s.u);let upset=tell(p,x=>x.act(kind?"tap":"failed",{rate:1.4}),4e3);return await s.wait(1500),await s.carry(180,t=>this.
o={fly:1,card,up:Math.ceil((1-t)*5)/5}),await upset,await this.fly(...this.post),red}async leave(){let{s,home}=this;home?await this.fly(home.x,home.y-home.high*.75):await this.fly(
this.x<s.w/2?-60:s.w+60,this.y-60,900),home&&this.lone(!1),this.home=null,this.gone=!0,s.drop(this.el,0)}},cheater=(all2,s)=>s.world.odds.rare("cheat",s.asked)?one(all2.flatMap(p=>p.
pack.cheats?[p,p,p]:[p])):null,sulks=p=>["sulk","grumpy"].find(id3=>p.pack.anims[id3])||p.pick("quiet"),referee=s=>{let pack=s.world.packs.find(p=>p.id==="bruno");return pack&&!s.still?
new Referee(s,pack):null};var GRAVITY=2600,Things=class{constructor(world){this.world=world,this.set=new Set,this.meals=new Set,this.coins=new Set,this.taken=new Set,this.mail=null}get all(){return[...this.
set,...this.coins,...this.meals,this.mail].filter(Boolean)}get size(){return this.set.size}room(x,s){let edge2=14*this.world.unit;return clamp(x,s.x0+edge2,Math.max(s.x0+edge2,s.x1-
edge2))}drop(pet,thing,{x=pet.x+pet.dir*pet.lays,falls=!1,meal=!1,flip=!!pet.flip,on=pet.key,alt=falls&&!this.world.still?130:0}={}){let w=this.world,dress=pet.player?.dress,pic2=thing.
pic||pet.pack.thing(thing.id,dress),{mail}=thing;mail?this.lift(this.mail):meal||this.trim(Math.max(1,w.settings.things)-1);let b=el(meal?"div":"button","pxm-thing",w.layer),c=el("\
canvas","pxm-art",b),t={el:b,c,pet,thing,dress,x,surface:on,live:!0,born:now(),alt,v:0,w:pic2.w,h:pic2.h};return this.turn(t,flip),t.even=pic2.px.every((c2,i)=>(c2||null)===(pic2.px[i-
2*(i%pic2.w)+pic2.w-1]||null)),paint(c,pic2.w,pic2.h,pic2.px),meal?this.meals.add(t):(b.ariaLabel=thing.name,b.onclick=()=>{w.touched=now(),mail?w.post.open(t):this.press(t)},b.oncontextmenu=
e=>{e.preventDefault(),mail?w.post.toss(t):this.lift(t,!0)},mail?(this.mail=t,w.post.opens=null):this.set.add(t)),meal||carried(b,pet),this.place(t),t}coin(pet,x,{on=pet.key,alt=0}={}){
let w=this.world,b=el("button","pxm-thing pxm-coin",w.layer),t={el:b,c:el("canvas","pxm-art",b),pet,x,surface:on,live:!0,born:now(),alt,v:0,w:COIN.w,h:COIN.h+1};return paint(t.c,COIN.
w,COIN.h,COIN.px),b.ariaLabel=w.t("coin"),b.onclick=()=>{w.touched=now(),this.pick(t,!0)},this.coins.add(t),this.place(t),t}pick(t,asked){t.live&&(this.world.sounds.effect("coin",{
x:t.x,asked}),t.live=!1,this.coins.delete(t),t.el.classList.add("pxm-picked"),setTimeout(()=>t.el.remove(),700))}press(t){let w=this.world,near3=w.pets.filter(p=>p!==t.pet&&p.key===
t.surface&&!p.held&&!p.air&&!p.silent&&p.busy!=="secret"),busy=t.pet.silent||t.pet.held||t.pet.key!==t.surface;if(t.by){let thief=t.by;w.together.put(t),thief.go(()=>thief.act("sca\
red"))}else(near3.length&&Math.random()<(busy?.85:.35)?one(near3):t.pet).use(t)}kick(t,vx,up){t.alt=Math.max(1,t.alt),t.v=-up,t.vx=vx}take(t){t.live&&(this.taken.add(t.el),this.meals.
delete(t),this.lift(t,!1,!0))}lift(t,fade,taken){t?.live&&(t.live=!1,this.set.delete(t),this.coins.delete(t),this.meals.delete(t)&&t.pet.giveBack(t.thing),this.mail===t&&(this.mail=
null),fade&&!this.world.still?(t.el.classList.add("pxm-fade"),setTimeout(()=>t.el.remove(),300)):taken||t.el.remove())}trim(n){n||this.lift(this.mail,!0);for(let t of[...this.set].
slice(0,Math.max(0,this.set.size-n)))this.lift(t,!0)}old(ms){for(let t of[...this.set])now()-t.born>ms&&this.lift(t,!0)}turn(t,flip){t.flip=flip,t.c.style.transform=flip?"scaleX(-1\
)":""}place(t){let w=this.world,s=w.surface(t.surface),k=w.unit;if(t.by){let p=t.by;carried(t.el,p),t.el.style.visibility=p.silent?"hidden":"",t.c.style.width=t.w*k+"px",t.el.style.
opacity=t.drawn?0:"",t.drawn&&t.flip!==p.flip&&this.turn(t,p.flip);let[x,y]=t.drawn?holds(p):mouth(p);t.el.style.transform=`translate(${crisp(x-t.w*k/2)}px,${crisp(y-k)}px)`;return}
if(s&&(w.settings.places.includes(s.place)||s.place!==t.place))t.lost=0,t.on=s,t.place=w.settings.places.includes(s.place)?s.place:"";else if(t.lost||=w.last,w.last-t.lost>300&&(s||
!t.on?.el?.getClientRects().length))return this.loose(t);t.el.style.visibility=s?"":"hidden",t.el.style.opacity="",s&&(t.x=this.room(t.x,s),t===this.mail&&!t.by?t.el.style.zIndex=3:
t.el.style.zIndex&&!w.pets.some(p=>!p.gone&&p.key===t.surface&&Math.abs(p.x-t.x)<p.half+t.w*k/2)&&(t.el.style.zIndex=""),t.c.style.width=t.w*k+"px",t.el.style.transform=`translate(${crisp(
t.x-t.w*k/2)}px,${crisp(s.y-(t.h-1)*k-t.alt)}px)`)}loose(t){let w=this.world,was=t.on,open2=w.surfaces().filter(s=>!s.hang&&s.key!==t.surface&&w.settings.places.includes(s.place)),
twin=was&&open2.filter(s=>s.place===was.place),same2=twin?.length===1&&!twin[0].high&&twin[0],to=same2||was&&open2.filter(s=>s.y>=was.y-2&&t.x>s.x0&&t.x<s.x1).sort((a,b)=>a.y-b.y)[0];
if(!to)return this.lift(t,!0);same2?t.x=along(t.x,was,to,t.w*w.unit/2):w.still||(t.alt+=to.y-was.y,t.v=0),t.surface=to.key,t.lost=0,this.place(t)}step(dt){for(let el2 of this.taken)
el2.remove();this.taken.clear();for(let t of this.coins)now()-t.born>9e3&&this.pick(t);for(let t of this.all){if(t.by&&(t.by.dead||t.by.run!==t.held)&&(t.held===void 0&&!t.by.dead?
t.held=t.by.run:this.world.together.put(t)),t.by||(t.held=void 0),t.vx){let s=this.world.surface(t.surface);t.x+=t.vx*dt,s&&this.room(t.x,s)!==t.x&&(t.vx*=-.5),t.alt||(t.vx=0)}if(t.
alt>0&&(t.v+=GRAVITY*dt,t.alt-=t.v*dt,t.alt<=0)){let hard=t.v>300;t.v>160&&this.world.sounds.effect(this.coins.has(t)?"clink":"knock",{x:t.x,loud:Math.min(1,t.v/900)}),t.alt=hard?1:
0,t.v=hard?-t.v*.3:0}this.place(t)}}clear(){for(let el2 of this.taken)el2.remove();this.trim(0);for(let t of[...this.meals])this.lift(t);this.lift(this.mail);for(let t of[...this.coins])
this.lift(t)}},N3=9,BALL=Array.from({length:N3*N3},(_,i)=>{let x=i%N3,y=Math.floor(i/N3),d=Math.hypot(x-4,y-4);return d>4.4?null:d>3.5?"#1d1420":x<3&&y<4?"#ffffff":(x+y)%6<3?"#ff5f\
6d":"#ffe08a"});var Ball=class{constructor(world,pet){let s=pet.shelf(),[a,b]=pet.range(s);Object.assign(this,{world,x:clamp(pet.x+(pet.x>(a+b)/2?-1:1)*90,a,b),y:s.y-160,vx:(Math.random()-.5)*200,
vy:0,surface:s.key,until:now()+9e4,kicked:0,turn:0}),this.el=el("button","pxm-ball",world.layer),this.el.ariaLabel=world.t("ball"),this.c=el("canvas","pxm-art",this.el),paint(this.
c,N3,N3,BALL),this.grab()}get r(){return N3/2*this.world.unit}grab(){let b=this.el,L=this.world.layer,path=null;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId),path=[[e.clientX,
e.clientY,now()]],this.held=!0},b.onpointermove=e=>{if(!path)return;let q=L.getBoundingClientRect(),t=now();this.x=e.clientX-q.left,this.y=e.clientY-q.top+this.r,path=[...path.filter(
p=>t-p[2]<90),[e.clientX,e.clientY,t]]},b.onpointerup=b.onpointercancel=()=>{if(!path)return;let[a,z]=[path[0],path[path.length-1]],k=Math.max(.016,(z[2]-a[2])/1e3);this.held=!1,this.
vx=clamp((z[0]-a[0])/k,-1300,1300)||(Math.random()-.5)*500,this.vy=clamp((z[1]-a[1])/k,-1300,900)||-420,this.until=now()+9e4,path=null}}step(dt,t){let w=this.world,s=w.surface(this.
surface)||w.surface("floor"),r=this.r;if(!this.held){if(this.vy+=1500*dt,this.x+=this.vx*dt,this.y+=this.vy*dt,this.turn+=this.vx*dt/r,this.y>s.y&&(this.y=s.y,this.vy>90&&w.sounds.
effect("boing",{x:this.x,loud:Math.min(1,this.vy/900),pitch:1.3}),this.vy=Math.abs(this.vy)>90?-this.vy*.62:0,this.vx*=.86),(this.x<s.x0+r||this.x>s.x1-r)&&(this.x=clamp(this.x,s.x0+
r,Math.max(s.x0+r,s.x1-r)),this.vx*=-.7,Math.abs(this.vx)>60&&w.sounds.effect("knock",{x:this.x,loud:.5})),t>this.until){w.ball();return}this.chase(s,t)}this.c.style.width=N3*w.unit+
"px",this.el.style.transform=`translate(${crisp(this.x-r)}px,${crisp(this.y-r*2)}px)`,this.c.style.transform=`rotate(${Math.round(this.turn*4)/4}rad)`}chase(s,t){let w=this.world,free2=w.
pets.filter(p=>p.key===this.surface&&!p.held&&!p.air&&(!p.busy||p.busy==="play")&&(!p.status||p.status==="idle")),pet=free2.sort((a,b)=>Math.abs(a.x-this.x)-Math.abs(b.x-this.x))[0];
if(!pet)return;let far=Math.abs(pet.x-this.x),reach2=pet.half+this.r;if(far>reach2){pet.busy||pet.go(()=>pet.walk(this.x,"run"),"play");return}if(this.y<s.y-26*w.unit||t-this.kicked<
700)return;let other2=free2.find(p=>p!==pet),dir=other2?Math.sign(other2.x-pet.x)||1:pet.x>(s.x0+s.x1)/2?-1:1;this.kicked=t,w.sounds.effect("thump",{x:this.x,pitch:1.5}),this.vx=dir*
(180+Math.random()*260),this.vy=-480-Math.random()*160,pet.dir=dir,w.count(pet,"play"),w.earn(pet,"play"),pet.go(()=>pet.act("kick",{rate:1.6}),"play")}remove(){this.el.remove()}};var INK4="#241822",WIRE="#dfe5ee",R=5,H2=9,HANDLE=7,tub=(x,y,full)=>{let half=y<2?5.6:5-(y-2)*.35;return y<0||y>=H2-1||Math.abs(x)>half?null:y<1?full?Math.abs(x+2)<1.2?"#c8ecff":"#\
6cc4ec":"#3f4a5e":y<2||y>=4.6&&y<5.6?"#5d6a80":x<2-half?"#dfe5ee":x>half-1.6?"#737f93":"#a3aebf"},drawn2=(high,a,full)=>{let at4=new Map,[sin,cos]=[Math.sin(a),Math.cos(a)],low=Math.
max(high,Math.round(Math.abs(R*sin))+3),put2=(x,y,c)=>at4.set(`${x} ${y}`,[x,y,c]);for(let y=-H2;y<=H2;y++)for(let x=-H2;x<=H2;x++){let c=tub(x*cos+y*sin,y*cos-x*sin+.01,full);c&&put2(
x,low+y,c)}for(let k of[-1,1]){let[x,y]=[k*R*cos,low+k*R*sin];for(let i=0;i<=20;i++){let t=i/20*(Math.PI/2);put2(Math.round(x*Math.sin(t)),Math.round(y*(1-Math.cos(t))),WIRE)}}for(let[
x,y]of[...at4.values()])for(let[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])at4.has(`${x+i} ${y+j}`)||put2(x+i,y+j,INK4);return[...at4.values()]},pail=(p,a=0,full=!0)=>{let h=p.pack.hands;if(!h)
return"";let id3=`pail ${a.toFixed(1)} ${full}`;if(!h.items[id3]){let[hx,hy]=h.hook||[0,0],face8=p.pack.turn==="dir"?1:p.pack.faces,grip2=(p.y-holds(p)[1])/p.cell-hy,dots2=drawn2(Math.
max(2,Math.min(HANDLE,Math.floor(grip2)-H2)),a*face8,full),low=Math.max(...dots2.map(([,j])=>j));h.items[id3]=(d,x,y)=>{let u=Math.round(x+h.at[0])+hx,ground=floorOf(p.pack)-low,v=Math.
round(y)>=ground+low?ground:Math.min(Math.round(y+h.at[1])+hy,ground),draw2=()=>dots2.forEach(([i,j,c])=>h.rect(d,u+i,v+j,1,1,c));h.whole?h.whole(x,y,draw2):draw2()},h.items[id3].grip=
h.at}return id3},PAIL=(()=>{let dots2=drawn2(2,0,!1),W2=13,top=Math.min(...dots2.map(([,y])=>y)),high=Math.max(...dots2.map(([,y])=>y))-top+1,px=new Array(W2*high).fill(null);for(let[
x,y,c]of dots2)Math.abs(x)<7&&(px[(y-top)*W2+x+6]=c);return{w:W2,h:high,px}})();var INK5="#05030c",EYES="#ff5a2e",HOT="#ffc15a";function outline(pack,id3,f,dress){let{W:W2,H:H3}=pack,px=pack.draw(id3,f,{...dress,shadow:!1}),seen=new Uint8Array(W2*H3),best=[];for(let i=0;i<
W2*H3;i++){if(!px[i]||seen[i])continue;let piece3=[i];seen[i]=1;for(let n=0;n<piece3.length;n++){let x=piece3[n]%W2,y=(piece3[n]-x)/W2;for(let[a,b]of[[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
let j=b*W2+a;a<0||b<0||a>=W2||b>=H3||!px[j]||seen[j]||(seen[j]=1,piece3.push(j))}}piece3.length>best.length&&(best=piece3)}let xs=best.map(i=>i%W2),ys=best.map(i=>Math.floor(i/W2)),
x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0+1,h=Math.max(...ys)-y0+1,on=new Uint8Array(w*h);best.forEach((_,n)=>on[(ys[n]-y0)*w+xs[n]-x0]=1);let out=new Set,todo=[],
open2=(x,y)=>{let i=y*w+x;x<0||y<0||x>=w||y>=h||on[i]||out.has(i)||(out.add(i),todo.push([x,y]))};for(let x=0;x<w;x++)open2(x,0),open2(x,h-1);for(let y=0;y<h;y++)open2(0,y),open2(w-
1,y);for(let[x,y]of todo)open2(x-1,y),open2(x+1,y),open2(x,y-1),open2(x,y+1);for(let i=0;i<w*h;i++)out.has(i)||(on[i]=1);return{w,h,on,foot:pack.feet.x-x0}}var face2=(x,y,open2)=>{
let side=Math.abs(x),eye=side-5.6,v=y-27;if(Math.abs(eye)<3&&v>-1.7*open2&&v<(.7+.5*eye)*open2)return Math.abs(eye)<.9&&v<0?HOT:EYES;let m=y-(16.5+.05*side*side);return side<9&&Math.
abs(m+.9*(Math.abs(side%3-1.5)-.75))<.75*open2*(1-(side/9)**3)?EYES:null};function room({w,h,foot},max,lean2){return{w:(Math.ceil(Math.max(foot,w-foot)*max+Math.abs(lean2))+3)*2,h:Math.
ceil(h*max)}}function cast(shape,{w,h},{size:size2,lean:lean2=0,open:open2=0}){let px=new Array(w*h).fill(null),tall=Math.min(h,Math.round(shape.h*size2));for(let up=0;up<tall;up++){
let y=(up+.5)/size2,row3=shape.h-1-Math.min(shape.h-1,Math.floor(y)),off2=w/2+Math.round(lean2*(up/h));for(let x=0;x<w;x++){let at4=(x+.5-off2)/size2,col=Math.floor(at4+shape.foot);
col<0||col>=shape.w||!shape.on[row3*shape.w+col]||(px[(h-1-up)*w+x]=open2>0&&face2(at4,y,open2)||INK5)}}return px}var SWAY=3,rnd2=(a,b)=>a+Math.random()*(b-a),has3=(p,state)=>!!p.pack.states[state],anybody=()=>!0,heavy=p=>p.pack.heavy||0,tough=p=>heavy(p)>=1,size=p=>heavy(p)*1e4+p.pack.body.w*
p.pack.body.h,back=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell*.86,runs=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face3=(p,x)=>{p.dir=x<p.x?-1:1},mix2=l=>l.map(
x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),until2=(p,ok,most=8e3)=>{let t0=now();return p.every(()=>ok()||now()-t0>most)},teller=(s,l)=>{let line3=Promise.resolve();
return(p,fn2,most)=>p===s.pet?line3=line3.then(()=>s._(fn2(p))):l.find(g=>g.pet===p)?.do(fn2,most)??Promise.resolve()},heights=l=>Object.fromEntries(l.map(q=>[q.pack.id,q.pack.sounds?.
tone])),everyone=(s,l)=>[s.pet,...l.map(g=>g.pet)],STAND2={gus:[16,0],moby:[24,0],rollo:[10,0],cobble:[9,0],brick:[6,16],bruno:[2,0]},lineUp=(all2,singer,{x0,x1},u)=>{let row3=all2.
filter(q=>q!==singer).sort((a,b)=>a.x-b.x),mid=row3.length>>1;singer&&row3.splice(mid,0,singer);let dirs=new Map(row3.map((q,i)=>[q,i<mid||q===singer&&row3.length>1?1:-1])),parts2=row3.
map(q=>{let[front,back2]=STAND2[q.pack.id]||q.pack.stand||[0,0],[a,b]=dirs.get(q)>0?[back2,front]:[front,back2];return[q,q.half*1.15+a*u,q.half*1.15+b*u]}),wide2=parts2.reduce((n,[
,a,b])=>n+a+b,0),k=Math.min(1,(x1-x0)/wide2),spots2=new Map,x=(x0+x1-wide2*k)/2;for(let[q,a,b]of parts2)spots2.set(q,x+a*k),x+=(a+b)*k;return{spots:spots2,dirs}},come=async(x,s,to,kind="\
run")=>{x.key!==s.pet.key?await x.jump(s.ground,to):await x.walk(to,kind)},hop=async(x,to,y,high,ms=620)=>{let x0=x.x,y0=x.y;face3(x,to),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.
over(ms,t=>{x.x=lerp(x0,to,t),x.y=lerp(y0,typeof y=="function"?y():y,t)-high*hill(t)})},pic=(w,h,fn2)=>({w,h,px:Array.from({length:w*h},(_,i)=>fn2(i%w,Math.floor(i/w))||null)}),sketch=(key,...rows)=>{
let w=Math.max(...rows.map(r=>r.length));return pic(w,rows.length,(x,y)=>key[rows[y][x]])},INK6="#2a1a22",WOOD=["#c08a4e","#a06a3a","#8a562f","#6e4226"],TUB=17,tub2=w=>pic(w,TUB,(x,y)=>{
let e=Math.min(x,w-1-x);return e<Math.floor(y/6)?null:e===Math.floor(y/6)||y===TUB-1||y===0&&e>0?INK6:y<3?y===1?WOOD[0]:WOOD[1]:y===6||y===12?"#d9a441":x%9===4||y>12?WOOD[3]:WOOD[x%
9<4?1:2]}),BUSH=pic(46,25,(x,y)=>{let blobs=[[10,16,10],[23,12,12],[36,16,10]],near3=9;for(let[a,b,r]of blobs)near3=Math.min(near3,Math.hypot(x-a,(y-b)*1.05)-r);return y>14&&(near3=
Math.min(near3,x<1||x>44?9:-1)),near3>0?null:near3>-1.2||y===24?"#173a24":(x*7+y*13)%53===0?"#ff6b6b":y<8||(x+y*3)%11<2?"#7fd46a":(x*5+y*7)%13<3?"#2f7a3c":"#49a653"}),CRATE=pic(42,
25,(x,y)=>{let e=Math.min(x,41-x,y,24-y);return e?e<4?e===1?WOOD[0]:WOOD[1]:e===4?WOOD[3]:Math.abs((y-4)*2-(x-4))<4?WOOD[0]:y%6===2?WOOD[3]:WOOD[2]:INK6}),SNOWY=pic(44,23,(x,y)=>{let top=3+
5*Math.abs(Math.sin(x/7.2))*(x/44)+Math.max(0,7-x)*1.6+Math.max(0,x-36)*1.6;return y<top?null:y<top+1?"#7d9cc4":y<top+4?"#ffffff":(x+y)%9===0?"#c9dcf0":y>18?"#b9cfe8":"#e8f1fb"}),CAMERA=sketch(
{k:INK6,a:"#4a4560",b:"#6b6588",l:"#9fdcff",w:"#ffffff",r:"#ff5f6d",o:WOOD[1]},"....kkkkk......","..kkkaaakkkkkk.",".kaabbbbbbbbark",".kabbkkkkbbbbak",".kabkllwkkbbbak",".kabklllkk\
bbbak",".kabbkkkkbbbbak",".kaaaaaaaaaaaak","..kkkkkkkkkkkk.","......kok......","......kok......",".....kookk.....",".....kokok.....","....kok.kok....","....kok.kok....","...kok...k\
ok...","...kok...kok...","..kok.....kok..","..kok.....kok..",".kok.......kok.",".kkk.......kkk."),GOAL=pic(26,48,(x,y)=>y<3||x<3?y===0||x===0||y===2&&x>2||x===2&&y>2?"#8e93b5":"#ff\
ffff":x>24-(47-y)*.12?x<26-(47-y)*.12?"#c9cde4":null:(x+y)%5===0||(x-y+60)%5===0?"#c9cde488":null),put=async(s,l,up=!0)=>{if(await s.carry(380,t=>{let k=up?1-ease(t):ease(t);for(let p of l)
p.at(p.x,p.y,k*p.h)}),!up)for(let p of l)p.away(0)},stand=(s,picture6,x,cls)=>{let p=s.prop(picture6,x,s.ground.y,cls);return Object.assign(p,{x,y:s.ground.y}),p.at(x,p.y,p.h),p},WHOLE=[
"water","mug","soup","noodles","jar","drop","battery","cable"],held=(s,picture6,first,lift=.38)=>{let p=s.prop(picture6,-999,-999),it={by:first,away:()=>(it.by=null,p.away(0)),el:p.
el,at:p.at,h:p.h,tilt:0};return s.tick(()=>{let q=it.by;if(!q)return!1;carried(p.el,q);let{x0,x1}=s.ground,w=picture6.w*s.u,a=q.x+(it.dx?it.dx(q):q.dir*q.reach*.75)-w/2,b=q.y-(it.dy?
it.dy(q):q.pack.body.h*q.cell*lift+p.h/2);return p.el.style.visibility=q.gone?"hidden":"",p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(a)}px,${crisp(
b)}px) rotate(${it.tilt}rad) scaleX(${it.flip?-1:1})`,p.el.style.clipPath=`inset(-40px ${Math.max(0,a+w-x1)}px -40px ${Math.max(0,x0-a)}px)`,!0}),it},toss=(s,it,from,to,ms=520,high=60)=>(it.
by=null,s.carry(ms,t=>{it.at(lerp(from[0],to[0],t),lerp(from[1],to[1],t)-high*s.u*hill(t))})),splash=(s,x,y,n=14,far=40)=>s.burst(x,y,["#6cc4ec","#c8ecff","#4a8fe0"],n,far*s.u,2*s.
u),steam=(s,x,y)=>s.bit(x,y,{color:one(["#ffffffcc","#dfe6f0cc"]),size:rnd2(3,6)*s.u,ms:rnd2(900,1500),to:[[rnd2(-6,6)*s.u,-18*s.u,.8],[rnd2(-12,12)*s.u,-38*s.u,0]]}),NOTES2=["#ffd\
45e","#6cc4ec","#ff7f8f","#8fe07a","#c39bff"],note2=(s,p)=>s.bit(p.x+rnd2(-.6,.6)*p.half,p.y-p.high-4*s.u,{text:one(["♪","♫"]),color:one(NOTES2),size:12+4*s.u,ms:1300,to:[[rnd2(
-8,8)*s.u,-14*s.u,1],[rnd2(-18,18)*s.u,-34*s.u,0]]}),headOf=p=>pieces(p.wears).find(x=>p.pack.slots?.head?.includes(x))||(p.pack.bald?p.pack.wear[0].id:null),hatsOf=p=>(p.pack.slots?.
head||[]).filter(x=>!x.includes(":")&&x!==p.pack.bald&&x!==p.pack.wear[0].id),single=p=>!p.pack.slots?.full?.includes(p.wears)||p.wears===p.pack.wear[0].id,without=(p,wears)=>{let hat=headOf(
{pack:p.pack,wears}),off2=putOn(p.pack,wears,p.pack.bald||hat),hand2=p.pack.brings?.[hat];return hand2&&!pieces(wears).some(x=>p.pack.slots.hand?.includes(x))?putOn(p.pack,off2,hand2):
off2},biggest=(W2,on)=>{let best=[],seen=new Set;return on.forEach((x,i)=>{if(!x||seen.has(i))return;let l=[i];seen.add(i);for(let k of l)for(let d of[-W2-1,-W2,1-W2,-1,1,W2-1,W2,W2+
1])on[k+d]&&!seen.has(k+d)&&(seen.add(k+d),l.push(k+d));l.length>best.length&&(best=l)}),best},hatPic=(p,on,off2)=>{let P=p.pack,id3=P.states.idle[0],a=P.draw(id3,0,{...P.dress(on,
p.colour),shadow:!1}),b=P.draw(id3,0,{...P.dress(off2,p.colour),shadow:!1}),hits2=biggest(P.W,a.map((c,i)=>!!c&&c!==b[i])).map(i=>[i%P.W,Math.floor(i/P.W)]);if(!hits2.length)return null;
let all2=new Set(hits2.map(([x,y])=>y*P.W+x)),xs=hits2.map(q=>q[0]),ys=hits2.map(q=>q[1]),[x0,x1,y0,y1]=[Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)],w=x1-x0+1;
return{...pic(w,y1-y0+1,(x,y)=>{let i=(y0+y)*P.W+x0+x;return all2.has(i)?a[i]:null}),dx:x0+w/2-P.feet.x,dy:P.feet.y-y1-1}},facing=p=>p.pack.turn==="flip"?p.dir*p.pack.faces:1,crown2=p=>{
let id3=hatsOf(p)[0],bare=p.pack.bald||p.pack.wear[0].id,h=id3&&hatPic(p,id3,bare);return h?{x:h.dx,y:h.dy}:{x:0,y:p.pack.body.h}},FULL3=1.35,WATER={edge:"#2a63b8",dark:"#4aa8f0",mid:"\
#8fd6ff",light:"#ffffff"},jet=(s,p)=>{let u=s.u,own2=p.pack.fountain,flow={sp:0,at:null},t0=now(),it={level:0},high=()=>Math.max(0,it.level*(FULL3+.11*Math.sin((now()-t0)/230)+.05*
Math.sin((now()-t0)/97))),side=()=>(p.mirrored?-1:1)*p.cell,back_=back(p)*.92;return it.middle=()=>p.x+(flow.at?flow.at[0]*side():0),it.foot=()=>p.y-(flow.at?flow.at[1]*p.cell:back_),
it.top=()=>p.y-(flow.at?flow.at[2]*p.cell:back_+(22*high()+3)*u),it.blow=()=>own2?p.loop(own2,{flow}):p.loop(p.pick("party")),it.away=()=>it.level=0,s.tick(()=>(flow.sp=high(),!0)),
own2||spray(s,p,it,high,()=>p.y-back_),it},spray=(s,p,it,high,foot)=>{let f=0,draw2=k=>{let on=new Uint8Array(2132),h=Math.round(22*k),top=42-h,q=Math.min(1,h/9),get=(x,y)=>x>=0&&y>=
0&&x<41&&y<52&&on[y*41+x],set=(x,y)=>{x>=0&&y>=0&&x<41&&y<52&&(on[y*41+x]=1)};for(let j=0;j<=h;j++){let r=1.5+(j<3?.6:0)+.5*Math.sin((j+f*1.6)*.8),wide2=Math.max(2,Math.round(r*2));
for(let i=0;i<wide2;i++)set(Math.round(20-r)+i,42-j)}let P=[[-7,3.5],[-5,-1.4],[0,-3.4],[5,-1.4],[7,3.5],[3,1.6],[0,2.8],[-3,1.6]].map(([x,y],i)=>[20+x*q,top+y*q+(i===2?Math.sin(f/
2)*.7:0)]),line3=P.flatMap((_,i)=>{let[a,b,c,d]=[7,0,1,2].map(n=>P[(i+n)%8]);return Array.from({length:10},(_2,n)=>[0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*(n/10)+(2*a[z]-5*b[z]+4*c[z]-
d[z])*(n/10)**2+(3*b[z]-a[z]-3*c[z]+d[z])*(n/10)**3)))});for(let y=0;y<52;y++)for(let x=0;x<41;x++){let inside2=!1;line3.forEach(([x1,y1],i)=>{let[x2,y2]=line3[(i+1)%line3.length];
y1>y!=y2>y&&x<(x2-x1)*(y-y1)/(y2-y1)+x1&&(inside2=!inside2)}),inside2&&set(x,y)}let px=new Array(2132).fill(null),dot=(x,y,c)=>{x>=0&&y>=0&&x<41&&y<52&&(px[Math.round(y)*41+Math.round(
x)]=c)};for(let y=0;y<52;y++)for(let x=0;x<41;x++)get(x,y)?dot(x,y,!get(x,y+1)||!get(x+1,y)||!get(x+1,y+1)?WATER.dark:!get(x,y-1)||!get(x-1,y-1)?WATER.light:WATER.mid):(get(x-1,y)||
get(x+1,y)||get(x,y-1)||get(x,y+1))&&dot(x,y,WATER.edge);for(let j=1;j<h-1;j++)(j+f*2)%7<3&&dot(20,42-j,WATER.light);if(h>6)for(let i=0;i<6;i++){let t=(f+i*4)%24/24,x=Math.round(20+
(i%2?1:-1)*(6+5*t+i*.5)),y=Math.round(top+2+(h+8)*t*t),c=i%3?WATER.mid:WATER.light;if(y<52)for(let[a,b]of[[0,-1],[0,0],[-1,0]])dot(x+a,y+b,c)}return px},col=s.prop({w:41,h:52,px:draw2(
0)},p.x,p.y,"",{of:p,behind:!0});s.every(1e3/16,()=>f++),s.tick(()=>{let k=high();return col.el.style.visibility=k<.05?"hidden":"",k>=.05&&paint(col.el,41,52,draw2(k)),col.at(it.middle(),
foot()+9*s.u),!0})},PLAYS2={fountain:{lead:p=>!!p.pack.pranks?.fountain,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,big=l.find(g=>tough(g.pet)),riders=[...mix2(l.filter(g=>g!==
big)).slice(0,big?2:3),...big?[big]:[]],[a,b]=p.range(),room2=Math.min(110*u,(b-a)/2);await s.walk(clamp(p.x,a+room2,b-room2),"run"),await s.gather(l);let water=jet(s,p),{top,foot}=water;
for(let g of riders){if(!g.here)continue;let q=g.pet,cheer=state=>{for(let o of l)o!==g&&o.do(x=>(face3(x,p.x),x.loop(x.pick(state))))};cheer("quiet"),water.blow();let up=!1,off2=!1,
ride=g.do(async x=>{await hop(x,water.middle(),()=>top()+4*u,46*u),up=!0,tough(x)&&splash(s,p.x,foot(),10),x.loop(x.pick("scared"),{shadow:!1}),await x.every(()=>(x.x=water.middle()+
Math.sin(now()/260)*3*u*water.level,x.y=top()+4*u,off2)),await x.fall(one([-1,1])*rnd2(170,260),-240),tough(x)||await x.walk(x.room()),face3(x,p.x),await x.act(tough(x)?"failed":"t\
ap",{rate:1.3}),tough(x)&&await x.walk(x.room()),x.loop(x.pick("quiet"))},2e4);await until2(p,()=>up||!g.here,2500),g.here&&(tough(q)?(await s.carry(900,t=>water.level=.14*Math.abs(
Math.sin(t*9))),p.loop(p.pick("scared")),s.every(110,()=>water.level&&steam(s,p.x+rnd2(-1,1)*q.half,top())),await s.carry(1500,t=>water.level=.1+.05*Math.sin(t*40)),s.burst(p.x,foot(),
["#ffffff","#c8ecff","#6cc4ec"],26,90*u,3*u),off2=!0,water.level=0,p.loop(p.pick("tickle"))):(await s.carry(900,t=>water.level=ease(t)),q.loop(q.pick("party"),{shadow:!1}),cheer("p\
arty"),await s.wait(1900),off2=!0,await s.carry(420,t=>water.level=1-ease(t))),await s._(ride))}water.away();for(let g of l)g.do(x=>x.act("tickle",{rate:1.2}));await s._(p.act("don\
e"));for(let x of everyone(s,l))s.world.count(x,"fountain")}},bath:{lead:p=>!!p.pack.pranks?.bath,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell=teller(s,l),{x0,x1,y}=s.
ground,gap=.72,in_=[p],wide2=p.half*2,queue=l.map(g=>g.pet).sort((a,b)=>(a.pack.hot?1:0)-(b.pack.hot?1:0)||size(b)-size(a));for(let q of queue)(wide2+q.half*2*gap<x1-x0-30*u||q.pack.
hot)&&(in_.push(q),wide2+=q.half*2*gap);wide2=Math.min(wide2,x1-x0-16*u);let mid=clamp(p.x,x0+wide2/2+8*u,x1-wide2/2-8*u),seats=new Map,at4=mid-wide2/2,row3=[...in_].sort((a,b)=>a.
x-b.x),k=wide2/row3.reduce((n,q)=>n+q.half*2,0);for(let q of row3)seats.set(q,at4+q.half*k),at4+=q.half*2*k;let edge2=q=>q.x<mid?mid-wide2/2-q.half*1.1:mid+wide2/2+q.half*1.1;await s.
all(row3.map(q=>tell(q,x=>come(x,s,clamp(edge2(x),...x.range())).then(()=>face3(x,mid)))));let box=stand(s,tub2(Math.round(wide2/u)+8),mid,"pxm-front");await put(s,[box]);let hot=0,
brim=y-TUB*u;s.every(260,()=>steam(s,mid+rnd2(-.45,.45)*wide2,brim)),s.every(70,()=>{hot&&s.bit(mid+rnd2(-.47,.47)*wide2,brim+u,{color:one(["#ffb35c","#ff7a33","#ffffff"]),size:rnd2(
2,4)*u,ms:420,to:[[rnd2(-3,3)*u,-rnd2(6,16)*u,0]]})});let enter=async x=>{let to=seats.get(x);await x.jump(s.ground,to,{high:44*u}),splash(s,x.x,brim,12,26),face3(x,mid),x.loop(x.pick(
has3(x,"bathing")?"bathing":"quiet"))},warm=in_.filter(q=>q.pack.hot);for(let q of in_.filter(x=>!x.pack.hot))await tell(q,enter),await s.wait(350);await s.wait(warm.length?1200:3e3);
for(let q of warm){await tell(q,enter),await s.wait(900),hot=1,box.el.animate([0,1,-1,1,0].map(n=>({marginLeft:n*u+"px"})),{duration:160,iterations:16});for(let x of in_)x!==q&&!has3(
x,"unmoved")&&(x===p?p.loop(p.pick("scared")):tell(x,z=>z.loop(z.pick("scared"))));await s.wait(1300);let jump=x=>async z=>{splash(s,z.x,brim,10,34);let d=z.x<mid?-1:1,to=z.room(clamp(
mid+d*(wide2/2+rnd2(.9,1.6)*z.half),...z.range()));await z.jump(s.ground,to,{high:90*u}),await z.act("scared",{rate:1.3}),face3(z,mid),z.loop(z.idle())};await s.all(in_.filter(x=>x!==
q&&!has3(x,"unmoved")).map(x=>tell(x,jump(x)))),await tell(q,x=>x.act("done")),hot=0}await s.wait(warm.length?700:1500),await put(s,[box],!1);for(let x of in_)s.world.count(x,"bath");
await s.all(in_.map(x=>tell(x,z=>z.act("tap"),6e3)))}},ride:{lead:p=>!!p.pack.pranks?.ride,with:p=>!tough(p),mood:3,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let[
a,b]=p.range(),far=p.x-a>b-p.x?a:b,near3=far===a?b:a;await s.walk(Math.abs(far-p.x)<200*s.u?near3:p.x,"run"),await s._(g.do(x=>come(x,s,clamp(p.x-Math.sign(far-p.x)*(p.half+x.half),
...x.range())))),p.dir=Math.sign(far-p.x)||1,p.loop(p.idle());let up=!1,off2=!1,sudden=Math.random()<.5,ride=g.do(async x=>{await hop(x,p.x,p.y-back(p),34*s.u),x.dir=p.dir,x.loop(x.
pick("party")),up=!0,await x.every(()=>(x.x=p.x,x.y=p.y-back(p)+Math.abs(Math.sin(now()/150))*1.5*s.u,off2)),await x.fall(p.dir*(sudden?-420:-190),sudden?-420:-200),face3(x,p.x),await x.
act(sudden?"failed":"meet",{rate:1.2}),await x.walk(x.room())},3e4);if(await until2(p,()=>up||!g.here,2500),!g.here)return;await s.wait(500);let m={...p.pack.moves.walk,rate:1.8};await s.
_(p.stride(p.x+(far-p.x)*.55,m)),sudden?(off2=!0,await s._(p.stride(far,p.pack.moves.run||m)),await s._(p.act("thinking"))):(await s._(p.stride(far,m)),off2=!0),await s._(ride),face3(
p,q.x),await s._(p.act("tap")),s.world.count(p,"rides"),s.world.count(q,"rides")}},hat:{lead:p=>!!p.pack.pranks?.hat,with:p=>!!hatsOf(p).length,mood:-2,play:async(s,q)=>{let p=s.pet,
u=s.u,[g]=s.invite(!0,q);if(!g)return;let on=q.wears;(!single(q)||!headOf(q))&&(on=one(hatsOf(q)));let bare=without(q,on),hat=hatPic(q,on,bare);if(!hat)return;let[a,b]=p.range(),side=q.
x-a>b-q.x?1:-1,gone=!1,fled=!1,there=!1,again=!1,owner=g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),x.dir=-side,on!==x.wears&&x.costume(on),await x.act("done"),x.loop(x.
idle()),await until2(x,()=>gone,15e3),x.costume(bare),await x.act("scared",{rate:1.4}),x.loop(x.pick("thinking")),await until2(x,()=>fled,5e3),face3(x,p.x);let m={...runs(x),rate:(runs(
x).rate||1)*1.1};x.loop(m.id,{rate:m.rate}),await x.each(n=>{let d=p.x-x.x,gap=(x.half+p.half)*.95;if(x.dir=Math.sign(d)||1,Math.abs(d)<=gap+1)return there;x.x=clamp(x.x+x.dir*Math.
min(Math.abs(d)-gap,m.speed*x.cell*Math.min(n,4)),...x.range())}),x.loop(x.idle()),await until2(x,()=>again,9e3),x.costume(on===x.wears?void 0:on),await x.act("tap")},4e4),spot2=clamp(
q.x+side*(q.half+p.half)*.95,a,b);await s.walk(clamp(spot2+side*60*u,a,b)),await s.wait(700),await s._(p.stride(spot2,p.pack.moves.sneak||p.pack.moves.walk)),face3(p,q.x);let grab=p.
pick(has3(p,"snatch")?"snatch":"take"),got=s.play(grab,{item:null});if(await s.wait(p.pack.total(grab)/p.pack.fps(grab)*1e3*(p.pack.grabs??.45)),!g.here)return;q.costume(bare),gone=
!0;let it=held(s,hat,p,.6);it.flip=facing(q)<0,await s._(got);let end=side>0?a:b;await s.jump(s.ground,clamp(q.x-side*(q.half+p.half)*1.3,a,b),{high:q.high+12*u}),fled=!0,await s._(
p.stride(end,p.pack.moves.run||p.pack.moves.walk)),there=!0,p.dir=side;let seat=crown2(p);if(it.dx=z=>facing(z)*seat.x*z.cell,it.dy=z=>seat.y*z.cell+it.h,p.loop(p.pick("quiet")),s.
burst(p.x,p.y-p.high,["#ffd45e","#ffffff"],10,30*u,2*u),await until2(p,()=>Math.abs(q.x-p.x)<(q.half+p.half)*1.1||!g.here,9e3),!g.here)return;await s.wait(900),p.loop(p.pick("scare\
d"));let own2=[q.x+facing(q)*hat.dx*q.cell,q.y-hat.dy*q.cell];it.flip=!1,it.el.style.clipPath="",await toss(s,it,[p.x+facing(p)*seat.x*p.cell,p.y-seat.y*p.cell],own2,520,30),again=
!0,it.el.remove(),await s._(p.act(has3(p,"snubbed")?"snubbed":"failed")),await s._(owner),s.world.count(p,"hats")}},tongue:{lead:p=>!!p.pack.pranks?.tongue&&!!p.pack.tongue,mood:-1,
play:async(s,q)=>{let p=s.pet,u=s.u,T=p.pack.tongue,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range(),side=q.x-a>b-q.x?-1:1,food=one(q.pack.foods),picture6=q.pack.thing(food.id),own2=!!q.
pack.hands?.items[food.id]&&!!q.pack.states.take;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let x0=own2?q.x+side*q.apart(food.id):clamp(q.x+side*(q.half+(picture6.w/2+
4)*u),a,b),y0=s.ground.y,free2=p.room(clamp(x0+side*rnd2(120,190)*u,a,b)),from=(free2-x0)*side>80*u?free2:clamp(x0+side*150*u,a,b);g.do(x=>{x.dir=side,x.loop(x.idle())}),await s.walk(
from,"run"),p.dir=-side;let it=s.prop(picture6,x0,y0,"pxm-front");await it.up(380);let enjoys=g.do(async x=>{if(!own2){await x.act("tap",{rate:1.3}),x.loop(x.pick("quiet"));return}
it.el.style.visibility="hidden",await x.act("take",{item:food.id,dir:side}),x.item=food.id,x.loop(x.pack.moves.carry.id,{item:food.id,rate:.5}),s.says(x,"Yum!",1300);let y=x.y;for(let i=0;i<
2;i++)await x.over(300,t=>x.y=y-9*u*hill(t));x.y=y,await x.wait(700)});p.loop(p.pick("quiet")),await s._(enjoys),p.loop(T.open),await s.wait(420);let mouth2=()=>[p.x+p.dir*T.at[0]*
p.cell,p.y-T.at[1]*p.cell],goal=own2?holds(q):[x0,y0-picture6.h/2*u],out=0,full=!1;s.line(T.colour,3*u,()=>{if(out<0)return null;let[mx,my]=mouth2();return[mx,my,lerp(mx,goal[0],out),
lerp(my,goal[1],out)]},p),await s.carry(170,t=>out=t),full=!0,it.el.style.visibility="",q.item=null,own2&&g.do(x=>x.loop(x.pick("scared"))),await s.carry(300,t=>{out=1-t;let[mx,my]=mouth2();
it.at(lerp(mx,goal[0],out),lerp(my,goal[1],out)+picture6.h/2*u)}),out=-1,it.away(0);let wonders=g.do(async x=>{own2||await x.act("scared",{rate:1.4}),s.says(x,"…?",1300);for(let d of[
-side,side,-side])x.dir=d,x.loop(x.pick("thinking")),await x.wait(700);x.dir=side,x.loop(x.idle()),await x.wait(900)},12e3);await s._(p.act("tap",{rate:1.2})),full&&has3(p,"hide")?
await s._(p.act("hide")):await s._(p.act("tickle")),await s._(wonders),await s._(g.do(x=>x.act("failed",{rate:1.2}))),s.world.count(p,"tongue")}},revenge:{lead:p=>!p.world||p!==p.world.
together.culprit(),with:p=>!p.world||p===p.world.together.culprit(),several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,T=s.world.together,bad3=l.find(g=>g.pet===T.culprit());if(!bad3)
return;let q=bad3.pet,rest=l.filter(g=>g!==bad3),[a,b]=p.range(),side=p.x<q.x?-1:1,x0=clamp(q.x,a+70*u,Math.max(a+70*u,b-70*u)),hand2=dir=>Math.sign(holds({pack:p.pack,dir,x:0,y:0,
cell:1})[0]),near3=p.pack.turn==="dir"&&hand2(1)===hand2(-1)?-hand2(1):p.nearer<0?-1:1,sits=row([q,...rest.map(g=>g.pet)],x0,-near3,near3<0?b-x0:x0-a),wet=!1,lies2=!1,done=!1,victim=bad3.
do(async x=>{if(await come(x,s,x0,"walk"),lies2=!0,x.dir=-side,x.loop(x.pick("asleep")),await until2(x,()=>wet,4e4),await x.fall(0,-620),x.pack.loves?.includes("rain")&&!x.pack.pranks?.
chase){await x.act("done"),await x.act("party",{rate:1.1}),face3(x,p.x),await x.act("thanks"),done=!0;return}if(tough(x)){s.sound("fire",{x:x.x});for(let i=0;i<26;i++)s.wait(i*60).
then(()=>steam(s,x.x+rnd2(-1,1)*x.half,x.y-rnd2(.3,1)*x.high));done=!0,x.loop(x.pick("scared")),await x.wait(1600),face3(x,p.x),await x.act("failed");return}for(let i=0,d2=-side;i<
2;i++,d2=-d2){let[c,e]=x.range();await x.stride(d2>0?Math.min(e,x.x+190*u):Math.max(c,x.x-190*u),runs(x))}await x.walk(x.room()),face3(x,p.x),await x.act("snubbed"in x.pack.states?
"snubbed":"failed"),done=!0},6e4);rest.forEach(g=>g.do(async x=>{await come(x,s,clamp(sits.get(x),...x.range()),"run"),face3(x,x0),x.loop(x.idle())})),await s.walk(near3<0?a:b,"run"),
await s.duck(),await s.wait(600);let own2=pail(p),it=own2?null:held(s,PAIL,p,.5),tip2=(a2,full)=>p.loop(p.pack.moves.carry.id,{item:p.item=pail(p,a2,full),rate:.01});p.item=own2||null,
await s._(until2(p,()=>lies2||!bad3.here,8e3)),await s.rise();let at4=clamp(x0+(p.x<x0?-1:1)*(own2?wide(q)+Math.abs(holds(p)[0]-p.x)+10*u:q.half+p.half+8*u),a,b),d=Math.sign(x0-at4)||
1,close=clamp(at4-d*40*u,a,b);if(await(own2?s._(p.stride(close,p.pack.moves.carry)):s.walk(close)),await s._(p.stride(at4,own2?{...p.pack.moves.carry,rate:.5}:p.pack.moves.sneak||{
...p.pack.moves.walk,rate:.6})),p.dir=d,own2?tip2(0,!0):p.loop(p.idle()),await s.wait(900),own2){s.sound("creak",{x:p.x,loud:.5});for(let a2 of[-.3,-.6,-.8])tip2(a2,!0),await s.wait(
110);await s.wait(260),s.sound("whoosh",{x:p.x});for(let a2 of[-.2,.5])tip2(a2,!0),await s.wait(50);tip2(1.2,!0)}else it.dy=z=>z.high*.9+it.h*.4,await s.carry(260,t=>{it.tilt=d*1.9*
ease(t)});let[hx,hy]=own2?holds(p):[p.x+d*p.reach*.9,p.y-p.high],[bx,by]=own2?[hx+d*7*p.cell,hy+6*p.cell]:[hx,hy],over5=own2?Math.min(-10*u,s.ground.y-q.high-14*u-by):0;for(let i=0;i<
60;i++)s.bit(bx+rnd2(-3,3)*u,by,{color:one(["#6cc4ec","#c8ecff","#4a8fe0"]),size:rnd2(2,4)*u,delay:i*5,ms:460,to:[...own2?[[(q.x-bx)*rnd2(.45,.6),over5+rnd2(-4,9)*u,1]]:[],[q.x-bx+
rnd2(-16,16)*u,s.ground.y-by-rnd2(0,24)*u,.8]]});own2&&s.wait(130).then(()=>tip2(1.9,!1)),await s.wait(330),wet=!0,s.sound("splash",{x:q.x,loud:1}),splash(s,q.x,s.ground.y-q.high*.5,
44,60),s.every(140,()=>{!done&&!q.gone&&s.bit(q.x+rnd2(-1,1)*q.half,q.y-rnd2(.2,.9)*q.high,{color:"#8fd4f5",size:2*u,ms:480,to:[[0,26*u,0]]})});for(let g of rest)g.do(x=>x.act("tic\
kle").then(()=>x.loop(x.pick("party"))));await s.wait(500);let left2=null;if(own2){for(let a2 of[1.2,.5,0])tip2(a2,!1),await s.wait(70);let empty2=p.item;p.item=null,await s.play(p.
pick("give"),{item:empty2,dir:d,had:!0,steady:!0}),left2=s.prop(PAIL,p.x+d*p.lays,s.ground.y)}else await s.carry(240,t=>it.tilt=d*1.9*(1-ease(t))),it.dy=null;p.loop(p.pick("party")),
await s.wait(own2?1500:2600),own2?await left2.down(260):it.away(),s.burst(p.x+d*(own2?p.lays:p.reach*.75),own2?s.ground.y-6*u:p.y-p.high*.4,["#ffffff","#cfc8d4"],8,24*u,3*u),await s.
_(victim),T.even(q);for(let x of[p,...rest.map(g=>g.pet)])s.world.count(x,"revenge")}},hide:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,{x0,x1}=s.ground,[a,
b]=p.range(),left2=p.x-a<b-p.x,d=left2?1:-1,need=Math.max(...l.map(g=>g.pet.half*2))+26*u,n=Math.min(l.length,Math.max(1,Math.floor((x1-x0-p.half*4)/need))),hiders=mix2(l).slice(0,
n),step2=(x1-x0-p.half*3)/n,winter=s.world.settings.season&&[11,0,1].includes(new Date().getMonth()),spots2=hiders.map((g,i)=>(left2?x0+p.half*3:x1-p.half*3)+d*step2*(i+.5));await s.
walk(left2?a:b,"run"),p.dir=-d,p.loop(p.pick("quiet"));let kinds=mix2([BUSH,CRATE,winter?SNOWY:BUSH,BUSH,CRATE]),bare=g=>has3(g.pet,"hide"),props=hiders.map((g,i)=>bare(g)?null:stand(
s,kinds[i%kinds.length],spots2[i],"pxm-front"));await put(s,props.filter(Boolean));let found=new Set,hidden=new Set;hiders.forEach((g,i)=>g.do(async x=>{if(await x.wait(i*200),await come(
x,s,spots2[i],"run"),x.dir=-d,bare(g)){for(hidden.add(g),await until2(x,()=>p.dir===d,6e4);!found.has(g);)await Promise.race([x.act("hide",{rate:.6}),until2(x,()=>found.has(g),2e4)]);
return}x.loop(x.pick("quiet")),await x.over(260,t=>x.sink=.42*t),hidden.add(g),await until2(x,()=>found.has(g),6e4),await x.over(160,t=>x.sink=.42*(1-t)),x.sink=0,await x.fall(0,-520),
await x.act("tickle",{rate:1.2}),x.loop(x.idle())},7e4));for(let g of l)hiders.includes(g)||g.do(x=>(face3(x,p.x),x.loop(x.pick("quiet"))));for(let i=1;i<=10||i<=30&&hiders.some(g=>g.
here&&!hidden.has(g));i++)p.say(String(i),null,690),s.world.sounds.effect("tick",{x:p.x,pitch:.8+Math.min(i,10)*.06}),await s.wait(700);p.dir=d,l.length<3&&await s._(p.act("meet",{
rate:1.3}));let best=null;for(let[i,g]of hiders.entries()){if(!g.here)continue;let beside4=clamp(spots2[i]-d*(g.pet.half+p.half*.7),a,b);if(await s.walk(beside4,n>2&&!i?"run":"walk"),
p.dir=d,p.loop(p.pick("thinking")),s.sound("giggle",{by:g.pet,loud:.5}),await s.wait(n>2?700:1100),bare(g)){best?.here||(best=g),await s.jump(s.ground,clamp(spots2[i]+d*(g.pet.half+
p.half),a,b),{high:g.pet.high+14*u});continue}found.add(g),s.sound("tada"),props[i].el.animate([0,2,-2,2,0].map(k=>({marginLeft:k*u+"px"})),{duration:200}),await s._(p.act(has3(p,"\
shout")?"shout":"meet",{rate:1.5})),s.world.count(p,"found")}if(await put(s,props.filter(Boolean),!1),!best?.here)for(let g of hiders)found.add(g);if(best?.here){for(let k of[-d,d,
-d])p.dir=k,p.loop(p.pick("thinking")),await s.wait(700);for(let g of hiders)found.add(g);await s.wait(900),s.burst(best.pet.x,best.pet.y-best.pet.high,NOTES2,20,70*u,2*u),s.sound(
"tada",{x:best.pet.x});for(let g of l)g.do(x=>x.act(g===best?"party":"tickle"));s.world.count(best.pet,"hidden"),await s._(p.act("failed",{rate:1.2}))}else{for(let g of l)g.do(x=>x.
act("party"));await s._(p.act("done"))}}},goal:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{let p=s.pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),{x0,x1,y}=s.ground,mid=(x0+x1)/
2,right=p.x<mid,d=right?1:-1,keeper=one(l).pet,line3=(right?x1:x0)-d*(30*u+keeper.half),team=all2.filter(q=>q!==keeper),most=Math.max(...team.map(q=>q.half)),queue=team.reduce((n,q)=>n+
q.half*1.8,0),free2=x1-x0-60*u-keeper.half*2-most*2.2-26*u,spot2=line3-d*clamp(free2-queue,90*u,240*u),k=Math.min(1,Math.max(.4,(free2-Math.abs(line3-spot2))/queue)),places=new Map,
at4=spot2-d*(most*2.2+26*u);for(let q of team)places.set(q,at4-d*q.half*.9*k),at4-=d*q.half*1.8*k;let net={...GOAL};right?net.px=GOAL.px.map((_,i)=>GOAL.px[i]):net.px=GOAL.px.map((_,i)=>GOAL.
px[Math.floor(i/26)*26+25-i%26]);let goal=stand(s,net,(right?x1:x0)-d*15*u,"pxm-back"),ready=tell(keeper,async x=>{await come(x,s,line3),x.dir=-d,x.loop(x.idle())});await put(s,[goal]),
await s.all(team.map(q=>tell(q,async x=>{await come(x,s,clamp(places.get(x),...x.range())),x.dir=d,x.loop(x.idle())}))),await s._(ready);let kid=s.little({x:s.inside((line3+spot2)/
2)});kid.rise();let ball=s.prop({w:N3,h:N3,px:BALL},spot2,y,"pxm-front");ball.up(),ball.el.style.transformOrigin="50% 50%";let bird=referee(s),cheat=cheater(team.slice(0,3),s);bird&&
await bird.come((right?x1:x0)-d*15*u,y-net.h*u);let goals=0,plugged=!1;for(let q of team.slice(0,3)){if(q!==p&&!l.find(g=>g.pet===q)?.here)continue;if(ball.at(spot2,y),q===cheat&&bird){
let near3=line3-d*(keeper.half+44*u);await tell(q,async x=>{await x.walk(spot2-d*x.half*.8);let a=x.x,to2=near3-d*x.half*.8,need=m2=>Math.abs(to2-a)/u/(m2.speed*x.pack.fps(m2.id)*2.4),
{sneak,walk}=x.pack.moves,m=sneak&&need(sneak)<3?sneak:walk,over5=!1;s.steps.add(()=>{if(x.x===a&&ball.near===void 0)return!0;let b=clamp(x.x+d*x.half*.8,...right?[spot2,near3]:[near3,
spot2]);return ball.near=b,ball.at(b,y,0,(b-spot2)/(6*u)),!over5&&kid.alive&&Math.abs(b-kid.x)<20*u&&(over5=!0,kid.hop(34)),!ball.stop}),await x.stride(to2,{...m,rate:Math.max(m.rate||
1,need(m))}),x.loop(x.pick("quiet"))}),ball.stop=!0;let red=await bird.foul(q,tell);if(s.carry(500,t=>ball.at(lerp(near3,spot2,t),y-20*u*hill(t),0,-8*t)),red){tell(q,async x=>{await x.
walk(clamp(mid-d*9999,...x.range())),x.dir=d,x.loop(sulks(x))}),await s.wait(700);continue}await tell(q,x=>x.walk(clamp(places.get(x),...x.range())))}let plug=!plugged&&keeper.pack.
plugs&&s.world.odds.rare("plug",s.asked),save=plug||Math.random()<.42,high=rnd2(4,26)*u,into=(right?x1:x0)-d*12*u,hands=line3-d*keeper.half*.6;if(await tell(q,async x=>{await x.walk(
clamp(spot2-d*(x.half+26*u),...x.range())),x.dir=d,x.loop(x.idle()),await x.wait(400),await x.stride(spot2-d*x.half*.95,x.pack.moves.run||x.pack.moves.walk)}),plug){plugged=!0;let{
id:id3,x:far,y:up,hits:hits2,out}=keeper.pack.plugs,c=keeper.cell,f=n=>s._(until2(keeper,()=>keeper.player.id!==id3||keeper.player.f>=n,6e3)),mouth2=()=>[keeper.x-d*far*c,y-up*c+(ball.
h||0)/2];tell(keeper,async x=>{x.dir=-d,await x.play(id3),x.loop(x.idle())}),await s._(until2(keeper,()=>keeper.player.id===id3,3e3)),await f(hits2-10),tell(q,x=>x.act("kick",{rate:1.6})),
await s.carry(330,t=>{let[a2,b2]=mouth2();ball.at(lerp(spot2,a2,t),lerp(y,b2,t)-14*u*hill(t))}),s.world.sounds.effect("thump",{x:keeper.x,loud:.6}),s.burst(...mouth2(),["#ffffff","\
#ffd45e"],8,24*u,2*u);let stuck=!0;s.steps.add(()=>stuck&&(ball.at(...mouth2()),!0)),await f(out),stuck=!1,s.world.sounds.effect("boing",{x:keeper.x,loud:.8});let[a,b]=mouth2();await s.
carry(800,t=>ball.at(lerp(a,spot2,t),lerp(b,y,t*t)-40*u*hill(t),0,-d*12*t)),tell(q,x=>x.act("failed",{rate:1.6})),s.world.count(keeper,"saves"),await s.wait(900),tell(q,async x=>{await x.
walk(clamp(places.get(x),...x.range())),x.dir=d,x.loop(x.idle())});continue}tell(q,x=>x.act("kick",{rate:1.6})),tell(keeper,async x=>{await x.wait(120),save||Math.random()<.5?await x.
jump(s.ground,x.x-d*4*u,{high:24*u}):await x.act("scared",{rate:1.6}),x.dir=-d,x.loop(x.idle())});let to=save?hands:into;await s.carry(430,t=>ball.at(lerp(spot2,to,t),y-high*t-16*u*
hill(t))),save?(s.burst(hands,y-high,["#ffffff","#ffd45e"],8,24*u,2*u),s.sound("groan",{x:mid}),tell(q,x=>x.act("failed",{rate:1.6})),await s.carry(700,t=>ball.at(lerp(hands,spot2+
d*40*u,t),y-high*(1-t)-50*u*Math.abs(Math.sin(t*7))*(1-t))),s.world.count(keeper,"saves")):(goals++,s.sound("crowd",{x:mid}),s.bit(mid,y-96*u,{text:"GOAL!",color:"#ffd45e",size:30,
ms:1300,to:[[0,-10,1],[0,-22,0]]}),s.burst(q.x,q.y-q.high,NOTES2,16,60*u,2*u),tell(q,x=>x.act("party",{rate:1.2})),await s.carry(420,t=>ball.at(into,y-high*(1-t)*(1-t))),s.world.count(
q,"goals")),await s.wait(900),tell(q,async x=>{await x.walk(clamp(places.get(x),...x.range())),x.dir=d,x.loop(x.idle())})}ball.down();let won=goals*2>=Math.min(3,team.length);kid.alive&&
kid.hop(),await s.all(all2.map(q=>tell(q,x=>x.act(q===keeper!==won?"party":"failed")))),await s.all([put(s,[goal],!1),bird?.leave()])}},copy:{lead:anybody,several:!0,mood:1,play:async(s,l)=>{
let p=s.pet;await s.gather(l);let mid=(s.ground.x0+s.ground.x1)/2,same2=async(state,o,stay)=>{let rest=l.map((g,i)=>g.do(async x=>{await x.wait(260+i*170),x.dir=p.dir,await x.act(has3(
x,state)?state:"failed",o),!stay&&(x.dir=p.dir,x.loop(x.idle()))}));await s._(p.act(state,o)),stay||p.loop(p.idle()),await s.all(rest)};p.dir=p.x<mid?1:-1,await same2("hello",{rate:1.3}),
p.dir=-p.dir,p.loop(p.idle()),await s.wait(500),await same2("kick",{rate:1.2});for(let g of l)g.do(x=>(x.dir=-x.dir,x.loop(x.idle())));p.dir=-p.dir,p.loop(p.pick("thinking")),await s.
wait(1700),await same2("tickle",{rate:1.2}),await same2(has3(p,"faint")?"faint":"failed",{rate:1.1},!0),has3(p,"revive")&&await s._(p.act("revive",{rate:1.4})),await s._(p.act("don\
e")),await s.all(l.map(g=>g.do(x=>x.act(has3(x,"revive")?"revive":"tap"))))}},band:{lead:p=>has3(p,"music"),several:!0,whole:!0,mood:2,play:async(s,l,{early=s.world.odds.rare("earl\
y",s.asked)}={})=>{let p=s.pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),singer=all2.find(q=>has3(q,"mic"))||all2.find(q=>sings(q.pack.sounds?.plays)),others=mix2(all2).filter(q=>q!==
singer),tuning=Promise.resolve(s.world.sounds.jam?.(all2));s.risks.push(()=>tuning.then(m=>m?.stop())),await s.gather(l),s.star=singer;let{spots:spots2,dirs}=lineUp(all2,singer,s.ground,
u),wait=q=>{q.dir=dirs.get(q),q.loop(q.pick(has3(q,"ready")?"ready":"quiet"))},ready=s.all(all2.map(q=>tell(q,async x=>(await come(x,s,clamp(spots2.get(x),...x.range()),"walk"),wait(
x)))));s.shade(.45);let music=await s._(tuning);await ready,singer&&has3(singer,"mic")?await tell(singer,async x=>(await x.act("mic"),wait(x))):await s.wait(900);let BAR=8*1e3/4,playing=new Map,
t0=now()+50,at4=q=>q.player.id===playing.get(q),bar=async(n,q)=>{await s.wait(Math.max(0,t0+n*BAR-90-now())),music?.join(q),await s.wait(Math.max(0,t0+n*BAR-now()));let id3=q.pick(
has3(q,"music")?"music":"party");return playing.set(q,id3),tell(q,x=>x.loop(id3))};music?.again(),s.every(380,()=>{for(let q of playing.keys())at4(q)&&Math.random()<.7&&note2(s,q)}),
s.every(120,()=>{for(let q of playing.keys())at4(q)?music?.join(q):music?.rest(q)});for(let i=0;i<others.length;i++)await bar(i,others[i]),early&&singer&&has3(singer,"early")&&i===
Math.min(1,others.length-1)&&tell(singer,async x=>(await x.act("early"),wait(x)));let sung2=Math.ceil((others.length+(early?1:0))/4)*4;early&&sung2<8&&(sung2=8),singer&&await bar(sung2,
singer),s.every(520,()=>s.burst(one(all2).x+rnd2(-30,30)*u,s.ground.y-rnd2(60,110)*u,NOTES2,10,40*u,2*u)),await s.wait(t0+(sung2+4)*BAR-now()),playing.clear();for(let q of others)tell(
q,wait);let drop2=singer&&tell(singer,x=>x.act(has3(x,"micdrop")?"micdrop":"done"),7e3);music?.stop(),await s.wait(singer?3e3:400),s.sound("tada"),s.shade(0);for(let q of all2)s.world.
count(q,"band");await s.all(all2.map(q=>q===singer?drop2:tell(q,x=>x.act("done"),7e3)))}},carol:{lead:()=>!0,several:!0,whole:!0,mood:2,play:async(s,l)=>{let all2=everyone(s,l),tell=teller(
s,l),u=s.u,singing=new Map;await s.gather(l);let mid=(Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2;s.shade(.45),s.every(110,()=>{let y=s.ground.y;s.bit(rnd2(0,s.w),
0,{color:one(["#ffffff","#dbe8f4","#f3f6ff"]),size:one([1,2,2,3])*u,ms:rnd2(4200,6800),to:[[rnd2(-20,20)*u,y*.5,.9],[rnd2(-30,30)*u,y,.7]]})});for(let q of all2)tell(q,x=>{Math.abs(
mid-x.x)>4&&face3(x,mid),x.loop(x.pick("quiet"))});await s.wait(1100);let song=carolFor(all2.map(q=>q.pack.id),heights(all2)),music=Promise.resolve(s.world.sounds.sing?.(all2));s.risks.
push(()=>music.then(m=>m?.stop())),await s._(music);let t0=now(),line3=-1;for(s.every(230,()=>{for(let[q,on]of singing)on&&Math.random()<.28&&note2(s,q)});now()-t0<song.length*1e3;){
let t=(now()-t0)/1e3,i=song.words.findLastIndex(w=>w[0]<=t);i>line3&&(line3=i,s.say(song.words[i][1],1e3*((song.words[i+1]?.[0]??song.length)-song.words[i][0])-150));for(let q of all2){
let on=(song.parts[q.pack.id]||[]).some(([at4,d])=>t>=at4&&t<at4+d);singing.get(q)!==on&&(singing.set(q,on),tell(q,x=>x.loop(x.pick(on?has3(x,"sing")?"sing":"music":"quiet"))))}await s.
wait(50)}singing.clear(),await s.wait(500),s.shade(0);for(let q of all2)s.burst(q.x,q.y-q.high,NOTES2,14,50*u,2*u),s.world.count(q,"carol");await s.all(all2.map(q=>tell(q,x=>x.act(
"party",{rate:1.3}),7e3)))}},story:{lead:p=>!!p.pack.pranks?.story&&!!p.pack.anims.campfire,several:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,{x1,y}=s.ground;await s.walk(Math.
min(p.x,x1-p.half-56*u),"run"),await s.gather(l,52*u,-22*u),p.dir=1;let watch2=g=>g.do(x2=>(face3(x2,p.x),x2.loop(x2.pick("quiet"))));l.forEach(watch2),s.shade(.62);let dim=s.glow(
p.x+8*u,y);await s.play("marshmallow",{rate:1.8}),p.loop(p.pick(has3(p,"tale")?"tale":"asleep"));let shape=outline(p.pack,p.pick("party"),8,p.pack.dress(p.wears,p.colour)),left2=(p.
x-p.view.x0)/u,max=Math.max(1.2,Math.min(3,(y-p.view.y0-10)/(shape.h*u))),lean2=clamp(shape.foot*max-left2,0,24),size2=room(shape,max,lean2+SWAY),wall={...size2,px:cast(shape,size2,
{size:1})},dark2=s.prop(wall,p.x,y,"pxm-back"),big=1,open2=0,x=p.x,drawn3=0,st=dark2.el.style;s.tick(t=>{if(dark2.at(x,y),t-drawn3<66)return!0;drawn3=t;let k=(big-1)/Math.max(.1,max-
1);return paint(dark2.el,size2.w,size2.h,cast(shape,size2,{size:big,lean:k*(lean2+SWAY*Math.sin(t/620)),open:open2})),!0}),st.opacity=0,st.transition="opacity .8s",dark2.el.offsetWidth,
st.opacity=.88;for(let[k,g]of[[.35,null],[.7,one(l)],[1,one(l)]]){let from2=big,to=1+(max-1)*k;g?.do(async x2=>{await x2.act("scared",{rate:1.2}),x2.loop(x2.pick("quiet"))}),await s.
carry(1500,t=>big=lerp(from2,to,ease(t))),await s.wait(500)}await s.carry(260,t=>open2=lerp(.4,1,t));for(let g of l)g.do(x2=>x2.loop(x2.pick("scared")));await s.wait(1100),s.says({
x:p.x+lean2/2*u,y:y-33*max*u},"BOO!",1300);let brave=l.find(g=>has3(g.pet,"unmoved"))||l.reduce((m,g)=>size2(g.pet)>size2(m.pet)?g:m),rest=l.filter(g=>g!==brave);brave.do(x2=>(face3(
x2,p.x),x2.loop(x2.pick(has3(x2,"unmoved")?"unmoved":"scared"))));let pile=rest.map((g,i)=>g.do(async x2=>{await x2.fall(0,-rnd2(420,560));let q=brave.pet,top=q.y-back(q);!i&&!tough(
x2)?(await hop(x2,q.x,top,40*u,480),x2.loop(x2.pick("scared")),await x2.wait(2600),await x2.fall(-(q.dir||1)*130,-220),await x2.walk(x2.room())):(await x2.jump(s.ground,clamp(q.x+(i%
2?1:-1)*(q.half+x2.half)*.62,...x2.range()),{high:50*u}),face3(x2,p.x),x2.loop(x2.pick("scared")),await x2.wait(2e3),await x2.walk(x2.room()))},14e3));await s.wait(1600);let from=big,
there=s.inside(p.x-(p.half+14*u));s.shade(.25),dim(),await s.carry(700,t=>{let k=ease(t);big=lerp(from,.4,k),x=lerp(p.x,there,k),open2=Math.max(0,1-3*t)});let kid=s.little({x:there});
kid.rise().then(()=>kid.alive&&kid.set("happy")),dark2.away(400),await s._(p.act("tickle")),s.shade(0),await s.all(pile);for(let x2 of everyone(s,l))s.world.count(x2,"story");await s.
all(l.map(g=>g.do(x2=>x2.act("tickle",{rate:1.3}))))}},photo:{lead:anybody,several:!0,whole:!0,mood:2,play:async(s,l)=>{let p=s.pet,u=s.u,tell=teller(s,l),all2=everyone(s,l),[a,b]=p.
range(),d=p.x-a<b-p.x?-1:1;await s.gather(l,0,d*30*u);let own2=p.x,x=clamp(d<0?Math.min(...all2.map(q=>q.x-q.half))-34*u:Math.max(...all2.map(q=>q.x+q.half))+34*u,s.ground.x0+10*u,
s.ground.x1-10*u),cam={...CAMERA};d<0&&(cam.px=CAMERA.px.map((_,i)=>CAMERA.px[Math.floor(i/15)*15+14-i%15]));let box=stand(s,cam,x,"pxm-front");await put(s,[box]),await s.walk(clamp(
x-d*(p.half+8*u),a,b),"run"),p.dir=d,await s._(p.act("take",{rate:1.3,item:p.pack.hands&&lend2(p.pack,"nothing")}));for(let g of l)g.do(z=>(z.dir=d,z.loop(z.pick("party"))));s.every(
500,()=>s.bit(x,box.y-23*u,{color:"#ff5f6d",size:3*u,ms:240,to:[[0,0,1]]})),await s.walk(own2,"run"),p.dir=d,p.loop(p.pick("party"));let away2=l.length>1&&Math.random()<.6?one(l):null;
away2?.do(z=>(z.dir=-d,z.loop(z.pick("moment")))),await s.wait(1500);let flash=s.box(0,0,s.w,s.h,"background:#fff;opacity:0;z-index:6;transition:opacity .08s");flash.el.offsetWidth,
flash.el.style.opacity=.9;let shot=picture4(s,all2);shot.el.style.opacity=0,await s.wait(110),flash.away(500),await s.wait(500);for(let q of all2)tell(q,z=>z.loop(z.idle()));let W2=shot.
w*shot.k,H3=shot.h*shot.k,cx=clamp((Math.min(...all2.map(q=>q.x))+Math.max(...all2.map(q=>q.x)))/2,W2/2+8,s.w-W2/2-8),cy=Math.max(H3/2+W2*.026+16,s.ground.y-Math.max(...all2.map(q=>q.
high))-H3/2-26*u),at4=(px,py,z,turn)=>{shot.el.style.transform=`translate(${crisp(px-W2/2)}px,${crisp(py-H3/2)}px) rotate(${turn}deg) scale(${z})`};at4(x,box.y-18*u,.08,-14),shot.el.
style.opacity=1,await s.carry(760,t=>at4(lerp(x,cx,ease(t)),lerp(box.y-18*u,cy,ease(t)),.08+.92*ease(t),-14+11*t)),s.burst(cx,cy,NOTES2,18,W2*.5,2*u),await s.wait(3400);let laugh=s.
all(all2.map(q=>tell(q,z=>z.act(z===away2?.pet?"failed":"tickle"),7e3)));await s.wait(1500),await s.carry(520,t=>{at4(cx,cy-20*u*ease(t),1-.2*t,-3),shot.el.style.opacity=1-t}),await laugh,
await put(s,[box],!1);for(let q of all2)s.world.count(q,"photo")}},yawn:{lead:p=>!!p.pack.anims.yawn,several:!0,mood:1,play:async(s,l)=>{let p=s.pet,line3=[...l].sort((a,b)=>Math.abs(
a.pet.x-p.x)-Math.abs(b.pet.x-p.x)),yawn=x=>x.play(x.pack.anims.yawn?"yawn":x.pick("moment"),{rate:1.1}),dawn=!1;line3.forEach((g,i)=>g.do(async x=>{x.loop(x.idle()),await x.wait(1500+
i*1300),await yawn(x),x.loop(x.pick("asleep")),await until2(x,()=>dawn,4e4),await x.wait(i*250),await x.act("waking",{rate:1.2})},1)),await s._(yawn(p)),p.loop(p.idle()),await s.wait(
1500+line3.length*1300+900);let kids=[...s.world.littles].filter(k=>k.pet===p||l.some(g=>g.pet===k.pet)).slice(0,4);for(let i=0;i<4;i++)kids[i]&&s.sound("yawn",{by:kids[i].pet,x:kids[i].
x,loud:.35,pitch:1.9+i*.12}),await s.wait(325);for(let g of[line3[0],line3.at(-1)])face3(p,g.pet.x),p.loop(p.pick("thinking")),await s.wait(1e3);await s._(yawn(p)),p.loop(p.pick("a\
sleep")),await s.wait(6e3),dawn=!0,await s._(p.act("waking",{rate:1.2})),await s.wait(line3.length*250+600)}},share:{lead:anybody,mood:4,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(
!0,q);if(!g)return;let sour=s.world.together.mood(p,q)<-2,d=q.x>p.x?1:-1,foods=p.pack.foods.filter(f=>!WHOLE.includes(f.id)),food=one(foods.length?foods:p.pack.foods),thing=p.pack.
thing(food.id);g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),sour?(x.dir=d,await x.act(has3(x,"snubbed")?"snubbed":"failed"),x.dir=d):face3(x,p.x),x.loop(x.idle())}),await s.
walk(p.nearer<0?p.range()[0]:p.range()[1],"run"),await s.duck(),await s.wait(500);let it=held(s,thing,p,.42);await s.rise();let side=p.x<q.x?-1:1,w=Math.ceil(thing.w/2),off2=(w/2+3)*
u,mid=clamp(q.x+side*(q.apart("gift")+off2),s.ground.x0,s.ground.x1);await s.walk(clamp(mid+side*(p.apart("gift")+off2),...p.range())),face3(p,q.x),p.loop(p.idle()),await toss(s,it,
[p.x+p.dir*p.reach*.75,p.y-p.high*.3],[mid,s.ground.y],360,12),await s._(g.do(async x=>{face3(x,p.x),await x.act(sour?"thinking":"tap",{rate:1.3}),x.loop(x.idle())})),it.el.remove();
let halves=[0,1].map(k=>{let picture6=pic(w,thing.h,(x,y)=>thing.px[y*thing.w+x+k*(thing.w-w)]);return{pet:k===(side>0?1:0)?p:q,picture:picture6,x:mid+(k?off2:-off2),prop:s.prop(picture6,
mid+(k?1:-1)*(w/2)*u,s.ground.y,"pxm-front")}});await s.carry(300,t=>halves.forEach((h,k)=>h.prop.at(mid+(k?1:-1)*(w/2+3*t)*u,s.ground.y-8*u*hill(t))));let crumbs=(x,y)=>{for(let i=0;i<
6;i++)s.bit(x,y,{color:one(thing.px.filter(Boolean)),size:2*u,delay:i*40,ms:420,to:[[rnd2(-6,6)*u,14*u,0]]})},bite=async(x,h)=>{if(await x.wait(250),x.pack.hands&&x.pack.states.take){
let{px}=h.picture,some4=n=>pic(w,thing.h,(i,j)=>j<thing.h*n/3+(n&&i%4<2?1:0)?null:px[j*w+(x.mirrored?w-1-i:i)]),left2=[0,1,2].map(n=>lend2(x.pack,`half ${n}`,some4(n))),none=lend2(
x.pack,"nothing"),hold2=item=>x.loop(x.pack.moves.carry.id,{item,rate:.01,had:!0,steady:!0}),to=h.x-x.dir*x.apart("gift");Math.abs(to-x.x)>2&&await x.stride(clamp(to,...x.range()),
x.pack.moves.walk);let{el:el2}=h.prop;if(x.wait(60).then(()=>el2.style.visibility="hidden"),await x.act("take",{item:left2[0],rate:1.2}),hold2(left2[0]),await x.wait(420),x.pack.hands.
up){let[ax,ay]=bottomOf(x,left2[0]),[bx,by]=mouth(x),low=thing.h/2*u;el2.style.visibility="",hold2(none),await x.over(420,t=>h.prop.at(lerp(ax,bx,t),lerp(ay,by+low,t)-16*u*hill(t),
0,0,1-.5*t*t)),h.prop.away(0),s.sound("crack",{x:x.x,loud:.4}),crumbs(bx,by),await x.wait(500)}else for(let item of[left2[1],left2[2],none])s.sound("crack",{x:x.x,loud:.4}),crumbs(
...holds(x)),hold2(item),await x.wait(420);await x.act("tap",{rate:1.1});return}let[hx,hy]=[mid+(h.prop===halves[1].prop?1:-1)*(w/2+3)*u,s.ground.y];await x.over(200,t=>h.prop.at(lerp(
hx,x.x+x.dir*x.half*.8,ease(t)),lerp(hy,x.y-x.high*.35,ease(t)))),h.prop.away(0),crumbs(x.x+x.dir*x.half*.8,x.y-x.high*.4),await x.act("tap",{rate:1.1})};await s.all(halves.map(h=>h.
pet===p?s._(bite(p,h)):g.do(x=>bite(x,h))));for(let x of[p,q])s.world.count(x,"shared")}},sit:{lead:anybody,mood:1,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let side=p.
x<q.x?-1:1;q.key!==p.key&&await s.jump(q.ground),g.do(x=>(face3(x,p.x),x.loop(x.idle()))),await s.walk(clamp(q.x+side*(q.half+p.half)*.86,...p.range())),face3(p,q.x),await s._(p.act(
"meet")),await s._(g.do(x=>x.act("tap")));let d=p.x<(s.ground.x0+s.ground.x1)/2?1:-1;g.do(x=>(x.dir=d,x.loop(x.pick("quiet")))),p.dir=d,p.loop(p.pick("quiet")),s.every(1500,()=>s.bit(
(p.x+q.x)/2+rnd2(-8,8)*s.u,p.y-Math.max(p.high,q.high)-2*s.u,{text:"♥",color:"#ff7f9f",size:10+4*s.u,ms:1500,to:[[rnd2(-6,6)*s.u,-14*s.u,1],[rnd2(-10,10)*s.u,-30*s.u,0]]})),await s.
wait(rnd2(7e3,11e3))}},huff:{lead:anybody,mood:0,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;let side=p.x<q.x?-1:1,music;s.world.together.tie(p.id,q.id)==="rivals"&&
(s.mute([p,q]),music=s.music("showdown",{loop:!0})),q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x))),g.do(x=>x.loop(x.idle())),await s.walk(clamp(q.x+side*(q.half+p.half)*1.25,
...p.range())),face3(p,q.x),p.loop(p.pick("scared")),g.do(x=>(face3(x,p.x),x.loop(x.pick("scared")))),await s.wait(900),p.dir=side,p.loop(p.idle()),g.do(x=>(x.dir=-side,x.loop(x.idle()))),
await s.wait(1100);let sulk3=x=>x.act(has3(x,"snubbed")?"snubbed":"waiting",{rate:1.2});await s.all([s._(sulk3(p)),g.do(sulk3)]),music?.stop(),g.do(x=>x.walk(x.x-side*rnd2(50,110)*
s.u)),await s.walk(p.x+side*rnd2(60,130)*s.u)}}};function picture4(s,all2){let u=s.u,edge2=4,x0=Math.min(...all2.map(p=>p.x-p.half))-10*u,x1=Math.max(...all2.map(p=>p.x+p.half))+10*
u,y1=s.ground.y,w=Math.round((x1-x0)/u),tall=Math.round(Math.max(...all2.map(p=>p.high))/u)+16,W2=w+edge2*2,H3=tall+8+edge2+12,c=document.createElement("canvas"),k=Math.max(1,Math.
min(u*.8,s.w*.6/W2,y1*.55/H3));c.className="pxm-extra pxm-front",c.width=W2,c.height=H3;let g=c.getContext("2d");g.imageSmoothingEnabled=!1;let fill=(col,...r)=>{g.fillStyle=col,g.
fillRect(...r)};fill("#fffdf4",0,0,W2,H3),["#5b6fb8","#8a86cf","#c99bc4","#f2b8a0"].forEach((col,i)=>fill(col,edge2,edge2+Math.floor(tall*i/4),w,Math.ceil(tall/4))),fill("#4f7a55",
edge2,edge2+tall,w,8),g.save(),g.beginPath(),g.rect(edge2,edge2,w,tall+8),g.clip();for(let p of all2){let flip=p.mirrored,P=p.pack,fx=edge2+Math.round((p.x-x0)/u),fy=edge2+tall+3;g.
save(),g.translate(fx,fy),g.scale(flip?-1:1,1),g.drawImage(p.canvas,-P.feet.x,-P.feet.y,P.W,P.H),g.restore()}return g.restore(),s.world.layer.append(c),s.parts.add(c),Object.assign(
c.style,{width:W2*k+"px",filter:"drop-shadow(0 4px 10px #0008)",zIndex:6}),{el:c,w:W2,h:H3,k}}var rnd3=(a,b)=>a+Math.random()*(b-a),has4=(p,state)=>!!p.pack.states[state],heavy2=p=>p.pack.heavy||0;var runs2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,sneaks=p=>p.pack.moves.sneak||p.pack.moves.walk,beside2=(p,q,k=.95)=>(p.half+q.half)*k,face4=(p,x)=>{p.dir=x<p.x?
-1:1},grumble=p=>p.act(has4(p,"snubbed")?"snubbed":"failed",{rate:1.2}),innocent=async(s,p,away2,ms)=>{p.dir=away2,p.loop(p.pick("quiet"));for(let t=0;t<ms;t+=380)s.bit(p.x+p.dir*p.
half*.8,p.y-p.high,{text:one(["♪","♫"]),color:one(["#ffd45e","#6cc4ec","#ff7f8f"]),size:12+4*s.u,ms:1e3,to:[[p.dir*6*s.u,-12*s.u,1],[p.dir*14*s.u,-28*s.u,0]]}),await s.wait(Math.
min(380,ms-t))},roomy=(q,[a,b])=>q.x-a>b-q.x?-1:1,PESKY={block:{lead:p=>has4(p,"block")&&!!p.pack.pranks?.block,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.
range();if(!g)return;let d=q.x<p.x?1:-1,room2=Math.min((b-a)/2,130*u),x0=clamp(p.x,a+room2,b-room2),start=x0-d*room2,gap=q.half+30*u;aside(s,Math.min(start-d*q.half,x0+d*room2),Math.
max(start-d*q.half,x0+d*room2));let ready=g.do(x=>come(x,s,start));if(await s.walk(x0,"run"),p.dir=-d,p.loop(p.pick("quiet")),await s._(ready),await s._(g.do(x=>x.walk(x0-d*(gap+22*
u)))),p.loop(p.pick("block")),await s._(g.do(x=>x.walk(x0-d*gap))),!g.here)return;if(g.do(x=>(x.dir=d,x.loop(x.pick("waiting")))),await s.wait(900),s.say("No.",1400),await s.wait(1200),
heavy2(q)>heavy2(p)){let far=x0+d*Math.max(0,room2-p.half),m={...q.pack.moves.walk,rate:.7};p.loop(has4(p,"unmoved")?p.pick("unmoved"):p.idle());let going=!0,goes=g.do(x=>x.stride(
far-d*beside2(p,q,1.12),m).then(()=>going=!1),12e3);await s._(until2(p,()=>(p.x=clamp(d>0?Math.max(p.x,q.x+beside2(p,q,1.12)):Math.min(p.x,q.x-beside2(p,q,1.12)),a,b),Math.random()<
.25&&s.bit(p.x+d*p.half*.6,p.y,{color:"#cfc8d4",size:3*u,to:[[d*8*u,-6*u,0]],ms:400}),!going||!g.here),12e3)),await s._(goes),g.do(x=>x.act("done",{rate:1.3})),await s._(p.act("fai\
led"));return}let tall=p.pack.anims.tall?"tall":p.pick("block"),crouch=g.do(async x=>{await x.walk(x0-d*(gap+26*u)),x.dir=d,x.loop(x.idle()),await x.wait(450)});if(await s._(crouch),
!g.here)return;let grown=s.play(tall),hits2=g.do(async x=>{await x.wait(260);let xa=x.x,ya=x.y;x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(430,t=>{x.x=lerp(xa,x0-d*beside2(
p,q,.8),t),x.y=ya-46*u*Math.sin(t*Math.PI/2)}),s.burst(x.x+d*x.half/2,x.y-x.high/2,["#ffd45e","#ffffff"],10,34*u,2*u),x.on=s.ground.key,await x.fall(-d*150,-120,s.ground.key),await x.
act("failed",{rate:1.2})},14e3);await s._(grown),p.dir=-d,p.loop(p.pick("block")),await s._(hits2),g.here&&g.do(x=>x.walk(start-d*40*u)),await s.wait(700),await s.walk(x0+d*rnd3(50,
110)*u)}},unplug:{lead:p=>has4(p,"snip")&&!!p.pack.pranks?.unplug,with:p=>!!p.pack.charges,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,C=q.pack.charges,[g]=s.invite(!0,q),[a,b]=p.range();
if(!g)return;let d=roomy(q,[a,b]),bank=C.at*q.cell,spot2=bank+30*u,lurk=spot2+40*u,x0=clamp(q.x,d>0?a:Math.min(b,a+lurk),d>0?Math.max(a,b-lurk):b);aside(s,Math.min(x0-d*q.half,x0+d*
lurk),Math.max(x0-d*q.half,x0+d*lurk));let rate=.8,at4=f=>f/q.pack.fps(C.play)/rate*1e3,snip=p.pick("snip"),to=clamp(x0+d*lurk,a,b),t0=0,off2=!1,full=!1,charging=g.do(async x=>{if(x.
key!==p.key&&await x.jump(p.ground,x0),await x.walk(x0),x.dir=d,x.loop(x.idle()),await until2(x,()=>Math.abs(p.x-to)<70*u&&!p.air,6e3),t0=now(),x.play(C.play,{rate}),await until2(x,
()=>off2||now()-t0>at4(C.to),2e4),!off2){full=!0;return}await x.play(C.cut,{skip:!0,rate:1.6}),face4(x,p.x)},4e4);if(Math.abs(p.x-to)>5&&((p.x-q.x)*d<0?await s.jump(s.ground,to,{high:q.
high+20*u}):await s.walk(to,"run")),await s._(until2(p,()=>t0||!g.here,9e3)),!g.here)return;let near3=1600;await innocent(s,p,d,Math.max(400,at4(C.from)-(now()-t0)-near3)),p.dir=-d,
p.loop(sneaks(p).id,{rate:2});let[from,close]=[p.x,clamp(x0+d*spot2,a,b)];await s.carry(near3,t=>p.x=lerp(from,close,t)),p.loop(p.idle()),await s._(until2(p,()=>now()-t0>at4(C.from+
4),3e3));let done=s.play(snip);if(await s.wait(17/p.pack.fps(snip)*1e3),!g.here)return;if(full){await s._(done),await s._(grumble(p));return}off2=!0;let picture6=q.pack.thing(C.item),
it=s.prop(picture6,x0+d*bank,s.ground.y,"pxm-front"),place2=(x,y,tilt=0)=>{it.el.style.transformOrigin="50% 100%",it.el.style.transform=`translate(${crisp(x-picture6.w*u/2)}px,${crisp(
y-picture6.h*u)}px) rotate(${tilt}rad) scaleX(${q.pack.faces*d})`},by=null,held2=0,here=[x0+d*bank,s.ground.y],rest=[...here];place2(...here),s.tick(()=>{if(by){carried(it.el,by),held2=
Math.min(1,held2+.05);let k=ease(held2);here=[lerp(rest[0],by.x+by.dir*(by.half+5*u),k),lerp(rest[1],by.y-by.pack.body.h*by.cell*.2,k)]}return place2(...here),!0}),s.burst(x0+d*(bank-
10*u),s.ground.y-5*u,["#ffe168","#ffffff"],12,30*u,2*u),await s._(done);let got=s.play(snip,{rate:1.3});if(await s.wait(24/p.pack.fps(snip)/1.3*1e3),by=p,await s._(got),await s._(p.
stride(clamp(x0+d*(lurk+30*u),a,b),{...p.pack.moves.walk,rate:1.5})),p.dir=-d,p.loop(p.idle()),await s._(charging),!g.here)return it.away();await s._(g.do(async x=>{await x.walk(p.
x-d*(beside2(p,x)+34*u),"run"),face4(x,p.x),await x.act(has4(x,"shout")?"shout":"kick",{rate:1.2}),x.loop(x.pick("waiting"))})),s.say("It was blinking.",1700),await s.wait(1400);let end=[
q.x+d*q.apart(C.item),s.ground.y];s.play(snip,{rate:1.6}),await s.wait(14/p.pack.fps(snip)/1.6*1e3),by=null;let start=[...here];await s.carry(480,t=>{here=[lerp(start[0],end[0],t),
lerp(start[1],end[1],t)-34*u*hill(t)]}),await s._(g.do(async x=>{face4(x,end[0]);let id3=x.pick("take"),up=x.play(id3,{item:C.item});await x.wait(60),it.away(0),await up})),g.do(x=>grumble(
x)),await s._(p.act("done"))}},soak:{lead:p=>has4(p,"pour")&&!!p.pack.pranks?.soak,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),likes=!!q.pack.loves?.includes("ra\
in"),stays=likes||has4(q,"wet");if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let[a,b]=q.range();stays&&aside(s,q.x-q.half,q.x+q.half);let wet=!1,soaked=!1,over5=!1,
under2=g.do(async x=>{if(x.loop(x.idle()),await until2(x,()=>wet||over5,8e3),await x.wait(500),likes){x.loop(x.pick("party")),await until2(x,()=>over5,12e3);return}if(stays){x.loop(
x.pick("unmoved"in x.pack.states?"unmoved":"quiet")),await x.wait(1500),await x.act("wet"),soaked=!0;return}await x.act("scared",{rate:1.4});let d=roomy(x,[a,b]);for(let i=0;i<2;i++,
d=-d)await x.stride(clamp(x.x+d*rnd3(130,190)*u,a,b),runs2(x)),x.loop(x.pick("quiet")),await x.wait(700);soaked=!0,await x.act("failed",{rate:1.1})},3e4),top=()=>Math.max(p.high+4*
u,q.y-q.high-20*u),[xa,ya]=[p.x,p.y];face4(p,q.x),p.air=!0,p.on="",p.loop(p.pack.moves.fly?.id||p.pick("leap")),await s.carry(1100,t=>{let k=ease(t);p.x=lerp(xa,q.x,k),p.y=lerp(ya,
top(),Math.min(1,k*1.25))}),p.loop(p.pick("pour")),s.every(45,()=>{if(!wet||over5)return;let x=p.x+rnd3(-.7,.7)*p.half,on=Math.abs(x-q.x)<q.half*.9,y1=on&&!q.air?q.y-q.high*rnd3(.75,
.95):s.ground.y;s.bit(x,p.y-2*u,{color:one(["#5bb8ff","#8fd4ff","#3f8fe0"]),size:2*u,ms:330,to:[[0,y1-p.y,1]],easing:"ease-in"}),Math.random()<.4&&s.bit(x,y1,{color:"#c8ecff",size:1.6*
u,delay:330,ms:220,to:[[rnd3(-6,6)*u,-5*u,0]]})}),wet=!0;let t0=now(),most=likes?3600:15e3;await s._(p.each(n=>(p.x+=(q.x-p.x)*(1-.86**Math.min(n,4)),p.y+=(top()-p.y)*.12,!g.here||
now()-t0>most||soaked&&now()-t0>2600))),likes||await s.wait(500),over5=!0;let side=roomy(q,[a,b]),[xb,yb,xc]=[p.x,p.y,clamp(q.x+side*beside2(p,q,1.4),a,b)];p.dir=side,p.loop(p.pack.
moves.fly?.id||p.pick("leap")),await s.carry(800,t=>{p.x=lerp(xb,xc,Math.min(1,ease(t)*1.3)),p.y=lerp(yb,s.ground.y,ease(t)**2)}),p.land(s.ground,xc),p.loop(p.idle()),face4(p,q.x),
likes?(g.do(x=>(face4(x,p.x),x.act("done"))),await s.wait(600),await s._(grumble(p))):(g.do(x=>(face4(x,p.x),grumble(x))),await s._(p.act("done"))),await s._(under2)}},shock:{lead:p=>!!p.
pack.pranks?.shock&&has4(p,"kick"),mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));
let near3=p.x<q.x?-1:1,reach2=q.half*.6+40*u,side=q.x+near3*reach2<a||q.x+near3*reach2>b?-near3:near3,spot2=clamp(q.x+side*reach2,a,b);aside(s,Math.min(q.x-side*q.half,spot2+side*60*
u),Math.max(q.x-side*q.half,spot2+side*60*u)),g.do(x=>(x.dir=-side,x.loop(x.idle()))),side!==near3?await s.jump(s.ground,clamp(spot2+side*60*u,a,b),{high:q.high+20*u}):await s.walk(
clamp(spot2+side*60*u,a,b)),p.dir=side,s.every(170,()=>{on&&s.bit(p.x+rnd3(-1,1)*p.half,p.y-rnd3(.2,1)*p.high,{color:one(["#ffe168","#ffffff"]),size:2*u,ms:260,to:[[rnd3(-7,7)*u,rnd3(
-7,7)*u,0]]})});let on=!0;await s.play(p.pack.anims.fluff?"fluff":p.pick("tickle"),{rate:2.2}),await s._(p.stride(spot2,{...sneaks(p),rate:1.8})),face4(p,q.x);let met=g.do(async x=>{
face4(x,p.x),await x.act("hello",{rate:1.4})});await s._(met);let zap=async()=>{let id3=p.pick("kick"),hit=s.play(id3);return await s.wait(13/p.pack.fps(id3)*1e3),hit},first=zap();
if(await s.wait(13/p.pack.fps(p.pick("kick"))*1e3),on=!1,!g.here)return;if(q.pack.insulated){g.do(x=>x.loop(has4(x,"unmoved")?x.pick("unmoved"):x.pick("quiet"))),await s._(first),await s.
wait(700),await s._(zap()),await s.wait(900),p.loop(p.pick("thinking")),await s.wait(1100),s.burst(p.x,p.y-p.high*.4,["#ffe168","#ffffff"],18,44*u,2*u),await s._(p.fall(0,-520)),await s.
_(p.act("failed",{rate:1.1}));return}s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],18,48*u,2*u);let hurt=g.do(async x=>{await x.fall(-side*60,-640),await x.act("scared",{rate:1.3}),
face4(x,p.x),await grumble(x)},14e3);await s._(first),await s._(p.act("done",{rate:1.1})),p.loop(p.idle()),await s._(hurt)}},behind:{lead:p=>heavy2(p)<.5,mood:-1,play:async(s,q)=>{
let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let gap=q.half+Math.max(p.half,p.reach)+10*u,mid=clamp(q.x,
a+gap,Math.max(a+gap,b-gap)),side=p.x<mid?-1:1;aside(s,mid-gap-p.half,mid+gap+p.half),await s._(g.do(async x=>{await x.walk(mid),x.dir=-side,x.loop(x.idle())})),await s.walk(clamp(
mid+side*(gap+30*u),a,b)),await s._(p.stride(clamp(mid+side*gap,a,b),{...sneaks(p),rate:1.6}));for(let i=0;i<3&&g.here;i++){face4(p,q.x),p.loop(p.idle()),await s.wait(450);let from=p.
x,tap=s.carry(420,t=>p.x=from-side*14*u*hill(t));await s.wait(200);let x=q.x+side*q.half*.7;if(s.burst(x,q.y-q.pack.body.h*q.cell*.5,["#ffffff"],5,14*u,2*u),i===2){g.do(z=>(z.dir=side,
z.loop(z.pick(has4(z,"unmoved")?"unmoved":"quiet")))),await s._(tap);break}await s._(tap);let back2=side;g.do(async z=>{z.loop(z.idle()),await z.wait(330),z.dir=back2,s.says(z,"?",
1e3),z.loop(z.pick("thinking"))}),await s.jump(s.ground,clamp(mid-side*gap,a,b),{high:q.high+14*u}),side=-side,await innocent(s,p,side,900)}g.here&&(p.dir=-side,s.says(p,"!",1e3),await s.
_(p.act("scared",{rate:1.3})),g.do(async x=>{await x.act(has4(x,"shout")?"shout":"kick",{rate:1.3}),await x.act("done",{rate:1.3})}),await s.wait(500),await s._(p.stride(clamp(p.x+
side*120*u,a,b),runs2(p))),await s._(p.act("done",{rate:1.2})))}},shove:{lead:()=>!0,mood:-2,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),[a,b]=p.range();if(!g)return;q.key!==
p.key&&await s._(g.do(x=>x.jump(p.ground,x.x)));let d=roomy(q,[a,b]),far=Math.min(132*u,Math.abs((d>0?b:a)-q.x)-p.half),gap=beside2(p,q,1.04),solid=heavy2(q)>heavy2(p)+.2,x0=clamp(
q.x,a+(d>0?gap:0),b-(d>0?0:gap));aside(s,Math.min(x0-d*(gap+p.half),x0+d*(far+gap)),Math.max(x0-d*(gap+p.half),x0+d*(far+gap))),await s._(g.do(async x=>{await x.walk(x0),x.dir=d,x.
loop(x.idle())}));let at4=()=>q.x-d*gap;(q.x-p.x)*d<0?await s.jump(s.ground,at4(),{high:q.high+16*u}):await s.walk(at4());let push=async(ms,way)=>{let from=q.x;p.dir=d,p.loop(p.pack.
moves.walk.id,{rate:1.2}),await s.carry(ms,t=>{g.here&&(q.x=clamp(from+d*way*ease(t),a,b),p.x=clamp(at4(),a,b),Math.random()<.3&&s.bit(way?q.x+d*q.half*.7:p.x-d*p.half*.6,p.y,{color:"\
#cfc8d4",size:3*u,ms:380,to:[[-d*8*u,-7*u,0]]}))})};if(solid){g.do(x=>x.loop(x.pick(has4(x,"unmoved")?"unmoved":"quiet"))),await push(1700,0),g.do(x=>(x.dir=-d,x.loop(x.pick("quiet")))),
p.loop(p.pick("quiet")),await s.wait(900),await push(1300,0),await s._(p.act("failed")),g.do(x=>x.act("done",{rate:1.3})),await s.wait(1200);return}for(let i=0;i<2&&g.here;i++)await push(
700,far/3),g.do(async x=>{await x.wait(250),x.dir=-d,i&&s.says(x,"?",1e3),x.loop(x.pick("quiet")),await x.wait(1e3),x.dir=d,x.loop(x.idle())}),await s._(p.stride(clamp(p.x-d*30*u,a,
b),{...p.pack.moves.walk,rate:1.6})),await innocent(s,p,-d,900),await s._(p.stride(clamp(at4(),a,b),{...sneaks(p),rate:2}));if(!g.here)return;let over5=g.do(async x=>{await x.jump(
s.ground,clamp(p.x-d*beside2(p,x,1.3),a,b),{high:p.high+18*u}),face4(x,p.x),x.loop(x.idle())});await s.wait(180);let x1=p.x;s.carry(700,t=>p.x=clamp(x1+d*54*u*ease(t),a,b)),p.dir=d,
await s._(p.act("slip")),await s._(over5),g.do(x=>x.act("done",{rate:1.1})),await s._(grumble(p))}}};var rnd4=(a,b)=>a+Math.random()*(b-a),has5=(p,state)=>!!p.pack.states[state],runs3=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,secs2=(p,id3)=>p.pack.total(id3)/p.pack.
fps(id3),near=(p,q,k=1)=>(p.half+q.half)*k,face5=(p,x)=>{p.dir=x<p.x?-1:1},sulk=p=>p.act(has5(p,"snubbed")?"snubbed":"failed",{rate:1.2}),roomy2=(p,x=p.x)=>{let[a,b]=p.range();return x-
a>b-x?-1:1},stage=(p,q,gap,to=0)=>{let[a,b]=p.range(),side=to||roomy2(p),free2=Math.max(0,b-a-gap)/2,[lo,hi]=side>0?[a,Math.max(a,b-gap)]:[Math.min(b,a+gap),b],edge2=Math.min(free2,
60*p.world.unit);return[side,clamp(p.x,lo+Math.min(edge2,(hi-lo)/2),hi-Math.min(edge2,(hi-lo)/2))]},says=(s,x,y,text4,color="#ffd23f",size2=15,ms=900)=>s.bit(x,y,{text:text4,color,
size:size2,ms,to:[[0,-8,1],[0,-10,1],[0,-14,0]]}),over2=p=>[p.x,p.y-p.high-14*p.world.unit],poof=(s,x,y,size2=1,colours=["#ffffff","#e4d3ff","#b496f5"])=>{s.world.sounds.effect("po\
p",{x});for(let i=0;i<22;i++)s.bit(x+rnd4(-9,9)*s.u*size2,y+rnd4(-9,9)*s.u*size2,{color:one(colours),size:rnd4(4,9)*s.u,ms:rnd4(420,800),to:[[rnd4(-20,20)*s.u*size2,rnd4(-22,8)*s.u*
size2,0]]})},piece2=(s,pic2,by,k=by.cell)=>{let p=s.prop(pic2,-999,-999,"",{cell:k}),it={x:-999,y:-999,turn:0,flip:!1,over:!1,size:1,by,pic:pic2,k,el:p.el,away:ms=>(it.gone=!0,p.away(
ms))};return s.tick(()=>it.gone?!1:(it.follow?.(),it.by&&carried(p.el,it.by),p.el.style.transformOrigin="50% 100%",p.el.style.transform=`translate(${crisp(it.x-pic2.w*k/2)}px,${crisp(
it.y-pic2.h*k)}px) rotate(${it.turn}rad) scale(${it.flip?-it.size:it.size},${it.size})${it.over?" translateY(-100%) scaleY(-1)":""}`,!0)),it},bounds2=(P,l)=>{let[x0,y0,x1,y1]=[P.W,
P.H,0,0];for(let px of l)px.forEach((c,i)=>{if(!c)return;let x=i%P.W,y=Math.floor(i/P.W);[x0,y0,x1,y1]=[Math.min(x0,x),Math.min(y0,y),Math.max(x1,x),Math.max(y1,y)]});return[x0,y0,
x1-x0+1,y1-y0+1]},release=(s,p)=>{let P=p.pack,{id:id3,without:bare}=P.rider,dress=P.dress(p.wears,p.colour),base={...dress,shadow:!1},idle=P.states.idle[0],a=P.draw(idle,0,base),b=P.
draw(idle,0,{...base,[bare]:1}),[hx,hy,hw,hh]=bounds2(P,[a.map((c,i)=>c!==b[i]&&(c||b[i]))]),[x0,y0,w,h]=bounds2(P,[0,2,4].flatMap(f=>[P.draw(id3,f,{...base,fly:1}),P.draw(id3,f,{...base,
open:1,eye:"mad"})])),cut3=o=>P.draw(id3,Math.floor(now()/60),{...base,...o}).filter((_,i)=>{let x=i%P.W,y=Math.floor(i/P.W);return x>=x0&&x<x0+w&&y>=y0&&y<y0+h}),home=()=>[p.x+facing(
p)*(hx+hw/2-P.feet.x)*p.cell,p.y-(P.feet.y-hy-hh)*p.cell],it=piece2(s,{w,h,px:cut3({})},p),way=P.faces||1;Object.assign(it,{dir:p.dir,fly:0,eye:"open",open:0}),[it.x,it.y]=home();let wear=on=>{
p.player.dress=on?{...P.dress(p.wears,p.colour),[bare]:1}:P.dress(p.wears,p.colour),p.player.redraw=!0};wear(!0),s.risks.push(()=>wear(!1));let last="";return s.tick(()=>{if(it.gone)
return!1;it.flip=it.dir!==way;let key=[it.fly&&Math.floor(now()/60),it.eye,it.open].join();return key!==last&&(last=key,paint(it.el,w,h,cut3({fly:it.fly,eye:it.eye,open:it.open}))),
!0}),it.to=async(to,ms=500,high=14)=>{ms>250&&s.sound("flap",{x:it.x,loud:.5});let at4=typeof to=="function"?to:()=>to,[xa,ya]=[it.x,it.y];it.fly=1,Math.abs(at4()[0]-xa)>4&&(it.dir=
at4()[0]<xa?-1:1),await s.carry(ms,t=>{let[x,y]=at4(),k=ease(t);it.x=lerp(xa,x,k),it.y=lerp(ya,y,k)-high*s.u*hill(t)})},it.tweet=(text4="TWEET!")=>{it.open=1,s.sound(text4==="♪"?
"song":"alarm",{x:it.x,by:p}),text4==="Mine!"?s.says({get x(){return it.x},get y(){return it.y-h*p.cell}},text4,1100):says(s,it.x,it.y-h*p.cell-6*s.u,text4),s.wait(420).then(()=>it.
open=0)},it.back=async()=>{it.eye="open",await it.to(home,700,22),wear(!1),it.away(0)},it},peck=async(s,bird,at4,d)=>{let[x,y]=at4();bird.dir=d,bird.eye="mad",await bird.to([x-d*16*
s.u,y-8*s.u],200,0),bird.dir=d,await bird.to(at4,110,0),s.world.sounds.effect("knock",{x}),s.burst(x+d*5*s.u,y-6*s.u,["#ffd23f","#ffffff"],7,16*s.u,2*s.u)},hatted=q=>{let on=q.wears;
(!single(q)||!headOf(q))&&(on=one(hatsOf(q)));let bare=without(q,on);return{on,bare,hat:hatPic(q,on,bare),wear:x=>q.costume(x===q.wears?void 0:x)}},headAt=(q,hat)=>[q.x+facing(q)*hat.
dx*q.cell,q.y-hat.dy*q.cell],CARROT=sketch({o:"#5a2410",a:"#ff9a3d",b:"#e8702a",c:"#ffc27a"},".....oooo","..oooaaab","ooaacabab","oaaaababb",".oobaaabb","...oooooo"),SPARKS=["#ffe1\
68","#ff9a3d","#ffffff","#c39bff"],SPELLS={tiny:async(s,x)=>{s.sound("slide",{x:x.x});for(let k of[.7,1.1,.5,.8,.36])x.size=k,await x.wait(90);return x.act("scared",{rate:1.4}).then(
()=>x.size<1&&x.loop(x.pick("scared"))),async()=>{s.sound("whistle",{x:x.x});for(let k of[.6,.45,.85,.7,1.15,1])x.size=k,await x.wait(80)}},float:async(s,x)=>{let y0=x.y;x.air=!0,x.
on="",x.loop(x.pick("scared")),s.sound("ufo",{x:x.x});let up=0,on=!0;x.over(900,t=>up=ease(t));let t0=now();return x.every(()=>(on&&(x.y=y0-up*(46+5*Math.sin((now()-t0)/330))*s.u),
!on)),await x.wait(900),async()=>{on=!1,await x.fall(0,0)}},carrot:async(s,x)=>{let it=piece2(s,CARROT,x,s.u*1.15);return it.follow=()=>{let[a,b]=mouth(x);it.flip=x.dir>0,it.x=a+x.
dir*5*s.u,it.y=b},it.size=0,s.sound("boing",{x:x.x}),await x.over(260,t=>it.size=1.5*hill(t*.7)),it.size=1.2,x.act("scared",{rate:1.4}).then(()=>x.loop(x.pick("thinking"))),async()=>it.
away(0)}},MISCHIEF={peck:{lead:p=>!!p.pack.pranks?.peck&&!!p.pack.rider,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q);if(!g)return;let[a,b]=p.range(),side=q.x<p.x?
-1:1,room2=near(p,q,1.3),x0=clamp(p.x,a+(side<0?room2:0),Math.max(a,b-(side>0?room2:0)));aside(s,x0-p.half-(side<0?q.half*2:0),x0+p.half+(side>0?q.half*2:0));let comes=g.do(async x=>{
await come(x,s,clamp(x0+side*room2,...x.range()),"walk"),face5(x,x0),await x.act("hello",{rate:1.3}),x.loop(x.pick("quiet"))});await s.walk(x0),face5(p,q.x),p.loop("idle"in p.pack.
anims?"idle":p.idle()),await s._(comes);let bird=release(s,p),head=()=>[q.x-Math.sign(q.x-bird.x||1)*q.half*.5,q.y-q.high*.8];bird.eye="mad",await bird.to([bird.x,bird.y-16*u],350,
0),await bird.to([q.x-side*(q.half+12*u),q.y-q.high*.95],420,6),bird.dir=side,bird.tweet(),await s.wait(900),bird.tweet(),await s.wait(700),s.eyes=()=>q.x,s.react("notice"),await peck(
s,bird,head,side),g.do(x=>x.loop(x.pick("scared"))),await peck(s,bird,head,side);let run2=!0,flees=g.do(async x=>{let d=side;for(let i=0;i<3;i++){let[c,e]=x.range(),to=d>0?e:c;i&&await x.
jump(x.ground,clamp(x.x+d*70*u,c,e),{high:34*u}),(p.x-x.x)*d>0&&(await x.stride(p.x-d*near(p,x,1.25),runs3(x)),await x.jump(x.ground,clamp(p.x+d*near(p,x,1.25),c,e),{high:p.high+16*
u})),await x.stride(to,runs3(x)),d=-d}face5(x,p.x),x.loop(x.pick("scared"))},22e3);flees.then(()=>run2=!1),bird.fly=1;let next=now()+300,goes=()=>[q.x-q.dir*(q.half*.6+7*u),q.y-q.high*
.95];s.tick(()=>{if(!run2)return!1;let[x,y]=goes(),k=.16;return bird.dir=q.x<bird.x?-1:1,bird.x+=(x-bird.x)*k,bird.y+=(y+Math.sin(now()/70)*4*u-bird.y)*k,now()>next&&Math.abs(x-bird.
x)<26*u&&(next=now()+620,s.world.sounds.effect("knock",{x:bird.x}),s.burst(bird.x+bird.dir*8*u,bird.y-4*u,["#ffd23f","#ffffff"],6,16*u,2*u),Math.random()<.3&&bird.tweet()),!0}),s.passes=
!0,await s._(flees),s.passes=!1,s.react("laugh");let top=crownOf(q);await bird.to(top,420,12),bird.follow=()=>[bird.x,bird.y]=top(),bird.fly=0,bird.eye="happy";for(let i=0;i<3;i++)
bird.tweet("♪"),await s.wait(520);s.says(p,"?",1300);for(let d of[-1,1])p.dir=d,p.loop(p.pick("quiet")),await s.wait(480);face5(p,q.x),s.says(p,"!",1e3),await s.wait(650),await s.
walk(q.x-Math.sign(q.x-p.x)*near(p,q,1.02),"run"),face5(p,q.x),g.do(x=>(face5(x,p.x),x.loop(x.pick("quiet")))),p.act("tap",{rate:1.2}),await s.wait(900),s.says(p,"Sorry!",1400),await s.
wait(900),bird.follow=null,await bird.back(),p.loop(p.idle()),await s._(g.do(x=>x.act("tap",{rate:1.3})))}},nest:{lead:p=>!!p.pack.pranks?.nest&&!!p.pack.rider,with:p=>!!hatsOf(p).
length,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),{on,bare,hat,wear}=hatted(q);if(!g||!hat)return;let gap=near(p,q)+Math.max(hat.w,20)*q.cell+40*u,[side,x0]=stage(
p,q,gap),at4=x0+side*(p.half+14*u+hat.w*q.cell/2);aside(s,Math.min(x0-side*p.half,x0+side*(gap+q.half)),Math.max(x0-side*p.half,x0+side*(gap+q.half)));let taken=!1,comes=g.do(async x=>{
await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),on!==x.wears&&x.costume(on),face5(x,x0),await x.act("done",{rate:1.3}),x.loop(x.idle())});await s.walk(x0),face5(p,at4),p.loop(
"idle"in p.pack.anims?"idle":p.idle()),await s._(comes),await s.wait(300);let bird=release(s,p),over1=()=>{let[x,y]=headAt(q,hat);return[x,y-hat.h*q.cell]};await bird.to(over1,900,
22),bird.eye="happy",await s.wait(350);let it=piece2(s,hat,q);it.flip=facing(q)<0,[it.x,it.y]=headAt(q,hat),q.costume(bare),taken=!0;let under2=()=>{it.x=bird.x,it.y=bird.y+hat.h*q.
cell};it.follow=under2,s.eyes=()=>it.x,s.react("notice"),await bird.to([bird.x+3*u,bird.y-22*u],520,0),g.do(x=>x.act("scared",{rate:1.3}));let ground=s.ground.y;await bird.to([at4,
ground-hat.h*q.cell-20*u],900,6),it.follow=null,it.by=p,s.sound("whoosh",{x:at4,loud:.5}),await s.carry(240,t=>{it.turn=Math.PI*t,it.y=lerp(ground-20*u,ground,t)-(t<1?hat.h*q.cell*
hill(t):0)}),it.turn=0,it.over=!0,it.y=ground,s.world.sounds.effect("thump",{x:at4,loud:.4}),it.el.before(bird.el);let inside2=[at4,ground-Math.max(3,hat.h-9)*q.cell],peeps=[at4,inside2[1]-
7*u];await bird.to([at4,ground-(hat.h+5)*q.cell],300,8),await bird.to(inside2,260,0),bird.fly=0;for(let i=0;i<3;i++)bird.tweet("♪"),await s.wait(480);let edge2=at4+side*(hat.w/2*
q.cell+q.half+4*u);for(let i=0;i<2;i++){let tries=g.do(async x=>{await x.walk(clamp(edge2,...x.range())),face5(x,at4),x.loop(x.pick("quiet"))});await s._(tries),await s.wait(300),bird.
eye="mad",bird.dir=side,await bird.to(peeps,120,0),bird.fly=0,bird.tweet("Mine!");let back2=g.do(async x=>{let x1=x.x;x.loop(x.pick("scared")),await x.over(260,t=>x.x=clamp(x1+side*
34*u*ease(t),...x.range()))});await s._(back2),await s.wait(500),await bird.to(inside2,160,0),bird.fly=0,bird.eye=i?"shut":"happy",await s.wait(400)}s.react("laugh"),await s._(g.do(
x=>sulk(x))),await s.walk(at4-side*(hat.w/2*q.cell+p.half*1.05)),face5(p,at4),await s._(p.act("tap",{rate:1.3})),bird.eye="open",bird.fly=1,await bird.back();let down2=p.x;await s.
_(g.do(x=>x.walk(clamp(edge2,...x.range())))),face5(q,down2);let[xa,ya]=[it.x,it.y];it.by=q,it.over=!1,it.turn=0,await s.carry(420,t=>{let[x,y]=headAt(q,hat);it.x=lerp(xa,x,t),it.y=
lerp(ya,y,t)-16*u*hill(t),it.turn=Math.PI*(1-t)}),it.away(0),s.sound("pop",{x:q.x}),taken&&wear(on);for(let i=0;i<4;i++)s.bit(q.x+rnd4(-4,4)*u,q.y-q.high,{color:one(["#ffd23f","#ff\
f0b0"]),size:2.5*u,delay:i*160,ms:1500,to:[[9*u,14*u,1],[-7*u,28*u,1],[5*u,44*u,0]]});await s._(g.do(x=>x.act("tap",{rate:1.3}))),p.loop(p.idle())}},spell:{lead:p=>!!p.pack.pranks?.
spell&&!!p.pack.spell,mood:1,play:async(s,q,kind=one(Object.keys(SPELLS)))=>{let p=s.pet,u=s.u,S=p.pack.spell,[g]=s.invite(!0,q),food=one(q.pack.foods),plate=q.pack.thing(food.id);
if(!g)return;let gap=near(p,q)+62*u,[side,x0]=stage(p,q,gap,S.side);aside(s,Math.min(x0-side*p.half,x0+side*(gap+q.half)),Math.max(x0-side*p.half,x0+side*(gap+q.half)));let comes=g.
do(async x=>{await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),face5(x,x0),x.loop(x.pick("quiet"))});await s.walk(x0),face5(p,x0+side),p.loop(p.pick("quiet")),await s._(comes);
let wish=piece2(s,plate,q,u),[wx,wy]=[q.x,q.y-q.high-12*u],bubble=s.box(wx-17*u,wy-28*u,34*u,32*u,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822"),dots2=[[6,5],[3,
9]].map(([n,k])=>s.box(wx-10*u,wy+k*u-3*u,n*u,n*u,"background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822"));bubble.el.after(wish.el),wish.by=null,wish.x=wx,wish.y=wy-12*u+
plate.h/2*u,s.sound("pop",{x:q.x,loud:.5}),await s.wait(1700),await s._(p.act("hello",{rate:1.4}));for(let x of[bubble,wish,...dots2])x.away(200);let cast2=async()=>{let turn2=s.play(
S.play);await s.wait(S.f/p.pack.fps(S.play)*1e3-180),s.sound("magic"),await s.wait(180);let[xa,ya]=[p.x+p.dir*S.at[0]*p.cell,p.y-S.at[1]*p.cell],to=[q.x,q.y-q.high*.55];for(let i=0;i<
26;i++){let w=rnd4(-7,7)*u;s.bit(xa,ya,{color:one(SPARKS),size:rnd4(2,4.5)*u,delay:i*14,ms:520,to:[[(to[0]-xa)*.35,(to[1]-ya)*.3-16*u+w,1],[(to[0]-xa)*.7,(to[1]-ya)*.7-12*u-w,1],[to[0]-
xa,to[1]-ya,1]]})}return await s.wait(560),{done:turn2}},undo=null,again=!1,turn=await cast2();poof(s,q.x,q.y-q.high*.5,1.3);let odd=g.do(async x=>{x.loop(x.pick("scared")),undo=await SPELLS[kind](
s,x),await until2(x,()=>again,16e3),poof(s,x.x,x.y-q.high*.5,1.3),await undo(),x.loop(x.pick("quiet"))},24e3);await s._(turn.done),p.loop(p.pick("scared")),s.eyes=()=>q.x,s.react("\
ouch"),s.sound("sting"),s.says(p,"Oops!",1300),await s.wait(2600),p.loop(p.pick("thinking")),await s.wait(1300),turn=await cast2(),again=!0,await s._(odd);let fx=q.x+q.dir*q.apart(
food.id,food.eat),it=piece2(s,plate,q,u);it.x=fx,poof(s,fx,s.ground.y-78*u,.8),await s.carry(430,t=>it.y=s.ground.y-70*u*(1-t*t)),s.world.sounds.effect("thump",{x:fx,loud:.4}),await s.
carry(200,t=>it.y=s.ground.y-7*u*hill(t)),await s._(turn.done);let eats=g.do(async x=>{await x.wait(350),s.wait(60).then(()=>it.away(0));let got=await x.grab(food.id,food.eat);await x.
play(food.eat,{item:food.id,skip:got||food.skip,rate:1.2}),await x.act("thanks")},16e3);p.loop(p.pick("quiet")),await s.wait(900),await s._(p.act("done")),s.react("laugh"),p.loop(p.
pick("quiet")),await s._(eats)}},setfree:{lead:p=>!!p.pack.pranks?.setfree&&!!p.pack.foods.some(f=>f.id==="fish"),with:p=>!!p.pack.fishes,mood:1,play:async(s,q)=>{let p=s.pet,u=s.u,
F=q.pack.fishes,[g]=s.invite(!0,q),[a,b]=q.range();if(!g)return;let turns=q.pack.turn!=="dir",dir=turns&&q.x>(a+b)/2?-1:1,side=Math.sign(F.at)*(turns?dir:1),reach2=Math.abs(F.at)*u,
room2=reach2+p.half*2+60*u,x0=clamp(side>0?Math.min(q.x,b-room2):Math.max(q.x,a+room2),a,b);aside(s,Math.min(x0-side*q.half,x0+side*room2),Math.max(x0-side*q.half,x0+side*room2));let caught=!1,
gone=!1,fishing=g.do(async x=>{await come(x,s,x0,"walk"),x.dir=dir;for(let id3 of F.first)await x.play(id3,{on:!!x.pack.chains?.[id3]});caught=!0,x.loop(x.pick("catch")),await until2(
x,()=>gone,14e3),await x.act("robbed"),face5(x,p.x),x.loop(x.pick("quiet"))},4e4);if(await s._(p.walk(clamp(x0+side*(reach2+58*u),...p.range()))),p.dir=-side,p.loop(p.pick("quiet")),
await s._(until2(p,()=>caught||!g.here,26e3)),!caught)return;await s.wait(500),p.loop(p.pick("scared")),s.says(p,"Oh no!",1200),await s.wait(1200);let pic2=q.pack.thing(F.item),pond=[
x0+side*reach2,s.ground.y];await s.walk(x0+side*(reach2+p.half*1.15)),p.dir=-side,p.pack.hands&&(p.pack.hands.items.nothing??=()=>{});let got=s.play(p.pick("take"),{item:"nothing"});
await s.wait(secs2(p,p.pick("take"))*340);let fish=piece2(s,pic2,p,u);fish.follow=()=>{let[x,y]=mouth(p);fish.x=x+p.dir*3*u,fish.y=y+pic2.h/2*u+Math.sin(now()/60)*u},gone=!0,await s.
_(got),p.loop(p.pick("quiet")),await s.wait(700),fish.follow=null;let[xa,ya]=[fish.x,fish.y];await s.carry(620,t=>{fish.x=lerp(xa,pond[0],t),fish.y=lerp(ya,pond[1]+2*u,t)-34*u*hill(
t),fish.turn=-side*t*2.6}),fish.el.style.visibility="hidden";let wet=F.item==="fish"?void 0:["#ff9a3d","#ffe168","#f0503c"];s.sound(wet?"fire":"splash",{x:pond[0]}),wet?s.burst(...pond,
wet,16,30*u,2*u):splash(s,...pond,16,30),await s.wait(420),s.sound("twinkle",{x:pond[0]}),fish.el.style.visibility="",s.bit(pond[0],pond[1]-34*u,{text:"♥",color:"#ff6f91",size:20,
ms:1300,to:[[0,-12*u,1],[0,-20*u,0]]}),await s.carry(760,t=>{fish.x=pond[0]+side*6*u*(t-.5),fish.y=pond[1]+2*u-30*u*hill(t),fish.turn=-side*lerp(-1.4,1.4,t)}),fish.away(0),s.sound(
wet?"crackle":"drip",{x:pond[0]}),wet?s.burst(...pond,wet,10,22*u,2*u):splash(s,...pond,10,22),s.react("gotcha",{most:1}),await s._(p.act("tickle",{rate:1.3})),await s._(fishing),await s.
walk(x0+side*(q.half+p.lays+14*u)),face5(p,q.x),await s._(p.play("give",{item:"shell"}));let shell=piece2(s,p.pack.thing("shell"),p,u);shell.x=p.x+p.dir*p.laid("shell"),shell.y=s.ground.
y,p.loop(p.pick("quiet"));let own2=borrow(q.pack,p.pack,"shell");await s._(g.do(async x=>{face5(x,shell.x),await x.walk(shell.x-x.dir*x.apart("gift")),face5(x,shell.x),own2&&(shell.
away(0),await x.play(x.pick("take"),{item:own2}),x.item=own2,x.loop(x.pack.moves.carry.id,{item:own2,rate:.01}),await x.wait(500),says(s,...over2(x),"♥","#ff6f91",22,1200),await x.
wait(900),x.item=null),await x.act("thanks")},16e3)),await s._(p.act("done"))}},morning:{lead:p=>!!p.pack.pranks?.morning&&has5(p,"shout"),several:!0,mood:-1,play:async(s,l)=>{let p=s.
pet;await s.gather(l),s.shade(.42),l.forEach((g,i)=>g.do(async x=>{face5(x,p.x),await x.wait(200+i*260),x.loop(x.pick("asleep"))})),await s.wait(500),p.loop(p.pick("asleep")),s.sound(
"cricket",{loud:.4}),await s.wait(2600),s.shade(0),s.sound("bell",{loud:.5}),await s.wait(700),await s._(p.act("waking",{rate:1.2})),face5(p,l[0].pet.x),await s._(p.act("done",{rate:1.2})),
p.loop(p.pick("quiet")),s.says(p,"Good morning…",1300),await s.wait(1300);let id3=p.pick("shout"),call=s.play(id3);await s.wait(secs2(p,id3)*260),s.quake(.8),s.shake(7),await s.all(
l.map(g=>g.do(async x=>{await x.fall(0,-rnd4(560,700)),x.loop(x.pick("scared"))}))),await s._(call),p.loop(p.pick("quiet")),await s.wait(500);for(let g of l)g.do(x=>{face5(x,p.x),x.
loop(x.pick("quiet"))}),await s.wait(180);s.sound("sting"),await s.wait(700),s.says(p,"…is it early?",1500),await s.wait(600),s.sound("cricket"),await s.wait(900),p.loop(p.pick("\
asleep")),await s.wait(900),await s.all(l.map(g=>g.do(x=>sulk(x)))),await s.wait(900),await s._(p.act("waking",{rate:1.4}))}},hatjet:{lead:p=>!!p.pack.pranks?.hatjet,with:p=>!!hatsOf(
p).length,mood:-1,play:async(s,q)=>{let p=s.pet,u=s.u,[g]=s.invite(!0,q),{on,bare,hat,wear}=hatted(q);if(!g||!hat)return;let gap=near(p,q,1.25),[side,x0]=stage(p,q,gap);aside(s,Math.
min(x0-side*p.half,x0+side*(gap+q.half)),Math.max(x0-side*p.half,x0+side*(gap+q.half)));let comes=g.do(async x=>{await come(x,s,clamp(x0+side*gap,...x.range()),"walk"),on!==x.wears&&
x.costume(on),face5(x,x0),await x.act("done",{rate:1.3}),x.loop(x.idle())});await s.walk(x0),face5(p,x0+side),p.loop(p.pick("quiet")),await s._(comes);let water=jet(s,p);s.play("sp\
out"),await s.wait(15/p.pack.fps("spout")*1e3|0);let from=[water.middle(),water.foot()-10*u],to=headAt(q,hat);s.world.sounds.effect("splash",{x:p.x});for(let i=0;i<46;i++)s.bit(...from,
{color:one(["#8fd8ff","#5bb6f2","#d8f3ff"]),size:rnd4(2,4)*u,delay:i*12,ms:420,to:[[(to[0]-from[0])*.35,-20*u+rnd4(-3,3)*u,1],[(to[0]-from[0])*.75,-14*u+rnd4(-3,3)*u,1],[to[0]-from[0]+
rnd4(-4,4)*u,to[1]-from[1]-hat.h/2*q.cell,.9]]});await s.wait(420);let it=piece2(s,hat,q);it.flip=facing(q)<0,[it.x,it.y]=to,q.costume(bare),splash(s,to[0],to[1],16,26),g.do(async x=>{
x.loop(x.pick("scared"))}),s.eyes=()=>it.x,s.react("ouch"),it.by=p,water.blow(),s.carry(900,t=>water.level=.7+.3*ease(t));let t0=now(),lands=()=>[water.middle()+Math.sin((now()-t0)/
300)*u,water.top()+3*u];await s.carry(900,t=>{let[x,y]=lands();it.x=lerp(to[0],x,ease(t)),it.y=lerp(to[1],y,ease(t))-34*u*hill(t),it.turn=-side*Math.PI*2*ease(t)}),it.follow=()=>{let k=(now()-
t0)/1e3;[it.x,it.y]=lands(),it.turn=Math.sin(k*5)*.16},s.every(420,()=>water.level>.5&&note2(s,p)),await s.wait(1300),s.react("laugh"),await s._(g.do(async x=>{for(let i=0;i<2;i++){
let y0=x.y;x.air=!0,x.loop(x.pick("leap")),await x.over(620,t=>x.y=y0-38*u*hill(t)),x.land(s.ground,x.x),await x.wait(260)}await sulk(x),x.loop(x.pick("quiet"))},14e3)),await s.wait(
300),it.follow=null;let seat=crown2(p),head=()=>[p.x+facing(p)*seat.x*p.cell,p.y-seat.y*p.cell],[xa,ya,ta]=[it.x,it.y,it.turn];s.carry(700,t=>water.level=1-ease(t)),s.sound("slide"),
await s.carry(760,t=>{let[x,y]=head();it.x=lerp(xa,x,t),it.y=lerp(ya,y,t*t),it.turn=ta*(1-t)}),p.loop(p.pick("quiet")),it.follow=()=>[it.x,it.y]=head(),await s._(p.act("done",{rate:1.2})),
p.loop(p.pick("quiet")),await s.wait(500),it.follow=null,s.sound("whoosh",{loud:.5});let[xb,yb]=[it.x,it.y];it.by=q,await s.carry(520,t=>{let[x,y]=headAt(q,hat);it.x=lerp(xb,x,t),it.
y=lerp(yb,y,t)-24*u*hill(t),it.turn=side*Math.PI*2*t}),it.away(0),wear(on),s.sound("pop",{x:q.x}),s.burst(...headAt(q,hat),["#8fd8ff","#d8f3ff"],8,14*u,2*u),water.away(),await s._(
g.do(x=>x.act("tap",{rate:1.3}))),await s._(p.act("tickle",{rate:1.2}))}}},crownOf=q=>{let c=crown2(q);return()=>[q.x+facing(q)*c.x*q.cell,q.y-Math.min(q.high,Math.max(c.y*q.cell,q.
high*.72))]};var face6=(p,q)=>{p.dir=q.x<p.x?-1:1},sill=p=>[p.x+p.dir*2*p.cell,p.y-(p.pack.mouth?.[1]??14)*p.cell],roof=p=>(p.pack.body.h-(p.pack.body.over||0))*p.cell,says2=(s,p,text4,ms=2e3)=>{
p.say(text4,null,ms),s.voice(p)},enters=async(s,x,p)=>{let[a,b]=sill(p),x0=x.x,y0=x.y;face6(x,p),x.air=!0,x.on="",x.loop(x.pick("leap")),await x.over(620,t=>{x.x=lerp(x0,a,t),x.y=lerp(
y0,b+x.pack.body.h*.1*p.cell,t)-26*s.u*hill(t),x.size=1-.85*ease(Math.max(0,t*1.6-.6))}),x.gone=!0,s.sound("gulp",{x:a})},leaves=async(s,x,p,d)=>{let[a,b]=sill(p),to=clamp(p.x+d*(p.
half+x.half+18*s.u),...x.range(s.ground));x.gone=!1,x.dir=d,x.x=a,x.y=b,x.size=.15,x.loop(x.pick("leap")),s.sound("pop",{x:a}),await x.over(680,t=>{x.x=lerp(a,to,t),x.y=lerp(b,s.ground.
y,t*t)-24*s.u*hill(t),x.size=.15+.85*ease(Math.min(1,t*1.5))}),x.size=1,x.land(s.ground,to)},NEWS=["It has a cellar.","There is a second kitchen.","I took the wrong stairs.","He ha\
s a piano in there.","I counted nine doors."],HOUSECALLS={housecall:{lead:p=>!!p.pack.pranks?.housecall,play:async(s,q)=>{let p=s.pet,[g]=s.invite(!0,q);if(!g)return;await s.gather(
[g],14),face6(p,q);let inside2=!1,out=!1,side=p.dir,visit=g.do(async x=>{face6(x,p),await x.act("hello"),s.sound("knock",{x:p.x}),await x.wait(700),await enters(s,x,p),inside2=!0,await x.
every(()=>out),await leaves(s,x,p,side),face6(x,p),says2(s,x,one(NEWS)),await x.act("done")},24e3);if(await s.wait(900),says2(s,p,"It is open. Mind the step."),await s._(until2(p,()=>inside2||
!g.here,9e3)),!!inside2){p.loop(p.pick("party")),s.shake(3);for(let i=0;i<6;i++)s.bit(p.x+(i%2?9:-9)*s.u,p.y-roof(p)*.7,{text:"♪",color:["#ffd45e","#ff9ec4","#a6e2ff"][i%3],size:9*
s.u,delay:i*420,ms:1100,to:[[(i%2?12:-12)*s.u,-24*s.u,0]]});s.react("notice"),await s.wait(3e3),out=!0,p.loop(p.idle()),await s._(visit),s.world.together.bond(p,q,1),await s._(p.act(
"tap"))}}}},MOVERS={passenger:{for:["nook:train","nook:lighthouse"],by:q=>(q.pack.heavy||0)<1,nice:!0,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,on=!1,off2=!1,rides=g.do(async x=>{Math.
abs(x.x-p.x)>p.half+x.half+30*s.u&&await x.walk(clamp(p.x+Math.sign(x.x-p.x)*(p.half+x.half+12*s.u),...x.range()),"run"),await hop(x,p.x,p.y-roof(p),34*s.u),s.sound("thump",{x:p.x}),
x.dir=p.dir,x.loop(x.pick("party")),on=!0,s.rides=()=>{off2||(x.x=p.x,x.y=p.y-roof(p),x.dir=p.dir)},await x.every(()=>(s.rides(),off2)),await hop(x,clamp(p.x-p.dir*(p.half+x.half+8*
s.u),...x.range(s.ground)),s.ground.y,18*s.u,520),x.land(s.ground,x.x),await x.act("meet")},34e3);await s._(until2(p,()=>on||!g.here,9e3)),await(typeof id3=="function"?id3(s):s.play(
id3)),off2=!0,await s._(rides),face6(p,q),on&&says2(s,p,"That was two tickets."),await s.wait(2200)}},lodger:{for:["nook:rooms","nook:narnia"],by:q=>(q.pack.heavy||0)<1,nice:!0,play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,side=Math.sign(q.x-p.x)||1,show2=s.play(id3),inside2=!1,out=!1,moves=g.do(async x=>{await x.wait(2200),await x.walk(clamp(p.x+side*(p.half+x.half+14*s.u),...x.range()),
"run"),face6(x,p),await x.act("thinking",{rate:1.5}),await enters(s,x,p),inside2=!0,await x.every(()=>out),await leaves(s,x,p,-side),says2(s,x,"That was not the bathroom.",2400),await x.
act("done")},3e4);await show2,await s._(until2(p,()=>inside2||!g.here,9e3)),inside2&&(await s.play(p.pick("scared")),says2(s,p,"There is somebody in here.",2200),await s.wait(2300),
out=!0,await s._(moves),s.react("laugh"),face6(p,q),await s.play(p.pick("tap")))}}};var GRAVITY2=2600,STAYS=["nest","tap","sleep","thrown","held","leave"],some3=([a,b])=>a+Math.random()*(b-a),Nest=class{constructor(world){this.world=world,this.clear()}clear(){this.
far?.remove(),this.near?.remove();let p=this.sitter;Object.assign(this,{on:!1,owner:null,sitter:null,hop:null,keeps:null,far:null,near:null,alt:0,v:0,yields:!1}),p&&(p.perch=0)}get def(){
return this.owner.pack.nest}get u(){return this.world.unit}get half(){return 22*this.u}get surface(){return this.world.surface(this.key)}room(x,s){let[l,r]=s.pad||[0,0],a=s.x0+l+27*
this.u,b=s.x1-r-27*this.u;return a<b?clamp(x,a,b):(s.x0+s.x1)/2}fits(p){let s=p.ground,l=this.world.pets.filter(q=>!q.gone&&(q.heading||q.on)===s.key);return!s.hang&&l.reduce((n,q)=>n+
q.half*1.7,54*this.u)<=s.x1-s.x0}crowds(p,x,s){return this.on&&p!==this.sitter&&p!==this.owner&&this.key===s.key&&Math.abs(x-this.x)<(this.half+p.half)*.8}lift(p){return Math.min(p.
pack.body.seat??6,this.high)*p.cell}lay(p,high,x){let w=this.world;this.clear();let{nest}=p.pack,near3=el("button","pxm-thing pxm-nest",w.layer);Object.assign(this,{on:!0,owner:p,key:p.
on||p.ground.key,high,near:near3,x:this.room(x,p.ground),place:p.ground.place}),this.ground=p.ground,this.front=el("canvas","pxm-art",near3),this.far=el("canvas","pxm-extra pxm-nes\
t",w.layer),this.far.ariaHidden="true",near3.ariaLabel=w.line(nest.name),near3.onclick=()=>this.call(q=>this.enter(q)),near3.oncontextmenu=e=>{e.preventDefault(),this.call(q=>this.
takeApart(q))},this.old=w.odds.t+NEST.old*60,this.back=w.odds.t+some3(NEST.away)*60,this.guest=w.odds.t+some3(NEST.empty)*60,this.shown=this.at="",this.show(),this.order()}show(){if(this.
shown===this.high)return;this.shown=this.high;let{far,near:near3}=this.def.pic(this.high);paint(this.far,far.w,far.h,far.px),paint(this.front,near3.w,near3.h,near3.px),this.world.stirred=
now()}call(fn2){let p=this.owner,w=this.world;w.touched=now(),!(this.sitter||!w.free(p)||!this.reached(p))&&(p.go(()=>fn2(p),"nest"),p.asked=!0)}reached(p){return p.key===this.key||
this.world.reach(p).some(s=>s.key===this.key)}order(){let h=this.hop,p=this.sitter||h?.p;h&&(h.p.y<=this.y-this.high*this.u&&(h.inside=h.into),!h.into&&Math.abs(h.p.x-this.x)>this.
half+h.p.half&&(h.inside=!1),!h.into&&h.p.y>this.y-this.alt-3*this.u&&(h.inside=!1));let inside2=!!this.sitter||!!h?.inside,z=inside2||h?p.tier??2:1,how=`${p&&(inside2||h)?p.id:""}${inside2}${z}`;
if(how!==this.at)if(this.at=how,this.far.style.zIndex=this.near.style.zIndex=z,this.near.style.pointerEvents=p?"none":"",p)p.root.before(this.far),inside2?p.root.after(this.near):p.
root.before(this.near);else for(let e of[this.near,this.far])this.world.layer.prepend(e)}put(){let u=this.u,d=this.def,hide=!this.surface&&this.lost&&this.world.last-this.lost>250,
left2=54-d.x,x=crisp(this.x-54*u)+left2*u,y=crisp(this.y-d.y*u-this.alt),key=[x,y,u,!!hide].join();if(!(key===this.drawn&&this.near.style.transform)){this.drawn=key,this.world.stirred=
now();for(let e of[this.far,this.near])e.style.transform=`translate(${x}px,${y}px)`,e.style.visibility=hide?"hidden":"",e.style.opacity=hide?"0":"";this.far.style.width=this.front.
style.width=d.w*u+"px"}}slide(key,to){this.on&&key===this.key&&(this.x=to(this.x,27*this.u))}step(dt){if(!this.on)return;let w=this.world,s=this.surface,p=this.sitter;if(this.owner.
dead&&!w.pets.some(q=>q.id===this.owner.id))return this.fade();if(s&&w.settings.places.includes(s.place))this.lost=0,this.ground=s,this.y=s.y,this.x=this.room(this.x,s);else if(this.
lost||=w.last,w.last-this.lost>250&&(s||!this.ground?.el?.getClientRects().length)&&!this.loose())return;this.alt>0&&(this.v+=GRAVITY2*dt,this.alt=Math.max(0,this.alt-this.v*dt),this.
alt||(this.v>160&&w.sounds.effect("rustle",{by:this.owner,x:this.x,loud:.8}),this.v=0)),p&&(p.held||p.air||p.dead||p.gone||p.on!==this.key)&&this.release();let h=this.hop;h&&!(h.p.
air||h.p.held)&&now()-h.t0>60&&(this.hop=null),h?.p.dead&&(this.hop=null),this.sitter&&(this.sitter.x=this.x,this.sitter===this.owner&&this.high<this.def.rim&&this.owner.busy==="ne\
st"&&w.last-(this.grew||0)>160&&(this.grew=w.last,this.high=this.high<3?3:this.high+1,w.sounds.effect("rustle",{by:this.owner,x:this.x,loud:.4}),this.owner.perch=this.lift(this.owner))),
this.show(),this.order(),this.put()}loose(){let w=this.world,was=this.ground,open2=w.surfaces().filter(s=>!s.hang&&s.key!==this.key&&w.settings.places.includes(s.place)),twin=open2.
filter(s=>s.place===was.place),same2=twin.length===1&&!twin[0].high&&twin[0],to=same2||open2.filter(s=>s.y>=was.y-2&&this.x>s.x0&&this.x<s.x1).sort((a,b)=>a.y-b.y)[0];return to?(same2?
this.x=along(this.x,was,to,27*this.u):w.still||(this.alt+=to.y-was.y),this.key=to.key,this.ground=to,this.y=to.y,this.lost=0,!0):this.fade()}fade(){let l=[this.far,this.near];this.
far=this.near=null,this.clear();for(let e of l)e.classList.add("pxm-fade"),setTimeout(()=>e.remove(),300);return!1}release(){let p=this.sitter;p&&(p.perch=0,this.sitter=null,this.hop=
{p,into:!1,inside:!0,t0:now()},this.empty())}empty(){let{t}=this.world.odds;this.back=t+some3(NEST.away)*60,this.guest=t+some3(NEST.empty)*60}yield(at4,x,y){if(!this.on)return;let near3=at4&&
!at4.down&&Math.abs(x-this.x)<this.half+6&&y>this.y-12*this.u&&y<this.y+2,on=!!near3&&!!this.world.control(x,y,!0);on!==this.yields&&(this.yields=on,this.near.classList.toggle("pxm\
-yield",on),this.far.classList.toggle("pxm-yield",on))}parts(p,busy){return this.sitter===p&&this.keeps!==p&&!STAYS.includes(busy)}swap(p,laid){p.player.opts={...p.player.opts,laid},
p.player.redraw=!0,p.player.step(now())}async enter(p){if(!this.on||this.sitter&&this.sitter!==p)return!1;if(this.sitter===p)return!0;let s=this.surface,[a,b]=p.range(s),far=this.half+
p.half*.75,side=p.key===this.key&&p.x<this.x?-1:1,from=[side,-side].map(k=>this.x+k*far).find(x=>x>=a&&x<=b)??clamp(this.x+side*far,a,b);return p.key!==this.key?await p.jump(s,from):
await p.walk(from),!this.on||this.sitter?!1:(this.hop={p,into:!0,inside:!1,t0:now()},await p.jump(this.surface,this.x,{high:16*this.u,seat:this.lift(p)}),this.sitter===p)}sits(p){if(!this.
on||p.on!==this.key||this.sitter&&this.sitter!==p)return;this.hop=null,this.sitter=p,p.perch=this.lift(p),p.x=this.x,p.y=this.y-p.perch;let mine=p===this.owner,{t}=this.world.odds;
this.until=t+some3(mine?NEST.sits:NEST.visits)*60,this.notice=t+some3(NEST.notice),this.world.sounds.effect("rustle",{by:this.owner,x:this.x,loud:.7}),!this.world.still&&(this.world.
stirred=now())}async out(p,side=0){if(this.sitter!==p)return;let[a,b]=p.range(),far=this.half+p.half+3*this.u,fits2=k2=>this.x+k2*far>=a&&this.x+k2*far<=b,free2=k2=>fits2(k2)&&!this.
world.crowded(p,this.x+k2*far,p.ground),l=side?[side,-side]:[p.dir,-p.dir],k=l.find(free2)??l.find(fits2)??l[0];this.sitter=null,this.hop={p,into:!1,inside:!0,t0:now()},this.empty(),
await p.jump(p.ground,this.x+k*far,{high:16*this.u,seat:0})}rest(p){if(p===this.owner&&!this.world.still){let[id3]=this.def.sits;p.loop(id3,{at:p.pack.intro(id3),laid:!0})}else p.loop(
p.pick("quiet"))}sit(p){p.go(async()=>{for(let n=0;;n++)if(p===this.owner){let id3=this.def.sits[n%this.def.sits.length],round2=(p.pack.anims[id3]&&p.pack.total(id3,2)-p.pack.total(
id3,1))/p.pack.fps(id3);(n||p.player.id!==id3)&&p.loop(id3,{at:p.pack.intro(id3),laid:!0}),await p.wait(round2*1e3*(n%2?2:1))}else p.loop(p.pick(["quiet","idle","asleep"][n%3])),await p.
wait(9e3+Math.random()*9e3)},"nest")}async build(p){let w=this.world,{nest:d}=p.pack,s=p.ground;if(this.on||w.still||p.roof||!this.fits(p))return!1;let x=this.room(p.room(p.x),s);if(w.
covers(p,x,s)&&(x=this.room(w.clear(p,s,x)??x,s)),Math.abs(x-p.x)>4&&await p.walk(x),this.on)return!1;let into=p.pack.intro(d.build);return p.seen(d.build),p.player.play(d.build,{dir:p.
dir,cycles:0}),await p.each(()=>p.player.id!==d.build?!0:p.player.f<into?!1:(this.lay(p,d.rim,p.x),this.sits(p),this.swap(p,!0),!0)),!0}async packUp(p){let{build}=this.def;p.loop(build,
{at:p.pack.intro(build),laid:!0}),await p.wait(500),await p.each(()=>(this.clear(),p.player.opts={...p.player.opts,laid:!1},p.player.finish(1),p.player.step(now()),!0)),p.player.done&&
await p._(new Promise(ok=>p.player.done=ok))}async takeApart(p){if(!this.on)return!1;if(this.sitter===p)return await this.packUp(p),!0;let d=this.def,far=d.gap*this.u,s=this.surface;
p.key!==this.key&&await p.jump(s,this.x+far*2);let[a,b]=p.range(),side=[p.x<this.x?-1:1,p.x<this.x?1:-1].find(k=>this.x+k*far>=a&&this.x+k*far<=b);if(!side)return this.fade();if(await p.
walk(this.x+side*far),!this.on)return!1;p.x=this.x+side*far,p.dir=-side,p.seen(d.apart);let done=p.player.play(d.apart,{dir:p.dir,laid:!0});return await p.each(()=>{let f=Math.max(
0,p.player.f);return!this.on||p.player.id!==d.apart?!0:f<d.flat?(this.high=Math.max(3,Math.round(d.torn(f))),this.sitter&&(this.sitter.perch=this.lift(this.sitter)),this.show(),!1):
(this.clear(),this.swap(p,!1),!0)}),await p._(done),!0}dropped(p,hard){let d=p.pack.nest,q=p.player;if(!d||this.on||q.opts.laid||this.world.still||p.roof||p.air||(q.id===d.build?!hard:
q.id!==d.apart))return;let f=q.opts.undo?q.length-1-q.f:q.f,loop2=p.pack.total(q.id,2)-p.pack.total(q.id,1),into=p.pack.intro(q.id),at4=f<into||!(loop2>0)?f:f<q.length-p.pack.outro(
q.id)?into:p.pack.total(q.id)-(q.length-f),left2=d.left(q.id,at4);left2&&this.lay(p,left2.high,p.x+p.dir*left2.ahead*p.cell)}thinks(p,t){if(!this.on)return!1;let w=this.world,{odds}=w,
mine=p===this.owner,idle=!p.busy&&p.status==="idle";if(this.sitter===p){if(idle)return this.sit(p),!0;if(!["nest","sleep"].includes(p.busy)||w.still)return!1;if(t-(this.checked||0)>
1500&&(this.checked=t,this.hides=w.covers(p,this.x,p.ground)?(this.hides||0)+1:0,this.hides>1))return this.hides=0,p.go(()=>mine?this.packUp(p):this.out(p),"nest"),!0;if(p.busy==="\
sleep")return!0;let{sleep}=w.settings;if(sleep&&t-w.touched>sleep*6e4)return p.sleep(),!0;if(w.calm())return!0;let big=p===w.pets[0]&&(odds.due("egg")||w.pets.length>1&&odds.due("s\
cene"));return(odds.t>this.until||big)&&p.go(()=>mine&&(odds.t>this.old||Math.random()<NEST.packs)?this.packUp(p):this.out(p),"nest"),!0}if(!idle||p.roof||w.calm()||w.still||this.hop||
w.together.hush?.open||w.together.show(p))return!1;if(mine){if(!this.reached(p))return!1;if(this.sitter)return odds.t<this.notice?!1:(this.notice=odds.t+15,w.together.prank("squatt\
er",p),!!p.busy);let hides=t-(this.checked||0)>3e3&&(this.checked=t,!!w.control(this.x,this.y-6*this.u));return odds.t<this.back&&!hides?!1:(p.go(async()=>{hides||odds.t>this.old||
Math.random()<NEST.undoes?await this.takeApart(p):await this.enter(p)},"nest"),!0)}return this.sitter||p.key!==this.key||odds.t<this.guest||this.high<this.def.rim||(this.guest=odds.
t+some3(NEST.empty)*60,w.settings.wander==="none"||w.covers(p,this.x,p.ground))?!1:(p.go(()=>this.enter(p),"nest"),!0)}under(p){return this.on&&!this.sitter&&!this.world.still&&p.on===
this.key&&!p.roof&&Math.abs(p.x-this.x)<this.half*1.2}async caught(p){this.hop={p,into:!0,inside:!1,t0:now()},await p.jump(this.surface,this.x,{high:14*this.u,seat:this.lift(p)})}},
tossed=(g,away2)=>g.do(async x=>{await flung(x,away2,1.1),await x.act("failed",{rate:1.4}),Math.abs(x.x-x.world.nest.x)<x.world.nest.half+x.half+20*x.world.unit?await yields(x,away2):
x.loop(x.idle())},9e3),yields=async(x,away2)=>{let n=x.world.nest;n.sitter===x&&await n.out(x,away2),await x.walk(clamp(n.x+away2*(n.half+x.half+22*x.world.unit),...x.range())),face(
x,n),x.loop(x.idle())},TOOLS2={sweep:async(s,p,g,side,hits2)=>{let n=s.world.nest;await s._(p.walk(n.x+side*47*s.u)),face(p,n),g.do(x=>(face(x,p),x.loop(x.pick("scared"))));let call=s.
play("sweep");for(let[i,f]of hits2.entries())if(await s._(until(p,()=>p.player.f>=f||p.player.id!=="sweep")),s.sound("thump",{x:n.x,loud:.5+i*.2}),i<hits2.length-1)g.pet.wobble(.35+
i*.2);else if(!s.firm){let gone=tossed(g,-side);return s.react("laugh"),await s._(call),s._(gone)}await s._(call)},loud:async(s,p,g,side,hits2)=>{let n=s.world.nest;await s._(p.walk(
n.x+side*62*s.u)),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));let call=s.play("loud");for(let[i,f]of hits2.entries())if(await s._(until(p,()=>p.player.f>=f||p.player.id!=="loud")),
i<hits2.length-1)g.pet.wobble(.25+i*.2),i||g.do(x=>x.loop(x.pick("scared")));else{let gone=tossed(g,-side);return s.react("ouch"),await s._(call),s._(gone)}},knife:async(s,p,g,side,hits2)=>{
let n=s.world.nest;await s._(p.walk(n.x+side*(g.pet.half+49*s.u))),face(p,n),g.do(x=>(face(x,p),x.loop(x.idle())));let call=s.play("knife");await s._(until(p,()=>p.player.f>=hits2[0]||
p.player.id!=="knife")),g.do(x=>x.loop(x.pick("scared"))),s.react("ouch"),await s._(until(p,()=>p.player.f>=hits2[1]||p.player.id!=="knife")),s.says(g.pet,"I was just leaving.");let gone=g.
do(async x=>{await x.wait(700),await n.out(x,-side),await x.stride(clamp(x.x-side*90*s.u,...x.range()),x.pack.moves.flee||x.pack.moves.run||x.pack.moves.walk),face(x,p),x.loop(x.pick(
"scared"))},9e3);await s._(call),await s._(gone)}},NESTS={squatter:{lead:p=>!!p.pack.nest,pick:lead=>{let{nest}=lead.world;return nest?.on&&nest.owner===lead&&nest.sitter&&nest.sitter!==
lead?[nest.sitter]:null},play:async(s,q)=>{let p=s.pet,w=s.world,n=w.nest,d=p.pack.nest,u=s.u;if(n.on&&n.owner!==p)return;let g=null;if(!n.sitter||n.sitter===p){if([g]=s.invite(!0,
q),!g||(g.do(async x=>{x.key!==p.key&&await x.jump(p.ground,x.x),x.loop(x.idle())}),!n.on&&!await s._(n.build(p))))return;await s.wait(900);let[a2,b2]=p.range(),k=q.x<n.x?1:-1,room2=d2=>d2>
0?b2-n.x:n.x-a2,off2=room2(k)>80*u?k:room2(-k)>room2(k)?-k:k;if(await s._(n.out(p,off2)),await s._(p.walk(clamp(n.x+off2*96*u,a2,b2))),p.dir=off2,p.loop(p.pick("quiet")),await s._(
g.do(x=>n.enter(x),12e3)),n.sitter!==q)return;g.do(x=>x.loop(x.pick("quiet"))),await s.wait(1600)}p.key!==n.key&&await s._(p.jump(n.surface,clamp(n.x+(p.x<n.x?-1:1)*100*u,...p.range(
n.surface)))),s.star=p,n.keeps=q,s.risks.push(()=>{n.keeps===q&&(n.keeps=null)});let[a,b]=p.range(),d0=p.x<n.x?-1:1,side=n.x+d0*74*u>=a&&n.x+d0*74*u<=b?d0:-d0,far=[n.x+side*(74*u+p.
half),n.x-side*100*u];if(face(p,n),q.asleep||(g||=s.invite(!0,q)[0]),aside(s,Math.min(...far),Math.max(...far)),await s._(p.glance("notice")),s.says(p,one(d.mine),1800),await s.wait(
900),await s._(p.walk(n.x+side*64*u,"run")),face(p,n),g||=s.invite(!0,q)[0],!g||n.sitter!==q)return;await s._(shout(p));let kind=take(q),tools=Object.keys(d.tools).filter(k=>k!==n.
last),tool=one(tools);if(n.last=tool,kind==="unmoved")await cushion(s,p,g,side);else if(kind==="hide"&&Math.random()<.5)await vanished(s,p,g,side);else{if(Math.random()<NEST.spite)
return spite(s,p,g,side);kind==="stomp"&&await stomped(s,p,g,side),g.here&&n.sitter===q&&await TOOLS2[tool](s,p,g,side,d.tools[tool])}n.keeps=null,n.sitter===q&&g.here&&await s._(g.
do(x=>yields(x,-side))),!(!n.on||n.sitter&&n.sitter!==p)&&(w.count(p,"squatter"),await s._(n.enter(p))&&(n.rest(p),s.says(p,one(d.back),1800),await s.wait(2e3)))}}};async function stomped(s,p,g,side){
let id3=g.pet.pick("stomp"),ms=g.pet.pack.total(id3)/g.pet.pack.fps(id3)*1e3,hit=!1;p.loop(p.idle()),g.do(async x=>{face(x,p),x.loop(id3),await x.wait(ms*.4),hit=!0,x.pack.quakes?.[id3]||
x.world.quake(x,Math.max(.5,x.pack.heavy||0)),await x.wait(ms*.6),x.loop(x.idle())}),await s._(until(p,()=>hit,3e3)),s.react("ouch"),await s._(flung(p,side,.9)),await s._(p.act("fa\
iled",{rate:1.4}))}async function cushion(s,p,g,side){let n=s.world.nest,q=g.pet,d=p.pack.nest,calm3=()=>g.do(x=>(face(x,p),x.loop(x.pick("unmoved"))));calm3(),s.firm=!0,await TOOLS2.
sweep(s,p,{...g,pet:q,do:calm3},side,d.tools.sweep),await s._(p.act("snubbed",{rate:1.3}));let{body}=q.pack,top=n.lift(q)+(body.back??(body.h-(body.over||0))*.86)*q.cell;await s._(
p.walk(n.x+side*(n.half+p.half*.75))),await s._(p.jump(n.surface,n.x,{high:q.high+10*s.u,seat:top,on:q})),p.loop(p.pick("quiet")),s.says(p,one(d.top),2200),s.react("laugh"),await s.
wait(5200),s.says(q,"…",900),await s.wait(900),n.keeps=null;let off2=g.do(x=>yields(x,-side));p.loop(p.pick("scared")),await s.wait(140),await s._(p.jump(n.surface,n.x,{high:12*s.
u,seat:n.lift(p)})),await s._(off2)}async function vanished(s,p,g,side){let n=s.world.nest,q=g.pet,id3=q.pick("hide"),there=!1;g.do(async x=>{there=!0,await x.play(id3),x.loop(x.idle())},
14e3),await s._(until(p,()=>there,2e3)),await s.wait(600),p.loop(p.pick("thinking")),await s.wait(1500),s.says(p,"Hm. Nobody.",1200),await s._(p.walk(n.x+side*(n.half+p.half*.75))),
await s._(p.jump(n.surface,n.x,{high:40*s.u,seat:n.lift(q)+q.pack.body.h*q.cell*.5,on:q})),s.sound("squeak",{by:q,x:q.x}),s.react("laugh"),g.do(x=>x.act("tickle",{rate:1.2})),await s.
_(flung(p,side,1)),await s._(p.act("scared",{rate:1.3})),n.keeps=null,await s._(g.do(x=>yields(x,-side)))}async function spite(s,p,g,side){let n=s.world.nest;s.says(p,one(p.pack.nest.
spite),1800),g.do(x=>(face(x,p),x.loop(x.pick("scared")))),await s.wait(700),await s._(p.walk(n.x+side*(p.pack.nest.gap+4)*s.u));let apart=n.takeApart(p);g.do(async x=>{await until(
p,()=>p.player.id===p.pack.nest.apart&&p.player.f>=24,3e3),n.keeps=null,await n.out(x,-side),face(x,p),x.loop(x.pick("scared"))}),await s._(apart),g.do(async x=>{await x.act("faile\
d",{rate:1.3}),await x.walk(x.room(x.x-side*60*s.u))}),s.react("laugh"),await s._(p.act("done"))}var says3=async(s,p,text4,ms=1900)=>{p.say(text4,null,ms),s.voice(p),await s.wait(ms)},stands=x=>x.loop(x.pick("quiet")),topOf=p=>{let{W:W2,feet}=p.pack,pic2=p.player.pic;for(let y=0;pic2&&
y<feet.y;y++)if(pic2[y*W2+feet.x])return(feet.y-y-2)*p.cell;return p.high},down=async(x,s,to,ms=460)=>{await hop(x,clamp(to,...x.range()),s.ground.y,16*s.u,ms),x.land(s.ground,x.x)},
RIVALS2={bridge:{nice:!0,for:["brick:bridge"],play:async(s,g)=>{let p=s.pet,q=g.pet,deck=33*p.cell,end=36*p.cell,off2=47*p.cell+q.half;await s.walk(s.inside(p.x,off2+q.half));let d=q.
x<p.x?-1:1,show2=s.play("bridge",{stay:[76,98],closed:!0});await s._(g.do(async x=>{await over3(x,s,clamp(p.x+d*off2,...x.range()),"walk"),x.dir=-d,stands(x)})),await at3(s,74);let across=!1,
crossing=g.do(async x=>{await hop(x,p.x+d*end,p.y-deck,24*s.u),x.dir=-d;let walks=async to=>{let x0=x.x;x.loop(x.pack.moves.walk.id),await x.over(Math.abs(to-x0)/(26*s.u)*1e3,t=>{x.
x=lerp(x0,to,t)})};await walks(p.x),stands(x),await x.wait(500);for(let i=0;i<2;i++)await x.over(380,t=>{x.y=p.y-deck-9*s.u*hill(t)}),s.shake(3),s.sound("thump",{x:x.x,loud:.8}),s.
sound("creak",{x:p.x,loud:.5});await x.wait(700),await walks(p.x-d*end),await down(x,s,p.x-d*off2),x.dir=d,across=!0,stands(x)},24e3);await s._(until2(p,()=>across,2e4)),await s._(
crossing),p.player.go(100),await s.wait(3700),await show2,face7(p,q),s.react("laugh"),s.set(p.pick("unmoved")),await says3(s,p,"That is two coins."),await s._(g.do(async x=>{await x.
act("scared",{rate:1.3}),x.dir=-d,await x.stride(d<0?x.range()[1]:x.range()[0],quick2(x))}))}},statue:{for:["brick:thinker"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,head=34.5*p.cell,
[d,to]=beside3(p,q,near2(p,q,1.4)),show2=s.play(id3,{stay:[78,100],seat:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),await at3(s,78),await s._(g.do(
async x=>{await hop(x,p.x,p.y-head,26*s.u),x.dir=p.dir,stands(x),await x.wait(1100),await x.act("thinking"),stands(x)},14e3)),p.player.go(102),await at3(s,134);let falls=g.do(async x=>{
x.loop(x.pick("scared")),await x.wait(260),await down(x,s,to),x.dir=-d,stands(x)});await show2,await s._(falls),s.react("ouch"),face7(p,q),s.set(p.pick("unmoved")),await says3(s,p,
"I nearly had it. Since 1904.",2300),await s._(g.do(x=>x.act("tickle")))}},dance:{nice:!0,for:["brick:shuffle"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,far=near2(p,q,1)+26*p.cell;
await s.walk(s.inside(p.x,p.half+20*p.cell));let[d,to]=beside3(p,q,far),show2=s.play(id3,{stay:[44,92],duel:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(
x),await x.wait(900),x.loop(x.pick("party"))})),await s.wait(2200);let[a,b]=q.range(),there=p.x-d*far;there>=a&&there<=b&&await s._(g.do(async x=>{await x.jump(s.ground,there,{high:p.
high+18*s.u}),x.dir=d,x.loop(x.pick("party"))})),await s.wait(2e3),await at3(s,88),p.player.go(93),await at3(s,97),g.do(stands),await show2,face7(p,q),await s.all([s._(p.act("done")),
g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2)}},agree:{for:["brick:right"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near2(p,q,1.5));p.dir=d;let show2=s.
play(id3,{stay:[26,46],asked:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),p.player.opts={...p.player.opts,dir:void 0},await says3(s,q,"The moon is\
 a lamp."),p.player.go(48),p.player.stay=[96,114],await s.wait(3e3),await says3(s,q,"You owe me ten coins."),p.player.go(117),await at3(s,160),p.player.go(94),p.player.stay=[96,114],
await s.wait(500),await says3(s,q,"You are always wrong."),await s.wait(1700),s.react("laugh"),p.player.go(117),await show2,await s._(g.do(x=>x.act("tickle"))),s.set(p.pick("unmove\
d")),await s.wait(900)}},count:{for:["nimbo:strawberry"],by:q=>!!q.pack.hands,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,B=p.pack.props.berry,reach2=34.5*p.cell,far=reach2+20*p.cell+
q.half,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far>b:p.x-far<a)&&(d=-d),(d>0?p.x+far>b:p.x-far<a)&&await s.walk(clamp(d>0?b-far:a+far,...p.range())),p.dir=d;let show2=s.play(id3,{stay:[
203,206],kept:!0});await s.wait(4200);let comes=g.do(async x=>{await over3(x,s,clamp(p.x+d*far,...x.range()),"walk"),x.dir=-d,stands(x)});await at3(s,203),await s._(comes),await says3(
s,q,"Three.",1700);let bx=p.x+d*reach2,by=p.y,inHand=q.pack.hands.at[1]>-3,grip2=inHand?[8,B.h-2]:[8,3],mine=lend3(q,"berry",{...B,grip:grip2}),berry=s.prop(B,bx,by,"",{of:[p,q],cell:p.
cell});p.player.opts={...p.player.opts,taken:!0};let takes=g.do(async x=>{x.dir=-d;let arm=Math.abs(holds(x)[0]-x.x);await x.walk(clamp(bx+d*arm,...x.range())),x.dir=-d,x.loop(x.pack.
moves.carry.id,{item:"nothing",stay:[0,1]}),await x.wait(320),await x.over(380,t=>{let[mx,my]=holds(x),c=lerp(1,x.cell/p.cell,ease(t));berry.at(lerp(bx,mx,ease(t)),lerp(by,my+(B.h-
grip2[1]-.5)*p.cell,ease(t)),0,0,c)}),mine&&(x.item="berry",x.loop(x.pack.moves.carry.id,{item:"berry",stay:[0,1]})),berry.away(0),s.sound("pop",{x:x.x}),await x.wait(500),x.say("A\
nd now there are none.",null,2200),s.voice(x),await x.wait(900),x.dir=d,await x.stride(d>0?x.range()[1]:x.range()[0],{...x.pack.moves.carry,rate:3}),await x.duck(),x.item=null,await x.
wait(700),await x.rise(),await x.act("tickle")},26e3);await s._(until2(p,()=>q.dir===d,9e3)),p.player.go(207),await show2,s.react("laugh"),s.set(p.pick("thinking")),await s.wait(1900),
s.set(p.idle()),await says3(s,p,"Two."),await s._(takes)}},ride:{nice:!0,for:["nimbo:kinto"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,1.3)),pure=s.
world.together.mood(p,q)>-3&&(q.pack.heavy||0)<1,show2=s.play(id3,{stay:[58,118],rider:!0});await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,stands(x)})),await at3(s,52);
let up=()=>p.y-topOf(p);if(await s._(g.do(async x=>{await hop(x,p.x,up,26*u),x.dir=p.dir,x.loop(x.pick(pure?"party":"done"))})),!pure){let y=q.y;await s.carry(420,t=>{y=up(),q.y=y,
q.x=lerp(q.x,p.x,t)}),await s._(g.do(async x=>{s.sound("slide",{x:x.x}),x.loop(x.pick("scared")),await x.over(520,t=>{x.y=lerp(y,s.ground.y,t*t)}),x.land(s.ground,x.x)})),s.react("\
ouch"),s.quake(.5);let sits=g.do(async x=>{await x.wait(700),await x.walk(to),x.dir=-d,await sulk2(x)});await says3(s,p,"Only for the pure of heart.",2300),p.player.go(120),await show2,
await s._(sits),s.world.together.bond(p,q,-1);return}let on=!0;s.tick(()=>on?(q.x=p.x,q.y=up(),q.dir=p.dir,!0):!1);let[a,b]=p.range(),home=p.x,e=p.dir;Math.abs((e>0?b:a)-p.x)<60*u&&
(e=-e);for(let x1 of[e>0?b:a,clamp(home-e*30*u,a,b),home]){let x0=p.x;Math.abs(x1-x0)<4*u||(p.dir=x1<x0?-1:1,s.sound("wind"),await s.carry(Math.max(700,Math.abs(x1-x0)/(95*u)*1e3),
t=>{p.x=lerp(x0,x1,ease(t))}))}on=!1,await s._(g.do(async x=>{await down(x,s,beside3(p,x,near2(p,x,1.25))[1]),face7(x,p),stands(x)})),p.player.go(120),await show2,face7(p,q),await s.
all([s._(p.act("thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,3)}},hydrants:{nice:!0,for:["nimbo:captcha"],by:q=>q.id==="brick",play:async(s,g,id3)=>{let p=s.pet,q=g.
pet,c=p.cell,page=p.pack.props.hydrants,gap=36*c,room2=gap+2*Math.max(p.half,q.half),x0=clamp(p.x+(q.x<p.x?-1:1)*(gap+p.half),s.ground.x0+room2,Math.max(s.ground.x0+room2,s.ground.
x1-room2)),d=q.x<p.x?-1:1,mine=clamp(x0-d*(gap+p.half),...p.range()),his=clamp(x0+d*(gap+q.half),...q.range()),watch2=()=>{p.dir=d,s.set(p.pick("quiet")),g.do(x=>{x.dir=-d,stands(x)})},
stare=()=>{s.set("stare"),g.do(x=>x.loop("stare"))},board=null,show2=o=>{let was=board;board=s.prop(page(o),x0,s.ground.y,"",{of:[p,q],cell:c}),was?.away(0),s.world.sounds.effect(o.
on?"tick":"pop",{x:x0})};await s.all([s.walk(mine),s._(g.do(async x=>over3(x,s,his,"walk")))]),watch2(),board=s.prop(page({}),x0,s.ground.y,"",{of:[p,q],cell:c}),board.at(x0,s.ground.
y,board.h),await s.carry(700,t=>board.at(x0,s.ground.y,board.h*(1-ease(t)))),await s.wait(900);let on=[];s.play(id3,{at:44,stay:[104,105],board:!0});for(let[n,i]of[6,5,4,1].entries())
n===3&&p.player.go(84),await at3(s,[61,79,97,97][n]),on.push(i),show2({on}),await s.wait(120);p.player.stay=[104,105],await says3(s,p,"Four.",1300),await says3(s,q,"Five.",1300),await says3(
s,p,"That one is a bin.",1700),g.do(x=>x.loop("knock",{side:!0})),await s.wait(420),show2({on:[...on,8]}),await says3(s,q,"It has a hat.",1500),p.player.play(id3,{at:90,stay:[92,102],
board:!0,rate:2}),g.do(x=>x.loop("knock",{side:!0,at:5,stay:[5,23],rate:1.6}));for(let[i,ms]of[600,480,340,240,180,140,120,120].entries())show2({on:i%2?[...on,8]:on}),await s.wait(
ms);show2({page:"wrong"}),s.sound("buzz",{x:x0}),s.shake(3),watch2(),await s.wait(900),stare(),await s.wait(1500),await says3(s,p,"It was never three.",1700),await says3(s,q,"Final\
ly we agree.",1700),show2({page:"robot"}),watch2(),await s.wait(1300),stare(),s.sound("sting"),s.wait(900).then(()=>s.sound("cricket")),await s.wait(1900),await says3(s,q,"I am a b\
rick.",1500),await says3(s,p,"I am the weather.",1600),show2({page:"ok"}),s.sound("bell",{x:x0}),watch2(),await s.wait(1500),await s.carry(600,t=>board.at(x0,s.ground.y,board.h*ease(
t))),board.away(0),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2)}},bolt:{for:["nimbo:zeus"],play:async(s,g)=>{let p=s.pet,q=g.pet,u=s.u,far=40*
p.cell+q.half*.3,[a,b]=q.range(),d=q.x<p.x?-1:1;(d>0?p.x+far>b:p.x-far<a)&&(d=-d),(d>0?p.x+far>b:p.x-far<a)&&await s.walk(clamp(d>0?b-far:a+far,...p.range())),p.dir=d;let show2=s.play(
"zeus",{stay:[38,54],guest:!0}),x1=clamp(p.x+d*far,...q.range());await s._(g.do(async x=>{await over3(x,s,x1,"walk"),x.dir=-d,stands(x)})),await at3(s,38);for(let i=0;i<2;i++)p.player.
go(i?56:void 0),q.pack.insulated?(await at3(s,87),s.sound("crackle",{x:q.x}),s.burst(q.x,q.y-q.high*.5,["#ffe168","#ffffff"],16,48*u,2*u),g.do(x=>x.loop(x.pick("unmoved"))),await s.
wait(700),await says3(s,q,i?"Was that the second one?":"That tickled.",1600)):(await at3(s,78),await s._(g.do(async x=>{x.loop(x.pick("leap")),x.air=!0,x.on="",s.sound("hop",{x:x.x}),
await x.over(900,t=>{x.y=s.ground.y-48*u*Math.min(1,1.5*hill(t))}),x.land(s.ground,x.x),x.loop(x.pick(i?"party":"quiet"))})),await says3(s,q,i?"Missed again.":"Missed.",1300)),i||await at3(
s,104);await show2,s.react("laugh"),await s._(p.act("failed")),await s._(g.do(x=>x.act("tickle")))}}};var rnd5=(a,b)=>a+Math.random()*(b-a),has6=(p,state)=>!!p.pack.states[state],can=(p,anim)=>!!p.pack.anims[anim],shout2=p=>p.act(has6(p,"shout")?"shout":"hello",{rate:1.3}),sulk2=p=>p.
act(has6(p,"snubbed")?"snubbed":"failed"),quick2=p=>p.pack.moves.flee||p.pack.moves.run||p.pack.moves.walk,face7=(p,q)=>{p.dir=q.x<p.x?-1:1},near2=(p,q,k=1)=>(p.half+q.half)*k,secs3=(p,id3)=>p.
pack.total(id3)/p.pack.fps(id3),at3=(s,f,p=s.pet)=>s._(until2(p,()=>p.player.f>=f,2e4)),spot=(p,pic2)=>[p.x+pic2.from[0]*p.cell,p.y-pic2.from[1]*p.cell],onItsSide=({w,h,px,grip:[a,
b]})=>({w:h,h:w,px:Array.from({length:w*h},(_,i)=>px[(h-1-i%h)*w+Math.floor(i/h)]),grip:[h-1-b,a]}),turnedOver=({w,h,px,grip:[a,b]})=>({w,h,px:[...px].reverse(),grip:[w-1-a,h-1-b]}),
gripped=(q,pic2)=>q.pack.hands?.up?turnedOver(pic2):onItsSide(pic2),lend3=(q,id3,pic2)=>{let h=q.pack.hands;return h?(h.items[id3]??=(d,x,y)=>{let a=Math.round(x+h.at[0])-pic2.grip[0],
b=Math.round(y)>=floorOf(q.pack)?Math.round(y)-pic2.h+1:Math.round(y+h.at[1])-pic2.grip[1],draw2=()=>{let fingers=(i,j)=>h.cell&&Math.abs(j-pic2.grip[1])<3&&h.cell(d,a+i,b+j);pic2.
px.map((c,n)=>c&&!fingers(n%pic2.w,Math.floor(n/pic2.w))&&c).forEach((c,n)=>c&&h.rect(d,a+n%pic2.w,b+Math.floor(n/pic2.w),1,1,c))};h.whole?h.whole(x,y,draw2):draw2()},h.items[id3].
grip=h.at,!0):!1},beside3=(p,q,far)=>{let[a,b]=p.range(),d=q.x<p.x?-1:1;return(d>0?p.x+far>b:p.x-far<a)&&(d=-d),[d,clamp(p.x+d*far,...q.range())]},over3=async(x,s,to,kind="run")=>(s.
enter(x),x.key!==s.pet.key?x.jump(s.ground,to):Math.sign(to-s.pet.x)!==Math.sign(x.x-s.pet.x)?x.jump(s.ground,to,{high:s.pet.high+14*s.u}):x.walk(to,kind)),landed=async(s,id3)=>{let p=s.
pet;await at3(s,80),splash(s,p.x+p.dir*36*p.cell,s.ground.y-2*s.u,14,18),lend3(p,"minnow",{...MINNOW,grip:[4,2]}),await s.play(p.pick("take"),{item:"minnow",dir:p.dir}),p.loop(p.pack.
moves.carry.id,{item:"minnow",rate:.6}),s.says(p,"Got it!",1500);for(let i=0;i<2;i++){let y=p.y;s.sound("hop"),await s._(p.over(330,t=>p.y=y-12*s.u*hill(t))),p.y=y}return await s.wait(
700),o=>s.play(id3,{at:80,stay:[84,108],had:!0,steady:!0,dry:!0,...o})},spray2=(s,from,to,ms,colours=["#8fd8ff","#5bb6f2","#d8f3ff"])=>{let t0=now(),last=0;s.tick(t=>{if(t-last<34)
return t-t0<ms;last=t;let[x,y]=from(),[a,b]=to(),dx=a-x+rnd5(-14,14)*s.u,dy=b-y;return s.bit(x,y,{color:one(colours),size:2*s.u,ms:620,to:[[dx*.3,Math.min(0,dy)-16*s.u],[dx*.7,Math.
min(0,dy)-14*s.u],[dx,dy,.8]]}),t-t0<ms})},steam2=(s,p,n=16)=>{for(let i=0;i<n;i++)s.bit(p.x+rnd5(-1,1)*p.half,p.y-rnd5(0,.5)*p.high,{color:one(["#ffffff","#dfe6ee","#c3ccd6"]),size:rnd5(
3,6)*s.u,delay:rnd5(0,900),ms:rnd5(700,1300),to:[[rnd5(-10,10)*s.u,-rnd5(20,44)*s.u,0]]})},WIRE2="#8b97c9",DARK="#241822",FIRE=["#ffe168","#ff9a3d","#f0503c"],HOOK=sketch({o:"#2418\
22",m:"#9aa0b8",l:"#e4e7f4"},"...ooo...","...o.o...","...ooo...","...olo...","oo.olo.oo","olooloolo","omololomo",".ommlmmo.","..ooooo.."),MINNOW=sketch({o:"#5a3a10",a:"#ffd23f",b:"\
#e8a02a",k:"#241822"},".oooo.oo","oaaaaoao","oakaabbo","obbbboao",".oooo.oo"),PLATE=sketch({o:"#241822",w:"#f4f1ea",d:"#c9c2b6",y:"#f2c14e",Y:"#d99a2b",r:"#d8483f"},"......rryyrr..\
....","....yyYyyyYyyy....","...yyyyYyyyYyyy...","owwwwwwwwwwwwwwwwo",".oddddddddddddddo.","...oooooooooooo...");var TWISTS={...RIVALS2,...MOVERS,spotlight:{nice:!0,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,W2=Math.max(p.half,q.half)*3,H3=Math.min(s.ground.y,Math.max(p.high,q.high)*2.6),
y=s.ground.y;s.shade(.4);let cone=s.box(0,0,W2,H3,"background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0 96%);transform-origin:5\
0% 0"),light={x:p.x};cone.el.classList.add("pxm-back");let on=()=>p.x;s.tick(()=>(light.x+=(on()-light.x)*.14,cone.at(light.x-W2/2,y-H3),!0)),s.sound("key",{loud:.9}),s.set(id3),await s.
wait(Math.min(3200,secs3(p,id3)*450));let[d,to]=beside3(p,q,near2(p,q,1.5));await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("hello",{rate:1.3})})),on=()=>q.
x,await s.wait(350),g.do(x=>x.loop(x.pick("party"))),await s.wait(900),p.dir=d,await s.play(p.pick("scared"),{rate:1.3});for(let i=0;i<2;i++){let was=q.x;await s.walk(clamp(was-(i%
2?-d:d)*near2(p,q,.75),...p.range()),"run"),s.set(p.pick("done")),await s.wait(420);let e2=i%2?d:-d,[a,b]=q.range(),far=clamp(p.x+e2*near2(p,q,1.5),a,b);await s._(g.do(async x=>{await x.
jump(s.ground,far,{high:p.high+16*u}),x.dir=-e2,x.loop(x.pick("party"))})),s.set(p.idle()),await s.wait(650),face7(p,q)}let e=Math.sign(q.x-p.x)||1;if(s.world.together.mood(p,q)>-3&&
Math.random()<.6){await s.walk(clamp(q.x-e*near2(p,q,.9),...p.range()),"run"),on=()=>(p.x+q.x)/2,p.dir=-e,await s.wait(300),s.sound("tada"),s.burst(light.x,y-H3*.6,["#ffd45e","#fff\
fff","#ff9ec4"],24,100,2*u),await s.all([s._(p.act("done")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,2);return}s.world.together.bond(p,q,-1),await s.walk(clamp(q.x-e*near2(
p,q,.6),...p.range()),"run");let off2=g.do(async x=>{x.dir=-e,await x.fall(e*320,-320),await sulk2(x)});await s.walk(q.x-e*near2(p,q,.7),"run"),on=()=>p.x,await s.all([s._(p.act("d\
one")),off2])}},sword:{for:["cobble:sword"],play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,S=p.pack.props.sword,held2=gripped(q,S),[d,to]=beside3(p,q,near2(p,q,1.25)),show2=s.play(
id3,{stay:[60,80],taken:!0,to:d});await at3(s,34),await s._(g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("thinking")},14e3)),await at3(s,60);let[a,b]=q.range(),free2=near2(
p,q,1.25)+14*u,e=p.x-d*free2>a&&p.x-d*free2<b?-d:d,end=clamp(p.x+e*free2,a,b),[hx,hy]=spot(p,S),grip2=[hx,hy-(S.h-S.grip[1]-.5)*p.cell],sword=null,leaps=g.do(async x=>{let x0=x.x,high=Math.
max(20*u,s.ground.y-grip2[1]-(x.y-holds(x)[1])),top=e===d?p.x+d*near2(p,q,.5):p.x;x.air=!0,x.on="",x.loop(x.pick("leap"));let mine=lend3(x,"sword",held2),t0=0;await x.over(900,t=>{
x.x=lerp(x0,end,t)+(e===d?(top-x0)*hill(t):0),x.y=s.ground.y-high*hill(t);let[mx,my]=holds(x);if(!sword&&(t>.5||t>.3&&Math.abs(mx-grip2[0])<5*u)&&(t0=t,sword=s.prop(S,hx,hy,"",{of:[
p,x],cell:p.cell}),p.player.go(81),s.react("notice"),s.sound("clang",{x:hx}),s.burst(hx,grip2[1],["#ffe08a","#ffffff","#ffc53d"],22,90,2*u),x.pack.hands?.up&&(x.dir=-Math.sign(end-
x0)),mine&&x.loop(x.pack.moves.carry.id,{item:"nothing"})),!sword)return;let k=ease(Math.min(1,(t-t0)/.3)),side=x.mirrored?-1:1,turn=side*Math.PI*(x.pack.hands?.up?1:.5)*-k,c=lerp(
1,x.cell/p.cell,k),ox=(S.w/2-S.grip[0]-.5)*p.cell*c,oy=(S.h/2-S.grip[1]-.5)*p.cell*c,gx=lerp(grip2[0],mx,k)+ox*Math.cos(turn)-oy*Math.sin(turn),gy=lerp(grip2[1],my,k)+ox*Math.sin(turn)+
oy*Math.cos(turn);sword.at(gx,gy+S.h/2*p.cell,0,turn,c),k===1&&mine&&!x.item&&(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"sword"}),sword.away(0))}),x.land(s.ground,x.x),x.dir=
x.x<p.x?1:-1,mine?(x.item="sword",x.loop(x.pack.moves.carry.id,{item:"sword",rate:.01}),sword.away(0)):(x.loop(x.pick("party")),s.tick(()=>{if(!sword.el.isConnected||!x.pack)return!1;
let[mx,my]=mouth(x);return sword.at(mx+x.dir*S.h*x.cell/4,my+S.h/2*p.cell,0,-x.dir*Math.PI/2,x.cell/p.cell),!x.gone})),await x.wait(500),s.sound("tada",{x:x.x}),await x.over(420,t=>x.
y=s.ground.y-10*u*hill(t)),x.y=s.ground.y,await x.wait(900),x.dir=e,await x.stride(e>0?x.range()[1]:x.range()[0],x.pack.hands?{...x.pack.moves.carry,rate:1.8}:quick2(x)),await x.duck(),
x.item=null,sword.away(0),await x.wait(900),await x.rise(),await x.act("tickle")},3e4);await s._(until2(p,()=>!!sword,9e3)),p.player.opts={...p.player.opts,to:e},await show2,p.dir=
e,q.gone||await s.walk(clamp(q.x-e*near2(p,q,1.3),...p.range()),"run"),await s._(p.act("failed")),await s._(leaps)}},hat:{for:["rollo:magic"],by:q=>(q.pack.heavy||0)<1,play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,u=s.u;await s.walk(s.inside(p.x,150)),p.dir=-1;let hat=p.x-24.5*u,lip=s.ground.y-9*u;s.set("egg-magic"),await s.wait(1500);let into=g.do(async x=>{await over3(x,
s,clamp(hat-x.half-26*u,...x.range())),face7(x,p),await x.act("thinking",{rate:1.6}),x.dir=1,x.air=!0,x.on="";let x0=x.x;x.loop(x.pick("leap")),await x.over(620,t=>{x.x=lerp(x0,hat,
t),x.y=lerp(s.ground.y,lip,t)-46*u*hill(t),x.size=1-.85*ease(Math.max(0,t*2-1))}),x.gone=!0,s.sound("gulp",{x:hat})},14e3);if(await s._(into),!q.gone)return;for(let i=0;i<8;i++)s.bit(
hat,lip,{color:"#ffffff",size:2*u,delay:i*30,to:[[rnd5(-14,14)*u,-rnd5(8,24)*u,0]]});await s.wait(1700);let out=g.do(async x=>{x.gone=!1,x.dir=-1,x.loop(x.pick("party")),await x.over(
900,t=>{x.x=hat,x.size=.15+.85*ease(t),x.y=lip-6*u*ease(t)}),await x.over(1300,()=>{});let x1=clamp(hat-x.half*1.3-14*u,...x.range());await hop(x,x1,s.ground.y,22*u,480),x.land(s.ground,
x1),x.size=1,await x.act("done")},12e3);s.react("notice"),s.sound("tada",{x:hat}),s.burst(hat,lip-10*u,["#ffd45e","#ff9ec4","#7fd46a","#ffffff"],30,120,2*u),await s._(until2(p,()=>!q.
air&&q.size===1,9e3)),await s.play(p.pick("scared")),await s._(out),s.react("laugh"),await s.play("stuck-shrug")}},zen:{for:["bruno:zen"],by:q=>has6(q,"shout"),play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,[d,to]=beside3(p,q,near2(p,q,1.5));s.play(id3,{stay:[58,106],waits:!0});let comes=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,x.loop(x.pick("quiet"))});await at3(
s,58),await s._(comes),await s.wait(500);let honk=g.do(shout2);await s.wait(420),p.dir=d,await s._(p.fall(0,-260)),s.react("ouch"),s.quake(.35),await s._(honk),has6(p,"unmoved")?await s.
play(p.pick("unmoved")):await s.play(p.pick("waking")),await s._(g.do(async x=>{await x.act("scared"),x.dir=d,await x.walk(clamp(x.x+d*90*s.u,...x.range()),"run")}))}},ballet:{for:[
"gus:ballet"],by:q=>can(q,"steal-ballet"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,1.35)),show2=s.play(id3,{stay:[24,72]});await at3(s,24);let own2=q.
pack.intro("steal-ballet"),dance=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.act("hello",{rate:1.4}),await x.play("steal-ballet")},24e3);await s._(until2(p,()=>q.player.
id==="steal-ballet"&&q.player.f>=own2+28,14e3));let c=(p.x+q.x)/2,r=Math.abs(p.x-q.x)/2;s.sound("waltz"),await s.carry(1800,t=>{p.x=clamp(c-d*r*Math.cos(Math.PI*ease(t)),...p.range()),
q.x=clamp(c+d*r*Math.cos(Math.PI*ease(t)),...q.range())}),p.player.go(),await show2,s.set(p.pick("quiet")),await s._(dance),face7(p,q),s.set(p.pick("done")),await s._(g.do(async x=>{
let back2=Math.sign(x.x-p.x)||1;await x.walk(clamp(p.x+back2*near2(p,q,2),...x.range())),s.sound("whistle",{x:x.x}),await hop(x,p.x,s.ground.y,60*u,760),x.land(s.ground,x.x)})),s.react(
"ouch"),s.quake(.6);let up=s.play(p.pick(has6(p,"flat")?"flat":"faint"));await s._(g.do(async x=>{await x.act("scared");let back2=x.x>(x.range()[0]+x.range()[1])/2?-1:1;await x.walk(
clamp(p.x+back2*near2(p,q,1.2),...x.range())),face7(x,p)})),await up,has6(p,"revive")&&await s.play(p.pick("revive"))}},mirror:{for:["gus:mirror"],by:q=>can(q,"steal-mirror"),play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,u=s.u,{mirror}=p.pack.props,full=mirror(p.player.dress,82),far=-full.from[0]*p.cell,[a,b]=p.range(),room2=Math.max(far+14*u,q.half+far);p.x-room2<a-p.half&&await s.
walk(clamp(a-p.half+room2,a,b)),p.dir=-1;let show2=s.play(id3,{stay:[74,89]});await at3(s,60),await s._(g.do(async x=>{await over3(x,s,clamp(p.x-far-x.half-16*u,...x.range()),"walk"),
x.dir=1,x.loop(x.pick("quiet"))},14e3)),await at3(s,74),await s.wait(500);let[mx,my]=[p.x-far,p.y],put2=o=>s.prop(mirror({...p.player.dress,...o},82),mx,my-full.from[1]*p.cell,"",{
of:[p,q],cell:p.cell}),old=put2(),clear=put2({empty:2});p.player.stay=null,s.set(p.pick("quiet")),await s._(g.do(x=>x.walk(clamp(mx,...x.range()),"sneak"))),g.do(async x=>{x.dir=1,
x.loop(x.pick("quiet"))}),s.sound("twinkle",{x:mx}),old.away(420),await s.wait(900);for(let i=0;i<2;i++)await s._(p.player.finish()?p.away():null),s.set(p.pick(i?"tickle":"hello")),
await s.wait(450),g.do(x=>x.act(i?"tickle":"hello",{rate:1.2})),await s.wait(1700),s.set(p.pick("thinking")),await s.wait(350),g.do(x=>x.loop(x.pick("thinking"))),await s.wait(1100);
s.react("laugh");let laughs=g.do(x=>x.act("tickle"));await s.wait(500),await s.play(p.pick("scared")),await s._(p.fall(90,-300)),await s._(laughs),s.sound("slide",{x:mx}),await s.carry(
420,t=>clear.at(mx,my-full.from[1]*p.cell,clear.h*ease(t))),clear.away(0),await s.play(p.pick(has6(p,"shout")?"shout":"failed"))}},fire:{nice:!0,for:["bruno:fine","cobble:melt"],by:q=>can(
q,"spout")||can(q,"steal-fine"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,can(q,"spout")?1.7:1.3)),[stay,rest]=p.id==="cobble"?[[46,64],65]:[[63,
87],112],show2=s.play(id3,{stay});if(await s.wait(2600),can(q,"spout")){let wet=g.do(async x=>{await over3(x,s,to),x.dir=-d,await x.act("scared"),await x.play("spout")},2e4);await s.
_(until2(p,()=>q.player.id==="spout",9e3)),await s.wait(900),s.sound("splash",{x:p.x}),s.react("notice"),spray2(s,()=>[q.x-d*2*u,q.y-q.high*1.1],()=>[p.x,p.y-p.high*.5],1700),await s.
wait(700),s.sound("fire",{x:p.x}),steam2(s,p,30),await at3(s,stay[0]),p.player.go(rest),await s.all([show2,s._(wet)]),s.set(p.pick("quiet")),await s._(g.do(x=>x.act("done"))),p.dir=
d,await s._(p.act("thanks")),s.world.together.bond(p,q,2);return}let sits=g.do(async x=>{await over3(x,s,to,"walk"),x.dir=-d,await x.play("steal-fine")},24e3);await s._(sits),await at3(
s,stay[0]),p.player.go(rest),g.do(x=>x.loop(x.pick("quiet"))),await show2,await s.all([s._(p.act("tickle")),g.do(x=>x.act("tickle"))]),s.world.together.bond(p,q,2)}},duel:{nice:!0,
for:["cobble:saber"],by:q=>can(q,"steal-saber"),play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,far=near2(p,q,1)+14*u,d=-1;p.x-far<q.range()[0]&&await s.walk(clamp(q.range()[0]+far,
...p.range()));let to=p.x-far;p.dir=d;let mine=s.play(id3,{stay:[38,40],duel:!0}),ready=!1,his=g.do(async x=>{await over3(x,s,to),x.dir=-d,ready=!0,await x.play("steal-saber",{stay:[
31,33],duel:!0}),x.loop(x.pick("quiet"))},3e4);await s._(until2(p,()=>ready&&q.player.id==="steal-saber"&&q.player.f>=31,12e3)),await at3(s,38),await s.wait(300),s.sound("saber");let x0=p.
x,x1=q.x,HIT=[[31,27],[45,37],[59,47]];for(let i=0;i<7;i++){let k=i%2?1:-1;p.player.go(HIT[i%3][0]),q.player.go(HIT[i%3][1]),s.wait(90).then(()=>{s.sound("clang",{x:(p.x+q.x)/2,loud:.6,
pitch:1.1+i%3*.18}),s.burst((p.x+q.x)/2,s.ground.y-rnd5(18,30)*u,["#ffffff","#8fe3ff","#ff9ec4","#ffe08a"],9,46,1.5*u)}),await s.carry(260,t=>{p.x=clamp(x0+d*k*5*u*hill(t),...p.range()),
q.x=clamp(x1+d*k*5*u*hill(t),...q.range())}),await s.wait(150)}s.react("laugh"),p.player.go(98),q.player.go(66),await s._(Promise.all([mine,his])),await s.all([s._(p.act("thanks")),
g.do(x=>x.act("done"))])}},noodle:{nice:!0,for:["bruno:noodle","moby:noodle"],play:async(s,g)=>{let p=s.pet,q=g.pet,u=s.u,far=near2(p,q,1)+26*u,[d,to]=beside3(p,q,far);p.dir=d;let mid=(p.
x+to)/2,y=s.ground.y,plate=s.prop(PLATE,mid,y,"",{of:[p,q]});s.set(p.idle()),await s.carry(420,t=>plate.at(mid,y,(1-ease(t))*plate.h)),s.sound("clink",{x:mid}),await s.wait(500),await s.
walk(clamp(mid-d*(p.half+10*u),...p.range())),p.dir=d,s.set(p.pick("quiet")),await s.wait(500),await s._(g.do(async x=>{await over3(x,s,clamp(mid+d*(x.half+10*u),...x.range()),"wal\
k"),x.dir=-d,x.loop(x.pick("quiet"))})),p.dir=d,s.set(p.pick("quiet"));let sag=()=>{let[a,b]=mouth(p),[c,e]=mouth(q);return[a,b,c,e]},whole3=!0,low=[.25,.5,.75],along2=k=>{let[a,b,
c,e]=sag(),len=Math.abs(c-a);return[lerp(a,c,k),lerp(b,e,k)+hill(k)*Math.min(12*u,len*.22)]};[0,...low].forEach((k,i)=>s.line("#f2c14e",1.5*u,()=>whole3?[...along2(k),...along2([...low,
1][i])]:null,[p,q])),await s.wait(700),plate.down();let x0=p.x,x1=q.x,meet=Math.max(0,Math.abs(mouth(q)[0]-mouth(p)[0])/2-1.5*u);if(s.world.together.mood(p,q)>-3&&Math.random()<.65){
for(let i=1;i<=4;i++)s.sound("slurp",{x:mid,pitch:1+i*.12}),await s.carry(420,t=>{let k=(i-1+ease(t))/4*meet;p.x=clamp(x0+d*k,...p.range()),q.x=clamp(x1-d*k,...q.range())}),await s.
wait(240);whole3=!1,s.react("laugh"),s.sound("twinkle",{x:mid});for(let i=0;i<7;i++)s.bit((p.x+q.x)/2+rnd5(-10,10)*u,s.ground.y-p.high*.8,{text:"♥",color:one(["#ff5f8a","#ff9ec4"]),
size:rnd5(8,14)*u*.7,delay:i*120,ms:1300,to:[[rnd5(-12,12)*u,-rnd5(22,46)*u,0]]});await s.wait(700),await s.all([s._(p.act("tickle")),g.do(x=>x.act("tickle"))]),s.world.together.bond(
p,q,3);return}let pulls=g.do(async x=>{x.loop(x.pick("quiet"),{rate:2}),await x.wait(520)});s.sound("creak",{x:mid}),s.set(p.pick("scared")),await s.carry(520,t=>{p.x=clamp(x0+d*meet*
1.7*ease(t),...p.range())}),whole3=!1,await s._(pulls),s.react("ouch"),s.sound("twang",{x:mid}),s.burst((p.x+q.x)/2,s.ground.y-p.high*.5,["#ffffff","#ffe08a"],12,60,2*u);let full=g.
do(x=>x.act(has6(x,"full")?"full":"done"));await s._(p.fall(-d*160,-240)),await s._(p.act("failed")),await s._(full)}},bow:{nice:!0,for:["bruno:bow"],by:q=>(q.pack.heavy||0)>=.4&&(q.
pack.heavy||0)<1,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,[d,to]=beside3(p,q,near2(p,q,1.1));p.dir=d;let show2=s.play(id3,{stay:[36,86]});await at3(s,40),await s._(g.do(async x=>{
await over3(x,s,to),x.dir=d,x.loop(x.pick("quiet"))})),p.player.go(100),await show2;let high=(q.pack.body.h-(q.pack.body.over||0))*q.cell*.86;p.air=!0,p.on="",s.set(p.pick("scared"));
let x0=p.x;s.sound("hop"),await s.carry(560,t=>{p.x=lerp(x0,q.x,ease(t)),p.y=s.ground.y-high*ease(t)-18*u*hill(t)}),s.react("laugh"),p.dir=d,s.set(p.pick("party"));let[a,b]=q.range(),
rides=g.do(async x=>{let e=d>0?b:a;Math.abs(e-x.x)<120*u&&(e=e===b?a:b),s.sound("waves",{x:x.x}),await x.stride(e,x.pack.moves.run||x.pack.moves.walk),x.dir*=-1,s.sound("waves",{x:x.
x}),await x.stride(clamp((a+b)/2,a,b),x.pack.moves.run||x.pack.moves.walk),x.loop(x.idle())},2e4),on=!0;s.tick(t=>on?(p.x=q.x,p.dir=q.dir,p.y=s.ground.y-high-Math.abs(Math.sin(t/130))*
2*u,!0):!1),await s._(rides),on=!1;let side=q.x>(a+b)/2?-1:1;await s._(hop(p,clamp(q.x+side*near2(p,q,1.1),...p.range()),s.ground.y,16*u,460)),p.land(s.ground,p.x),face7(p,q),await s.
all([s._(p.act("thanks")),g.do(x=>x.act("done"))]),s.world.together.bond(p,q,3)}},catch:{for:["moby:caught"],by:q=>has6(q,"snatch")&&has6(q,"gobble"),play:async(s,g,id3)=>{let p=s.
pet,q=g.pet,u=s.u,reach2=40*u,[a,b]=p.range(),d=p.x+reach2+q.half*2>b?-1:p.x-reach2-q.half*2<a?1:p.dir;p.dir=d,s.play(id3);let lurks=g.do(async x=>{await over3(x,s,clamp(p.x+d*(reach2+
x.half*2.2),...x.range()),"walk"),x.dir=-d,x.loop(x.pick("quiet"))}),big=await landed(s,id3);await s._(lurks),await s.play(p.pick("give"),{item:"minnow",dir:p.dir}),big(),await s.wait(
700);let eats=g.do(async x=>{await x.walk(clamp(p.x+d*(reach2+x.reach*.6),...x.range()),"sneak"),x.dir=-d,await x.act("snatch",{item:"minnow"}),x.dir=d,x.item="minnow",await x.stride(
d>0?x.range()[1]-24*u:x.range()[0]+24*u,{...x.pack.moves.carry,rate:1.8}),x.item=null,await x.act("gobble",{item:"minnow"})},2e4);await s._(until2(p,()=>q.player.id===q.pack.states.
snatch[0]&&q.player.f>=14,9e3)),s.react("warn",{most:1}),await s.play(p.pick("robbed"in p.pack.states?"robbed":"scared")),await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),
s.react("laugh"),await s._(eats)}},lash:{for:["moby:caught"],by:q=>!!q.pack.tongue,play:async(s,g,id3)=>{let p=s.pet,q=g.pet,u=s.u,T=q.pack.tongue,[a,b]=p.range(),far=34*p.cell,need=far+
60*u+q.half*2,d=p.x+need>b?p.x-need<a&&b-p.x>p.x-a?1:-1:p.x-need<a?1:p.dir;p.dir=d,s.play(id3);let lurks=g.do(async x=>{await over3(x,s,clamp(p.x+d*(far+96*u),...x.range()),"walk"),
x.dir=-d,x.loop(x.pick("quiet"))}),big=await landed(s,id3);await s._(lurks);let goal=holds(p),from=()=>[q.x+q.dir*T.at[0]*q.cell,q.y-T.at[1]*q.cell];g.do(x=>x.loop(T.open)),await s.
wait(420);let out=0;s.line(T.colour,3*u,()=>{if(out<0)return null;let[x,y]=from();return[x,y,lerp(x,goal[0],out),lerp(y,goal[1],out)]},q),s.sound("whoosh",{x:q.x}),await s.carry(200,
t=>out=t),s.sound("splat",{x:goal[0],loud:.6}),await s.wait(160),s.react("notice"),s.sound("slurp",{x:q.x}),s.set(p.pick("scared"));let fish=s.prop(MINNOW,...goal,"",{of:q});d<0&&(fish.
el.style.scale="-1 1"),await s.carry(420,t=>{out=1-ease(t);let[x,y]=from();fish.at(lerp(x,goal[0],out),lerp(y,goal[1],out)+3*u)}),out=-1,fish.away(0);let enjoys=g.do(async x=>{await x.
play(can(x,"tap-blep")?"tap-blep":x.pick("tap")),x.loop(x.pick("quiet"))});s.says(p,"…?!",1100),await s.wait(1200),big({bare:1}),s.says(p,"It was THIS big!",1700),await s._(enjoys),
await s.wait(1500);let hides=g.do(async x=>{await x.wait(300),await x.act(has6(x,"hide")?"hide":"tickle"),x.loop(x.pick("quiet"))},14e3);p.dir=-d,s.set(p.pick("quiet")),await s.wait(
600),p.dir=d,await s.play(can(p,"tantrum")?"tantrum":p.pick("failed")),await s._(hides)}},snap:{for:["cobble:snap"],by:q=>can(q,"steal-snap")&&!!q.pack.tongue,play:async(s,g,id3)=>{
let p=s.pet,q=g.pet,u=s.u,T=q.pack.tongue,[a,b]=p.range(),far=near2(p,q,1)+34*u,tail=14*u;p.x+far+tail>b&&await s.walk(clamp(b-far-tail,a,b)),p.dir=1;let G=p.pack.props.glove;s.play(
id3,{stay:[57,58]});let stands2=g.do(async x=>{await over3(x,s,clamp(p.x+far,...x.range()),"walk"),x.dir=-1,x.loop(x.pick("quiet"))});await s._(stands2),await at3(s,57),await s.wait(
250);let[gx,gy]=spot(p,G),glove=[gx,gy-G.h/2*p.cell],k=0,out=!0,tip2=()=>[q.x+q.dir*T.at[0]*q.cell,q.y-T.at[1]*q.cell];g.do(x=>x.loop(T.open)),s.line(T.colour,3*u,()=>{if(!out)return null;
let[x,y]=tip2();return[x,y,lerp(x,glove[0],k),lerp(y,glove[1],k)]},[p,q]),s.sound("whoosh",{x:q.x}),await s.carry(150,t=>k=t),s.sound("splat",{x:glove[0],loud:.6});let prize=s.prop(
G,gx,gy,"",{of:[p,q],cell:p.cell}),low=G.h/2*p.cell;s.set(p.pick("scared")),await s.carry(230,t=>{k=1-t;let[x,y]=tip2();prize.at(lerp(glove[0],x,t),lerp(glove[1],y,t)+low)}),out=!1;
let[a1,b1]=tip2(),[hx,hy]=q.pack.gloved;await s.carry(220,t=>prize.at(lerp(a1,q.x+q.dir*hx*q.cell,t),lerp(b1,q.y-hy*q.cell,t)+low)),prize.away(0);let snaps=g.do(x=>x.play("steal-sn\
ap",{skip:!0}),2e4);await s.wait(1e3),p.dir=1,s.set(p.pick("thinking")),await s._(snaps),s.react("laugh"),await s._(p.act("tickle"))}},wire:{for:["rollo:wire"],by:q=>!!q.pack.cuts,
play:async(s,g)=>{let p=s.pet,q=g.pet,on=s.ground,c=p.cell,how=q.pack.cuts,[reach2,high]=how.at,arm=reach2*q.cell,gap=p.half+(how.eats?22:12)*s.u,noise2=(name2,loud=.7,x2=p.x)=>s.world.
sounds.effect(name2,{x:x2,loud}),[d,to]=how.side?[how.side,clamp(p.x+how.side*(gap+arm),...q.range())]:beside3(p,q,gap+arm),x=clamp(to-d*(gap+arm),...p.range()),hx=x+d*gap,roof2=s.
world.above(x)?.y??0,end=[hx,roof2],cookie=s.prop(p.pack.thing("cookie"),x-d*13*c,on.y,"",{of:p});s.set(p.idle()),await cookie.up(),await s.wait(400),await s.duck();let guest2,fool,
finds=()=>{let about=s.world.pets.filter(z=>z!==p&&z!==q&&z.key===on.key&&!z.gone&&z.busy!=="secret"),him=about.find(z=>z.pack.blamed)||about.find(z=>s.guests.some(o=>o.pet===z))||
about[0];guest2=him&&(s.guests.find(z=>z.pet===him)||s.invite(!0,him)[0]),fool=guest2?.pet,fool&&(s.crowd.delete(fool),s.apart=fool,guest2.rest=null,guest2.do(async z=>{let k=Math.
sign(z.x-x)||1;for(let i=0;i<2;i++){let apart=s.guests.filter(o=>o!==guest2).map(o=>o.pet.x+k*(near2(o.pet,z,1)+12*s.u)),out2=clamp(k>0?Math.max(z.x,...apart):Math.min(z.x,...apart),
...z.range());Math.abs(out2-z.x)>4&&await z.walk(out2),z.dir=-k,z.loop(z.pick("quiet")),await z.wait(700)}}))};finds(),await s.wait(300);let hook=s.prop(HOOK,hx,roof2,"",{of:q}),tied=!0,
left2=3,cutAt2=null,HIDE=[-99,-99,-99,-99],along2=(from2,to2)=>()=>{if(!end)return null;let[a,b]=end,full=Math.hypot(a-hx,b-roof2)||1,at4=cutAt2?how.eats?full-9*s.u:full*clamp((cutAt2[1]-
roof2)/(b-roof2),0,1):full,put2=k=>clamp(k===0?0:k===3?full:at4+(k===1?-3.5:3.5)*s.u,0,full)/full,[i,j]=[put2(from2),put2(to2)];return j>i?[lerp(hx,a,i),lerp(roof2,b,i),lerp(hx,a,j),
lerp(roof2,b,j)]:HIDE};s.line(WIRE2,s.u,along2(0,1),q,DARK),s.line(WIRE2,s.u,along2(2,3),q,DARK);let thin=along2(1,2);s.line(WIRE2,s.u,()=>left2>2?thin():end&&HIDE,q,DARK),s.line(DARK,
2*s.u,()=>left2===2?thin():end&&HIDE,q),s.line(DARK,s.u,()=>left2===1?thin():end&&HIDE,q),await s.carry(380,t=>{end[1]=lerp(roof2,on.y,t*t)-5*s.u,tied&&hook.at(hx,end[1]+5*s.u)}),noise2(
"clink",.6,hx),await s.wait(150);let low=on.y-11*c,top=Math.max(roof2+34*c,on.y-62*c),out=roof2-4*c,up=null;p.dir=-d,s.show(x,out),p.dir=-d,s.set("egg-wire"),s.line(WIRE2,s.u,()=>up===
!1?null:[x+d*5.5*c,up??roof2,x+d*5.5*c,p.y-18*c],p,DARK),s.react("notice",{most:2}),await s.carry(800,t=>p.y=lerp(out,lerp(out,low,.6),ease(t)));let crowd=()=>s.guests.filter(z=>z!==
guest2&&z!==g),comes=g.do(async z=>{await over3(z,s,clamp(hx+d*arm,...z.range()),"walk"),z.dir=-d,z.loop(z.pick("quiet"))});await s.wait(350);let from=p.y;await s.carry(700,t=>p.y=
lerp(from,low,ease(t))),await s.wait(250);let lick=(n,got)=>{p.player.opts={...p.player.opts,lick:n,got},p.player.redraw=!0};await s.carry(260,t=>lick(8*t,!1)),cookie.away(0),await s.
carry(320,t=>lick(8*(1-t),!0)),lick(0,!1),await s._(comes);let hand2=()=>[q.x+q.dir*reach2*q.cell,q.y-high*q.cell],tail=0;if(how.eats){let[a,b]=end;await s.carry(300,t=>{let[i,j]=hand2();
end[0]=lerp(a,i,t),end[1]=lerp(b,j,t)}),tied=!1,await s._(g.do(z=>{let from2=z.x,to2=clamp(from2+d*16*s.u,...z.range());return z.over(500,t=>{z.x=lerp(from2,to2,ease(t)),end=hand2()})}))}
guest2||finds(),await s.carry(900,t=>p.y=lerp(low,top,ease(t))),await s.wait(250);let chips=how.sparks?["#ffe168","#ffffff","#8ff0ff"]:how.burns?FIRE:[WIRE2,"#ffffff",DARK],where=()=>how.
eats?[lerp(end[0],hx,.1),end[1]-9*s.u]:[hx,hand2()[1]],cuts=g.do(z=>z.play(how.play),12e3);await s._(until2(q,()=>q.player.id===how.play,2e3)),cutAt2=where(),how.burns&&s.every(60,
()=>{if(left2>2&&q.player.f<how.bites[0]-14||left2<1)return;let[i,j]=where();for(let k=0;k<6-left2;k++)s.bit(i+rnd5(-2,2)*s.u,j+rnd5(-2,2)*s.u,{color:one(FIRE),size:(5-left2)*s.u,to:[
[rnd5(-3,3)*s.u,-rnd5(9,20)*s.u,0]],ms:380})}),how.eats&&s.tick(()=>left2>0&&q.player.id===how.play&&(end=hand2(),!0));let hang=top;for(let[n,f]of how.bites.entries()){await s._(until2(
q,()=>q.player.f>=f,3e3)),left2=2-n;let[i,j]=where();s.bit(i+d*16*s.u,j-16*s.u,{text:left2?how.word:`${how.word}!`,color:"#ffd23f",size:14,ms:620,to:[[0,-8,1],[0,-10,1],[0,-14,0]]});
for(let k=0;k<6;k++)s.bit(i,j,{color:one(chips),size:1.5*s.u,to:[[rnd5(-11,11)*s.u,rnd5(-9,9)*s.u,0]],ms:360});if(n<2&&s.react(n?"warn":"notice",{most:n?2:1,gap:250}),!left2)break;
n&&(p.player.play("egg-cut",{dir:p.dir,cycles:0}),s.says(p,"!",900));let from2=hang;noise2("creak",.5),hang+=(how.eats?-9:3)*c,await s.carry(how.eats?320:130,t=>p.y=lerp(from2,hang,
t)+(how.eats?0:hill(t)*2*c))}let cut3=where(),[sx,sy]=cut3;if(noise2("twang",.9,sx),noise2("whoosh",.5,sx),s.burst(sx,sy,chips,12,20*s.u,2*s.u),p.player.play("egg-cut",{dir:p.dir,cycles:0}),
up=roof2,how.eats){tail=1;let noodle=part2=>()=>{if(tail<=0)return null;let[i,j]=hand2(),floor=on.y-1.5*s.u,turn=i+q.dir*4*s.u;return part2?[turn,floor,turn+q.dir*34*s.u*tail,floor]:
[i,j,turn,floor]};s.line(WIRE2,s.u,noodle(0),q,DARK),s.line(WIRE2,s.u,noodle(1),q,DARK),s.carry(2800,t=>tail=1-.8*t)}else{let foot=on.y-2.5*s.u,long=foot-sy,lean2=0;s.line(WIRE2,s.
u,()=>[hx,foot,hx+d*long*Math.sin(lean2),foot-long*Math.cos(lean2)],q,DARK),s.carry(520,t=>lean2=1.57*t*t+.12*Math.sin(t*9)*(1-t))}end=null;{let tip2=[sx,sy];s.line(WIRE2,s.u,()=>tip2&&
[hx,roof2,lerp(hx,tip2[0],.55)-(tip2[0]-hx)*.3,lerp(roof2,tip2[1],.55)],q,DARK),s.line(WIRE2,s.u,()=>tip2&&[lerp(hx,tip2[0],.55)-(tip2[0]-hx)*.3,lerp(roof2,tip2[1],.55),...tip2],q,
DARK),s.carry(520,t=>tip2=[hx+(sx-hx)*(1-t)+Math.sin(t*11)*16*s.u*(1-t*.6),lerp(sy,roof2,t*t)]).then(()=>tip2=null)}await s.wait(600);let y0=p.y,[mx,my]=[p.x-d*15*c,y0-12*c],goal=fool?
fool.x+Math.sign(p.x-fool.x)*(fool.half+5*s.u):p.x-d*(p.half+9*s.u),loose=s.prop(p.pack.thing("cookie"),mx,my,"",{of:fool?[p,fool]:p});await s.carry(clamp((on.y-y0)/c*6.5,160,460),
t=>{p.y=lerp(y0,on.y,t*t),up=lerp(roof2,on.y-40*c,t),loose.at(mx,lerp(my,on.y-14*c,t*t))}),noise2("rolling",.6,goal);let cx=mx,rolling=!0,rolls=s.carry(clamp(Math.abs(goal-mx)*3,420,
1500),t=>{let k=1-(1-t)**2;cx=lerp(mx,goal,k),rolling=t<1,loose.at(lerp(mx,goal,k),lerp(on.y-14*c,on.y,Math.min(1,t*5))-Math.abs(Math.sin(t*Math.PI*3))*(1-t)*14*c,0,(goal-mx)/(5*c)*
k)});s.land(on,x),p.dir=-d,s.shake(4);let last=up;s.carry(260,t=>up=lerp(last,p.y-18*c,t)).then(()=>up=!1),s.react("ouch",{gap:160}),s.eyes=()=>rolling?cx:p.x,await s.play("egg-cut\
-end",{skip:!0,rate:1.35}),await s._(rolls),await s._(cuts);let look2=async(at4,what2)=>{s.eyes=()=>at4.x;for(let z of crowd())Math.abs(at4.x-z.pet.x)>4&&!z.doing&&face7(z.pet,at4),
await s.wait(120);s.react(what2,{most:3,who:at4})};if(fool){face7(p,fool),s.set(p.pick("quiet")),s.says(p,`${fool.name}!`);let points=g.do(async z=>{face7(z,fool),z.loop(z.pick("qu\
iet"))});await look2(fool,"blame"),await s._(points),noise2("sting",.9,fool.x),await s._(guest2.do(async z=>{face7(z,p),z.loop(z.pick("quiet")),await z.wait(700),noise2("cricket",.6,
z.x),await z.wait(1e3),z.pack.blamed?await shout2(z):(s.says(z,"Me?!",1300),await z.act("scared")),z.loop(z.pick("quiet"))})),await s.wait(300)}else{let stares=[z=>can(z,"stare")?"\
stare":can(z,"idle-front")?"idle-front":z.pick("quiet"),{stay:[20,76]}];face7(p,q),s.set(p.pick("quiet")),s.says(p,"?!"),await s.wait(1e3),g.do(async z=>z.loop(stares[0](z),stares[1])),
await s.wait(500),s.says(q,"It was YOU!",1700),noise2("knock",.7,q.x),await s.wait(900),s.set(stares[0](p),stares[1]),await s.wait(500),noise2("sting",.9);let up2=t=>p.size=q.size=
1+.35*t;s.risks.push(()=>up2(0)),await s.carry(180,t=>up2(ease(t))),await s.wait(900),noise2("cricket",.6),await s.wait(1500),await s.carry(320,t=>up2(1-ease(t)))}let tells=g.do(async z=>{
z.dir=-d,how.eats&&await z.over(500,t=>tail=.2*(1-t)),await z.play(can(z,how.tell)?how.tell:z.pick("hello"),{rate:1.35}),z.loop(z.pick("quiet"))},12e3);await s.wait(700),face7(p,q),
s.set(p.pick("quiet")),guest2?.do(z=>{face7(z,q),z.loop(z.pick("quiet"))}),await look2(q,"gotcha"),s.says(p,"?!"),await s._(tells);let caught=g.do(async z=>{face7(z,p),await z.act(
"scared"),z.dir=d,z.loop(z.pick("quiet"))});if(await s.wait(500),fool){s.wait(1300).then(()=>(s.eyes=()=>fool.x,s.react("laugh")));let laughs=s.wait(900).then(()=>s._(p.act("tickle")));
await s._(guest2.do(async z=>{z.dir=goal<z.x?-1:1,z.loop(z.pick("quiet")),z.pack.blamed&&z.play("snap"),await z.wait(260);let[i,j]=mouth(z);await z.over(140,t=>loose.at(lerp(goal,i,
t),lerp(on.y,j+4*c,hill(t/2)),0,0,1-t/2)),loose.away(0),noise2("crack",.6,i),s.burst(i,j,["#dba45c","#5a3420"],8,14*s.u,1.5*s.u),await z.wait(500),await z.act("thanks")})),await laughs}else{
p.dir=-d;let{eat}=p.pack.foods.find(f=>f.id==="cookie"),far=p.apart("cookie",eat);await s.carry(200,t=>loose.at(lerp(goal,p.x-d*far,t),on.y-hill(t)*10*c)),loose.away(0);let got=await s.
_(p.grab("cookie",eat));await s.play(eat,{item:"cookie",skip:got})}await s._(caught)}}};var COLOURS2=["#ff5f6d","#ffd45e","#5fd0c0","#c39bff","#7fd46a","#6cc4ec"],rnd6=(a,b)=>a+Math.random()*(b-a),poof2=(s,p)=>{if(p.pack.costume)for(let i=0;i<12;i++)s.bit(p.x+rnd6(-1,
1)*p.half,p.y-rnd6(.1,1)*p.high,{color:one(["#ffffff","#cfc8d4","#a59fae"]),size:rnd6(4,8)*s.u,to:[[rnd6(-14,14)*s.u,rnd6(-16,-4)*s.u,0]],ms:rnd6(350,650)})},WHOLE2=["party","heroe\
s","race"],BUSY2=["held","drop","thrown","secret","moment","group","danger","play"],Guest=class{constructor(pet,lead){this.pet=pet,this.list=[],this.rest=null,pet.go(async()=>{for(pet.
cast=lead;!this.over;){let fn2=this.list.shift();fn2?(this.doing=!0,await fn2(pet),this.doing=!1):(await pet.wait(60),await this.rest?.(pet))}await pet.back(),await pet.settle()},"\
group"),this.run=pet.run}get here(){return!this.pet.dead&&this.run===this.pet.run}do(fn2,most=9e3){let t0=now(),done=!1;return this.list.push(async p=>{await fn2(p),done=!0}),new Promise(
ok=>{let look2=()=>done||!this.here||now()-t0>most?ok():setTimeout(look2,50);look2()})}free(cut3=!1){this.over=!0;let stop=()=>{let p=this.pet;!this.here||!cut3&&!this.doing||p.go(
async()=>{await p.back(),await p.settle()})};cut3?stop():setTimeout(stop,5e3)}},GROUP={party:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)];s.every(430,()=>{let p=one(all2);s.burst(
p.x+rnd6(-60,60),p.y-p.high-rnd6(10,90),COLOURS2,14,60,s.u*2)});let kids=[-1,1].map(k=>{let at4=k<0?Math.min(...all2.map(p=>p.x-p.half)):Math.max(...all2.map(p=>p.x+p.half));return s.
little({x:s.inside(at4+k*14*s.u)})});for(let k of kids)k.rise().then(()=>k.alive&&k.set("happy"));s.every(700,()=>{let k=one(kids);k.alive&&!k.moves.length&&k.hop()});for(let g of l)
g.do(p=>p.loop(p.pick("party")));s.set(s.pet.pick("party")),await s.wait(7500);for(let p of all2)s.world.count(p,"party")},heroes:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)].sort(
(a,b)=>a.x-b.x),mid=s.pet.x;for(let p of all2)p.dir=p.x>mid?-1:1;s.shade(.35);let each=all2.map(async(p,i)=>{await s.wait(i*260);let g=l.find(q=>q.pet===p),show2=async q=>{poof2(s,
q),q.costume(q.pack.costume);let long=Math.min(...q.pack.states.hero.map(id3=>q.pack.total(id3)/q.pack.fps(id3)));await q.act("hero",long<1.6?{cycles:Math.ceil(2.6/long)}:{}),poof2(
s,q),q.costume()};await(g?g.do(show2,12e3):s._(show2(p)))});await s.all(each),s.shade(0);for(let p of all2)s.world.count(p,"heroes")},race:async(s,l)=>{let p0=s.pet,{x0,x1}=s.ground,
left2=p0.x-x0>x1-p0.x,d=left2?-1:1,u=s.u,all2=[p0,...l.map(g=>g.pet)].sort((a,b)=>b.high-a.high),n=all2.length,step2=clamp(Math.min(s.ground.y*.26,s.ground.y-all2[0].high*1.3)/n,0,
8*u),runs4=q=>q.pack.moves.run||q.pack.moves.walk,nose=new Map(all2.map(q=>[q,(q.dir=d,q.front(runs4(q).id,0))])),tail=Math.max(...all2.map(q=>q.half+nose.get(q))),from=(left2?x1:x0)+
d*tail,lean2=i=>d*(n-1-i)*step2*.9,goal=(left2?x0:x1)-d*Math.min((x1-x0)*.3,60*u+step2*n),tell=(p,fn2)=>{let g=l.find(q=>q.pet===p);return g?g.do(fn2,15e3):s._(fn2(p))},deep=step2*
(n-1)+3*u,track=s.box(x0,s.ground.y-deep,x1-x0,deep,"z-index:0;overflow:hidden").el.appendChild(el("div","pxm-track"));track.style.setProperty("--lane",step2+"px");for(let x of[from,
goal]){let e=track.appendChild(el("div","pxm-line"));e.style.transform=`skewX(${-d*42}deg)`,e.style.left=x-x0-1.5*u+"px",e.style.width=3*u+"px"}await s.all(all2.map((p,i)=>tell(p,async q=>{
q.row=i+1,q.over(700,t=>q.lane=-step2*(n-1-i)*t),await q.walk(from+lean2(i)-d*nose.get(q),"run"),q.dir=d,q.loop(q.idle())})));let bird=referee(s),cheat=cheater(all2,s),out=null;bird&&
await bird.come(from+d*34*u,s.ground.y-all2[0].high*1.15-10*u);for(let n2 of["3","2","1"]){if(n2==="1"&&cheat){let start=q=>from+lean2(all2.indexOf(q))-d*nose.get(q);await tell(cheat,
async q=>{let m=runs4(q);if(await q.stride(start(q)+d*80*u,{...m,rate:(m.rate||1)*2}),bird)return q.loop(q.pick("quiet"));await q.wait(700),await q.act(q.has("shout")?"shout":"fail\
ed",{rate:1.5})}),await bird?.foul(cheat,tell)?(out=cheat,tell(cheat,async q=>{let was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.walk(clamp(from-d*q.half*2,...q.range())),q.dir=
d,q.loop(sulks(q))})):await tell(cheat,async q=>{await q.stride(start(q),{...q.pack.moves.walk,rate:2}),q.dir=d,q.loop(q.idle())})}bird?s.says({x:bird.x,y:bird.y-12*u},n2,540):s.bit(
(x0+x1)/2,s.ground.y-p0.high*1.4,{text:n2,color:"#ffd45e",size:34,to:[[0,-8,1],[0,-26,0]],ms:700}),await s.wait(600)}let first=null,last=null,behind=0,falls=Math.random()<.35?one(all2.
filter(q=>q!==out&&q.has("slip"))):null;await s.all(all2.filter(q=>q!==out).map(p=>tell(p,async q=>{let m=runs4(q),speed=m.speed*q.pack.fps(m.id)*(m.rate||1),pace={...m,rate:(m.rate||
1)*(rnd6(62,82)+clamp((speed-70)*.1,-5,5))/speed},end=goal+lean2(all2.indexOf(q))-d*nose.get(q);q===falls&&(await q.stride(lerp(q.x,end,rnd6(.35,.65)),pace),await q.act("slip",{rate:1.7})),
await q.stride(end,pace),first||s.burst(goal,q.y-q.high,COLOURS2,22,80,s.u*2),first||=q,last&&(behind+=(last.half+q.half)*.85),last=q;let mine=clamp((left2?x0:x1)-d*(first.half+behind),
...q.range()),was=q.lane;q.over(500,t=>q.lane=was*(1-t)),await q.stride(mine,runs4(q)),q.dir=-d,q.loop(q===first?q.pick("party"):q.idle())}))),track.classList.add("pxm-gone"),await s.
all([s.wait(1300),bird?.leave()]),first&&s.world.count(first,"won")},snow:async(s,l)=>{let all2=[s.pet,...l.map(g=>g.pet)],tell=(p,fn2)=>{let g=l.find(q=>q.pet===p);g?g.do(fn2):fn2(
p)};for(let i=0;i<9;i++){let p=all2[i%all2.length],q=one(all2.filter(x=>x!==p)),d=Math.sign(q.x-p.x)||1,a=[p.x+d*p.half*.7,p.y-p.high*.55],b=[q.x+rnd6(-8,8),q.y-q.pack.body.h*q.cell*
rnd6(.4,.8)];tell(p,x=>{x.dir=d,x.loop(x.pick("kick"))}),await s.wait(260),s.bit(...a,{color:"#f3f6ff",size:5*s.u,ms:460,to:Array.from({length:8},(_,k)=>{let t=(k+1)/8;return[(b[0]-
a[0])*t,(b[1]-a[1])*t-60*hill(t)]})}),await s.wait(460),s.burst(...b,["#fff","#dbe8f4"],9,36,2*s.u);let x0=q.x;tell(q,x=>{x.dir=-d,x.loop(x.pick(i>5?"tickle":"scared")),x.over(160,
t=>{x.x=clamp(x0+d*5*s.u*t,...x.range())})}),await s.wait(320)}for(let g of l)g.do(p=>p.loop(p.pick("tickle")));await s.play(s.pet.pick("tickle"))}},SCENES={...PRANKS,...PLAYS2,...PESKY,
...MISCHIEF,...HOUSECALLS,...NESTS},KIND={anyone:()=>!0,everybody:()=>!0,"one-that-flies":p=>!!p.pack.moves.fly,"one-that-hangs":p=>!!p.pack.hang,"a-heavy-one":p=>(p.pack.heavy||0)>
0,"a-light-one":p=>!p.pack.heavy},brought=packs3=>new Map(packs3.flatMap(pack=>(pack.scenes||[]).map(x=>{let mine=p=>p.pack.id===pack.id,fits2=p=>!mine(p)&&(KIND[x.with]?.(p)??p.pack.
id===x.with),theirs=x.starts==="them",several=x.with==="everybody",may=(me,q)=>!me.world||(!x.only||me.world.together.tie(me.id,q.id)===x.only)&&(!x.if||pack.ok(x.if,me,q));return[
`${pack.id}:${x.id}`,{name:x.name,often:x.often,mood:x.mood??0,several,lead:theirs?fits2:mine,with:(q,lead)=>theirs?mine(q)&&may(q,lead):fits2(q)&&may(lead,q),play:async(s,who2)=>{
let them=several?who2:s.invite(!0,who2)[0];them&&await(theirs?x.play(s,them,s.pet):x.play(s,void 0,them))}}]}))),MOODS={party:1,heroes:1,snow:1,campfire:2,tower:1,lullaby:1,chase:-2,
wake:-2,fish:-2,squatter:-1},LONGEST2=75e3,NEAR2=380,TRY=.4,pickBy=(l,weight)=>{let n=Math.random()*l.reduce((sum,x)=>sum+weight(x),0);return l.find(x=>(n-=weight(x))<0)??l[0]},Together=class{book=new Map;constructor(world){
this.world=world,this.dangers=new Set,this.ice=new Ice(world),this.brought=brought(world.packs),this.score=new Map}know(){this.brought=brought(this.world.packs)}scene(id3){return SCENES[id3]||
this.brought.get(id3)}nameOf(id3){return this.brought.get(id3)?.name}others(lead,asked=!1){let w=this.world;return w.pets.filter(p=>p!==lead&&!p.held&&!p.air&&!p.silent&&p.status===
"idle"&&w.standing(p).some(s=>s.key===lead.key)&&(asked?!["held","drop","thrown"].includes(p.busy):!BUSY2.includes(p.busy)&&!p.asleep&&p.key===lead.key))}get choices(){let s=this.world.
settings;return Object.keys(GROUP).filter(k=>k!=="snow"||s.season&&isWinter(new Date))}scenes(ids2=this.world.pets.map(p=>p.id)){return ids2.length<2?[]:[...this.choices,...Object.
keys(SCENES),...this.brought.keys(),"steal"].filter(id3=>GROUP[id3]||this.possible(id3,ids2))}tie(a,b){let n=bondOf(this.world.save,pair(a,b));return n>=FRIENDS?"friends":n<=RIVALS?
"rivals":""}mood(p,q){return bondOf(this.world.save,pair(p.id,q.id))}bond(p,q,n){if(!n||p===q)return;let w=this.world,k=pair(p.id,q.id),was=bondOf(w.save,k),is=clamp(was+n,-BOND,BOND)||
(k in BORN?Math.sign(n):0);if(is?w.save.bonds[k]=is:delete w.save.bonds[k],is>=FRIENDS&&was<FRIENDS)for(let x of[p,q])w.count(x,"friend");w.store()}after(id3,lead,pets){let n=this.
scene(id3)?.mood??MOODS[id3]??0;for(let q of pets)this.bond(lead,q,n),n<0&&this.tricked(lead)}tricked(p){this.score.set(p.id,(this.score.get(p.id)||0)+1),this.last=p.id}culprit(){let l=this.
world.pets,worst=p=>(this.score.get(p.id)?1e3+(p.id===this.last?1e3:0):0)+(p.pack.pranks?.chase?100:0)+l.length-l.indexOf(p);return l.reduce((a,b)=>worst(b)>worst(a)?b:a,l[0])}even(q){
this.score.delete(q.id)}any(lead){let l=this.others(lead),{odds}=this.world;if(!l.length||odds.lead===lead.id)return!1;let can2=id4=>this.ready(id4,lead),close=l.some(q=>this.mood(
lead,q)>=FRIENDS),sour=l.some(q=>this.mood(lead,q)<=RIVALS),fed=l.some(q=>q===this.culprit()&&(this.score.get(q.id)||0)>=2),wish=[...Object.entries(lead.pack.pranks||{}).map(([id4,
k])=>[id4,id4==="wake"?0:k*4]),["revenge",fed?30:0],["share",close?8:sour?5:2],["sit",close?8:0],["huff",sour?8:0],...["hide","goal","copy","band","photo","yawn"].map(id4=>[id4,3]),
...["behind","shove"].map(id4=>[id4,sour?6:2]),["ice",3],["carol",isChristmas(new Date)&&this.world.settings.season?9:0],...[...this.brought].map(([id4,x])=>[id4,x.lead(lead)?x.often*
2:0])].filter(([id4,k])=>k>0&&can2(id4));wish.push(["",5],...this.choices.filter(id4=>!WHOLE2.includes(id4)||can2(id4)).map(id4=>[id4,2]));let[id3]=pickBy(odds.fresh("scene:",wish,
x=>x[0]),x=>x[1]);return id3?this.play(id3,lead):this.world.meet(),this.world.pets.some(p=>p.busy&&(p===lead||!id3&&l.includes(p)))?(odds.lead=lead.id,odds.took("scene","scene:"+id3),
!0):!1}rouse(lead){return!lead.pack.pranks?.wake||this.world.odds.t<(this.roused||0)||!this.ready("wake",lead)?!1:(this.roused=this.world.odds.t+WAKE.minutes*60*this.world.odds.busy,
Math.random()<WAKE.chance&&this.play("wake",lead),lead.busy==="group")}ready(id3,lead,asked=!1){if(id3==="steal")return this.world.pets.length>1;let make=this.scene(id3);return(make?.
whole||WHOLE2.includes(id3))&&!asked&&this.world.pets.some(p=>p.air||BUSY2.includes(p.busy))?!1:make?(lead?[lead]:this.world.pets).some(p=>!p.held&&make.lead(p)&&this.partners(id3,
p,asked).length>0):!!GROUP[id3]&&!!lead&&this.others(lead,asked).length>0}possible(id3,ids2){if(id3==="steal")return ids2.length>1;let make=this.scene(id3),l=this.world.packs.filter(
p=>ids2.includes(p.id)).map(pack=>({pack}));return l.some(p=>make.lead(p)&&l.some(q=>q!==p&&(!make.with||make.with(q,p))))}partners(id3,lead,asked){let make=this.scene(id3),picked=make.
pick?.(lead);return picked?picked.filter(p=>!p.held&&!p.air&&p.status==="idle"):(make.sleepers&&!asked?this.asleep(lead):this.others(lead,asked)).filter(p=>!make.with||make.with(p,
lead))}asleep(lead){return this.world.pets.filter(p=>p!==lead&&p.asleep&&!p.roof&&!p.held&&p.key===lead.key)}play(id3,lead,asked=!1){if(id3==="steal")return this.steal(lead,asked);
if(this.scene(id3))return this.prank(id3,lead,asked);!GROUP[id3]||this.world.still||!lead||lead.go(async()=>{await lead.down(),lead.cast=lead;let s=lead.scene=new Scene(lead);s.asked=
asked;let l=WHOLE2.includes(id3)?await this.everybody(s):s.invite(asked);l.length&&(await s.gather(l),await s._(Promise.race([GROUP[id3](s,l),s.wait(LONGEST2)])),this.after(id3,lead,
l.map(g=>g.pet)),lead.scene.close(),await lead.settle())},"group")}start(id3,lead){this.play(id3,GROUP[id3]||this.scene(id3)&&this.ready(id3,lead,!0)?lead:null,!0)}prank(id3,lead,asked=!1){
lead||=one(this.world.pets.filter(p=>this.ready(id3,p,asked))),!(!lead||this.world.still||!this.ready(id3,lead,asked))&&lead.go(async()=>{await lead.down(),lead.cast=lead,await this.
act(id3,lead.scene=new Scene(lead),asked),lead.scene?.close(),await lead.settle()},"group")}async act(id3,s,asked){let make=this.scene(id3);s.asked=asked,make.whole&&(asked=!0,await this.
land(s));let l=this.partners(id3,s.pet,asked);if(!l.length)return;let n=make.mood??MOODS[id3]??0,who2=make.several?s.invite(asked):pickBy(l,q=>Math.max(1,6+Math.sign(n)*this.mood(s.
pet,q)));await s._(Promise.race([make.play(s,who2),s.wait(LONGEST2)])),this.after(id3,s.pet,make.several?who2.map(g=>g.pet).filter(q=>!make.with||make.with(q,s.pet)):[who2])}async land(s){
this.hush=s;let up=p=>p!==s.pet&&(p.air||["held","drop","thrown"].includes(p.busy));for(let i=0;i<30&&this.world.pets.some(up);i++)await s.wait(100)}async everybody(s){return await this.
land(s),s.invite(!0)}guests(lead,asked,only2){return this.others(lead,asked).filter(p=>!only2||p===only2).map(p=>new Guest(p,lead))}stage(lead,wide2){let here=lead.ground,size2=s=>s.
x1-s.x0;if(size2(here)>=wide2*.9)return here;let l=this.world.reach(lead).filter(s=>!s.hang&&!s.high&&size2(s)>size2(here));return l.filter(s=>size2(s)>=wide2*.9).sort((a,b)=>Math.
abs(a.y-here.y)-Math.abs(b.y-here.y))[0]||l.sort((a,b)=>size2(b)-size2(a))[0]||here}async gather(stage2,guests,free2=0,edge2=0){let lead=stage2.pet,all2=[lead,...guests.map(g=>g.pet)].
sort((a,b)=>a.x-b.x),wide2=all2.reduce((n,p)=>n+p.half*2.7,free2+Math.abs(edge2)),s=this.stage(lead,wide2),k=Math.min(1,(s.x1-s.x0)/wide2),x=clamp(lead.x-wide2*k/2,s.x0,Math.max(s.
x0,s.x1-wide2*k));edge2<0&&(x-=edge2*k);let spots2=new Map;for(let p of all2)spots2.set(p,x+p.half*1.35*k),x+=(p.half*2.7+(p===lead?free2:0))*k;let mid=(s.x0+s.x1)/2,go=async p=>{let to=spots2.
get(p);p.key!==s.key?await p.jump(s,to):await p.walk(to,"run"),p.dir=p===lead?to>mid?-1:1:to>spots2.get(lead)?-1:1,p.loop(p.idle())};await stage2.all([go(lead),...guests.map(g=>g.do(
go))])}onStage(p,stage2){let w=this.world;w.still||this.others(p).filter(q=>Math.abs(q.x-p.x)<NEAR2*w.unit+p.half+q.half).forEach((q,i)=>{(this.inMiddle(q)||Math.random()<.85)&&setTimeout(
()=>this.watch(q,p,stage2),700+i*350+Math.random()*400)})}gape(p){let w=this.world;if(!w.still)for(let q of w.pets)q===p||q.busy||q.asleep||q.held||q.air||q.silent||q.roof||q.status!==
"idle"||Math.abs(q.x-p.x)>NEAR2*w.unit+p.half+q.half||q.go(async()=>{q.dir=p.x<q.x?-1:1,q.loop(q.pick("quiet")),await q.wait(300+Math.random()*500),await q.act(this.mood(q,p)<=RIVALS||
Math.random()<.4?"tickle":"scared")},"watch")}show(q){return shows(this.world.pets).find(s=>s.pet.key===q.key&&!s.pet.gone)}inMiddle(q){let s=this.show(q);if(!s||s.passes||showOf(q))
return;let pets=this.world.pets,[x0,x1]=q.range(),[a,b]=middle(s,pets),out=outside(q,[a,b],[x0,x1]);if(out===void 0)return;let d=out<(a+b)/2?-1:1,free2=x=>pets.every(o=>o===q||o.gone||
o.key!==q.key||showOf(o)&&o!==s.apart||Math.abs(o.bound-x)>(o.half+q.half)*.9);for(let x=out;x>=x0&&x<=x1;x+=d*8*this.world.unit)if(free2(x))return x;return out}seat(q,p){let room2=p.
pack.W/2*p.cell*.9+q.half,[a,b]=q.range(),side=q.x<p.x?-1:1,free2=x=>this.world.pets.every(o=>o===q||o===p||o.gone||o.key!==q.key||Math.abs(o.bound-x)>(showOf(o)?wide(o)+q.half:(o.
half+q.half)*.85));return Math.abs(q.x-p.x)>=room2-4&&free2(q.x)?q.x:[side,-side].flatMap(k=>Array.from({length:12},(_,i)=>p.x+k*(room2+i*24*this.world.unit))).filter(x=>x>=a&&x<=b).
find(free2)??q.x}watch(q,p,stage2){if(!stage2.open||!this.others(p).includes(q))return;let like=p.pack.crowd?.[stage2.secret?.id],mood=this.mood(q,p),look2=()=>{!p.gone&&Math.abs(p.
x-q.x)>8&&(q.dir=p.x<q.x?-1:1)};q.go(async()=>{let to=this.seat(q,p);Math.abs(to-q.x)>4&&await q.walk(to),look2(),q.loop(q.pick(like==="dance"?"party":"quiet"));let mine=q.reaction(
"secret",p,stage2.secret?.id);mine&&await q.respond(mine,p);let t0=now(),there=()=>stage2.open&&now()-t0<2e4,next=t0+1500+Math.random()*1500;for(;there();){await q.wait(200);let out=this.
inMiddle(q);out!==void 0&&(await q.walk(out),q.loop(q.pick(like==="dance"?"party":"quiet"))),look2(),!(now()<next||like==="dance")&&(next=now()+3500+Math.random()*3e3,await q.act(like===
"laugh"?"tickle":like==="scared"?"scared":"meet"),q.loop(q.pick("quiet")))}look2(),!p.gone&&mood<=RIVALS?await q.act(q.pack.states.snubbed?"snubbed":"failed"):await q.act(like==="s\
cared"?one(["scared","waking"]):like==="laugh"?"tickle":one(["done","tickle","thanks"])),mood>RIVALS&&Math.random()<.3&&this.bond(q,p,1);let own2=q.pack.copies?.[`${p.id}:${stage2.
secret?.id}`];own2&&Math.random()<TRY&&await q.play(own2),await q.back()},"watch")}turns(p,egg2,asked=!1){if(egg2.on||egg2.byHand||this.world.still||p.roof)return[];let drawn3=egg2.
like||!egg2.play||typeof egg2.play=="string",l=this.others(p,asked);return(egg2.stolen?l.filter(q=>KIND[egg2.stolen.by]?.(q)??q.pack.id===egg2.stolen.by).map(q=>({id:"own",egg:egg2,
by:q,often:egg2.stolen.often})):[]).concat(Object.entries(TWISTS).flatMap(([id3,t])=>(t.for?t.for.includes(`${p.id}:${egg2.id}`):drawn3)?l.filter(q=>!t.by||t.by(q)).map(q=>({id:id3,
egg:egg2,by:q,often:t.for?1:.1})):[]))}showing(p){return this.world.pets.some(q=>q!==p&&q.busy==="secret"&&q.key===p.key&&Math.abs(q.x-p.x)<NEAR2*1.5*this.world.unit+p.half+q.half)}turn(p,eggs){
let{odds}=this.world;if(!odds.due("steal"))return null;let l=eggs.flatMap(egg2=>this.turns(p,egg2)),others=l.filter(x2=>x2.by.id!==this.thief),x=this.whose(p,others.length?others:l);
return x?(this.thief=x.by.id,odds.took("steal"),x):null}chance(p,egg2){let l=this.turns(p,egg2);return l.length&&Math.random()<=TRY*Math.max(...l.map(x=>x.often))?this.whose(p,l):null}whose(p,l){
return l.length&&pickBy(l,x=>x.often*(2-Math.sign(this.mood(p,x.by))))}async twist(stage2,{id:id3,egg:egg2,by}){let p=stage2.pet,how=id3==="own"?egg2.stolen:TWISTS[id3],[g]=stage2.
invite(!0,by);if(!g)return!1;p.cast=p,stage2.thief=by;let[a,b]=p.range(),others=this.world.pets.filter(q=>q!==p&&q!==by&&!q.gone&&q.on===p.key),wide2=Math.min(p.half+by.half*2+34*this.
world.unit,(b-a-others.reduce((n,q)=>n+q.half*2,0))/2);return wide2>p.half&&aside(stage2,p.x-wide2,p.x+wide2),id3==="own"&&stage2.enter(by),await stage2._(Promise.race([how.play(stage2,
g,egg2.like||egg2.play||egg2.id),stage2.wait(LONGEST2)])),this.world.count(by,"stage"),how.nice||(this.bond(p,by,-1),this.tricked(by)),!0}steal(star,asked=!0){let l=this.world.pets.
filter(p=>(!star||p===star)&&!p.held).flatMap(p=>p.pack.secrets.filter(egg2=>!p.muted(egg2.id)).flatMap(egg2=>this.turns(p,egg2,asked).map(x2=>({...x2,star:p}))));if(!l.length)return;
let kinds=[...new Set(l.map(x2=>x2.id))],kind=one(kinds.filter(k=>k!==this.stole))||kinds[0],x=one(l.filter(y=>y.id===kind));this.stole=kind,x.star.secret(x.egg.id,x)}danger({from,
surface,x,half,luck=.35}){let h={from,surface,at:x,half,luck,x:x(),v:0,dir:0,on:!0,t:now(),seen:new Set};return this.dangers.add(h),()=>{h.on=!1,this.dangers.delete(h)}}step(t){let w=this.
world;this.ice.step(t);for(let h of this.dangers){let x=h.at(),dt=(t-h.t)/1e3;if(!(!Number.isFinite(x)||dt<=0)&&(h.v=h.v*.7+.3*(x-h.x)/dt,h.x=x,h.t=t,!(Math.abs(h.v)<30))){h.dir=Math.
sign(h.v);for(let l of w.littles)!l.lift&&!l.leaving&&!h.seen.has(l)&&Math.abs(l.x-x)<h.half*1.6&&!l.scene&&(h.seen.add(l),l.hop(h.half*2.2));for(let q of w.things.set)q.surface===
h.surface&&!h.seen.has(q)&&Math.abs(q.x-x)<h.half&&(h.seen.add(q),w.things.kick(q,h.dir*rnd6(120,420),rnd6(380,620)));for(let p of w.pets){let far=(p.x-x)*h.dir-h.half-p.half;p===h.
from||h.seen.has(p)||p.key!==h.surface||p.roof||p.held||p.air||p.silent||far<-h.half||["held","drop","thrown","secret","group"].includes(p.busy)||(h.seen.add(p),p.go(async()=>{await this.
dodge(p,h),await p.back()},"danger"))}}}}async dodge(p,h){let u=this.world.unit,P=p.pack,far=()=>(p.x-h.x)*h.dir-h.half-p.half*.8,close=()=>!h.on||far()<Math.max(6*u,Math.abs(h.v)*
.12);p.hush(),p.dir=-h.dir,p.loop(p.pick("scared"));let nerve=rnd6(50,130)*u;if(await p.every(()=>!h.on||far()<nerve),h.on){let m=P.moves.flee||P.moves.run||P.moves.walk,end=()=>p.
range()[h.dir>0?1:0];Math.abs(end()-p.x)>12&&(p.dir=h.dir,p.loop(m.id,{rate:m.rate}),await p.each(n=>{let left2=end()-p.x;return p.x+=Math.sign(left2)*Math.min(Math.abs(left2),m.speed*
p.cell*Math.min(n,4)),close()||Math.abs(end()-p.x)<1}),close()||(p.dir=-h.dir,p.loop(p.pick("scared")))),await p.every(close)}if(h.on){if(Math.random()<h.luck){await this.bowl(p,h.
dir);return}await this.over(p,h),p.dir=h.dir,await p.act("meet")}}async over(p,h){let u=this.world.unit,y=p.y,ms=clamp((h.half+p.half)*2/Math.max(120,Math.abs(h.v))*1e3+200,520,1300),
high=h.half*2+16*u,key=p.key;p.air=!0,p.on="",p.loop(p.flies?p.pack.moves.fly.id:p.pick("air")),await p.over(ms,t=>{p.y=y-high*Math.min(1,hill(t)*1.25)}),p.land(this.world.surface(
key)||p.fallback(),p.x),await p.touch()}async bowl(p,dir){let u=this.world.unit,x0=p.x,flat=p.pack.states.flat&&Math.random()<.5;p.dir=-dir,flat||p.over(520,t=>{p.x=clamp(x0+dir*34*
u*ease(t),...p.range())}),await p.act(flat?"flat":p.pack.states.faint?"faint":"failed"),this.world.count(p,"bowled"),!(flat||!p.pack.states.faint)&&(await p.wait(rnd6(700,1800)),await p.
act("revive"))}fiddle(p,t){if(!t.live||t.by)return;let w=this.world,owner=t.pet,free2=q=>!q.dead&&!BUSY2.includes(q.busy)&&!q.asleep&&!q.held&&!q.air&&!q.roof&&q.status==="idle"&&q.
key===t.surface;p.go(async()=>{let s=w.surface(t.surface);await p.down(),s&&p.key!==s.key&&await p.jump(s);let side=p.x<t.x?-1:1;if(await p.walk(t.x+side*(p.half+4*w.unit)),!(!t.live||
t.by))if(p.dir=t.x>p.x?1:-1,Math.random()<(p.pack.steals??.3))await this.grab(p,t,owner,free2);else{let to=free2(owner)&&owner!==p&&Math.sign(owner.x-t.x)||p.dir;if(to!==p.dir&&(await p.
walk(t.x-to*(p.half+4*w.unit)),p.dir=to),!t.live)return;let kick=p.act("kick",{rate:1.4});await p.wait(220);let far=owner!==p&&owner.key===t.surface?Math.abs(owner.x-t.x):rnd6(80,200);
w.things.kick(t,to*clamp(far*1.5,120,620),rnd6(380,520)),await kick,owner!==p&&free2(owner)&&t.live&&owner.use(t)}})}async grab(p,t,owner,free2){this.bond(p,owner,-1);let w=this.world,
item=borrow(p.pack,t.pet.pack,t.thing.id,t.dress);if(item){let side=p.x<t.x?-1:1,[l,r]=p.range(),far=p.apart(t.pet.pack===p.pack?t.thing.id:"gift"),there=k2=>t.x+k2*far,fits2=k2=>there(
k2)>=l&&there(k2)<=r,same2=k2=>(p.pack.turn==="flip"&&-k2!==p.pack.faces)==!!t.flip,k=[-1,1].sort((a2,b2)=>fits2(b2)-fits2(a2)||same2(b2)-same2(a2)||(b2===side)-(a2===side))[0];if(await p.
walk(there(k)),!t.live||t.by)return;p.dir=-k}let[a,b]=p.range(),to=p.x-a>b-p.x?a:b,chased=owner!==p&&free2(owner);t.by=p,w.things.set.delete(t),w.things.set.add(t),p.hush(),item&&(t.
drawn=item,await p.act("take",{item,rate:1.5}),p.item=item);let caught=!1;chased&&owner.go(async()=>{owner.dir=Math.sign(p.x-owner.x)||1,await owner.act("scared",{rate:1.5});let m2=owner.
pack.moves.run||owner.pack.moves.walk;owner.loop(m2.id,{rate:(m2.rate||1)*1.25}),await owner.each(n=>{let d=p.x-owner.x,gap=(owner.half+p.half)*.9;return owner.dir=Math.sign(d)||1,
Math.abs(d)<=gap+1||t.by!==p?!0:(owner.x=clamp(owner.x+owner.dir*Math.min(Math.abs(d)-gap,m2.speed*owner.cell*1.25*Math.min(n,4)),...owner.range()),owner.x===owner.range()[owner.dir>
0?1:0])}),caught=!0,await owner.wait(500),t.live&&owner.use(t)});let{sneak,run:run2,walk,carry}=p.pack.moves,m=item?carry:sneak||walk;await p.stride(to,chased?item?{...carry,rate:2}:
run2||m:m),item&&p.loop(carry.id,{item,rate:.01});for(let i=0;chased&&i<40&&!caught;i++)await p.wait(100);item&&!caught&&await p.act("give",{item,rate:1.3}),this.put(t,item&&!caught),
await p.act(caught?"scared":"tickle")}put(t,down2){let p=t.by;if(!p)return;let[x,y]=t.drawn?holds(p):mouth(p);t.by=null,t.surface=p.shelf().key,t.x=down2?p.x+p.dir*p.laid(t.pet.pack===
p.pack?t.thing.id:"gift"):x,t.alt=down2?0:Math.max(1,p.y-y-t.h*this.world.unit/2),t.v=0,t.drawn&&(p.player.opts.item===t.drawn&&(p.player.opts={...p.player.opts,item:"nothing"},p.player.
redraw=!0),p.item===t.drawn&&(p.item=null),!down2&&lies(p.pack,t.thing.id)&&!this.world.still&&t.c.animate?.([{rotate:p.dir*90+"deg"},{rotate:"0deg"}],{duration:220,easing:"ease-in"}),
t.drawn="")}};var RISE=150,LONG=48,hump=(x,high)=>Math.round(high*(.5+.5*Math.sin(x/LONG*2*Math.PI)*.7+.15*Math.sin(x/LONG*6*Math.PI))),DEPTHS=["#7cc4ee6e","#5aa6e472","#3f86d478","#2f6bbe80","#\
25549f88"],Water=class{constructor(world,star){Object.assign(this,{world,star,swims:new Map,line:world.layer.clientHeight,open:!0,t:0,way:null}),this.parts=["pxm-back","pxm-front"].
map(c=>el("canvas",`pxm-extra ${c}`,world.layer)),this.bits=new Set,this.draw()}get high(){return this.world.layer.clientHeight}get top(){let u=this.world.unit;return this.high-clamp(
this.high*.28,24*u,74*u)}draw(){let u=this.world.unit,w=Math.ceil(this.world.layer.clientWidth/u)+LONG*2,h=Math.ceil((this.high-this.top)/u)+10;this.size=[this.world.layer.clientWidth,
this.high,u].join(),this.parts.forEach((c,back2)=>{let front=back2===1;c.width=w,c.height=front?h:8,c.style.width=w*u+"px";let g=c.getContext("2d"),dot=(x,y,color,a=1,b=1)=>{g.fillStyle=
color,g.fillRect(x,y,a,b)};for(let x=0;x<w;x++){let y=5-hump(front?x:x+LONG/2,front?4:5);if(!front){dot(x,y,"#c9ecfb99"),dot(x,y+1,"#6fb3e688",1,7-y);continue}dot(x,y,"#e9f9ffee"),
dot(x,y+1,"#a5dcf6b0");for(let q=y+2;q<h;q++){let at4=(q-y)/(h-8)*DEPTHS.length,fray=[0,.5,.75,.25][x%2+2*(q%2)];dot(x,q,DEPTHS[clamp(Math.floor(at4+(fray-.4)*.45),0,DEPTHS.length-
1)])}[9,10,11,30,31].includes(x%LONG)&&dot(x,y+5+(x%LONG>20?4:0),"#d6f3ff66")}})}to(line3,ms){return new Promise(ok=>{this.way?.ok(),this.way={from:this.line,to:line3,t0:now(),ms:this.
world.still?1:ms,ok}})}rise(ms=2800){return this.to(this.top,ms)}async drain(ms=2400){this.ebbs=!0,await this.to(this.high+8*this.world.unit,ms),this.end()}end(){if(this.open){this.
open=!1,this.way?.ok();for(let e of[...this.parts,...this.bits])e.remove();this.world.water===this&&(this.world.water=null);for(let p of[...this.swims.keys()])this.dry(p)}}has(p){return this.
swims.has(p)}holds(p){return this.open&&!!this.swims.get(p)?.up}how(p){return{id:p.pack.swim?.sinks?"":p.pack.moves.walk.id,deep:p.pack.body.h*.2,...p.pack.swim}}floor(p,at4){let w=this.
world;return w.surface(at4.key)||w.surface("floor")}join(p){let how=this.how(p),at4={key:p.key,how,up:!how.sinks,bob:Math.random()*6,way:Math.random()<.5?-1:1,next:0};this.swims.set(
p,at4),p!==this.star&&this.swim(p,at4,!0),at4.up&&(p.air=!0,p.on="")}swim(p,at4,first){p.go(async()=>{first&&at4.how.say&&p.say(at4.how.say,null,3200),p.loop(at4.how.sinks?at4.how.
id||p.pick("quiet"):at4.how.id,{shadow:!!at4.how.sinks}),await p.every(()=>!this.swims.has(p));let after2=at4.how.after||"tickle";await(p.pack.states[after2]?p.act(after2):p.play(after2)),
await p.back()},"swim")}dry(p){let at4=this.swims.get(p);this.swims.delete(p),at4?.up&&p.air&&!p.held&&p.land(this.floor(p,at4),p.x)}step(dt){let w=this.world,u=w.unit;if(this.t+=dt,
this.size!==[w.layer.clientWidth,this.high,u].join()&&(this.draw(),this.way&&!this.ebbs?this.way.to=this.top:this.way||(this.line=this.top)),this.way){let{from,to,t0,ms,ok}=this.way,
k=Math.min(1,(now()-t0)/ms);this.line=lerp(from,to,ease(k)),k===1&&(this.way=null,ok())}if(this.open){this.parts.forEach((c,front)=>{let run2=this.t*(front?11:-7)%LONG-LONG;c.style.
transform=`translate(${crisp((front?run2:run2+LONG/2-LONG/2)*u)}px,${crisp(this.line-(front?5:7)*u)}px)`});for(let p of[...w.pets])this.carry(p,dt,u);for(let p of this.swims.keys())
w.pets.includes(p)||this.swims.delete(p);for(let t of w.things.set){let s=!t.by&&w.surface(t.surface);s&&s.y-this.line>5*u&&(t.alt=Math.max(t.alt>0&&t.alt<1?1:t.alt,Math.min(s.y-this.
line-5*u,t.alt+RISE*u*dt)),t.v=0)}for(let l of w.littles){let s=w.surface(l.surface),up=s?s.y-this.line-6*u:0;l.leaving||up<=0&&!l.wet||(l.wet=up>0,l.lift=Math.max(0,Math.min(up+Math.
sin(this.t*3+l.x)*u,l.lift+RISE*u*dt)),l.wet||(l.lift=0))}}}carry(p,dt,u){let at4=this.swims.get(p);if(!at4){if(p.held||p.air||p.gone||p.silent||p.sink||p.side||p.roof||!p.on)return;
let{sinks,deep}=this.how(p);p.y-this.line>(sinks?p.pack.body.h*.6:deep)*p.cell&&this.join(p);return}if(p.held||p.gone||p.side){this.swims.delete(p);return}let s=this.floor(p,at4);if(at4.
how.sinks){if(p.y-this.line<p.pack.body.h*.5*p.cell)return this.dry(p);this.t>at4.next&&(at4.next=this.t+.25+Math.random()*.9,this.bubble(p.x+(Math.random()-.5)*p.half,p.y-p.pack.body.
h*p.cell*.55,u))}else{let bob=Math.sin(this.t*2.6+at4.bob)*1.4*u,want=this.line+at4.how.deep*p.cell+bob;if(p.y=p.y>want?Math.max(want,p.y-RISE*u*dt):Math.min(want,s.y),this.line+at4.
how.deep*p.cell>=s.y)return this.dry(p);if(p.busy==="swim"&&p.player.id===at4.how.id){let[a,b]=p.range(s);(p.x<=a+2||p.x>=b-2)&&(at4.way=p.x<=a+2?1:-1);for(let q of this.swims.keys())
q!==p&&this.swims.get(q).up&&Math.abs(q.x-p.x)<(p.half+q.half)*1.15&&(at4.way=Math.sign(p.x-q.x)||at4.way);p.dir=at4.way,p.x=clamp(p.x+at4.way*13*u*dt,a,b)}}!p.busy&&p!==this.star&&
this.swim(p,at4)}bubble(x,y,u){let e=el("div","pxm-extra",this.world.layer),size2=(Math.random()<.4?3:2)*u,far=Math.max(0,y-this.line-3*u);e.style.cssText=`width:${size2}px;height:${size2}\
px;box-sizing:border-box;border:${u}px solid #e6f8ff;background:#9fd8f566`,this.bits.add(e),e.animate([0,.25,.5,.75,1].map((k,i)=>({transform:`translate(${crisp(x+(i%2?2:-2)*u)}px,${crisp(
y-far*k)}px)`})),{duration:500+far*7,easing:"linear"}).onfinish=()=>{this.bits.delete(e),e.remove()}}};var WATCHES={notice:["meet","!"],warn:["hello","$!"],ouch:["scared"],blame:["snubbed","Again?"],gotcha:["meet","Aha!"],laugh:["tickle"]},Scene=class{constructor(pet){this.pet=pet,this.
world=pet.world,this.run=pet.run,this.open=!0,this.parts=new Set,this.extras=new Set,this.guests=[],this.crowd=new Set,this.thief=null,this.eyes=()=>pet.x,this.apart=null,this.risks=
[],this.steps=new Set,this.timers=new Set}get still(){return this.world.still}get u(){return this.world.unit}get w(){return this.world.layer.clientWidth}get h(){return this.world.layer.
clientHeight}get ground(){return this.pet.ground}get busy(){return!!(this.parts.size||this.extras.size||this.guests.length||this.steps.size||this.risks.length)}found(){}used(){this.
pet.holding=null}_(p){return Promise.resolve(p).then(v=>this.open?v:NEVER)}all(list3){return this._(Promise.all(list3))}wait(ms){return this._(new Promise(ok=>setTimeout(ok,this.still?
Math.min(ms,300):ms)))}every(ms,fn2){this.still||this.timers.add(setInterval(fn2,ms))}sound(name2,o){this.world.sounds.effect(name2,{x:this.pet.x,asked:this.pet.answers,scene:this,
...o})}voice(p,o){let has7=p.pack.sounds?.make||{},name2=["hm","mutter","coo","grunt"].find(n=>has7[n]);name2&&this.sound(name2,{by:p,x:p.x,loud:.6,...o})}music(name2,o){let m=this.
world.sounds.score(name2,{asked:this.pet.answers,...o});return this.risks.push(()=>m.stop()),m}mute(pets){let{muted}=this.world.sounds,off2=()=>pets.forEach(p=>muted.delete(p));for(let p of pets)
muted.add(p);return this.risks.push(off2),off2}enter(q){this.entered||(this.entered=q,this.world.sounds.enter(q,this.pet.answers))}play(id3,o){return this._(this.pet.play(id3,o))}set(id3,o){
this.pet.loop(id3,o)}walk(x,move){return this._(this.pet.walk(x,move))}jump(surface,x,o){return this._(this.pet.jump(surface,x,o))}duck(){return this._(this.pet.duck())}rise(){return this.
_(this.pet.rise())}fly(x,y){return this.pet.air=!0,this.pet.on="",this._(this.pet.flap(x,y))}pane(){return this._(this.pet.pane())}quake(force=1){this.world.sounds.effect("boom",{x:this.
pet.x}),this.world.quake(this.pet,force,!0)}stand(){return this._(this.pet.down())}say(text4,ms){this.pet.say(this.pet.called(text4),null,ms)}says(who2,text4,ms=1400,o){if(who2.say){
who2.say(text4,null,ms),this.voice(who2,o);return}let w=this.world;if(!w.settings.bubbles)return;let e=el("div","pxm-extra pxm-say pxm-tail",w.layer);e.setAttribute("role","status"),
e.textContent=w.line(text4),e.style.setProperty("--far","7px"),this.parts.add(e),this.tick(()=>{let wide2=e.offsetWidth,v=w.view(who2.x,who2.y),x=clamp(who2.x-wide2/2,v.x0+6,Math.max(
v.x0,v.x1-wide2-12)+6);return e.style.setProperty("--at",`${clamp(who2.x-x,14,wide2-14)}px`),e.style.transform=`translate(${Math.round(x)}px,${Math.round(Math.max(v.y0+6,who2.y-e.offsetHeight-
8))}px)`,e.isConnected}),this.wait(ms).then(()=>this.drop(e,200))}hide(){this.pet.gone=!0}show(x,y){let p=this.pet;p.gone&&p.player.forget(),p.gone=!1,p.sink=0,p.side=0,x!==void 0&&
(p.x=x),y!==void 0&&(p.y=y,p.air=!0,p.on="")}land(surface,x){this.pet.land(surface,x)}carry(ms,fn2){return this._(this.pet.over(ms,fn2))}async sizes(list3,ms=110){for(let k of list3)
this.pet.size=k,await this.wait(this.still?0:ms)}side(room2=90){let s=this.ground;return this.pet.x+room2>s.x1?-1:this.pet.x-room2<s.x0?1:this.pet.x>(s.x0+s.x1)/2?-1:1}inside(x,room2=20){
let s=this.ground;return clamp(x,s.x0+room2,Math.max(s.x0+room2,s.x1-room2))}over(){return this.world.above(this.pet.x)}little(o={}){let l=new Little(this.world,this.pet,{surface:this.
pet.key,look:this.world.nextLook(),...o});return this.extras.add(l),l.onclick=()=>l.set("happy",{},1),l}invite(asked,only2){let l=this.world.together.guests(this.pet,asked,only2);this.
guests.push(...l);for(let g of l)g.pet.part=this;return l}react(what2,{most=9,gap=380,who:who2=this.pet}={}){this.guests.filter(g=>this.crowd.has(g.pet)&&g.here&&g.rest&&!g.doing&&
!g.list.length).sort((a,b)=>(a.reacted||0)-(b.reacted||0)||Math.random()-.5).slice(0,most).forEach((g,i)=>{g.reacted=now()+i,g.do(async p=>{if(await p.wait(i*gap+Math.random()*120),
!this.open)return;let P=p.pack,[id3,text4]=P.watches?.[what2]||WATCHES[what2]||[],play=P.anims[id3]?id3:p.pick(id3),d=Math.sign(this.eyes()-p.x);d&&(p.dir=d),text4&&this.says(p,this.
world.line(text4).replace("$",who2.name),1500,{loud:.35}),await p.play(play,{rate:clamp(P.total(play)/P.fps(play)/2.2,1,1.9)}),p.loop(p.pick("quiet"))})})}gather(guests,free2,edge2){
return this._(this.world.together.gather(this,guests,free2,edge2))}async visit(id3,free2=20){let w=this.world,pack=[...w.packs,...w.cast].find(p=>p.id===id3),me=this.pet;if(!pack||
w.pets.some(p=>p.id===id3))return null;let bodies=2*me.half+pack.body.w*this.u,s=w.together.stage(me,bodies+free2*3*this.u);free2=clamp((s.x1-s.x0-bodies)/3/this.u,4,free2);let room2=free2*
this.u,need=bodies+room2*3-me.half,apart=me.half+room2+pack.body.w/2*this.u,side=me.x>(s.x0+s.x1)/2?-1:1,spot2=clamp(me.x,s.x0+(side<0?need-room2:me.half+room2),s.x1-(side>0?need-room2:
me.half+room2));me.key!==s.key?await this.jump(s,spot2):await this.walk(spot2),me.dir=side,me.loop(me.idle());let v=new Visitor(w,pack,s.key);return this.extras.add(v),await this._(
v.arrive(me.x+side*apart,side)),v}async prank(id3){let w=this.world.together;return this.still||!w.ready(id3,this.pet,!0)?!1:(this.pet.cast=this.pet,await this._(w.act(id3,this,!0)),
!0)}async everybody(id3){let l=this.still?[]:await this.world.together.everybody(this);l.length&&(await this.gather(l),await this._(GROUP[id3](this,l)))}danger(x,half){if(this.still)
return()=>{};let off2=this.world.together.danger({from:this.pet,surface:this.pet.key,x,half});return this.risks.push(off2),off2}water(){return this.world.water?.end(),this.sea=this.
world.water=new Water(this.world,this.pet)}swim(x,speed=30){let p=this.pet,a=p.x,b=clamp(x,p.half,this.w-p.half);return p.dir=b<a?-1:1,this.set(p.pack.swim?.id||p.pack.moves.walk.id,
{shadow:!1}),this.carry(Math.abs(b-a)/(speed*this.u)*1e3,t=>{p.x=lerp(a,b,t)})}actor(id3,ms,path,{onclick,...o}={},scale=1){if(this.still)return this.wait(200);let pack=this.pet.pack,
c=el("canvas","pxm-extra",this.world.layer),k=cellOf(this.u,scale),W2=pack.W*k,H3=pack.H*k,t0=now(),last="";c.style.width=W2+"px",this.parts.add(c);let hit=!1,at4=null;return onclick&&
(c.classList.add("pxm-press"),c.onclick=()=>{hit=onclick(at4)}),this._(new Promise(ok=>{this.steps.add(t=>{let q=Math.min(1,(t-t0)/ms),p=at4=path(q),f=Math.floor((t-t0)/1e3*pack.fps(
id3)),key=f+JSON.stringify(p.o||0),z=p.size||1,s=c.style;if(key!==last&&(last=key,paint(c,pack.W,pack.H,pack.draw(id3,f,{shadow:!1,cycles:1e6,...o,...p.o}))),s.transformOrigin="50%\
 50%",s.transform=`translate(${crisp(p.x-W2/2)}px,${crisp(p.y-H3/2)}px) rotate(${p.turn||0}rad) scale(${p.flip?-z:z},${z})`,s.opacity=p.fade??1,p.cut){let a=Math.max(0,p.cut[0]-p.x+
W2/2),b=Math.max(0,p.x+W2/2-p.cut[1]);p.flip&&([a,b]=[b,a]),s.clipPath=`inset(0 ${b}px 0 ${a}px)`}return q<1&&!hit?!0:(this.drop(c,0),ok(),!1)})}))}among(e,owner,behind){let l=[owner].
flat(),thief=l.find(p=>p===this.thief),top=thief?thief.root:l.map(p=>p.root).reduce((a,b)=>a.compareDocumentPosition(b)&4?b:a);e.classList.add(thief?"pxm-top":"pxm-among"),top[behind?
"before":"after"](e)}prop(pic2,x,y,cls="",{of,behind,cell}={}){let c=el("canvas","pxm-extra "+cls,this.world.layer),k=cell||this.u;paint(c,pic2.w,pic2.h,pic2.px),of&&this.among(c,of,
behind),c.style.width=pic2.w*k+"px",this.parts.add(c);let last=[x,y],at4=(a,b,low=0,turn=0,size2=1)=>{last=[a,b],c.style.transform=`translate(${crisp(a-pic2.w*k/2)}px,${crisp(b-pic2.
h*k+low)}px)`+(turn||size2!==1?` rotate(${turn}rad) scale(${size2})`:""),c.style.transformOrigin="50% 50%",c.style.clipPath=low?`inset(0 0 ${low}px)`:""};at4(x,y);let h=pic2.h*k,away2=(ms=200)=>this.
drop(c,ms);return{el:c,at:at4,h,away:away2,up:(ms=320)=>this.carry(ms,t=>at4(...last,h*(1-ease(t)))),down:(ms=320)=>this.carry(ms,t=>at4(...last,h*ease(t))).then(()=>away2(0))}}box(x,y,w,h,css){
let e=el("div","pxm-extra",this.world.layer);e.style.cssText=`width:${w}px;height:${h}px;${css}`,this.parts.add(e);let at4=(a,b)=>{e.style.transform=`translate(${crisp(a)}px,${crisp(
b)}px)`};return at4(x,y),{el:e,at:at4,away:(ms=200)=>this.drop(e,ms)}}glow(x,y,k=1){let u=this.u*k,e=this.box(x-210*u,y-190*u,420*u,200*u,"").el;return e.classList.add("pxm-back"),
e.style.background="radial-gradient(ellipse 50% 95% at 50% 96%, #ffb05c70, #ff8a3d38 45%, #ff7a3000 72%)",e.style.opacity=0,e.style.transition="opacity .9s",e.offsetWidth,e.style.opacity=
1,()=>{e.style.opacity=0}}line(color,thick,ends,of,edge2=""){let e=el("div","pxm-extra",this.world.layer);e.style.cssText=`height:${thick}px;background:${color};transform-origin:0 \
50%${edge2&&`;box-shadow:0 ${thick}px ${edge2},0 -${thick}px ${edge2}`}`,this.parts.add(e),of&&this.among(e,of);let step2=()=>{let p=ends();if(!p)return this.drop(e,0),!1;let[a,b,c,
d]=p;return e.style.width=Math.hypot(c-a,d-b)+"px",e.style.transform=`translate(${a}px,${b-thick/2}px) rotate(${Math.atan2(d-b,c-a)}rad)`,!0};step2()&&this.steps.add(step2)}bit(x,y,{
color="#fff",size:size2=6,to=[[0,40,0]],ms=700,delay=0,text:text4,easing="linear"}={}){if(this.still)return;let e=el("div",text4?"pxm-extra pxm-shout":"pxm-extra",this.world.layer);
text4?(e.textContent=text4,e.style.color=color,e.style.fontSize=size2+"px"):(e.style.width=e.style.height=size2+"px",e.style.background=color);let at4=(dx,dy)=>`translate(${crisp(x+
dx-(text4?0:size2/2))}px,${crisp(y+dy-(text4?0:size2/2))}px)${text4?" translateX(-50%)":""}`;this.parts.add(e),delay&&(e.style.opacity=0),e.animate([{transform:at4(0,0),opacity:1},
...to.map(([dx,dy,o=1])=>({transform:at4(dx,dy),opacity:o}))],{duration:ms,delay,easing,fill:"both"}).onfinish=()=>this.drop(e,0)}burst(x,y,colors,n=20,far=90,size2=6){this.world.sounds.
effect("pop",{x,loud:Math.min(1,.4+n/50)});for(let i=0;i<n;i++){let a=Math.random()*7,v=far*(.4+Math.random()*.6);this.bit(x,y,{color:one(colors),size:size2,to:[[Math.cos(a)*v,Math.
sin(a)*v-far*.4],[Math.cos(a)*v*1.2,Math.sin(a)*v+far*.7,0]],ms:700+Math.random()*500})}}shade(k=.4){this.dark||(this.dark=el("div","pxm-extra pxm-shade",this.world.layer),this.parts.
add(this.dark),this.dark.offsetWidth),this.dark.style.opacity=k}shake(px=5){this.world.sounds.effect(px>6?"boom":"thump",{loud:.8}),this.still||this.world.layer.animate([0,px,-px/2,
px/3,0].map(y=>({transform:`translateY(${y}px)`})),{duration:240})}tick(fn2){this.steps.add(fn2)}drop(e,ms=200){if(this.parts.delete(e),!ms||this.still){e.remove();return}e.style.transition=
`opacity ${ms}ms`,e.style.opacity=0,setTimeout(()=>e.remove(),ms)}step(t){for(let f of[...this.steps])f(t)||this.steps.delete(f)}close(cut3=!1){if(this.open){this.open=!1,cut3&&this.
world.sounds.cut(this),this.sea?.open&&!this.sea.ebbs&&this.sea.drain(900);for(let t of this.timers)clearInterval(t);this.steps.clear();for(let e of[...this.parts])this.drop(e,e===
this.dark?600:180);for(let g of this.guests)g.free(cut3);for(let off2 of this.risks)off2();for(let l of this.extras)l.alive&&l.leave()}}};var SWING=14,QUICK=330,STARTS=3,DIZZY=7,LOOSE=[9,24],rnd7=(a,b)=>a+Math.random()*(b-a),Shake=class{constructor(pet){this.pet=pet,this.row=0,this.n=0,this.on=!1,this.last=0}move(x,y){
let p=this.far||={x,y},d=[x-p.x,y-p.y],long=Math.hypot(...d);if(long<(this.way?6:SWING))return;let to=[d[0]/long,d[1]/long];if((this.way?to[0]*this.way[0]+to[1]*this.way[1]:1)>-.4)
this.far={x,y};else if(long>SWING)this.far={x,y},this.turn();else return;this.way=to}turn(){let t=now();if(this.row=t-this.last<QUICK?this.row+1:1,this.last=t,this.row<STARTS)return;
let{pet}=this,how=pet.pack.shake||{};this.n++,this.on||(this.on=!0,pet.loop(pet.pick(pet.has("shaken")?"shaken":"drag"),pet.has("shaken")?{}:{rate:1.8}),this.n===1&&(this.loot=pet.
world.lucky(1/8)?"coin":"",pet.world.count(pet,"shaken"),pet.world.together.gape(pet))),how.flicker&&pet.pack.colours.length>1&&(this.colour=one(pet.pack.colours.filter(c=>c.id!==this.
colour)).id,pet.player.dress=pet.pack.dress(pet.wears,this.colour),pet.player.redraw=!0),how.bits&&this.crumbs(typeof how.bits=="function"?how.bits(pet.player.dress):how.bits,how.from),
LOOSE.includes(this.n)&&this.spill(how)}step(){this.on&&now()-this.last>QUICK&&(this.on=!1,this.calm(),this.pet.loop(this.pet.pick("drag")))}calm(){this.colour&&(this.colour="",this.
pet.player.dress=this.pet.pack.dress(this.pet.wears,this.pet.colour),this.pet.player.redraw=!0)}get dizzy(){return this.n>=DIZZY}spot(from){let p=this.pet,{mouth:mouth2,feet,body}=p.
pack;return from==="mouth"&&mouth2?[p.x+(mouth2[0]-feet.x)*p.cell*(p.mirrored?-1:1),p.y-(feet.y-mouth2[1])*p.cell]:[p.x+rnd7(-.4,.4)*body.w*p.cell,p.y-rnd7(.2,.8)*body.h*p.cell]}crumbs(colours,from){
let stage2=this.pet.scene,u=this.pet.world.unit;if(stage2)for(let i=0;i<3;i++){let side=rnd7(-1,1)*26*u;stage2.bit(...this.spot(from),{color:one(colours),size:Math.round(rnd7(1,2.4))*
u,to:[[side*.6,-rnd7(4,14)*u],[side,rnd7(8,20)*u],[side*1.2,rnd7(50,80)*u,0]],ms:rnd7(500,800)})}}spill({out,from}){let p=this.pet,w=p.world,[x,y]=this.spot(from),s=w.standing(p).filter(
q=>!q.hang&&x>=q.x0&&x<=q.x1&&q.y>=p.y-4).sort((a,b)=>a.y-b.y)[0];if(!s)return;let fall={on:s.key,x,alt:w.still?0:Math.max(1,s.y-y)},t;if(this.loot==="coin")this.loot="",w.save.purse.
found++,w.store(),w.count(p,"coin"),t=w.things.coin(p,x,fall);else{let l=p.pack.things.filter(q=>out?out.includes(q.id):!0);if(!w.settings.things||!l.length||!out&&this.n>LOOSE[0])
return;t=w.things.drop(p,one(l),fall)}w.still||([t.v,t.vx]=[-260,rnd7(-90,90)])}async after(){let p=this.pet,how=p.pack.shake||{};await p.act(p.has("woozy")?"woozy":"failed"),how.after&&
await p.play(one(how.after))}},hold=async pet=>{pet.scene=new Scene(pet),await NEVER};var LID=.42,part=(pic2,a,b,flip)=>{let px=[];for(let y=a;y<b;y++)for(let x=0;x<pic2.w;x++)px.push(pic2.px[y*pic2.w+(flip?pic2.w-1-x:x)]);return{w:pic2.w,h:b-a,px}},inks3=pic2=>{let n=new Map;
for(let c of pic2.px)c&&n.set(c,(n.get(c)||0)+1);let l=[...n].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);return l.length>2?l.filter(c=>parseInt(c.slice(1,3),16)+parseInt(c.slice(3,5),16)>
110).slice(0,5):l};async function unpack(s,t,ready,out){let p=s.pet,u=s.u,pic2=t.thing.pic||t.pet.pack.thing(t.thing.id),cut3=Math.max(1,Math.round(pic2.h*LID)),x=t.x,base=s.ground.
y+u,dir=Math.sign(x-p.x)||1,from=p.x,low=part(pic2,cut3,pic2.h,t.flip),top=part(pic2,0,cut3,t.flip);s.world.things.lift(t);let box=s.prop(low,x,base),lid=s.prop(top,x,base-box.h),lean2=a=>{
box.at(x+a*u*.5,base),lid.at(x+a*u,base-box.h)};s.set(p.idle());for(let far of[4,6])await s.carry(260,k=>{p.x=from+dir*far*u*hill(k),lean2(k>.4?dir*2*hill((k-.4)/.6):0)}),p.x=from,
lean2(0),await s.wait(140);await s.carry(620,k=>lean2(k<1?1.6*Math.sin(k*34)*(.4+k*.6):0)),ready();let y=base-box.h,side=dir*(pic2.w*.5+7)*u;s.burst(x,y,inks3(pic2),10,26*u,2*u);let gone=s.
carry(760,k=>{lid.at(x+side*k,lerp(y,base,k*k)-34*u*hill(k)),lid.el.style.transform+=` rotate(${k<1?dir*k*Math.PI*2:0}rad)`});await out({x,y,dir}),await gone;let scraps=inks3(pic2);
for(let[q,at4]of[[box,x],[lid,x+side]])for(let i=0;i<(s.still?0:10);i++){let up=q.h*(i<5?.7:.3),far=(i%5-2+Math.random()-.5)*u;s.bit(at4+(i%5-2)*pic2.w*.2*u,base-up,{color:scraps[i%
scraps.length],size:2*u,to:[[far*5,-(4+Math.random()*9)*u],[far*8,up-u],[far*8,up-u,0]],ms:700+Math.random()*500})}box.away(0),lid.away(0)}function pocket(s,food,{x,y}){let p=s.pet,
pic2=p.pack.thing(food.id),q=s.prop(pic2,x,y);return p.dir=Math.sign(x-p.x)||p.dir,s.carry(620,k=>{let e=ease(k),high=p.y-p.pack.body.h*p.cell*.3;q.at(lerp(x,p.x,e),lerp(y,high,e)-
30*s.u*hill(k)),k>.6&&q.el.classList.add("pxm-back")}).then(()=>q.away(0))}async function hatch(s,{x,y}){let l=s.world.crew.friend(s.pet,x),up=s.ground.y-y;return l.sink=0,l.lift=up,
l.size=.3,l.set("happy"),await s._(l.over(620,k=>{l.size=lerp(.3,1,ease(Math.min(1,k*1.5))),l.lift=up*(1-k*k)+26*s.u*hill(k)})),l.below=!1,l.set("resting"),l}var INK7={k:"#5a3a1c",c:"#c98f4e",d:"#a8723a",r:"#e2483f"},ROWS3=["....rr.rr....","...r..r..r...","....rrrrr....","kkkkkkrkkkkkk","kcccccrccccck","kcccccrccccdk","krrrrrrrrrrrk","k\
cccccrccccdk","kcccccrccccdk","kcddddrdddddk","kkkkkkkkkkkkk"],PICTURE={w:13,h:11,px:ROWS3.flatMap(r=>[...r].map(c=>INK7[c]||null))},OFFICE={id:"post",thing:()=>PICTURE},FIRST3=2e4,
THERE=6e4,AGAIN3=6e5,POINTS=[45e3,18e4,6e5,18e5];var over4=({pet,run:run2})=>pet.dead||pet.run!==run2,Post=class{constructor(world,mail){this.world=world,this.mail=mail,this.next=0,this.way=null,this.points=null,this.opens=null}get thing(){
let{version}=this.mail.due()||{},{t}=this.world;return{id:"parcel",name:version?t("version",{v:version}):t("parcelNew"),pic:PICTURE,mail:!0}}step(t){let w=this.world,lies2=w.things.
mail;if(!this.mail?.due()){lies2&&w.things.lift(lies2,!0);return}if(this.opens&&over4(this.opens))if(lies2)this.opens=null;else return this.show(this.opens.pet);if(lies2){this.next=
t+AGAIN3,this.way=null,this.remind(lies2,t);return}if(this.way){if(!over4(this.way))return;this.way=null,this.next=t+AGAIN3/30}this.opens||t<this.next||t-w.born<FIRST3||t-w.touched>
THERE||w.calm()||!w.settings.things||this.bring()}remind(lies2,t){let w=this.world;this.points?.of!==lies2&&(this.points={of:lies2,n:0,at:t+POINTS[0],by:lies2.pet});let{points:q}=this;
if(t<q.at||this.opens||lies2.by||w.still||w.calm()||t-w.touched>THERE)return;let l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&!p2.asleep&&!p2.roof&&p2.key===lies2.surface),p=l.find(x=>Math.
abs(x.x-lies2.x)<x.half*3)||one(l.filter(x=>x!==q.by))||l[0];p&&(q.by=p,q.at=t+(POINTS[++q.n]??1/0),p.present(lies2))}bring(){let w=this.world,l=w.pets.filter(p2=>w.free(p2)&&!p2.busy&&
!p2.asleep&&!p2.roof),p=one(l.filter(q=>q.pack.hands))||one(l);return!p||w.things.mail||!this.mail?.due()?null:(this.mail.brought(),w.still?w.things.drop(p,this.thing):(p.deliver(this.
thing,borrow(p.pack,OFFICE,"parcel")),this.way={pet:p,run:p.run}),p)}open(t){let w=this.world,far=p2=>Math.abs(p2.x-t.x)+(p2.key===t.surface?0:1e4),p=!this.opens&&!w.still&&w.pets.
filter(q=>w.free(q,!0)&&q.key===t.surface).sort((a,b)=>far(a)-far(b))[0];if(p){p.unwrap(t),this.opens={pet:p,run:p.run};return}w.things.lift(t,!0),this.show(this.opens?.pet||t.pet)}show(p){
let w=this.world,who2=w.pets.includes(p)?p:w.pets[0];this.opens=null,this.mail.opened(),who2&&w.onPanel(who2.id,"care")}toss(t){this.world.things.lift(t,!0),this.mail.opened()}},PAPER=[
"#ff5f6d","#ffd34d","#5fd38a","#6ea0ff","#ffffff"];var PEEKS=.35,RUNUP=1.4,SOON=1.7,GRAVITY3=2600,THROW=1500,BRIEF=["done","tap","tickle","failed","thanks","thinking","full","meet"],COIN_AT=34.5,Pet=class{constructor(world,pack){Object.
assign(this,{world,pack,id:pack.id,x:0,y:0,dir:1,sink:0,side:0,perch:0,size:1,on:"",run:0,busy:"",status:"idle",asleep:!1,air:!1,gone:!1,held:!1,fresh:!0,taps:0,meals:0,moves:[],bubble:null,
scene:null,asking:null}),this.root=el("div","pxm-pet",world.layer),this.canvas=el("canvas","pxm-art",this.root),this.canvas.ariaHidden="true",this.hit=el("button","pxm-hit",this.root),
this.more=el("button","pxm-more",this.root),this.more.tabIndex=-1,el("i","",this.more),this.player=new Animator(pack,this.canvas,()=>world.still),this.player.begun=()=>{world.wake?.(),
world.sounds.prepare(this,this.player.id)},this.player.heard=(from,to)=>{world.sounds.frames(this,from,to),this.strikes(from,to)},this.nextAt=now()+4e3,this.dressUp(),this.pointer(),
this.arrive()}get own(){return this.world.save.pets[this.id]}get name(){return this.own.name||this.pack.name}called(text4){return called(this.world.line(text4),this.pack.name,this.
name)}get peckish(){return hungry(this.own,this.world.settings)}get level(){return levelOf(this.own.xp)}get cell(){return this.world.unit*this.size}get high(){return(this.roof?this.
pack.body.h:this.tall)*this.cell}get crest(){let dress=this.player.dress,p=this.pack;if(this.crested?.dress!==dress){let top=p.feet.y;for(let f=0;f<p.total(p.moves.fly.id);f+=3){let px=p.
draw(p.moves.fly.id,f,dress);for(let y=0;y<top;y++){let n=0;for(let x=0;x<p.W;x++)px[y*p.W+x]&&n++;n>2&&(top=y)}}this.crested={dress,rows:p.feet.y-top+1}}return this.crested.rows*this.
cell}get peak(){let{W:W2,feet,body}=this.pack,px=this.player.pic,[a,z]=[Math.max(0,Math.round(feet.x-body.w/4)),Math.min(W2-1,Math.round(feet.x+body.w/4))],usual=Math.round(feet.y-
this.high/this.cell);if(!px)return 0;for(let y=Math.max(0,usual-12);y<usual;y++){let n=0;for(let x=a;x<=z;x++)px[y*W2+x]&&n++;if(n>5)return(usual-y)*this.cell}return 0}front(id3,f){
let p=this.pack,px=p.draw(id3,f,this.player.dress),x=0;for(;x<p.feet.x&&!px.some((c,i)=>c&&i%p.W===x);)x++;return(p.feet.x-x)*this.cell}get reach(){return(this.pack.body.reach??this.
pack.body.w*.625)*this.cell}get lays(){return this.pack.body.lays?this.pack.body.lays*this.cell:this.reach}get half(){return this.pack.body.w/2*this.cell}get ground(){return this.world.
surface(this.on)||this.fallback()}get key(){return this.ground.key}get roof(){return!this.air&&!!this.ground.hang}fallback(){let l=this.world.reach(this).filter(s=>!s.hang),free2=l.
filter(s=>this.world.roomy(this,s));for(let q of[free2,l]){let s=q.find(x=>x.place===this.own.place)||q.find(x=>!x.high);if(s)return s}return this.world.surface("floor")}shelf(){let s=this.
ground;return s.hang||s.high?this.world.reach(this).find(q=>!q.hang&&!q.high)||this.world.surface("floor"):s}range(s=this.ground){let[l,r]=s.pad||[0,0],a=s.x0+this.half+l,b=s.x1-this.
half-r;return a<b?[a,b]:[(s.x0+s.x1)/2,(s.x0+s.x1)/2]}homeX(s=this.ground){let[a,b]=this.range(s),mine=this.world.pets.indexOf(this),along2=this.world.pets.slice(0,Math.max(0,mine)).
reduce((sum,p)=>sum+p.half+this.half+14*this.world.unit,0),side=this.world.settings.side,at4=this.own.at;return at4!==null&&s.place===this.own.place?a+(b-a)*at4:side==="middle"?clamp(
(a+b)/2+along2,a,b):(side==="auto"?this.world.homeSide(s.place):side)==="left"?Math.min(b,a+18+along2):Math.max(a,b-18-along2)}free(x,s=this.ground){let w=this.world;return w.covers(
this,x,s)||w.crowded(this,x,s)?w.clear(this,s,x)??(s.key===this.key?this.room(x):x):x}get bound(){return this.way?.key===(this.heading||this.on)?this.way.x:this.x}room(x=this.x){let[
a,b]=this.range(),l=this.world.pets.filter(q=>q!==this&&!q.gone&&(q.heading||q.on)===this.key),gap=at4=>l.reduce((n,q)=>Math.min(n,Math.abs(q.bound-at4)/(q.half+this.half)),.95),best=clamp(
x,a,b),most=gap(best);for(let d=8;most<.95&&d<b-a;d+=8)for(let at4 of[x-d,x+d])at4>=a&&at4<=b&&gap(at4)>most+.02&&(best=at4,most=gap(at4));return best}async settle(){if(this.status!==
"idle"||this.roof||this.air||this.world.nest.sitter===this)return;let x=this.room(ROAM[this.world.settings.wander]>.2?this.x:this.homeX());Math.abs(x-this.x)>8&&await this.walk(x)}arrive(){
let s=this.fallback();this.on=s.key,this.heading="",this.x=this.free(this.homeX(s),s),this.y=s.y;let w=this.world,sly=this.aside&&!this.ledge(this.nearer)&&(w.settings.pets.length===
1||w.last-w.born>5e3)&&Math.random()<.5;this.go(async()=>{if(sly){let{x}=this,side=this.nearer;this.x=this.past(side),await this.peep(side),await this.stride(x,Math.abs(x-this.x)>260&&
this.pack.moves.run||this.pack.moves.walk),this.side=0}else this.world.still||(this.y=s.y-120,this.air=!0,await this.fall(0,0,s.key));await this.act("hello")},"hello")}stay(){let s=this.
ground,[a,b]=this.range(s);this.stray=0,this.own.place=s.place,this.perched=now()+(s.high||s.hang?6e5:0),this.own.at=b>a?clamp((this.x-a)/(b-a),0,1):0,this.world.store()}get invited(){
return this.asked||!!this.cast?.asked}get answers(){return this.invited||!!this.held||["tap","drop"].includes(this.busy)||this.pack.foods.some(f=>f.eat===this.player.id)}async go(fn2,busy="\
act"){if(this.parting&&busy!=="leave")return this.remove();this.heading="";let r=++this.run,dozing=this.asleep;if(this.moves=[],this.way=null,this.letGo(),this.world.nest.dropped(this,
busy==="held"||busy==="thrown"),this.scene?.close(!0),this.scene=null,this.busy=busy,this.asked=this.world.sounds.clicked,this.clumsy=void 0,this.cast=null,this.part=null,this.item=
null,this.played&&this.costume(),this.asleep=!1,this.leaving=!1,this.root.classList.remove("pxm-asleep"),!(busy!=="held"&&(await this.recover(),r!==this.run||(dozing&&!["tap","slee\
p","thrown","over"].includes(busy)&&await this.act("waking",{rate:1.5}),this.world.nest.parts(this,busy)&&await this.world.nest.out(this),r!==this.run)))){try{await fn2()}catch(e){
console.error("pixel mascots:",e)}r!==this.run||this.world.gone||(this.scene?.close(),this.scene=null,await this.recover(),this.busy="",this.cast=this.part=null,this.asked=!1,this.
nextAt=now()+pauseOf(this.world.settings.wander,this.world.pets.length)*1e3,this.status!=="idle"&&busy!=="work"?this.go(()=>this.work(),"work"):this.rest())}}wobble(k){let up=2+22*
k;this.root.animate?.([0,-up,0,-up*.4,0].map((y,i)=>({translate:`0 ${y}px`,rotate:`${[0,1.6,-1.6,.8,0][i]}deg`})),{duration:420,easing:"ease-out"})}letGo(){let h=this.holding,w=this.
world;this.holding=null;for(let f of this.served||[])this.giveBack(f);if(this.served=null,!h||w.gone||this.dead)return;if(h.meal){(!h.eats||this.player.f<this.player.length/4)&&this.
giveBack(h.meal);return}if(h.carried?this.side||this.sink:h.using&&this.player.f>this.player.length*.7)return;let s=w.surface(h.on||this.key);if(!s)return;this.player.on=!0;let t=w.
things.drop(this,h.thing,{on:s.key,x:h.x??this.x+this.dir*this.lays,alt:h.x===void 0&&!w.still?this.pack.body.h*this.cell*.38:0});t.known=h.known}async recover(){this.size=this.flat=
1,this.lane=this.row=0,this.air&&!this.world.water?.holds(this)&&await this.fall(),this.gone&&(this.gone=!1,this.sink=1),this.side?await this.enter(this.side):this.sink&&(this.loop(
this.idle()),await this.rise())}_(p){let r=this.run;return Promise.resolve(p).then(v=>r===this.run&&!this.world.gone?v:NEVER)}wait(ms){return this._(new Promise(ok=>setTimeout(ok,ms)))}over(ms,fn2){
return this._(new Promise(ok=>{this.moves.push({t0:now(),ms:this.world.still?1:ms,fn:fn2,ok}),this.world.wake?.()}))}every(tick){return this._(new Promise(ok=>{this.moves.push({tick,
ok}),this.world.wake?.()}))}each(frames2){return this._(new Promise(ok=>{this.moves.push({frames:frames2,ok}),this.world.wake?.()}))}has(state){return!!(this.roof?this.pack.hang?.states[state]:
this.pack.states[state])}pick(state){return one(this.roof&&this.pack.hang?.states[state]||this.pack.states[state]||this.pack.states.idle)}idle(){return this.pick(this.world.calm()||
this.world.together?.hush?.open?"quiet":"idle")}rest(){this.world.gone||(this.world.nest.sitter===this?this.world.nest.rest(this):this.loop(this.idle()))}loop(id3,o={}){let had=o.item&&
o.item===this.item;this.player.play(id3,{dir:this.dir,...had&&{had,steady:!0},...o,cycles:0})}async play(id3,o={}){id3===this.pack.nest?.build&&await this.nests(o)||(this.pack.chains?.[this.
player.id]?.includes(id3)||await this.away(),this.seen(id3),await this._(this.player.play(id3,{dir:this.dir,...o})))}async nests(o){let n=this.world.nest;if(n.on&&n.owner===this&&(n.
sitter?n.sitter===this:n.reached(this)))await n.enter(this);else if(!await n.build(this))return o.cycles??=4,!1;return o.cycles&&await this.wait(4e3),!0}away(){return this.player.finish()?
this._(new Promise(ok=>{this.player.done=ok})):this._()}reaction(on,q,what2){let l=this.pack.reacts?.filter(x=>x.on===on&&(!x.of||x.of===q?.id||x.of===`${q?.id}:${what2}`)&&Math.random()<
x.often&&(!x.if||this.pack.ok(x.if,this,q)));return l?.length?one(l):null}async respond(x,q){let stage2=this.scene=new Scene(this);await stage2._(x.play(stage2,q)),stage2.close(),this.
scene===stage2&&(this.scene=null),await this.recover()}act(state,o){let mine=this.pack.reacts&&!this.scene&&!this.cast&&!this.roof&&this.reaction(state);if(mine)return this._(this.
respond(mine));let next=state==="waking"&&this.pack.wakes?.[this.player.id];if(next)return this.play(next,{skip:!0,...o});let id3=this.pick(state);return this.cast&&BRIEF.includes(
state)&&(o={rate:clamp(this.pack.total(id3)/this.pack.fps(id3)/3.2,1,1.8),...o}),!this.scene&&!this.cast&&this.inwards(id3),this.play(id3,o)}get spread(){let p=this.pack,l=p.feet.x*
this.cell,r=(p.W-p.feet.x)*this.cell;return p.faces<0?[l,r]:[r,l]}inwards(id3){let p=this.pack,{x0,x1}=this.view,room2=d=>d>0?x1-this.x:this.x-x0;p.turn!=="flip"||this.air||this.side||
this.leaving||this.gone||this.item||id3===p.states.takeoff?.[0]||room2(this.dir)<this.spread[0]&&room2(-this.dir)>room2(this.dir)&&(this.dir=-this.dir)}async stage(x=this.x){if(this.
roof||this.air)return;let[front,back2]=this.spread,[l,r]=this.pack.turn==="flip"?[front,front]:this.pack.faces<0?[front,back2]:[back2,front],{x0,x1}=this.view,at4=x0+l<x1-r?clamp(x,
x0+l,x1-r):(x0+x1)/2;Math.abs(at4-this.x)>5&&await this.walk(at4===x?at4:this.free(at4)),this.inwards()}seen(id3){this.world.watched[this.id]?.has(id3)&&this.world.count(this,"anim\
:"+id3)}async walk(x,kind){let s=this.ground,[a,b]=this.range(s);x=clamp(x,a,b);let far=Math.abs(x-this.x);if(far<5)return;if(this.world.nest.sitter===this&&await this.world.nest.out(
this,Math.sign(x-this.x)),this.world.still){this.x=x;return}this.way={key:s.key,x};let P=this.pack,m=this.roof?P.hang.walk:P.moves[kind]||far>260&&!kind&&P.moves.run||P.moves.walk;
await this.away(),await this.stride(x,this.cast&&!this.roof?this.hurry(far,m):m)}hurry(far,m){let{walk,run:run2,carry}=this.pack.moves,time=m2=>far/(m2.speed*this.cell*this.pack.fps(
m2.id)*(m2.rate||1));if(![walk,run2,carry].includes(m))return m;m===walk&&run2&&time(m)>SOON&&(m=run2);let k=clamp(time(m)/SOON,1,7),legs=Math.min(k,3);return k>1?{...m,rate:(m.rate||
1)*legs,speed:m.speed*k/legs}:m}slide(key,to){if(this.way?.key===key&&(this.way.x=to(this.way.x,this.half)),this.held||this.air||this.on!==key)return;let x=this.x;this.x=to(x,this.
half),this.scene?.busy?(this.moved=(this.moved||0)+Math.abs(this.x-x),this.moved>24&&this.go(()=>this.back())):this.moved=0}async stride(x,m){if(Math.abs(x-this.x)<1)return;this.dir=
x>this.x?1:-1;let way=this.way={key:this.on,x},goal=()=>this.side||this.leaving||this.air?way.x:clamp(way.x,...this.range()),ice=this.world.together.ice;for(let slips=!0;slips;)this.
loop(m.id,{rate:m.rate,item:this.item}),slips=!1,await this.each(n=>{let left2=goal()-this.x,d=Math.min(Math.abs(left2),m.speed*this.cell*Math.min(n,4));return this.x+=Math.sign(left2)*
d,m.ice?ice.lay(this):slips=ice.under(this),slips||Math.abs(goal()-this.x)<1}),slips&&await ice.slip(this);this.way===way&&(this.way=null);let r=this.run,at4=this.x;setTimeout(()=>{
r===this.run&&this.player.id===m.id&&!this.item&&!this.air&&!this.side&&!this.gone&&!this.leaving&&Math.abs(this.x-at4)<1&&this.rest()},150)}get aside(){return!this.world.still&&!this.
roof&&!this.air&&!!this.world.surface(this.on)&&this.world.mode()==="off"}get nearer(){return this.world.nearer(this.ground,this.x)}past(side){let s=this.ground;return side>0?s.x1+
this.half+10*this.cell:s.x0-this.half-10*this.cell}ledge(side){return this.world.ledge(this.ground,side)}loopLeap(){this.loop(this.item?this.pack.moves.carry.id:this.pack.states.leap?
this.pick("leap"):this.pick("air"),{item:this.item})}async exit(){let side=this.nearer,m=this.pack.moves;if(await this.away(),this.ledge(side)){await this.leapOut(side);return}this.
side=side,await this.stride(this.past(side),this.item&&m.carry||this.parting&&m.leave||Math.abs(this.past(side)-this.x)>260&&m.run||m.walk),this.gone=!0,this.sink=1,this.side=0,this.
x=clamp(this.x,...this.range())}async leapOut(side){let s=this.ground,w=this.world.layer,P=this.pack,edge2=side>0?s.x1:s.x0;this.leaving=!0;let wings=this.flies&&!this.item,to=edge2-
side*(this.half*.5+(wings?this.runup:0));if((to-this.x)*side>0&&await this.stride(to,P.moves.run&&Math.abs(edge2-this.x)>200?P.moves.run:P.moves.walk),this.dir=side,wings)await this.
flap(this.outside(side),Math.max(Math.min(this.sky,s.y),s.y-180));else{let vy=-560;this.loopLeap(),!this.item&&this.pack.states.leap&&await this.wait(420),this.leaving=!1,this.air=
!0,this.on="";let end=w.clientHeight+this.high*1.3;await this.every(dt=>(vy+=GRAVITY3*dt,this.y+=vy*dt,this.x+=side*210*dt,this.y>end))}this.gone=!0,this.sink=1,this.land(s,this.x)}async leapIn(side){
let s=this.ground,w=this.world.layer,[a,b]=this.range(s),x1=side>0?b-6:a+6,v=this.world.view(x1,s.y),x0=clamp(x1+side*(this.half+70),v.x0+this.half,Math.max(v.x0,v.x1-this.half*2)+
this.half),y0=w.clientHeight+this.high*1.2,item=this.item;if(this.sink=0,this.gone=!1,this.player.forget(),this.air=!0,this.on="",this.dir=-side,this.flies&&!item)this.y=Math.max(Math.
min(v.y0+this.crest,s.y),s.y-180),this.x=this.outside(side,v),await this.flap(x1,s.y);else{this.x=x0,this.y=y0,this.loop(item?this.pack.moves.carry.id:this.pick("air"),{item});let up=34*
this.world.unit;await this.over(clamp(300+Math.sqrt(y0-s.y)*24,460,1e3),t=>{let k=1-t;this.x=lerp(x0,x1,t),this.y=s.y-up*hill(Math.min(1,k*1.6))+(y0-s.y)*Math.max(0,k*1.25-.25)**2})}
this.land(s,x1),item||await this.touch()}get view(){return this.world.view(this.x,this.y)}get sky(){return this.view.y0+this.crest}outside(side,{x0,x1}=this.view){return side>0?x1+
this.half*2:x0-this.half*2}get flies(){return!!this.pack.moves.fly&&!this.world.still&&this.world.layer.clientHeight>this.crest*1.15}get runup(){let l=this.pack.lifts;return l?.run===
void 0?0:(l.at-l.run)*this.pack.moves.run.speed*this.cell}async flap(to,y,through=!1){let way=typeof to=="object"?to:{x:to},m=this.pack.moves.fly,l=this.pack.lifts,s=this.air?null:
this.ground;Math.abs(way.x-this.x)>4&&(this.dir=way.x>this.x?1:-1);let ahead=s&&(this.dir>0?s.x1-this.x:this.x-s.x0);await this.away(),this.leaving=!1,this.air=!0,this.on="";let fast=this.
cast?clamp(Math.hypot(way.x-this.x,y-this.y)/(m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)*1.6)/SOON,1,2.6):1,up=!1,pace=0;l&&s&&this.has("takeoff")&&ahead>=this.runup?(this.act(
"takeoff",{rate:RUNUP}).then(()=>up&&this.loop(m.id,{rate:fast*(m.rate||1)})),await this.each(n=>{let f=this.player.f;return l.run!==void 0&&f>l.run&&(this.x+=this.dir*this.pack.moves.
run.speed*this.cell*Math.min(n,4)),f>=l.at}),up=!0,pace=this.runup?this.pack.moves.run.speed*this.cell*this.pack.fps("takeoff")*RUNUP:0):this.loop(m.id,{rate:fast*(m.rate||1)});let x0=this.
x,y0=this.y,far=Math.hypot(way.x-x0,y-y0),high=Math.min(60*this.world.unit,far*.25),time=clamp(far/(m.speed*this.cell*this.pack.fps(m.id)*(m.rate||1)*1.6*fast),up?1.3/fast:.5,5),push=Math.
min(2.5,pace*time/Math.max(1,Math.abs(way.x-x0)));await this.over(1e3*time,t=>{let k=ease(t);this.x=lerp(x0,way.x,t*t*(through?2-t:3-2*t)+push*t*(1-t)**2);let line3=lerp(y0,y,k);this.
y=Math.max(Math.min(this.sky,line3),line3-high*hill(k)+3*this.cell*Math.sin(t*far*.03)*hill(t))}),up=!1}async enter(side=0){let[a,b]=this.range(),to=clamp(this.x,a,b),m=this.pack.moves;
if(!side&&this.ledge(this.nearer)){side=this.nearer,await this.leapIn(side);let near3=110+this.half;await this.stride(side>0?Math.max(to,b-near3):Math.min(to,a+near3),this.item?m.carry:
m.walk),this.item||this.loop(this.idle());return}side||(side=this.nearer,this.x=this.past(side),!this.item&&!this.scene&&!this.asked&&this.status==="idle"&&Math.random()<PEEKS&&await this.
peep(side)),this.side=side,this.sink=0,this.gone=!1;let far=150;await this.stride(side>0?Math.max(to,b-far):Math.min(to,a+far),this.item?m.carry:m.walk),this.side=0,this.item||this.
loop(this.idle())}async peep(side){let s=this.ground,m=this.pack.moves;this.side=side,this.sink=0,this.gone=!1,await this.stride((side>0?s.x1:s.x0)+side*(this.pack.peeks??.1)*this.
pack.body.w*this.cell,m.sneak&&!m.sneak.holds?m.sneak:m.walk),this.dir=-side,await this.play(this.pick("peek"))}corner(){let open2=s=>this.world.exits(s,-1)||this.world.exits(s,1);
return this.aside?[this.ground,...this.world.reach(this).filter(s=>!s.hang&&!s.high)].find(open2):null}lurk(s){this.go(async()=>{s.key!==this.on&&await this.jump(s,clamp(this.x,s.x0,
s.x1));let out=d=>this.world.exits(this.ground,d),side=out(this.nearer)?this.nearer:-this.nearer,back2=this.x;if(!out(side))return;let m=this.pack.moves;this.side=side,await this.stride(
this.past(side),Math.abs(this.past(side)-this.x)>260&&m.run||m.walk),await this.wait(500+Math.random()*900),await this.peep(side),Math.random()<.35&&(await this.stride(this.past(side),
m.walk),await this.wait(400+Math.random()*600),await this.peep(side));let far=this.half+60+Math.random()*160,[a,b]=this.range(s);await this.stride(side>0?Math.max(a,Math.min(back2,
b-far)):Math.min(b,Math.max(back2,a+far)),m.walk),this.side=0})}duck(behind){if(!behind&&this.aside&&!this.sink)return this.exit();let a=this.sink;return this.air=!1,this.over(340*
(1-a),t=>{this.sink=lerp(a,1,t)}).then(v=>(this.gone=!0,v))}rise(behind){if(!behind&&this.aside&&this.sink===1)return this.enter();let a=this.sink;return this.gone=!1,this.over(340*
a,t=>{this.sink=lerp(a,0,t)})}strikes(from,to){let f=this.pack.quakes?.[this.player.id];f===void 0||f<from||f>to||this.roof||this.air||this.sink||this.side||this.held||this.world.quake(
this,this.pack.heavy||.5,!0)}async fall(vx=0,vy=0,onto=null,wings=1/0){let w=this.world,was=this.on;if(onto===!1?onto="":onto||=this.air?this.hopped:this.on&&!this.ground.hang?this.
on:"",this.hopped=onto,this.jumps="",this.air=!0,this.side=0,this.on="",w.still){this.land(this.fallback(),this.x);return}this.loop(this.pick("air"));let bounced=!1,flies=!1,slides=0,
under2=null,hurt=!1,s=null,hard=Math.sqrt(3*GRAVITY3*this.high),weight=p=>p.pack.heavy||0,bulk=p=>p.pack.body.w*p.pack.body.h,solid=q=>weight(q)>weight(this)||weight(q)===weight(this)&&
bulk(q)>bulk(this)*1.4,crash=this.busy!=="thrown"&&!this.scene&&!this.cast;if(await this.every(dt=>{let before=this.y,low=w.bottom(this.x),{x0,x1}=this.view;vy+=GRAVITY3*dt,this.y+=
vy*dt,this.x+=vx*dt;let q=crash&&!under2&&!hurt&&vy>hard*.45&&this.below(before);if(q){let d=this.x<q.x?-1:1;if(solid(q))return hurt=!0,this.y=q.y-q.high,vy=-Math.max(hard*.35,vy*.45),
vx=d*(q.half+this.half)*1.6,w.sounds.effect("boing",{x:this.x,loud:.7}),q.busy||q.go(()=>q.act(q.has("unmoved")?"unmoved":"land")),!1;under2={pet:q,off:!1},q.flat=.99,q.go(()=>q.flatten(
under2),"thrown")}(this.x<x0+this.half||this.x>x1-this.half)&&(Math.abs(vx)>900&&this.meet("wall"),this.x=clamp(this.x,x0+this.half,Math.max(x0+this.half,x1-this.half)),vx*=-.45);let home=onto&&
w.surface(onto);if(home){let[a,b]=this.range(home);(this.x<a||this.x>b)&&(this.x=clamp(this.x,a,b),vx*=-.45)}if(this.y<-this.pack.body.h*this.cell*1.5&&vy<-200&&this.meet("space"),
s=w.standing(this).filter(q2=>!q2.hang&&(!home||q2.key===onto)&&this.x>=q2.x0-4&&this.x<=q2.x1+4&&before<=q2.y+3&&this.y>=q2.y).sort((a,b)=>a.y-b.y)[0]||null,!s&&this.y<low)return flies=
vy>wings&&!this.met&&this.y>this.high*1.3&&this.above()>this.high*.8;if(this.y=s?s.y:low,under2&&!under2.off){let far=(under2.pet.half+this.half)*1.15,[a,b]=this.range(s||w.surface(
"floor",this.x)),d=this.x<under2.pet.x?-1:1,to=this.x+d*far<a||this.x+d*far>b?-d:d;return under2.off=!0,bounced=!0,w.sounds.effect("thump",{x:this.x,loud:.9}),weight(this)&&w.quake(
this,weight(this)*Math.min(1,(vy/hard)**2),!1,s?.key||"floor"),vy=-hard*.6,vx=to*far*GRAVITY3/(-2*vy),!1}if(s&&Math.abs(vx)>Math.max(90,vy*.2)&&w.together.ice.at(s,this.x))return slides=
vx*(.45+.55*Math.abs(vx)/Math.hypot(vx,vy)),!0;let force=weight(this)*Math.min(1,(vy/hard)**2);return force>.04&&!bounced&&w.quake(this,force,!1,s?.key||"floor"),vy<hard||bounced?!0:
(bounced=!0,w.sounds.effect("thump",{x:this.x,loud:.6}),vy*=-.22,vx*=.4,!1)}),flies){await this.remember(vx,vy);return}if(s)this.land(s,this.x);else{let f=w.surface("floor",this.x);
if(this.x<f.x0-this.half||this.x>f.x1+this.half)return this.climb(f);this.land(f,this.x)}was&&was!==this.on&&(this.stray=now()+5e3+Math.random()*9e3),slides?await this.glide(slides):
await this.touch(),hurt&&await this.act(this.has("woozy")?"woozy":"failed"),!s&&!w.standing(this).includes(this.ground)&&await this.jump(this.fallback())}async climb(s){let{layer:layer2}=this.
world,side=this.x>s.x1?1:-1,vy=700;await this.every(dt=>(vy+=GRAVITY3*dt,this.y+=vy*dt,this.y>layer2.clientHeight+this.high*1.3)),this.gone=!0,this.sink=1,this.land(s,clamp(side>0?
s.x1:s.x0,...this.range(s))),await this.wait(400),await this.enter()}below(before){return this.world.pets.find(q=>q!==this&&!(q.held||q.air||q.silent||q.roof||q.gone||q.sink||q.side||
q.dead)&&before<=q.y-q.high*.75&&this.y>=q.y-q.high*.85&&Math.abs(q.x-this.x)<(q.half+this.half)*.55)}async flatten(by){this.loop(this.pick("scared")),await this.over(80,t=>this.flat=
1-.68*t);let t0=now();await this.every(()=>by.off||now()-t0>1500),await this.wait(450),this.world.sounds.effect("boing",{x:this.x,loud:.6,pitch:1.2}),await this.over(520,t=>this.flat=
1-.68*Math.cos(t*11)*(1-t)**2),this.flat=1,this.world.count(this,"squashed"),await this.act(this.has("woozy")?"woozy":"failed"),await this.back()}async glide(v){let w=this.world,s=this.
ground,u=w.unit,lies2=this.pack.glide,hit=new Set([this]),weight=p=>p.pack.heavy||0,t0=now(),sound=0,trail=0,over5=!1;this.dir=Math.sign(v);let up=lies2&&this.player.play(this.pick(
"slip"),{dir:this.dir,at:lies2[0],stay:lies2});if(lies2||this.loop(this.pick("air")),w.together.ice.at(s,this.x)&&w.together.ice.spray(this,12,this.dir),await this.every(dt=>{let icy=w.
together.ice.at(s,this.x),slow=(icy?95:520)*u*dt,ends=w.surface(s.key)||s;icy&&now()>sound&&(w.sounds.effect("ice",{x:this.x,loud:clamp(Math.abs(v)/900,.25,.8),pitch:.8+Math.abs(v)/
2500}),sound=now()+420),icy&&now()>trail&&(w.together.ice.spray(this,2,-this.dir),trail=now()+70),this.x+=v*dt,v=Math.abs(v)<=slow?0:v-Math.sign(v)*slow;for(let p of w.pets){if(hit.
has(p)||p.key!==s.key||p.held||p.air||p.roof||p.gone||p.sink||p.side||p.silent)continue;let far=(p.x-this.x)*Math.sign(v);if(far<0||far>(p.half+this.half)*.8||Math.abs(v)<60)continue;
hit.add(p);let k=weight(p)>weight(this)?.4:.8,push=v*k;v*=1-k*.75,w.sounds.effect("thump",{x:p.x,loud:.6}),p.go(async()=>{await p.glide(push),await p.back()},"thrown")}for(let l of w.
littles)!l.lift&&!l.leaving&&l.surface===s.key&&Math.abs(l.x-this.x)<this.half&&l.hop(18);let[a,b]=[ends.x0,ends.x1],side=Math.sign(v);if(this.leaving=!!side&&this.ledge(side),side&&
(side<0?this.x<a-6:this.x>b+6)&&this.ledge(side))return over5=!0;if(!this.ledge(side)||!side){let[l,r]=this.range(ends);(this.x<l&&v<0||this.x>r&&v>0)&&(v*=-.45),this.x=clamp(this.
x,l,r)}return!v||now()-t0>6e3}),this.leaving=!1,this.world.count(this,"slipped"),over5){this.stray=now()+5e3+Math.random()*9e3,await this.fall(v,0,!1);return}if(this.x=clamp(this.x,
...this.range()),!up)return this.touch();await this.wait(250),this.player.go(),await this._(up)}above(){let l=this.world.standing(this).filter(s=>!s.hang&&this.x>=s.x0&&this.x<=s.x1&&
s.y>=this.y);return Math.min(this.world.layer.clientHeight,...l.map(s=>s.y))-this.y}async remember(vx,vy){let w=this.world,m=this.pack.moves.fly,{lines:lines2}=this.pack.recalls,t0=now();
Math.abs(vx)>60&&(this.dir=Math.sign(vx)),this.loop(m.id,{rate:1.8}),await this.every(dt=>{vy+=(-110*w.unit-vy)*Math.min(1,dt*9),vx*=Math.exp(-dt*3);let{x0,x1}=this.view;return this.
y=Math.max(this.y+vy*dt,Math.min(this.y,this.sky)),this.x=clamp(this.x+vx*dt,x0+this.half,x1-this.half),now()-t0>650}),lines2&&this.say(one(lines2),null,2200),this.loop(m.id);let l=w.
standing(this).filter(s2=>!s2.hang),stays=w.settings.wander==="none",below=l.filter(s2=>this.x>=s2.x0&&this.x<=s2.x1&&s2.y>=this.y).sort((a,b)=>a.y-b.y)[0],s=stays&&below||one(l)||
this.fallback();await this.wing(s,this.free(this.x+this.dir*(stays?40:90+Math.random()*260),s))}async wing(s,x){let way=this.way={key:s.key,x:clamp(x,...this.range(s))};this.heading=
s.key,await this.flap(way,s.y),this.land(this.world.surface(s.key)||s,way.x),this.way=null,await this.touch(this.pack.states.touchdown?"touchdown":"land")}async pane(){let w=this.world,
p=this.pack.pane,s=this.ground,{x0,x1}=this.view,far=side2=>side2>0?x1-this.x:this.x-x0,l=[-1,1].filter(side2=>far(side2)>this.half*5),side=l.length?one(l):far(1)>far(-1)?1:-1,wall=()=>side>
0?this.view.x1:this.view.x0,touching=(id3,f)=>wall()-side*this.front(id3,f),top=Math.min(this.sky,s.y);await this.flap(touching(this.pack.moves.fly.id,0),clamp(s.y-(60+Math.random()*
60)*w.unit,top,s.y),!0),this.dir=side;let end=this.pack.total(p.hit)-1,v=0;this.play(p.hit),await this.each(n=>{let f=Math.min(end,Math.floor(this.player.f));return this.player.id!==
p.hit?!1:(this.x=touching(p.hit,f),f>=p.slide&&(this.y+=v=Math.min(2*this.cell,v+.1*this.cell*n)),f>=end||this.y>w.layer.clientHeight-4*this.cell)}),await this.fall(0,60,!1),await this.
wait(250);for(let id3 of p.after.slice(0,-1))await this.play(id3);p.lines&&this.say(one(p.lines),null,3200),this.dir=side,await this.play(p.after.at(-1))}async drop(){if(this.world.
still){let to=this.fallback();this.land(to,this.free(this.homeX(to),to));return}await this.fall(),this.world.standing(this).some(q=>q.key===this.key)||await this.jump(this.fallback())}touch(state="\
land"){return this._(Promise.race([this.act(state,{rate:1.5}),this.wait(1200)]))}land(s,x=this.x){let[a,b]=this.range(s);this.on!==s.key&&(this.since=now()),this.on=s.key,this.hopped=
"",this.stray=0,this.perch=0,this.heading="",this.jumps="",this.air=!1,this.side=0,this.x=clamp(x,a,b),this.y=s.y}async jump(s,x,{anim,high,seat,on}={}){if(!s)return;let[a,b]=this.
range(s),x0=this.x,y0=this.roof?this.y+this.pack.body.h*this.cell:this.y,hang=!!s.hang;x=clamp(x??this.x,a,b);let sit=()=>{seat&&(this.perch=seat,this.y-=seat,on||this.world.nest.sits(
this))};if(this.world.still){this.land(s,x),sit();return}let way=this.way={key:s.key,x};if(this.heading=s.key,await this.away(),Math.abs(x-x0)>4&&(this.dir=x>x0?1:-1),this.flies&&!anim&&
!hang&&seat===void 0&&(Math.abs(x-x0)>220||y0-s.y>90)){await this.wing(s,x);return}this.air=!0,this.on="";let id3=anim||(hang?this.pack.hang.up:this.pick("air"));this.jumps=anim?"":
id3,this.loop(id3),anim||this.world.sounds.cue(this,"hop");let y1=hang?s.y+this.pack.body.h*this.cell:s.y-(seat||0),up=hang?10:high??Math.max(46,(y0-y1)*.25+46);await this.over(1e3*
clamp(Math.hypot(x-x0,y1-y0)/700,.42,1),t=>{this.x=lerp(x0,way.x,t),this.y=lerp(y0,y1,t)-up*hill(t)}),this.land(this.world.surface(s.key)||s,way.x),this.way=null,sit(),hang?await this.
act("tap"):!anim&&seat===void 0&&(this.pack.heavy&&this.world.quake(this,this.pack.heavy*.5),await this.touch())}async down(){this.roof&&await this.fall()}react(status){let was=this.
status;if(status!==was&&(this.status=status,status==="tool"&&(this.tooled=!0),this.turned=now()+Math.random()*450,was==="idle"&&(this.alert=this===this.world.pets[0]),!(this.held||
(this.busy==="moment"||this.busy==="secret")&&status!=="waiting")&&!(this.busy==="over"&&status!=="waiting"))){if(status==="idle"){this.busy==="work"&&this.go(async()=>{was==="suba\
gents"&&await this.act("thanks")});return}this.busy==="work"&&status!=="waiting"&&was!=="waiting"||this.busy==="act"&&was!=="idle"&&status!=="waiting"||this.go(()=>this.work(),"wor\
k")}}get doing(){return this.tooled&&["thinking","writing"].includes(this.status)?"tool":this.status}turnTo(t){let r=this.round;this.busy!=="work"||!r||r.state===this.doing||t<r.until||
t<this.turned+250||(this.round=null,r.pacing?this.way&&(this.way.x=this.x):this.player.finish()||this.player.settle(!0))}async pace(){let{world:w,ground:s,pack:P}=this,[a,b]=this.range(
s),far=this.half*3,ends=[-1,1].map(d=>{let x=this.x;for(let q=x+d*12;q>=a&&q<=b&&Math.abs(q-this.x)<=far&&!(w.covers(this,q,s)||w.crowded(this,q,s));q+=d*12)x=q;return x});if(w.still||
this.roof||ends[1]-ends[0]<this.half*1.5)return!1;let round2=this.round;round2.pacing=!0,this.seen("pace");let i=ends[1]-this.x>this.x-ends[0]?1:0;for(let n=0;n<3&&this.round===round2&&
(await this.stride(clamp(ends[i],...this.range()),P.pace),this.round===round2);n++,i=1-i)this.loop(this.pick("quiet")),await this.wait(350);return!0}async glance(what2){let id3=this.
pack.watches?.[what2]?.[0];id3&&this.pack.anims[id3]&&!this.roof&&await this.play(id3,{rate:clamp(this.pack.total(id3)/this.pack.fps(id3)/1.6,1,2.4)})}wince(){this.busy!=="work"||this.
air||now()<(this.winced||0)||!this.pack.watches?.ouch||(this.winced=now()+8e3,this.go(()=>this.glance("ouch")))}async work(){this.alert&&(this.alert=!1,this.status!=="waiting"&&await this.
glance("notice"));for(let last="";this.status!=="idle";){let now_=this.doing;now_==="tool"&&(this.tooled=!1),this.has(now_)||await this.down(),now_==="subagents"&&last!==now_&&await this.
act("calling"),last=now_;let P=this.pack,id3=this.pick(now_),once=P.total(id3)/P.fps(id3),each=(P.total(id3)-P.intro(id3)-P.outro(id3))/P.fps(id3);if(this.round={state:now_,until:now()+
Math.max(1600,P.intro(id3)/P.fps(id3)*1e3+1200)},id3==="pace"&&P.pace){await this.pace()||await this.play(P.states[now_].find(x=>x!==id3),{cycles:2});continue}this.inwards(id3),await this.
play(id3,{cycles:P.anims[id3].once?1:Math.max(1,Math.round((5-once)/each)+1)})}}async back(){this.status!=="idle"&&(this.busy="work",await this.work())}moment(kind,news){if(this.pack.
states[kind]){if(this.held||this.air){this.owed={kind,news,till:now()+8e3};return}this.owed=null,this.go(async()=>{this.has(kind)||await this.down(),await this.act(kind),news&&(this.
say(news),await this.wait(600)),await this.back()},"moment")}}get ducks(){return this.world.mode()==="peek"&&!!this.pack.states.over&&this.status!=="waiting"&&!this.roof&&!this.held&&
!this.air&&!this.gone&&!this.side}duckDown(){this.go(async()=>{await this.away(),this.loop(this.pick("over")),await this.every(()=>!this.ducks),await this.away(),await this.back()},
"over")}think(t){let w=this.world,s=w.settings;if(this.held||this.air||w.water?.has(this))return;if(this.owed&&!["drop","thrown"].includes(this.busy)){let{kind,news,till}=this.owed;
if(this.owed=null,t<till)return this.moment(kind,news)}this.turnTo(t);let there=w.surface(this.on),story=["secret","moment"].includes(this.busy);if(this.lostAt=this.on&&!there?this.
lostAt||t:0,this.on&&!w.standing(this).some(q=>q.key===this.on)&&(!story||!there&&t-this.lostAt>250)){let to=this.fallback();if(!there&&(this.gone||this.sink||this.side)){this.on=to.
key,this.x=clamp(this.x,...this.range(to)),this.go(()=>this.back());return}if(to.key!==this.on){this.go(async()=>{w.surface(this.on)?await this.jump(to):await this.drop()});return}}
if(this.ducks&&["","work","sleep"].includes(this.busy))return this.duckDown();!this.asleep&&t-(this.ate??=t)>=6e4&&(this.ate=t,this.own.empty<HUNGRY&&(this.own.empty++,w.store()));
let out=this.busy||this.status!=="idle"||this.roof||t<(this.outAt||0)?void 0:w.together.inMiddle(this);if(out!==void 0){this.outAt=t+1500,this.go(async()=>{await this.walk(out),this.
loop(this.idle())});return}if(w.nest.thinks(this,t)||this.makeWay(t)||this.busy||this.status!=="idle")return;if(this.food){this.go(()=>this.dine());return}if(t<this.nextAt)return;if(s.
sleep&&t-w.touched>s.sleep*6e4){if(!w.calm()&&!w.still&&!w.together.hush?.open&&w.together.rouse(this))return;this.sleep();return}if(this.nextAt=t+2e3,w.calm()||w.still||w.together.
hush?.open||w.together.show(this))return;let roam=ROAM[s.wander],lost=this.stray&&t>this.stray,old=one([...w.things.set].filter(q=>!q.by&&q.surface===this.key&&t-q.born>15e3));if(lost){
let l=w.reach(this).filter(q=>q.key!==this.on&&!q.hang),to=roam>0?one(l.filter(q=>w.roomy(this,q)))||one(l):this.fallback();if(this.stray=0,to&&to.key!==this.on){this.go(()=>this.jump(
to,roam>0?this.x:this.free(this.homeX(to),to)));return}}let due=this.due(t);if(due){due.tried=t,this.use(due);return}if(!w.together.showing(this)&&(w.odds.due("egg")&&this.secret()||
roam>0&&w.odds.due("scene")&&w.together.any(this)))return;let p=Math.random(),corner=null,may=(chance,ok=!0)=>ok?(p-=chance,p<0):!1;this.peckish&&this.has("hungry")&&w.odds.t>=(this.
begs??=w.odds.t+HUNGER*60*Math.random())?(this.begs=w.odds.t+HUNGER*60,this.go(()=>this.act("hungry"))):may(SMALL.fetch,w.things.size<s.things)?this.fetch():may(SMALL.old,!!old)?this.
use(old):may(SMALL.lurk,roam>0&&!!(corner=this.corner()))?this.lurk(corner):may(SMALL.stroll,roam>0)?this.stroll(roam):this.idly()}due(t){let w=this.world,wait=Math.min(75e3,(w.settings.
tidy||5)*3e4);return[...w.things.set].find(q=>{let age=t-q.born,here=q.surface===this.key;return q.by||age<wait||t-(q.tried||0)<15e3||!w.surface(q.surface)?!1:q.pet===this?here||w.
reach(this).some(s=>s.key===q.surface):here&&age>wait*1.5})}makeWay(t){if(this.busy&&!["work","sleep","hello"].includes(this.busy)||this.gone)return this.inWay=0,!1;if(t-(this.lookedAt||
0)<600)return!1;this.lookedAt=t;let w=this.world,s=this.ground;if(!w.covers(this,this.x,s)&&!(this!==w.pets[0]&&w.crowded(this,this.x,s)))return this.inWay=0,!1;if(this.inWay||=t,t-
this.inWay<600)return!1;let x=w.clear(this,s),full=this!==w.pets[0]&&!w.roomy(this,s);if(this.inWay=x===void 0?t+8e3:0,(x===void 0||full)&&!s.hang){let to=w.reach(this).find(q=>q.key!==
s.key&&!q.hang&&w.roomy(this,q)&&w.clear(this,q,this.x)!==void 0);if(to)return this.go(async()=>{await this.jump(to,w.clear(this,to,this.x)),await this.back()}),!0}return x===void 0||
Math.abs(x-this.x)<5?!1:(this.go(async()=>{await this.walk(x),await this.back()}),!0)}idly(){let mine=!this.roof&&this.reaction("idle");if(mine)return void this.go(()=>this.respond(
mine));let l=Object.values(this.pack.moments||{});!l.length||this.roof||Math.random()<.85?this.go(()=>this.act(!this.roof&&this.wintry&&Math.random()<.2?"snowy":"moment")):this.go(
async()=>{let stage2=this.scene=new Scene(this);await stage2._(one(l)(stage2))})}suits(list3){let cold=id3=>["winter","christmas"].includes(this.pack.wear.find(x=>x.id===id3)?.season);
return has(this.wears,list3)||list3.some(cold)&&String(this.wears).split("+").some(cold)}get wintry(){return!!this.pack.states.snowy&&this.world.settings.season&&isWinter(new Date)}sleep(){
this.go(async()=>{let bed=!this.roof&&this.world.nest.sitter!==this&&this.has("bedtime")&&Math.random()<.5;bed&&await this.act("bedtime"),this.asleep=!0,this.root.classList.add("px\
m-asleep"),this.loop(bed?this.pack.states.asleep[0]:this.pick("asleep")),await NEVER},"sleep")}stroll(k){this.go(async()=>{if(this.pack.pane&&this.flies&&!this.roof&&k>.3&&Math.random()<
this.pack.pane.odds)return this.pane();let w=this.world,others=now()<this.perched?[]:w.reach(this).filter(s2=>s2.key!==this.on&&(s2.hang||w.roomy(this,s2))),up=others.filter(s2=>s2.
high||s2.hang),far=this.flies||this.pack.hang?.3:.15;if(others.length&&Math.random()<(k===1?.4:k>.4?Math.max(.24,far):.08)+(now()-this.since>6e4?k*.8:0)){let l=up.length&&Math.random()<
.6?up:others,to=one([...new Set(l.map(s3=>s3.place))]),s2=one(l.filter(s3=>s3.place===to));this.has("edge")&&!s2.hang&&s2.y>this.ground.y+40&&await this.peer(s2),await this.jump(s2,
clamp(this.x,s2.x0,s2.x1)),(s2.high||s2.hang)&&(this.perched=now()+9e4+Math.random()*18e4)}let s=this.ground,[a,b]=this.range(s),home=this.homeX(s),x=home;for(let i=0;i<8&&(Math.abs(
x-this.x)<60||w.covers(this,x,s));i++)x=clamp(home+(Math.random()-.5)*2*(b-a)*k,a,b);let odd=Object.keys(this.pack.moves).filter(m=>{let q=this.pack.moves[m];return!["walk","run","\
carry"].includes(m)&&!q.hidden&&allowed(q,this.level)&&(!q.wear||this.suits(q.wear))});await this.walk(this.free(x),this.roof||!odd.length||Math.random()<.7?void 0:one(odd))})}async peer(s){
let[a,b]=this.range(),side=Math.abs(this.x-a)<Math.abs(this.x-b)?-1:1;(side>0?this.ground.x1:this.ground.x0)===clamp(side>0?this.ground.x1:this.ground.x0,s.x0,s.x1)&&(await this.walk(
side>0?b:a),this.dir=side,await this.play(this.pick("edge")))}muted(id3){return this.own.secrets.includes(id3)&&this.world.settings.muted.includes(`${this.id}:${id3}`)}secrets(){let w=this.
world;return this.pack.secrets.filter(s=>!s.on&&!this.muted(s.id)&&allowed(s,this.level)&&(!s.wear||this.suits(s.wear))&&(!s.needs||s.needs!=="ceiling"||w.above(this.x)))}secret(id3,turn){
let w=this.world,name2=`egg:${this.id}:`,l=w.odds.fresh(name2,this.secrets(),x=>x.id),fresh=l.filter(s2=>!this.own.secrets.includes(s2.id));id3||(turn=w.together.turn(this,l));let s=turn?.
egg||(id3?this.pack.secrets.find(x=>x.id===id3):fresh.length&&Math.random()<.7?one(fresh):one(l));return s?(w.odds.took("egg",name2+s.id,!!id3),this.go(async()=>{this.roof&&!s.anywhere&&
await this.down(),s.byHand||await this.stage(w.crowded(this,this.x,this.ground)?this.free(this.x):this.x);let stage2=this.scene=new Scene(this),found=()=>{stage2.open&&this.world.found(
this,s)},soon=s.byHand?0:setTimeout(found,5e3);stage2.found=found,stage2.secret=s,id3&&(turn||=w.together.chance(this,s)),turn||w.together.onStage(this,stage2),turn&&await stage2._(
w.together.twist(stage2,turn))||await(typeof s.play=="function"?stage2._(s.play(stage2)):this.play(s.play||s.id)),clearTimeout(soon),s.byHand||found()},"secret"),this.asked||=!!id3,
!0):!1}special(id3){let a=this.pack.acts?.find(x=>x.id===id3);a&&(this.go(async()=>{await this.down(),await this.stage();let stage2=this.scene=new Scene(this);typeof a.play=="funct\
ion"?await stage2._(a.play(stage2)):await this.play(a.play)}),this.asked=!0)}meet(what2){let s=this.pack.secrets.find(x=>x.on===what2);s&&allowed(s,this.level)&&!this.muted(s.id)&&
(this.met=s,this.world.found(this,s))}trick(){let l=this.own.secrets.filter(id3=>!this.muted(id3)&&!this.pack.secrets.find(s=>s.id===id3).on);l.length&&Math.random()<.5?this.secret(
one(l)):this.idly()}coin(text4){this.go(async()=>{await this.down();let w=this.world,far=(this.pack.coinAt??COIN_AT)*this.cell,[a,b]=this.range();this.pack.turn!=="dir"?await this.
walk(clamp(this.x,a,Math.max(a,b-far))):(this.x+this.dir*far>b||this.x+this.dir*far<a)&&(this.dir*=-1);let side=this.pack.turn==="dir"?this.dir:1;this.dir=side,await this.act(this.
has("coin")?"coin":"give"),this.dir=side,w.things.coin(this,this.x+this.dir*far),this.say(text4,()=>w.onPanel(this.id,"looks"),5e3,null,coinIcon),await this.act("done")},"moment")}fetch(id3){
if(!id3&&this.world.lucky())return this.world.coin(this,this.world.t("coinFound"));this.go(async()=>{await this.down();let t=this.pack.things.find(x=>x.id===id3)||one(this.pack.things);
await this.bring(t,t.id)})}deliver(t,item){this.go(async()=>{await this.down(),await this.bring(t,item),t.mail&&await this.offer()})}async offer(){this.say(one(this.pack.post||["A \
parcel for you!"])),await this.act("waiting")}present(t){this.go(async()=>{await this.approach(t,this.pack.body.reach?this.reach:this.half+6)&&(this.world.things.kick(t,0,190),await this.
offer())})}async bring(t,item){let w=this.world,[a,b]=this.range(),from=this.x,left2=from-a<b-from,room2=(b-a)*Math.max(.12,ROAM[w.settings.wander]*.5),side=this.pack.turn==="dir"||
left2?1:-1,far=item?this.laid(item):this.lays,fits2=x=>w.things.room(x+side*far,this.ground)-side*far;await this.walk(left2?a:b,"run"),await this.duck(),await this.wait(700),this.dir=
left2?1:-1;let hangs=null;item?(this.item=item,this.holding={thing:t,carried:!0}):(hangs=w.things.drop(this,t),hangs.by=this,w.things.place(hangs)),this.loop(this.pack.moves.carry.
id,item?{item}:{}),await this.rise(),await this.walk(clamp(fits2(this.free(clamp(from+(left2?1:-1)*Math.random()*room2,a+20,b-20))),a,b),"carry"),this.dir=side,this.item=null,await this.
_(this.player.play(this.pick("give"),{...item&&{item},dir:this.dir})),this.holding=null,hangs?w.together.put(hangs,!0):w.things.drop(this,t,{x:this.x+this.dir*far})}async approach(t,far,side=0){
let s=this.world.surface(t.surface);await this.down(),s&&this.key!==s.key&&await this.jump(s);let[a,b]=this.range(),fits2=k=>t.x+k*far>=a-4&&t.x+k*far<=b+4,back2=side||(this.pack.turn===
"dir"||this.x<t.x?-1:1);return!fits2(back2)&&fits2(-back2)&&(back2=-back2),await this.walk(t.x+back2*far),!t.live||t.by?!1:(this.dir=t.x>this.x?1:-1,!0)}unwrap(t){this.go(async()=>{
let w=this.world,{post}=w;if(!await this.approach(t,this.pack.body.reach?this.reach:this.half+6))return;let{version}=post.mail.due()||{},stage2=this.scene=new Scene(this);this.holding=
{thing:t.thing,on:t.surface,x:t.x},await stage2._(unpack(stage2,t,()=>this.holding=null,async({x,y})=>{let{u}=stage2;stage2.burst(x,y,PAPER,26,60*u,2.5*u),version&&stage2.bit(x,y-4*
u,{text:version,color:"#ffe08a",size:Math.max(16,12*u),to:[[0,-34*u],[0,-38*u],[0,-40*u,0]],ms:2200,easing:"ease-out"}),stage2.set(this.has("happy")?"happy":this.idle()),await stage2.
wait(1500),post.show(this)})),await this.act("party")},"secret"),this.asked=!0}use(t){if(!t.live)return;let own2=this.pack.things.find(x=>x.id===t.thing.id);if(!own2||!(own2.gives||
this.same(t))){this.world.together.fiddle(this,t);return}this.go(async()=>{let w=this.world,k=own2,far=this.apart(k.id,k.gives?null:k.use),back2=this.pack.turn==="flip"&&!t.even&&!k.
gives&&this.pack.faces*(t.flip?1:-1);if(!await this.approach(t,far,back2))return;t.known||(w.count(this,"item:"+k.id),w.earn(this,"thing"),t.known=!0);let mine=this.holding={thing:t.
thing,on:t.surface,x:t.x,known:!0};if(k.gives&&typeof k.use!="function"){let stage2=this.scene=new Scene(this),food=k.gives==="snack"&&w.treat(this),news="";await stage2._(unpack(stage2,
t,()=>{this.holding=null,food&&(news=w.snack(this,food))},from=>food?pocket(stage2,food,from).then(()=>this.say(news)):hatch(stage2,from))),await(food?this.play(k.use):this.act("ta\
p"));return}if(w.things.take(t),k.quick||await this.grab(k.id,k.use),typeof k.use=="function"){let stage2=this.scene=new Scene(this);await stage2._(k.use(stage2,t.x))}else mine.using=
!0,await this._(this.player.play(k.use,{skip:!0,item:k.id,dir:this.dir}));this.holding=null,k.gives==="snack"?this.say(w.snack(this)):k.says&&this.say(this.called(one(this.pack.sayings)),
null,6e3)})}same(t){if(t.pet.pack===this.pack)return!0;let[a,b]=[t.pet,this].map(p=>p.pack.thing(t.thing.id));return a.w===b.w&&a.h===b.h&&a.px.every((c,i)=>(c||null)===(b.px[i]||null))}feed(id3){
let f=this.pack.foods.find(x=>x.id===id3),own2=this.own;return!f||!own2.snacks[id3]||this.held?!1:(this.wanted=this.peckish,own2.snacks[id3]--,own2.empty=0,this.meals++,this.world.
store(),this.dining===this.run&&this.busy?(this.served?this.served.push(f):this.serve(f),!0):(this.go(async()=>{await this.down();for(let x of this.served)this.serve(x);this.served=
null,await this.wait(this.world.still?0:650),await this.dine()}),this.dining=this.run,this.served=[f],!0))}serve(f){let w=this.world,[a,b]=this.range(),first=this.pack.turn!=="dir"&&
this.x+this.half*2.2>b?-1:1,wide2=this.pack.thing(f.id).w*w.unit,near3=[...w.things.meals,...w.things.set].filter(t=>t.surface===this.key),clear=x2=>near3.every(t=>Math.abs(t.x-x2)>
(t.w*w.unit+wide2)/2+2*w.unit),spots2=[first,-first].flatMap(side2=>Array.from({length:24},(_,i)=>[this.x+side2*(this.half*1.6+i*wide2/2),side2])),free2=spots2.filter(([x2])=>x2>=a&&
x2<=b&&clear(x2)),others=w.pets.filter(q=>q!==this&&q.key===this.key),mine=([x2])=>others.every(q=>Math.abs(q.x-x2)>q.half+wide2/2&&x2>q.x==this.x>q.x),[x,side]=free2.find(mine)||free2[0]||
[clamp(spots2[0][0],a,b),first];w.things.drop(this,f,{x,falls:!0,meal:!0,flip:this.pack.turn==="flip"&&side*this.pack.faces<0})}get food(){let w=this.world;return[...w.things.meals].
filter(t=>t.pet===this&&w.surface(t.surface)).sort((p,q)=>(q.surface===this.key)-(p.surface===this.key)||Math.abs(p.x-this.x)-Math.abs(q.x-this.x))[0]}async dine(){for(this.dining=
this.run;this.food;){for(let t;t=this.food;)await this.eat(t);(this.wanted||this.meals%3===0)&&await this.act("full"),this.wanted=!1}}giveBack(f){let{snacks}=this.own;snacks[f.id]=
Math.min(MAX_SNACKS,snacks[f.id]+1),this.world.store()}apart(item,id3){let spot2=this.lying(item,id3)||this.lying(item,one(this.pack.states.take||[""]));return spot2?spot2*this.cell:
this.pack.body.reach?this.reach:this.half+6}lying(item,id3,last){return this.pack.anims[id3]?spotOf(this.pack,id3,item,this.dir,last):0}laid(item){return this.lying(item,this.pack.
states.give?.[0],!0)*this.cell||this.lays}async grab(item,id3){let{take:take2}=this.pack.states;return this.lying(item,id3)?!0:(take2&&await this._(this.player.play(one(take2),{item,
dir:this.dir})),!!take2)}async eat(t){let w=this.world,f=t.thing,s=w.surface(t.surface),far=this.apart(f.id,f.eat);await this.down(),s&&this.key!==s.key&&await this.jump(s);let[a,b]=this.
range(),side=this.pack.turn==="dir"?1:Math.sign(t.x-this.x)||1;for(this.pack.turn!=="dir"&&(t.x-side*far<a-4||t.x-side*far>b+4)&&(side=-side),await this.walk(t.x-side*far);t.live&&
t.alt>0;)await this.wait(60);if(!t.live)return;this.dir=side,w.things.take(t),this.holding={meal:f};let got=await this.grab(f.id,f.eat);this.holding.eats=!0,await this._(this.player.
play(f.eat,{item:f.id,dir:side,skip:got||f.skip})),this.holding=null,w.count(this,"feed"),w.count(this,"feed:"+f.id),w.earn(this,"fed"),f.after&&await this.play(f.after)}growUp(level,coins){
this.go(async()=>{this.has("growing")||await this.down(),await this.act("growing");for(let k of[1.12,1,1.18,1])this.size=this.world.still?1:k,await this.wait(90);this.say(this.world.
t(coins?"levelCoins":"level",{n:level,coins}),()=>this.world.onPanel(this.id,coins?"looks":"care"),9e3,null,coins?coinIcon:""),await this.act("done"),await this.back()},"moment")}dressUp(){
this.hit.ariaLabel=this.more.ariaLabel=this.world.t("open",{name:this.name});let s=this.world.settings,wear=wearing(this.pack,this.own,s),colour3=coloured(this.pack,this.own,s);wear===
this.wears&&colour3===this.colour||(this.wears=wear,this.colour=colour3,this.player.dress=this.pack.dress(wear,colour3),this.measure(),this.player.redraw=!0)}costume(wear){this.played=
!!wear,this.player.dress=this.pack.dress(wear||this.wears,this.colour),this.player.redraw=!0}measure(){let p=this.pack,id3=p.states.idle[0],px=p.draw(id3,Math.min(6,p.total(id3)-1),
this.player.dress),half=Math.round(p.body.w*.35),top=0;scan:for(;top<p.feet.y;top++)for(let x=p.feet.x-half;x<=p.feet.x+half;x++)if(px[top*p.W+x])break scan;this.tall=clamp(p.feet.
y-top,p.body.h*.6,p.body.h+16)}renew(){this.meals=0,this.dressUp(),this.go(()=>this.act("hello"),"hello")}say(text4,act,ms=4500,about=null,pic2=""){if(this.dead||this.asking&&!about||
(this.hush(),!this.world.settings.bubbles&&!act))return;this.asking=about;let b=el(act?"button":"div","pxm-say",this.world.layer);act?b.onclick=()=>{act(),this.hush()}:b.setAttribute(
"role","status"),b.textContent=this.world.line(text4),pic2&&b.prepend(Object.assign(el("img","pxm-pic"),{src:pic2,alt:""})),this.bubble=b,ms&&setTimeout(()=>{this.bubble===b&&(about&&
(this.world.answered=about),this.hush())},ms),this.placeBubble()}hush(){let b=this.bubble;this.bubble=null,this.asking=null,b&&(b.classList.add("pxm-fade"),setTimeout(()=>b.remove(),
200))}get silent(){return this.gone||this.held||!!this.side||this.sink>.5}bubbleAt(x,s){let b=this.bubble,v=this.world.view(x,s?s.y:this.y),wide2=b.offsetWidth,high=b.offsetHeight,
body=this.high*(1-Math.max(this.sink,this.busy==="over"?.5:0)),hang=!!s?.hang,top=s?s.y:this.y,[lo,hi,over5]=[v.x0+6,v.x1-6,v.y0+6],fit=l2=>clamp(l2,lo,Math.max(lo,hi-wide2)),free2=l2=>l2>=
lo&&l2+wide2<=hi&&!this.world.pets.some(p=>p!==this&&p.x+p.half>l2&&p.x-p.half<l2+wide2&&Math.abs(p.y-this.y)<body);if(this.asking){let gap2=this.half+10,l2=[x+gap2,x-gap2-wide2].find(
free2);if(l2!==void 0)return{x:l2,y:hang?top+body*.3:top-body*.5-high/2}}let y=hang?top+body+8:top-body-5*this.world.unit-high;if(y>=over5)return{x:fit(x-wide2/2),y};let gap=this.half+
10,l=x+gap+wide2<=hi?x+gap:x-gap-wide2;return{x:fit(l),y:Math.max(over5,top-body)}}inTheWay(b){let l=[];for(let q of this.world.pets){if(q===this)continue;!q.silent&&!this.roof&&l.
push({x0:q.x-q.half*.85,x1:q.x+q.half*.85,y0:q.y-q.high,y1:q.y-q.high*.2});let o=q.bubble&&q.said;o&&q.bubble.since<b.since&&l.push({x0:o.x-4,x1:o.x+o.w+4,y0:o.y-4,y1:o.y+o.h+4})}return l}placeBubble(){
let b=this.bubble,p=this.bubbleAt(this.x,this.roof?this.ground:null),[w,h]=[b.offsetWidth,b.offsetHeight],v=this.view,top=v.y0+6;!this.asking&&!this.ground.hang&&!this.sink&&(b.up=
Math.max(b.up||0,this.peak),p.y=Math.max(top,p.y-b.up));let from=p.y,l=this.inTheWay(b),hits2=(x,y)=>l.some(o=>x<o.x1&&x+w>o.x0&&y<o.y1&&y+h>o.y0);if(b.since??=now(),hits2(p.x,p.y)){
let fit=l2=>clamp(l2,v.x0+6,Math.max(v.x0+6,v.x1-w-6)),sides=[p.x,fit(this.x-16),fit(this.x+16-w),fit(this.x-w*.25),fit(this.x-w*.75)],try_=([k,up])=>p.y-up>=top&&!hits2(sides[k],p.
y-up),at4=b.place&&try_(b.place)?b.place:null;for(let up=0;!at4&&p.y-up>=top;up+=6){let k=sides.findIndex((_,i)=>try_([i,up]));k>=0&&(at4=[k,up])}b.place=at4,at4&&Object.assign(p,{
x:sides[at4[0]],y:p.y-at4[1]})}else b.place=null;this.said={x:p.x,y:p.y,w,h},b.style.transform=`translate(${Math.round(p.x)}px,${Math.round(p.y)}px)`;let over5=!this.asking&&!this.
ground.hang&&p.y+h<this.y-this.high&&this.x>p.x&&this.x<p.x+w;b.classList.toggle("pxm-tail",over5),over5&&(b.style.setProperty("--at",`${Math.round(clamp(this.x-p.x,14,w-14))}px`),
b.style.setProperty("--far",`${Math.round(from-p.y)+7}px`))}pointer(){let h=this.hit,w=this.world,d=null;h.onpointerdown=e=>{e.button||(d={x:e.clientX,y:e.clientY,ox:this.x,oy:this.
roof?this.y+this.pack.body.h*this.cell:this.y,path:[]},h.setPointerCapture(e.pointerId))},h.onpointermove=e=>{if(!d)return;let x=e.clientX-d.x,y=e.clientY-d.y,t=now();!d.go&&Math.hypot(
x,y)>6&&(d.go=this.held=!0,this.hush(),this.go(async()=>{this.air=!0,this.on="",this.hopped="",this.gone=!1,this.sink=0,this.side=0,this.size=this.flat=1,this.root.classList.add("p\
xm-held"),this.loop(this.pick("drag")),d.shake=new Shake(this),this.shake=d.shake,await hold(this)},"held")),d.go&&(this.x=d.ox+x,this.y=d.oy+y,d.shake?.move(e.clientX,e.clientY),d.
path=[...d.path.filter(p=>t-p[2]<90),[e.clientX,e.clientY,t]])};let drop2=()=>{let q=d;if(d=null,!q)return;if(w.touched=now(),!q.go){this.tap();return}let a=q.path[0],z=q.path[q.path.
length-1],dt=a&&z&&now()-z[2]<60?(z[2]-a[2])/1e3:0,v=i=>dt>.01?clamp((z[i]-a[i])/dt,-THROW,THROW):0;this.held=!1,this.shake=null,q.shake?.calm(),this.root.classList.remove("pxm-hel\
d"),this.air=!1;let above=s=>this.y-this.pack.body.h*this.cell-s.y,up=this.pack.hang&&w.standing(this).filter(s=>s.hang&&this.x>=s.x0&&this.x<=s.x1&&above(s)>-160&&above(s)<80).sort(
(a2,b)=>Math.abs(above(a2))-Math.abs(above(b)))[0],y=this.y,x=this.x;this.go(async()=>{if(this.met=null,up)await this.jump(up,x);else{this.y=y;let r=this.flies&&!q.shake?.dizzy&&this.
pack.recalls;await this.fall(v(0),v(1),null,r&&Math.random()<r.odds?150+Math.random()*350:1/0)}w.nest.under(this)&&await w.nest.caught(this),this.stay();let s=this.met;s?.play&&(this.
scene=new Scene(this),await this.scene._(s.play(this.scene))),q.shake?.dizzy&&!up&&await q.shake.after(),await this.back()},"drop")};h.onpointerup=drop2,h.onpointercancel=drop2,h.onkeydown=
e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),w.onPanel(this.id))},h.oncontextmenu=e=>{e.preventDefault(),w.onPanel(this.id)},this.more.onclick=()=>w.onPanel(this.id)}tap(){
let w=this.world;if(this.asking){w.answer();return}if(clearTimeout(this.tapT),this.taps++,this.tapT=setTimeout(()=>{this.taps=0},900),w.count(this,"tap"),this.air||this.busy==="sec\
ret"||this.busy==="moment"||this.busy==="tap"&&this.taps<4)return;let woke=this.asleep;woke&&w.count(this,"wake"),this.go(async()=>{await this.act(woke?"waking":this.taps>=4?"tickl\
e":"tap"),await this.back()},"tap")}step(t,dt,look2){let eyes=look2&&!this.asleep&&this.pack.gaze?.eyes?{lx:clamp((look2.x-this.x)/160,-1.4,1.4)*(this.pack.turn==="flip"&&this.flip?
-1:1),ly:clamp((look2.y-this.y+this.pack.body.h*this.cell*.6)/160,-1,1)}:void 0,flip=this.mirrored,gaze=this.watch(dt,look2);flip!==this.flip&&(this.player.redraw=!0),this.flip=flip,
!this.part||this.part.open||this.busy!=="group"?this.late=0:t-(this.late||=t)>9e3&&this.go(()=>this.back());let n=this.player.step(t,{...eyes,gaze:gaze&&gaze.view(flip),flip,room:this.
margins});if(this.moves.length){let l=this.moves,r=this.run;this.moves=[];let keep2=[];for(let m of l){let over5;if(m.fn){let k=Math.min(1,(t-m.t0)/Math.max(1,m.ms));m.fn(k),over5=
k>=1}else over5=m.tick?m.tick(dt):n>0&&m.frames(n);over5?m.ok():keep2.push(m)}r===this.run&&(this.moves=[...keep2,...this.moves])}if(!this.held&&!this.air){let s=this.world.surface(
this.on);if(s){this.y=s.y-this.perch;let[a,b]=this.range(s);this.stood===s.key&&Math.abs(s.y-this.wasY)>70&&!this.gone&&!this.side&&!this.world.still&&!s.hang?(this.y=this.wasY-this.
perch,this.stood="",this.go(async()=>{s.y>this.y?await this.fall():(this.air=!0,await this.jump(s,this.x)),await this.back()},"drop")):this.stood=s.key,this.wasY=s.y,!this.side&&!this.
leaving&&(this.x<a||this.x>b)&&(s.cut&&!this.gone&&!this.world.still&&(this.x<s.x0-this.half||this.x>s.x1+this.half)?(this.stood="",this.go(async()=>{await this.fall(0,-240,!1),await this.
back()},"thrown")):this.x=clamp(this.x,a,b))}}this.shake?.step(),this.scene?.step(t),this.put(dt)}watch(dt,look2){let{pack}=this;if(pack.gaze===!1)return;let g=this.gaze||=new Gaze(
pack.gaze);if(!(!this.busy&&!this.scene&&!this.item&&!this.held&&!this.air&&!this.asleep&&!this.roof&&!this.gone&&!this.side&&this.status==="idle"&&pack.states.idle.includes(this.player.
id)&&!this.world.still&&!this.world.calm())){g.stop();return}let side=g.step(dt,look2&&{dx:look2.x-this.x,dy:look2.y-(this.y-pack.body.h*this.cell*.75)},this.half/45,this.dir);return side&&
(this.dir=side),g}get margins(){if(this.roof)return;let c=this.cell,{x0,y0,x1}=this.view,l=Math.max(this.x-x0,this.half)/c,r=Math.max(x1-this.x,this.half)/c;return[...this.mirrored?
[r,l]:[l,r],(this.y-y0)/c].map(Math.floor)}get mirrored(){return this.pack.turn==="flip"&&this.dir*this.pack.faces<0}put(dt){let p=this.pack,w=this.world,c=this.cell,roof2=this.roof,
feet=roof2?p.hang.feet:p.feet,flat=this.flat??1,lane=this.lane||0,over5=this.busy==="over",peek=w.mode()==="peek"&&this.status!=="waiting"&&!this.held&&!this.air&&(roof2||!p.states.
over)?.55:0;this.low=(this.low??peek)+(peek-(this.low??peek))*Math.min(1,dt*6),Math.abs(peek-this.low)<.01&&(this.low=peek);let sink=Math.max(ease(this.sink),this.low),off2=sink*(roof2?
p.H-feet.y:feet.y)*c*(this.low===sink&&sink?p.body.h/feet.y:1),flip=this.mirrored,side=this.side,edge2=side&&(side>0?this.ground.x1:this.ground.x0),hide=this.gone||w.mode()==="hidd\
en";this.flip=flip;let key=[this.close,crisp(this.x),crisp(this.y),c,this.high,hide,flip,off2,roof2,side,edge2,flat,lane,this.row,over5].join();if(key!==this.drawn){this.drawn=key,
w.stirred=now();let s=this.canvas.style,h=this.hit.style,bw=p.body.w*c,seen=over5?p.body.h*c*.5:off2,bh=Math.max(0,this.high-seen),top=roof2?this.y:this.y-bh;this.root.style.visibility=
hide?"hidden":"",this.root.style.zIndex=this.row||"",s.width=p.W*c+"px",s.height=p.H*c+"px",s.transform=`translate(${crisp(this.x-feet.x*c)}px,${crisp(this.y-feet.y*c+(roof2?-off2:
off2)+lane)}px)${flip?` translateX(${2*feet.x*c}px) scaleX(-1)`:""}${flat===1?"":` translate(${feet.x*c}px,${feet.y*c}px) scale(${1+(1-flat)*.45},${flat}) translate(${-feet.x*c}px,${-feet.
y*c}px)`}`,s.clipPath=roof2&&off2>=1?`inset(${feet.y*c+off2}px -40px -40px)`:cutAt({left:this.x-(flip?p.W-feet.x:feet.x)*c,wide:p.W*c,side,edge:edge2,flip,low:off2<1?0:Math.max(0,(p.
H-feet.y)*c+off2)});let x0=side<0?Math.max(this.x-bw/2,edge2):this.x-bw/2,x1=side>0?Math.min(this.x+bw/2,edge2):this.x+bw/2;h.width=Math.max(0,x1-x0)+"px",h.height=Math.max(14,bh)+
"px",h.transform=`translate(${crisp(x0)}px,${crisp(top)}px)`,this.close&&this.dots(seen,lane)}this.bubble&&this.silent?this.hush():this.bubble&&this.placeBubble()}get rim(){let{dress}=this.
player,p=this.pack,roof2=this.roof&&!!p.hang;if(this.rims?.dress!==dress||this.rims.roof!==roof2){let far=new Array(p.W).fill(0),feet=roof2?p.hang.feet:p.feet;for(let id3 of roof2?
[p.hang.states.idle[0]]:[p.states.idle[0],p.moves.walk.id])for(let f=0;f<Math.min(p.total(id3),96);f+=3)p.draw(id3,f,dress).forEach((on,i)=>{if(!on)return;let x=i%p.W,y=(i-x)/p.W;far[x]=
Math.max(far[x],roof2?y-feet.y+1:feet.y-y)});this.rims={dress,roof:roof2,far,x:feet.x}}return this.rims}dots(off2,lane){let c=this.cell,{roof:roof2,far,x:mid}=this.rim,v=this.view,
size2=2*Math.round(7+1.75*c),r=size2/2,box=size2+8,turned2=this.mirrored?-1:1,spot2=side=>{let x2=side*this.half*.85,up=0;for(let dx=-r;dx<=r;dx++){let n=far[Math.floor(mid+turned2*
(x2+dx)/c)]||0;up=Math.max(up,n*c+Math.sqrt(r*r-dx*dx))}return{side,x:this.x+x2,up:up+2}},fits2=s2=>s2.x>v.x0+box/2&&s2.x<v.x1-box/2,both=[-1,1].map(spot2),s=both.find(q=>q.side===
this.dotted);if(!s||!fits2(s)){let back2=this.pack.turn==="flip"?-this.dir:both[0].up<both[1].up?-1:1;s=both.find(q=>q.side===back2),fits2(s)||(s=both.find(fits2)||s),this.dotted=s.
side}let e=this.more.style,[lo,hi]=[v.x0+box/2,Math.max(v.x0,v.x1-box)+box/2],x=clamp(s.x,lo,hi),y=roof2?this.y+s.up-off2:this.y-s.up+off2+lane,out=0;if(y<v.y0+box/2)for(y=v.y0+box/
2;far.some((n,i)=>n&&Math.abs(turned2*(i-mid)*c-(x+s.side*out-this.x))<r+2);)out+=c;e.setProperty("--dots",size2+"px"),e.transform=`translate(${crisp(clamp(x+s.side*out,lo,hi)-box/
2)}px,${crisp(y-box/2)}px)`}leave(){if(this.world.still||this.world.mode()!=="off"||this.gone||this.dead||document.hidden)return this.remove();this.hush(),this.status="idle",this.parting=
!0,this.hit.style.pointerEvents="none",this.go(async()=>{await this.down();let{nest}=this.world;nest.owner===this&&nest.key===this.on?await nest.takeApart(this):await nest.out(this),
this.has("goodbye")&&Math.random()<.5?await this.act("goodbye"):await this.exit(),this.remove()},"leave")}remove(){this.world.parting.delete(this),this.dead=!0,this.run++,this.moves=
[],this.scene?.close(!0),this.hush(),this.root.remove()}};var WAIT=550,NEXT=90,WARM=500,Tag=class{constructor(world){this.world=world,this.on=this.done=this.el=null,this.warm=-1e9}all(){let{things,toy}=this.world;return[...things.set,...things.
coins,...things.mail?[things.mail]:[],...toy?[toy]:[]]}word(key,v){let s=this.world.t(key,v);return s&&s!==key?s:""}text(t){let w=this.world,[name2,more]=t===w.toy?[this.word("ball"),
this.word("ballTip")]:w.things.coins.has(t)?[this.word("coin"),this.word("coinTip")]:t===w.things.mail?[t.thing.name,this.word("parcelTip")]:[t.thing.name,!w.things.meals.has(t)&&this.
word("thingTip",{name:t.pet.name})];return[name2,more].filter(Boolean).join(`
`)}box(t){let r=t.el.getBoundingClientRect();return r.height?r:t.c.getBoundingClientRect()}under(t){let p=this.world.pointer,r=p&&this.box(t);return!!r&&p.x>=r.left-2&&p.x<=r.right+
2&&p.y>=r.top-2&&p.y<=r.bottom+2}point(target){let w=this.world,p=w.pointer,t=null;p&&!p.touch&&!p.down&&(t=this.all().find(q=>q.el===target||q.el.contains(target))||[...w.things.meals].
find(q=>this.under(q))||null),t!==this.done&&(this.done=null),!(t===this.on||t&&t===this.done)&&(this.hide(),this.on=t,this.at=now()+(now()-this.warm<WARM?NEXT:WAIT))}press(){this.
done=this.on,this.hide()}hide(){this.el&&(this.warm=now()),this.el?.remove(),this.el=this.on=null}step(t){let q=this.on;if(!q)return;if(q.live===!1||q.held===!0||!q.el.isConnected||
q.el.style.visibility==="hidden"||!this.under(q))return this.hide();if(t<this.at)return;let w=this.world;if(!this.el){let text4=this.text(q);if(!text4)return;this.el=el("div","pxm-\
extra pxm-say pxm-tag",w.layer),this.el.setAttribute("role","tooltip"),this.el.textContent=text4}let r=this.box(q),b=w.layer.getBoundingClientRect(),[x,y]=[(r.left+r.right)/2-b.left,
r.top-b.top],{offsetWidth:wide2,offsetHeight:high}=this.el,v=w.view(x,y),up=y-high-8,to=up<v.y0+6?r.bottom-b.top+8:up;this.el.style.transform=`translate(${Math.round(clamp(x-wide2/
2,v.x0+6,Math.max(v.x0,v.x1-wide2-12)+6))}px,${Math.round(to)}px)`}};var STEP3=28,LIFT=6,shifted2=(was,is)=>was.parts.length!==is.parts.length||is.parts.some((p,i)=>{let q=was.parts[i];return p.key!==q.key||Math.abs(p.x0-q.x0)>=.1||Math.abs(p.x1-q.x1)>=
.1}),CONTROLS="button, input, select, textarea, [role=button], [role=radio], [role=checkbox], [role=option], [role=menuitem], [role=tab], [contenteditable=true]",World=class{constructor({
layer:layer2,packs:packs3,cast:cast2=[],places,settings,save,t,line:line3=text4=>text4,onSave=()=>{},onLevel=()=>{},onPanel=()=>{},onOpen=()=>{},homeSide=()=>"right",still,quakes=()=>layer2,
screens,heard:heard2,avoid=()=>[],mail=null,naps=null}){Object.assign(this,{layer:layer2,packs:packs3,cast:cast2,places,settings,save,t,line:line3,onSave,onLevel,onPanel,onOpen,homeSide,
quakes,screens,heard:heard2,avoid,naps,stirred:now(),pets:[],parting:new Set,littles:new Set,toy:null,gone:!1,touched:now(),typed:-1e9,last:now(),born:now(),thought:0,looks:Math.floor(
Math.random()*60),state:{state:"idle",helpers:[],waiting:null},ids:new WeakMap,seen:new WeakMap,count_:0,steps:0,ends:new Map,told:new Set,tops:{}});let less=typeof matchMedia=="fu\
nction"?matchMedia("(prefers-reduced-motion: reduce)"):null;this.holds=still||(()=>!!less?.matches),this.watched=Object.fromEntries(packs3.map(p=>[p.id,watched(p)])),this.odds=new Odds(
this),this.things=new Things(this),this.tag=new Tag(this),this.nest=new Nest(this),this.post=new Post(this,mail),this.crew=new Crew(this),this.together=new Together(this),this.sounds=
new Sounds(this),this.offs=[];let on=(name2,fn2,o)=>{addEventListener(name2,fn2,o),this.offs.push(()=>removeEventListener(name2,fn2,o))},touch2=()=>{this.touched=now()};layer2.onmousedown=
e=>e.preventDefault(),on("pointermove",e=>{touch2();let b=layer2.getBoundingClientRect();this.look={x:e.clientX-b.left,y:e.clientY-b.top},this.pointer={x:e.clientX,y:e.clientY,down:e.
buttons>0,touch:e.pointerType==="touch"},this.yield(),this.tag.point(e.target);let{x,y}=this.look;(this.tag.on||this.pets.some(p=>Math.hypot(p.x-x,p.y-y)<NEAR*Math.max(1,this.unit)+
p.high))&&this.wake()},{passive:!0}),on("pointerdown",e=>{touch2(),this.tag.press();let b=layer2.getBoundingClientRect();for(let p of this.pets){let s=p.bubble&&!p.asking&&p.said;s&&
e.clientX-b.left>s.x&&e.clientX-b.left<s.x+s.w&&e.clientY-b.top>s.y&&e.clientY-b.top<s.y+s.h&&(p.bubble.contains(e.target)||p.hush())}},{passive:!0});let up=e=>{this.pointer&&(this.
pointer.down=!1),this.yield(),e.pointerType==="touch"&&(this.pointer=null)};on("pointerup",up,{passive:!0}),on("pointercancel",up,{passive:!0}),on("visibilitychange",()=>this.sounds.
obey()),on("blur",()=>{this.pointer=null,this.yield()}),on("pointerout",e=>{!e.relatedTarget&&e.pointerType!=="touch"&&(this.pointer=null)},{passive:!0}),on("keydown",touch2,!0);for(let e of[
"pointerup","click","keydown"])on(e,q=>this.sounds.touch(q),{passive:!0,capture:!0});on("input",()=>{touch2(),this.typed=now()},!0);let tick=t2=>{if(this.raf=requestAnimationFrame(
tick),this.step(this.dozed?Math.max(t2,now()):t2),this.dozed=!1,this.empty&&!this.parting.size)return this.rest();let early=this.naps?.()??!1,ms=early===!1?0:nap(this,this.last);if(!ms)
return;cancelAnimationFrame(this.raf),this.raf=0,this.dozed=!0;let due=this.last+ms-early;this.dozes=setTimeout(()=>this.dozes=setTimeout(this.wake,due-now()),due-now()-25)};this.wake=
()=>{clearTimeout(this.dozes),this.gone||(this.raf||=requestAnimationFrame(tick))},this.apply(settings),this.wake()}get empty(){return this.settings.on===!1}rest(){clearTimeout(this.
dozes),cancelAnimationFrame(this.raf),this.raf=0,this.sounds.close(),this.layer.classList.add("pxm-hidden")}get still(){return this.holds()}apply(s){this.settings=s;let pets=this.empty?
[]:s.pets;this.empty||this.wake(),this.unit=unitOf(s.size),this.layer.classList.toggle("pxm-through",s.through),this.layer.classList.toggle("pxm-hidden",this.mode()==="hidden"),this.
measured=0;for(let p of[...this.pets])if(!pets.includes(p.id)){for(let t of this.things.all)t.by===p&&this.together.put(t);this.parting.add(p),p.leave(),this.pets.splice(this.pets.
indexOf(p),1);for(let t of[...this.things.set,...this.things.meals])t.pet===p&&this.things.lift(t,!0)}for(let pack of this.packs)if(pets.includes(pack.id)&&!this.pets.some(p=>p.id===
pack.id)){for(let q of[...this.parting])q.id===pack.id&&q.remove();let p=new Pet(this,pack);this.pets.push(p),p.x=p.free(p.homeX()),this.last-this.born>5e3&&setTimeout(()=>this.greet(
p),2600)}for(let p of this.pets)p.dressUp(),!s.bubbles&&!p.asking&&p.hush();this.share(),this.things.trim(this.empty?0:s.things),this.sounds.on||this.sounds.close(),this.sync()}know(){
this.watched=Object.fromEntries(this.packs.map(p=>[p.id,watched(p)])),this.together.know()}greet(p){if(!(this.gone||p.dead))for(let q of this.pets){if(q===p||q.busy||q.status!=="id\
le"||q.roof||q.key!==p.key)continue;let x=q.reaction("arrives",p);x&&q.go(()=>q.respond(x,p))}}mode(){return quietMode(this.settings)}calm(asked){return this.mode()!=="off"||!asked&&
this.settings.quietTyping&&now()-this.typed<2500}surfaces(){if(this.measured===this.last)return this.all;this.measured=this.last,this.off=(this.avoid?.()||[]).filter(e=>e.isConnected&&
this.shown(e)).map(e=>({e,r:e.getBoundingClientRect()}));let b=this.layer.getBoundingClientRect(),out=[],add=(place2,key,x0,x1,y,{hang,high,of,apart,shut}={},e=null)=>{let all2=e&&
of?.(e),part2=all2?{key,x0:all2.x0-b.left,x1:all2.x1-b.left,y}:{key,x0,x1,y};out.push({place:place2,key,x0,x1,y,hang:!!hang,high:!!high,cut:!!all2,apart:!!apart,shut:e&&shut?.(e)||
[!1,!1],el:e,pad:e?.pad,parts:[part2]})};for(let p of this.places)for(let e of p.elements?.()||[]){let r=e.isConnected&&this.shown(e)?e.getBoundingClientRect():null;if(!r||this.off.
some(q=>q.e!==e&&q.e.contains(e))||r.width<60||r.right<b.left+60||r.left>b.right-60)continue;let y=(p.at?.(e)??(p.hang?r.bottom:r.top))-b.top;if(y<0||y>b.height+1||!p.hang&&y<40)continue;
let n=this.ids.get(e);n||this.ids.set(e,n=++this.count_),add(p.id,`${p.id}#${n}`,Math.max(0,r.left-b.left),Math.min(b.width,r.right-b.left),y,p,e)}return this.join(out),out.some(s=>s.
place==="floor")||add("floor","floor",0,b.width,b.height),out.some(s=>s.place==="ceiling")||add("ceiling","ceiling",0,b.width,0,{hang:!0}),this.all=out}join(l){let row3=[...l].filter(
s=>!s.hang&&!s.high&&!s.apart).sort((p,q)=>p.x0-q.x0);for(let s of row3){let to=row3.find(q=>q!==s&&!q.gone&&q.place===s.place&&Math.abs(q.parts[0].y-s.y)<LIFT&&q.x0<=s.x0&&s.x0-q.
x1<=STEP3&&s.x0-q.x1>-LIFT);to&&(to.x1=Math.max(to.x1,s.x1),to.y=Math.max(to.y,s.y),to.parts.push(...s.parts),s.gone=!0,l.splice(l.indexOf(s),1))}}slide(){for(let s of this.surfaces()){
let was=this.ends.get(s.key);if(this.ends.set(s.key,s),!was||!shifted2(was,s))continue;let to=(x,half)=>carriedAlong(x,was,s,half);for(let p of this.pets)p.slide(s.key,to);this.nest.
slide(s.key,to);for(let l of this.littles)l.surface===s.key&&(l.x=to(l.x,0),l.way&&(l.way=l.way.map(x=>to(x,0))));for(let q of this.things.all)!this.things.coins.has(q)&&q.surface===
s.key&&!q.by&&(q.x=to(q.x,q.w*this.unit/2));this.toy&&this.toy.surface===s.key&&!this.toy.held&&(this.toy.x=to(this.toy.x,0))}}shown(e){let was=this.seen.get(e);if(was&&this.last-was.
at<250)return was.ok;let r=e.getBoundingClientRect(),hits2=[.1,.35,.65,.9].map(k=>{let l=document.elementsFromPoint?.(r.left+r.width*k,r.top+Math.min(4,r.height/2))||[],q=l.find(x=>!this.
layer.contains(x));return!q||e.contains(q)||q.contains(e)||!this.solid(q,e)}),ok=e.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})!==!1&&(r.height<2||hits2.some(Boolean));
return this.seen.set(e,{at:this.last,ok}),ok}solid(q,e){for(let x=q;x&&!x.contains(e);x=x.parentElement){if(x.matches("dialog, [role=dialog], [role=menu], [role=listbox], [aria-mod\
al=true]"))return!1;let c=getComputedStyle(x).backgroundColor;if(!/^(transparent|rgba|.*\/)/.test(c))return!0}return!1}surface(key,x){let l=this.surfaces(),s=l.find(q=>q.key===key);
if(s||key!=="floor")return s;let off2=q=>x===void 0?0:Math.max(q.x0-x,x-q.x1,0);return l.filter(q=>q.place==="floor").reduce((a,q)=>!a||off2(q)<off2(a)?q:a,void 0)}bottom(x){let l=(this.
screens?.()||[]).filter(s=>x>=s.x0&&x<=s.x1);return l.length?Math.max(...l.map(s=>s.y1)):this.layer.clientHeight}view(x,y){let all2=this.screens?.();if(!all2?.length)return{x0:0,y0:0,
x1:this.layer.clientWidth,y1:this.layer.clientHeight};let off2=s=>Math.hypot(Math.max(s.x0-x,x-s.x1,0),Math.max(s.y0-y,y-s.y1,0)),at4=all2.reduce((a,s)=>off2(s)<off2(a)?s:a),row3=all2.
filter(s=>s.y0<y&&s.y1>=y),v={x0:at4.x0,y0:at4.y0,x1:at4.x1,y1:at4.y1};for(let n=0;n<row3.length;n++)for(let s of row3)Math.abs(s.x0-v.x1)<2&&(v.x1=s.x1),Math.abs(s.x1-v.x0)<2&&(v.
x0=s.x0);return v}ledge(s,side){let all2=this.screens?.(),x=side>0?s.x1:s.x0;return all2?.length?all2.some(q=>x+side*14>q.x0&&x+side*14<q.x1&&s.y-20>q.y0&&s.y-20<q.y1):s.place!=="f\
loor"&&(side>0?x<this.layer.clientWidth-12:x>12)}nearer(s,x){let side=x-s.x0<s.x1-x?-1:1,[l,r]=s.shut||[];return(side<0?l&&!r:r&&!l)?-side:side}exits(s,side){return!s.shut?.[side<0?
0:1]&&!this.ledge(s,side)}reach(pet){return this.standing(pet).filter(s=>s.hang||(!s.high||pet.flies)&&s.y-this.view((s.x0+s.x1)/2,s.y).y0>(pet.flies?pet.crest:pet.tall*pet.cell*.9))}roomy(pet,s){
let l=this.pets.filter(p=>p!==pet&&!p.gone&&(p.heading||p.on)===s.key),taken=this.nest.on&&this.nest.key===s.key&&!this.nest.sitter?this.nest.half*1.7:0;return l.reduce((sum,p)=>sum+
p.half*1.7,pet.half*1.7+taken)<=s.x1-s.x0}standing(pet){let l=this.surfaces().filter(s=>this.settings.places.includes(s.place)&&(!s.hang||pet.pack.hang));return l.some(s=>!s.hang)?
l:[...l,this.surface("floor")]}kept(x0,y0,x1,y1){if(this.surfaces(),!this.off.length)return null;let{left:left2,top}=this.layer.getBoundingClientRect();return this.off.find(({r})=>r.
left<x1+left2&&r.right>x0+left2&&r.top<y1+top&&r.bottom>y0+top)?.e||null}control(x,y,links=!1){let off2=this.kept(x,y,x,y);if(off2)return off2;let b=this.layer.getBoundingClientRect(),
e=document.elementsFromPoint?.(x+b.left,y+b.top).find(q=>!this.layer.contains(q)),a=e?.closest("a[href]");return!e||a?links&&a?a:null:e.closest(CONTROLS)||(getComputedStyle(e).cursor===
"pointer"?e:null)}yield(){let at4=this.pointer,b=at4&&this.layer.getBoundingClientRect(),x=at4&&at4.x-b.left,y=at4&&at4.y-b.top,t=now();this.nest.yield(at4,x,y);for(let p of this.pets){
let up=at4&&(p.roof?y-p.y:p.y-y),far=at4&&x-p.x,near3=at4&&Math.abs(far)<p.half+6&&up>-2&&up<p.high+6,on=!!near3&&!p.held&&!at4.down&&!!this.control(x,y,!0);at4&&!at4.down&&!p.silent&&
!p.air&&Math.abs(far)<p.half+36&&up>-8&&up<p.high+34&&(p.nearTo=t+(at4.touch?3e3:400));let close=!p.held&&!p.silent&&!this.settings.through&&t<(p.nearTo||0);on!==!!p.yields&&p.root.
classList.toggle("pxm-yield",p.yields=on),close&&!p.close&&(p.dotted=0),close!==!!p.close&&p.root.classList.toggle("pxm-near",p.close=close)}}covers(p,x,s,talk=!0){let high=p.pack.
body.h*p.cell,wide2=p.half+4*this.unit;if(this.kept(x-wide2,s.hang?s.y+2:s.y-high,x+wide2,s.hang?s.y+high:s.y-2))return!0;for(let up of[.12,.5,.92,1+(p.pack.body.over??8)/p.pack.body.
h])for(let side of[-1,0,1])if(this.control(x+side*wide2,s.hang?s.y+high*up:s.y-high*up))return!0;let b=p.asking&&p.bubble;if(!b||!talk)return!1;let at4=p.bubbleAt(x,s);return[.1,.5,
.9].some(k=>[.15,.85].some(m=>this.control(at4.x+k*b.offsetWidth,at4.y+m*b.offsetHeight)))}clear(p,s,near3=p.x){let[a,b]=p.range(s),l=[];for(let x=a;x<=b;x+=24)l.push(x);l.sort((m,n)=>Math.
abs(m-near3)-Math.abs(n-near3));let free2=talk=>l.find(x=>!this.covers(p,x,s,talk)&&!this.crowded(p,x,s));return free2(!0)??free2(!1)}crowded(p,x,s){return this.nest.crowds(p,x,s)?
!0:this.pets.some(q=>q!==p&&!q.gone&&(!q.air||q.busy==="hello")&&q.key===s.key&&Math.abs(q.bound-x)<(q.half+p.half)*.8)}above(x){return this.surfaces().filter(s=>s.hang&&x>s.x0+30&&
x<s.x1-30).sort((a,b)=>b.y-a.y)[0]}onState(s){this.state=s,this.share(),this.sync()}share(){let{state,crew=1/0}=this.state;this.pets.forEach((p,i)=>p.react(i<crew?state:"idle"))}onMoment(kind,chat){
let p=this.pets[0];if(this.steps=kind==="tool"||kind==="slip"?this.steps+1:0,!p)return;kind==="tool"&&this.steps<=TOOLS&&this.earn(p,"tool"),kind==="slip"&&p.wince(),chat?.name&&this.
settings.bubbles&&(kind==="done"||kind==="failed")&&this.news(p,this.t(kind==="done"?"doneIn":"failedIn",{name:chat.name}),"","",()=>this.onOpen(chat.id));let all2=chat?[p]:this.pets;
if(kind==="failed")for(let q of all2)q.moment("failed");if(kind==="done"){let news=this.settings.snacks?this.snack(p):"";for(let q of this.pets)all2.includes(q)&&q.moment("done",q===
p&&!chat?.name?news:""),this.count(q,"done"),this.earn(q,"done")}}sync(){this.crew.sync(this.empty||this.mode()==="hidden"?[]:this.state.helpers.slice(0,this.settings.helpers)),this.
ask()}ask(){let p=this.pets[0],{waiting:w,here,name:name2}=this.state;w!==this.answered&&(this.answered=null);let due=!!w&&!this.answered;for(let q of this.pets)q.asking&&(q!==p||!due||
q.asking!==w)&&q.hush();due&&p&&!p.asking&&!p.silent&&!p.air&&!p.scene&&p.say(name2&&!here?this.t("needsYouIn",{name:name2}):this.t("needsYou"),()=>this.answer(),here?5e3:0,w)}answer(){
let w=this.state.waiting;this.answered=w,this.ask(),w&&this.onOpen(w)}nextLook(){return this.looks++}store(){this.onSave(this.save)}treat(p){return one(p.pack.foods.filter(x=>bought(
"foods",x,p.own,this.settings)))}snack(p,f=this.treat(p)){return p.own.snacks[f.id]=Math.min(MAX_SNACKS,p.own.snacks[f.id]+1),this.store(),this.t("snack",{name:f.name})}coin(p,text4){
this.save.purse.found++,this.store(),this.count(p,"coin");let bring=(tries=0)=>{this.gone||p.dead||(this.still||this.mode()!=="off"||tries>40?this.news(p,text4,"looks",coinIcon):p.
held||p.air||p.silent||p.status!=="idle"||p.busy&&p.busy!=="sleep"?setTimeout(()=>bring(tries+1),1500):p.coin(text4))};bring()}lucky(odds=1/15){let{purse:purse3}=this.save;return this.
settings.unlocked||purse3.lucky>=LUCKY||Math.random()>odds?!1:(purse3.lucky++,!0)}count(p,what2){p.own.n[what2]=(p.own.n[what2]||0)+1,this.check(p)}most(p,what2,n){n>(p.own.n[what2]||
0)&&(p.own.n[what2]=n,this.check(p))}found(p,s){p.own.secrets.includes(s.id)||(p.own.secrets.push(s.id),this.earn(p,"secret"),this.news(p,this.t("found",{name:p.called(s.name)})),this.
check(p))}free(p,busy=!1){return(busy?p.status!=="waiting"&&!p.asking:p.status==="idle")&&!p.held&&!p.air&&!p.silent&&!p.gone&&!["secret","group"].includes(p.busy)}scene(play,{lead,
name:name2,busy}={}){let p=lead?this.free(lead,busy)&&lead:one(this.pets.filter(q=>this.free(q)));return!p||this.mode()!=="off"?!1:(p.go(async()=>{await p.down();let stage2=p.scene=
new Scene(p);await stage2._(play(stage2)),name2&&(this.earn(p,"secret"),this.news(p,this.t("found",{name:name2})))},"secret"),!0)}check(p){let l=collect(p.pack,p.own);for(let a of l)
this.earn(p,"badge"),this.news(p,this.t("badge",{name:p.called(a.name)}),"finds",icon(p.id,a.id));this.store()}news(p,text4,tab="finds",pic2="",act=null){if((p.queue??=[]).push([text4,
tab,pic2,act]),p.telling)return;p.telling=!0;let next=()=>{let s=p.queue.shift();if(!s||this.gone||p.dead){p.telling=!1;return}if(p.scene||p.air||p.silent){p.queue.unshift(s),setTimeout(
next,400);return}p.asking||p.say(s[0],s[3]===!1?null:s[3]||(()=>this.onPanel(p.id,s[1])),5e3,null,s[2]),setTimeout(next,5300)};setTimeout(next,700)}earn(p,kind){let own2=p.own,a=levelOf(
own2.xp);own2.xp+=XP[kind]||0;let b=levelOf(own2.xp);if(this.store(),b===a)return;this.onLevel(p);let coins=this.settings.unlocked?0:levelCoins(b)-levelCoins(a),up=(tries=0)=>{this.
gone||p.dead||tries>40||(p.held||p.air||p.busy==="secret"||p.busy==="moment"?setTimeout(()=>up(tries+1),1500):p.growUp(b,coins))};setTimeout(up,1500)}ball(pet=this.pets[0]){this.touched=
now(),this.toy?(this.toy.remove(),this.toy=null):pet&&(pet.roof&&pet.go(()=>pet.down()),this.toy=new Ball(this,pet))}quake(from,force=1,asked=!1,on=from.key){if(this.still)return;if(this.
settings.shake){let px=1.5+10.5*force;this.quakes({on,force})?.animate([0,px,-px*.6,px*.35,-px*.2,0].map(y=>({transform:`translateY(${y}px)`})),{duration:340})}let reach2=160+640*force,
felt=(x,y)=>force*Math.max(0,1-Math.max(0,Math.hypot(x-from.x,y-from.y)-from.half)/reach2),yOf=key=>this.surface(key)?.y??from.y;for(let t of this.things.set){let k=t.by?0:felt(t.x,
yOf(t.surface));k<.02||(t.alt=Math.max(1,t.alt),t.v=-(Math.min(260,520*k)+260*k*Math.random()),k>.3&&(t.vx=Math.sign(t.x-from.x||1)*160*k))}for(let l of this.littles){let k=felt(l.
x,yOf(l.surface));!l.lift&&!l.leaving&&k>.02&&l.hop(16+26*k)}if(this.toy&&!this.toy.held){let k=felt(this.toy.x,yOf(this.toy.surface));this.toy.vy=-500*k,this.toy.vx+=Math.sign(this.
toy.x-from.x||1)*260*k}let weight=p=>p.pack.heavy||0,thrown=0;for(let p of this.pets){if(p===from||p.held||p.air||p.silent||p.roof||p.sink||p.side||p.flat<1||weight(p)>weight(from)||
from.cast&&p.cast===from.cast)continue;let k=felt(p.x,p.y)*(1-.6*weight(p));if(k<.01)continue;if(k<.08||k<.25&&p.busy){p.wobble(k);continue}!thrown&&!asked&&this.sounds.effect("thu\
mp",{x:from.x,loud:1,pitch:.6,asked:from.answers}),setTimeout(()=>this.gone||this.sounds.effect("squeak",{by:p,loud:.8}),120+130*thrown++);let slept=p.asleep,away2=k<.3?50*k:60+260*
k;p.go(async()=>{await p.fall(Math.sign(p.x-from.x||1)*away2,-Math.min(380,160+900*k)-420*k,!1),slept&&await p.act("waking",{rate:1.3}),await p.back()},"thrown")}}meet(){let l=this.
pets.filter(p=>!p.busy&&!p.roof&&p.status==="idle").slice(0,2).sort((a2,b2)=>a2.x-b2.x),[a,b]=l;if(!b||a.key!==b.key)return;let mid=(a.x+b.x)/2,gap=(a.half+b.half)*.6+8,there=0;l.forEach(
(p,i)=>p.go(async()=>{await p.walk(mid+(i?gap:-gap)),there++;for(let n=0;there<2&&n<80;n++)await p.wait(100);p.dir=i?-1:1;for(let n=0;n<2;n++)await p.act("meet");await p.walk(p.free(
p.homeX()))}))}safely(f,pet){try{f()}catch(e){let what2=String(e?.message||e);if(this.told.has(what2)||(this.told.add(what2),(globalThis.reportError||console.error)(e)),!pet||pet.parting||
pet.held||this.last-(pet.tripped||-5e3)<5e3)return;pet.tripped=this.last,Promise.resolve(pet.go(()=>pet.back())).catch(()=>{})}}step(t){let past=Math.max(0,(t-this.last)/1e3),dt=Math.
min(.05,past);if(this.last=t,this.safely(()=>this.sounds.obey()),document.hidden)return;this.pets.length&&this.odds.step(Math.min(1,past))&&this.store();let look2=this.settings.eyes&&
t-this.touched<4e3?this.look:null;this.safely(()=>this.slide());for(let p of[...this.pets,...this.parting])this.safely(()=>p.step(t,dt,look2),p);this.safely(()=>order(this.pets)),this.
safely(()=>this.nest.step(dt)),this.safely(()=>this.crew.step(t)),this.safely(()=>this.together.step(t));for(let l of[...this.littles])this.safely(()=>l.step(t));this.safely(()=>this.
toy?.step(dt,t)),this.safely(()=>this.things.step(dt)),this.safely(()=>this.tag.step(t)),this.safely(()=>this.water?.step(dt));let part2=this.unit*density()%1,between=part2>.01&&part2<
.99;if((between||this.between)&&sharpen(this.layer),this.between=between,t-this.thought<300)return;this.thought=t,this.yield();for(let p of this.pets)this.safely(()=>p.think(t),p);
this.ask(),this.safely(()=>this.post.step(t)),this.settings.tidy&&this.things.old(this.settings.tidy*6e4);let hidden=this.mode()==="hidden";hidden!==this.layer.classList.contains("\
pxm-hidden")&&(this.layer.classList.toggle("pxm-hidden",hidden),this.sync())}dispose(){this.water?.end(),this.sounds.close();for(let t of[...this.things.meals])this.things.lift(t);
this.gone=!0,clearTimeout(this.dozes),cancelAnimationFrame(this.raf);for(let f of this.offs)f();for(let p of[...this.pets,...this.parting])p.remove();this.layer.replaceChildren()}};var SLOW=45e3,same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);function createMascots({packs:packs3,places,key="pixel-mascots",defaults={},t,line:line3,homeSide,onOpen,onPanel,still,
quakes,screens,heard:heard2,naps,starter=!1,cast:cast2=[]}){packs3=[...packs3],places=[...places],defaults={...defaults,...defaults.places&&{places:[...defaults.places]}};let home=()=>packs3.
filter(p=>!p.custom),moved2=()=>home().filter(p=>s.met.includes(p.id)).length,ears2=new Set,rules={ids:packs3.map(p=>p.id),places:places.map(p=>p.id),fresh:places.filter(p=>p.fresh).
map(p=>p.id),defaults},read4=k=>{try{return JSON.parse(localStorage.getItem(`${key}.${k}`))}catch{return null}},write=(k,v)=>{try{localStorage.setItem(`${key}.${k}`,JSON.stringify(
v))}catch{}},remote=null,alone=null,soon=0,slow=0,dirty=!1,s={packs:packs3,places,open:null,tab:"care",offered:null,newest:!1,world:null,writable:!0,settings:null,save:cleanSave(read4(
"save"),packs3),subscribe:fn2=>(ears2.add(fn2),()=>ears2.delete(fn2)),tell:()=>{for(let fn2 of[...ears2])fn2()},get met(){return starter&&!s.settings.unlocked?packs3.filter(p=>p.custom||
s.save.met.includes(p.id)).map(p=>p.id):rules.ids},get room(){return moved2()<Math.min(home().length,roomFor(s.save))},get roomPrice(){return moved2()>=home().length?null:s.room?0:
MASCOT_PRICE},get coins(){return coinsOf(s.save)},priceOf,owns(id3,kind,what2){let x=s.pack(id3)[kind].find(y=>y.id===what2);return!!x&&bought(kind,x,s.save.pets[id3],s.settings)},
buy(id3,kind,what2){let x=KINDS.includes(kind)&&s.pack(id3)?.[kind].find(y=>y.id===what2);return!x||x.reward||!s.writable||s.owns(id3,kind,what2)||priceOf(x)>s.coins?!1:(s.edit(v=>{
v.pets[id3].bought[keyOf(kind,what2)]=priceOf(x)}),s.push(),!0)},award(id3){if(!isAward(id3)||s.save.awards.includes(id3))return!1;let got=new Map;s.edit(v=>{v.awards.push(id3);for(let p2 of packs3)
got.set(p2.id,rewards(p2,v.pets[p2.id],v.awards))}),s.push();let p=s.world?.pets.find(q=>got.get(q.id)?.length);return p&&s.world.news(p,t("rewardNew",{what:got.get(p.id).map(x=>x.
name).join(", ")}),"looks"),[...got.values()].some(l=>l.length)},get next(){return moved2()<home().length?{n:levelsOf(s.save),of:roomAt(Math.max(1,moved2()))}:null},choose(id3){let price2=s.
roomPrice;price2===null||price2>s.coins||s.met.includes(id3)||!s.pack(id3)||(s.edit(v=>{price2&&(v.purse.rooms[id3]=price2),v.met.push(id3)}),s.set({pets:[...s.settings.pets,id3]}),
s.hello(id3),today(),s.push())},set(change){let later2=(k,known5)=>[...change[k]||s.settings[k],...wish[k].filter(id3=>!known5.includes(id3))];"ears"in change&&(change={...change,ownEars:!0}),
wish=cleanSettings({...wish,...change,pets:later2("pets",rules.ids),places:later2("places",rules.places)},rules),write("settings",wish),remote?.write("settings",wish),fit(),s.settings.
sound||alone?.close(),("sound"in change||"volume"in change||"ears"in change)&&s.world?.sounds.sample(),s.open&&!s.settings.pets.includes(s.open)&&(s.open=s.settings.pets[0]||s.open),
s.tell()},hello(id3){let w=s.world;w||(alone||=new Sounds({get settings(){return s.settings},calm:()=>quietMode(s.settings)!=="off",pets:[],packs:packs3})),(w?.sounds||alone).hello(
s.pack(id3))},add(pack,out=!1){let old=s.pack(pack.id);if(old&&!old.custom)return!1;old&&lift(pack.id),packs3.push(pack),rules.ids.push(pack.id),addons.fit(pack);let known5=cleanSave(
s.save,packs3);return s.save.pets[pack.id]=known5.pets[pack.id],delete s.save.away[pack.id],s.world?.know(),out&&!wish.pets.includes(pack.id)?s.set({pets:[...s.settings.pets,pack.id]}):
(fit(),s.tell()),today(),!0},remove(id3,gone=!0){s.pack(id3)?.custom&&(lift(id3),gone&&(wish={...wish,pets:wish.pets.filter(x=>x!==id3)},write("settings",wish),remote?.write("setti\
ngs",wish),s.keep()),fit(),s.open===id3&&(s.open=s.settings.pets[0]||null),s.tell())},mute(pet,secret,off2=!0){let k=`${pet}:${secret}`,l=s.settings.muted.filter(x=>x!==k);s.set({muted:off2?
[...l,k]:l})},restart(id3){let blank=cleanSave(null,packs3);s.edit(v=>{id3||(v.away={}),id3||(v.purse={...blank.purse,day:v.purse.day,lucky:v.purse.lucky});for(let p of packs3)(!id3||
p.id===id3)&&(v.pets[p.id]={...blank.pets[p.id],name:v.pets[p.id].name,again:v.pets[p.id].again+1,bare:dayOf(new Date)});for(let k of Object.keys(v.bonds))(!id3||k.split("|").includes(
id3))&&delete v.bonds[k];for(let p of packs3)rewards(p,v.pets[p.id],v.awards);v.purse.made+=Math.max(0,-purse(v))});for(let p of s.world?.pets||[])(!id3||p.id===id3)&&p.renew();starter&&
!id3&&(s.save.met=[],s.save.anew++,dirty=!0,fit(),s.tell()),s.push()},reset(){let{pets,rival,post}=s.settings;s.set({...cleanSettings({},rules),pets,rival,post})},offer(news){let x=news&&
{...news,key:news.version||news.key};same(x,s.offered)&&s.newest===!x||(s.newest=!x,s.offered=x,s.tell())},get newer(){let x=s.settings.updates?s.offered:null;return x&&{...x,hid:about(
x).hid}},dismiss(){s.set({post:{...about(s.offered),done:!0,hid:!0}})},edit(fn2){fn2(s.save);for(let p of s.world?.pets||[])p.dressUp();s.keep(),s.tell()},keep(){dirty=!0,soon||=setTimeout(
()=>{soon=0,write("save",s.save),s.tell()},400),slow||=setTimeout(()=>{slow=0,s.push()},SLOW)},push(){dirty&&(write("save",s.save),remote&&(dirty=!1,remote.write("save",s.save)))},
pet:id3=>s.world?.pets.find(p=>p.id===id3),pack:id3=>packs3.find(p=>p.id===id3),wears:p=>wearing(p,s.save.pets[p.id],s.settings),nameOf:id3=>s.save.pets[id3].name||s.pack(id3).name,
show(id3,tab){s.open=id3,tab&&(s.tab=tab),s.tell()},putOn(id3,piece3){let p=s.pack(id3);s.wear(id3,putOn(p,s.wears(p),piece3))},isOn:(id3,piece3)=>isOn(s.pack(id3),s.wears(s.pack(id3)),
piece3),wear(id3,wear){s.edit(v=>{v.pets[id3].wear=wear});let p=s.pet(id3);if(p)for(let x of pieces(wear))s.world.count(p,"wear:"+x)},colour(id3,colour3){s.edit(v=>{v.pets[id3].colour=
colour3});let p=s.pet(id3);p&&s.world.count(p,"colour:"+colour3)},goHome(){s.edit(v=>{for(let p of Object.values(v.pets))p.at=null,p.place=""});for(let p of s.world?.pets||[])if(!p.
held){let f=p.fallback();p.go(()=>p.jump(f,p.free(p.homeX(f),f)))}},mount(layer2){layer2.classList.add("pxm-layer"),alone?.close(),alone=null;let w=s.world=new World({layer:layer2,
packs:packs3,cast:cast2,places,settings:s.settings,save:s.save,t,line:line3,homeSide,still,onOpen,onSave:s.keep,onLevel:p=>{starter&&s.room&&w.news(p,t("room"),"care")},onPanel:(id3,tab)=>{
onPanel?.(id3,tab)||s.show(id3,tab)},quakes,screens,heard:heard2,avoid:addons.avoid,mail,naps});today();let day2=setInterval(today,6e5),go=()=>{w.pets.length&&w.odds.pause()&&(dirty=
!0),s.push()},leave=()=>{document.visibilityState==="hidden"&&go()};return addEventListener("storage",other2),addEventListener("pagehide",go),document.addEventListener("visibilityc\
hange",leave),s.tell(),()=>{clearInterval(day2),removeEventListener("storage",other2),removeEventListener("pagehide",go),document.removeEventListener("visibilitychange",leave),clearTimeout(
soon),clearTimeout(slow),soon=slow=0,go(),w.dispose(),s.world===w&&(s.world=null)}},link(r){remote=r},get addons(){return addons.list},extend:d=>addons.extend(d),retune(){wish=cleanSettings(
wish,rules),fit(),s.tell()},receive(kind,value){if(kind==="settings"){let next=cleanSettings(value,rules);if(same(next,wish))return;wish=next,write("settings",next),fit()}else{let next=mergeSaves(
s.save,value,packs3);if(same(next,s.save))return;for(let p of packs3)s.save.pets[p.id]=next.pets[p.id];s.save.met=next.met,s.save.awards=next.awards,s.save.anew=next.anew,s.save.bonds=
next.bonds,s.save.purse=next.purse,next.pace&&(s.save.pace=next.pace),s.save.away=next.away,fit()}s.tell()}},about=({key:v})=>s.settings.post?.v===v?s.settings.post:{v,at:0,done:!1,
hid:!1},mail={due(){let x=s.settings.updates&&s.writable&&s.offered,p=x&&about(x);return x&&!p.done&&!p.hid&&(!p.at||Date.now()-p.at<DAY)?x:null},brought(){let p=about(s.offered);p.
at||s.set({post:{...p,at:Date.now()}})},opened(){s.set({post:{...about(s.offered),done:!0,hid:!1}})}},lift=id3=>{let pack=s.pack(id3);s.save.away[id3]={...s.save.pets[id3],here:!1},
s.world?.apply({...s.settings,pets:s.settings.pets.filter(x=>x!==id3)}),packs3.splice(packs3.indexOf(pack),1),addons.strip(pack),rules.ids.splice(rules.ids.indexOf(id3),1),delete s.
save.pets[id3],s.world?.know()},today=()=>{let w=s.world,date=dayOf(new Date);if(w){for(let p of w.pets)greet(p.own)&&w.check(p);if(!s.settings.unlocked){for(let id3 of s.met){let l=gifts(
s.pack(id3),s.save.pets[id3]);if(!l.length)continue;w.store();let p=s.pet(id3);p&&w.news(p,t("seasonNew",{what:l.slice(0,3).map(x=>x.name).join(", ")+(l.length>3?" …":"")}),"look\
s")}for(let p of w.pets)p.dressUp();s.save.purse.day===date||!w.pets.length||(Object.assign(s.save.purse,{day:date,lucky:0}),w.coin(w.pets[Math.floor(Math.random()*w.pets.length)],
t("coinToday")))}}},wish=cleanSettings(read4("settings"),rules),addons=createAddons({store:s,places,rules}),fit=()=>{addons.tune(wish.without)&&(wish=cleanSettings(wish,rules)),s.settings=
wish;let l=wish.places.filter(id3=>rules.places.includes(id3));s.settings={...wish,pets:wish.pets.filter(id3=>s.met.includes(id3)),places:l.length?l:rules.places.slice(0,1)},s.world?.
apply(s.settings)};fit();let other2=e=>{for(let k of["save","settings"])e.key===`${key}.${k}`&&e.newValue&&s.receive(k,read4(k))};return s}var WORDS3={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A c\
oin",coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",seasonNew:"New for the season: {what}",rewardNew:"A present for you: {what}",coins:"\
Coins: {n}",coinsHelp:"Every new level brings a coin, and so does every day you see them. Now and then one of them finds one. The rarer something is, the more it costs. Season clot\
hes are free once their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",free_newyear:"Free at New Year",free_valentine:"Free on Valentine's",free_spring:"\
Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"Free at Christmas",free_winter:"\
Free in winter",needsYou:"A chat needs you",needsYouIn:"“{name}” needs you",doneIn:"“{name}” is done",failedIn:"“{name}” ran into a problem",open:"Open {name}'s panel",
ball:"Ball",ballTip:"Drag it to throw it",thingTip:`Brought by {name}
Click to use, right-click to remove`,version:"Version {v}",parcelNew:"A new version",parcelTip:"Click to unpack, right-click to remove",newer:"Version {v} is here",newerNew:"A new \
version is here",whatsNew:"What is new",update:"Update",download:"Download",dismiss:"Hide this until the next version",newest:"This is the newest one.",updates:"Tell me about new v\
ersions",updatesHelp:"Once a day {who} is asked for the newest version. Nothing about you is sent.",care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",close:"Close",name:"\
Name",rename:"Click to give it another name",levelLine:"Level {n}, {pct}% to the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Finished answers earn mo\
re",snackNew:"Answers will earn these too",left:"{n} left",atLevel:"Level {n}",fromLevel:"Not found yet, from level {n}",notYet:"Not found yet",with:"With {name}",poke:"Tickle {nam\
e}",playBall:"Play ball",ballAway:"Put the ball away",bring:"Bring me something",trick:"Show a trick",room:"There is room for one more!",first:"Who moves in first?",firstHelp:"The \
others follow later, once you know each other better.",more:"Somebody new can move in",moreHelp:"There is room for one more. Pick who comes next.",moreDo:"Choose",sooner:"Somebody \
new",soonerHelp:"Somebody new moves in for free when your mascots have {of} levels together. Now: {n}. Or right away, for coins.",on:"Show mascots",onHelp:"All of them at once. Lev\
els and finds stay",away:"Nobody is out, and nothing runs. This switch is also on the Plugins page, under Pixel mascots.",whoHelp:"Click one to let it in or send it out for a while\
.",free:"Free",take:"Take {name}",later:"Later",rival:"Claude Style's own mascot",rivalHelp:"The little one the Claude Style plugin puts on the message box.",rivalAsk:"One mascot t\
oo many?",rivalWhy:"Claude Style also puts a mascot on the message box, right where yours like to be. You can change this later in our settings.",rivalOff:"Turn off Claude Style's",
rivalKeep:"Keep both",everybody:"All together",surprise:"Surprise me",kind_games:"Games",kind_cosy:"Cosy",kind_pranks:"Pranks",kind_yours:"Your own",all_party:"Have a party",all_heroes:"\
Heroes, assemble",all_race:"Run a race",all_snow:"Snowball fight",all_chase:"Chase somebody",all_wake:"Wake a sleeper",all_fish:"Steal a fish",all_ice:"Slide on the ice",all_lullaby:"\
Sing a lullaby",all_tower:"Build a tower",all_campfire:"Light a campfire",all_fountain:"Ride the fountain",all_bath:"Share a hot bath",all_ride:"Give a ride",all_hat:"Swap a hat",all_tongue:"\
Snatch a snack",all_revenge:"Get even",all_peck:"Set the bird on somebody",all_nest:"Move into a hat",all_squatter:"Take over a nest",all_spell:"Enchant a snack",all_setfree:"Let t\
he fish go",all_morning:"Say good morning",all_hatjet:"Juggle a hat",all_hide:"Hide and seek",all_goal:"Play football",all_copy:"Copycat",all_band:"Start a band",all_carol:"Sing a \
carol",all_story:"Tell a scary story",all_photo:"Take a group photo",all_yawn:"Pass on a yawn",all_share:"Share something",all_sit:"Sit together",all_huff:"Have a sulk",all_block:"\
Stand in the way",all_unplug:"Pull the plug",all_soak:"Rain on somebody",all_shock:"Give a small shock",all_behind:"Tap and hide",all_shove:"Shove somebody along",all_steal:"Steal \
the show",friendsWith:"Friends with {names}.",rivalsWith:"Not on speaking terms with {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what they do together.",hush:"\
Quiet for now, they only peek over the edge",unhush:"End quiet",stats:"Fed {fed} times, played {played} times, days in a row: {days}.",peckish:"Could eat something.",content:"Well \
fed.",secrets:"Secrets",secretsHelp:"They happen by themselves, or when you do something clever. The switch says whether one may play by itself.",secretsNone:"They happen by themse\
lves, or when you do something clever. Here is a hint for each.",toGo:"{n} to go",allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"\
Show {name} again",achievements:"Achievements",achievementsHelp:"Each one gives a little experience.",reached:"Reached",progressOf:"{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {\
name}",tryStop:"Take off",wearsNow:"Wears: {what}",tryHelp:"Click something to try it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"\
Common",rarity_uncommon:"Uncommon",rarity_rare:"Rare",rarity_epic:"Epic",rarity_legendary:"Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"\
Colours",hiddenNow:"Quiet mode is hiding them right now.",group_who:"Mascots",group_where:"Places",group_does:"Behaviour",group_sound:"Sound",group_progress:"Progress",group_app:"A\
pp",sWho:"Who is here",sCredits:"Credits",sOwn:"Your own mascots",ownHelp:"Add one that somebody made, or make one yourself: a picture with a few animations and a list of what it c\
an do. No programming.",ownAdd:"Add a mascot",ownDrop:"or drop its file here: a .mascot, a Codex pet, or a sheet from Aseprite with its JSON",ownGuide:"How to make one",ownLooking:"\
Looking at it...",ownBy:"by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"From Aseprite",ownHas:"Drawn: {n} animations. The rest is played with those.",ownHasOne:"Draw\
n: 1 animation. The rest is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",ownN_things:"things",ownN_foods:"snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with\
 the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"Walking",ownShow_writing:"Working",ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"\
Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {name} move in",ownInstead:"Replace {name}",ownInsteadHelp:"{name} is here already. The new one keeps its l\
evel, snacks and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",ownBadHelp:"Fix this in the file, then drop it here again:",ownTips:"It works. Something could be b\
etter:",ownMore:"And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"Kept in this browser only. Save it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"\
Save {name} as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Remove {name}? Its level and secrets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",
ownKeep:"Keep it",ownBroken:"{file} is kept, but can’t be used:",sSound:"Sound",soundOn:"Turn sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"How loud all of them a\
re. All the way down is off, and they make no sound while you type or in quiet mode.",ears:"Stereo or single",earsHelp:"Stereo comes from the side they are on. Single sounds the sa\
me in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"Volume",size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"Medium",size_large:"Large",size_huge:"Hu\
ge",places:"Where they may go",place_box:"Message box",place_floor:"Bottom of the window",place_sidebar:"Sidebar",place_chat:"Your messages in the chat",place_cards:"Cards on the s\
tart page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"Under the title bar and the cards beside the chat (only those who can hang)",placesHelp:"Click wher\
e they may go. Messages and the start page are for those who fly, but you can put anybody there.",lastPlace:"They need at least one place",map_box:"Message box",map_floor:"Bottom o\
f the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"Beside the chat",map_ceiling:"Title bar",wander:"How much they wander",wander_none:"Stay p\
ut",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",side_auto:"Automatic",side_left:"Left",side_middle:"Middle",side_right:"Right",sideHelp:"D\
rag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascots together.",shake:"Shake the window too when something heavy lands",shakeHelp:"The mascot\
s are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"A small window",panelHelp:"Without an open chat there is no sidebar, so it op\
ens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up after",helpers:"Helpers for subagents",min:"{n} min",never:"Never",surprisesOften:"\
Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",surprises_often:"Often",quiet:"Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",
quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet hours",quietHoursHelp:"They peek over the edge between these times.",from:"From",
to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",through:"Clicks go through them",throughHelp:"You can still open this from Plugins.",season:"Dress for the season",unlocked:"\
Open everything now",unlockedHelp:"Every mascot, outfit, colour and snack",hunger:"Get peckish now and then",earn:"Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"\
Back to how they came. Mascots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes level, snacks, outfits, secrets and achievements. Names and settings stay. S\
tarting over with all of them also empties the purse and lets you choose your first one again.",againAll:"All of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"\
Start over with every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with\
 {owner}.",inspiredBy:"Some of {name}'s tricks are inspired by {what}. Not affiliated with them.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"\
All credits",fromPlugin:"From the plugin {name}",addons:"From other plugins",addonsHelp:"Switch one off and nothing of it is here. What you bought is kept.",addonTells:"Tells them \
what is going on.",brings_places:"places",brings_outfits:"outfits",brings_colours:"colours",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody\
 back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS3[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var drawer=new Map,WANDERS={cobble:["marshmallow"],moby:["shower","ponder","rush","proud","sulk","shaken"]},late=new Set,thrift={every:1,together:1,spent:0,walked:0,due:null,turn(together){
Object.assign(thrift,{together:Math.max(1,together),spent:0,walked:0,due:null});for(let me of late)if(late.delete(me),performance.now()-me.asked<GONE)return void(thrift.due=me)}},TURN=8,
SAVED=250,GONE=200,purse2=SAVED,counted=performance.now(),left=()=>{let t=performance.now();return purse2=Math.min(SAVED,purse2+(t-counted)/2),counted=t,purse2},asking=room2=>{let watched2={
asked:!1};return room2.forEach((v,i)=>Object.defineProperty(watched2,i,{get:()=>(watched2.asked=!0,v)})),watched2},ASKS=Symbol("it depends on the room");function reuse(pack){let had=null,
next=0,runs4=o=>"cycles"in o&&!o.steady,rough=new Map([[pack.moves?.fly?.id,12],[pack.moves?.walk?.id,24],[pack.states?.idle?.[0],24],[pack.hang?.states?.idle?.[0],24]]),me={asked:0},
ways=new Set([...Object.values(pack.moves||{}),pack.hang?.walk].map(m=>m?.id)),waits=(id3,o)=>!runs4(o)||had?.id!==id3||(me.asked=performance.now(),thrift.due===me||ways.has(id3)&&
thrift.walked<=TURN||thrift.spent<=TURN&&(left()>0||me.asked>=next))?!1:(late.add(me),!0),make=(id3,f,o)=>{runs4(o)&&late.delete(me);let t0=performance.now(),px=draw2(id3,f,o),t1=performance.
now();return left(),purse2-=t1-t0,thrift[ways.has(id3)?"walked":"spent"]+=t1-t0,runs4(o)&&(next=t1+(t1-t0)*(2*thrift.together-1)),px},keep2=(id3,o,px)=>(runs4(o)&&(had={id:id3,px}),
px),{draw:draw2}=pack,rounds=new Map,round2=id3=>{let r=rounds.get(id3);return r||rounds.set(id3,r={into:pack.intro(id3),out:pack.outro(id3),same:[pack.moves?.walk?.id,pack.hang?.walk?.
id].includes(id3)&&!pack.intro(id3),loop:WANDERS[pack.id]?.includes(id3)?0:pack.total(id3,2)-pack.total(id3,1)}),r};return{...pack,draw(id3,f,o={}){if(o.from||!pack.anims[id3])return waits(
id3,o)?had.px:keep2(id3,o,make(id3,f,o));let{into,out,loop:loop2,same:same2}=round2(id3),{cycles,room:room2,...look2}=o,end=pack.total(id3,cycles||1)-out,middle2=loop2>0&&f>=(same2?
0:into+loop2)&&f<end-loop2,now2=middle2?into+loop2+(f-into)%loop2:f,few=runs4(o)?thrift.every:!o.steady&&rough.get(id3)||1,at4=now2-now2%few,key;try{key=`${pack.id} ${id3} ${at4} ${middle2?
"":cycles} ${JSON.stringify(look2)}`}catch{return keep2(id3,o,make(id3,f,o))}let there=k=>{let px2=drawer.get(k);return px2&&(drawer.delete(k),drawer.set(k,px2)),px2},px=there(key);
if(px===ASKS&&(px=there(key+=` ${room2}`)),!px){if(waits(id3,o))return had.px;let watched2=room2&&asking(room2);for(px=make(id3,f-(now2-at4),watched2?{...o,room:watched2}:o),watched2?.
asked&&!key.endsWith(` ${room2}`)&&(drawer.set(key,ASKS),key+=` ${room2}`),drawer.set(key,px);drawer.size>700;)drawer.delete(drawer.keys().next().value)}return keep2(id3,o,px)}}}var colourOf=text4=>{let m=/#[0-9a-f]{3,8}\b/i.exec(text4||"");return m?m[0].length<6?"#"+[...m[0].slice(1)].map(x=>x+x).join(""):m[0]:null};function inset(text4,w,h){let v=/inset\(([^)]*)\)/.
exec(text4||"");if(!v)return null;let n=v[1].trim().split(/\s+/).map(parseFloat),[t,r=t,b=t,l=r]=n;return[l,t,w-r,h-b]}function scene(t){let out=[],go=(e,m,o,z)=>{let s=e.style;if(s.
visibility==="hidden"||s.display==="none")return;let k=o*e.opacity(t)*(e.names.has("pxm-art")&&e.parentElement.names.has("pxm-yield")?.3:1),M=times(m,e.matrix());if(k<.02)return;if(e.
names.has("pxm-more")){e.parentElement.names.has("pxm-near")&&out.push({kind:"dots",x:M[4]+4,y:M[5]+4,size:dots(e),z});return}if(e.names.has("pxm-hit"))return;let w=e.offsetWidth,h=e.
offsetHeight;if(e.names.has("pxm-say"))out.push({kind:"say",x:M[4],y:M[5],w,h,lines:e.said,o:k,press:e.tagName==="BUTTON",z});else if(e.px)w&&e.width&&out.push({kind:"picture",e,m:times(
M,[w/e.width,0,0,h/e.height,0,0]),cut:inset(s.clipPath,w,h),w,h,o:k,z});else if(e._text)out.push({kind:"word",x:M[4],y:M[5],text:e._text,color:colourOf(s.color)||"#ffffff",o:k,z});else if(e.
names.has("pxm-shade"))out.push({kind:"shade",o:k,z});else{let c=colourOf(s.background);c&&w&&h&&!/gradient/.test(s.background)&&out.push({kind:"box",m:M,w,h,color:c,o:k,z})}for(let q of e.
kids)go(q,M,k,z)},base=layer.motion?.now?.m||ONE;return layer.kids.map((e,i)=>({e,i,z:e.level})).sort((a,b)=>a.z-b.z||a.i-b.i).forEach(({e,z})=>{let from=out.length;go(e,base,1,z);
for(let i=from;i<out.length;i++)out[i].root=e}),out}var known3=new WeakMap,count3=0,name=e=>e.px!==e.whole?++count3:(known3.has(e.px)||known3.set(e.px,++count3),known3.get(e.px)),sign=(list3,steps3=1)=>list3.
map(q=>{let m=q.m||[1,0,0,1,q.x,q.y],[x,y]=[Math.round(m[4]*steps3),Math.round(m[5]*steps3)];return`${q.kind} ${q.e?name(q.e):""} ${x} ${y} ${m.slice(0,4).map(v=>v.toFixed(3))} ${q.
cut?.map(Math.round)||""} ${q.w||0} ${q.h||0} ${q.size||""} ${(q.o??1).toFixed(2)} ${q.color||""} ${q.lines||q.text||""}`}).join("|"),straight=m=>Math.abs(m[1])<.001&&Math.abs(m[2])<
.001;function turned(e,m){let cell=Math.max(.5,Math.hypot(m[0],m[1])),{width:W2,height:H3,px}=e,xs=[0,W2*m[0],H3*m[2],W2*m[0]+H3*m[2]],ys=[0,W2*m[1],H3*m[3],W2*m[1]+H3*m[3]],x0=Math.
floor(Math.min(...xs)/cell),y0=Math.floor(Math.min(...ys)/cell),w=Math.ceil(Math.max(...xs)/cell)-x0,h=Math.ceil(Math.max(...ys)/cell)-y0,d=m[0]*m[3]-m[1]*m[2];if(!d||w*h>6e4)return null;
let out=new Uint32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let X=(x+x0+.5)*cell,Y=(y+y0+.5)*cell,a=Math.floor((m[3]*X-m[2]*Y)/d),b=Math.floor((m[0]*Y-m[1]*X)/d);a>=0&&b>=
0&&a<W2&&b<H3&&(out[y*w+x]=px[b*W2+a])}return{px:out,w,h,cell,x:m[4]+x0*cell,y:m[5]+y0*cell}}var WALKS={little:25,some:5,lots:3},FULL4=4,stepOnce=Animator.prototype.step;Animator.prototype.step=function(...a){return this.id?stepOnce.apply(this,a):0};function createStage({packs:packs3,
key,kept:kept2={},letters:letters2,density:density2=2,places,onKeep,...more}){let seen={state:"",moments:[]},coming=[],stop=null,told2=null;Object.assign(letters,letters2),setDensity(
density2);let start=()=>{let pets=kept2.settings?.pets||[],first={...kept2};pets.length>1&&(first.settings={...kept2.settings,pets:pets.slice(0,1)},coming=pets.slice(1));for(let k of[
"save","settings"])first[k]&&localStorage.setItem(`${key}.${k}`,JSON.stringify(first[k]));let store=stage2.store=createMascots({packs:packs3.map(reuse),key,t:say,starter:!0,places,
quakes:()=>null,...more});cupboard.onWrite=(k,v)=>{let kind=k.slice(key.length+1);coming.length&&kind==="settings"||onKeep?.(kind,v)},stop=store.mount(layer)},calm3=0,walkAt=0,walked=null,
walk=world=>{let t=performance.now(),{wander}=world.settings,gap=WALKS[wander]*Math.max(1,FULL4/world.pets.length);if(!(!gap||t<walkAt)){if(walkAt&&!world.still&&!world.calm()&&!world.
together.hush?.open){let free2=world.pets.filter(p=>!p.busy&&!p.asleep&&p.status==="idle"&&!p.held&&!p.air&&!p.gone&&!world.together.showing(p)),fresh=free2.filter(p=>p!==walked),l=fresh.
length?fresh:free2;if(!l.length)return void(walkAt=t+1e3);walked=l[Math.floor(Math.random()*l.length)],walked.stroll(ROAM[wander])}walkAt=t+gap*(600+Math.random()*800)}},rubbing=new Set,
stage2={store:null,get arriving(){return performance.now()<calm3},state(x){told2=x},moment:kind=>seen.moments.push(kind),letters:l=>Object.assign(letters,l),wake(){emit("keydown",{
type:"keydown",isTrusted:!0,target:layer});let{world}=stage2.store||{};if(!(!world||world.mode()!=="off"))for(let p of world.pets)p.busy==="sleep"&&!rubbing.has(p)&&(rubbing.add(p),
setTimeout(()=>{rubbing.delete(p),p.busy==="sleep"&&!p.held&&!p.gone&&p.go(async()=>p.loop(p.idle()))},Math.random()*2500))},density:setDensity,point(type,x,y,button=0){type==="out"?
emit("pointerout",{relatedTarget:null,pointerType:"mouse"}):point(type,x,y,button)},beat({width,height,focused=!0}){if(Object.assign(layer.style,{width:`${width}px`,height:`${height}\
px`}),!stage2.store)return start(),calm3=performance.now()+1500,[];let{store}=stage2,{world}=store;thrift.turn(world.pets.length),layer.focused=focused;let s=JSON.stringify(told2);
told2&&s!==seen.state&&(seen.state=s,world.onState(told2));for(let kind of seen.moments.splice(0))world.onMoment(kind);return coming.length?calm3=performance.now()+2500:walk(world),
run(),coming.length&&store.set({pets:[...store.settings.pets,coming.shift()]}),scene(performance.now())},stop(){stop?.(),stop=null}};return stage2}function createActor(packs3,still=()=>!1){let now2={n:null,id:"",f:0,opts:{},pet:"",last:0,asked:!1},props=null,px=null,idle=pack=>{let l=pack.states.idle;Object.assign(now2,{id:Math.
random()<.7?l[0]:l[Math.floor(Math.random()*l.length)],f:0,opts:{},asked:!1})},act=(pack,id3,opts)=>{pack.anims[id3]||(id3=pack.states[id3]?.[0]),id3&&Object.assign(now2,{id:id3,opts,
f:opts.skip?pack.intro(id3):0,asked:!0,last:0})};return{set(p){props=p},tap(){let pack=packs3.find(p=>p.id===props?.pet);pack&&act(pack,"tap",{})},step(t){let pack=packs3.find(p=>p.
id===props?.pet);if(!pack)return null;let[n=0,what2,opts]=props.cue||[];if(now2.pet!==pack.id&&(now2.pet=pack.id,now2.n??=n,now2.last=0,idle(pack)),n!==now2.n&&(now2.n=n,act(pack,what2,
opts||{})),px&&t-now2.last<1e3/pack.fps(now2.id)-8)return{pack,px};now2.last=t,still()?now2.f=now2.asked?Math.floor(pack.total(now2.id)*.55):0:++now2.f>=pack.total(now2.id)&&idle(pack);
let{skip,...look2}=now2.opts;return px=pack.draw(now2.id,Math.min(now2.f,pack.total(now2.id)-1),{...pack.dress(look2.wear||props.wear,props.colour),...look2,lying:skip,cycles:1}),{
pack,px}}}}var NOTES3="https://github.com/DumiFlex/pixel-mascots/releases";function hearNews(store,x){x.version&&(store.version=x.version),store.asks="OpenCode",store.offer(x.outdated?{key:`after-${x.version||"this"}`,notes:NOTES3}:null)}var GAMES2=["race","goal","hide","snow","ice","chase","tower","heroes","copy","fountain","ride"],COSY=["party","campfire","carol","band","bath","story","photo","sit","lullaby","sha\
re","yawn","setfree"],goods3=(s,pack,own2,kind,more)=>byRarity(pack[kind].filter(x=>onShow(kind,x,own2))).map(x=>{let has7=bought(kind,x,own2,s.settings);return{id:x.id,name:x.name,
rare:RARITY[rarityOf(x)].colour,...has7?{}:{price:priceOf(x),about:[say(`rarity_${rarityOf(x)}`),x.season&&say(`free_${x.season}`)].filter(Boolean).join(". ")},...more(x)}}),rackOf=pack=>{
let placed=Object.values(pack.slots||{}).flat();return x=>["head","neck","hand","full"].find(k=>pack.slots?.[k]?.includes(x.id))||(pack.slots&&!placed.includes(x.id)?"full":"head")};
function feedAll(s){let fed=0;if(s.settings.on===!1)return fed;for(let id3 of s.settings.pets){let{snacks}=s.save.pets[id3],[best]=s.pack(id3).foods.filter(f=>snacks[f.id]>0).sort(
(a,b)=>snacks[b.id]-snacks[a.id]);best&&(s.pet(id3)?.feed(best.id),fed++)}return fed}var ASKS2={feed:(s,id3,food)=>s.pet(id3)?.feed(food),feedAll,trick:(s,id3)=>s.pet(id3)?.trick(),
secret:(s,id3,what2)=>s.pet(id3)?.secret(what2),fetch:(s,id3)=>s.pet(id3)?.fetch(),act:(s,id3,what2)=>s.pet(id3)?.special(what2),ball:(s,id3)=>s.world.ball(s.pet(id3)),scene:(s,name2,id3)=>s.
world.together.start(name2,s.pet(id3)),hello:(s,id3)=>s.hello(id3),home:s=>s.goHome(),set:(s,change)=>s.set(change),choose:(s,id3)=>s.choose(id3),mute:(s,id3,what2,off2)=>s.mute(id3,
what2,off2),buy:(s,id3,kind,what2)=>s.buy(id3,kind,what2),put:(s,id3,piece3)=>s.putOn(id3,piece3),colour:(s,id3,colour3)=>s.colour(id3,colour3),restart:(s,id3)=>s.restart(id3),reset:s=>s.
reset(),news:hearNews,dismiss:s=>s.dismiss(),receive:(s,kind,value)=>s.receive(kind,value)},ask=(s,what2,...rest)=>Object.hasOwn(ASKS2,what2)&&ASKS2[what2](s,...rest);function menuOf(s,pet){
let{settings}=s;return{coins:s.coins,roomPrice:s.roomPrice,ball:!!s.world?.toy,version:s.version||"",looks:!!s.asks,newer:s.newer&&{hid:s.newer.hid},settings:Object.fromEntries(["o\
n","size","wander","side","surprises","quiet","bubbles","eyes","shake","snacks","hunger","season","unlocked","sound","volume","pets","things","tidy","sleep","helpers","places","upd\
ates"].map(k=>[k,settings[k]])),choices:CHOICES,most:{things:MAX_THINGS,helpers:MAX_HELPERS},all:s.packs.map(p=>p.id).filter(id3=>s.met.length<99||settings.pets.includes(id3)),others:s.
met.length<99?s.packs.filter(p=>!settings.pets.includes(p.id)).map(p=>({id:p.id,name:p.name,about:p.about,met:s.met.includes(p.id),looks:[p.wear[0].id,p.colours[0]?.id||""]})):[],scenes:settings.
pets.length>1&&s.world?s.world.together.scenes(settings.pets).map(k=>[k,s.world.together.nameOf(k)||say(`all_${k}`),s.world.together.nameOf(k)?"yours":GAMES2.includes(k)?"games":COSY.
includes(k)?"cosy":"pranks"]):[],pets:settings.pets.map(id3=>{let pack=s.pack(id3),own2=s.save.pets[id3],colour3=coloured(pack,own2,settings),rack=rackOf(pack),card={id:id3,name:s.
nameOf(id3),looks:[s.wears(pack),colour3||""]};return id3!==(settings.pets.includes(pet)?pet:settings.pets[0])?card:{...card,plain:pack.wear[0].id,level:levelOf(own2.xp),part:Math.
round(progress(own2.xp)*100)/100,mood:`${settings.hunger?`${say(hungry(own2,settings)?"peckish":"content")} `:""}${say("stats",{fed:own2.n.feed||0,played:own2.n.play||0,days:own2.days||
1})}`,racks:Object.fromEntries(["head","neck","hand","full"].map(k=>[k,pack.slotNames?.[k]||say(`wear_${k}`)])),foods:goods3(s,pack,own2,"foods",f=>({left:own2.snacks[f.id]||0,play:[
f.after||f.eat,{item:f.id,...f.skip?{skip:!0}:{}}]})),wear:goods3(s,pack,own2,"wear",x=>({rack:rack(x),alone:putOn(pack,pack.wear[0].id,x.id),worn:putOn(pack,s.wears(pack),x.id),...s.
isOn(id3,x.id)?{on:!0}:{}})),colours:goods3(s,pack,own2,"colours",x=>({swatch:x.swatch,...x.id===colour3?{on:!0}:{}})),acts:(pack.acts||[]).map(a=>[a.id,a.name,typeof a.play=="stri\
ng"?a.play:pack.anims[a.id]?a.id:"moment"]),secrets:secretsOf(pack,own2).map(x=>({id:x.id,hint:x.hint,...x.found?{found:!0,name:x.name,wear:x.wear?.[0]||pack.wear[0].id,drawn:!!pack.
anims[x.id],off:settings.muted.includes(`${id3}:${x.id}`),always:!!x.on}:{level:x.locked?x.level:0}})),badges:achievementsOf(pack,own2).map(a=>({id:a.id,name:a.name,how:a.how,n:a.n,
of:a.of,...a.got?{got:!0}:{}}))}})}}var LETTERS={" ":[4,""],"!":[3,"M0 -10H2V-3H0zM0 -2H2V0H0z"],'"':[6,"M0 -10H2V-7H0zM3 -10H5V-7H3z"],"#":[12,"M6 -5H7V-7H5V-5H4V-3H6zM0 -3H2V-5H3V-7H2V-8H4V-10H6V-8H8V-10H10V-8H11V-\
7H9V-5H8V-3H9V-2H7V0H5V-2H3V0H1V-2H0z"],$:[8,"M5 -4H4V-2H5zM3 0H1V-1H0V-3H2V-2H3V-4H1V-5H0V-9H1V-10H3V-11H4V-10H6V-9H7V-7H5V-8H2V-6H3V-8H4V-6H6V-5H7V-1H6V0H4V1H3z"],"%":[12,"M1 -2H\
2V-3H3V-4H4V-5H5V-6H6V-7H7V-8H8V-9H9V-10H10V-8H9V-7H8V-6H7V-5H6V-4H5V-3H4V-2H3V-1H2V0H1zM0 -8H1V-9H2V-10H3V-9H4V-8H5V-7H4V-6H3V-5H2V-6H1V-7H0zM8 -2H9V-3H8zM3 -7V-8H2V-7zM6 -3H7V-4H\
8V-5H9V-4H10V-3H11V-2H10V-1H9V0H8V-1H7V-2H6z"],"&":[11,"M2 -6H4V-8H2zM0 -5H1V-6H0V-9H1V-10H5V-9H6V-6H5V-5H6V-4H7V-5H9V-3H8V-2H9V-1H10V0H7V-1H6V0H1V-1H0zM2 -2H5V-3H4V-4H2z"],"'":[3,
"M0 -10H2V-7H0z"],"(":[5,"M0 -8H1V-9H2V-10H4V-9H3V-8H2V0H3V1H4V2H2V1H1V0H0z"],")":[5,"M4 -8V0H3V1H2V2H0V1H1V0H2V-8H1V-9H0V-10H2V-9H3V-8z"],"*":[6,"M2 -10H3V-7H2zM4 -9H5V-8H4zM0 -9H\
1V-8H0zM3 -7H4V-6H3zM1 -7H2V-6H1z"],"+":[7,"M2 -4H0V-6H2V-8H4V-6H6V-4H4V-2H2z"],",":[3,"M1 0H0V-2H2V1H1zM0 1H1V2H0z"],"-":[7,"M0 -6H6V-4H0z"],".":[3,"M0 -2H2V0H0z"],"/":[6,"M0 -1H1\
V-4H2V-7H3V-10H5V-7H4V-4H3V-1H2V2H0z"],0:[7,"M0 -9H1V-10H5V-9H6V-1H5V0H1V-1H0zM4 -8H2V-2H4z"],1:[4,"M0 -10H3V0H1V-8H0z"],2:[8,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H2V-7H0V-9H1V-10H6V-9H7\
V-6H6V-5H5V-4H4V-3H3V-2H7V0H0z"],3:[8,"M0 -3H2V-2H5V-4H2V-6H5V-8H2V-7H0V-9H1V-10H6V-9H7V-6H6V-4H7V-1H6V0H1V-1H0z"],4:[7,"M3 -7V-6H2V-4H4V-7zM0 -6H1V-7H2V-8H3V-9H4V-10H6V0H4V-2H0z"],
5:[7,"M0 -3H2V-2H4V-4H1V-5H0V-10H6V-8H2V-6H5V-5H6V-1H5V0H1V-1H0z"],6:[8,"M5 -4H2V-2H5zM2 -6H6V-5H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H2z"],7:[7,"M2 -5H3V-6H4V-8H0V-10H6V-5H5V-3H\
4V0H2z"],8:[8,"M0 -5H1V-6H0V-9H1V-10H6V-9H7V-6H6V-5H7V-1H6V0H1V-1H0zM2 -6H5V-8H2zM5 -4H2V-2H5z"],9:[8,"M1 -1H0V-3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-1H6V0H1zM2 -6H5V-8H2z"],":":[3,"\
M0 -8H2V-6H0zM0 -2H2V0H0z"],";":[3,"M0 -8H2V-6H0zM1 0H0V-2H2V1H1zM0 1H1V2H0z"],"<":[9,"M1 -3H0V-6H1V-7H3V-8H5V-9H8V-7H6V-6H4V-5H3V-4H4V-3H6V-2H8V0H5V-1H3V-2H1z"],"=":[7,"M0 -7H6V-5\
H0zM0 -4H6V-2H0z"],">":[9,"M0 -2H2V-3H4V-4H5V-5H4V-6H2V-7H0V-9H3V-8H5V-7H7V-6H8V-3H7V-2H5V-1H3V0H0z"],"?":[7,"M2 -6H3V-7H4V-8H2V-7H0V-9H1V-10H5V-9H6V-6H5V-5H4V-3H2zM2 -2H4V0H2z"],"\
@":[12,"M1 -1H0V-8H1V-9H2V-10H9V-9H10V-8H11V-3H10V-2H7V-3H6V-2H4V-3H3V-6H4V-7H8V-3H9V-7H8V-8H3V-7H2V-2H3V-1H9V0H8V1H2V0H1zM5 -4H6V-5H5z"],A:[8,"M0 -7H1V-8H2V-9H3V-10H4V-9H5V-8H6V-7\
H7V0H5V-2H2V0H0zM2 -4H5V-6H4V-7H3V-6H2z"],B:[8,"M5 -8H2V-6H5zM2 -2H5V-4H2zM6 -5H7V-1H6V0H0V-10H6V-9H7V-6H6z"],C:[8,"M5 -3H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7H5V-8H3V-7H2V-3H3V-2H5z"],
D:[8,"M0 -10H6V-9H7V-1H6V0H0zM4 -3H5V-7H4V-8H2V-2H4z"],E:[7,"M2 -2H6V0H0V-10H6V-8H2V-6H5V-4H2z"],F:[7,"M2 -6H5V-4H2V0H0V-10H6V-8H2z"],G:[8,"M3 -6H7V-1H6V0H1V-1H0V-9H1V-10H6V-9H7V-7\
H5V-8H3V-7H2V-3H3V-2H5V-4H3z"],H:[8,"M2 -6H5V-10H7V0H5V-4H2V0H0V-10H2z"],I:[3,"M0 -10H2V0H0z"],J:[7,"M2 -2H3V-3H4V-10H6V-1H5V0H1V-1H0V-3H2z"],K:[7,"M3 -4H2V0H0V-10H2V-6H3V-7H4V-10H\
6V-7H5V-6H4V-5H5V-4H6V0H4V-3H3z"],L:[6,"M2 -2H5V0H0V-10H2z"],M:[10,"M4 -5H3V-6H2V0H0V-10H2V-9H3V-8H4V-7H5V-8H6V-9H7V-10H9V0H7V-6H6V-5H5V-4H4z"],N:[9,"M4 -3H3V-5H2V0H0V-10H3V-8H4V-6\
H5V-4H6V-10H8V0H5V-1H4z"],O:[8,"M0 -9H1V-10H6V-9H7V-1H6V0H1V-1H0zM4 -3H5V-7H4V-8H3V-7H2V-3H3V-2H4z"],P:[8,"M0 -10H6V-9H7V-4H6V-3H2V0H0zM5 -8H2V-5H5z"],Q:[8,"M4 -3H5V-7H4V-8H3V-7H2V\
-3H3V-2H4zM3 0H1V-1H0V-9H1V-10H6V-9H7V-1H5V0H7V2H4V1H3z"],R:[8,"M0 -10H6V-9H7V-5H6V-4H7V0H5V-3H2V0H0zM5 -5V-8H2V-5z"],S:[8,"M0 -3H2V-2H5V-4H1V-5H0V-9H1V-10H6V-9H7V-7H5V-8H2V-6H6V-5\
H7V-1H6V0H1V-1H0z"],T:[7,"M2 -8H0V-10H6V-8H4V0H2z"],U:[8,"M4 -3H5V-10H7V-1H6V0H1V-1H0V-10H2V-3H3V-2H4z"],V:[8,"M4 -4H5V-10H7V-3H6V-2H5V-1H4V0H3V-1H2V-2H1V-3H0V-10H2V-4H3V-3H4z"],W:[
11,"M0 -10H2V-3H4V-10H6V-3H8V-10H10V-2H9V-1H8V0H7V-1H6V-2H4V-1H3V0H2V-1H1V-2H0z"],X:[8,"M0 -4H1V-5H2V-6H1V-7H0V-10H2V-8H3V-7H4V-8H5V-10H7V-7H6V-6H5V-5H6V-4H7V0H5V-3H4V-4H3V-3H2V0H0\
z"],Y:[9,"M3 -3H2V-4H1V-5H0V-10H2V-6H3V-5H5V-6H6V-10H8V-5H7V-4H6V-3H5V0H3z"],Z:[9,"M0 -3H1V-4H2V-5H3V-6H4V-7H5V-8H0V-10H8V-7H7V-6H6V-5H5V-4H4V-3H3V-2H8V0H0z"],"[":[5,"M2 0H4V1H0V-1\
0H4V-9H2z"],"\\":[6,"M5 -1V2H3V-1H2V-4H1V-7H0V-10H2V-7H3V-4H4V-1z"],"]":[5,"M2 0V-9H0V-10H4V1H0V0z"],"^":[8,"M0 -7H1V-8H2V-9H5V-8H6V-7H7V-5H5V-6H4V-7H3V-6H2V-5H0z"],_:[8,"M0 2V0H7V\
2z"],"`":[3,"M2 -10H3V-9H1V-10H0V-12H1V-11H2z"],a:[8,"M1 -1H0V-4H1V-5H5V-6H0V-7H1V-8H6V-7H7V0H5V-1H4V0H1zM2 -2H5V-3H2z"],b:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H6V0H0V-10H2z"],c:[8,
"M5 -3H7V-1H6V0H1V-1H0V-7H1V-8H6V-7H7V-5H5V-6H2V-2H5z"],d:[8,"M5 -8V-10H7V0H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],e:[8,"M0 -7H1V-8H6V-7H7V-3H2V-2H7V-1H6V0H1V-1H0zM2 -5H5V-6H2z"],
f:[6,"M0 -7H1V-9H2V-10H5V-8H3V-7H5V-5H3V0H1V-5H0z"],g:[8,"M0 0H5V-2H4V-1H1V-2H0V-7H1V-8H7V1H6V2H1V1H0zM2 -3H5V-6H2z"],h:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-10H2z"],i:[3,"M0 -10H2V-\
8H0zM0 -7H2V0H0z"],j:[4,"M1 -10H3V-8H1zM0 0H1V-7H3V1H2V2H0z"],k:[7,"M3 -4H2V0H0V-10H2V-5H3V-6H4V-8H6V-6H5V-5H4V-4H5V-3H6V0H4V-3H3z"],l:[3,"M0 -10H2V0H0z"],m:[11,"M2 -7H3V-8H5V-7H7V\
-8H9V-7H10V0H8V-6H6V0H4V-6H2V0H0V-8H2z"],n:[8,"M2 -7H3V-8H6V-7H7V0H5V-6H2V0H0V-8H2z"],o:[8,"M0 -7H1V-8H6V-7H7V-1H6V0H1V-1H0zM5 -6H2V-2H5z"],p:[8,"M2 -2H5V-6H2zM2 -7H3V-8H6V-7H7V-1H\
6V0H2V2H0V-8H2z"],q:[8,"M7 -8V2H5V-1H4V0H1V-1H0V-7H1V-8zM5 -2V-6H2V-2z"],r:[7,"M4 -6H3V-5H2V0H0V-8H2V-7H3V-8H5V-7H6V-6H5V-5H4z"],s:[7,"M1 -1H0V-2H4V-3H1V-4H0V-7H1V-8H5V-7H6V-6H2V-5\
H5V-4H6V-1H5V0H1z"],t:[6,"M0 -7H1V-9H2V-10H3V-7H5V-5H3V-2H5V0H2V-1H1V-5H0z"],u:[8,"M4 0H1V-1H0V-8H2V-2H5V-8H7V0H5V-1H4z"],v:[8,"M2 -2H1V-3H0V-8H2V-4H3V-3H4V-4H5V-8H7V-3H6V-2H5V-1H4\
V0H3V-1H2z"],w:[11,"M1 -2H0V-8H2V-3H3V-2H4V-8H6V-2H7V-3H8V-8H10V-2H9V-1H8V0H6V-1H4V0H2V-1H1z"],x:[8,"M0 -3H1V-4H2V-5H1V-6H0V-8H2V-7H3V-6H4V-7H5V-8H7V-6H6V-5H5V-4H6V-3H7V0H5V-2H4V-3\
H3V-2H2V0H0z"],y:[7,"M0 0H1V-1H2V-2H1V-3H0V-8H2V-4H3V-3H4V-8H6V-2H5V-1H4V0H3V1H2V2H0z"],z:[8,"M0 -2H1V-3H2V-4H3V-5H4V-6H0V-8H7V-5H6V-4H5V-3H4V-2H7V0H0z"],"{":[5,"M2 1H1V-3H0V-5H1V-\
9H2V-10H4V-9H3V-5H2V-3H3V1H4V2H2z"],"|":[3,"M0 -10H2V2H0z"],"}":[5,"M1 1V-3H2V-5H1V-9H0V-10H2V-9H3V-5H4V-3H3V1H2V2H0V1z"],"~":[8,"M0 -6H1V-7H4V-6H6V-7H7V-4H6V-3H3V-4H1V-3H0z"]};var LOW2=9,LAND={winter:{far:"#a5d0e4",near:"#7fb8a4",tree:"#3f7f63",cap:"#ffffff",top:"#ffffff",low:"#dcebf5",dots:"#c5dcec"},spring:{far:"#a9d6cf",near:"#86c48a",tree:"#4d9a5c",cap:"\
#f6b9cf",top:"#a4d67a",low:"#8cc466",dots:"#fdf0f5"},summer:{far:"#9fd0c9",near:"#6fb36f",tree:"#3c8a4c",cap:"#5aa85c",top:"#93cb62",low:"#7bb851",dots:"#ffe27a"},autumn:{far:"#d9c\
3a8",near:"#c99a5e",tree:"#b4602f",cap:"#e08a3a",top:"#d8b36a",low:"#c79c54",dots:"#b4602f"}},NIGHT={winter:{far:"#2e2856",near:"#251f47",tree:"#173336",cap:"#e4e8ff",top:"#c9d0f2",
low:"#aab3df",dots:"#e4e8ff"},spring:{far:"#2e2856",near:"#24303f",tree:"#1d4038",cap:"#8d6a94",top:"#3f6a4c",low:"#345a42",dots:"#b9a3cc"},summer:{far:"#2e2856",near:"#213245",tree:"\
#173a34",cap:"#255244",top:"#386447",low:"#2e553d",dots:"#d9cf7a"},autumn:{far:"#35284f",near:"#3b2a3f",tree:"#58301f",cap:"#8a5230",top:"#6b5237",low:"#5a442f",dots:"#a5683a"}},seasonOf=d=>[
"winter","winter","spring","spring","spring","summer","summer","summer","autumn","autumn","autumn","winter"][d.getMonth()],sheet=(w,h)=>{let px=new Uint32Array(w*h);return{box(colour3,x,y,wide2,tall){
[x,y]=[Math.round(x),Math.round(y)];let v=ink(colour3);for(let j=Math.max(0,y);j<Math.min(h,y+tall);j++)px.fill(v,j*w+Math.max(0,x),j*w+Math.max(0,Math.min(w,x+wide2)))},get done(){
return{w,h,px}}}};function landscape(w,h,dark2,date){let c=(dark2?NIGHT:LAND)[seasonOf(date)],base=h-LOW2,s=sheet(w,h),{box}=s,sky=dark2?["#1d1a3a","#251f49","#2f2858","#3b3263"]:[
"#8ec5ec","#a3d0ef","#b9dcf3","#cfe8f7"];if(sky.forEach((x,i)=>box(x,0,base*i/sky.length,w,h)),dark2){let some4=n=>(n=Math.imul(n+1^1540483477,2654435761),n=Math.imul(n^n>>>15,2246822507),
((n^n>>>13)>>>0)/4294967296);for(let far of[!0,!1])for(let i=0;i<w/5;i++)!!(i%5)===far&&box(far?"#8d86c9":"#ffffff",Math.floor(some4(i*7)*w),Math.floor(some4(i*13+5)*base*.62),1,1);
let mx=Math.round(w*.7),my=Math.min(24,Math.round(base*.42));for(let j=-5;j<=5;j++)for(let i=-5;i<=5;i++)i*i+j*j<30&&(i-3)**2+(j+2)**2>20&&box("#ffe9b0",mx+i,my+j,1,1)}else for(let[
a,b]of[[.39,12],[.1,27],[.8,24]])box("#ffffff",w*a,b,16,4),box("#ffffff",w*a+4,b-3,8,3);let hill2=(colour3,up,high,long2,off2)=>{for(let i=0;i<w;i++){let y=Math.round(base-up-high*
(.5+.5*Math.sin((i+off2)/long2))-2*Math.sin((i+off2)/5));box(colour3,i,y,1,h)}};hill2(c.far,9,8,17,4),hill2(c.near,2,7,11,60);let trees=[[14,8],[24,11],[w-16,9]];for(let[a,b]of trees){
for(let i=0;i<9;i++)box(c.tree,a-(i>>1),base-b+i,1+2*(i>>1),1);box(c.cap,a-1,base-b+2,3,1),box(c.cap,a-3,base-b+6,7,1)}box(c.top,0,base,w,LOW2),box(c.low,0,base+5,w,LOW2);let long=c.
dots===LAND.winter.dots||c.dots===NIGHT.winter.dots?2:1;for(let i=0;i<w/5;i++)box(c.dots,i*29%w,base+2+i%(LOW2-3),long,1);return s.done}var plain2=text4=>text4.normalize("NFD").replace(
/[\u0300-\u036f]/g,""),known4=ch=>LETTERS[ch]||LETTERS["?"],HIGH2=10,UNDER=3,cells=new Map,cellsOf=ch=>{if(cells.has(ch))return cells.get(ch);let[wide2,path]=known4(ch),lines2=[],out=[],
[x,y,x0,y0]=[0,0,0,0];for(let[,k,args]of path.matchAll(/([MHVz])([^MHVz]*)/g)){let v=args.trim().split(/[ ,]+/).map(Number);if(k==="M")[x,y,x0,y0]=[v[0],v[1],v[0],v[1]];else if(k===
"H")x=v[0];else{let to=k==="V"?v[0]:y0;to!==y&&lines2.push([x,Math.min(y,to),Math.max(y,to)]),y=to,k==="z"&&(x=x0)}}for(let j=-HIGH2-2;j<UNDER;j++)for(let i=-1;i<=wide2;i++)lines2.
filter(([a,b,c])=>a<=i&&b<=j&&c>j).length%2&&out.push([i,j]);return cells.set(ch,{wide:wide2,out}),cells.get(ch)};function written(text4,colour3,edge2){let l=[...plain2(text4)].map(
cellsOf),w=l.reduce((n,c)=>n+c.wide,1),s=sheet(w,HIGH2+UNDER+3);for(let[d,c]of edge2?[[1,edge2],[0,colour3]]:[[0,colour3]]){let at4=0;for(let{wide:wide2,out}of l){for(let[x,y]of out)
s.box(c,at4+x+d,y+HIGH2+2+d,1,1);at4+=wide2}}return s.done}var COIN2=["..kkkkk..",".khhhyyk.","khyyyyydk","khydydydk","khyyyyydk","kyydddydk","kyyyyyydk",".kyyyddk.","..kkkkk.."],INK8={
k:"#6d3f17",h:"#fff1a8",y:"#ffd34d",d:"#d99526"},coin=()=>{let s=sheet(9,9);return COIN2.forEach((row3,y)=>[...row3].forEach((c,x)=>INK8[c]&&s.box(INK8[c],x,y,1,1))),s.done};function cut2(pack,px,pad,whole3){let w=Math.min(pack.W,pack.body.w+pad),h=Math.min(pack.H,pack.body.h+pad),x0=Math.max(0,Math.min(pack.W-w,Math.round(pack.feet.x-w/2))),y0=Math.max(
0,pack.feet.y+2-h);if(whole3){let[x1,y1]=[x0+w,y0+h];px.forEach((on,i)=>{if(!on)return;let x=i%pack.W,y=Math.floor(i/pack.W);[x0,x1,y0,y1]=[Math.min(x0,x),Math.max(x1,x+1),Math.min(
y0,y),Math.max(y1,y+1)]}),[w,h]=[x1-x0,y1-y0]}let out=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)out.push(px[(y+y0)*pack.W+x+x0]);return{w,h,px:out}}function trim2({w,h,px}){let c=document.
createElement("canvas");paint(c,w,h,px),px=c.px;let[x0,x1,y0,y1]=[w,0,h,0];if(px.forEach((v,i)=>{if(!(v>>>24))return;let x=i%w,y=i/w|0;[x0,x1,y0,y1]=[Math.min(x0,x),Math.max(x1,x+1),
Math.min(y0,y),Math.max(y1,y+1)]}),x1<=x0)return null;let W2=x1-x0,out=[];for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)out.push(px[y*w+x]);return{w:W2,h:y1-y0,px:out}}var MAKE={wear:(pack,wear,colour3)=>cut2(
pack,pack.draw(pack.states.idle[0],0,pack.dress(wear,colour3)),20,!0),thing:(pack,id3)=>pack.thing(id3,0),play:(pack,id3,wear)=>cut2(pack,pack.draw(id3,Math.floor(pack.total(id3)*.55),
pack.dress(wear,pack.colours[0]?.id)),14),badge:(pack,id3,got)=>pack.badge(id3,got==="got")},READY={land:(w,h,dark2)=>landscape(+w,+h,dark2==="dark",new Date),text:(colour3,edge2,...words)=>written(
words.join(" "),colour3,edge2==="-"?"":edge2),coin};function picture5(packs3,name2){let[kind,id3,...rest]=String(name2).split(" "),pack=packs3.find(p=>p.id===id3);try{return READY[kind]?
READY[kind](id3,...rest):trim2(MAKE[kind](pack,...rest))}catch{return null}}var import_node_zlib=require("node:zlib");var SIGN=Buffer.from([137,80,78,71,13,10,26,10]),chunk=(kind,data)=>{let out=Buffer.alloc(12+data.length);return out.writeUInt32BE(data.length,0),out.write(kind,4,"latin1"),data.copy(
out,8),out.writeUInt32BE((0,import_node_zlib.crc32)(out.subarray(4,8+data.length))>>>0,8+data.length),out};function png(px,w,k=1,flip=!1){let h=px.length/w,colours=new Map,at4=new Uint32Array(
px.length);for(let i=0;i<px.length;i++){let v=px[i],full=(typeof v=="number"?v:v?ink(v):0)>>>0,c=full>>>24?full:0,n=colours.get(c);n===void 0&&colours.set(c,n=colours.size),at4[i]=
n}let few=colours.size<=256,each=few?1:4,line3=1+w*k*each,raw=Buffer.alloc(line3*h*k),list3=[...colours.keys()];for(let y=0;y<h;y++){let top=y*k*line3;for(let x=0;x<w;x++){let n=at4[y*
w+(flip?w-1-x:x)],from=top+1+x*k*each;if(few)raw.fill(n,from,from+k);else for(let i=0;i<k;i++)raw.writeUInt32LE(list3[n],from+i*4)}for(let i=1;i<k;i++)raw[top+i*line3]=2}let head=Buffer.
alloc(13);return head.writeUInt32BE(w*k,0),head.writeUInt32BE(h*k,4),head.set([8,few?3:6],8),Buffer.concat([SIGN,chunk("IHDR",head),...few?[chunk("PLTE",Buffer.from(list3.flatMap(c=>[
c&255,c>>8&255,c>>16&255]))),chunk("tRNS",Buffer.from(list3.map(c=>c>>>24)))]:[],chunk("IDAT",(0,import_node_zlib.deflateSync)(raw,{level:3})),chunk("IEND",Buffer.alloc(0))])}function wav(x){let n=x.length>>1,b=Buffer.alloc(44+n*2);b.write("RIFF",0),b.writeUInt32LE(36+n*2,4),b.write("WAVEfmt ",8),b.writeUInt32LE(16,16),b.writeUInt16LE(1,20),b.writeUInt16LE(
1,22),b.writeUInt32LE(22050,24),b.writeUInt32LE(22050*2,28),b.writeUInt16LE(2,32),b.writeUInt16LE(16,34),b.write("data",36),b.writeUInt32LE(n*2,40);for(let i=0;i<n;i++)b.writeInt16LE(
Math.round(Math.max(-1,Math.min(1,(x[2*i]+x[2*i+1])/2))*32767),44+i*2);return b}var all=[require("./pack-cobble.cjs"),require("./pack-rollo.cjs"),require("./pack-bruno.cjs"),require("./pack-gus.cjs"),require("./pack-moby.cjs"),require("./pack-brick.cjs"),require("./pack-nimbo.cjs"),
require("./pack-nook.cjs")],packs=all.map(({pack:p,clock})=>(clock(setTimeout),p.colours||=[],p.achievements=achievementsFor(p),p.badge=(a,got)=>badge(p.id,a,got),p));var TUNE3=2.4,MOST2=3e3,OFF=300,packs2=packs.map(reuse);function createPlay({kept:kept2={},options={}}={}){let dpr=2,still=!1,lastThings="",lastHits="",lastMenu="",menuAt=0,keptAt=0,
saved=null,ids2=Date.now(),sounds=[],asked=null,out={},half=v=>Math.round(v*dpr)/dpr,known5=new WeakMap,there=new Map,turnedOnes=new Map,named2=new Set,file2=(px,w,k,flip)=>[w*k,px.
length/w*k,png(px,w,k,flip).toString("base64")],looksOf=(px,w,k,flip)=>{let l=new Array(px.length);for(let i=0;i<l.length;i++)l[i]=px[i]||"";return(0,import_node_crypto.createHash)(
"md5").update(`${w} ${k} ${flip} ${l.join()}`).digest("latin1")},send=(px,w,k,flip)=>{let looks=looksOf(px,w,k,flip),n=there.get(looks);return n?there.delete(looks):(out.pictures||=
{},out.pictures[(n={id:++ids2,looks}).id]=file2(px,w,k,flip)),there.set(looks,n),n},again=n=>!n||there.get(n.looks)!==n?null:(there.delete(n.looks),there.set(n.looks,n),n),thin=()=>{
if(!(there.size<=MOST2)){for(let[looks,n]of there){if(there.size<=MOST2-OFF)break;there.delete(looks),(out.gone||=[]).push(n.id)}for(let[k,p]of turnedOnes)there.has(p.n.looks)||turnedOnes.
delete(k)}},large=v=>Math.max(1,Math.min(8,Math.round(v*dpr))),numberOf=(e,k,flip)=>{let way=`${k} ${flip}`,l;return e.whole===e.px?(l=known5.get(e.px),l||known5.set(e.px,l={})):((e.
sent?.known!==known5||e.sent.turn!==e.turn)&&(e.sent={known:known5,turn:e.turn,l:{}}),l=e.sent.l),(l[way]=again(l[way])||send(e.px,e.width,k,flip)).id},colours=e=>((e.told?.turn!==
e.turn||e.told.px!==e.px)&&(e.told={turn:e.turn,px:e.px,looks:looksOf(e.px,e.width)}),e.told.looks),forget=()=>{known5=new WeakMap,turnedOnes.clear(),there.clear(),lastThings=lastHits=
lastMenu="",named2.clear(),voices.clear()},voices=new Set,tune2=null,greeting=0,lengths=new Map,sound=(pack,name2,volume,asked2)=>{let k=`${pack.id} ${name2}`,t=performance.now();if(!lengths.
has(k)){let make=recipe(pack,name2);lengths.set(k,make?make(KIT):null)}let x=lengths.get(k);if(!x||volume<.02)return 0;let long=x.length/44100;return tune2&&t<tune2.until&&!asked2?
0:(long>TUNE3?tune2={until:t+long*1e3}:asked2&&(tune2=null),sounds.push({k,volume:Math.min(1,Math.round(volume*100)/100)}),long)};Object.defineProperty(Sounds.prototype,"on",{configurable:!0,
get(){return this.world.settings.sound&&this.world.settings.volume>0}}),Object.defineProperty(Sounds.prototype,"may",{configurable:!0,get:()=>!0}),Object.assign(Sounds.prototype,{samples:()=>null,
prepare(){},wake:()=>null,clear:async()=>null,settle(){},hush(){(tune2||!this.on||this.world.calm(!0))&&sounds.push(null),tune2=null},end(){this.hush()},close(){this.hush()},score(name2,{
loud=.7,asked:asked2}={}){let none={stop(){},slow(){}};if(!this.on||this.quiet({answers:asked2})||!sound({id:""},name2,loud*gainOf(this.world.settings.volume),!0))return none;let mine=tune2||=
{until:performance.now()+1e3};return{slow(){},stop:()=>tune2===mine&&this.hush()}},play(pack,name2,side,{loud=1,ease:ease3=1,pet}={}){if(!this.on)return 0;if(stage2.arriving){let t=performance.
now();if(name2!==pack.sounds?.hello||t<greeting)return 0;let long=sound(pack,name2,loud*gainOf(this.world.settings.volume),!0);return greeting=t+long*1e3,long}return sound(pack,name2,
loud*ease3*gainOf(this.world.settings.volume),!!pet?.answers)}});let land={box:[0,0,0]},news=null,parts2=new Map,floors2=()=>(land.beside?.length?[...land.beside,land.box]:[land.box]).
sort((a,b)=>a[0]-b[0]),besides=()=>land.beside||[],part2=(name2,at4)=>(parts2.has(name2)||parts2.set(name2,{get isConnected(){return!!at4()},contains:()=>!1,getBoundingClientRect(){
let[left2,right,y]=at4()||[0,0,0];return{left:left2,right,top:y,bottom:y+1,width:right-left2,height:1}}}),parts2.get(name2)),spot2=(name2,all2,q)=>{let side=q2=>q2[1]<=land.box[0]?
"left":q2[0]>=land.box[1]?"right":"box",is=side(q);return part2(`${name2} ${is}`,()=>all2().find(q2=>side(q2)===is))},shut=e=>{let{left:left2,right}=e.getBoundingClientRect(),[from,
to,y]=land.box;return land.beside?.some(q=>q[0]===left2&&q[2]>y)?[left2>=to,right<=from]:null},stage2=createStage({packs,key:"opencode-pixel-mascots",kept:kept2,letters:{w:7,h:17,most:30},
density:dpr,still:()=>still,screens:()=>[...floors2(),...land.gaps||[]].map(q=>({x0:q[0],y0:0,x1:q[1],y1:q[2]})),places:[{id:"box",elements:()=>[part2("box",()=>land.box)]},{id:"fl\
oor",elements:()=>floors2().map(q=>spot2("floor",floors2,q)),shut},{id:"beside",fresh:!0,shut,elements:()=>besides().map(q=>spot2("beside",besides,q))},{id:"ceiling",fresh:!0,hang:!0,
elements:()=>land.top?[part2("top",()=>land.top)]:[]}],defaults:{sound:!0,size:"medium",places:["box","beside","ceiling"]},onKeep:(kind,v)=>{saved={...saved,[kind]:JSON.parse(v)},menuAt=
0},onOpen(){},onPanel:(id3,tab)=>(asked=[id3,tab||"care"],!0),...options}),things=list3=>{let l=[];for(let q of list3){let o=Math.round(q.o*50)/50;if(q.kind==="picture"){let{e,m}=q;
if(straight(m)){let W2=half(Math.abs(m[0])*e.width),H3=half(Math.abs(m[3])*e.height),flip=m[0]<0,sx=W2/q.w,sy=H3/q.h;if(!W2||!H3)continue;let c=q.cut;l.push(["p",e.n,numberOf(e,large(
W2/e.width),flip),half(flip?m[4]-W2:m[4]),half(m[3]<0?m[5]-H3:m[5]),W2,H3,o,...c?[[flip?W2-c[2]*sx:c[0]*sx,c[1]*sy,flip?W2-c[0]*sx:c[2]*sx,c[3]*sy].map(half)]:[]])}else{let k=`${colours(
e)} ${m.slice(0,4).map(v=>v.toFixed(1))}`,p=turnedOnes.get(k);if(!again(p?.n)){if(p=turned(e,m),!p)continue;p={w:p.w,h:p.h,cell:p.cell,dx:p.x-m[4],dy:p.y-m[5],n:send(p.px,p.w,large(
p.cell),!1)},turnedOnes.set(k,p)}l.push(["p",e.n,p.n.id,half(m[4]+p.dx),half(m[5]+p.dy),half(p.w*p.cell),half(p.h*p.cell),o])}}else if(q.kind==="box"){let{m,w,h,color}=q;if(straight(
m))l.push(["b",half(m[4]+Math.min(0,m[0]*w)),half(m[5]+Math.min(0,m[3]*h)),half(Math.abs(m[0]*w)),half(Math.abs(m[3]*h)),color,o]);else{let thick=Math.max(1,h*Math.hypot(m[2],m[3])),
n=Math.min(120,Math.ceil(w*Math.hypot(m[0],m[1])/thick));for(let i=0;i<n;i++){let p=(i+.5)/n*w;l.push(["b",half(m[4]+m[0]*p+m[2]*h/2-thick/2),half(m[5]+m[1]*p+m[3]*h/2-thick/2),thick,
thick,color,o])}}}else q.kind==="say"?l.push(["s",half(q.x),half(q.y),q.w,q.h,q.lines,q.press?1:0,o]):q.kind==="word"?l.push(["w",half(q.x),half(q.y),q.text,q.color,o]):q.kind==="d\
ots"&&l.push(["d",half(q.x),half(q.y),q.size])}return l},actor=createActor(packs2,()=>still);return{stage:stage2,beat(x){out={},x.forget&&(forget(),out.fresh=!0),dpr=x.dpr>0?Math.max(
1,Math.round(x.dpr)):dpr,still=!!x.still;for(let e of x.events||[])stage2.point(...e);land=x.land||{box:[0,x.w,x.h]},x.awake&&stage2.wake(),x.state&&stage2.state(x.state);for(let m of x.
moments||[])stage2.moment(m);x.news&&(news=x.news);let list3=stage2.beat({width:x.w,height:x.h,focused:x.focused!==!1}),s=stage2.store,t=performance.now();if(news&&s?.world&&(ask(s,
"news",news),news=null),s?.world)for(let[what2,...rest]of x.asks||[])try{what2==="tap"?actor.tap():ask(s,what2,...rest),menuAt=0}catch(e){out.error=String(e?.stack||e)}let root=s?.
world?.pets.find(p=>p.held)?.root,from=root?list3.findIndex(q=>q.root===root):-1,to=list3.findLastIndex(q=>q.root===root)+1,parts3=from<0?[things(list3)]:[[0,from],[from,to],[to]].
map(q=>things(list3.slice(...q))),l=parts3.flat(),looks=JSON.stringify(l);from>=0&&(out.carry=[parts3[0].length,parts3[0].length+parts3[1].length]),looks!==lastThings&&(lastThings=
looks,out.things=l),thin();let h=hits().map(q=>[q.n,half(q.x),half(q.y),Math.ceil(q.w),Math.ceil(q.h)]),holds2=JSON.stringify(h);if(holds2!==lastHits&&(lastHits=holds2,out.hits=h),
x.panel&&s?.world){if(t-menuAt>400){menuAt=t;let menu=menuOf(s,x.panel.pet),is=JSON.stringify(menu);is!==lastMenu&&(lastMenu=is,out.menu=menu)}if(x.panel.pet&&!x.panel.quick){actor.
set(x.panel);let a=actor.step(t);if(a){let n=numberOf({px:a.px,whole:a.px,width:a.pack.W},large(3),!1);out.actor=[n,a.pack.W,a.pack.H,a.pack.feet.x,a.pack.feet.y]}}let t0=performance.
now();for(let name2 of x.wants||[]){if(named2.has(name2))continue;named2.add(name2);let[,k,what2]=name2.match(/^(?:(\d+):)?(.*)$/),p=picture5(packs2,what2);if((out.named||={})[name2]=
p&&(k?file2(p.px,p.w,Math.min(8,+k),!1):[p.w,p.h]),performance.now()-t0>12)break}}if(sounds.length){let last=sounds[sounds.length-1];out.sound=last?{...last,...voices.has(last.k)?{}:
{wav:wav(lengths.get(last.k)).toString("base64")}}:{stop:!0},last&&voices.add(last.k),sounds=[]}return saved&&t-keptAt>1e3&&(out.kept=saved,saved=null,keptAt=t),asked&&(out.open=asked),
asked=null,out},stop:()=>stage2.stop()}}
