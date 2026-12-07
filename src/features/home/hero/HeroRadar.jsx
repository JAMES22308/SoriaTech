import { useReducedMotion } from 'motion/react'

/* Radar design space */
const S = 400
const C = S / 2
const R = 188

/* Equirectangular-ish projection of New Zealand into the radar (lat scaled ~1/cos 41°). */
const project = ([lon, lat]) => [C + (lon - 172.5) * 17.6, C + (-lat - 40.85) * 23.2]
const toPath = (pts) =>
  pts
    .map(project)
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ') + ' Z'

// Simplified coastlines (lon, lat), clockwise.
const northIsland = [
  [172.68, -34.43],
  [173.0, -34.42],
  [173.4, -34.8],
  [174.1, -35.2],
  [174.5, -35.8],
  [174.6, -35.85],
  [174.8, -36.3],
  [174.9, -36.85],
  [175.5, -36.5],
  [175.9, -36.8],
  [175.9, -37.3],
  [176.2, -37.65],
  [177.0, -37.95],
  [177.6, -37.8],
  [178.55, -37.69],
  [178.0, -38.7],
  [177.9, -39.15],
  [176.9, -39.5],
  [177.1, -39.65],
  [176.9, -40.2],
  [176.2, -40.9],
  [175.3, -41.6],
  [174.8, -41.35],
  [175.0, -40.8],
  [175.2, -40.4],
  [175.0, -39.95],
  [174.4, -39.85],
  [173.75, -39.28],
  [174.1, -39.05],
  [174.6, -38.7],
  [174.8, -38.1],
  [174.85, -37.8],
  [174.6, -37.1],
  [174.3, -36.6],
  [174.1, -36.4],
  [173.6, -35.8],
  [173.3, -35.5],
  [173.0, -35.1],
]
const southIsland = [
  [172.7, -40.5],
  [172.9, -40.85],
  [173.3, -41.27],
  [173.9, -40.95],
  [174.3, -41.2],
  [174.27, -41.73],
  [173.7, -42.4],
  [173.1, -43.0],
  [172.8, -43.3],
  [172.75, -43.55],
  [173.1, -43.8],
  [172.5, -43.9],
  [171.25, -44.4],
  [171.0, -45.1],
  [170.7, -45.9],
  [169.8, -46.45],
  [168.35, -46.6],
  [167.7, -46.3],
  [166.6, -46.15],
  [166.5, -45.7],
  [166.9, -45.0],
  [167.9, -44.6],
  [169.0, -43.9],
  [170.9, -42.7],
  [171.2, -42.45],
  [171.6, -41.75],
  [172.2, -40.8],
]
const stewartIsland = [
  [167.6, -46.75],
  [168.2, -46.8],
  [168.15, -47.2],
  [167.6, -47.25],
  [167.45, -47.0],
]

const cities = [
  { name: 'Auckland', at: [174.76, -36.85], label: 'left' },
  { name: 'Hamilton', at: [175.28, -37.79] },
  { name: 'Tauranga', at: [176.17, -37.69] },
  { name: 'Napier', at: [176.9, -39.49] },
  { name: 'Wellington', at: [174.78, -41.29], label: 'right' },
  { name: 'Nelson', at: [173.28, -41.27] },
  { name: 'Christchurch', at: [172.64, -43.53], label: 'right' },
  { name: 'Queenstown', at: [168.66, -45.03] },
  { name: 'Dunedin', at: [170.5, -45.87], label: 'right' },
].map((c) => {
  const [x, y] = project(c.at)
  // Clockwise angle from north, so each blip pulses as the sweep passes it.
  const angle = (Math.atan2(x - C, -(y - C)) * 180) / Math.PI
  return { ...c, x, y, angle: (angle + 360) % 360 }
})

const SWEEP_S = 6

/**
 * Hero visual: a radar scope over Aotearoa New Zealand. A sweep rotates and
 * city blips ping as it passes. Decorative.
 */
export function HeroRadar({ paused = false }) {
  const reduce = useReducedMotion() ?? false
  const animate = !reduce && !paused
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5)

  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* Glow */}
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgb(66_232_213/16%),rgb(59_130_246/6%)_50%,transparent_72%)] blur-2xl" />

      {/* Rotating sweep (clipped to the scope) */}
      <div
        className="absolute rounded-full"
        style={{
          inset: `${((C - R) / S) * 100}%`,
          background:
            'conic-gradient(from 0deg, transparent 0deg 285deg, rgb(66 232 213 / 4%) 300deg, rgb(66 232 213 / 30%) 359deg, rgb(66 232 213 / 0%) 360deg)',
          animation: reduce ? 'none' : `st-spin ${SWEEP_S}s linear infinite`,
          animationPlayState: paused ? 'paused' : 'running',
        }}
      />

      <svg viewBox={`0 0 ${S} ${S}`} className="relative block size-full overflow-visible">
        <defs>
          <radialGradient id="radar-face" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(10 26 52)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(5 17 22)" stopOpacity="0.25" />
          </radialGradient>
        </defs>

        {/* Scope face, range rings, crosshair */}
        <circle cx={C} cy={C} r={R} fill="url(#radar-face)" stroke="rgb(66 232 213 / 45%)" />
        {[0.25, 0.5, 0.75].map((k) => (
          <circle
            key={k}
            cx={C}
            cy={C}
            r={R * k}
            fill="none"
            stroke="rgb(66 232 213 / 14%)"
            strokeDasharray={k === 0.5 ? '0' : '2 4'}
          />
        ))}
        <path
          d={`M${C - R} ${C} H${C + R} M${C} ${C - R} V${C + R}`}
          stroke="rgb(66 232 213 / 12%)"
        />

        {/* Compass ticks + cardinal letters */}
        {ticks.map((a) => {
          const long = a % 30 === 0
          const rad = (a * Math.PI) / 180
          const r1 = R + 3
          const r2 = R + (long ? 11 : 6)
          return (
            <line
              key={a}
              x1={C + r1 * Math.sin(rad)}
              y1={C - r1 * Math.cos(rad)}
              x2={C + r2 * Math.sin(rad)}
              y2={C - r2 * Math.cos(rad)}
              stroke={long ? 'rgb(66 232 213 / 55%)' : 'rgb(66 232 213 / 22%)'}
            />
          )
        })}
        {[
          ['N', C, C - R - 18],
          ['E', C + R + 19, C + 3],
          ['S', C, C + R + 25],
          ['W', C - R - 19, C + 3],
        ].map(([t, x, y]) => (
          <text
            key={t}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize="10"
            fontFamily="var(--st-font-mono)"
            fill="var(--st-fg-3)"
          >
            {t}
          </text>
        ))}

        {/* New Zealand */}
        <g
          fill="rgb(66 232 213 / 9%)"
          stroke="rgb(66 232 213 / 75%)"
          strokeWidth="1.2"
          strokeLinejoin="round"
          style={{ filter: 'drop-shadow(0 0 6px rgb(66 232 213 / 35%))' }}
        >
          <path d={toPath(northIsland)} />
          <path d={toPath(southIsland)} />
          <path d={toPath(stewartIsland)} />
        </g>

        {/* City blips */}
        {cities.map((c) => {
          const begin = `${((c.angle / 360) * SWEEP_S).toFixed(2)}s`
          return (
            <g key={c.name}>
              {animate && (
                <circle cx={c.x} cy={c.y} r="3" fill="none" stroke="var(--st-accent)">
                  <animate
                    attributeName="r"
                    values="3;13"
                    dur={`${SWEEP_S}s`}
                    begin={begin}
                    repeatCount="indefinite"
                    keyTimes="0;1"
                    calcMode="spline"
                    keySplines="0.2 0.8 0.3 1"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.9;0;0"
                    keyTimes="0;0.35;1"
                    dur={`${SWEEP_S}s`}
                    begin={begin}
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <circle
                cx={c.x}
                cy={c.y}
                r={c.label ? 3.2 : 2.4}
                fill={c.label ? 'var(--st-accent)' : 'rgb(66 232 213 / 70%)'}
                style={{ filter: 'drop-shadow(0 0 4px var(--st-accent))' }}
              />
              {c.label && (
                <text
                  x={c.label === 'left' ? c.x - 9 : c.x + 9}
                  y={c.y + 3.5}
                  textAnchor={c.label === 'left' ? 'end' : 'start'}
                  fontSize="10"
                  fontFamily="var(--st-font-mono)"
                  fill="var(--st-fg-2)"
                >
                  {c.name}
                </text>
              )}
            </g>
          )
        })}

        {/* Centre pip */}
        <circle cx={C} cy={C} r="2" fill="rgb(66 232 213 / 60%)" />
      </svg>

      {/* HUD readouts */}
      <div className="absolute top-[2%] left-0 hidden font-mono text-[10px] leading-relaxed tracking-[0.14em] text-fg-3 uppercase sm:block">
        <p className="flex items-center gap-1.5 text-accent">
          <span className="st-node-pulse size-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--st-accent)]" />
          Radar · Aotearoa
        </p>
        <p>New Zealand</p>
      </div>
      <div className="absolute top-[2%] right-0 hidden text-right font-mono text-[10px] leading-relaxed tracking-[0.14em] text-fg-3 uppercase sm:block">
        <p>Sweep · 360°</p>
        <p className="text-live">Signal · live</p>
      </div>
      <div className="absolute bottom-[1%] left-0 hidden font-mono text-[10px] leading-relaxed tracking-[0.14em] text-fg-3 uppercase sm:block">
        <p>41.27° S</p>
        <p>173.28° E</p>
      </div>
      <div className="absolute right-0 bottom-[1%] hidden text-right font-mono text-[10px] leading-relaxed tracking-[0.14em] text-fg-3 uppercase sm:block">
        <p>Locally owned</p>
        <p className="text-accent">Made in NZ</p>
      </div>
    </div>
  )
}
