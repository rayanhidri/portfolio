import { useState } from 'react'
import DesktopIcon from './DesktopIcon'
import ContextMenu from './ContextMenu'
import Window from '../Window/Window'

const initialIcons = [
  { id: 'about', title: 'About Me', icon: '/icons/my-documents.png' },
  { id: 'projects', title: 'My Projects', icon: '/icons/folder.png' },
  { id: 'skills', title: 'Skills', icon: '/icons/my-computer.png' },
  { id: 'experience', title: 'Experience', icon: '/icons/folder.png' },
  { id: 'contact', title: 'Contact', icon: '/icons/my-documents.png' },
  { id: 'resume', title: 'Resume.txt', icon: '/icons/notepad.png' },
  { id: 'paint', title: 'Paint', icon: '/icons/paint-logo.png' },
  { id: 'minesweeper', title: 'Minesweeper', icon: '/icons/minesweeper.png' },
  { id: 'calculator', title: 'Calculator', icon: '/icons/calculator.png' },
  { id: 'recyclebin', title: 'Recycle Bin', icon: '/icons/recycle-bin.png' },
  { id: 'ie', title: 'Internet Explorer', icon: '/icons/ie.png' },
  { id: 'wmp', title: 'Windows Media Player', icon: '/icons/wmp.png' },
]

// Generate initial positions in a grid
const generateInitialPositions = () => {
  const positions = {}
  initialIcons.forEach((icon, index) => {
    const col = Math.floor(index / 8)
    const row = index % 8
    positions[icon.id] = {
      x: 10 + col * 85,
      y: 10 + row * 80
    }
  })
  return positions
}

export default function Desktop({ windows, activeWindow, setActiveWindow, openWindow, closeWindow, minimizeWindow }) {
  const [iconPositions, setIconPositions] = useState(generateInitialPositions)
  const [contextMenu, setContextMenu] = useState(null)

  const handleIconDragEnd = (iconId, newPosition) => {
    setIconPositions(prev => ({
      ...prev,
      [iconId]: newPosition
    }))
  }

  const handleContextMenu = (e) => {
    e.preventDefault()
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      type: 'desktop'
    })
  }

  const desktopMenuOptions = [
    { label: 'View', icon: '👁️', disabled: true },
    { label: 'Sort By', icon: '📊', disabled: true },
    { label: 'Refresh', icon: '🔄', action: () => window.location.reload() },
    { divider: true },
    { label: 'Paste', icon: '📋', disabled: true, shortcut: 'Ctrl+V' },
    { label: 'Paste Shortcut', disabled: true },
    { divider: true },
    { label: 'New', icon: '📄', disabled: true },
    { divider: true },
    { label: 'Properties', icon: '⚙️', disabled: true },
  ]

  return (
    <div 
      className="h-[calc(100vh-40px)] relative"
      onContextMenu={handleContextMenu}
    >
      {/* Desktop Icons */}
      {initialIcons.map(icon => (
        <DesktopIcon 
          key={icon.id}
          icon={icon}
          position={iconPositions[icon.id]}
          onDoubleClick={() => openWindow(icon)}
          onDragEnd={handleIconDragEnd}
        />
      ))}

      {/* Windows */}
      {windows.map(window => (
        !window.minimized && (
          <Window
            key={window.id}
            window={window}
            isActive={activeWindow === window.id}
            onFocus={() => setActiveWindow(window.id)}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
          />
        )
      ))}

      {/* Context Menu */}
      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu(null)}
          options={desktopMenuOptions}
        />
      )}
    </div>
  )
}