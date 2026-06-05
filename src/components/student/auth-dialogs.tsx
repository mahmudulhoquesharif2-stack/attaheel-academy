'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { X, Eye, EyeOff, Mail, Lock, User, Phone, MessageCircle, GraduationCap, MapPin, Globe, AlertCircle } from 'lucide-react'

interface AuthDialogsProps {
  mode: 'login' | 'register' | null
  onClose: () => void
  onSwitch: (mode: 'login' | 'register') => void
}

export function AuthDialogs({ mode, onClose, onSwitch }: AuthDialogsProps) {
  const { login, register } = useAuthStore()
  const { t } = useLanguageStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)

  // Login form
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Register form
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirmPassword, setRegConfirmPassword] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regWhatsapp, setRegWhatsapp] = useState('')
  const [regBackgroundType, setRegBackgroundType] = useState('')
  const [regCurrentLevel, setRegCurrentLevel] = useState('')
  const [regCity, setRegCity] = useState('')
  const [regCountry, setRegCountry] = useState('')

  // Lock background scroll when dialog is open
  useEffect(() => {
    if (mode) {
      // Save current scroll position
      const scrollY = window.scrollY
      document.body.style.position = 'fixed'
      document.body.style.top = `-${scrollY}px`
      document.body.style.left = '0'
      document.body.style.right = '0'
      document.body.style.overflow = 'hidden'
      document.body.style.width = '100%'

      return () => {
        // Restore scroll position
        document.body.style.position = ''
        document.body.style.top = ''
        document.body.style.left = ''
        document.body.style.right = ''
        document.body.style.overflow = ''
        document.body.style.width = ''
        window.scrollTo(0, scrollY)
      }
    }
  }, [mode])

  // Prevent touchmove on backdrop but allow it inside dialog
  useEffect(() => {
    if (!mode) return

    const handleTouchMove = (e: TouchEvent) => {
      // If touch is inside the dialog, allow scrolling
      if (dialogRef.current && dialogRef.current.contains(e.target as Node)) {
        return
      }
      // Otherwise prevent background scrolling
      e.preventDefault()
    }

    document.addEventListener('touchmove', handleTouchMove, { passive: false })
    return () => {
      document.removeEventListener('touchmove', handleTouchMove)
    }
  }, [mode])

  // Close on Escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (mode) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mode, handleKeyDown])

  if (!mode) return null

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(loginEmail, loginPassword)
    setLoading(false)
    if (!result.success) {
      setError(result.error || 'Login failed')
    } else {
      onClose()
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (regPassword.length < 6) {
      setError(t.auth.passwordMinLength)
      return
    }
    if (regPassword !== regConfirmPassword) {
      setError(t.auth.passwordMismatch)
      return
    }
    setLoading(true)
    const result = await register({
      name: regName,
      email: regEmail,
      password: regPassword,
      confirmPassword: regConfirmPassword,
      phone: regPhone || undefined,
      whatsapp: regWhatsapp || undefined,
      backgroundType: regBackgroundType || undefined,
      currentLevel: regCurrentLevel || undefined,
      city: regCity || undefined,
      country: regCountry || undefined,
    })
    setLoading(false)
    if (!result.success) {
      setError(result.error || 'Registration failed')
    } else {
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center sm:p-4 overflow-y-auto"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog - scrollable container */}
      <div
        ref={dialogRef}
        className="relative w-full max-w-md rounded-2xl p-6 sm:p-8 z-10 my-4 sm:my-0 flex-shrink-0"
        style={{
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.42)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          touchAction: 'pan-y',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#94a3b8] hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <img
            src="/logo.png"
            alt="At Taheel Academy"
            className="w-14 h-14 rounded-full mx-auto mb-3"
            style={{ boxShadow: '0 0 24px rgba(0, 230, 166, 0.2)' }}
          />
          <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">
            {mode === 'login' ? t.auth.loginTitle : t.auth.registerTitle}
          </h2>
          <p className="text-[#94a3b8] text-sm mt-1 font-['Hind_Siliguri']">
            {mode === 'login' ? t.auth.loginSubtitle : t.auth.registerSubtitle}
          </p>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-['Hind_Siliguri'] flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type="email"
                placeholder={t.auth.email}
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
                className="w-full h-12 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={t.auth.password}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full h-12 pl-10 pr-10 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl font-bold text-[#07110d] transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed font-['Hind_Siliguri']"
              style={{
                background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
                boxShadow: '0 0 28px rgba(0, 230, 166, 0.18)',
              }}
            >
              {loading ? t.auth.loggingIn : t.auth.loginButton}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3">
            {/* Full Name */}
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type="text"
                placeholder={t.auth.fullName}
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                required
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            </div>
            {/* Email */}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type="email"
                placeholder={t.auth.email}
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            </div>
            {/* Password - with clear note */}
            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder={t.auth.passwordHintShort}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                  className="w-full h-11 pl-10 pr-10 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="mt-1 px-1 text-[10px] text-[#fbbf24] font-['Hind_Siliguri'] leading-tight">
                ⚠️ {t.auth.passwordHint}
              </p>
            </div>
            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={t.auth.confirmPassword}
                value={regConfirmPassword}
                onChange={(e) => setRegConfirmPassword(e.target.value)}
                required
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            </div>
            {/* Phone + WhatsApp */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type="tel"
                  placeholder={t.auth.phone}
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              </div>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type="tel"
                  placeholder={t.auth.whatsapp}
                  value={regWhatsapp}
                  onChange={(e) => setRegWhatsapp(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              </div>
            </div>
            {/* Background Type */}
            <div>
              <label className="block text-[#cbd5e1] text-xs font-bold mb-1.5 font-['Hind_Siliguri']">
                {t.auth.backgroundType}
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRegBackgroundType('general')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold font-['Hind_Siliguri'] transition-all ${
                    regBackgroundType === 'general'
                      ? 'bg-[#fbbf24] text-[#07110d] border border-[#fbbf24]'
                      : 'bg-white/[0.06] text-[#94a3b8] border border-white/10 hover:text-white'
                  }`}
                >
                  {t.auth.backgroundGeneral}
                </button>
                <button
                  type="button"
                  onClick={() => setRegBackgroundType('madrasha')}
                  className={`px-4 py-2.5 rounded-xl text-sm font-bold font-['Hind_Siliguri'] transition-all ${
                    regBackgroundType === 'madrasha'
                      ? 'bg-[#38bdf8] text-[#07110d] border border-[#38bdf8]'
                      : 'bg-white/[0.06] text-[#94a3b8] border border-white/10 hover:text-white'
                  }`}
                >
                  {t.auth.backgroundMadrasha}
                </button>
              </div>
            </div>
            {/* Current Level */}
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
              <input
                type="text"
                placeholder={t.auth.currentLevel}
                value={regCurrentLevel}
                onChange={(e) => setRegCurrentLevel(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            </div>
            {/* City + Country */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder={t.auth.city}
                  value={regCity}
                  onChange={(e) => setRegCity(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              </div>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94a3b8]" />
                <input
                  type="text"
                  placeholder={t.auth.country}
                  value={regCountry}
                  onChange={(e) => setRegCountry(e.target.value)}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-[#94a3b8] text-sm focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl font-bold text-[#07110d] transition-all hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed font-['Hind_Siliguri']"
              style={{
                background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
                boxShadow: '0 0 28px rgba(0, 230, 166, 0.18)',
              }}
            >
              {loading ? t.auth.registering : t.auth.registerButton}
            </button>
          </form>
        )}

        {/* Switch */}
        <div className="mt-5 text-center">
          <p className="text-[#94a3b8] text-sm font-['Hind_Siliguri']">
            {mode === 'login' ? t.auth.noAccount : t.auth.hasAccount}
            <button
              onClick={() => {
                setError('')
                onSwitch(mode === 'login' ? 'register' : 'login')
              }}
              className="text-[#00e6a6] hover:underline font-bold"
            >
              {mode === 'login' ? t.auth.registerLink : t.auth.loginLink}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
