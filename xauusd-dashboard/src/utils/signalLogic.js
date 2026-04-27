import { getHourInBrokerTZ, getMinuteInBrokerTZ } from './timeUtils'
import { calculateLevels } from './levelCalculator'

export function getDirection(candle) {
  if (candle.close > candle.open) return 'SELL'
  if (candle.close < candle.open) return 'BUY'
  return 'SKIP'
}

export function isSignalCandle(candle, brokerOffsetHours = 2) {
  const h = getHourInBrokerTZ(candle.time, brokerOffsetHours)
  const m = getMinuteInBrokerTZ(candle.time, brokerOffsetHours)
  // The 4H candle that closes at 08:00 broker time is the 07:30 signal candle
  return h === 8 && m === 0
}

export function processCandle(candle, brokerOffsetHours = 2) {
  if (!isSignalCandle(candle, brokerOffsetHours)) return null
  const direction = getDirection(candle)
  if (direction === 'SKIP') return null
  return calculateLevels(candle, direction)
}
