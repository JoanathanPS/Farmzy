import { EXAMPLE_BUYERS, EXAMPLE_FARM_KG, EXAMPLE_KG } from "@/lib/example";

type Point = readonly [x: number, y: number];

export type SceneLayout = {
  id: "wide" | "tall";
  viewBox: string;
  size: Point;
  horizon: number;
  sun: Point;
  city: readonly Point[];
  cityScale: number;
  /** Where the three roads join, and where the shared road enters the yard. */
  join: Point;
  yard: Point;
  yardRadius: Point;
  house: Point;
  palms: readonly Point[];
  farmer: Point;
  waiting: readonly Point[];
  board: Point;
  loads: readonly Point[];
  helpers: readonly Point[];
  van: Point;
  scale: number;
};

export const WIDE: SceneLayout = {
  id: "wide",
  viewBox: "290 236 1090 664",
  size: [1600, 900],
  horizon: 470,
  sun: [975, 400],
  city: [
    [1040, 470],
    [1185, 470],
    [1325, 470],
  ],
  cityScale: 0.95,
  join: [1010, 610],
  yard: [900, 740],
  yardRadius: [640, 130],
  house: [420, 770],
  palms: [
    [255, 780],
    [1420, 700],
  ],
  farmer: [600, 815],
  waiting: [
    [665, 818],
    [735, 818],
    [700, 776],
  ],
  board: [905, 790],
  loads: [
    [800, 862],
    [880, 862],
    [960, 862],
  ],
  helpers: [
    [1050, 850],
    [1110, 838],
  ],
  van: [1240, 822],
  scale: 1,
};

export const TALL: SceneLayout = {
  id: "tall",
  viewBox: "42 395 426 565",
  size: [500, 1000],
  horizon: 545,
  sun: [150, 520],
  city: [
    [255, 545],
    [335, 545],
    [412, 545],
  ],
  cityScale: 0.52,
  join: [335, 640],
  yard: [285, 740],
  yardRadius: [330, 200],
  house: [112, 780],
  palms: [
    [48, 770],
    [452, 720],
  ],
  farmer: [190, 850],
  waiting: [
    [232, 852],
    [276, 852],
    [254, 826],
  ],
  board: [345, 800],
  loads: [
    [88, 936],
    [140, 936],
    [192, 936],
  ],
  helpers: [
    [244, 940],
    [284, 930],
  ],
  van: [394, 905],
  scale: 0.62,
};

const CRATE = {
  blue: ["#1F63C7", "#164A98"],
  yellow: ["#FFC61A", "#D99B00"],
  green: ["#2E9E4F", "#1E7A3C"],
} as const;

function Crate({ color }: { color: keyof typeof CRATE }) {
  const [face, slat] = CRATE[color];
  return (
    <g>
      <g fill="#E2371B">
        <circle cx={-20} cy={-40} r={11} />
        <circle cx={0} cy={-43} r={12} />
        <circle cx={20} cy={-40} r={11} />
      </g>
      <g fill="#1E7A3C">
        <path d="M-24-50l4 3 4-3-2 5h-4zM-4-54l4 3 4-3-2 5h-4zM16-50l4 3 4-3-2 5h-4z" />
      </g>
      <path d="M-34-38h68l-4 38h-60z" fill={face} />
      <path d="M-31-26h62M-30-14h60" stroke={slat} strokeWidth={5} />
      <path d="M-34-38h68" stroke={slat} strokeWidth={4} />
    </g>
  );
}

function Person({ shirt, skin, saree = false }: { shirt: string; skin: string; saree?: boolean }) {
  return (
    <g>
      <ellipse cx={0} cy={0} rx={30} ry={6} fill="#17246B" opacity={0.16} />
      <path d="M-13-8h9v8h-12zM4-8h9l3 8H4z" fill={skin} />
      {saree ? (
        <>
          <path d="M-17-66h34l9 60h-52z" fill={shirt} />
          <path d="M-26-10h52l1 6h-54z" fill="#FFC61A" />
        </>
      ) : (
        <>
          <path d="M-18-64h36l5 56h-46z" fill="#fff" />
          <path d="M-23-14h46l1 6h-48z" fill="#2E9E4F" />
        </>
      )}
      <path
        d="M-18-96c-10 8-13 20-10 32M18-96c12 6 16 16 14 30"
        fill="none"
        stroke={skin}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path d="M-20-98c0-8 40-8 40 0l1 38h-42z" fill={shirt} />
      {saree ? (
        <path d="M-20-98L18-62l3-2V-98c-8-7-30-7-41 0z" fill="#FFC61A" opacity={0.55} />
      ) : (
        <path d="M6-104h11l3 44H9z" fill="#FFC61A" />
      )}
      <path d="M-5-112H5v12H-5z" fill={skin} />
      <circle cx={0} cy={-120} r={14} fill={skin} />
      <path d="M-15-119c-2-22 32-22 30 0-6-8-22-9-30 0z" fill="#1c1a2b" />
      {saree && <circle cx={13} cy={-113} r={6} fill="#1c1a2b" />}
    </g>
  );
}

function House() {
  return (
    <g>
      <path d="M-86-78H86V0H-86z" fill="#fff" />
      <path d="M-86-16H86V0H-86z" fill="#E2371B" opacity={0.8} />
      <path d="M-106-76l34-62H72l34 62z" fill="#C9502E" />
      <path
        d="M-84-116l-10 40M-60-138l-6 62M-30-138l-3 62M0-138v62M30-138l3 62M60-138l6 62M84-116l10 40"
        stroke="#A33B1D"
        strokeWidth={4}
      />
      <path d="M-18-58h36V0h-36z" fill="#1F63C7" />
      <path d="M0-58V0" stroke="#164A98" strokeWidth={3} />
      <path d="M-66-56h26v26h-26zM40-56h26v26H40z" fill="#17246B" />
      <path d="M-53-56v26M53-56v26" stroke="#fff" strokeWidth={3} />
    </g>
  );
}

function Palm() {
  return (
    <g>
      <path d="M-7 0C-2-70 0-110 14-168l10 3C12-108 10-66 9 0z" fill="#8A6239" />
      <g fill="#1E7A3C">
        <path d="M18-166c-30-26-62-20-80 10 28-14 54-14 80-4z" />
        <path d="M18-166c-14-34-42-46-70-36 28 6 50 18 66 42z" />
        <path d="M18-166c4-36 30-54 60-50-24 12-42 28-54 54z" />
        <path d="M18-166c30-24 62-18 80 14-28-14-54-16-80-8z" />
        <path d="M18-166c26 6 42 28 40 56-12-22-26-38-46-52z" />
        <path d="M18-166c-26 8-42 30-38 58 10-22 24-40 44-54z" />
      </g>
      <g fill="#FFC61A">
        <circle cx={12} cy={-156} r={7} />
        <circle cx={25} cy={-155} r={7} />
      </g>
    </g>
  );
}

function Building({ kind }: { kind: 0 | 1 | 2 }) {
  if (kind === 0) {
    return (
      <g>
        <path d="M-46-104h92V0h-92z" fill="#fff" />
        <path d="M-46-104h92v12h-92z" fill="#1F63C7" />
        <g fill="#17246B">
          {[-80, -54, -28].map((y) =>
            [-34, -10, 14].map((x) => <path key={`${x}${y}`} d={`M${x} ${y}h18v14h-18z`} />),
          )}
        </g>
      </g>
    );
  }
  if (kind === 1) {
    return (
      <g>
        <path d="M-52-146h104V0H-52z" fill="#FFC61A" />
        <path d="M-52-34h104v10H-52z" fill="#E2371B" />
        <g fill="#17246B">
          {[-128, -100, -72].map((y) =>
            [-40, -10, 20].map((x) => <path key={`${x}${y}`} d={`M${x} ${y}h20v16h-20z`} />),
          )}
          <path d="M-12-22h24V0h-24z" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <path d="M-46-74h92V0h-92z" fill="#F9C3CE" />
      <path d="M-34-34h40V0h-40zM16-34h20V0H16z" fill="#17246B" />
      <path d="M-52-54H52l6 20H-58z" fill="#fff" />
      <path d="M-52-54h21l-5 20h-22zM-10-54h21l1 20h-23zM31-54h21l6 20H35z" fill="#E2371B" />
    </g>
  );
}

function Slip({ title, kg }: { title: string; kg: number }) {
  return (
    <g textAnchor="middle" fill="#17246B">
      <path d="M-56-74H56V-8H10L0 4-10-8h-46z" fill="#F9C3CE" stroke="#17246B" strokeWidth={3} />
      <text y={-50} fontSize={18} fontWeight={500}>
        {title}
      </text>
      <text y={-20} fontSize={30} fontWeight={800}>
        {kg} kg
      </text>
    </g>
  );
}

function Van() {
  return (
    <g>
      <ellipse cx={0} cy={2} rx={112} ry={9} fill="#17246B" opacity={0.16} />
      <path d="M-20-70h120v50H-20z" fill="#1F63C7" />
      <path d="M-20-52h120M-20-36h120" stroke="#164A98" strokeWidth={4} />
      <path d="M-104-22v-28l18-44c2-4 5-6 9-6h51v78z" fill="#FFC61A" />
      <path d="M-90-54l12-32c1-2 2-3 4-3h34v35z" fill="#CFE9F5" />
      <path d="M-106-26h208v12h-208z" fill="#17246B" />
      <circle cx={-98} cy={-34} r={5} fill="#fff" />
      <g>
        <circle cx={-66} cy={-10} r={17} fill="#1c1a2b" />
        <circle cx={-66} cy={-10} r={7} fill="#fff" />
        <circle cx={62} cy={-10} r={17} fill="#1c1a2b" />
        <circle cx={62} cy={-10} r={7} fill="#fff" />
      </g>
    </g>
  );
}

const at = ([x, y]: Point, scale = 1) => `translate(${x} ${y}) scale(${scale})`;

/** The path a slip follows from its building to the top of the order board. */
export function slipPath(l: SceneLayout, i: number) {
  const [sx, sy] = l.city[i];
  const [jx, jy] = l.join;
  const [bx, by] = l.board;
  const lift = 150 * l.scale;
  return `M${sx} ${sy - lift} C${sx} ${sy + 20} ${jx + 30} ${jy - 90} ${jx} ${jy - 30} S${bx} ${by - 270 * l.scale} ${bx} ${by - 184 * l.scale}`;
}

/** The van drives the same road, then turns into the yard. */
export function vanPath(l: SceneLayout) {
  const [sx, sy] = l.city[1];
  const [jx, jy] = l.join;
  const [yx, yy] = l.yard;
  const [vx, vy] = l.van;
  return `M${sx} ${sy + 6} C${sx} ${sy + 70} ${jx + 20} ${jy - 60} ${jx} ${jy} C${jx - 20} ${jy + 50} ${yx} ${yy - 40} ${yx + 60 * l.scale} ${yy} S${vx - 90 * l.scale} ${vy} ${vx} ${vy}`;
}

export function Scene({ layout: l }: { layout: SceneLayout }) {
  const [w, h] = l.size;
  const [jx, jy] = l.join;
  const [yx, yy] = l.yard;
  const hz = l.horizon;
  const crates = ["blue", "yellow", "green"] as const;
  const rows = Array.from({ length: 49 }, (_, i) => i - 24);

  // Both start and end level, so the mirrored copies join without a crease.
  const low = hz - 14;
  const hills = `M-1 ${low}C${w * 0.06} ${low} ${w * 0.08} ${low - 46 * l.scale} ${w * 0.16} ${low - 46 * l.scale}S${w * 0.27} ${low + 6} ${w * 0.4} ${low + 6}S${w * 0.7} ${low - 40 * l.scale} ${w * 0.82} ${low - 40 * l.scale}S${w * 0.94} ${low} ${w + 1} ${low}V${hz + 80}H-1z`;
  const field = `M-1 ${hz + 30}C${w * 0.2} ${hz + 30} ${w * 0.3} ${hz + 4} ${w * 0.55} ${hz + 4}S${w * 0.9} ${hz + 30} ${w + 1} ${hz + 30}V${h + 2}H-1z`;
  // Dawn starts just below the top of the box, so the sky behind the words carries on into the scene.
  const plain = (Number(l.viewBox.split(" ")[1]) + 25) / (hz + 60);
  // The land is mirrored on both sides, so it reaches the edges of any window.
  const sides = ["", "scale(-1 1)", `translate(${2 * w} 0) scale(-1 1)`];

  return (
    <svg
      className={`scene scene-${l.id}`}
      data-scene={l.id}
      viewBox={l.viewBox}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${l.id}-dawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset={plain} stopColor="#CFE9F5" />
          <stop offset={(1 + plain) / 2} stopColor="#FAD0C8" />
          <stop offset="1" stopColor="#FFDC8A" />
        </linearGradient>
        <clipPath id={`${l.id}-field`}>
          {sides.map((side) => (
              <path key={side} transform={side} d={field} />
            ))}
        </clipPath>
      </defs>

      <rect x={-2 * w} y={-2 * h} width={5 * w} height={3 * h} fill="#CFE9F5" />
      <rect data-dawn x={-2 * w} width={5 * w} height={hz + 60} fill={`url(#${l.id}-dawn)`} />
      <circle data-sun cx={l.sun[0]} cy={l.sun[1]} r={58 * l.scale} fill="#FFC61A" />

      {sides.map((side) => (
        <path
          key={side}
          transform={side}
          d={hills}
          fill="#8CC7A1"
        />
      ))}

      {l.city.map((p, i) => (
        <g key={i} transform={at([p[0], p[1] + 6], l.cityScale)}>
          <Building kind={i as 0 | 1 | 2} />
        </g>
      ))}

      {sides.map((side) => (
        <path key={side} transform={side} d={field} fill="#4FB365" />
      ))}
      <g clipPath={`url(#${l.id}-field)`} stroke="#2E9E4F" strokeWidth={9 * l.scale} fill="none">
        {rows.map((r) => (
          <path key={r} d={`M${w / 2 + r * w * 0.035} ${hz - 20}L${w / 2 + r * w * 0.24} ${h}`} />
        ))}
      </g>

      <g fill="none" stroke="#F3DDA6" strokeLinecap="round">
        {l.city.map(([sx, sy], i) => (
          <path
            key={i}
            strokeWidth={15 * l.scale}
            d={`M${sx} ${sy + 14}C${sx} ${sy + 70 * l.scale} ${jx + 20} ${jy - 70 * l.scale} ${jx} ${jy}`}
          />
        ))}
        <path
          strokeWidth={24 * l.scale}
          d={`M${jx} ${jy}C${jx - 20} ${jy + 50 * l.scale} ${yx} ${yy - 40} ${yx + 20} ${yy + 30}`}
        />
      </g>
      <ellipse cx={w / 2} cy={yy + l.yardRadius[1]} rx={l.yardRadius[0] * 1.15} ry={l.yardRadius[1]} fill="#F3DDA6" />

      {l.palms.map((p, i) => (
        <g key={i} data-homestead={i ? undefined : ""} transform={at(p, l.scale * (i ? 0.85 : 1.15))}>
          <Palm />
        </g>
      ))}
      <g data-homestead="" transform={at(l.house, l.scale)}>
        <House />
      </g>

      {l.waiting.map((p, i) => (
        <g key={i} transform={at(p, l.scale)}>
          <Crate color={crates[i]} />
        </g>
      ))}
      <g transform={at(l.farmer, l.scale * 1.1)}>
        <Person shirt="#1F63C7" skin="#8D5A3A" />
      </g>

      {l.helpers.map((p, i) => (
        <g key={i} transform={at(p, l.scale)}>
          <g data-neighbour>
            <Person shirt={i ? "#2E9E4F" : "#E2371B"} skin={i ? "#A06B45" : "#74482D"} saree={i === 0} />
          </g>
        </g>
      ))}
      {l.loads.map((p, i) => (
        <g key={i} transform={at(p, l.scale)}>
          <g data-load data-kg={EXAMPLE_FARM_KG[i]}>
            <Crate color={crates[(i + 1) % 3]} />
          </g>
        </g>
      ))}

      <g data-van data-path={vanPath(l)} data-scale={l.scale} transform={at(l.van, l.scale)}>
        <Van />
      </g>

      {/* After the van, so nothing ever drives over the total. */}
      <g transform={at(l.board, l.scale)}>
        <g data-board>
          <path d="M-96-60h10V0h-10zM86-60h10V0H86z" fill="#8A6239" />
          <path d="M-124-176h248v122h-248z" fill="#fff" stroke="#17246B" strokeWidth={5} />
          <text x={-106} y={-144} fontSize={21} fontWeight={500} fill="#17246B">
            One order, tomatoes
          </text>
          <text x={-106} y={-100} fontSize={44} fontWeight={800} fill="#17246B">
            <tspan data-count>{EXAMPLE_KG}</tspan> kg
          </text>
          <path d="M-106-86h212v16h-212z" fill="#CFE9F5" />
          <rect data-fill x={-106} y={-86} width={212} height={16} fill="#2E9E4F" />
        </g>
      </g>

      {EXAMPLE_BUYERS.map((b, i) => (
        <g
          key={b.name}
          data-slip
          data-kg={b.kg}
          data-path={slipPath(l, i)}
          data-scale={l.id === "tall" ? 0.66 : 1}
          transform={at([l.city[i][0], l.city[i][1] - 150 * l.scale], l.id === "tall" ? 0.66 : 1)}
        >
          <Slip title={b.name} kg={b.kg} />
        </g>
      ))}
    </svg>
  );
}
