import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import MyBookingsPage from './pages/MyBookingsPage.jsx'
import AdminPage from './pages/AdminPage.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'

/** Guard: redirects to /admin-login if no valid session token */
function ProtectedAdminRoute() {
  const token = sessionStorage.getItem('adminToken')
  return token ? <AdminPage /> : <Navigate to="/admin-login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"             element={<HomePage />} />
        <Route path="/book/:dealId" element={<BookingPage />} />
        <Route path="/my-bookings"  element={<MyBookingsPage />} />
        <Route path="/admin-login"  element={<AdminLoginPage />} />
        <Route path="/admin"        element={<ProtectedAdminRoute />} />
      </Routes>
    </BrowserRouter>
  )
}
