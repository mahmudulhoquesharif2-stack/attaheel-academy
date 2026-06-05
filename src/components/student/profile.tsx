'use client'

import { useState } from 'react'
import { useAuthStore } from '@/lib/auth-store'
import { useLanguageStore } from '@/lib/i18n'
import { User, Mail, Phone, MessageCircle, BookOpen, Camera, Save, X, Edit3, MapPin, GraduationCap } from 'lucide-react'

export function Profile() {
  const { user, updateProfile } = useAuthStore()
  const { t, locale } = useLanguageStore()
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const [name, setName] = useState(user?.name || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [whatsapp, setWhatsapp] = useState(user?.whatsapp || '')
  const [backgroundType, setBackgroundType] = useState(user?.backgroundType || '')
  const [currentLevel, setCurrentLevel] = useState(user?.currentLevel || '')
  const [city, setCity] = useState(user?.city || '')
  const [country, setCountry] = useState(user?.country || '')

  const handleSave = async () => {
    setError('')
    setSuccess(false)
    setLoading(true)

    const result = await updateProfile({
      name,
      phone: phone || null,
      whatsapp: whatsapp || null,
      backgroundType: backgroundType || null,
      currentLevel: currentLevel || null,
      city: city || null,
      country: country || null,
    })

    setLoading(false)

    if (result.success) {
      setSuccess(true)
      setEditing(false)
      setTimeout(() => setSuccess(false), 3000)
    } else {
      setError(result.error || (locale === 'ar' ? 'فشل التحديث' : locale === 'en' ? 'Update failed' : 'আপডেট ব্যর্থ'))
    }
  }

  const handleCancel = () => {
    setEditing(false)
    setName(user?.name || '')
    setPhone(user?.phone || '')
    setWhatsapp(user?.whatsapp || '')
    setBackgroundType(user?.backgroundType || '')
    setCurrentLevel(user?.currentLevel || '')
    setCity(user?.city || '')
    setCountry(user?.country || '')
  }

  const paymentStatusMap: Record<string, { label: string; color: string; bg: string }> = {
    approved: { label: locale === 'ar' ? 'تمت الموافقة' : locale === 'en' ? 'Approved' : 'অনুমোদিত', color: 'text-[#00e6a6]', bg: 'bg-[#00e6a6]/10 border-[#00e6a6]/20' },
    pending: { label: locale === 'ar' ? 'قيد المراجعة' : locale === 'en' ? 'Under Review' : 'পর্যালোচনাধীন', color: 'text-[#fbbf24]', bg: 'bg-[#fbbf24]/10 border-[#fbbf24]/20' },
    rejected: { label: locale === 'ar' ? 'مرفوض' : locale === 'en' ? 'Rejected' : 'প্রত্যাখ্যাত', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
    none: { label: locale === 'ar' ? 'لم يُدفع' : locale === 'en' ? 'No Payment' : 'পেমেন্ট জমা দেননি', color: 'text-[#94a3b8]', bg: 'bg-white/[0.04] border-white/10' },
  }

  const status = paymentStatusMap[user?.paymentStatus || 'none'] || paymentStatusMap.none

  const notAdded = locale === 'ar' ? 'لم يُضاف' : locale === 'en' ? 'Not added' : 'যোগ করা হয়নি'
  const selectOption = locale === 'ar' ? 'اختر' : locale === 'en' ? 'Select' : 'নির্বাচন করুন'
  const editLabel = locale === 'ar' ? 'تعديل' : locale === 'en' ? 'Edit' : 'সম্পাদনা'
  const savingLabel = locale === 'ar' ? 'جار الحفظ...' : locale === 'en' ? 'Saving...' : 'সংরক্ষণ হচ্ছে...'
  const saveLabel = locale === 'ar' ? 'حفظ' : locale === 'en' ? 'Save' : 'সংরক্ষণ করুন'
  const profileUpdated = locale === 'ar' ? '✅ تم تحديث الملف الشخصي بنجاح' : locale === 'en' ? '✅ Profile updated successfully' : '✅ প্রোফাইল সফলভাবে আপডেট হয়েছে'
  const accountStatus = locale === 'ar' ? 'حالة الحساب' : locale === 'en' ? 'Account Status' : 'অ্যাকাউন্ট স্ট্যাটাস'
  const accountInfo = locale === 'ar' ? 'معلومات الحساب' : locale === 'en' ? 'Account Info' : 'অ্যাকাউন্ট তথ্য'
  const registrationDate = locale === 'ar' ? 'تاريخ التسجيل' : locale === 'en' ? 'Registration Date' : 'নিবন্ধনের তারিখ'
  const paymentStatusLabel = locale === 'ar' ? 'حالة الدفع' : locale === 'en' ? 'Payment Status' : 'পেমেন্ট স্ট্যাটাস'

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white font-['Hind_Siliguri']">{t.student.profile}</h2>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-white/[0.06] border border-white/10 text-[#94a3b8] hover:text-white hover:bg-white/[0.1] transition-colors font-['Hind_Siliguri'] min-h-[44px]"
          >
            <Edit3 className="w-4 h-4" />
            {editLabel}
          </button>
        )}
      </div>

      {success && (
        <div className="px-4 py-3 rounded-xl bg-[#00e6a6]/10 border border-[#00e6a6]/20 text-[#00e6a6] text-sm font-['Hind_Siliguri']">
          {profileUpdated}
        </div>
      )}

      {error && (
        <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-['Hind_Siliguri']">
          {error}
        </div>
      )}

      {/* Profile Card */}
      <div className="glass rounded-2xl p-4 sm:p-6">
        {/* Avatar + Name */}
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
          <div className="relative">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00e6a6]/20 flex items-center justify-center text-[#00e6a6] font-bold text-xl sm:text-2xl">
              {user?.name?.charAt(0) || 'U'}
            </div>
            {editing && (
              <button className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#00e6a6] text-[#07110d] flex items-center justify-center">
                <Camera className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex-1 min-w-0">
            {editing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="text-xl font-bold text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 w-full focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
              />
            ) : (
              <h3 className="text-xl font-bold text-white font-['Hind_Siliguri']">
                {user?.name}
              </h3>
            )}
            <p className="text-[#94a3b8] text-sm">{user?.email}</p>
          </div>
        </div>

        {/* Info Fields */}
        <div className="space-y-4">
          {/* Email (read-only) */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.email}</p>
              <p className="text-white text-sm break-all">{user?.email}</p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.phone}</p>
              {editing ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل رقم الهاتف' : locale === 'en' ? 'Enter phone number' : 'ফোন নম্বর দিন'}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.phone || notAdded}
                </p>
              )}
            </div>
          </div>

          {/* WhatsApp */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.whatsapp}</p>
              {editing ? (
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل رقم واتساب' : locale === 'en' ? 'Enter WhatsApp number' : 'WhatsApp নম্বর দিন'}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.whatsapp || notAdded}
                </p>
              )}
            </div>
          </div>

          {/* Background */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.backgroundType}</p>
              {editing ? (
                <select
                  value={backgroundType}
                  onChange={(e) => setBackgroundType(e.target.value)}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                >
                  <option value="">{selectOption}</option>
                  <option value="general">{t.auth.backgroundGeneral}</option>
                  <option value="madrasha">{t.auth.backgroundMadrasha}</option>
                </select>
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.backgroundType === 'madrasha' ? t.auth.backgroundMadrasha : user?.backgroundType === 'general' ? t.auth.backgroundGeneral : notAdded}
                </p>
              )}
            </div>
          </div>

          {/* Current Level */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.currentLevel}</p>
              {editing ? (
                <input
                  type="text"
                  value={currentLevel}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل المستوى الحالي' : locale === 'en' ? 'Enter current level' : 'বর্তমান স্তর দিন'}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.currentLevel || notAdded}
                </p>
              )}
            </div>
          </div>

          {/* City */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.city}</p>
              {editing ? (
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل المدينة' : locale === 'en' ? 'Enter city' : 'শহর দিন'}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.city || notAdded}
                </p>
              )}
            </div>
          </div>

          {/* Country */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{t.auth.country}</p>
              {editing ? (
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder={locale === 'ar' ? 'أدخل الدولة' : locale === 'en' ? 'Enter country' : 'দেশ দিন'}
                  className="w-full text-sm text-white bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 focus:border-[#00e6a6] transition-colors font-['Hind_Siliguri']"
                />
              ) : (
                <p className="text-white text-sm font-['Hind_Siliguri']">
                  {user?.country || notAdded}
                </p>
              )}
            </div>
          </div>

          {/* Role + Status */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[#94a3b8] shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{accountStatus}</p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold bg-[#38bdf8]/10 border border-[#38bdf8]/20 text-[#38bdf8] font-['Inter']">
                  {user?.role === 'student' ? 'Student' : user?.role}
                </span>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold border ${status.bg} ${status.color} font-['Hind_Siliguri']`}>
                  {status.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Save/Cancel buttons */}
        {editing && (
          <div className="flex gap-3 mt-6 pt-6 border-t border-white/10">
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 h-11 rounded-xl font-bold text-[#07110d] transition-all hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2 font-['Hind_Siliguri'] min-h-[44px]"
              style={{
                background: 'linear-gradient(180deg, #00e6a6, #00c98f)',
                boxShadow: '0 0 20px rgba(0, 230, 166, 0.15)',
              }}
            >
              <Save className="w-4 h-4" />
              {loading ? savingLabel : saveLabel}
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 h-11 rounded-xl font-bold text-[#94a3b8] bg-white/[0.06] border border-white/10 hover:text-white transition-colors flex items-center justify-center gap-2 font-['Hind_Siliguri'] min-h-[44px]"
            >
              <X className="w-4 h-4" />
              {t.common.cancel}
            </button>
          </div>
        )}
      </div>

      {/* Account Info */}
      <div className="glass rounded-2xl p-4 sm:p-6">
        <h3 className="text-lg font-bold text-white mb-4 font-['Hind_Siliguri']">{accountInfo}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white/[0.03] rounded-xl p-4">
            <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{registrationDate}</p>
            <p className="text-white text-sm font-bold font-['Inter']">
              {user?.createdAt
                ? new Date(user.createdAt).toLocaleDateString(locale === 'ar' ? 'ar-SA' : locale === 'en' ? 'en-US' : 'bn-BD', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : '-'}
            </p>
          </div>
          <div className="bg-white/[0.03] rounded-xl p-4">
            <p className="text-[#94a3b8] text-xs mb-1 font-['Hind_Siliguri']">{paymentStatusLabel}</p>
            <p className={`text-sm font-bold ${status.color} font-['Hind_Siliguri']`}>
              {status.label}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
