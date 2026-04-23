"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useLanguageStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft, 
  ArrowRight,
  Search,
  HelpCircle,
  FileText,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  MapPin,
  Clock,
  AlertTriangle,
  CheckCircle,
  Camera,
  Send
} from "lucide-react"

const faqs = [
  {
    id: 1,
    questionAr: "كيف أقدم بلاغًا جديدًا؟",
    questionEn: "How do I submit a new report?",
    answerAr: "اضغط على زر 'إبلاغ' في الشاشة الرئيسية، ثم اختر نوع المشكلة، وحدد الموقع على الخريطة، وأضف صورًا إن وجدت، ثم اضغط 'إرسال'.",
    answerEn: "Tap the 'Report' button on the home screen, select the problem type, mark the location on the map, add photos if available, then tap 'Submit'."
  },
  {
    id: 2,
    questionAr: "كيف أتتبع حالة بلاغي؟",
    questionEn: "How do I track my report status?",
    answerAr: "انتقل إلى قسم 'بلاغاتي' من القائمة السفلية، ستجد جميع بلاغاتك مع حالتها الحالية (قيد الانتظار، قيد المعالجة، مكتمل).",
    answerEn: "Go to 'My Reports' section from the bottom menu. You'll find all your reports with their current status (Pending, In Progress, Completed)."
  },
  {
    id: 3,
    questionAr: "ما هي أنواع المشاكل التي يمكنني الإبلاغ عنها؟",
    questionEn: "What types of problems can I report?",
    answerAr: "يمكنك الإبلاغ عن: الحفر والشوارع، الإضاءة، النظافة، الصرف الصحي، الحدائق، الأرصفة، إشارات المرور، والمزيد.",
    answerEn: "You can report: Potholes & Roads, Street Lighting, Cleanliness, Sewage, Parks, Sidewalks, Traffic Signals, and more."
  },
  {
    id: 4,
    questionAr: "هل يمكنني تقديم بلاغ مجهول الهوية؟",
    questionEn: "Can I submit an anonymous report?",
    answerAr: "نعم، يمكنك تفعيل خيار 'البلاغات المجهولة' من الإعدادات. لن يظهر اسمك للجهات المعنية.",
    answerEn: "Yes, you can enable 'Anonymous Reports' in Settings. Your name won't be visible to the authorities."
  },
  {
    id: 5,
    questionAr: "كم من الوقت يستغرق حل المشكلة؟",
    questionEn: "How long does it take to resolve an issue?",
    answerAr: "يختلف وقت الحل حسب نوع المشكلة وأولويتها. المشاكل الطارئة تُعالج خلال 24-48 ساعة، بينما المشاكل العادية قد تستغرق 3-7 أيام.",
    answerEn: "Resolution time varies by issue type and priority. Emergency issues are handled within 24-48 hours, while regular issues may take 3-7 days."
  },
  {
    id: 6,
    questionAr: "كيف أضيف صورًا إلى بلاغي؟",
    questionEn: "How do I add photos to my report?",
    answerAr: "أثناء إنشاء البلاغ، اضغط على أيقونة الكاميرا لالتقاط صورة جديدة أو اختيار صورة من المعرض. يمكنك إضافة حتى 5 صور.",
    answerEn: "While creating a report, tap the camera icon to take a new photo or select from gallery. You can add up to 5 photos."
  },
  {
    id: 7,
    questionAr: "ماذا أفعل إذا رُفض بلاغي؟",
    questionEn: "What do I do if my report is rejected?",
    answerAr: "إذا رُفض بلاغك، ستتلقى إشعارًا بسبب الرفض. يمكنك تعديل البلاغ وإعادة إرساله أو الاتصال بالدعم للاستفسار.",
    answerEn: "If your report is rejected, you'll receive a notification with the reason. You can edit and resubmit the report or contact support for clarification."
  },
  {
    id: 8,
    questionAr: "هل يمكنني تعديل بلاغ بعد إرساله؟",
    questionEn: "Can I edit a report after submitting?",
    answerAr: "يمكنك تعديل البلاغ فقط إذا كان في حالة 'قيد الانتظار'. بمجرد بدء المعالجة، لا يمكن التعديل.",
    answerEn: "You can only edit a report if it's in 'Pending' status. Once processing starts, editing is not available."
  }
]

const guides = [
  {
    id: 1,
    titleAr: "دليل البدء السريع",
    titleEn: "Quick Start Guide",
    descAr: "تعلم أساسيات استخدام التطبيق",
    descEn: "Learn the basics of using the app",
    icon: FileText
  },
  {
    id: 2,
    titleAr: "كيفية تقديم بلاغ فعال",
    titleEn: "How to Submit an Effective Report",
    descAr: "نصائح لجعل بلاغك أكثر فعالية",
    descEn: "Tips to make your report more effective",
    icon: CheckCircle
  },
  {
    id: 3,
    titleAr: "فهم حالات البلاغ",
    titleEn: "Understanding Report Statuses",
    descAr: "ماذا تعني كل حالة من حالات البلاغ",
    descEn: "What each report status means",
    icon: AlertTriangle
  },
  {
    id: 4,
    titleAr: "استخدام الخريطة",
    titleEn: "Using the Map",
    descAr: "كيفية تحديد الموقع بدقة",
    descEn: "How to pinpoint location accurately",
    icon: MapPin
  }
]

export default function HelpPage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [contactForm, setContactForm] = useState({
    subject: "",
    message: ""
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const t = {
    help: language === 'ar' ? 'المساعدة والدعم' : 'Help & Support',
    back: language === 'ar' ? 'رجوع' : 'Back',
    searchPlaceholder: language === 'ar' ? 'ابحث في الأسئلة الشائعة...' : 'Search FAQs...',
    faq: language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions',
    guides: language === 'ar' ? 'الأدلة والإرشادات' : 'Guides & Tutorials',
    contactUs: language === 'ar' ? 'تواصل معنا' : 'Contact Us',
    contactDesc: language === 'ar' ? 'لم تجد إجابة؟ تواصل معنا مباشرة' : "Didn't find an answer? Contact us directly",
    phone: language === 'ar' ? 'الهاتف' : 'Phone',
    email: language === 'ar' ? 'البريد الإلكتروني' : 'Email',
    workingHours: language === 'ar' ? 'ساعات العمل' : 'Working Hours',
    hours: language === 'ar' ? 'الأحد - الخميس: 8 صباحًا - 5 مساءً' : 'Sun - Thu: 8 AM - 5 PM',
    liveChat: language === 'ar' ? 'المحادثة المباشرة' : 'Live Chat',
    startChat: language === 'ar' ? 'ابدأ محادثة' : 'Start Chat',
    sendMessage: language === 'ar' ? 'أرسل رسالة' : 'Send Message',
    subject: language === 'ar' ? 'الموضوع' : 'Subject',
    message: language === 'ar' ? 'الرسالة' : 'Message',
    send: language === 'ar' ? 'إرسال' : 'Send',
    noResults: language === 'ar' ? 'لا توجد نتائج' : 'No results found',
    readMore: language === 'ar' ? 'اقرأ المزيد' : 'Read More'
  }

  const BackArrow = language === 'ar' ? ArrowRight : ArrowLeft

  const filteredFaqs = faqs.filter(faq => {
    const question = language === 'ar' ? faq.questionAr : faq.questionEn
    const answer = language === 'ar' ? faq.answerAr : faq.answerEn
    return question.toLowerCase().includes(searchQuery.toLowerCase()) ||
           answer.toLowerCase().includes(searchQuery.toLowerCase())
  })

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
          <h1 className="text-xl font-bold">{t.help}</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder={t.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="ps-12 py-6 rounded-2xl bg-muted/50"
          />
        </div>

        {/* Quick Guides */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              {t.guides}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {guides.map((guide) => (
                <button
                  key={guide.id}
                  className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-start"
                >
                  <guide.icon className="w-8 h-8 text-primary mb-2" />
                  <p className="font-medium text-sm">
                    {language === 'ar' ? guide.titleAr : guide.titleEn}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {language === 'ar' ? guide.descAr : guide.descEn}
                  </p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* FAQs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5" />
              {t.faq}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {filteredFaqs.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">{t.noResults}</p>
            ) : (
              filteredFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="border border-border rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium text-start">
                      {language === 'ar' ? faq.questionAr : faq.questionEn}
                    </span>
                    {expandedFaq === faq.id ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === faq.id && (
                    <div className="px-4 pb-4 text-muted-foreground">
                      {language === 'ar' ? faq.answerAr : faq.answerEn}
                    </div>
                  )}
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Contact Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              {t.contactUs}
            </CardTitle>
            <p className="text-sm text-muted-foreground">{t.contactDesc}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+966-800-123-4567"
                className="p-4 rounded-xl bg-green-500/10 hover:bg-green-500/20 transition-colors flex flex-col items-center gap-2"
              >
                <Phone className="w-6 h-6 text-green-600" />
                <span className="font-medium text-sm">{t.phone}</span>
                <span className="text-xs text-muted-foreground">800-123-4567</span>
              </a>
              <a
                href="mailto:support@urbanfix.sa"
                className="p-4 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 transition-colors flex flex-col items-center gap-2"
              >
                <Mail className="w-6 h-6 text-blue-600" />
                <span className="font-medium text-sm">{t.email}</span>
                <span className="text-xs text-muted-foreground">support@urbanfix.sa</span>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-muted/50 flex items-center gap-4">
              <Clock className="w-6 h-6 text-muted-foreground" />
              <div>
                <p className="font-medium">{t.workingHours}</p>
                <p className="text-sm text-muted-foreground">{t.hours}</p>
              </div>
            </div>

            <Button className="w-full py-6" variant="outline">
              <MessageCircle className="w-5 h-5 me-2" />
              {t.startChat}
            </Button>

            <div className="border-t border-border pt-4">
              <p className="font-medium mb-3">{t.sendMessage}</p>
              <div className="space-y-3">
                <Input
                  placeholder={t.subject}
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                  className="rounded-xl"
                />
                <textarea
                  placeholder={t.message}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  className="w-full h-32 px-4 py-3 rounded-xl bg-background border border-input resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <Button className="w-full py-6">
                  <Send className="w-5 h-5 me-2" />
                  {t.send}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
