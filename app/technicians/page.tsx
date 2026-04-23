"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, Search, Users, UserCheck, UserX, Star, 
  MapPin, Phone, Mail, Clock, CheckCircle2, Plus, 
  MoreVertical, Wrench, ExternalLink, Filter, ChevronRight
} from 'lucide-react'

// بيانات وهمية مدمجة لضمان التشغيل الفوري
const dummyTechs = [
  { id: '1', name: 'Ahmed Ali', nameAr: 'أحمد علي', status: 'available', district: 'الرياض - حي الياسمين', rating: 4.8, completed: 125, phone: '0501234567', email: 'ahmed@company.com', spec: 'كهرباء' },
  { id: '2', name: 'Sami Salem', nameAr: 'سامي سالم', status: 'busy', district: 'جدة - حي الصفا', rating: 4.5, completed: 89, phone: '0507654321', email: 'sami@company.com', spec: 'سباكة' },
  { id: '3', name: 'Khaled Omar', nameAr: 'خالد عمر', status: 'offline', district: 'الدمام - حي النور', rating: 4.2, completed: 45, phone: '0509988776', email: 'khaled@company.com', spec: 'تكييف' },
  { id: '4', name: 'Fahad Hassan', nameAr: 'فهد حسن', status: 'available', district: 'مكة - حي العوالي', rating: 4.9, completed: 210, phone: '0505544332', email: 'fahad@company.com', spec: 'نجارة' },
];

export default function DesktopTechniciansPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [isAr, setIsAr] = useState(true)
  const [selectedId, setSelectedId] = useState<string | null>(dummyTechs[0].id) // اختيار أول فني تلقائياً للويب

  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  const selectedTech = dummyTechs.find(t => t.id === selectedId) || dummyTechs[0]

  return (
    <div className={`min-h-screen bg-[#f1f5f9] flex flex-col ${isAr ? 'font-sans' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
      
      {/* 1. Header العريض */}
      <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Users size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">
              {isAr ? 'إدارة القوى العاملة' : 'Workforce Management'}
            </h1>
          </div>
          <div className="h-6 w-[1px] bg-slate-200" />
          <nav className="flex gap-4">
             <button className="text-slate-500 hover:text-indigo-600 text-sm font-medium">{isAr ? 'الرئيسية' : 'Dashboard'}</button>
             <button className="text-indigo-600 border-b-2 border-indigo-600 text-sm font-bold px-1 h-16 flex items-center">{isAr ? 'الفنيين' : 'Technicians'}</button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => setIsAr(!isAr)} className="text-sm font-semibold px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 transition-all">
            {isAr ? 'English' : 'العربية'}
          </button>
          <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100">
            <Plus size={18} /> {isAr ? 'إضافة موظف جديد' : 'New Technician'}
          </button>
        </div>
      </header>

      {/* 2. Main Content Layout (Sidebar + Grid) */}
      <main className="flex flex-1 overflow-hidden p-6 gap-6">
        
        {/* الجزء الأيسر: الجدول والفلترة */}
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          
          {/* كروت إحصائيات سريعة بنمط ويب */}
          <div className="grid grid-cols-4 gap-4">
             {[
               { label: isAr ? 'إجمالي الفنيين' : 'Total', val: '128', color: 'bg-white', text: 'text-indigo-600' },
               { label: isAr ? 'متاح للخدمة' : 'Available', val: '42', color: 'bg-green-50', text: 'text-green-600' },
               { label: isAr ? 'في مهام عمل' : 'On-Site', val: '65', color: 'bg-amber-50', text: 'text-amber-600' },
               { label: isAr ? 'إجازة / غائب' : 'Offline', val: '21', color: 'bg-slate-50', text: 'text-slate-500' },
             ].map((s, i) => (
               <div key={i} className={`${s.color} border border-slate-200 p-4 rounded-xl shadow-sm`}>
                 <p className="text-xs font-bold text-slate-500 uppercase">{s.label}</p>
                 <p className={`text-2xl font-black ${s.text}`}>{s.val}</p>
               </div>
             ))}
          </div>

          {/* الجدول الرئيسي */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center bg-slate-50/50">
              <div className="relative w-1/3">
                <Search size={18} className="absolute right-3 top-2.5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder={isAr ? "ابحث بالاسم، التخصص، أو الهاتف..." : "Search by name, spec..."}
                  className="w-full bg-white border border-slate-200 rounded-xl pr-10 pl-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div className="flex gap-2">
                <button className="bg-white border p-2 rounded-lg hover:bg-slate-100"><Filter size={18} className="text-slate-600"/></button>
                <select className="bg-white border rounded-lg px-3 py-2 text-sm outline-none">
                  <option>{isAr ? 'جميع المناطق' : 'All Districts'}</option>
                </select>
              </div>
            </div>

            <div className="overflow-auto">
              <table className="w-full text-right">
                <thead className="bg-white sticky top-0 border-b">
                  <tr className="text-slate-400 text-[11px] uppercase font-bold">
                    <th className="px-6 py-4">{isAr ? 'الموظف' : 'Employee'}</th>
                    <th className="px-6 py-4">{isAr ? 'الحالة' : 'Status'}</th>
                    <th className="px-6 py-4">{isAr ? 'التخصص' : 'Specialization'}</th>
                    <th className="px-6 py-4 text-center">{isAr ? 'التقييم' : 'Rating'}</th>
                    <th className="px-6 py-4">{isAr ? 'المهام' : 'Tasks'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {dummyTechs.map(tech => (
                    <tr 
                      key={tech.id}
                      onClick={() => setSelectedId(tech.id)}
                      className={`group cursor-pointer transition-all ${selectedId === tech.id ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-slate-700">
                            {isAr ? tech.nameAr[0] : tech.name[0]}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800">{isAr ? tech.nameAr : tech.name}</p>
                            <p className="text-[11px] text-slate-500 font-medium">{tech.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          tech.status === 'available' ? 'bg-green-100 text-green-700 border-green-200' : 
                          tech.status === 'busy' ? 'bg-amber-100 text-amber-700 border-amber-200' : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}>
                          {tech.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-600">{tech.spec}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-1">
                          <Star size={14} fill="#f59e0b" className="text-amber-500" />
                          <span className="text-sm font-black text-slate-700">{tech.rating}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-indigo-600">{tech.completed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* الجزء الأيمن: تفاصيل الفني (ويب Sidebar ثابت) */}
        <div className="w-[400px] flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-auto">
            <div className="flex justify-between items-start mb-6">
               <h2 className="text-lg font-black text-slate-800">{isAr ? 'ملف الفني' : 'Profile Details'}</h2>
               <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400"><MoreVertical size={18}/></button>
            </div>

            <div className="flex flex-col items-center border-b pb-6">
               <div className="w-24 h-24 bg-indigo-600 rounded-3xl mb-4 shadow-xl shadow-indigo-100 flex items-center justify-center text-white text-4xl font-black">
                 {isAr ? selectedTech.nameAr[0] : selectedTech.name[0]}
               </div>
               <h3 className="text-xl font-black text-slate-900">{isAr ? selectedTech.nameAr : selectedTech.name}</h3>
               <p className="text-slate-500 text-sm font-medium mb-4">{selectedTech.email}</p>
               <div className="flex gap-2">
                  <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold">{selectedTech.spec}</span>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">{selectedTech.id}</span>
               </div>
            </div>

            <div className="py-6 space-y-4">
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">{isAr ? 'منطقة التغطية' : 'Location'}</span>
                  <span className="text-slate-700 font-bold flex items-center gap-1"><MapPin size={14}/> {selectedTech.district}</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">{isAr ? 'رقم الجوال' : 'Phone'}</span>
                  <span className="text-slate-700 font-bold tracking-widest">{selectedTech.phone}</span>
               </div>
               <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400 font-medium">{isAr ? 'متوسط سرعة الإنجاز' : 'Avg. Response'}</span>
                  <span className="text-slate-700 font-bold uppercase">1.2 {isAr ? 'ساعة' : 'Hrs'}</span>
               </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                 <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{isAr ? 'رضا العملاء' : 'Happiness'}</p>
                 <p className="text-xl font-black text-green-600">98%</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
                 <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{isAr ? 'الالتزام' : 'Compliance'}</p>
                 <p className="text-xl font-black text-indigo-600">100%</p>
              </div>
            </div>

            <div className="flex gap-2">
               <button className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100">
                 <Wrench size={18}/> {isAr ? 'إرسال لمهمة' : 'Assign Mission'}
               </button>
               <button className="w-12 h-12 flex items-center justify-center border border-slate-200 rounded-xl hover:bg-slate-50 transition-all">
                 <Phone size={18} className="text-slate-600"/>
               </button>
            </div>
          </div>

          <div className="bg-indigo-900 rounded-2xl p-6 text-white relative overflow-hidden group">
             <div className="relative z-10">
                <h4 className="text-sm font-bold opacity-80 mb-1">{isAr ? 'سجل النشاط' : 'Activity Log'}</h4>
                <p className="text-xs opacity-60 mb-4">{isAr ? 'آخر تحديث: قبل ٥ دقائق' : 'Last sync: 5m ago'}</p>
                <div className="space-y-3">
                   {[1, 2].map(i => (
                     <div key={i} className="flex gap-3 items-center border-l-2 border-indigo-400/30 pl-3">
                        <div className="w-2 h-2 rounded-full bg-indigo-400" />
                        <p className="text-[11px] font-medium">{isAr ? 'تم إكمال طلب رقم #4322' : 'Completed task #4322'}</p>
                     </div>
                   ))}
                </div>
             </div>
             <Clock className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 group-hover:rotate-12 transition-transform duration-700" />
          </div>
        </div>

      </main>
    </div>
  )
}