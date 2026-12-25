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
has(who)||at.delete(who)},behind(who){let q=at.get(who);if(!q)return[0,0];let[x,y]=spot(q);return[x-q.to[0],y-q.to[1]]},get moving(){return moving&&now()-last<took+20}}}var AT_ONCE={enter:"none",exit:"none"},nameOf=(image,seen)=>seen===1?`${image}`:`${image} on its way`;function createShelf(Images,now=Date.now){let files=new Map,there=new Map,lines=new Map,
used=0,waiting=!1,drop=name=>{let p=there.get(name);p&&(Images.Release(p.id),used-=p.size,there.delete(name))},get=name=>{let p=there.get(name);if(p)there.delete(name);else{let file=files.
get(name);if(!file)return null;let id=Images.FromEncoded(Uint8Array.fromBase64(file[2]));if(id==null)return null;p={id,size:file[0]*file[1]*4,ready:!1,from:0,at:0,times:0},used+=p.
size}there.set(name,p);let{status}=Images.State(p.id);return p.ready=status==="loaded",p.failed=status==="failed",p},warm=(p,waited)=>{let t=now();return(!p.ready||!waited&&t-p.at>
100)&&Object.assign(p,{from:t,times:0}),p.at=t,p.ready&&++p.times>2&&t-p.from>=45},stand=(was,to,carried)=>{if(was===to||!(to.length>3))return was;let x=to[0]+(to[2]-was[2])/2,y=to[1]+
to[3]-was[3];return carried||Math.hypot(x-was[0],y-was[1])<90?[x,y,...was.slice(2)]:was};return{take(l){for(let n in l)files.set(n,l[n])},lose:l=>l.forEach(n=>files.delete(String(n))),
has:name=>files.has(name)||there.has(name),still(name){let p=get(name);return p?.ready?p.id:null},show(who,n,place,carried){n=String(n);let l=lines.get(who)||[];lines.set(who,l);let fresh=null;
l.at(-1)?.[0]===n?l.at(-1)[1]=place:l.push(fresh=[n,place]);for(let j=l.length-2;j>0;j--)(!get(l[j][0])||there.get(l[j][0]).failed)&&l.splice(j,1);l.length>6&&l.splice(-2,1);let seen=l.
map(q=>get(q[0])),i=l.length-1,done=seen.map((p,j)=>!!p&&warm(p,l[j]!==fresh));for(;i>0&&!done[i];)i--;return l.splice(0,i),done[i]&&(l[0][2]=!0),(l.length>1||!done[i])&&(waiting=!0),
l.map(([,was,shown],j)=>{let p=seen[i+j],at=stand(was,place,carried);return p&&[p.id,at,j===0&&shown&&p.ready?1:.01]}).filter(Boolean)},waits(){let is=waiting;return waiting=!1,is},
tidy(){for(let name of[...there.keys()]){if(used<48e6)break;drop(name)}},forget:()=>files.clear(),clear(){files.clear(),lines.clear();for(let name of[...there.keys()])drop(name)}}}function createSlots(now=Date.now){let there=new Map;return{news(){for(let[name,late]of there)late||there.set(name,[now(),0])},drew:name=>void there.set(name,null),all(){for(let[name,
late]of there)late&&++late[1]>1&&now()-late[0]>400&&there.delete(name)},has:name=>there.has(name)}}var WORDS={found:"You found a secret: {name}",badge:"Achievement: {name}",snack:"I got a snack: {name}",level:"Level {n}!",levelCoins:"Level {n}! Coins for you: {coins}",coin:"A co\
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
s",brings_snacks:"snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var AWAY="Nobody is out, and nothing runs. /mascots brings you back here.",PAD=16,STAGE=184,ROOM=1420,CELL=3,LOW=9*CELL,INK="#17132b",TABS=["care","looks","finds","settings"],RACKS=[
"head","neck","hand","full","colours"],KINDS=["games","cosy","pranks","yours"],GROWS={small:.5,compact:.75,medium:1,large:1.5,huge:2},NAMES={care:"Care",looks:"Outfits",finds:"Find\
s",settings:"Settings",games:"Games",cosy:"Cosy",pranks:"Pranks",yours:"Your own"},GROUPS=["who","where","does","sound","progress","app"],PLACES=[["box","Message box"],["beside","B\
eside the message box"],["ceiling","Under the title"]];function createPanel({ui:ui2,shelf,ask,onChange,quick,menu:tray}){let pulled=null,across=440,open=!1,sliding=null,dragged=!1,
menu=null,about=null,onStage=null,wear=null,none=new Set,sizes=new Map,broad=1200,missing=new Set,see={pet:"",tab:"care",rack:"head",kind:"",finds:"secrets",group:"who",trying:null,
cue:null,page:0,sure:""},look=change=>{Object.assign(see,change),onChange()},act=(what,opts)=>look({cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),show=(play,...a)=>{if(ask(...a),broad-
across<ROOM)open=!1;else if(play)return act(...play);onChange()},dark=!0,p=null,say2=(text,more)=>ui2.text(String(text),{size:13,lineHeight:18,color:"text-strong",wrap:!0,...more}),
dim=(text,more)=>say2(text,{size:12,lineHeight:17,color:"text-base",...more}),col=(children,more)=>ui2.col({gap:8,w:"full",...more},children.filter(Boolean)),row=(children,more)=>ui2.
row({gap:8,align:"center",...more},children.filter(Boolean)),has=name=>sizes.has(name)?!0:(none.has(name)||missing.add(name),!1),drawn=(name,f)=>has(name)?(name=`${Math.max(1,Math.
min(8,Math.ceil(f*2)))}:${name}`,shelf.has(name)?shelf.still(name):(missing.add(name),null)):null,fitOf=(name,w,h)=>{if(!has(name))return 1/0;let f=Math.min(w/sizes.get(name)[0],h/
sizes.get(name)[1]);return f<1?f:Math.floor(f*2)/2},pic=(name,w,h,k=0,align="end")=>{let inside=null;if(has(name)){let[a,b]=sizes.get(name),f=Math.min(k||1/0,fitOf(name,w,h)),image=drawn(
name,f);image!=null&&(inside=ui2.image({image,w:a*f,h:b*f,fit:"fill"}))}return ui2.box({w,h,align,justify:"center",shrink:!1},inside?[inside]:[])},portrait=(where,name,w,h,sit=1)=>{
let n=name,size=null;if(has(name)){let f=fitOf(name,w,h);size=sizes.get(name).map(v=>v*f),n=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}:${name}`,shelf.has(n)||missing.add(n)}let l=none.
has(name)?[]:shelf.show(where,n,size);return ui2.box({w,h,shrink:!1},l.map(([image,[a,b],opacity])=>ui2.image({key:`${image}`,image,w:a,h:b,fit:"fill",opacity,pin:{left:(w-a)/2,top:(h-
b)*sit}})))},pixels=(text,k,colour,edge="-",more)=>{let name=`text ${colour} ${edge} ${text}`,image=drawn(name,k),[w,h]=sizes.get(name)||[];return image!=null?ui2.image({image,w:w*
k,h:h*k,fit:"fill",label:text,...more}):say2(text,{weight:"bold",...more})},named=(where,text,k,colour,edge="-")=>{let name=`text ${colour} ${edge} ${text}`;if(!has(name))return pixels(
text,k,colour,edge);let[w,h]=sizes.get(name).map(v=>v*k),n=`${Math.ceil(k*2)}:${name}`;return shelf.has(n)||missing.add(n),ui2.box({w,h,shrink:!1,label:text},shelf.show(where,n,[w,
h]).map(([image,[a,b],opacity])=>ui2.image({key:`${image}`,image,w:a,h:b,fit:"fill",opacity,pin:{left:0,top:0}})))},heading=text=>pixels(text,1.5,dark?"#f2f2f2":"#1c1c1c"),coin=()=>{
let image=drawn("coin",1.5);return image!=null?ui2.image({image,w:13.5,h:13.5,fit:"fill"}):ui2.box({w:13.5,h:13.5})},price=n=>row([coin(),say2(n,{weight:"semibold"})],{gap:5}),press=(key,text,run,{
variant="soft",children,...more}={})=>ui2.row({key,role:"button",label:text,h:32,px:variant==="link"?8:12,...variant==="link"?{mr:-8}:{},gap:6,align:"center",justify:"center",shrink:!1,
radius:4,cursor:"pointer",...variant==="primary"?{fill:"accent",hover:"accent-hover"}:variant==="link"||variant==="bare"?{hover:"surface-hover"}:{fill:"surface-1",hover:"surface-3",
press:"surface-press"},onPress:run,...more},children||[say2(text,{noWrap:!0,weight:variant==="soft"?"regular":"medium",color:variant==="primary"?"#ffffff":variant==="link"?"accent":
"text-strong"})]),kinds=(id,list,now,pick)=>ui2.col({key:`kinds ${id}`,w:"full",shrink:!1},[ui2.box({key:"line",pin:{left:0,right:0,bottom:0},h:1,fill:"border-weak"}),ui2.row({key:"\
tabs",wrap:!0,w:"full"},list.map(([k,name])=>ui2.col({key:`${id}-${k}`,role:"tab",label:name,h:32,mr:16,justify:"between",shrink:!1,cursor:"pointer",onPress:()=>pick(k)},[ui2.box({
h:30,align:"center"},[say2(name,{noWrap:!0,color:k===now?"text-strong":"text-base",weight:k===now?"medium":"regular"})]),ui2.box({w:"full",h:2,...k===now?{fill:"accent"}:{}})])))]),
answers=(id,list,now,pick)=>ui2.row({key:`answers ${id}`,w:"full",radius:4,fill:"surface-1"},list.map(([k,name])=>ui2.box({key:`${id}-${k}`,role:"button",label:name,h:32,px:6,grow:1,
align:"center",justify:"center",radius:4,cursor:"pointer",...k===now?{fill:"accent-subtle",border:"accent"}:{hover:"surface-2",press:"surface-press"},onPress:()=>pick(k)},[say2(name,
{noWrap:!0,weight:k===now?"medium":"regular"})]))),cards=(list,most)=>{let n=across<400?most-1:most,wide=Math.floor((across-2*PAD-8*(n-1))/n);return ui2.row({wrap:!0,gap:8,w:"full"},
list.map(f=>f(wide)))},card=(key,label,onPress,children,{wide,h,on,rare}={})=>ui2.col({key,role:"button",label,w:wide,h,px:4,pt:8,pb:8,gap:4,align:"center",justify:"end",radius:4,clip:!0,
cursor:"pointer",fill:on?"accent-subtle":"surface-1",hover:on?"surface-3":"surface-2",press:"surface-press",border:on?"accent":"border-weak",borderWidth:on?2:1,onPress},[...children.
filter(Boolean),ui2.box({key:"edge",pin:{left:0,right:0,bottom:0},h:3,fill:rare||(on?"accent":"border-weak")})]),small=text=>say2(text,{size:12,lineHeight:16,textAlign:"center",maxLines:2,
w:"full"}),bar=(part2,w,colour="accent")=>ui2.box({w,h:6,fill:"surface-2"},[ui2.box({w:Math.max(0,Math.round((typeof w=="number"?w:across-120)*Math.min(1,part2))),h:6,fill:colour})]),
looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,PAW=["..##.##..","..##.##..","##.....##","##.###.##","..#####..",".#######.",".#######.","..##.##.."],ICON={close:["#.....#","\
.#...#.","..#.#..","...#...","..#.#..",".#...#.","#.....#"],sound:["...#...","..##..#","####.#.","####.#.","####.#.","..##..#","...#..."],mute:["...#...","..##...","####.#.","####.\
.#","####.#.","..##...","...#..."],sun:["...#...",".#...#.","..###..","#.###.#","..###..",".#...#.","...#..."],moon:["..###..",".##....","##.....","##.....","##....#",".#####.","..\
###.."]},dots=(lines,fill,at=0)=>lines.flatMap((l,y)=>[...l].map((c,x)=>c==="#"&&ui2.box({key:`${x} ${y}`,pin:{left:at+x*2,top:at+y*2},w:2,h:2,fill})).filter(Boolean)),icon=(key,name,label,run,lit)=>ui2.
box({key,role:"button",label,help:label,w:32,h:32,radius:4,fill:lit?"#ffc04d":`${INK}b0`,hover:lit?"#ffd27d":INK,cursor:"pointer",onPress:run},dots(ICON[name],lit?INK:"#ffffff",9)),
landOf=()=>{let[w,h]=[Math.ceil(across/CELL),Math.ceil(STAGE/CELL)];return[`land ${w} ${h} ${dark?"dark":"light"}`,w,h]},stage=()=>{let[land,w,h]=landOf(),image=drawn(land,CELL),rests=menu&&
menu.settings.quiet!=="off",l=[ui2.box({key:"sky",pin:{left:0,top:0},w:across,h:STAGE,fill:dark?"#251f49":"#a3d0ef"})];if(image!=null&&l.push(ui2.image({key:"land",image,pin:{left:0,
top:0},w:w*CELL,h:h*CELL,fit:"fill"})),p&&onStage){let[n,...place]=onStage,k=3,poses=shelf.show("actor",n,place);poses.length&&l.push(ui2.box({key:"shadow",pin:{left:across/2-27,top:STAGE-
LOW+9},w:54,h:6,fill:"#00000033"}),...poses.map(([image2,[W,H,fx,fy],opacity])=>ui2.image({key:`actor ${image2}`,image:image2,pin:{left:Math.round(across/2-fx*k),top:STAGE-LOW+14-fy*
k},w:W*k,h:H*k,fit:"fill",opacity})),ui2.box({key:"tap",role:"button",label:`Say hello to ${p.name}`,pin:{left:across/2-60,top:48},w:120,h:STAGE-56,cursor:"pointer",onPress:()=>(ask(
"tap"),ask("hello",p.id))}))}return l.push(ui2.col({key:"plate",pin:{left:PAD,top:12},gap:5},p?[named("name",p.name,2,"#ffffff",INK),ui2.box({w:108,h:8,fill:`${INK}99`},[ui2.box({w:Math.
round(108*(p.part||0)),h:6,fill:"#ffc04d"})]),p.level&&named("level",`Level ${p.level}`,1.25,"#ffffff",INK)].filter(Boolean):[pixels("Who moves in first?",2,"#ffffff",INK)]),ui2.row(
{key:"tools",pin:{right:12,top:12},gap:6,align:"center"},[menu&&p&&ui2.row({h:32,px:10,gap:7,align:"center",radius:4,fill:`${INK}b0`,label:`${menu.coins} coins`},[coin(),pixels(menu.
coins,1.5,"#ffffff")]),menu&&p&&icon("moon",rests?"moon":"sun",rests?"They sit still. Let them walk again":"They walk about. Let them sit still",()=>ask("set",{quiet:rests?"off":"c\
alm"}),rests),menu&&p&&icon("sound",menu.settings.sound?"sound":"mute",menu.settings.sound?"Turn sounds off":"Turn sounds on",()=>ask("set",{sound:!menu.settings.sound})),icon("clo\
se","close","Close",()=>(open=!1,look({})))].filter(Boolean))),ui2.box({key:"stage",w:across,h:STAGE,clip:!0,shrink:!1},l)},who=()=>ui2.row({key:"who",px:PAD,pt:10,gap:6,align:"end",
shrink:!1,wrap:!0},[...menu.pets.map(x=>ui2.box({key:x.id,role:"button",label:x.name,h:50,w:50,align:"center",justify:"center",cursor:"pointer",radius:4,clip:!0,hover:x===p?"surfac\
e-3":"surface-1",press:"surface-press",...x===p?{fill:"accent-subtle"}:{},onPress:()=>look({pet:x.id,trying:null,page:0})},[portrait(`row ${x.id}`,looksOf(x),44,42),x===p&&ui2.box(
{key:"edge",pin:{left:0,right:0,bottom:0},h:3,fill:"accent"})].filter(Boolean))),...menu.others.length&&menu.settings.on?[press("more","+",()=>look({tab:"settings",group:"who",page:0}),
{w:34,h:50,px:0,fill:void 0,hover:"surface-1"})]:[]]),tabName=(id,on)=>pixels(NAMES[id],1.5,on?dark?"#ffffff":"#111111":dark?"#a0a0a0":"#6a6a6a"),tabs=()=>ui2.col({key:"tabs",w:across,
shrink:!1,pt:10},[ui2.row({px:PAD-8,gap:2},TABS.map(id=>ui2.col({key:id,role:"tab",label:NAMES[id],cursor:"pointer",gap:5,px:8,pt:6,hover:"surface-1",press:"surface-press",onPress:()=>look(
{tab:id,trying:null,page:0,sure:""})},[tabName(id,see.tab===id),ui2.box({w:"full",h:3,fill:see.tab===id?"accent":"bg-base"})]))),ui2.box({w:"full",h:1,fill:"border-weak"})]),tryOn=(type,x)=>look(
{trying:see.trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),tryingOf=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&x.price):null,offer=x=>ui2.
row({key:"offer",px:PAD,py:12,gap:8,align:"center",shrink:!1,fill:"surface-1",border:"border-weak"},[ui2.col({grow:1,minW:0},[say2(x.name,{weight:"semibold"}),dim(x.about)]),press(
"not-now",see.trying.type==="foods"?"Not now":"Take off",()=>look({trying:null}),{fill:"surface-2",hover:"surface-3"}),x.price>menu.coins?dim(`${x.price-menu.coins} coins short`):press(
"buy",`Buy for ${x.price} coins`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(type==="wear"?"put":"colour",p.id,x.id),see.trying=null,type!=="foods"?act(
"party"):onChange()},{variant:"primary",children:[say2("Buy",{color:"#ffffff",weight:"medium"}),coin(),say2(x.price,{color:"#ffffff",weight:"semibold"})]})]),part=(list,most)=>{let n=Math.
ceil(list.length/most),at=Math.min(see.page,n-1);return[list.slice(at*most,(at+1)*most),n>1&&kinds("page",Array.from({length:n},(_,i)=>[i,`${i*most+1} to ${Math.min(list.length,(i+
1)*most)}`]),at,i=>look({page:i}))]},care=()=>{let list=KINDS.filter(k=>menu.scenes.some(s=>s[2]===k)),kind=list.includes(see.kind)?see.kind:list[0];return[col([row([heading("Snack\
s"),dim("Finished answers earn more")],{justify:"between",w:"full"}),cards(p.foods.map(f=>wide=>card(`food-${f.id}`,f.price?`${f.name}, ${f.price} coins`:`${f.name}, ${f.left} left`,
()=>{if(f.price)return tryOn("foods",f);f.left&&show(f.play,"feed",p.id,f.id)},[pic(`thing ${p.id} ${f.id}`,40,48,0,"center"),small(f.name),f.price?price(f.price):ui2.box({key:"lef\
t",pin:{right:8,top:6}},[dim(f.left)])],{wide,h:106,rare:f.rare,on:see.trying?.id===f.id})),4)]),col([named("with",`With ${p.name}`,1.5,dark?"#f2f2f2":"#1c1c1c"),row([press("fetch",
"Bring me something",()=>show(null,"fetch",p.id)),press("trick","Show a trick",()=>show(["moment"],"trick",p.id)),...p.acts.map(([id,name,play])=>press(`act-${id}`,name,()=>show([play],
"act",p.id,id))),press("ball",say(menu.ball?"ballAway":"playBall"),()=>show(menu.ball?null:["kick"],"ball",p.id))],{wrap:!0}),dim(p.mood)]),list.length&&col([row([heading("All toge\
ther"),press("any","Surprise me",()=>show(null,"scene",menu.scenes[Math.floor(Math.random()*menu.scenes.length)][0],p.id),{variant:"link",h:24})],{justify:"between",w:"full"}),kinds(
"kind",list.map(k=>[k,NAMES[k]]),kind,k=>look({kind:k})),row(menu.scenes.filter(s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show(null,"scene",id,p.id))),{wrap:!0})])]},
looks=()=>{let racks=RACKS.filter(k2=>k2==="colours"?p.colours.length:p.wear.some(x=>x.rack===k2)),rack=racks.includes(see.rack)?see.rack:racks[0],type=rack==="colours"?"colours":"\
wear",[list,more]=part(type==="colours"?p.colours:p.wear.filter(x=>x.rack===rack),16),nameOf=x=>type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,
k=Math.min(...list.map(x=>fitOf(nameOf(x),88,76)));return[kinds("rack",racks.map(r=>[r,r==="colours"?"Colours":p.racks[r]]),rack,r=>look({rack:r,trying:null,page:0})),dim(menu.settings.
unlocked?"A hat, a scarf and more can go together.":"Click something to try it on. You pay only to keep it."),cards(list.map(x=>wide=>card(`${type}-${x.id}`,x.price?`Try on ${x.name}\
, ${x.price} coins`:x.name,()=>{if(x.price)return tryOn(type,x);ask(type==="wear"?"put":"colour",p.id,x.id),look({trying:null})},[pic(nameOf(x),88,82,Number.isFinite(k)?k:0,"center"),
small(x.name),x.price?price(x.price):dim(x.on?"Wears it":"Yours")],{wide,h:146,rare:x.rare,on:see.trying?see.trying.id===x.id:!!x.on})),4),more]},finds=()=>{let found=p.secrets.filter(
x=>x.found).length,got=p.badges.filter(x=>x.got).length,kind=see.finds,[have,all]=kind==="secrets"?[found,p.secrets.length]:[got,p.badges.length],item=(key,left,name,more2,right)=>col(
[ui2.row({gap:12,align:"center",w:"full",py:8},[left,ui2.col({grow:1,minW:0,gap:2},[say2(name,{weight:"semibold"}),...more2]),...right?[right]:[]]),ui2.box({w:"full",h:1,fill:"bord\
er-weak"})],{key,gap:0}),[list,more]=part(kind==="secrets"?[...p.secrets].sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/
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
snacks",brings_tricks:"tricks",brings_mascots:"mascots",forget:"Everybody back home",forgetHelp:"After you dragged them around",forgetDo:"Send"},other={};var say=(k,v={})=>(other[k]??WORDS[k]??k).replace(/\{(\w+)\}/g,(_,n)=>v[n]??"");var PAD=16,STAGE=184,ROOM=1420,CELL=3,LOW=9*CELL,INK="#17132b",TABS=["care","looks","finds","settings"],RACKS=["head","neck","hand","full","colours"],KINDS=["games","cosy","pranks",
"yours"],GROWS={small:.5,compact:.75,medium:1,large:1.5,huge:2},NAMES={care:"Care",looks:"Outfits",finds:"Finds",settings:"Settings",games:"Games",cosy:"Cosy",pranks:"Pranks",yours:"\
Your own"},GROUPS=["who","where","does","sound","snacks","app"],PLACES=[["box","Message box"],["beside","Beside the message box"],["ceiling","Under the title"]];function createPanel({
ui:ui2,shelf,ask,onChange,quick,menu:tray}){let pulled=null,across=440,open=!1,sliding=null,dragged=!1,menu=null,about=null,onStage=null,wear=null,none=new Set,sizes=new Map,broad=1200,
missing=new Set,see={pet:"",tab:"care",rack:"head",kind:"",finds:"secrets",group:"who",trying:null,cue:null,page:0,sure:""},look=change=>{Object.assign(see,change),onChange()},act=(what,opts)=>look(
{cue:[(see.cue?.[0]||0)+1,what,opts||{}]}),show=(play,...a)=>{if(ask(...a),broad-across<ROOM)open=!1;else if(play)return act(...play);onChange()},dark=!0,p=null,say2=(text,more)=>ui2.
text(String(text),{size:13,lineHeight:18,color:"text-strong",wrap:!0,...more}),dim=(text,more)=>say2(text,{size:12,lineHeight:17,color:"text-base",...more}),col=(children,more)=>ui2.
col({gap:8,w:"full",...more},children.filter(Boolean)),row=(children,more)=>ui2.row({gap:8,align:"center",...more},children.filter(Boolean)),has=name=>sizes.has(name)?!0:(none.has(
name)||missing.add(name),!1),drawn=(name,f)=>has(name)?(name=`${Math.max(1,Math.min(8,Math.ceil(f*2)))}:${name}`,shelf.has(name)?shelf.still(name):(missing.add(name),null)):null,fitOf=(name,w,h)=>{
if(!has(name))return 1/0;let f=Math.min(w/sizes.get(name)[0],h/sizes.get(name)[1]);return f<1?f:Math.floor(f*2)/2},pic=(name,w,h,k=0,align="end")=>{let inside=null;if(has(name)){let[
a,b]=sizes.get(name),f=Math.min(k||1/0,fitOf(name,w,h)),image=drawn(name,f);image!=null&&(inside=ui2.image({image,w:a*f,h:b*f,fit:"fill"}))}return ui2.box({w,h,align,justify:"cente\
r",shrink:!1},inside?[inside]:[])},portrait=(where,name,w,h,sit=1)=>{let n=name,size=null;if(has(name)){let f=fitOf(name,w,h);size=sizes.get(name).map(v=>v*f),n=`${Math.max(1,Math.
min(8,Math.ceil(f*2)))}:${name}`,shelf.has(n)||missing.add(n)}let l=none.has(name)?[]:shelf.show(where,n,size);return ui2.box({w,h,shrink:!1},l.map(([image,[a,b],opacity])=>ui2.image(
{key:nameOf(image,opacity),...AT_ONCE,image,w:a,h:b,fit:"fill",opacity,pin:{left:(w-a)/2,top:(h-b)*sit}})))},pixels=(text,k,colour,edge="-",more)=>{let name=`text ${colour} ${edge}\
 ${text}`,image=drawn(name,k),[w,h]=sizes.get(name)||[];return image!=null?ui2.image({image,w:w*k,h:h*k,fit:"fill",label:text,...more}):say2(text,{weight:"bold",...more})},named=(where,text,k,colour,edge="\
-")=>{let name=`text ${colour} ${edge} ${text}`;if(!has(name))return pixels(text,k,colour,edge);let[w,h]=sizes.get(name).map(v=>v*k),n=`${Math.ceil(k*2)}:${name}`;return shelf.has(
n)||missing.add(n),ui2.box({w,h,shrink:!1,label:text},shelf.show(where,n,[w,h]).map(([image,[a,b],opacity])=>ui2.image({key:nameOf(image,opacity),...AT_ONCE,image,w:a,h:b,fit:"fill",
opacity,pin:{left:0,top:0}})))},heading=text=>pixels(text,1.5,dark?"#f2f2f2":"#1c1c1c"),coin=()=>{let image=drawn("coin",1.5);return image!=null?ui2.image({image,w:13.5,h:13.5,fit:"\
fill"}):ui2.box({w:13.5,h:13.5})},price=n=>row([coin(),say2(n,{weight:"semibold"})],{gap:5}),press=(key,text,run,{variant="soft",children,...more}={})=>ui2.row({key,role:"button",label:text,
h:32,px:variant==="link"?8:12,...variant==="link"?{mr:-8}:{},gap:6,align:"center",justify:"center",shrink:!1,radius:4,cursor:"pointer",...variant==="primary"?{fill:"accent",hover:"\
accent-hover"}:variant==="link"||variant==="bare"?{hover:"surface-hover"}:{fill:"surface-1",hover:"surface-3",press:"surface-press"},onPress:run,...more},children||[say2(text,{noWrap:!0,
weight:variant==="soft"?"regular":"medium",color:variant==="primary"?"#ffffff":variant==="link"?"accent":"text-strong"})]),kinds=(id,list,now,pick)=>ui2.col({key:`kinds ${id}`,w:"f\
ull",shrink:!1},[ui2.box({key:"line",pin:{left:0,right:0,bottom:0},h:1,fill:"border-weak"}),ui2.row({key:"tabs",wrap:!0,w:"full"},list.map(([k,name])=>ui2.col({key:`${id}-${k}`,role:"\
tab",label:name,h:32,mr:16,justify:"between",shrink:!1,cursor:"pointer",onPress:()=>pick(k)},[ui2.box({h:30,align:"center"},[say2(name,{noWrap:!0,color:k===now?"text-strong":"text-\
base",weight:k===now?"medium":"regular"})]),ui2.box({w:"full",h:2,...k===now?{fill:"accent"}:{}})])))]),answers=(id,list,now,pick)=>ui2.row({key:`answers ${id}`,w:"full",radius:4,fill:"\
surface-1"},list.map(([k,name])=>ui2.box({key:`${id}-${k}`,role:"button",label:name,h:32,px:6,grow:1,align:"center",justify:"center",radius:4,cursor:"pointer",...k===now?{fill:"acc\
ent-subtle",border:"accent"}:{hover:"surface-2",press:"surface-press"},onPress:()=>pick(k)},[say2(name,{noWrap:!0,weight:k===now?"medium":"regular"})]))),cards=(list,most)=>{let n=across<
400?most-1:most,wide=Math.floor((across-2*PAD-8*(n-1))/n);return ui2.row({wrap:!0,gap:8,w:"full"},list.map(f=>f(wide)))},card=(key,label,onPress,children,{wide,h,on,rare}={})=>ui2.
col({key,role:"button",label,w:wide,h,px:4,pt:8,pb:8,gap:4,align:"center",justify:"end",radius:4,clip:!0,cursor:"pointer",fill:on?"accent-subtle":"surface-1",hover:on?"surface-3":"\
surface-2",press:"surface-press",border:on?"accent":"border-weak",borderWidth:on?2:1,onPress},[...children.filter(Boolean),ui2.box({key:"edge",pin:{left:0,right:0,bottom:0},h:3,fill:rare||
(on?"accent":"border-weak")})]),small=text=>say2(text,{size:12,lineHeight:16,textAlign:"center",maxLines:2,w:"full"}),bar=(part2,w,colour="accent")=>ui2.box({w,h:6,fill:"surface-2"},
[ui2.box({w:Math.max(0,Math.round((typeof w=="number"?w:across-120)*Math.min(1,part2))),h:6,fill:colour})]),looksOf=x=>`wear ${x.id} ${x.looks[0]} ${x.looks[1]}`,PAW=["..##.##..","\
..##.##..","##.....##","##.###.##","..#####..",".#######.",".#######.","..##.##.."],ICON={close:["#.....#",".#...#.","..#.#..","...#...","..#.#..",".#...#.","#.....#"],sound:["...#\
...","..##..#","####.#.","####.#.","####.#.","..##..#","...#..."],mute:["...#...","..##...","####.#.","####..#","####.#.","..##...","...#..."],sun:["...#...",".#...#.","..###..","#\
.###.#","..###..",".#...#.","...#..."],moon:["..###..",".##....","##.....","##.....","##....#",".#####.","..###.."]},dots=(lines,fill,at=0)=>lines.flatMap((l,y)=>[...l].map((c,x)=>c===
"#"&&ui2.box({key:`${x} ${y}`,pin:{left:at+x*2,top:at+y*2},w:2,h:2,fill})).filter(Boolean)),icon=(key,name,label,run,lit)=>ui2.box({key,role:"button",label,help:label,w:32,h:32,radius:4,
fill:lit?"#ffc04d":`${INK}b0`,hover:lit?"#ffd27d":INK,cursor:"pointer",onPress:run},dots(ICON[name],lit?INK:"#ffffff",9)),landOf=()=>{let[w,h]=[Math.ceil(across/CELL),Math.ceil(STAGE/
CELL)];return[`land ${w} ${h} ${dark?"dark":"light"}`,w,h]},stage=()=>{let[land,w,h]=landOf(),image=drawn(land,CELL),rests=menu&&menu.settings.quiet!=="off",l=[ui2.box({key:"sky",pin:{
left:0,top:0},w:across,h:STAGE,fill:dark?"#251f49":"#a3d0ef"})];if(image!=null&&l.push(ui2.image({key:"land",image,pin:{left:0,top:0},w:w*CELL,h:h*CELL,fit:"fill"})),p&&onStage){let[
n,...place]=onStage,k=3,poses=shelf.show("actor",n,place);poses.length&&l.push(ui2.box({key:"shadow",pin:{left:across/2-27,top:STAGE-LOW+9},w:54,h:6,fill:"#00000033"}),...poses.map(
([image2,[W,H,fx,fy],opacity])=>ui2.image({key:`actor ${nameOf(image2,opacity)}`,...AT_ONCE,image:image2,pin:{left:Math.round(across/2-fx*k),top:STAGE-LOW+14-fy*k},w:W*k,h:H*k,fit:"\
fill",opacity})),ui2.box({key:"tap",role:"button",label:`Say hello to ${p.name}`,pin:{left:across/2-60,top:48},w:120,h:STAGE-56,cursor:"pointer",onPress:()=>(ask("tap"),ask("hello",
p.id))}))}return l.push(ui2.col({key:"plate",pin:{left:PAD,top:12},gap:5},p?[named("name",p.name,2,"#ffffff",INK),ui2.box({w:108,h:8,fill:`${INK}99`},[ui2.box({w:Math.round(108*(p.
part||0)),h:6,fill:"#ffc04d"})]),p.level&&named("level",`Level ${p.level}`,1.25,"#ffffff",INK)].filter(Boolean):[pixels("Who moves in first?",2,"#ffffff",INK)]),ui2.row({key:"tools",
pin:{right:12,top:12},gap:6,align:"center"},[menu&&p&&ui2.row({h:32,px:10,gap:7,align:"center",radius:4,fill:`${INK}b0`,label:`${menu.coins} coins`},[coin(),pixels(menu.coins,1.5,"\
#ffffff")]),menu&&p&&icon("moon",rests?"moon":"sun",rests?"They sit still. Let them walk again":"They walk about. Let them sit still",()=>ask("set",{quiet:rests?"off":"calm"}),rests),
menu&&p&&icon("sound",menu.settings.sound?"sound":"mute",menu.settings.sound?"Turn sounds off":"Turn sounds on",()=>ask("set",{sound:!menu.settings.sound})),icon("close","close","C\
lose",()=>(open=!1,look({})))].filter(Boolean))),ui2.box({key:"stage",w:across,h:STAGE,clip:!0,shrink:!1},l)},who=()=>ui2.row({key:"who",px:PAD,pt:10,gap:6,align:"end",shrink:!1,wrap:!0},
[...menu.pets.map(x=>ui2.box({key:x.id,role:"button",label:x.name,h:50,w:50,align:"center",justify:"center",cursor:"pointer",radius:4,clip:!0,hover:x===p?"surface-3":"surface-1",press:"\
surface-press",...x===p?{fill:"accent-subtle"}:{},onPress:()=>look({pet:x.id,trying:null,page:0})},[portrait(`row ${x.id}`,looksOf(x),44,42),x===p&&ui2.box({key:"edge",pin:{left:0,
right:0,bottom:0},h:3,fill:"accent"})].filter(Boolean))),...menu.others.length?[press("more","+",()=>look({tab:"settings",group:"who",page:0}),{w:34,h:50,px:0,fill:void 0,hover:"su\
rface-1"})]:[]]),tabName=(id,on)=>pixels(NAMES[id],1.5,on?dark?"#ffffff":"#111111":dark?"#a0a0a0":"#6a6a6a"),tabs=()=>ui2.col({key:"tabs",w:across,shrink:!1,pt:10},[ui2.row({px:PAD-
8,gap:2},TABS.map(id=>ui2.col({key:id,role:"tab",label:NAMES[id],cursor:"pointer",gap:5,px:8,pt:6,hover:"surface-1",press:"surface-press",onPress:()=>look({tab:id,trying:null,page:0,
sure:""})},[tabName(id,see.tab===id),ui2.box({w:"full",h:3,fill:see.tab===id?"accent":"bg-base"})]))),ui2.box({w:"full",h:1,fill:"border-weak"})]),tryOn=(type,x)=>look({trying:see.
trying?.id===x.id?null:{pet:p.id,type,id:x.id}}),tryingOf=()=>p?.foods&&see.trying?.pet===p.id?p[see.trying.type].find(x=>x.id===see.trying.id&&x.price):null,offer=x=>ui2.row({key:"\
offer",px:PAD,py:12,gap:8,align:"center",shrink:!1,fill:"surface-1",border:"border-weak"},[ui2.col({grow:1,minW:0},[say2(x.name,{weight:"semibold"}),dim(x.about)]),press("not-now",
see.trying.type==="foods"?"Not now":"Take off",()=>look({trying:null}),{fill:"surface-2",hover:"surface-3"}),x.price>menu.coins?dim(`${x.price-menu.coins} coins short`):press("buy",
`Buy for ${x.price} coins`,()=>{let{type}=see.trying;ask("buy",p.id,type,x.id),type!=="foods"&&ask(type==="wear"?"put":"colour",p.id,x.id),see.trying=null,type!=="foods"?act("party"):
onChange()},{variant:"primary",children:[say2("Buy",{color:"#ffffff",weight:"medium"}),coin(),say2(x.price,{color:"#ffffff",weight:"semibold"})]})]),part=(list,most)=>{let n=Math.ceil(
list.length/most),at=Math.min(see.page,n-1);return[list.slice(at*most,(at+1)*most),n>1&&kinds("page",Array.from({length:n},(_,i)=>[i,`${i*most+1} to ${Math.min(list.length,(i+1)*most)}`]),
at,i=>look({page:i}))]},care=()=>{let list=KINDS.filter(k=>menu.scenes.some(s=>s[2]===k)),kind=list.includes(see.kind)?see.kind:list[0];return[col([row([heading("Snacks"),dim("Fini\
shed answers earn more")],{justify:"between",w:"full"}),cards(p.foods.map(f=>wide=>card(`food-${f.id}`,f.price?`${f.name}, ${f.price} coins`:`${f.name}, ${f.left} left`,()=>{if(f.price)
return tryOn("foods",f);f.left&&show(f.play,"feed",p.id,f.id)},[pic(`thing ${p.id} ${f.id}`,40,48,0,"center"),small(f.name),f.price?price(f.price):ui2.box({key:"left",pin:{right:8,
top:6}},[dim(f.left)])],{wide,h:106,rare:f.rare,on:see.trying?.id===f.id})),4)]),col([named("with",`With ${p.name}`,1.5,dark?"#f2f2f2":"#1c1c1c"),row([press("fetch","Bring me somet\
hing",()=>show(null,"fetch",p.id)),press("trick","Show a trick",()=>show(["moment"],"trick",p.id)),...p.acts.map(([id,name,play])=>press(`act-${id}`,name,()=>show([play],"act",p.id,
id))),press("ball",say(menu.ball?"ballAway":"playBall"),()=>show(menu.ball?null:["kick"],"ball",p.id))],{wrap:!0}),dim(p.mood)]),list.length&&col([row([heading("All together"),press(
"any","Surprise me",()=>show(null,"scene",menu.scenes[Math.floor(Math.random()*menu.scenes.length)][0],p.id),{variant:"link",h:24})],{justify:"between",w:"full"}),kinds("kind",list.
map(k=>[k,NAMES[k]]),kind,k=>look({kind:k})),row(menu.scenes.filter(s=>s[2]===kind).map(([id,name])=>press(`scene-${id}`,name,()=>show(null,"scene",id,p.id))),{wrap:!0})])]},looks=()=>{
let racks=RACKS.filter(k2=>k2==="colours"?p.colours.length:p.wear.some(x=>x.rack===k2)),rack=racks.includes(see.rack)?see.rack:racks[0],type=rack==="colours"?"colours":"wear",[list,
more]=part(type==="colours"?p.colours:p.wear.filter(x=>x.rack===rack),16),nameOf2=x=>type==="wear"?`wear ${p.id} ${x.alone} ${p.looks[1]}`:`wear ${p.id} ${p.plain} ${x.id}`,k=Math.
min(...list.map(x=>fitOf(nameOf2(x),88,76)));return[kinds("rack",racks.map(r=>[r,r==="colours"?"Colours":p.racks[r]]),rack,r=>look({rack:r,trying:null,page:0})),dim(menu.settings.unlocked?
"A hat, a scarf and more can go together.":"Click something to try it on. You pay only to keep it."),cards(list.map(x=>wide=>card(`${type}-${x.id}`,x.price?`Try on ${x.name}, ${x.price}\
 coins`:x.name,()=>{if(x.price)return tryOn(type,x);ask(type==="wear"?"put":"colour",p.id,x.id),look({trying:null})},[pic(nameOf2(x),88,82,Number.isFinite(k)?k:0,"center"),small(x.
name),x.price?price(x.price):dim(x.on?"Wears it":"Yours")],{wide,h:146,rare:x.rare,on:see.trying?see.trying.id===x.id:!!x.on})),4),more]},finds=()=>{let found=p.secrets.filter(x=>x.
found).length,got=p.badges.filter(x=>x.got).length,kind=see.finds,[have,all]=kind==="secrets"?[found,p.secrets.length]:[got,p.badges.length],item=(key,left,name,more2,right)=>col([
ui2.row({gap:12,align:"center",w:"full",py:8},[left,ui2.col({grow:1,minW:0,gap:2},[say2(name,{weight:"semibold"}),...more2]),...right?[right]:[]]),ui2.box({w:"full",h:1,fill:"borde\
r-weak"})],{key,gap:0}),[list,more]=part(kind==="secrets"?[...p.secrets].sort((a,b)=>!!b.found-!!a.found||(a.level||0)-(b.level||0)):[...p.badges].sort((a,b)=>!!b.got-!!a.got||b.n/
>>>>>>> origin/dev
b.of-a.n/a.of),12),unknown=()=>ui2.box({w:48,h:44,align:"center",justify:"center",fill:"surface-1",radius:4,shrink:!1},[pixels("?",1.5,"#8a8a8a")]);return[kinds("finds",[["secrets",
`Secrets ${found}/${p.secrets.length}`],["badges",`Achievements ${got}/${p.badges.length}`]],kind,k=>look({finds:k,page:0})),row([bar(have/all,across-2*PAD-84),dim(have<all?`${all-
have} to go`:"All found")],{gap:12}),dim(kind==="secrets"?"They happen by themselves, or when you do something clever. The switch says whether one may play by itself.":"Each one gi\
ves a little experience.",{w:"full"}),col(kind==="secrets"?list.map(x=>x.found?item(x.id,pic(x.drawn?`play ${p.id} ${x.id} ${x.wear}`:`wear ${p.id} ${x.wear} ${p.looks[1]}`,48,48),
x.name,[dim(x.hint)],ui2.col({align:"end",gap:4,shrink:!1},[...x.always?[]:[press("play","Play",()=>show(x.drawn?[x.id,{wear:x.wear}]:null,"secret",p.id,x.id),{variant:"link",h:20})],
row([dim("By itself"),ui2.switch({checked:!x.off,label:`${x.name} by itself`,onChange:()=>ask("mute",p.id,x.id,!x.off)})])])):item(x.id,unknown(),x.hint,[dim(x.level?`Not found yet\
, from level ${x.level}`:"Not found yet")])):list.map(a=>item(a.id,pic(`badge ${p.id} ${a.id} ${a.got?"got":"not"}`,48,48),a.name,[dim(a.how),...!a.got&&a.of>1?[bar(a.n/a.of,160)]:
[]],dim(a.got?"Reached":a.of>1?`${a.n} of ${a.of}`:""))),{gap:0}),more]},settings=()=>{let v=menu.settings,set=(k,x)=>ask("set",{[k]:x}),field=(key,name,help,...more)=>col([col([say2(
name,{weight:"medium"}),help&&dim(help)],{gap:2}),...more],{key}),beside=(key,name,help,right)=>ui2.row({key,justify:"between",align:"center",gap:12,w:"full"},[ui2.col({grow:1,minW:0,
gap:2},[say2(name,{weight:"medium"}),...help?[dim(help)]:[]]),right]),choice=(k,name,wordOf=x=>say(`${k}_${x}`),help)=>field(k,name,help,answers(k,menu.choices[k].map(x=>[x,wordOf(
x)]),v[k],x=>set(k,x))),minutes=x=>x?say("min",{n:x}):say("never"),slide=(k,name,help)=>{let now=pulled?.k===k?pulled.n:v[k];return beside(k,name,help,ui2.row({align:"center",gap:12,
shrink:!1},[ui2.slider({w:140,value:now,min:0,max:menu.most[k],step:1,help:name,onChange:e=>{let n=Math.round(e.numberValue);pulled={k,n,held:!e.committed},e.committed&&set(k,n),onChange()}}),
say2(now,{w:18,textAlign:"end"})]))},loudness=()=>{let now=sliding??(v.sound?v.volume:0);return beside("volume",say("sound"),"How loud all of them are. All the way down is off, and\
 in quiet mode they make no sound.",ui2.row({align:"center",gap:12,shrink:!1},[ui2.slider({w:140,value:now,min:0,max:10,step:1,help:say("sound"),onChange:e=>{let n=Math.round(e.numberValue);
sliding=n,dragged=!e.committed,e.committed&&ask("set",n?{volume:n,sound:!0}:{sound:!1}),onChange()}}),say2(now,{w:18,textAlign:"end"})]))},tick=(k,name,help)=>beside(k,name,help,ui2.
switch({checked:!!v[k],label:name,onChange:()=>set(k,!v[k])})),place=(id,name)=>{let on=v.places.includes(id),l=on?v.places.filter(x=>x!==id):[...v.places,id];return ui2.row({key:`\
at-${id}`,justify:"between",align:"center",w:"full",h:28},[say2(name),ui2.switch({checked:on,label:name,disabled:!l.length,...l.length?{}:{help:say("lastPlace")},onChange:()=>l.length&&
set("places",l)})])},free=x=>menu.pets.includes(x)||x.met||v.unlocked,everybody=()=>cards(menu.all.map(id=>wide=>{let here=menu.pets.find(x2=>x2.id===id),x=here||menu.others.find(q=>q.
<<<<<<< HEAD
id===id);return card(`who-${id}`,here?`${x.name} is here`:`Let ${x.name} in`,()=>{free(x)?here?menu.pets.length<2?set("on",!1):set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.
pets,id]):ask("choose",id)},[pic(looksOf(x),72,60),small(x.name),here?dim("Here"):free(x)?dim("Out"):menu.roomPrice?price(menu.roomPrice):dim("Can move in")],{wide,h:118,on:!!here})}),
4),sizes2=()=>cards(menu.choices.size.map(x=>wide=>card(`size-${x}`,say(`size_${x}`),()=>set("size",x),[pic(looksOf(p),wide-10,76,GROWS[x]/2*Math.min(3,fitOf(looksOf(p),wide-10,76))),
small(say(`size_${x}`))],{wide,h:116,on:v.size===x})),5),again=()=>{if(!see.sure)return row([...menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.others.find(x=>x.id===id&&x.met)).
filter(Boolean).map(x=>press(`over-${x.id}`,x.name,()=>look({sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))],{wrap:!0});let{name}=[...menu.pets,...menu.others].
find(x=>x.id===see.sure)||{};return col([say2(name?say("againSure",{name}):say("againSureAll"),{weight:"medium"}),row([press("yes",say("againYes"),()=>(ask("restart",name?see.sure:
void 0),look({sure:"",tab:"care",page:0})),{variant:"primary"}),press("no",say("againNo"),()=>look({sure:""}))],{wrap:!0})])};return v.on?{who:()=>[tick("on",say("on"),say("onHelp")),
field("who",say("sWho"),say("whoHelp"),everybody()),field("size",say("size"),"",sizes2()),tick("season",say("season"))],where:()=>[field("places",say("places"),"",col(PLACES.map(([
id,name])=>place(id,name)),{gap:2})),choice("wander",say("wander")),choice("side",say("side"),void 0,say("sideHelp")),beside("home",say("forget"),say("forgetHelp"),press("home",say(
"forgetDo"),()=>ask("home")))],does:()=>[choice("surprises",say("surprisesOften")),slide("things",say("things"),say("thingsHelp")),choice("tidy",say("tidy"),minutes),choice("sleep",
say("sleep"),minutes),tick("hunger",say("hunger")),tick("bubbles",say("bubbles")),tick("eyes",say("eyes")),slide("helpers",say("helpers"))],sound:()=>[loudness(),choice("quiet",say(
"quiet"))],progress:()=>[tick("unlocked",say("unlocked"),say("unlockedHelp")),tick("snacks",say("earn")),field("again",say("sAgain"),say("againHelp"),again())],app:()=>[beside("qui\
ck","Button in the title bar","The paw for snacks and tricks",ui2.switch({checked:quick.get(),label:"Button in the title bar",onChange:()=>(quick.set(!quick.get()),onChange())})),beside(
"reset",say("reset"),say("resetHelp"),press("reset",say("resetDo"),()=>ask("reset"))),...about?[field("version","Version","",dim(`${about.version}${about.at?` from ${about.at}`:""}\
. `+(about.newer?"A newer one is there: restart OpenCode to use it.":"This is the newest one on this computer.")))]:[],field("credits",say("sCredits"),"",dim("Cobble is a fan-made \
mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them."))]}[see.group]().flatMap((x,i)=>i?[ui2.box({key:`line ${i}`,w:"full",h:1,fill:"borde\
r-weak"}),x]:[x]):[tick("on",say("on"),AWAY)]},group=()=>ui2.box({key:"group",px:PAD,pt:6,w:"full",shrink:!1},[kinds("group",GROUPS.map(k=>[k,say(`group_${k}`)]),see.group,k=>look(
{group:k,sure:""}))]),first=()=>[dim("Pick one. The others follow later, once you know each other better.",{size:13}),cards(menu.others.map(x=>wide=>card(`in-${x.id}`,`${x.name}. ${x.
about||""}`,()=>ask("choose",x.id),[pic(looksOf(x),112,92),heading(x.name),ui2.box({h:48,w:"full",px:6},[dim(x.about||" ",{textAlign:"center",maxLines:3,w:"full"})])],{wide,h:192})),
2)],ready=()=>{drawn(landOf()[0],CELL);for(let x of menu?.pets||[])pic(looksOf(x),44,42),pixels(x.name,2,"#ffffff",INK),heading(`With ${x.name}`),x.level&&pixels(`Level ${x.level}`,
1.25,"#ffffff",INK);for(let id of TABS)for(let on of[!0,!1])tabName(id,on);for(let text of["Snacks","All together"])heading(text)};return{get open(){return open},toggle(tab,pet){open=
tab?!0:!open,open&&tray.close(),see.trying=null,tab&&Object.assign(see,{tab:TABS.includes(tab)?tab:"care",pet:pet||see.pet,page:0}),onChange()},actor(){let x=menu?.pets.find(q=>q.id===
see.pet)||menu?.pets[0];if(!x)return{pet:""};let trying=tryingOf();return wear=[trying&&see.trying.type==="wear"?trying.worn:x.looks[0],trying&&see.trying.type==="colours"?trying.id:
x.looks[1]],{pet:x.id,wear:wear[0],colour:wear[1],...see.cue?{cue:see.cue}:{}}},wants(){for(let x of missing)(sizes.has(x)||none.has(x)||shelf.has(x))&&missing.delete(x);return[...missing].
slice(0,40)},hear(x){x.fresh&&none.clear(),x.menu&&(menu=x.menu),x.about&&(about=x.about),x.menu&&!dragged&&(sliding=null),x.menu&&!pulled?.held&&(pulled=null),x.actor&&(onStage=x.
actor);for(let name in x.named||{}){let p2=x.named[name];p2?p2[2]?shelf.take({[name]:p2}):sizes.set(name,p2):none.add(name)}x.open&&this.toggle(x.open[1],x.open[0])},get who(){return see.
pet||menu?.pets[0]?.id||""},quick(at){dark=at.dark;let q=menu?.pets.find(x=>x.foods);if(!q)return null;if(!menu.settings.on)return ui2.row({key:"mascots away",w:"full",align:"cente\
r",gap:6,px:8,py:10},[say2("All of them are away",{grow:1,noWrap:!0}),press("back",say("on"),()=>ask("set",{on:!0}),{h:28,px:10,fill:"surface-2"})]);ready();let has2=q.foods.filter(
f=>!f.price&&f.left),best=[...has2].sort((a,b)=>b.left-a.left).slice(0,4),next=menu.pets[(menu.pets.indexOf(q)+1)%menu.pets.length],fill="surface-2",low={h:28,px:10,fill};return ui2.
col({key:"mascot care",w:"full",px:8,py:10,gap:8},[ui2.row({w:"full",align:"center",gap:6},[portrait("card",looksOf(q),32,28),say2(q.name,{weight:"semibold",grow:1,noWrap:!0}),...menu.
pets.length>1?[press("next","Next",()=>look({pet:next.id,trying:null,page:0}),low)]:[],press("open","Open",()=>this.toggle("care",q.id),low)]),ui2.row({w:"full",wrap:!0,gap:6,align:"\
center"},best.length?has2.filter(f=>best.includes(f)).map((f,i)=>press(`feed-${f.id}`,`Feed ${q.name}: ${f.name}, ${f.left} left`,()=>ask("feed",q.id,f.id),{h:32,px:8,fill,help:f.name,
helpSide:"top",children:[portrait(`snack ${i}`,`thing ${q.id} ${f.id}`,22,22,.5),say2(`×${f.left}`,{size:12,lineHeight:16})]})):[dim("No snacks left. Finished answers earn more.")]),
ui2.row({w:"full",wrap:!0,gap:6},[press("fetch","Bring me something",()=>ask("fetch",q.id),low),press("trick","Show a trick",()=>ask("trick",q.id),low)])])},button(at){return dark=
at.dark,ready(),press("mascot-button","Look after the mascots",()=>(open&&(open=!1,onChange()),tray.toggle()),{w:32,h:28,px:0,help:"Snacks and tricks",variant:"bare",children:[ui2.
box({w:18,h:16,shrink:!1},dots(PAW,"text-base"))]})},render(at){dark=at.dark,broad=at.window.w,across=Math.max(340,Math.min(440,Math.round(at.window.w*.017)*20)),p=menu&&(menu.pets.
find(x=>x.id===see.pet)||menu.pets[0])||null,ready();let off=menu&&!menu.settings.on,trying=off?null:tryingOf(),body=menu?p?p.foods?{care,looks,finds,settings}[off?"settings":see.tab]():
[]:first():[dim("One moment")],card2=ui2.col({role:"dialog",label:"Pixel mascots",w:across,h:Math.min(760,at.window.h-64),fill:"bg-base",border:"border-base",radius:6,shadow:"overl\
ay",clip:!0,onPress:()=>{},cursor:"default"},[stage(),...p?[who()]:[],...p&&!off?[tabs()]:[],...p?.foods&&!off&&see.tab==="settings"?[group()]:[],ui2.col({key:`body ${see.tab} ${see.
tab==="settings"&&see.group} ${see.pet}`,grow:1,minH:0,w:"full",scrollY:!0},[ui2.col({pad:PAD,gap:see.tab==="settings"?14:20,...see.tab==="care"||!p?{}:{pt:see.tab==="settings"?12:
6},w:"full",shrink:!1},body.filter(Boolean))]),...trying?[offer(trying)]:[]]);return ui2.frame({key:"mascot panel",pin:{right:12,top:52},keys:["Escape"],onKey:()=>(open=!1,look({}))},
[card2])}}}var plugin=require("@opencode/plugin"),ui=require("@opencode/ui"),ID="pixel-mascots",HEAD=92,RIM=8,EDGE=12,ROWS=[90,21,240],LETTER=7.4,LEAST=70,DPR=2,SIDE=248,BEAT=.028,FRAME=.016,
READS=20,LOOK=500,REST=.07,IDLE=.5;module.exports=plugin.defineWindow(ctx=>{let service=n=>ctx.GetService(n),Composer=service("Composer"),Server=service("Server"),Sessions=service(
=======
id===id);return card(`who-${id}`,here?`${x.name} is here`:`Let ${x.name} in`,()=>{free(x)?here?menu.pets.length>1&&set("pets",v.pets.filter(y=>y!==id)):set("pets",[...v.pets,id]):ask(
"choose",id)},[pic(looksOf(x),72,60),small(x.name),here?dim("Here"):free(x)?dim("Out"):menu.roomPrice?price(menu.roomPrice):dim("Can move in")],{wide,h:118,on:!!here})}),4),sizes2=()=>cards(
menu.choices.size.map(x=>wide=>card(`size-${x}`,say(`size_${x}`),()=>set("size",x),[pic(looksOf(p),wide-10,76,GROWS[x]/2*Math.min(3,fitOf(looksOf(p),wide-10,76))),small(say(`size_${x}`))],
{wide,h:116,on:v.size===x})),5),again=()=>{if(!see.sure)return row([...menu.all.map(id=>menu.pets.find(x=>x.id===id)||menu.others.find(x=>x.id===id&&x.met)).filter(Boolean).map(x=>press(
`over-${x.id}`,x.name,()=>look({sure:x.id}))),press("over-all",say("againAll"),()=>look({sure:"all"}))],{wrap:!0});let{name}=[...menu.pets,...menu.others].find(x=>x.id===see.sure)||
{};return col([say2(name?say("againSure",{name}):say("againSureAll"),{weight:"medium"}),row([press("yes",say("againYes"),()=>(ask("restart",name?see.sure:void 0),look({sure:"",tab:"\
care",page:0})),{variant:"primary"}),press("no",say("againNo"),()=>look({sure:""}))],{wrap:!0})])};return{who:()=>[field("who",say("sWho"),say("whoHelp"),everybody()),field("size",
say("size"),"",sizes2())],where:()=>[field("places",say("places"),"",col(PLACES.map(([id,name])=>place(id,name)),{gap:2})),choice("wander",say("wander")),choice("side",say("side"),
void 0,say("sideHelp")),beside("home",say("forget"),say("forgetHelp"),press("home",say("forgetDo"),()=>ask("home")))],does:()=>[choice("surprises",say("surprisesOften")),slide("thi\
ngs",say("things"),say("thingsHelp")),choice("tidy",say("tidy"),minutes),choice("sleep",say("sleep"),minutes),tick("bubbles",say("bubbles")),tick("eyes",say("eyes")),slide("helpers",
say("helpers"))],sound:()=>[loudness(),choice("quiet",say("quiet"))],snacks:()=>[tick("season",say("season")),tick("snacks",say("earn")),tick("hunger",say("hunger")),tick("unlocked",
say("unlocked"),say("unlockedHelp"))],app:()=>[beside("quick","Button in the title bar","The paw for snacks and tricks",ui2.switch({checked:quick.get(),label:"Button in the title b\
ar",onChange:()=>(quick.set(!quick.get()),onChange())})),beside("reset",say("reset"),say("resetHelp"),press("reset",say("resetDo"),()=>ask("reset"))),field("again",say("sAgain"),say(
"againHelp"),again()),...about?[field("version","Version","",dim(`${about.version}${about.at?` from ${about.at}`:""}. `+(about.newer?"A newer one is there: restart OpenCode to use \
it.":"This is the newest one on this computer.")))]:[],field("credits",say("sCredits"),"",dim("Cobble is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. No\
t affiliated with any of them."))]}[see.group]().flatMap((x,i)=>i?[ui2.box({key:`line ${i}`,w:"full",h:1,fill:"border-weak"}),x]:[x])},group=()=>ui2.box({key:"group",px:PAD,pt:6,w:"\
full",shrink:!1},[kinds("group",GROUPS.map(k=>[k,say(`group_${k}`)]),see.group,k=>look({group:k,sure:""}))]),first=()=>[dim("Pick one. The others follow later, once you know each o\
ther better.",{size:13}),cards(menu.others.map(x=>wide=>card(`in-${x.id}`,`${x.name}. ${x.about||""}`,()=>ask("choose",x.id),[pic(looksOf(x),112,92),heading(x.name),ui2.box({h:48,w:"\
full",px:6},[dim(x.about||" ",{textAlign:"center",maxLines:3,w:"full"})])],{wide,h:192})),2)],ready=()=>{drawn(landOf()[0],CELL);for(let x of menu?.pets||[])pic(looksOf(x),44,42),pixels(
x.name,2,"#ffffff",INK),heading(`With ${x.name}`),x.level&&pixels(`Level ${x.level}`,1.25,"#ffffff",INK);for(let id of TABS)for(let on of[!0,!1])tabName(id,on);for(let text of["Sna\
cks","All together"])heading(text)};return{get open(){return open},toggle(tab,pet){open=tab?!0:!open,open&&tray.close(),see.trying=null,tab&&Object.assign(see,{tab:TABS.includes(tab)?
tab:"care",pet:pet||see.pet,page:0}),onChange()},actor(){let x=menu?.pets.find(q=>q.id===see.pet)||menu?.pets[0];if(!x)return{pet:""};let trying=tryingOf();return wear=[trying&&see.
trying.type==="wear"?trying.worn:x.looks[0],trying&&see.trying.type==="colours"?trying.id:x.looks[1]],{pet:x.id,wear:wear[0],colour:wear[1],...see.cue?{cue:see.cue}:{}}},wants(){for(let x of missing)
(sizes.has(x)||none.has(x)||shelf.has(x))&&missing.delete(x);return[...missing].slice(0,40)},hear(x){x.fresh&&none.clear(),x.menu&&(menu=x.menu),x.about&&(about=x.about),x.menu&&!dragged&&
(sliding=null),x.menu&&!pulled?.held&&(pulled=null),x.actor&&(onStage=x.actor);for(let name in x.named||{}){let p2=x.named[name];p2?p2[2]?shelf.take({[name]:p2}):sizes.set(name,p2):
none.add(name)}x.open&&this.toggle(x.open[1],x.open[0])},get who(){return see.pet||menu?.pets[0]?.id||""},quick(at){dark=at.dark;let q=menu?.pets.find(x=>x.foods);if(!q)return null;
ready();let has2=q.foods.filter(f=>!f.price&&f.left),best=[...has2].sort((a,b)=>b.left-a.left).slice(0,4),next=menu.pets[(menu.pets.indexOf(q)+1)%menu.pets.length],fill="surface-2",
low={h:28,px:10,fill};return ui2.col({key:"mascot care",w:"full",px:8,py:10,gap:8},[ui2.row({w:"full",align:"center",gap:6},[portrait("card",looksOf(q),32,28),say2(q.name,{weight:"\
semibold",grow:1,noWrap:!0}),...menu.pets.length>1?[press("next","Next",()=>look({pet:next.id,trying:null,page:0}),low)]:[],press("open","Open",()=>this.toggle("care",q.id),low)]),
ui2.row({w:"full",wrap:!0,gap:6,align:"center"},best.length?has2.filter(f=>best.includes(f)).map((f,i)=>press(`feed-${f.id}`,`Feed ${q.name}: ${f.name}, ${f.left} left`,()=>ask("fe\
ed",q.id,f.id),{h:32,px:8,fill,help:f.name,helpSide:"top",children:[portrait(`snack ${i}`,`thing ${q.id} ${f.id}`,22,22,.5),say2(`×${f.left}`,{size:12,lineHeight:16})]})):[dim("No\
 snacks left. Finished answers earn more.")]),ui2.row({w:"full",wrap:!0,gap:6},[press("fetch","Bring me something",()=>ask("fetch",q.id),low),press("trick","Show a trick",()=>ask("\
trick",q.id),low)])])},button(at){return dark=at.dark,ready(),press("mascot-button","Look after the mascots",()=>(open&&(open=!1,onChange()),tray.toggle()),{w:32,h:28,px:0,help:"Sn\
acks and tricks",variant:"bare",children:[ui2.box({w:18,h:16,shrink:!1},dots(PAW,"text-base"))]})},render(at){dark=at.dark,broad=at.window.w,across=Math.max(340,Math.min(440,Math.round(
at.window.w*.017)*20)),p=menu&&(menu.pets.find(x=>x.id===see.pet)||menu.pets[0])||null,ready();let trying=tryingOf(),body=menu?p?p.foods?{care,looks,finds,settings}[see.tab]():[]:first():
[dim("One moment")],card2=ui2.col({role:"dialog",label:"Pixel mascots",w:across,h:Math.min(760,at.window.h-64),fill:"bg-base",border:"border-base",radius:6,shadow:"overlay",clip:!0,
onPress:()=>{},cursor:"default"},[stage(),...p?[who()]:[],...p?[tabs()]:[],...p?.foods&&see.tab==="settings"?[group()]:[],ui2.col({key:`body ${see.tab} ${see.tab==="settings"&&see.
group} ${see.pet}`,grow:1,minH:0,w:"full",scrollY:!0},[ui2.col({pad:PAD,gap:see.tab==="settings"?14:20,...see.tab==="care"||!p?{}:{pt:see.tab==="settings"?12:6},w:"full",shrink:!1},
body.filter(Boolean))]),...trying?[offer(trying)]:[]]);return ui2.frame({key:"mascot panel",pin:{right:12,top:52},keys:["Escape"],onKey:()=>(open=!1,look({}))},[card2])}}}var plugin=require("@opencode/plugin"),ui=require("@opencode/ui"),ID="pixel-mascots",HEAD=92,RIM=8,SOLE=3,EDGE=12,ROWS=[90,21,240],LETTER=7.4,NEAR=40,LEAST=70,DPR=2,SIDE=248,BEAT=.028,
FRAME=.016,READS=20,LOOK=500,REST=.07,IDLE=.5;module.exports=plugin.defineWindow(ctx=>{let service=n=>ctx.GetService(n),Composer=service("Composer"),Server=service("Server"),Sessions=service(
>>>>>>> origin/dev
"Sessions"),Audio=service("Audio"),App=service("App"),Layout=service("Layout"),Store=service("Store"),Popover=service("Popover"),changed=ctx.CreateSignal(),slots=createSlots(),shelf=createShelf(
service("Images")),glide=createGlide(),kept={save:Store.Value("save",null),settings:Store.Value("settings",null)},greeted=Store.Value("greeted",!1),quick=Store.Value("quick",!0),me=`${Date.
now().toString(36)}-${Math.random().toString(36).slice(2)}`,gone=!1,focused=!0,things=[],hits=[],box={w:0,h:300,low:0,page:0},window={w:1200,h:800},drawnAt=0,shown=!0,wide={},draft=!1,
held=null,hand=[0,0],carry=null,dark=!0,barAnew=()=>{let line=ctx.AddSlot({id:"line",at:"window.top",render:()=>ui.box({w:"full",h:1})});task.delay(.2,()=>line.Withdraw())},draw=()=>{
slots.news(),drawnAt=Date.now(),changed.Fire()},moments=[],signals=createSignals({current:()=>Sessions.Routed()?.id||null,parentOf:id=>Sessions.Get(id)?.parentId||null,waiting:()=>Sessions.
List().filter(s=>/^waiting/.test(s.status||"")).map(s=>s.id),onMoment:kind=>moments.push(kind)});Server.OnEvent("session.").Connect(e=>signals.hear(e.type,e.data)),ctx.FocusChanged?.
Connect(on=>{focused=on,on&&here(),on||Popover.Close()}),App.VisibilityChanged?.Connect(on=>{shown=on,on&&draw()});let clips=new Map,play=({k,volume,wav,stop})=>{if(stop)return Audio.
Stop();wav&&clips.set(k,Uint8Array.fromBase64(wav));let x=clips.get(k);x&&Audio.PlayBytesAsync(x,"audio/wav",{volume}).catch(()=>{})},tray={toggle:()=>Popover.Toggle({id:"care",x:window.
w-12,y:38,side:"bottom",align:"end",gap:6}),close:()=>Popover.Close(),isOpen:()=>Popover.IsOpen("care")};ctx.AddPopover({id:"care",width:288,render:view=>{changed.Version();let inside=panel.
quick({dark:view.dark});return inside&&ui.col({role:"dialog",label:"Snacks and tricks",w:288,px:4,py:2,fill:"bg-base",border:"border-base",radius:6,shadow:"overlay"},[inside])}});let asks=[],
panel=createPanel({ui,shelf,ask:(...a)=>asks.push(a),onChange:draw,quick:{get:()=>quick.Get()!==!1,set:v=>(quick.Set(v),barAnew())},menu:tray}),events=[],fresh=!0,lively=0,told="",
onBox=()=>slots.has("box"),aside=()=>slots.has("side")&&window.w>3*SIDE?SIDE:0,deep=across=>{let text=Composer.Text()||"",row=Math.max(20,Math.floor((across-32)/LETTER)),lines=text.
split(`
`).reduce((n,l)=>n+Math.max(1,Math.ceil(l.length/row)),0);return Math.min(ROWS[0]+ROWS[1]*(lines-1),ROWS[2])},size=()=>{let h=Math.max(120,window.h-HEAD-ROWS[0]-EDGE-RIM),side=Layout.
<<<<<<< HEAD
RegionOpen()?Layout.SideWidth():0,room=window.w-aside();if(!onBox())return{w:room,h,low:0};let w=Math.max(240,Math.min(wide[draft]||(draft?880:724),room-side-2*EDGE)),main=Math.max(
w,room-side-RIM),low=draft?Math.round(window.h*.6):deep(w)+EDGE,left=(main-w)/2,sides=[[0,left,h+low],[left+w,main,h+low]],roomy=!draft&&left>=LEAST;return{w:main,h:h+low,low,land:{
box:[left,left+w,h],[roomy?"beside":"gaps"]:left?sides:[],...draft?{}:{top:[0,main,Math.max(0,low-EDGE-ROWS[0])]}}}},mine={};for(let k of["save","settings"])kept[k].Changed.Connect(
v=>{JSON.stringify(v)!==mine[k]&&asks.push(["receive",k,v])});let used=Date.now(),called=!0,here=()=>{used=Date.now(),called=!0};for(let s of[Composer.TextChanged,Composer.Submitted,
Composer.FocusChanged,App.RouteChanged])s?.Connect(here);let awake=()=>{let is=called||focused&&Date.now()-used<READS*6e4;return called=!1,is},along=i=>carry&&i>=carry.from&&i<carry.
to?[hand[0]-carry.at[0],hand[1]-carry.at[1]]:null,beat=async()=>{let{low,land,...to}=size(),state=signals.read(),s=JSON.stringify(state),wants=panel.wants(),input={window:me,...to,
...land?{land}:{},...awake()?{awake:!0}:{},dpr:DPR,still:App.ReducedMotion(),focused,events:events.splice(0),asks:asks.splice(0),moments:moments.splice(0),...s===told?{}:{state},...panel.
open?{panel:panel.actor(),wants}:quick.Get()!==!1?{panel:{pet:panel.who,quick:!0},wants}:{},...fresh?{forget:!0,state,kept:{save:kept.save.Get()||void 0,settings:kept.settings.Get()||
void 0}}:{}},at=hand,r=await Server.RpcAsync(ID,"beat",input,{server:"local",timeout:10});if(gone)return;let x=r?.ok?r.json?.data??r.json?.output??r.json:null;if(!x||x.lost){fresh=
!0,x||(things=hits=[],draw(),await task.wait(3));return}fresh&&!greeted.Get()&&!kept.settings.Get()?.pets?.length&&(greeted.Set(!0),panel.toggle("care")),fresh=!1,told=s,x.error&&console.
error(x.error),x.fresh&&shelf.forget(),x.pictures&&shelf.take(x.pictures),x.gone&&shelf.lose(x.gone),x.sound&&play(x.sound);for(let k in x.kept||{})mine[k]=JSON.stringify(x.kept[k]),
kept[k].Set(x.kept[k]);lively=x.things||input.events.length?12:lively-1,x.things&&(things=x.things);let dropped=carry&&!x.carry;glide.news(things.flatMap((q,i)=>q[0]==="p"&&!(i>=x.
carry?.[0]&&i<x.carry[1])?[[q[1],q[3],q[4]]]:[])),carry=x.carry?{from:x.carry[0],to:x.carry[1],at}:null,x.hits&&(hits=x.hits);let moved=box.w!==to.w||box.h!==to.h||box.low!==low;box=
{...to,low},panel.hear(x),(x.things||x.hits||dropped||moved||x.menu||x.named||x.actor||x.open||shelf.waits()||Date.now()-drawnAt>LOOK)&&draw(),shelf.tidy()},away=()=>kept.settings.
Get()?.on===!1&&!panel.open&&!things.length;task.spawn(async()=>{for(;!gone;){let t0=Date.now();try{await beat()}catch(e){console.error(e?.stack||String(e)),await task.wait(2)}await task.
wait(Math.max(.004,(!shown||away()?IDLE:lively>0?BEAT:REST)-(Date.now()-t0)/1e3))}}),task.spawn(async()=>{for(;!gone;)await task.wait(FRAME),shown&&glide.moving&&Date.now()-drawnAt>=
FRAME*700&&draw()}),ctx.Disposing?.Connect(()=>{gone=!0,Server.RpcAsync(ID,"leave",{window:me},{server:"local"}).catch(()=>{}),shelf.clear()});let half=n=>Math.round(n*DPR)/DPR,put=(q,i)=>{
let[kind,...v]=q,by=along(i),lag=kind==="p"&&!by?glide.behind(v[0]):[0,0];if(by){let n=kind==="p"?2:0;v[n]+=by[0],v[n+1]+=by[1]}else kind==="p"&&(v[2]=half(v[2]+lag[0]),v[3]=half(v[3]+
lag[1]));if(kind==="p"){let[n,id,...place]=v,l=shelf.show(n,id,place,!!by).map(([image,[left,top,w,h,opacity,cut],seen])=>{let look={image,w,h,fit:"fill",opacity:opacity*seen};return cut?
ui.box({key:`${image}`,pin:{left:left+cut[0],top:top+cut[1]},w:cut[2]-cut[0],h:cut[3]-cut[1],clip:!0},[ui.image({...look,pin:{left:-cut[0],top:-cut[1]}})]):ui.image({...look,key:`${image}`,
pin:{left,top}})});return ui.box({key:`who${n}`,w:0,h:0,pin:{left:0,top:0}},l)}if(kind==="b")return ui.box({pin:{left:v[0],top:v[1]},w:v[2],h:v[3],fill:v[4],opacity:v[5]});if(kind===
"s")return ui.box({pin:{left:v[0],top:v[1]-3},w:v[2],h:v[3]+6,fill:"#fffaf0",border:"#2a2145",radius:4,opacity:v[6]},[ui.col({w:"full",h:"full",align:"center",justify:"center"},v[4].
map(l=>ui.text(l,{size:12,lineHeight:17,color:"#2a2145",weight:v[5]?"semibold":"medium",noWrap:!0})))]);if(kind==="w")return ui.text(v[2],{pin:{left:v[0],top:v[1]},size:13,weight:"\
semibold",color:v[3],opacity:v[4],noWrap:!0});if(kind==="d"){let n=2*Math.round(v[2]/2),at=[Math.round(v[0]),Math.round(v[1])],dot=i2=>ui.box({key:`dot${i2}`,pin:{left:at[0]+n/2-1+
5*(i2-1),top:at[1]+n/2-1},w:2,h:2,fill:"#2a2145"});return ui.box({w:0,h:0,pin:{left:0,top:0}},[ui.box({key:"round",pin:{left:at[0],top:at[1]},w:n,h:n,fill:"#fffaf0",border:"#2a2145",
radius:n/2}),...[0,1,2].map(dot)])}return null},grips=()=>(held&&!hits.some(q=>q[0]===held[0])?[...hits,held]:hits).map(q=>{let r=held?.[0]===q[0]?held:q,[n,x,y,w,h]=r,to=type=>e=>{
type==="down"&&(held=r),held&&(hand=[x+e.x,y+e.y]);let last=events[events.length-1],it=[type,x+e.x,y+e.y,e.button==="right"?2:e.button==="middle"?1:0];type==="move"&&last?.[0]==="m\
ove"?events[events.length-1]=it:events.push(it),type==="up"&&(held=null),carry&&type==="move"&&draw()},out=e=>{e.entered===!1&&!held&&events.push(["out"])};return ui.box({key:`grip\
 ${n}`,pin:{left:x,top:y},w,h,onHover:out},[ui.surface({w,h,cursor:"pointer",onPointerDown:to("down"),onPointerMove:to("move"),onPointerUp:to("up")})])}),all=()=>[...things.map(put).
filter(Boolean),...grips()];ctx.AddSlot({id:"over",at:"window.overlay",render:(view,p)=>{changed.Version(),dark=view.dark,slots.all(),window={w:p.width||window.w,h:p.height||window.
h};let l=[];return!onBox()&&!box.low&&box.w===window.w-aside()&&l.push(ui.box({key:"stage",pin:{left:aside(),bottom:0},w:box.w,h:box.h,clip:!0},all())),panel.open&&l.push(panel.render(
{dark,window})),l.length?ui.box({w:"full",h:"full"},l):null}}),ctx.AddSlot({id:"box",at:"composer.before",render:(view,p)=>{changed.Version(),draft=!!p.draft,slots.drew("box");let gap=draft?
12:4;return ui.row({w:"full",h:0,mb:-8,justify:"center"},[ui.surface({key:"ruler",pin:{left:0,right:0,bottom:-gap},h:10,onPointerMove:e=>{e.width>200&&(wide[draft]=e.width)}}),ui.box(
{w:0,h:0},onBox()&&(box.low||box.w<window.w-aside())?[ui.box({pin:{left:-box.w/2,bottom:-gap-box.low},w:box.w,h:box.h},all())]:[])])}}),ctx.AddSlot({id:"side",at:"sidebar.footer",render:()=>(changed.
=======
RegionOpen()?Layout.SideWidth()+RIM:0,room=window.w-aside();if(!onBox())return{w:room,h,low:0,page:room};let w=Math.max(240,Math.min(wide[draft]||(draft?880:724),room-side-2*EDGE)),
main=Math.max(w,room-side-RIM),low=draft?Math.round(window.h*.6):deep(w)+EDGE,left=(main-w)/2,all2=draft?main:Math.max(main,room-RIM),sides=[[0,left,h+low],[left+w,all2,h+low]],roomy=q=>!draft&&
q[1]-q[0]>=LEAST;return{w:all2,h:h+low,low,page:main,land:{box:[left,left+w,h],beside:sides.filter(roomy),gaps:sides.filter(q=>!roomy(q)),...draft?{}:{top:[0,main,Math.max(0,low-EDGE-
ROWS[0])]}}}},mine={};for(let k of["save","settings"])kept[k].Changed.Connect(v=>{JSON.stringify(v)!==mine[k]&&asks.push(["receive",k,v])});let used=Date.now(),called=!0,here=()=>{
used=Date.now(),called=!0};for(let s of[Composer.TextChanged,Composer.Submitted,Composer.FocusChanged,App.RouteChanged])s?.Connect(here);let awake=()=>{let is=called||focused&&Date.
now()-used<READS*6e4;return called=!1,is},along=i=>carry&&i>=carry.from&&i<carry.to?[hand[0]-carry.at[0],hand[1]-carry.at[1]]:null,beat=async()=>{let{low,land,page,...to}=size(),state=signals.
read(),s=JSON.stringify(state),wants=panel.wants(),input={window:me,...to,...land?{land}:{},...awake()?{awake:!0}:{},dpr:DPR,still:App.ReducedMotion(),focused,events:events.splice(
0),asks:asks.splice(0),moments:moments.splice(0),...s===told?{}:{state},...panel.open?{panel:panel.actor(),wants}:quick.Get()!==!1?{panel:{pet:panel.who,quick:!0},wants}:{},...fresh?
{forget:!0,state,kept:{save:kept.save.Get()||void 0,settings:kept.settings.Get()||void 0}}:{}},at=hand,r=await Server.RpcAsync(ID,"beat",input,{server:"local",timeout:10});if(gone)
return;let x=r?.ok?r.json?.data??r.json?.output??r.json:null;if(!x||x.lost){fresh=!0,x||(things=hits=[],draw(),await task.wait(3));return}fresh&&!greeted.Get()&&!kept.settings.Get()?.
pets?.length&&(greeted.Set(!0),panel.toggle("care")),fresh=!1,told=s,x.error&&console.error(x.error),x.fresh&&shelf.forget(),x.pictures&&shelf.take(x.pictures),x.gone&&shelf.lose(x.
gone),x.sound&&play(x.sound);for(let k in x.kept||{})mine[k]=JSON.stringify(x.kept[k]),kept[k].Set(x.kept[k]);lively=x.things||input.events.length?12:lively-1,x.things&&(things=x.things);
let dropped=carry&&!x.carry;glide.news(things.flatMap((q,i)=>q[0]==="p"&&!(i>=x.carry?.[0]&&i<x.carry[1])?[[q[1],q[3],q[4]]]:[])),carry=x.carry?{from:x.carry[0],to:x.carry[1],at}:null,
x.hits&&(hits=x.hits);let moved=box.w!==to.w||box.h!==to.h||box.low!==low||box.page!==page;box={...to,low,page},panel.hear(x),(x.things||x.hits||dropped||moved||x.menu||x.named||x.
actor||x.open||shelf.waits()||Date.now()-drawnAt>LOOK)&&draw(),shelf.tidy()};task.spawn(async()=>{for(;!gone;){let t0=Date.now();try{await beat()}catch(e){console.error(e?.stack||String(
e)),await task.wait(2)}await task.wait(Math.max(.004,(shown?lively>0?BEAT:REST:IDLE)-(Date.now()-t0)/1e3))}}),task.spawn(async()=>{for(;!gone;)await task.wait(FRAME),shown&&glide.moving&&
Date.now()-drawnAt>=FRAME*700&&draw()}),ctx.Disposing?.Connect(()=>{gone=!0,Server.RpcAsync(ID,"leave",{window:me},{server:"local"}).catch(()=>{}),shelf.clear()});let half=n=>Math.
round(n*DPR)/DPR,put=(q,i)=>{let[kind,...v]=q,by=along(i),lag=kind==="p"&&!by?glide.behind(v[0]):[0,0];if(by){let n=kind==="p"?2:0;v[n]+=by[0],v[n+1]+=by[1]}else kind==="p"&&(v[2]=
half(v[2]+lag[0]),v[3]=half(v[3]+lag[1]));if(kind==="p"){let[n,id,...place]=v,l=shelf.show(n,id,place,!!by).map(([image,[left,top,w,h,opacity,cut],seen])=>{let look={image,w,h,fit:"\
fill",opacity:opacity*seen,...AT_ONCE},key=nameOf(image,seen);return cut?ui.box({key,...AT_ONCE,pin:{left:left+cut[0],top:top+cut[1]},w:cut[2]-cut[0],h:cut[3]-cut[1],clip:!0},[ui.image(
{...look,pin:{left:-cut[0],top:-cut[1]}})]):ui.image({...look,key,pin:{left,top}})});return ui.box({key:`who${n}`,...AT_ONCE,w:0,h:0,pin:{left:0,top:0}},l)}if(kind==="b")return ui.
box({...AT_ONCE,pin:{left:v[0],top:v[1]},w:v[2],h:v[3],fill:v[4],opacity:v[5]});if(kind==="s")return ui.box({...AT_ONCE,pin:{left:v[0],top:v[1]-3},w:v[2],h:v[3]+6,fill:"#fffaf0",border:"\
#2a2145",radius:4,opacity:v[6]},[ui.col({w:"full",h:"full",align:"center",justify:"center"},v[4].map(l=>ui.text(l,{size:12,lineHeight:17,color:"#2a2145",weight:v[5]?"semibold":"med\
ium",noWrap:!0})))]);if(kind==="w")return ui.text(v[2],{...AT_ONCE,pin:{left:v[0],top:v[1]},size:13,weight:"semibold",color:v[3],opacity:v[4],noWrap:!0});if(kind==="d"){let n=2*Math.
round(v[2]/2),at=[Math.round(v[0]),Math.round(v[1])],dot=i2=>ui.box({key:`dot${i2}`,pin:{left:at[0]+n/2-1+5*(i2-1),top:at[1]+n/2-1},w:2,h:2,fill:"#2a2145"});return ui.box({...AT_ONCE,
w:0,h:0,pin:{left:0,top:0}},[ui.box({key:"round",pin:{left:at[0],top:at[1]},w:n,h:n,fill:"#fffaf0",border:"#2a2145",radius:n/2}),...[0,1,2].map(dot)])}return null},grips=is=>(held&&
!hits.some(q=>q[0]===held[0])?[...hits,held]:hits).flatMap(q=>{let r=held?.[0]===q[0]?held:q,[n,x,y,w,h]=r;if(!is(x,x+w))return[];let to=type=>e=>{type==="down"&&(held=r),held&&(hand=
[x+e.x,y+e.y]);let last=events[events.length-1],it=[type,x+e.x,y+e.y,e.button==="right"?2:e.button==="middle"?1:0];type==="move"&&last?.[0]==="move"?events[events.length-1]=it:events.
push(it),type==="up"&&(held=null),carry&&type==="move"&&draw()},out=e=>{e.entered===!1&&!held&&events.push(["out"])};return ui.box({key:`grip ${n}`,pin:{left:x,top:y},w,h,onHover:out},
[ui.surface({w,h,cursor:"pointer",onPointerDown:to("down"),onPointerMove:to("move"),onPointerUp:to("up")})])}),all=(from=-1/0,to=1/0)=>{let is=(a,b)=>b>from&&a<to;return[...things.
map((q,i)=>{let[x,,w=0]=q.slice(q[0]==="p"?3:1),by=along(i)?.[0]||0;return is(x+by-NEAR,x+by+(w>0?w:0)+NEAR)&&put(q,i)}).filter(Boolean),...grips(is)]};ctx.AddSlot({id:"over",at:"w\
indow.overlay",render:(view,p)=>{changed.Version(),dark=view.dark,slots.all(),window={w:p.width||window.w,h:p.height||window.h};let l=[];return!onBox()&&!box.low&&box.w===window.w-
aside()&&l.push(ui.box({key:"stage",pin:{left:aside(),bottom:0},w:box.w,h:box.h,clip:!0},all())),onBox()&&box.w>box.page&&l.push(ui.box({key:"aside",pin:{left:aside()+box.page,bottom:RIM},
w:box.w-box.page,h:box.h+SOLE,clip:!0},[ui.box({pin:{left:-box.page,top:0},w:box.w,h:box.h},all(box.page))])),panel.open&&l.push(panel.render({dark,window})),l.length?ui.box({w:"fu\
ll",h:"full"},l):null}}),ctx.AddSlot({id:"box",at:"composer.before",render:(view,p)=>{changed.Version(),draft=!!p.draft,slots.drew("box");let gap=draft?12:4;return ui.row({w:"full",
h:0,mb:-8,justify:"center"},[ui.surface({key:"ruler",pin:{left:0,right:0,bottom:-gap},h:10,onPointerMove:e=>{e.width>200&&(wide[draft]=e.width)}}),ui.box({w:0,h:0},onBox()&&(box.low||
box.w<window.w-aside())?[ui.box({pin:{left:-box.page/2,bottom:-gap-box.low},w:box.w,h:box.h},all(-1/0,box.page))]:[])])}}),ctx.AddSlot({id:"side",at:"sidebar.footer",render:()=>(changed.
>>>>>>> origin/dev
Version(),slots.drew("side"),null)}),ctx.AddSlot({id:"button",at:"titlebar.end",render:view=>(changed.Version(),quick.Get()!==!1&&panel.button({dark:view.dark})||null)}),task.delay(
1,barAnew),ctx.AddCommand({id:"feed",title:"Feed the mascots",description:"Everybody who is here gets a snack",keywords:"mascot pet snack",slash:{name:"feed"},run:()=>asks.push(["f\
eedAll"])}),ctx.AddCommand({id:"panel",title:"Pixel mascots",description:"Feed them, dress them up, and their settings",keywords:"mascot pet cobble rollo bruno gus moby brick nimbo",
slash:{name:"mascots"},run:()=>panel.toggle()})});
