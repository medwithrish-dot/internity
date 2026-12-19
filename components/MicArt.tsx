export default function MicArt() {
  return (
    <svg aria-hidden="true" className="micArt" viewBox="0 0 450 310">
      <defs>
        <linearGradient id="shell" x2="1" y2=".35">
          <stop stopColor="#fbfbff" />
          <stop offset=".42" stopColor="#dadfff" />
          <stop offset="1" stopColor="#8e9cff" />
        </linearGradient>
        <linearGradient id="grill" x2=".8" y2="1">
          <stop stopColor="#6ff9dd" />
          <stop offset="1" stopColor="#1fbcb4" />
        </linearGradient>
        <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="2.3" fill="#184581" opacity=".65" />
        </pattern>
      </defs>
      {[90, 119, 148].map((r) => (
        <circle
          key={r}
          cx="231"
          cy="155"
          r={r}
          fill="none"
          stroke="#ffffff"
          opacity=".18"
          strokeDasharray={r === 119 ? "4 7" : undefined}
        />
      ))}
      {[
        14, 26, 55, 34, 82, 115, 53, 28, 77, 48, 20, 39, 85, 58, 30, 48, 74, 42,
        24, 52, 96, 121, 70, 43, 23, 49, 17,
      ].map((n, i) => (
        <rect
          key={i}
          width="7"
          rx="4"
          x={i * 16 + 14}
          height={n}
          y={156 - n / 2}
          fill="#9afbea"
          opacity={i % 3 === 0 ? 0.85 : 0.54}
        />
      ))}
      <g transform="rotate(14 225 155)">
        <path
          d="M157 129v21a68 68 0 0 0 136 0v-21M225 220v41m-35 0h70"
          fill="none"
          stroke="#3048b0"
          strokeWidth="19"
          strokeLinecap="round"
        />
        <path
          d="M154 124v21a68 68 0 0 0 136 0v-21M222 215v41m-35 0h70"
          fill="none"
          stroke="url(#shell)"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <rect x="178" y="42" width="98" height="153" rx="49" fill="#213aab" />
        <rect
          x="173"
          y="38"
          width="98"
          height="153"
          rx="49"
          fill="url(#shell)"
        />
        <rect
          x="181"
          y="46"
          width="82"
          height="101"
          rx="41"
          fill="url(#grill)"
        />
        <rect
          x="181"
          y="46"
          width="82"
          height="101"
          rx="41"
          fill="url(#dots)"
        />
        <circle cx="222" cy="166" r="9" fill="#283d91" />
        <circle cx="222" cy="166" r="5" fill="#66fbdc" />
      </g>
      <path
        fill="#fff"
        d="M339 40q0 21 20 21-20 0-20 21 0-21-20-21 20 0 20-21M109 198q0 16 16 16-16 0-16 16 0-16-16-16 16 0 16-16"
      />
    </svg>
  );
}
