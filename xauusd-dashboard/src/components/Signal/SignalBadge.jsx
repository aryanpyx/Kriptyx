import useSignalStore from '../../store/signalStore'

export default function SignalBadge() {
  const { signal } = useSignalStore()

  if (!signal) return null

  const isBuy = signal.direction === 'BUY'

  return (
    <div
      className={`inline-flex items-center gap-2 rounded px-3 py-1 font-mono font-semibold text-sm signal-glow ${
        isBuy
          ? 'bg-green-900/40 text-green-400 border border-green-700'
          : 'bg-red-900/40 text-red-400 border border-red-700'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full pulse-live ${
          isBuy ? 'bg-green-400' : 'bg-red-400'
        }`}
      />
      {signal.direction}
    </div>
  )
}
