export const decisionsGames = {};
/* Offline decision games. All values are fictional practice points. */
export const decisionMath = (() => {
  'use strict';
  const random = n => Math.floor(Math.random() * n);
  const shuffle = items => {
    for (let i = items.length - 1; i > 0; --i) {
      const j = random(i + 1);
      [items[i],items[j]] = [items[j],items[i]];
    }
    return items;
  };
  const number = n => String(Math.round(n * 10) / 10);
  const signed = n => n > 0 ? '+' + number(n) : number(n);
  const keyOf = key => key === '1' || key === 'ArrowLeft' ? 1 : key === '0' || key === 'ArrowRight' ? 0 : -1;
  // Leave ordinary keys to the browser, especially Enter and Space on buttons.
  function listen(c, choose) {
    c.stage.focus({preventScroll: true});
    c.keys(key => {
      const action = keyOf(key);
      if (action < 0) return false;
      choose(action);
    });
  }
  const average = rows => Math.round(rows.reduce((sum,r) => sum + r.points, 0) / rows.length);
  const actions = (left,right) => `<div class="choices dec-choices">
    <button type="button" data-first><kbd>1</kbd> ${left}</button>
    <button type="button" data-last><kbd>0</kbd> ${right}</button>
  </div>`;
  function advance(c, el, label, next) {
    el.innerHTML = `<button type="button" data-next class="primary dec-next">${label} <kbd>Enter</kbd></button>`;
    let done = false;
    const once = () => { if (!done) { done = true; next(); } };
    const button = el.querySelector('[data-next]');
    button.onclick = once;
    button.focus({preventScroll:true});
    c.keys(key => { if (key !== 'Enter') return false; once(); });
  }

  // A balloon starts with two safe pumps. Later risks increase by "step"
  // percentage points. Work backwards to value banking and pumping fairly.
  const risk = (n, step) => Math.min(100, Math.max(0, n - 1) * step);
  function balloonValues(step) {
    const values = [], pump = [];
    for (let n = 1 + Math.ceil(100 / step); n >= 0; n--) {
      pump[n] = (1 - risk(n,step) / 100) * (values[n + 1] || 0);
      values[n] = Math.max(n * 10, pump[n]);
    }
    return {values, pump};
  }

  const burstRays = Array.from({length:16},(_,i) => {
    const offset = 27 + ((i * 13) % 15);
    return `<path transform="rotate(${22.5*i})" d="M0 -${offset}v-${i%2 ? 16 : 23}" stroke="${['#fb724b','#ed4771','#ffb936','#3156e0'][i%4]}" stroke-width="${i%2 ? 4 : 6}" stroke-linecap="round"/>`;
  }).join('');
  const balloonArt = `<svg viewBox="0 0 282 270" class="dec-art" aria-hidden="true">
    <defs>
      <radialGradient id="dec-inflate" cx="31%" cy="18%" r="85%">
        <stop stop-color="#ffa49d"/><stop offset=".36" stop-color="#fc626c"/>
        <stop offset=".77" stop-color="#ea345d"/><stop offset=".93" stop-color="#c92759"/>
        <stop offset="1" stop-color="#ef5974"/>
      </radialGradient>
      <radialGradient id="dec-light" cx=".5" cy=".5" r=".5">
        <stop stop-color="#fff" stop-opacity=".98"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/>
      </radialGradient>
    </defs>
    <circle cx="141" cy="135" r="123" fill="url(#dec-light)"/>
    <g fill="none" stroke="#839fec" stroke-width="1">
      <circle cx="141" cy="135" r="113" stroke-dasharray="2 6" opacity=".63"/>
      <circle cx="141" cy="135" r="86" opacity=".21"/>
      <path d="M20 135h16m210 0h16M141 14v16M141 240v16"/>
    </g>
    <g fill="#fff">
      <path d="M18 94h64a10 10 0 0 0-11-10 18 18 0 0 0-35-2 15 15 0 0 0-18 12Z"/>
      <path d="M191 192h74a16 16 0 0 0-17-14 17 17 0 0 0-30-1 10 10 0 0 0-14 6 13 13 0 0 0-13 9Z"/>
    </g>
    <g fill="#f5b234"><path d="m215 45 2.5 6.5L224 54l-6.5 2.5L215 63l-2.5-6.5L206 54l6.5-2.5Z"/>
      <path d="m54 158 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>
    </g>
    <ellipse cx="141" cy="251" rx="27" ry="4" fill="#5b76e2" opacity=".13"/>
    <g class="dec-tether">
      <path stroke="#426299" stroke-width="2.2" fill="none" d="M141 212c-15 16 21 23 0 39"/>
      <path d="M135 243h12v8h-12Z" fill="#233767"/><rect x="129" y="248" width="24" height="5" rx="2.5" fill="#456feb"/>
    </g>
    <g class="dec-envelope">
      <path d="M141 212C115 201 63 164 63 104C63 4 219 4 219 104C219 164 167 201 141 212Z" fill="url(#dec-inflate)" stroke="#d32c52" stroke-width="1"/>
      <path d="M91 64Q101 50 121 49Q109 54 91 77Q85 83 84 77Z" fill="#fff" opacity=".76"/>
      <ellipse cx="81" cy="93" rx="4" ry="7" transform="rotate(13 81 93)" fill="#fff" opacity=".6"/>
      <path d="M199 96Q210 131 175 168Q194 140 199 96" fill="#fff" opacity=".23"/>
      <path d="M137 208L133 217Q141 220 149 217L145 208Z" fill="#ec4766"/>
      <rect x="135" y="206" width="12" height="5" rx="2.5" fill="#b82150"/>
    </g>
    <g class="dec-pop" transform="translate(141 137)">
      ${burstRays}
      <circle r="24" fill="#fa5262"/><path d="M-7 -7l14 14M7 -7l-14 14" stroke="white" stroke-width="5" stroke-linecap="round"/>
    </g>
  </svg>`;

  decisionsGames.balloon = function balloon(c) {
    const rounds = [];
    const steps = shuffle([2,3,4,5,6,2,3,4,5,6]);
    let banked = 0, bursts = 0, totalPumps = 0;
    const play = () => {
      const ix = rounds.length, step = steps[ix], {values,pump} = balloonValues(step);
      let count = 0, regret = 0, settled = false;
      const progress = complete => c.hud('Balloon ' + (ix+1) + ' of ' + steps.length, (ix + +complete) / steps.length, banked + ' banked');
      progress(false);
      c.stage.innerHTML = `<div class="dec-wrap">
        <p class="dec-how">Each pump adds 10 points. Bank them before the balloon bursts.</p>
        <div class="dec-sky">
          <div class="dec-balloon">${balloonArt}</div>
          <div class="dec-readout" aria-live="polite" aria-atomic="true"></div>
        </div>
        <div class="dec-act">${actions('Pump +10', 'Bank')}</div>
      </div>`;
      const read = c.stage.querySelector('.dec-readout');
      const art = c.stage.querySelector('.dec-balloon');
      const first = c.stage.querySelector('[data-first]');
      const last = c.stage.querySelector('[data-last]');
      const refresh = () => {
        const p = risk(count,step);
        last.disabled = count === 0;
        const scale = .39 + .74 * (1 - Math.exp(-count/5.5));
        art.style.setProperty('--dec-scale', scale.toFixed(4));
        read.innerHTML = `<span class="dec-tag">Loose points</span>
          <strong class="dec-big">${count*10}</strong>
          <div class="dec-gauge"><b>Next burst risk</b><strong>${p}%</strong></div>
          <div class="dec-meter"><i style="width:${p}%"></i></div>
          <p class="dec-why">Two safe pumps, then risk rises by ${step} percentage points per pump.</p>`;
      };
      const respond = action => {
        if (settled || action < 0 || (!action && !count)) return;
        const p = risk(count, step);
        regret += Math.max(0, values[count] - (action ? pump[count] : count*10));
        if (action) {
          totalPumps++;
          if (random(100) >= p) {
            count++;
            refresh();
            return;
          }
        }
        settled = true;
        const gain = action ? 0 : count * 10;
        if (action) { bursts++; art.classList.add('dec-burst'); }
        banked += gain;
        const points = Math.max(0, 100 - Math.ceil(100 * regret / values[0] - 1e-8));
        const best = values.findIndex((v,i) => i > 0 && v === i*10);
        const expectation = number((count+1)*10*(1-p/100));
        const ending = action ? 'Burst' : 'Banked';
        const verdict = action && points === 100 ? 'A sound choice despite the burst.' :
          count < best ? 'There was room to grow.' :
          count > best || (action && points < 100) ? 'You took extra risk.' : 'A well-timed stop.';
        const explain = 'At ' + p + '% risk, one more pump was worth ' + expectation + ' on average. Banking was worth ' + count*10 + '.';
        rounds.push({label:'Balloon '+(ix+1), points, detail:ending + ' at ' + count*10 + ' loose points. ' + explain + ' Best stop at ' + best*10 + '.'});
        progress(true);
        read.innerHTML = `<span class="dec-tag">${ending} · ${points}/100</span>
          <strong class="dec-big">${action ? 'Pop!' : '+'+gain}</strong>
          <strong class="dec-verdict">${verdict}</strong>
          <p class="dec-why">${explain} Best stop at ${best*10}.</p>`;
        const finished = rounds.length === steps.length;
        advance(c, c.stage.querySelector('.dec-act'), finished ? 'See results' : 'Next balloon', finished ? () => c.end({
          score: average(rounds),
          stats:[['Points banked',String(banked)],['Bursts',bursts + ' of ' + steps.length],['Pumps',String(totalPumps)]],
          note:'Each balloon starts at 100. Losing 10% of the best expected payout through your choices costs 10 marks. A burst alone costs no marks.',
          rounds
        }) : play);
      };
      first.onclick = () => respond(1);
      last.onclick = () => respond(0);
      listen(c, respond);
      refresh();
    };
    play();
  };

  // Cards 0..51 are grouped by suit then ascending rank, deuce to ace.
  const rank = card => card % 13 + 2;
  const suit = card => Math.floor(card / 13);
  const rankText = '  23456789TJQKA';
  const faces = ['♣','♦','♥','♠'];
  const suitText = ['clubs','diamonds','hearts','spades'];
  const category = ['High card','Pair','Two pair','Three of a kind','Straight','Flush','Full house','Four of a kind','Straight flush'];
  function straight(ranks) {
    let run = 0;
    for (let i=14; i>=1; i--) {
      run = ranks[i === 1 ? 14 : i] ? run + 1 : 0;
      if (run === 5) return i + 4;
    }
    return 0;
  }
  // Category first, then the exact tie-break ranks, packed into 4-bit slots.
  const pack = (cat, a=0, b=0, c=0, d=0, e=0) => (cat<<20) | (a<<16) | (b<<12) | (c<<8) | (d<<4) | e;
  function pokerValue(cards) {
    const ranks = Array(15).fill(0), suits = [0,0,0,0];
    for (const card of cards) { ranks[rank(card)]++; suits[suit(card)]++; }
    const flushSuit = suits.findIndex(n => n >= 5);
    if (flushSuit !== -1) {
      // With at most seven cards, a flush cannot coexist with quads or a full house.
      const suited = Array(15).fill(0);
      for (const card of cards) if (suit(card) === flushSuit) suited[rank(card)]++;
      const high = straight(suited), best=[];
      if (high) return pack(8,high);
      for (let i=14; i>1 && best.length<5; i--) if (suited[i]) best.push(i);
      return pack(5,...best);
    }
    const distinct = [], pairs = [];
    let trip = 0, quad = 0;
    for (let i=14; i>=2; i--) {
      if (ranks[i]) distinct.push(i);
      if (ranks[i] === 4) quad = i;
      if (ranks[i] === 3 && !trip) trip = i;
      if (ranks[i] >= 2) pairs.push(i);
    }
    if (quad) return pack(7,quad,distinct.find(x=>x!==quad));
    if (trip && pairs.length >= 2) return pack(6,trip,pairs.find(x=>x!==trip));
    const high = straight(ranks);
    if (high) return pack(4,high);
    if (trip) return pack(3,trip,...distinct.filter(x=>x!==trip).slice(0,2));
    if (pairs.length > 1) return pack(2,pairs[0],pairs[1],distinct.find(x=>x!==pairs[0] && x!==pairs[1]));
    if (pairs.length === 1) return pack(1,pairs[0],...distinct.filter(x=>x!==pairs[0]).slice(0,3));
    return pack(0,...distinct.slice(0,5));
  }
  const deck = Array.from({length:52}, (_, i)=>i);
  const hand = (hole,board) => category[pokerValue([...hole,...board])>>20];
  const rivers = (our,their,board,rest) => {
    let wins=0, ties=0;
    for (const card of rest) {
      const a = pokerValue([...our,...board,card]);
      const b = pokerValue([...their,...board,card]);
      if (a > b) wins++;
      if (a === b) ties++;
    }
    return {wins,ties,equity:(wins+ties/2)/rest.length};
  };
  // Generate a mix of clear then closer calls. Exact ties at the decision
  // boundary are excluded. The actual river is independent of the choice.
  function deal(shouldCall,index) {
    for (let attempt=0; attempt<80; attempt++) {
      const cards = shuffle(deck.slice());
      const board = cards.slice(4,8);
      let our = cards.slice(0,2), their = cards.slice(2,4);
      let {wins,ties,equity} = rivers(our,their,board,cards.slice(8));
      if (equity > .5) {
        [our,their] = [their,our];
        wins = 44 - wins - ties;
        equity = (wins + ties/2) / 44;
      }
      if (equity < .08 || equity >= .5) continue;
      const candidates = [];
      for (let pot=20; pot<=100; pot+=10) for (let cost=10; cost<=pot*.8; cost+=5) {
        const diff = equity - cost / (pot+cost), margin = Math.abs(diff);
        if ((diff>0)!==shouldCall || margin<.014 || margin>.2) continue;
        if (attempt < 30 && (index < 4 ? margin<.09 : index<7 ? margin<.05 || margin>.13 : margin>.055)) continue;
        candidates.push({pot,cost});
      }
      if (!candidates.length) continue;
      return {our,their,board,river:cards[8],wins,ties,equity,...candidates[random(candidates.length)]};
    }
    // A known playable deal keeps generation bounded even with a stub RNG.
    const our=[7,40], their=[3,25], board=[48,28,26,29];
    const rest=deck.filter(x => ![...our,...their,...board].includes(x));
    return {our,their,board,river:rest[random(44)],...rivers(our,their,board,rest),pot:60,cost:shouldCall?10:30};
  }
  const cardFace = card => {
    if (card === null) return '<span class="dec-card dec-hidden" role="img" aria-label="River hidden"><b>?</b></span>';
    const r=rank(card), s=suit(card), label=r===10 ? '10' : rankText[r];
    return `<span class="dec-card${s===1||s===2 ? ' dec-red' : ''}" role="img" aria-label="${label} of ${suitText[s]}"><b>${label}</b><i>${faces[s]}︎</i></span>`;
  };
  const cardsRow = cards => cards.map(cardFace).join('');
  const pct = n => number(n*100) + '%';
  decisionsGames.poker = function poker(c) {
    const rounds = [], plan = shuffle([true,true,true,true,true,false,false,false,false,false]);
    let net=0, calls=0, good=0;
    const play = () => {
      const ix = rounds.length;
      const {our,their,board,river,wins,ties,equity,pot,cost} = deal(plan[ix], ix);
      const required = cost / (pot+cost);
      const outcome = Math.sign(pokerValue([...our,...board,river])-pokerValue([...their,...board,river]));
      const open = pot+cost;
      const future = [...board,river];
      const expected = open * equity - cost;
      const recommended = expected > 0 ? 'Call' : 'Fold';
      const progress = complete => c.hud('Hand '+(ix+1)+' of '+plan.length, (ix + +complete) / plan.length, signed(net) + ' chips');
      const oddsText = wins+' wins · '+ties+' ties · '+(44-wins-ties)+' losses';
      let settled=false;
      progress(false);
      const seats = (label,hole) => `<div class="dec-seat" role="group" aria-label="${label}"><strong>${label}</strong>
        <div class="dec-pair">${cardsRow(hole)}</div>
        <span>${hand(hole,board)}</span></div>`;
      c.stage.innerHTML = `<div class="dec-wrap">
        <p class="dec-how" aria-live="polite">Call when your win chance plus half your tie chance exceeds the threshold.</p>
        <div class="dec-table">
          <div class="dec-price">
            <div><span>Pot</span><b>${pot}</b></div>
            <div><span>Call cost</span><b>${cost}</b></div>
            <div><span>Threshold</span><b>${pct(required)}</b></div>
          </div>
          <div class="dec-board" role="group" aria-label="Community cards">${cardsRow(board)}<div class="dec-river">${cardFace(null)}</div></div>
          <div class="dec-match">${seats('Your hand',our)}<span>VS</span>${seats('Opponent',their)}</div>
        </div>
        <div class="dec-odds" aria-live="polite">
          <span>44 possible river cards · ${cost} to call for a final pot of ${open}</span>
          <button type="button" class="dec-count">Show win and tie counts</button>
        </div>
        <div class="dec-act">${actions('Call '+cost,'Fold')}</div>
      </div>`;
      const odds = c.stage.querySelector('.dec-odds');
      c.stage.querySelector('.dec-count').onclick = () => {
        odds.innerHTML = `<strong>${oddsText}</strong><span>Divide wins plus half the ties by 44.</span>`;
        c.stage.querySelector('[data-first]').focus({preventScroll:true});
      };
      const answer = action => {
        if (action < 0 || settled) return;
        settled=true;
        const correct = Boolean(action) === (expected>0);
        const change = action ? (outcome>0 ? pot : outcome<0 ? -cost : open/2-cost) : 0;
        net+=change;
        calls+=action;
        if (correct) good++;
        const verdict = (action ? 'Called' : 'Folded')+' · '+signed(change)+' chips';
        const maths = `${pct(equity)} equity ${expected>0 ? '>' : '<'} ${pct(required)} needed. Calling averages ${signed(expected)} chips.`;
        const ending = outcome > 0 ? 'You win' : outcome < 0 ? 'Opponent wins' : 'Split pot';
        rounds.push({label:'Hand '+(ix+1), points:correct?100:0, detail:verdict+'. '+recommended+' was best. '+oddsText+'. '+maths});
        progress(true);
        c.stage.querySelector('.dec-river').innerHTML=cardFace(river);
        c.stage.querySelector('.dec-how').textContent= verdict + ' · ' + (action ? ending : 'If called, '+ending.toLowerCase()) + '.';
        const seatNames=c.stage.querySelectorAll('.dec-seat > span');
        seatNames[0].textContent=hand(our,future);
        seatNames[1].textContent=hand(their,future);
        if (outcome) seatNames[outcome>0 ? 0 : 1].classList.add('dec-win');
        odds.innerHTML=`<strong>${correct ? 'Correct' : 'Better play'} · ${recommended} &nbsp; ${correct?100:0}/100</strong><span>${oddsText}</span><span>${maths}</span>`;
        const finished=rounds.length===plan.length;
        advance(c,c.stage.querySelector('.dec-act'),finished?'See results':'Next hand', finished ? () => c.end({
          score: average(rounds),
          stats:[['Best choices',good+' of '+plan.length],['Calls',String(calls)],['Net chips',signed(net)]],
          note:'Each hand scores 100 for the choice with the higher average return across all 44 possible rivers, or zero otherwise. Chips show what happened on the actual draw.',
          rounds
        }) : play);
      };
      c.stage.querySelector('[data-first]').onclick = () => answer(1);
      c.stage.querySelector('[data-last]').onclick = () => answer(0);
      listen(c, answer);
    };
    play();
  };
  return { pokerValue, balloonValues, deal };
})();
