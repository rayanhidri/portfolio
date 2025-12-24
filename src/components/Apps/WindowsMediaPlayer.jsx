import { useState, useRef, useEffect } from 'react'

const playlist = [
  { title: 'Lofi Chill', artist: 'Chill Beats', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { title: 'Ambient Vibes', artist: 'Relaxation', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { title: 'Synth Wave', artist: 'Retro', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { title: 'Electronic', artist: 'Dance', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { title: 'Acoustic', artist: 'Mellow', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
]

export default function WindowsMediaPlayer() {
  const audioRef = useRef(null)
  const canvasRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [showPlaylist, setShowPlaylist] = useState(true)
  const [visualizerType, setVisualizerType] = useState('bars')

  // Visualizer
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId

    const draw = () => {
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (isPlaying) {
        if (visualizerType === 'bars') {
          const barCount = 32
          const barWidth = canvas.width / barCount - 2

          for (let i = 0; i < barCount; i++) {
            const height = Math.random() * canvas.height * 0.8
            const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - height)
            gradient.addColorStop(0, '#0066ff')
            gradient.addColorStop(0.5, '#00ccff')
            gradient.addColorStop(1, '#00ffcc')
            ctx.fillStyle = gradient
            ctx.fillRect(i * (barWidth + 2), canvas.height - height, barWidth, height)
          }
        }

        if (visualizerType === 'wave') {
          ctx.beginPath()
          ctx.strokeStyle = '#00ccff'
          ctx.lineWidth = 2

          for (let i = 0; i < canvas.width; i++) {
            const y =
              canvas.height / 2 +
              Math.sin(i * 0.05 + Date.now() * 0.005) * 30 * Math.random()

            i === 0 ? ctx.moveTo(i, y) : ctx.lineTo(i, y)
          }
          ctx.stroke()
        }

        if (visualizerType === 'circle') {
          const cx = canvas.width / 2
          const cy = canvas.height / 2

          for (let i = 0; i < 12; i++) {
            const radius = 30 + Math.random() * 50
            const angle = (i / 12) * Math.PI * 2 + Date.now() * 0.001
            ctx.beginPath()
            ctx.arc(cx, cy, radius, angle, angle + 0.5)
            ctx.strokeStyle = `hsl(${i * 30 + Date.now() * 0.1}, 100%, 50%)`
            ctx.lineWidth = 4
            ctx.stroke()
          }
        }
      } else {
        ctx.fillStyle = '#0066cc'
        ctx.font = '24px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('▶', canvas.width / 2, canvas.height / 2 + 8)
      }

      animationId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animationId)
  }, [isPlaying, visualizerType])

  const togglePlay = () => {
    if (!audioRef.current) return
    isPlaying ? audioRef.current.pause() : audioRef.current.play()
    setIsPlaying(!isPlaying)
  }

  const playTrack = (index) => {
    setCurrentTrack(index)
    setIsPlaying(true)
    setTimeout(() => audioRef.current?.play(), 100)
  }

  const prevTrack = () => {
    playTrack(currentTrack === 0 ? playlist.length - 1 : currentTrack - 1)
  }

  const nextTrack = () => {
    playTrack(currentTrack === playlist.length - 1 ? 0 : currentTrack + 1)
  }

  const formatTime = (t) => {
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#1a1f3c] to-[#0d1021] text-white">
      <audio
        ref={audioRef}
        src={playlist[currentTrack]?.src}
        volume={volume}
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        onEnded={nextTrack}
      />

      {/* Menu bar */}
      <div className="flex gap-4 px-3 py-1 text-[11px] bg-[#1e2444] border-b border-[#3a4575]">
        {['File', 'View', 'Play', 'Tools', 'Help'].map(item => (
          <span key={item} className="hover:underline cursor-pointer">{item}</span>
        ))}
      </div>

      <div className="flex-1 flex">
        {/* Visualizer */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-2 relative">
            <canvas ref={canvasRef} width={400} height={200} className="w-full h-full bg-black rounded" />

            <div className="absolute top-4 right-4 flex gap-1">
              {['bars', 'wave', 'circle'].map(type => (
                <button
                  key={type}
                  onClick={() => setVisualizerType(type)}
                  className={`px-2 py-1 text-[9px] rounded ${
                    visualizerType === type ? 'bg-[#0066cc]' : 'bg-[#333] hover:bg-[#444]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Track info */}
          <div className="px-4 py-2">
            <div className="font-semibold text-[14px] truncate">{playlist[currentTrack]?.title}</div>
            <div className="text-[11px] text-[#888]">{playlist[currentTrack]?.artist}</div>
          </div>

          {/* Progress */}
          <div className="px-4 py-2">
            <input
              type="range"
              min="0"
              max="100"
              value={duration ? (currentTime / duration) * 100 : 0}
              onChange={(e) => {
                if (!audioRef.current) return
                audioRef.current.currentTime = (e.target.value / 100) * duration
              }}
              className="w-full accent-[#0066cc]"
            />
            <div className="flex justify-between text-[10px] text-[#666]">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2 px-4 py-3">
            <button onClick={prevTrack}>⏮</button>
            <button onClick={togglePlay} className="text-[24px]">
              {isPlaying ? '⏸' : '▶'}
            </button>
            <button onClick={nextTrack}>⏭</button>

            <input
              type="range"
              min="0"
              max="100"
              value={volume * 100}
              onChange={(e) => {
                const v = e.target.value / 100
                setVolume(v)
                if (audioRef.current) audioRef.current.volume = v
              }}
              className="ml-4 accent-[#0066cc]"
            />

            <button
              onClick={() => setShowPlaylist(!showPlaylist)}
              className="ml-4 text-[10px]"
            >
              {showPlaylist ? 'Hide' : 'Show'} Playlist
            </button>
          </div>
        </div>

        {/* Playlist */}
        {showPlaylist && (
          <div className="w-[200px] bg-[#0d1021] border-l border-[#333] flex flex-col">
            <div className="px-3 py-2 text-[11px] font-bold text-[#0066cc]">
              NOW PLAYING
            </div>

            <div className="flex-1 overflow-auto">
              {playlist.map((track, i) => (
                <div
                  key={i}
                  onClick={() => playTrack(i)}
                  className={`px-3 py-2 cursor-pointer ${
                    i === currentTrack ? 'bg-[#0066cc]/30' : 'hover:bg-[#1a1f3c]'
                  }`}
                >
                  <div className="text-[11px] truncate">{track.title}</div>
                  <div className="text-[9px] text-[#666]">{track.artist}</div>
                </div>
              ))}
            </div>

            <a
              href="https://open.spotify.com/user/YOUR_SPOTIFY_ID"
              target="_blank"
              rel="noopener noreferrer"
              className="m-2 py-2 bg-[#1DB954] text-center text-[11px] rounded hover:bg-[#1ed760]"
            >
              🎧 My Spotify
            </a>
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="px-3 py-1 text-[9px] text-[#666] border-t border-[#333] flex justify-between">
        <span>Windows Media Player</span>
        <span>{playlist.length} tracks</span>
      </div>
    </div>
  )
}
