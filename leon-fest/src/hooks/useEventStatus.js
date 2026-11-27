
import { useState, useEffect } from 'react'
import { EVENT } from '../config/event'

function getEventStatus() {
  const now = new Date()

  if (now >= EVENT.end) {
    return 'finished'
  }

  if (now >= EVENT.start) {
    return 'active'
  }

  return 'upcoming'
}

export function useEventStatus() {
  const [status, setStatus] = useState(getEventStatus)

  useEffect(() => {
    const interval = setInterval(() => {
      setStatus(getEventStatus())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return status
}
