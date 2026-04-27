#!/usr/bin/env python3
"""
mt4_bridge.py — MetaTrader 5 → WebSocket Bridge
Streams XAUUSD tick data and OHLCV candles to connected browser clients.

Requirements:
    pip install MetaTrader5 websockets

Usage:
    python mt4_bridge.py

The bridge listens on ws://localhost:8765 and:
  1. Sends an initial batch of historical candles for the default timeframe (4H).
  2. Streams live tick data every 250 ms.
  3. Streams each new closed candle as it forms.
  4. Handles "subscribe" messages from the browser to switch timeframes.
"""

import asyncio
import json
import logging
import time
from datetime import datetime

import MetaTrader5 as mt5
import websockets

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
SYMBOL = "XAUUSD"
DEFAULT_TIMEFRAME = "4H"
HOST = "localhost"
PORT = 8765
TICK_INTERVAL = 0.25   # seconds between tick broadcasts
CANDLE_INTERVAL = 5.0  # seconds between candle-close checks
HISTORY_BARS = 300     # number of historical bars to send on connect

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%H:%M:%S",
)
log = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Timeframe mapping
# ---------------------------------------------------------------------------
TF_MAP = {
    "1m":  mt5.TIMEFRAME_M1,
    "5m":  mt5.TIMEFRAME_M5,
    "15m": mt5.TIMEFRAME_M15,
    "1H":  mt5.TIMEFRAME_H1,
    "4H":  mt5.TIMEFRAME_H4,
    "1D":  mt5.TIMEFRAME_D1,
}


def get_mt5_timeframe(tf_str: str) -> int:
    return TF_MAP.get(tf_str, mt5.TIMEFRAME_H4)


# ---------------------------------------------------------------------------
# MT5 helpers
# ---------------------------------------------------------------------------

def init_mt5() -> bool:
    if not mt5.initialize():
        log.error("MT5 initialize() failed: %s", mt5.last_error())
        return False
    info = mt5.terminal_info()
    log.info("Connected to MT5 terminal: %s", info.name if info else "unknown")
    return True


def get_candles(tf_str: str, count: int = HISTORY_BARS) -> list[dict]:
    tf = get_mt5_timeframe(tf_str)
    rates = mt5.copy_rates_from_pos(SYMBOL, tf, 0, count)
    if rates is None:
        log.warning("copy_rates_from_pos returned None for %s", tf_str)
        return []
    return [
        {
            "time":  int(r["time"]),
            "open":  float(r["open"]),
            "high":  float(r["high"]),
            "low":   float(r["low"]),
            "close": float(r["close"]),
        }
        for r in rates
    ]


def get_latest_tick() -> dict | None:
    tick = mt5.symbol_info_tick(SYMBOL)
    if tick is None:
        return None
    return {
        "type": "tick",
        "bid": float(tick.bid),
        "ask": float(tick.ask),
        "time": int(tick.time),
    }


def get_latest_candle(tf_str: str) -> dict | None:
    rates = get_candles(tf_str, count=1)
    if not rates:
        return None
    candle = rates[0]
    candle["type"] = "candle"
    return candle


# ---------------------------------------------------------------------------
# Per-client state
# ---------------------------------------------------------------------------

class ClientSession:
    def __init__(self, websocket):
        self.ws = websocket
        self.timeframe = DEFAULT_TIMEFRAME
        self.last_candle_time: int = 0


# ---------------------------------------------------------------------------
# Message handlers
# ---------------------------------------------------------------------------

async def send_json(ws, payload: dict):
    try:
        await ws.send(json.dumps(payload))
    except websockets.ConnectionClosed:
        pass


async def handle_incoming(session: ClientSession):
    """Read messages from the browser (e.g. timeframe switch requests)."""
    try:
        async for raw in session.ws:
            try:
                msg = json.loads(raw)
            except json.JSONDecodeError:
                continue

            if msg.get("type") == "subscribe":
                tf = msg.get("timeframe", DEFAULT_TIMEFRAME)
                if tf in TF_MAP:
                    session.timeframe = tf
                    log.info("Client switched to timeframe: %s", tf)
                    candles = get_candles(tf)
                    await send_json(
                        session.ws,
                        {"type": "candles", "timeframe": tf, "candles": candles},
                    )
    except websockets.ConnectionClosed:
        pass


async def stream_ticks(session: ClientSession):
    """Broadcast live tick data at TICK_INTERVAL."""
    while True:
        try:
            tick = get_latest_tick()
            if tick:
                await send_json(session.ws, tick)
        except websockets.ConnectionClosed:
            break
        await asyncio.sleep(TICK_INTERVAL)


async def stream_candles(session: ClientSession):
    """Broadcast each newly closed candle."""
    while True:
        try:
            candle = get_latest_candle(session.timeframe)
            if candle and candle["time"] != session.last_candle_time:
                session.last_candle_time = candle["time"]
                await send_json(session.ws, {"type": "candle", "candle": candle})
        except websockets.ConnectionClosed:
            break
        await asyncio.sleep(CANDLE_INTERVAL)


# ---------------------------------------------------------------------------
# Connection handler
# ---------------------------------------------------------------------------

async def handle_connection(websocket):
    session = ClientSession(websocket)
    remote = websocket.remote_address
    log.info("Client connected: %s", remote)

    # Send historical candles immediately
    candles = get_candles(session.timeframe)
    await send_json(
        websocket,
        {"type": "candles", "timeframe": session.timeframe, "candles": candles},
    )

    # Run all coroutines concurrently; stop when connection drops
    done, pending = await asyncio.wait(
        [
            asyncio.create_task(handle_incoming(session)),
            asyncio.create_task(stream_ticks(session)),
            asyncio.create_task(stream_candles(session)),
        ],
        return_when=asyncio.FIRST_COMPLETED,
    )
    for task in pending:
        task.cancel()

    log.info("Client disconnected: %s", remote)


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

async def main():
    if not init_mt5():
        log.critical("Could not initialise MT5. Exiting.")
        return

    log.info("Starting WebSocket server on ws://%s:%d", HOST, PORT)
    async with websockets.serve(handle_connection, HOST, PORT):
        await asyncio.Future()  # run forever


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        log.info("Bridge stopped.")
    finally:
        mt5.shutdown()
