import useSignalStore from '../../store/signalStore'

export default function ConnectionStatus() {
  const { isConnected } = useSignalStore()

  return (
    <div className="flex items-center gap-2">
      <span
        className={`w-2 h-2 rounded-full ${
          isConnected ? 'bg-green-400 pulse-live' : 'bg-red-500'
        }`}
      />
      <span
        className={`font-mono text-xs font-semibold tracking-widest ${
          isConnected ? 'text-green-400' : 'text-red-400'
        }`}
      >
        {isConnected ? 'LIVE' : 'OFFLINE'}
      </span>
    </div>
  )
}
