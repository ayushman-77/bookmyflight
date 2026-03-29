import { useState } from 'react'
import { getBookingsByPhone } from '../services/api.js'

/**
 * MyBookingsPage — allows a customer to retrieve their booking history.
 *
 * Requirements met:
 *  ✅ No login required — customer identifies with phone number only
 */
export default function MyBookingsPage() {
  const [phone, setPhone]         = useState('')
  const [bookings, setBookings]   = useState([])
  const [searched, setSearched]   = useState(false)
  const [loading, setLoading]     = useState(false)
  const [error, setError]         = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!phone.trim()) return

    setLoading(true)
    setError(null)
    setSearched(false)

    try {
      const res = await getBookingsByPhone(phone.trim())
      setBookings(res.data)
      setSearched(true)
    } catch {
      setError('Failed to fetch bookings. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container page-section">
      <h2 className="section-title">📋 My Bookings</h2>
      <p className="section-sub">Enter your phone number to view all your flight bookings</p>

      {/* Search Form */}
      <div className="card" style={{ maxWidth: '460px', marginBottom: '2rem' }}>
        <form onSubmit={handleSearch}>
          <div className="form-group">
            <label>Your Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="+919876543210"
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? '🔍 Searching...' : '🔍 Find My Bookings'}
          </button>
        </form>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Results */}
      {searched && bookings.length === 0 && (
        <div className="empty-state">
          <div className="icon">🔎</div>
          <h3>No Bookings Found</h3>
          <p>No bookings found for <strong>{phone}</strong>. Check the number and try again.</p>
        </div>
      )}

      {bookings.length > 0 && (
        <>
          <div className="alert alert-success">
            Found <strong>{bookings.length}</strong> booking{bookings.length > 1 ? 's' : ''} for {phone}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.map(b => (
              <div key={b.bookingId} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
                    Booking #{b.bookingId}
                  </div>
                  <div className="deal-route" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                    <span>{b.departureCity}</span>
                    <span className="arrow">→</span>
                    <span>{b.arrivalCity}</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {new Date(b.bookingDate).toLocaleString('en-IN')}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                    {b.seats} seat{b.seats > 1 ? 's' : ''} × ₹{b.costPerSeat.toLocaleString('en-IN')}
                  </div>
                  <div className="deal-price" style={{ fontSize: '1.3rem' }}>
                    ₹{b.totalCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                    {b.passengerName}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
