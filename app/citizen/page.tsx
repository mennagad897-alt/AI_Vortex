'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { 
  PlusCircle, List, MapPin, User, Bell, LogOut, Camera, X, Check,
  ChevronRight, ChevronLeft, Pencil, MapPinned, Clock, AlertCircle
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useTranslation, mockReports, categories, type Report } from '@/lib/mock-data'
import { LanguageToggle } from '@/components/language-toggle'
import { NotificationBell } from '@/components/notification-bell'
import { cn } from '@/lib/utils'

const MapComponent = dynamic(() => import('@/components/map-view'), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-100 animate-pulse rounded-2xl" />
})

type TabType = 'report' | 'my-reports' | 'map' | 'profile'

export default function CitizenPage() {
  const router = useRouter()
  const { language, user, isAuthenticated, logout } = useAppStore()
  const t = useTranslation(language)
  
  const [activeTab, setActiveTab] = useState<TabType>('report')
  const [step, setStep] = useState(1)
  const [category, setCategory] = useState<keyof typeof categories | null>(null)
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high' | null>(null)
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [locationDescription, setLocationDescription] = useState('')
  const [image, setImage] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [expandedReport, setExpandedReport] = useState<string | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        () => {
          alert(t.locationDenied)
        }
      )
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = () => {
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setActiveTab('my-reports')
      resetForm()
    }, 3000)
  }

  const resetForm = () => {
    setStep(1)
    setCategory(null)
    setUrgency(null)
    setDescription('')
    setLocation(null)
    setLocationDescription('')
    setImage(null)
  }

  const userReports = mockReports.filter(r => r.citizenName === 'Omar Khaled')

  const tabs = [
    { id: 'report' as TabType, icon: PlusCircle, label: t.report },
    { id: 'my-reports' as TabType, icon: List, label: t.myReports },
    { id: 'map' as TabType, icon: MapPin, label: t.map },
    { id: 'profile' as TabType, icon: User, label: t.profile },
  ]

  const categoryList = [
    { id: 'pothole', emoji: '🕳', label: language === 'ar' ? 'حفرة' : 'Pothole' },
    { id: 'streetlight', emoji: '💡', label: language === 'ar' ? 'إضاءة' : 'Streetlight' },
    { id: 'water', emoji: '💧', label: language === 'ar' ? 'مياه' : 'Water Leak' },
    { id: 'garbage', emoji: '🗑', label: language === 'ar' ? 'قمامة' : 'Garbage' },
    { id: 'electricity', emoji: '⚡', label: language === 'ar' ? 'كهرباء' : 'Electricity' },
    { id: 'other', emoji: '⚠️', label: language === 'ar' ? 'أخرى' : 'Other' },
  ]

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700'
      case 'verified': return 'bg-blue-100 text-blue-700'
      case 'in-progress': return 'bg-indigo-100 text-indigo-700'
      case 'resolved': return 'bg-emerald-100 text-emerald-700'
      case 'rejected': return 'bg-red-100 text-red-700'
    }
  }

  const getStatusLabel = (status: Report['status']) => {
    switch (status) {
      case 'pending': return t.pending
      case 'verified': return t.verified
      case 'in-progress': return t.inProgress
      case 'resolved': return t.resolved
      case 'rejected': return t.rejected
    }
  }

  if (!isAuthenticated || !user) return null

  return (
    <div 
      className="min-h-screen bg-gray-50 flex justify-center"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      style={{ fontFamily: language === 'ar' ? 'var(--font-cairo)' : 'var(--font-inter)' }}
    >
      {/* Mobile Container */}
      <div className="w-full max-w-sm min-h-screen bg-white shadow-xl relative flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">U</span>
            </div>
            <span className="text-sm text-gray-600">
              {t.hello}, {language === 'ar' ? user.nameAr?.split(' ')[0] : user.name.split(' ')[0]} 👋
            </span>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <LanguageToggle className="!px-2 !py-1.5 text-xs" />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto pb-20">
          {/* Report Tab */}
          {activeTab === 'report' && (
            <div className="p-4">
              <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{t.reportAnIssue}</h2>
                
                {/* Step Indicator */}
                <div className="flex items-center justify-between mb-6">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                      <div className={cn(
                        'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all',
                        step >= s ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-400'
                      )}>
                        {step > s ? <Check className="w-4 h-4" /> : s}
                      </div>
                      {s < 3 && (
                        <div className={cn(
                          'w-12 h-1 mx-2 rounded-full transition-all',
                          step > s ? 'bg-blue-500' : 'bg-gray-100'
                        )} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-500 mb-6 -mt-2">
                  <span>{t.issueDetails}</span>
                  <span>{t.locationPhoto}</span>
                  <span>{t.reviewSubmit}</span>
                </div>

                {/* Step 1: Issue Details */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-3">{t.selectCategory}</p>
                      <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
                        {categoryList.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setCategory(cat.id as keyof typeof categories)}
                            className={cn(
                              'flex-shrink-0 px-4 py-2 rounded-full border transition-all duration-200',
                              category === cat.id
                                ? 'bg-blue-500 text-white border-blue-500 scale-105'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                            )}
                          >
                            <span className="mr-1">{cat.emoji}</span>
                            <span className="text-sm">{cat.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-3">{t.selectUrgency}</p>
                      <div className="flex gap-2">
                        {(['low', 'medium', 'high'] as const).map((u) => (
                          <button
                            key={u}
                            onClick={() => setUrgency(u)}
                            className={cn(
                              'flex-1 py-2 px-4 rounded-full border transition-all duration-200',
                              urgency === u
                                ? u === 'low' ? 'bg-emerald-500 text-white border-emerald-500'
                                : u === 'medium' ? 'bg-amber-500 text-white border-amber-500'
                                : 'bg-red-500 text-white border-red-500'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                            )}
                          >
                            <span className={cn(
                              'inline-block w-2 h-2 rounded-full mr-1',
                              u === 'low' ? 'bg-emerald-400' : u === 'medium' ? 'bg-amber-400' : 'bg-red-400',
                              urgency === u && 'bg-white'
                            )} />
                            {u === 'low' ? t.low : u === 'medium' ? t.medium : t.high}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-gray-700">{t.describeIssue}</p>
                        <span className="text-xs text-gray-400">{description.length}/300 {t.characters}</span>
                      </div>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value.slice(0, 300))}
                        placeholder={t.describeIssue}
                        rows={4}
                        className="w-full p-3 border border-gray-200 rounded-2xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                    </div>

                    <button
                      onClick={() => setStep(2)}
                      disabled={!category || !urgency || !description}
                      className={cn(
                        'w-full py-3 px-4 bg-blue-500 text-white font-medium rounded-2xl',
                        'flex items-center justify-center gap-2 transition-all duration-200',
                        'hover:bg-blue-600 hover:shadow-md hover:scale-[1.02] active:scale-95',
                        'disabled:opacity-50 disabled:cursor-not-allowed'
                      )}
                    >
                      {t.next}
                      <ChevronRight className={cn('w-5 h-5', language === 'ar' && 'rotate-180')} />
                    </button>
                  </div>
                )}

                {/* Step 2: Location & Photo */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <button
                        onClick={handleGetLocation}
                        className={cn(
                          'w-full py-3 px-4 rounded-2xl border-2 border-dashed transition-all duration-200',
                          location
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                            : 'border-gray-200 text-gray-600 hover:border-blue-300 hover:bg-blue-50'
                        )}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <MapPinned className="w-5 h-5" />
                          {location ? (
                            <span className="flex items-center gap-2">
                              <Check className="w-4 h-4" />
                              {t.locationCaptured} ({location.lat.toFixed(4)}, {location.lng.toFixed(4)})
                            </span>
                          ) : (
                            <span>📍 {t.useMyLocation}</span>
                          )}
                        </div>
                      </button>
                    </div>

                    <div>
                      <input
                        type="text"
                        value={locationDescription}
                        onChange={(e) => setLocationDescription(e.target.value)}
                        placeholder={t.nearestLandmark}
                        className="w-full py-3 px-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                      />
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">{t.beforePhoto}</p>
                      <div className="relative">
                        {image ? (
                          <div className="relative rounded-2xl overflow-hidden">
                            <img src={image} alt="Preview" className="w-full h-48 object-cover" />
                            <button
                              onClick={() => setImage(null)}
                              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all">
                            <Camera className="w-8 h-8 text-gray-400 mb-2" />
                            <span className="text-sm text-gray-500">{t.uploadPhoto}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 font-medium rounded-2xl hover:bg-gray-200 transition-all"
                      >
                        <ChevronLeft className={cn('w-5 h-5 inline', language === 'ar' && 'rotate-180')} />
                        {t.previous}
                      </button>
                      <button
                        onClick={() => setStep(3)}
                        disabled={!image}
                        className={cn(
                          'flex-1 py-3 px-4 bg-blue-500 text-white font-medium rounded-2xl',
                          'hover:bg-blue-600 transition-all',
                          'disabled:opacity-50 disabled:cursor-not-allowed'
                        )}
                      >
                        {t.next}
                        <ChevronRight className={cn('w-5 h-5 inline', language === 'ar' && 'rotate-180')} />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Review */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-gray-500">{t.selectCategory}</p>
                          <p className="font-medium text-gray-900">
                            {category && categoryList.find(c => c.id === category)?.emoji} {category && categoryList.find(c => c.id === category)?.label}
                          </p>
                        </div>
                        <button onClick={() => setStep(1)} className="text-blue-500">
                          <Pencil className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-gray-500">{t.selectUrgency}</p>
                          <p className={cn(
                            'font-medium',
                            urgency === 'low' ? 'text-emerald-600' : urgency === 'medium' ? 'text-amber-600' : 'text-red-600'
                          )}>
                            {urgency === 'low' ? t.low : urgency === 'medium' ? t.medium : t.high}
                          </p>
                        </div>
                        <button onClick={() => setStep(1)} className="text-blue-500">
                          <Pencil className="w-4 h-4" />
                        </button>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">{t.describeIssue}</p>
                        <p className="text-sm text-gray-700">{description}</p>
                      </div>
                      {locationDescription && (
                        <div>
                          <p className="text-xs text-gray-500 mb-1">{t.nearestLandmark}</p>
                          <p className="text-sm text-gray-700">{locationDescription}</p>
                        </div>
                      )}
                      {image && (
                        <div>
                          <p className="text-xs text-gray-500 mb-1">{t.beforePhoto}</p>
                          <img src={image} alt="Preview" className="w-full h-32 object-cover rounded-xl" />
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setStep(2)}
                        className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 font-medium rounded-2xl hover:bg-gray-200 transition-all"
                      >
                        {t.previous}
                      </button>
                      <button
                        onClick={handleSubmit}
                        className="flex-1 py-3 px-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-2xl hover:shadow-lg transition-all"
                      >
                        {t.submitReport}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* My Reports Tab */}
          {activeTab === 'my-reports' && (
            <div className="p-4 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">{t.myReports}</h2>
              {userReports.map((report) => (
                <div
                  key={report.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedReport(expandedReport === report.id ? null : report.id)}
                    className="w-full p-4 text-left"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-xl">
                        {categories[report.category].emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900">
                            {language === 'ar' ? categories[report.category].labelAr : categories[report.category].label}
                          </p>
                          <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', getStatusColor(report.status))}>
                            {getStatusLabel(report.status)}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 truncate mt-1">
                          {language === 'ar' ? report.descriptionAr : report.description}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                          <span>#{report.id}</span>
                          <span>•</span>
                          <span>{new Date(report.submittedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="mt-4 flex items-center gap-1">
                      {['pending', 'verified', 'in-progress', 'resolved'].map((s, i) => {
                        const statusOrder = ['pending', 'verified', 'in-progress', 'resolved']
                        const currentIndex = statusOrder.indexOf(report.status)
                        const isActive = i <= currentIndex && report.status !== 'rejected'
                        const isCurrent = s === report.status
                        return (
                          <div key={s} className="flex-1 flex items-center">
                            <div className={cn(
                              'h-1.5 flex-1 rounded-full transition-all',
                              isActive ? 'bg-blue-500' : 'bg-gray-200',
                              isCurrent && 'animate-pulse'
                            )} />
                          </div>
                        )
                      })}
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                      <span>{language === 'ar' ? 'مُبلغ' : 'Reported'}</span>
                      <span>{language === 'ar' ? 'تم التحقق' : 'Verified'}</span>
                      <span>{language === 'ar' ? 'قيد التنفيذ' : 'In Progress'}</span>
                      <span>{language === 'ar' ? 'تم الحل' : 'Resolved'}</span>
                    </div>
                  </button>

                  {expandedReport === report.id && (
                    <div className="px-4 pb-4 border-t border-gray-100 pt-4 space-y-3">
                      <p className="text-sm text-gray-700">
                        {language === 'ar' ? report.descriptionAr : report.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <MapPin className="w-4 h-4" />
                        {language === 'ar' ? report.locationAr : report.location}
                      </div>
                      {report.assignedTo && (
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <User className="w-4 h-4" />
                          {language === 'ar' ? report.assignedToAr : report.assignedTo}
                          {report.estimatedTime && (
                            <span className="text-blue-500">({report.estimatedTime})</span>
                          )}
                        </div>
                      )}
                      {report.rejectReason && (
                        <div className="flex items-center gap-2 text-sm text-red-500">
                          <AlertCircle className="w-4 h-4" />
                          {language === 'ar' ? report.rejectReasonAr : report.rejectReason}
                        </div>
                      )}
                      <button
                        onClick={() => router.push(`/report/${report.id}`)}
                        className="w-full mt-3 py-2 px-4 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center gap-2"
                      >
                        {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                        <ChevronRight className={cn('w-4 h-4', language === 'ar' && 'rotate-180')} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Map Tab */}
          {activeTab === 'map' && (
            <div className="h-[calc(100vh-140px)]">
              <MapComponent
                reports={mockReports}
                language={language}
                userReportIds={userReports.map(r => r.id)}
              />
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="p-4 space-y-4">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {language === 'ar' ? user.nameAr : user.name}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {t.nationalId}: {user.nationalId.slice(0, 3)}***{user.nationalId.slice(-3)}
                    </p>
                    <p className="text-sm text-gray-500">{user.phone}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-gray-900">{userReports.length}</p>
                    <p className="text-xs text-gray-500">{t.totalSubmitted}</p>
                  </div>
                  <div className="bg-emerald-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-600">
                      {userReports.filter(r => r.status === 'resolved').length}
                    </p>
                    <p className="text-xs text-gray-500">{t.resolved}</p>
                  </div>
                  <div className="bg-amber-50 rounded-2xl p-4 text-center">
                    <p className="text-2xl font-bold text-amber-600">
                      {userReports.filter(r => r.status === 'pending').length}
                    </p>
                    <p className="text-xs text-gray-500">{t.pending}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
                <div className="p-4 flex items-center justify-between">
                  <span className="text-gray-700">{t.notifications}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-gray-700">{t.language}</span>
                  <LanguageToggle className="!shadow-none !border-gray-200" />
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-3 px-4 border-2 border-red-200 text-red-500 font-medium rounded-2xl hover:bg-red-50 transition-all flex items-center justify-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                {t.signOut}
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 flex justify-around">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex flex-col items-center gap-1 py-2 px-4 rounded-xl transition-all',
                  isActive ? 'text-blue-500 bg-blue-50' : 'text-gray-400 hover:text-gray-600'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Success Overlay */}
        {showSuccess && (
          <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center z-50 p-6">
            {/* Confetti */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 animate-confetti"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${50 + Math.random() * 30}%`,
                    backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][Math.floor(Math.random() * 5)],
                    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                    animationDelay: `${Math.random() * 0.5}s`,
                  }}
                />
              ))}
            </div>
            
            {/* Success Icon */}
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-emerald-500" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" opacity="0.3" />
                <path
                  d="M30 50 L45 65 L70 35"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="100"
                  className="animate-checkmark"
                />
              </svg>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {t.reportSubmitted} 🎉
            </h2>
            <p className="text-gray-500 text-center mb-6">
              {t.reportReceived}
            </p>
            <p className="text-sm text-gray-400 mb-6">
              #URF-2024-0043
            </p>
            <button
              onClick={() => {
                setShowSuccess(false)
                setActiveTab('my-reports')
                resetForm()
              }}
              className="py-3 px-8 bg-blue-500 text-white font-medium rounded-2xl hover:bg-blue-600 transition-all"
            >
              {t.trackMyReport}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
