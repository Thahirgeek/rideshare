'use client'

import { useState, Suspense } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

function SearchForm() {
  const router = useRouter()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (from && to) {
      router.push(`/rides?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`)
    }
  }

  return (
    <form onSubmit={handleSearch} className="flex flex-col gap-3 w-full">
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-green-500" />
        <input
          type="text"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          placeholder="Pickup location"
          className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
          required
        />
      </div>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-red-500" />
        <input
          type="text"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder="Drop location"
          className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
          required
        />
      </div>
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 active:scale-95 transition-all duration-150"
      >
        Find Rides →
      </button>
    </form>
  )
}

// Mock dashboard preview card
function DashboardPreview() {
  return (
    <div className="w-full max-w-3xl mx-auto mt-16 relative">
      {/* Glow effect */}
      <div className="absolute -inset-4 bg-gradient-to-b from-gray-200/60 to-transparent rounded-3xl blur-2xl pointer-events-none" />

      <div className="relative bg-white rounded-2xl shadow-2xl shadow-gray-200/80 border border-gray-100 overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gray-900 flex items-center justify-center">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <circle cx="5" cy="5" r="4" stroke="white" strokeWidth="1.5" />
                <path d="M5 2v3l2 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xs font-semibold text-gray-800">RideShare</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="hover:text-gray-700 cursor-pointer">Home</span>
            <span className="hover:text-gray-700 cursor-pointer">My Rides</span>
            <span className="hover:text-gray-700 cursor-pointer">Post Ride</span>
          </div>
        </div>

        {/* Dashboard body */}
        <div className="flex gap-0">
          {/* Sidebar */}
          <div className="w-36 border-r border-gray-100 px-3 py-4 flex flex-col gap-1 shrink-0">
            {[
              { icon: '⊞', label: 'Dashboard', active: true },
              { icon: '→', label: 'Find Ride', active: false },
              { icon: '＋', label: 'Post Ride', active: false },
              { icon: '♡', label: 'Saved', active: false },
            ].map(item => (
              <div
                key={item.label}
                className={`flex items-center gap-2 px-2 py-1.5 rounded-lg cursor-pointer text-xs ${item.active ? 'bg-gray-100 text-gray-900 font-medium' : 'text-gray-400 hover:bg-gray-50'}`}
              >
                <span className="text-sm">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-4">
            <p className="text-xs font-semibold text-gray-800 mb-1">Hey Arjun! 👋</p>
            <p className="text-[10px] text-gray-400 mb-4">Your next ride is ready to book.</p>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { label: 'Rides Taken', value: '14', sub: '/20 this month' },
                { label: 'CO₂ Saved', value: '38', sub: 'kg' },
                { label: 'Active Rides', value: '3', sub: 'nearby' },
              ].map(stat => (
                <div key={stat.label} className="bg-gray-50 rounded-xl px-3 py-2.5">
                  <p className="text-[9px] text-gray-400 mb-0.5 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400 inline-block" />
                    {stat.label}
                  </p>
                  <p className="text-lg font-bold text-gray-800 leading-none">
                    {stat.value}
                    <span className="text-[9px] font-normal text-gray-400 ml-0.5">{stat.sub}</span>
                  </p>
                </div>
              ))}
            </div>

            {/* Recent rides list */}
            <p className="text-[9px] font-semibold text-gray-500 uppercase tracking-widest mb-2">Recent Rides</p>
            <div className="flex flex-col gap-1.5">
              {[
                { from: 'Rasapudipalem', to: 'Vijayawada', time: 'Today 9:00 AM', seats: 2, status: 'available' },
                { from: 'Guntur', to: 'Hyderabad', time: 'Tomorrow 7:30 AM', seats: 3, status: 'available' },
                { from: 'Vijayawada', to: 'Chennai', time: 'Apr 3, 6:00 AM', seats: 1, status: 'filling' },
              ].map((ride, i) => (
                <div key={i} className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-3 py-2 hover:border-gray-200 transition-colors cursor-pointer">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px]">🚗</div>
                    <div>
                      <p className="text-[10px] font-medium text-gray-800">{ride.from} → {ride.to}</p>
                      <p className="text-[9px] text-gray-400">{ride.time} · {ride.seats} seats left</p>
                    </div>
                  </div>
                  <span className={`text-[9px] font-medium px-2 py-0.5 rounded-full ${ride.status === 'available' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-500'}`}>
                    {ride.status === 'available' ? 'Available' : 'Filling up'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel – mini calendar */}
          <div className="w-44 border-l border-gray-100 px-3 py-4 shrink-0 hidden sm:block">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-semibold text-gray-700">March 2026</span>
              <div className="flex gap-1">
                <button className="text-gray-300 hover:text-gray-600 text-xs">‹</button>
                <button className="text-gray-300 hover:text-gray-600 text-xs">›</button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-0.5 mb-2">
              {['S','M','T','W','T','F','S'].map((d, i) => (
                <div key={i} className="text-center text-[8px] text-gray-300 font-medium">{d}</div>
              ))}
              {[...Array(30)].map((_, i) => {
                const day = i + 1
                const isToday = day === 31
                const hasRide = [3, 7, 14, 21, 28].includes(day)
                return (
                  <div
                    key={i}
                    className={`text-center text-[9px] py-0.5 rounded-md cursor-pointer transition-colors
                      ${isToday ? 'bg-gray-900 text-white font-bold' : hasRide ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-400 hover:bg-gray-50'}`}
                  >
                    {day}
                  </div>
                )
              })}
            </div>
            <div className="mt-3">
              <p className="text-[9px] font-semibold text-gray-500 uppercase tracking-widest mb-1.5">Today's Rides</p>
              <div className="flex flex-col gap-1">
                <div className="bg-gray-50 rounded-lg px-2 py-1.5">
                  <p className="text-[9px] font-medium text-gray-700">9:00 AM Pickup</p>
                  <p className="text-[8px] text-gray-400">Rasapudipalem</p>
                </div>
                <div className="bg-blue-50 rounded-lg px-2 py-1.5">
                  <p className="text-[9px] font-medium text-blue-700">2:30 PM Drop</p>
                  <p className="text-[8px] text-blue-400">Vijayawada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const [showLogin, setShowLogin] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [savedUserId, setSavedUserId] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('userId') || ''
    }
    return ''
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone }),
      })
      const user = await res.json()
      setSavedUserId(user.id)
      localStorage.setItem('userId', user.id)
      setShowLogin(false)
    } catch {
      console.error('Login failed')
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f5f3] font-sans">

      {/* Floating Navbar */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
        <header className="bg-white/80 backdrop-blur-md border border-gray-200/60 rounded-2xl shadow-sm shadow-gray-100">
          <div className="px-5 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gray-900 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle cx="6" cy="6" r="5" stroke="white" strokeWidth="1.5" />
                  <path d="M6 3v3l2 1" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-sm font-bold text-gray-900 tracking-tight">RideShare</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              {['Features', 'Pricing', 'About', 'Blog'].map(item => (
                <span key={item} className="text-sm text-gray-500 hover:text-gray-900 cursor-pointer transition-colors">{item}</span>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              {savedUserId ? (
                <span className="text-xs text-green-600 font-medium bg-green-50 px-3 py-1.5 rounded-full">
                  ● Logged in
                </span>
              ) : (
                <button
                  onClick={() => setShowLogin(!showLogin)}
                  className="text-sm text-gray-500 hover:text-gray-900 transition-colors px-3 py-1.5"
                >
                  Sign in
                </button>
              )}
              <Link
                href="/create-ride"
                className="bg-gray-900 text-white text-sm font-semibold px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors"
              >
                Post Ride
              </Link>
            </div>
          </div>
        </header>
      </div>

      {/* Login modal */}
      {showLogin && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-xs">
            <h3 className="text-base font-bold text-gray-900 mb-4">Quick Login</h3>
            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              <input type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent" required />
              <input type="tel" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent" required />
              <button type="submit" className="bg-gray-900 text-white text-sm font-semibold py-3 rounded-xl hover:bg-gray-700 transition-colors">
                Login / Register
              </button>
              <button type="button" onClick={() => setShowLogin(false)} className="text-xs text-gray-400 hover:text-gray-600 text-center">
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Hero */}
      <main className="pt-32 pb-8 px-4 max-w-4xl mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-medium text-blue-600">Live now</span>
            <span className="text-xs text-gray-400">·</span>
            <span className="text-xs text-gray-500">Trusted by thousands of commuters</span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-[1.05] mb-4">
            The Smarter Way<br />
            <span className="text-gray-400">to Share a Ride</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
            Find rides on your route. Split costs with real travelers. One clean dashboard for modern commuters.
          </p>
        </div>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
          <Link
            href="/create-ride"
            className="bg-gray-900 text-white font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-gray-700 active:scale-95 transition-all shadow-lg shadow-gray-900/20"
          >
            Post a Ride
          </Link>
          <Link
            href="/rides"
            className="bg-white text-gray-700 font-semibold text-sm px-6 py-3.5 rounded-xl border border-gray-200 hover:border-gray-300 hover:bg-gray-50 active:scale-95 transition-all shadow-sm"
          >
            Browse Rides →
          </Link>
        </div>

        {/* Search card floating above preview */}
        <div className="relative z-10 mx-auto max-w-sm -mb-6">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/60 border border-gray-100 p-5">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">Find a Ride</p>
            <Suspense fallback={<div className="text-sm text-gray-400">Loading...</div>}>
              <SearchForm />
            </Suspense>
          </div>
        </div>

        {/* Dashboard preview mockup */}
        <DashboardPreview />

        {/* Footer links */}
        <div className="mt-16 text-center">
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <Link href="/my-rides" className="hover:text-gray-700 transition-colors">My Rides</Link>
            <Link href="/create-ride" className="hover:text-gray-700 transition-colors">Post Ride</Link>
            <span className="cursor-pointer hover:text-gray-700 transition-colors">Help</span>
          </div>
          <p className="text-xs text-gray-300 mt-4">© 2026 RideShare · Built with Next.js</p>
        </div>
      </main>
    </div>
  )
}