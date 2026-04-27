import { useEffect } from 'react'
import useSignalStore from '../store/signalStore'

export default function useLevelPersistence(chartApi) {
  const { signal } = useSignalStore()

  useEffect(() => {
    if (!chartApi || !signal) return

    const now = Date.now() / 1000
    const past = now - 86400 * 30
    const future = now + 86400 * 30

    const makeData = (value) => [
      { time: Math.floor(past), value },
      { time: Math.floor(future), value },
    ]

    const entrySeries = chartApi.addLineSeries({
      color: '#facc15',
      lineWidth: 1,
      lineStyle: 0,
      title: 'Entry',
      lastValueVisible: true,
      priceLineVisible: false,
      crosshairMarkerVisible: false,
    })
    entrySeries.setData(makeData(signal.entry))

    const slSeries = chartApi.addLineSeries({
      color: '#ef4444',
      lineWidth: 1,
      lineStyle: 2,
      title: 'SL',
      lastValueVisible: true,
      priceLineVisible: false,
      crosshairMarkerVisible: false,
    })
    slSeries.setData(makeData(signal.sl))

    const tp1Series = chartApi.addLineSeries({
      color: '#22c55e',
      lineWidth: 1,
      lineStyle: 1,
      title: 'TP1',
      lastValueVisible: true,
      priceLineVisible: false,
      crosshairMarkerVisible: false,
    })
    tp1Series.setData(makeData(signal.tp1))

    const tp2Series = chartApi.addLineSeries({
      color: '#16a34a',
      lineWidth: 1,
      lineStyle: 1,
      title: 'TP2',
      lastValueVisible: true,
      priceLineVisible: false,
      crosshairMarkerVisible: false,
    })
    tp2Series.setData(makeData(signal.tp2))

    return () => {
      try {
        chartApi.removeSeries(entrySeries)
        chartApi.removeSeries(slSeries)
        chartApi.removeSeries(tp1Series)
        chartApi.removeSeries(tp2Series)
      } catch (_) {
        // chart may have been disposed
      }
    }
  }, [chartApi, signal])
}
