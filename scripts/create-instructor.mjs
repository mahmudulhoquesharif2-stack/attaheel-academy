// Creates the instructor account once. Nothing is stored in the code.
// PowerShell:
//   $env:INSTRUCTOR_EMAIL="you@example.com"; $env:INSTRUCTOR_PASSWORD="a-long-password"
//   node --env-file=.env scripts/create-instructor.mjs
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const email = process.env.INSTRUCTOR_EMAIL?.trim().toLowerCase()
const password = process.env.INSTRUCTOR_PASSWORD
if (!email || !password || password.length < 12) {
  console.error('Set INSTRUCTOR_EMAIL and INSTRUCTOR_PASSWORD (12+ characters).')
  process.exit(1)
}

const db = new PrismaClient()
if (await db.user.findUnique({ where: { email } })) {
  console.error('This email already exists. Nothing changed.')
} else {
  await db.user.create({
    data: {
      email,
      name: 'At Taheel Instructor',
      password: await bcrypt.hash(password, 12),
      role: 'instructor',
      paymentStatus: 'approved',
    },
  })
  console.log('Instructor account created.')
}
await db.$disconnect()
