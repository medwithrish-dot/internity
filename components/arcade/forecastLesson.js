import { landscape, tile, weather } from "./sky.js";

// Only render the odds after the last prediction.
export function forecastReport({pairs, earned, possible}) {
  return `<details class="score-help lr-breakdown">
    <summary>See the odds for all eight pairs</summary>
    <p>Each pair kept its own odds throughout this game. The reveals include every round. A short run of results can look different from the odds.</p>
    <table>
      <thead><tr><th scope="col">Pair</th><th scope="col">More likely</th><th scope="col">Reveals</th><th scope="col">Best picks</th></tr></thead>
      <tbody>${pairs.map(pair=>`<tr>
        <th scope="row">${pair.name}</th>
        <td>${pair.day===50?"50/50":pair.day>50?pair.day+"% Day":(100-pair.day)+"% Night"}</td>
        <td>${pair.days} Day · ${pair.nights} Night</td>
        <td>${pair.scored?pair.bestPicks+" / "+pair.scored:"Unscored"}</td>
      </tr>`).join("")}</tbody>
    </table>
    <p><b>How you got ${Math.round(100*earned/possible)}/100</b></p>
    <p>Each scored prediction is worth the gap between the two chances. A 70% Day, 30% Night pair is worth 40 points. A 90% Day, 10% Night pair is worth 80. A timeout earns zero.</p>
    <p>You earned ${earned} of ${possible} possible points. We divide those numbers, multiply by 100 and round. The first 16 rounds, the 50/50 pair and confidence ratings are excluded.</p>
  </details>`;
}

// Illustrations only. No draws, scores or local progress are shared with a run.
const examples = [
  {
    pair: [0, 1], history: [1, 1, 0, 1, 1], dayChance: 70, outcome: false,
    explain: "Seeing Day 4 times in 5 was a clue. The game set the odds before you played. Night can still appear about 3 times in 10. Choosing Day earns full credit either way."
  },
  {
    pair: [7, 0], history: [0, 1, 0, 0, 0], dayChance: 10, outcome: false,
    explain: "Both pairs contain a circle. With a square, Day was more likely. With a clover, Night had a 90% chance. Keep a separate mental tally for each pair."
  }
];

export function teachDaybreak(panel, score) {
  let answered = false;
  const find = selector => panel.querySelector(selector);
  function show(index) {
    answered = false;
    const {pair, history, dayChance, outcome, explain} = examples[index];
    const likely = dayChance > 50;
    const days = history.filter(Boolean).length;
    panel.innerHTML = `
      <div class="lr-demo-heading"><span class="micro">Example ${index+1} of 2</span><span>Untimed · No points</span></div>
      <h3 tabindex="-1">Which sky would you pick?</h3>
      <div class="lr-sky">
        ${landscape}
        <div class="lr-pair">${pair.map(tile).join("")}</div>
        <div class="lr-history">
          <span>Last 5 reveals for this pair</span>
          <div aria-hidden="true">${history.map(d=>'<span class="'+(d?'sun':'moon')+'">'+weather(d)+'</span>').join("")}</div>
          <b>${days} Day · ${5-days} Night</b>
        </div>
      </div>
      <div class="choices">
        <button type="button" data-demo="1" aria-keyshortcuts="1"><kbd>1</kbd>${weather(true)}</button>
        <button type="button" data-demo="0" aria-keyshortcuts="0"><kbd>0</kbd>${weather(false)}</button>
      </div>
      <div class="lr-lesson-note" role="status" aria-atomic="true">
        <p>${index===0?"Use the five past results as clues. Which sky appeared more often?":"The circle has a new partner. Use only the results for this pair."}</p>
      </div>
      <button class="quiet" type="button" data-another hidden>${index===0?"Try the other pair →":"Repeat the examples"}</button>
      <div class="lr-teach-score"><b>How scoring works</b><p>${score}</p></div>`;
    function choose(day) {
      if (answered) return;
      answered = true;
      for (const button of panel.querySelectorAll("[data-demo]")) {
        button.disabled = true;
        button.classList.toggle("lr-picked",button.dataset.demo === (day?"1":"0"));
      }
      find(".lr-sky").classList.add(outcome?"lr-day":"lr-night");
      const best=likely?"Day":"Night", picked=day?"Day":"Night", sky=outcome?"Day":"Night";
      const feedback = day===likely
        ? (day===outcome
          ? `Good pick. ${best} was more likely and it appeared.`
          : `Good pick. ${best} was more likely even though ${sky} appeared.`)
        : (day===outcome
          ? `You matched ${sky}, but ${best} was more likely.`
          : `You picked ${picked}. ${best} was more likely and it appeared.`);
      find(".lr-lesson-note").innerHTML = `
        <strong>${feedback}</strong>
        <span class="lr-odds">Hidden odds · ${dayChance}% Day · ${100-dayChance}% Night</span>
        <p>${explain}</p>`;
      const next = find("[data-another]");
      next.hidden = false;
      next.onclick = () => {
        show(1-index);
        find("h3").focus({preventScroll:true});
      };
      next.focus({preventScroll:true});
      find(".lr-lesson-note").scrollIntoView({block:"nearest"});
    }
    find('[data-demo="1"]').onclick = () => choose(true);
    find('[data-demo="0"]').onclick = () => choose(false);
  }
  show(0);
  function shortcut(event) {
    if (answered || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.repeat || event.isComposing || !["0","1"].includes(event.key)) return;
    if (event.target.closest?.("input,textarea,select,[contenteditable=true]")) return;
    event.preventDefault();
    find('[data-demo="'+event.key+'"]').click();
  }
  window.addEventListener("keydown",shortcut);
  return () => window.removeEventListener("keydown",shortcut);
}
