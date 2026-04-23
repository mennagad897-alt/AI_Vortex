"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  ArrowRight,
  Bell,
  CheckCircle,
  AlertTriangle,
  Clock,
  MessageCircle,
  Wrench,
  X,
  Check,
  Trash2,
  Settings
} from "lucide-react"

const mockNotifications = [
  {
    id: 1,
    type: "status_update",
    titleAr: "تم تحديث حالة البلاغ",
    titleEn: "Report Status Updated",
    messageAr: "البلاغ #R001 الآن قيد المعالجة من قبل الفني أحمد",
    messageEn: "Report #R001 is now being processed by technician Ahmed",
    time: "5 min",
    timeAr: "5 دقائق",
    read: false,
    icon: Clock
  },
  {
    id: 2,
    type: "completed",
    titleAr: "تم إصلاح المشكلة",
    titleEn: "Issue Resolved",
    messageAr: "تم إصلاح الحفرة في شارع الملك فهد بنجاح",
    messageEn: "Pothole on King Fahd Street has been successfully fixed",
    time: "1 hour",
    timeAr: "ساعة",
    read: false,
    icon: CheckCircle
  },
  {
    id: 3,
    type: "comment",
    titleAr: "تعليق جديد",
    titleEn: "New Comment",
    messageAr: "أضاف مدير المنطقة تعليقًا على بلاغك #R003",
    messageEn: "District manager added a comment on your report #R003",
    time: "3 hours",
    timeAr: "3 ساعات",
    read: true,
    icon: MessageCircle
  },
  {
    id: 4,
    type: "assigned",
    titleAr: "تم تعيين فني",
    titleEn: "Technician Assigned",
    messageAr: "تم تعيين الفني محمد لإصلاح إنارة الشارع",
    messageEn: "Technician Mohammed assigned to fix street light",
    time: "Yesterday",
    timeAr: "أمس",
    read: true,
    icon: Wrench
  },
  {
    id: 5,
    type: "alert",
    titleAr: "تنبيه عاجل",
    titleEn: "Urgent Alert",
    messageAr: "تم اكتشاف تسرب مياه رئيسي في منطقتك",
    messageEn: "Major water leak detected in your area",
    time: "2 days",
    timeAr: "يومين",
    read: true,
    icon: AlertTriangle
  }
]

export default function NotificationsPage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    notifications: language === 'ar' ? 'الإشعارات' : 'Notifications',
    back: language === 'ar' ? 'رجوع' : 'Back',
    all: language === 'ar' ? 'الكل' : 'All',
    unread: language === 'ar' ? 'غير مقروءة' : 'Unread',
    markAllRead: language === 'ar' ? 'تحديد الكل كمقروء' : 'Mark all as read',
    noNotifications: language === 'ar' ? 'لا توجد إشعارات' : 'No notifications',
    ago: language === 'ar' ? 'منذ' : 'ago',
    today: language === 'ar' ? 'اليوم' : 'Today',
    earlier: language === 'ar' ? 'سابقًا' : 'Earlier'
  }

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getIconColor = (type: string) => {
    switch(type) {
      case 'completed': return 'text-green-500 bg-green-500/10'
      case 'alert': return 'text-red-500 bg-red-500/10'
      case 'status_update': return 'text-blue-500 bg-blue-500/10'
      case 'comment': return 'text-purple-500 bg-purple-500/10'
      case 'assigned': return 'text-orange-500 bg-orange-500/10'
      default: return 'text-muted-foreground bg-muted'
    }
  }

  // Group notifications by time
  const todayNotifications = filteredNotifications.slice(0, 2)
  const earlierNotifications = filteredNotifications.slice(2)

  return (
    <div className={cn(
      "min-h-screen bg-background",
      language === 'ar' && "rtl"
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 rounded-xl hover:bg-muted transition-colors"
              >
                <BackArrow className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold">{t.notifications}</h1>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                    {unreadCount}
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={() => router.push('/settings')}
              className="p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setFilter('all')}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                filter === 'all' 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              {t.all}
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                filter === 'unread' 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              {t.unread} {unreadCount > 0 && `(${unreadCount})`}
            </button>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="ms-auto px-4 py-2 text-sm text-primary font-medium hover:underline"
              >
                {t.markAllRead}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-4">
        {filteredNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Bell className="w-16 h-16 text-muted-foreground/30 mb-4" />
            <p className="text-muted-foreground">{t.noNotifications}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Today */}
            {todayNotifications.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">
                  {t.today}
                </h3>
                <div className="space-y-2">
                  {todayNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      language={language}
                      t={t}
                      getIconColor={getIconColor}
                      markAsRead={markAsRead}
                      deleteNotification={deleteNotification}
                      router={router}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Earlier */}
            {earlierNotifications.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-3 px-1">
                  {t.earlier}
                </h3>
                <div className="space-y-2">
                  {earlierNotifications.map((notification) => (
                    <NotificationItem
                      key={notification.id}
                      notification={notification}
                      language={language}
                      t={t}
                      getIconColor={getIconColor}
                      markAsRead={markAsRead}
                      deleteNotification={deleteNotification}
                      router={router}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

interface NotificationItemProps {
  notification: typeof mockNotifications[0]
  language: 'ar' | 'en'
  t: Record<string, string>
  getIconColor: (type: string) => string
  markAsRead: (id: number) => void
  deleteNotification: (id: number) => void
  router: ReturnType<typeof useRouter>
}

function NotificationItem({ 
  notification, 
  language, 
  t,
  getIconColor,
  markAsRead,
  deleteNotification,
  router
}: NotificationItemProps) {
  const Icon = notification.icon

  return (
    <div 
      className={cn(
        "relative p-4 rounded-2xl transition-all group",
        notification.read ? "bg-background" : "bg-primary/5 border border-primary/10"
      )}
    >
      <div className="flex gap-3">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
          getIconColor(notification.type)
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-medium">
                {language === 'ar' ? notification.titleAr : notification.titleEn}
              </p>
              <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                {language === 'ar' ? notification.messageAr : notification.messageEn}
              </p>
            </div>
            {!notification.read && (
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {t.ago} {language === 'ar' ? notification.timeAr : notification.time}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="absolute top-2 end-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {!notification.read && (
          <button
            onClick={() => markAsRead(notification.id)}
            className="p-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
            title={language === 'ar' ? 'تحديد كمقروء' : 'Mark as read'}
          >
            <Check className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => deleteNotification(notification.id)}
          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-500 transition-colors"
          title={language === 'ar' ? 'حذف' : 'Delete'}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
