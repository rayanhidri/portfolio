import { useState, useEffect } from 'react'

const clippyMessages = [
  "what's good it's clippy! i see you're looking at my portfolio. need help?",
  "u should check out paint or minesweeper!",
  "hire me haha",
  "i see you're still here. u should add me on recs my username rayan",
]

export default function Clippy() {
  const [visible, setVisible] = useState(false)
  const [message, setMessage] = useState('')
  const [minimized, setMinimized] = useState(false)

  useEffect(() => {
    // Show Clippy after 5 seconds
    const showTimer = setTimeout(() => {
      setVisible(true)
      setMessage(clippyMessages[0])
    }, 5000)

    return () => clearTimeout(showTimer)
  }, [])

  useEffect(() => {
    if (!visible || minimized) return

    // Cycle through messages every 15 seconds
    const messageTimer = setInterval(() => {
      const randomMessage = clippyMessages[Math.floor(Math.random() * clippyMessages.length)]
      setMessage(randomMessage)
    }, 15000)

    return () => clearInterval(messageTimer)
  }, [visible, minimized])

  if (!visible) return null

  if (minimized) {
    return (
      <button
        onClick={() => setMinimized(false)}
        className="fixed bottom-[50px] right-4 z-[100] bg-[#ffffe1] border-2 border-[#000] rounded-full w-[50px] h-[50px] flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform"
        title="Open Clippy"
      >
        📎
      </button>
    )
  }

  return (
    <div className="fixed bottom-[50px] right-4 z-[100] flex flex-col items-end">
      {/* Speech bubble */}
      <div className="bg-[#ffffe1] border-2 border-[#000] rounded-lg p-3 mb-2 max-w-[250px] shadow-lg relative">
        {/* Close button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600"
        >
          ✕
        </button>
        
        {/* Minimize button */}
        <button
          onClick={() => setMinimized(true)}
          className="absolute -top-2 right-5 w-5 h-5 bg-yellow-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-yellow-600"
        >
          _
        </button>

        <p className="text-[12px] text-black leading-relaxed">{message}</p>
        
        {/* Speech bubble tail */}
        <div 
          className="absolute -bottom-2 right-8 w-0 h-0"
          style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '8px solid #000',
          }}
        />
        <div 
          className="absolute -bottom-[6px] right-[34px] w-0 h-0"
          style={{
            borderLeft: '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop: '6px solid #ffffe1',
          }}
        />
      </div>

      {/* Clippy character */}
      <div 
        className="text-6xl cursor-pointer hover:scale-110 transition-transform animate-bounce"
        onClick={() => {
          const randomMessage = clippyMessages[Math.floor(Math.random() * clippyMessages.length)]
          setMessage(randomMessage)
        }}
        style={{ animationDuration: '2s' }}
      >
        📎
      </div>
    </div>
  )
}