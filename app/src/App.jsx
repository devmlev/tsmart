import { useState } from 'react'
import { listDevices } from './services/shellyApi'
import DeviceCard from './components/DeviceCard'
import './App.css'

function App() {
  const [serverUri, setServerUri] = useState('')
  const [authKey, setAuthKey] = useState('')
  const [devices, setDevices] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleLoad(e) {
    e.preventDefault()
    if (!serverUri.trim() || !authKey.trim()) return
    setLoading(true)
    setError(null)
    setDevices(null)
    try {
      const data = await listDevices(serverUri.trim(), authKey.trim())
      setDevices(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Shelly Cloud Control</h1>
        <p className="subtitle">Toggle your Shelly devices on or off</p>
      </header>

      <form className="config-form" onSubmit={handleLoad}>
        <div className="field">
          <label htmlFor="server">Server URI</label>
          <input
            id="server"
            type="text"
            placeholder="shelly-12-eu.shelly.cloud"
            value={serverUri}
            onChange={(e) => setServerUri(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="auth">Auth Key</label>
          <input
            id="auth"
            type="password"
            placeholder="Your Shelly Cloud auth key"
            value={authKey}
            onChange={(e) => setAuthKey(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="load-btn" disabled={loading}>
          {loading ? <span className="btn-spinner" /> : 'Load Devices'}
        </button>
      </form>

      {error && (
        <div className="global-error" role="alert">
          {error}
        </div>
      )}

      {devices && (
        <section className="devices-grid">
          {Object.keys(devices).length === 0 ? (
            <p className="no-devices">No devices found in this account.</p>
          ) : (
            
            Object.entries(devices).map(([id, device]) => (
              console.log(`ID: ${Object.keys(device)[0]}`),
              console.log("Dados do Dispositivo:", device[Object.keys(device)[0]].type),
              <DeviceCard
                key={Object.keys(device)[0].toString()}
                deviceId={Object.keys(device)[0].toString()}
                device={device[Object.keys(device)[0]].type}
                serverUri={serverUri.trim()}
                authKey={authKey.trim()}
              />              
            ))
          )}
        </section>
      )}
    </div>
  )
}

export default App
