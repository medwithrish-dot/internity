import { useId } from "react";
import type { MockQuestion } from "@/lib/mockItemsCore";
import s from "./visual.module.css";

type Node = [string, number, number];
type Edge = [number, number, string];
function Routes({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) {
  const id = useId();
  return (
    <svg viewBox="0 0 340 172" className={s.picture} aria-hidden="true">
      <defs>
        <marker
          id={id}
          markerWidth="5"
          markerHeight="5"
          refX="4.5"
          refY="2.5"
          orient="auto"
        >
          <path fill="#3454c6" d="M0 0L5 2.5L0 5Z" />
        </marker>
      </defs>
      {edges.map(([i, j, count]) => {
        const [, x, y] = nodes[i],
          [, u, v] = nodes[j],
          angle = Math.atan2(v - y, u - x);
        const dx = Math.cos(angle),
          dy = Math.sin(angle);
        const offset = edges.some(([from, to]) => from === j && to === i)
          ? 8
          : 0;
        const radius = Math.min(36 / Math.abs(dx), 18 / Math.abs(dy));
        const X = (x + u) / 2 - dy * (offset ? offset + 6 : 0),
          Y = (y + v) / 2 + dx * (offset ? offset + 6 : 0);
        return (
          <g key={i + "-" + j}>
            <line
              x1={x + dx * radius - dy * offset}
              y1={y + dy * radius + dx * offset}
              x2={u - dx * radius - dy * offset}
              y2={v - dy * radius + dx * offset}
              stroke="#3454c6"
              strokeWidth="2"
              markerEnd={"url(#" + id + ")"}
            />
            <circle cx={X} cy={Y} r="10" fill="white" />
            <text x={X} y={Y + 4}>
              {count}
            </text>
          </g>
        );
      })}
      {nodes.map(([label, x, y]) => (
        <g key={label}>
          <rect
            x={x - 32}
            y={y - 15}
            rx="7"
            width="64"
            height="30"
            fill="#dfe9ff"
          />
          <text x={x} y={y + 4}>
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
function Flow({ steps }: { steps: string[] }) {
  return (
    <div className={s.flow}>
      {steps.map((step, i) => (
        <span key={i}>{step}</span>
      ))}
    </div>
  );
}
export default function Visual({ q }: { q: MockQuestion }) {
  if (q.lattice) {
    const [a, b, x, y] = q.lattice;
    const X = (u: number) => 32 + (u * 270) / a,
      Y = (v: number) => 196 - (v * 164) / b;
    return (
      <svg
        viewBox="0 0 340 228"
        role="img"
        aria-label={
          "Grid from (0,0) to (" +
          a +
          "," +
          b +
          "), checkpoint (" +
          x +
          "," +
          y +
          ")"
        }
        className={s.picture}
      >
        {Array.from({ length: a + 1 }, (_, u) => (
          <g key={u}>
            <path stroke="#aabedb" d={"M" + X(u) + " 32V196"} />
            <text x={X(u)} y={215}>
              {u}
            </text>
          </g>
        ))}
        {Array.from({ length: b + 1 }, (_, v) => (
          <g key={v}>
            <path stroke="#aabedb" d={"M32 " + Y(v) + "H302"} />
            <text x={15} y={Y(v) + 4}>
              {v}
            </text>
          </g>
        ))}
        <text x={265} y={20}>
          Finish
        </text>
        <text x={98} y={20}>
          ◆ Checkpoint
        </text>
        <circle cx={32} cy={196} r={6} fill="#14816a" />
        <circle cx={302} cy={32} r={6} />
        <rect
          x="-6"
          y="-6"
          width={12}
          height={12}
          fill="#244fcf"
          transform={"translate(" + X(x) + " " + Y(y) + ") rotate(45)"}
        />
      </svg>
    );
  }
  if (q.beamLoads) {
    const pivot = q.skill === "Six-load balance";
    return (
      <svg
        viewBox="0 0 340 145"
        className={s.picture}
        role="img"
        aria-label={
          "Downward loads in newtons at signed distances in metres. " + q.prompt
        }
      >
        <path d="M14 74H326" stroke="currentColor" strokeWidth="6" />
        {q.beamLoads.map((v, i) => {
          const pos = (i + 1) * (i % 2 ? 1 : -1);
          return (
            <g key={i} transform={"translate(" + (157 + 26 * pos) + " 0)"}>
              <text y="23">{v} N</text>
              <path
                d="M0 31V63M-5 57L0 64L5 57"
                fill="none"
                stroke="#3157d6"
                strokeWidth="3"
              />
              <text y="96">
                {pos > 0 ? "+" : ""}
                {pos}
              </text>
            </g>
          );
        })}
        {pivot ? (
          <>
            <path d="M157 76l-10 18h20Z" />
            <text x="157" y="112">
              Pivot
            </text>
          </>
        ) : (
          <text x="157" y="96">
            0
          </text>
        )}
        <text x="170" y="134">
          Position (m) · positive to the right
        </text>
      </svg>
    );
  }
  if (q.grid) {
    const w = q.grid[0].length,
      size = w > 8 ? 26 : 40;
    return (
      <svg
        className={s.picture}
        viewBox={`0 0 ${(w + 1) * size} ${(q.grid.length + 1) * size}`}
        role="img"
        aria-label={q.grid.join(" / ")}
      >
        {Array.from({ length: w }, (_, i) => (
          <text
            key={i}
            x={(i + 1.5) * size}
            y={size * 0.7}
            fontSize={13}
            textAnchor="middle"
          >
            {i + 1}
          </text>
        ))}
        {q.grid.map((row, y) => (
          <g key={y} transform={`translate(0 ${(y + 1) * size})`}>
            <text x={size / 2} y={size * 0.65} textAnchor="middle">
              {"ABCD"[y]}
            </text>
            {[...row].map((c, x) => (
              <g key={x} transform={`translate(${size * (x + 1)} 0)`}>
                <rect
                  width={size - 2}
                  height={size - 2}
                  rx="4"
                  fill={"■✓1+ST".includes(c) ? "#224cc6" : "#e1eaff"}
                />
                <text
                  x={size / 2 - 1}
                  y={size * 0.66}
                  fill={"■✓1+ST".includes(c) ? "white" : "#13264b"}
                  textAnchor="middle"
                >
                  {c}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    );
  }
  const skill = q.skill.split(" · ").at(-1);
  const [a, b, c, d, e] = q.prompt.match(/\d+(?:\.\d+)?/g) ?? [];
  switch (skill) {
    case "Tool frame offset":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 207"
          role="img"
          aria-label={q.prompt}
        >
          <path
            d="M48 159H200V45"
            fill="none"
            stroke="#8199ba"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M48 159V24m-5 8 5-8 5 8M48 159H308m-8 -5 8 5-8 5"
            fill="none"
            stroke="#233b61"
            strokeWidth="2"
          />
          <text x="48" y="16">
            N
          </text>
          <text x="320" y="164">
            E
          </text>
          <text x="48" y="180">
            Origin
          </text>
          <text x="133" y="180">
            {a} mm
          </text>
          <text x="160" y="117">
            {b} mm
          </text>
          <path
            d="M200 45V159"
            strokeDasharray="5 4"
            stroke="#8199ba"
            strokeWidth="2"
          />
          <path d="M200 45H238" stroke="#224cc6" strokeWidth="6" />
          <circle cx="200" cy="45" r="6" />
          <path
            d="M234 42A34 34 0 0 0 201 11l8 -5m-8 5 7 6"
            fill="none"
            stroke="#007964"
            strokeWidth="2.5"
          />
          <text x="173" y="47">
            Wrist
          </text>
          <text x="269" y="25" fill="#007964">
            90°
          </text>
          <text x="271" y="50">
            {c} mm
          </text>
          <text x="263" y="72">
            Initial tool
          </text>
        </svg>
      );
    case "Filter bypass ceiling":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 167"
          role="img"
          aria-label={q.prompt}
        >
          <path
            d="M170 31H87V51M170 31H253V51M87 87V104H253V87M170 104V122"
            stroke="#2749bf"
            fill="none"
            strokeWidth="2"
          />
          <text x="170" y="22">
            Inlet · {a} mg/L
          </text>
          <rect x="12" y="49" width="150" height="39" rx="8" fill="#dbe7ff" />
          <rect x="178" y="49" width="150" height="39" rx="8" fill="#d5f4e9" />
          <text x="87" y="73">
            Remove {b}%
          </text>
          <text x="253" y="73">
            Bypass filter
          </text>
          <path d="M164 117l6 7 6-7" fill="#2749bf" />
          <text x="170" y="141">
            Mix, then halve concentration
          </text>
          <text x="170" y="158">
            Limit · {c} mg/L
          </text>
        </svg>
      );
    case "Traction envelope": {
      const speed = q.prompt.match(/At (\d+) m\/s/)?.[1];
      const drag = q.prompt.match(/force is (\d+) N/)?.[1];
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 135"
          role="img"
          aria-label={q.prompt}
        >
          <text x="170" y="23">
            Wheel power 80 kW · Grip limit 4,000 N
          </text>
          <rect x="101" y="46" width="138" height="44" rx="12" fill="#dbe7ff" />
          <text x="170" y="72">
            1,200 kg
          </text>
          <path
            d="M99 68H20m9-6-9 6 9 6"
            fill="none"
            stroke="#a25310"
            strokeWidth="3"
          />
          <path
            d="M241 68H320m-9-6 9 6-9 6"
            fill="none"
            stroke="#2256c6"
            strokeWidth="3"
          />
          <text x="55" y="55">
            {drag} N
          </text>
          <text x="281" y="55">
            Drive
          </text>
          <text x="170" y="116">
            Moving right at {speed} m/s
          </text>
        </svg>
      );
    }
    case "Resolving a sampled tone": {
      const report = q.prompt
        .match(/is (\d+) Hz\./g)
        ?.map((s) => s.split(" ")[1]);
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 151"
          role="img"
          aria-label={q.prompt}
        >
          <text x="170" y="21">
            Possible tone range (Hz)
          </text>
          <path d="M48 44H292" stroke="#315de3" strokeWidth="5" />
          {[a, b].map((n, i) => (
            <g key={i}>
              <circle
                cx={48 + 244 * i}
                cy="44"
                r="6"
                fill="white"
                stroke="#315de3"
                strokeWidth="2"
              />
              <text x={48 + 244 * i} y="69">
                {n}
              </text>
            </g>
          ))}
          <text x="170" y="91">
            Distance to nearest multiple
          </text>
          <text x="170" y="114">
            {c} Hz sampling → {report?.[0]} Hz away
          </text>
          <text x="170" y="136">
            {e} Hz sampling → {report?.[1]} Hz away
          </text>
        </svg>
      );
    }
    case "Tool change boundary":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 125"
          role="img"
          aria-label={q.prompt}
        >
          <text x="170" y="22">
            Available time · {c} min
          </text>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect
                x={16 + i * 65}
                y="39"
                width="63"
                height="35"
                rx="5"
                fill="#dbe7ff"
              />
              <text x={47 + i * 65} y="61">
                {a} min
              </text>
            </g>
          ))}
          <rect x="276" y="39" width="44" height="35" rx="4" fill="#ffe5bf" />
          <text x="298" y="61" fontSize="11">
            {b} min
          </text>
          <text x="170" y="96">
            Four parts, then a change
          </text>
          <text x="170" y="113">
            only if another part follows
          </text>
        </svg>
      );
    case "Indicator pulse":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 162"
          role="img"
          aria-label={q.prompt}
        >
          <path
            d="M68 16V115H320"
            stroke="#8199ba"
            strokeWidth="2"
            fill="none"
          />
          <path
            d={`M68 115V38h${Number(b) * 24}V115H308V38`}
            fill="none"
            stroke="#2955c5"
            strokeWidth="3"
          />
          <text x="33" y="43">
            {a} mA
          </text>
          <text x="48" y="119">
            0
          </text>
          <text x="68" y="137">
            0
          </text>
          <text x={68 + Number(b) * 24} y="137">
            {b}
          </text>
          <text x="308" y="137">
            {c}
          </text>
          <text x="170" y="152">
            Time (ms)
          </text>
        </svg>
      );
    case "Panel border": {
      const width = 186,
        height = (width * Number(b)) / Number(a),
        inset = (width * Number(c)) / Number(a);
      return (
        <svg
          className={s.picture}
          viewBox={`0 0 340 ${height + 76}`}
          role="img"
          aria-label={q.prompt}
        >
          <text x="170" y="22">
            {a} cm
          </text>
          <rect
            x="77"
            y="33"
            width={width}
            height={height}
            fill="#b5cbfc"
            stroke="#2850cc"
          />
          <rect
            x={77 + inset}
            y={33 + inset}
            width={width - 2 * inset}
            height={height - 2 * inset}
            fill="white"
            stroke="#2850cc"
          />
          <text x="38" y={37 + height / 2}>
            {b} cm
          </text>
          <text x="170" y={height + 58}>
            Border · {c} cm on every edge
          </text>
        </svg>
      );
    }
    case "Tank drawdown":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 168"
          role="img"
          aria-label={q.prompt}
        >
          <rect x="76" y="46" width="186" height="102" fill="#c9e5ff" />
          <path
            d="M76 38V148H262V38"
            fill="none"
            stroke="#22385c"
            strokeWidth="3"
          />
          <path
            d="M76 97H262"
            stroke="#3454c6"
            strokeDasharray="5 4"
            strokeWidth="2"
          />
          <path
            d="M104 10V39l-5-7m5 7 5-7M262 134H318l-7-5m7 5-7 5"
            fill="none"
            stroke="#007964"
            strokeWidth="3"
          />
          <text x="175" y="26">
            In · {c} L/min
          </text>
          <text x="169" y="74">
            Full · {a} L
          </text>
          <text x="169" y="119">
            Half full
          </text>
          <text x="299" y="98">
            Out
          </text>
          <text x="299" y="118">
            {b} L/min
          </text>
        </svg>
      );
    case "Sequential solvent extraction":
      return (
        <Flow
          steps={[
            `Start · ${b} g in ${a} L`,
            `Wash with ${c} L`,
            "Remove solvent",
            `Wash with ${d} L`,
            "Remove solvent",
          ]}
        />
      );
    case "Heat store tariff":
      return (
        <Flow
          steps={[
            `Night · ${b}p per kWh`,
            `Store up to ${d} kWh of heat`,
            `Lose ${e}%`,
            `Top up to ${a} kWh by day`,
          ]}
        />
      );
    case "Detector live time":
      return (
        <Flow
          steps={[
            `${a} pulses in ${b} s`,
            `Dead time · ${c} ms per pulse`,
            "Find rate per live second",
            `Remove background · ${d}/s`,
          ]}
        />
      );
    case "Permanent gauge extension":
      return (
        <Flow
          steps={[
            `Initial · ${a} mm`,
            `Extend by ${c} mm at ${d} kN`,
            `Unload · ${e} GPa`,
            "Residual extension?",
          ]}
        />
      );
    case "Approach speed correction":
      return (
        <Flow
          steps={[
            `Original airspeed · ${a} m/s`,
            `Weight × ${b}%`,
            `Lift coefficient × ${c}/${d}`,
            `Headwind · ${e} m/s`,
          ]}
        />
      );
    case "Gear train":
      return (
        <Flow
          steps={[
            `Driver · ${a} teeth at ${c} rpm`,
            `Driven gear · ${b} teeth`,
            `Count turns in ${d} s`,
          ]}
        />
      );
    case "Unequal cable slopes":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 200"
          role="img"
          aria-label={q.prompt}
        >
          <path
            d="M66 60H170V34H248M66 60V138H248V34"
            stroke="#8da8db"
            strokeDasharray="4 4"
            fill="none"
          />
          <path
            d="M66 60L170 138L248 34"
            stroke="#2954cc"
            strokeWidth="3"
            fill="none"
          />
          <path d="M170 138V165" stroke="currentColor" strokeWidth="2" />
          <g fill="#163579">
            <circle cx="66" cy="60" r="5" />
            <circle cx="248" cy="34" r="5" />
            <circle cx="170" cy="138" r="5" />
          </g>
          <text x="118" y="50">
            4 m
          </text>
          <text x="41" y="103">
            3 m
          </text>
          <text x="208" y="25">
            3 m
          </text>
          <text x="274" y="90">
            4 m
          </text>
          <rect x="126" y="160" width="88" height="28" rx="6" fill="#13695c" />
          <text x="170" y="179" fill="white">
            {a} N
          </text>
        </svg>
      );
    case "Trapezoidal channel":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 184"
          role="img"
          aria-label={q.prompt}
        >
          <text x="170" y="23">
            Channel cross-section · not to scale
          </text>
          <path d="M36 58H304L232 130H108Z" fill="#bce8ff" />
          <path d="M36 58H304" stroke="#1e7db4" strokeWidth="2" />
          <path
            d="M20 42L108 130H232L320 42"
            stroke="#1a427c"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M108 58V130M232 58V130"
            stroke="#487eaa"
            strokeDasharray="4 4"
          />
          <path
            d="M170 58V130M165 64L170 58L175 64M165 124L170 130L175 124M108 144V152M108 148H232M232 144V152"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.5"
          />
          <text x="192" y="99">
            h
          </text>
          <text x="170" y="168">
            2 m bed
          </text>
          <text x="55" y="112" transform="rotate(45 55 112)">
            1 : 1
          </text>
          <text x="285" y="112" transform="rotate(-45 285 112)">
            1 : 1
          </text>
        </svg>
      );
    case "Spring stop with friction":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 162"
          role="img"
          aria-label={q.prompt}
        >
          <path
            d="M18 104H318V50"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <rect x="35" y="63" width="57" height="26" rx="4" fill="#2752c7" />
          <text x="63" y="81" fill="white">
            {a} J
          </text>
          <circle cx="46" cy="96" r="7" />
          <circle cx="80" cy="96" r="7" />
          <path
            d="M46 45H130L124 39M130 45L124 51"
            fill="none"
            stroke="#2752c7"
            strokeWidth="2"
          />
          <text x="88" y="31">
            Motion
          </text>
          <path
            d="M201 57V98M201 77H217l6 -13 10 26 10 -26 10 26 10 -26 10 26 10 -26 10 26 6 -13H318"
            fill="none"
            stroke="#126658"
            strokeWidth="2.5"
          />
          <text x="259" y="44">
            100 N/m
          </text>
          <path
            d="M92 112V125M92 119H201M201 112V125"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text x="146" y="142">
            0.8 m
          </text>
          <path
            d="M176 77H119L125 71M119 77L125 83"
            stroke="#a33d2c"
            fill="none"
            strokeWidth="2"
          />
          <text x="148" y="67" fill="#923628">
            5 N
          </text>
        </svg>
      );
    case "Parallel load limit":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 190"
          role="img"
          aria-label={q.prompt}
        >
          <g stroke="#2752c7" strokeWidth="2.5" fill="none">
            <path d="M41 83V45H91M135 45H290V135H41V96M23 83H59M32 96H50M178 45V135" />
            <rect x="91" y="37" width="44" height="16" fill="white" />
            {[178, 290].map((x) => (
              <g key={x} transform={`translate(${x} 90)`}>
                <circle r="16" fill="white" />
                <path d="M-11 -11L11 11M11 -11L-11 11" />
              </g>
            ))}
          </g>
          <text x="113" y="25">
            Cable · 1 Ω
          </text>
          <text x="82" y="94">
            12 V
          </text>
          <text x="234" y="93" fontSize="18">
            ···
          </text>
          <text x="170" y="165">
            n lamps in parallel · {b} Ω each
          </text>
        </svg>
      );
    case "Clocked handoff":
      return (
        <Flow
          steps={[
            "Ready at " + a + " ms",
            "Link every 8 ms · takes 5 ms",
            "Check every 6 ms · takes 2 ms",
          ]}
        />
      );
    case "Tidal departure window":
      return (
        <Flow
          steps={[
            "Quay · 160 cm at t = 0",
            "Travel · " + a + " min",
            "Shallows · " + e + " cm at t = 0",
          ]}
        />
      );
    case "Two-stage suspension":
      return (
        <svg
          className={s.picture}
          role="img"
          aria-label={q.prompt}
          viewBox="0 0 340 130"
        >
          <path
            d="M22 98H318 M22 93v10 M121 93v10 M318 93v10"
            stroke="currentColor"
          />
          <rect x="22" y="10" width="296" height="33" rx="6" fill="#2144ad" />
          <rect x="121" y="50" width="197" height="33" rx="6" fill="#086956" />
          <g fill="white" textAnchor="middle" fontSize="14">
            <text x="170" y="31">
              Spring A · {a} N/mm
            </text>
            <text x="220" y="71">
              Spring B · {c} N/mm
            </text>
          </g>
          <g fill="currentColor" fontSize="13" textAnchor="middle">
            <text x="22" y="119">
              0
            </text>
            <text x="121" y="119">
              4 mm
            </text>
            <text x="318" y="119">
              12 mm
            </text>
          </g>
        </svg>
      );
    case "Flywheel coupling":
      return (
        <Flow
          steps={[
            "Wheel A · " + a + " kg·m² at 30 rad/s",
            "Couple to wheel B · " + c + " kg·m² at rest",
            "Both wheels · same final speed",
          ]}
        />
      );
    case "Cash flow at maturity":
      return (
        <Flow
          steps={[
            "Operating profit · £" + a + "m",
            "Tax and cash adjustments",
            "Growing cash flows",
            "Enterprise value less net debt",
          ]}
        />
      );
    case "Exit cash waterfall":
      return (
        <Flow
          steps={[
            "Entry · £" + a + "m plus fees",
            "Earlier distribution · £5m",
            "Year 3 · sale less remaining debt",
          ]}
        />
      );
    case "Warranty basket":
      return (
        <Flow
          steps={[
            "Group losses by fault",
            "£15k minimum per fault",
            "Combine qualifying amounts",
            "£30k deductible once",
          ]}
        />
      );
    case "Escrow funding":
      return (
        <Flow
          steps={[
            "Price · £" + a + "m including escrow",
            "Remove non-cash shares",
            "Add refinancing and fees",
            "Deduct net loan proceeds",
          ]}
        />
      );
    case "Bracing length":
      return (
        <svg
          viewBox="0 0 340 206"
          role="img"
          className={s.picture}
          aria-label={q.prompt}
        >
          <rect
            x="122"
            y="39"
            width="96"
            height="128"
            fill="white"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M122 167L218 39" stroke="#3056dc" strokeWidth="4" />
          <path
            d="M107 187L122 167M218 39L233 19"
            stroke="#3056dc"
            strokeDasharray="4 2"
            strokeWidth="4"
          />
          <text x="170" y="27">
            {a} cm
          </text>
          <text x="252" y="107">
            {b} cm
          </text>
          <text x="280" y="30">
            +{c} cm
          </text>
          <text x="60" y="187">
            +{c} cm
          </text>
          <text x="230" y="193">
            Not to scale
          </text>
        </svg>
      );
    case "Weighted paths":
    case "Route collision": {
      if (!q.table) return null;
      const [, from, to] = q.table;
      return (
        <Routes
          nodes={[
            ["S", 44, 86],
            ["A", 170, 26],
            ["B", 170, 86],
            ["C", 170, 146],
            ["T", 296, 86],
          ]}
          edges={[1, 2, 3].flatMap((i): Edge[] => [
            [0, i, from[i]],
            [i, 4, to[i]],
          ])}
        />
      );
    }
    case "Lever torque":
      return (
        <svg
          className={s.picture}
          viewBox="0 0 340 156"
          role="img"
          aria-label={`Horizontal arm ${c} cm long. Force of ${a} newtons points up and right at 30 degrees anticlockwise from horizontal.`}
        >
          <path d="M26 115L40 94L54 115Z" fill="#112c55" />
          <path
            d="M40 94H184"
            stroke="#142c52"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="40"
            cy="94"
            r="5"
            fill="#fff"
            stroke="#142c52"
            strokeWidth="3"
          />
          <path
            d="M184 94H325"
            stroke="#8593ab"
            strokeDasharray="4 4"
            strokeWidth="2"
          />
          <path d="M184 94L288 34" stroke="#2450e6" strokeWidth="4" />
          <path d="M292 32L281 46L273 32Z" fill="#2450e6" />
          <path
            d="M230 94A46 46 0 0 0 223.84 71"
            stroke="#04745e"
            fill="none"
            strokeWidth="2"
          />
          <text x="245" y="83">
            30°
          </text>
          <text x="243" y="31">
            {a} N
          </text>
          <text x="40" y="134">
            Pivot
          </text>
          <text x="116" y="83">
            {c} cm
          </text>
          <text x="252" y="117">
            Horizontal
          </text>
        </svg>
      );
    case "Route bounds":
      return (
        <Routes
          nodes={[
            ["Base", 42, 86],
            ["Ridge", 125, 20],
            ["Marsh", 125, 152],
            ["Camp", 208, 86],
            ["Lake", 304, 86],
          ]}
          edges={[
            [0, 1, "16"],
            [0, 2, "9"],
            [1, 3, "11"],
            [2, 3, "5"],
            [3, 4, "12"],
          ]}
        />
      );
    case "Repeated journeys":
      return (
        <Routes
          nodes={[
            ["Dock", 44, 86],
            ["Bay", 170, 86],
            ["Lift", 170, 20],
            ["Gate", 296, 86],
          ]}
          edges={[
            [0, 1, "8"],
            [1, 2, "5"],
            [2, 1, "3"],
            [1, 3, "5"],
          ]}
        />
      );
    case "Return paths":
      return (
        <Routes
          nodes={[
            ["Intake", 42, 86],
            ["Sort", 170, 86],
            ["Repair", 300, 86],
            ["Scan", 170, 21],
          ]}
          edges={[
            [0, 1, "14"],
            [1, 2, "5"],
            [2, 1, "3"],
            [1, 3, "9"],
            [3, 1, "5"],
          ]}
        />
      );
    case "Moment balance":
      return (
        <Flow
          steps={[
            `${a} N ↓ at −${b} cm`,
            "Pivot 0",
            `${c} N ↓ at +${d} cm`,
            "? N ↓ at +8 cm",
          ]}
        />
      );
    case "Gear speed":
      return (
        <Flow
          steps={[
            `Driver · ${a} teeth · ${b} rpm`,
            `Driven · ${c} teeth · ? rpm`,
          ]}
        />
      );
    case "Loaded drive":
      return (
        <Flow
          steps={[`${a} kW in`, `Motor · ${b}%`, "Gearbox · 90%", "? kW out"]}
        />
      );
    case "Parallel integration":
      return (
        <Flow
          steps={[
            `Parallel · ${a} days and ${b} days`,
            "Both complete",
            "Integration · 4 days",
          ]}
        />
      );
    case "Series resistance":
      return (
        <Flow
          steps={[
            `Source · ${c} V`,
            `First · ${a} Ω`,
            `Second · ${b} Ω`,
            "Return to source",
          ]}
        />
      );
    case "Financing mix":
      return (
        <Flow
          steps={[
            `Price £${a}m · debt covers ${c}%`,
            `Add fees £${b}m`,
            "Equity needed?",
          ]}
        />
      );
    case "Discounted cash flow":
      return (
        <Flow steps={["Today · £?m", `1 year · ${b}%`, `Receipt · £${a}m`]} />
      );
    case "Cash flow timing":
      return (
        <Flow
          steps={[`Open £${a}m`, "+20%", `Deposit £${c}m`, "−25%", "Return ?"]}
        />
      );
    case "Backoff":
      return (
        <Flow steps={[`Wait 1 · ${a} ms`, "Double each wait", `Retry ${b}`]} />
      );
    case "Concurrency":
      return (
        <Flow
          steps={[
            `Parallel · ${a}, ${b}, ${c} ms`,
            "All finish",
            `Final · ${d} ms`,
          ]}
        />
      );
    case "Renewal notice":
      return (
        <Flow
          steps={[
            "Send · day ?",
            "3 days in transit",
            `Notice · ${b} days`,
            `Renew · day ${a}`,
          ]}
        />
      );
    case "Service credits":
      return (
        <Flow
          steps={[
            "First 2 hours · £0",
            `Then £${a} per full hour`,
            `End · hour ${b}`,
          ]}
        />
      );
    case "Conditional voting":
      return (
        <Flow
          steps={[
            "4 independent · need ≥2",
            "3 sponsors · 1 confirmed",
            "Need ≥4 yes votes overall",
          ]}
        />
      );
    case "Capacity under retries":
      return (
        <Flow
          steps={["Attempt 1", "20% retry", "20% of retries try again", "Stop"]}
        />
      );
    case "Constrained scheduling":
      return (
        <Flow
          steps={[
            "A",
            "B and C in either order",
            "D · also fit E before F, apart",
          ]}
        />
      );
    case "Pipeline bottleneck":
      return (
        <Flow steps={[`Scanner · ${a} min`, "Queue", `Printer · ${b} min`]} />
      );
    case "Two tariffs":
      return (
        <Flow
          steps={[
            "Venue 1 · fixed fee + rate × guests",
            "Compare total cost",
            `Venue 2 · £${e} per guest`,
          ]}
        />
      );
    default:
      return null;
  }
}
