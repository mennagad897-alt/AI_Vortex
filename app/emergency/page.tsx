"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  ArrowLeft, 
  ArrowRight,
  AlertTriangle,
  Phone,
  Flame,
  Droplets,
  Zap,
  Car,
  Building,
  Trees,
  Shield,
  ChevronRight,
  MapPin,
  Clock,
  Send
} from "lucide-react"

const emergencyTypes = [
  {
    id: 'water',
    labelAr: 'تسرب مياه رئيسي',
    labelEn: 'Major Water Leak',
    descAr: 'تسرب كبير يؤثر على الشارع أو المباني',
    descEn: 'Large leak affecting street or buildings',
    icon: Droplets,
    color: 'text-blue-500 bg-blue-500/10',
    hotline: '939'
  },
  {
    id: 'electric',
    labelAr: 'عطل كهرباء خطير',
    labelEn: 'Dangerous Electrical Fault',
    descAr: 'أسلاك مكشوفة أو انقطاع واسع',
    descEn: 'Exposed wires or widespread outage',
    icon: Zap,
    color: 'text-yellow-500 bg-yellow-500/10',
    hotline: '920001100'
  },
  {
    id: 'fire',
    labelAr: 'حريق',
    labelEn: 'Fire Emergency',
    descAr: 'حريق في مبنى أو منطقة عامة',
    descEn: 'Fire in building or public area',
    icon: Flame,
    color: 'text-red-500 bg-red-500/10',
    hotline: '998'
  },
  {
    id: 'collapse',
    labelAr: 'انهيار أو سقوط',
    labelEn: 'Collapse or Fall',
    descAr: 'انهيار مبنى أو سقوط أشجار',
    descEn: 'Building collapse or fallen trees',
    icon: Building,
    color: 'text-orange-500 bg-orange-500/10',
    hotline: '911'
  },
  {
    id: 'road',
    labelAr: 'خطر على الطريق',
    labelEn: 'Road Hazard',
    descAr: 'حفرة كبيرة أو عائق خطير',
    descEn: 'Large pothole or dangerous obstacle',
    icon: Car,
    color: 'text-purple-500 bg-purple-500/10',
    hotline: '993'
  },
  {
    id: 'sewage',
    labelAr: 'تسرب صرف صحي',
    labelEn: 'Sewage Overflow',
    descAr: 'فيضان مجاري في الشارع',
    descEn: 'Sewer overflow in street',
    icon: Trees,
    color: 'text-green-500 bg-green-500/10',
    hotline: '939'
  }
]

export default function EmergencyPage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    emergency: language === 'ar' ? 'بلاغ طوارئ' : 'Emergency Report',
    back: language === 'ar' ? 'رجوع' : 'Back',
    selectType: language === 'ar' ? 'اختر نوع الطوارئ' : 'Select Emergency Type',
    selectTypeDesc: language === 'ar' ? 'اختر النوع الأقرب للمشكلة' : 'Choose the type closest to your issue',
    quickCall: language === 'ar' ? 'اتصال سريع' : 'Quick Call',
    submitEmergency: language === 'ar' ? 'إرسال بلاغ طوارئ' : 'Submit Emergency Report',
    submitting: language === 'ar' ? 'جاري الإرسال...' : 'Submitting...',
    useLocation: language === 'ar' ? 'استخدام موقعي الحالي' : 'Use My Current Location',
    priority: language === 'ar' ? 'أولوية قصوى' : 'Highest Priority',
    responseTime: language === 'ar' ? 'وقت الاستجابة المتوقع: 15-30 دقيقة' : 'Expected response time: 15-30 minutes',
    emergencyNumbers: language === 'ar' ? 'أرقام الطوارئ' : 'Emergency Numbers',
    civilDefense: language === 'ar' ? 'الدفاع المدني' : 'Civil Defense',
    police: language === 'ar' ? 'الشرطة' : 'Police',
    ambulance: language === 'ar' ? 'الإسعاف' : 'Ambulance',
    successTitle: language === 'ar' ? 'تم إرسال البلاغ' : 'Report Submitted',
    successDesc: language === 'ar' ? 'سيتم التواصل معك خلال دقائق' : 'You will be contacted within minutes',
    trackReport: language === 'ar' ? 'تتبع البلاغ' : 'Track Report',
    newReport: language === 'ar' ? 'بلاغ جديد' : 'New Report'
  }

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft
  const ForwardArrow = language === 'ar' ? ArrowLeft : ArrowRight

  const handleSubmit = async () => {
    if (!selectedType) return
    setSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className={cn(
        "min-h-screen bg-background flex flex-col items-center justify-center p-8",
        language === 'ar' && "rtl"
      )}>
        <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-6">
          <Shield className="w-12 h-12 text-green-500" />
        </div>
        <h1 className="text-2xl font-bold text-center mb-2">{t.successTitle}</h1>
        <p className="text-muted-foreground text-center mb-2">{t.successDesc}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Clock className="w-4 h-4" />
          {t.responseTime}
        </div>
        <div className="w-full max-w-xs space-y-3">
          <Button className="w-full py-6" onClick={() => router.push('/citizen')}>
            {t.trackReport}
          </Button>
          <Button variant="outline" className="w-full py-6" onClick={() => {
            setSubmitted(false)
            setSelectedType(null)
          }}>
            {t.newReport}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "min-h-screen bg-background",
      language === 'ar' && "rtl"
    )}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-red-500 text-white">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors"
          >
            <BackArrow className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            <h1 className="text-xl font-bold">{t.emergency}</h1>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Emergency Numbers */}
        <Card className="border-red-500/20 bg-red-500/5">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Phone className="w-4 h-4 text-red-500" />
              {t.emergencyNumbers}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              <a
                href="tel:998"
                className="flex flex-col items-center p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 transition-colors"
              >
                <Flame className="w-6 h-6 text-red-500 mb-1" />
                <span className="text-sm font-medium">{t.civilDefense}</span>
                <span className="text-xs text-muted-foreground">998</span>
              </a>
              <a
                href="tel:911"
                className="flex flex-col items-center p-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 transition-colors"
              >
                <Shield className="w-6 h-6 text-blue-500 mb-1" />
                <span className="text-sm font-medium">{t.police}</span>
                <span className="text-xs text-muted-foreground">911</span>
              </a>
              <a
                href="tel:997"
                className="flex flex-col items-center p-3 rounded-xl bg-green-500/10 hover:bg-green-500/20 transition-colors"
              >
                <Car className="w-6 h-6 text-green-500 mb-1" />
                <span className="text-sm font-medium">{t.ambulance}</span>
                <span className="text-xs text-muted-foreground">997</span>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Select Emergency Type */}
        <div>
          <h2 className="text-lg font-bold mb-1">{t.selectType}</h2>
          <p className="text-sm text-muted-foreground mb-4">{t.selectTypeDesc}</p>
          
          <div className="grid grid-cols-2 gap-3">
            {emergencyTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={cn(
                  "p-4 rounded-2xl border-2 transition-all text-start",
                  selectedType === type.id 
                    ? "border-red-500 bg-red-500/5" 
                    : "border-border hover:border-muted-foreground"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center mb-3",
                  type.color
                )}>
                  <type.icon className="w-5 h-5" />
                </div>
                <p className="font-medium">
                  {language === 'ar' ? type.labelAr : type.labelEn}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {language === 'ar' ? type.descAr : type.descEn}
                </p>
                {selectedType === type.id && (
                  <a
                    href={`tel:${type.hotline}`}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-3 flex items-center gap-2 text-sm text-red-500 font-medium"
                  >
                    <Phone className="w-4 h-4" />
                    {t.quickCall}: {type.hotline}
                  </a>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Location */}
        {selectedType && (
          <Card>
            <CardContent className="p-4">
              <button className="w-full flex items-center justify-between p-3 rounded-xl bg-muted hover:bg-muted/80 transition-colors">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="font-medium">{t.useLocation}</span>
                </div>
                <ForwardArrow className="w-5 h-5 text-muted-foreground" />
              </button>
            </CardContent>
          </Card>
        )}

        {/* Submit Button */}
        {selectedType && (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <AlertTriangle className="w-4 h-4 text-red-500" />
              {t.priority}
            </div>
            <Button
              className="w-full py-6 bg-red-500 hover:bg-red-600 text-white"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin me-2" />
                  {t.submitting}
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 me-2" />
                  {t.submitEmergency}
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              {t.responseTime}
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
