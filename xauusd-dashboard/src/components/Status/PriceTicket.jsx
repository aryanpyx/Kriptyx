import useSignalStore from '../../store/signalStore'
import { formatPrice } from '../../utils/timeUtils'

export default function PriceTicket() {
  const { bid, ask } = useSignalStore()

  const spread = bid != null && ask != null ? (ask - bid).toFixed(2) : null

  return (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-end">
        <span className="label-mono text-[10px]">BID</span>
        <span className="font-mono text-sm font-semibold text-[#e5e5e5]">
          {bid != null ? formatPrice(bid) : '—'}
        </span>
      </div>

      <div className="w-px h-6 bg-[#2a2a2a]" />

      <div className="flex flex-col items-end">
        <span className="label-mono text-[10px]">ASK</span>
        <span className="font-mono text-sm font-semibold text-[#facc15]">
          {ask != null ? formatPrice(ask) : '—'}
        </span>
      </div>

      {spread != null && (
        <>
          <div className="w-px h-6 bg-[#2a2a2a]" />
          <div className="flex flex-col items-end">
            <span className="label-mono text-[10px]">SPD</span>
            <span className="font-mono text-xs text-[#737373]">{spread}</span>
          </div>
        </>
      )}
    </div>
  )
}
