'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import {
  BookOpen,
  Award,
  FileText,
  TrendingUp,
  Star,
  Clock,
  Calendar,
} from 'lucide-react'

interface LearningEvent {
  id: string
  title: string
  description: string | null
  date: string
  type: string
  createdAt: string
}

function getEventStyles(locale: string) {
  const l = (bn: string, en: string, ar: string) => locale === 'ar' ? ar : locale === 'en' ? en : bn
  return {
    class_completed: {
      color: 'text-[#00e6a6]',
      bg: 'bg-[#00e6a6]/10',
      icon: <BookOpen className="w-5 h-5" />,
      label: l('ক্লাস সম্পন্ন', 'Class Completed', 'حصة مكتملة'),
    },
    level_started: {
      color: 'text-[#38bdf8]',
      bg: 'bg-[#38bdf8]/10',
      icon: <TrendingUp className="w-5 h-5" />,
      label: l('লেভেল শুরু', 'Level Started', 'بداية المستوى'),
    },
    practice: {
      color: 'text-[#a78bfa]',
      bg: 'bg-[#a78bfa]/10',
      icon: <FileText className="w-5 h-5" />,
      label: l('প্র্যাকটিস শিট', 'Practice Sheet', 'ورقة تدريب'),
    },
    assessment: {
      color: 'text-[#fbbf24]',
      bg: 'bg-[#fbbf24]/10',
      icon: <Award className="w-5 h-5" />,
      label: l('মূল্যায়ন পরীক্ষা', 'Assessment Exam', 'امتحان تقييم'),
    },
    milestone: {
      color: 'text-[#f59e0b]',
      bg: 'bg-[#f59e0b]/10',
      icon: <Star className="w-5 h-5" />,
      label: l('মাইলস্টোন', 'Milestone', 'معلم'),
    },
  }
}

const MONTHS_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

function toBanglaNum(num: number): string {
  const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
  return String(num).replace(/\d/g, (d) => banglaDigits[parseInt(d)])
}

export function LearningHistory() {
  const { token } = useAuthStore()
  const { t, locale } = useLanguageStore()
  const [events, setEvents] = useState<LearningEvent[]>([])
  const [loading, setLoading] = useState(true)

  const EVENT_STYLES = getEventStyles(locale)
  const months = locale === 'ar' ? MONTHS_AR : locale === 'en' ? MONTHS_EN : MONTHS_BN

  const refreshLabel = locale === 'ar' ? 'تحديث' : locale === 'en' ? 'Refresh' : 'রিফ্রেশ'
  const noEventsLabel = locale === 'ar' ? 'لا توجد أنشطة تعليمية بعد' : locale === 'en' ? 'No learning activities yet' : 'এখনো কোনো শিক্ষা কার্যক্রম নেই'
  const noEventsSubLabel = locale === 'ar' ? 'سيظهر تقدمك هنا عند بدء الحصص' : locale === 'en' ? 'Your progress will appear here when classes start' : 'ক্লাস শুরু হলে আপনার অগ্রগতি এখানে দেখা যাবে'

  const statsLabels = {
    classCompleted: locale === 'ar' ? 'حصة مكتملة' : locale === 'en' ? 'Classes' : 'ক্লাস সম্পন্ন',
    assessment: locale === 'ar' ? 'تقييم' : locale === 'en' ? 'Assessments' : 'মূল্যায়ন',
    practice: locale === 'ar' ? 'تدريب' : locale === 'en' ? 'Practice' : 'প্র্যাকটিস',
    milestone: locale === 'ar' ? 'معلم' : locale === 'en' ? 'Milestones' : 'মাইলস্টোন',
  }

  const fetchEvents = useCallback(async () => {
    if (!token) return
    setLoading(true)
    try {
      const res = await fetch('/api/learning', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        const data = await res.json()
        setEvents(data.learningEvents || [])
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

  // Group events by month
  const groupedEvents = events.reduce<Record<string, LearningEvent[]>>((acc, event) => {
    const d = new Date(event.date)
    const key = `${d.getFullYear()}-${d.getMonth()}`
    if (!acc[key]) acc[key] = []
    acc[key].push(event)
    return acc
  }, {})

  // Stats
  const totalClasses = events.filter((e) => e.type === 'class_completed').length
  const totalAssessments = events.filter((e) => e.type === 'assessment').length
  const totalPractice = events.filter((e) => e.type === 'practice').length
  const totalMilestones = events.filter((e) => e.type === 'milestone').length

  const formatDateNum = (num: number) => locale === 'bn' ? toBanglaNum(num) : String(num)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">{t.student.learningHistory}</h2>
        <button
          onClick={fetchEvents}
          className="text-[#94a3b8] hover:text-[#00e6a6] text-xs font-bold transition-colors font-['Hind_Siliguri'] min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          {refreshLabel}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: statsLabels.classCompleted, value: totalClasses, color: 'text-[#00e6a6]', bg: 'bg-[#00e6a6]/10' },
          { label: statsLabels.assessment, value: totalAssessments, color: 'text-[#fbbf24]', bg: 'bg-[#fbbf24]/10' },
          { label: statsLabels.practice, value: totalPractice, color: 'text-[#a78bfa]', bg: 'bg-[#a78bfa]/10' },
          { label: statsLabels.milestone, value: totalMilestones, color: 'text-[#f59e0b]', bg: 'bg-[#f59e0b]/10' },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-xl p-4 text-center">
            <p className={`text-2xl font-black font-['Inter'] ${stat.color}`}>
              {formatDateNum(stat.value)}
            </p>
            <p className="text-[#94a3b8] text-xs mt-1 font-['Hind_Siliguri']">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-xl bg-white/[0.03] animate-pulse" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-[#94a3b8]" />
          </div>
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">
            {noEventsLabel}
          </p>
          <p className="text-[#94a3b8]/60 text-sm mt-1 font-['Hind_Siliguri']">
            {noEventsSubLabel}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groupedEvents)
            .sort(([a], [b]) => b.localeCompare(a))
            .map(([monthKey, monthEvents]) => {
              const [year, month] = monthKey.split('-').map(Number)
              return (
                <div key={monthKey}>
                  {/* Month Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#00e6a6]/10 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-[#00e6a6]" />
                    </div>
                    <h3 className="text-sm font-bold text-[#00e6a6] font-['Hind_Siliguri']">
                      {months[month]} {formatDateNum(year)}
                    </h3>
                    <div className="flex-1 h-px bg-white/5" />
                  </div>

                  {/* Events */}
                  <div className="space-y-2 pl-2 sm:pl-4 border-l-2 border-white/5 ml-4">
                    {monthEvents.map((event) => {
                      const style = EVENT_STYLES[event.type as keyof typeof EVENT_STYLES] || EVENT_STYLES.class_completed
                      const eventDate = new Date(event.date)

                      return (
                        <div
                          key={event.id}
                          className="glass rounded-xl p-3 sm:p-4 sm:ml-4 transition-all hover:scale-[1.005]"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-9 h-9 rounded-lg ${style.bg} flex items-center justify-center ${style.color} shrink-0`}>
                              {style.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h4 className="text-white font-bold text-sm font-['Hind_Siliguri']">
                                  {event.title}
                                </h4>
                                <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${style.bg} ${style.color} font-['Hind_Siliguri']`}>
                                  {style.label}
                                </span>
                              </div>
                              {event.description && (
                                <p className="text-[#94a3b8] text-xs font-['Hind_Siliguri']">
                                  {event.description}
                                </p>
                              )}
                              <div className="flex items-center gap-1 mt-2 text-[#94a3b8]/60 text-xs">
                                <Clock className="w-3 h-3" />
                                <span className="font-['Hind_Siliguri']">
                                  {formatDateNum(eventDate.getDate())} {months[eventDate.getMonth()].slice(0, 3)} {formatDateNum(eventDate.getFullYear())}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
        </div>
      )}
    </div>
  )
}
