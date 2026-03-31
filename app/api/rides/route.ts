import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

function normalizeAddress(addr: string): string {
  return addr.trim().toLowerCase()
}

function isRideMatch(ride: { source: string; destination: string; stops: string[] }, from: string, to: string): boolean {
  const route = [ride.source, ...ride.stops, ride.destination].map(normalizeAddress)
  const fromIdx = route.indexOf(normalizeAddress(from))
  const toIdx = route.indexOf(normalizeAddress(to))
  return fromIdx !== -1 && toIdx !== -1 && fromIdx < toIdx
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const from = searchParams.get('from')
  const to = searchParams.get('to')

  if (!from || !to) {
    return NextResponse.json({ error: 'Missing from or to parameter' }, { status: 400 })
  }

  try {
    const rides = await prisma.ride.findMany({
      where: {
        status: 'active',
        departureTime: { gte: new Date() },
        availableSeats: { gt: 0 },
      },
      include: {
        captain: { select: { id: true, name: true, phone: true } },
        bookings: { select: { id: true, pickupPoint: true, dropPoint: true } },
      },
      orderBy: { departureTime: 'asc' },
    })

    const matchingRides = rides
      .filter(ride => isRideMatch(ride, from, to))
      .map(ride => {
        const route = [ride.source, ...ride.stops, ride.destination].map(normalizeAddress)
        const fromIdx = route.indexOf(normalizeAddress(from))
        const toIdx = route.indexOf(normalizeAddress(to))
        return {
          ...ride,
          pickupIndex: fromIdx,
          dropIndex: toIdx,
          stopsCovered: toIdx - fromIdx,
        }
      })
      .sort((a, b) => {
        if (b.stopsCovered !== a.stopsCovered) return b.stopsCovered - a.stopsCovered
        return new Date(a.departureTime).getTime() - new Date(b.departureTime).getTime()
      })

    return NextResponse.json(matchingRides)
  } catch (error) {
    console.error('Error searching rides:', error)
    return NextResponse.json({ error: 'Failed to search rides' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { captainId, source, destination, stops, departureTime, availableSeats, pricePerSeat } = body

    if (!captainId || !source || !destination || !departureTime || !availableSeats || !pricePerSeat) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const ride = await prisma.ride.create({
      data: {
        captainId,
        source,
        destination,
        stops: stops || [],
        departureTime: new Date(departureTime),
        availableSeats,
        pricePerSeat: parseFloat(pricePerSeat),
        status: 'active',
      },
    })

    return NextResponse.json(ride, { status: 201 })
  } catch (error) {
    console.error('Error creating ride:', error)
    return NextResponse.json({ error: 'Failed to create ride' }, { status: 500 })
  }
}
