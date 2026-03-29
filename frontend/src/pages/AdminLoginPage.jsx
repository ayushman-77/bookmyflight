import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../services/api.js'

/**
 * AdminLoginPage — password-protected gateway to the Admin Panel.
 * Stores a session token in sessionStorage so the admin stays logged
 * in for the current browser session (clears on tab/window close).
 */
export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!password.trim()) { setError('Please enter the admin password.'); return }

    setLoading(true)
    setError('')
    try {
      const res = await adminLogin(password)
      if (res.data.success) {
        sessionStorage.setItem('adminToken', res.data.token)
        navigate('/admin')
      } else {
        setError('Incorrect password. Please try again.')
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Incorrect password. Please try again.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container page-section" style={{ maxWidth: '420px' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🔐</div>
        <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>Admin Access</h2>
        <p className="section-sub">Enter the admin password to continue</p>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="password">Admin Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError('') }}
              placeholder="Enter admin password"
              autoFocus
            />
            {error && (
              <span className="form-error" style={{ display: 'block', marginTop: '0.4rem' }}>
                {error}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            {loading ? 'Verifying...' : '🔓 Login to Admin Panel'}
          </button>
        </form>
      </div>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        Authorized personnel only. Session ends when browser tab is closed.
      </p>
    </div>
  )
}
