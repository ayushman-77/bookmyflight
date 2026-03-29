import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAllDealsAdmin,
  createDeal,
  updateDeal,
  deleteDeal,
  getAllBookingsAdmin,
} from '../services/api.js'

const EMPTY_FORM = {
  departureCity: '',
  arrivalCity:   '',
  cost:          '',
  validUntil:    '',
  seatsAvailable: '',
}

/**
 * AdminPage — full CRUD interface for the marketing department.
 * Protected by AdminLoginPage — only reachable with a valid session token.
 *
 * Requirements met:
 *  ✅ Admin can CREATE special deals (with seats)
 *  ✅ Admin can READ all deals (including inactive/expired)
 *  ✅ Admin can UPDATE existing deals (including seats)
 *  ✅ Admin can DELETE (soft-delete) deals
 *  ✅ Admin can view all bookings
 *  ✅ Seats available shown per deal
 */
export default function AdminPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('deals')

  // ── Deals State ───────────────────────────────────────────────────────────
  const [deals, setDeals]               = useState([])
  const [loadingDeals, setLoadingDeals] = useState(true)
  const [form, setForm]                 = useState(EMPTY_FORM)
  const [editingId, setEditingId]       = useState(null)
  const [showForm, setShowForm]         = useState(false)
  const [formErrors, setFormErrors]     = useState({})
  const [saving, setSaving]             = useState(false)
  const [dealMsg, setDealMsg]           = useState(null)

  // ── Bookings State ────────────────────────────────────────────────────────
  const [bookings, setBookings]               = useState([])
  const [loadingBookings, setLoadingBookings] = useState(false)

  // ── Fetch Deals ───────────────────────────────────────────────────────────
  const fetchDeals = async () => {
    setLoadingDeals(true)
    try {
      const res = await getAllDealsAdmin()
      setDeals(res.data)
    } catch {
      setDealMsg({ type: 'error', text: 'Failed to load deals.' })
    } finally {
      setLoadingDeals(false)
    }
  }

  useEffect(() => { fetchDeals() }, [])

  // ── Fetch Bookings ────────────────────────────────────────────────────────
  const fetchBookings = async () => {
    setLoadingBookings(true)
    try {
      const res = await getAllBookingsAdmin()
      setBookings(res.data)
    } catch {
      // ignore
    } finally {
      setLoadingBookings(false)
    }
  }

  useEffect(() => {
    if (tab === 'bookings') fetchBookings()
  }, [tab])

  // ── Logout ────────────────────────────────────────────────────────────────
  const handleLogout = () => {
    sessionStorage.removeItem('adminToken')
    navigate('/admin-login')
  }

  // ── Form Handlers ─────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setFormErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const errors = {}
    if (!form.departureCity.trim()) errors.departureCity = 'Required'
    if (!form.arrivalCity.trim())   errors.arrivalCity   = 'Required'
    if (!form.cost || isNaN(form.cost) || Number(form.cost) <= 0)
      errors.cost = 'Enter a valid cost'
    if (!form.validUntil)
      errors.validUntil = 'Required'
    else if (new Date(form.validUntil) <= new Date())
      errors.validUntil = 'Must be a future date/time'
    if (!form.seatsAvailable || isNaN(form.seatsAvailable) || Number(form.seatsAvailable) < 1)
      errors.seatsAvailable = 'Enter a valid number of seats (min 1)'
    return errors
  }

  const openCreateForm = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
    setFormErrors({})
    setShowForm(true)
    setDealMsg(null)
  }

  const openEditForm = (deal) => {
    const localDT = deal.validUntil.slice(0, 16)
    setForm({
      departureCity:  deal.departureCity,
      arrivalCity:    deal.arrivalCity,
      cost:           deal.cost,
      validUntil:     localDT,
      seatsAvailable: deal.seatsAvailable,
    })
    setEditingId(deal.id)
    setFormErrors({})
    setShowForm(true)
    setDealMsg(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateForm()
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return }

    setSaving(true)
    try {
      const payload = {
        departureCity:  form.departureCity,
        arrivalCity:    form.arrivalCity,
        cost:           parseFloat(form.cost),
        validUntil:     form.validUntil,
        seatsAvailable: parseInt(form.seatsAvailable, 10),
      }

      if (editingId) {
        await updateDeal(editingId, payload)
        setDealMsg({ type: 'success', text: `Deal #${editingId} updated successfully.` })
      } else {
        await createDeal(payload)
        setDealMsg({ type: 'success', text: 'New deal created successfully.' })
      }

      setShowForm(false)
      fetchDeals()
    } catch (err) {
      setDealMsg({ type: 'error', text: err.response?.data?.message || 'Failed to save deal.' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm(`Deactivate deal #${id}? (It will be hidden from customers.)`)) return
    try {
      await deleteDeal(id)
      setDealMsg({ type: 'success', text: `Deal #${id} deactivated.` })
      fetchDeals()
    } catch {
      setDealMsg({ type: 'error', text: 'Failed to delete deal.' })
    }
  }

  const fmt = (dt) => dt ? new Date(dt).toLocaleString('en-IN') : '—'

  // ── Seat badge colour ─────────────────────────────────────────────────────
  const seatBadgeStyle = (seats) => {
    if (seats === 0) return { background: '#fee2e2', color: '#dc2626' }
    if (seats <= 5)  return { background: '#fef3c7', color: '#d97706' }
    return { background: '#dcfce7', color: '#16a34a' }
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="container page-section">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem' }}>
        <div>
          <h2 className="section-title">🛠️ Admin Panel</h2>
          <p className="section-sub">Manage special deals and view all bookings</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={handleLogout} style={{ marginTop: '0.25rem' }}>
          🔒 Logout
        </button>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.75rem', marginTop: '1.25rem' }}>
        <button
          className={`btn ${tab === 'deals' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('deals')}
        >
          ✈️ Deals
        </button>
        <button
          className={`btn ${tab === 'bookings' ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setTab('bookings')}
        >
          📋 All Bookings
        </button>
      </div>

      {/* ─── DEALS TAB ───────────────────────────────────────────────────────── */}
      {tab === 'deals' && (
        <>
          {dealMsg && (
            <div className={`alert alert-${dealMsg.type}`} style={{ marginBottom: '1rem' }}>
              {dealMsg.text}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <button className="btn btn-primary" onClick={openCreateForm}>+ New Deal</button>
          </div>

          {/* Deal Form Modal */}
          {showForm && (
            <div className="modal-overlay">
              <div className="modal">
                <div className="modal-header">
                  <h2>{editingId ? `Edit Deal #${editingId}` : 'Create New Deal'}</h2>
                  <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Departure City</label>
                    <input
                      name="departureCity"
                      value={form.departureCity}
                      onChange={handleChange}
                      placeholder="e.g. Mumbai"
                    />
                    {formErrors.departureCity && <span className="form-error">{formErrors.departureCity}</span>}
                  </div>

                  <div className="form-group">
                    <label>Arrival City</label>
                    <input
                      name="arrivalCity"
                      value={form.arrivalCity}
                      onChange={handleChange}
                      placeholder="e.g. Delhi"
                    />
                    {formErrors.arrivalCity && <span className="form-error">{formErrors.arrivalCity}</span>}
                  </div>

                  <div className="form-group">
                    <label>Cost per Seat (₹)</label>
                    <input
                      name="cost"
                      type="number"
                      min="1"
                      step="0.01"
                      value={form.cost}
                      onChange={handleChange}
                      placeholder="e.g. 3499"
                    />
                    {formErrors.cost && <span className="form-error">{formErrors.cost}</span>}
                  </div>

                  <div className="form-group">
                    <label>Seats Available</label>
                    <input
                      name="seatsAvailable"
                      type="number"
                      min="1"
                      max="500"
                      value={form.seatsAvailable}
                      onChange={handleChange}
                      placeholder="e.g. 50"
                    />
                    {formErrors.seatsAvailable && <span className="form-error">{formErrors.seatsAvailable}</span>}
                  </div>

                  <div className="form-group">
                    <label>Valid Until</label>
                    <input
                      name="validUntil"
                      type="datetime-local"
                      value={form.validUntil}
                      onChange={handleChange}
                    />
                    {formErrors.validUntil && <span className="form-error">{formErrors.validUntil}</span>}
                  </div>

                  <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      {saving ? 'Saving...' : editingId ? '💾 Update Deal' : '✅ Create Deal'}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Deals Table */}
          {loadingDeals ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Departure</th>
                    <th>Arrival</th>
                    <th>Cost (₹)</th>
                    <th>Seats Left</th>
                    <th>Valid Until</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deals.length === 0 && (
                    <tr><td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      No deals yet. Click &quot;+ New Deal&quot; to create one.
                    </td></tr>
                  )}
                  {deals.map(deal => {
                    const expired = new Date(deal.validUntil) < new Date()
                    return (
                      <tr key={deal.id}>
                        <td>#{deal.id}</td>
                        <td>{deal.departureCity}</td>
                        <td>{deal.arrivalCity}</td>
                        <td>₹{deal.cost.toLocaleString('en-IN')}</td>
                        <td>
                          <span style={{
                            padding: '0.2rem 0.6rem',
                            borderRadius: '999px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            ...seatBadgeStyle(deal.seatsAvailable)
                          }}>
                            {deal.seatsAvailable === 0 ? 'Sold Out' : `${deal.seatsAvailable} seats`}
                          </span>
                        </td>
                        <td style={{ fontSize: '0.82rem' }}>{fmt(deal.validUntil)}</td>
                        <td>
                          {deal.active && !expired
                            ? <span className="badge badge-active">Active</span>
                            : <span className="badge badge-expired">Inactive</span>
                          }
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="btn btn-outline btn-sm" onClick={() => openEditForm(deal)}>
                              ✏️ Edit
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(deal.id)}>
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {/* ─── BOOKINGS TAB ────────────────────────────────────────────────────── */}
      {tab === 'bookings' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
            <button className="btn btn-outline btn-sm" onClick={fetchBookings}>🔄 Refresh</button>
          </div>

          {loadingBookings ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Passenger</th>
                    <th>Phone</th>
                    <th>Route</th>
                    <th>Seats</th>
                    <th>Total Cost</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.length === 0 && (
                    <tr><td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      No bookings yet.
                    </td></tr>
                  )}
                  {bookings.map(b => (
                    <tr key={b.bookingId}>
                      <td>#{b.bookingId}</td>
                      <td>{b.passengerName}</td>
                      <td>{b.phoneNumber}</td>
                      <td>{b.departureCity} → {b.arrivalCity}</td>
                      <td>{b.seats}</td>
                      <td>₹{b.totalCost.toLocaleString('en-IN')}</td>
                      <td style={{ fontSize: '0.82rem' }}>{fmt(b.bookingDate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  )
}
