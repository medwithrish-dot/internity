// Original riverside illustration. All coordinates share a 900 by 550 canvas.
const repeat = (n: number, draw: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => draw(i));
export default function London() {
  return (
    <svg className="london" aria-hidden viewBox="0 0 900 550">
      <defs>
        <linearGradient id="river" x2="0" y2="1">
          <stop stopColor="#89c4ff" />
          <stop offset="1" stopColor="#cbe7ff" />
        </linearGradient>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffe69e" />
          <stop offset="1" stopColor="#fffad8" />
        </linearGradient>
        <pattern id="win" width="9" height="16" patternUnits="userSpaceOnUse">
          <rect x="1" y="2" width="4" height="12" rx="2" fill="#405894" />
        </pattern>
        <pattern id="high" width="8" height="10" patternUnits="userSpaceOnUse">
          <rect x="1" y="1" width="5" height="7" fill="#dfedff" />
        </pattern>
        <g id="spire">
          <path fill="#284582" d="M0 0L5 -27L10 0V35H0Z" />
          <path fill="#f4b575" d="M0 0H6V35H0Z" />
        </g>
        <g id="cloud" fill="white">
          <path d="M0 0Q4 -14 28 -13C34 -31 51 -29 59 -27C74 -70 137 -69 143 -18Q170 -21 178 -9Q205 -9 212 0Z" />
          <rect x="42" y="6" width="112" height="4" rx="2" />
        </g>
        <g
          id="bird"
          fill="none"
          stroke="#4668ad"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M0 0q9 0 12 7q2 -9 12 -10" />
        </g>
        <g id="tree">
          <circle cy="-20" r="20" fill="#497dbb" />
          <circle cx="9" cy="-34" r="19" fill="#539dba" />
          <circle cx="21" cy="-18" r="20" fill="#3071a1" />
          <path
            stroke="#2c518b"
            strokeWidth="3"
            d="M9 5v-34m0 19L-3 -20m12 6l12 -9"
          />
        </g>
      </defs>
      <circle fill="url(#sun)" cx="520" cy="268" r="131" />
      <g opacity=".91">
        <use href="#cloud" transform="translate(148 238) scale(.66)" />
        <use href="#cloud" transform="translate(408 194) scale(.64)" />
        <use href="#cloud" transform="translate(765 145) scale(.94)" />
        <use href="#cloud" x="39" y="334" />
      </g>
      <use href="#bird" x="382" y="136" />
      <use href="#bird" transform="translate(415 119) scale(.7)" />
      <use href="#bird" x="800" y="214" />
      <use href="#bird" transform="translate(771 228) scale(.68)" />
      <path
        d="M120 204C174 64 363 83 314 156C277 211 182 125 359 74C467 43 467 169 557 102"
        fill="none"
        stroke="#446bec"
        strokeWidth="2.3"
        strokeDasharray="6 8"
        strokeLinecap="round"
      />
      <g transform="translate(545 69) rotate(-12)">
        <path fill="#315cf7" d="M0 10L122 -16L57 55L37 24Z" />
        <path fill="#1236ab" d="M37 24L122 -16L50 31L43 50Z" />
        <path fill="#729bff" d="M0 10L122 -16L37 24ZM43 50L50 31L56 39Z" />
      </g>
      {repeat(34, (i) => {
        const h = 45 + ((i * 41) % 87);
        return (
          <g key={i} transform={"translate(" + i * 28 + " " + (430 - h) + ")"}>
            <rect fill={i % 2 ? "#b7d5fa" : "#a2c8f6"} width="38" height={h} />
            <rect
              x="5"
              y="6"
              fill="url(#high)"
              width="24"
              height={h - 8}
              opacity=".5"
            />
          </g>
        );
      })}
      <path d="M175 422L226 200L246 422" fill="#80aaf0" />
      <path d="M211 416L226 200L230 416" fill="#ceeaff" />
      <g transform="translate(405 314)" fill="none" stroke="#6289cf">
        {repeat(32, (i) => (
          <g key={i} transform={"rotate(" + i * 11.25 + ")"}>
            <path strokeWidth=".85" opacity=".7" d="M-10 3L0 -116L10 3" />
            <rect fill="#517bc7" x="-7" y="-124" width="14" height="8" rx="4" />
          </g>
        ))}
        <circle r="117" strokeWidth="4" />
        <circle r="110" strokeWidth="2" />
        <path d="M-40 123L0 0L44 123" strokeWidth="9" />
        <circle r="12" fill="#3d609c" />
      </g>
      <path
        fill="#6894d7"
        d="M740 437V320H769V298H786V315H811Q807 209 861 266L883 337H900V437Z"
      />
      <g transform="translate(509 358)">
        <path fill="#395795" d="M0 70V-6L16 -28H288L326 -6V70Z" />
        <rect width="309" height="74" fill="#f4be81" />
        <rect width="309" y="5" height="65" fill="url(#win)" />
        {repeat(12, (i) => (
          <use key={i} href="#spire" x={i * 27} y={-6} />
        ))}
        <path stroke="#ffd890" strokeWidth="5" d="M0 0H315M0 36H315" />
      </g>
      <g transform="translate(638 105)">
        <path d="M-32 325V121H32V325Z" fill="#ffc479" />
        <path d="M12 121H32V325H12Z" fill="#d68164" />
        {repeat(7, (i) => (
          <path
            key={i}
            stroke={i < 5 ? "#986052" : "#774c62"}
            strokeWidth="3.6"
            d={"M" + (i * 9 - 27) + " 165v152"}
          />
        ))}
        <path
          fill="#233f7d"
          d="M-38 107L-22 73H22L38 107ZM-23 46L-5 15L0 -28L5 15L23 46Z"
        />
        <path
          fill="#537fc0"
          d="M-38 107L-22 73H-4L-9 107ZM-23 46L-5 15L0 -28L-4 46Z"
        />
        <path fill="#f6aa6d" d="M-20 46H20V73H-20ZM-35 106H35V159H-35Z" />
        <path fill="#995960" d="M13 106H35V159H13Z" />
        <path fill="#ffe197" d="M-34 106H13V159H-34Z" />
        <path
          stroke="#283d75"
          strokeWidth="5"
          d="M-37 107H37M-36 158H36M-34 221H34M-34 282H34M-23 73H23M-23 45H23"
        />
        {repeat(5, (i) => (
          <rect
            key={i}
            x={-17 + i * 7}
            y="50"
            width="4"
            height="19"
            rx="2"
            fill="#395084"
          />
        ))}
        <circle
          cx="-10"
          cy="132"
          r="20"
          fill="#fff9da"
          stroke="#253d79"
          strokeWidth="3"
        />
        <circle
          cx="-10"
          cy="132"
          r="17"
          fill="none"
          stroke="#3e5588"
          strokeWidth="2.5"
          strokeDasharray="1.5 7.4"
        />
        <path stroke="#173466" strokeWidth="2.7" d="M-19 126L-10 132L-3 120" />
        <ellipse
          cx="24"
          cy="132"
          rx="8"
          ry="19"
          fill="#ffdd99"
          stroke="#283f74"
          strokeWidth="3"
        />
        <circle r="3.5" cy="-15" fill="#ffa449" />
      </g>
      {repeat(18, (i) => (
        <use
          href="#tree"
          key={i}
          transform={
            "translate(" +
            i * 54 +
            " 432) scale(" +
            (0.7 + ((i * 17) % 10) / 15) +
            ")"
          }
        />
      ))}
      <path fill="url(#river)" d="M0 432H900V550H0Z" />
      {repeat(60, (i) => (
        <rect
          key={i}
          x={(i * 139) % 910}
          y={440 + ((i * 37) % 111)}
          width={10 + ((i * 9) % 62)}
          height={(i % 3) + 1}
          rx="2"
          fill={i % 4 ? "#fff" : "#739feb"}
          opacity=".65"
        />
      ))}
      <path d="M0 438H900" stroke="#395a98" strokeWidth="15" />
      {repeat(6, (i) => (
        <g key={i} transform={"translate(" + i * 170 + " 441)"}>
          <path fill="#315797" d="M0 0H170V50H151C149 -3 22 -3 19 50H0Z" />
          <path
            d="M18 48C18 -7 150 -7 152 48"
            stroke="#6288db"
            strokeWidth="6"
            fill="none"
          />
          <path fill="#1e407b" d="M-23 40H23L30 56H-30Z" />
          <path stroke="#345491" strokeWidth="3" d="M0 0V-45" />
          <circle
            r="6"
            cy="-46"
            fill="#fff9d6"
            stroke="#345491"
            strokeWidth="2"
          />
        </g>
      ))}
      <g transform="translate(448 377)">
        <rect width="109" height="54" rx="9" fill="#ef4945" />
        <path fill="#c61e39" d="M0 25H109V42H0Z" />
        <rect x="5" y="6" width="98" height="14" fill="#223768" rx="3" />
        <rect x="5" y="30" width="98" height="15" fill="#223768" rx="2" />
        {repeat(6, (i) => (
          <rect
            key={i}
            width="3"
            height="44"
            x={i * 16 + 13}
            y="3"
            fill="#ff6253"
          />
        ))}
        <path fill="#ffeacf" d="M7 22H85V27H7Z" />
        <circle cx="23" cy="51" r="8" fill="#1a3064" />
        <circle cx="87" cy="51" r="8" fill="#1a3064" />
      </g>
      <g transform="translate(280 513)">
        <path fill="#fff" d="M0 0H112L99 14H19ZM26 -3V-20H79L89 -3Z" />
        <path
          d="M31 -12H73"
          stroke="#3963ac"
          strokeWidth="7"
          strokeDasharray="8 3"
        />
        <path d="M8 6H106" stroke="#4778c3" strokeWidth="3" />
      </g>
    </svg>
  );
}
