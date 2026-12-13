import { useEffect, useState } from 'react'

function secondsUntil(iso: string) {
  return Math.max(0, Math.round((new Date(iso).getTime() - Date.now()) / 1000))
}

export function HoldCountdown({ expiresAt }: { expiresAt: string }) {
  const [secondsLeft, setSecondsLeft] = useState(() => secondsUntil(expiresAt))

  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft(secondsUntil(expiresAt)), 1000)
    return () => clearInterval(timer)
  }, [expiresAt])

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')

  return (
    <strong className="tabular-nums">
      {minutes}:{seconds}
    </strong>
  )
}
