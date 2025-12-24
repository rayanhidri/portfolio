const menuItems = [
    { id: 'about', title: 'About Me', icon: '/icons/my-documents.png' },
    { id: 'projects', title: 'My Projects', icon: '/icons/folder.png' },
    { id: 'skills', title: 'Skills', icon: '/icons/my-computer.png' },
    { id: 'experience', title: 'Experience', icon: '/icons/folder.png' },
    { id: 'contact', title: 'Contact', icon: '/icons/my-documents.png' },
    { divider: true },
    { id: 'paint', title: 'Paint', icon: '/icons/paint-logo.png' },
    { id: 'minesweeper', title: 'Minesweeper', icon: '/icons/my-computer.png' },
    { id: 'calculator', title: 'Calculator', icon: '/icons/calculator.png' },
    { id: 'wmp', title: 'Media Player', icon: '/icons/wmp.png' },
  ]
  
  export default function StartMenu({ onClose, openWindow, shutdown }) {
    return (
      <div 
        className="fixed bottom-[30px] left-0 w-[280px] rounded-tr-lg shadow-2xl overflow-hidden z-50"
        style={{ 
          border: '2px solid #0055ea',
          background: '#d6dfe9'
        }}
      >
        {/* Blue header */}
        <div 
          className="h-[54px] px-2 flex items-center gap-2"
          style={{ background: 'linear-gradient(180deg, #1f5fc9 0%, #2b71e0 15%, #2663d1 85%, #1a4da0 100%)' }}
        >
          <div className="w-[42px] h-[42px] rounded-[3px] bg-gray-300 flex items-center justify-center overflow-hidden border-2 border-[#4a7eda]">
            <img src="/icons/my-documents.png" alt="User" className="w-8 h-8" />
          </div>
          <span className="text-white font-bold text-[13px]">Rayan</span>
        </div>
  
        {/* Two columns */}
        <div className="flex">
          {/* Left - white */}
          <div className="w-1/2 bg-white py-1">
            {menuItems.filter(i => !i.divider).slice(0, 5).map(item => (
              <button
                key={item.id}
                onClick={() => { openWindow(item); onClose() }}
                className="w-full px-2 py-1 flex items-center gap-2 hover:bg-[#2f71cd] hover:text-white text-left text-[11px]"
              >
                <img src={item.icon} alt="" className="w-6 h-6" />
                {item.title}
              </button>
            ))}
          </div>
  
          {/* Right - blue tinted */}
          <div className="w-1/2 bg-[#d3e5fa] py-1">
            {menuItems.filter(i => !i.divider).slice(5).map(item => (
              <button
                key={item.id}
                onClick={() => { openWindow(item); onClose() }}
                className="w-full px-2 py-1 flex items-center gap-2 hover:bg-[#2f71cd] hover:text-white text-left text-[11px]"
              >
                <img src={item.icon} alt="" className="w-6 h-6" />
                {item.title}
              </button>
            ))}
          </div>
        </div>
  
        {/* Footer */}
        <div className="h-[28px] bg-[#2f71cd] flex items-center justify-end px-2 gap-1">
          <button 
            onClick={() => { onClose(); shutdown(); }}
            className="text-[11px] text-white px-2 py-0.5 hover:bg-[#4a8ae6] rounded flex items-center gap-1"
          >
            <span className="text-red-400">⏻</span> Shut Down
          </button>
        </div>
      </div>
    )
  }