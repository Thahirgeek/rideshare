import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  try {
    const body = await request.json()
    const { riderId, pickupPoint, dropPoint } = body

    if (!riderId || !pickupPoint || !dropPoint) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const ride = await prisma.ride.findUnique({
      where: { id },
      include: { bookings: true },
    })

    if (!ride) {
      return NextResponse.json({ error: 'Ride not found' }, { status: 404 })
    }

    if (ride.availableSeats <= 0) {
      return NextResponse.json({ error: 'No seats available' }, { status: 400 })
    }

    const existingBooking = ride.bookings.find(
      b => b.riderId === riderId && b.status !== 'cancelled'
    )

    if (existingBooking) {
      return NextResponse.json({ error: 'You have already booked this ride' }, { status: 400 })
    }

    const booking = await prisma.booking.create({
      data: {
        rideId: id,
        riderId,
        pickupPoint,
        dropPoint,
        status: 'pending',
      },
      include: {
        rider: { select: { id: true, name: true, phone: true } },
      },
    })

    await prisma.ride.update({
      where: { id },
      data: { availableSeats: ride.availableSeats - 1 },
    })

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('Error booking ride:', error)
    return NextResponse.json({ error: 'Failed to book ride' }, { status: 500 })
  }
}
