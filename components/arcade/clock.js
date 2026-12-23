// A single logical clock drives deadlines, memory cues and moving geometry.
// Pausing hides the board and freezes all clocks, including the response clock.
export function runClock(root,end) {
 const get=selector=>root.querySelector(selector);
 const bar=get('.clock-fill'),remaining=get('.clock-label'),overlay=get('.hold-mask');
 const board=get('.run-board'),stage=get('.round-stage');
 let suspended=null,offset=0, frameId,disposed=false, handler, timer;
 let queue=[],frames=[];
 const now=()=>(suspended??performance.now())-offset;
 const stopTimer=()=>{
    timer=null;bar.style.transform='scaleX(0)';remaining.textContent='';
 };
 function tick(){
   if(disposed||suspended!=null)return;
   const t=now();
   const jobs=queue.filter(q=>q.at<=t);
   queue=queue.filter(q=>q.at>t);
   const draw=frames;frames=[];
   for(const task of jobs)if(!disposed)task.fn();
   if(timer&&!disposed){
     // A queued job may have started a new turn since the frame began.
     const left=Math.min(timer.duration,timer.until-now());
     if(left<=0){
       const cb=timer.fn;
       stopTimer();
       cb();
     }else {
       bar.style.transform='scaleX('+Math.min(1,left/timer.duration)+')';
       remaining.textContent=(Math.ceil(left/10)/100).toFixed(2)+' s';
     }
   }
   for(const fn of draw)if(!disposed)fn();
   if(!disposed)frameId=requestAnimationFrame(tick);
 }
 function pause(){
   if(suspended!=null||disposed)return;
   suspended=performance.now();cancelAnimationFrame(frameId);
   overlay.hidden=false;board.inert=true;
   get('[data-resume]').focus({preventScroll:true});
 }
 function resume(){
   if(suspended==null||disposed)return;
   offset+=performance.now()-suspended;
   suspended=null;board.inert=false;overlay.hidden=true;
   stage.focus({preventScroll:true});
   frameId=requestAnimationFrame(tick);
 }
 function key(e){
   if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing||e.repeat)return;
   if(e.key==='Escape'){e.preventDefault();if(suspended==null)pause();else resume();return}
   if(disposed||!handler||suspended!=null||e.key==='Tab')return;
   if(e.target instanceof HTMLButtonElement&&!stage.contains(e.target)&&['Enter',' '].includes(e.key))return;
   if(handler(e.key)!==false)e.preventDefault();
 }
 const visibility=()=>{if(document.hidden)pause()};
 function dispose(){
   disposed=true;cancelAnimationFrame(frameId);
   window.removeEventListener('keydown',key);
   window.removeEventListener('blur',pause);
   document.removeEventListener('visibilitychange',visibility);
   queue=[];frames=[];handler=null;timer=null;
 }
 window.addEventListener('keydown',key);
 window.addEventListener('blur',pause);
 document.addEventListener('visibilitychange',visibility);
 get('[data-pause]').onclick=pause;get('[data-resume]').onclick=resume;
 stage.focus({preventScroll:true});
 frameId=requestAnimationFrame(tick);
 if(document.hidden)pause();
 return {stage,now,dispose,stopTimer,
  hud(label,value,status){
    get('.run-label').textContent=label;get('.run-status').textContent=status;
    get('.run-meter i').style.width=(value*100)+'%';
  },
  timer(ms,fn){timer={until:now()+ms,duration:ms,fn}},
  after(fn,ms){queue.push({at:now()+ms,fn})},
  frame(fn){frames.push(fn)},
  keys(fn){handler=fn},
  end(data){if(!disposed){dispose();end(data)}}
 };
}
