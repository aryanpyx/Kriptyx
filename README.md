# Kriptyx

## Module 1 — XAUUSD Live Signal Dashboard

A real-time web dashboard that connects to your MT4/MT5 broker feed, monitors XAUUSD for the 07:30 signal candle, and automatically calculates Entry, SL, TP1 (1:1.5), and TP2 (1:2.5) levels.

### Tech Stack

| Layer | Choice |
|---|---|
| UI framework | React 18 + Vite |
| Chart library | TradingView Lightweight Charts v4 |
| Styling | Tailwind CSS |
| State | Zustand |
| Data bridge | Python (MetaTrader5) → WebSocket |

### Setup

#### Prerequisites
- Node.js 18+
- Python 3.10+ with MetaTrader5 installed (`pip install MetaTrader5 websockets`)
- MT4 or MT5 terminal running on the same machine

#### Start the dashboard

```bash
cd xauusd-dashboard
npm install
npm run dev
```

#### Start the MT5 bridge (Windows only — same machine as MT5)

```bash
python xauusd-dashboard/src/bridge/mt4_bridge.py
```

Open `http://localhost:5173` in your browser.

### How It Works

1. The Python bridge connects to your MT5 terminal and streams XAUUSD tick data and 4H candle data over WebSocket (`ws://localhost:8765`)
2. The dashboard detects the first 4H candle to close after 07:30 broker time (the 08:00 candle)
3. If the candle is **bullish** → **SELL** signal; if **bearish** → **BUY** signal (counter-trend)
4. Entry, SL, TP1 (1.5R), and TP2 (2.5R) are calculated and drawn as persistent horizontal lines on the chart
5. Lines remain visible when switching timeframes (1m / 5m / 15m / 1H / 4H)

> **Broker timezone:** Most brokers run UTC+2 or UTC+3. The default offset is UTC+2. Edit `brokerOffsetHours` in the Zustand store or add a settings UI to change it.