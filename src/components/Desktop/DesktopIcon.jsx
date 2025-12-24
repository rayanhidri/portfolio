import { useState } from 'react'

export default function DesktopIcon({ icon, onDoubleClick, position, onDragEnd }) {
  const [selected, setSelected] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  const handleMouseDown = (e) => {
    if (e.button !== 0) return // Only left click
    setSelected(true)
    setDragging(true)
    setDragStart({
      x: e.clientX - (position?.x || 0),
      y: e.clientY - (position?.y || 0)
    })
  }

  const handleMouseMove = (e) => {
    if (!dragging) return
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    onDragEnd?.(icon.id, { x: newX, y: newY })
  }

  const handleMouseUp = () => {
    setDragging(false)
  }

  return (
    <div
      className={`absolute w-[75px] flex flex-col items-center justify-start pt-1 cursor-pointer ${
        selected ? 'bg-blue-600/40' : ''
      } ${dragging ? 'opacity-70 cursor-grabbing' : ''}`}
      style={{
        left: position?.x || 0,
        top: position?.y || 0,
      }}
      onClick={() => setSelected(true)}
      onDoubleClick={onDoubleClick}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onBlur={() => setSelected(false)}
      tabIndex={0}
    >
      <img 
        src={icon.icon} 
        alt={icon.title}
        className="w-[48px] h-[48px] mb-1"
        draggable={false}
      />
      <span 
        className={`text-[11px] text-white text-center px-[2px] leading-tight max-w-full ${
          selected ? 'bg-[#0a246a]' : ''
        }`} 
        style={{ 
          textShadow: selected ? 'none' : '1px 1px 1px black',
        }}
      >
        {icon.title}
      </span>
    </div>
  )
}