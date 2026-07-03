'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/app/components/AuthProvider'
import { getClientBookings } from '@/lib/bookings'

export const dynamic = 'force-dynamic'

interface Booking {
  id: string
  service: string
  date: string
  time: string
  duration: number
  price: number
  status: string
  created_at: string
}

export default function AccountPage() {
  const { user, loading: authLoading, signOut } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login')
      return
    }

    if (user?.id) {
      fetchBookings()
    }
  }, [user, authLoading])

  const fetchBookings = async () => {
    if (!user?.id) return
    const { data, error } = await getClientBookings(user.id)
    if (!error) {
      setBookings(data || [])
    }
    setLoading(false)
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (authLoading) {
    return <div className="container mx-auto px-4 py-20">Loading...</div>
  }

  if (!user) {
    return <div className="container mx-auto px-4 py-20">Redirecting to login...</div>
  }

  const upcomingBookings = bookings.filter((b) => new Date(b.date) >= new Date())
  const pastBookings = bookings.filter((b) => new Date(b.date) < new Date())

  return (
    <main className="container mx-auto px-4 py-20">
      <div className="max-w-2xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-serif">My Account</h1>
            <p className="text-gray-600">{user.email}</p>
          </div>
          <button
            onClick={handleSignOut}
            className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Sign Out
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <Link
            href="/#contact"
            className="inline-block bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700"
          >
            Book Another Service
          </Link>
        </div>

        {/* Upcoming Bookings */}
        <section className="mb-12">
          <h2 className="text-2xl font-serif mb-4">Upcoming Bookings</h2>

          {loading ? (
            <p>Loading bookings...</p>
          ) : upcomingBookings.length > 0 ? (
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded p-4 bg-amber-50"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{booking.service}</h3>
                      <p className="text-gray-600">
                        {new Date(booking.date).toLocaleDateString()} at{' '}
                        {booking.time}
                      </p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm font-semibold">
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Duration: {booking.duration} minutes</p>
                    <p>Price: ₦{booking.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No upcoming bookings. Book a service to get started!</p>
          )}
        </section>

        {/* Past Bookings */}
        <section>
          <h2 className="text-2xl font-serif mb-4">Booking History</h2>

          {pastBookings.length > 0 ? (
            <div className="space-y-4">
              {pastBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-gray-200 rounded p-4 bg-gray-50"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{booking.service}</h3>
                      <p className="text-gray-600">
                        {new Date(booking.date).toLocaleDateString()} at{' '}
                        {booking.time}
                      </p>
                    </div>
                    <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded text-sm font-semibold">
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <p>Duration: {booking.duration} minutes</p>
                    <p>Price: ₦{booking.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No past bookings yet.</p>
          )}
        </section>
      </div>
    </main>
  )
}
