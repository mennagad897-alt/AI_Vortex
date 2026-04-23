'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import {
  LayoutDashboard, FileText, Users, Settings, LogOut, ChevronLeft, ChevronRight,
  TrendingUp, TrendingDown, AlertTriangle, Search, Filter, MoreVertical,
  CheckCircle, XCircle, Eye, RefreshCw, Star, Clock, MapPin, X
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { useTranslation, mockReports, mockTechnicians, categories, type Report, type Technician } from '@/lib/mock-data'
import { LanguageToggle } from '@/components/language-toggle'
import { NotificationBell } from '@/components/notification-bell'
import { cn } from '@/lib/utils'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'

const MapComponent = dynamic(() => import('@/components/map-view'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gray-100 animate-pulse rounded-2xl" />
})

type NavItem = 'overview' | 'reports' | 'technicians' | 'settings'

export default function ManagerDashboard() {
  const router = useRouter()
  const { language, user, isAuthenticated, logout } = useAppStore()
  const t = useTranslation(language)

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [activeNav, setActiveNav] = useState<NavItem>('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [urgencyFilter, setUrgencyFilter] = useState<string>('all')
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [selectedReport, setSelectedReport] = useState<Report | null>(null)
  const [selectedTechnician, setSelectedTechnician] = useState<Technician | null>(null)
  const [rejectReason, setRejectReason] = useState('')
  const [showDetailPanel, setShowDetailPanel] = useState(false)
  const [detailReport, setDetailReport] = useState<Report | null>(null)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/')
    }
  }, [isAuthenticated, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const districtReports = mockReports.filter(r => r.district === 'Nasr City')
  
  const stats = {
    newToday: districtReports.filter(r => r.status === 'pending').length,
    pendingAssignment: districtReports.filter(r => r.status === 'verified').length,
    inProgress: districtReports.filter(r => r.status === 'in-progress').length,
    resolvedThisWeek: districtReports.filter(r => r.status === 'resolved').length,
  }

  const slaBreaches = districtReports.filter(r => 
    r.status === 'pending' && r.urgency === 'high'
  )

  const chartDataCategory = [
    { name: language === 'ar' ? 'حفرة' : 'Pothole', value: districtReports.filter(r => r.category === 'pothole').length },
    { name: language === 'ar' ? 'إضاءة' : 'Streetlight', value: districtReports.filter(r => r.category === 'streetlight').length },
    { name: language === 'ar' ? 'مياه' : 'Water', value: districtReports.filter(r => r.category === 'water').length },
    { name: language === 'ar' ? 'قمامة' : 'Garbage', value: districtReports.filter(r => r.category === 'garbage').length },
    { name: language === 'ar' ? 'كهرباء' : 'Electricity', value: districtReports.filter(r => r.category === 'electricity').length },
  ]

  const chartDataResolution = [
    { day: language === 'ar' ? 'سبت' : 'Sat', resolved: 8, new: 5 },
    { day: language === 'ar' ? 'أحد' : 'Sun', resolved: 6, new: 7 },
    { day: language === 'ar' ? 'اثنين' : 'Mon', resolved: 10, new: 8 },
    { day: language === 'ar' ? 'ثلاثاء' : 'Tue', resolved: 12, new: 6 },
    { day: language === 'ar' ? 'أربعاء' : 'Wed', resolved: 9, new: 9 },
    { day: language === 'ar' ? 'خميس' : 'Thu', resolved: 11, new: 4 },
    { day: language === 'ar' ? 'جمعة' : 'Fri', resolved: 7, new: 3 },
  ]

  const navItems = [
    { id: 'overview' as NavItem, icon: LayoutDashboard, label: t.overview },
    { id: 'reports' as NavItem, icon: FileText, label: t.incomingReports },
    { id: 'technicians' as NavItem, icon: Users, label: t.technicians },
    { id: 'settings' as NavItem, icon: Settings, label: t.settings },
  ]

  const filteredReports = districtReports.filter(r => {
    if (searchQuery && !r.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !r.citizenName.toLowerCase().includes(searchQuery.toLowerCase())) return false
    if (categoryFilter !== 'all' && r.category !== categoryFilter) return false
    if (urgencyFilter !== 'all' && r.urgency !== urgencyFilter) return false
    return true
  })

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700'
      case 'verified': return 'bg-blue-100 text-blue-700'
      case 'in-progress': return 'bg-indigo-100 text-indigo-700'
      case 'resolved': return 'bg-emerald-100 text-emerald-700'
      case 'rejected': return 'bg-red-100 text-red-700'
    }
  }

  const getUrgencyColor = (urgency: Report['urgency']) => {
    switch (urgency) {
      case 'low': return 'bg-emerald-100 text-emerald-700'
      case 'medium': return 'bg-amber-100 text-amber-700'
      case 'high': return 'bg-red-100 text-red-700'
    }
  }

  const getStatusLabel = (status: Report['status']) => {
    switch (status) {
      case 'pending': return t.pending
      case 'verified': return t.verified
      case 'in-progress': return t.inProgress
      case 'resolved': return t.resolved
      case 'rejected': return t.rejected
    }
  }

  const recommendedTechnician = mockTechnicians
    .filter(tech => tech.available && tech.district === 'Nasr City')
    .sort((a, b) => (a.taskCount + a.distance) - (b.taskCount + b.distance))[0]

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
              <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                {t.districtManager}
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
                    ? 'bg-blue-500 text-white'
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
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">
                  {language === 'ar' ? user.nameAr : user.name}
                </p>
                <p className="text-xs text-gray-500">
                  {language === 'ar' ? user.districtAr : user.district}
                </p>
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
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">{t.newReports}</span>
                    <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded-full">{t.today}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stats.newToday}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>+12%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">{t.pendingAssignment}</span>
                    <span className="w-3 h-3 bg-amber-500 rounded-full animate-pulse" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stats.pendingAssignment}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-red-500">
                    <TrendingDown className="w-4 h-4" />
                    <span>-5%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">{t.inProgress}</span>
                    <span className="w-3 h-3 bg-indigo-500 rounded-full" />
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stats.inProgress}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>+8%</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-500">{t.resolved}</span>
                    <span className="text-xs px-2 py-1 bg-emerald-100 text-emerald-600 rounded-full">{t.thisWeek}</span>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stats.resolvedThisWeek}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-emerald-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>+23%</span>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">{t.map}</h2>
                <div className="h-[400px] rounded-2xl overflow-hidden">
                  <MapComponent
                    reports={districtReports}
                    language={language}
                    onMarkerClick={(report) => {
                      setDetailReport(report)
                      setShowDetailPanel(true)
                    }}
                  />
                </div>
              </div>

              {/* SLA Breach Alerts */}
              {slaBreaches.length > 0 && (
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="w-6 h-6 text-red-500" />
                    <h3 className="font-semibold text-red-700">
                      ⚠️ {slaBreaches.length} {language === 'ar' ? 'بلاغات عالية الأولوية تجاوزت' : 'High Priority'} {t.reportsExceededSla}
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {slaBreaches.slice(0, 3).map((report) => (
                      <div key={report.id} className="flex items-center justify-between bg-white rounded-xl p-3">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{categories[report.category].emoji}</span>
                          <div>
                            <p className="font-medium text-gray-900">#{report.id}</p>
                            <p className="text-sm text-gray-500">
                              {language === 'ar' ? categories[report.category].labelAr : categories[report.category].label}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-red-600 font-medium">2h 15m {t.overdue}</span>
                          <button className="px-3 py-1.5 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition-all">
                            {t.escalate}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Analytics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-1">{t.reportsByCategory}</h3>
                  <p className="text-sm text-gray-500 mb-4">{t.last7Days}</p>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartDataCategory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="value" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-semibold text-gray-900 mb-1">{t.dailyResolutionRate}</h3>
                  <p className="text-sm text-gray-500 mb-4">{t.last14Days}</p>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartDataResolution}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="resolved" stroke="#10B981" strokeWidth={2} dot={{ fill: '#10B981' }} name={t.resolved} />
                        <Line type="monotone" dataKey="new" stroke="#EF4444" strokeWidth={2} dot={{ fill: '#EF4444' }} name={t.newReports} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeNav === 'reports' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className={cn(
                      'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400',
                      language === 'ar' ? 'right-3' : 'left-3'
                    )} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.search}
                      className={cn(
                        'w-full py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none',
                        language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'
                      )}
                    />
                  </div>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="py-2.5 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="all">{t.all} {language === 'ar' ? 'الفئات' : 'Categories'}</option>
                    {Object.entries(categories).map(([key, cat]) => (
                      <option key={key} value={key}>
                        {cat.emoji} {language === 'ar' ? cat.labelAr : cat.label}
                      </option>
                    ))}
                  </select>
                  <select
                    value={urgencyFilter}
                    onChange={(e) => setUrgencyFilter(e.target.value)}
                    className="py-2.5 px-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  >
                    <option value="all">{t.all} {language === 'ar' ? 'الأولويات' : 'Urgency'}</option>
                    <option value="low">{t.low}</option>
                    <option value="medium">{t.medium}</option>
                    <option value="high">{t.high}</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-900">{t.situationRoom} — {t.pendingReview}</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">#</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{language === 'ar' ? 'المواطن' : 'Citizen'}</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{language === 'ar' ? 'الفئة' : 'Category'}</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{language === 'ar' ? 'الوصف' : 'Description'}</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{language === 'ar' ? 'الأولوية' : 'Urgency'}</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{language === 'ar' ? 'الحالة' : 'Status'}</th>
                        <th className="px-4 py-3 text-xs font-medium text-gray-500 text-left">{t.actions}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredReports.map((report) => (
                        <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{report.id}</td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                            {language === 'ar' ? report.citizenNameAr : report.citizenName}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span>{categories[report.category].emoji}</span>
                              <span className="text-sm text-gray-600">
                                {language === 'ar' ? categories[report.category].labelAr : categories[report.category].label}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 max-w-[200px] truncate">
                            {language === 'ar' ? report.descriptionAr : report.description}
                          </td>
                          <td className="px-4 py-3">
                            <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', getUrgencyColor(report.urgency))}>
                              {report.urgency === 'low' ? t.low : report.urgency === 'medium' ? t.medium : t.high}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', getStatusColor(report.status))}>
                              {getStatusLabel(report.status)}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="relative group">
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <MoreVertical className="w-4 h-4 text-gray-400" />
                              </button>
                              <div className={cn(
                                'absolute z-10 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all',
                                language === 'ar' ? 'left-0' : 'right-0'
                              )}>
                                <button
                                  onClick={() => {
                                    setSelectedReport(report)
                                    setShowAssignModal(true)
                                  }}
                                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                                  {t.approve}
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedReport(report)
                                    setShowRejectModal(true)
                                  }}
                                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <XCircle className="w-4 h-4 text-red-500" />
                                  {t.reject}
                                </button>
                                <button
                                  onClick={() => {
                                    setDetailReport(report)
                                    setShowDetailPanel(true)
                                  }}
                                  className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                >
                                  <Eye className="w-4 h-4 text-blue-500" />
                                  {t.viewDetails}
                                </button>
                                <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                  <RefreshCw className="w-4 h-4 text-indigo-500" />
                                  {t.reassign}
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Technicians Tab */}
          {activeNav === 'technicians' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockTechnicians.map((tech) => (
                <div key={tech.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={cn(
                      'w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold',
                      tech.available ? 'bg-emerald-100 text-emerald-600' : 'bg-gray-100 text-gray-400'
                    )}>
                      {tech.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">
                          {language === 'ar' ? tech.nameAr : tech.name}
                        </h3>
                        <span className={cn(
                          'w-2 h-2 rounded-full',
                          tech.available ? 'bg-emerald-500' : 'bg-gray-400'
                        )} />
                      </div>
                      <p className="text-sm text-gray-500">
                        {language === 'ar' ? tech.districtAr : tech.district}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-gray-900">{tech.taskCount}</p>
                      <p className="text-xs text-gray-500">{t.currentTasks}</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-gray-900">{tech.distance} km</p>
                      <p className="text-xs text-gray-500">{t.away}</p>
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
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Detail Panel */}
      {showDetailPanel && detailReport && (
        <>
          <div className="fixed inset-0 bg-black/20 z-40" onClick={() => setShowDetailPanel(false)} />
          <div className={cn(
            'fixed top-0 h-full w-80 bg-white shadow-2xl z-50 animate-slide-in-right overflow-y-auto',
            language === 'ar' ? 'left-0' : 'right-0'
          )}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">{t.viewDetails}</h2>
                <button onClick={() => setShowDetailPanel(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{categories[detailReport.category].emoji}</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {language === 'ar' ? categories[detailReport.category].labelAr : categories[detailReport.category].label}
                    </p>
                    <p className="text-sm text-gray-500">#{detailReport.id}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', getStatusColor(detailReport.status))}>
                    {getStatusLabel(detailReport.status)}
                  </span>
                  <span className={cn('px-2 py-0.5 text-xs font-medium rounded-full', getUrgencyColor(detailReport.urgency))}>
                    {detailReport.urgency === 'low' ? t.low : detailReport.urgency === 'medium' ? t.medium : t.high}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{language === 'ar' ? 'الوصف' : 'Description'}</p>
                  <p className="text-gray-700">
                    {language === 'ar' ? detailReport.descriptionAr : detailReport.description}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{language === 'ar' ? 'الموقع' : 'Location'}</p>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4" />
                    {language === 'ar' ? detailReport.locationAr : detailReport.location}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{language === 'ar' ? 'المبلغ' : 'Reported by'}</p>
                  <p className="text-gray-700">
                    {language === 'ar' ? detailReport.citizenNameAr : detailReport.citizenName}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">{language === 'ar' ? 'التاريخ' : 'Date'}</p>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Clock className="w-4 h-4" />
                    {new Date(detailReport.submittedAt).toLocaleString()}
                  </div>
                </div>
                {detailReport.assignedTo && (
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{language === 'ar' ? 'معين إلى' : 'Assigned to'}</p>
                    <p className="text-gray-700">
                      {language === 'ar' ? detailReport.assignedToAr : detailReport.assignedTo}
                    </p>
                  </div>
                )}
                <div className="pt-4 space-y-2">
                  <button
                    onClick={() => {
                      setSelectedReport(detailReport)
                      setShowDetailPanel(false)
                      setShowAssignModal(true)
                    }}
                    className="w-full py-2.5 px-4 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-all"
                  >
                    {t.approve}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedReport(detailReport)
                      setShowDetailPanel(false)
                      setShowRejectModal(true)
                    }}
                    className="w-full py-2.5 px-4 border border-red-200 text-red-500 font-medium rounded-xl hover:bg-red-50 transition-all"
                  >
                    {t.reject}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Assignment Modal */}
      {showAssignModal && selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">{t.assignTechnician}</h2>
              <div className="mt-3 p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{categories[selectedReport.category].emoji}</span>
                  <span className="font-medium text-gray-900">#{selectedReport.id}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                  {language === 'ar' ? selectedReport.descriptionAr : selectedReport.description}
                </p>
              </div>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-sm font-medium text-gray-500">{t.availableTechnicians}</p>
              {mockTechnicians.filter(t => t.available).map((tech) => {
                const isRecommended = tech.id === recommendedTechnician?.id
                const isSelected = selectedTechnician?.id === tech.id
                return (
                  <button
                    key={tech.id}
                    onClick={() => setSelectedTechnician(tech)}
                    className={cn(
                      'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all',
                      isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-100 hover:border-gray-200'
                    )}
                  >
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                      {tech.avatar}
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900">
                          {language === 'ar' ? tech.nameAr : tech.name}
                        </span>
                        {isRecommended && (
                          <span className="flex items-center gap-1 text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">
                            <Star className="w-3 h-3" /> {t.recommended}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                        <span>{tech.taskCount} {t.currentTasks}</span>
                        <span>•</span>
                        <span>{tech.distance} km {t.away}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle className="w-5 h-5 text-blue-500" />
                    )}
                  </button>
                )
              })}
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => {
                  setShowAssignModal(false)
                  setSelectedReport(null)
                  setSelectedTechnician(null)
                }}
                className="flex-1 py-2.5 px-4 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  setShowAssignModal(false)
                  setSelectedReport(null)
                  setSelectedTechnician(null)
                }}
                disabled={!selectedTechnician}
                className="flex-1 py-2.5 px-4 bg-blue-500 text-white font-medium rounded-xl hover:bg-blue-600 transition-all disabled:opacity-50"
              >
                {t.confirmAssignment}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showRejectModal && selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">{t.rejectReport}</h2>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm font-medium text-gray-500">{t.selectReason}</p>
              {[
                { id: 'duplicate', label: t.duplicate },
                { id: 'jurisdiction', label: t.outOfJurisdiction },
                { id: 'fixed', label: t.alreadyFixed },
                { id: 'spam', label: t.spam },
              ].map((reason) => (
                <button
                  key={reason.id}
                  onClick={() => setRejectReason(reason.id)}
                  className={cn(
                    'w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left',
                    rejectReason === reason.id
                      ? 'border-red-500 bg-red-50'
                      : 'border-gray-100 hover:border-gray-200'
                  )}
                >
                  <div className={cn(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                    rejectReason === reason.id ? 'border-red-500 bg-red-500' : 'border-gray-300'
                  )}>
                    {rejectReason === reason.id && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <span className="text-gray-700">{reason.label}</span>
                </button>
              ))}
            </div>
            <div className="p-6 border-t border-gray-100 flex gap-3">
              <button
                onClick={() => {
                  setShowRejectModal(false)
                  setSelectedReport(null)
                  setRejectReason('')
                }}
                className="flex-1 py-2.5 px-4 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all"
              >
                {t.cancel}
              </button>
              <button
                onClick={() => {
                  setShowRejectModal(false)
                  setSelectedReport(null)
                  setRejectReason('')
                }}
                disabled={!rejectReason}
                className="flex-1 py-2.5 px-4 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition-all disabled:opacity-50"
              >
                {t.reject}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
