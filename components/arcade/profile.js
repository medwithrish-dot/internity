import { catalog } from "./catalog.js";

// Explicit calibration anchors for an illustrative distribution. Never present
// these as measured peer ranks. A supplied sample replaces this whole curve.
const anchors = [
  [0, 0],
  [30, 10],
  [50, 25],
  [65, 50],
  [80, 75],
  [90, 90],
  [98, 99],
  [100, 99.99],
];
export function percentile(mark, sample) {
  if (sample?.length) {
    let below = 0,
      tied = 0;
    for (const n of sample) {
      if (n < mark) below++;
      else if (n === mark) tied++;
    }
    return (100 * (below + tied / 2)) / sample.length;
  }
  for (let i = 1; i < anchors.length; i++) {
    const [hi, b] = anchors[i],
      [lo, a] = anchors[i - 1];
    if (mark <= hi) return a + ((b - a) * (mark - lo)) / (hi - lo);
  }
  return 99.99;
}
// A small sample cannot resolve one player in ten thousand. A perfect run
// may still earn 100 raw points, independently of the comparison score.
export function rankScore(p) {
  return p >= 99.99 ? 100 : Math.min(99, Math.floor(p));
}
export function scoreAgainst(mark, sample) {
  const cap = sample && sample.length < 10000 ? 99 : 100;
  return Math.min(cap, rankScore(percentile(mark, sample)));
}
const isScore = (n) => Number.isFinite(n) && n >= 0 && n <= 100;
const storageKey = "internity.practice.v1";
const refKey = storageKey + ".sample";
function read(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
}
function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
const readResults = () => {
  const source = read(storageKey);
  return Object.fromEntries(
    catalog
      .filter((g) => isScore(source[g.id]?.score))
      .map((g) => [g.id, { score: source[g.id].score }]),
  );
};
const results = readResults();
function validSample(values) {
  return Array.isArray(values) && values.length >= 100 && values.every(isScore);
}
function validate(data) {
  return Object.fromEntries(
    catalog
      .filter((g) => validSample(data?.[g.id]))
      .map((g) => [g.id, data[g.id]]),
  );
}
let samples = validate(read(refKey));
export function remember(id, score) {
  const row = { score: Math.round(score) };
  // Keep marks earned in any other tab since this one opened.
  Object.assign(results, readResults(), { [id]: row });
  return save(storageKey, results);
}
const labels = {
  signal: "Reaction",
  filter: "Filtering",
  switch: "Switching",
  trail: "Sequence",
  positions: "Spatial",
  rotation: "Direction",
  forecast: "Learning",
  balloon: "Risk",
  poker: "Odds",
  safe: "Timing",
};
function radar(rows) {
  const pos = (i, r) => [
    220 + Math.sin((2 * Math.PI * i) / rows.length) * r,
    210 - Math.cos((2 * Math.PI * i) / rows.length) * r,
  ];
  const loop = (radius) =>
    rows.map((row, i) => pos(i, radius(row)).join(",")).join(" ");
  const rings = [25, 50, 75, 100]
    .map(
      (n) =>
        `<polygon points="${loop(() => n * 1.37)}" fill="none" stroke="#c8d7f1"/>`,
    )
    .join("");
  // A missing result has no radius. Only close the area after all games are played.
  const area = rows.every((r) => r.val != null)
    ? `<polygon stroke="#3254ed" stroke-width="3" fill="#3055ed" fill-opacity=".16" stroke-linejoin="round" points="${loop((r) => r.val * 1.37)}"/>`
    : rows
        .map((r, i) => {
          if (r.val == null) return "";
          const point = pos(i, r.val * 1.37),
            next = rows[(i + 1) % rows.length];
          const end =
            next.val == null
              ? ""
              : ` L${pos(i + 1, next.val * 1.37).join(" ")}`;
          return `<path d="M220 210L${point.join(" ")}${end}" fill="#3055ed" fill-opacity=".1" stroke="#4566ec" stroke-width="2"/>`;
        })
        .join("");
  const axes = rows
    .map((r, i) => {
      const [x, y] = pos(i, 137),
        [a, b] = pos(i, 182),
        [px, py] = pos(i, 1.37 * (r.val || 0));
      return `<g data-skill="${r.id}">
   <title>${r.skill} · ${r.val == null ? "Unplayed" : r.val + "/100"}</title>
   <path d="M220 210L${x} ${y}" stroke="#b5c7ed" stroke-opacity=".68"/>
   <text x="${a}" y="${b - 4}" text-anchor="middle" font-weight="700" font-size="16" fill="#455c83">${labels[r.id]}</text>
   <text x="${a}" y="${b + 17}" text-anchor="middle" font-size="20" font-weight="850" fill="#173caf">${r.val ?? "–"}</text>
   ${r.val != null ? `<circle cx="${px}" cy="${py}" r="5.5" fill="#3055ed" stroke="white" stroke-width="2"/>` : ""}</g>`;
    })
    .join("");
  return `<svg class="spider" viewBox="0 0 440 420" role="img" aria-label="Ten practice scores. Values listed alongside. Dashes mean unplayed.">
 ${rings}${area}${axes}</svg>`;
}
export function profile(host, navigate, full) {
  let raw = false;
  function draw() {
    const rows = catalog.map((g, i) => {
      const mark = results[g.id]?.score;
      const sample = samples[g.id];
      const val = isScore(mark)
        ? raw
          ? mark
          : scoreAgainst(mark, sample)
        : null;
      return { ...g, val, num: String(i + 1).padStart(2, "0") };
    });
    const played = rows
      .filter((r) => r.val !== null)
      .sort((a, b) => b.val - a.val);
    const imported = Object.keys(samples).length > 0;
    const desc = raw
      ? "Latest practice marks. A dash means you haven’t played yet."
      : imported
        ? "Sample ranks use your imported scores. Other ranks use the illustrative model."
        : "Modelled percentiles use an illustrative curve. They are not measured rankings against other candidates.";
    const next = rows.find((r) => r.val === null);
    const ranking = played
      .slice(0, 3)
      .map(
        (r, i) =>
          `<div><span class="medal m${i}">${i + 1}</span><span><strong>${r.skill} · ${r.val}/100</strong><small>${r.tip}</small></span></div>`,
      )
      .join("");
    host.innerHTML = `<div class="profile-box">
   <div class="profile-heading"><div><span class="micro">Practice circuit · ${played.length} / 10</span><h2>Skills profile</h2></div>
   <div class="seg"><button aria-pressed="${!raw}">Percentiles</button><button aria-pressed="${raw}">Points</button></div></div>
   <p class="scale-hint">${desc}</p>
   ${full && next ? `<button class="quiet next-skill">${played.length ? "Continue" : "Start"} circuit · ${next.name} →</button>` : ""}
   <div class="profile-grid">${radar(rows)}<div class="profile-rows">${rows.map((r) => `<button data-name="${r.id}" title="Play ${r.name}"><span>${r.num}</span><b>${r.skill}</b><small>${r.val === null ? "Play ↗" : raw ? "Points" : samples[r.id] ? "Sample" : "Model"}</small><strong>${r.val ?? "–"}<em>/100</em></strong></button>`).join("")}</div></div>
   ${played.length ? `<h3>Top skills</h3><div class="ranks">${ranking}</div>` : "<p>Select a skill to play its game. Each completed game adds a point to your chart.</p>"}
   <details class="score-help"><summary>How the scores work</summary>
   <p>Points measure this run. Below 55 means keep practising, 55–74 developing, 75–89 strong and 90–100 excellent. These are practice goals. They do not predict recruitment outcomes.</p>
   <p>The chart gives one score out of 100 per game. Percentiles round down. The 99th earns 99 and the 99.99th or above earns 100. With fewer than 10,000 comparison scores, sample ranks stop at 99.</p>
   <p>The default model interpolates between points → percentile anchors: ${anchors.map(([a, b]) => a + " → " + b).join(", ")}. These are design choices. No employer norms are included.</p>
   ${
     full
       ? `<p>To compare with a real group, import anonymous results for the same games, lengths and rules as JSON. Each named array needs at least 100 raw marks from 0 to 100. The percentile is the percentage below your mark plus half of ties. Only a sufficiently large sample can resolve the extreme tail.</p>
    <p>Use these keys: ${catalog.map((g) => g.id).join(", ")}. Example format with values abbreviated:</p><code>{"signal":[73,86,…],"trail":[49,61,…]}</code>
    <div class="ref-line"><label>Load comparison scores <input type="file" accept=".json,application/json"></label>${imported ? '<button class="quiet" data-remove>Remove sample</button>' : ""}</div>
    <p role="status" class="sample-note">${Object.entries(samples)
      .map(([id, values]) => id + " · " + values.length)
      .join(" / ")}</p>`
       : "<p>Visit the full skills profile to import your own reference scores.</p>"
   }
   </details>
   <p class="scale-hint">Only the latest score per game and optional comparison scores are saved in this browser.</p></div>`;
    host.querySelectorAll(".seg button").forEach(
      (b, i) =>
        (b.onclick = () => {
          raw = !!i;
          draw();
        }),
    );
    host
      .querySelectorAll("[data-name]")
      .forEach(
        (b) =>
          (b.onclick = () =>
            navigate(catalog.find((g) => g.id === b.dataset.name).name)),
      );
    if (full && next)
      host.querySelector(".next-skill").onclick = () => navigate(next.name);
    host.querySelectorAll(".profile-rows button").forEach((button) => {
      const axis = host.querySelector(
        '[data-skill="' + button.dataset.name + '"]',
      );
      button.onmouseenter = button.onfocus = () =>
        axis.classList.add("active-skill");
      button.onmouseleave = button.onblur = () =>
        axis.classList.remove("active-skill");
    });
    if (!full) return;
    const expand = () => {
      draw();
      host.querySelector("details").open = true;
    };
    const remove = host.querySelector("[data-remove]");
    if (remove)
      remove.onclick = () => {
        samples = {};
        save(refKey, samples);
        expand();
      };
    const input = host.querySelector("input");
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const msg = host.querySelector(".sample-note");
      try {
        if (file.size > 3000000) throw Error();
        const parsed = JSON.parse(await file.text()),
          clean = validate(parsed);
        if (
          !Object.keys(clean).length ||
          Object.keys(clean).length !== Object.keys(parsed).length
        )
          throw Error();
        samples = clean;
        const saved = save(refKey, samples);
        expand();
        if (!saved)
          host.querySelector(".sample-note").textContent =
            "Comparison loaded for this tab only.";
      } catch {
        msg.textContent =
          "Check game keys, file size (3 MB limit) and the 100 valid marks per game minimum.";
        input.value = "";
      }
    };
  }
  draw();
}
