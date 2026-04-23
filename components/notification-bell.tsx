'use client'

import { useState } from 'react'
import { Bell, CheckCircle, AlertTriangle, Clock, Wrench } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useTranslation } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, notifications, markAllRead } = useAppStore()
  const t = useTranslation(language)
  
  const unreadCount = notifications.filter((n) => !n.read).length

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'task':
        return <Wrench className="w-4 h-4 text-blue-500" />
      case 'status':
        return <Clock className="w-4 h-4 text-indigo-500" />
      case 'sla':
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-emerald-500" />
      default:
        return <Bell className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'relative p-2 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm',
          'hover:bg-white hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95'
        )}
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className={cn(
              'absolute z-50 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-slide-down',
              language === 'ar' ? 'left-0' : 'right-0'
            )}
          >
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">{t.notifications}</h3>
              <button
                onClick={() => {
                  markAllRead()
                }}
                className="text-sm text-blue-500 hover:text-blue-600 font-medium"
              >
                {t.markAllRead}
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  {t.noNotifications}
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={cn(
                      'p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer',
                      !notification.read && 'bg-blue-50/50',
                      !notification.read && (language === 'ar' ? 'border-r-4 border-r-blue-500' : 'border-l-4 border-l-blue-500')
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 line-clamp-2">
                          {language === 'ar' ? notification.messageAr : notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
