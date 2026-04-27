import useSignalStore from '../../store/signalStore'
import { formatPrice, formatDateTime } from '../../utils/timeUtils'

export default function SignalHistory() {
  const { signalHistory } = useSignalStore()

  return (
    <div className="card flex flex-col gap-2">
      <span className="label-mono mb-1">HISTORY</span>

      {signalHistory.length === 0 ? (
        <p className="text-[#3a3a3a] font-mono text-xs text-center py-4">No history yet</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {signalHistory.map((sig, idx) => {
            const isBuy = sig.direction === 'BUY'
            return (
              <li
                key={idx}
                className="flex items-start justify-between gap-2 py-2 border-b border-[#2a2a2a] last:border-0"
              >
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isBuy ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {sig.direction}
                  </span>
                  {sig.time && (
                    <span className="font-mono text-[10px] text-[#3a3a3a] truncate">
                      {formatDateTime(sig.time)}
                    </span>
                  )}
                </div>
                <div className="flex flex-col items-end gap-0.5 shrink-0">
                  <span className="font-mono text-xs text-[#facc15]">
                    {formatPrice(sig.entry)}
                  </span>
                  <span className="font-mono text-[10px] text-red-400">
                    SL {formatPrice(sig.sl)}
                  </span>
                  <span className="font-mono text-[10px] text-green-400">
                    TP2 {formatPrice(sig.tp2)}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
