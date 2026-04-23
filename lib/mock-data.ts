export interface Report {
  id: string
  citizenName: string
  citizenNameAr: string
  category: 'pothole' | 'streetlight' | 'water' | 'garbage' | 'electricity' | 'other'
  description: string
  descriptionAr: string
  location: string
  locationAr: string
  coordinates: [number, number]
  urgency: 'low' | 'medium' | 'high'
  status: 'pending' | 'verified' | 'in-progress' | 'resolved' | 'rejected'
  submittedAt: string
  assignedTo?: string
  assignedToAr?: string
  estimatedTime?: string
  rejectReason?: string
  rejectReasonAr?: string
  district: string
  districtAr: string
  image?: string
}

export interface Technician {
  id: string
  name: string
  nameAr: string
  avatar: string
  taskCount: number
  distance: number
  available: boolean
  district: string
  districtAr: string
}

export interface District {
  id: string
  name: string
  nameAr: string
  manager: string
  managerAr: string
  totalReports: number
  resolved: number
  avgResolutionTime: string
  slaScore: number
  performance: number
}

export const categories = {
  pothole: { emoji: '🕳', label: 'Pothole', labelAr: 'حفرة' },
  streetlight: { emoji: '💡', label: 'Streetlight', labelAr: 'إضاءة الشارع' },
  water: { emoji: '💧', label: 'Water Leak', labelAr: 'تسرب مياه' },
  garbage: { emoji: '🗑', label: 'Garbage', labelAr: 'قمامة' },
  electricity: { emoji: '⚡', label: 'Electricity', labelAr: 'كهرباء' },
  other: { emoji: '⚠️', label: 'Other', labelAr: 'أخرى' },
}

export const mockReports: Report[] = [
  {
    id: 'URF-2024-0042',
    citizenName: 'Omar Khaled',
    citizenNameAr: 'عمر خالد',
    category: 'pothole',
    description: 'Large pothole causing traffic issues near the intersection',
    descriptionAr: 'حفرة كبيرة تسبب مشاكل مرورية بالقرب من التقاطع',
    location: 'El-Nasr Road, near City Stars',
    locationAr: 'شارع النصر، بالقرب من سيتي ستارز',
    coordinates: [30.0722, 31.3456],
    urgency: 'high',
    status: 'pending',
    submittedAt: '2024-01-15T09:30:00',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0041',
    citizenName: 'Fatima Ali',
    citizenNameAr: 'فاطمة علي',
    category: 'streetlight',
    description: 'Street light not working for 3 days, area is very dark at night',
    descriptionAr: 'عمود الإضاءة لا يعمل منذ 3 أيام، المنطقة مظلمة جداً ليلاً',
    location: 'Abbas El-Akkad Street',
    locationAr: 'شارع عباس العقاد',
    coordinates: [30.0611, 31.3389],
    urgency: 'medium',
    status: 'in-progress',
    submittedAt: '2024-01-14T14:20:00',
    assignedTo: 'Mohamed Sayed',
    assignedToAr: 'محمد سيد',
    estimatedTime: '2 hours',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0040',
    citizenName: 'Ahmed Mostafa',
    citizenNameAr: 'أحمد مصطفى',
    category: 'water',
    description: 'Water pipe burst, water flooding the street',
    descriptionAr: 'انفجار أنبوب مياه، المياه تغمر الشارع',
    location: 'Merghany Street',
    locationAr: 'شارع المرغني',
    coordinates: [30.0833, 31.3167],
    urgency: 'high',
    status: 'verified',
    submittedAt: '2024-01-14T08:15:00',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
  {
    id: 'URF-2024-0039',
    citizenName: 'Sara Hassan',
    citizenNameAr: 'سارة حسن',
    category: 'garbage',
    description: 'Garbage bins overflowing, bad smell in the area',
    descriptionAr: 'صناديق القمامة ممتلئة، رائحة كريهة في المنطقة',
    location: 'Cleopatra Square',
    locationAr: 'ميدان كليوباترا',
    coordinates: [30.0889, 31.3250],
    urgency: 'medium',
    status: 'resolved',
    submittedAt: '2024-01-13T16:45:00',
    assignedTo: 'Ahmed Hassan',
    assignedToAr: 'أحمد حسن',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
  {
    id: 'URF-2024-0038',
    citizenName: 'Mohamed Ibrahim',
    citizenNameAr: 'محمد إبراهيم',
    category: 'electricity',
    description: 'Exposed electrical wires near playground, very dangerous',
    descriptionAr: 'أسلاك كهربائية مكشوفة بالقرب من الملعب، خطر جداً',
    location: 'Al-Thawra Street',
    locationAr: 'شارع الثورة',
    coordinates: [30.0556, 31.3444],
    urgency: 'high',
    status: 'in-progress',
    submittedAt: '2024-01-13T10:00:00',
    assignedTo: 'Fatima Ali',
    assignedToAr: 'فاطمة علي',
    estimatedTime: '1 hour',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0037',
    citizenName: 'Nour El-Din',
    citizenNameAr: 'نور الدين',
    category: 'pothole',
    description: 'Multiple small potholes on the main road',
    descriptionAr: 'حفر صغيرة متعددة في الطريق الرئيسي',
    location: 'Salah Salem Road',
    locationAr: 'طريق صلاح سالم',
    coordinates: [30.0667, 31.3000],
    urgency: 'low',
    status: 'pending',
    submittedAt: '2024-01-12T11:30:00',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0036',
    citizenName: 'Layla Mahmoud',
    citizenNameAr: 'ليلى محمود',
    category: 'streetlight',
    description: 'Flickering street light causing visibility issues',
    descriptionAr: 'عمود إضاءة يومض ويسبب مشاكل في الرؤية',
    location: 'Osman Ibn Affan Street',
    locationAr: 'شارع عثمان بن عفان',
    coordinates: [30.0778, 31.3567],
    urgency: 'low',
    status: 'resolved',
    submittedAt: '2024-01-11T15:20:00',
    assignedTo: 'Omar Khaled',
    assignedToAr: 'عمر خالد',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
  {
    id: 'URF-2024-0035',
    citizenName: 'Youssef Adel',
    citizenNameAr: 'يوسف عادل',
    category: 'water',
    description: 'Continuous water leak from underground pipe',
    descriptionAr: 'تسرب مياه مستمر من أنبوب تحت الأرض',
    location: 'Baghdad Street',
    locationAr: 'شارع بغداد',
    coordinates: [30.0944, 31.3100],
    urgency: 'high',
    status: 'pending',
    submittedAt: '2024-01-10T09:00:00',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
  {
    id: 'URF-2024-0034',
    citizenName: 'Mona Said',
    citizenNameAr: 'منى سعيد',
    category: 'garbage',
    description: 'Illegal dumping site behind residential building',
    descriptionAr: 'موقع إلقاء نفايات غير قانوني خلف مبنى سكني',
    location: 'Makram Ebeid Street',
    locationAr: 'شارع مكرم عبيد',
    coordinates: [30.0500, 31.3400],
    urgency: 'medium',
    status: 'rejected',
    rejectReason: 'Out of Jurisdiction',
    rejectReasonAr: 'خارج نطاق الاختصاص',
    submittedAt: '2024-01-09T13:45:00',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0033',
    citizenName: 'Hassan Fathy',
    citizenNameAr: 'حسن فتحي',
    category: 'other',
    description: 'Broken bench in public park needs replacement',
    descriptionAr: 'مقعد مكسور في الحديقة العامة يحتاج استبدال',
    location: 'Al-Azhar Park Entrance',
    locationAr: 'مدخل حديقة الأزهر',
    coordinates: [30.0400, 31.2600],
    urgency: 'low',
    status: 'resolved',
    submittedAt: '2024-01-08T10:15:00',
    assignedTo: 'Mohamed Sayed',
    assignedToAr: 'محمد سيد',
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'URF-2024-0032',
    citizenName: 'Omar Khaled',
    citizenNameAr: 'عمر خالد',
    category: 'electricity',
    description: 'Power outage in the neighborhood for 6 hours',
    descriptionAr: 'انقطاع الكهرباء في الحي منذ 6 ساعات',
    location: 'El-Hegaz Street',
    locationAr: 'شارع الحجاز',
    coordinates: [30.0611, 31.3200],
    urgency: 'high',
    status: 'resolved',
    submittedAt: '2024-01-07T18:30:00',
    assignedTo: 'Fatima Ali',
    assignedToAr: 'فاطمة علي',
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
]

export const mockTechnicians: Technician[] = [
  {
    id: 'tech-001',
    name: 'Ahmed Hassan',
    nameAr: 'أحمد حسن',
    avatar: 'AH',
    taskCount: 2,
    distance: 1.4,
    available: true,
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'tech-002',
    name: 'Mohamed Sayed',
    nameAr: 'محمد سيد',
    avatar: 'MS',
    taskCount: 3,
    distance: 2.3,
    available: true,
    district: 'Nasr City',
    districtAr: 'مدينة نصر',
  },
  {
    id: 'tech-003',
    name: 'Fatima Ali',
    nameAr: 'فاطمة علي',
    avatar: 'FA',
    taskCount: 1,
    distance: 0.8,
    available: true,
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
  {
    id: 'tech-004',
    name: 'Omar Khaled',
    nameAr: 'عمر خالد',
    avatar: 'OK',
    taskCount: 4,
    distance: 3.1,
    available: false,
    district: 'Heliopolis',
    districtAr: 'مصر الجديدة',
  },
]

export const mockDistricts: District[] = [
  {
    id: 'dist-001',
    name: 'Nasr City',
    nameAr: 'مدينة نصر',
    manager: 'Eng. Sara Mostafa',
    managerAr: 'م. سارة مصطفى',
    totalReports: 156,
    resolved: 142,
    avgResolutionTime: '3.2h',
    slaScore: 94,
    performance: 91,
  },
  {
    id: 'dist-002',
    name: 'Heliopolis',
    nameAr: 'مصر الجديدة',
    manager: 'Eng. Ahmed Nabil',
    managerAr: 'م. أحمد نبيل',
    totalReports: 128,
    resolved: 98,
    avgResolutionTime: '4.8h',
    slaScore: 78,
    performance: 77,
  },
]

export const translations = {
  en: {
    // Common
    signIn: 'Sign In',
    signOut: 'Sign Out',
    submit: 'Submit',
    cancel: 'Cancel',
    confirm: 'Confirm',
    search: 'Search',
    filter: 'Filter',
    all: 'All',
    view: 'View',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    loading: 'Loading...',
    
    // Login
    welcomeBack: 'Welcome Back',
    tagline: 'Fix your city, together.',
    nationalId: 'National ID / Employee ID',
    password: 'Password',
    phoneNumber: 'Phone Number',
    selectRole: 'Select Your Role',
    cityGovernor: 'City Governor',
    districtManager: 'District Manager',
    fieldTechnician: 'Field Technician',
    citizen: 'Citizen',
    sendOtp: 'Send OTP',
    enterOtp: 'Enter 6-digit OTP',
    forgotCredentials: 'Forgot credentials?',
    resendIn: 'Resend in',
    
    // Navigation
    overview: 'Overview',
    reports: 'Reports',
    myReports: 'My Reports',
    map: 'Map',
    profile: 'Profile',
    report: 'Report',
    incomingReports: 'Incoming Reports',
    assignTasks: 'Assign Tasks',
    technicians: 'Technicians',
    settings: 'Settings',
    allDistricts: 'All Districts',
    budget: 'Budget',
    analytics: 'Analytics',
    managers: 'Managers',
    myTasks: 'My Tasks',
    
    // Status
    pending: 'Pending',
    verified: 'Verified',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    rejected: 'Rejected',
    
    // Urgency
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
    
    // Categories
    pothole: 'Pothole',
    streetlight: 'Streetlight',
    waterLeak: 'Water Leak',
    garbage: 'Garbage',
    electricity: 'Electricity',
    other: 'Other',
    
    // Report Form
    reportAnIssue: 'Report an Issue',
    issueDetails: 'Issue Details',
    locationPhoto: 'Location & Photo',
    reviewSubmit: 'Review & Submit',
    selectCategory: 'Select Category',
    selectUrgency: 'Select Urgency',
    describeIssue: 'Describe the issue...',
    useMyLocation: 'Use My Location',
    nearestLandmark: 'Nearest landmark or street name...',
    uploadPhoto: 'Upload Photo',
    beforePhoto: 'Before Photo (Required)',
    submitReport: 'Submit Report',
    reportSubmitted: 'Report Submitted!',
    reportReceived: 'Your report has been received. We\'ll keep you updated.',
    trackMyReport: 'Track My Report',
    next: 'Next',
    previous: 'Previous',
    
    // Dashboard
    newReports: 'New Reports',
    today: 'Today',
    pendingAssignment: 'Pending Assignment',
    thisWeek: 'This Week',
    situationRoom: 'Situation Room',
    pendingReview: 'Pending Review',
    actions: 'Actions',
    approve: 'Approve & Assign',
    reject: 'Reject',
    viewDetails: 'View Full Details',
    reassign: 'Reassign',
    slaBreachAlerts: 'SLA Breach Alerts',
    reportsExceededSla: 'reports have exceeded the 4-hour response SLA',
    escalate: 'Escalate',
    overdue: 'overdue',
    reportsByCategory: 'Reports by Category',
    last7Days: 'Last 7 Days',
    dailyResolutionRate: 'Daily Resolution Rate',
    last14Days: 'Last 14 Days',
    
    // Technician
    onDuty: 'On Duty',
    offDuty: 'Off Duty',
    startTask: 'Start Task',
    fromYou: 'from you',
    instructions: 'Instructions',
    uploadProof: 'Upload Proof of Work',
    completionNotes: 'Completion Notes',
    markResolved: 'Mark as Resolved',
    uploadPhotoFirst: 'Please upload a photo before resolving.',
    
    // Governor
    totalReportsCitywide: 'Total Reports City-wide',
    avgResolutionTime: 'Avg Resolution Time',
    slaCompliance: 'SLA Compliance',
    activeTechnicians: 'Active Technicians',
    budgetUsed: 'Budget Used',
    cityWideHeatmap: 'City-wide Heatmap',
    districtPerformance: 'District Performance',
    district: 'District',
    manager: 'Manager',
    totalReports: 'Total Reports',
    slaScore: 'SLA Score',
    performance: 'Performance',
    dailySummary: 'Daily Summary',
    goodMorning: 'Good morning, Governor',
    newReports24h: 'New Reports (24h)',
    resolved24h: 'Resolved (24h)',
    districtsWithDelays: 'Districts with Delays',
    governorAlert: 'Governor Alert',
    reportsBreached8h: 'reports have breached the 8-hour escalation threshold',
    
    // Notifications
    notifications: 'Notifications',
    markAllRead: 'Mark all as read',
    noNotifications: 'No notifications',
    
    // Assignment Modal
    assignTechnician: 'Assign Technician',
    availableTechnicians: 'Available Technicians',
    currentTasks: 'current tasks',
    away: 'away',
    recommended: 'Recommended',
    confirmAssignment: 'Confirm Assignment',
    
    // Reject Modal
    rejectReport: 'Reject Report',
    selectReason: 'Select Reason',
    duplicate: 'Duplicate',
    outOfJurisdiction: 'Out of Jurisdiction',
    alreadyFixed: 'Already Fixed',
    spam: 'Spam',
    
    // Profile
    joinedDate: 'Joined',
    totalSubmitted: 'Total Submitted',
    language: 'Language',
    
    // Misc
    hello: 'Hello',
    duplicateWarning: 'A similar issue was already reported nearby.',
    followExisting: 'Follow Existing',
    submitAnyway: 'Submit Anyway',
    locationCaptured: 'Location captured',
    locationDenied: 'Location access denied. Please enable GPS.',
    characters: 'characters',
  },
  ar: {
    // Common
    signIn: 'تسجيل الدخول',
    signOut: 'تسجيل الخروج',
    submit: 'إرسال',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    search: 'بحث',
    filter: 'تصفية',
    all: 'الكل',
    view: 'عرض',
    edit: 'تعديل',
    delete: 'حذف',
    save: 'حفظ',
    loading: 'جاري التحميل...',
    
    // Login
    welcomeBack: 'مرحباً بعودتك',
    tagline: 'معاً نبني مدينة أفضل',
    nationalId: 'الرقم القومي / رقم الموظف',
    password: 'كلمة المرور',
    phoneNumber: 'رقم الهاتف',
    selectRole: 'اختر دورك',
    cityGovernor: 'المحافظ',
    districtManager: 'مدير المنطقة',
    fieldTechnician: 'فني ميداني',
    citizen: 'مواطن',
    sendOtp: 'إرسال رمز التحقق',
    enterOtp: 'أدخل رمز التحقق المكون من 6 أرقام',
    forgotCredentials: 'نسيت بيانات الدخول؟',
    resendIn: 'إعادة الإرسال خلال',
    
    // Navigation
    overview: 'نظرة عامة',
    reports: 'البلاغات',
    myReports: 'بلاغاتي',
    map: 'الخريطة',
    profile: 'الملف الشخصي',
    report: 'بلاغ',
    incomingReports: 'البلاغات الواردة',
    assignTasks: 'تعيين المهام',
    technicians: 'الفنيون',
    settings: 'الإعدادات',
    allDistricts: 'جميع المناطق',
    budget: 'الميزانية',
    analytics: 'التحليلات',
    managers: 'المديرون',
    myTasks: 'مهامي',
    
    // Status
    pending: 'قيد الانتظار',
    verified: 'تم التحقق',
    inProgress: 'قيد التنفيذ',
    resolved: 'تم الحل',
    rejected: 'مرفوض',
    
    // Urgency
    low: 'منخفض',
    medium: 'متوسط',
    high: 'عالي',
    critical: 'حرج',
    
    // Categories
    pothole: 'حفرة',
    streetlight: 'إضاءة الشارع',
    waterLeak: 'تسرب مياه',
    garbage: 'قمامة',
    electricity: 'كهرباء',
    other: 'أخرى',
    
    // Report Form
    reportAnIssue: 'الإبلاغ عن مشكلة',
    issueDetails: 'تفاصيل المشكلة',
    locationPhoto: 'الموقع والصورة',
    reviewSubmit: 'مراجعة وإرسال',
    selectCategory: 'اختر الفئة',
    selectUrgency: 'اختر الأولوية',
    describeIssue: 'صف المشكلة...',
    useMyLocation: 'استخدم موقعي',
    nearestLandmark: 'أقرب معلم أو اسم الشارع...',
    uploadPhoto: 'رفع صورة',
    beforePhoto: 'صورة قبل (مطلوبة)',
    submitReport: 'إرسال البلاغ',
    reportSubmitted: 'تم إرسال البلاغ!',
    reportReceived: 'تم استلام بلاغك. سنبقيك على اطلاع.',
    trackMyReport: 'تتبع بلاغي',
    next: 'التالي',
    previous: 'السابق',
    
    // Dashboard
    newReports: 'بلاغات جديدة',
    today: 'اليوم',
    pendingAssignment: 'في انتظار التعيين',
    thisWeek: 'هذا الأسبوع',
    situationRoom: 'غرفة العمليات',
    pendingReview: 'في انتظار المراجعة',
    actions: 'الإجراءات',
    approve: 'موافقة وتعيين',
    reject: 'رفض',
    viewDetails: 'عرض التفاصيل',
    reassign: 'إعادة التعيين',
    slaBreachAlerts: 'تنبيهات تجاوز وقت الاستجابة',
    reportsExceededSla: 'بلاغات تجاوزت وقت الاستجابة المحدد (4 ساعات)',
    escalate: 'تصعيد',
    overdue: 'متأخر',
    reportsByCategory: 'البلاغات حسب الفئة',
    last7Days: 'آخر 7 أيام',
    dailyResolutionRate: 'معدل الحل اليومي',
    last14Days: 'آخر 14 يوم',
    
    // Technician
    onDuty: 'في الخدمة',
    offDuty: 'خارج الخدمة',
    startTask: 'بدء المهمة',
    fromYou: 'منك',
    instructions: 'التعليمات',
    uploadProof: 'رفع إثبات العمل',
    completionNotes: 'ملاحظات الإنجاز',
    markResolved: 'وضع علامة تم الحل',
    uploadPhotoFirst: 'يرجى رفع صورة قبل وضع علامة تم الحل.',
    
    // Governor
    totalReportsCitywide: 'إجمالي البلاغات على مستوى المدينة',
    avgResolutionTime: 'متوسط وقت الحل',
    slaCompliance: 'الالتزام بوقت الاستجابة',
    activeTechnicians: 'الفنيون النشطون',
    budgetUsed: 'الميزانية المستخدمة',
    cityWideHeatmap: 'خريطة المدينة الحرارية',
    districtPerformance: 'أداء المناطق',
    district: 'المنطقة',
    manager: 'المدير',
    totalReports: 'إجمالي البلاغات',
    slaScore: 'نقاط الاستجابة',
    performance: 'الأداء',
    dailySummary: 'الملخص اليومي',
    goodMorning: 'صباح الخير، سيادة المحافظ',
    newReports24h: 'بلاغات جديدة (24 ساعة)',
    resolved24h: 'تم الحل (24 ساعة)',
    districtsWithDelays: 'مناطق بها تأخيرات',
    governorAlert: 'تنبيه المحافظ',
    reportsBreached8h: 'بلاغات تجاوزت عتبة التصعيد (8 ساعات)',
    
    // Notifications
    notifications: 'الإشعارات',
    markAllRead: 'تحديد الكل كمقروء',
    noNotifications: 'لا توجد إشعارات',
    
    // Assignment Modal
    assignTechnician: 'تعيين فني',
    availableTechnicians: 'الفنيون المتاحون',
    currentTasks: 'مهام حالية',
    away: 'بعيد',
    recommended: 'موصى به',
    confirmAssignment: 'تأكيد التعيين',
    
    // Reject Modal
    rejectReport: 'رفض البلاغ',
    selectReason: 'اختر السبب',
    duplicate: 'مكرر',
    outOfJurisdiction: 'خارج نطاق الاختصاص',
    alreadyFixed: 'تم إصلاحه مسبقاً',
    spam: 'بريد مزعج',
    
    // Profile
    joinedDate: 'تاريخ الانضمام',
    totalSubmitted: 'إجمالي البلاغات المقدمة',
    language: 'اللغة',
    
    // Misc
    hello: 'مرحباً',
    duplicateWarning: 'تم الإبلاغ عن مشكلة مماثلة بالقرب من هذا الموقع.',
    followExisting: 'متابعة البلاغ الحالي',
    submitAnyway: 'إرسال على أي حال',
    locationCaptured: 'تم تحديد الموقع',
    locationDenied: 'تم رفض الوصول للموقع. يرجى تفعيل GPS.',
    characters: 'حرف',
  },
}

export const useTranslation = (language: 'en' | 'ar') => {
  return translations[language]
}
