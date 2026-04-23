import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Language = 'en' | 'ar'
export type Role = 'governor' | 'manager' | 'technician' | 'citizen' | null

interface User {
  id: string
  name: string
  nameAr: string
  role: Role
  nationalId: string
  phone: string
  district?: string
  districtAr?: string
}

interface AppState {
  language: Language
  setLanguage: (lang: Language) => void
  user: User | null
  setUser: (user: User | null) => void
  isAuthenticated: boolean
  login: (role: Role) => void
  logout: () => void
  notifications: Notification[]
  markAllRead: () => void
}

interface Notification {
  id: string
  message: string
  messageAr: string
  time: string
  read: boolean
  type: 'task' | 'status' | 'sla' | 'resolved'
}

const mockUsers: Record<NonNullable<Role>, User> = {
  governor: {
    id: 'gov-001',
    name: 'Dr. Khaled Ibrahim',
    nameAr: 'د. خالد إبراهيم',
    role: 'governor',
    nationalId: '29012345678901',
    phone: '+201001234567',
  },
  manager: {
    id: 'mgr-001',
    name: 'Eng. Sara Mostafa',
    nameAr: 'م. سارة مصطفى',
    role: 'manager',
    nationalId: '29112345678902',
    phone: '+201101234567',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  technician: {
    id: 'tech-001',
    name: 'Ahmed Hassan',
    nameAr: 'أحمد حسن',
    role: 'technician',
    nationalId: '29212345678903',
    phone: '+201201234567',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  citizen: {
    id: 'cit-001',
    name: 'Omar Khaled',
    nameAr: 'عمر خالد',
    role: 'citizen',
    nationalId: '29312345678904',
    phone: '+201501234567',
  },
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    message: 'New task assigned: Pothole repair on El-Nasr Road',
    messageAr: 'مهمة جديدة: إصلاح حفرة في شارع النصر',
    time: '5m ago',
    read: false,
    type: 'task',
  },
  {
    id: '2',
    message: 'Report #URF-2024-0038 status updated to In Progress',
    messageAr: 'تم تحديث حالة البلاغ #URF-2024-0038 إلى قيد التنفيذ',
    time: '1h ago',
    read: false,
    type: 'status',
  },
  {
    id: '3',
    message: '⚠️ SLA Breach: Report #URF-2024-0035 exceeded 4-hour response time',
    messageAr: '⚠️ تجاوز وقت الاستجابة: البلاغ #URF-2024-0035 تجاوز 4 ساعات',
    time: '2h ago',
    read: true,
    type: 'sla',
  },
  {
    id: '4',
    message: 'Your report #URF-2024-0032 has been resolved!',
    messageAr: 'تم حل البلاغ الخاص بك #URF-2024-0032!',
    time: '1d ago',
    read: true,
    type: 'resolved',
  },
]

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      user: null,
      setUser: (user) => set({ user }),
      isAuthenticated: false,
      login: (role) => {
        if (role) {
          set({ user: mockUsers[role], isAuthenticated: true })
        }
      },
      logout: () => set({ user: null, isAuthenticated: false }),
      notifications: mockNotifications,
      markAllRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
    }),
    {
      name: 'urbanfix-storage',
    }
  )
)
