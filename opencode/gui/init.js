/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
function createSignals({current,parentOf=()=>null,waiting=()=>[],onMoment=()=>{}}){let busy=new Map,packing=new Set,topOf=id=>{for(let n=0,up;n<8&&(up=parentOf(id));n++)id=up;return id},
mine=id=>!current()||topOf(id)===topOf(current()),over=(id,how)=>{busy.delete(id),packing.delete(id),mine(id)&&!parentOf(id)&&onMoment(how)},HEARS={"execution.started":id=>busy.set(
id,"thinking"),"step.started":id=>busy.set(id,"thinking"),"reasoning.started":id=>busy.set(id,"thinking"),"text.started":id=>busy.set(id,"writing"),"tool.input.started":id=>busy.set(
id,"tool"),"tool.called":id=>busy.set(id,"tool"),"tool.success":id=>{mine(id)&&onMoment("tool")},"tool.failed":id=>{mine(id)&&onMoment("slip")},"compaction.started":id=>packing.add(
id),"compaction.ended":id=>packing.delete(id),"compaction.failed":id=>packing.delete(id),"execution.succeeded":id=>over(id,"done"),"execution.failed":id=>over(id,"failed"),"executi\
on.interrupted":id=>over(id,"stopped"),deleted:id=>{busy.delete(id),packing.delete(id)}};return{hear(type,data){let id=data?.sessionID;id&&type.startsWith("session.")&&HEARS[type.slice(
8)]?.(id)},read(){let here=current(),waits=waiting().filter(mine),ids=[...busy.keys()].filter(mine),helpers=ids.filter(id=>parentOf(id)),top=ids.filter(id=>!parentOf(id));return{state:waits.
length?"waiting":[...packing].some(mine)?"compacting":helpers.length?"subagents":top.length?here?busy.get(top[0]):"writing":"idle",helpers,waiting:waits[0]||null,here:!!waits.length&&
waits[0]===here}}}}function createGlide(now=Date.now){let at=new Map,took=33,last=0,moving=!1,spot=q=>{let k=Math.min(1,(now()-q.since)/took);return[q.from[0]+(q.to[0]-q.from[0])*k,q.from[1]+(q.to[1]-
q.from[1])*k]};return{news(l){let t=now(),seen=new Set;t-last<100&&(took+=(t-last-took)/8),last=t,moving=!1;for(let[who,...to]of l){seen.add(who);let q=at.get(who),from=q&&spot(q),
near=from&&Math.hypot(to[0]-from[0],to[1]-from[1])<40;near&&(to[0]!==from[0]||to[1]!==from[1])&&(moving=!0),at.set(who,{from:near?from:to,to,since:t})}for(let who of at.keys())seen.
has(who)||at.delete(who)},behind(who){let q=at.get(who);if(!q)return[0,0];let[x,y]=spot(q);return[x-q.to[0],y-q.to[1]]},get moving(){return moving&&now()-last<took+20}}}function createShelf(Images,now=Date.now){let files=new Map,there=new Map,lines=new Map,used=0,waiting=!1,drop=name=>{let p=there.get(name);p&&(Images.Release(p.id),used-=p.size,there.
delete(name))},get=name=>{let p=there.get(name);if(p)there.delete(name);else{let file=files.get(name);if(!file)return null;let id=Images.FromEncoded(Uint8Array.fromBase64(file[2]));
if(id==null)return null;p={id,size:file[0]*file[1]*4,ready:!1,from:0,at:0,times:0},used+=p.size}there.set(name,p);let{status}=Images.State(p.id);return p.ready=status==="loaded",p.
failed=status==="failed",p},warm=(p,waited)=>{let t=now();return(!p.ready||!waited&&t-p.at>100)&&Object.assign(p,{from:t,times:0}),p.at=t,p.ready&&++p.times>2&&t-p.from>=45},stand=(was,to,carried)=>{
if(was===to||!(to.length>3))return was;let x=to[0]+(to[2]-was[2])/2,y=to[1]+to[3]-was[3];return carried||Math.hypot(x-was[0],y-was[1])<90?[x,y,...was.slice(2)]:was};return{take(l){
for(let n in l)files.set(n,l[n])},lose:l=>l.forEach(n=>files.delete(String(n))),has:name=>files.has(name)||there.has(name),still(name){let p=get(name);return p?.ready?p.id:null},show(who,n,place,carried){
n=String(n);let l=lines.get(who)||[];lines.set(who,l);let fresh=null;l.at(-1)?.[0]===n?l.at(-1)[1]=place:l.push(fresh=[n,place]);for(let j=l.length-2;j>0;j--)(!get(l[j][0])||there.
get(l[j][0]).failed)&&l.splice(j,1);l.length>6&&l.splice(-2,1);let seen=l.map(q=>get(q[0])),i=l.length-1,done=seen.map((p,j)=>!!p&&warm(p,l[j]!==fresh));for(;i>0&&!done[i];)i--;return l.
splice(0,i),done[i]&&(l[0][2]=!0),(l.length>1||!done[i])&&(waiting=!0),l.map(([,was,shown],j)=>{let p=seen[i+j],at=stand(was,place,carried);return p&&[p.id,at,j===0&&shown&&p.ready?
1:.01]}).filter(Boolean)},waits(){let is=waiting;return waiting=!1,is},tidy(){for(let name of[...there.keys()]){if(used<48e6)break;drop(name)}},forget:()=>files.clear(),clear(){files.
clear(),lines.clear();for(let name of[...there.keys()])drop(name)}}}function createSlots(now=Date.now){let there=new Map;return{news(){for(let[name,late]of there)late||there.set(name,[now(),0])},drew:name=>void there.set(name,null),all(){for(let[name,
late]of there)late&&++late[1]>1&&now()-late[0]>400&&there.delete(name)},has:name=>there.has(name)}}var INK="#17132b",TABS=["care","looks","finds","settings"],RACKS=["head","neck","hand","full","colours"],KINDS=["games","cosy","pranks","yours"],GROWS={small:.5,compact:.75,medium:1,
large:1.5,huge:2},NAMES={care:"Care",looks:"Outfits",finds:"Finds",settings:"Settings",games:"Games",cosy:"Cosy",pranks:"Pranks",yours:"Your own",size:{small:"Tiny",compact:"Small",
medium:"Medium",large:"Large",huge:"Huge"},wander:{none:"Stay put",little:"A little",some:"Some",lots:"Everywhere"},side:{auto:"Automatic",left:"Left",middle:"Middle",right:"Right"},
surprises:{never:"Never",rarely:"Rarely",sometimes:"Sometimes",often:"Often"},quiet:{off:"Off",calm:"Sit still",peek:"Only peek",hidden:"Hide"}},PLACES=[["box","On the message box"],
["beside","Beside the message box"],["ceiling","Under the title"]];function createPanel({ui:ui2,shelf,ask,onChange,quick,menu:tray}){let across=440,open=!1,sliding=null,dragged=!1,
menu=null,about=null,onStage=null,wear=null,none=new Set,sizes=new Map,broad=1200,missing=new Set,see={pet:"",tab:"care",rack:"head",kind:"",finds:"secrets",trying:null,cue:null,page:0,
sure:!1},look=change=>{Object.assign(see,change),onChange()},act=(what,opts)=>look({cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),show=(play,...a)=>{if(ask(...a),broad-across<1420)open=
!1;else if(play)return act(...play);onChange()},dark=!0,p=null,say=(text,more)=>ui2.text(String(text),{size:13,lineHeight:18,color:"text-strong",wrap:!0,...more}),dim=(text,more)=>say(
text,{size:12,lineHeight:17,color:"text-base",...more}),col=(children,more)=>ui2.col({gap:8,w:"full",...more},children.filter(Boolean)),row=(children,more)=>ui2.row({gap:8,align:"c\
enter",...more},children.filter(Boolean)),has=name=>sizes.has(name)?!0:(none.has(name)||missing.add(name),!1),drawn=(name,f)=>has(name)?(name=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}\
:${name}`,shelf.has(name)?shelf.still(name):(missing.add(name),null)):null,fitOf=(name,w,h)=>{if(!has(name))return 1/0;let f=Math.min(w/sizes.get(name)[0],h/sizes.get(name)[1]);return f<
1?f:Math.floor(f*2)/2},pic=(name,w,h,k=0,align="end")=>{let inside=null;if(has(name)){let[a,b]=sizes.get(name),f=Math.min(k||1/0,fitOf(name,w,h)),image=drawn(name,f);image!=null&&(inside=
ui2.image({image,w:a*f,h:b*f,fit:"fill"}))}return ui2.box({w,h,align,justify:"center",shrink:!1},inside?[inside]:[])},portrait=(where,name,w,h,sit=1)=>{let n=name,size=null;if(has(
name)){let f=fitOf(name,w,h);size=sizes.get(name).map(v=>v*f),n=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}:${name}`,shelf.has(n)||missing.add(n)}let l=none.has(name)?[]:shelf.show(
where,n,size);return ui2.box({w,h,shrink:!1},l.map(([image,[a,b],opacity])=>ui2.image({key:`${image}`,image,w:a,h:b,fit:"fill",opacity,pin:{left:(w-a)/2,top:(h-b)*sit}})))},pixels=(text,k,colour,edge="\
-",more)=>{let name=`text ${colour} ${edge} ${text}`,image=drawn(name,k),[w,h]=sizes.get(name)||[];return image!=null?ui2.image({image,w:w*k,h:h*k,fit:"fill",label:text,...more}):say(
text,{weight:"bold",...more})},named=(where,text,k,colour,edge="-")=>{let name=`text ${colour} ${edge} ${text}`;if(!has(name))return pixels(text,k,colour,edge);let[w,h]=sizes.get(name).
map(v=>v*k),n=`${Math.ceil(k*2)}:${name}`;return shelf.has(n)||missing.add(n),ui2.box({w,h,shrink:!1,label:text},shelf.show(where,n,[w,h]).map(([image,[a,b],opacity])=>ui2.image({key:`${image}`,
image,w:a,h:b,fit:"fill",opacity,pin:{left:0,top:0}})))},heading=text=>pixels(text,1.5,dark?"#f2f2f2":"#1c1c1c"),coin=()=>{let image=drawn("coin",1.5);return image!=null?ui2.image(
{image,w:13.5,h:13.5,fit:"fill"}):ui2.box({w:13.5,h:13.5})},price=n=>row([coin(),say(n,{weight:"semibold"})],{gap:5}),press=(key,text,run,{variant="soft",children,...more}={})=>ui2.
row({key,role:"button",label:text,h:32,px:variant==="link"?8:12,...variant==="link"?{mr:-8}:{},gap:6,align:"center",justify:"center",shrink:!1,radius:4,cursor:"pointer",...variant===
"primary"?{fill:"accent",hover:"accent-hover"}:variant==="on"?{fill:"text-strong",hover:"text-base"}:variant==="link"||variant==="bare"?{hover:"surface-hover"}:{fill:"surface-1",hover:"\
surface-3",press:"surface-press"},onPress:run,...more},children||[say(text,{noWrap:!0,weight:variant==="soft"?"regular":"medium",color:variant==="primary"?"#ffffff":variant==="on"?
"bg-base":variant==="link"?"accent":"text-strong"})]),chips=(id,list,now,pick)=>row(list.map(([k,name])=>press(`${id}-${k}`,name,()=>pick(k),{variant:k===now?"on":"soft",h:30})),{wrap:!0,
gap:6}),cards=(list,most)=>{let n=across<400?most-1:most,wide=Math.floor((across-32-8*(n-1))/n);return ui2.row({wrap:!0,gap:8,w:"full"},list.map(f=>f(wide)))},card=(key,label,onPress,children,{
wide,h,on,rare}={})=>ui2.col({key,role:"button",label,w:wide,h,px:4,pt:8,pb:8,gap:4,align:"center",justify:"end",radius:4,clip:!0,cursor:"pointer",fill:on?"accent-subtle":"surface-\
1",hover:on?"surface-3":"surface-2",press:"surface-press",border:on?"accent":"border-weak",borderWidth:on?2:1,onPress},[...children.filter(Boolean),ui2.box({key:"edge",pin:{left:0,
right:0,bottom:0},h:3,fill:rare||(on?"accent":"border-weak")})]),small=text=>say(text,{size:12,lineHeight:16,textAlign:"center",maxLines:2,w:"full"}),bar=(part2,w,colour="accent")=>ui2.
box({w,h:6,fill:"surface-2"},[ui2.box({w:Math.max(0,Math.round((typeof w=="number"?w:across-120)*Math.min(1,part2))),h:6,fill:colour})]),looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.
looks[1]}`,PAW=["..##.##..","..##.##..","##.....##","##.###.##","..#####..",".#######.",".#######.","..##.##.."],ICON={close:["#.....#",".#...#.","..#.#..","...#...","..#.#..",".#.\
..#.","#.....#"],sound:["...#...","..##..#","####.#.","####.#.","####.#.","..##..#","...#..."],mute:["...#...","..##...","####.#.","####..#","####.#.","..##...","...#..."],sun:["..\
.#...",".#...#.","..###..","#.###.#","..###..",".#...#.","...#..."],moon:["..###..",".##....","##.....","##.....","##....#",".#####.","..###.."]},dots=(lines,fill,at=0)=>lines.flatMap(
(l,y)=>[...l].map((c,x)=>c==="#"&&ui2.box({key:`${x} ${y}`,pin:{left:at+x*2,top:at+y*2},w:2,h:2,fill})).filter(Boolean)),icon=(key,name,label,run,lit)=>ui2.box({key,role:"button",label,
help:label,w:32,h:32,radius:4,fill:lit?"#ffc04d":`${INK}b0`,hover:lit?"#ffd27d":INK,cursor:"pointer",onPress:run},dots(ICON[name],lit?INK:"#ffffff",9)),landOf=()=>{let[w,h]=[Math.ceil(
across/3),Math.ceil(61.333333333333336)];return[`land ${w} ${h} ${dark?"dark":"light"}`,w,h]},stage=()=>{let[land,w,h]=landOf(),image=drawn(land,3),rests=menu&&menu.settings.quiet!==
"off",l=[ui2.box({key:"sky",pin:{left:0,top:0},w:across,h:184,fill:dark?"#251f49":"#a3d0ef"})];if(image!=null&&l.push(ui2.image({key:"land",image,pin:{left:0,top:0},w:w*3,h:h*3,fit:"\
fill"})),p&&onStage){let[n,...place]=onStage,k=3,poses=shelf.show("actor",n,place);poses.length&&l.push(ui2.box({key:"shadow",pin:{left:across/2-27,top:166},w:54,h:6,fill:"#0000003\
3"}),...poses.map(([image2,[W,H,fx,fy],opacity])=>ui2.image({key:`actor ${image2}`,image:image2,pin:{left:Math.round(across/2-fx*k),top:171-fy*k},w:W*k,h:H*k,fit:"fill",opacity})),
ui2.box({key:"tap",role:"button",label:`Say hello to ${p.name}`,pin:{left:across/2-60,top:48},w:120,h:128,cursor:"pointer",onPress:()=>(ask("tap"),ask("hello",p.id))}))}return l.push(
ui2.col({key:"plate",pin:{left:16,top:12},gap:5},p?[named("name",p.name,2,"#ffffff",INK),ui2.box({w:108,h:8,fill:`${INK}99`},[ui2.box({w:Math.round(108*(p.part||0)),h:6,fill:"#ffc0\
4d"})]),p.level&&named("level",`Level ${p.level}`,1.25,"#ffffff",INK)].filter(Boolean):[pixels("Who moves in first?",2,"#ffffff",INK)]),ui2.row({key:"tools",pin:{right:12,top:12},gap:6,
align:"center"},[menu&&p&&ui2.row({h:32,px:10,gap:7,align:"center",radius:4,fill:`${INK}b0`,label:`${menu.coins} coins`},[coin(),pixels(menu.coins,1.5,"#ffffff")]),menu&&p&&icon("m\
oon",rests?"moon":"sun",rests?"They sit still. Let them walk again":"They walk about. Let them sit still",()=>ask("set",{quiet:rests?"off":"calm"}),rests),menu&&p&&icon("sound",menu.
settings.sound?"sound":"mute",menu.settings.sound?"Turn sounds off":"Turn sounds on",()=>ask("set",{sound:!menu.settings.sound})),icon("close","close","Close",()=>(open=!1,look({})))].
filter(Boolean))),ui2.box({key:"stage",w:across,h:184,clip:!0,shrink:!1},l)},who=()=>ui2.row({key:"who",px:16,pt:10,gap:6,align:"end",shrink:!1,wrap:!0},[...menu.pets.map(x=>ui2.box(
{key:x.id,role:"button",label:x.name,h:50,w:50,align:"center",justify:"center",cursor:"pointer",radius:4,clip:!0,hover:x===p?"surface-3":"surface-1",press:"surface-press",...x===p?
{fill:"accent-subtle"}:{},onPress:()=>look({pet:x.id,trying:null,page:0})},[portrait(`row ${x.id}`,looksOf(x),44,42),x===p&&ui2.box({key:"edge",pin:{left:0,right:0,bottom:0},h:3,fill:"\
accent"})].filter(Boolean))),...menu.others.length?[press("more","+",()=>look({tab:"settings",page:0}),{w:34,h:50,px:0,fill:void 0,hover:"surface-1"})]:[]]),tabName=(id,on)=>pixels(
NAMES[id],1.5,on?dark?"#ffffff":"#111111":dark?"#a0a0a0":"#6a6a6a"),tabs=()=>ui2.col({key:"tabs",w:across,shrink:!1,pt:10},[ui2.row({px:8,gap:2},TABS.map(id=>ui2.col({key:id,role:"\
tab",label:NAMES[id],cursor:"pointer",gap:5,px:8,pt:6,hover:"surface-1",press:"surface-press",onPress:()=>look({tab:id,trying:null,page:0,sure:!1})},[tabName(id,see.tab===id),ui2.box(
{w:"full",h:3,fill:see.tab===id?"accent":"bg-base"})]))),ui2.box({w:"full",h:1,fill:"border-weak"})]),tryOn=(type,x)=>look({trying:see.trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),
tryingOf=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&x.price):null,offer=x=>ui2.row({key:"offer",px:16,py:12,gap:8,align:"center",shrink:!1,
fill:"surface-1",border:"border-weak"},[ui2.col({grow:1,minW:0},[say(x.name,{weight:"semibold"}),dim(x.about)]),press("not-now",see.trying.type==="foods"?"Not now":"Take off",()=>look(
{trying:null}),{fill:"surface-2",hover:"surface-3"}),x.price>menu.coins?dim(`${x.price-menu.coins} coins short`):press("buy",`Buy for ${x.price} coins`,()=>{let{type}=see.trying;ask(
"buy",p.id,type,x.id),type!=="foods"&&ask(type==="wear"?"put":"colour",p.id,x.id),see.trying=null,type!=="foods"?act("party"):onChange()},{variant:"primary",children:[say("Buy",{color:"\
#ffffff",weight:"medium"}),coin(),say(x.price,{color:"#ffffff",weight:"semibold"})]})]),part=(list,most)=>{let n=Math.ceil(list.length/most),at=Math.min(see.page,n-1);return[list.slice(
at*most,(at+1)*most),n>1&&chips("page",Array.from({length:n},(_,i)=>[i,`${i*most+1} to ${Math.min(list.length,(i+1)*most)}`]),at,i=>look({page:i}))]},care=()=>{let kinds=KINDS.filter(
k=>menu.scenes.some(s=>s[2]===k)),kind=kinds.includes(see.kind)?see.kind:kinds[0];return[col([row([heading("Snacks"),dim("Finished answers earn more")],{justify:"between",w:"full"}),
cards(p.foods.map(f=>wide=>card(`food-${f.id}`,f.price?`${f.name}, ${f.price} coins`:`${f.name}, ${f.left} left`,()=>{if(f.price)return tryOn("foods",f);f.left&&show(f.play,"feed",
p.id,f.id)},[pic(`thing ${p.id} ${f.id}`,40,48,0,"center"),small(f.name),f.price?price(f.price):ui2.box({key:"left",pin:{right:8,top:6}},[dim(f.left)])],{wide,h:106,rare:f.rare,on:see.
trying?.id===f.id})),4)]),col([named("with",`With ${p.name}`,1.5,dark?"#f2f2f2":"#1c1c1c"),row([press("fetch","Bring me something",()=>show(null,"fetch",p.id)),press("trick","Show \
a trick",()=>show(["moment"],"trick",p.id)),...p.acts.map(([id,name,play])=>press(`act-${id}`,name,()=>show([play],"act",p.id,id))),press("ball",menu.ball?"Stop ball":"Play ball",()=>show(
menu.ball?null:["kick"],"ball",p.id))],{wrap:!0}),dim(p.mood)]),kinds.length&&col([row([heading("All together"),press("any","Surprise me",()=>show(null,"scene",menu.scenes[Math.floor(
Math.random()*menu.scenes.length)][0],p.id),{variant:"link",h:24})],{justify:"between",w:"full"}),chips("kind",kinds.map(k=>[k,NAMES[k]]),kind,k=>look({kind:k})),row(menu.scenes.filter(
s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show(null,"scene",id,p.id))),{wrap:!0})])]},looks=()=>{let racks=RACKS.filter(k2=>k2==="colours"?p.colours.length:p.wear.
some(x=>x.rack===k2)),rack=racks.includes(see.rack)?see.rack:racks[0],type=rack==="colours"?"colours":"wear",[list,more]=part(type==="colours"?p.colours:p.wear.filter(x=>x.rack===rack),
16),nameOf=x=>type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,k=Math.min(...list.map(x=>fitOf(nameOf(x),88,76)));return[chips("rack",racks.map(
r=>[r,r==="colours"?"Colours":p.racks[r]]),rack,r=>look({rack:r,trying:null,page:0})),dim(menu.settings.unlocked?"A hat, a scarf and more can go together.":"Click something to try \
it on. You pay only to keep it."),cards(list.map(x=>wide=>card(`${type}-${x.id}`,x.price?`Try on ${x.name}, ${x.price} coins`:x.name,()=>{if(x.price)return tryOn(type,x);ask(type===
"wear"?"put":"colour",p.id,x.id),look({trying:null})},[pic(nameOf(x),88,82,Number.isFinite(k)?k:0,"center"),small(x.name),x.price?price(x.price):dim(x.on?"Wears it":"Yours")],{wide,
h:146,rare:x.rare,on:see.trying?see.trying.id===x.id:!!x.on})),4),more]},finds=()=>{let found=p.secrets.filter(x=>x.found).length,got=p.badges.filter(x=>x.got).length,kind=see.finds,
[have,all]=kind==="secrets"?[found,p.secrets.length]:[got,p.badges.length],item=(key,left,name,more2,right)=>col([ui2.row({gap:12,align:"center",w:"full",py:8},[left,ui2.col({grow:1,
minW:0,gap:2},[say(name,{weight:"semibold"}),...more2]),...right?[right]:[]]),ui2.box({w:"full",h:1,fill:"border-weak"})],{key,gap:0}),[list,more]=part(kind==="secrets"?[...p.secrets].
sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/b.of-a.n/a.of),12),unknown=()=>ui2.box({w:48,h:44,align:"center",justify:"\
center",fill:"surface-1",radius:4,shrink:!1},[pixels("?",1.5,"#8a8a8a")]);return[chips("finds",[["secrets",`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.
badges.length}`]],kind,k=>look({finds:k,page:0})),row([bar(have/all,across-32-84),dim(have<all?`${all-have} to go`:"All found")],{gap:12}),dim(kind==="secrets"?"They happen by them\
selves, or when you do something clever. The switch says whether one may play by itself.":"Each one gives a little experience.",{w:"full"}),col(kind==="secrets"?list.map(x=>x.found?
item(x.id,pic(x.drawn?`play ${p.id} ${x.id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,48,48),x.name,[dim(x.hint)],ui2.col({align:"end",gap:4,shrink:!1},[...x.always?[]:[press(
"play","Play",()=>show(x.drawn?[x.id,{wear:x.wear}]:null,"secret",p.id,x.id),{variant:"link",h:20})],row([dim("By itself"),ui2.switch({checked:!x.off,label:`${x.name} by itself`,onChange:()=>ask(
"mute",p.id,x.id,!x.off)})])])):item(x.id,unknown(),x.hint,[dim(x.level?`Not found yet, from level ${x.level}`:"Not found yet")])):list.map(a=>item(a.id,pic(`badge ${p.id} ${a.id} ${a.
got?"got":"not"}`,48,48),a.name,[dim(a.how),...!a.got&&a.of>1?[bar(a.n/a.of,160)]:[]],dim(a.got?"Reached":a.of>1?`${a.n} of ${a.of}`:""))),{gap:0}),more]},settings=()=>{let v=menu.
settings,set=(k,x)=>ask("set",{[k]:x}),choice=(k,name)=>col([say(name,{weight:"medium"}),chips(k,menu.choices[k].map(x=>[x,NAMES[k]?.[x]||String(x)]),v[k],x=>set(k,x))],{gap:6,key:k}),
loudness=()=>{let now=sliding??(v.sound?v.volume:0);return ui2.row({key:"volume",align:"center",w:"full",h:28,gap:12},[say("Volume",{grow:1}),ui2.slider({w:160,value:now,min:0,max:10,
step:1,help:"Volume",onChange:e=>{let n=Math.round(e.numberValue);sliding=n,dragged=!e.committed,e.committed&&ask("set",n?{volume:n,sound:!0}:{sound:!1}),onChange()}}),say(now,{w:18,
textAlign:"end"})])},tick=(k,name)=>ui2.row({key:k,justify:"between",align:"center",w:"full",h:28},[say(name),ui2.switch({checked:!!v[k],label:name,onChange:()=>set(k,!v[k])})]),place=(id,name)=>{
let on=v.places.includes(id),l=on?v.places.filter(x=>x!==id):[...v.places,id];return ui2.row({key:`at-${id}`,justify:"between",align:"center",w:"full",h:28},[say(name),ui2.switch({
checked:on,label:name,disabled:!l.length,onChange:()=>l.length&&set("places",l)})])};return[col([heading("Who is here"),dim("Click one to let it in or send it out for a while."),cards(
[...menu.all.map(id=>wide=>{let here=menu.pets.find(x2=>x2.id===id),x=here||menu.others.find(q=>q.id===id),free=here||x.met||v.unlocked;return card(`who-${id}`,here?`${x.name} is h\
ere`:`Let ${x.name} in`,()=>{free?here?menu.pets.length>1&&set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.pets,id]):ask("choose",id)},[pic(looksOf(x),72,60),small(x.name),here?
dim("Here"):free?dim("Out"):menu.roomPrice?price(menu.roomPrice):dim("Can move in")],{wide,h:118,on:!!here})})],4)]),col([heading("Size"),cards(menu.choices.size.map(x=>wide=>card(
`size-${x}`,NAMES.size[x],()=>set("size",x),[pic(looksOf(p),wide-10,76,GROWS[x]/2*Math.min(3,fitOf(looksOf(p),wide-10,76))),small(NAMES.size[x])],{wide,h:116,on:v.size===x})),5)]),
col([heading("Moving about"),choice("wander","How much they wander"),col([say("Where they may go",{weight:"medium"}),...PLACES.map(([id,name])=>place(id,name))],{gap:2}),choice("si\
de","Home side"),col([row([press("home","Everybody back home",()=>ask("home"))]),dim("After you dragged them around")],{gap:6})],{gap:12}),col([heading("Sounds"),tick("sound","Let \
them make sounds"),loudness()],{gap:6}),col([heading("Behaviour"),choice("surprises","Secrets happen"),choice("quiet","Quiet mode"),col([tick("bubbles","Speech bubbles"),tick("eyes",
"Look at the pointer")],{gap:2})],{gap:12}),col([heading("Snacks and seasons"),tick("season","Dress for the season"),tick("snacks","Earn snacks"),tick("hunger","Get peckish now and\
 then"),tick("unlocked","Open everything now"),ui2.row({key:"quick",justify:"between",align:"center",w:"full",h:28},[say("Button in the title bar"),ui2.switch({checked:quick.get(),
label:"Button in the title bar",onChange:()=>(quick.set(!quick.get()),onChange())})])],{gap:4}),row(see.sure?[dim(`${p.name} forgets everything. Really?`,{grow:1}),press("no","No",
()=>look({sure:!1})),press("yes","Start over",()=>(ask("restart",p.id),look({sure:!1,tab:"care"})),{variant:"primary"})]:[press("over",`Start over with ${p.name}`,()=>look({sure:!0}))]),
about&&dim(`Version ${about.version}${about.at?` from ${about.at}`:""}. `+(about.newer?"A newer one is there: restart OpenCode to use it.":"This is the newest one on this computer.")),
dim("Cobble is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them.")]},first=()=>[dim("Pick one. The others follow later, once\
 you know each other better.",{size:13}),cards(menu.others.map(x=>wide=>card(`in-${x.id}`,`${x.name}. ${x.about||""}`,()=>ask("choose",x.id),[pic(looksOf(x),112,92),heading(x.name),
ui2.box({h:48,w:"full",px:6},[dim(x.about||" ",{textAlign:"center",maxLines:3,w:"full"})])],{wide,h:192})),2)],ready=()=>{drawn(landOf()[0],3);for(let x of menu?.pets||[])pic(looksOf(
x),44,42),pixels(x.name,2,"#ffffff",INK),heading(`With ${x.name}`),x.level&&pixels(`Level ${x.level}`,1.25,"#ffffff",INK);for(let id of TABS)for(let on of[!0,!1])tabName(id,on);for(let text of[
"Snacks","All together","Who is here","Size"])heading(text)};return{get open(){return open},toggle(tab,pet){open=tab?!0:!open,open&&tray.close(),see.trying=null,tab&&Object.assign(
see,{tab:TABS.includes(tab)?tab:"care",pet:pet||see.pet,page:0}),onChange()},actor(){let x=menu?.pets.find(q=>q.id===see.pet)||menu?.pets[0];if(!x)return{pet:""};let trying=tryingOf();
return wear=[trying&&see.trying.type==="wear"?trying.worn:x.looks[0],trying&&see.trying.type==="colours"?trying.id:x.looks[1]],{pet:x.id,wear:wear[0],colour:wear[1],...see.cue?{cue:see.
cue}:{}}},wants(){for(let x of missing)(sizes.has(x)||none.has(x)||shelf.has(x))&&missing.delete(x);return[...missing].slice(0,40)},hear(x){x.fresh&&none.clear(),x.menu&&(menu=x.menu),
x.about&&(about=x.about),x.menu&&!dragged&&(sliding=null),x.actor&&(onStage=x.actor);for(let name in x.named||{}){let p2=x.named[name];p2?p2[2]?shelf.take({[name]:p2}):sizes.set(name,
p2):none.add(name)}x.open&&this.toggle(x.open[1],x.open[0])},get who(){return see.pet||menu?.pets[0]?.id||""},quick(at){dark=at.dark;let q=menu?.pets.find(x=>x.foods);if(!q)return null;
ready();let has2=q.foods.filter(f=>!f.price&&f.left),best=[...has2].sort((a,b)=>b.left-a.left).slice(0,4),next=menu.pets[(menu.pets.indexOf(q)+1)%menu.pets.length],fill="surface-2",
low={h:28,px:10,fill};return ui2.col({key:"mascot care",w:"full",px:8,py:10,gap:8},[ui2.row({w:"full",align:"center",gap:6},[portrait("card",looksOf(q),32,28),say(q.name,{weight:"s\
emibold",grow:1,noWrap:!0}),...menu.pets.length>1?[press("next","Next",()=>look({pet:next.id,trying:null,page:0}),low)]:[],press("open","Open",()=>this.toggle("care",q.id),low)]),ui2.
row({w:"full",wrap:!0,gap:6,align:"center"},best.length?has2.filter(f=>best.includes(f)).map((f,i)=>press(`feed-${f.id}`,`Feed ${q.name}: ${f.name}, ${f.left} left`,()=>ask("feed",
q.id,f.id),{h:32,px:8,fill,help:f.name,helpSide:"top",children:[portrait(`snack ${i}`,`thing ${q.id} ${f.id}`,22,22,.5),say(`×${f.left}`,{size:12,lineHeight:16})]})):[dim("No snac\
ks left. Finished answers earn more.")]),ui2.row({w:"full",wrap:!0,gap:6},[press("fetch","Bring me something",()=>ask("fetch",q.id),low),press("trick","Show a trick",()=>ask("trick",
q.id),low)])])},button(at){return dark=at.dark,ready(),press("mascot-button","Look after the mascots",()=>(open&&(open=!1,onChange()),tray.toggle()),{w:32,h:28,px:0,help:"Snacks an\
d tricks",variant:"bare",children:[ui2.box({w:18,h:16,shrink:!1},dots(PAW,"text-base"))]})},render(at){dark=at.dark,broad=at.window.w,across=Math.max(340,Math.min(440,Math.round(at.
window.w*.017)*20)),p=menu&&(menu.pets.find(x=>x.id===see.pet)||menu.pets[0])||null,ready();let trying=tryingOf(),body=menu?p?p.foods?{care,looks,finds,settings}[see.tab]():[]:first():
[dim("One moment")],card2=ui2.col({role:"dialog",label:"Pixel mascots",w:across,h:Math.min(760,at.window.h-64),fill:"bg-base",border:"border-base",radius:6,shadow:"overlay",clip:!0,
onPress:()=>{},cursor:"default"},[stage(),...p?[who()]:[],...p?[tabs()]:[],ui2.col({key:`body ${see.tab} ${see.pet}`,grow:1,minH:0,w:"full",scrollY:!0},[ui2.col({pad:16,gap:20,w:"f\
ull",shrink:!1},body.filter(Boolean))]),...trying?[offer(trying)]:[]]);return ui2.frame({key:"mascot panel",pin:{right:12,top:52},keys:["Escape"],onKey:()=>(open=!1,look({}))},[card2])}}}var plugin=require("@opencode/plugin"),ui=require("@opencode/ui"),ID="pixel-mascots",HEAD=92,RIM=8,EDGE=12,ROWS=[90,21,240],LETTER=7.4,LEAST=70,DPR=2,SIDE=248,BEAT=.028,FRAME=.016,
READS=20,LOOK=500,REST=.07;module.exports=plugin.defineWindow(ctx=>{let service=n=>ctx.GetService(n),Composer=service("Composer"),Server=service("Server"),Sessions=service("Session\
s"),Audio=service("Audio"),App=service("App"),Layout=service("Layout"),Store=service("Store"),Popover=service("Popover"),changed=ctx.CreateSignal(),slots=createSlots(),shelf=createShelf(
service("Images")),glide=createGlide(),kept={save:Store.Value("save",null),settings:Store.Value("settings",null)},greeted=Store.Value("greeted",!1),quick=Store.Value("quick",!0),me=`${Date.
now().toString(36)}-${Math.random().toString(36).slice(2)}`,gone=!1,focused=!0,things=[],hits=[],box={w:0,h:300,low:0},window={w:1200,h:800},drawnAt=0,wide={},draft=!1,held=null,hand=[
0,0],carry=null,dark=!0,barAnew=()=>{let line=ctx.AddSlot({id:"line",at:"window.top",render:()=>ui.box({w:"full",h:1})});task.delay(.2,()=>line.Withdraw())},draw=()=>{slots.news(),
drawnAt=Date.now(),changed.Fire()},moments=[],signals=createSignals({current:()=>Sessions.Routed()?.id||null,parentOf:id=>Sessions.Get(id)?.parentId||null,waiting:()=>Sessions.List().
filter(s=>/^waiting/.test(s.status||"")).map(s=>s.id),onMoment:kind=>moments.push(kind)});Server.OnEvent("session.").Connect(e=>signals.hear(e.type,e.data)),ctx.FocusChanged?.Connect(
on=>{focused=on,on&&here(),on||Popover.Close()});let clips=new Map,play=({k,volume,wav,stop})=>{if(stop)return Audio.Stop();wav&&clips.set(k,Uint8Array.fromBase64(wav));let x=clips.
get(k);x&&Audio.PlayBytesAsync(x,"audio/wav",{volume}).catch(()=>{})},tray={toggle:()=>Popover.Toggle({id:"care",x:window.w-12,y:38,side:"bottom",align:"end",gap:6}),close:()=>Popover.
Close(),isOpen:()=>Popover.IsOpen("care")};ctx.AddPopover({id:"care",width:288,render:view=>{changed.Version();let inside=panel.quick({dark:view.dark});return inside&&ui.col({role:"\
dialog",label:"Snacks and tricks",w:288,px:4,py:2,fill:"bg-base",border:"border-base",radius:6,shadow:"overlay"},[inside])}});let asks=[],panel=createPanel({ui,shelf,ask:(...a)=>asks.
push(a),onChange:draw,quick:{get:()=>quick.Get()!==!1,set:v=>(quick.Set(v),barAnew())},menu:tray}),events=[],fresh=!0,lively=0,told="",onBox=()=>slots.has("box"),aside=()=>slots.has(
"side")&&window.w>3*SIDE?SIDE:0,deep=across=>{let text=Composer.Text()||"",row=Math.max(20,Math.floor((across-32)/LETTER)),lines=text.split(`
`).reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/row)),0);return Math.min(ROWS[0]+ROWS[1]*(lines-1),ROWS[2])},size=()=>{let h=Math.max(120,window.h-HEAD-ROWS[0]-EDGE-RIM),side=Layout.
RegionOpen()?Layout.SideWidth():0,room=window.w-aside();if(!onBox())return{w:room,h,low:0};let w=Math.max(240,Math.min(wide[draft]||(draft?880:724),room-side-2*EDGE));if(draft)return{
w,h,low:0};let main=Math.max(w,room-side-RIM),low=deep(w)+EDGE,left=(main-w)/2;return{w:main,h:h+low,low,land:{box:[left,left+w,h],beside:left<LEAST?[]:[[0,left,h+low],[left+w,main,
h+low]],top:[0,main,Math.max(0,low-EDGE-ROWS[0])]}}},mine={};for(let k of["save","settings"])kept[k].Changed.Connect(v=>{JSON.stringify(v)!==mine[k]&&asks.push(["receive",k,v])});let used=Date.
now(),called=!0,here=()=>{used=Date.now(),called=!0};for(let s of[Composer.TextChanged,Composer.Submitted,Composer.FocusChanged,App.RouteChanged])s?.Connect(here);let awake=()=>{let is=called||
focused&&Date.now()-used<READS*6e4;return called=!1,is},along=i=>carry&&i>=carry.from&&i<carry.to?[hand[0]-carry.at[0],hand[1]-carry.at[1]]:null,beat=async()=>{let{low,land,...to}=size(),
state=signals.read(),s=JSON.stringify(state),wants=panel.wants(),input={window:me,...to,...land?{land}:{},...awake()?{awake:!0}:{},dpr:DPR,still:App.ReducedMotion(),focused,events:events.
splice(0),asks:asks.splice(0),moments:moments.splice(0),...s===told?{}:{state},...panel.open?{panel:panel.actor(),wants}:quick.Get()!==!1?{panel:{pet:panel.who,quick:!0},wants}:{},
...fresh?{forget:!0,state,kept:{save:kept.save.Get()||void 0,settings:kept.settings.Get()||void 0}}:{}},at=hand,r=await Server.RpcAsync(ID,"beat",input,{server:"local",timeout:10});
if(gone)return;let x=r?.ok?r.json?.data??r.json?.output??r.json:null;if(!x||x.lost){fresh=!0,x||(things=hits=[],draw(),await task.wait(3));return}fresh&&!greeted.Get()&&!kept.settings.
Get()?.pets?.length&&(greeted.Set(!0),panel.toggle("care")),fresh=!1,told=s,x.error&&console.error(x.error),x.fresh&&shelf.forget(),x.pictures&&shelf.take(x.pictures),x.gone&&shelf.
lose(x.gone),x.sound&&play(x.sound);for(let k in x.kept||{})mine[k]=JSON.stringify(x.kept[k]),kept[k].Set(x.kept[k]);lively=x.things||input.events.length?12:lively-1,x.things&&(things=
x.things);let dropped=carry&&!x.carry;glide.news(things.flatMap((q,i)=>q[0]==="p"&&!(i>=x.carry?.[0]&&i<x.carry[1])?[[q[1],q[3],q[4]]]:[])),carry=x.carry?{from:x.carry[0],to:x.carry[1],
at}:null,x.hits&&(hits=x.hits);let moved=box.w!==to.w||box.h!==to.h||box.low!==low;box={...to,low},panel.hear(x),(x.things||x.hits||dropped||moved||x.menu||x.named||x.actor||x.open||
shelf.waits()||Date.now()-drawnAt>LOOK)&&draw(),shelf.tidy()};task.spawn(async()=>{for(;!gone;){let t0=Date.now();try{await beat()}catch(e){console.error(e?.stack||String(e)),await task.
wait(2)}await task.wait(Math.max(.004,(focused&&lively>0?BEAT:REST)-(Date.now()-t0)/1e3))}}),task.spawn(async()=>{for(;!gone;)await task.wait(FRAME),focused&&glide.moving&&Date.now()-
drawnAt>=FRAME*700&&draw()}),ctx.Disposing?.Connect(()=>{gone=!0,Server.RpcAsync(ID,"leave",{window:me},{server:"local"}).catch(()=>{}),shelf.clear()});let half=n=>Math.round(n*DPR)/
DPR,put=(q,i)=>{let[kind,...v]=q,by=along(i),lag=kind==="p"&&!by?glide.behind(v[0]):[0,0];if(by){let n=kind==="p"?2:0;v[n]+=by[0],v[n+1]+=by[1]}else kind==="p"&&(v[2]=half(v[2]+lag[0]),
v[3]=half(v[3]+lag[1]));if(kind==="p"){let[n,id,...place]=v,l=shelf.show(n,id,place,!!by).map(([image,[left,top,w,h,opacity,cut],seen])=>{let look={image,w,h,fit:"fill",opacity:opacity*
seen};return cut?ui.box({key:`${image}`,pin:{left:left+cut[0],top:top+cut[1]},w:cut[2]-cut[0],h:cut[3]-cut[1],clip:!0},[ui.image({...look,pin:{left:-cut[0],top:-cut[1]}})]):ui.image(
{...look,key:`${image}`,pin:{left,top}})});return ui.box({key:`who${n}`,w:0,h:0,pin:{left:0,top:0}},l)}if(kind==="b")return ui.box({pin:{left:v[0],top:v[1]},w:v[2],h:v[3],fill:v[4],
opacity:v[5]});if(kind==="s")return ui.box({pin:{left:v[0],top:v[1]-3},w:v[2],h:v[3]+6,fill:"#fffaf0",border:"#2a2145",radius:4,opacity:v[6]},[ui.col({w:"full",h:"full",align:"cent\
er",justify:"center"},v[4].map(l=>ui.text(l,{size:12,lineHeight:17,color:"#2a2145",weight:v[5]?"semibold":"medium",noWrap:!0})))]);if(kind==="w")return ui.text(v[2],{pin:{left:v[0],
top:v[1]},size:13,weight:"semibold",color:v[3],opacity:v[4],noWrap:!0});if(kind==="d"){let n=2*Math.round(v[2]/2),at=[Math.round(v[0]),Math.round(v[1])],dot=i2=>ui.box({key:`dot${i2}`,
pin:{left:at[0]+n/2-1+5*(i2-1),top:at[1]+n/2-1},w:2,h:2,fill:"#2a2145"});return ui.box({w:0,h:0,pin:{left:0,top:0}},[ui.box({key:"round",pin:{left:at[0],top:at[1]},w:n,h:n,fill:"#f\
ffaf0",border:"#2a2145",radius:n/2}),...[0,1,2].map(dot)])}return null},grips=()=>(held&&!hits.some(q=>q[0]===held[0])?[...hits,held]:hits).map(q=>{let r=held?.[0]===q[0]?held:q,[n,
x,y,w,h]=r,to=type=>e=>{type==="down"&&(held=r),held&&(hand=[x+e.x,y+e.y]);let last=events[events.length-1],it=[type,x+e.x,y+e.y,e.button==="right"?2:e.button==="middle"?1:0];type===
"move"&&last?.[0]==="move"?events[events.length-1]=it:events.push(it),type==="up"&&(held=null),carry&&type==="move"&&draw()},out=e=>{e.entered===!1&&!held&&events.push(["out"])};return ui.
box({key:`grip ${n}`,pin:{left:x,top:y},w,h,onHover:out},[ui.surface({w,h,cursor:"pointer",onPointerDown:to("down"),onPointerMove:to("move"),onPointerUp:to("up")})])}),all=()=>[...things.
map(put).filter(Boolean),...grips()];ctx.AddSlot({id:"over",at:"window.overlay",render:(view,p)=>{changed.Version(),dark=view.dark,slots.all(),window={w:p.width||window.w,h:p.height||
window.h};let l=[];return!onBox()&&!box.low&&box.w===window.w-aside()&&l.push(ui.box({key:"stage",pin:{left:aside(),bottom:0},w:box.w,h:box.h},all())),panel.open&&l.push(panel.render(
{dark,window})),l.length?ui.box({w:"full",h:"full"},l):null}}),ctx.AddSlot({id:"box",at:"composer.before",render:(view,p)=>{changed.Version(),draft=!!p.draft,slots.drew("box");let gap=draft?
12:4;return ui.row({w:"full",h:0,mb:-8,justify:"center"},[ui.surface({key:"ruler",pin:{left:0,right:0,bottom:-gap},h:10,onPointerMove:e=>{e.width>200&&(wide[draft]=e.width)}}),ui.box(
{w:0,h:0},onBox()&&(box.low||box.w<window.w-aside())?[ui.box({pin:{left:-box.w/2,bottom:-gap-box.low},w:box.w,h:box.h},all())]:[])])}}),ctx.AddSlot({id:"side",at:"sidebar.footer",render:()=>(changed.
Version(),slots.drew("side"),null)}),ctx.AddSlot({id:"button",at:"titlebar.end",render:view=>(changed.Version(),quick.Get()!==!1&&panel.button({dark:view.dark})||null)}),task.delay(
1,barAnew),ctx.AddCommand({id:"feed",title:"Feed the mascots",description:"Everybody who is here gets a snack",keywords:"mascot pet snack",slash:{name:"feed"},run:()=>asks.push(["f\
eedAll"])}),ctx.AddCommand({id:"panel",title:"Pixel mascots",description:"Feed them, dress them up, and their settings",keywords:"mascot pet cobble rollo bruno gus moby brick nimbo",
slash:{name:"mascots"},run:()=>panel.toggle()})});
