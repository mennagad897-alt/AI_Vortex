'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { 
  Bell, Camera, CheckCircle, ChevronLeft, Clock, MapPin, X, Upload,
  AlertTriangle
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useTranslation, mockReports, categories, type Report } from '@/lib/mock-data'
import { LanguageToggle } from '@/components/language-toggle'
import { NotificationBell } from '@/components/notification-bell'
import { cn } from '@/lib/utils'

const MapComponent = dynamic(() => import('@/components/map-view'), { 
  ssr: false,
  loading: () => <div className="w-full h-40 bg-gray-100 animate-pulse rounded-xl" />
})

export default function TechnicianPage() {
  const router = useRouter()
  const { language, user, isAuthenticated, logout } = useAppStore()
  const t = useTranslation(language)

  const [onDuty, setOnDuty] = useState(true)
  const [selectedTask, setSelectedTask] = useState<Report | null>(null)
  const [taskStatus, setTaskStatus] = useState<Record<string, 'pending' | 'in-progress' | 'done'>>({})
  const [proofImage, setProofImage] = useState<string | null>(null)
  const [completionNotes, setCompletionNotes] = useState('')
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  // Tasks assigned to this technician
  const myTasks = mockReports.filter(r => 
    r.assignedTo === 'Ahmed Hassan' || r.status === 'in-progress'
  ).slice(0, 5)

  const handleStartTask = (taskId: string) => {
    setTaskStatus(prev => ({ ...prev, [taskId]: 'in-progress' }))
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setProofImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleResolve = () => {
    if (!proofImage) {
      setToastMessage(t.uploadPhotoFirst)
      setShowToast(true)
      setTimeout(() => setShowToast(false), 3000)
      return
    }
    
    if (selectedTask) {
      setTaskStatus(prev => ({ ...prev, [selectedTask.id]: 'done' }))
      setSelectedTask(null)
      setProofImage(null)
      setCompletionNotes('')
    }
  }

  const getTaskStatus = (taskId: string, originalStatus: Report['status']) => {
    if (taskStatus[taskId]) return taskStatus[taskId]
    if (originalStatus === 'in-progress') return 'in-progress'
    return 'pending'
  }

  const getPriorityColor = (urgency: Report['urgency']) => {
    switch (urgency) {
      case 'high': return 'bg-red-500 text-white'
      case 'medium': return 'bg-amber-500 text-white'
      case 'low': return 'bg-emerald-500 text-white'
    }
  }

  const getPriorityLabel = (urgency: Report['urgency']) => {
    switch (urgency) {
      case 'high': return t.critical
      case 'medium': return t.medium
      case 'low': return t.low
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
      <div className="w-full max-w-sm min-h-screen bg-white shadow-xl relative">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          {selectedTask ? (
            <button 
              onClick={() => {
                setSelectedTask(null)
                setProofImage(null)
                setCompletionNotes('')
              }}
              className="flex items-center gap-2 text-gray-600"
            >
              <ChevronLeft className={cn('w-5 h-5', language === 'ar' && 'rotate-180')} />
              <span>{language === 'ar' ? 'رجوع' : 'Back'}</span>
            </button>
          ) : (
            <h1 className="text-lg font-bold text-gray-900">{t.myTasks}</h1>
          )}
          <div className="flex items-center gap-2">
            <NotificationBell />
            {/* Duty Toggle */}
            <button
              onClick={() => setOnDuty(!onDuty)}
              className={cn(
                'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
                onDuty ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
              )}
            >
              {onDuty ? t.onDuty : t.offDuty}
            </button>
          </div>
        </div>

        {/* Task List */}
        {!selectedTask && (
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <LanguageToggle className="!shadow-none" />
              <button
                onClick={handleLogout}
                className="text-sm text-red-500 font-medium"
              >
                {t.signOut}
              </button>
            </div>

            {myTasks.map((task) => {
              const status = getTaskStatus(task.id, task.status)
              const isDone = status === 'done'
              
              return (
                <div
                  key={task.id}
                  className={cn(
                    'bg-white rounded-2xl border shadow-sm overflow-hidden transition-all',
                    isDone ? 'border-emerald-200 bg-emerald-50/50' : 'border-gray-100'
                  )}
                >
                  <div className="p-4">
                    {/* Priority Badge */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                          {categories[task.category].emoji}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {language === 'ar' ? categories[task.category].labelAr : categories[task.category].label}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>~{(Math.random() * 3 + 0.5).toFixed(1)} km {t.fromYou}</span>
                          </div>
                        </div>
                      </div>
                      <span className={cn(
                        'px-2 py-1 text-xs font-bold rounded-lg',
                        getPriorityColor(task.urgency)
                      )}>
                        {getPriorityLabel(task.urgency)}
                      </span>
                    </div>

                    {/* Address */}
                    <p className="text-sm text-gray-600 mb-3">
                      {language === 'ar' ? task.locationAr : task.location}
                    </p>

                    {/* Time */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 mb-4">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{language === 'ar' ? 'تم التعيين' : 'Assigned'}: {new Date(task.submittedAt).toLocaleDateString()}</span>
                    </div>

                    {/* Status / Actions */}
                    {isDone ? (
                      <div className="flex items-center gap-2 text-emerald-600">
                        <CheckCircle className="w-5 h-5" />
                        <span className="font-medium">{t.resolved}</span>
                        <span className="text-xs text-gray-400 ml-auto">
                          {new Date().toLocaleTimeString()}
                        </span>
                      </div>
                    ) : status === 'in-progress' ? (
                      <button
                        onClick={() => setSelectedTask(task)}
                        className="w-full py-2.5 px-4 bg-indigo-500 text-white font-medium rounded-xl hover:bg-indigo-600 transition-all"
                      >
                        {language === 'ar' ? 'متابعة المهمة' : 'Continue Task'}
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          handleStartTask(task.id)
                          setSelectedTask(task)
                        }}
                        className="w-full py-2.5 px-4 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-all"
                      >
                        {t.startTask}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}

            {myTasks.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-emerald-400" />
                <p>{language === 'ar' ? 'لا توجد مهام حالياً' : 'No tasks at the moment'}</p>
              </div>
            )}
          </div>
        )}

        {/* Task Detail */}
        {selectedTask && (
          <div className="p-4 space-y-4">
            {/* Task Info */}
            <div className="bg-gray-50 rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{categories[selectedTask.category].emoji}</span>
                <div>
                  <h2 className="font-semibold text-gray-900">
                    {language === 'ar' ? categories[selectedTask.category].labelAr : categories[selectedTask.category].label}
                  </h2>
                  <span className="text-sm text-gray-500">#{selectedTask.id}</span>
                </div>
                <span className={cn(
                  'px-2 py-1 text-xs font-bold rounded-lg ml-auto',
                  getPriorityColor(selectedTask.urgency)
                )}>
                  {getPriorityLabel(selectedTask.urgency)}
                </span>
              </div>

              <p className="text-gray-700 mb-4">
                {language === 'ar' ? selectedTask.descriptionAr : selectedTask.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                {language === 'ar' ? selectedTask.locationAr : selectedTask.location}
              </div>
            </div>

            {/* Before Photo Placeholder */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                {language === 'ar' ? 'صورة البلاغ' : 'Report Photo'}
              </p>
              <div className="bg-gray-100 rounded-xl h-40 flex items-center justify-center text-gray-400">
                <Camera className="w-8 h-8" />
              </div>
            </div>

            {/* Mini Map */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">{t.map}</p>
              <div className="h-40 rounded-xl overflow-hidden">
                <MapComponent
                  reports={[selectedTask]}
                  language={language}
                  showLegend={false}
                  center={selectedTask.coordinates}
                  zoom={15}
                />
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm font-medium text-blue-700 mb-1">{t.instructions}</p>
              <p className="text-sm text-blue-600">
                {language === 'ar' 
                  ? 'يرجى التحقق من الموقع وإصلاح المشكلة. التقط صورة بعد الانتهاء.'
                  : 'Please verify the location and fix the issue. Take a photo after completion.'}
              </p>
            </div>

            {/* Upload Proof */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">{t.uploadProof}</p>
              {proofImage ? (
                <div className="relative rounded-xl overflow-hidden">
                  <img src={proofImage} alt="Proof" className="w-full h-48 object-cover" />
                  <button
                    onClick={() => setProofImage(null)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all">
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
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

            {/* Completion Notes */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">{t.completionNotes}</p>
              <textarea
                value={completionNotes}
                onChange={(e) => setCompletionNotes(e.target.value)}
                placeholder={language === 'ar' ? 'أضف ملاحظات...' : 'Add notes...'}
                rows={3}
                className="w-full p-3 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              />
            </div>

            {/* Resolve Button */}
            <button
              onClick={handleResolve}
              disabled={!proofImage}
              className={cn(
                'w-full py-3 px-4 font-semibold rounded-2xl flex items-center justify-center gap-2 transition-all',
                proofImage
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              )}
            >
              <CheckCircle className="w-5 h-5" />
              {t.markResolved}
            </button>
          </div>
        )}

        {/* Toast */}
        {showToast && (
          <div className="fixed bottom-20 left-4 right-4 max-w-sm mx-auto z-50 animate-slide-down">
            <div className="bg-red-500 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-3">
              <AlertTriangle className="w-5 h-5" />
              <span className="text-sm font-medium">{toastMessage}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
