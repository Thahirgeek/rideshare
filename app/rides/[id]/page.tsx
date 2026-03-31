'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

interface Ride {
  id: string
  source: string
  destination: string
  stops: string[]
  departureTime: string
  availableSeats: number
  pricePerSeat: number
  status: string
  captain: { id: string; name: string; phone: string }
  bookings: {
    id: string
    pickupPoint: string
    dropPoint: string
    status: string
    rider: { id: string; name: string; phone: string }
  }[]
}

export default function RideDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = params.id as string
  const [ride, setRide] = useState<Ride | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [booking, setBooking] = useState({ pickupPoint: '', dropPoint: '' })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)

  useEffect(() => {
    const fetchRide = async () => {
      try {
        const res = await fetch(`/api/rides/${id}`)
        const data = await res.json()
        if (res.ok) {
          setRide(data)
        } else {
          setError(data.error || 'Ride not found')
        }
      } catch {
        setError('Failed to fetch ride')
      } finally {
        setLoading(false)
      }
    }
    fetchRide()
  }, [id])

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault()
    const userId = localStorage.getItem('userId')
    if (!userId) {
      alert('Please login first')
      return
    }

    setBookingLoading(true)
    try {
      const res = await fetch(`/api/rides/${id}/book`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ riderId: userId, ...booking }),
      })
      const data = await res.json()
      if (res.ok) {
        setBookingSuccess(true)
      } else {
        alert(data.error || 'Failed to book')
      }
    } catch {
      alert('Failed to book')
    } finally {
      setBookingLoading(false)
    }
  }

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  if (loading) return <div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>
  if (error) return <div className="min-h-screen bg-gray-50 flex items-center justify-center text-red-600">{error}</div>
  if (!ride) return null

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
        <button onClick={() => router.back()} className="btn-outline btn mb-4">
          ← Back
        </button>

        <div className="card mb-6">
          <h2 className="text-2xl font-bold mb-4">{ride.source} → {ride.destination}</h2>
          
          <div className="mb-4">
            <p className="text-gray-600">Route:</p>
            <p className="font-medium">{[ride.source, ...ride.stops, ride.destination].join(' → ')}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-gray-600 text-sm">Departure</p>
              <p className="font-medium">{formatTime(ride.departureTime)}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Price per seat</p>
              <p className="font-bold text-blue-600 text-xl">₹{ride.pricePerSeat}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Seats available</p>
              <p className="font-medium">{ride.availableSeats}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Captain</p>
              <p className="font-medium">{ride.captain.name}</p>
            </div>
          </div>

          {ride.bookings.length > 0 && (
            <div className="mt-4 pt-4 border-t">
              <p className="text-gray-600 text-sm mb-2">Current passengers:</p>
              {ride.bookings.map((b) => (
                <p key={b.id} className="text-sm">{b.rider.name}: {b.pickupPoint} → {b.dropPoint}</p>
              ))}
            </div>
          )}
        </div>

        {bookingSuccess ? (
          <div className="card text-center py-8">
            <p className="text-green-600 text-xl font-semibold mb-2">Booking Successful!</p>
            <p className="text-gray-600 mb-4">Your booking is pending confirmation from the captain.</p>
            <button onClick={() => router.push('/my-rides')} className="btn">
              View My Rides
            </button>
          </div>
        ) : (
          <div className="card">
            <h3 className="font-semibold mb-4">Book a Seat</h3>
            <form onSubmit={handleBook} className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Point</label>
                <input
                  type="text"
                  value={booking.pickupPoint}
                  onChange={(e) => setBooking({ ...booking, pickupPoint: e.target.value })}
                  placeholder="Where will you board?"
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Drop Point</label>
                <input
                  type="text"
                  value={booking.dropPoint}
                  onChange={(e) => setBooking({ ...booking, dropPoint: e.target.value })}
                  placeholder="Where will you exit?"
                  className="input"
                  required
                />
              </div>
              <button type="submit" className="btn" disabled={bookingLoading || ride.availableSeats === 0}>
                {bookingLoading ? 'Booking...' : ride.availableSeats === 0 ? 'No Seats Available' : 'Book Seat'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  )
}
