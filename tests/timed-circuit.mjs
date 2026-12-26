// Run against a local preview: node tests/timed-circuit.mjs
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser=await chromium.launch({channel:"chrome"});
const problems=[];
const modes=[
 ["Signal Dock",".arrow-row",1000],
 ["Dispatch Filter",".sample-shape",1500],
 ["Harbour Dispatcher",".lane-poly",3000],
];

async function exercise([name,selector,limit],width){
 const page=await browser.newPage({baseURL:"http://127.0.0.1:3210",viewport:{width,height:740}});
 page.setDefaultTimeout(10000);
 page.on("pageerror",e=>problems.push(e.message));
 const board=page.locator(selector);
 const press=key=>page.keyboard.press(key);
 const step=ms=>page.clock.runFor(ms);
 try{
   const epoch=Date.UTC(2026,0,1);
   await page.clock.install({time:epoch});
   await page.goto("/games?game="+encodeURIComponent(name));
   await page.locator(".launch").waitFor();
   await page.getByRole("button",{name:"6",exact:true}).click();
   await page.clock.pauseAt(epoch+3600000);
   const click=selector=>page.locator(selector).evaluate(el=>el.click());
   await click(".launch");
   const feedback=page.locator(".flash-score");
   async function round(i,miss=false){
     // Step through the variable lead-in without losing response time.
     for(let n=0;n<56&&!(await board.count());n++)await step(16);
     assert.equal(await board.count(),1,name+" round "+(i+1)+" "+(await page.locator("main").first().innerText()).slice(0,250));
     assert.deepEqual(await page.locator(".speed-choices kbd").allTextContents(),["1","0"]);
     if(!i){
       const time=parseFloat(await page.locator(".clock-label").textContent());
       assert.ok(time<=limit/1000&&time>=limit/1000-.02);
       assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && document.querySelector(".speed-choices").getBoundingClientRect().bottom<=innerHeight));
       await press("2");
       assert.equal(await feedback.count(),0);
       await press("Escape");
       await step(limit+100);
       assert.equal(await board.isVisible(),false);
       await press("Escape");
       assert.equal(await board.isVisible(),true);
     }
     // Derive the answer from the actual rendered graphic, not the generator.
     const answer=await board.evaluate(el=>{
       if(el.matches(".arrow-row")){
         const cells=el.querySelectorAll(".target-slot");
         if(cells.length!==5)throw new Error("Expected five slots");
         const blanks=el.querySelectorAll(".empty").length;
         if(cells[2].matches(".empty")||![0,4].includes(blanks))throw new Error("Expected a full row or a lone centre");
         if(blanks===4)return null;
         return cells[2].querySelector("g").getAttribute("transform").includes("scale(-")?"1":"0";
       }
       if(el.matches(".sample-shape"))return el.matches(".triangle.stripe")?"1":"0";
       const points=[...el.querySelector("polygon").points];
       const lengths=points.map(({x,y},index)=>{
         const next=points[(index+1)%points.length];
         return Math.hypot(next.x-x,next.y-y);
       });
       const regular=Math.max(...lengths)-Math.min(...lengths)<.01;
       if(el.parentElement.matches(":first-child")){
         if(!regular)throw new Error("Top lane must be regular");
         return points.length%2?"1":"0";
       }
       return regular?"0":"1";
     });
     const choice=miss ? (answer==="1"?"0":"1") : answer;
     await step(160);
     if(choice===null)await step(limit-130);
     else if(i%2)await click(".speed-choices button:"+(choice==="1"?"first":"last")+"-child");
     else await press(choice);
     assert.match(await feedback.textContent(),miss?/· 0\/100/:/100\/100/);
     await step(miss?930:550);
   }
   for(let i=0;i<6;i++)await round(i);
   assert.equal(await page.locator(".mark strong").textContent(),"100");
   assert.equal((await page.locator(".score-stats b").allTextContents()).at(-1),"—");
   assert.equal(await page.locator(".profile-rows button").count(),10);
   assert.equal(await page.locator(".spider circle").count(),1);
   assert.equal(await page.locator(".round-row").count(),6);
   assert.match(await page.locator(".run-target b").textContent(),/Match your 100/);
   if(width===1280){
     await click("[data-replay]");
     for(let i=0;i<6;i++)await round(i,i<3);
     assert.equal(await page.locator(".mark strong").textContent(),"44");
     assert.match(await page.locator(".run-records").textContent(),/Personal best · 100\/100\s*-56 vs previous 100/);
     assert.equal((await page.locator(".score-stats b").allTextContents()).at(-1),"1 / 3");
     assert.equal(await page.locator(".round-row").filter({hasText:"Double weight after miss"}).count(),3);
   }
   await click(".full-profile");
   await step(100);
   await page.locator(".profile-box input").waitFor({state:"attached"});
   if(name==="Signal Dock"){
     const input=page.locator(".profile-box input");
     for(const n of [100,10000]){
       await input.setInputFiles({name:"sample.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({signal:Array(n).fill(40)}))});
       await page.locator(".sample-note").filter({hasText:"signal · "+n}).waitFor();
       assert.equal(await page.locator('[data-name="signal"] strong').textContent(),(n===100?"99":"100")+"/100");
     }
   }
   console.log(name,width,"px: keys, clicks, pause, score and profile passed");
 }finally{await page.close()}
}
try{
 for(const width of [360,1280])for(const mode of modes)await exercise(mode,width);
 assert.deepEqual(problems,[]);
}finally{await browser.close()}
