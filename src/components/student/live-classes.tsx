'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { Video, Clock, Calendar, ExternalLink, Zap } from 'lucide-react'

interface ZoomClass {
  id: string
  title: string
  date: string
  time: string
  zoomUrl: string
  description: string | null
  isActive: boolean
}

function toBanglaNum(num: number): string {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
  return String(num).replace(/\d/g, (d) => banglaDigits[parseInt(d)])
}

const MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

function isToday(dateStr: string): boolean {
  const d = new Date(dateStr)
  const today = new Date()
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  )
}

function isUpcoming(dateStr: string): boolean {
  const d = new Date(dateStr)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  d.setHours(0, 0, 0, 0)
  return d >= today
}

export function LiveClasses() {
  const { token, user } = useAuthStore()
  const unpaid = user?.paymentStatus !== 'approved'
  const { t, locale } = useLanguageStore()
  const [classes, setClasses] = useState<ZoomClass[]>([])
  const [loading, setLoading] = useState(true)

  const months = locale === 'ar' ? MONTHS_AR : locale === 'en' ? MONTHS_EN : MONTHS_BN

  const todayLabel = locale === 'ar' ? 'اليوم' : locale === 'en' ? 'Today' : 'আজ'
  const refreshLabel = locale === 'ar' ? 'تحديث' : locale === 'en' ? 'Refresh' : 'রিফ্রেশ'
  const noClassesLabel = unpaid ? (locale === 'ar' ? 'انضم إلى الدورة لمشاهدة الحصص' : locale === 'en' ? 'Join a course to see live classes' : 'লাইভ ক্লাস দেখতে কোর্সে ভর্তি হন') : locale === 'ar' ? 'لا توجد حصص مباشرة' : locale === 'en' ? 'No live classes' : 'কোনো লাইভ ক্লাস নেই'
  const noClassesSubLabel = unpaid ? '' : locale === 'ar' ? 'ستظهر هنا عند إضافة الحصص' : locale === 'en' ? 'They will appear here when added by instructor' : 'ইন্সট্রাক্টর ক্লাস যোগ করলে এখানে দেখা যাবে'
  const todayClassesLabel = locale === 'ar' ? 'حصص اليوم' : locale === 'en' ? "Today's Classes" : 'আজকের ক্লাস'
  const upcomingLabel = locale === 'ar' ? 'حصص قادمة' : locale === 'en' ? 'Upcoming Classes' : 'আসন্ন ক্লাস'
  const pastLabel = locale === 'ar' ? 'حصص سابقة' : locale === 'en' ? 'Past Classes' : 'পূর্বের ক্লাস'
  const joinZoomLabel = locale === 'ar' ? 'انضم لزوم' : locale === 'en' ? 'Join Zoom' : 'Join Zoom'

  const fetchClasses = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/zoom', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        const data = await res.json()
        setClasses(data.zoomClasses || [])
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchClasses()
  }, [fetchClasses])

  const todayClasses = classes.filter((c) => isToday(c.date))
  const upcomingClasses = classes.filter((c) => isUpcoming(c.date) && !isToday(c.date))
  const pastClasses = classes.filter((c) => !isUpcoming(c.date) && !isToday(c.date))

  const formatDateNum = (num: number) => locale === 'bn' ? toBanglaNum(num) : String(num)

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr)
    return `${formatDateNum(d.getDate())} ${months[d.getMonth()]} ${formatDateNum(d.getFullYear())}`
  }

  const ClassCard = ({ cls, highlight }: { cls: ZoomClass; highlight?: boolean }) => (
    <div
      className={`glass rounded-2xl p-4 sm:p-5 transition-all hover:scale-[1.01] ${
        highlight ? 'border-[#00e6a6]/30' : ''
      }`}
      style={
        highlight
          ? { boxShadow: '0 0 30px rgba(0, 230, 166, 0.08)' }
          : {}
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {highlight && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#00e6a6]/10 border border-[#00e6a6]/20 text-[#00e6a6] text-[10px] font-bold font-['Hind_Siliguri']">
                <Zap className="w-3 h-3" />
                {todayLabel}
              </span>
            )}
            <h4 className="text-white font-bold text-sm font-['Hind_Siliguri'] truncate">
              {cls.title}
            </h4>
          </div>
          {cls.description && (
            <p className="text-[#94a3b8] text-xs mb-3 font-['Hind_Siliguri'] line-clamp-2">
              {cls.description}
            </p>
          )}
          <div className="flex items-center gap-4 text-xs text-[#94a3b8]">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span className="font-['Hind_Siliguri']">{formatDate(cls.date)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="font-['Inter']">{cls.time}</span>
            </div>
          </div>
        </div>
        <a
          href={cls.zoomUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all hover:-translate-y-0.5 font-['Hind_Siliguri'] min-h-[44px] justify-center"
          style={
            highlight
              ? {
                  background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
                  color: '#07110d',
                  boxShadow: '0 0 20px rgba(0, 230, 166, 0.2)',
                }
              : {
                  background: 'rgba(0, 230, 166, 0.1)',
                  color: '#00e6a6',
                  border: '1px solid rgba(0, 230, 166, 0.2)',
                }
          }
        >
          <Video className="w-3.5 h-3.5" />
          {joinZoomLabel}
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">{t.student.liveClasses}</h2>
        <button
          onClick={fetchClasses}
          className="text-[#94a3b8] hover:text-[#00e6a6] text-xs font-bold transition-colors font-['Hind_Siliguri'] min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          {refreshLabel}
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-white/[0.03] animate-pulse" />
          ))}
        </div>
      ) : classes.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
            <Video className="w-8 h-8 text-[#94a3b8]" />
          </div>
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">
            {noClassesLabel}
          </p>
          <p className="text-[#94a3b8]/60 text-sm mt-1 font-['Hind_Siliguri']">
            {noClassesSubLabel}
          </p>
        </div>
      ) : (
        <>
          {/* Today's Classes */}
          {todayClasses.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#00e6a6] mb-3 flex items-center gap-2 font-['Hind_Siliguri']">
                <Zap className="w-4 h-4" />
                {todayClassesLabel}
              </h3>
              <div className="space-y-3">
                {todayClasses.map((cls) => (
                  <ClassCard key={cls.id} cls={cls} highlight />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Classes */}
          {upcomingClasses.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#38bdf8] mb-3 font-['Hind_Siliguri']">
                {upcomingLabel}
              </h3>
              <div className="space-y-3">
                {upcomingClasses.map((cls) => (
                  <ClassCard key={cls.id} cls={cls} />
                ))}
              </div>
            </div>
          )}

          {/* Past Classes */}
          {pastClasses.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-[#94a3b8] mb-3 font-['Hind_Siliguri']">
                {pastLabel}
              </h3>
              <div className="space-y-3 opacity-60">
                {pastClasses.slice(0, 5).map((cls) => (
                  <ClassCard key={cls.id} cls={cls} />
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
