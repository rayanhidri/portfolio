import { useState, useRef } from 'react'
import AboutMe from '../Apps/AboutMe'
import Projects from '../Apps/Projects'
import Skills from '../Apps/Skills'
import Experience from '../Apps/Experience'
import Contact from '../Apps/Contact'
import Resume from '../Apps/Resume'
import Paint from '../Apps/Paint'
import Minesweeper from '../Apps/Minesweeper'
import Calculator from '../Apps/Calculator.jsx'
import InternetExplorer from '../Apps/InternetExplorer'
import WindowsMediaPlayer from '../Apps/WindowsMediaPlayer'

const appComponents = {
  about: AboutMe,
  projects: Projects,
  skills: Skills,
  experience: Experience,
  contact: Contact,
  resume: Resume,
  paint: Paint,
  minesweeper: Minesweeper,
  calculator: Calculator,
  ie: InternetExplorer,
  wmp: WindowsMediaPlayer,
}

export default function Window({ window, isActive, onFocus, onClose, onMinimize }) {
  const [position, setPosition] = useState({ x: 100 + Math.random() * 100, y: 50 + Math.random() * 50 })
  const [size, setSize] = useState(() => {
    if (window.id === 'ie') return { width: 800, height: 600 }
    return { width: 500, height: 400 }
  })
  const [maximized, setMaximized] = useState(false)
  const dragRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })

  const handleMouseDown = (e) => {
    if (maximized) return
    setDragging(true)
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    }
    onFocus()
  }

  const handleMouseMove = (e) => {
    if (!dragging) return
    setPosition({
      x: e.clientX - dragOffset.current.x,
      y: Math.max(0, e.clientY - dragOffset.current.y)
    })
  }

  const handleMouseUp = () => {
    setDragging(false)
  }

  const toggleMaximize = () => {
    setMaximized(!maximized)
  }

  const AppComponent = appComponents[window.id]

  return (
    <div
      className="absolute flex flex-col rounded-t-lg overflow-hidden shadow-xl"
      style={{
        left: maximized ? 0 : position.x,
        top: maximized ? 0 : position.y,
        width: maximized ? '100%' : size.width,
        height: maximized ? 'calc(100vh - 40px)' : size.height,
        zIndex: isActive ? 50 : 10,
        border: '2px solid #0055ea',
      }}
      onClick={onFocus}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Title Bar */}
      <div
        ref={dragRef}
        onMouseDown={handleMouseDown}
        className="h-8 flex items-center justify-between px-2 cursor-move select-none"
        style={{
          background: isActive
            ? 'linear-gradient(180deg, #0058e6 0%, #3c8cf8 8%, #0055ea 40%, #0055ea 88%, #005bf7 93%, #0058e6 95%, #003dd4 100%)'
            : 'linear-gradient(180deg, #7a96df 0%, #a8c0ef 8%, #7b98e0 40%, #7b98e0 88%, #8aa4e7 93%, #7a96df 95%, #6a7fc9 100%)'
        }}
      >
        <div className="flex items-center gap-2">
          <span className="text-sm">{window.icon}</span>
          <span className="text-white text-sm font-normal">{window.title}</span>
        </div>
        
        {/* Window Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); onMinimize() }}
            className="w-5 h-5 flex items-center justify-center rounded-sm text-xs bg-[#ece9d8] hover:bg-[#ddd8c8] border border-white border-r-gray-400 border-b-gray-400"
          >
            _
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); toggleMaximize() }}
            className="w-5 h-5 flex items-center justify-center rounded-sm text-xs bg-[#ece9d8] hover:bg-[#ddd8c8] border border-white border-r-gray-400 border-b-gray-400"
          >
            □
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onClose() }}
            className="w-5 h-5 flex items-center justify-center rounded-sm text-xs bg-[#e47764] hover:bg-[#c75543] text-white border border-white border-r-[#993322] border-b-[#993322]"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 bg-[#ece9d8] overflow-auto">
        {AppComponent ? <AppComponent /> : <div className="p-4">Content for {window.title}</div>}
      </div>
    </div>
  )
}