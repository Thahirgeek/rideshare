'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function CreateRidePage() {
  const router = useRouter()
  const [form, setForm] = useState({
    source: '',
    destination: '',
    stops: '',
    departureTime: '',
    availableSeats: 2,
    pricePerSeat: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const userId = localStorage.getItem('userId')
    if (!userId) {
      alert('Please login first')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/rides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          captainId: userId,
          source: form.source,
          destination: form.destination,
          stops: form.stops ? form.stops.split(',').map(s => s.trim()).filter(Boolean) : [],
          departureTime: form.departureTime,
          availableSeats: form.availableSeats,
          pricePerSeat: form.pricePerSeat,
        }),
      })

      if (res.ok) {
        router.push('/my-rides')
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to create ride')
      }
    } catch {
      setError('Failed to create ride')
    } finally {
      setLoading(false)
    }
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

      <main className="max-w-2xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-6">Post a New Ride</h2>

        <form onSubmit={handleSubmit} className="card flex flex-col gap-4">
          {error && <p className="text-red-600">{error}</p>}

          <div>
            <label className="block text-sm font-medium mb-1">From (Source)</label>
            <input
              type="text"
              value={form.source}
              onChange={(e) => setForm({ ...form, source: e.target.value })}
              placeholder="e.g., Bangalore"
              className="input"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">To (Destination)</label>
            <input
              type="text"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              placeholder="e.g., Mysore"
              className="input"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Intermediate Stops (optional)</label>
            <input
              type="text"
              value={form.stops}
              onChange={(e) => setForm({ ...form, stops: e.target.value })}
              placeholder="e.g., Mandya, Nanjanagud (comma separated)"
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Departure Time</label>
            <input
              type="datetime-local"
              value={form.departureTime}
              onChange={(e) => setForm({ ...form, departureTime: e.target.value })}
              className="input"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Available Seats</label>
              <input
                type="number"
                min="1"
                max="8"
                value={form.availableSeats}
                onChange={(e) => setForm({ ...form, availableSeats: parseInt(e.target.value) })}
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Price per Seat (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.pricePerSeat}
                onChange={(e) => setForm({ ...form, pricePerSeat: e.target.value })}
                placeholder="e.g., 200"
                className="input"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn mt-2" disabled={loading}>
            {loading ? 'Posting...' : 'Post Ride'}
          </button>
        </form>
      </main>
    </div>
  )
}
