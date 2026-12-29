import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { createInterface } from 'node:readline/promises'
const db = new PrismaClient()
const rl = createInterface({ input: process.stdin, output: process.stdout })
const email = (await rl.question('Student email: ')).trim().toLowerCase()
rl.close()
const password = 'At-' + (await import('node:crypto')).randomBytes(6).toString('hex')
const r = await db.user.updateMany({
  where: { email, role: 'student' },
  data: { password: await bcrypt.hash(password, 12) },
})
if (r.count === 1) {
  await db.loginAttempt.deleteMany({ where: { email } })
  console.log('Notun password:', password)
} else {
  console.log('Ei email-e student nei')
}
await db.$disconnect()
