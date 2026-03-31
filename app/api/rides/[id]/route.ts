import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const ride = await prisma.ride.findUnique({
      where: { id },
      include: {
        captain: { select: { id: true, name: true, phone: true } },
        bookings: {
          where: { status: { in: ['pending', 'confirmed'] } },
          include: { rider: { select: { id: true, name: true, phone: true } } },
        },
      },
    })

    if (!ride) {
      return NextResponse.json({ error: 'Ride not found' }, { status: 404 })
    }

    return NextResponse.json(ride)
  } catch (error) {
    console.error('Error fetching ride:', error)
    return NextResponse.json({ error: 'Failed to fetch ride' }, { status: 500 })
  }
}
