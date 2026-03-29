import { useState, useEffect } from 'react'

export default function CountdownTimer({ validUntil }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(validUntil))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(validUntil))
    }, 1000)
    return () => clearInterval(timer)
  }, [validUntil])

  if (timeLeft.expired) {
    return <span className="deal-expiry urgent">⏰ Expired</span>
  }

  const isUrgent = timeLeft.totalSeconds < 3600

  return (
    <span className={`deal-expiry countdown ${isUrgent ? 'urgent' : ''}`}>
      ⏱ Expires in{' '}
      {timeLeft.days > 0 && `${timeLeft.days}d `}
      {timeLeft.hours > 0 && `${timeLeft.hours}h `}
      {String(timeLeft.minutes).padStart(2, '0')}m{' '}
      {String(timeLeft.seconds).padStart(2, '0')}s
    </span>
  )
}

function getTimeLeft(validUntil) {
  const diff = new Date(validUntil) - new Date()
  if (diff <= 0) return { expired: true, totalSeconds: 0 }

  const totalSeconds = Math.floor(diff / 1000)
  return {
    expired: false,
    totalSeconds,
    days:    Math.floor(totalSeconds / 86400),
    hours:   Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}
