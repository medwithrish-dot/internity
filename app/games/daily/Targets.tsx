import { memo, useId } from "react";
import s from "./targets.module.css";

type BalloonProps = { pumps: number; risk: number };

export function Balloon({ pumps, risk }: BalloonProps) {
  const fill = useId();
  const points = pumps * 10;
  const scale = 1 - 0.48 * Math.exp(-pumps / 6);
  return (
    <svg
      className={s.balloon}
      viewBox="0 0 248 218"
      role="img"
      aria-label={`${points} points to bank. ${risk}% chance of bursting on the next pump.`}
    >
      <defs>
        <radialGradient id={fill} cx="32%" cy="23%" r="81%">
          <stop stopColor="#ffb0a0" />
          <stop offset=".4" stopColor="#ff656f" />
          <stop offset=".8" stopColor="#ef325c" />
          <stop offset="1" stopColor="#c41a55" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#b0d5ff">
        <circle cx="124" cy="86" r="81" opacity=".42" strokeDasharray="3 6" />
        <path d="M29 86h22m146 0h22M124 1v12" />
        <path d="M124 149q-9 6 0 11t0 12" strokeWidth="2" />
      </g>
      <path
        fill="#ffdc84"
        d="M42 27l2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm162 99 3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"
      />
      <g transform={`translate(124 151) scale(${scale})`}>
        <path
          fill={`url(#${fill})`}
          d="M0 0C-13-2-65-42-65-78a65 65 0 1 1 130 0C65-42 13-2 0 0Z"
        />
        <path
          fill="#fff"
          opacity=".8"
          d="M-48-93q9-30 36-35-18 10-25 33c-3 10-14 10-11 2Z"
        />
        <path d="M-3-2h6l5 10H-8Z" fill="#ff5f77" />
        <rect x="-7" y="-4" width="14" height="5" rx="2" fill="#b62557" />
      </g>
      <rect x="2" y="172" width="244" height="45" rx="12" fill="#0c1c43" />
      <path d="M124 180v29" stroke="#526c9c" />
      <text className={s.label} x="63" y="187">
        TO BANK
      </text>
      <text className={s.label} x="185" y="187">
        BURST RISK
      </text>
      <text className={s.value} x="63" y="209">
        {points}
      </text>
      <text
        className={s.value}
        x="185"
        y="209"
        fill={risk ? "#ffcb93" : "#79ffcf"}
      >
        {risk}%
      </text>
    </svg>
  );
}

type DialProps = {
  angle: number;
  target: number;
  width: number;
  level: number;
  pin: number;
};

// Only the marker moves each frame. Keep the ticks and target fixed.
const Face = memo(function Face({
  target,
  width,
  level,
  pin,
}: Omit<DialProps, "angle">) {
  return (
    <>
      <circle r="106" fill="#0c1c43" stroke="#7895d6" strokeWidth="2" />
      <g stroke="#c1d8ff">
        {Array.from({ length: 60 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 6})`}
            d={i % 5 ? "M0-100v3" : "M0-100v7"}
            strokeWidth={i % 5 ? 1 : 2}
          />
        ))}
      </g>
      <g fill="none" strokeWidth="18">
        <circle r="78" stroke="#384e83" />
        <circle
          r="78"
          stroke="#61f7c4"
          pathLength="360"
          strokeDasharray={`${width} ${360 - width}`}
          transform={`rotate(${target - 90 - width / 2})`}
        />
      </g>
      <path
        d="M0-87v18"
        transform={`rotate(${target})`}
        stroke="#125655"
        strokeWidth="2"
      />
      <circle r="61" fill="#182f62" stroke="#5a76b2" />
      <text className={s.label} y="-23">
        LEVEL {level}
      </text>
      <text className={s.pin} y="9">
        Pin {pin}
      </text>
      <text fontSize="12" y="31">
        of 2
      </text>
    </>
  );
});

export function Dial({ angle, ...face }: DialProps) {
  const { level, pin, target, width } = face;
  const offset = ((((angle - target) % 360) + 540) % 360) - 180;
  return (
    <svg
      className={s.dial}
      viewBox="-110 -110 220 220"
      role="img"
      aria-label={`Level ${level}, pin ${pin} of 2. Marker ${Math.abs(offset) <= width / 2 ? "inside" : "outside"} the mint arc.`}
    >
      <Face {...face} />
      <g transform={`rotate(${angle})`}>
        <path
          d="M0-105l7 10v28l-7 8-7-8v-28Z"
          fill="white"
          stroke="#091931"
          strokeWidth="2"
        />
        <path d="M0-96v28" stroke="#2f52d7" strokeWidth="4" />
      </g>
    </svg>
  );
}
