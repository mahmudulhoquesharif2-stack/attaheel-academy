'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { ChevronLeft, ChevronRight, Clock, BookOpen, Award, Star } from 'lucide-react'

interface Event {
  id: string
  title: string
  date: string
  description: string | null
  type: string
  time: string | null
}

function getEventStyles(locale: string) {
  const l = (bn: string, en: string, ar: string) => locale === 'ar' ? ar : locale === 'en' ? en : bn
  return {
    class: {
      color: 'text-[#00e6a6]',
      bg: 'bg-[#00e6a6]/10',
      border: 'border-[#00e6a6]/20',
      icon: <BookOpen className="w-4 h-4" />,
      label: l('কোর্স ক্লাস', 'Course Class', 'حصة الدورة'),
    },
    free_class: {
      color: 'text-[#38bdf8]',
      bg: 'bg-[#38bdf8]/10',
      border: 'border-[#38bdf8]/20',
      icon: <Star className="w-4 h-4" />,
      label: l('ফ্রি ক্লাস', 'Free Class', 'حصة مجانية'),
    },
    exam: {
      color: 'text-[#fbbf24]',
      bg: 'bg-[#fbbf24]/10',
      border: 'border-[#fbbf24]/20',
      icon: <Award className="w-4 h-4" />,
      label: l('পরীক্ষা', 'Exam', 'امتحان'),
    },
    holiday: {
      color: 'text-[#94a3b8]',
      bg: 'bg-white/[0.04]',
      border: 'border-white/10',
      icon: <Clock className="w-4 h-4" />,
      label: l('ছুটি', 'Holiday', 'عطلة'),
    },
    event: {
      color: 'text-[#a78bfa]',
      bg: 'bg-[#a78bfa]/10',
      border: 'border-[#a78bfa]/20',
      icon: <Star className="w-4 h-4" />,
      label: l('ইভেন্ট', 'Event', 'فعالية'),
    },
  }
}

const DAYS_BN = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি']
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const DAYS_AR = ['أحد', 'إثن', 'ثلا', 'أربع', 'خمي', 'جمع', 'سبت']

const MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

function toBanglaNum(num: number): string {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
  return String(num).replace(/\d/g, (d) => banglaDigits[parseInt(d)])
}

function getDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function isToday(date: Date): boolean {
  const today = new Date()
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  )
}

export function Calendar() {
  const { token } = useAuthStore()
  const { t, locale } = useLanguageStore()
  const [events, setEvents] = useState<Event[]>([])
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [loading, setLoading] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  const EVENT_STYLES = getEventStyles(locale)

  const days = locale === 'ar' ? DAYS_AR : locale === 'en' ? DAYS_EN : DAYS_BN
  const months = locale === 'ar' ? MONTHS_AR : locale === 'en' ? MONTHS_EN : MONTHS_BN
  const todayLabel = locale === 'ar' ? 'اليوم' : locale === 'en' ? 'Today' : 'আজ'
  const noEventsLabel = locale === 'ar' ? 'لا توجد فعاليات في هذا اليوم' : locale === 'en' ? 'No events on this day' : 'এই দিনে কোনো ইভেন্ট নেই'

  const fetchEvents = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/events', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        const data = await res.json()
        setEvents(data.events || [])
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false)
    }
  }, [token])

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents])

  // Generate date range: 7 days before today to 30 days after
  const generateDates = () => {
    const dates: Date[] = []
    const today = new Date()
    for (let i = -7; i <= 30; i++) {
      const d = new Date(today)
      d.setDate(today.getDate() + i)
      dates.push(d)
    }
    return dates
  }

  const dates = generateDates()

  // Scroll to today on mount
  useEffect(() => {
    setTimeout(() => {
      if (scrollRef.current) {
        const todayEl = scrollRef.current.querySelector('[data-today="true"]')
        if (todayEl) {
          todayEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
        }
      }
    }, 100)
  }, [])

  // Group events by date
  const eventsByDate = events.reduce<Record<string, Event[]>>((acc, event) => {
    const dateKey = getDateKey(new Date(event.date))
    if (!acc[dateKey]) acc[dateKey] = []
    acc[dateKey].push(event)
    return acc
  }, {})

  const selectedDateKey = getDateKey(selectedDate)
  const selectedEvents = eventsByDate[selectedDateKey] || []

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' })
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' })
    }
  }

  const formatDateNum = (num: number) => locale === 'bn' ? toBanglaNum(num) : String(num)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">{t.student.calendar}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={scrollLeft}
            className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors min-w-[44px] min-h-[44px]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={scrollRight}
            className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors min-w-[44px] min-h-[44px]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Date Timeline */}
      <div className="glass rounded-2xl p-3 sm:p-4">
        <div
          ref={scrollRef}
          className="calendar-scroll"
        >
          {dates.map((date) => {
            const dateKey = getDateKey(date)
            const today = isToday(date)
            const isSelected = dateKey === selectedDateKey
            const hasEvents = (eventsByDate[dateKey] || []).length > 0

            return (
              <button
                key={dateKey}
                data-today={today || undefined}
                onClick={() => setSelectedDate(date)}
                className={`shrink-0 w-14 sm:w-[72px] py-3 rounded-xl flex flex-col items-center gap-1 transition-all scroll-snap-align-start ${
                  isSelected
                    ? today
                      ? 'bg-[#00e6a6] text-[#07110d]'
                      : 'bg-white/[0.12] text-white border border-[#00e6a6]/40'
                    : today
                      ? 'bg-[#00e6a6]/10 text-[#00e6a6] border border-[#00e6a6]/20'
                      : 'bg-white/[0.03] text-[#94a3b8] hover:bg-white/[0.06] hover:text-white border border-transparent'
                }`}
                style={
                  isSelected && today
                    ? { boxShadow: '0 0 24px rgba(0, 230, 166, 0.2)' }
                    : {}
                }
              >
                <span className="text-[10px] font-bold font-['Hind_Siliguri']">
                  {days[date.getDay()]}
                </span>
                <span className="text-lg font-black font-['Inter']">
                  {formatDateNum(date.getDate())}
                </span>
                <span className="text-[9px] font-['Hind_Siliguri']">
                  {months[date.getMonth()].slice(0, 3)}
                </span>
                {hasEvents && (
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    isSelected && today
                      ? 'bg-[#07110d]'
                      : isSelected
                        ? 'bg-[#00e6a6]'
                        : 'bg-[#00e6a6]/60'
                  }`} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Date Info */}
      <div className="glass rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white font-['Hind_Siliguri']">
            {days[selectedDate.getDay()]}, {formatDateNum(selectedDate.getDate())} {months[selectedDate.getMonth()]} {formatDateNum(selectedDate.getFullYear())}
          </h3>
          {isToday(selectedDate) && (
            <span className="px-3 py-1 rounded-full bg-[#00e6a6]/10 border border-[#00e6a6]/20 text-[#00e6a6] text-xs font-bold font-['Hind_Siliguri']">
              {todayLabel}
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 rounded-xl bg-white/[0.03] animate-pulse" />
            ))}
          </div>
        ) : selectedEvents.length > 0 ? (
          <div className="space-y-3">
            {selectedEvents.map((event) => {
              const style = EVENT_STYLES[event.type as keyof typeof EVENT_STYLES] || EVENT_STYLES.event
              return (
                <div
                  key={event.id}
                  className={`flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border ${style.bg} ${style.border} transition-all hover:scale-[1.01]`}
                >
                  <div className={`w-10 h-10 rounded-xl ${style.bg} flex items-center justify-center ${style.color} shrink-0`}>
                    {style.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white font-bold text-sm font-['Hind_Siliguri'] truncate">
                        {event.title}
                      </h4>
                      <span className={`shrink-0 px-2 py-0.5 rounded-md text-[10px] font-bold ${style.bg} ${style.color} font-['Hind_Siliguri']`}>
                        {style.label}
                      </span>
                    </div>
                    {event.description && (
                      <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri'] line-clamp-2">
                        {event.description}
                      </p>
                    )}
                    {event.time && (
                      <div className="flex items-center gap-1 text-[#94a3b8] text-xs">
                        <Clock className="w-3 h-3" />
                        <span className="font-['Inter']">{event.time}</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-[#94a3b8]" />
            </div>
            <p className="text-[#94a3b8] font-['Hind_Siliguri']">
              {noEventsLabel}
            </p>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 sm:gap-4 flex-wrap px-1">
        {Object.entries(EVENT_STYLES).map(([key, style]) => (
          <div key={key} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-full ${style.bg} border ${style.border}`} />
            <span className="text-[#94a3b8] text-xs font-['Hind_Siliguri']">{style.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
