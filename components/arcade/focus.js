import {polygon, signalIcon, parcel} from './art.js';

export function makeSignal(random=Math.random) {
 // Blanking is a single row-level event. No partially filled rows.
 const hold=random()<1/3;
 const cells=Array.from({length:5},(_,i)=>hold&&i!==2?2:Number(random()>=.5));
 return {cells,answer:hold?-1:cells[2]};
}
export function makeFilter(random=Math.random) {
 const bubbles=random()<.2;
 const target=!bubbles && random()<.5;
 const [shape,fill]=bubbles?[random()<.5?'triangle':'disc','bubble']:target?['triangle','stripe']:[['disc','stripe'],['triangle','plain'],['disc','plain']][Math.floor(random()*3)];
 return {shape,fill,answer:target?0:1};
}
export function makeSwitch(random=Math.random) {
 const top=random()<.5, sides=3+Math.floor(random()*6), irregular=!top&&random()<.5;
 return {top,sides,irregular,answer:top?Number(sides%2===0):Number(!irregular)};
}
export const deadlines={signal:1000,filter:1500,switch:3000};
export const speedMark=(ms,limit)=> ms<100 || ms>=limit?0:Math.round(100-60*Math.max(0,ms-220)/(limit-220));

// A zero always denotes a miss. An error on the last round has no follow-up.
export function focusScore(rounds) {
 let total=0, afterMiss=0, recovered=0, streak=0, longest=0;
 for(const {points} of rounds){
   total+=points;
   if(streak>0){
     afterMiss++;
     total+=points;
     if(points>0)recovered++;
   }
   streak=points===0?streak+1:0;
   longest=Math.max(longest,streak);
 }
 return {score:Math.round(total/Math.max(1,rounds.length+afterMiss)),afterMiss,recovered,longest};
}

function prompt(id) {
 if(id==='signal'){
   const {cells,answer}=makeSignal();
   const label=cells.map(d=>['left','right','blank'][d]).join(', ');
   const cue=cells.map(d=>`<span class="target-slot ${d===2?'empty':''}">${d===2?'':signalIcon(d)}</span>`).join('');
   return {answer,cue:cells,options:['Left','Right'],condition:answer<0?'Centre alone · wait':label,html:`<div class="arrow-row" role="img" aria-label="${label}">${cue}</div>`};
 }
 if(id==='filter'){
   const {shape,fill,answer}=makeFilter();
   const label=({bubble:'Bubbles',stripe:'Stripes',plain:'Solid fill'})[fill]+' · '+(shape==='disc'?'circle':'triangle');
   return {answer,cue:[shape,fill],options:['Accept','Pass'],condition:label,html:`<div class="shape-card" role="img" aria-label="${label}">${parcel(shape,fill)}</div>`};
 }
 const {top,sides,irregular,answer}=makeSwitch(), label=top?'Count sides':'Check regularity';
 const shape=`<div class="lane-poly"><svg viewBox="0 0 100 100" role="img" aria-label="Polygon">${polygon(sides,irregular)}</svg></div>`;
 return {answer,cue:[top,sides,irregular],options:top?['Odd','Even']:['Irregular','Regular'],condition:(top?'Top · '+sides+' sides':'Bottom · '+(irregular?'irregular':'regular')),html:`<div class="lanes"><div class="${top?'current':''}"><span>Top<b>Odd or even?</b></span>${top?shape:''}</div><div class="${top?'':'current'}"><span>Bottom<b>Irregular or regular?</b></span>${top?'':shape}</div></div>`,label};
}
const instruction={signal:'Follow the middle arrow. If it’s alone, don’t press.',filter:'Only accept striped triangles.',switch:'Top · Count sides. Bottom · Check regularity.'};

export function playFocus(c,id,count) {
 const limit=deadlines[id], rounds=[],times=[];
 let correct=0, phase='', item, start=0;
 const stage=c.stage;
 stage.innerHTML=`<div class="speed-game ${id}"><p>${instruction[id]}</p><div class="speed-scene" role="status"></div><div class="choices speed-choices"><button></button><button></button></div></div>`;
 const scene=stage.querySelector('.speed-scene'),buttons=stage.querySelectorAll('button');
 function next(){
   phase='waiting';
   item=prompt(id);
   c.hud('Round '+(rounds.length+1)+' of '+count,rounds.length/count,(limit/1000)+' s per turn');
   scene.innerHTML='<span class="crosshair" aria-label="Wait">+</span>';
   buttons.forEach((b,i)=>{b.disabled=id==='switch';b.innerHTML='<kbd>'+(i?'0':'1')+'</kbd> '+(id==='switch'?'Wait':item.options[i])});
   c.after(()=>{
     if(phase!=='waiting')return;
     scene.innerHTML=item.html;
     buttons.forEach((b,i)=>{b.disabled=false;b.innerHTML='<kbd>'+(i?'0':'1')+'</kbd> '+item.options[i]});
     phase='active';
     start=c.now();
     c.timer(limit,()=>submit(-1));
   },350+Math.random()*450);
 }
 function submit(choice){
   if(phase==='feedback'||(phase==='waiting'&&id==='switch'))return;
   const ms=phase==='waiting'?0:Math.max(0,c.now()-start);
   // A late key can arrive before the next animation frame. Score the
   // response at the deadline exactly as if the timer had fired first.
   if(ms>=limit)choice=-1;
   phase='feedback';
   c.stopTimer();
   const early=ms<100, held=item.answer===-1, ok=!early&&choice===item.answer;
   const earned=ok?(held?100:speedMark(ms,limit)):0;
   const expected=held?'Hold':item.options[item.answer];
   const note=early?'False start':choice<0?held?'Good hold':'Time’s up':ok?'Correct':held?'Wait when alone':'Incorrect';
   if(ok){correct++; if(!held)times.push(ms)}
   const weight=rounds.at(-1)?.points===0?'Double weight after miss':'';
   const time=choice<0||early?'':Math.floor(ms)+' ms';
   rounds.push({replay:[item.cue,choice,choice<0?limit:ms],label:'Round '+(rounds.length+1),points:earned,detail:[early?'False start':item.condition,early?'':(choice<0?'No key':item.options[choice])+' · expected '+expected,time,weight].filter(Boolean).join(' / ')});
   buttons.forEach(b=>{b.disabled=true});
   scene.innerHTML=`<div class="flash-score ${ok?'right':'wrong'}"><b>${note} · ${earned}/100</b><span>${early?'Wait for the cue':ok?time||'You left it alone':'Correct response · '+expected}</span></div>`;
   c.after(()=>{
     if(rounds.length<count)next();
     else {
       times.sort((a,b)=>a-b);
       const mid=Math.floor(times.length/2);
       const median=times.length?Math.round((times[mid]+times[(times.length-1)>>1])/2)+' ms':'—';
       const {score,afterMiss,recovered,longest}=focusScore(rounds);
       const recovery=afterMiss?recovered+' / '+afterMiss:'—';
       c.end({score,stats:[['Correct',correct+' / '+count],['Median correct',median],['Accuracy',Math.round(correct*100/count)+'%'],['Correct after miss',recovery]],rounds,
         note:'Each miss scores zero. The next round counts twice in your average, whether you get it right or wrong. '+
           (longest?'Your longest run of misses was '+longest+'.':'You made no mistakes.')+
           ' This describes your performance in this run only.'});
     }
   },ok?520:900);
 }
 buttons.forEach((b,i)=>{b.onclick=()=>submit(i)});
 c.keys(key=>{
   if(key==='1'||key==='ArrowLeft')submit(0);
   else if(key==='0'||key==='ArrowRight')submit(1);
   else return false;
 });
 next();
}
