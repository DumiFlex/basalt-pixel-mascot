/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */
import{readFileSync}from"node:fs";import{createRequire}from"node:module";import{fileURLToPath}from"node:url";import{compileFunction}from"node:vm";var need=createRequire(import.meta.
url),load=name=>{let filename=fileURLToPath(new URL(`./packs/${name}`,import.meta.url)),module={exports:{}};return compileFunction(readFileSync(filename,"utf8"),["module","exports",
"require"],{filename})(module,module.exports,x=>x.startsWith("./")?load(x.slice(2)):need(x)),module.exports},player=()=>load("stage.cjs");var LEFT=6e4,plays=globalThis[Symbol.for("opencode-pixel-mascots")]||=new Map;function beat({window,kept,...x}){let t=Date.now();for(let[k,p2]of plays)t-p2.at>LEFT&&(p2.play.stop(),
plays.delete(k));let p=plays.get(window);if(!p){if(!kept)return{lost:!0};plays.set(window,p={play:player().createPlay({kept})})}return p.at=t,p.play.beat(x)}var any={type:"object"},
server_default={id:"pixel-mascots",async setup(ctx){await ctx.rpc?.register({id:"pixel-mascots",methods:{beat:{input:any,output:any},leave:{input:any,output:any}},events:{}},{beat:async x=>beat(
x),leave:async({window})=>(plays.get(window)?.play.stop(),plays.delete(window),{})})}};export{beat,server_default as default};
