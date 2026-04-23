"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { 
  MapPin, 
  Camera, 
  Bell, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Globe
} from "lucide-react"

const slides = [
  {
    id: 1,
    icon: MapPin,
    titleAr: "أبلغ عن المشاكل",
    titleEn: "Report Issues",
    descAr: "حدد موقع المشكلة على الخريطة وأبلغ عنها بسهولة",
    descEn: "Pinpoint issues on the map and report them easily",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    icon: Camera,
    titleAr: "أرفق الصور",
    titleEn: "Attach Photos",
    descAr: "التقط صورًا للمشكلة لمساعدة الفنيين في فهمها",
    descEn: "Take photos to help technicians understand the issue",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    icon: Bell,
    titleAr: "تابع التحديثات",
    titleEn: "Track Updates",
    descAr: "احصل على إشعارات فورية عن حالة بلاغك",
    descEn: "Get instant notifications about your report status",
    color: "from-orange-500 to-red-500"
  },
  {
    id: 4,
    icon: CheckCircle,
    titleAr: "ساهم في مدينتك",
    titleEn: "Help Your City",
    descAr: "كن جزءًا من تحسين البنية التحتية في مدينتك",
    descEn: "Be part of improving your city's infrastructure",
    color: "from-green-500 to-emerald-500"
  }
]

export default function OnboardingPage() {
  const router = useRouter()
  const { language, setLanguage } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    skip: language === 'ar' ? 'تخطي' : 'Skip',
    next: language === 'ar' ? 'التالي' : 'Next',
    getStarted: language === 'ar' ? 'ابدأ الآن' : 'Get Started',
    chooseLanguage: language === 'ar' ? 'اختر اللغة' : 'Choose Language'
  }

  const NextArrow = language === 'ar' ? ArrowLeft : ArrowRight
  const isLastSlide = currentSlide === slides.length - 1

  const handleNext = () => {
    if (isLastSlide) {
      router.push('/')
    } else {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const handleSkip = () => {
    router.push('/')
  }

  return (
    <div className={cn(
      "min-h-screen bg-background flex flex-col",
      language === 'ar' && "rtl"
    )}>
      {/* Language Toggle */}
      <div className="absolute top-6 end-6 z-10">
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/80 backdrop-blur-sm hover:bg-muted transition-colors"
        >
          <Globe className="w-4 h-4" />
          <span className="text-sm font-medium">{language === 'ar' ? 'EN' : 'عربي'}</span>
        </button>
      </div>

      {/* Skip Button */}
      <div className="absolute top-6 start-6 z-10">
        <button
          onClick={handleSkip}
          className="px-4 py-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          {t.skip}
        </button>
      </div>

      {/* Slide Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-20">
        <div 
          className="relative"
          style={{
            animation: 'float 3s ease-in-out infinite'
          }}
        >
          <div className={cn(
            "w-32 h-32 rounded-3xl bg-gradient-to-br flex items-center justify-center shadow-2xl",
            slides[currentSlide].color
          )}>
            {(() => {
              const Icon = slides[currentSlide].icon
              return <Icon className="w-16 h-16 text-white" />
            })()}
          </div>
          <div className={cn(
            "absolute -inset-4 rounded-[2rem] bg-gradient-to-br opacity-20 blur-xl -z-10",
            slides[currentSlide].color
          )} />
        </div>

        <h2 className="text-3xl font-bold mt-12 text-center text-balance">
          {language === 'ar' ? slides[currentSlide].titleAr : slides[currentSlide].titleEn}
        </h2>
        <p className="text-lg text-muted-foreground mt-4 text-center max-w-xs text-pretty">
          {language === 'ar' ? slides[currentSlide].descAr : slides[currentSlide].descEn}
        </p>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center justify-center gap-2 pb-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "transition-all duration-300 rounded-full",
              index === currentSlide 
                ? "w-8 h-2 bg-primary" 
                : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            )}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="px-8 pb-12">
        <Button
          onClick={handleNext}
          className={cn(
            "w-full py-6 text-lg font-semibold rounded-2xl transition-all",
            isLastSlide && "bg-gradient-to-r from-primary to-blue-600"
          )}
        >
          {isLastSlide ? t.getStarted : t.next}
          <NextArrow className="w-5 h-5 ms-2" />
        </Button>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  )
}
