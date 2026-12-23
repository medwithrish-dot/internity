"use client";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  Gamepad2,
  Play,
  Radar,
  RotateCcw,
  LockKeyhole,
} from "lucide-react";
import { games, freeGames } from "@/lib/games";
import { catalog, timedIds } from "./arcade/catalog";
import { picture } from "./arcade/art";
import PracticeRoutes from "./PracticeRoutes";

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
const groups = ["All games", "Speed", "Focus", "Memory", "Judgement", "Logic"];
// Keep the original index for scored-game entitlements, independent of shelf order.
const cards = [
  ...catalog.map((game) => ({
    ...game,
    kind: "circuit" as const,
    time: game.time + (timedIds.includes(game.id) ? " per answer" : ""),
  })),
  ...games
    .map(([name, skill, , rounds, ms], index) => ({
      kind: "classic" as const,
      index,
      name,
      skill,
      group: previews[name][0],
      copy: previews[name][1],
      time: rounds + " rounds · " + ms / 1000 + "s each",
    }))
    .filter(({ name }) => !catalog.some((game) => game.name === name)),
];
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
  onSelect: (name: string) => void;
  group: string;
  filter: (g: string) => void;
}) {
  const visible = cards.filter(
    (card) => group === groups[0] || group === card.group,
  );
  return (
    <main className="wrap shelf">
      <div className="shelfIntro">
        <div>
          <div className="eyebrow">
            <Gamepad2 size={19} aria-hidden /> Practice arcade
          </div>
          <h1>Cognitive games</h1>
          <p>
            Play one game or try the {catalog.length}-game circuit. Your circuit scores
            stay private in this browser.
          </p>
        </div>
        <div className="shelfActions">
          <button className="btn" onClick={() => onSelect("Profile")}>
            <Radar size={19} aria-hidden /> Skills profile
          </button>
          <button className="btn alt" onClick={() => onSelect(catalog[0].name)}>
            Start circuit <ArrowRight size={17} aria-hidden />
          </button>
        </div>
      </div>
      <PracticeRoutes />
      <div className="row spread filters">
        <div className="row" role="group" aria-label="Filter games by skill">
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
        <small aria-live="polite">{visible.length} games</small>
      </div>
      <div className="shelfGrid">
        {visible.map((card) => {
          const { name, skill, copy, time } = card;
          const locked =
            card.kind === "classic" && !premium && card.index >= freeGames;
          return (
            <button
              className="gameCard panel tile"
              key={name}
              onClick={() => onSelect(name)}
            >
              {card.kind === "circuit" ? (
                <span
                  className={"gameArt " + card.tone}
                  aria-hidden
                  dangerouslySetInnerHTML={{ __html: picture(card.id) }}
                />
              ) : (
                <GamePreview name={card.name} />
              )}
              <span className="gameBody">
                <span className="row spread">
                  <span className="eyebrow">{skill}</span>
                  {card.kind === "circuit" ? (
                    <span className="circuitTag">
                      <Radar size={13} aria-hidden /> Circuit
                    </span>
                  ) : card.index < freeGames ? (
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
                    {time}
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
