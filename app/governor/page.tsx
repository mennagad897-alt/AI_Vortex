'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import {
  LayoutDashboard, Map, DollarSign, BarChart3, Users, Settings, LogOut,
  ChevronLeft, ChevronRight, TrendingUp, TrendingDown, Clock, AlertTriangle,
  CheckCircle, Activity
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useTranslation, mockReports, mockDistricts, categories } from '@/lib/mock-data'
import { LanguageToggle } from '@/components/language-toggle'
import { NotificationBell } from '@/components/notification-bell'
import { cn } from '@/lib/utils'
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const MapComponent = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-100 animate-pulse rounded-2xl" />
})

type NavItem = 'overview' | 'districts' | 'budget' | 'analytics' | 'managers' | 'settings'

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#6366F1', '#EF4444']

export default function GovernorDashboard() {
  const router = useRouter()
  const { language, user, isAuthenticated, logout } = useAppStore()
  const t = useTranslation(language)

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState<NavItem>('overview')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const totalStats = {
    totalReports: mockReports.length,
    avgResolutionTime: '3.8h',
    slaCompliance: 87,
    activeTechnicians: 12,
    budgetUsed: 78,
  }

  const slaBreaches = mockReports.filter(r => 
    r.status === 'pending' && r.urgency === 'high'
  )

  const categoryData = Object.entries(categories).map(([key, cat]) => ({
    name: language === 'ar' ? cat.labelAr : cat.label,
    value: mockReports.filter(r => r.category === key).length,
  }))

  const districtComparisonData = mockDistricts.map(d => ({
    name: language === 'ar' ? d.nameAr : d.name,
    reports: d.totalReports,
    resolved: d.resolved,
  }))

  const weeklyTrendData = [
    { week: language === 'ar' ? 'الأسبوع 1' : 'Week 1', new: 45, resolved: 38 },
    { week: language === 'ar' ? 'الأسبوع 2' : 'Week 2', new: 52, resolved: 48 },
    { week: language === 'ar' ? 'الأسبوع 3' : 'Week 3', new: 38, resolved: 42 },
    { week: language === 'ar' ? 'الأسبوع 4' : 'Week 4', new: 55, resolved: 51 },
  ]

  const navItems = [
    { id: 'overview' as NavItem, icon: LayoutDashboard, label: t.overview },
    { id: 'districts' as NavItem, icon: Map, label: t.allDistricts },
    { id: 'budget' as NavItem, icon: DollarSign, label: t.budget },
    { id: 'analytics' as NavItem, icon: BarChart3, label: t.analytics },
    { id: 'managers' as NavItem, icon: Users, label: t.managers },
    { id: 'settings' as NavItem, icon: Settings, label: t.settings },
  ]

  const today = new Date().toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  if (!isAuthenticated || !user) return null

  return (
    <div 
      className="min-h-screen bg-[#F8FAFC] flex"
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      style={{ fontFamily: language === 'ar' ? 'var(--font-cairo)' : 'var(--font-inter)' }}
    >
      {/* Sidebar */}
      <aside className={cn(
        'fixed top-0 h-screen bg-white border-gray-200 transition-all duration-300 z-30 flex flex-col',
        language === 'ar' ? 'right-0 border-l' : 'left-0 border-r',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}>
        {/* Logo */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">U</span>
          </div>
          {!sidebarCollapsed && (
            <div>
              <h1 className="font-bold text-gray-900">UrbanFix</h1>
              <span className="text-xs px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full">
                {t.cityGovernor}
              </span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                  isActive
                    ? 'bg-indigo-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100',
                  sidebarCollapsed && 'justify-center'
                )}
                title={sidebarCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && <span className="font-medium">{item.label}</span>}
              </button>
            )
          })}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-gray-100">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">
                  {language === 'ar' ? user.nameAr : user.name}
                </p>
                <p className="text-xs text-gray-500">{t.cityGovernor}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-all',
              sidebarCollapsed && 'justify-center'
            )}
          >
            <LogOut className="w-5 h-5" />
            {!sidebarCollapsed && <span className="font-medium">{t.signOut}</span>}
          </button>
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className={cn(
            'absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-all',
            language === 'ar' ? '-left-3' : '-right-3'
          )}
        >
          {sidebarCollapsed ? (
            <ChevronRight className={cn('w-4 h-4 text-gray-400', language === 'ar' && 'rotate-180')} />
          ) : (
            <ChevronLeft className={cn('w-4 h-4 text-gray-400', language === 'ar' && 'rotate-180')} />
          )}
        </button>
      </aside>

      {/* Main Content */}
      <main className={cn(
        'flex-1 transition-all duration-300',
        language === 'ar' 
          ? sidebarCollapsed ? 'mr-16' : 'mr-64'
          : sidebarCollapsed ? 'ml-16' : 'ml-64'
      )}>
        {/* Governor Alert Banner */}
        {slaBreaches.length > 0 && (
          <div className="bg-red-500 text-white px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">
                🚨 {t.governorAlert}: {slaBreaches.length} {t.reportsBreached8h}
              </span>
            </div>
            <button className="px-4 py-1.5 bg-white/20 rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
              {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
            </button>
          </div>
        )}

        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <h1 className="text-2xl font-bold text-gray-900">
            {navItems.find(n => n.id === activeNav)?.label}
          </h1>
          <div className="flex items-center gap-3">
            <NotificationBell />
            <LanguageToggle />
          </div>
        </header>

        <div className="p-6">
          {/* Overview Tab */}
          {activeNav === 'overview' && (
            <div className="space-y-6">
              {/* Daily Summary */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-blue-100 mb-1">{t.dailySummary}</p>
                    <h2 className="text-2xl font-bold mb-2">
                      {t.goodMorning} 🏛
                    </h2>
                    <p className="text-blue-100 text-sm">{today}</p>
                  </div>
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Activity className="w-8 h-8" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-6">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-3xl font-bold">12</p>
                    <p className="text-sm text-blue-100">{t.newReports24h}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-3xl font-bold">9</p>
                    <p className="text-sm text-blue-100">{t.resolved24h}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-3xl font-bold">1</p>
                    <p className="text-sm text-blue-100">{t.districtsWithDelays}</p>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{t.totalReportsCitywide}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalStats.totalReports}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>+15%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{t.avgResolutionTime}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalStats.avgResolutionTime}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingDown className="w-4 h-4" />
                    <span>-12%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{t.slaCompliance}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalStats.slaCompliance}%</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>+3%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{t.activeTechnicians}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalStats.activeTechnicians}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
                    <span>{language === 'ar' ? 'من 15' : 'of 15'}</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-500">{t.budgetUsed}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{totalStats.budgetUsed}%</p>
                  <div className="w-full h-2 bg-gray-100 rounded-full mt-3">
                    <div 
                      className="h-2 bg-indigo-500 rounded-full"
                      style={{ width: `${totalStats.budgetUsed}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* City-wide Map */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.cityWideHeatmap}</h2>
                <div className="h-[400px] rounded-2xl overflow-hidden">
                  <MapComponent
                    reports={mockReports}
                    language={language}
                  />
                </div>
              </div>

              {/* District Performance Table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900">{t.districtPerformance}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.district}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.manager}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.totalReports}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.resolved}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.avgResolutionTime}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.slaScore}</th>
                        <th className="px-6 py-4 text-xs font-medium text-gray-500 text-left">{t.performance}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {mockDistricts.map((district, index) => {
                        const isBest = index === 0
                        const isWorst = index === mockDistricts.length - 1
                        return (
                          <tr 
                            key={district.id} 
                            className={cn(
                              'transition-colors',
                              isBest && 'bg-emerald-50',
                              isWorst && mockDistricts.length > 1 && 'bg-red-50'
                            )}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-gray-900">
                                  {language === 'ar' ? district.nameAr : district.name}
                                </span>
                                {isBest && (
                                  <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">
                                    {language === 'ar' ? 'الأفضل' : 'Best'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {language === 'ar' ? district.managerAr : district.manager}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                              {district.totalReports}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                <span className="text-sm text-gray-900">{district.resolved}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-gray-400" />
                                <span className="text-sm text-gray-600">{district.avgResolutionTime}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={cn(
                                'px-2 py-0.5 text-xs font-medium rounded-full',
                                district.slaScore >= 90 ? 'bg-emerald-100 text-emerald-700' :
                                district.slaScore >= 80 ? 'bg-amber-100 text-amber-700' :
                                'bg-red-100 text-red-700'
                              )}>
                                {district.slaScore}%
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-2 bg-gray-100 rounded-full min-w-[100px]">
                                  <div 
                                    className={cn(
                                      'h-2 rounded-full transition-all',
                                      district.performance >= 90 ? 'bg-emerald-500' :
                                      district.performance >= 80 ? 'bg-amber-500' :
                                      'bg-red-500'
                                    )}
                                    style={{ width: `${district.performance}%` }}
                                  />
                                </div>
                                <span className="text-sm font-medium text-gray-700">{district.performance}%</span>
                              </div>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Analytics Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pie Chart */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    {t.reportsByCategory}
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {categoryData.map((_, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Bar Chart */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    {language === 'ar' ? 'مقارنة المناطق' : 'District Comparison'}
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={districtComparisonData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        />
                        <Legend />
                        <Bar dataKey="reports" fill="#3B82F6" radius={[4, 4, 0, 0]} name={t.totalReports} />
                        <Bar dataKey="resolved" fill="#10B981" radius={[4, 4, 0, 0]} name={t.resolved} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Line Chart */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">
                    {language === 'ar' ? 'الاتجاه الأسبوعي' : 'Weekly Trend'}
                  </h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={weeklyTrendData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="new" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444' }} name={t.newReports} />
                        <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} name={t.resolved} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Districts Tab */}
          {activeNav === 'districts' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">{t.allDistricts}</h2>
              <div className="h-[600px] rounded-2xl overflow-hidden">
                <MapComponent
                  reports={mockReports}
                  language={language}
                />
              </div>
            </div>
          )}

          {/* Budget Tab */}
          {activeNav === 'budget' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">{t.budget}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
                    <p className="text-sm text-gray-600 mb-2">{language === 'ar' ? 'إجمالي الميزانية' : 'Total Budget'}</p>
                    <p className="text-3xl font-bold text-gray-900">EGP 5.2M</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6">
                    <p className="text-sm text-gray-600 mb-2">{language === 'ar' ? 'المستخدم' : 'Used'}</p>
                    <p className="text-3xl font-bold text-emerald-600">EGP 4.1M</p>
                  </div>
                  <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6">
                    <p className="text-sm text-gray-600 mb-2">{language === 'ar' ? 'المتبقي' : 'Remaining'}</p>
                    <p className="text-3xl font-bold text-amber-600">EGP 1.1M</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeNav === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{t.reportsByCategory}</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                        label
                      >
                        {categoryData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-4">{t.dailyResolutionRate}</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyTrendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="new" stroke="#EF4444" strokeWidth={3} name={t.newReports} />
                      <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={3} name={t.resolved} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Managers Tab */}
          {activeNav === 'managers' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockDistricts.map((district) => (
                <div key={district.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-lg">
                      {district.manager.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {language === 'ar' ? district.managerAr : district.manager}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {language === 'ar' ? district.nameAr : district.name}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-2xl font-bold text-gray-900">{district.totalReports}</p>
                      <p className="text-xs text-gray-500">{t.totalReports}</p>
                    </div>
                    <div className="bg-emerald-50 rounded-xl p-4">
                      <p className="text-2xl font-bold text-emerald-600">{district.slaScore}%</p>
                      <p className="text-xs text-gray-500">{t.slaScore}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Settings Tab */}
          {activeNav === 'settings' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">{t.settings}</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-700">{t.language}</span>
                  <LanguageToggle />
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-700">{t.notifications}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-500"></div>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
