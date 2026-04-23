"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguageStore } from '@/lib/store'
import { cn } from '@/lib/utils'
import { mockDistricts, mockReports } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  ArrowLeft,
  Search,
  MapPin,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Settings,
  Plus,
  Edit2,
  Eye,
  Building2,
  Layers,
  ChevronRight
} from 'lucide-react'
import { LanguageToggle } from '@/components/language-toggle'

export default function DistrictsPage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isRTL = language === 'ar'

  const districtsWithStats = mockDistricts.map(district => {
    const districtReports = mockReports.filter(r => r.districtId === district.id)
    const resolved = districtReports.filter(r => r.status === 'resolved').length
    const pending = districtReports.filter(r => r.status === 'pending' || r.status === 'in_progress').length
    const urgent = districtReports.filter(r => r.urgency === 'critical' || r.urgency === 'high').length
    const resolutionRate = districtReports.length > 0 ? Math.round((resolved / districtReports.length) * 100) : 0
    
    return {
      ...district,
      totalReports: districtReports.length,
      resolved,
      pending,
      urgent,
      resolutionRate,
      trend: Math.random() > 0.5 ? 'up' : 'down',
      trendValue: Math.floor(Math.random() * 15) + 1
    }
  })

  const filteredDistricts = districtsWithStats.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.nameAr.includes(searchQuery)
  )

  const selectedDistrictData = selectedDistrict 
    ? districtsWithStats.find(d => d.id === selectedDistrict) 
    : null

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
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">
                    {language === 'ar' ? 'إدارة الأحياء' : 'Districts Management'}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' ? `${mockDistricts.length} حي` : `${mockDistricts.length} Districts`}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'إضافة حي' : 'Add District'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{mockDistricts.length}</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'إجمالي الأحياء' : 'Total Districts'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {Math.round(districtsWithStats.reduce((acc, d) => acc + d.resolutionRate, 0) / districtsWithStats.length)}%
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'متوسط الحل' : 'Avg Resolution'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {districtsWithStats.reduce((acc, d) => acc + d.pending, 0)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'بلاغات معلقة' : 'Pending Reports'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-2xl p-4 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {districtsWithStats.reduce((acc, d) => acc + d.urgent, 0)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {language === 'ar' ? 'حالات طوارئ' : 'Urgent Cases'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className={cn(
              "absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground",
              isRTL ? "right-3" : "left-3"
            )} />
            <Input
              placeholder={language === 'ar' ? 'البحث عن حي...' : 'Search districts...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={cn("h-12 rounded-xl", isRTL ? "pr-10" : "pl-10")}
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="px-4"
            >
              <Layers className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="px-4"
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Districts List */}
          <div className={cn(
            "flex-1",
            viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : 'flex flex-col gap-3'
          )}>
            {filteredDistricts.map((district) => (
              <div
                key={district.id}
                onClick={() => setSelectedDistrict(district.id)}
                className={cn(
                  "bg-card rounded-2xl border transition-all cursor-pointer hover:shadow-lg",
                  selectedDistrict === district.id 
                    ? "border-primary ring-2 ring-primary/20" 
                    : "border-border hover:border-primary/50",
                  viewMode === 'list' && "flex items-center"
                )}
              >
                {viewMode === 'grid' ? (
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: `${district.color}20` }}
                        >
                          <MapPin className="w-6 h-6" style={{ color: district.color }} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">
                            {language === 'ar' ? district.nameAr : district.name}
                          </h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {district.population.toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className={cn(
                        "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
                        district.trend === 'up' 
                          ? "bg-green-500/10 text-green-600" 
                          : "bg-red-500/10 text-red-600"
                      )}>
                        {district.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {district.trendValue}%
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="text-center p-2 bg-muted/50 rounded-lg">
                        <p className="text-lg font-bold">{district.totalReports}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'بلاغات' : 'Reports'}
                        </p>
                      </div>
                      <div className="text-center p-2 bg-green-500/10 rounded-lg">
                        <p className="text-lg font-bold text-green-600">{district.resolved}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'محلولة' : 'Resolved'}
                        </p>
                      </div>
                      <div className="text-center p-2 bg-orange-500/10 rounded-lg">
                        <p className="text-lg font-bold text-orange-600">{district.pending}</p>
                        <p className="text-xs text-muted-foreground">
                          {language === 'ar' ? 'معلقة' : 'Pending'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">
                            {language === 'ar' ? 'معدل الحل' : 'Resolution Rate'}
                          </span>
                          <span className="text-xs font-medium">{district.resolutionRate}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all"
                            style={{ width: `${district.resolutionRate}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 w-full">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${district.color}20` }}
                    >
                      <MapPin className="w-6 h-6" style={{ color: district.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold">
                        {language === 'ar' ? district.nameAr : district.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {district.population.toLocaleString()} {language === 'ar' ? 'نسمة' : 'residents'}
                      </p>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="font-semibold">{district.totalReports}</p>
                        <p className="text-xs text-muted-foreground">{language === 'ar' ? 'بلاغات' : 'Reports'}</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold text-green-600">{district.resolved}</p>
                        <p className="text-xs text-muted-foreground">{language === 'ar' ? 'محلولة' : 'Resolved'}</p>
                      </div>
                      <div className="text-center">
                        <p className="font-semibold">{district.resolutionRate}%</p>
                        <p className="text-xs text-muted-foreground">{language === 'ar' ? 'معدل' : 'Rate'}</p>
                      </div>
                    </div>
                    <ChevronRight className={cn("w-5 h-5 text-muted-foreground", isRTL && "rotate-180")} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* District Detail Panel */}
          {selectedDistrictData && (
            <div className="lg:w-96 bg-card rounded-2xl border border-border p-6 h-fit lg:sticky lg:top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">
                  {language === 'ar' ? 'تفاصيل الحي' : 'District Details'}
                </h2>
                <button
                  onClick={() => setSelectedDistrict(null)}
                  className="p-1 hover:bg-muted rounded-lg text-muted-foreground"
                >
                  &times;
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${selectedDistrictData.color}20` }}
                >
                  <MapPin className="w-8 h-8" style={{ color: selectedDistrictData.color }} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">
                    {language === 'ar' ? selectedDistrictData.nameAr : selectedDistrictData.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {selectedDistrictData.population.toLocaleString()} {language === 'ar' ? 'نسمة' : 'residents'}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <span className="text-muted-foreground">{language === 'ar' ? 'المساحة' : 'Area'}</span>
                  <span className="font-medium">{selectedDistrictData.area} km²</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <span className="text-muted-foreground">{language === 'ar' ? 'الفنيين' : 'Technicians'}</span>
                  <span className="font-medium">{selectedDistrictData.technicians}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-xl">
                  <span className="text-muted-foreground">{language === 'ar' ? 'إجمالي البلاغات' : 'Total Reports'}</span>
                  <span className="font-medium">{selectedDistrictData.totalReports}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-500/10 rounded-xl">
                  <span className="text-green-600">{language === 'ar' ? 'معدل الحل' : 'Resolution Rate'}</span>
                  <span className="font-bold text-green-600">{selectedDistrictData.resolutionRate}%</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  className="flex-1" 
                  onClick={() => router.push(`/manager?district=${selectedDistrictData.id}`)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  {language === 'ar' ? 'عرض البلاغات' : 'View Reports'}
                </Button>
                <Button variant="outline" size="icon">
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
