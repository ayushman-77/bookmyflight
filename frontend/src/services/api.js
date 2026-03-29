// ============================================================
//  api.js — Centralised Axios API service
// ============================================================

import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// ── Deal APIs ────────────────────────────────────────────────

export const getActiveDeals = () => api.get('/deals')
export const getDealById    = (id) => api.get(`/deals/${id}`)

// ── Admin Auth ───────────────────────────────────────────────

export const adminLogin = (password) => api.post('/admin/login', { password })

// ── Admin Deal APIs ──────────────────────────────────────────

export const getAllDealsAdmin = () => api.get('/admin/deals')
export const createDeal      = (data) => api.post('/admin/deals', data)
export const updateDeal      = (id, data) => api.put(`/admin/deals/${id}`, data)
export const deleteDeal      = (id) => api.delete(`/admin/deals/${id}`)

// ── Booking APIs ─────────────────────────────────────────────

export const createBooking       = (data) => api.post('/bookings', data)
export const getBookingsByPhone  = (phone) => api.get(`/bookings/phone/${phone}`)

// ── Admin Booking APIs ───────────────────────────────────────

export const getAllBookingsAdmin = () => api.get('/admin/bookings')

export default api
