import { useState, useEffect } from 'react'
import StartMenu from './StartMenu'

export default function Taskbar({ windows, activeWindow, setActiveWindow, restoreWindow, openWindow, shutdown }) {
  const [startOpen, setStartOpen] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {startOpen && (
        <StartMenu 
          onClose={() => setStartOpen(false)} 
          openWindow={openWindow}
          shutdown={shutdown}
        />
      )}
      
      {/* Main taskbar container */}
      <div className="fixed bottom-0 left-0 right-0 h-[40px] flex flex-col">
        {/* Top green/teal line */}
        <div 
          className="h-[3px] w-full"
          style={{
            background: 'linear-gradient(180deg, #3ee03e 0%, #1eb31e 50%, #1a9f1a 100%)'
          }}
        />
        
        {/* Main blue bar */}
        <div 
          className="flex-1 flex items-center px-1"
          style={{ 
            background: 'linear-gradient(180deg, #245edb 0%, #3c8cf8 3%, #1c5bc7 6%, #1f62d0 50%, #1554c4 95%, #0f3a9c 100%)'
          }}
        >
          {/* Start Button */}
          <button
            onClick={() => setStartOpen(!startOpen)}
            className="h-[32px] pl-1 pr-3 flex items-center gap-1 rounded-r-[8px] font-bold text-white text-[13px] italic tracking-wide"
            style={{ 
              background: startOpen 
                ? 'linear-gradient(180deg, #2a8f2a 0%, #1e7d1e 50%, #166916 100%)' 
                : 'linear-gradient(180deg, #5db25d 0%, #3da03d 15%, #2e8f2e 50%, #237d23 85%, #1a661a 100%)',
              boxShadow: startOpen 
                ? 'inset 1px 1px 2px rgba(0,0,0,0.3)' 
                : '1px 0 1px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
              textShadow: '1px 1px 1px rgba(0,0,0,0.5)'
            }}
          >
            <img src="/icons/windows-start.png" alt="Start" className="w-[22px] h-[22px]" />
            start
          </button>

          {/* Window Buttons */}
          <div className="flex-1 flex items-center gap-[3px] ml-2 h-full py-[4px]">
            {windows.map(window => (
              <button
                key={window.id}
                onClick={() => window.minimized ? restoreWindow(window.id) : setActiveWindow(window.id)}
                className={`h-full px-2 flex items-center gap-2 text-[11px] text-white min-w-[160px] max-w-[180px] truncate rounded-[3px] ${
                  activeWindow === window.id && !window.minimized
                    ? 'bg-[#1c5bc7]' 
                    : 'bg-[#3c8cf8]/60 hover:bg-[#3c8cf8]/80'
                }`}
                style={{ 
                  boxShadow: activeWindow === window.id && !window.minimized
                    ? 'inset 0 0 0 1px rgba(0,0,0,0.2)'
                    : '0 0 0 1px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                <img src={window.icon} alt="" className="w-[16px] h-[16px]" />
                <span className="truncate">{window.title}</span>
              </button>
            ))}
          </div>

          {/* System Tray */}
          <div 
            className="h-[32px] px-2 flex items-center gap-2 text-white text-[11px] rounded-l-[3px]"
            style={{ 
              background: 'linear-gradient(180deg, #1a8ae5 0%, #1675d1 50%, #1260b0 100%)',
              boxShadow: 'inset 1px 0 1px rgba(0,0,0,0.2)'
            }}
          >
            {/* System icons */}
            <span className="text-[14px]">🔊</span>
            <span className="text-[14px]">🛡️</span>
            
            {/* Divider */}
            <div className="w-[1px] h-[20px] bg-[#0e4a99] mx-1" />
            
            {/* Time */}
            <span className="font-medium">
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}