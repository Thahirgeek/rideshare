'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'

interface Ride {
  id: string
  source: string
  destination: string
  stops: string[]
  departureTime: string
  availableSeats: number
  pricePerSeat: number
  captain: { id: string; name: string; phone: string }
  bookings: { id: string; pickupPoint: string; dropPoint: string }[]
}

function RideCard({ ride }: { ride: Ride }) {
  const router = useRouter()

  const formatTime = (date: string) => {
    return new Date(date).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  return (
    <div className="card mb-4">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold text-lg">{ride.source} → {ride.destination}</h3>
          <p className="text-gray-600 text-sm">via: {[ride.source, ...ride.stops, ride.destination].join(' → ')}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-600">₹{ride.pricePerSeat}</p>
          <p className="text-sm text-gray-500">per seat</p>
        </div>
      </div>
      <div className="flex justify-between items-center text-sm text-gray-600 mb-3">
        <span>Departure: {formatTime(ride.departureTime)}</span>
        <span>Seats available: {ride.availableSeats}</span>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-sm">Captain: {ride.captain.name}</p>
        <button
          onClick={() => router.push(`/rides/${ride.id}`)}
          className="btn"
        >
          View & Book
        </button>
      </div>
    </div>
  )
}

function RidesList() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const from = searchParams.get('from') || ''
  const to = searchParams.get('to') || ''
  const [rides, setRides] = useState<Ride[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!from || !to) {
      router.push('/')
      return
    }

    const fetchRides = async () => {
      try {
        const res = await fetch(`/api/rides?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`)
        const data = await res.json()
        if (res.ok) {
          setRides(data)
        } else {
          setError(data.error || 'Failed to fetch rides')
        }
      } catch {
        setError('Failed to fetch rides')
      } finally {
        setLoading(false)
      }
    }

    fetchRides()
  }, [from, to, router])

  if (loading) return <div className="text-center py-8">Loading rides...</div>
  if (error) return <div className="text-center py-8 text-red-600">{error}</div>

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Available Rides</h2>
        <button onClick={() => router.push('/')} className="btn-outline btn">
          New Search
        </button>
      </div>

      <p className="text-gray-600 mb-4">
        Showing rides from <strong>{from}</strong> to <strong>{to}</strong>
      </p>

      {rides.length === 0 ? (
        <div className="card text-center py-8">
          <p className="text-gray-600 mb-4">No rides found for this route.</p>
          <Link href="/create-ride" className="btn">Post a Ride</Link>
        </div>
      ) : (
        rides.map((ride) => <RideCard key={ride.id} ride={ride} />)
      )}
    </div>
  )
}

export default function RidesPage() {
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
        <Suspense fallback={<div>Loading...</div>}>
          <RidesList />
        </Suspense>
      </main>
    </div>
  )
}
