"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { 
  ArrowLeft, 
  ArrowRight,
  Bell, 
  Globe, 
  Moon, 
  Sun, 
  Shield, 
  Smartphone,
  Mail,
  MessageSquare,
  Volume2,
  Vibrate,
  MapPin,
  Eye,
  Lock,
  LogOut,
  ChevronRight,
  User,
  HelpCircle
} from "lucide-react"

export default function SettingsPage() {
  const router = useRouter()
  const { language, setLanguage } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    sound: true,
    vibration: true
  })
  const [privacy, setPrivacy] = useState({
    locationSharing: true,
    showProfile: true,
    anonymousReports: false
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    settings: language === 'ar' ? 'الإعدادات' : 'Settings',
    back: language === 'ar' ? 'رجوع' : 'Back',
    appearance: language === 'ar' ? 'المظهر' : 'Appearance',
    darkMode: language === 'ar' ? 'الوضع الداكن' : 'Dark Mode',
    darkModeDesc: language === 'ar' ? 'تفعيل الوضع الداكن للتطبيق' : 'Enable dark mode for the app',
    language: language === 'ar' ? 'اللغة' : 'Language',
    languageDesc: language === 'ar' ? 'اختر لغة التطبيق' : 'Choose app language',
    arabic: language === 'ar' ? 'العربية' : 'Arabic',
    english: language === 'ar' ? 'الإنجليزية' : 'English',
    notifications: language === 'ar' ? 'الإشعارات' : 'Notifications',
    pushNotif: language === 'ar' ? 'إشعارات الدفع' : 'Push Notifications',
    pushNotifDesc: language === 'ar' ? 'تلقي إشعارات على جهازك' : 'Receive notifications on your device',
    emailNotif: language === 'ar' ? 'إشعارات البريد' : 'Email Notifications',
    emailNotifDesc: language === 'ar' ? 'تلقي التحديثات عبر البريد الإلكتروني' : 'Receive updates via email',
    smsNotif: language === 'ar' ? 'إشعارات الرسائل' : 'SMS Notifications',
    smsNotifDesc: language === 'ar' ? 'تلقي رسائل نصية للتحديثات المهمة' : 'Receive text messages for important updates',
    sound: language === 'ar' ? 'الصوت' : 'Sound',
    soundDesc: language === 'ar' ? 'تشغيل صوت الإشعارات' : 'Play notification sounds',
    vibration: language === 'ar' ? 'الاهتزاز' : 'Vibration',
    vibrationDesc: language === 'ar' ? 'اهتزاز الجهاز عند الإشعارات' : 'Vibrate device for notifications',
    privacy: language === 'ar' ? 'الخصوصية والأمان' : 'Privacy & Security',
    locationSharing: language === 'ar' ? 'مشاركة الموقع' : 'Location Sharing',
    locationSharingDesc: language === 'ar' ? 'السماح للتطبيق بالوصول لموقعك' : 'Allow app to access your location',
    showProfile: language === 'ar' ? 'إظهار الملف الشخصي' : 'Show Profile',
    showProfileDesc: language === 'ar' ? 'السماح للآخرين برؤية ملفك الشخصي' : 'Allow others to see your profile',
    anonymousReports: language === 'ar' ? 'البلاغات المجهولة' : 'Anonymous Reports',
    anonymousReportsDesc: language === 'ar' ? 'إرسال البلاغات بشكل مجهول' : 'Submit reports anonymously',
    account: language === 'ar' ? 'الحساب' : 'Account',
    editProfile: language === 'ar' ? 'تعديل الملف الشخصي' : 'Edit Profile',
    changePassword: language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password',
    help: language === 'ar' ? 'المساعدة والدعم' : 'Help & Support',
    logout: language === 'ar' ? 'تسجيل الخروج' : 'Logout',
    logoutConfirm: language === 'ar' ? 'هل أنت متأكد من تسجيل الخروج؟' : 'Are you sure you want to logout?'
  }

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight

  return (
    <div className={cn(
      "min-h-screen bg-background",
      language === 'ar' && "rtl"
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <BackArrow className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">{t.settings}</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              {t.appearance}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="font-medium">{t.darkMode}</p>
                <p className="text-sm text-muted-foreground">{t.darkModeDesc}</p>
              </div>
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
            </div>
            <div className="border-t border-border pt-4">
              <div className="space-y-0.5 mb-3">
                <p className="font-medium flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  {t.language}
                </p>
                <p className="text-sm text-muted-foreground">{t.languageDesc}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setLanguage('ar')}
                  className={cn(
                    "flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium",
                    language === 'ar' 
                      ? "border-primary bg-primary/10 text-primary" 
                      : "border-border hover:border-muted-foreground"
                  )}
                >
                  {t.arabic}
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={cn(
                    "flex-1 py-3 px-4 rounded-xl border-2 transition-all font-medium",
                    language === 'en' 
                      ? "border-primary bg-primary/10 text-primary" 
                      : "border-border hover:border-muted-foreground"
                  )}
                >
                  {t.english}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              {t.notifications}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.pushNotif}</p>
                  <p className="text-sm text-muted-foreground">{t.pushNotifDesc}</p>
                </div>
              </div>
              <Switch
                checked={notifications.push}
                onCheckedChange={(v) => setNotifications({...notifications, push: v})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.emailNotif}</p>
                  <p className="text-sm text-muted-foreground">{t.emailNotifDesc}</p>
                </div>
              </div>
              <Switch
                checked={notifications.email}
                onCheckedChange={(v) => setNotifications({...notifications, email: v})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.smsNotif}</p>
                  <p className="text-sm text-muted-foreground">{t.smsNotifDesc}</p>
                </div>
              </div>
              <Switch
                checked={notifications.sms}
                onCheckedChange={(v) => setNotifications({...notifications, sms: v})}
              />
            </div>
            <div className="border-t border-border pt-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.sound}</p>
                  <p className="text-sm text-muted-foreground">{t.soundDesc}</p>
                </div>
              </div>
              <Switch
                checked={notifications.sound}
                onCheckedChange={(v) => setNotifications({...notifications, sound: v})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Vibrate className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.vibration}</p>
                  <p className="text-sm text-muted-foreground">{t.vibrationDesc}</p>
                </div>
              </div>
              <Switch
                checked={notifications.vibration}
                onCheckedChange={(v) => setNotifications({...notifications, vibration: v})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              {t.privacy}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.locationSharing}</p>
                  <p className="text-sm text-muted-foreground">{t.locationSharingDesc}</p>
                </div>
              </div>
              <Switch
                checked={privacy.locationSharing}
                onCheckedChange={(v) => setPrivacy({...privacy, locationSharing: v})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.showProfile}</p>
                  <p className="text-sm text-muted-foreground">{t.showProfileDesc}</p>
                </div>
              </div>
              <Switch
                checked={privacy.showProfile}
                onCheckedChange={(v) => setPrivacy({...privacy, showProfile: v})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <div className="space-y-0.5">
                  <p className="font-medium">{t.anonymousReports}</p>
                  <p className="text-sm text-muted-foreground">{t.anonymousReportsDesc}</p>
                </div>
              </div>
              <Switch
                checked={privacy.anonymousReports}
                onCheckedChange={(v) => setPrivacy({...privacy, anonymousReports: v})}
              />
            </div>
          </CardContent>
        </Card>

        {/* Account */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              {t.account}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <button
              onClick={() => router.push('/profile/edit')}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{t.editProfile}</span>
              </div>
              <ForwardArrow className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => router.push('/change-password')}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{t.changePassword}</span>
              </div>
              <ForwardArrow className="w-5 h-5 text-muted-foreground" />
            </button>
            <button
              onClick={() => router.push('/help')}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{t.help}</span>
              </div>
              <ForwardArrow className="w-5 h-5 text-muted-foreground" />
            </button>
          </CardContent>
        </Card>

        {/* Logout Button */}
        <Button
          variant="destructive"
          className="w-full py-6 text-base font-medium"
          onClick={() => {
            if (confirm(t.logoutConfirm)) {
              router.push('/')
            }
          }}
        >
          <LogOut className="w-5 h-5 me-2" />
          {t.logout}
        </Button>
      </main>
    </div>
  )
}
