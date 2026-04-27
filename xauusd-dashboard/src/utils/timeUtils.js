export function getHourInBrokerTZ(unixTimestamp, brokerOffsetHours = 2) {
  const d = new Date((unixTimestamp + brokerOffsetHours * 3600) * 1000)
  return d.getUTCHours()
}

export function getMinuteInBrokerTZ(unixTimestamp, brokerOffsetHours = 2) {
  const d = new Date((unixTimestamp + brokerOffsetHours * 3600) * 1000)
  return d.getUTCMinutes()
}

export function formatPrice(price) {
  return price.toFixed(2)
}

export function formatTime(unixTimestamp) {
  return new Date(unixTimestamp * 1000).toLocaleTimeString()
}

export function formatDateTime(unixTimestamp) {
  return new Date(unixTimestamp * 1000).toLocaleString(undefined, {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}
