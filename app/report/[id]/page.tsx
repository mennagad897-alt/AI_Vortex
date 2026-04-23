'use client'

import { useState, useEffect, use } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { mockReports, categories, type Report } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import LanguageToggle from '@/components/language-toggle'
import dynamic from 'next/dynamic'
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Clock,
  User,
  Phone,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  MessageSquare,
  Send,
  Image as ImageIcon,
} from 'lucide-react'

const MapView = dynamic(() => import('@/components/map-view'), { ssr: false })

const labels = {
  en: {
    reportDetails: 'Report Details',
    back: 'Back',
    reportId: 'Report ID',
    category: 'Category',
    description: 'Description',
    location: 'Location',
    district: 'District',
    submittedAt: 'Submitted At',
    status: 'Status',
    urgency: 'Urgency',
    citizenInfo: 'Citizen Information',
    name: 'Name',
    phone: 'Phone',
    timeline: 'Timeline',
    photos: 'Photos',
    comments: 'Comments',
    addComment: 'Add a comment...',
    send: 'Send',
    pending: 'Pending',
    verified: 'Verified',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    rejected: 'Rejected',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    reportSubmitted: 'Report Submitted',
    reportVerified: 'Report Verified',
    technicianAssigned: 'Technician Assigned',
    workStarted: 'Work Started',
    reportResolved: 'Report Resolved',
    assignedTechnician: 'Assigned Technician',
    actions: 'Actions',
    verifyReport: 'Verify Report',
    rejectReport: 'Reject Report',
    markResolved: 'Mark as Resolved',
  },
  ar: {
    reportDetails: 'تفاصيل البلاغ',
    back: 'رجوع',
    reportId: 'رقم البلاغ',
    category: 'الفئة',
    description: 'الوصف',
    location: 'الموقع',
    district: 'الحي',
    submittedAt: 'تاريخ الإرسال',
    status: 'الحالة',
    urgency: 'الأولوية',
    citizenInfo: 'معلومات المواطن',
    name: 'الاسم',
    phone: 'الهاتف',
    timeline: 'الجدول الزمني',
    photos: 'الصور',
    comments: 'التعليقات',
    addComment: 'أضف تعليق...',
    send: 'إرسال',
    pending: 'قيد الانتظار',
    verified: 'تم التحقق',
    inProgress: 'قيد التنفيذ',
    resolved: 'تم الحل',
    rejected: 'مرفوض',
    high: 'عالية',
    medium: 'متوسطة',
    low: 'منخفضة',
    reportSubmitted: 'تم إرسال البلاغ',
    reportVerified: 'تم التحقق من البلاغ',
    technicianAssigned: 'تم تعيين فني',
    workStarted: 'بدء العمل',
    reportResolved: 'تم حل البلاغ',
    assignedTechnician: 'الفني المسؤول',
    actions: 'الإجراءات',
    verifyReport: 'التحقق من البلاغ',
    rejectReport: 'رفض البلاغ',
    markResolved: 'تعيين كمحلول',
  },
}

interface TimelineItem {
  id: string
  action: string
  actionAr: string
  time: string
  user?: string
  userAr?: string
  completed: boolean
}

interface Comment {
  id: string
  user: string
  userAr: string
  role: string
  roleAr: string
  message: string
  messageAr: string
  time: string
}

export default function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const router = useRouter()
  const { language, user } = useAppStore()
  const t = labels[language]
  const isRTL = language === 'ar'

  const [report, setReport] = useState<Report | null>(null)
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    const found = mockReports.find((r) => r.id === resolvedParams.id)
    if (found) {
      setReport(found)
    }
  }, [resolvedParams.id])

  if (!report) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const timeline: TimelineItem[] = [
    {
      id: '1',
      action: 'Report Submitted',
      actionAr: 'تم إرسال البلاغ',
      time: report.submittedAt,
      completed: true,
    },
    {
      id: '2',
      action: 'Report Verified',
      actionAr: 'تم التحقق من البلاغ',
      time: '2024-01-16 10:30',
      completed: report.status !== 'pending',
    },
    {
      id: '3',
      action: 'Technician Assigned',
      actionAr: 'تم تعيين فني',
      time: '2024-01-16 11:00',
      user: 'Ahmed Hassan',
      userAr: 'أحمد حسن',
      completed: report.status === 'in-progress' || report.status === 'resolved',
    },
    {
      id: '4',
      action: 'Work Started',
      actionAr: 'بدء العمل',
      time: '2024-01-16 14:00',
      completed: report.status === 'in-progress' || report.status === 'resolved',
    },
    {
      id: '5',
      action: 'Report Resolved',
      actionAr: 'تم حل البلاغ',
      time: '2024-01-17 09:00',
      completed: report.status === 'resolved',
    },
  ]

  const comments: Comment[] = [
    {
      id: '1',
      user: 'Sara Mostafa',
      userAr: 'سارة مصطفى',
      role: 'District Manager',
      roleAr: 'مدير الحي',
      message: 'Report verified. Assigning to nearest available technician.',
      messageAr: 'تم التحقق من البلاغ. جاري تعيين أقرب فني متاح.',
      time: '2h ago',
    },
    {
      id: '2',
      user: 'Ahmed Hassan',
      userAr: 'أحمد حسن',
      role: 'Technician',
      roleAr: 'فني',
      message: 'On my way to the location. ETA 30 minutes.',
      messageAr: 'في الطريق للموقع. الوصول المتوقع 30 دقيقة.',
      time: '1h ago',
    },
  ]

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'verified':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'in-progress':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200'
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200'
    }
  }

  const getUrgencyColor = (urgency: Report['urgency']) => {
    switch (urgency) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'medium':
        return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'low':
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const statusLabels: Record<Report['status'], string> = {
    pending: t.pending,
    verified: t.verified,
    'in-progress': t.inProgress,
    resolved: t.resolved,
    rejected: t.rejected,
  }

  const urgencyLabels: Record<Report['urgency'], string> = {
    high: t.high,
    medium: t.medium,
    low: t.low,
  }

  return (
    <div className="min-h-screen bg-muted/30" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.back()}
            >
              {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
            </Button>
            <div>
              <h1 className="font-semibold text-foreground">{t.reportDetails}</h1>
              <p className="text-sm text-muted-foreground font-mono">{report.id}</p>
            </div>
          </div>
          <LanguageToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Report Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-2xl">
                    {categories[report.category].emoji}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-foreground mb-1">
                      {isRTL
                        ? categories[report.category].labelAr
                        : categories[report.category].label}
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className={getStatusColor(report.status)}>
                        {statusLabels[report.status]}
                      </Badge>
                      <Badge variant="outline" className={getUrgencyColor(report.urgency)}>
                        {urgencyLabels[report.urgency]} {t.urgency}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-1">
                      {t.description}
                    </h3>
                    <p className="text-foreground">
                      {isRTL ? report.descriptionAr : report.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{t.location}</p>
                        <p className="text-foreground">
                          {isRTL ? report.addressAr : report.address}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{t.submittedAt}</p>
                        <p className="text-foreground">
                          {new Date(report.submittedAt).toLocaleString(
                            isRTL ? 'ar-EG' : 'en-US'
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {t.location}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 rounded-xl overflow-hidden">
                  <MapView
                    reports={[report]}
                    language={language}
                    showLegend={false}
                    center={report.coordinates}
                    zoom={15}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Photos */}
            {report.photos && report.photos.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    {t.photos}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {report.photos.map((photo, index) => (
                      <div
                        key={index}
                        className="aspect-square rounded-xl bg-muted overflow-hidden"
                      >
                        <img
                          src={photo}
                          alt={`Report photo ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Comments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  {t.comments}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium shrink-0">
                        {(isRTL ? comment.userAr : comment.user).charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-foreground">
                            {isRTL ? comment.userAr : comment.user}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            {isRTL ? comment.roleAr : comment.role}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {isRTL ? comment.messageAr : comment.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Textarea
                    placeholder={t.addComment}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="min-h-[80px]"
                  />
                  <Button size="icon" className="shrink-0 h-[80px]">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Citizen Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5" />
                  {t.citizenInfo}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {(isRTL ? report.citizenNameAr : report.citizenName).charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {isRTL ? report.citizenNameAr : report.citizenName}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Phone className="w-3 h-3" />
                      {report.citizenPhone}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  {t.timeline}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {timeline.map((item, index) => (
                    <div key={item.id} className="flex gap-3 pb-6 last:pb-0">
                      {/* Line */}
                      {index < timeline.length - 1 && (
                        <div
                          className={cn(
                            'absolute w-0.5 h-full top-6',
                            isRTL ? 'right-[11px]' : 'left-[11px]',
                            item.completed ? 'bg-primary' : 'bg-muted'
                          )}
                          style={{ height: 'calc(100% - 24px)' }}
                        />
                      )}
                      {/* Dot */}
                      <div
                        className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10',
                          item.completed
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {item.completed ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-current" />
                        )}
                      </div>
                      {/* Content */}
                      <div className="flex-1">
                        <p
                          className={cn(
                            'font-medium',
                            item.completed ? 'text-foreground' : 'text-muted-foreground'
                          )}
                        >
                          {isRTL ? item.actionAr : item.action}
                        </p>
                        {item.user && (
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? item.userAr : item.user}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(item.time).toLocaleString(isRTL ? 'ar-EG' : 'en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            {user && (user.role === 'manager' || user.role === 'governor') && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.actions}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {report.status === 'pending' && (
                    <>
                      <Button className="w-full" variant="default">
                        <CheckCircle2 className="w-4 h-4 me-2" />
                        {t.verifyReport}
                      </Button>
                      <Button className="w-full" variant="destructive">
                        <XCircle className="w-4 h-4 me-2" />
                        {t.rejectReport}
                      </Button>
                    </>
                  )}
                  {report.status === 'in-progress' && (
                    <Button className="w-full" variant="default">
                      <CheckCircle2 className="w-4 h-4 me-2" />
                      {t.markResolved}
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
