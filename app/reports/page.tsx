"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguageStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { mockReports, mockDistricts, mockCategories } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  ArrowLeft,
  Search,
  FileText,
  Filter,
  Download,
  Calendar,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ChevronRight,
  SortAsc,
  SortDesc,
  Eye,
  MoreVertical
} from 'lucide-react'
import { LanguageToggle } from '@/components/language-toggle'

export default function ReportsArchivePage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterDistrict, setFilterDistrict] = useState<string>('all')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [sortBy, setSortBy] = useState<'date' | 'urgency'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isRTL = language === 'ar'

  const filteredReports = mockReports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.titleAr.includes(searchQuery) ||
      report.id.includes(searchQuery)
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus
    const matchesDistrict = filterDistrict === 'all' || report.districtId === filterDistrict
    const matchesCategory = filterCategory === 'all' || report.categoryId === filterCategory
    return matchesSearch && matchesStatus && matchesDistrict && matchesCategory
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return sortOrder === 'desc' 
        ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        : new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    }
    const urgencyOrder = { critical: 4, high: 3, medium: 2, low: 1 }
    return sortOrder === 'desc'
      ? urgencyOrder[b.urgency] - urgencyOrder[a.urgency]
      : urgencyOrder[a.urgency] - urgencyOrder[b.urgency]
  })

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage)
  const paginatedReports = filteredReports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved': return <CheckCircle2 className="w-4 h-4 text-green-500" />
      case 'rejected': return <XCircle className="w-4 h-4 text-red-500" />
      case 'in_progress': return <Clock className="w-4 h-4 text-blue-500" />
      default: return <AlertTriangle className="w-4 h-4 text-orange-500" />
    }
  }

  const getStatusText = (status: string) => {
    if (language === 'ar') {
      switch (status) {
        case 'pending': return 'معلق'
        case 'in_progress': return 'قيد التنفيذ'
        case 'resolved': return 'محلول'
        case 'rejected': return 'مرفوض'
        default: return status
      }
    }
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500/10 text-red-600 border-red-500/20'
      case 'high': return 'bg-orange-500/10 text-orange-600 border-orange-500/20'
      case 'medium': return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20'
      default: return 'bg-green-500/10 text-green-600 border-green-500/20'
    }
  }

  const getUrgencyText = (urgency: string) => {
    if (language === 'ar') {
      switch (urgency) {
        case 'critical': return 'حرج'
        case 'high': return 'عالي'
        case 'medium': return 'متوسط'
        case 'low': return 'منخفض'
        default: return urgency
      }
    }
    return urgency.charAt(0).toUpperCase() + urgency.slice(1)
  }

  const statusCounts = {
    all: mockReports.length,
    pending: mockReports.filter(r => r.status === 'pending').length,
    in_progress: mockReports.filter(r => r.status === 'in_progress').length,
    resolved: mockReports.filter(r => r.status === 'resolved').length,
    rejected: mockReports.filter(r => r.status === 'rejected').length
  }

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
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">
                    {language === 'ar' ? 'أرشيف البلاغات' : 'Reports Archive'}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' ? `${mockReports.length} بلاغ` : `${mockReports.length} Reports`}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'تصدير' : 'Export'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(['all', 'pending', 'in_progress', 'resolved', 'rejected'] as const).map((status) => (
            <button
              key={status}
              onClick={() => {
                setFilterStatus(status)
                setCurrentPage(1)
              }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
                filterStatus === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80"
              )}
            >
              {status === 'all' ? (language === 'ar' ? 'الكل' : 'All') : getStatusText(status)}
              <span className="ml-2 px-2 py-0.5 bg-background/20 rounded-full text-xs">
                {statusCounts[status]}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-card rounded-2xl border border-border p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className={cn(
                "absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground",
                isRTL ? "right-3" : "left-3"
              )} />
              <Input
                placeholder={language === 'ar' ? 'البحث برقم البلاغ أو العنوان...' : 'Search by ID or title...'}
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                className={cn("h-11 rounded-xl", isRTL ? "pr-10" : "pl-10")}
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <select
                value={filterDistrict}
                onChange={(e) => {
                  setFilterDistrict(e.target.value)
                  setCurrentPage(1)
                }}
                className="h-11 px-4 rounded-xl border border-input bg-background text-sm"
              >
                <option value="all">{language === 'ar' ? 'كل الأحياء' : 'All Districts'}</option>
                {mockDistricts.map(d => (
                  <option key={d.id} value={d.id}>
                    {language === 'ar' ? d.nameAr : d.name}
                  </option>
                ))}
              </select>

              <select
                value={filterCategory}
                onChange={(e) => {
                  setFilterCategory(e.target.value)
                  setCurrentPage(1)
                }}
                className="h-11 px-4 rounded-xl border border-input bg-background text-sm"
              >
                <option value="all">{language === 'ar' ? 'كل الفئات' : 'All Categories'}</option>
                {mockCategories.map(c => (
                  <option key={c.id} value={c.id}>
                    {language === 'ar' ? c.nameAr : c.name}
                  </option>
                ))}
              </select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
                }}
                className="h-11 px-4"
              >
                {sortOrder === 'desc' ? <SortDesc className="w-4 h-4 mr-2" /> : <SortAsc className="w-4 h-4 mr-2" />}
                {sortBy === 'date' 
                  ? (language === 'ar' ? 'التاريخ' : 'Date')
                  : (language === 'ar' ? 'الأهمية' : 'Urgency')
                }
              </Button>
            </div>
          </div>
        </div>

        {/* Reports Table */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'رقم البلاغ' : 'Report ID'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'العنوان' : 'Title'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'الحي' : 'District'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'الفئة' : 'Category'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'الأهمية' : 'Urgency'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'الحالة' : 'Status'}
                  </th>
                  <th className={cn("px-4 py-3 text-sm font-medium text-muted-foreground", isRTL ? "text-right" : "text-left")}>
                    {language === 'ar' ? 'التاريخ' : 'Date'}
                  </th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedReports.map((report) => {
                  const district = mockDistricts.find(d => d.id === report.districtId)
                  const category = mockCategories.find(c => c.id === report.categoryId)
                  return (
                    <tr 
                      key={report.id} 
                      className="border-b border-border hover:bg-muted/30 cursor-pointer transition-colors"
                      onClick={() => router.push(`/report/${report.id}`)}
                    >
                      <td className="px-4 py-4">
                        <span className="font-mono text-sm text-primary">{report.id}</span>
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-medium line-clamp-1">
                          {language === 'ar' ? report.titleAr : report.title}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span className="text-sm">
                            {district ? (language === 'ar' ? district.nameAr : district.name) : '-'}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-sm">
                          {category ? (language === 'ar' ? category.nameAr : category.name) : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium border",
                          getUrgencyColor(report.urgency)
                        )}>
                          {getUrgencyText(report.urgency)}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(report.status)}
                          <span className="text-sm">{getStatusText(report.status)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {new Date(report.createdAt).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-border">
            {paginatedReports.map((report) => {
              const district = mockDistricts.find(d => d.id === report.districtId)
              const category = mockCategories.find(c => c.id === report.categoryId)
              return (
                <div
                  key={report.id}
                  onClick={() => router.push(`/report/${report.id}`)}
                  className="p-4 hover:bg-muted/30 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="font-mono text-xs text-primary">{report.id}</span>
                      <h3 className="font-medium mt-1">
                        {language === 'ar' ? report.titleAr : report.title}
                      </h3>
                    </div>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium border",
                      getUrgencyColor(report.urgency)
                    )}>
                      {getUrgencyText(report.urgency)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {district ? (language === 'ar' ? district.nameAr : district.name) : '-'}
                    </div>
                    <div className="flex items-center gap-1">
                      {getStatusIcon(report.status)}
                      {getStatusText(report.status)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <p className="text-sm text-muted-foreground">
                {language === 'ar' 
                  ? `عرض ${(currentPage - 1) * itemsPerPage + 1} - ${Math.min(currentPage * itemsPerPage, filteredReports.length)} من ${filteredReports.length}`
                  : `Showing ${(currentPage - 1) * itemsPerPage + 1} - ${Math.min(currentPage * itemsPerPage, filteredReports.length)} of ${filteredReports.length}`
                }
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                >
                  {language === 'ar' ? 'السابق' : 'Previous'}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(p => p + 1)}
                >
                  {language === 'ar' ? 'التالي' : 'Next'}
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
