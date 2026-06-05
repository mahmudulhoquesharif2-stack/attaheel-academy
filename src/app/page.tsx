'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useNavStore } from '@/lib/nav-store'
import { initLocale, useLanguageStore } from '@/lib/i18n'

// Landing page components
import { Navbar } from '@/components/landing/navbar'
import { Particles } from '@/components/landing/particles'
import { Hero } from '@/components/landing/hero'
import { Narrative } from '@/components/landing/narrative'
import { Comparison } from '@/components/landing/comparison'
import { Features } from '@/components/landing/features'
import { Qualification } from '@/components/landing/qualification'
import { Pricing } from '@/components/landing/pricing'
import { Schedule } from '@/components/landing/schedule'
import { Payment } from '@/components/landing/payment'
import { Footer } from '@/components/landing/footer'

// Dashboard components
import { StudentDashboard } from '@/components/student/student-dashboard'
import { PendingPage } from '@/components/student/pending-page'
import { AuthDialogs } from '@/components/student/auth-dialogs'

// Loading screen
function LoadingScreen({ loadingText }: { loadingText: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#090d13]">
      <div className="text-center">
        <img
          src="/logo.png"
          alt="At Taheel Academy"
          className="w-16 h-16 rounded-full mx-auto mb-4 animate-pulse"
          style={{ boxShadow: '0 0 30px rgba(0, 230, 166, 0.2)' }}
        />
        <p className="text-[#94a3b8] text-sm font-['Hind_Siliguri']">{loadingText}</p>
      </div>
    </div>
  )
}     

export default function Home() {
  const { isAuthenticated, isLoading, user, checkAuth } = useAuthStore()
  const { currentView, setView } = useNavStore()
  const { t, locale } = useLanguageStore()
  const [authDialog, setAuthDialog] = useState<'login' | 'register' | null>(null)

  // Check auth on mount
  useEffect(() => {
    checkAuth()
    initLocale()
  }, [checkAuth])

  // Sync view with auth state
  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated && user) {
        if (user.role === 'instructor') {
          setView('instructor-dashboard')
        } else if (user.paymentStatus === 'approved') {
          setView('student-dashboard')
        } else {
          // Student with pending/rejected/none payment stays on landing
          // They'll see the pending page overlay
          setView('landing')
        }
      } else {
        setView('landing')
      }
    }
  }, [isAuthenticated, isLoading, user, setView])

  // Hash-based navigation
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash === 'student-dashboard' || hash === 'instructor-dashboard' || hash === 'landing') {
        setView(hash as 'student-dashboard' | 'instructor-dashboard' | 'landing')
      }
    }
    window.addEventListener('hashchange', handleHash)
    handleHash()
    return () => window.removeEventListener('hashchange', handleHash)
  }, [setView])

  const goToDashboardLabel = locale === 'ar' ? 'الذهاب للوحة التحكم' : locale === 'en' ? 'Go to Dashboard' : 'ড্যাশবোর্ডে যান'

  // Loading state
  if (isLoading) {
    return <LoadingScreen loadingText={t.common.loading} />
  }

  // Authenticated student with payment not approved → show payment page
  // BUT if they navigated to landing, let them browse it with a payment reminder
  const needsPayment = isAuthenticated && user && user.role === 'student' && user.paymentStatus !== 'approved'

  if (needsPayment && currentView !== 'landing') {
    return (
      <>
        <PendingPage />
        <AuthDialogs
          mode={authDialog}
          onClose={() => setAuthDialog(null)}
          onSwitch={setAuthDialog}
        />
      </>
    )
  }

  // Authenticated student with approved payment → Dashboard
  if (currentView === 'student-dashboard' && isAuthenticated && user?.role === 'student') {
    return <StudentDashboard />
  }

  // Authenticated instructor → Simple dashboard placeholder
  if (currentView === 'instructor-dashboard' && isAuthenticated && user?.role === 'instructor') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090d13] p-4">
        <div className="glass rounded-2xl p-6 sm:p-8 text-center max-w-md">
          <img
            src="/logo.png"
            alt="At Taheel"
            className="w-16 h-16 rounded-full mx-auto mb-4"
            style={{ boxShadow: '0 0 24px rgba(0, 230, 166, 0.2)' }}
          />
          <h2 className="text-2xl font-bold text-white mb-2 font-['Hind_Siliguri']">
            {t.instructor.panel}
          </h2>
          <p className="text-[#94a3b8] font-['Hind_Siliguri']">
            {t.instructor.welcome}, {user?.name}! {t.instructor.comingSoon}
          </p>
          <button
            onClick={() => {
              useAuthStore.getState().logout()
              setView('landing')
            }}
            className="mt-6 px-6 py-2.5 rounded-xl bg-white/[0.06] border border-white/10 text-[#94a3b8] hover:text-white text-sm font-bold transition-colors font-['Hind_Siliguri'] min-h-[44px]"
          >
            {t.common.logout}
          </button>
        </div>
      </div>
    )
  }

  // Landing page (default)
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Particles />
        <Navbar />
        <main className="flex-1">
          <Hero onEnrollClick={() => setAuthDialog('register')} />
          <Narrative />
          <Comparison />
          <Features />
          <Qualification />
          <Pricing />
          <Schedule />
          <Payment />
        </main>
        <Footer />
      </div>

      {/* Auth FAB - floating plus button */}
      {!isAuthenticated && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2 max-sm:bottom-4 max-sm:right-4">
          {/* Plus button → Register */}
          <button
            onClick={() => setAuthDialog('register')}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 group"
            style={{
              background: 'linear-gradient(135deg, #00e6a6, #00c98f)',
              boxShadow: '0 4px 20px rgba(0, 230, 166, 0.25)',
            }}
            title="Register"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#07110d] group-hover:rotate-90 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
            </svg>
          </button>
          {/* Login button → small subtle icon */}
          <button
            onClick={() => setAuthDialog('login')}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
            title="Login"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#94a3b8]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </button>
        </div>
      )}

      {/* Authenticated user on landing - payment reminder or dashboard button */}
      {isAuthenticated && user && currentView === 'landing' && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2 max-sm:bottom-4 max-sm:right-4">
          {needsPayment ? (
            <>
              {/* Payment reminder - credit card icon */}
              <button
                onClick={() => setView('student-dashboard')}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 animate-pulse"
                style={{
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  boxShadow: '0 4px 20px rgba(251, 191, 36, 0.3)',
                }}
                title={user.paymentStatus === 'pending' ? 'Payment Pending' : 'Submit Payment'}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#07110d]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                </svg>
              </button>
            </>
          ) : (
            <button
              onClick={() => setView('student-dashboard')}
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
              style={{
                background: 'linear-gradient(135deg, #00e6a6, #00c98f)',
                boxShadow: '0 4px 20px rgba(0, 230, 166, 0.25)',
              }}
              title={goToDashboardLabel}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#07110d]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </button>
          )}
        </div>
      )}

      <AuthDialogs
        mode={authDialog}
        onClose={() => setAuthDialog(null)}
        onSwitch={setAuthDialog}
      />
    </>
  )
}
