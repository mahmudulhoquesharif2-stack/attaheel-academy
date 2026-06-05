'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { Megaphone, AlertTriangle, Bell, BookOpen, Award, Clock } from 'lucide-react'

interface Announcement {
  id: string
  title: string
  content: string
  type: string
  isActive: boolean
  createdAt: string
}

function getTypeStyles(locale: string) {
  const l = (bn: string, en: string, ar: string) => locale === 'ar' ? ar : locale === 'en' ? en : bn
  return {
    urgent: {
      color: 'text-red-400',
      bg: 'bg-red-500/5',
      border: 'border-red-500/30',
      icon: <AlertTriangle className="w-4 h-4" />,
      label: l('জরুরি', 'Urgent', 'عاجل'),
    },
    general: {
      color: 'text-[#38bdf8]',
      bg: 'bg-[#38bdf8]/5',
      border: 'border-[#38bdf8]/20',
      icon: <Bell className="w-4 h-4" />,
      label: l('সাধারণ', 'General', 'عام'),
    },
    class_update: {
      color: 'text-[#00e6a6]',
      bg: 'bg-[#00e6a6]/5',
      border: 'border-[#00e6a6]/20',
      icon: <BookOpen className="w-4 h-4" />,
      label: l('ক্লাস আপডেট', 'Class Update', 'تحديث الحصة'),
    },
    exam: {
      color: 'text-[#fbbf24]',
      bg: 'bg-[#fbbf24]/5',
      border: 'border-[#fbbf24]/20',
      icon: <Award className="w-4 h-4" />,
      label: l('পরীক্ষা', 'Exam', 'امتحان'),
    },
  }
}

export function Announcements() {
  const { token } = useAuthStore()
  const { t, locale } = useLanguageStore()
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  const TYPE_STYLES = getTypeStyles(locale)

  const allLabel = locale === 'ar' ? 'الكل' : locale === 'en' ? 'All' : 'সব'
  const noAnnouncements = locale === 'ar' ? 'لا توجد إعلانات' : locale === 'en' ? 'No announcements' : 'কোনো ঘোষণা নেই'
  const noTypeAnnouncements = locale === 'ar' ? 'لا توجد إعلانات من هذا النوع' : locale === 'en' ? 'No announcements of this type' : 'এই ধরনের কোনো ঘোষণা নেই'

  const fetchAnnouncements = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/announcements', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        const data = await res.json()
        setAnnouncements(data.announcements || [])
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchAnnouncements()
  }, [fetchAnnouncements])

  const filtered = filter === 'all'
    ? announcements
    : announcements.filter((a) => a.type === filter)

  const formatTime = (dateStr: string) => {
    const d = new Date(dateStr)
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (locale === 'bn') {
      if (minutes < 1) return 'এইমাত্র'
      if (minutes < 60) return `${minutes} মিনিট আগে`
      if (hours < 24) return `${hours} ঘণ্টা আগে`
      if (days < 7) return `${days} দিন আগে`
      return d.toLocaleDateString('bn-BD')
    } else if (locale === 'ar') {
      if (minutes < 1) return 'الآن'
      if (minutes < 60) return `منذ ${minutes} دقيقة`
      if (hours < 24) return `منذ ${hours} ساعة`
      if (days < 7) return `منذ ${days} يوم`
      return d.toLocaleDateString('ar-SA')
    } else {
      if (minutes < 1) return 'Just now'
      if (minutes < 60) return `${minutes}m ago`
      if (hours < 24) return `${hours}h ago`
      if (days < 7) return `${days}d ago`
      return d.toLocaleDateString('en-US')
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">{t.student.announcements}</h2>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all font-['Hind_Siliguri'] min-h-[36px] ${
              filter === 'all'
                ? 'bg-white/[0.12] text-white'
                : 'bg-white/[0.04] text-[#94a3b8] hover:text-white'
            }`}
          >
            {allLabel}
          </button>
          {Object.entries(TYPE_STYLES).map(([key, style]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all font-['Hind_Siliguri'] min-h-[36px] ${
                filter === key
                  ? `${style.bg} ${style.color} border ${style.border}`
                  : 'bg-white/[0.04] text-[#94a3b8] hover:text-white'
              }`}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-white/[0.03] animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
            <Megaphone className="w-8 h-8 text-[#94a3b8]" />
          </div>
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">
            {filter === 'all' ? noAnnouncements : noTypeAnnouncements}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((announcement) => {
            const style = TYPE_STYLES[announcement.type as keyof typeof TYPE_STYLES] || TYPE_STYLES.general
            const isUrgent = announcement.type === 'urgent'

            return (
              <div
                key={announcement.id}
                className={`glass rounded-2xl p-4 sm:p-5 transition-all hover:scale-[1.005] ${
                  isUrgent ? 'border-l-4 border-l-red-500' : ''
                }`}
                style={
                  isUrgent
                    ? { boxShadow: '0 0 30px rgba(239, 68, 68, 0.06)' }
                    : {}
                }
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className={`w-10 h-10 rounded-xl ${style.bg} flex items-center justify-center ${style.color} shrink-0`}>
                    {style.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h4 className="text-white font-bold font-['Hind_Siliguri']">
                        {announcement.title}
                      </h4>
                      <span className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold ${style.bg} ${style.color} border ${style.border} font-['Hind_Siliguri']`}>
                        {style.label}
                      </span>
                    </div>
                    <p className="text-[#94a3b8] text-sm font-['Hind_Siliguri'] leading-relaxed whitespace-pre-wrap">
                      {announcement.content}
                    </p>
                    <div className="flex items-center gap-1 mt-3 text-[#94a3b8]/60 text-xs">
                      <Clock className="w-3 h-3" />
                      <span className="font-['Hind_Siliguri']">{formatTime(announcement.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
