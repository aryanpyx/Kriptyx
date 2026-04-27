import useSignalStore from '../../store/signalStore'
import SignalBadge from './SignalBadge'
import { formatPrice, formatDateTime } from '../../utils/timeUtils'

function Row({ label, value, colorClass }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-[#2a2a2a] last:border-0">
      <span className="label-mono">{label}</span>
      <span className={`font-mono text-sm font-medium ${colorClass ?? 'text-[#e5e5e5]'}`}>
        {value}
      </span>
    </div>
  )
}

export default function SignalCard() {
  const { signal } = useSignalStore()

  if (!signal) {
    return (
      <div className="card flex flex-col items-center justify-center gap-2 py-8 text-center">
        <div className="w-3 h-3 rounded-full bg-[#3a3a3a]" />
        <p className="label-mono">NO SIGNAL</p>
        <p className="text-[#3a3a3a] text-xs font-mono">Waiting for 08:00 candle…</p>
      </div>
    )
  }

  const isBuy = signal.direction === 'BUY'

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="label-mono">SIGNAL</span>
        <SignalBadge />
      </div>

      {signal.time && (
        <p className="text-[#3a3a3a] font-mono text-xs">{formatDateTime(signal.time)}</p>
      )}

      <div className="flex flex-col">
        <Row label="ENTRY" value={formatPrice(signal.entry)} colorClass="text-[#facc15]" />
        <Row
          label="SL"
          value={formatPrice(signal.sl)}
          colorClass="text-red-400"
        />
        <Row
          label="TP1 (1:1.5)"
          value={formatPrice(signal.tp1)}
          colorClass="text-green-400"
        />
        <Row
          label="TP2 (1:2.5)"
          value={formatPrice(signal.tp2)}
          colorClass="text-green-600"
        />
      </div>

      <div className="mt-1">
        <div className={`h-1 rounded-full ${isBuy ? 'bg-green-500' : 'bg-red-500'}`} />
      </div>
    </div>
  )
}
