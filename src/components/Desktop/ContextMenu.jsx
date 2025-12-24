import { useEffect } from 'react'

export default function ContextMenu({ x, y, onClose, options }) {
  useEffect(() => {
    const handleClick = () => onClose()
    const handleScroll = () => onClose()
    
    document.addEventListener('click', handleClick)
    document.addEventListener('scroll', handleScroll)
    
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('scroll', handleScroll)
    }
  }, [onClose])

  return (
    <div
      className="fixed z-[200] bg-white border border-[#808080] shadow-md py-1 min-w-[180px]"
      style={{ 
        left: x, 
        top: y,
        boxShadow: '2px 2px 5px rgba(0,0,0,0.3)'
      }}
    >
      {options.map((option, i) => (
        option.divider ? (
          <div key={i} className="h-[1px] bg-[#ccc] my-1 mx-2" />
        ) : (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation()
              option.action?.()
              onClose()
            }}
            disabled={option.disabled}
            className={`w-full px-4 py-1 text-left text-[11px] flex items-center gap-3 ${
              option.disabled 
                ? 'text-gray-400 cursor-default' 
                : 'hover:bg-[#0055ea] hover:text-white'
            }`}
          >
            <span className="w-4 text-center">{option.icon || ''}</span>
            <span>{option.label}</span>
            {option.shortcut && (
              <span className="ml-auto text-[10px] opacity-70">{option.shortcut}</span>
            )}
          </button>
        )
      ))}
    </div>
  )
}