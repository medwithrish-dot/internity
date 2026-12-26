import { landscape, tile, weather } from "./sky.js";

// Illustrations only. No draws, scores or local progress are shared with a run.
const examples = [
  {
    pair: [0, 1], history: [1, 1, 0, 1, 1], likely: true, outcome: false,
    explain: "This pair had a 70% chance of Day. Night still comes up about 3 times in 10. Day earns full credit either way."
  },
  {
    pair: [7, 0], history: [0, 1, 0, 0, 0], likely: false, outcome: false,
    explain: "This pair had a 90% chance of Night. The circle appears in both examples, but changing its partner changes the odds."
  }
];

export function teachDaybreak(panel, score) {
  let answered = false;
  const find = selector => panel.querySelector(selector);
  function show(index) {
    answered = false;
    const {pair, history, likely, outcome, explain} = examples[index];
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
      const best = likely?"Day":"Night";
      find(".lr-lesson-note").innerHTML = `
        <strong>${best} was the best pick. ${outcome?"Day":"Night"} appeared.</strong>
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
