'use client'

import { useState } from 'react'
import { useAuth } from '@/app/components/AuthProvider'
import { createBooking } from '@/lib/bookings'

export default function BookingForm() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    client_name: '',
    client_phone: '',
    client_email: '',
    service: 'Swedish Massage',
    date: '',
    time: '',
    duration: 60,
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'duration' ? parseInt(value) : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const pricing: Record<string, number> = {
        'Swedish Massage': 15000,
        'Deep Tissue': 18000,
        'Hot Body Scrub': 12000,
        'Collagen Facial': 14000,
        'Pedicure-Manicure': 10000,
      }

      const { error: bookingError } = await createBooking({
        client_id: user?.id || null,
        client_name: formData.client_name,
        client_phone: formData.client_phone,
        client_email: formData.client_email,
        service: formData.service,
        date: formData.date,
        time: formData.time,
        duration: formData.duration,
        price: pricing[formData.service] || 0,
        status: 'pending',
      })

      if (bookingError) {
        setError('Failed to create booking: ' + bookingError.message)
        return
      }

      setSuccess(true)
      setFormData({
        client_name: '',
        client_phone: '',
        client_email: '',
        service: 'Swedish Massage',
        date: '',
        time: '',
        duration: 60,
        notes: '',
      })

      setTimeout(() => setSuccess(false), 5000)
    } catch (err) {
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-8 rounded shadow-lg max-w-md mx-auto">
      <h2 className="text-2xl font-serif mb-4">Schedule Your Retreat</h2>

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          ✓ Booking submitted! We'll confirm via email soon.
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block font-semibold mb-2">Your Full Name *</label>
          <input
            type="text"
            name="client_name"
            value={formData.client_name}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded"
            placeholder="e.g., Amara Okafor"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Phone Number *</label>
          <input
            type="tel"
            name="client_phone"
            value={formData.client_phone}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded"
            placeholder="e.g., 08012345678"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Email *</label>
          <input
            type="email"
            name="client_email"
            value={formData.client_email}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded"
            placeholder="your@email.com"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Select Service *</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          >
            <option>Swedish Massage</option>
            <option>Deep Tissue</option>
            <option>Hot Body Scrub</option>
            <option>Collagen Facial</option>
            <option>Pedicure-Manicure</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Preferred Date *</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Preferred Time *</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded"
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-2">Duration (minutes) *</label>
          <select
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            className="w-full p-3 border rounded"
          >
            <option value="30">30 minutes</option>
            <option value="60">60 minutes</option>
            <option value="90">90 minutes</option>
            <option value="120">120 minutes</option>
          </select>
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full p-3 border rounded"
            placeholder="Any special requests?"
            rows={3}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-orange-600 text-white p-3 rounded font-semibold hover:bg-orange-700 disabled:opacity-50"
        >
          {loading ? 'Booking...' : 'Secure My Slot'}
        </button>
      </form>

      {user && (
        <p className="mt-4 text-sm text-gray-600 text-center">
          ✓ Logged in as {user.email} — your bookings will be saved to your account
        </p>
      )}
    </div>
  )
}
