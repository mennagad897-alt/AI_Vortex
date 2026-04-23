'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { mockReports, categories, districts } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import LanguageToggle from '@/components/language-toggle'
import NotificationBell from '@/components/notification-bell'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from 'recharts'
import {
  ArrowLeft,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  PieChartIcon,
  Activity,
  Calendar,
  Download,
} from 'lucide-react'

const labels = {
  en: {
    analytics: 'Analytics Dashboard',
    back: 'Back',
    overview: 'Overview',
    reportsByCategory: 'Reports by Category',
    reportsByStatus: 'Reports by Status',
    reportsTrend: 'Reports Trend (Last 7 Days)',
    districtPerformance: 'District Performance',
    resolutionTime: 'Average Resolution Time',
    totalReports: 'Total Reports',
    resolvedReports: 'Resolved',
    pendingReports: 'Pending',
    avgResolutionTime: 'Avg. Resolution',
    slaCompliance: 'SLA Compliance',
    hours: 'hours',
    thisWeek: 'This Week',
    lastWeek: 'Last Week',
    change: 'change',
    district: 'District',
    reports: 'Reports',
    resolved: 'Resolved',
    avgTime: 'Avg. Time',
    compliance: 'Compliance',
    exportReport: 'Export Report',
    selectPeriod: 'Select Period',
    last7Days: 'Last 7 Days',
    last30Days: 'Last 30 Days',
    last90Days: 'Last 90 Days',
  },
  ar: {
    analytics: 'لوحة التحليلات',
    back: 'رجوع',
    overview: 'نظرة عامة',
    reportsByCategory: 'البلاغات حسب الفئة',
    reportsByStatus: 'البلاغات حسب الحالة',
    reportsTrend: 'اتجاه البلاغات (آخر 7 أيام)',
    districtPerformance: 'أداء الأحياء',
    resolutionTime: 'متوسط وقت الحل',
    totalReports: 'إجمالي البلاغات',
    resolvedReports: 'تم حلها',
    pendingReports: 'معلقة',
    avgResolutionTime: 'متوسط الحل',
    slaCompliance: 'الالتزام بوقت الاستجابة',
    hours: 'ساعة',
    thisWeek: 'هذا الأسبوع',
    lastWeek: 'الأسبوع الماضي',
    change: 'التغيير',
    district: 'الحي',
    reports: 'البلاغات',
    resolved: 'تم الحل',
    avgTime: 'متوسط الوقت',
    compliance: 'الالتزام',
    exportReport: 'تصدير التقرير',
    selectPeriod: 'اختر الفترة',
    last7Days: 'آخر 7 أيام',
    last30Days: 'آخر 30 يوم',
    last90Days: 'آخر 90 يوم',
  },
}

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899']

export default function AnalyticsPage() {
  const router = useRouter()
  const { language } = useAppStore()
  const t = labels[language]
  const isRTL = language === 'ar'

  const [selectedPeriod, setSelectedPeriod] = useState('7days')

  // Calculate stats
  const totalReports = mockReports.length
  const resolvedReports = mockReports.filter((r) => r.status === 'resolved').length
  const pendingReports = mockReports.filter((r) => r.status === 'pending').length
  const avgResolutionTime = 18.5 // Mock data

  // Category data
  const categoryData = Object.entries(categories).map(([key, value]) => ({
    name: isRTL ? value.labelAr : value.label,
    value: mockReports.filter((r) => r.category === key).length,
    emoji: value.emoji,
  }))

  // Status data
  const statusData = [
    {
      name: isRTL ? 'قيد الانتظار' : 'Pending',
      value: mockReports.filter((r) => r.status === 'pending').length,
      color: '#F59E0B',
    },
    {
      name: isRTL ? 'تم التحقق' : 'Verified',
      value: mockReports.filter((r) => r.status === 'verified').length,
      color: '#3B82F6',
    },
    {
      name: isRTL ? 'قيد التنفيذ' : 'In Progress',
      value: mockReports.filter((r) => r.status === 'in-progress').length,
      color: '#8B5CF6',
    },
    {
      name: isRTL ? 'تم الحل' : 'Resolved',
      value: mockReports.filter((r) => r.status === 'resolved').length,
      color: '#10B981',
    },
  ]

  // Trend data (mock)
  const trendData = [
    { day: isRTL ? 'السبت' : 'Sat', reports: 12, resolved: 8 },
    { day: isRTL ? 'الأحد' : 'Sun', reports: 19, resolved: 15 },
    { day: isRTL ? 'الإثنين' : 'Mon', reports: 28, resolved: 22 },
    { day: isRTL ? 'الثلاثاء' : 'Tue', reports: 24, resolved: 20 },
    { day: isRTL ? 'الأربعاء' : 'Wed', reports: 31, resolved: 25 },
    { day: isRTL ? 'الخميس' : 'Thu', reports: 22, resolved: 18 },
    { day: isRTL ? 'الجمعة' : 'Fri', reports: 15, resolved: 12 },
  ]

  // District performance data
  const districtPerformance = districts.map((d) => ({
    name: isRTL ? d.nameAr : d.name,
    reports: d.openReports + Math.floor(Math.random() * 30),
    resolved: Math.floor(Math.random() * 30) + 10,
    avgTime: Math.floor(Math.random() * 24) + 6,
    compliance: Math.floor(Math.random() * 30) + 70,
  }))

  return (
    <div className="min-h-screen bg-muted/30" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.back()}>
              {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
            </Button>
            <div>
              <h1 className="font-semibold text-foreground">{t.analytics}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 rounded-lg border bg-card text-sm"
            >
              <option value="7days">{t.last7Days}</option>
              <option value="30days">{t.last30Days}</option>
              <option value="90days">{t.last90Days}</option>
            </select>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 me-2" />
              {t.exportReport}
            </Button>
            <NotificationBell />
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 lg:p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <Badge variant="outline" className="text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-3 h-3 me-1" />
                  +12%
                </Badge>
              </div>
              <p className="text-2xl font-bold text-foreground">{totalReports}</p>
              <p className="text-sm text-muted-foreground">{t.totalReports}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                </div>
                <Badge variant="outline" className="text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-3 h-3 me-1" />
                  +8%
                </Badge>
              </div>
              <p className="text-2xl font-bold text-foreground">{resolvedReports}</p>
              <p className="text-sm text-muted-foreground">{t.resolvedReports}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-amber-600" />
                </div>
                <Badge variant="outline" className="text-red-600 bg-red-50">
                  <TrendingDown className="w-3 h-3 me-1" />
                  -5%
                </Badge>
              </div>
              <p className="text-2xl font-bold text-foreground">
                {avgResolutionTime}
                <span className="text-sm font-normal text-muted-foreground ms-1">{t.hours}</span>
              </p>
              <p className="text-sm text-muted-foreground">{t.avgResolutionTime}</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Activity className="w-5 h-5 text-purple-600" />
                </div>
                <Badge variant="outline" className="text-emerald-600 bg-emerald-50">
                  <TrendingUp className="w-3 h-3 me-1" />
                  +3%
                </Badge>
              </div>
              <p className="text-2xl font-bold text-foreground">87%</p>
              <p className="text-sm text-muted-foreground">{t.slaCompliance}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Reports by Category */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                {t.reportsByCategory}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Reports by Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="w-5 h-5" />
                {t.reportsByStatus}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-wrap justify-center gap-4 mt-4">
                {statusData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5" />
              {t.reportsTrend}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="reports"
                    stroke="#3B82F6"
                    fillOpacity={1}
                    fill="url(#colorReports)"
                    name={isRTL ? 'البلاغات' : 'Reports'}
                  />
                  <Area
                    type="monotone"
                    dataKey="resolved"
                    stroke="#10B981"
                    fillOpacity={1}
                    fill="url(#colorResolved)"
                    name={isRTL ? 'تم الحل' : 'Resolved'}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-sm text-muted-foreground">
                  {isRTL ? 'البلاغات' : 'Reports'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-sm text-muted-foreground">
                  {isRTL ? 'تم الحل' : 'Resolved'}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* District Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              {t.districtPerformance}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                      {t.district}
                    </th>
                    <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                      {t.reports}
                    </th>
                    <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                      {t.resolved}
                    </th>
                    <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                      {t.avgTime}
                    </th>
                    <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                      {t.compliance}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {districtPerformance.map((district, index) => (
                    <tr key={index} className="border-b hover:bg-muted/50">
                      <td className="p-3">
                        <span className="font-medium text-foreground">{district.name}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-sm text-muted-foreground">{district.reports}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-sm text-emerald-600">{district.resolved}</span>
                      </td>
                      <td className="p-3">
                        <span className="text-sm text-muted-foreground">
                          {district.avgTime} {t.hours}
                        </span>
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-24">
                            <div
                              className={cn(
                                'h-full rounded-full',
                                district.compliance >= 85
                                  ? 'bg-emerald-500'
                                  : district.compliance >= 70
                                  ? 'bg-amber-500'
                                  : 'bg-red-500'
                              )}
                              style={{ width: `${district.compliance}%` }}
                            />
                          </div>
                          <span
                            className={cn(
                              'text-sm font-medium',
                              district.compliance >= 85
                                ? 'text-emerald-600'
                                : district.compliance >= 70
                                ? 'text-amber-600'
                                : 'text-red-600'
                            )}
                          >
                            {district.compliance}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
