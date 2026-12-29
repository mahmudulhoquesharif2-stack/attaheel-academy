'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useNavStore } from '@/lib/nav-store'
import { useLanguageStore } from '@/lib/i18n'
import {
  Users, CreditCard, CalendarDays, Video, Megaphone, LogOut, Menu, X,
  Bell, Settings, CheckCircle, XCircle, Clock, Plus, Trash2, UserCheck,
  UserX, Eye, Phone, Mail, BookOpen
} from 'lucide-react'
import { SmsMatch } from './sms-match'
import { Recordings } from '@/components/recordings'

type InstructorTab = 'students' | 'payments' | 'calendar' | 'zoom' | 'announcements' | 'settings'

function TabLabels(locale: string) {
  const l = (bn: string, en: string, ar: string) => locale === 'ar' ? ar : locale === 'en' ? en : bn
  return {
    students: l('শিক্ষার্থী', 'Students', 'الطلاب'),
    payments: l('পেমেন্ট', 'Payments', 'المدفوعات'),
    calendar: l('ক্যালেন্ডার', 'Calendar', 'التقويم'),
    zoom: l('জুম ক্লাস', 'Zoom Classes', 'حصص زوم'),
    announcements: l('ঘোষণা', 'Announcements', 'الإعلانات'),
    settings: l('সেটিংস', 'Settings', 'الإعدادات'),
  }
}

const TAB_ICONS: { id: InstructorTab; icon: React.ReactNode }[] = [
  { id: 'students', icon: <Users className="w-5 h-5" /> },
  { id: 'payments', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'calendar', icon: <CalendarDays className="w-5 h-5" /> },
  { id: 'zoom', icon: <Video className="w-5 h-5" /> },
  { id: 'announcements', icon: <Megaphone className="w-5 h-5" /> },
  { id: 'settings', icon: <Settings className="w-5 h-5" /> },
]

interface StudentUser {
  id: string; name: string; email: string; phone: string | null; whatsapp: string | null;
  paymentStatus: string; createdAt: string; background: string | null
}

interface Payment {
  id: string; userId: string; amount: string; paymentMethod: string;
  transactionId: string; senderNumber: string | null; status: string; plan: string; notes: string | null;
  createdAt: string; user: { name: string; email: string }
}

interface EventItem {
  id: string; title: string; date: string; description: string | null;
  type: string; time: string | null; createdAt: string
}

interface ZoomClassItem {
  id: string; title: string; date: string; time: string; zoomUrl: string;
  description: string | null; isActive: boolean; createdAt: string
}

interface AnnouncementItem {
  id: string; title: string; content: string; type: string;
  isActive: boolean; createdAt: string
}

interface NotificationItem {
  id: string; title: string; message: string; type: string;
  isRead: boolean; createdAt: string
}

export function InstructorDashboard() {
  const { user, token, logout } = useAuthStore()
  const { setView } = useNavStore()
  const { t, locale } = useLanguageStore()
  const [activeTab, setActiveTab] = useState<InstructorTab>('students')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showNotifications, setShowNotifications] = useState(false)

  // Data states
  const [students, setStudents] = useState<StudentUser[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [events, setEvents] = useState<EventItem[]>([])
  const [zoomClasses, setZoomClasses] = useState<ZoomClassItem[]>([])
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([])

  // Filter states
  const [studentFilter, setStudentFilter] = useState<'all' | 'approved' | 'pending' | 'rejected'>('all')
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')

  // Stats
  const [stats, setStats] = useState({ totalStudents: 0, pendingPayments: 0, approvedStudents: 0, pendingStudents: 0 })

  const tabLabels = TabLabels(locale)
  const TABS: { id: InstructorTab; label: string; icon: React.ReactNode }[] = TAB_ICONS.map(ti => ({
    ...ti,
    label: tabLabels[ti.id]
  }))

  const l = (bn: string, en: string, ar: string) => locale === 'ar' ? ar : locale === 'en' ? en : bn

  const headers = token ? { Authorization: `Bearer ${token}` } : {}

  const fetchStudents = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/users', { headers })
      if (res.ok) { const data = await res.json(); setStudents(data.users?.filter((u: StudentUser) => u.role === 'student') || []) }
    } catch { /* silent */ }
  }, [token])

  const fetchPayments = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/payments', { headers })
      if (res.ok) { const data = await res.json(); setPayments(data.payments || []) }
    } catch { /* silent */ }
  }, [token])

  const fetchEvents = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/events', { headers })
      if (res.ok) { const data = await res.json(); setEvents(data.events || []) }
    } catch { /* silent */ }
  }, [token])

  const fetchZoom = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/zoom', { headers })
      if (res.ok) { const data = await res.json(); setZoomClasses(data.zoomClasses || []) }
    } catch { /* silent */ }
  }, [token])

  const fetchAnnouncements = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/announcements', { headers })
      if (res.ok) { const data = await res.json(); setAnnouncements(data.announcements || []) }
    } catch { /* silent */ }
  }, [token])

  const fetchNotifications = useCallback(async () => {
    if (!token) return
    try {
      const res = await fetch('/api/notifications', { headers })
      if (res.ok) { const data = await res.json(); setNotifications(data.notifications || []); setUnreadCount(data.unreadCount || 0) }
    } catch { /* silent */ }
  }, [token])

  useEffect(() => {
    fetchStudents(); fetchPayments(); fetchEvents(); fetchZoom(); fetchAnnouncements(); fetchNotifications()
  }, [fetchStudents, fetchPayments, fetchEvents, fetchZoom, fetchAnnouncements, fetchNotifications])

  useEffect(() => {
    const approved = students.filter(s => s.paymentStatus === 'approved').length
    const pending = students.filter(s => s.paymentStatus === 'pending' || s.paymentStatus === 'none').length
    setStats({
      totalStudents: students.length,
      pendingPayments: payments.filter(p => p.status === 'pending').length,
      approvedStudents: approved,
      pendingStudents: pending,
    })
  }, [students, payments])

  const handleApprovePayment = async (paymentId: string, status: 'approved' | 'rejected') => {
    try {
      const res = await fetch(`/api/payments/${paymentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ status }),
      })
      if (res.ok) {
        fetchPayments(); fetchStudents()
      }
    } catch { /* silent */ }
  }

  const handleLogout = () => { logout(); setView('landing') }

  // --- FORM STATES ---
  const [showEventForm, setShowEventForm] = useState(false)
  const [showZoomForm, setShowZoomForm] = useState(false)
  const [showAnnouncementForm, setShowAnnouncementForm] = useState(false)

  const [eventForm, setEventForm] = useState({ title: '', date: '', description: '', type: 'class', time: '' })
  const [zoomForm, setZoomForm] = useState({ title: '', date: '', time: '', zoomUrl: '', description: '' })
  const [announcementForm, setAnnouncementForm] = useState({ title: '', content: '', type: 'general' })

  const createEvent = async () => {
    try {
      const res = await fetch('/api/events', {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(eventForm),
      })
      if (res.ok) { fetchEvents(); setShowEventForm(false); setEventForm({ title: '', date: '', description: '', type: 'class', time: '' }) }
    } catch { /* silent */ }
  }

  const deleteEvent = async (id: string) => {
    try {
      const res = await fetch(`/api/events/${id}`, { method: 'DELETE', headers })
      if (res.ok) fetchEvents()
    } catch { /* silent */ }
  }

  const createZoom = async () => {
    try {
      const res = await fetch('/api/zoom', {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(zoomForm),
      })
      if (res.ok) { fetchZoom(); setShowZoomForm(false); setZoomForm({ title: '', date: '', time: '', zoomUrl: '', description: '' }) }
    } catch { /* silent */ }
  }

  const deleteZoom = async (id: string) => {
    try {
      const res = await fetch(`/api/zoom/${id}`, { method: 'DELETE', headers })
      if (res.ok) fetchZoom()
    } catch { /* silent */ }
  }

  const createAnnouncement = async () => {
    try {
      const res = await fetch('/api/announcements', {
        method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(announcementForm),
      })
      if (res.ok) { fetchAnnouncements(); setShowAnnouncementForm(false); setAnnouncementForm({ title: '', content: '', type: 'general' }) }
    } catch { /* silent */ }
  }

  const deleteAnnouncement = async (id: string) => {
    try {
      const res = await fetch(`/api/announcements/${id}`, { method: 'DELETE', headers })
      if (res.ok) fetchAnnouncements()
    } catch { /* silent */ }
  }

  const filteredStudents = students.filter(s => {
    if (studentFilter === 'all') return true
    return s.paymentStatus === studentFilter
  })

  const filteredPayments = payments.filter(p => {
    if (paymentFilter === 'all') return true
    return p.status === paymentFilter
  })

  const formatDate = (d: string) => new Date(d).toLocaleDateString(locale === 'ar' ? 'ar-SA' : locale === 'en' ? 'en-US' : 'bn-BD', { year: 'numeric', month: 'short', day: 'numeric' })

  // Input style helper
  const inputCls = "w-full px-4 py-3 rounded-xl bg-[rgba(4,8,13,0.5)] border border-white/10 text-white text-sm font-['Hind_Siliguri'] placeholder-[#64748b] focus:border-[#00e6a6] focus:ring-1 focus:ring-[#00e6a6]/20 outline-none transition-all"
  const btnMint = "px-5 py-2.5 rounded-xl text-sm font-bold text-[#07110d] bg-gradient-to-b from-[#00e6a6] to-[#00c98f] hover:-translate-y-0.5 transition-all font-['Hind_Siliguri'] min-h-[44px]"
  const btnGlass = "px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-all font-['Hind_Siliguri'] min-h-[44px]"
  const cardCls = "bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-5"

  // Status labels
  const statusLabels = {
    approved: l('✓ অনুমোদিত', '✓ Approved', '✓ تمت الموافقة'),
    pending: l('⏳ অপেক্ষমাণ', '⏳ Pending', '⏳ قيد الانتظار'),
    rejected: l('✕ প্রত্যাখ্যাত', '✕ Rejected', '✕ مرفوض'),
    none: l('কোনো পেমেন্ট নেই', 'No Payment', 'لا يوجد دفع'),
    all: l('সব', 'All', 'الكل'),
  }

  const planLabels = {
    madrasha: l('মাদরাসা', 'Madrasha', 'مدرسة دينية'),
    general: l('সাধারণ', 'General', 'عام'),
  }

  // --- RENDER TABS ---
  const renderStudents = () => (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('শিক্ষার্থী তালিকা', 'Student List', 'قائمة الطلاب')}</h2>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'approved', 'pending', 'rejected'] as const).map(f => (
            <button key={f} onClick={() => setStudentFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all font-['Hind_Siliguri'] min-h-[36px] ${
                studentFilter === f ? 'bg-[#00e6a6] text-[#07110d]' : 'bg-white/[0.06] text-[#94a3b8] border border-white/10'
              }`}>
              {statusLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className={cardCls + ' text-center py-12'}>
          <Users className="w-12 h-12 text-[#94a3b8] mx-auto mb-3" />
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">{l('কোনো শিক্ষার্থী নেই', 'No students', 'لا يوجد طلاب')}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredStudents.map(s => (
            <div key={s.id} className={cardCls + ' flex flex-col sm:flex-row sm:items-center justify-between gap-3'}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#00e6a6]/20 flex items-center justify-center text-[#00e6a6] font-bold text-sm shrink-0">
                  {s.name?.charAt(0) || 'U'}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-bold text-sm font-['Hind_Siliguri']">{s.name}</p>
                  <p className="text-[#94a3b8] text-xs truncate">{s.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {s.phone && <span className="flex items-center gap-1 text-xs text-[#94a3b8]"><Phone className="w-3 h-3" />{s.phone}</span>}
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                  s.paymentStatus === 'approved' ? 'bg-[#00e6a6]/20 text-[#00e6a6]' :
                  s.paymentStatus === 'pending' ? 'bg-[#fbbf24]/20 text-[#fbbf24]' :
                  s.paymentStatus === 'rejected' ? 'bg-red-500/20 text-red-400' :
                  'bg-white/[0.06] text-[#94a3b8]'
                }`}>
                  {statusLabels[(s.paymentStatus as keyof typeof statusLabels)] || statusLabels.none}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderPayments = () => (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('পেমেন্ট অনুরোধ', 'Payment Requests', 'طلبات الدفع')}</h2>
        <div className="flex gap-2 flex-wrap">
          {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
            <button key={f} onClick={() => setPaymentFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all font-['Hind_Siliguri'] min-h-[36px] ${
                paymentFilter === f ? 'bg-[#00e6a6] text-[#07110d]' : 'bg-white/[0.06] text-[#94a3b8] border border-white/10'
              }`}>
              {statusLabels[f]}
            </button>
          ))}
        </div>
      </div>

      <SmsMatch payments={payments} onApprove={(id) => handleApprovePayment(id, 'approved')} />

      {filteredPayments.length === 0 ? (
        <div className={cardCls + ' text-center py-12'}>
          <CreditCard className="w-12 h-12 text-[#94a3b8] mx-auto mb-3" />
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">{l('কোনো পেমেন্ট অনুরোধ নেই', 'No payment requests', 'لا توجد طلبات دفع')}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredPayments.map(p => (
            <div key={p.id} className={cardCls}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <p className="text-white font-bold text-sm font-['Hind_Siliguri']">{p.user?.name}</p>
                  <p className="text-[#94a3b8] text-xs flex items-center gap-1"><Mail className="w-3 h-3" /><span className="truncate">{p.user?.email}</span></p>
                </div>
                <span className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${
                  p.status === 'approved' ? 'bg-[#00e6a6]/20 text-[#00e6a6]' :
                  p.status === 'pending' ? 'bg-[#fbbf24]/20 text-[#fbbf24]' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {statusLabels[(p.status as keyof typeof statusLabels)] || statusLabels.pending}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                  <p className="text-[#94a3b8] text-[10px] font-bold">{l('পরিমাণ', 'Amount', 'المبلغ')}</p>
                  <p className="text-white font-bold font-['Hind_Siliguri']">৳{p.amount}</p>
                </div>
                <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                  <p className="text-[#94a3b8] text-[10px] font-bold">{l('মাধ্যম', 'Method', 'الطريقة')}</p>
                  <p className="text-white font-bold font-['Hind_Siliguri'] capitalize">{p.paymentMethod}</p>
                </div>
                <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                  <p className="text-[#94a3b8] text-[10px] font-bold">{l('ট্রানজেকশন ID', 'Transaction ID', 'معرف المعاملة')}</p>
                  <p className="text-white font-bold text-xs break-all">{p.transactionId}</p>
                </div>
                <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                  <p className="text-[#94a3b8] text-[10px] font-bold">{l('প্রেরকের নম্বর', 'Sender Number', 'رقم المرسل')}</p>
                  <p className="text-white font-bold text-xs break-all">{p.senderNumber || '—'}</p>
                </div>
                <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                  <p className="text-[#94a3b8] text-[10px] font-bold">{l('প্ল্যান', 'Plan', 'الخطة')}</p>
                  <p className="text-white font-bold font-['Hind_Siliguri']">{planLabels[(p.plan as keyof typeof planLabels)] || p.plan}</p>
                </div>
              </div>
              {p.status === 'pending' && (
                <div className="flex gap-2 mt-4">
                  <button onClick={() => handleApprovePayment(p.id, 'approved')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-[#07110d] bg-[#00e6a6] hover:-translate-y-0.5 transition-all font-['Hind_Siliguri'] min-h-[44px]">
                    <CheckCircle className="w-4 h-4" /> {l('অনুমোদন', 'Approve', 'موافقة')}
                  </button>
                  <button onClick={() => handleApprovePayment(p.id, 'rejected')}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-all font-['Hind_Siliguri'] min-h-[44px]">
                    <XCircle className="w-4 h-4" /> {l('প্রত্যাখ্যান', 'Reject', 'رفض')}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderCalendar = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('ক্যালেন্ডার ইভেন্ট', 'Calendar Events', 'أحداث التقويم')}</h2>
        <button onClick={() => setShowEventForm(!showEventForm)} className={btnMint}>
          <Plus className="w-4 h-4 inline mr-1" /> {l('নতুন ইভেন্ট', 'New Event', 'فعالية جديدة')}
        </button>
      </div>

      {showEventForm && (
        <div className={cardCls + ' space-y-4'}>
          <h3 className="text-white font-bold font-['Hind_Siliguri']">{l('নতুন ইভেন্ট যোগ করুন', 'Add New Event', 'إضافة فعالية جديدة')}</h3>
          <input className={inputCls} placeholder={l('ইভেন্টের শিরোনাম', 'Event title', 'عنوان الفعالية')} value={eventForm.title} onChange={e => setEventForm({...eventForm, title: e.target.value})} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="date" className={inputCls} value={eventForm.date} onChange={e => setEventForm({...eventForm, date: e.target.value})} />
            <input type="time" className={inputCls} value={eventForm.time} onChange={e => setEventForm({...eventForm, time: e.target.value})} />
          </div>
          <select className={inputCls} value={eventForm.type} onChange={e => setEventForm({...eventForm, type: e.target.value})}>
            <option value="class">{l('ক্লাস', 'Class', 'حصة')}</option>
            <option value="free_class">{l('ফ্রি ক্লাস', 'Free Class', 'حصة مجانية')}</option>
            <option value="exam">{l('পরীক্ষা', 'Exam', 'امتحان')}</option>
            <option value="holiday">{l('ছুটি', 'Holiday', 'عطلة')}</option>
            <option value="event">{l('ইভেন্ট', 'Event', 'فعالية')}</option>
          </select>
          <input className={inputCls} placeholder={l('বিবরণ (ঐচ্ছিক)', 'Description (optional)', 'الوصف (اختياري)')} value={eventForm.description} onChange={e => setEventForm({...eventForm, description: e.target.value})} />
          <div className="flex gap-2">
            <button onClick={createEvent} className={btnMint}>{l('সেভ করুন', 'Save', 'حفظ')}</button>
            <button onClick={() => setShowEventForm(false)} className={btnGlass}>{t.common.cancel}</button>
          </div>
        </div>
      )}

      {events.length === 0 ? (
        <div className={cardCls + ' text-center py-12'}>
          <CalendarDays className="w-12 h-12 text-[#94a3b8] mx-auto mb-3" />
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">{l('কোনো ইভেন্ট নেই', 'No events', 'لا توجد فعاليات')}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {events.map(e => (
            <div key={e.id} className={cardCls + ' flex items-center justify-between gap-3'}>
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                  e.type === 'class' ? 'bg-[#00e6a6]/20 text-[#00e6a6]' :
                  e.type === 'free_class' ? 'bg-[#38bdf8]/20 text-[#38bdf8]' :
                  e.type === 'exam' ? 'bg-[#fbbf24]/20 text-[#fbbf24]' :
                  'bg-white/[0.06] text-[#94a3b8]'
                }`}>
                  {e.type === 'class' ? '📚' : e.type === 'free_class' ? '🎉' : e.type === 'exam' ? '📝' : '📅'}
                </div>
                <div className="min-w-0">
                  <p className="text-white font-bold text-sm font-['Hind_Siliguri'] truncate">{e.title}</p>
                  <p className="text-[#94a3b8] text-xs">{formatDate(e.date)} {e.time ? `• ${e.time}` : ''}</p>
                </div>
              </div>
              <button onClick={() => deleteEvent(e.id)} className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderZoom = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('জুম ক্লাস', 'Zoom Classes', 'حصص زوم')}</h2>
        <button onClick={() => setShowZoomForm(!showZoomForm)} className={btnMint}>
          <Plus className="w-4 h-4 inline mr-1" /> {l('নতুন ক্লাস', 'New Class', 'حصة جديدة')}
        </button>
      </div>

      {showZoomForm && (
        <div className={cardCls + ' space-y-4'}>
          <h3 className="text-white font-bold font-['Hind_Siliguri']">{l('নতুন জুম ক্লাস যোগ করুন', 'Add New Zoom Class', 'إضافة حصة زوم جديدة')}</h3>
          <input className={inputCls} placeholder={l('ক্লাসের শিরোনাম', 'Class title', 'عنوان الحصة')} value={zoomForm.title} onChange={e => setZoomForm({...zoomForm, title: e.target.value})} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="date" className={inputCls} value={zoomForm.date} onChange={e => setZoomForm({...zoomForm, date: e.target.value})} />
            <input type="time" className={inputCls} value={zoomForm.time} onChange={e => setZoomForm({...zoomForm, time: e.target.value})} />
          </div>
          <input className={inputCls} placeholder="Zoom Link (https://zoom.us/j/...)" value={zoomForm.zoomUrl} onChange={e => setZoomForm({...zoomForm, zoomUrl: e.target.value})} />
          <input className={inputCls} placeholder={l('বিবরণ (ঐচ্ছিক)', 'Description (optional)', 'الوصف (اختياري)')} value={zoomForm.description} onChange={e => setZoomForm({...zoomForm, description: e.target.value})} />
          <div className="flex gap-2">
            <button onClick={createZoom} className={btnMint}>{l('সেভ করুন', 'Save', 'حفظ')}</button>
            <button onClick={() => setShowZoomForm(false)} className={btnGlass}>{t.common.cancel}</button>
          </div>
        </div>
      )}

      {zoomClasses.length === 0 ? (
        <div className={cardCls + ' text-center py-12'}>
          <Video className="w-12 h-12 text-[#94a3b8] mx-auto mb-3" />
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">{l('কোনো জুম ক্লাস নেই', 'No zoom classes', 'لا توجد حصص زوم')}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {zoomClasses.map(z => (
            <div key={z.id} className={cardCls}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#00e6a6]/20 flex items-center justify-center text-[#00e6a6] text-lg shrink-0">📹</div>
                  <div className="min-w-0">
                    <p className="text-white font-bold text-sm font-['Hind_Siliguri'] truncate">{z.title}</p>
                    <p className="text-[#94a3b8] text-xs">{formatDate(z.date)} • {z.time}</p>
                    {z.description && <p className="text-[#94a3b8] text-xs mt-1 truncate">{z.description}</p>}
                  </div>
                </div>
                <button onClick={() => deleteZoom(z.id)} className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2 bg-[rgba(4,8,13,0.5)] rounded-xl p-3">
                <span className="text-[#00e6a6] text-xs font-bold break-all">{z.zoomUrl}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderAnnouncements = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('ঘোষণা', 'Announcements', 'الإعلانات')}</h2>
        <button onClick={() => setShowAnnouncementForm(!showAnnouncementForm)} className={btnMint}>
          <Plus className="w-4 h-4 inline mr-1" /> {l('নতুন ঘোষণা', 'New Announcement', 'إعلان جديد')}
        </button>
      </div>

      {showAnnouncementForm && (
        <div className={cardCls + ' space-y-4'}>
          <h3 className="text-white font-bold font-['Hind_Siliguri']">{l('নতুন ঘোষণা পোস্ট করুন', 'Post New Announcement', 'نشر إعلان جديد')}</h3>
          <input className={inputCls} placeholder={l('ঘোষণার শিরোনাম', 'Announcement title', 'عنوان الإعلان')} value={announcementForm.title} onChange={e => setAnnouncementForm({...announcementForm, title: e.target.value})} />
          <textarea className={inputCls + ' min-h-[100px]'} placeholder={l('ঘোষণার বিস্তারিত', 'Announcement details', 'تفاصيل الإعلان')} value={announcementForm.content} onChange={e => setAnnouncementForm({...announcementForm, content: e.target.value})} />
          <select className={inputCls} value={announcementForm.type} onChange={e => setAnnouncementForm({...announcementForm, type: e.target.value})}>
            <option value="general">{l('সাধারণ', 'General', 'عام')}</option>
            <option value="urgent">{l('জরুরি', 'Urgent', 'عاجل')}</option>
            <option value="class_update">{l('ক্লাস আপডেট', 'Class Update', 'تحديث الحصة')}</option>
            <option value="exam">{l('পরীক্ষা', 'Exam', 'امتحان')}</option>
          </select>
          <div className="flex gap-2">
            <button onClick={createAnnouncement} className={btnMint}>{l('পোস্ট করুন', 'Post', 'نشر')}</button>
            <button onClick={() => setShowAnnouncementForm(false)} className={btnGlass}>{t.common.cancel}</button>
          </div>
        </div>
      )}

      {announcements.length === 0 ? (
        <div className={cardCls + ' text-center py-12'}>
          <Megaphone className="w-12 h-12 text-[#94a3b8] mx-auto mb-3" />
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">{l('কোনো ঘোষণা নেই', 'No announcements', 'لا توجد إعلانات')}</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {announcements.map(a => (
            <div key={a.id} className={cardCls}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                    a.type === 'urgent' ? 'bg-red-500/20' :
                    a.type === 'class_update' ? 'bg-[#38bdf8]/20' :
                    a.type === 'exam' ? 'bg-[#fbbf24]/20' :
                    'bg-white/[0.06]'
                  }`}>
                    {a.type === 'urgent' ? '🔴' : a.type === 'class_update' ? '📘' : a.type === 'exam' ? '📝' : '📢'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-bold text-sm font-['Hind_Siliguri']">{a.title}</p>
                    <p className="text-[#94a3b8] text-xs mt-1 line-clamp-3">{a.content}</p>
                    <p className="text-[#64748b] text-[10px] mt-1">{formatDate(a.createdAt)}</p>
                  </div>
                </div>
                <button onClick={() => deleteAnnouncement(a.id)} className="text-red-400 hover:bg-red-500/10 p-2 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )

  const renderSettings = () => (
    <div className="space-y-5">
      <h2 className="text-xl font-black text-white font-['Hind_Siliguri']">{l('সেটিংস', 'Settings', 'الإعدادات')}</h2>
      <div className={cardCls}>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#00e6a6]/30 shrink-0" style={{boxShadow: '0 0 20px rgba(0,230,166,0.15)'}}>
            <img src="/instructor.jpg" alt="Instructor" className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold font-['Hind_Siliguri']">{user?.name}</p>
            <p className="text-[#94a3b8] text-sm truncate">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#00e6a6]/20 text-[#00e6a6]">{l('ইন্সট্রাক্টর', 'Instructor', 'معلم')}</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-4">
            <p className="text-[#94a3b8] text-xs font-bold mb-1">{l('একাডেমি ইমেইল', 'Academy Email', 'بريد الأكاديمية')}</p>
            <p className="text-white font-bold text-sm">attaheelacademy@gmail.com</p>
          </div>
          <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-4">
            <p className="text-[#94a3b8] text-xs font-bold mb-1">{l('প্ল্যাটফর্ম ভার্সন', 'Platform Version', 'إصدار المنصة')}</p>
            <p className="text-white font-bold text-sm">At Taheel Academy v1.0 MVP</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'students': return renderStudents()
      case 'payments': return renderPayments()
      case 'calendar': return renderCalendar()
      case 'zoom': return <>{renderZoom()}<Recordings /></>
      case 'announcements': return renderAnnouncements()
      case 'settings': return renderSettings()
      default: return renderStudents()
    }
  }

  return (
    <div className="min-h-screen flex bg-[#090d13] overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-white/10 bg-[rgba(9,13,19,0.96)]">
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <img src="/logo.png" alt="At Taheel" className="w-10 h-10 rounded-full" style={{boxShadow: '0 0 20px rgba(0,230,166,0.15)'}} />
          <div>
            <h1 className="text-[#00e6a6] font-['Inter'] text-sm font-black tracking-[1.5px]">AT TAHEEL</h1>
            <p className="text-[#fbbf24] text-[10px] font-bold font-['Hind_Siliguri']">{t.instructor.panel}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="px-4 py-4 border-b border-white/10">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3 text-center">
              <p className="text-[#00e6a6] text-lg font-black">{stats.totalStudents}</p>
              <p className="text-[#94a3b8] text-[10px] font-bold font-['Hind_Siliguri']">{l('মোট শিক্ষার্থী', 'Total Students', 'إجمالي الطلاب')}</p>
            </div>
            <div className="bg-[rgba(4,8,13,0.5)] rounded-xl p-3 text-center">
              <p className="text-[#fbbf24] text-lg font-black">{stats.pendingPayments}</p>
              <p className="text-[#94a3b8] text-[10px] font-bold font-['Hind_Siliguri']">{l('পেমেন্ট অপেক্ষমাণ', 'Pending Payments', 'مدفوعات معلقة')}</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {TABS.map(item => (
            <button key={item.id} onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all font-['Hind_Siliguri'] min-h-[44px] ${
                activeTab === item.id ? 'text-[#07110d] bg-[#00e6a6]' : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.06]'
              }`}
              style={activeTab === item.id ? {boxShadow: '0 0 20px rgba(0,230,166,0.15)'} : {}}>
              {item.icon}{item.label}
            </button>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/10">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors font-['Hind_Siliguri'] min-h-[44px]">
            <LogOut className="w-5 h-5" />{t.common.logout}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[rgba(9,13,19,0.98)] border-r border-white/10 flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="At Taheel" className="w-9 h-9 rounded-full" />
                <span className="text-[#00e6a6] font-['Inter'] text-sm font-black tracking-[1.5px]">AT TAHEEL</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-[#94a3b8] hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1">
              {TABS.map(item => (
                <button key={item.id} onClick={() => { setActiveTab(item.id); setSidebarOpen(false) }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all font-['Hind_Siliguri'] min-h-[44px] ${
                    activeTab === item.id ? 'text-[#07110d] bg-[#00e6a6]' : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.06]'
                  }`}>
                  {item.icon}{item.label}
                </button>
              ))}
            </nav>
            <div className="px-3 py-4 border-t border-white/10">
              <button onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors font-['Hind_Siliguri'] min-h-[44px]">
                <LogOut className="w-5 h-5" />{t.common.logout}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        <header className="sticky top-0 z-40 flex items-center justify-between px-3 sm:px-6 py-3 border-b border-white/10 bg-[rgba(9,13,19,0.9)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-[#94a3b8] hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"><Menu className="w-6 h-6" /></button>
            <div className="hidden sm:block">
              <p className="text-[#fbbf24] text-xs font-bold font-['Hind_Siliguri']">{t.instructor.panel}</p>
              <p className="text-white font-bold font-['Hind_Siliguri']">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-[#94a3b8] hover:text-white transition-colors min-w-[44px] min-h-[44px]">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">{unreadCount > 9 ? '9+' : unreadCount}</span>}
              </button>
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[#fbbf24]/30 min-w-[44px] min-h-[44px]">
              <img src="/instructor.jpg" alt="Instructor" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        <main className="flex-1 p-3 sm:p-6 pb-20 lg:pb-6 overflow-y-auto overflow-x-hidden">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-1 py-2 border-t border-white/10 bg-[rgba(9,13,19,0.96)] backdrop-blur-xl safe-area-bottom">
        {TABS.slice(0, 5).map(item => (
          <button key={item.id} onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all min-w-[44px] min-h-[44px] justify-center ${
              activeTab === item.id ? 'text-[#00e6a6]' : 'text-[#94a3b8]'
            }`}>
            {item.icon}
            <span className="text-[9px] font-bold font-['Hind_Siliguri']">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
