import { useState, useEffect } from 'react'

export default function ShutdownScreen({ onComplete }) {
  const [phase, setPhase] = useState('saving') // saving -> shutdown -> black

  useEffect(() => {
    // Play shutdown sound
    const audio = new Audio('/sounds/shutdown.mp3')
    audio.volume = 0.5
    audio.play().catch(() => {})

    const timer1 = setTimeout(() => setPhase('shutdown'), 2000)
    const timer2 = setTimeout(() => setPhase('black'), 4000)
    const timer3 = setTimeout(() => onComplete(), 6000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [onComplete])

  if (phase === 'black') {
    return (
      <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center">
        <p className="text-gray-600 text-sm animate-pulse">
          Click anywhere to restart...
        </p>
      </div>
    )
  }

  return (
    <div 
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #0058e6 0%, #007bff 50%, #0058e6 100%)'
      }}
    >
      {phase === 'saving' && (
        <div className="text-center">
          <h1 className="text-white text-xl mb-4">Saving your settings...</h1>
          <div className="flex gap-2 justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      )}

      {phase === 'shutdown' && (
        <div className="text-center">
          <h1 className="text-white text-2xl font-bold mb-2">Windows is shutting down...</h1>
          <p className="text-white/70 text-sm mt-4">
            Thanks for visiting Rayan's portfolio!
          </p>
        </div>
      )}
    </div>
  )
}