import { create } from 'zustand'

const useSignalStore = create((set) => ({
  signal: null,
  signalHistory: [],
  latestCandle: null,
  brokerOffsetHours: 2,
  isConnected: false,
  bid: null,
  ask: null,
  candlesByTimeframe: {},
  activeTimeframe: '4H',

  setSignal: (signal) =>
    set((state) => ({
      signal,
      signalHistory: signal
        ? [signal, ...state.signalHistory].slice(0, 5)
        : state.signalHistory,
    })),

  setLatestCandle: (candle) => set({ latestCandle: candle }),

  setBrokerOffset: (offset) => set({ brokerOffsetHours: offset }),

  setConnected: (isConnected) => set({ isConnected }),

  setTick: (bid, ask) => set({ bid, ask }),

  addCandles: (timeframe, candles) =>
    set((state) => ({
      candlesByTimeframe: {
        ...state.candlesByTimeframe,
        [timeframe]: candles,
      },
    })),

  setActiveTimeframe: (timeframe) => set({ activeTimeframe: timeframe }),
}))

export default useSignalStore
