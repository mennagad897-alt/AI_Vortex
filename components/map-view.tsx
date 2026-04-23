'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { categories, type Report } from '@/lib/mock-data'
import { cn } from '@/lib/utils'
import 'leaflet/dist/leaflet.css'

interface MapViewProps {
  reports: Report[]
  language: 'en' | 'ar'
  userReportIds?: string[]
  onMarkerClick?: (report: Report) => void
  showLegend?: boolean
  center?: [number, number]
  zoom?: number
}

// Fix Leaflet default marker icon issue
const createCustomIcon = (color: string, isUser?: boolean) => {
  const svg = isUser
    ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" class="w-8 h-8">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        <circle cx="12" cy="9" r="2" fill="white"/>
        <polygon points="12,3 14,7 10,7" fill="gold"/>
      </svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" class="w-6 h-6">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
      </svg>`

  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  })
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom)
  }, [map, center, zoom])
  
  return null
}

export default function MapView({
  reports,
  language,
  userReportIds = [],
  onMarkerClick,
  showLegend = true,
  center = [30.0444, 31.2357],
  zoom = 12,
}: MapViewProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const getMarkerColor = (status: Report['status'], urgency: Report['urgency']) => {
    if (status === 'resolved') return '#10B981'
    if (status === 'in-progress') return '#F59E0B'
    if (urgency === 'high') return '#EF4444'
    return '#EF4444'
  }

  const getStatusLabel = (status: Report['status']) => {
    const labels = {
      en: {
        pending: 'Pending',
        verified: 'Verified',
        'in-progress': 'In Progress',
        resolved: 'Resolved',
        rejected: 'Rejected',
      },
      ar: {
        pending: 'قيد الانتظار',
        verified: 'تم التحقق',
        'in-progress': 'قيد التنفيذ',
        resolved: 'تم الحل',
        rejected: 'مرفوض',
      },
    }
    return labels[language][status]
  }

  const getStatusColor = (status: Report['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-700'
      case 'verified':
        return 'bg-blue-100 text-blue-700'
      case 'in-progress':
        return 'bg-indigo-100 text-indigo-700'
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700'
      case 'rejected':
        return 'bg-red-100 text-red-700'
    }
  }

  if (!mounted) {
    return <div className="w-full h-full bg-gray-100 animate-pulse rounded-2xl" />
  }

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={center}
        zoom={zoom}
        className="w-full h-full rounded-2xl z-0"
        scrollWheelZoom={true}
      >
        <MapController center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {reports.map((report) => {
          const isUserReport = userReportIds.includes(report.id)
          const color = getMarkerColor(report.status, report.urgency)
          
          return (
            <Marker
              key={report.id}
              position={report.coordinates}
              icon={createCustomIcon(color, isUserReport)}
              eventHandlers={{
                click: () => onMarkerClick?.(report),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]" dir={language === 'ar' ? 'rtl' : 'ltr'}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{categories[report.category].emoji}</span>
                    <span className="font-medium text-gray-900">
                      {language === 'ar'
                        ? categories[report.category].labelAr
                        : categories[report.category].label}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {language === 'ar' ? report.descriptionAr : report.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'px-2 py-0.5 text-xs font-medium rounded-full',
                        getStatusColor(report.status)
                      )}
                    >
                      {getStatusLabel(report.status)}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(report.submittedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>

      {/* Legend */}
      {showLegend && (
        <div
          className={cn(
            'absolute top-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg p-3 z-[1000]',
            language === 'ar' ? 'left-4' : 'right-4'
          )}
        >
          <p className="text-xs font-medium text-gray-700 mb-2">
            {language === 'ar' ? 'دليل الألوان' : 'Legend'}
          </p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'حرج / جديد' : 'Critical / New'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'قيد التنفيذ' : 'In Progress'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'تم الحل' : 'Resolved'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-yellow-400" />
              <span className="text-xs text-gray-600">
                {language === 'ar' ? 'بلاغاتك' : 'Your Reports'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
