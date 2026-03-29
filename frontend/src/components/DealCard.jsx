import { useNavigate } from 'react-router-dom'
import CountdownTimer from './CountdownTimer.jsx'

export default function DealCard({ deal }) {
  const navigate = useNavigate()

  const seatsLeft = deal.seatsAvailable ?? 0
  const isSoldOut = seatsLeft === 0
  const isLowStock = seatsLeft > 0 && seatsLeft <= 5

  // Colour-coded seat indicator
  const seatColor = isSoldOut ? '#dc2626' : isLowStock ? '#d97706' : '#16a34a'
  const seatBg    = isSoldOut ? '#fee2e2' : isLowStock ? '#fef3c7' : '#dcfce7'
  const seatLabel = isSoldOut ? '🚫 Sold Out' : isLowStock
    ? `🔥 Only ${seatsLeft} seat${seatsLeft > 1 ? 's' : ''} left!`
    : `✅ ${seatsLeft} seats available`

  return (
    <div
      className="deal-card"
      onClick={() => !isSoldOut && navigate(`/book/${deal.id}`)}
      style={{ cursor: isSoldOut ? 'not-allowed' : 'pointer', opacity: isSoldOut ? 0.65 : 1 }}
    >
      <div className="deal-route">
        <span>{deal.departureCity}</span>
        <span className="arrow">→</span>
        <span>{deal.arrivalCity}</span>
      </div>

      <div className="deal-price">
        ₹{deal.cost.toLocaleString('en-IN')}
        <span> / seat</span>
      </div>

      {/* Seats available badge */}
      <div style={{
        display: 'inline-block',
        margin: '0.35rem 0 0.6rem',
        padding: '0.25rem 0.75rem',
        borderRadius: '999px',
        background: seatBg,
        color: seatColor,
        fontSize: '0.8rem',
        fontWeight: 600,
      }}>
        {seatLabel}
      </div>

      <CountdownTimer validUntil={deal.validUntil} />

      <button
        className="btn btn-primary btn-block"
        disabled={isSoldOut}
        onClick={(e) => {
          e.stopPropagation()
          if (!isSoldOut) navigate(`/book/${deal.id}`)
        }}
        style={{ opacity: isSoldOut ? 0.5 : 1, cursor: isSoldOut ? 'not-allowed' : 'pointer' }}
      >
        {isSoldOut ? '🚫 Sold Out' : '✈️ Book Now'}
      </button>
    </div>
  )
}
