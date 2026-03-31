import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const userId = searchParams.get('userId')

  if (!userId) {
    return NextResponse.json({ error: 'Missing userId parameter' }, { status: 400 })
  }

  try {
    const [ridesAsCaptain, bookings] = await Promise.all([
      prisma.ride.findMany({
        where: { captainId: userId },
        include: {
          bookings: {
            where: { status: { in: ['pending', 'confirmed'] } },
            include: { rider: { select: { id: true, name: true, phone: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.booking.findMany({
        where: { riderId: userId, status: { not: 'cancelled' } },
        include: {
          ride: {
            include: { captain: { select: { id: true, name: true, phone: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ])

    return NextResponse.json({ ridesAsCaptain, bookings })
  } catch (error) {
    console.error('Error fetching user rides:', error)
    return NextResponse.json({ error: 'Failed to fetch rides' }, { status: 500 })
  }
}
