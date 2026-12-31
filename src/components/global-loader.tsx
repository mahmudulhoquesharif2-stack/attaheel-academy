'use client'

import { useEffect, useState } from 'react'

export function GlobalLoader() {
  const [busy, setBusy] = useState({ all: 0, write: 0 })
  const [show, setShow] = useState(false)

  useEffect(() => {
    const original = window.fetch
    window.fetch = async (input, init) => {
      const url = input instanceof Request ? input.url : String(input)
      if (!url.includes('/api/') || url.includes('/api/notifications') || url.includes('silent')) return original(input, init)
      const w = (init?.method || 'GET') === 'GET' ? 0 : 1
      setBusy((b) => ({ all: b.all + 1, write: b.write + w }))
      try {
        return await original(input, init)
      } finally {
        setBusy((b) => ({ all: b.all - 1, write: b.write - w }))
      }
    }
    return () => { window.fetch = original }
  }, [])

  const active = busy.all > 0
  useEffect(() => {
    if (!active) return
    const id = setTimeout(() => setShow(true), 250)
    return () => { clearTimeout(id); setShow(false) }
  }, [active])

  if (!show) return null
  return (
    <div role="status" aria-label="Loading" className="fixed inset-0 z-[200] flex items-center justify-center"
      style={busy.write > 0 ? { background: 'rgba(30, 27, 58, 0.25)' } : { pointerEvents: 'none' }}>
      <div className="w-20 h-20 rounded-3xl flex items-center justify-center"
        style={{ background: '#e7e7f7', boxShadow: '0 10px 30px rgba(30, 27, 58, 0.3)' }}>
        <div className="w-10 h-10 rounded-full animate-spin"
          style={{ border: '4px solid #c9c2ff', borderTopColor: '#4330b8' }} />
      </div>
    </div>
  )
}