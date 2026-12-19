"use client";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Play,
  RotateCcw,
  LockKeyhole,
} from "lucide-react";
import { games, freeGames } from "@/lib/games";

type Game = (typeof games)[number][0];
const previews: Record<Game, [string, string, string]> = {
  "Signal Dock": [
    "Speed",
    "Match the arrow as soon as it appears. Wait for the signal to avoid a false start.",
    "blue",
  ],
  "Dispatch Filter": [
    "Focus",
    "Accept striped triangles. Let every other shape go past without pressing.",
    "purple",
  ],
  "Harbour Dispatcher": [
    "Focus",
    "Sort by shape during inspection and by odd or even numbers during loading.",
    "teal",
  ],
  "Route Composer": [
    "Logic",
    "Rearrange four letters by following the numbered route from left to right.",
    "orange",
  ],
  "Beacon Trail": [
    "Memory",
    "Watch three squares light up, then pick the sequence you saw. Trails get longer as you go.",
    "blue",
  ],
  "Cargo Equilibrium": [
    "Logic",
    "Work out the weight of the circle first. What must the diamond weigh?",
    "purple",
  ],
  "Priority Grid": [
    "Logic",
    "Check two possible schedules. Can both jobs finish on time in one order, either or neither?",
    "teal",
  ],
  "Detail Scanner": [
    "Focus",
    "Compare two six-digit codes. Is there one digit out of place?",
    "blue",
  ],
  "Orbit Control": [
    "Focus",
    "Follow the centre arrow and ignore the two distractions on either side.",
    "orange",
  ],
  "Phase Relay": [
    "Speed",
    "Match the arrow in direct mode. Reverse your answer when the rule flips.",
    "purple",
  ],
  "Code Echo": [
    "Memory",
    "Watch the digits appear one by one. Choose the sequence in reverse.",
    "teal",
  ],
  "Update Queue": [
    "Memory",
    "Keep track of six numbers and pick the one that came second to last.",
    "orange",
  ],
  "Effort Sprint": [
    "Speed",
    "Check each multiplication before time runs out. Can you keep a steady pace?",
    "blue",
  ],
};
const groups = ["All games", "Speed", "Focus", "Memory", "Logic"];
function Art({ name }: { name: Game }) {
  const left = <ArrowLeft strokeWidth={3} size={34} />,
    right = <ArrowRight strokeWidth={3} size={34} />;
  switch (name) {
    case "Signal Dock":
      return (
        <>
          <span className="keycap tilt">{left}</span>
          <span className="keycap lit tiltRight">{right}</span>
          <span className="rays">✦</span>
        </>
      );
    case "Dispatch Filter":
      return (
        <>
          <span className="keycap tilt smallKey">
            <i className="disc" />
          </span>
          <span className="keycap">
            <i className="striped" />
          </span>
          <span className="keycap tiltRight smallKey">
            <i className="square" />
          </span>
        </>
      );
    case "Harbour Dispatcher":
      return (
        <>
          <span className="artTag">Inspection</span>
          <span className="keycap wideKey">
            <i className="disc" />6
          </span>
        </>
      );
    case "Route Composer":
      return (
        <div>
          <div className="artLine">
            {[..."BDAC"].map((l) => (
              <span key={l} className="keycap smallKey">
                {l}
              </span>
            ))}
          </div>
          <div className="routeText">1 → 2 → 4 → 3</div>
        </div>
      );
    case "Beacon Trail":
      return (
        <div className="beacons">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} className={[12, 15, 8].includes(i) ? "lit" : ""}>
              {[12, 15, 8].indexOf(i) + 1 || ""}
            </i>
          ))}
        </div>
      );
    case "Cargo Equilibrium":
      return (
        <span className="keycap equation">
          ● + ● = 12
          <br />● + ◆ = 13
          <br />◆ = ?
        </span>
      );
    case "Priority Grid":
      return (
        <div className="planArt">
          <span>A · 3h · due 5h</span>
          <span>B · 4h · due 8h</span>
        </div>
      );
    case "Detail Scanner":
      return (
        <span className="keycap equation codes">
          69<em>5</em>733
          <br />
          69<em>8</em>733
        </span>
      );
    case "Orbit Control":
      return (
        <>
          {right}
          <span className="keycap lit">{left}</span>
          {right}
        </>
      );
    case "Phase Relay":
      return (
        <>
          <span className="keycap">{left}</span>
          <RotateCcw size={26} />
          <span className="keycap lit">{right}</span>
        </>
      );
    case "Code Echo":
      return (
        <>
          {[4, 5, 3].map((n, i) => (
            <span className={"keycap " + (i === 1 ? "lit" : "")} key={n}>
              {n}
            </span>
          ))}
        </>
      );
    case "Update Queue":
      return (
        <>
          {[4, 5, 3, 9, "?", 8].map((n) => (
            <span
              key={n}
              className={"keycap tinyKey " + (n === "?" ? "lit" : "")}
            >
              {n}
            </span>
          ))}
        </>
      );
    case "Effort Sprint":
      return (
        <>
          <span className="keycap equation">6 × 7 = 42</span>
          <span className="keycap smallKey lit tiltRight">
            <Check />
          </span>
        </>
      );
  }
}
export function GamePreview({ name }: { name: Game }) {
  return (
    <span className={"gameArt " + previews[name][2]} aria-hidden="true">
      <span className="artLine">
        <Art name={name} />
      </span>
    </span>
  );
}
export default function GameShelf({
  premium,
  local,
  onSelect,
  group,
  filter,
}: {
  premium: boolean;
  local: boolean;
  onSelect: (j: number) => void;
  group: string;
  filter: (g: string) => void;
}) {
  return (
    <main className="wrap shelf">
      <div className="eyebrow">Practice arcade</div>
      <h1>Cognitive games</h1>
      <p>
        Practise any game for free at your own pace. Switch to timed rounds when
        you’re ready for a challenge.
      </p>
      <div className="row spread filters">
        <div className="row">
          {groups.map((g) => (
            <button
              key={g}
              aria-pressed={group === g}
              onClick={() => filter(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <small aria-live="polite">
          {
            games.filter(
              ([name]) => group === groups[0] || group === previews[name][0],
            ).length
          }{" "}
          games
        </small>
      </div>
      <div className="shelfGrid">
        {games.map(([name, skill, , n, ms], j) => {
          const [category, copy] = previews[name];
          if (group !== groups[0] && group !== category) return null;
          const locked = !premium && j >= freeGames;
          return (
            <button
              className="gameCard panel tile"
              key={name}
              onClick={() => onSelect(j)}
            >
              <GamePreview name={name} />
              <span className="gameBody">
                <span className="row spread">
                  <span className="eyebrow">{skill}</span>
                  {j < freeGames ? (
                    <span className="freeTag">Free</span>
                  ) : locked ? (
                    <small className="row">
                      <LockKeyhole size={13} />
                      Premium scores
                    </small>
                  ) : null}
                </span>
                <strong>{name}</strong>
                <span className="gameCopy">{copy}</span>
                <span className="row spread gameFoot">
                  <span>
                    <Clock3 size={15} />
                    {n} rounds · {ms / 1000}s each
                  </span>
                  <span>
                    <Play fill="currentColor" size={13} />
                    {locked ? "Try free" : "Play"}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {local && <p>Local preview · All scored games unlocked</p>}
    </main>
  );
}
