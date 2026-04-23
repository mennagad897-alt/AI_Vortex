"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ArrowLeft, 
  ArrowRight,
  Camera,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Save,
  X
} from "lucide-react"

export default function EditProfilePage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState({
    firstName: "أحمد",
    firstNameEn: "Ahmed",
    lastName: "محمد",
    lastNameEn: "Mohammed",
    email: "ahmed.m@email.com",
    phone: "+966 50 123 4567",
    district: "حي النخيل",
    districtEn: "Al Nakheel District",
    city: "الرياض",
    cityEn: "Riyadh",
    birthDate: "1990-05-15"
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    editProfile: language === 'ar' ? 'تعديل الملف الشخصي' : 'Edit Profile',
    back: language === 'ar' ? 'رجوع' : 'Back',
    personalInfo: language === 'ar' ? 'المعلومات الشخصية' : 'Personal Information',
    firstName: language === 'ar' ? 'الاسم الأول' : 'First Name',
    lastName: language === 'ar' ? 'اسم العائلة' : 'Last Name',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    phone: language === 'ar' ? 'رقم الهاتف' : 'Phone Number',
    location: language === 'ar' ? 'الموقع' : 'Location',
    district: language === 'ar' ? 'الحي' : 'District',
    city: language === 'ar' ? 'المدينة' : 'City',
    birthDate: language === 'ar' ? 'تاريخ الميلاد' : 'Birth Date',
    changePhoto: language === 'ar' ? 'تغيير الصورة' : 'Change Photo',
    save: language === 'ar' ? 'حفظ التغييرات' : 'Save Changes',
    cancel: language === 'ar' ? 'إلغاء' : 'Cancel',
    saving: language === 'ar' ? 'جاري الحفظ...' : 'Saving...'
  }

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft

  const handleSave = async () => {
    setSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setSaving(false)
    router.back()
  }

  return (
    <div className={cn(
      "min-h-screen bg-background",
      language === 'ar' && "rtl"
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="p-2 rounded-xl hover:bg-muted transition-colors"
            >
              <BackArrow className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold">{t.editProfile}</h1>
          </div>
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Photo */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white text-4xl font-bold">
              {language === 'ar' ? profile.firstName[0] : profile.firstNameEn[0]}
            </div>
            <button className="absolute bottom-0 end-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
              <Camera className="w-5 h-5" />
            </button>
          </div>
          <button className="mt-3 text-sm text-primary font-medium hover:underline">
            {t.changePhoto}
          </button>
        </div>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5" />
              {t.personalInfo}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">{t.firstName}</label>
                <Input
                  value={language === 'ar' ? profile.firstName : profile.firstNameEn}
                  onChange={(e) => setProfile({
                    ...profile, 
                    [language === 'ar' ? 'firstName' : 'firstNameEn']: e.target.value
                  })}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">{t.lastName}</label>
                <Input
                  value={language === 'ar' ? profile.lastName : profile.lastNameEn}
                  onChange={(e) => setProfile({
                    ...profile, 
                    [language === 'ar' ? 'lastName' : 'lastNameEn']: e.target.value
                  })}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {t.email}
              </label>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                className="rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {t.phone}
              </label>
              <Input
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                className="rounded-xl"
                dir="ltr"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {t.birthDate}
              </label>
              <Input
                type="date"
                value={profile.birthDate}
                onChange={(e) => setProfile({...profile, birthDate: e.target.value})}
                className="rounded-xl"
                dir="ltr"
              />
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <MapPin className="w-5 h-5" />
              {t.location}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">{t.district}</label>
              <Input
                value={language === 'ar' ? profile.district : profile.districtEn}
                onChange={(e) => setProfile({
                  ...profile, 
                  [language === 'ar' ? 'district' : 'districtEn']: e.target.value
                })}
                className="rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">{t.city}</label>
              <Input
                value={language === 'ar' ? profile.city : profile.cityEn}
                onChange={(e) => setProfile({
                  ...profile, 
                  [language === 'ar' ? 'city' : 'cityEn']: e.target.value
                })}
                className="rounded-xl"
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 pb-6">
          <Button
            variant="outline"
            className="flex-1 py-6 rounded-xl"
            onClick={() => router.back()}
          >
            {t.cancel}
          </Button>
          <Button
            className="flex-1 py-6 rounded-xl"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              <>
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin me-2" />
                {t.saving}
              </>
            ) : (
              <>
                <Save className="w-5 h-5 me-2" />
                {t.save}
              </>
            )}
          </Button>
        </div>
      </main>
    </div>
  )
}
