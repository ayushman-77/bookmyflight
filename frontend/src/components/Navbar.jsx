import { NavLink, useNavigate } from 'react-router-dom'

const PlaneSVG = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
      fill="white"
    />
  </svg>
)

export default function Navbar() {
  const navigate = useNavigate()
  const isAdminLoggedIn = !!sessionStorage.getItem('adminToken')

  const handleAdminClick = (e) => {
    e.preventDefault()
    // Always route through the login guard — App.jsx handles the redirect
    navigate(isAdminLoggedIn ? '/admin' : '/admin-login')
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        <PlaneSVG />
        Book My Flight
      </NavLink>
      <ul className="navbar-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/my-bookings">My Bookings</NavLink></li>
        <li>
          <a href="/admin" onClick={handleAdminClick}>
            Admin Panel
          </a>
        </li>
      </ul>
    </nav>
  )
}
