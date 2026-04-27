import { useEffect } from 'react'
import useSignalStore from '../store/signalStore'
import { processCandle } from '../utils/signalLogic'

export default function useSignalDetector() {
  const { latestCandle, brokerOffsetHours, setSignal } = useSignalStore()

  useEffect(() => {
    if (!latestCandle) return
    const result = processCandle(latestCandle, brokerOffsetHours)
    if (result) {
      setSignal(result)
    }
  }, [latestCandle, brokerOffsetHours, setSignal])
}
