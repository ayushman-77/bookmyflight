import { useState, useEffect, useCallback } from 'react'
import { getActiveDeals } from '../services/api.js'
import DealCard from '../components/DealCard.jsx'

/**
 * HomePage — the customer-facing landing page.
 *
 * Requirements met:
 *  ✅ Shows all active special deals (departure, arrival, cost)
 *  ✅ Deals change during the day — auto-refreshes every 60 seconds
 *  ✅ Deals are time-limited — each card has a live countdown timer
 */
export default function HomePage() {
  const [deals, setDeals]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const fetchDeals = useCallback(async () => {
    try {
      const res = await getActiveDeals()
      setDeals(res.data)
      setError(null)
      setLastRefresh(new Date())
    } catch (err) {
      setError('Could not load deals. Please make sure the backend server is running.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Fetch on mount
  useEffect(() => {
    fetchDeals()
  }, [fetchDeals])

  // Auto-refresh every 60 seconds so expired deals disappear automatically
  useEffect(() => {
    const interval = setInterval(fetchDeals, 60000)
    return () => clearInterval(interval)
  }, [fetchDeals])

  return (
    <>
      {/* Hero Banner */}
      <div className="hero">
        <h1>
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
            style={{ verticalAlign: 'middle', marginRight: '0.5rem', marginBottom: '6px' }}
          >
            <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
          Book My Flight
        </h1>
        <p>Grab today's exclusive deals before they disappear — limited time only!</p>
      </div>

      <div className="container page-section">

        {/* Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.25rem' }}>
          <div>
            <h2 className="section-title">🔥 Special Deals</h2>
            <p className="section-sub">
              {deals.length > 0
                ? `${deals.length} deal${deals.length > 1 ? 's' : ''} available right now`
                : 'Check back soon for new deals'}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <button className="btn btn-outline btn-sm" onClick={fetchDeals}>
              🔄 Refresh
            </button>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
              Updated {lastRefresh.toLocaleTimeString()}
            </p>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" />
          </div>
        )}

        {/* Error */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Deals Grid */}
        {!loading && !error && deals.length > 0 && (
          <div className="deals-grid">
            {deals.map(deal => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && deals.length === 0 && (
          <div className="empty-state">
            <div className="icon">🛫</div>
            <h3>No Active Deals Right Now</h3>
            <p>Our marketing team is preparing new deals. Check back soon!</p>
          </div>
        )}
      </div>
    </>
  )
}
