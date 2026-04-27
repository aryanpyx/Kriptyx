import { useEffect, useRef, useCallback } from 'react'
import useSignalStore from '../store/signalStore'

const WS_URL = 'ws://localhost:8765'
const RECONNECT_DELAY = 3000

export default function useWebSocket() {
  const ws = useRef(null)
  const reconnectTimer = useRef(null)
  const { setConnected, setTick, setLatestCandle, addCandles } = useSignalStore()

  const connect = useCallback(() => {
    ws.current = new WebSocket(WS_URL)

    ws.current.onopen = () => {
      setConnected(true)
      clearTimeout(reconnectTimer.current)
    }

    ws.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data.type === 'tick') {
          setTick(data.bid, data.ask)
        } else if (data.type === 'candle') {
          setLatestCandle(data.candle)
        } else if (data.type === 'candles') {
          addCandles(data.timeframe, data.candles)
        }
      } catch (e) {
        console.error('WS parse error', e)
      }
    }

    ws.current.onclose = () => {
      setConnected(false)
      reconnectTimer.current = setTimeout(connect, RECONNECT_DELAY)
    }

    ws.current.onerror = () => {
      ws.current.close()
    }
  }, [setConnected, setTick, setLatestCandle, addCandles])

  useEffect(() => {
    connect()
    return () => {
      clearTimeout(reconnectTimer.current)
      ws.current?.close()
    }
  }, [connect])

  return ws
}
