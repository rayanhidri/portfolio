import { useState, useEffect } from 'react'

export default function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('bios')

  useEffect(() => {
    const biosTimer = setTimeout(() => {
      setPhase('loading')
      const audio = new Audio('/sounds/startup.mp3')
      audio.volume = 0.5
      audio.play().catch(() => {})
    }, 1500)

    return () => clearTimeout(biosTimer)
  }, [])

  useEffect(() => {
    if (phase !== 'loading') return

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setPhase('login')
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 200)

    return () => clearInterval(interval)
  }, [phase])

  if (phase === 'done') return null

  // BIOS Screen
  if (phase === 'bios') {
    return (
      <div className="fixed inset-0 bg-black z-[9999] flex flex-col p-8 font-mono text-sm">
        <div className="text-gray-400">
          <p className="text-white mb-4">Phoenix BIOS 4.0 Release 6.0</p>
          <p>Copyright 1985-2001 Phoenix Technologies Ltd.</p>
          <p>All Rights Reserved</p>
          <p className="mt-4">Rayan's Portfolio PC v1.0</p>
          <p className="mt-4 text-white">CPU: Brain @ 3.2GHz</p>
          <p>Memory Test: 8192MB OK</p>
          <p className="mt-4">Detecting IDE drives...</p>
          <p className="text-yellow-400 mt-2">Primary Master: Creativity - 500GB</p>
          <p className="text-yellow-400">Primary Slave: Patience - Unlimited</p>
          <p className="mt-4 animate-pulse">Press DEL to enter SETUP, F12 for Boot Menu</p>
        </div>
      </div>
    )
  }

  // Loading Screen
  if (phase === 'loading') {
    return (
      <div className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center">
        <div className="mb-8">
          <div className="text-white text-4xl font-bold tracking-wider">
            <span className="text-red-500">M</span>
            <span className="text-green-500">i</span>
            <span className="text-blue-500">c</span>
            <span className="text-yellow-500">r</span>
            <span className="text-red-500">o</span>
            <span className="text-green-500">s</span>
            <span className="text-blue-500">o</span>
            <span className="text-yellow-500">f</span>
            <span className="text-red-500">t</span>
            <span className="text-white ml-2">Windows</span>
            <span className="text-yellow-400 text-2xl align-top ml-1">XP</span>
          </div>
        </div>

        <div className="w-[200px] h-[20px] border-2 border-gray-600 rounded-sm overflow-hidden bg-black">
          <div className="h-full flex gap-[2px] px-[2px] py-[2px]">
            {[...Array(Math.floor(progress / 5))].map((_, i) => (
              <div
                key={i}
                className="w-[8px] h-full rounded-sm animate-pulse"
                style={{
                  background: 'linear-gradient(180deg, #0f5bd1 0%, #0a3a8a 50%, #0f5bd1 100%)',
                  animationDelay: `${i * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>

        <p className="text-white text-xs mt-4 opacity-50">
          Loading personal files...
        </p>
      </div>
    )
  }

  // Login Screen - Pixel Perfect XP Style
  if (phase === 'login') {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col select-none">
        {/* Top gradient bar */}
        <div 
          className="h-[70px]"
          style={{
            background: 'linear-gradient(180deg, #0a246a 0%, #0a246a 60%, #0f3282 100%)'
          }}
        />

        {/* Main area */}
        <div 
          className="flex-1 flex relative"
          style={{
            background: 'linear-gradient(180deg, #5287ce 0%, #3b6eb5 40%, #2f61a8 100%)'
          }}
        >
          {/* Vertical divider line */}
          <div 
            className="absolute top-0 bottom-0 left-1/2 w-[1px] -ml-[0.5px]"
            style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.1) 100%)'
            }}
          />

          {/* Left side - Windows logo and text */}
          <div className="w-1/2 flex flex-col items-center justify-center pr-12">
            {/* Windows XP Logo - using SVG for accuracy */}
            <div className="mb-4">
            <img 
  src="/icons/windows_xp_logo.png" 
  alt="Windows XP"
  className="w-[180px] mb-4"
/>
            </div>

            <div className="text-center">
  <div className="text-white">
    <span className="text-2xl font-light">Microsoft</span>
    <span className="text-sm align-top">®</span>
  </div>
  <div className="text-white flex items-baseline justify-center">
    <span className="text-5xl font-bold tracking-tight">Windows</span>
    <span className="text-2xl font-bold italic text-[#f4ba06] ml-1">xp</span>
  </div>
</div>

            <p 
              className="text-white text-[15px] mt-8"
              style={{ fontFamily: 'Tahoma, sans-serif' }}
            >
              To begin, click your user name
            </p>
          </div>

          {/* Right side - User accounts */}
          <div className="w-1/2 flex items-center pl-12">
            <button
              onClick={() => {
                setPhase('done')
                onComplete()
              }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              {/* User picture with XP-style frame */}
              <div 
                className="relative w-[72px] h-[72px] rounded-[4px] overflow-hidden"
                style={{
                  boxShadow: '0 0 0 2px #4a89c9, 0 0 0 3px #8cb5e2, inset 0 0 20px rgba(0,0,0,0.3)',
                  background: 'linear-gradient(135deg, #c97132 0%, #8b4513 100%)'
                }}
              >
                {/* Chess/game style avatar like in the reference */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-600 to-amber-800">
                  <span className="text-4xl">👨‍💻</span>
                </div>
                {/* Shine effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)'
                  }}
                />
              </div>
              
              {/* Username */}
              <span 
                className="text-white text-[18px] group-hover:underline"
                style={{ 
                  fontFamily: 'Tahoma, sans-serif',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                }}
              >
                Rayan
              </span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div 
          className="h-[52px] flex items-center justify-between px-4"
          style={{
            background: 'linear-gradient(180deg, #0f3282 0%, #0a246a 40%, #0a246a 100%)'
          }}
        >
          {/* Turn off button */}
          <button 
            onClick={() => {
              setPhase('done')
              onComplete()
            }}
            className="flex items-center gap-2 text-white hover:bg-white/10 px-2 py-1 rounded transition-colors"
          >
            <div 
              className="w-[22px] h-[22px] rounded-full flex items-center justify-center text-[10px] font-bold"
              style={{
                background: 'linear-gradient(180deg, #f55 0%, #c00 100%)',
                border: '1px solid #ff8888',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)'
              }}
            >
              <span style={{ marginTop: '-1px' }}>⏻</span>
            </div>
            <span 
              className="text-[13px]"
              style={{ fontFamily: 'Tahoma, sans-serif' }}
            >
              Turn off computer
            </span>
          </button>

          {/* Help text */}
          <p 
            className="text-white/70 text-[11px] text-right leading-tight"
            style={{ fontFamily: 'Tahoma, sans-serif' }}
          >
            After you log on, you can add or change accounts.<br />
            Just go to Control Panel and click User Accounts.
          </p>
        </div>
      </div>
    )
  }

  return null
}