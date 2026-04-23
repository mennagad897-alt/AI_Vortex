"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguageStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { mockDistricts, mockTechnicians, mockReports } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Award,
  Users,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  ChevronDown
} from 'lucide-react'
import { LanguageToggle } from '@/components/language-toggle'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area
} from 'recharts'

export default function PerformancePage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isRTL = language === 'ar'

  // Calculate performance metrics
  const totalReports = mockReports.length
  const resolvedReports = mockReports.filter(r => r.status === 'resolved').length
  const resolutionRate = Math.round((resolvedReports / totalReports) * 100)
  const avgResolutionTime = 2.4 // hours

  const performanceData = [
    { name: language === 'ar' ? 'الأحد' : 'Sun', reports: 45, resolved: 38 },
    { name: language === 'ar' ? 'الإثنين' : 'Mon', reports: 52, resolved: 45 },
    { name: language === 'ar' ? 'الثلاثاء' : 'Tue', reports: 48, resolved: 42 },
    { name: language === 'ar' ? 'الأربعاء' : 'Wed', reports: 61, resolved: 55 },
    { name: language === 'ar' ? 'الخميس' : 'Thu', reports: 55, resolved: 48 },
    { name: language === 'ar' ? 'الجمعة' : 'Fri', reports: 38, resolved: 35 },
    { name: language === 'ar' ? 'السبت' : 'Sat', reports: 42, resolved: 40 },
  ]

  const categoryPerformance = [
    { name: language === 'ar' ? 'طرق' : 'Roads', value: 35, color: '#3b82f6' },
    { name: language === 'ar' ? 'كهرباء' : 'Electrical', value: 25, color: '#f59e0b' },
    { name: language === 'ar' ? 'مياه' : 'Water', value: 20, color: '#10b981' },
    { name: language === 'ar' ? 'نظافة' : 'Sanitation', value: 12, color: '#8b5cf6' },
    { name: language === 'ar' ? 'أخرى' : 'Other', value: 8, color: '#6b7280' },
  ]

  const monthlyTrend = [
    { month: language === 'ar' ? 'يناير' : 'Jan', reports: 320, resolved: 280, sla: 85 },
    { month: language === 'ar' ? 'فبراير' : 'Feb', reports: 350, resolved: 310, sla: 88 },
    { month: language === 'ar' ? 'مارس' : 'Mar', reports: 380, resolved: 345, sla: 90 },
    { month: language === 'ar' ? 'أبريل' : 'Apr', reports: 420, resolved: 390, sla: 92 },
    { month: language === 'ar' ? 'مايو' : 'May', reports: 410, resolved: 385, sla: 93 },
    { month: language === 'ar' ? 'يونيو' : 'Jun', reports: 450, resolved: 425, sla: 94 },
  ]

  const districtPerformance = mockDistricts.map(district => {
    const districtReports = mockReports.filter(r => r.districtId === district.id)
    const resolved = districtReports.filter(r => r.status === 'resolved').length
    const rate = districtReports.length > 0 ? Math.round((resolved / districtReports.length) * 100) : 0
    return {
      ...district,
      totalReports: districtReports.length,
      resolved,
      rate,
      trend: Math.random() > 0.3 ? 'up' : 'down',
      trendValue: Math.floor(Math.random() * 10) + 1
    }
  }).sort((a, b) => b.rate - a.rate)

  const topTechnicians = mockTechnicians
    .sort((a, b) => b.completedTasks - a.completedTasks)
    .slice(0, 5)

  return (
    <div className={cn("min-h-screen bg-background", isRTL && "rtl")} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <ArrowLeft className={cn("w-5 h-5", isRTL && "rotate-180")} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">
                    {language === 'ar' ? 'تقارير الأداء' : 'Performance Reports'}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'تحليل شامل للأداء' : 'Comprehensive Performance Analysis'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as typeof timeRange)}
                className="h-10 px-4 rounded-xl border border-input bg-background text-sm"
              >
                <option value="week">{language === 'ar' ? 'هذا الأسبوع' : 'This Week'}</option>
                <option value="month">{language === 'ar' ? 'هذا الشهر' : 'This Month'}</option>
                <option value="quarter">{language === 'ar' ? 'هذا الربع' : 'This Quarter'}</option>
                <option value="year">{language === 'ar' ? 'هذا العام' : 'This Year'}</option>
              </select>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'تصدير' : 'Export'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-5 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-500" />
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +8%
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{resolutionRate}%</p>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' ? 'معدل الحل' : 'Resolution Rate'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-green-500" />
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
                <TrendingDown className="w-4 h-4" />
                -15%
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{avgResolutionTime}h</p>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' ? 'متوسط وقت الحل' : 'Avg Resolution Time'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-orange-500" />
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +12%
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{resolvedReports}</p>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' ? 'بلاغات محلولة' : 'Resolved Reports'}
            </p>
          </div>

          <div className="bg-card rounded-2xl p-5 border border-border">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-purple-500" />
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                +5%
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">94%</p>
            <p className="text-sm text-muted-foreground">
              {language === 'ar' ? 'التزام SLA' : 'SLA Compliance'}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Weekly Performance */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4">
              {language === 'ar' ? 'الأداء الأسبوعي' : 'Weekly Performance'}
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px'
                    }}
                  />
                  <Bar dataKey="reports" fill="var(--primary)" radius={[4, 4, 0, 0]} name={language === 'ar' ? 'البلاغات' : 'Reports'} />
                  <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} name={language === 'ar' ? 'المحلولة' : 'Resolved'} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4">
              {language === 'ar' ? 'توزيع الفئات' : 'Category Distribution'}
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={categoryPerformance}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-card rounded-2xl border border-border p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            {language === 'ar' ? 'الاتجاه الشهري' : 'Monthly Trend'}
          </h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="reports" 
                  stroke="var(--primary)" 
                  fill="var(--primary)" 
                  fillOpacity={0.2}
                  name={language === 'ar' ? 'البلاغات' : 'Reports'}
                />
                <Area 
                  type="monotone" 
                  dataKey="resolved" 
                  stroke="#10b981" 
                  fill="#10b981" 
                  fillOpacity={0.2}
                  name={language === 'ar' ? 'المحلولة' : 'Resolved'}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* District Performance */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4">
              {language === 'ar' ? 'أداء الأحياء' : 'District Performance'}
            </h2>
            <div className="space-y-4">
              {districtPerformance.slice(0, 5).map((district, index) => (
                <div key={district.id} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">
                        {language === 'ar' ? district.nameAr : district.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "flex items-center gap-1 text-xs font-medium",
                          district.trend === 'up' ? "text-green-500" : "text-red-500"
                        )}>
                          {district.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {district.trendValue}%
                        </span>
                        <span className="font-bold">{district.rate}%</span>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
                        style={{ width: `${district.rate}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Technicians */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold mb-4">
              {language === 'ar' ? 'أفضل الفنيين' : 'Top Technicians'}
            </h2>
            <div className="space-y-4">
              {topTechnicians.map((tech, index) => (
                <div key={tech.id} className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold",
                    index === 0 && "bg-yellow-500/20 text-yellow-600",
                    index === 1 && "bg-gray-300/20 text-gray-600",
                    index === 2 && "bg-orange-500/20 text-orange-600",
                    index > 2 && "bg-muted text-muted-foreground"
                  )}>
                    {index === 0 ? <Award className="w-5 h-5" /> : index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">
                      {language === 'ar' ? tech.nameAr : tech.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tech.completedTasks} {language === 'ar' ? 'مهمة منجزة' : 'tasks completed'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Award className="w-4 h-4 fill-yellow-500" />
                    <span className="font-medium">{tech.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
