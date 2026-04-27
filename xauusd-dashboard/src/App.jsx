import './App.css'
import useWebSocket from './hooks/useWebSocket'
import useSignalDetector from './hooks/useSignalDetector'
import Dashboard from './components/Layout/Dashboard'

export default function App() {
  useWebSocket()
  useSignalDetector()

  return (
    <div className="app">
      <Dashboard />
    </div>
  )
}
