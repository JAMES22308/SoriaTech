import {
  Grid3x3,
  Hand,
  Layers,
  Lock,
  LockOpen,
  Maximize,
  Minus,
  MousePointer2,
  Plus,
  Spline,
  Tags,
  Waves,
  type LucideIcon,
} from 'lucide-react'

export interface RailState {
  tool: 'select' | 'pan'
  grid: boolean
  labels: boolean
  flow: boolean
  locked: boolean
}

interface ToolRailProps {
  state: RailState
  zoom: number
  onChange: (patch: Partial<RailState>) => void
  onToggleView: () => void
  onZoom: (delta: number) => void
  onFit: () => void
}

function RailButton({
  icon: Icon,
  label,
  active,
  onClick,
  pressed,
}: {
  icon: LucideIcon
  label: string
  active?: boolean
  pressed?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...(pressed === undefined ? {} : { 'aria-pressed': pressed })}
      onClick={onClick}
      className={`grid size-9 place-items-center rounded-lg transition-colors ${
        active
          ? 'bg-[rgb(66_232_213/12%)] text-accent shadow-[inset_0_0_0_1px_rgb(66_232_213/35%)]'
          : 'text-fg-2 hover:bg-surface-2 hover:text-fg'
      }`}
    >
      <Icon aria-hidden="true" className="size-[17px]" strokeWidth={1.75} />
    </button>
  )
}

/** Left-hand workspace tools (desktop). Every control is functional. */
export function ToolRail({ state, zoom, onChange, onToggleView, onZoom, onFit }: ToolRailProps) {
  const group =
    'flex flex-col items-center gap-1.5 rounded-xl border border-node-line bg-[rgb(10_18_30/70%)] p-1.5 backdrop-blur-sm'
  return (
    <div
      className="flex h-full flex-col justify-between py-6"
      role="toolbar"
      aria-label="Workspace tools"
      aria-orientation="vertical"
    >
      <div className={group}>
        <RailButton
          icon={MousePointer2}
          label="Select tool"
          active={state.tool === 'select'}
          pressed={state.tool === 'select'}
          onClick={() => onChange({ tool: 'select' })}
        />
        <RailButton
          icon={Hand}
          label="Pan tool"
          active={state.tool === 'pan'}
          pressed={state.tool === 'pan'}
          onClick={() => onChange({ tool: 'pan' })}
        />
        <RailButton
          icon={Grid3x3}
          label="Show grid"
          active={state.grid}
          pressed={state.grid}
          onClick={() => onChange({ grid: !state.grid })}
        />
        <RailButton
          icon={Tags}
          label="Show connection labels"
          active={state.labels}
          pressed={state.labels}
          onClick={() => onChange({ labels: !state.labels })}
        />
        <RailButton
          icon={Waves}
          label="Show data flow"
          active={state.flow}
          pressed={state.flow}
          onClick={() => onChange({ flow: !state.flow })}
        />
        <RailButton icon={Spline} label="Switch workspace view" onClick={onToggleView} />
        <RailButton icon={Layers} label="Fit to view" onClick={onFit} />
      </div>
      <div className={group}>
        <span className="py-1 font-mono text-[10px] text-fg-2" aria-live="polite">
          {Math.round(zoom * 100)}%
        </span>
        <RailButton icon={Plus} label="Zoom in" onClick={() => onZoom(0.1)} />
        <RailButton icon={Minus} label="Zoom out" onClick={() => onZoom(-0.1)} />
        <RailButton icon={Maximize} label="Reset zoom" onClick={onFit} />
        <RailButton
          icon={state.locked ? Lock : LockOpen}
          label="Lock canvas"
          active={state.locked}
          pressed={state.locked}
          onClick={() => onChange({ locked: !state.locked })}
        />
      </div>
    </div>
  )
}
