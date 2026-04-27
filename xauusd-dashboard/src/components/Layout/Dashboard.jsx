import { useCallback, useRef } from 'react'
import Sidebar from './Sidebar'
import CandleChart from '../Chart/CandleChart'
import TimeframeSelector from '../Chart/TimeframeSelector'
import SignalCard from '../Signal/SignalCard'
import SignalHistory from '../Signal/SignalHistory'
import ConnectionStatus from '../Status/ConnectionStatus'
import PriceTicket from '../Status/PriceTicket'
import useSignalStore from '../../store/signalStore'

export default function Dashboard() {
  const wsRef = useRef(null)
  const { brokerOffsetHours, setBrokerOffset } = useSignalStore()

  const handleTimeframeChange = useCallback((tf) => {
    // If we have a live WS reference (passed in from App via context or ref), send request
    // Falls back gracefully if WS not available
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'subscribe', timeframe: tf }))
    }
  }, [])

  return (
    <div className="flex w-full h-full overflow-hidden">
      <Sidebar />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 h-12 shrink-0 border-b border-[#2a2a2a] bg-[#0f0f0f]">
          <div className="flex items-center gap-3">
            <span className="font-mono font-semibold text-sm text-[#e5e5e5] tracking-wider">
              XAUUSD
            </span>
            <span className="label-mono text-[10px]">/ USD</span>
          </div>

          <div className="flex items-center gap-6">
            <PriceTicket />
            <ConnectionStatus />

            {/* Broker offset selector */}
            <div className="flex items-center gap-2">
              <span className="label-mono text-[10px]">GMT+</span>
              <select
                value={brokerOffsetHours}
                onChange={(e) => setBrokerOffset(Number(e.target.value))}
                className="bg-[#1a1a1a] border border-[#2a2a2a] text-[#737373] font-mono text-xs rounded px-1 py-0.5 focus:outline-none focus:border-[#facc15]"
              >
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* Content row */}
        <div className="flex flex-1 min-h-0 overflow-hidden">
          {/* Chart area */}
          <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
            <TimeframeSelector onTimeframeChange={handleTimeframeChange} />
            <div className="flex-1 min-h-0">
              <CandleChart />
            </div>
          </div>

          {/* Right panel */}
          <aside className="w-64 shrink-0 flex flex-col gap-3 p-3 border-l border-[#2a2a2a] bg-[#0f0f0f] overflow-y-auto">
            <SignalCard />
            <SignalHistory />
          </aside>
        </div>
      </div>
    </div>
  )
}
