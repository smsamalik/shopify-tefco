// Branded, flat-illustration vehicle silhouettes in Pentacore livery — used
// in place of stock photography across the vehicle-type cards and hero art.
// One parametrized SVG generator keeps every vehicle visually consistent.

export type VehicleKind =
  | "pickup"
  | "van"
  | "small-box-truck"
  | "medium-truck"
  | "heavy-truck"
  | "flatbed"
  | "curtain-side"
  | "refrigerated"
  | "trailer"
  | "specialized";

const NAVY = "#001d50";
const ROUTE_BLUE = "#066adc";
const LINE = "#c7ced8";
const PAPER = "#f7f8fa";

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy={92} r={13} fill="#1a1f27" />
      <circle cx={cx} cy={92} r={5.5} fill="#8b93a0" />
    </g>
  );
}

function Cab({ x }: { x: number }) {
  return (
    <g>
      <path
        d={`M${x},92 L${x},52 Q${x},44 ${x + 8},44 L${x + 34},44 L${x + 34},92 Z`}
        fill={NAVY}
      />
      <path d={`M${x + 6},50 L${x + 28},50 L${x + 28},70 L${x + 6},70 Z`} fill="#7fa9d6" opacity={0.9} />
    </g>
  );
}

export function VehicleGraphic({ kind, className = "" }: { kind: VehicleKind; className?: string }) {
  const w = 240,
    h = 110;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} role="img" aria-hidden>
      <line x1={4} y1={92} x2={w - 4} y2={92} stroke={LINE} strokeWidth={2} />
      {renderBody(kind)}
    </svg>
  );

  function renderBody(k: VehicleKind) {
    switch (k) {
      case "pickup":
        return (
          <>
            <path d="M14,92 L14,58 Q14,50 22,50 L46,50 L46,92 Z" fill={NAVY} />
            <path d="M20,55 L40,55 L40,72 L20,72 Z" fill="#7fa9d6" />
            <path d="M46,72 L118,72 L118,92 L46,92 Z" fill={PAPER} stroke={LINE} strokeWidth={2} />
            <Wheel cx={34} />
            <Wheel cx={98} />
          </>
        );
      case "van":
        return (
          <>
            <Cab x={14} />
            <path d="M48,44 L150,44 Q158,44 158,52 L158,92 L48,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={78} y={58} />
            <Wheel cx={34} />
            <Wheel cx={132} />
          </>
        );
      case "small-box-truck":
        return (
          <>
            <Cab x={14} />
            <path d="M50,38 L166,38 L166,92 L50,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={88} y={56} />
            <Wheel cx={34} />
            <Wheel cx={140} />
          </>
        );
      case "medium-truck":
        return (
          <>
            <Cab x={14} />
            <path d="M50,32 L196,32 L196,92 L50,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={104} y={54} />
            <Wheel cx={34} />
            <Wheel cx={160} />
            <Wheel cx={182} />
          </>
        );
      case "heavy-truck":
        return (
          <>
            <Cab x={10} />
            <path d="M46,26 L228,26 L228,92 L46,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={118} y={51} />
            <Wheel cx={30} />
            <Wheel cx={186} />
            <Wheel cx={208} />
          </>
        );
      case "flatbed":
        return (
          <>
            <Cab x={14} />
            <rect x={50} y={78} width={150} height={14} fill="#8b93a0" />
            <rect x={62} y={50} width={40} height={28} fill={ROUTE_BLUE} opacity={0.85} />
            <rect x={108} y={58} width={34} height={20} fill="#fcad00" opacity={0.85} />
            <Wheel cx={34} />
            <Wheel cx={158} />
            <Wheel cx={180} />
          </>
        );
      case "curtain-side":
        return (
          <>
            <Cab x={14} />
            <path d="M50,32 L212,32 L212,92 L50,92 Z" fill="#eef1f4" stroke={LINE} strokeWidth={2} />
            {[64, 82, 100, 118, 136, 154, 172, 190].map((x) => (
              <line key={x} x1={x} y1={32} x2={x} y2={92} stroke={LINE} strokeWidth={1.5} />
            ))}
            <IconMark x={104} y={53} />
            <Wheel cx={34} />
            <Wheel cx={172} />
            <Wheel cx={194} />
          </>
        );
      case "refrigerated":
        return (
          <>
            <Cab x={14} />
            <rect x={48} y={30} width={20} height={12} fill={NAVY} />
            <path d="M50,42 L198,42 L198,92 L50,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={102} y={58} />
            <Wheel cx={34} />
            <Wheel cx={162} />
            <Wheel cx={184} />
          </>
        );
      case "trailer":
        return (
          <>
            <path d="M6,92 L6,58 Q6,50 14,50 L34,50 L34,92 Z" fill={NAVY} />
            <path d="M12,55 L28,55 L28,72 L12,72 Z" fill="#7fa9d6" />
            <line x1={34} y1={82} x2={44} y2={82} stroke="#8b93a0" strokeWidth={3} />
            <path d="M44,24 L232,24 L232,92 L44,92 Z" fill="#ffffff" stroke={LINE} strokeWidth={2} />
            <IconMark x={122} y={48} />
            <Wheel cx={22} />
            <Wheel cx={188} />
            <Wheel cx={210} />
          </>
        );
      case "specialized":
      default:
        return (
          <>
            <Cab x={14} />
            <path
              d="M50,40 L180,40 L180,92 L50,92 Z"
              fill="#ffffff"
              stroke={NAVY}
              strokeWidth={2}
              strokeDasharray="6 5"
            />
            <IconMark x={98} y={56} />
            <Wheel cx={34} />
            <Wheel cx={150} />
          </>
        );
    }
  }
}

// Renders the real Pentacore icon (not a redrawn glyph) at a small size on
// the vehicle body — x/y is the top-left corner, sized ~22px square.
function IconMark({ x, y }: { x: number; y: number }) {
  return <image href="/brand/icon-color.png" x={x - 11} y={y - 11} width={22} height={22} />;
}
