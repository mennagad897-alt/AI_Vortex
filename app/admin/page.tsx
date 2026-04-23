'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import { mockReports, categories, districts, type Report } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import LanguageToggle from '@/components/language-toggle'
import NotificationBell from '@/components/notification-bell'
import {
  Users,
  FileText,
  Shield,
  Settings,
  LogOut,
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  UserX,
  Building2,
  Wrench,
  Menu,
  X,
} from 'lucide-react'

type AdminTab = 'users' | 'reports' | 'districts' | 'settings'

interface SystemUser {
  id: string
  name: string
  nameAr: string
  email: string
  phone: string
  role: 'governor' | 'manager' | 'technician' | 'citizen'
  status: 'active' | 'inactive'
  district?: string
  districtAr?: string
  joinedAt: string
}

const mockUsers: SystemUser[] = [
  {
    id: 'usr-001',
    name: 'Dr. Khaled Ibrahim',
    nameAr: 'د. خالد إبراهيم',
    email: 'k.ibrahim@cairo.gov.eg',
    phone: '+201001234567',
    role: 'governor',
    status: 'active',
    joinedAt: '2023-01-15',
  },
  {
    id: 'usr-002',
    name: 'Eng. Sara Mostafa',
    nameAr: 'م. سارة مصطفى',
    email: 's.mostafa@cairo.gov.eg',
    phone: '+201101234567',
    role: 'manager',
    status: 'active',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
    joinedAt: '2023-03-20',
  },
  {
    id: 'usr-003',
    name: 'Ahmed Hassan',
    nameAr: 'أحمد حسن',
    email: 'a.hassan@cairo.gov.eg',
    phone: '+201201234567',
    role: 'technician',
    status: 'active',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
    joinedAt: '2023-06-10',
  },
  {
    id: 'usr-004',
    name: 'Mohamed Ali',
    nameAr: 'محمد علي',
    email: 'm.ali@cairo.gov.eg',
    phone: '+201301234567',
    role: 'technician',
    status: 'inactive',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
    joinedAt: '2023-04-05',
  },
  {
    id: 'usr-005',
    name: 'Fatma Mahmoud',
    nameAr: 'فاطمة محمود',
    email: 'f.mahmoud@gmail.com',
    phone: '+201501234567',
    role: 'citizen',
    status: 'active',
    joinedAt: '2024-01-10',
  },
  {
    id: 'usr-006',
    name: 'Eng. Youssef Kamal',
    nameAr: 'م. يوسف كمال',
    email: 'y.kamal@cairo.gov.eg',
    phone: '+201601234567',
    role: 'manager',
    status: 'active',
    district: 'Maadi',
    districtAr: 'المعادي',
    joinedAt: '2023-08-15',
  },
]

const labels = {
  en: {
    adminPanel: 'Admin Panel',
    users: 'Users',
    reports: 'Reports',
    districts: 'Districts',
    settings: 'Settings',
    logout: 'Logout',
    searchUsers: 'Search users...',
    addUser: 'Add User',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    role: 'Role',
    district: 'District',
    status: 'Status',
    actions: 'Actions',
    active: 'Active',
    inactive: 'Inactive',
    governor: 'Governor',
    manager: 'Manager',
    technician: 'Technician',
    citizen: 'Citizen',
    totalUsers: 'Total Users',
    activeUsers: 'Active Users',
    pendingReports: 'Pending Reports',
    totalDistricts: 'Districts',
    edit: 'Edit',
    delete: 'Delete',
    showing: 'Showing',
    of: 'of',
    results: 'results',
    allReports: 'All Reports',
    reportId: 'Report ID',
    category: 'Category',
    location: 'Location',
    submittedAt: 'Submitted',
    urgency: 'Urgency',
    districtManagement: 'District Management',
    districtName: 'District Name',
    assignedManager: 'Assigned Manager',
    technicians: 'Technicians',
    openReports: 'Open Reports',
    systemSettings: 'System Settings',
    notificationSettings: 'Notification Settings',
    slaSettings: 'SLA Settings',
    emailNotifications: 'Email Notifications',
    smsNotifications: 'SMS Notifications',
    criticalSla: 'Critical SLA (hours)',
    normalSla: 'Normal SLA (hours)',
    saveChanges: 'Save Changes',
    joinedAt: 'Joined',
  },
  ar: {
    adminPanel: 'لوحة الإدارة',
    users: 'المستخدمون',
    reports: 'البلاغات',
    districts: 'الأحياء',
    settings: 'الإعدادات',
    logout: 'تسجيل خروج',
    searchUsers: 'البحث عن مستخدم...',
    addUser: 'إضافة مستخدم',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    role: 'الدور',
    district: 'الحي',
    status: 'الحالة',
    actions: 'الإجراءات',
    active: 'نشط',
    inactive: 'غير نشط',
    governor: 'المحافظ',
    manager: 'مدير الحي',
    technician: 'فني',
    citizen: 'مواطن',
    totalUsers: 'إجمالي المستخدمين',
    activeUsers: 'المستخدمون النشطون',
    pendingReports: 'البلاغات المعلقة',
    totalDistricts: 'الأحياء',
    edit: 'تعديل',
    delete: 'حذف',
    showing: 'عرض',
    of: 'من',
    results: 'نتيجة',
    allReports: 'جميع البلاغات',
    reportId: 'رقم البلاغ',
    category: 'الفئة',
    location: 'الموقع',
    submittedAt: 'تاريخ الإرسال',
    urgency: 'الأولوية',
    districtManagement: 'إدارة الأحياء',
    districtName: 'اسم الحي',
    assignedManager: 'المدير المسؤول',
    technicians: 'الفنيون',
    openReports: 'البلاغات المفتوحة',
    systemSettings: 'إعدادات النظام',
    notificationSettings: 'إعدادات الإشعارات',
    slaSettings: 'إعدادات وقت الاستجابة',
    emailNotifications: 'إشعارات البريد',
    smsNotifications: 'إشعارات الرسائل',
    criticalSla: 'وقت الاستجابة الحرج (ساعة)',
    normalSla: 'وقت الاستجابة العادي (ساعة)',
    saveChanges: 'حفظ التغييرات',
    joinedAt: 'تاريخ الانضمام',
  },
}

export default function AdminPage() {
  const router = useRouter()
  const { language, logout } = useAppStore()
  const t = labels[language]
  const isRTL = language === 'ar'
  
  const [activeTab, setActiveTab] = useState<AdminTab>('users')
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.nameAr.includes(searchQuery) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const stats = {
    totalUsers: mockUsers.length,
    activeUsers: mockUsers.filter((u) => u.status === 'active').length,
    pendingReports: mockReports.filter((r) => r.status === 'pending').length,
    totalDistricts: districts.length,
  }

  const getRoleBadgeColor = (role: SystemUser['role']) => {
    switch (role) {
      case 'governor':
        return 'bg-purple-100 text-purple-700 border-purple-200'
      case 'manager':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'technician':
        return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'citizen':
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const tabs = [
    { id: 'users' as AdminTab, icon: Users, label: t.users },
    { id: 'reports' as AdminTab, icon: FileText, label: t.reports },
    { id: 'districts' as AdminTab, icon: Building2, label: t.districts },
    { id: 'settings' as AdminTab, icon: Settings, label: t.settings },
  ]

  return (
    <div
      className={cn('min-h-screen bg-muted/30 flex', isRTL && 'flex-row-reverse')}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Sidebar - Desktop */}
      <aside
        className={cn(
          'hidden lg:flex flex-col bg-card border-e transition-all duration-300',
          sidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b flex items-center justify-between">
          {sidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-foreground">UrbanFix</h1>
                <p className="text-xs text-muted-foreground">{t.adminPanel}</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="shrink-0"
          >
            {isRTL ? (
              sidebarOpen ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />
            ) : (
              sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              )}
            >
              <tab.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="font-medium">{tab.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="font-medium">{t.logout}</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'lg:hidden fixed top-0 bottom-0 w-64 bg-card z-50 transition-transform duration-300',
          isRTL ? 'right-0' : 'left-0',
          mobileMenuOpen
            ? 'translate-x-0'
            : isRTL
            ? 'translate-x-full'
            : '-translate-x-full'
        )}
      >
        <div className="p-4 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">UrbanFix</h1>
              <p className="text-xs text-muted-foreground">{t.adminPanel}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <nav className="p-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id)
                setMobileMenuOpen(false)
              }}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted'
              )}
            >
              <tab.icon className="w-5 h-5 shrink-0" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            <span className="font-medium">{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-card border-b px-4 lg:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <h2 className="text-lg lg:text-xl font-semibold text-foreground">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <NotificationBell />
            <LanguageToggle />
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-4 lg:p-6 overflow-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.totalUsers}</p>
                    <p className="text-xs text-muted-foreground">{t.totalUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.activeUsers}</p>
                    <p className="text-xs text-muted-foreground">{t.activeUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.pendingReports}</p>
                    <p className="text-xs text-muted-foreground">{t.pendingReports}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stats.totalDistricts}</p>
                    <p className="text-xs text-muted-foreground">{t.totalDistricts}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Users Tab */}
          {activeTab === 'users' && (
            <Card>
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle>{t.users}</CardTitle>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <Search className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder={t.searchUsers}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="ps-9 w-full sm:w-64"
                    />
                  </div>
                  <Button>
                    <Plus className="w-4 h-4 me-2" />
                    {t.addUser}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.name}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground hidden md:table-cell">
                          {t.email}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.role}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                          {t.district}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.status}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="border-b hover:bg-muted/50">
                          <td className="p-3">
                            <div>
                              <p className="font-medium text-foreground">
                                {isRTL ? user.nameAr : user.name}
                              </p>
                              <p className="text-xs text-muted-foreground md:hidden">
                                {user.email}
                              </p>
                            </div>
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="text-sm text-muted-foreground">{user.email}</span>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant="outline"
                              className={cn('text-xs', getRoleBadgeColor(user.role))}
                            >
                              {t[user.role]}
                            </Badge>
                          </td>
                          <td className="p-3 hidden lg:table-cell">
                            <span className="text-sm text-muted-foreground">
                              {user.district
                                ? isRTL
                                  ? user.districtAr
                                  : user.district
                                : '-'}
                            </span>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-xs',
                                user.status === 'active'
                                  ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                                  : 'bg-gray-100 text-gray-700 border-gray-200'
                              )}
                            >
                              {user.status === 'active' ? t.active : t.inactive}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                  {t.showing} {filteredUsers.length} {t.of} {mockUsers.length} {t.results}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reports Tab */}
          {activeTab === 'reports' && (
            <Card>
              <CardHeader>
                <CardTitle>{t.allReports}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.reportId}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.category}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground hidden md:table-cell">
                          {t.location}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.status}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground hidden lg:table-cell">
                          {t.urgency}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockReports.slice(0, 10).map((report) => (
                        <tr key={report.id} className="border-b hover:bg-muted/50">
                          <td className="p-3">
                            <span className="font-mono text-sm text-foreground">{report.id}</span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span>{categories[report.category].emoji}</span>
                              <span className="text-sm">
                                {isRTL
                                  ? categories[report.category].labelAr
                                  : categories[report.category].label}
                              </span>
                            </div>
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="text-sm text-muted-foreground">
                              {isRTL ? report.districtAr : report.district}
                            </span>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-xs',
                                report.status === 'resolved'
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : report.status === 'in-progress'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-amber-100 text-amber-700'
                              )}
                            >
                              {report.status}
                            </Badge>
                          </td>
                          <td className="p-3 hidden lg:table-cell">
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-xs',
                                report.urgency === 'high'
                                  ? 'bg-red-100 text-red-700'
                                  : report.urgency === 'medium'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-gray-100 text-gray-700'
                              )}
                            >
                              {report.urgency}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <Button variant="ghost" size="sm">
                              {t.edit}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Districts Tab */}
          {activeTab === 'districts' && (
            <Card>
              <CardHeader>
                <CardTitle>{t.districtManagement}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.districtName}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground hidden md:table-cell">
                          {t.assignedManager}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.technicians}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.openReports}
                        </th>
                        <th className="text-start p-3 text-sm font-medium text-muted-foreground">
                          {t.actions}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {districts.map((district) => (
                        <tr key={district.id} className="border-b hover:bg-muted/50">
                          <td className="p-3">
                            <span className="font-medium text-foreground">
                              {isRTL ? district.nameAr : district.name}
                            </span>
                          </td>
                          <td className="p-3 hidden md:table-cell">
                            <span className="text-sm text-muted-foreground">
                              {isRTL ? district.managerAr : district.manager}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <Wrench className="w-4 h-4 text-muted-foreground" />
                              <span className="text-sm">{district.technicians}</span>
                            </div>
                          </td>
                          <td className="p-3">
                            <Badge
                              variant="outline"
                              className={cn(
                                'text-xs',
                                district.openReports > 20
                                  ? 'bg-red-100 text-red-700'
                                  : district.openReports > 10
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-emerald-100 text-emerald-700'
                              )}
                            >
                              {district.openReports}
                            </Badge>
                          </td>
                          <td className="p-3">
                            <div className="flex items-center gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <Pencil className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>{t.notificationSettings}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-notif">{t.emailNotifications}</Label>
                    <input
                      type="checkbox"
                      id="email-notif"
                      defaultChecked
                      className="w-5 h-5 rounded accent-primary"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms-notif">{t.smsNotifications}</Label>
                    <input
                      type="checkbox"
                      id="sms-notif"
                      defaultChecked
                      className="w-5 h-5 rounded accent-primary"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t.slaSettings}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="critical-sla">{t.criticalSla}</Label>
                    <Input id="critical-sla" type="number" defaultValue={4} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="normal-sla">{t.normalSla}</Label>
                    <Input id="normal-sla" type="number" defaultValue={24} />
                  </div>
                  <Button className="w-full">{t.saveChanges}</Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
