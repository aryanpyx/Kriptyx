import useSignalStore from '../../store/signalStore'

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H']

export default function TimeframeSelector({ onTimeframeChange }) {
  const { activeTimeframe, setActiveTimeframe } = useSignalStore()

  const handleSelect = (tf) => {
    setActiveTimeframe(tf)
    onTimeframeChange?.(tf)
  }

  return (
    <div className="flex items-center gap-1 px-3 py-2 border-b border-[#2a2a2a] bg-[#0f0f0f]">
      <span className="label-mono mr-2">TF</span>
      {TIMEFRAMES.map((tf) => (
        <button
          key={tf}
          onClick={() => handleSelect(tf)}
          className={`btn text-xs px-2 py-1 ${
            activeTimeframe === tf ? 'btn-active' : 'btn-inactive'
          }`}
        >
          {tf}
        </button>
      ))}
    </div>
  )
}
