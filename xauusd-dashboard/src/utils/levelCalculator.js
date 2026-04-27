export function calculateLevels(candle, direction) {
  const entry = candle.close

  if (direction === 'SELL') {
    const sl = candle.high
    const riskDist = sl - entry
    return {
      entry,
      sl,
      tp1: entry - riskDist * 1.5,
      tp2: entry - riskDist * 2.5,
      direction: 'SELL',
      time: candle.time,
    }
  }

  if (direction === 'BUY') {
    const sl = candle.low
    const riskDist = entry - sl
    return {
      entry,
      sl,
      tp1: entry + riskDist * 1.5,
      tp2: entry + riskDist * 2.5,
      direction: 'BUY',
      time: candle.time,
    }
  }

  return null
}
