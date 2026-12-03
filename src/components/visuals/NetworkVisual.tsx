import { m } from 'motion/react'
import { VisualFrame } from './VisualFrame'

const inputs = [
  { label: 'Policies', y: 64 },
  { label: 'Emails', y: 128 },
  { label: 'Documents', y: 192 },
  { label: 'Records', y: 256 },
]
const hidden1 = [56, 112, 168, 224, 280].map((y) => ({ x: 196, y: y - 8 }))
const hidden2 = [84, 160, 236].map((y) => ({ x: 290, y }))
const output = { x: 380, y: 160 }

/** Artificial Intelligence: knowledge flows through a network to an answer. */
export function NetworkVisual() {
  return (
    <VisualFrame
      label="knowledge.network"
      caption="Animated diagram: information from many sources processed by an AI network into a grounded answer"
    >
      {({ active }) => (
        <svg viewBox="0 0 488 320" className="block w-full">
          {/* Edges */}
          <g stroke="var(--st-line)" strokeWidth="1">
            {inputs.flatMap((a) =>
              hidden1.map((b) => (
                <line key={`${a.y}-${b.y}`} x1="110" y1={a.y} x2={b.x} y2={b.y} />
              )),
            )}
            {hidden1.flatMap((a) =>
              hidden2.map((b) => (
                <line key={`${a.y}-${b.y}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
              )),
            )}
            {hidden2.map((b) => (
              <line key={b.y} x1={b.x} y1={b.y} x2={output.x} y2={output.y} />
            ))}
          </g>

          {/* Signals travelling through the network */}
          {active &&
            inputs.map((inp, i) => {
              const h1 = hidden1[(i * 2 + 1) % hidden1.length]!
              const h2 = hidden2[i % hidden2.length]!
              return (
                <m.circle
                  key={inp.label}
                  r="3"
                  fill="var(--st-accent)"
                  initial={{ cx: 110, cy: inp.y, opacity: 0 }}
                  animate={{
                    cx: [110, h1.x, h2.x, output.x],
                    cy: [inp.y, h1.y, h2.y, output.y],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    delay: i * 0.6,
                    ease: 'easeInOut',
                    repeatDelay: 0.6,
                  }}
                />
              )
            })}

          {/* Input sources */}
          {inputs.map((inp) => (
            <g key={inp.label}>
              <rect
                x="18"
                y={inp.y - 13}
                width="92"
                height="26"
                rx="5"
                fill="var(--st-surface)"
                stroke="var(--st-line)"
              />
              <text
                x="30"
                y={inp.y + 4}
                fontSize="10.5"
                fill="var(--st-fg-2)"
                fontFamily="var(--st-font-mono)"
              >
                {inp.label}
              </text>
            </g>
          ))}

          {/* Network nodes */}
          {[...hidden1, ...hidden2].map((n, i) => (
            <g key={`${n.x}-${n.y}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r="7"
                fill="var(--st-bg)"
                stroke="var(--st-accent)"
                strokeOpacity="0.55"
              />
              <circle
                cx={n.x}
                cy={n.y}
                r="2.5"
                fill="var(--st-accent)"
                className={active ? 'st-node-pulse' : ''}
                style={{ animationDelay: `${i * 0.35}s` }}
              />
            </g>
          ))}

          {/* Output */}
          <circle
            cx={output.x}
            cy={output.y}
            r="16"
            fill="var(--st-accent-soft)"
            stroke="var(--st-accent)"
          />
          <circle cx={output.x} cy={output.y} r="5" fill="var(--st-accent)" />
          <rect
            x="404"
            y="130"
            width="72"
            height="60"
            rx="6"
            fill="var(--st-surface)"
            stroke="var(--st-accent)"
            strokeOpacity="0.5"
          />
          <text
            x="414"
            y="150"
            fontSize="10"
            fill="var(--st-accent)"
            fontFamily="var(--st-font-mono)"
          >
            ANSWER
          </text>
          <rect x="414" y="160" width="50" height="3" rx="1.5" fill="var(--st-fg-3)" />
          <rect x="414" y="168" width="38" height="3" rx="1.5" fill="var(--st-fg-3)" />
          <text
            x="414"
            y="183"
            fontSize="8.5"
            fill="var(--st-fg-3)"
            fontFamily="var(--st-font-mono)"
          >
            + sources
          </text>
        </svg>
      )}
    </VisualFrame>
  )
}
