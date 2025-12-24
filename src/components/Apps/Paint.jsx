import { useRef, useState, useEffect } from 'react'

const colors = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080',
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff',
]

export default function Paint() {
  const canvasRef = useRef(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState('#000000')
  const [tool, setTool] = useState('pencil')
  const [lineWidth, setLineWidth] = useState(2)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e) => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (tool === 'fill') {
      ctx.fillStyle = color
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      return
    }

    setIsDrawing(true)
    ctx.beginPath()
    ctx.moveTo(x, y)
  }

  const draw = (e) => {
    if (!isDrawing) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineTo(x, y)
    ctx.strokeStyle = tool === 'eraser' ? '#ffffff' : color
    ctx.lineWidth = tool === 'eraser' ? 20 : lineWidth
    ctx.lineCap = 'round'
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  return (
    <div className="bg-[#ece9d8] h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-1 border-b border-[#808080]">
        <button
          onClick={() => setTool('pencil')}
          className={`w-[24px] h-[24px] text-[10px] border ${tool === 'pencil' ? 'border-[#404040] bg-[#ccc]' : 'border-white border-b-[#808080] border-r-[#808080]'}`}
        >
          ✏️
        </button>
        <button
          onClick={() => setTool('eraser')}
          className={`w-[24px] h-[24px] text-[10px] border ${tool === 'eraser' ? 'border-[#404040] bg-[#ccc]' : 'border-white border-b-[#808080] border-r-[#808080]'}`}
        >
          🧽
        </button>
        <button
          onClick={() => setTool('fill')}
          className={`w-[24px] h-[24px] text-[10px] border ${tool === 'fill' ? 'border-[#404040] bg-[#ccc]' : 'border-white border-b-[#808080] border-r-[#808080]'}`}
        >
          🪣
        </button>
        <div className="w-px h-[20px] bg-[#808080] mx-1" />
        <button
          onClick={clearCanvas}
          className="px-2 h-[24px] text-[11px] border border-white border-b-[#808080] border-r-[#808080] bg-[#ece9d8] hover:bg-[#ddd]"
        >
          Clear
        </button>
        <div className="w-px h-[20px] bg-[#808080] mx-1" />
        <span className="text-[11px]">Size:</span>
        <input 
          type="range" 
          min="1" 
          max="20" 
          value={lineWidth}
          onChange={(e) => setLineWidth(e.target.value)}
          className="w-[60px]"
        />
      </div>

      {/* Canvas */}
      <div className="flex-1 p-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          width={450}
          height={280}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          className="border border-[#808080] border-t-[#404040] border-l-[#404040] cursor-crosshair bg-white"
        />
      </div>

      {/* Color palette */}
      <div className="flex gap-[2px] p-1 border-t border-[#808080]">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`w-[16px] h-[16px] border ${color === c ? 'border-[#000] border-2' : 'border-[#808080]'}`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  )
}