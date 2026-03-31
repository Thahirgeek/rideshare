'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

interface BookingRider {
  id: string
  name: string
  phone: string
}

interface RideInfo {
  id: string
  source: string
  destination: string
  stops: string[]
  departureTime: string
  pricePerSeat: number
  captain: { name: string; phone: string }
}

interface RideBooking {
  id: string
  pickupPoint: string
  dropPoint: string
  status: string
  ride: RideInfo
}

interface CaptainRide extends RideInfo {
  status: string
  availableSeats: number
  bookings: {
    id: string
    pickupPoint: string
    dropPoint: string
    status: string
    rider: BookingRider
  }[]
}

export default function MyRidesPage() {
  const [userId, setUserId] = useState<string | null>(null)
  const [ridesAsCaptain, setRidesAsCaptain] = useState<CaptainRide[]>([])
  const [bookings, setBookings] = useState<RideBooking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('userId')
    setUserId(stored)
    if (stored) {
      fetchData(stored)
    }
  }, [])

  const fetchData = async (id: string) => {
    try {
      const res = await fetch(`/api/my-rides?userId=${id}`)
      const data = await res.json()
      if (res.ok) {
        setRidesAsCaptain(data.ridesAsCaptain)
        setBookings(data.bookings)
      }
    } catch {
      console.error('Failed to fetch rides')
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>

  if (!userId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">RideShare</h1>
            <nav className="flex gap-4">
              <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
            </nav>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600 mb-4">Please login to view your rides.</p>
          <Link href="/" className="btn">Go to Home</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">RideShare</h1>
          <nav className="flex gap-4">
            <Link href="/" className="text-gray-600 hover:text-blue-600">Home</Link>
            <Link href="/create-ride" className="text-gray-600 hover:text-blue-600">Post Ride</Link>
            <Link href="/my-rides" className="text-gray-600 hover:text-blue-600">My Rides</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">My Rides</h2>

        <section className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Rides I&apos;ve Posted</h3>
          {ridesAsCaptain.length === 0 ? (
            <p className="text-gray-500">You haven&apos;t posted any rides yet.</p>
          ) : (
            ridesAsCaptain.map((ride) => (
              <div key={ride.id} className="card mb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{ride.source} → {ride.destination}</p>
                    <p className="text-sm text-gray-600">via: {[ride.source, ...ride.stops, ride.destination].join(' → ')}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-sm ${ride.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {ride.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  {formatTime(ride.departureTime)} • {ride.availableSeats} seats left • ₹{ride.pricePerSeat}
                </p>
                {ride.bookings.length > 0 && (
                  <div className="pt-2 border-t">
                    <p className="text-sm font-medium mb-1">Passengers:</p>
                    {ride.bookings.map((b) => (
                      <p key={b.id} className="text-sm text-gray-600">
                        {b.rider.name} ({b.pickupPoint} → {b.dropPoint})
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
          <Link href="/create-ride" className="btn btn-outline inline-block">Post New Ride</Link>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Rides I&apos;ve Booked</h3>
          {bookings.length === 0 ? (
            <p className="text-gray-500">You haven&apos;t booked any rides yet.</p>
          ) : (
            bookings.map((booking) => (
              <div key={booking.id} className="card mb-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{booking.ride.source} → {booking.ride.destination}</p>
                    <p className="text-sm text-gray-600">
                      My trip: {booking.pickupPoint} → {booking.dropPoint}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded text-sm ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-1">
                  {formatTime(booking.ride.departureTime)} • Captain: {booking.ride.captain.name}
                </p>
                <p className="text-sm text-gray-600">
                  Paid: ₹{booking.ride.pricePerSeat}
                </p>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  )
}
