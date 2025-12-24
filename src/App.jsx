import { useState } from 'react'
import BootScreen from './components/BootScreen/BootScreen'
import ShutdownScreen from './components/ShutdownScreen/ShutdownScreen'
import Desktop from './components/Desktop/Desktop'
import Taskbar from './components/Taskbar/Taskbar'
import useClickSound from './hooks/useClickSound'
import Clippy from './components/Clippy/Clippy'


function App() {
  useClickSound()
  const [booted, setBooted] = useState(false)
  const [shuttingDown, setShuttingDown] = useState(false)
  const [windows, setWindows] = useState([])
  const [activeWindow, setActiveWindow] = useState(null)

  const openWindow = (app) => {
    const existingWindow = windows.find(w => w.id === app.id)
    if (existingWindow) {
      setActiveWindow(app.id)
      setWindows(windows.map(w => 
        w.id === app.id ? { ...w, minimized: false } : w
      ))
      return
    }
    setWindows([...windows, app])
    setActiveWindow(app.id)
  }

  const closeWindow = (id) => {
    setWindows(windows.filter(w => w.id !== id))
    if (activeWindow === id) {
      setActiveWindow(null)
    }
  }

  const minimizeWindow = (id) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, minimized: true } : w
    ))
  }

  const restoreWindow = (id) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, minimized: false } : w
    ))
    setActiveWindow(id)
  }

  const shutdown = () => {
    setShuttingDown(true)
  }

  const restart = () => {
    setShuttingDown(false)
    setBooted(false)
    setWindows([])
    setActiveWindow(null)
  }

  // Show boot screen first
  if (!booted) {
    return <BootScreen onComplete={() => setBooted(true)} />
  }

  // Show shutdown screen
  if (shuttingDown) {
    return (
      <div onClick={restart}>
        <ShutdownScreen onComplete={() => {}} />
      </div>
    )
  }

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: 'url(/bliss.png)' }}
    >
      <Desktop 
        windows={windows}
        activeWindow={activeWindow}
        setActiveWindow={setActiveWindow}
        openWindow={openWindow}
        closeWindow={closeWindow}
        minimizeWindow={minimizeWindow}
      />
      <Taskbar 
        windows={windows}
        activeWindow={activeWindow}
        setActiveWindow={setActiveWindow}
        restoreWindow={restoreWindow}
        openWindow={openWindow}
        shutdown={shutdown}
      />
      <Clippy />
    </div>
  )
}

export default App