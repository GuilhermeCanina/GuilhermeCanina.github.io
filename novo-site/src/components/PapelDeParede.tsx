// Céu nublado com postes e fios, desenhado em blocos para parecer pixel art.

const POSTE = '#16171a';

export default function PapelDeParede() {
  return (
    <svg
      className="papel-fios"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMaxYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <pattern id="pontilhado-1" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#8b9498" />
          <rect width="2" height="2" fill="#a3a8a6" />
          <rect x="2" y="2" width="2" height="2" fill="#a3a8a6" />
        </pattern>
        <pattern id="pontilhado-2" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#a3a8a6" />
          <rect width="2" height="2" fill="#bdbbb1" />
          <rect x="2" y="2" width="2" height="2" fill="#bdbbb1" />
        </pattern>
      </defs>

      <rect width="1600" height="300" fill="#8b9498" />
      <rect y="300" width="1600" height="44" fill="url(#pontilhado-1)" />
      <rect y="344" width="1600" height="220" fill="#a3a8a6" />
      <rect y="564" width="1600" height="44" fill="url(#pontilhado-2)" />
      <rect y="608" width="1600" height="292" fill="#bdbbb1" />

      {/* fios */}
      <g fill="none" stroke={POSTE} strokeWidth="2">
        <path d="M-20 250 Q 200 340 424 390" />
        <path d="M-20 280 Q 220 372 472 390" />
        <path d="M-20 320 Q 220 404 432 420" />
        <path d="M424 390 Q 860 540 1329 184" />
        <path d="M472 390 Q 920 560 1429 184" />
        <path d="M432 420 Q 880 580 1345 240" />
        <path d="M464 420 Q 920 600 1413 240" />
        <path d="M1429 184 Q 1530 230 1620 224" />
        <path d="M1413 240 Q 1520 290 1620 284" />
      </g>

      {/* poste perto */}
      <g fill={POSTE} transform="translate(200 0)">
        <rect x="1172" y="150" width="16" height="750" />
        <rect x="1110" y="190" width="140" height="8" />
        <rect x="1130" y="246" width="100" height="7" />
        <rect x="1126" y="180" width="6" height="12" />
        <rect x="1226" y="180" width="6" height="12" />
        <rect x="1142" y="236" width="6" height="11" />
        <rect x="1210" y="236" width="6" height="11" />
        <rect x="1188" y="300" width="34" height="48" />
        <rect x="1194" y="348" width="4" height="10" />
        <rect x="1210" y="348" width="4" height="10" />
      </g>
      <rect x="1400" y="310" width="4" height="4" fill="#b3242a" />

      {/* poste longe */}
      <g fill={POSTE}>
        <rect x="444" y="372" width="7" height="528" />
        <rect x="420" y="390" width="56" height="4" />
        <rect x="428" y="420" width="40" height="4" />
      </g>
    </svg>
  );
}
