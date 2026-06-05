import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword } from '@/lib/auth'

export async function POST() {
  try {
    const existingInstructor = await db.user.findUnique({
      where: { email: 'attaheelacademy@gmail.com' },
    })

    if (existingInstructor) {
      return NextResponse.json(
        { message: 'Instructor account already exists', user: { id: existingInstructor.id, email: existingInstructor.email, role: existingInstructor.role } },
        { status: 200 }
      )
    }

    const hashedPassword = await hashPassword('admin123')

    const instructor = await db.user.create({
      data: {
        email: 'attaheelacademy@gmail.com',
        name: 'At Taheel Instructor',
        password: hashedPassword,
        role: 'instructor',
        paymentStatus: 'approved',
        isActive: true,
      },
    })

    return NextResponse.json(
      {
        message: 'Instructor account created successfully',
        user: {
          id: instructor.id,
          name: instructor.name,
          email: instructor.email,
          role: instructor.role,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
