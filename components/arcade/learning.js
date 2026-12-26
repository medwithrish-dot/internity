export const learningGames = {};
export let shapeGuide;

// Integrating two whole-number harmonics gives a smooth, repeating speed
// pattern. The combined amplitude stays below 1 so travel never reverses.
export function dialTravel(lock, turns) {
  if (lock===1) return turns*360;
  const wave=1+(lock-2)%5, depth=Math.min(.95,.5+.11*(lock-2));
  const phase=2*Math.PI*turns;
  const surge=.68*Math.sin(wave*phase)/wave + .32*Math.sin((wave+2)*phase)/(wave+2);
  return 360*(turns+depth*surge/(2*Math.PI));
}

export const levelsPerSet = 15;
export const pinsPerSet = 2 * levelsPerSet;

// Generate once per set. Replaying a pin uses its original starting angle,
// target, direction and rhythm, even after returning to the first level.
export function pinSet(previous = []) {
  return Array.from({length:pinsPerSet}, (_,i) => {
    const level = Math.floor(i/2)+1;
    const dir = i%2 ? -1 : 1;
    const target = previous[i]
      ? (previous[i].target + 15*(1 + Math.floor(Math.random()*23))) % 360
      : 15*Math.floor(Math.random()*24);
    return {
      level, dir, target,
      initial:target-dir*(125+Math.random()*110),
      width:84-4*(level-1),
      turn:2200-70*(level-1)
    };
  });
}

/* Standalone games. The host owns pause-aware scheduling and global controls. */
(() => {
  "use strict";
  const TWO = n => String(n).padStart(2, "0");
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  function mix(a) {
    const out = [...a];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  // Two symbols in each pair. Each catalogue is fixed for one run.
  const forms = [
    ["Circle", "#2851e0", '<circle cx="40" cy="40" r="31"/><circle cx="40" cy="40" r="17" fill="#fff" opacity=".26"/>'],
    ["Square", "#714ace", '<rect x="12" y="12" width="56" height="56" rx="5"/><path d="M12 35V17Q12 12 17 12H63Q68 12 68 17V35Z" fill="#fff" opacity=".23"/>'],
    ["Triangle", "#028178", '<path d="M40 7 76 68H4Z"/><path d="M40 7 40 68H4Z" fill="#fff" opacity=".24"/>'],
    ["Hive", "#d7791a", '<path d="M40 5 71 22V58L40 75 9 58V22Z"/><path d="M9 22 40 40 71 22 40 5Z" fill="#fff" opacity=".29"/><path d="M40 40 40 75 71 58V22Z" fill="#75462e" opacity=".2"/>'],
    ["Kite", "#db4955", '<path d="M40 3 71 30 40 77 9 30Z"/><path d="M40 3V77L9 30Z" fill="#fff" opacity=".26"/><path d="M9 30 40 3 71 30Z" fill="#fff" opacity=".17"/>'],
    ["Butterfly", "#9c3b92", '<path d="M40 40C-16-23 4 50 22 44 1 69 35 82 40 49 45 82 79 69 58 44 76 50 96-23 40 40Z"/><path d="M40 49C35 82 1 69 22 44L40 40 58 44C79 69 45 82 40 49" fill="#fff" opacity=".25"/><path d="M40 48V30M40 35 33 23M40 35 47 23" stroke="currentColor" stroke-linecap="round" stroke-width="3"/>'],
    ["Wave", "#1475b6", '<path d="M5 24Q22 8 40 24T75 24V39Q57 55 40 39T5 39Z"/><path d="M5 47Q22 31 40 47T75 47V62Q57 78 40 62T5 62Z" opacity=".67"/>'],
    ["Clover", "#368746", '<path d="M40 40C-5 54 4 3 40 11 76 3 85 54 40 40Z"/><circle cx="40" cy="54" r="19"/><circle cx="26" cy="40" r="18"/><circle cx="54" cy="40" r="18"/><circle cx="40" cy="40" r="11" fill="white" opacity=".27"/>']
  ];
  function tile(i) {
    const [name, color, art] = forms[i];
    return `<div class="lr-stamp"><svg viewBox="0 0 80 80" aria-hidden="true" color="${color}" fill="currentColor">${art}</svg><span>${name}</span></div>`;
  }
  shapeGuide = '<div class="lr-guide" role="group" aria-label="All eight shapes">'+forms.map((_,i)=>tile(i)).join("")+'</div>';
  function weather(day) {
    const art = day
      ? '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
      : '<path fill="currentColor" d="M20 16.6A9 9 0 0 1 8 4a9.4 9.4 0 1 0 12 12.6Zm-2-15L19.1 5 22 6l-2.9 1L18 10.4 16.9 7 14 6l2.9-1Z"/>';
    return '<svg class="lr-weather" aria-hidden="true" viewBox="0 0 24 24">' + art + '</svg>' + (day ? "Day" : "Night");
  }
  const landscape = `<svg class="lr-horizon" aria-hidden="true" viewBox="0 0 800 180" preserveAspectRatio="none">
    <path d="M0 105 109 63 214 110 375 76 574 119 730 55 800 66V180H0Z" fill="currentColor" opacity=".07"/>
    <path d="M0 82Q75 82 190 133T435 132Q497 80 644 137Q725 99 800 104V180H0Z" fill="currentColor" opacity=".1"/>
    <path d="M0 160Q85 115 208 157T437 152Q584 112 800 155V180H0Z" fill="currentColor" opacity=".13"/>
    <g stroke="currentColor" stroke-width="2.5" opacity=".32" stroke-linecap="round" fill="none"><path d="M72 29h98m-53-10h57m468 7h28m-12 8h74m-73-17h44"/><path d="m35 70 5-5-5-5m-5 5h10m683 7h10m-5-5v10"/></g>
  </svg>`;
  learningGames.forecast = function(c) {
    // Every symbol appears twice, so no individual symbol identifies a pair.
    const pairDefs = [[0,1],[2,3],[1,4],[2,5],[5,6],[7,3],[6,4],[7,0]];
    const odds = mix([95,90,70,50,40,30,15,10]);
    const pairs = pairDefs.map(([a,b],i)=>({
      name: forms[a][0] + " + " + forms[b][0], html:tile(a) + tile(b), day:odds[i]
    }));
    const deck = [];
    for (let block=0; block<9; block++) {
      const group = mix(pairs);
      if (group[0] === deck[deck.length-1]) group.reverse();
      deck.push(...group);
    }
    const finals = mix([
      ...mix(pairs.filter(x=>x.day>50)).slice(0,2),
      ...mix(pairs.filter(x=>x.day<50)).slice(0,2),
      pairs.find(x=>x.day===50)
    ]);
    if (finals[0] === deck[71]) finals.reverse();
    deck.push(...finals);
    const rounds = [], ratings = [];
    let i=0, earned=0, possible=0, matched=0, misses=0, correct=0, judgements=0;
    const stage=c.stage, el=selector=>stage.querySelector(selector);
    function summary() {
      const score = possible ? Math.round(100*earned/possible) : 0;
      const confidence = ratings.length ? mean(ratings).toFixed(1)+'/10' : '—';
      c.end({
        score,
        stats:[["Likely picks",correct+" / "+judgements],["Matches",matched+" / 77"],["Confidence",confidence],["Timeouts",String(misses)]],
        note:"The first 16 calls were for learning. Later choices earn credit for the more likely sky, weighted by the gap between day and night. Even odds and confidence ratings do not affect your score. Matches count actual draws, which include chance.",
        rounds
      });
    }
    function trial() {
      if (i===deck.length) return summary();
      const pair=deck[i], final=i>=72, learn=i<16;
      const outcome = Math.random()*100 < pair.day;
      c.hud(final ? "Prediction "+(i-71)+" of 5" : "Round "+(i+1)+" of 72",i/deck.length,learn?"Learn the pairs":final?"Confidence check":"Pattern learning");
      stage.innerHTML=`<div class="lr-wrap lr-forecast">
        <div class="lr-sky">
          ${landscape}
          <div class="lr-sky-question">Which sky is more likely?</div>
          <div class="lr-pair" role="group" aria-label="${pair.name}">${pair.html}</div>
          <div class="lr-outcome" role="status">${learn?"Learn the odds from each reveal.":final?"Rate your confidence after this choice.":"Each pair keeps the same odds."}</div>
        </div>
        <div class="lr-response">
          <div class="choices">
            <button type="button" data-choice="1" aria-keyshortcuts="1"><kbd>1</kbd>${weather(true)}</button>
            <button type="button" data-choice="0" aria-keyshortcuts="0"><kbd>0</kbd>${weather(false)}</button>
          </div>
        </div>
      </div>`;
      const sky=el(".lr-sky"), title=el(".lr-sky-question"), result=el(".lr-outcome"), actions=el(".lr-response");
      const start=c.now();
      let answered=false, revealed=false;
      function reveal(choice,rating) {
        if (revealed) return;
        revealed=true;
        c.keys(()=>false);
        const late=choice===null, even=pair.day===50, optimal=!late && choice===(pair.day>50);
        const gap=Math.abs(2*pair.day-100);
        const points=late?0:even?50:optimal?100:0;
        if (!learn && !even) {
          possible+=gap;
          judgements++;
          if (optimal) {correct++;earned+=gap;}
        }
        if (late) misses++;
        if (choice===outcome) matched++;
        if (rating!==null) ratings.push(rating);
        const label=late?"No answer":choice?"Day":"Night";
        const observed=outcome?"Day":"Night";
        const ratingText=rating===null?"":" · Confidence "+rating+"/10";
        const annotation=learn?" · Learning only":even?" · Even odds, unscored":"";
        rounds.push({
          label:(final?"Prediction "+(i-71):"Round "+(i+1))+" · "+pair.name,
          points, detail:(late?label:label+" chosen")+" · "+observed+" drawn · "+pair.day+"% day"+ratingText+annotation
        });
        sky.classList.add(outcome?"lr-day":"lr-night");
        title.innerHTML=weather(outcome)+" appeared";
        result.textContent=late?"Time ran out · "+observed+" appeared":label+" chosen · "+(choice===outcome?"Matched":observed+" appeared");
        if (final && !late) actions.innerHTML='<div class="lr-post">Confidence recorded · '+rating+'/10</div>';
        c.after(()=>{i++;trial();},final?1000:learn?770:600);
      }
      function rate(choice) {
        title.textContent="How sure are you?";
        result.textContent=(choice?"Day":"Night")+" chosen · Take your time.";
        actions.innerHTML=`<div class="lr-confidence">
          <div class="lr-scale" role="group" aria-label="Confidence from zero to ten">${Array.from({length:11},(_,x)=>`<button type="button" data-rating="${x}" aria-pressed="false">${x}</button>`).join("")}</div>
          <div class="lr-anchors"><span>0 · Guessing</span><span>10 · Certain</span></div>
          <button type="button" class="primary lr-save" disabled>Confirm rating</button>
        </div>`;
        const buttons=[...actions.querySelectorAll("[data-rating]")], save=el(".lr-save");
        let rating=null;
        function choose(x) {
          rating=x;
          buttons.forEach((b,n)=>b.setAttribute("aria-pressed",String(n===x)));
          if(buttons.includes(document.activeElement)) buttons[x].focus({preventScroll:true});
          save.disabled=false;
          save.textContent="Confirm "+x+"/10";
        }
        buttons.forEach((b,x)=>b.onclick=()=>choose(x));
        save.onclick=()=>{if (rating!==null) reveal(choice,rating);};
        c.keys(key=>{
          if (/^[0-9]$/.test(key)) choose(+key);
          else if (key==="Home") choose(0);
          else if (key==="End") choose(10);
          else if (key==="ArrowRight" || key==="ArrowLeft") choose(Math.max(0,Math.min(10,(rating??5)+(key==="ArrowRight"?1:-1))));
          else if (key==="Enter" && rating!==null && (!buttons.includes(document.activeElement) || buttons[rating]===document.activeElement)) reveal(choice,rating);
          else return false;
        });
      }
      function answer(choice) {
        if (answered) return;
        answered=true;
        c.stopTimer();
        if(c.now()-start>=3000) choice=null;
        actions.querySelectorAll("button").forEach(b=>{
          b.disabled=true;
          if(choice!==null && Number(b.dataset.choice)===Number(choice)) b.classList.add("lr-selected");
        });
        if (final && choice!==null) rate(choice);
        else reveal(choice,null);
      }
      el('[data-choice="1"]').onclick=()=>answer(true);
      el('[data-choice="0"]').onclick=()=>answer(false);
      c.keys(key=>{
        if (key==="1" || key==="0") answer(key==="1");
        else return false;
      });
      c.timer(3000,()=>answer(null));
    }
    trial();
  };

  function point(angle,r) {
    const a = angle * Math.PI / 180;
    return [Number((150+Math.sin(a)*r).toFixed(2)),Number((150-Math.cos(a)*r).toFixed(2))];
  }
  function dial(target,width) {
    const [x1,y1]=point(target-width/2,110), [x2,y2]=point(target+width/2,110);
    const ticks=Array.from({length:60},(_,n)=>`<path transform="rotate(${n*6} 150 150)" d="M150 18v${n%5===0?9:4}" stroke-width="${n%5===0?2.4:1.4}" opacity="${n%5===0?".9":".43"}"/>`).join("");
    return `<svg class="lr-dial" viewBox="0 0 300 300" role="img" aria-label="Moving white marker and mint target arc">
      <defs>
        <linearGradient id="lr-metal" x1="0" x2=".6" y1="0" y2="1">
          <stop stop-color="#435a92"/><stop offset=".54" stop-color="#142444"/><stop offset="1" stop-color="#233969"/>
        </linearGradient>
        <radialGradient id="lr-face"><stop stop-color="#283c72"/><stop offset="1" stop-color="#122146"/></radialGradient>
      </defs>
      <circle cx="150" cy="150" r="146" fill="url(#lr-metal)" stroke="#1b2a4c" stroke-width="2"/>
      <circle cx="150" cy="150" r="138" fill="#101b39" stroke="#607bb2" stroke-width="1.2"/>
      <g stroke="#d0deff" stroke-linecap="round">${ticks}</g>
      <circle cx="150" cy="150" r="110" stroke="#344777" stroke-width="19" fill="none"/>
      <path d="M${x1} ${y1} A110 110 0 0 1 ${x2} ${y2}" fill="none" stroke-width="19" stroke="#56e6b1"/>
      <g transform="rotate(${target} 150 150)">
        <path d="M150 16v10m0 5v18" stroke="#101b39" stroke-width="2.3"/>
        <circle cx="150" cy="21" r="4" fill="#7affce"/>
      </g>
      <circle cx="150" cy="150" r="91" fill="url(#lr-face)" stroke="#465993" stroke-width="1.5"/>
      <g class="lr-hand">
        <path d="M150 16 142 28v28l8 9 8-9V28Z" fill="#fff" stroke="#0b1635" stroke-width="2"/>
        <path d="M150 26V53" stroke="#3356db" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g text-anchor="middle" fill="#fff">
        <text x="150" y="120" class="lr-readout" fill="#bfcfff" font-size="13" font-weight="700" letter-spacing="1.7">LOCK</text>
        <text x="150" y="169" class="lr-display" font-size="40" font-weight="780"></text>
        <text x="150" y="196" class="lr-turn" font-size="14" fill="#dbe5ff" font-weight="560"></text>
      </g>
    </svg>`;
  }
  learningGames.safe = function(c) {
    const stage=c.stage, el=selector=>stage.querySelector(selector);
    const sessionStart=c.now(), rounds=[];
    // Count each obstacle once per set, even after several misses on it.
    const missed=new Map();
    let obstacles=0, recovered=0;
    let set=pinSet(), cleared=0, pins=0, hits=0, best=0, points=0, longest=0;
    let ended=false;
    function finish() {
      if(ended) return;
      ended=true;
      const attempts=rounds.length;
      const recovery=obstacles
        ? "You later cleared "+recovered+" of "+obstacles+" previously missed "+(obstacles===1?"pin. ":"pins. ")
        : "You cleared every pin you attempted. ";
      const seconds=Math.floor((c.now()-sessionStart)/1000);
      const duration=Math.floor(seconds/60)+":"+TWO(seconds%60);
      c.end({
        score:Math.round(best/pinsPerSet),
        stats:[["Sets cleared",cleared],["Best run",longest+" / 30"],["Hits",hits+" / "+attempts],["Active time",duration]],
        note:recovery+"Your best run earned "+best+" points. Divide by 30 pins for your score out of 100. Time spent watching the dial does not affect your score.",
        rounds
      });
    }
    function next() {
      if(ended) return;
      if(pins===pinsPerSet) {
        pins=0;
        points=0;
        missed.clear();
        set=pinSet(set);
      }
      const {level,dir,target,initial,width,turn}=set[pins];
      const pin=pins%2+1, series=cleared+1;
      c.hud("Level "+level+" of 15",pins/pinsPerSet,"Set "+series);
      stage.innerHTML=`<div class="lr-wrap lr-safe">
        <div class="lr-lock">
          <div class="lr-stop-note" role="status">${level===1?"Steady pace. Stop inside the mint arc.":"Watch the rhythm. It repeats every turn."}</div>
          ${dial(target,width)}
          <div class="lr-pins" role="img" aria-label="${pins} pins set of 30">${Array.from({length:pinsPerSet},(_,i)=>`<i class="${i<pins?"lr-hit":i===pins?"lr-current":""}"></i>`).join("")}</div>
        </div>
        <div class="lr-safe-actions"><button type="button" class="primary lr-stop" aria-keyshortcuts="1 Space"><kbd>1</kbd> Stop marker</button><button type="button" class="lr-finish">Finish session</button></div>
        <p class="lr-hint">Space also stops the marker. A miss restarts this set at level 1.</p>
      </div>`;
      const hand=el(".lr-hand"), display=el(".lr-display"), state=el(".lr-turn"),
        desc=el(".lr-stop-note"), button=el(".lr-stop"), quit=el(".lr-finish");
      el(".lr-readout").textContent="LEVEL "+TWO(level);
      display.textContent="Pin "+pin;
      state.textContent="of 2";
      const started=c.now();
      let resolved=false;
      function draw() {
        const angle=initial+dir*dialTravel(level,((c.now()-started)%turn)/turn);
        hand.setAttribute("transform","rotate("+angle+" 150 150)");
        return angle;
      }
      function resolve() {
        if(resolved || ended) return;
        resolved=true;
        c.keys(()=>false);
        button.disabled=true;
        const offset=((draw()-target+180)%360+360)%360-180;
        const accuracy=1-Math.abs(offset)/(width/2);
        const hit=accuracy>=0;
        const error=Math.round(Math.abs(offset))+"° "+(hit?"off centre":offset*dir>0?"late":"early");
        const score=hit?Math.round(70+30*accuracy):0;
        if(hit) {
          if(missed.get(pins)===false) {
            missed.set(pins,true);
            recovered++;
          }
          pins++;
          hits++;
          longest=Math.max(longest,pins);
          points+=score;
          best=Math.max(best,points);
          if(pins===pinsPerSet) cleared++;
          el(".lr-current").className="lr-hit";
        } else {
          if(!missed.has(pins)) {
            missed.set(pins,false);
            obstacles++;
          }
          pins=0;
          points=0;
          el(".lr-pins").querySelectorAll("i").forEach(dot=>dot.className="");
        }
        el(".lr-pins").setAttribute("aria-label",pins+" pins set of 30");
        c.hud("Level "+level+" of 15",pins/pinsPerSet,"Set "+series);
        const feedback=hit?(pin===2?"Unlocked":"Pin set"):"Miss";
        rounds.push({label:"Set "+series+" · Level "+level+", pin "+pin,points:score,detail:feedback+" · "+error});
        if(pins===pinsPerSet) desc.textContent="Set complete! New patterns next.";
        else if(!hit) desc.textContent="Back to level 1. Same patterns.";
        else desc.textContent=pin===2?"Level cleared. New rhythm next.":"One more pin. The direction will reverse.";
        display.textContent=feedback;
        display.setAttribute("fill",hit?"#7affce":"#ff9d97");
        display.setAttribute("font-size",pin===2&&hit?"27":"32");
        state.textContent=error;
        c.after(next,1000);
      }
      function animate() {
        if(resolved || ended) return;
        draw();
        c.frame(animate);
      }
      button.onclick=resolve;
      quit.onclick=finish;
      c.keys(key=>{
        if(key==="1" || (key===" " && document.activeElement!==quit)) resolve();
        else return false;
      });
      animate();
    }
    next();
  };
})();
