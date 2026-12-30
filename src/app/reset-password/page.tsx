'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'

const field = { width: '100%', height: 48, borderRadius: 14, border: '1px solid #c9c2ff', background: '#f4f4fd', color: '#1e1b3a', padding: '0 14px', marginTop: 6 }
const button = { width: '100%', height: 48, borderRadius: 14, border: 0, background: '#4330b8', color: '#fff', fontWeight: 700, marginTop: 20, cursor: 'pointer' }

export default function ResetPasswordPage() {
  const [step, setStep] = useState<'email' | 'code' | 'done'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function send(event: FormEvent, url: string, body: object, next: 'code' | 'done') {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const data = await res.json()
      if (res.ok) setStep(next)
      else setError(data.error)
    } catch {
      setError('No connection. Try again.')
    }
    setBusy(false)
  }

  return (
    <main style={{ minHeight: '100vh', background: '#e7e7f7', color: '#1e1b3a', padding: '48px 16px' }}>
      <div style={{ maxWidth: 420, margin: '0 auto', background: '#fff', borderRadius: 24, padding: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700 }}>Reset password / পাসওয়ার্ড বদলান</h1>

        {step === 'email' && (
          <form onSubmit={(e) => send(e, '/api/auth/forgot', { email }, 'code')}>
            <label style={{ display: 'block', marginTop: 20 }}>
              Email
              <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={field} />
            </label>
            <button disabled={busy} style={button}>Send code / কোড পাঠান</button>
          </form>
        )}

        {step === 'code' && (
          <form onSubmit={(e) => send(e, '/api/auth/reset', { email, code, password }, 'done')}>
            <p style={{ marginTop: 16 }}>If {email} has an account, a 6-digit code is on its way. Check Spam too. / ইমেইলে কোড দেখুন, Spam-ও দেখবেন।</p>
            <label style={{ display: 'block', marginTop: 16 }}>
              Code / কোড
              <input inputMode="numeric" required maxLength={6} autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} style={field} />
            </label>
            <label style={{ display: 'block', marginTop: 16 }}>
              New password / নতুন পাসওয়ার্ড (6+)
              <input type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} style={field} />
            </label>
            <button disabled={busy} style={button}>Change password / পাসওয়ার্ড বদলান</button>
            <button type="button" onClick={() => { setStep('email'); setError('') }} style={{ ...button, background: 'transparent', color: '#4330b8' }}>
              Send a new code / নতুন কোড নিন
            </button>
          </form>
        )}

        {step === 'done' && <p style={{ marginTop: 20 }}>Password changed. Go home and log in. / পাসওয়ার্ড বদলে গেছে, এবার লগইন করুন।</p>}

        {error && <p role="alert" style={{ marginTop: 16, color: '#b00020' }}>{error}</p>}
        <p style={{ marginTop: 20 }}><Link href="/" style={{ color: '#4330b8' }}>← Home</Link></p>
      </div>
    </main>
  )
}
