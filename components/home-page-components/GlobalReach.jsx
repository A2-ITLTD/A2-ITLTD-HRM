const landmasses = [
  [[78, 104], [113, 77], [150, 72], [176, 86], [207, 74], [245, 91], [279, 115], [294, 143], [277, 164], [250, 169], [238, 195], [211, 210], [190, 194], [171, 180], [146, 179], [129, 158], [106, 153], [87, 130]],
  [[237, 218], [265, 208], [292, 219], [309, 246], [304, 275], [292, 310], [283, 340], [265, 381], [252, 356], [248, 324], [235, 296], [230, 266], [219, 242]],
  [[278, 47], [309, 42], [329, 58], [324, 79], [303, 88], [284, 73]],
  [[451, 105], [473, 91], [500, 94], [521, 106], [536, 122], [526, 141], [505, 146], [489, 136], [474, 146], [458, 130]],
  [[454, 151], [485, 145], [517, 157], [535, 184], [530, 216], [515, 247], [497, 282], [480, 273], [464, 242], [450, 209], [440, 179]],
  [[523, 96], [555, 77], [599, 70], [639, 78], [673, 68], [711, 80], [753, 78], [791, 91], [837, 92], [876, 111], [914, 125], [940, 147], [915, 163], [878, 159], [852, 176], [817, 169], [787, 186], [754, 178], [725, 194], [693, 183], [666, 199], [638, 185], [611, 184], [590, 164], [559, 159], [540, 140]],
  [[593, 175], [622, 174], [648, 188], [664, 211], [652, 234], [634, 221], [620, 204], [603, 198]],
  [[823, 187], [837, 192], [839, 208], [830, 218], [820, 206]],
  [[755, 284], [783, 270], [816, 275], [843, 293], [838, 316], [816, 330], [786, 323], [764, 309]],
  [[539, 287], [546, 294], [543, 313], [536, 307]],
];

const locations = [
  { name: "United States", label: "USA", x: 202, y: 150 },
  { name: "Bangladesh", label: "Bangladesh", x: 661, y: 181 },
  { name: "United Kingdom", label: "UK", x: 489, y: 123 },
  { name: "Thailand", label: "Thailand", x: 690, y: 207 },
];

function isInsidePolygon(x, y, polygon) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

const mapDots = [];
for (let y = 48; y <= 384; y += 15) {
  for (let x = 48; x <= 950; x += 15) {
    if (!landmasses.some((polygon) => isInsidePolygon(x, y, polygon))) continue;
    const highlighted = locations.some(({ x: lx, y: ly }) => Math.hypot(x - lx, y - ly) < 47);
    mapDots.push({ x, y, highlighted });
  }
}

for (const y of [197, 207, 217]) {
  for (const x of [680, 690, 700]) {
    if (!mapDots.some((dot) => dot.x === x && dot.y === y)) mapDots.push({ x, y, highlighted: true });
  }
}

export default function GlobalReach() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="global-reach-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 sm:text-sm">
            Working across borders
          </p>
          <h2 id="global-reach-title" className="mt-3 text-balance text-3xl font-semibold tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-5xl">
            A global team for your next big idea.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            We work with clients around the world, bringing the right people and digital expertise together wherever you are.
          </p>
        </header>

        <div className="relative mx-auto mt-8 max-w-6xl sm:mt-12">
          <div aria-hidden="true" className="pointer-events-none absolute left-[16%] top-[28%] h-40 w-40 rounded-full bg-blue-400/20 blur-[70px] sm:h-56 sm:w-56" />
          <div aria-hidden="true" className="pointer-events-none absolute left-[64%] top-[30%] h-40 w-40 rounded-full bg-cyan-400/20 blur-[70px] sm:h-56 sm:w-56" />
          <svg className="relative z-10 h-auto w-full" viewBox="0 0 1000 430" role="img" aria-label="Dotted world map highlighting the United States, United Kingdom, Bangladesh, and Thailand">
            <defs>
              <radialGradient id="global-marker-glow">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </radialGradient>
            </defs>
            {locations.map(({ name, x, y }) => (
              <circle key={`${name}-glow`} cx={x} cy={y} r="57" fill="url(#global-marker-glow)" />
            ))}
            {mapDots.map(({ x, y, highlighted }) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={highlighted ? 3.1 : 2.7} fill={highlighted ? "#2563eb" : "#111827"} opacity={highlighted ? 0.78 : 0.35} />
            ))}
            {locations.map(({ name, x, y }) => (
              <g key={name}>
                <path
                  d="M0 0 C-1.8 -2.8 -9 -10.5 -9 -16 A9 9 0 1 1 9 -16 C9 -10.5 1.8 -2.8 0 0 Z"
                  transform={`translate(${x} ${y})`}
                  fill="#2563eb"
                  stroke="white"
                  strokeWidth="2"
                />
                <circle cx={x} cy={y - 16} r="3" fill="white" />
              </g>
            ))}
          </svg>
        </div>

        <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 sm:mt-6">
          Working with teams in
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6">
          {locations.map(({ name, label }, index) => (
            <span key={name} className="contents">
              {index > 0 && <span aria-hidden="true" className="text-xl font-semibold text-blue-600">✦</span>}
              <span className="text-sm font-semibold uppercase tracking-wide text-slate-900 sm:text-base">{label}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
