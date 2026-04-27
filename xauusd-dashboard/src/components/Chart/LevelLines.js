/**
 * LevelLines.js
 * Imperative helper to draw/update persistent horizontal level lines on a chart instance.
 * Returns a cleanup function that removes the series.
 */

export function drawLevelLines(chartApi, signal) {
  if (!chartApi || !signal) return () => {}

  const now = Date.now() / 1000
  const past = Math.floor(now - 86400 * 30)
  const future = Math.floor(now + 86400 * 30)

  const makeData = (value) => [
    { time: past, value },
    { time: future, value },
  ]

  const configs = [
    { color: '#facc15', lineWidth: 1, lineStyle: 0, title: 'Entry', value: signal.entry },
    { color: '#ef4444', lineWidth: 1, lineStyle: 2, title: 'SL',    value: signal.sl },
    { color: '#22c55e', lineWidth: 1, lineStyle: 1, title: 'TP1',   value: signal.tp1 },
    { color: '#16a34a', lineWidth: 1, lineStyle: 1, title: 'TP2',   value: signal.tp2 },
  ]

  const seriesList = configs.map(({ color, lineWidth, lineStyle, title, value }) => {
    const s = chartApi.addLineSeries({
      color,
      lineWidth,
      lineStyle,
      title,
      lastValueVisible: true,
      priceLineVisible: false,
      crosshairMarkerVisible: false,
    })
    s.setData(makeData(value))
    return s
  })

  return () => {
    seriesList.forEach((s) => {
      try {
        chartApi.removeSeries(s)
      } catch (_) {}
    })
  }
}
