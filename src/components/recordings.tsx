'use client'

import { useCallback, useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'

interface Recording { id: string; title: string; videoId: string }

export function Recordings() {
  const { user, token } = useAuthStore()
  const { locale } = useLanguageStore()
  const [list, setList] = useState<Recording[]>([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [open, setOpen] = useState('')
  const l = (bn: string, en: string, ar: string) => (locale === 'ar' ? ar : locale === 'en' ? en : bn)
  const teacher = user?.role === 'instructor'
  const allowed = teacher || user?.paymentStatus === 'approved'

  const load = useCallback(async () => {
    const res = await fetch('/api/recordings', { headers: { Authorization: 'Bearer ' + token } })
    if (res.ok) setList((await res.json()).recordings)
  }, [token])

  useEffect(() => {
    if (token && allowed) load()
  }, [token, allowed, load])

  const add = async () => {
    setError('')
    const res = await fetch('/api/recordings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ title, url }),
    })
    if (!res.ok) return setError((await res.json()).error)
    setTitle('')
    setUrl('')
    load()
  }

  const remove = async (id: string) => {
    if (!window.confirm(l('এই রেকর্ডিং মুছবেন?', 'Delete this recording?', 'حذف التسجيل؟'))) return
    await fetch('/api/recordings/' + id, { method: 'DELETE', headers: { Authorization: 'Bearer ' + token } })
    load()
  }

  if (!allowed) return null

  return (
    <div className="max-w-4xl mx-auto mt-8 space-y-4">
      <h2 className="text-xl font-black">{l('রেকর্ড করা ক্লাস', 'Recorded Classes', 'الحصص المسجلة')}</h2>
      {teacher && (
        <div className="glass rounded-2xl p-4 space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={l('ক্লাসের শিরোনাম', 'Class title', 'عنوان الحصة')} className="w-full px-4 py-3 rounded-xl" />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="YouTube link" className="w-full px-4 py-3 rounded-xl" />
          {error && <p className="text-red-400">{error}</p>}
          <button type="button" onClick={add} className="w-full h-12 rounded-xl font-bold bg-[#00e6a6]">{l('যোগ করুন', 'Add', 'إضافة')}</button>
        </div>
      )}
      {list.length === 0 && <p>{l('এখনো কোনো রেকর্ডিং নেই', 'No recordings yet', 'لا توجد تسجيلات')}</p>}
      {list.map((r) => (
        <div key={r.id} className="glass rounded-2xl p-4">
          <div className="flex items-center justify-between gap-3">
            <button type="button" onClick={() => setOpen(open === r.id ? '' : r.id)} className="font-bold text-left flex-1 min-h-[44px]">▶ {r.title}</button>
            {teacher && <button type="button" onClick={() => remove(r.id)} className="text-red-400 min-h-[44px] px-3">{l('মুছুন', 'Delete', 'حذف')}</button>}
          </div>
          {open === r.id && (
            <iframe className="w-full aspect-video rounded-xl mt-3" src={'https://www.youtube-nocookie.com/embed/' + r.videoId} title={r.title} allow="fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
          )}
        </div>
      ))}
    </div>
  )
}
