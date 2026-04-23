'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { IdCard, Lock, Phone, Eye, EyeOff, Check, ArrowRight, Landmark, ClipboardList, Wrench, User, Shield } from 'lucide-react'
import { useAppStore, type Role } from '@/lib/store'
import { useTranslation } from '@/lib/mock-data'
import { LanguageToggle } from '@/components/language-toggle'
import { cn } from '@/lib/utils'

export default function LoginPage() {
  const router = useRouter()
  const { language, login, isAuthenticated, user } = useAppStore()
  const t = useTranslation(language)
  
  const [nationalId, setNationalId] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [selectedRole, setSelectedRole] = useState<Role>(null)
  const [showOtp, setShowOtp] = useState(false)
  const [otp, setOtp] = useState('')
  const [otpTimer, setOtpTimer] = useState(0)

  useEffect(() => {
    if (isAuthenticated && user) {
      router.push(`/${user.role}`)
    }
  }, [isAuthenticated, user, router])

  useEffect(() => {
    if (otpTimer > 0) {
      const interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [otpTimer])

  const handleSendOtp = () => {
    setShowOtp(true)
    setOtpTimer(60)
  }

  const handleLogin = () => {
    if (selectedRole) {
      login(selectedRole)
      router.push(`/${selectedRole}`)
    }
  }

  const roles = [
    { id: 'governor' as Role, icon: Landmark, label: t.cityGovernor, emoji: '🏛' },
    { id: 'manager' as Role, icon: ClipboardList, label: t.districtManager, emoji: '🗂' },
    { id: 'technician' as Role, icon: Wrench, label: t.fieldTechnician, emoji: '🔧' },
    { id: 'citizen' as Role, icon: User, label: t.citizen, emoji: '🧑' },
  ]

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      style={{ fontFamily: language === 'ar' ? 'var(--font-cairo)' : 'var(--font-inter)' }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-slate-100">
        {/* Floating Shapes */}
        <div className="absolute top-20 left-[10%] w-32 h-32 bg-blue-200/30 rounded-full animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute top-40 right-[15%] w-24 h-24 bg-indigo-200/30 rounded-full animate-float-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-[20%] w-40 h-40 bg-blue-100/40 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-[25%] w-20 h-20 bg-indigo-100/40 rounded-full animate-float-slow" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[30%] left-[5%] w-16 h-16 bg-blue-300/20 rounded-lg rotate-45 animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-[40%] right-[8%] w-28 h-28 bg-indigo-200/20 rounded-lg rotate-12 animate-float-slow" style={{ animationDelay: '2.5s' }} />
        {/* Hexagons */}
        <svg className="absolute top-[15%] right-[30%] w-20 h-20 text-blue-200/30 animate-float" style={{ animationDelay: '3s' }} viewBox="0 0 100 100">
          <polygon points="50 3 93 25 93 75 50 97 7 75 7 25" fill="currentColor" />
        </svg>
        <svg className="absolute bottom-[25%] left-[35%] w-16 h-16 text-indigo-200/30 animate-float-slow" style={{ animationDelay: '1s' }} viewBox="0 0 100 100">
          <polygon points="50 3 93 25 93 75 50 97 7 75 7 25" fill="currentColor" />
        </svg>
      </div>

      {/* Language Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageToggle />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 p-8 transition-all duration-500">
        {/* Logo & Branding */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg mb-4">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            UrbanFix
          </h1>
          <p className="text-gray-500 mt-2 text-center">{t.tagline}</p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* National ID */}
          <div className="relative">
            <IdCard className={cn(
              'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400',
              language === 'ar' ? 'right-4' : 'left-4'
            )} />
            <input
              type="text"
              value={nationalId}
              onChange={(e) => setNationalId(e.target.value)}
              placeholder={t.nationalId}
              className={cn(
                'w-full py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all',
                language === 'ar' ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'
              )}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className={cn(
              'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400',
              language === 'ar' ? 'right-4' : 'left-4'
            )} />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.password}
              className={cn(
                'w-full py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all',
                language === 'ar' ? 'pr-12 pl-12 text-right' : 'pl-12 pr-12'
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={cn(
                'absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600',
                language === 'ar' ? 'left-4' : 'right-4'
              )}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Phone Number */}
          <div className="relative">
            <Phone className={cn(
              'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400',
              language === 'ar' ? 'right-4' : 'left-4'
            )} />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.phoneNumber}
              className={cn(
                'w-full py-3 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all',
                language === 'ar' ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4'
              )}
            />
          </div>

          {/* Role Selector */}
          <div className="pt-4">
            <p className="text-sm font-medium text-gray-700 mb-3">{t.selectRole}</p>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => {
                const Icon = role.icon
                const isSelected = selectedRole === role.id
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={cn(
                      'relative p-4 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-95',
                      isSelected
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50'
                    )}
                  >
                    {isSelected && (
                      <div className={cn(
                        'absolute top-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center',
                        language === 'ar' ? 'left-2' : 'right-2'
                      )}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-2xl">{role.emoji}</span>
                      <span className="text-sm font-medium text-center">{role.label}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* OTP Section for Citizens */}
          {selectedRole === 'citizen' && (
            <div className="pt-2 space-y-3">
              {!showOtp ? (
                <button
                  onClick={handleSendOtp}
                  className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-2xl transition-all duration-200 hover:scale-[1.02] active:scale-95"
                >
                  {t.sendOtp}
                </button>
              ) : (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder={t.enterOtp}
                    maxLength={6}
                    className="w-full py-3 px-4 text-center text-2xl tracking-[0.5em] border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                  {otpTimer > 0 && (
                    <p className="text-sm text-gray-500 text-center">
                      {t.resendIn} {otpTimer}s
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Sign In Button */}
          <button
            onClick={handleLogin}
            disabled={!selectedRole}
            className={cn(
              'w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-2xl',
              'flex items-center justify-center gap-2 transition-all duration-200',
              'hover:from-blue-600 hover:to-indigo-700 hover:shadow-lg hover:scale-[1.02] active:scale-95',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
            )}
          >
            {t.signIn}
            <ArrowRight className={cn('w-5 h-5', language === 'ar' && 'rotate-180')} />
          </button>

          {/* Forgot Password */}
          <p className="text-center">
            <button className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
              {t.forgotCredentials}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
