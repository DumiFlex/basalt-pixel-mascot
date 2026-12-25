/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
import{BoxRenderable as BoxRenderable4}from "@opentui/core";import{Plugin}from "@opencode/plugin/tui";var QUARTERS=" ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█",OCTANTS=(()=>{let old={1:118440,2:118443,3:129922,20:130022,40:130023,63:129925,64:118435,128:118432,192:9602};old[252]=
9606,[...QUARTERS].forEach((c,q)=>{let bits=0;for(let i=0;i<8;i++)q&1<<(i>>2)*2+(i&1)&&(bits|=1<<i);old[bits]=c.codePointAt(0)});let next=118016;return Array.from({length:256},(_,i)=>String.
fromCodePoint(old[i]||next++))})(),far=(a,b)=>((a&255)-(b&255))**2+((a>>>8&255)-(b>>>8&255))**2+((a>>>16&255)-(b>>>16&255))**2;function quarters(l,behind,fine){let all=[...new Set(
l)];if(all.length===1)return l[0]?["█",l[0],0]:null;let parts=fine?l.map((_,i)=>[i]):[0,1,4,5].map(i=>[i,i+2]),best=null;for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
let off=0,bits=0,[a,b]=all[i]?[all[i],all[j]]:[all[j],all[i]];parts.forEach((part,q)=>{let x=0,y=0;for(let p of part)x+=far(l[p]||behind,a),y+=far(l[p]||behind,b||behind);(x<y||x===
y&&l[part[0]]===a)&&(bits|=1<<q),off+=Math.min(x,y)}),(!best||off<best.off)&&(best={off,bits,a,b})}return best.bits||best.b?[(fine?OCTANTS:QUARTERS)[best.bits],best.a,best.b]:null}
function createSheet({straight,turned,ink}){let W=0,H=0,CW=1,CH=2,K=1,[top,low]=[0,0],px=new Uint32Array(0),words=[],dot=(x,y,v,o=1)=>{if((v>>>24)*o<128)return;let[x0,x1]=[Math.max(
0,Math.round(x*K)),Math.min(W,Math.round((x+1)*K))],[y0,y1]=[Math.max(0,Math.round(y*K)),Math.min(H,Math.round((y+1)*K))];if(!(x0>=x1||y0>=y1))if([top,low]=[Math.min(top,y0),Math.max(
low,y1)],v=(v|4278190080)>>>0,x1-x0===1)for(let j=y0;j<y1;j++)px[j*W+x0]=v;else for(let j=y0;j<y1;j++)px.fill(v,j*W+x0,j*W+x1)},at=v=>Math.round(v*K)/K,picture=({m,e,w,h,cut,o})=>{
if(!straight(m)){let p=turned(e,m);p?.px.forEach((v,i)=>v&&dot(at(p.x)+Math.round(i%p.w*p.cell),at(p.y)+Math.round((i/p.w|0)*p.cell),v,o));return}let c=cut?.map((v,i)=>v/(i%2?h/e.height:
w/e.width)),wide=Math.round(Math.abs(m[0])*e.width),tall=Math.round(Math.abs(m[3])*e.height),[x0,y0]=[at(m[4]),at(m[5])];for(let y=0;y<tall;y++)for(let x=0;x<wide;x++){let a=Math.floor(
(x+.5)*e.width/wide),b=Math.floor((y+.5)*e.height/tall),v=e.px[b*e.width+a];v&&(!c||a>=c[0]&&b>=c[1]&&a<c[2]&&b<c[3])&&dot(m[0]<0?x0-x-1:x0+x,m[3]<0?y0-y-1:y0+y,v,o)}},button=({x,y,
size})=>{let n=Math.max(9,Math.round((size-1)/2)*2+1),c=(n-1)/2,[x0,y0]=[Math.round(x+(size-n)/2),Math.round(y+(size-n)/2)],[wide,away]=n<17?[0,2]:[1,4],dotted=(i,j)=>Math.abs(j-c)<=
wide&&[-away,0,away].some(m=>Math.abs(i-c-m)<=wide);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let far2=Math.hypot(i-c,j-c);far2<n/2+.2&&dot(x0+i,y0+j,far2>n/2-.9||dotted(i,j)?INK2:PAPER)}},
sheet={clear(w,h,size,k=1){[CW,CH]=size,K=k;let[a,b]=[Math.floor(w*CW*K),Math.floor(h*CH*K)];a!==W||b!==H?px=new Uint32Array((W=a)*(H=b)):px.fill(0,top*W,low*W),[top,low]=[H,0],words=
[]},stamp({w,px:l},x0,y0){l.forEach((v,i)=>v&&dot(x0+i%w,y0+(i/w|0),typeof v=="number"?v:ink(v)))},scene(list,round){for(let q of list)if(q.kind==="picture")picture(q);else if(q.kind===
"box"){let v=ink(q.color),n=Math.max(1,Math.ceil(q.w)),k=Math.max(1,Math.round(q.h));for(let i=0;i<n;i++)for(let j=0;j<k;j++)dot(at(q.m[4])+Math.round(q.m[0]*i+q.m[2]*j),at(q.m[5])+
Math.round(q.m[1]*i+q.m[3]*j),v,q.o)}else q.kind==="dots"&&round?button(q):q.kind!=="shade"&&words.push(q)},show(cell,text,behind,fine){if(CW>1)for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=
2){let l=[];for(let i=0;i<8;i++)l.push(px[(y+(i>>1))*W+x+(i&1)]);let c=quarters(l,behind,fine);c&&cell(x>>1,y>>2,...c)}else for(let y=0;y<H;y+=2)for(let x=0;x<W;x++){let a=px[y*W+x],
b=px[(y+1)*W+x];a?cell(x,y>>1,"▀",a,b):b&&cell(x,y>>1,"▄",b,0)}sheet.words(text)},words(text){for(let q of words){let y=Math.round(q.y/CH),x=Math.round(q.x/CW);if(q.kind==="say"){
let wide=Math.max(...q.lines.map(l=>l.length));x=Math.max(0,Math.min(W/CW-wide-2,x)),q.lines.forEach((l,i)=>text(x,y+i,` ${l.padEnd(wide)} `,INK2,PAPER,!!q.press))}else q.kind==="w\
ord"?text(x,y,q.text,ink(q.color),0,!0):text(...sheet.dots(q)," ··· ",INK2,PAPER,!0)}},dots:({x,y,size})=>[Math.round((x+size/2)/CW-2.5),Math.floor((y+size-1)/CH)],get painted(){
return{w:W,h:H,px,rows:[Math.min(top,low),low]}},sum(){let a=2166136261;for(let i=top*W;i<low*W;i++)px[i]&&(a=Math.imul(a^px[i]^Math.imul(i,2654435761),16777619));return`${a} ${words.
map(q=>[Math.round(q.x/CW),Math.round(q.y/CH),q.lines||q.text||""])}`}},INK2=ink("#2a2145"),PAPER=ink("#fffaf0");return sheet}var solid=b=>{let c=b.backgroundColor?.toInts?.();return!!c&&c[3]>250},card=(b,deep=3)=>{if(b.visible===!1)return null;if(solid(b))return b;if(deep)for(let c of b.getChildren?.()||
[])return card(c,deep-1);return null};function pageOf(host,w,h){for(let b=host.parent;b;b=b.parent)if(b.x===0&&b.width===w&&b.height>=h-3)return{x:0,y:Math.max(0,b.y),w,h:Math.min(
b.height,h-b.y)};return{x:0,y:0,w,h}}function messagesOf(host){let find=(b,deep)=>{if(b===host||b.visible===!1)return null;let l=b.getChildren?.()||[];if(l.some(c=>/^msg_/.test(c.id)))
return b;for(let c of deep?l:[]){let it=find(c,deep-1);if(it)return it}return null};for(let b=host.parent,n=0;b&&n<8;b=b.parent,n++){let inner=find(b,4);if(!inner)continue;let list=inner;
for(;list.parent&&list.parent!==b&&list.parent.height!==list.height&&list.overflow!=="hidden";)list=list.parent;return{list,cards:inner.getChildren().map(c=>/^msg_/.test(c.id)&&card(
c)).filter(Boolean)}}return{list:null,cards:[]}}function sidebarOf(host){for(let b=host.parent,n=0;b&&n<8;b=b.parent,n++)if(solid(b)&&b.height>8)return b;return null}function under(host){
let own=host;for(;own.parent&&own.parent.height===0;)own=own.parent;let l=own.parent?.getChildren?.()||[],next=l.slice(l.indexOf(own)+1).find(b=>b.visible!==!1&&b.height>0);return next?
next.y:host.y}function createGround({size,page,edge=0}){let kept=new WeakMap,element=rect=>({get pad(){let r=rect(),p=page();return r&&[r.x-p.x,p.x+p.w-r.x-r.w].map(free=>Math.max(
0,edge-free)*size()[0])},get isConnected(){return!!rect()},contains:()=>!1,getBoundingClientRect(){let[cw,ch]=size(),r=rect(),p=page(),[left,top]=[(r.x-p.x)*cw,(r.y-p.y)*ch];return{
left,top,right:left+r.w*cw,bottom:top+r.h*ch,width:r.w*cw,height:r.h*ch}}});return{element,of(b){return kept.has(b)||kept.set(b,element(()=>b.isDestroyed?null:{x:b.x,y:b.y,w:b.width,
h:b.height})),kept.get(b)}}}function depths(page,box,foot,least){let end=foot?foot.x:page.x+page.w,low=page.y+page.h,[a,b]=[box.x-page.x<least?page.x:box.x,end-box.x-box.w<least?end:
box.x+box.w];return[{x:page.x,y:low,w:a-page.x},{x:a,y:box.y,w:b-a},{x:b,y:low,w:end-b},...foot?[{x:end,y:foot.y,w:page.x+page.w-end}]:[]].filter(q=>q.w>0)}import{readFileSync}from"node:fs";import{createRequire}from"node:module";import{fileURLToPath}from"node:url";import{compileFunction}from"node:vm";var need=createRequire(import.meta.
url),load=name=>{let filename=fileURLToPath(new URL(`./packs/${name}`,import.meta.url)),module={exports:{}};return compileFunction(readFileSync(filename,"utf8"),["module","exports",
"require"],{filename})(module,module.exports,x=>x.startsWith("./")?load(x.slice(2)):need(x)),module.exports},player=()=>load("stage.cjs");function createSignals({current,parentOf=()=>null,waiting=()=>[],onMoment=()=>{}}){let busy=new Map,packing=new Set,topOf=id=>{for(let n=0,up;n<8&&(up=parentOf(id));n++)id=up;return id},
mine=id=>!current()||topOf(id)===topOf(current()),over=(id,how)=>{busy.delete(id),packing.delete(id),mine(id)&&!parentOf(id)&&onMoment(how)},HEARS={"execution.started":id=>busy.set(
id,"thinking"),"step.started":id=>busy.set(id,"thinking"),"reasoning.started":id=>busy.set(id,"thinking"),"text.started":id=>busy.set(id,"writing"),"tool.input.started":id=>busy.set(
id,"tool"),"tool.called":id=>busy.set(id,"tool"),"tool.success":id=>{mine(id)&&onMoment("tool")},"tool.failed":id=>{mine(id)&&onMoment("slip")},"compaction.started":id=>packing.add(
id),"compaction.ended":id=>packing.delete(id),"compaction.failed":id=>packing.delete(id),"execution.succeeded":id=>over(id,"done"),"execution.failed":id=>over(id,"failed"),"executi\
on.interrupted":id=>over(id,"stopped"),deleted:id=>{busy.delete(id),packing.delete(id)}};return{hear(type,data){let id=data?.sessionID;id&&type.startsWith("session.")&&HEARS[type.slice(
8)]?.(id)},read(){let here=current(),waits=waiting().filter(mine),ids=[...busy.keys()].filter(mine),helpers=ids.filter(id=>parentOf(id)),top=ids.filter(id=>!parentOf(id));return{state:waits.
length?"waiting":[...packing].some(mine)?"compacting":helpers.length?"subagents":top.length?here?busy.get(top[0]):"writing":"idle",helpers,waiting:waits[0]||null,here:!!waits.length&&
waits[0]===here}}}}import{RGBA}from "@opentui/core";var colours=new Map,rgba=v=>(colours.has(v)||colours.set(v,RGBA.fromInts(v&255,v>>>8&255,v>>>16&255,v>>>24)),colours.get(v)),painter=(buf,x0,y0,from=0)=>[
(x,y,char,over,under2)=>x0+x>=from&&y0+y>=0&&buf.setCellWithAlphaBlending(x0+x,y0+y,char,rgba(over),rgba(under2)),(x,y,text,over,under2,bold)=>{let off=Math.max(0,from-x0-x);y0+y>=
0&&off<text.length&&buf.drawText(text.slice(off),x0+x+off,y0+y,rgba(over),under2?rgba(under2):void 0,bold?1:0)}];import*as core from "@opentui/core";function held({w,h,px,rows:[from,to]=[0,h]},k,[cw,ch],top=0,wall=0){let cols=Math.ceil(w*k/cw),rows=Math.ceil((h*k+top)/ch),used=new Uint8Array(cols*rows),out=[],across=Array.from(
{length:w},(_,x)=>[Math.floor(x*k/cw),Math.min(cols-1,Math.ceil((x+1)*k/cw)-1)]);for(let y=from;y<to;y++){let y0=Math.max(0,Math.floor((y*k+top)/ch)),y1=Math.min(rows-1,Math.ceil(((y+
1)*k+top)/ch)-1);for(let x=0;x<w;x++){if(!px[y*w+x])continue;let[x0,x1]=across[x];for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)used[j*cols+i]=1}}let open=[];for(let y=0;y<rows;y++){
let row=[];for(let x=0;x<cols;x++){if(!used[y*cols+x])continue;let e=x;for(;e<cols&&(e!==wall||e===x)&&(used[y*cols+e]||e+1<cols&&used[y*cols+e+1]);)e++;let above=open.find(q2=>q2[0]===
x&&q2[2]===e-x);above&&above[3]++;let q=above||[x,y,e-x,1];above||out.push(q),row.push(q),x=e===wall?e-1:e}open=row}return out}function filled(code,x,y){return code===9600?y<.5:code>=
9601&&code<=9608?y>=1-(code-9600)/8:code>=9609&&code<=9615?x<(9616-code)/8:code===9616?x>=.5:code<9622||code>9631?null:!!([4,8,1,13,9,7,11,2,6,14][code-9622]&(x<.5?1:2)<<(y<.5?0:2))}
function stamp(on,{w,h,px},x0,y0,k,ink=v=>v){[x0,y0]=[Math.round(x0),Math.round(y0)];let wide=Math.round(w*k),high=Math.round(h*k),even=Number.isInteger(k),at=(x,y)=>{let v=px[Math.
min(h-1,Math.floor(y/k))*w+Math.min(w-1,Math.floor(x/k))];return v?typeof v=="number"?v:ink(v):0};for(let y=Math.max(0,-y0);y<high&&y+y0<on.h;y++)for(let x=Math.max(0,-x0);x<wide&&
x+x0<on.w;x++){let i=(y+y0)*on.w+x+x0;if(even){let v=at(x,y);v>>>24>=128&&(on.px[i]=(v|4278190080)>>>0);continue}let under2=on.px[i],sum=[0,0,0],seen=0;for(let[a,b]of[[.25,.25],[.75,
.25],[.25,.75],[.75,.75]]){let v=at(x+a,y+b),full=v>>>24>=128,c=full?v:under2;full&&seen++;for(let j=0;j<3;j++)sum[j]+=c>>>8*j&255}seen&&(on.px[i]=(255<<24|sum[2]>>2<<16|sum[1]>>2<<
8|sum[0]>>2)>>>0)}}var KEPT=400,PICTURE=1073741824,step=(sum,v)=>Math.imul(sum^v,16777619);function createPixels(ctx){let{renderer}=ctx,images=new Map,letters={key:"",at:new Map},cell=()=>{let r=renderer.
resolution;return r&&r.width>0&&r.height>0?[r.width/renderer.terminalWidth,r.height/renderer.terminalHeight]:null},piece=(x,y,w,h,px,wide,high)=>{let sum=step(step(2166136261,wide),
high),more=5381;for(let i=0;i<px.length;i++)sum=step(sum,px[i]),more=Math.imul(more,33)+px[i]|0;return{x,y,w,h,px,wide,high,key:`${wide} ${high} ${sum} ${more}`}},image=({key,px,wide,
high})=>{let it=images.get(key)||core.NativeImage.fromRgba(new Uint8Array(px.buffer,px.byteOffset,px.byteLength),wide,high);if(images.delete(key),images.set(key,it),images.size>KEPT){
let[old,was]=images.entries().next().value;images.delete(old),was.dispose()}return it};return{cell,get ready(){return!!cell()&&["kitty","sixel"].includes(core.resolveImageRenderProtocol?.(
"auto",renderer.capabilities,!0))},under(x0,y0,w,h,base,key){letters.key!==key&&(letters={key,at:new Map});let{at:known}=letters,seen=new Map,bg=null,wide=0,colour=(from,n)=>{let[r,
g,b,a]=core.RGBA.fromArray(from.subarray(n*4,n*4+4)).toInts();return a>250?(255<<24|b<<16|g<<8|r)>>>0:0};try{renderer.currentRenderBuffer.withBuffers(b=>{wide=b.width;let[from,to]=[
Math.max(0,y0)*wide,Math.min(b.char.length,Math.max(0,y0+h)*wide)];bg=b.bg.slice(from*4,to*4);for(let i=from;i<to;i++){let c=b.char[i];c>=PICTURE||(filled(c,0,0)===null?known.delete(
i-from):known.set(i-from,[c,colour(b.fg,i)]))}})}catch{}return(x,y,i=0,j=0)=>{let n=(y0<0?y+y0:y)*wide+x+x0;if(!bg||n<0||n*4>=bg.length||x+x0<0||x+x0>=wide)return base;let block=known.
get(n);return block?.[1]&&filled(block[0],i,j)?block[1]:(seen.has(n)||seen.set(n,colour(bg,n)||base),seen.get(n))}},cut(sheet,k,top,under2,wall){let[cw,ch]=cell();return held(sheet,
k,[cw,ch],top,wall).map(([x,y,w,h])=>{let[x0,y0]=[Math.round(x*cw),Math.round(y*ch)],[wide,high]=[Math.round((x+w)*cw)-x0,Math.round((y+h)*ch)-y0],px=new Uint32Array(wide*high),behind=(i,j)=>{
let[a,b]=[Math.min(x+w-1,Math.floor(i/cw)),Math.min(y+h-1,Math.floor(j/ch))];return under2(a,b,(i+.5)/cw-a,(j+.5)/ch-b)};for(let j=0;j<high;j++)for(let i=0;i<wide;i++){let a=Math.floor(
(x0+i)/k),b=Math.floor((y0+j-top)/k);px[j*wide+i]=a<sheet.w&&b>=0&&b<sheet.h&&sheet.px[b*sheet.w+a]||behind(x0+i,y0+j)}return piece(x,y,w,h,px,wide,high)})},tiles(px,w,h,tile=w){let[
cw,ch]=cell(),full=Math.round(w*cw),high=Math.round(h*ch),out=[];for(let x=0;x<w;x+=tile){let x0=Math.round(x*cw),wide=Math.round(Math.min(w,x+tile)*cw)-x0,part=px;if(tile<w){part=
new Uint32Array(wide*high);for(let y=0;y<high;y++)part.set(px.subarray(y*full+x0,y*full+x0+wide),y*wide)}out.push(piece(x,0,Math.min(tile,w-x),h,part,wide,high))}return out},show(buf,pieces,x,y){
for(let q of pieces)y+q.y<0||buf.drawImage(image(q),x+q.x,y+q.y,q.w,q.h,q.wide,q.high)},stop(){for(let x of images.values())x.dispose();images.clear()}}}import{BoxRenderable as BoxRenderable2,TextRenderable as TextRenderable2}from "@opentui/core";import{BoxRenderable,RGBA as RGBA3,TextRenderable}from "@opentui/core";var mix=(a,b,part)=>{let[x,y]=[a.toInts(),b.toInts()];return RGBA3.fromInts(...[0,1,2].map(i=>Math.round(x[i]+
(y[i]-x[i])*part)),255)};function createButtons({renderer},theme){let over="",pressed="",since=0,buttons={at:"",get down(){return since},forget(){over=pressed="",since=0},press(key,label,run,{
on,dim,plain,main,children,w,h=1}={}){let{text,background}=theme(),ground=main?background.action.primary.focused:on?background.raised.max:background.raised.high,base=plain?void 0:ground,
light=part=>mix(ground,main?text.action.primary.focused:text.base,part),colour=()=>over!==key&&buttons.at!==key?base:light(pressed===key?.28:.14),word=new TextRenderable(renderer,{
content:label,fg:main?text.action.primary.focused:on?text.action.primary.selected:dim?text.muted:text.base,attributes:on||main?1:0,wrapMode:children?"word":"none",flexShrink:0}),b=new BoxRenderable(
renderer,{flexShrink:0,flexDirection:"row",columnGap:1,paddingLeft:children?0:1,paddingRight:children?0:1,height:h,...w?{width:w}:{},...w&&!children?{alignItems:"center",justifyContent:"\
center"}:{},backgroundColor:colour(),onMouseOver(){over=key,b.backgroundColor=colour()},onMouseOut(){over===key&&(over=""),pressed===key&&(pressed=""),b.backgroundColor=colour()},onMouseDown(e){
e.button||(pressed=key,since=performance.now(),b.backgroundColor=colour())},onMouseUp(e){e.stopPropagation(),since=0,pressed===key&&(pressed="",b.backgroundColor=colour(),buttons.at=
"",run())}});for(let c of children?children(word):[word])c&&b.add(c);let plainly=x=>{x.selectable=!1,x.getChildren().forEach(plainly)};return plainly(b),b}};return buttons}var LOOK=500;function createCare({ctx,player:player2,stage,shown,hide,open}){let{renderer}=ctx,theme=()=>ctx.theme,buttons=createButtons(ctx,theme),root=null,pet="",at=0,drawn="",ask=(...a)=>{
player2.ask(stage.store,...a),at=0},row=children=>{let b=new BoxRenderable2(renderer,{flexDirection:"row",flexWrap:"no-wrap",columnGap:1,flexShrink:0});for(let c of children)c&&b.add(
c);return b},build=menu=>{let p=menu.pets.find(x=>x.foods),{press}=buttons,[snack]=p.foods.filter(f=>!f.price&&f.left).sort((a,b)=>b.left-a.left),next=menu.pets[(menu.pets.indexOf(
p)+1)%menu.pets.length],say2=(content,fg)=>new TextRenderable2(renderer,{content,fg,wrapMode:"none",flexShrink:1});for(let c of root.getChildren())c.destroyRecursively();root.add(menu.
pets.length>1?press("next",p.name,()=>(pet=next.id,at=0)):say2(p.name,theme().text.base)),root.add(row([snack?press("feed",`Feed ×${snack.left}`,()=>ask("feed",p.id,snack.id)):say2(
"No snacks",theme().text.muted),press("open","Open",()=>open(p.id)),press("hide","×",()=>(hide(),at=0))]))};return{render(){return drawn="",root=new BoxRenderable2(renderer,{id:"p\
ixel-mascots-care",flexDirection:"row",justifyContent:"space-between",height:1,flexShrink:0,visible:!1})},beat(){let t=performance.now(),{store}=stage;if(!root||root.isDestroyed||!store?.
world||t-at<LOOK||buttons.down&&t-buttons.down<600)return;at=t;let here=shown()&&store.settings.on&&store.settings.pets.length>0;if(root.visible!==here&&(root.visible=here),!here)return;
let menu=player2.menuOf(store,pet),{name,foods}=menu.pets.find(x=>x.foods),looks=JSON.stringify([menu.pets.map(x=>x.id),name,foods,ctx.themeMode]);looks!==drawn&&(drawn=looks,build(
menu))},feed(){let{store}=stage;return at=0,store?.world?player2.ask(store,"feedAll"):0}}}import{BoxRenderable as BoxRenderable3,ScrollBoxRenderable,TextRenderable as TextRenderable3}from "@opentui/core";var WORDS={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A co\
in",coinTip:"Click to pick it up",coinToday:"Your coin for today",coinFound:"Look what I found!",seasonNew:"New for the season: {what}",rewardNew:"A present for you: {what}",coins:"\
Coins: {n}",coinsHelp:"Every new level brings a coin, and so does every day you see them. Now and then one of them finds one. The rarer something is, the more it costs. Season clot\
hes are free once their season is here.",buyFor:"Buy {name} for {n}",buy:"Buy",short:"{n} coins short",free_newyear:"Free at New Year",free_valentine:"Free on Valentine's",free_spring:"\
Free in spring",free_easter:"Free at Easter",free_summer:"Free in summer",free_autumn:"Free in autumn",free_halloween:"Free at Halloween",free_christmas:"Free at Christmas",free_winter:"\
Free in winter",needsYou:"A chat needs you",needsYouIn:"“{name}” needs you",doneIn:"“{name}” is done",failedIn:"“{name}” ran into a problem",open:"Open {name}'s panel",
ball:"Ball",ballTip:"Drag it to throw it",thingTip:`Brought by {name}
Click to use, right-click to remove`,care:"Care",finds:"Finds",looks:"Outfits",settings:"Settings",close:"Close",name:"Name",rename:"Click to give it another name",levelLine:"Level\
 {n}, {pct}% to the next",topLevel:"Level {n}, as high as it goes",snacks:"Snacks",snacksHelp:"Finished answers earn more",snackNew:"Answers will earn these too",left:"{n} left",atLevel:"\
Level {n}",fromLevel:"Not found yet, from level {n}",notYet:"Not found yet",with:"With {name}",poke:"Tickle {name}",playBall:"Play ball",ballAway:"Put the ball away",bring:"Bring m\
e something",trick:"Show a trick",room:"There is room for one more!",first:"Who moves in first?",firstHelp:"The others follow later, once you know each other better.",more:"Somebod\
y new can move in",moreHelp:"There is room for one more. Pick who comes next.",moreDo:"Choose",sooner:"Somebody new",soonerHelp:"Somebody new moves in for free when your mascots ha\
ve {of} levels together. Now: {n}. Or right away, for coins.",on:"Show mascots",onHelp:"All of them at once. Levels and finds stay",away:"Nobody is out, and nothing runs. This swit\
ch is also on the Plugins page, under Pixel mascots.",whoHelp:"Click one to let it in or send it out for a while.",free:"Free",take:"Take {name}",later:"Later",rival:"Claude Style'\
s own mascot",rivalHelp:"The little one the Claude Style plugin puts on the message box.",rivalAsk:"One mascot too many?",rivalWhy:"Claude Style also puts a mascot on the message b\
ox, right where yours like to be. You can change this later in our settings.",rivalOff:"Turn off Claude Style's",rivalKeep:"Keep both",everybody:"All together",surprise:"Surprise m\
e",kind_games:"Games",kind_cosy:"Cosy",kind_pranks:"Pranks",kind_yours:"Your own",all_party:"Have a party",all_heroes:"Heroes, assemble",all_race:"Run a race",all_snow:"Snowball fi\
ght",all_chase:"Chase somebody",all_wake:"Wake a sleeper",all_fish:"Steal a fish",all_ice:"Slide on the ice",all_lullaby:"Sing a lullaby",all_tower:"Build a tower",all_campfire:"Li\
ght a campfire",all_fountain:"Ride the fountain",all_bath:"Share a hot bath",all_ride:"Give a ride",all_hat:"Swap a hat",all_tongue:"Snatch a snack",all_revenge:"Get even",all_peck:"\
Set the bird on somebody",all_nest:"Move into a hat",all_spell:"Enchant a snack",all_setfree:"Let the fish go",all_morning:"Say good morning",all_hatjet:"Juggle a hat",all_hide:"Hi\
de and seek",all_goal:"Play football",all_copy:"Copycat",all_band:"Start a band",all_carol:"Sing a carol",all_story:"Tell a scary story",all_photo:"Take a group photo",all_yawn:"Pa\
ss on a yawn",all_share:"Share something",all_sit:"Sit together",all_huff:"Have a sulk",all_block:"Stand in the way",all_unplug:"Pull the plug",all_soak:"Rain on somebody",all_shock:"\
Give a small shock",all_behind:"Tap and hide",all_shove:"Shove somebody along",all_steal:"Steal the show",friendsWith:"Friends with {names}.",rivalsWith:"Not on speaking terms with\
 {names}.",noTies:"Nobody is a friend or a rival yet. That comes with what they do together.",hush:"Quiet for now, they only peek over the edge",unhush:"End quiet",stats:"Fed {fed}\
 times, played {played} times, days in a row: {days}.",peckish:"Could eat something.",content:"Well fed.",secrets:"Secrets",secretsHelp:"They happen by themselves, or when you do s\
omething clever. The switch says whether one may play by itself.",secretsNone:"They happen by themselves, or when you do something clever. Here is a hint for each.",toGo:"{n} to go",
allFound:"All found",play:"Play",byItself:"By itself",byItselfOf:"{name} plays by itself",replay:"Show {name} again",achievements:"Achievements",achievementsHelp:"Each one gives a \
little experience.",reached:"Reached",progressOf:"{n} of {all}",wardrobe:"Outfits",tryOn:"Try on {name}",tryStop:"Take off",wearsNow:"Wears: {what}",tryHelp:"Click something to try\
 it on. You pay only to keep it.",pickHelp:"A hat, a scarf and more can go together.",rarity_common:"Common",rarity_uncommon:"Uncommon",rarity_rare:"Rare",rarity_epic:"Epic",rarity_legendary:"\
Legendary",wear_head:"Head",wear_neck:"Neck",wear_hand:"Hand",wear_full:"Costumes",colours:"Colours",hiddenNow:"Quiet mode is hiding them right now.",group_who:"Mascots",group_where:"\
<<<<<<< HEAD
Places",group_does:"Behaviour",group_sound:"Sound",group_progress:"Progress",group_app:"App",sWho:"Who is here",sCredits:"Credits",sOwn:"Your own mascots",ownHelp:"Add one that som\
ebody made, or make one yourself: a picture with a few animations and a list of what it can do. No programming.",ownAdd:"Add a mascot",ownDrop:"or drop its file here: a .mascot, a \
Codex pet, or a sheet from Aseprite with its JSON",ownGuide:"How to make one",ownLooking:"Looking at it...",ownBy:"by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"Fro\
m Aseprite",ownHas:"Drawn: {n} animations. The rest is played with those.",ownHasOne:"Drawn: 1 animation. The rest is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",
ownN_things:"things",ownN_foods:"snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"\
Walking",ownShow_writing:"Working",ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {nam\
e} move in",ownInstead:"Replace {name}",ownInsteadHelp:"{name} is here already. The new one keeps its level, snacks and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",
ownBadHelp:"Fix this in the file, then drop it here again:",ownTips:"It works. Something could be better:",ownMore:"And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"K\
ept in this browser only. Save it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name} as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Re\
move {name}? Its level and secrets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"Keep it",ownBroken:"{file} is kept, but can’t be used:",sSound:"\
Sound",soundOn:"Turn sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"How loud all of them are. All the way down is off, and they make no sound while you type or in qu\
iet mode.",ears:"Stereo or single",earsHelp:"Stereo comes from the side they are on. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"Volume",
size:"Size",size_small:"Tiny",size_compact:"Small",size_medium:"Medium",size_large:"Large",size_huge:"Huge",places:"Where they may go",place_box:"Message box",place_floor:"Bottom o\
f the window",place_sidebar:"Sidebar",place_chat:"Your messages in the chat",place_cards:"Cards on the start page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"\
Under the title bar and the cards beside the chat (only those who can hang)",placesHelp:"Click where they may go. Messages and the start page are for those who fly, but you can put\
 anybody there.",lastPlace:"They need at least one place",map_box:"Message box",map_floor:"Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"\
Beside the chat",map_ceiling:"Title bar",wander:"How much they wander",wander_none:"Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",
side_auto:"Automatic",side_left:"Left",side_middle:"Middle",side_right:"Right",sideHelp:"Drag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascot\
s together.",shake:"Shake the window too when something heavy lands",shakeHelp:"The mascots are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"\
A small window",panelHelp:"Without an open chat there is no sidebar, so it opens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up\
 after",helpers:"Helpers for subagents",min:"{n} min",never:"Never",surprisesOften:"Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",
surprises_often:"Often",quiet:"Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet\
 hours",quietHoursHelp:"They peek over the edge between these times.",from:"From",to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",through:"Clicks go through them",throughHelp:"\
You can still open this from Plugins.",season:"Dress for the season",unlocked:"Open everything now",unlockedHelp:"Every mascot, outfit, colour and snack",hunger:"Get peckish now an\
d then",earn:"Earn snacks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"Back to how they came. Mascots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"\
Wipes level, snacks, outfits, secrets and achievements. Names and settings stay. Starting over with all of them also empties the purse and lets you choose your first one again.",againAll:"\
All of them",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"Start over with every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep\
 everything",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with {owner}.",inspiredBy:"Some of {name}'s tricks are inspired by {what}. Not affiliated with the\
m.",credits:"Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"All credits",fromPlugin:"From the plugin {name}",addons:"From other plugins",addonsHelp:"\
Switch one off and nothing of it is here. What you bought is kept.",addonTells:"Tells them what is going on.",brings_places:"places",brings_outfits:"outfits",brings_colours:"colour\
s",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var AWAY="Nobody is out, and nothing runs. /mascots brings you back here.",PAGES=[["care","Care"],["looks","Outfits"],["finds","Finds"],["settings","Settings"]],RACKS=["head","neck",
"hand","full","colours"],KINDS=[["games","Games"],["cosy","Cosy"],["pranks","Pranks"],["yours","Your own"]],GROUPS=["who","where","does","sound","progress","app"],PLACES=[["box","M\
essage box"],["sidebar","Sidebar"],["chat","Your messages"],["ceiling","Under the tabs"]],BLOCKS=[["auto","Automatic"],["fine","Fine blocks"],["plain","Plain blocks"]],WHAT={pictures:"\
real pictures",fine:"fine blocks",plain:"plain blocks"},STAGE=40,LOW=9,WHITE=4294967295,INK=4281013015,GOLD=4283285759;function createPanel({ctx,player:player2,stage,pixels,look:drawnAs,
own,setOwn}){let{renderer}=ctx,sheet=createSheet(player2),actor=player2.createActor(player2.packs.map(player2.reuse)),see={tab:"care",pet:"",rack:"head",kind:"",finds:"secrets",group:"\
who",trying:null,cue:null,sure:""},open=!1,root=null,crowd=null,top=null,body=null,foot=null,frame="",canvas=null,menu=null,menuAt=0,drawn="",shown=null,items=[],land=null,p=null,rich=!1,
made=new Map,ask=(...a)=>{player2.ask(stage.store,...a),menuAt=0},look=change=>Object.assign(see,change),act=(what,opts)=>look({cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),theme=()=>ctx.
theme.surface?.("dialog")||ctx.theme,buttons=createButtons(ctx,theme),box=(children,more)=>{let b=new BoxRenderable3(renderer,{flexShrink:0,...more});for(let c of children)c&&b.add(
c);return b},col=(children,more)=>box(children,{flexDirection:"column",...more}),row=(children,more)=>box(children,{flexDirection:"row",flexWrap:"wrap",columnGap:1,rowGap:1,...more}),
say2=(content,{bold,dim,fg,...more}={})=>new TextRenderable3(renderer,{content:String(content),fg:fg||(dim?theme().text.muted:theme().text.base),attributes:bold?1:0,wrapMode:"word",
flexShrink:0,...more}),head=text=>rich?pixelWords(text):say2(text,{bold:!0}),section=(...children)=>col(children,{marginBottom:1}),note=text=>say2(text,{dim:!0,marginTop:1}),dark=()=>ctx.
themeMode!=="light",int=c=>{let[r,g,b]=c.toInts();return(255<<24|b<<16|g<<8|r)>>>0},unit=()=>pixels.cell()[1]/20,half=n=>Math.max(1,Math.round(n*2)/2),ground=b=>{for(let up=b.parent;up;up=
up.parent)if(up.backgroundColor?.toInts?.()[3]>250)return int(up.backgroundColor);return int(theme().background.base)},sheetOf=(w,h,colour)=>{let[cw,ch]=pixels.cell(),on={w:Math.round(
w*cw),h:Math.round(h*ch)};return on.px=new Uint32Array(on.w*on.h).fill(colour),on},fill=(on,colour,x,y,w,h)=>{[x,y,w,h]=[x,y,w,h].map(Math.round);for(let j=Math.max(0,y);j<Math.min(
on.h,y+h);j++)on.px.fill(colour,j*on.w+x,j*on.w+Math.min(on.w,x+w))},shows=(key,w,h,paint2,more)=>{let b=new BoxRenderable3(renderer,{width:w,height:h,flexShrink:0,renderAfter(buf){
let under2=ground(b),id=`${key} ${w} ${h} ${under2} ${pixels.cell()}`;if(!made.has(id)){made.size>300&&made.clear();let on=sheetOf(w,h,under2);paint2(on),made.set(id,pixels.tiles(on.
px,w,h))}pixels.show(buf,made.get(id),b.x,b.y)},...more});return b},pic=(name,w,h,feet=!0)=>shows(name,w,h,on=>{let q=player2.picture(player2.packs,name);if(!q)return;let fit=Math.
min(on.w/q.w,on.h/q.h,3*unit()),k=fit<1?fit:Math.floor(fit*2)/2;stamp(on,q,(on.w-q.w*k)/2,(on.h-q.h*k)/(feet?1:2),k,player2.ink)}),pixelWords=(text,colour=dark()?"#f2f2f2":"#1c1c1c",line2=0)=>{
let q=player2.picture(player2.packs,`text ${colour} - ${text}`),k=half(2*unit());return shows(`words ${text} ${colour} ${line2}`,Math.ceil(q.w*k/pixels.cell()[0]),2,on=>{stamp(on,q,
0,0,k,player2.ink),line2&&fill(on,line2,0,on.h-4*unit(),q.w*k,3*unit())})},looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,across=least=>{let room=Math.min(88,renderer.width-
2)-4-(beside()?left()+2:0);return Math.floor(room/Math.max(1,Math.floor(room/(least+1))))-1},card2=(key,name,run,{image,w=across(19),h=4,wide:wide2=9,feet,note:note2,...more})=>press(
key,name,run,{...more,w,h,children:word=>[pic(image,wide2,h,feet),col([word,note2&&say2(note2,{dim:!0})],{flexGrow:1,flexShrink:1,flexBasis:0,justifyContent:"center"})]}),press=(key,label,run,more)=>{
let b=buttons.press(key,label,run,more);return items.push({key,run,b}),b},close=()=>ctx.ui.dialog.clear(),show=(...a)=>{ask(...a),close()},kinds=(id,list,now,pick,more)=>row(list.map(
([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===now,dim:k!==now,plain:!0,h:2,children:word=>[col([word,say2((k===now?"━":" ").repeat(name.length),{fg:theme().text.action.
primary.selected})])]})),{columnGap:2,rowGap:0,...more}),answers=(id,list,now,pick)=>row(list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===now})),{columnGap:0,rowGap:0}),
bar=(part,wide2)=>{let n=Math.round(Math.min(1,part)*wide2);return row([say2("━".repeat(n),{fg:theme().text.action.secondary.base}),say2("━".repeat(wide2-n),{fg:theme().text.faint})],
{columnGap:0,flexWrap:"no-wrap"})},coins=n=>`${n} ${n===1?"coin":"coins"}`,trying=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&x.price):null,
tryOn=(type,x)=>look({trying:see.trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),withPic=(image,...lines)=>rich?row([pic(image,7,3,!1),col(lines,{flexGrow:1,flexShrink:1,flexBasis:0,
justifyContent:"center"})],{flexWrap:"no-wrap",columnGap:2,marginBottom:1}):section(...lines),line=(name,...more)=>row([say2(name,{width:beside()?14:22}),col(more,{flexGrow:1,flexShrink:1,
flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}),pages={care(){let list=KINDS.filter(([k])=>menu.scenes.some(s=>s[2]===k)),kind=list.some(([k])=>k===see.kind)?see.kind:list[0]?.[0];
return[section(head("Snacks"),row(p.foods.map(f=>{let run=()=>{if(f.price)return tryOn("foods",f);f.left&&show("feed",p.id,f.id)},more={dim:f.price||!f.left,on:see.trying?.id===f.id},
note2=f.price?coins(f.price):`×${f.left}`;return rich?card2(`food-${f.id}`,f.name,run,{...more,image:`thing ${p.id} ${f.id}`,wide:5,feet:!1,note:note2}):press(`food-${f.id}`,f.price?
`${f.name}, ${note2}`:`${f.name} ${note2}`,run,more)})),note("Finished answers earn more.")),section(head(`With ${p.name}`),row([press("fetch","Bring me something",()=>show("fetch",
p.id)),press("trick","Show a trick",()=>show("trick",p.id)),...p.acts.map(([id,name])=>press(`act-${id}`,name,()=>show("act",p.id,id))),press("ball",say(menu.ball?"ballAway":"playB\
all"),()=>show("ball",p.id))]),note(p.mood)),list.length>0&&section(head("All together"),kinds("kind",list,kind,k=>look({kind:k})),row([],{height:1}),row(menu.scenes.filter(s=>s[2]===
kind).map(([id,name])=>press(`scene-${id}`,name,()=>show("scene",id,p.id)))))]},looks(){let racks=RACKS.filter(k=>k==="colours"?p.colours.length:p.wear.some(x=>x.rack===k)),rack=racks.
includes(see.rack)?see.rack:racks[0],type=rack==="colours"?"colours":"wear",list=type==="colours"?p.colours:p.wear.filter(x=>x.rack===rack);return[section(kinds("rack",racks.map(k=>[
k,k==="colours"?"Colours":p.racks[k]]),rack,k=>look({rack:k,trying:null}))),section(row(list.map(x=>{let run=()=>{if(x.price)return tryOn(type,x);ask(type==="wear"?"put":"colour",p.
id,x.id),look({trying:null})},more={dim:x.price,on:see.trying?see.trying.id===x.id:x.on};return rich?card2(`${type}-${x.id}`,x.name,run,{...more,image:type==="wear"?`wear ${p.id} ${x.
alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,w:across(22),note:x.price?coins(x.price):x.on?"Wears it":"Yours"}):press(`${type}-${x.id}`,x.price?`${x.name}, ${coins(x.price)}`:
x.name,run,more)}))),say2("Pick something to try it on. You pay only to keep it.",{dim:!0})]},finds(){let found=p.secrets.filter(x=>x.found).length,got=p.badges.filter(x=>x.got).length,
kind=see.finds;return[section(kinds("finds",[["secrets",`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.badges.length}`]],kind,k=>look({finds:k}))),...kind===
"secrets"?[...p.secrets].sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)).map(x=>x.found?withPic(x.drawn?`play ${p.id} ${x.id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,
row([say2(x.name,{bold:!0}),!x.always&&press(`secret-${x.id}`,"Play",()=>show("secret",p.id,x.id)),press(`mute-${x.id}`,x.off?"By itself: off":"By itself: on ",()=>ask("mute",p.id,
x.id,!x.off),{dim:!0,plain:!0})]),say2(x.hint,{dim:!0})):say2(`?  ${x.hint}${x.level?`, from level ${x.level}`:""}`,{dim:!0})):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/b.of-a.
n/a.of).map(a=>{let far2=a.got||a.of<2?"":` (${a.n} of ${a.of})`;return rich?withPic(`badge ${p.id} ${a.id} ${a.got?"got":"not"}`,say2(a.name,{bold:a.got}),say2(a.how+far2,{dim:!0})):
say2(`${a.got?"✓":"·"}  ${a.name}: ${a.how}${far2}`,{dim:!a.got})})]},settings(){let v=menu.settings,set=(k,x)=>ask("set",{[k]:x}),pick=(k,name,wordOf=x=>say(`${k}_${x}`),help)=>line(
name,answers(k,menu.choices[k].map(x=>[x,wordOf(x)]),v[k],x=>set(k,x)),help&&say2(help,{dim:!0})),minutes=x=>x?say("min",{n:x}):say("never"),many=(k,name,help)=>line(name,answers(k,
Array.from({length:menu.most[k]+1},(_,i)=>[i,String(i)]),v[k],x=>set(k,x)),help&&say2(help,{dim:!0})),box2=(key,on,name,run,more)=>press(key,`${on?"[x]":"[ ]"} ${name}`,run,{plain:!0,
...more}),first2={children:word=>[word]},tick=(k,name)=>box2(k,v[k],name,()=>set(k,!v[k]),first2),met=menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.others.find(x=>x.id===id&&
x.met)).filter(Boolean),sure=met.find(x=>x.id===see.sure);return v.on?{who:()=>[section(tick("on",say("on")),say2(say("onHelp"),{dim:!0})),section(head(say("sWho")),say2(say("whoHe\
lp"),{dim:!0,marginBottom:1}),row([...menu.all.map(id=>{let here=menu.pets.find(x2=>x2.id===id),x=here||menu.others.find(q=>q.id===id),free=here||x.met||v.unlocked,cost=menu.roomPrice?
coins(menu.roomPrice):"can move in",run=()=>{free?here?menu.pets.length<2?set("on",!1):set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.pets,id]):ask("choose",id)},more=here?{
on:!0}:{dim:!0};return rich?card2(`who-${id}`,x.name,run,{...more,image:looksOf(x),note:here?"Here":free?"Out":cost}):press(`who-${id}`,free?x.name:`${x.name}, ${cost}`,run,more)})])),
line(say("size"),answers("size",[drawnAs()==="pictures"&&["tiny","Tiny"],["small","Small"],["large","Large"]].filter(Boolean),own().size,k=>setOwn({size:k,large:k==="large"}))),section(
tick("season",say("season")))],where:()=>[line(say("places"),col(PLACES.map(([id,name])=>box2(`at-${id}`,v.places.includes(id),name,()=>{let l=v.places.includes(id)?v.places.filter(
x=>x!==id):[...v.places,id];l.length&&set("places",l)}))),note("Those who fly go to your messages, and those who can hang go under the tabs. The others stay where you put them.")),
pick("wander",say("wander")),pick("side",say("side"),void 0,say("sideHelp")),line(say("forget"),row([press("home",say("forgetDo"),()=>ask("home"))]),say2(say("forgetHelp"),{dim:!0}))],
does:()=>[pick("surprises",say("surprisesOften")),many("things",say("things"),say("thingsHelp")),pick("tidy",say("tidy"),minutes),pick("sleep",say("sleep"),minutes),section(tick("h\
unger",say("hunger")),tick("bubbles",say("bubbles")),tick("eyes",say("eyes"))),many("helpers",say("helpers"))],sound:()=>[pick("quiet",say("quiet")),say2("There is no sound in the \
terminal.",{dim:!0})],progress:()=>[section(tick("unlocked",say("unlocked")),tick("snacks",say("earn"))),line(say("sAgain"),...see.sure?[say2(sure?say("againSure",{name:sure.name}):
say("againSureAll"),{marginBottom:1}),row([press("no",say("againNo"),()=>look({sure:""})),press("yes",say("againYes"),()=>(ask("restart",sure?sure.id:void 0),look({sure:"",tab:"car\
e"})),{main:!0})])]:[row([...met.map(x=>press(`over-${x.id}`,x.name,()=>look({sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))]),note(say("againHelp"))])],app:()=>[
line("Drawn as",answers("blocks",BLOCKS,own().blocks,k=>setOwn({blocks:k})),say2(own().blocks==="auto"?`In this terminal that is ${WHAT[drawnAs()]}.`:own().blocks==="fine"?"Do you \
see empty boxes instead of a mascot? Then the font has no fine blocks yet.":"They look the same in every font.",{dim:!0})),section(box2("quick",own().quick,"Snacks in the sidebar",
()=>setOwn({quick:!own().quick}),first2)),line(say("reset"),row([press("reset",say("resetDo"),()=>ask("reset"))]),say2(say("resetHelp"),{dim:!0})),line(say("sCredits"),say2("Cobble\
 is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them.",{dim:!0}))]}[see.group]():[section(tick("on",say("on")),say2(AWAY,{dim:!0}))]}},
first=()=>[section(!rich&&head("Who moves in first?"),say2("The others follow later, once you know each other better.",{dim:!0,marginTop:rich?1:0})),rich&&row(menu.others.map(x=>card2(
`in-${x.id}`,x.name,()=>ask("choose",x.id),{image:looksOf(x),w:across(38),h:4,note:x.about}))),...(rich?[]:menu.others).map(x=>row([press(`in-${x.id}`,x.name.padEnd(7),()=>ask("cho\
ose",x.id),{on:see.pet===x.id}),say2(x.about,{dim:!0,flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}))],offer=x=>row([say2(`${x.name}. ${x.about}`,{bold:!0,
flexShrink:1}),press("not-now",see.trying.type==="foods"?"Not now":"Take off",()=>look({trying:null})),x.price>menu.coins?say2(`${coins(x.price-menu.coins)} short`,{dim:!0}):press(
"buy",`Buy for ${coins(x.price)}`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(type==="wear"?"put":"colour",p.id,x.id),look({trying:null}),type!=="foods"&&
act("party")},{main:!0})],{marginTop:1}),beside=()=>rich&&renderer.width>=76&&renderer.height<40,left=()=>renderer.width<90?26:28,face=()=>Math.floor(left()/4),faces=()=>Math.ceil(
((menu?.pets.length||0)+(menu?.others.length&&p?1:0))/4),high=()=>Math.max(12,Math.min(rich?38:26,renderer.height-6)),tall=()=>high()>24?10:7,wide=()=>renderer.width>=84,empty=b=>{
=======
Places",group_does:"Behaviour",group_sound:"Sound",group_snacks:"Snacks",group_app:"App",sWho:"Who is here",sCredits:"Credits",sOwn:"Your own mascots",ownHelp:"Add one that somebod\
y made, or make one yourself: a picture with a few animations and a list of what it can do. No programming.",ownAdd:"Add a mascot",ownDrop:"or drop its file here: a .mascot, a Code\
x pet, or a sheet from Aseprite with its JSON",ownGuide:"How to make one",ownLooking:"Looking at it...",ownBy:"by {name}",ownFrom_codex:"From a Codex pet",ownFrom_aseprite:"From As\
eprite",ownHas:"Drawn: {n} animations. The rest is played with those.",ownHasOne:"Drawn: 1 animation. The rest is played with it.",ownExtras:"Brings {list}.",ownN_wear:"outfits",ownN_things:"\
things",ownN_foods:"snacks",ownN_secrets:"secrets",ownN_scenes:"scenes with the others",ownN_acts:"special moves",ownShow:"Show",ownShow_idle:"Standing",ownShow_walk:"Walking",ownShow_writing:"\
Working",ownShow_waiting:"Needs you",ownShow_done:"Finished",ownShow_failed:"Went wrong",ownShow_asleep:"Sleeping",ownShow_party:"Dancing",ownIn:"Let {name} move in",ownInstead:"Re\
place {name}",ownInsteadHelp:"{name} is here already. The new one keeps its level, snacks and secrets.",ownNo:"Not now",ownBad:"This one can’t move in yet",ownBadHelp:"Fix this i\
n the file, then drop it here again:",ownTips:"It works. Something could be better:",ownMore:"And {n} more.",ownFull:"It couldn’t be kept: {why}",ownHere:"Kept in this browser on\
ly. Save it as a file to use it somewhere else.",ownSave:"Save as file",ownSaveOf:"Save {name} as a file",ownOut:"Remove",ownOutOf:"Remove {name}",ownSure:"Remove {name}? Its level\
 and secrets are kept in case it comes back, the file is not.",ownYes:"Yes, remove",ownKeep:"Keep it",ownBroken:"{file} is kept, but can’t be used:",sSound:"Sound",soundOn:"Turn \
sound on",soundOff:"Turn sound off",sound:"Volume",soundHelp:"How loud all of them are. All the way down is off, and they make no sound while you type or in quiet mode.",ears:"Ster\
eo or single",earsHelp:"Stereo comes from the side they are on. Single sounds the same in both ears.",ears_stereo:"Stereo",ears_single:"Single",volume:"Volume",size:"Size",size_small:"\
Tiny",size_compact:"Small",size_medium:"Medium",size_large:"Large",size_huge:"Huge",places:"Where they may go",place_box:"Message box",place_floor:"Bottom of the window",place_sidebar:"\
Sidebar",place_chat:"Your messages in the chat",place_cards:"Cards on the start page and in the sidebar",place_panel:"Cards beside the chat",place_ceiling:"Under the title bar and \
the cards beside the chat (only those who can hang)",placesHelp:"Click where they may go. Messages and the start page are for those who fly, but you can put anybody there.",lastPlace:"\
They need at least one place",map_box:"Message box",map_floor:"Bottom of the window",map_sidebar:"Sidebar",map_chat:"Messages",map_cards:"Start page",map_panel:"Beside the chat",map_ceiling:"\
Title bar",wander:"How much they wander",wander_none:"Stay put",wander_little:"A little",wander_some:"Some",wander_lots:"Everywhere",side:"Home side",side_auto:"Automatic",side_left:"\
Left",side_middle:"Middle",side_right:"Right",sideHelp:"Drag a mascot to give it its own spot.",things:"Things lying around",thingsHelp:"All mascots together.",shake:"Shake the win\
dow too when something heavy lands",shakeHelp:"The mascots are thrown in the air either way.",panel:"Open this panel in",panel_side:"The sidebar",panel_window:"A small window",panelHelp:"\
Without an open chat there is no sidebar, so it opens as a window.",tabTitle:"Mascots",tabHelp:"Feed them, dress them, see their secrets",tidy:"Tidied up after",helpers:"Helpers fo\
r subagents",min:"{n} min",never:"Never",surprisesOften:"Secrets happen",surprises_never:"Never",surprises_rarely:"Rarely",surprises_sometimes:"Sometimes",surprises_often:"Often",quiet:"\
Quiet mode",quiet_off:"Off",quiet_calm:"Sit still",quiet_peek:"Only peek",quiet_hidden:"Hide",quietTyping:"Hold still while I type",quietHours:"Quiet hours",quietHoursHelp:"They pe\
ek over the edge between these times.",from:"From",to:"To",bubbles:"Speech bubbles",eyes:"Look at the pointer",through:"Clicks go through them",throughHelp:"You can still open this\
 from Plugins.",season:"Dress for the season",unlocked:"Open everything now",unlockedHelp:"Every mascot, outfit, colour and snack",hunger:"Get peckish now and then",earn:"Earn snac\
ks",sleep:"Fall asleep after",reset:"Reset settings",resetHelp:"Back to how they came. Mascots and progress stay.",resetDo:"Reset",sAgain:"Start over",againHelp:"Wipes level, snack\
s, outfits, secrets and achievements. Names and settings stay. Starting over with all of them also empties the purse and lets you choose your first one again.",againAll:"All of the\
m",againSure:"Start over with {name}? This cannot be undone.",againSureAll:"Start over with every mascot? This cannot be undone.",againYes:"Yes, start over",againNo:"Keep everythin\
g",basedOn:"{name} is a fan-made mascot based on {what}. Not affiliated with {owner}.",inspiredBy:"Some of {name}'s tricks are inspired by {what}. Not affiliated with them.",credits:"\
Many easter eggs and costumes are a nod to films, games and memes.",creditsAll:"All credits",fromPlugin:"From the plugin {name}",addons:"From other plugins",addonsHelp:"Switch one \
off and nothing of it is here. What you bought is kept.",addonTells:"Tells them what is going on.",brings_places:"places",brings_outfits:"outfits",brings_colours:"colours",brings_snacks:"\
snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var PAGES=[["care","Care"],["looks","Outfits"],["finds","Finds"],["settings","Settings"]],RACKS=["head","neck","hand","full","colours"],KINDS=[["games","Games"],["cosy","Cosy"],["p\
ranks","Pranks"],["yours","Your own"]],GROUPS=["who","where","does","sound","snacks","app"],PLACES=[["box","Message box"],["sidebar","Sidebar"],["chat","Your messages"],["ceiling",
"Under the tabs"]],BLOCKS=[["auto","Automatic"],["fine","Fine blocks"],["plain","Plain blocks"]],WHAT={pictures:"real pictures",fine:"fine blocks",plain:"plain blocks"},STAGE=40,LOW=9,
WHITE=4294967295,INK=4281013015,GOLD=4283285759;function createPanel({ctx,player:player2,stage,pixels,look:drawnAs,own,setOwn}){let{renderer}=ctx,sheet=createSheet(player2),actor=player2.
createActor(player2.packs.map(player2.reuse)),see={tab:"care",pet:"",rack:"head",kind:"",finds:"secrets",group:"who",trying:null,cue:null,sure:""},open=!1,root=null,crowd=null,top=null,
body=null,foot=null,frame="",canvas=null,menu=null,menuAt=0,drawn="",shown=null,items=[],land=null,p=null,rich=!1,made=new Map,ask=(...a)=>{player2.ask(stage.store,...a),menuAt=0},
look=change=>Object.assign(see,change),act=(what,opts)=>look({cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),theme=()=>ctx.theme.surface?.("dialog")||ctx.theme,buttons=createButtons(ctx,
theme),box=(children,more)=>{let b=new BoxRenderable3(renderer,{flexShrink:0,...more});for(let c of children)c&&b.add(c);return b},col=(children,more)=>box(children,{flexDirection:"\
column",...more}),row=(children,more)=>box(children,{flexDirection:"row",flexWrap:"wrap",columnGap:1,rowGap:1,...more}),say2=(content,{bold,dim,fg,...more}={})=>new TextRenderable3(
renderer,{content:String(content),fg:fg||(dim?theme().text.muted:theme().text.base),attributes:bold?1:0,wrapMode:"word",flexShrink:0,...more}),head=text=>rich?pixelWords(text):say2(
text,{bold:!0}),section=(...children)=>col(children,{marginBottom:1}),note=text=>say2(text,{dim:!0,marginTop:1}),dark=()=>ctx.themeMode!=="light",int=c=>{let[r,g,b]=c.toInts();return(255<<
24|b<<16|g<<8|r)>>>0},unit=()=>pixels.cell()[1]/20,half=n=>Math.max(1,Math.round(n*2)/2),ground=b=>{for(let up=b.parent;up;up=up.parent)if(up.backgroundColor?.toInts?.()[3]>250)return int(
up.backgroundColor);return int(theme().background.base)},sheetOf=(w,h,colour)=>{let[cw,ch]=pixels.cell(),on={w:Math.round(w*cw),h:Math.round(h*ch)};return on.px=new Uint32Array(on.
w*on.h).fill(colour),on},fill=(on,colour,x,y,w,h)=>{[x,y,w,h]=[x,y,w,h].map(Math.round);for(let j=Math.max(0,y);j<Math.min(on.h,y+h);j++)on.px.fill(colour,j*on.w+x,j*on.w+Math.min(
on.w,x+w))},shows=(key,w,h,paint2,more)=>{let b=new BoxRenderable3(renderer,{width:w,height:h,flexShrink:0,renderAfter(buf){let under2=ground(b),id=`${key} ${w} ${h} ${under2} ${pixels.
cell()}`;if(!made.has(id)){made.size>300&&made.clear();let on=sheetOf(w,h,under2);paint2(on),made.set(id,pixels.tiles(on.px,w,h))}pixels.show(buf,made.get(id),b.x,b.y)},...more});return b},
pic=(name,w,h,feet=!0)=>shows(name,w,h,on=>{let q=player2.picture(player2.packs,name);if(!q)return;let fit=Math.min(on.w/q.w,on.h/q.h,3*unit()),k=fit<1?fit:Math.floor(fit*2)/2;stamp(
on,q,(on.w-q.w*k)/2,(on.h-q.h*k)/(feet?1:2),k,player2.ink)}),pixelWords=(text,colour=dark()?"#f2f2f2":"#1c1c1c",line2=0)=>{let q=player2.picture(player2.packs,`text ${colour} - ${text}`),
k=half(2*unit());return shows(`words ${text} ${colour} ${line2}`,Math.ceil(q.w*k/pixels.cell()[0]),2,on=>{stamp(on,q,0,0,k,player2.ink),line2&&fill(on,line2,0,on.h-4*unit(),q.w*k,3*
unit())})},looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,across=least=>{let room=Math.min(88,renderer.width-2)-4-(beside()?left()+2:0);return Math.floor(room/Math.max(1,Math.
floor(room/(least+1))))-1},card2=(key,name,run,{image,w=across(19),h=4,wide:wide2=9,feet,note:note2,...more})=>press(key,name,run,{...more,w,h,children:word=>[pic(image,wide2,h,feet),
col([word,note2&&say2(note2,{dim:!0})],{flexGrow:1,flexShrink:1,flexBasis:0,justifyContent:"center"})]}),press=(key,label,run,more)=>{let b=buttons.press(key,label,run,more);return items.
push({key,run,b}),b},close=()=>ctx.ui.dialog.clear(),show=(...a)=>{ask(...a),close()},kinds=(id,list,now,pick,more)=>row(list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===
now,dim:k!==now,plain:!0,h:2,children:word=>[col([word,say2((k===now?"━":" ").repeat(name.length),{fg:theme().text.action.primary.selected})])]})),{columnGap:2,rowGap:0,...more}),
answers=(id,list,now,pick)=>row(list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{on:k===now})),{columnGap:0,rowGap:0}),bar=(part,wide2)=>{let n=Math.round(Math.min(1,part)*
wide2);return row([say2("━".repeat(n),{fg:theme().text.action.secondary.base}),say2("━".repeat(wide2-n),{fg:theme().text.faint})],{columnGap:0,flexWrap:"no-wrap"})},coins=n=>`${n}\
 ${n===1?"coin":"coins"}`,trying=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&x.price):null,tryOn=(type,x)=>look({trying:see.trying?.id===x.
id?null:{pet:p.id,type,id:x.id}}),withPic=(image,...lines)=>rich?row([pic(image,7,3,!1),col(lines,{flexGrow:1,flexShrink:1,flexBasis:0,justifyContent:"center"})],{flexWrap:"no-wrap",
columnGap:2,marginBottom:1}):section(...lines),line=(name,...more)=>row([say2(name,{width:beside()?14:22}),col(more,{flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}),
pages={care(){let list=KINDS.filter(([k])=>menu.scenes.some(s=>s[2]===k)),kind=list.some(([k])=>k===see.kind)?see.kind:list[0]?.[0];return[section(head("Snacks"),row(p.foods.map(f=>{
let run=()=>{if(f.price)return tryOn("foods",f);f.left&&show("feed",p.id,f.id)},more={dim:f.price||!f.left,on:see.trying?.id===f.id},note2=f.price?coins(f.price):`×${f.left}`;return rich?
card2(`food-${f.id}`,f.name,run,{...more,image:`thing ${p.id} ${f.id}`,wide:5,feet:!1,note:note2}):press(`food-${f.id}`,f.price?`${f.name}, ${note2}`:`${f.name} ${note2}`,run,more)})),
note("Finished answers earn more.")),section(head(`With ${p.name}`),row([press("fetch","Bring me something",()=>show("fetch",p.id)),press("trick","Show a trick",()=>show("trick",p.
id)),...p.acts.map(([id,name])=>press(`act-${id}`,name,()=>show("act",p.id,id))),press("ball",say(menu.ball?"ballAway":"playBall"),()=>show("ball",p.id))]),note(p.mood)),list.length>
0&&section(head("All together"),kinds("kind",list,kind,k=>look({kind:k})),row([],{height:1}),row(menu.scenes.filter(s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show(
"scene",id,p.id)))))]},looks(){let racks=RACKS.filter(k=>k==="colours"?p.colours.length:p.wear.some(x=>x.rack===k)),rack=racks.includes(see.rack)?see.rack:racks[0],type=rack==="col\
ours"?"colours":"wear",list=type==="colours"?p.colours:p.wear.filter(x=>x.rack===rack);return[section(kinds("rack",racks.map(k=>[k,k==="colours"?"Colours":p.racks[k]]),rack,k=>look(
{rack:k,trying:null}))),section(row(list.map(x=>{let run=()=>{if(x.price)return tryOn(type,x);ask(type==="wear"?"put":"colour",p.id,x.id),look({trying:null})},more={dim:x.price,on:see.
trying?see.trying.id===x.id:x.on};return rich?card2(`${type}-${x.id}`,x.name,run,{...more,image:type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,
w:across(22),note:x.price?coins(x.price):x.on?"Wears it":"Yours"}):press(`${type}-${x.id}`,x.price?`${x.name}, ${coins(x.price)}`:x.name,run,more)}))),say2("Pick something to try i\
t on. You pay only to keep it.",{dim:!0})]},finds(){let found=p.secrets.filter(x=>x.found).length,got=p.badges.filter(x=>x.got).length,kind=see.finds;return[section(kinds("finds",[
["secrets",`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.badges.length}`]],kind,k=>look({finds:k}))),...kind==="secrets"?[...p.secrets].sort((a,b)=>!!b.
found-!!a.found||(a.level||0)-(b.level||0)).map(x=>x.found?withPic(x.drawn?`play ${p.id} ${x.id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,row([say2(x.name,{bold:!0}),!x.always&&
press(`secret-${x.id}`,"Play",()=>show("secret",p.id,x.id)),press(`mute-${x.id}`,x.off?"By itself: off":"By itself: on ",()=>ask("mute",p.id,x.id,!x.off),{dim:!0,plain:!0})]),say2(
x.hint,{dim:!0})):say2(`?  ${x.hint}${x.level?`, from level ${x.level}`:""}`,{dim:!0})):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/b.of-a.n/a.of).map(a=>{let far2=a.got||a.of<2?
"":` (${a.n} of ${a.of})`;return rich?withPic(`badge ${p.id} ${a.id} ${a.got?"got":"not"}`,say2(a.name,{bold:a.got}),say2(a.how+far2,{dim:!0})):say2(`${a.got?"✓":"·"}  ${a.name}\
: ${a.how}${far2}`,{dim:!a.got})})]},settings(){let v=menu.settings,set=(k,x)=>ask("set",{[k]:x}),pick=(k,name,wordOf=x=>say(`${k}_${x}`),help)=>line(name,answers(k,menu.choices[k].
map(x=>[x,wordOf(x)]),v[k],x=>set(k,x)),help&&say2(help,{dim:!0})),minutes=x=>x?say("min",{n:x}):say("never"),many=(k,name,help)=>line(name,answers(k,Array.from({length:menu.most[k]+
1},(_,i)=>[i,String(i)]),v[k],x=>set(k,x)),help&&say2(help,{dim:!0})),box2=(key,on,name,run,more)=>press(key,`${on?"[x]":"[ ]"} ${name}`,run,{plain:!0,...more}),first2={children:word=>[
word]},tick=(k,name)=>box2(k,v[k],name,()=>set(k,!v[k]),first2),met=menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.others.find(x=>x.id===id&&x.met)).filter(Boolean),sure=met.find(
x=>x.id===see.sure);return{who:()=>[section(head(say("sWho")),say2(say("whoHelp"),{dim:!0,marginBottom:1}),row([...menu.all.map(id=>{let here=menu.pets.find(x2=>x2.id===id),x=here||
menu.others.find(q=>q.id===id),free=here||x.met||v.unlocked,cost=menu.roomPrice?coins(menu.roomPrice):"can move in",run=()=>{free?here?menu.pets.length>1&&set("pets",v.pets.filter(
y=>y!==id)):set("pets",[...v.pets,id]):ask("choose",id)},more=here?{on:!0}:{dim:!0};return rich?card2(`who-${id}`,x.name,run,{...more,image:looksOf(x),note:here?"Here":free?"Out":cost}):
press(`who-${id}`,free?x.name:`${x.name}, ${cost}`,run,more)})])),line(say("size"),answers("size",[drawnAs()==="pictures"&&["tiny","Tiny"],["small","Small"],["large","Large"]].filter(
Boolean),own().size,k=>setOwn({size:k,large:k==="large"})))],where:()=>[line(say("places"),col(PLACES.map(([id,name])=>box2(`at-${id}`,v.places.includes(id),name,()=>{let l=v.places.
includes(id)?v.places.filter(x=>x!==id):[...v.places,id];l.length&&set("places",l)}))),note("Those who fly go to your messages, and those who can hang go under the tabs. The others\
 stay where you put them.")),pick("wander",say("wander")),pick("side",say("side"),void 0,say("sideHelp")),line(say("forget"),row([press("home",say("forgetDo"),()=>ask("home"))]),say2(
say("forgetHelp"),{dim:!0}))],does:()=>[pick("surprises",say("surprisesOften")),many("things",say("things"),say("thingsHelp")),pick("tidy",say("tidy"),minutes),pick("sleep",say("sl\
eep"),minutes),section(tick("bubbles",say("bubbles")),tick("eyes",say("eyes"))),many("helpers",say("helpers"))],sound:()=>[pick("quiet",say("quiet")),say2("There is no sound in the\
 terminal.",{dim:!0})],snacks:()=>[section(tick("season",say("season")),tick("snacks",say("earn")),tick("hunger",say("hunger")),tick("unlocked",say("unlocked")))],app:()=>[line("Dr\
awn as",answers("blocks",BLOCKS,own().blocks,k=>setOwn({blocks:k})),say2(own().blocks==="auto"?`In this terminal that is ${WHAT[drawnAs()]}.`:own().blocks==="fine"?"Do you see empt\
y boxes instead of a mascot? Then the font has no fine blocks yet.":"They look the same in every font.",{dim:!0})),section(box2("quick",own().quick,"Snacks in the sidebar",()=>setOwn(
{quick:!own().quick}),first2)),line(say("reset"),row([press("reset",say("resetDo"),()=>ask("reset"))]),say2(say("resetHelp"),{dim:!0})),line(say("sAgain"),...see.sure?[say2(sure?say(
"againSure",{name:sure.name}):say("againSureAll"),{marginBottom:1}),row([press("no",say("againNo"),()=>look({sure:""})),press("yes",say("againYes"),()=>(ask("restart",sure?sure.id:
void 0),look({sure:"",tab:"care"})),{main:!0})])]:[row([...met.map(x=>press(`over-${x.id}`,x.name,()=>look({sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))]),
note(say("againHelp"))]),line(say("sCredits"),say2("Cobble is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them.",{dim:!0}))]}[see.
group]()}},first=()=>[section(!rich&&head("Who moves in first?"),say2("The others follow later, once you know each other better.",{dim:!0,marginTop:rich?1:0})),rich&&row(menu.others.
map(x=>card2(`in-${x.id}`,x.name,()=>ask("choose",x.id),{image:looksOf(x),w:across(38),h:4,note:x.about}))),...(rich?[]:menu.others).map(x=>row([press(`in-${x.id}`,x.name.padEnd(7),
()=>ask("choose",x.id),{on:see.pet===x.id}),say2(x.about,{dim:!0,flexGrow:1,flexShrink:1,flexBasis:0})],{flexWrap:"no-wrap",marginBottom:1}))],offer=x=>row([say2(`${x.name}. ${x.about}`,
{bold:!0,flexShrink:1}),press("not-now",see.trying.type==="foods"?"Not now":"Take off",()=>look({trying:null})),x.price>menu.coins?say2(`${coins(x.price-menu.coins)} short`,{dim:!0}):
press("buy",`Buy for ${coins(x.price)}`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(type==="wear"?"put":"colour",p.id,x.id),look({trying:null}),type!=="\
foods"&&act("party")},{main:!0})],{marginTop:1}),beside=()=>rich&&renderer.width>=76&&renderer.height<40,left=()=>renderer.width<90?26:28,face=()=>Math.floor(left()/4),faces=()=>Math.
ceil(((menu?.pets.length||0)+(menu?.others.length&&p?1:0))/4),high=()=>Math.max(12,Math.min(rich?38:26,renderer.height-6)),tall=()=>high()>24?10:7,wide=()=>renderer.width>=84,empty=b=>{
>>>>>>> origin/dev
for(let c of b.getChildren())c.destroyRecursively()},build=()=>{let now=`${rich} ${wide()} ${high()} ${renderer.width} ${beside()&&faces()}`,page=`${see.tab} ${see.tab==="settings"&&
see.group} ${see.pet}`;now!==frame?(frame=now,empty(root),setUp()):[crowd,top,body.content,foot].forEach(b=>b&&empty(b)),see.page!==page&&(body.scrollTop=0),see.page=page,items=[];
let x=trying(),room=Math.min(10,Math.floor((Math.min(88,renderer.width-2)-8)/(menu?.pets.length||1))-1),portraits=w=>[...menu.pets.map(q=>press(`pet-${q.id}`,q.name,()=>look({pet:q.
id,trying:null}),{on:q.id===p.id,plain:q.id!==p.id,w,h:3,children:()=>[pic(looksOf(q),w,3)]})),menu.others.length>0&&menu.settings.on&&press("more","+",()=>look({tab:"settings",group:"\
who",trying:null}),{plain:!0,w,h:3})];if(crowd&&p)for(let c of portraits(face()))c&&crowd.add(c);let pagesBar=p&&[rich&&!crowd&&row([...portraits(room),col([],{flexGrow:1}),press("\
close","Close",close)],{alignItems:"center"}),!rich&&menu.pets.length>1&&answers("pet",menu.pets.map(q=>[q.id,q.name]),p.id,id=>look({pet:id,trying:null})),row((menu.settings.on?PAGES:
[]).map(([id,name],i)=>{let on=see.tab===id,colour=on?dark()?"#ffffff":"#111111":dark()?"#a0a0a0":"#6a6a6a";return press(`tab-${id}`,`${i+1} ${name}`,()=>look({tab:id,trying:null,sure:""}),
{on,plain:!0,...rich?{h:2,children:()=>[pixelWords(name,colour,on&&int(theme().text.action.primary.selected))]}:{}})}).concat(crowd&&renderer.width>=90?[col([],{flexGrow:1}),press(
"close","×",close)]:[]),rich?{marginBottom:1,columnGap:crowd?1:2,marginTop:crowd?0:1,flexWrap:"no-wrap"}:{marginTop:1,marginBottom:1}),p.foods&&menu.settings.on&&see.tab==="settin\
gs"&&kinds("group",GROUPS.map(k=>[k,say(`group_${k}`)]),see.group,k=>look({group:k,sure:""}),{marginBottom:1})];for(let c of menu?p?p.foods?pages[menu.settings.on?see.tab:"settings"]():
[]:first():[say2("One moment")])c&&body.add(c);for(let c of[!canvas&&p&&say2(`${p.name}, level ${p.level||1}, ${coins(menu.coins)}`,{bold:!0}),...pagesBar||[]])c&&top.add(c);x&&foot.
add(offer(x))},setUp=()=>{let by=beside();canvas=rich||wide()?new BoxRenderable3(renderer,{width:by?left():rich?"100%":STAGE,height:by?high()-3*faces():rich?tall():high(),flexShrink:0,
renderAfter:buf=>rich?paintWide(buf):paint(buf),onMouseUp(e){e.stopPropagation(),p&&(actor.tap(),ask("hello",p.id))}}):null,crowd=by?row([],{rowGap:0,columnGap:0,alignItems:"center",
width:left()}):null,top=col([]),foot=col([]),body=new ScrollBoxRenderable(renderer,{flexGrow:1,flexShrink:1,scrollY:!0,contentOptions:{flexDirection:"column",paddingRight:1}}),root.
add(rich&&!by?col([canvas,top,body,foot],{height:high()}):row([by?col([canvas,crowd]):canvas,col([top,body,foot],{flexGrow:1,flexShrink:1,height:high()})],{flexWrap:"no-wrap",columnGap:2,
height:high()}))},landOf=(w,h)=>{let way=`${w} ${h} ${dark()} ${new Date().getMonth()}`;return land?.way!==way&&(land={way,pic:player2.landscape(w,h,dark(),new Date)}),land.pic},paint=buf=>{
let w=STAGE,h=high();if(sheet.clear(w,h,[2,4]),sheet.stamp(landOf(w*2,h*4),0,0),shown){let{pack,px}=shown;sheet.stamp({w:pack.W,px},w-pack.feet.x,h*4-LOW+5-pack.feet.y)}let[cell,text]=painter(
buf,canvas.x,canvas.y);if(sheet.show(cell,text,INK,drawnAs()==="fine"),p){text(1,1,` ${p.name} `,WHITE,INK,!0),text(1,2,` Level ${p.level||1} ${"▰".repeat(Math.round((p.part||0)*
6)).padEnd(6,"▱")} `,WHITE,INK);let c=` ${coins(menu.coins)} `;text(w-c.length-1,1,c,GOLD,INK,!0)}},scenery=null,paintWide=buf=>{let[w,h]=[canvas.width,canvas.height],u=unit(),k=Math.
max(1,Math.min(Math.round(3.4*u),Math.floor(h*pixels.cell()[1]/52))),key=`${w} ${h} ${pixels.cell()} ${dark()} ${p&&[p.name,p.level,p.part,menu.coins]}`;if(scenery?.key!==key){let on2=sheetOf(
w,h,INK),[a,b]=[Math.ceil(on2.w/k),Math.ceil(on2.h/k)],words=(text,colour,x,y,size)=>{let q=player2.picture(player2.packs,`text ${colour} #14122b ${text}`);return x<0&&(x+=on2.w-q.
w*size),stamp(on2,q,x,y,size,player2.ink),q.w*size};if(stamp(on2,landOf(a,b),0,on2.h-b*k,k,player2.ink),p){let wide2=108*u;words(p.name,"#ffffff",12*u,4*u,half(2.5*u)),fill(on2,INK,
12*u,48*u,wide2,8*u),fill(on2,GOLD,12*u,48*u,wide2*Math.min(1,p.part||0),6*u),words(`Level ${p.level||1}`,"#ffffff",12*u,58*u,half(1.5*u));let n=words(String(menu.coins),"#ffd34d",
-12*u,8*u,half(2*u)),c=player2.picture(player2.packs,"coin"),s=half(2*u);stamp(on2,c,on2.w-18*u-n-c.w*s,12*u,s,player2.ink)}else words("Who moves in first?","#ffffff",12*u,4*u,half(
2.5*u));scenery={key,on:on2}}let{on}=scenery,now={...on,px:on.px.slice()};if(shown){let{pack,px}=shown;stamp(now,{w:pack.W,h:pack.H,px},on.w/2-pack.feet.x*k,on.h-(LOW-5+pack.feet.y)*
k,k,player2.ink)}let part=Number.isInteger(pixels.cell()[0])?12:w;pixels.show(buf,pixels.tiles(now.px,w,h,part),canvas.x,canvas.y)},keys=k=>{if(!open||k.eventType==="release")return;
let at=items.findIndex(x=>x.key===buttons.at),page=PAGES[+k.name-1];if(page&&p)buttons.at="",look({tab:page[0],trying:null,sure:""});else if(["down","right","tab","up","left"].includes(
k.name)&&items.length){let back=k.name==="up"||k.name==="left"||k.name==="tab"&&k.shift,next=items[at<0?back?items.length-1:0:(at+(back?-1:1)+items.length)%items.length];buttons.at=
next.key,drawn="";let{b}=next;b.y<body.y&&b.parent&&inside(b)?body.scrollTop-=body.y-b.y:b.y>=body.y+body.height&&inside(b)&&(body.scrollTop+=b.y-body.y-body.height+1)}else if((k.name===
"return"||k.name==="space")&&at>=0)items[at].run();else return;k.preventDefault()},inside=b=>{for(let up=b.parent;up;up=up.parent)if(up===body)return!0;return!1};return{show(tab,pet){
tab&&look({tab:PAGES.some(([id])=>id===tab)?tab:"care"}),pet&&look({pet}),buttons.at="",look({trying:null,sure:""}),menuAt=0,drawn="",!open&&(open=!0,frame="",buttons.forget(),ctx.
ui.dialog.show(()=>root=new BoxRenderable3(renderer,{flexDirection:"column",paddingLeft:2,paddingRight:1,paddingBottom:1,height:high()+1}),()=>{open=!1,root=null,renderer.keyInput.
off("keypress",keys)}),ctx.ui.dialog.set({size:"large",centered:!0}),renderer.keyInput.on("keypress",keys))},beat(){if(!open||!root||root.isDestroyed||!stage.store?.world)return!1;
let t=performance.now();t-menuAt>400&&(menuAt=t,menu=player2.menuOf(stage.store,see.pet),p=menu.pets.find(x2=>x2.id===see.pet)||menu.pets[0]||null,p&&(see.pet=p.id));let{cue,page,...rest}=see,
looks=JSON.stringify([menu,own(),drawnAs(),rest,renderer.width,renderer.height,ctx.themeMode]);if(looks!==drawn&&t-buttons.down>600&&(rich=drawnAs()==="pictures"&&renderer.width>=60&&
renderer.height>=(renderer.width<76?26:20),root.height=high()+1,build(),drawn=looks),!canvas)return!1;let x=trying(),who=p||menu.others[0];actor.set({pet:who.id,wear:x&&see.trying.
type==="wear"?x.worn:who.looks[0],colour:x&&see.trying.type==="colours"?x.id:who.looks[1],...cue?{cue}:{}});let a=actor.step(t);return a&&a.px!==shown?.px&&(shown=a,canvas.requestRender()),
!0}}}var BEAT=20,REST=120,AWAY2=500,CALM=600,LOOK2=120,FIND=300,LITTLE=28,EDGE=5,LEAST=60,ROOM=6,FINE=/kitty|ghostty|foot/i,terminal_default=Plugin.define({id:"pixel-mascots",setup(ctx){
let player2=player(),{renderer}=ctx,sheet=createSheet(player2),pixels=createPixels(ctx),[stored,store]=ctx.storage.store("mascots",{initial:{save:null,settings:null,greeted:!1,large:!1,
size:"",blocks:"auto",quick:!0}}),copy=v=>v?JSON.parse(JSON.stringify(v)):void 0,hosts=[],saved=null,keptAt=0,focused=!0,last="",page=null,place=null,side=null,list={list:null,cards:[]},
foundAt=0,movedAt=0,paintedAt=0,seen="",pieces=[],timer=null,gone=!1,look=()=>stored.blocks==="fine"||stored.blocks==="plain"?stored.blocks:pixels.ready?"pictures":FINE.test(`${renderer.
capabilities?.terminal?.name} ${process.env.TERM} ${process.env.TERM_PROGRAM}`)?"fine":"plain",size=()=>(stored.size==="tiny"&&look()!=="pictures"?"small":stored.size)||(stored.large?
"large":"small"),scale=()=>Math.max(1,Math.round(pixels.cell()[1]/(size()==="large"?2.5:size()==="tiny"||renderer.height<LITTLE?7.5:5))),grain=()=>look()==="pictures"?pixels.cell().
map(x=>x/scale()):size()==="large"?[1,2]:[2,4],letters=()=>({w:grain()[0],h:grain()[1],most:30}),steps=()=>look()==="pictures"?[5,4,3,2,1].find(n=>scale()%n===0):1,ground=createGround(
{size:grain,page:()=>page,edge:EDGE}),box=ground.element(()=>place&&{...place,h:3}),low=()=>{let b=bar();return b&&{x:b.x,y:under(side),w:b.width,h:1}},foot=ground.element(low),deep=()=>page&&
place?depths(page,place,low(),Math.ceil(LEAST/grain()[0])):[],floors=[0,1,2,3].map(i=>ground.element(()=>deep()[i]&&{...deep()[i],h:1})),bar=()=>side&&!side.isDestroyed?sidebarOf(side):
null,messages=()=>{let{list:l,cards}=list;return l&&!l.isDestroyed?cards.filter(b=>!b.isDestroyed&&b.y>=l.y+ROOM&&b.y<l.y+l.height-1).map(ground.of):[]},stage=player2.createStage({
packs:player2.packs,key:"opencode-pixel-mascots",kept:{save:copy(stored.save),settings:copy(stored.settings)},letters:letters(),density:1,still:()=>!1,screens:()=>deep().map(q=>{let[
w,h]=grain();return{x0:(q.x-page.x)*w,y0:0,x1:(q.x-page.x+q.w)*w,y1:(q.y-page.y)*h}}),places:[{id:"box",elements:()=>place?[box]:[]},{id:"sidebar",fresh:!0,elements:()=>bar()?[foot]:
[],shut:()=>[!0,!1]},{id:"chat",fresh:!0,high:!0,elements:messages},{id:"ceiling",fresh:!0,hang:!0},{id:"floor",elements:()=>floors.slice(0,deep().length)}],defaults:{sound:!1,size:"\
small",places:["box","sidebar","chat","ceiling"]},onKeep(kind,v){saved={...saved,[kind]:JSON.parse(v)}},onOpen(){},onPanel(id,tab){return panel.show(tab||"care",id),!0}}),panel=createPanel(
{ctx,player:player2,stage,pixels,look,own:()=>({size:size(),blocks:stored.blocks||"auto",quick:stored.quick!==!1}),setOwn:change=>store(d=>void Object.assign(d,change))}),care=createCare(
{ctx,player:player2,stage,shown:()=>stored.quick!==!1,hide:()=>store(d=>void(d.quick=!1)),open:id=>panel.show("care",id)}),{session}=ctx.data,current=()=>{let r=ctx.ui.router.current();
return r.type==="session"?r.sessionID:null},signals=createSignals({current,parentOf:id=>session.get(id)?.parentID||null,waiting:()=>{let here=current();return(here?session.family(here):
[]).filter(id=>session.permission.list(id)?.length||session.form.list(id)?.length)},onMoment:kind=>stage.moment(kind)}),ends=[ctx.data.listen(({details})=>signals.hear(details.type,
details.data))],on=(name,fn)=>{renderer.on(name,fn),ends.push(()=>renderer.off(name,fn))};on("focus",()=>focused=!0),on("blur",()=>focused=!1);let behind=()=>{let[r,g,b]=ctx.theme.
background.base.toInts();return(b<<16|g<<8|r|4278190080)>>>0},draw=(buf,from=0)=>{let{x,y}=page,pictures=look()==="pictures",wall=bar()?.x||0,[cell,text]=painter(buf,x,y,from);pictures?
(pixels.show(buf,pieces.filter(q=>from?q.x>=from:!wall||q.x<wall),x,y),covered()||sheet.words(text)):sheet.show(cell,text,behind(),look()==="fine")},host=(id,find)=>()=>{let box2=new BoxRenderable4(
renderer,{id:`pixel-mascots-${id}`,position:"absolute",left:0,top:0,width:id==="top"?"100%":1,height:1,renderAfter(buf){box2===hosts.at(-1)&&(place=find(box2),place&&(page=pageOf(box2,
renderer.width,renderer.height),draw(buf)))}});if(box2.grips=[],hosts.push(box2),id!=="top")return box2;let flat=new BoxRenderable4(renderer,{width:"100%",height:0});return flat.add(
box2),flat};ends.push(ctx.ui.slot({prepend:"session.composer.top",render:host("top",b=>({x:b.x,y:b.y,w:b.width}))}),ctx.ui.slot({prepend:"prompt.footer",render:input=>input.sessionID?
null:host("home",b=>{let up=b.parent;for(;up&&up.y>=b.y-1;)up=up.parent;return up&&{x:up.x,y:up.y,w:up.width}})()}),ctx.ui.slot({prepend:"sidebar.footer",render(){let box2=side=new BoxRenderable4(
renderer,{id:"pixel-mascots-sidebar",position:"absolute",left:0,top:0,width:"100%",height:1,renderAfter(buf){box2===side&&page&&place&&bar()&&draw(buf,bar().x)}});box2.grips=[];let flat=new BoxRenderable4(
renderer,{width:"100%",height:0});return flat.add(box2),flat}}),ctx.ui.slot({append:"sidebar.content",render:()=>care.render()}));let held2=null,point=(type,e,button=0)=>place&&stage.
point(type,(e.x-page.x+.5)*grain()[0],(e.y-page.y+.5)*grain()[1],button),grip=box2=>{let g=new BoxRenderable4(renderer,{position:"absolute",left:0,top:0,width:1,height:1,onMouse(e){
e.type!=="scroll"&&(e.type==="down"?(held2=g,point("down",e,e.button)):e.type==="up"||e.type==="drag-end"?(held2&&point("up",e,e.button),held2=null):e.type==="out"?held2||stage.point(
"out"):e.type!=="drop"&&point("move",e),e.preventDefault(),e.stopPropagation())}});return box2.add(g),box2.grips.push(g),g},lay=(box2,from=0)=>{let l=player2.hits().filter(q=>(q.x+
q.w)/grain()[0]>from),[w,h]=grain(),now=`${l.map(q=>[q.x,q.y,q.w,q.h,q.dots].map(v=>v>0?Math.round(v):v))} ${page.x} ${page.y} ${box2.x} ${box2.y} ${[w,h]} ${look()}`;box2.laid!==now&&
(box2.laid=now,l.forEach((q,i)=>{let g=box2.grips[i]||grip(box2),written=q.dots&&look()!=="pictures",[x,y]=written?sheet.dots({x:q.x+4,y:q.y+4,size:q.w-8}):[Math.floor(q.x/w),Math.
floor(q.y/h)];g.visible=!0,g.left=page.x-box2.x+x,g.top=page.y-box2.y+y,g.width=written?5:Math.max(1,Math.ceil((q.x+q.w)/w)-x),g.height=written?1:Math.max(1,Math.ceil((q.y+q.h)/h)-
y)}),box2.grips.slice(l.length).forEach(g=>g.visible=!1))},covered=()=>ctx.keymap.mode.current()==="modal",cut=()=>{let back=pixels.under(page.x,page.y,page.w,page.h,behind(),`${page.
w} ${page.y} ${place.y} ${list.list?.scrollTop}`);return pixels.cut(sheet.painted,scale()/steps(),0,back,bar()?.x)},beat=()=>{let t0=performance.now();hosts=hosts.filter(b=>!b.isDestroyed);
let box2=hosts.at(-1),moves=!1;if(box2||(place=null),side?.isDestroyed&&(side=null),box2&&!place&&box2.requestRender(),box2&&t0-foundAt>FIND&&(foundAt=t0,list=messagesOf(box2)),box2&&
page&&place?.w>10){stage.state(signals.read());let cells=grain();stage.letters(letters()),stage.density(steps());let list2=stage.beat({width:Math.floor(page.w*cells[0]),height:Math.
floor(page.h*cells[1]),focused}),now=`${player2.sign(list2,steps())} ${Object.values(page)} ${place.x} ${place.y} ${look()} ${covered()} ${cells}`;if(now!==seen||t0-paintedAt>LOOK2){
seen=now,paintedAt=t0,sheet.clear(page.w,page.h,cells,steps()),sheet.scene(list2,look()==="pictures"),pieces=look()==="pictures"&&!covered()?cut():[];let looks=`${sheet.sum()} ${page.
y} ${place.x} ${place.y} ${look()} ${pieces.map(q=>[q.x,q.y,q.key])}`;moves=looks!==last,last=looks}lay(box2),side&&lay(side,bar()?.x||0),moves&&box2.requestRender(),!stored.greeted&&
stage.store&&!stored.settings?.pets?.length&&(store(d=>d.greeted=!0),panel.show("care"))}moves=panel.beat()||moves,care.beat(),saved&&t0-keptAt>1e3&&keep(),moves&&(movedAt=t0);let took=performance.
now()-t0;gone||(timer=setTimeout(turn,Math.max(5,took,(t0-movedAt<CALM?BEAT:stage.store?.settings.on===!1?AWAY2:REST)-took)))},turn=()=>{try{beat()}catch(e){gone=!0,ctx.ui.toast.show(
{title:"Pixel mascots",message:`They stopped: ${e?.message||e}`,variant:"warning"})}},keep=()=>{let now=saved;return saved=null,keptAt=performance.now(),store(d=>void Object.assign(
d,now))};return timer=setTimeout(turn,BEAT),ctx.keymap.layer(()=>({mode:"global",commands:[{id:"pixel-mascots.panel",title:"Pixel mascots",description:"Feed them, dress them up, an\
d their settings",group:"Pixel mascots",palette:!0,slash:{name:"mascots"},run:()=>panel.show()},{id:"pixel-mascots.feed",title:"Feed the mascots",description:"Everybody who is here\
 gets a snack",group:"Pixel mascots",palette:!0,slash:{name:"feed"},run(){care.feed()||ctx.ui.toast.show({title:"Pixel mascots",message:stage.store?.settings.on===!1?"All of them a\
re away. /mascots brings them back.":"No snacks left. Finished answers earn more.",variant:"info"})}}]})),()=>{gone=!0,clearTimeout(timer),saved&&keep();for(let end of ends)end?.();
for(let b of hosts)b.isDestroyed||b.destroy();stage.stop(),pixels.stop()}}});export{terminal_default as default};
