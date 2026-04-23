'use client'

import { Globe } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { cn } from '@/lib/utils'

interface LanguageToggleProps {
  className?: string
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, setLanguage } = useAppStore()

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en')
  }

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        'flex items-center gap-2 px-3 py-2 rounded-xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm',
        'hover:bg-white hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-95',
        'text-sm font-medium text-gray-700',
        className
      )}
      aria-label="Toggle language"
    >
      <Globe className="w-4 h-4" />
      <span className={cn(language === 'en' ? 'font-bold' : 'opacity-60')}>EN</span>
      <span className="text-gray-300">|</span>
      <span className={cn(language === 'ar' ? 'font-bold' : 'opacity-60')}>عر</span>
    </button>
  )
}
