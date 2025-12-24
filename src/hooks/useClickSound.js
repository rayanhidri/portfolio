import { useEffect } from 'react'

export default function useClickSound() {
  useEffect(() => {
    const playClick = () => {
      const audio = new Audio('/sounds/click.mp3')
      audio.volume = 0.2
      audio.play().catch(() => {})
    }

    document.addEventListener('click', playClick)
    
    return () => {
      document.removeEventListener('click', playClick)
    }
  }, [])
}