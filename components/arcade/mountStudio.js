import {catalog, timedIds, classicIds, band} from './catalog.js';
import {picture,signalIcon} from './art.js';
import {runClock} from './clock.js';
import {playFocus} from './focus.js';
import {memoryGames} from './memory.js';
import {learningGames} from './learning.js';
import {decisionsGames, pokerGuide} from './decisions.js';
import {profile,remember} from './profile.js';

const games={...memoryGames,...decisionsGames,...learningGames};
const arrow='<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="M3 10h14m-6-6 6 6-6 6"/></svg>';
const pauseIcon='<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" rx="1" width="3.5" height="12"/><rect x="8.5" y="1" rx="1" width="3.5" height="12"/></svg>';
const keyDemo=`<div class="key-demo"><span>${[0,0,1,0,1].map(signalIcon).join('')}</span><b>Press 0</b><span>${signalIcon(1)}</span><b>Wait</b></div>`;

export function mountStudio(host,id,navigate,website=false){
 const game=catalog.find(g=>g.id===id);
 let session,count=12;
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
   const classic=website&&classicIds.includes(id);
   host.innerHTML=title(game.name,game.skill)+`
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
       <ol>${game.rules.map(rule=>'<li>'+rule+'</li>').join('')}</ol>
       ${id==='poker'?pokerGuide:''}
       ${timed?`<div class="run-length"><b>Rounds</b><div class="seg">${[6,12,40].map(n=>'<button aria-pressed="'+(count===n)+'">'+n+'</button>').join('')}</div></div>`:''}
       <button class="primary launch">Start game ${arrow}</button>
       ${classic?`<a href="/games?game=${encodeURIComponent(game.name)}&classic=1" class="original">Original drill &amp; account reports</a>`:''}
     </div>
   </section>
   <div class="under-note">Practice scores stay in this browser. <button class="quiet" data-scores>Skills profile ${arrow}</button></div>`;
   q('.leave').onclick=leave;
   q('[data-scores]').onclick=()=>navigate('Profile');
   q('.launch').onclick=start;
   host.querySelectorAll('.seg button').forEach(btn=>btn.onclick=()=>{
     q('.seg [aria-pressed=true]').setAttribute('aria-pressed','false');
     count=Number(btn.textContent);btn.setAttribute('aria-pressed','true');
   });
 }
 function start(){
   scroll();
   host.innerHTML=`<div class="run-shell">
   <div class="run-title"><h1>${game.name}</h1><button class="quiet" data-pause>${pauseIcon} Pause</button></div>
   <div class="play-card"><div class="run-board">
     <div class="run-hud"><b class="run-label"></b><span class="clock-label"></span><span class="run-status"></span></div>
     <div class="run-meter"><i></i></div>
     <div class="round-stage" tabindex="-1"></div>
     <div class="clock-base"><i class="clock-fill"></i></div>
   </div>
   <div class="hold-mask" hidden role="dialog" aria-label="Paused"><h2>Game paused</h2><p>Resume when you’re ready.</p><button class="primary" data-resume>Resume game</button><button class="quiet" data-exit>Leave game</button></div>
   </div>
   <div class="under-note"><button class="quiet" data-leave>Leave game</button><span>Esc to pause</span></div></div>`;
   q('[data-exit]').onclick=leave;
   q('[data-leave]').onclick=leave;
   session=runClock(host,end);
   if(timedIds.includes(id))playFocus(session,id,count);
   else games[id](session);
 }
 function end(result){
   scroll();
   const saved=remember(id,result.score);
   const next=catalog[catalog.indexOf(game)+1];
   host.innerHTML=title(game.name,'Run complete','All games')+`
   <div class="recap-card">
   <div class="mark-area">
   <div class="mark" style="--amount:${result.score}%"><div><strong>${result.score}</strong><span>/100</span></div></div>
   <div class="score-text"><span class="micro">Practice points</span><h2>${band(result.score)}</h2>
   <div class="score-stats">${result.stats.map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div></div></div>
   <p>${result.note}</p>${!saved?'<p>Storage unavailable. Results will only last for this tab.</p>':''}
   <div class="result-actions"><button class="primary" data-next-game>${next?'Next · '+next.name:'View full profile'} ${arrow}</button>
   <button class="quiet" data-replay>Play again</button><button class="quiet" data-rules>Instructions</button></div>
   <details class="score-help"><summary>Review ${result.rounds.length} rounds</summary>
   ${result.rounds.map(r=>`<div class="round-row"><b>${r.label}</b><span>${r.detail}</span><strong>${r.points}/100</strong></div>`).join('')}</details>
   </div><div class="studio-profile"></div><button class="quiet full-profile">Open full profile ${arrow}</button>`;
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
 return ()=>{session?.dispose();host.replaceChildren()};
}
