// Scene screenshot tool (v43). Takes stage screenshots of every page of the
// given stories at the given screen sizes, so scenes can be checked by eye or
// compared pixel by pixel between two versions of the app.
//
//   node tools/scene-shots.js <dist folder> <out folder> "<mode>:<w>:<h>;..." <story ids>
//   e.g. node tools/scene-shots.js dist /tmp/new "d:1280:720;ov:360:800" 1,3,15
//
// mode d  = the reader page on its own (PC)
// mode ov = the reader inside the map's iframe overlay (phone, full screen)
// Needs Playwright (`npm i playwright`). Animations are switched off so two
// runs can be compared pixel for pixel.
const { chromium } = require("playwright"); const http=require("http"),fs=require("fs"),path=require("path");
const [root,out,sizes,ids]=[process.argv[2],process.argv[3],process.argv[4],process.argv[5]]; fs.mkdirSync(out,{recursive:true});
const T={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".jpg":"image/jpeg",".png":"image/png",".svg":"image/svg+xml",".mp3":"audio/mpeg"};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split("?")[0]);
 if(u==="/wrap"){const id=new URL("http://x"+q.url).searchParams.get("id");const src=id==="1"?"story/story1.html":"story/story.html?id="+id;r.setHeader("content-type","text/html");return r.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0"><iframe src="'+src+'" style="position:fixed;inset:0;width:100%;height:100%;border:0"></iframe><script>sessionStorage.setItem("biblekids.overlay","1")</script>');}
 fs.readFile(path.join(root,u),(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader("content-type",T[path.extname(u)]||"text/plain");r.end(d)})}).listen(0,async()=>{
 const base="http://localhost:"+srv.address().port; const b=await chromium.launch();
 for(const sz of sizes.split(";")){ const [mode,W,H]=sz.split(":");
  for(const id of ids.split(",").map(Number)){
   const c=await b.newContext({viewport:{width:+W,height:+H}}); await c.addInitScript(()=>{localStorage.setItem("biblekids.storyVersion","old");localStorage.setItem("biblekids.audioOn","off")});
   const p=await c.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
   const url= mode==="ov"? base+"/wrap?id="+id : base+(id===1?"/story/story1.html":"/story/story.html?id="+id);
   await p.goto(url); await p.waitForTimeout(1200);
   const fr= mode==="ov"? p.frames().find(f=>/story1?\.html/.test(f.url())):p;
   await fr.addStyleTag({content:"*{animation:none!important;transition:none!important}"});
   if(id===1) await fr.evaluate(()=>{const b=document.querySelector("#version-old-btn");if(b)b.click()}).catch(()=>{});
   let n= id===1? 11 : await fr.evaluate(()=>document.querySelectorAll("#progress .progress-dot").length);
   for(let i=(id===1?0:1);i<(id===1?n:n-1);i++){
     if(id===1){ if(i>0) await fr.click("#next-btn").catch(()=>{}); }
     else await fr.evaluate(i=>document.querySelectorAll("#progress .progress-dot")[i].click(),i);
     await p.waitForTimeout(700); const st=await fr.$(".stage"); await st.screenshot({path:`${out}/${mode}${W}x${H}-s${id}-p${i}.png`}); }
   if(errs.length) console.log("ERR",id,errs[0]); await c.close(); } }
 await b.close(); srv.close();});
