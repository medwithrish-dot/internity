import {beginRanked,finishRanked} from './boardSync.js';
import {catalog, timedIds, classicIds, band} from './catalog.js';
import {picture,signalIcon} from './art.js';
import {runClock} from './clock.js';
import {playFocus} from './focus.js';
import {memoryGames} from './memory.js';
import {learningGames} from './learning.js';
import {shapeGuide} from './sky.js';
import {teachDaybreak, forecastReport} from './forecastLesson.js';
import {decisionsGames, pokerGuide} from './decisions.js';
import {profile} from './profile.js';
import {practice,remember,retryGoal} from './progress.js';

const games={...memoryGames,...decisionsGames,...learningGames};
const arrow='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
const pauseIcon='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" rx="1" width="3.5" height="12"/><rect x="8.5" y="1" rx="1" width="3.5" height="12"/></svg>';
const keyDemo=`<div class="key-demo"><span>${[0,0,1,0,1].map(signalIcon).join('')}</span><b>Press 0</b><span>${signalIcon(1)}</span><b>Wait</b></div>`;

function challenge(game,{previous,row,streak}){
 const {score,best,rounds}=row;
 const reached=previous && score>=retryGoal(game.id,previous);
 const record=previous && score>previous.best;
 const delta=previous?score-previous.score:0;
 const length=previous?.rounds && previous.rounds!==rounds?' ('+previous.rounds+' rounds)':'';
 const change=!previous?'First run':(delta===0?'Level with':(delta>0?'+':'')+delta+' vs')+' previous '+previous.score+length;
 const target=retryGoal(game.id,row);
 const goal=score===100?'Match your 100':target===100?'Aim for 100':'Aim for '+target+' or more';
 return `<section class="run-progress" aria-label="Your progress">
   <div class="run-records">
     <strong>${record?'New personal best':'Personal best'} · ${best}/100</strong>
     <span class="${delta>0?'run-up':''}">${change}</span>
     <span>${streak}-day streak</span>
   </div>
   <div class="run-target"><b>${reached?'Goal reached · ':''}${goal}</b><span>${game.tip}</span></div>
 </section>`;
}

export function mountStudio(host,id,navigate,website=false,canRank=false){
 const game=catalog.find(g=>g.id===id);
 let releaseLesson,ticket;
 let session,count=practice().results[id]?.rounds??12;
 const q=selector=>host.querySelector(selector);
 const scroll=()=>window.scrollTo({top:0,behavior:'instant'});
 const leave=()=>navigate('');
 function title(text,subtitle,action='Leave game'){
   return `<div class="studio-title"><div><span class="micro">${subtitle}</span><h1>${text}</h1></div><button class="quiet leave">${arrow}${action}</button></div>`;
 }
 function intro(){
   if(!game){
     host.innerHTML=title('Your progress','Cognitive games','All games')+'<div class="studio-profile"></div>';
     q('.leave').onclick=leave;
     profile(q('.studio-profile'),navigate,true);return;
   }
   const timed=timedIds.includes(id);
   const last=practice().results[id];
   const classic=website&&classicIds.includes(id);
   const personal=last?`<div class="game-personal"><span>Last ${last.score}</span><span>Best ${last.best}</span><b>${last.score===100?'Match 100':'Goal '+retryGoal(id,last)}</b></div>`:'';
   const steps='<ol>'+game.rules.map(rule=>'<li>'+rule+'</li>').join('')+'</ol>';
   host.innerHTML=title(game.name,game.skill)+(id==='forecast'?`
   <section class="preflight lr-intro">
     <div class="briefing"><h2>How to play</h2>${personal}${steps}</div>
     <div class="lr-wrap lr-demo" role="region" aria-label="Untimed Daybreak practice"></div>
     <div class="lr-start">
       <span class="micro">The eight shapes</span>${shapeGuide}
       <button class="primary launch">Start Daybreak ${arrow}</button>
       <p>The game starts with fresh odds. Only the examples show past results.</p>
     </div>
   </section>`:`
   <section class="preflight">
     <div class="art-slab">
       <div class="gameArt ${game.tone}">${picture(id)}</div>
       <div class="art-body"><span class="micro">Scoring · 100 points</span>
       <p>${game.score}</p>
       ${id==='signal'?keyDemo:''}
       </div>
     </div>
     <div class="briefing">
       <h2>How to play</h2>
       ${personal}${steps}
       ${id==='poker'?pokerGuide:''}
       ${timed?`<div class="run-length"><b>Rounds</b><div class="seg">${[6,12,40].map(n=>'<button aria-pressed="'+(count===n)+'">'+n+'</button>').join('')}</div></div>`:''}
       <button class="primary launch">Start game ${arrow}</button>
       ${classic?`<a href="/games?game=${encodeURIComponent(game.name)}&classic=1" class="original">Original drill &amp; account reports</a>`:''}
     </div>
   </section>`)+`
   <div class="under-note"><a class="quiet" href="/games/leaderboard?game=${id}">Leaderboard</a> · Private unless you join. <button class="quiet" data-scores>Skills profile ${arrow}</button></div>`;
   q('.leave').onclick=leave;
   q('[data-scores]').onclick=()=>navigate('Profile');
   if(id==='forecast') releaseLesson=teachDaybreak(q('.lr-demo'), game.score);
   q('.launch').onclick=start;
   host.querySelectorAll('.seg button').forEach(btn=>btn.onclick=()=>{
     q('.seg [aria-pressed=true]').setAttribute('aria-pressed','false');
     count=Number(btn.textContent);btn.setAttribute('aria-pressed','true');
   });
 }
 function start(){
   releaseLesson?.();
   releaseLesson=undefined;
   scroll();
   host.innerHTML=`<div class="run-shell">
   <div class="run-title"><h1>${game.name}</h1><button class="quiet" data-pause>${pauseIcon} Pause</button></div>
   <div class="play-card"><div class="run-board">
     <div class="run-hud"><b class="run-label"></b><span class="clock-label"></span><span class="run-status"></span></div>
     <div class="run-meter"><i></i></div>
     <div class="round-stage" tabindex="-1"></div>
     <div class="clock-base" ${id==='safe'?'hidden':''}><i class="clock-fill"></i></div>
   </div>
   <div class="hold-mask" hidden role="dialog" aria-label="Paused"><h2>Game paused</h2>${id==='forecast'?
     '<p class="lr-reminder">Remember the two shapes together. Pick Day (1) or Night (0) within 3 seconds. The reveal is a clue for next time. You score for the more likely sky, even when the other one appears.</p>':
     '<p>Resume when you’re ready.</p>'}<button class="primary" data-resume>Resume game</button><button class="quiet" data-exit>Leave game</button></div>
   </div>
   <div class="under-note"><button class="quiet" data-leave>Leave game</button><span>Esc to pause</span></div></div>`;
   q('[data-exit]').onclick=leave;
   q('[data-leave]').onclick=leave;
   ticket=beginRanked(id,canRank);
   session=runClock(host,end);
   if(timedIds.includes(id))playFocus(session,id,count);
   else games[id](session);
 }
 function end(result){
   if(id==='safe' && !result.rounds.length){scroll();intro();return;}
   scroll();
   const progress=remember(id,result.score,count);
   const next=catalog[catalog.indexOf(game)+1];
   host.innerHTML=title(game.name,'Run complete','All games')+`
   <div class="recap-card">
   <div class="mark-area">
   <div class="mark" style="--amount:${result.score}%"><div><strong>${result.score}</strong><span>/100</span></div></div>
   <div class="score-text"><span class="micro">Practice points</span><h2>${band(result.score)}</h2>
   <div class="score-stats">${result.stats.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div></div></div>
   ${challenge(game,progress)}
   <div class="under-note"><span data-standing></span><a class="quiet" href="/games/leaderboard?game=${id}">Leaderboard →</a></div>
   <p>${result.note}</p>${!progress.saved?'<p>Storage unavailable. Results will only last for this tab.</p>':''}
   <div class="result-actions"><button class="primary" data-replay>Play again ${arrow}</button>
   <button class="quiet" data-next-game>${next?'Next · '+next.name:'View full profile'} ${arrow}</button>
   <button class="quiet" data-rules>Instructions</button></div>
   ${result.forecast?forecastReport(result.forecast):''}
   <details class="score-help"><summary>Review ${result.rounds.length} rounds</summary>
   ${result.rounds.map(r=>`<div class="round-row"><b>${r.label}</b><span>${r.detail}</span><strong>${r.points===null?'Unscored':r.points+'/'+(r.maxPoints??100)}</strong></div>`).join('')}</details>
   </div><div class="studio-profile"></div><button class="quiet full-profile">Open full profile ${arrow}</button>`;
   void finishRanked(id,result,ticket,q('[data-standing]'));
   host.querySelectorAll('.recap-card .round-row').forEach((row,i)=>{
     const review=result.rounds[i].review;
     if(review)row.append(review);
   });
   q('.leave').onclick=leave;
   q('[data-next-game]').onclick=()=>navigate(next?.name??'Profile');
   q('[data-replay]').onclick=start;
   q('[data-rules]').onclick=intro;
   q('.full-profile').onclick=()=>navigate('Profile');
   profile(q('.studio-profile'),navigate,false);
 }
 intro();
 return ()=>{releaseLesson?.();session?.dispose();host.replaceChildren()};
}
