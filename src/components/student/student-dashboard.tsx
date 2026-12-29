'use client'

import { useState, useEffect } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useNavStore, type StudentTab } from '@/lib/nav-store'
import { useLanguageStore } from '@/lib/i18n'
import { Profile } from './profile'
import { CourseCards } from './course-cards'
import { Calendar } from './calendar'
import { LiveClasses } from './live-classes'
import { Recordings } from '@/components/recordings'
import { Announcements } from './announcements'
import { LearningHistory } from './learning-history'
import {
  User,
  CalendarDays,
  Video,
  Megaphone,
  BookOpen,
  LogOut,
  Bell,
  Menu,
  X,
} from 'lucide-react'

interface SidebarItem { id: StudentTab; labelKey: string; icon: React.ReactNode }

const SIDEBAR_ITEMS: SidebarItem[] = [
  { id: 'profile', labelKey: 'profile', icon: <User className="w-5 h-5" /> },
  { id: 'calendar', labelKey: 'calendar', icon: <CalendarDays className="w-5 h-5" /> },
  { id: 'classes', labelKey: 'liveClasses', icon: <Video className="w-5 h-5" /> },
  { id: 'announcements', labelKey: 'announcements', icon: <Megaphone className="w-5 h-5" /> },
  { id: 'history', labelKey: 'learningHistory', icon: <BookOpen className="w-5 h-5" /> },
]

interface Notification {
  id: string
  title: string
  message: string
  type: string
  isRead: boolean
  createdAt: string
}

export function StudentDashboard() {
  const { user, token, logout } = useAuthStore()
  const { currentStudentTab, setStudentTab, setView } = useNavStore()
  const { t, locale } = useLanguageStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [showNotifications, setShowNotifications] = useState(false)

  useEffect(() => {
    if (!token) return

    const fetchNotifications = async () => {
      try {
        const res = await fetch('/api/notifications', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.ok) {
          const data = await res.json()
          setNotifications(data.notifications || [])
          setUnreadCount(data.unreadCount || 0)
        }
      } catch {
        // silently fail
      }
    }

    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000)
    return () => clearInterval(interval)
  }, [token])

  const markAllRead = async () => {
    if (!token) return
    try {
      await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      })
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
      setUnreadCount(0)
    } catch {
      // silently fail
    }
  }

  const handleLogout = () => {
    logout()
    setView('landing')
  }

  const handleTabClick = (tab: StudentTab) => {
    setStudentTab(tab)
    setSidebarOpen(false)
  }

  const renderContent = () => {
    switch (currentStudentTab) {
      case 'profile':
        return <Profile />
      case 'calendar':
        return <Calendar />
      case 'classes':
        return <><LiveClasses /><Recordings /></>
      case 'announcements':
        return <Announcements />
      case 'history':
        return <LearningHistory />
      default:
        return <Calendar />
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return t.student.goodMorning
    if (hour < 17) return t.student.goodAfternoon
    return t.student.goodEvening
  }

  const getSidebarLabel = (key: string) => {
    return (t.student as Record<string, string>)[key] || key
  }

  return (
    <div className="min-h-screen flex bg-[#090d13] overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 min-h-screen border-r border-white/10 bg-[rgba(9,13,19,0.96)]">
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <img
            src="/logo.png"
            alt="At Taheel"
            className="w-10 h-10 rounded-full"
            style={{ boxShadow: '0 0 20px rgba(0, 230, 166, 0.15)' }}
          />
          <div>
            <h1 className="text-[#00e6a6] font-['Inter'] text-sm font-black tracking-[1.5px]">
              AT TAHEEL
            </h1>
            <p className="text-[#94a3b8] text-[10px] font-['Hind_Siliguri']">
              {locale === 'ar' ? 'الأكاديمية' : locale === 'en' ? 'Academy' : 'একাডেমি'}
            </p>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all font-['Hind_Siliguri'] min-h-[44px] ${
                currentStudentTab === item.id
                  ? 'text-[#07110d] bg-[#00e6a6]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.06]'
              }`}
              style={
                currentStudentTab === item.id
                  ? { boxShadow: '0 0 20px rgba(0, 230, 166, 0.15)' }
                  : {}
              }
            >
              {item.icon}
              {getSidebarLabel(item.labelKey)}
            </button>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-2 mb-2">
            <div className="w-9 h-9 rounded-full bg-[#00e6a6]/20 flex items-center justify-center text-[#00e6a6] font-bold text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-bold truncate font-['Hind_Siliguri']">
                {user?.name}
              </p>
              <p className="text-[#94a3b8] text-[11px] truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors font-['Hind_Siliguri'] min-h-[44px]"
          >
            <LogOut className="w-5 h-5" />
            {t.common.logout}
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[rgba(9,13,19,0.98)] border-r border-white/10 flex flex-col">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="At Taheel"
                  className="w-9 h-9 rounded-full"
                />
                <span className="text-[#00e6a6] font-['Inter'] text-sm font-black tracking-[1.5px]">
                  AT TAHEEL
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-[#94a3b8] hover:text-white min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1">
              {SIDEBAR_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all font-['Hind_Siliguri'] min-h-[44px] ${
                    currentStudentTab === item.id
                      ? 'text-[#07110d] bg-[#00e6a6]'
                      : 'text-[#94a3b8] hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {item.icon}
                  {getSidebarLabel(item.labelKey)}
                </button>
              ))}
            </nav>
            <div className="px-3 py-4 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-red-400 hover:bg-red-500/10 transition-colors font-['Hind_Siliguri'] min-h-[44px]"
              >
                <LogOut className="w-5 h-5" />
                {t.common.logout}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 flex items-center justify-between px-3 sm:px-6 py-3 border-b border-white/10 bg-[rgba(9,13,19,0.9)] backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#94a3b8] hover:text-white transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:block">
              <p className="text-[#94a3b8] text-sm font-['Hind_Siliguri']">
                {getGreeting()} 👋
              </p>
              <p className="text-white font-bold font-['Hind_Siliguri']">
                {user?.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications)
                  if (!showNotifications && unreadCount > 0) markAllRead()
                }}
                className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-[#94a3b8] hover:text-white transition-colors min-w-[44px] min-h-[44px]"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-red-500 text-white text-[10px] font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 max-w-[calc(100vw-2rem)] max-h-96 overflow-y-auto glass rounded-xl p-0 z-50">
                  <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                    <h3 className="text-white font-bold text-sm font-['Hind_Siliguri']">
                      {t.student.notifications}
                    </h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-[#00e6a6] text-xs font-bold"
                      >
                        {t.student.markAllRead}
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-center text-[#94a3b8] text-sm font-['Hind_Siliguri']">
                      {t.student.noNotifications}
                    </div>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {notifications.slice(0, 10).map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 ${
                            n.isRead ? 'opacity-60' : ''
                          }`}
                        >
                          <p className="text-white text-sm font-bold font-['Hind_Siliguri']">
                            {n.title}
                          </p>
                          <p className="text-[#94a3b8] text-xs mt-1 font-['Hind_Siliguri']">
                            {n.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-[#00e6a6]/20 flex items-center justify-center text-[#00e6a6] font-bold text-sm min-w-[44px] min-h-[44px]">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-3 sm:p-6 pb-20 lg:pb-6 overflow-y-auto overflow-x-hidden">
          <CourseCards />
          {renderContent()}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around px-1 py-2 border-t border-white/10 bg-[rgba(9,13,19,0.96)] backdrop-blur-xl safe-area-bottom">
        {SIDEBAR_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabClick(item.id)}
            className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl transition-all min-w-[44px] min-h-[44px] justify-center ${
              currentStudentTab === item.id
                ? 'text-[#00e6a6]'
                : 'text-[#94a3b8]'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-bold font-['Hind_Siliguri']">
              {getSidebarLabel(item.labelKey)}
            </span>
          </button>
        ))}
      </nav>
    </div>
  )
}
