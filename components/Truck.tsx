export default function Truck({ id }: { id: string }) {
  const van = id === "apv-box",
    heavy = id === "cdd-standar";
  const length = van ? 184 : id === "cde-long" ? 290 : heavy ? 258 : 222;
  const top = van ? 91 : heavy ? 40 : 57;
  const wheel = heavy ? 30 : van ? 21 : 26;
  return (
    <svg
      viewBox="0 0 500 260"
      className="truck h-full w-full"
      aria-hidden="true"
    >
      <circle cx="331" cy="125" r="107" fill="#e3efdc" />
      <circle cx="394" cy="68" r="25" fill="#f2b230" />
      <path
        d="M21 217H479M36 229H104M392 229H462"
        stroke="#b1ceaa"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g transform={`translate(${(500 - length - 121) / 2},0)`}>
        <ellipse
          cx={(length + 121) / 2}
          cy="216"
          rx={(length + 135) / 2}
          ry="6"
          fill="#0f2e1b"
          opacity=".13"
        />
        <path d={`M14 166H${119 + length}v30H14Z`} fill="#153821" />
        <rect
          x="118"
          y={top}
          width={length}
          height={172 - top}
          rx="5"
          fill="#fff"
          stroke="#96b49c"
          strokeWidth="2"
        />
        {Array.from({ length: Math.floor(length / 13) - 1 }, (_, i) => (
          <path
            key={i}
            d={`M${132 + i * 13} ${top + 6}V165`}
            stroke="#edf3ec"
            strokeWidth="3"
          />
        ))}
        <path d={`M119 159h${length - 2}v10H119Z`} fill="#3b8a2e" />
        <path d={`M119 152h${length - 2}v4H119Z`} fill="#f2b230" />
        <text
          x={118 + length / 2}
          y={(top + 152) / 2 + 12}
          textAnchor="middle"
          fill="#0f2e1b"
          fontSize="36"
          fontWeight="900"
          fontStyle="italic"
        >
          SMT
        </text>
        <g transform={van ? "translate(0 30) scale(1 .85)" : ""}>
          <path d="M4 191v-48L25 86q3-8 12-8h65q8 0 8 8v105Z" fill="#398631" />
          <path d="M13 139l19-52h62v46l-45 6Z" fill="#173b2a" />
          <path d="M40 87h35l-35 49H22Z" fill="#fff" opacity=".18" />
          <path
            d="M34 87v53m62 0v42M72 148h15"
            stroke="#205526"
            strokeWidth="4"
          />
          <rect x="0" y="181" width="28" height="14" rx="3" fill="#122b20" />
          <rect x="4" y="159" width="14" height="13" rx="2" fill="#ffdf86" />
          <rect x="6" y="112" width="12" height="26" rx="4" fill="#173b2a" />
        </g>
        {[58, length + 50].map((x) => (
          <g key={x} transform={`translate(${x} ${216 - wheel})`}>
            <circle r={wheel} fill="#10231b" />
            <circle r={wheel * 0.64} fill="#d5e2db" />
            <circle r={wheel * 0.38} fill="#64786c" />
            <circle r="4" fill="#fff" />
          </g>
        ))}
      </g>
    </svg>
  );
}
