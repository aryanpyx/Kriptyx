import { useEffect, useRef, useState } from 'react'
import { createChart, CandlestickSeries } from 'lightweight-charts'
import useSignalStore from '../../store/signalStore'
import useLevelPersistence from '../../hooks/useLevelPersistence'

const CHART_OPTIONS = {
  layout: {
    background: { color: '#0f0f0f' },
    textColor: '#737373',
    fontFamily: '"IBM Plex Mono", monospace',
    fontSize: 11,
  },
  grid: {
    vertLines: { color: '#1e1e1e' },
    horzLines: { color: '#1e1e1e' },
  },
  crosshair: {
    mode: 1,
    vertLine: { color: '#3a3a3a', width: 1, style: 1, labelBackgroundColor: '#242424' },
    horzLine: { color: '#3a3a3a', width: 1, style: 1, labelBackgroundColor: '#242424' },
  },
  rightPriceScale: {
    borderColor: '#2a2a2a',
    textColor: '#737373',
  },
  timeScale: {
    borderColor: '#2a2a2a',
    timeVisible: true,
    secondsVisible: false,
    fixLeftEdge: false,
    fixRightEdge: false,
  },
  handleScroll: true,
  handleScale: true,
}

const CANDLE_OPTIONS = {
  upColor: '#22c55e',
  downColor: '#ef4444',
  borderUpColor: '#22c55e',
  borderDownColor: '#ef4444',
  wickUpColor: '#22c55e',
  wickDownColor: '#ef4444',
}

export default function CandleChart() {
  const containerRef = useRef(null)
  const chartRef = useRef(null)
  const candleSeriesRef = useRef(null)
  const [chartApi, setChartApi] = useState(null)

  const { candlesByTimeframe, activeTimeframe } = useSignalStore()
  const candles = candlesByTimeframe[activeTimeframe] ?? []

  useLevelPersistence(chartApi)

  // Initialise chart
  useEffect(() => {
    if (!containerRef.current) return

    const chart = createChart(containerRef.current, {
      ...CHART_OPTIONS,
      width: containerRef.current.clientWidth,
      height: containerRef.current.clientHeight,
    })

    const candleSeries = chart.addSeries(CandlestickSeries, CANDLE_OPTIONS)
    chartRef.current = chart
    candleSeriesRef.current = candleSeries
    setChartApi(chart)

    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      chart.applyOptions({ width, height })
    })
    ro.observe(containerRef.current)

    return () => {
      ro.disconnect()
      chart.remove()
      chartRef.current = null
      candleSeriesRef.current = null
      setChartApi(null)
    }
  }, [])

  // Update candle data when timeframe or candles change
  useEffect(() => {
    if (!candleSeriesRef.current || candles.length === 0) return
    const sorted = [...candles].sort((a, b) => a.time - b.time)
    candleSeriesRef.current.setData(sorted)
    chartRef.current?.timeScale().fitContent()
  }, [candles])

  // Show placeholder when no data
  const hasData = candles.length > 0

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
      {!hasData && (
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <div className="text-[#737373] font-mono text-sm mb-2">NO DATA</div>
          <div className="text-[#3a3a3a] font-mono text-xs">
            Waiting for broker connection…
          </div>
        </div>
      )}
    </div>
  )
}
