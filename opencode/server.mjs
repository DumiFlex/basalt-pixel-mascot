/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
import{readFileSync as readFileSync2,statSync}from"node:fs";import{readFileSync}from"node:fs";import{createRequire}from"node:module";import{fileURLToPath}from"node:url";import{compileFunction}from"node:vm";var need=createRequire(import.meta.
url),load=name=>{let filename=fileURLToPath(new URL(`./packs/${name}`,import.meta.url)),module={exports:{}};return compileFunction(readFileSync(filename,"utf8"),["module","exports",
"require"],{filename})(module,module.exports,x=>x.startsWith("./")?load(x.slice(2)):need(x)),module.exports},player=()=>load("stage.cjs");var LEFT=6e4,plays=globalThis[Symbol.for("opencode-pixel-mascots")]||=new Map,here=f=>new URL(f,import.meta.url),stamp=()=>{try{return Math.max(...["./packs/stage.cjs","./server.mj\
s","./gui/init.js"].map(f=>statSync(here(f)).mtimeMs))}catch{return 0}},started=stamp(),two=n=>String(n).padStart(2,"0"),dated=t=>{let d=new Date(t);return d.getFullYear()<2020?"":
`${two(d.getDate())}/${two(d.getMonth()+1)}/${d.getFullYear()}, ${two(d.getHours())}:${two(d.getMinutes())}`},version="";try{({version}=JSON.parse(readFileSync2(here("./package.jso\
n"),"utf8")))}catch{}function beat({window,kept,...x}){let t=Date.now();for(let[k,p2]of plays)t-p2.at>LEFT&&(p2.play.stop(),plays.delete(k));let p=plays.get(window);if(!p){if(!kept)
return{lost:!0};plays.set(window,p={play:player().createPlay({kept})})}p.at=t;let out=p.play.beat(x);return x.panel&&!x.panel.quick&&t-(p.told||0)>5e3&&(p.told=t,out.about={version,
at:dated(started),newer:stamp()>started}),out}var any={type:"object"},server_default={id:"pixel-mascots",async setup(ctx){await ctx.rpc?.register({id:"pixel-mascots",methods:{beat:{
input:any,output:any},leave:{input:any,output:any}},events:{}},{beat:async x=>beat(x),leave:async({window})=>(plays.get(window)?.play.stop(),plays.delete(window),{})})}};export{beat,server_default as default};
