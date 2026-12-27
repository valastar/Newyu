import { useEffect, useState } from 'react'

export function useFocusTimer() {
  const [seconds, setSeconds] = useState(1500)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [running])
  return { seconds, running, toggle: () => setRunning(r => !r), reset: () => { setRunning(false); setSeconds(1500) } }
}

export type FocusTimer = ReturnType<typeof useFocusTimer>