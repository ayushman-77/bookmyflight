import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getDealById, createBooking } from '../services/api.js'
import CountdownTimer from '../components/CountdownTimer.jsx'

/**
 * BookingPage — allows a customer to book a flight using a deal ID.
 *
 * Requirements met:
 *  ✅ Customer selects a deal and books a flight
 *  ✅ NO username/password registration — only phone number required
 *  ✅ Shows confirmation after successful booking
 */
export default function BookingPage() {
  const { dealId } = useParams()
  const navigate   = useNavigate()

  const [deal, setDeal]               = useState(null)
  const [loading, setLoading]         = useState(true)
  const [submitting, setSubmitting]   = useState(false)
  const [confirmation, setConfirmation] = useState(null)
  const [error, setError]             = useState(null)

  const [form, setForm] = useState({
    passengerName: '',
    phoneNumber:   '',
    seats:         1,
  })
  const [formErrors, setFormErrors] = useState({})

  // Fetch the selected deal
  useEffect(() => {
    getDealById(dealId)
      .then(res => setDeal(res.data))
      .catch(() => setError('Deal not found or no longer available.'))
      .finally(() => setLoading(false))
  }, [dealId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setFormErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const errors = {}
    if (!form.passengerName.trim()) errors.passengerName = 'Name is required'
    if (!form.phoneNumber.trim())   errors.phoneNumber   = 'Phone number is required'
    else if (!/^[+]?[0-9]{7,15}$/.test(form.phoneNumber))
      errors.phoneNumber = 'Enter a valid phone number (7–15 digits)'
    if (form.seats < 1 || form.seats > 9)
      errors.seats = 'Seats must be between 1 and 9'
    return errors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validate()
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    setSubmitting(true)
    setError(null)

    try {
      const res = await createBooking({
        dealId:        parseInt(dealId),
        passengerName: form.passengerName,
        phoneNumber:   form.phoneNumber,
        seats:         parseInt(form.seats),
      })
      setConfirmation(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. The deal may have expired.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>
  if (error && !deal) return (
    <div className="container page-section">
      <div className="alert alert-error">{error}</div>
      <button className="btn btn-primary" onClick={() => navigate('/')}>← Back to Deals</button>
    </div>
  )

  // ── Booking Confirmation Screen ───────────────────────────────────────────
  if (confirmation) {
    return (
      <div className="container page-section">
        <div className="confirmation-card">
          <div className="confirmation-icon">🎉</div>
          <h2>Booking Confirmed!</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            Booking ID: <strong>#{confirmation.bookingId}</strong>
          </p>

          <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            {[
              ['Passenger',    confirmation.passengerName],
              ['Phone Number', confirmation.phoneNumber],
              ['Route',        `${confirmation.departureCity} → ${confirmation.arrivalCity}`],
              ['Seats',        confirmation.seats],
              ['Cost/Seat',    `₹${confirmation.costPerSeat.toLocaleString('en-IN')}`],
              ['Total Cost',   `₹${confirmation.totalCost.toLocaleString('en-IN')}`],
            ].map(([label, value]) => (
              <div key={label} className="booking-detail-row">
                <span className="label">{label}</span>
                <span className="value">{value}</span>
              </div>
            ))}
          </div>

          <div className="alert alert-info" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            💡 Save your phone number <strong>{confirmation.phoneNumber}</strong> — you can use it
            to look up your bookings anytime from "My Bookings".
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              ← Back to Deals
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/my-bookings')}>
              View My Bookings
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ── Booking Form ──────────────────────────────────────────────────────────
  return (
    <div className="container page-section">
      <button
        className="btn btn-outline btn-sm"
        style={{ marginBottom: '1.5rem' }}
        onClick={() => navigate('/')}
      >
        ← Back to Deals
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>

        {/* Deal Summary Card */}
        {deal && (
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', color: 'var(--text-muted)' }}>
              Selected Deal
            </h3>
            <div className="deal-route" style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              <span>{deal.departureCity}</span>
              <span className="arrow">→</span>
              <span>{deal.arrivalCity}</span>
            </div>
            <div className="deal-price" style={{ marginBottom: '0.75rem' }}>
              ₹{deal.cost.toLocaleString('en-IN')}
              <span> / seat</span>
            </div>
            <CountdownTimer validUntil={deal.validUntil} />

            {form.seats > 0 && (
              <div style={{
                marginTop: '1.25rem',
                padding: '1rem',
                background: '#f8faff',
                borderRadius: '8px',
                border: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span>₹{deal.cost.toLocaleString('en-IN')} × {form.seats} seat(s)</span>
                  <strong>₹{(deal.cost * form.seats).toLocaleString('en-IN')}</strong>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Booking Form */}
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem', fontSize: '1.3rem' }}>📋 Passenger Details</h2>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                name="passengerName"
                value={form.passengerName}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
              />
              {formErrors.passengerName && (
                <span className="form-error">{formErrors.passengerName}</span>
              )}
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                placeholder="e.g. +919876543210"
              />
              <small style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                No registration needed — your phone number is your booking ID
              </small>
              {formErrors.phoneNumber && (
                <span className="form-error">{formErrors.phoneNumber}</span>
              )}
            </div>

            <div className="form-group">
              <label>Number of Seats</label>
              <select name="seats" value={form.seats} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8,9].map(n => (
                  <option key={n} value={n}>{n} Seat{n > 1 ? 's' : ''}</option>
                ))}
              </select>
              {formErrors.seats && (
                <span className="form-error">{formErrors.seats}</span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-accent btn-block"
              disabled={submitting}
            >
              {submitting ? '⏳ Booking...' : '✅ Confirm Booking'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
