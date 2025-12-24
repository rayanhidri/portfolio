import { useState } from 'react'

const bookmarks = [
  { name: 'RECS', url: 'https://recs-nine.vercel.app/', description: 'Social Recommendation Platform', embed: true },
  { name: 'Tetris AI', url: 'https://tetris-ai-battle.vercel.app/', description: 'Full-Stack Game with Heuristic AI', embed: true },
  { name: 'GitHub', url: 'https://github.com/rayanhidri', description: 'My GitHub Profile', embed: false },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/rayan-hidri', description: 'My LinkedIn Profile', embed: false },
]

export default function InternetExplorer() {
  const [currentUrl, setCurrentUrl] = useState('about:home')
  const [inputUrl, setInputUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [canEmbed, setCanEmbed] = useState(true)

  const navigate = (url, embed = true) => {
    // Sites that block iframes - open in new tab
    const blockedSites = ['linkedin.com', 'github.com', 'google.com', 'facebook.com', 'twitter.com']
    const isBlocked = blockedSites.some(site => url.includes(site))
    
    if (isBlocked || !embed) {
      window.open(url, '_blank')
      return
    }
    
    setLoading(true)
    setCurrentUrl(url)
    setInputUrl(url)
    setCanEmbed(true)
    setTimeout(() => setLoading(false), 500)
  }

  const handleGo = () => {
    if (inputUrl) {
      let url = inputUrl
      if (!url.startsWith('http')) {
        url = 'https://' + url
      }
      navigate(url)
    }
  }

  return (
    <div className="h-full flex flex-col bg-[#f1efe2]">
      {/* Menu Bar */}
      <div className="flex items-center gap-4 px-2 py-1 text-[11px] bg-[#ece9d8] border-b border-[#aaa]">
        <span className="hover:underline cursor-pointer">File</span>
        <span className="hover:underline cursor-pointer">Edit</span>
        <span className="hover:underline cursor-pointer">View</span>
        <span className="hover:underline cursor-pointer">Favorites</span>
        <span className="hover:underline cursor-pointer">Tools</span>
        <span className="hover:underline cursor-pointer">Help</span>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-1 px-2 py-1 bg-gradient-to-b from-[#f6f8fb] to-[#e8e8e6] border-b border-[#aaa]">
        <button 
          onClick={() => { setCurrentUrl('about:home'); setInputUrl(''); }}
          className="p-1 hover:bg-[#ddd] rounded"
        >
          <span className="text-[16px]">⬅️</span>
        </button>
        <button className="p-1 hover:bg-[#ddd] rounded opacity-50">
          <span className="text-[16px]">➡️</span>
        </button>
        <button 
          onClick={() => { setCurrentUrl('about:home'); setInputUrl(''); }}
          className="p-1 hover:bg-[#ddd] rounded"
        >
          <span className="text-[16px]">🏠</span>
        </button>
        <button 
          onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 500); }}
          className="p-1 hover:bg-[#ddd] rounded"
        >
          <span className="text-[16px]">🔄</span>
        </button>

        <div className="w-[1px] h-[20px] bg-[#aaa] mx-1" />

        <div className="flex-1 flex items-center gap-1">
          <span className="text-[11px] text-gray-600">Address</span>
          <div className="flex-1 flex items-center bg-white border border-[#7f9db9] rounded-sm">
            <span className="px-1 text-[14px]">🌐</span>
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGo()}
              placeholder="Enter a URL..."
              className="flex-1 px-1 py-[2px] text-[12px] outline-none"
            />
          </div>
          <button 
            onClick={handleGo}
            className="px-2 py-[2px] text-[11px] bg-[#ece9d8] border border-[#aaa] rounded-sm hover:bg-[#ddd]"
          >
            Go
          </button>
        </div>
      </div>

      {/* Loading bar */}
      {loading && (
        <div className="h-[3px] bg-[#ece9d8]">
          <div className="h-full bg-[#0066cc] animate-pulse" style={{ width: '60%' }} />
        </div>
      )}

      {/* Content */}
      <div className="flex-1 bg-white overflow-auto">
        {currentUrl === 'about:home' ? (
          <div className="p-6">
            <div className="max-w-[600px] mx-auto">
              <div className="text-center mb-6">
                <div className="text-6xl mb-2">🌐</div>
                <h1 className="text-[24px] text-[#0066cc] font-light">Internet Explorer</h1>
                <p className="text-[12px] text-gray-500">Welcome to Rayan's corner of the internet</p>
              </div>

              <div className="flex items-center justify-center mb-8">
                <div className="flex items-center bg-white border-2 border-[#0066cc] rounded-full px-4 py-2 w-[400px]">
                  <input
                    type="text"
                    placeholder="Search the web..."
                    className="flex-1 outline-none text-[14px]"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value) {
                        window.open(`https://www.google.com/search?q=${encodeURIComponent(e.target.value)}`, '_blank')
                      }
                    }}
                  />
                  <span className="text-[20px] cursor-pointer">🔍</span>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-[14px] font-bold text-[#333] mb-3 border-b border-[#ccc] pb-1">
                  ⭐ Rayan's Projects & Links
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {bookmarks.map((bookmark, i) => (
                    <div
                      key={i}
                      onClick={() => navigate(bookmark.url, bookmark.embed)}
                      className="flex items-center gap-3 p-3 border border-[#ddd] rounded hover:bg-[#f0f7ff] hover:border-[#0066cc] cursor-pointer transition-colors"
                    >
                      <div className="w-[40px] h-[40px] bg-gradient-to-br from-[#0066cc] to-[#004499] rounded flex items-center justify-center text-white text-[18px]">
                        {bookmark.name[0]}
                      </div>
                      <div>
                        <p className="text-[13px] font-medium text-[#0066cc] hover:underline">
                          {bookmark.name} {!bookmark.embed && <span className="text-[10px]">↗</span>}
                        </p>
                        <p className="text-[11px] text-gray-500">{bookmark.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center text-[11px] text-gray-400 mt-8">
                <p>🔗 External links open in a new tab</p>
                <p className="mt-1">🕹️ Tip: Try opening Paint or Minesweeper from the desktop!</p>
              </div>
            </div>
          </div>
        ) : (
          <iframe
            src={currentUrl}
            className="w-full h-full border-none"
            title="Browser"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
            onError={() => setCanEmbed(false)}
          />
        )}
      </div>

      {/* Status bar */}
      <div className="h-[22px] flex items-center px-2 bg-[#ece9d8] border-t border-[#aaa] text-[11px] text-gray-600">
        <div className="flex-1 flex items-center gap-1">
          <span>✅</span>
          <span>Done</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🌐 Internet</span>
          <span>🔒 Protected Mode: Off</span>
        </div>
      </div>
    </div>
  )
}