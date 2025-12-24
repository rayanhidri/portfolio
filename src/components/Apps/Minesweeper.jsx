import { useState, useEffect } from 'react'

const GRID_SIZE = 9
const MINES = 10

export default function Minesweeper() {
  const [grid, setGrid] = useState([])
  const [gameOver, setGameOver] = useState(false)
  const [won, setWon] = useState(false)
  const [flags, setFlags] = useState(0)

  const initGame = () => {
    const newGrid = Array(GRID_SIZE).fill(null).map(() =>
      Array(GRID_SIZE).fill(null).map(() => ({
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        neighborMines: 0,
      }))
    )

    // Place mines
    let minesPlaced = 0
    while (minesPlaced < MINES) {
      const r = Math.floor(Math.random() * GRID_SIZE)
      const c = Math.floor(Math.random() * GRID_SIZE)
      if (!newGrid[r][c].isMine) {
        newGrid[r][c].isMine = true
        minesPlaced++
      }
    }

    // Calculate neighbors
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (!newGrid[r][c].isMine) {
          let count = 0
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              const nr = r + dr, nc = c + dc
              if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && newGrid[nr][nc].isMine) {
                count++
              }
            }
          }
          newGrid[r][c].neighborMines = count
        }
      }
    }

    setGrid(newGrid)
    setGameOver(false)
    setWon(false)
    setFlags(0)
  }

  useEffect(() => { initGame() }, [])

  const reveal = (r, c) => {
    if (gameOver || won || grid[r][c].isRevealed || grid[r][c].isFlagged) return

    const newGrid = [...grid.map(row => [...row.map(cell => ({ ...cell }))])]

    if (newGrid[r][c].isMine) {
      // Game over - reveal all mines
      newGrid.forEach(row => row.forEach(cell => {
        if (cell.isMine) cell.isRevealed = true
      }))
      setGrid(newGrid)
      setGameOver(true)
      return
    }

    // Flood fill reveal
    const revealCell = (r, c) => {
      if (r < 0 || r >= GRID_SIZE || c < 0 || c >= GRID_SIZE) return
      if (newGrid[r][c].isRevealed || newGrid[r][c].isMine || newGrid[r][c].isFlagged) return
      newGrid[r][c].isRevealed = true
      if (newGrid[r][c].neighborMines === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            revealCell(r + dr, c + dc)
          }
        }
      }
    }

    revealCell(r, c)
    setGrid(newGrid)

    // Check win
    const unrevealed = newGrid.flat().filter(c => !c.isRevealed && !c.isMine)
    if (unrevealed.length === 0) setWon(true)
  }

  const toggleFlag = (e, r, c) => {
    e.preventDefault()
    if (gameOver || won || grid[r][c].isRevealed) return
    const newGrid = [...grid.map(row => [...row.map(cell => ({ ...cell }))])]
    newGrid[r][c].isFlagged = !newGrid[r][c].isFlagged
    setGrid(newGrid)
    setFlags(newGrid.flat().filter(c => c.isFlagged).length)
  }

  const getColor = (n) => {
    const colors = ['', '#0000ff', '#008000', '#ff0000', '#000080', '#800000', '#008080', '#000000', '#808080']
    return colors[n] || '#000'
  }

  return (
    <div className="bg-[#c0c0c0] h-full p-2 flex flex-col items-center">
      {/* Header */}
      <div className="flex items-center gap-4 mb-2 p-1 border-2 border-[#808080] border-t-white border-l-white bg-[#c0c0c0]">
        <div className="bg-black text-red-500 font-mono text-[20px] px-1 w-[50px] text-center">
          {String(MINES - flags).padStart(3, '0')}
        </div>
        <button
          onClick={initGame}
          className="w-[30px] h-[30px] text-[18px] border-2 border-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] active:border-[#808080]"
        >
          {gameOver ? '😵' : won ? '😎' : '🙂'}
        </button>
        <div className="bg-black text-red-500 font-mono text-[20px] px-1 w-[50px] text-center">
          000
        </div>
      </div>

      {/* Grid */}
      <div className="border-2 border-[#808080] border-t-white border-l-white p-[2px] bg-[#c0c0c0]">
        {grid.map((row, r) => (
          <div key={r} className="flex">
            {row.map((cell, c) => (
              <button
                key={c}
                onClick={() => reveal(r, c)}
                onContextMenu={(e) => toggleFlag(e, r, c)}
                className={`w-[24px] h-[24px] text-[12px] font-bold flex items-center justify-center
                  ${cell.isRevealed 
                    ? 'bg-[#c0c0c0] border border-[#808080]' 
                    : 'border-2 border-white border-b-[#808080] border-r-[#808080] bg-[#c0c0c0] hover:bg-[#d4d4d4]'
                  }`}
                style={{ color: getColor(cell.neighborMines) }}
              >
                {cell.isRevealed
                  ? cell.isMine ? '💣' : cell.neighborMines || ''
                  : cell.isFlagged ? '🚩' : ''
                }
              </button>
            ))}
          </div>
        ))}
      </div>

      {(gameOver || won) && (
        <div className="mt-2 text-[12px] font-bold">
          {won ? '🎉 You Win!' : '💥 Game Over!'}
        </div>
      )}
    </div>
  )
}