const MODULES = [
  { id: 1, label: 'XAUUSD Signal', active: true },
  { id: 2, label: 'Risk Manager' },
  { id: 3, label: 'Journal' },
  { id: 4, label: 'Backtest' },
  { id: 5, label: 'Analytics' },
  { id: 6, label: 'Alerts' },
  { id: 7, label: 'Settings' },
]

export default function Sidebar() {
  return (
    <aside className="flex flex-col w-14 shrink-0 bg-[#0f0f0f] border-r border-[#2a2a2a] items-center py-4 gap-1">
      {/* Logo mark */}
      <div className="w-8 h-8 rounded bg-[#facc15] flex items-center justify-center mb-4">
        <span className="font-mono font-bold text-black text-xs">XAU</span>
      </div>

      {MODULES.map(({ id, label, active }) => (
        <button
          key={id}
          title={label}
          className={`w-9 h-9 rounded flex items-center justify-center font-mono text-xs transition-colors ${
            active
              ? 'bg-[#facc15] text-black font-semibold'
              : 'text-[#3a3a3a] hover:bg-[#1a1a1a] hover:text-[#737373]'
          }`}
        >
          {id}
        </button>
      ))}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Version */}
      <span className="font-mono text-[8px] text-[#2a2a2a] rotate-90 mb-2 select-none">
        v1.0
      </span>
    </aside>
  )
}
