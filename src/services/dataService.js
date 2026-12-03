/**
 * FitLand Unified Core Data Service
 * Manages all platform entities in LocalStorage with seed data,
 * relational synchronization, and collision validation.
 */

const STORAGE_PREFIX = "fitland_";

const KEYS = {
  USERS: `${STORAGE_PREFIX}users`,
  CURRENT_USER: `${STORAGE_PREFIX}current_user`,
  MEMBERSHIPS: `${STORAGE_PREFIX}memberships`,
  TRAINERS: `${STORAGE_PREFIX}trainers`,
  CLASSES: `${STORAGE_PREFIX}classes`,
  BOOKINGS: `${STORAGE_PREFIX}bookings`,
  WORKOUT_PLANS: `${STORAGE_PREFIX}workout_plans`,
  NUTRITION_PLANS: `${STORAGE_PREFIX}nutrition_plans`,
  MEASUREMENTS: `${STORAGE_PREFIX}measurements`,
  PRODUCTS: `${STORAGE_PREFIX}products`,
  ORDERS: `${STORAGE_PREFIX}orders`,
  CART: `${STORAGE_PREFIX}cart`,
  INVOICES: `${STORAGE_PREFIX}invoices`,
  INSTALLMENTS: `${STORAGE_PREFIX}installments`,
  RATINGS: `${STORAGE_PREFIX}ratings`,
  FOLLOW_UPS: `${STORAGE_PREFIX}follow_ups`,
  BMC: `${STORAGE_PREFIX}business_model_canvas`,
  BMC_EN: `${STORAGE_PREFIX}business_model_canvas_en`,
};

const defaultCoupons = [
  {
    code: "FITLAND10",
    percent: 10,
    minAmount: 0,
    labelFa: "۱۰٪ تخفیف ویژه اعضای فیت‌لند",
    labelEn: "10% FitLand Member Discount",
  },
  {
    code: "WELCOME15",
    percent: 15,
    minAmount: 300000,
    labelFa: "۱۵٪ تخفیف خوش‌آمدگویی (حداقل خرید ۳۰۰ هزار تومان)",
    labelEn: "15% Welcome Discount (Min. 300,000 Toman)",
  },
  {
    code: "YAZD20",
    percent: 20,
    minAmount: 500000,
    labelFa: "۲۰٪ تخفیف ویژه دانشجویی دانشگاه یزد (حداقل خرید ۵۰۰ هزار تومان)",
    labelEn: "20% Yazd University Student Offer (Min. 500,000 Toman)",
  },
];

const defaultOrders = [
  {
    id: "ORD-2026-001",
    memberId: "member-1",
    memberName: "علی رضایی",
    orderType: "membership",
    planId: "plan-quarterly",
    title: "اشتراک سه‌ماهه طلایی فیت‌لند",
    titleEn: "Quarterly Gold Membership",
    items: [
      {
        id: "plan-quarterly",
        name: "اشتراک سه‌ماهه طلایی فیت‌لند",
        nameEn: "Quarterly Gold Membership",
        quantity: 1,
        unitPrice: 3200000,
      },
    ],
    subtotal: 3200000,
    couponCode: null,
    discountAmount: 0,
    finalAmount: 3200000,
    paymentMode: "installment",
    invoiceId: "inv-2026-001",
    receiptId: "REC-994820",
    status: "processing",
    createdAt: "2026-10-01",
  },
];

// Initial Seed Data
const defaultUsers = [
  {
    id: "member-1",
    name: "علی رضایی",
    email: "member@fitland.ir",
    phone: "09120000001",
    password: "123456",
    role: "member",
    createdAt: "2026-10-01",
  },
  {
    id: "trainer-1",
    name: "سارا محمدی",
    email: "trainer@fitland.ir",
    phone: "09120000002",
    password: "123456",
    role: "trainer",
    createdAt: "2026-10-01",
  },
  {
    id: "admin-1",
    name: "مدیر کل فیت‌لند",
    email: "admin@fitland.ir",
    phone: "09120000003",
    password: "123456",
    role: "admin",
    createdAt: "2026-10-01",
  },
];

const defaultPlans = [
  {
    id: "plan-monthly",
    name: "اشتراک ماهانه نقره‌ای",
    nameEn: "Monthly Silver Membership",
    price: 1200000,
    durationDays: 30,
    description: "شروع هدفمند ورزش با دسترسی به سالن و مشاور اولیه",
    descriptionEn: "Kickstart your training with gym access & starter guidance",
    popular: false,
    features: ["دسترسی کامل به سالن", "رزرو ۲ کلاس در ماه", "سنجش اولیه فرم بدنی"],
    featuresEn: ["Full gym floor access", "2 group class bookings / month", "Initial body posture assessment"],
  },
  {
    id: "plan-quarterly",
    name: "اشتراک سه‌ماهه طلایی (پیشنهاد ویژه)",
    nameEn: "Quarterly Gold Membership (Popular)",
    price: 3200000,
    durationDays: 90,
    description: "بهترین انتخاب برای استمرار و تحول ملموس با برنامه اختصاصی",
    descriptionEn: "Best for consistency and tangible transformation with coach plans",
    popular: true,
    features: [
      "تمام امکانات پلن ماهانه",
      "برنامه تمرینی و تغذیه اختصاصی مربی",
      "رزرو نامحدود کلاس‌های گروهی",
      "امکان پرداخت اقساطی در ۲ تا ۳ قسط",
    ],
    featuresEn: [
      "Everything in Monthly Silver",
      "Custom coach workout & nutrition plan",
      "Unlimited group class bookings",
      "Flexible 2–3 month zero-interest installments",
    ],
  },
  {
    id: "plan-annual",
    name: "اشتراک سالانه الماس VIP",
    nameEn: "Annual Diamond VIP Membership",
    price: 10800000,
    durationDays: 365,
    description: "همراهی یک‌ساله مربی اختصاصی، چکاپ دوره‌ای و هدیه تجهیزات",
    descriptionEn: "1-Year personal coach guidance, periodic reviews & welcome kit",
    popular: false,
    features: [
      "تمام امکانات پلن سه‌ماهه",
      "مربی اختصاصی ۱ به ۱ در طول سال",
      "تخفیف ۲۰٪ در خرید از فروشگاه",
      "امکان پرداخت اقساطی تا ۶ ماه",
    ],
    featuresEn: [
      "Everything in Quarterly Gold",
      "Dedicated 1-on-1 personal coach year-round",
      "20% exclusive store discount",
      "Up to 6-month flexible installments",
    ],
  },
];

const defaultTrainers = [
  {
    id: "trainer-1",
    name: "سارا محمدی",
    nameEn: "Sara Mohammadi",
    email: "trainer@fitland.ir",
    specialty: "فیتنس، فرم‌دهی و اصلاحی",
    specialtyEn: "Fitness & Posture Rehabilitation",
    experience: "۶ سال سابقه مربیگری رسمی",
    experienceEn: "6 years certified coaching",
    rating: 4.9,
    reviewsCount: 38,
    isTopTrainer: true,
    avatarBg: "linear-gradient(135deg, #ff6b35, #ff8c5a)",
  },
  {
    id: "trainer-2",
    name: "آرمان رضایی",
    nameEn: "Arman Rezaei",
    email: "arman@fitland.ir",
    specialty: "هایپرتروفی و بدنسازی سنگین",
    specialtyEn: "Hypertrophy & Strength Training",
    experience: "۸ سال سابقه قهرمانی",
    experienceEn: "8 years competitive bodybuilding",
    rating: 4.8,
    reviewsCount: 45,
    isTopTrainer: false,
    avatarBg: "linear-gradient(135deg, #10b981, #059669)",
  },
  {
    id: "trainer-3",
    name: "نگار احمدی",
    nameEn: "Negar Ahmadi",
    email: "negar@fitland.ir",
    specialty: "یوگا و انعطاف‌پذیری",
    specialtyEn: "Yoga & Flexibility",
    experience: "۵ سال سابقه تدریس بین‌المللی",
    experienceEn: "5 years international yoga instructor",
    rating: 4.9,
    reviewsCount: 29,
    isTopTrainer: false,
    avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
  },
];

const defaultClasses = [
  {
    id: "class-1",
    title: "کراس‌فیت و آمادگی انفجاری",
    titleEn: "CrossFit & Explosive Conditioning",
    category: "قدرتی و هوازی",
    categoryEn: "Strength & Cardio",
    trainerId: "trainer-2",
    trainerName: "آرمان رضایی",
    trainerNameEn: "Arman Rezaei",
    date: "2026-11-12",
    time: "10:00",
    durationMinutes: 60,
    capacity: 12,
    reserved: 9,
    price: 150000,
    description: "تمرینات ترکیبی با هالتر، کتل‌بل و وزن بدن برای ارتقای توان عضلانی و قلبی.",
    descriptionEn: "High-intensity functional movements with barbells, kettlebells and bodyweight.",
  },
  {
    id: "class-2",
    title: "فیتنس و چربی‌سوزی HIIT",
    titleEn: "HIIT Fat Burn & Tone",
    category: "هوازی",
    categoryEn: "Cardio",
    trainerId: "trainer-1",
    trainerName: "سارا محمدی",
    trainerNameEn: "Sara Mohammadi",
    date: "2026-11-12",
    time: "17:30",
    durationMinutes: 50,
    capacity: 15,
    reserved: 11,
    price: 120000,
    description: "فواصل پرشدت برای بیشترین کالری‌سوزی و فرم‌دهی عضلات در کمترین زمان.",
    descriptionEn: "High-intensity intervals for maximum calorie burn and lean muscle toning.",
  },
  {
    id: "class-3",
    title: "یوگا، تنفس و کاهش استرس",
    titleEn: "Vinyasa Yoga & Breathwork",
    category: "انعطاف و آرامش",
    categoryEn: "Flexibility & Mind",
    trainerId: "trainer-3",
    trainerName: "نگار احمدی",
    trainerNameEn: "Negar Ahmadi",
    date: "2026-11-13",
    time: "09:00",
    durationMinutes: 60,
    capacity: 10,
    reserved: 8,
    price: 130000,
    description: "حرکات روان، کشش عمیق و تمرینات تنفسی پرانایاما برای انعطاف و تمرکز ذهن.",
    descriptionEn: "Fluid sequences, deep stretches and pranayama breathwork for total vitality.",
  },
  {
    id: "class-4",
    title: "تمرینات فانکشنال و اصلاحی",
    titleEn: "Functional Core & Posture",
    category: "اصلاحی",
    categoryEn: "Rehabilitation",
    trainerId: "trainer-1",
    trainerName: "سارا محمدی",
    trainerNameEn: "Sara Mohammadi",
    date: "2026-11-14",
    time: "18:00",
    durationMinutes: 55,
    capacity: 12,
    reserved: 6,
    price: 140000,
    description: "تقویت عضلات ثبات‌دهنده ستون فقرات و رفع ناهنجاری‌های نشستن طولانی.",
    descriptionEn: "Strengthen core stabilizers, correct posture and relieve lower back tightness.",
  },
];

const defaultBookings = [
  {
    id: "booking-101",
    memberId: "member-1",
    memberName: "علی رضایی",
    classId: "class-2",
    classTitle: "فیتنس و چربی‌سوزی HIIT",
    classTitleEn: "HIIT Fat-Burn Fitness",
    trainerId: "trainer-1",
    trainerName: "سارا محمدی",
    trainerNameEn: "Sara Mohammadi",
    date: "2026-11-12",
    time: "17:30",
    status: "confirmed",
    createdAt: "2026-11-05",
  },
];

const defaultProducts = [
  {
    id: "prod-1",
    name: "دمبل متغیر ۱۰ کیلوگرمی پرو",
    nameEn: "Pro Adjustable Dumbbell 10kg",
    category: "تجهیزات",
    categoryEn: "Equipment",
    price: 1850000,
    originalPrice: 2200000,
    stock: 14,
    rating: 4.9,
    reviews: 58,
    badge: "پرفروش",
    badgeEn: "Best Seller",
    image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80",
    description: "طراحی ارگونومیک با مکانیزم تنظیم سریع وزن از ۲.۵ تا ۱۰ کیلوگرم بدون نیاز به فضای زیاد.",
    descriptionEn: "Ergonomic quick-dial adjustment from 2.5 to 10 kg in a compact home-gym footprint.",
  },
  {
    id: "prod-2",
    name: "مت یوگا و پیلاتس ضدلغزش TPE",
    nameEn: "Anti-Slip TPE Yoga & Pilates Mat",
    category: "لوازم ورزشی",
    categoryEn: "Accessories",
    price: 650000,
    originalPrice: 780000,
    stock: 25,
    rating: 4.8,
    reviews: 42,
    badge: "پیشنهاد مربی",
    badgeEn: "Coach Pick",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&auto=format&fit=crop&q=80",
    description: "ضخامت ۶ میلی‌متر با بافت دوطرفه ضدلغزش و متریال دوستدار محیط زیست بدون بو.",
    descriptionEn: "6mm dual-texture non-slip cushion crafted from odor-free eco-friendly TPE.",
  },
  {
    id: "prod-3",
    name: "شیکر ورزشی مات ضدبو ۷۵۰ میلی‌لیتر",
    nameEn: "Matte Odorless Gym Shaker 750ml",
    category: "لوازم جانبی",
    categoryEn: "Bottles",
    price: 320000,
    originalPrice: 380000,
    stock: 40,
    rating: 4.7,
    reviews: 94,
    badge: "محبوب",
    badgeEn: "Popular",
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=80",
    description: "دارای توپ مخلوط‌کننده فنری استیل، درب پیچی ۱۰۰٪ ضد نشت و بدون BPA.",
    descriptionEn: "Includes stainless mixing whisk ball, 100% leak-proof twist cap, and BPA-free body.",
  },
  {
    id: "prod-4",
    name: "ست کش‌های لوپ مقاومتی ۵ عددی",
    nameEn: "5-Piece Resistance Loop Band Set",
    category: "تجهیزات",
    categoryEn: "Equipment",
    price: 280000,
    originalPrice: 340000,
    stock: 35,
    rating: 4.9,
    reviews: 67,
    badge: "تخفیف ویژه",
    badgeEn: "Special Offer",
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600&auto=format&fit=crop&q=80",
    description: "پنج سطح مقاومت از خیلی سبک تا فوق سنگین از لاتکس ۱۰۰٪ طبیعی.",
    descriptionEn: "Five progressive resistance levels from extra-light to heavy in 100% natural latex.",
  },
  {
    id: "prod-5",
    name: "طناب سرعتی بلبرینگی کراس‌فیت",
    nameEn: "CrossFit Bearing Speed Jump Rope",
    category: "لوازم جانبی",
    categoryEn: "Accessories",
    price: 190000,
    originalPrice: 240000,
    stock: 30,
    rating: 4.6,
    reviews: 31,
    badge: "جدید",
    badgeEn: "New Arrival",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80",
    description: "سیم فولادی روکش‌دار با بلبرینگ ۳۶۰ درجه برای پرش‌های دوبل فوق‌سریع.",
    descriptionEn: "Coated steel cable with 360° dual ball bearings engineered for rapid double-unders.",
  },
  {
    id: "prod-6",
    name: "دستکش چرم بدنسازی با مچ‌بند",
    nameEn: "Leather Gym Gloves with Wrist Wrap",
    category: "لوازم ورزشی",
    categoryEn: "Gear",
    price: 490000,
    originalPrice: 560000,
    stock: 22,
    rating: 4.8,
    reviews: 29,
    badge: "پیشنهاد مربی",
    badgeEn: "Coach Pick",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&auto=format&fit=crop&q=80",
    description: "پدهای ژله‌ای در کف دست برای جذب فشار و مچ‌بند دوبل جهت پایداری مچ حین پرس‌های سنگین.",
    descriptionEn: "Gel-padded palms with double wrist wraps for joint stability during heavy lifts.",
  },
];

const defaultInvoices = [
  {
    id: "inv-2026-001",
    memberId: "member-1",
    memberName: "علی رضایی",
    title: "اشتراک سه‌ماهه طلایی فیت‌لند",
    titleEn: "Quarterly Gold Membership",
    totalAmount: 3200000,
    type: "installment", // "full" or "installment"
    downPayment: 1200000,
    downPaymentPaid: true,
    installmentsCount: 2,
    installmentAmount: 1000000,
    status: "active", // active, completed, overdue
    paidTotal: 2200000,
    remainingDebt: 1000000,
    createdAt: "2026-10-01",
    installments: [
      {
        id: "inst-1",
        number: 1,
        amount: 1000000,
        dueDate: "2026-11-01",
        status: "paid",
        paidAt: "2026-11-01",
        receiptId: "REC-994821",
      },
      {
        id: "inst-2",
        number: 2,
        amount: 1000000,
        dueDate: "2026-12-01",
        status: "pending",
        paidAt: null,
        receiptId: null,
      },
    ],
  },
];

const defaultBMC = {
  customerSegments: [
    "باشگاه‌های ورزشی و استودیوهای تندرستی (مشتری اصلی B2B)",
    "ورزشکاران و اعضای باشگاه‌ها (مصرف‌کننده نهایی B2C)",
    "مربیان ورزشی و متخصصان تغذیه (ارائه‌دهندگان خدمات تخصصی)",
  ],
  valuePropositions: [
    "مدیریت یکپارچه خدمات باشگاه، اعضا، مربیان و سوابق در یک سامانه واحد",
    "کاهش تعاملات پراکنده، رزرو آنلاین بدون تداخل زمانی و کنترل هوشمند ظرفیت",
    "مسیر یکپارچه تمرین، تغذیه، اندازه‌گیری بدنی و شفافیت پرداخت اقساطی دمو برای ورزشکار",
    "ابزار تدوین و پیگیری ساختاریافته برنامه شاگردان برای مربیان",
  ],
  channels: [
    "وب‌اپلیکیشن واکنش‌گرا (دسکتاپ و موبایل با پشتیبانی فارسی/انگلیسی)",
    "ارتباط مستقیم و فروش B2B به مدیران باشگاه‌های ورزشی",
    "شبکه‌های اجتماعی، معرفی از سوی مربیان و محتوای آموزشی تندرستی",
    "اپلیکیشن موبایل اختصاصی در فازهای توسعه آتی",
  ],
  customerRelationships: [
    "پنل‌های کاربری اختصاصی و سلف‌سرویس مبتنی بر نقش (عضو، مربی، مدیر)",
    "پشتیبانی فنی و راهنمایی راه‌اندازی برای باشگاه‌ها و مربیان",
    "اعلان‌ها، یادآوری سررسید اقساط و پیگیری منظم شاگردان توسط مربی",
    "شفافیت سوابق، فاکتورها و ارزیابی کیفی مربیان",
  ],
  revenueStreams: [
    "اشتراک نرم‌افزاری دوره‌ای باشگاه‌ها (مدل اصلی B2B SaaS)",
    "کارمزد تراکنش رزرو کلاس‌ها (مکمل؛ مشروط به توجیه اقتصادی و شفافیت)",
    "اشتراک‌های ویژه و خدمات ارزش‌افزوده (تحلیل پیشرفته و امکانات مربیگری)",
    "مارک‌آپ و حاشیه فروش محصولات و تجهیزات ورزشی در فروشگاه اختصاصی",
  ],
  keyResources: [
    "نرم‌افزار و موتور رزرو، اقساط و مدیریت نقش‌های فیت‌لند",
    "زیرساخت ابری، امنیت دسترسی و پایگاه داده ساختاریافته",
    "تیم توسعه نرم‌افزار، طراحی تجربه کاربری و پشتیبانی",
    "شبکه شرکا شامل باشگاه‌ها، مربیان تاییدشده و تامین‌کنندگان تجهیزات",
  ],
  keyActivities: [
    "توسعه مستمر نرم‌افزار، کنترل کیفیت و حفاظت از حریم خصوصی داده‌ها",
    "مدیریت چرخه رزرو، کنترل ظرفیت، سفارش‌ها و گزارش‌گیری عملیاتی",
    "پشتیبانی باشگاه‌ها، آموزش مربیان و رسیدگی به بازخورد کاربران",
    "توسعه خدمات تکمیلی و گسترش شبکه باشگاه‌های همکار",
  ],
  keyPartnerships: [
    "باشگاه‌ها و مجموعه‌های ورزشی همکار",
    "مربیان رسمی و متخصصان علوم ورزشی و تغذیه",
    "تامین‌کنندگان تجهیزات و لوازم ورزشی استاندارد",
    "ارائه‌دهندگان خدمات زیرساختی، میزبانی و درگاه‌های پرداخت (در فاز تجاری)",
  ],
  costStructure: [
    "هزینه‌های طراحی، توسعه و نگهداری فنی نرم‌افزار",
    "هزینه‌های میزبانی سرور، دامنه، امنیت و زیرساخت ابری",
    "هزینه‌های بازاریابی، فروش B2B و جذب باشگاه‌ها و کاربران",
    "هزینه‌های پشتیبانی مشتریان، عملیات روزانه و لجستیک فروشگاه",
  ],
};

const defaultBMCEn = {
  customerSegments: [
    "Fitness clubs & wellness studios (Primary B2B customers)",
    "Gym members & athletes (End-user B2C consumers)",
    "Certified trainers & nutrition coaches (Specialized service providers)",
  ],
  valuePropositions: [
    "Unified management of club services, members, coaches, and records in one platform",
    "Reduced scattered coordination via collision-free online booking and capacity control",
    "All-in-one athlete hub for workouts, nutrition, body progress, and transparent demo installments",
    "Structured coaching workspace for authoring plans and tracking member follow-ups",
  ],
  channels: [
    "Responsive Bilingual Web Application (Persian RTL & English LTR)",
    "Direct B2B outreach and onboarding with gym owners and managers",
    "Social media, coach referrals, and educational fitness content",
    "Dedicated native mobile apps planned for future phases",
  ],
  customerRelationships: [
    "Role-based self-service portals for Members, Trainers, and Gym Admins",
    "Onboarding guidance and technical support for clubs and coaches",
    "Automated reminders, installment schedules, and coach inactivity follow-ups",
    "Transparent order history, digital invoices, and verified coach ratings",
  ],
  revenueStreams: [
    "Recurring B2B SaaS club software subscriptions (Primary revenue stream)",
    "Optional booking transaction fees where operationally justified (Complementary)",
    "Premium value-added coaching & analytics tiers (Complementary)",
    "E-commerce markup on curated sports equipment & accessories (Complementary)",
  ],
  keyResources: [
    "FitLand software platform, scheduling collision guard, and installment ledger",
    "Cloud hosting infrastructure, RBAC access controls, and structured data model",
    "Software engineering, UX design, and customer support team",
    "Partner network of fitness clubs, certified trainers, and gear suppliers",
  ],
  keyActivities: [
    "Continuous software development, QA testing, and data privacy enforcement",
    "Operating class bookings, capacity control, orders, and operational reporting",
    "Club onboarding, coach support, and service quality monitoring",
    "Expanding complementary services and B2B club partnerships",
  ],
  keyPartnerships: [
    "Partner fitness clubs and athletic facilities",
    "Accredited fitness coaches and sports nutrition specialists",
    "Verified sports equipment and gear suppliers",
    "Cloud infrastructure and licensed payment gateway providers (commercial phase)",
  ],
  costStructure: [
    "Software engineering, product design, and ongoing maintenance",
    "Cloud hosting, domain, security, and operational infrastructure",
    "B2B club sales, digital marketing, and user acquisition",
    "Customer support, daily operations, and store fulfillment logistics",
  ],
};

function read(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    window.dispatchEvent(new Event("fitland_data_change"));
    return true;
  } catch {
    return false;
  }
}

export const dataService = {
  // Initialization (additive only — never overwrites existing user data)
  init() {
    if (!localStorage.getItem(KEYS.USERS)) write(KEYS.USERS, defaultUsers);
    if (!localStorage.getItem(KEYS.TRAINERS)) write(KEYS.TRAINERS, defaultTrainers);
    if (!localStorage.getItem(KEYS.CLASSES)) write(KEYS.CLASSES, defaultClasses);
    if (!localStorage.getItem(KEYS.BOOKINGS)) write(KEYS.BOOKINGS, defaultBookings);
    if (!localStorage.getItem(KEYS.PRODUCTS)) write(KEYS.PRODUCTS, defaultProducts);
    if (!localStorage.getItem(KEYS.ORDERS)) write(KEYS.ORDERS, defaultOrders);
    if (!localStorage.getItem(KEYS.INVOICES)) write(KEYS.INVOICES, defaultInvoices);
    if (!localStorage.getItem(KEYS.BMC)) write(KEYS.BMC, defaultBMC);
    if (!localStorage.getItem(KEYS.BMC_EN)) write(KEYS.BMC_EN, defaultBMCEn);
  },

  // Users & Auth
  getUsers() {
    return read(KEYS.USERS, defaultUsers);
  },

  addUser(user) {
    const users = this.getUsers();
    const newUser = {
      ...user,
      id: user.id || `user-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    users.push(newUser);
    write(KEYS.USERS, users);
    return newUser;
  },

  findUserByEmail(email) {
    const users = this.getUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  },

  // Plans
  getPlans() {
    return defaultPlans;
  },

  getPlanById(id) {
    return defaultPlans.find((p) => p.id === id);
  },

  // Trainers
  getTrainers() {
    return read(KEYS.TRAINERS, defaultTrainers);
  },

  getTrainerById(id) {
    const trainers = this.getTrainers();
    return trainers.find((t) => t.id === id);
  },

  rateTrainer(trainerId, ratingScore) {
    const trainers = this.getTrainers();
    const updated = trainers.map((t) => {
      if (t.id === trainerId) {
        const totalScore = t.rating * t.reviewsCount + ratingScore;
        const newCount = t.reviewsCount + 1;
        return {
          ...t,
          reviewsCount: newCount,
          rating: Number((totalScore / newCount).toFixed(1)),
        };
      }
      return t;
    });
    write(KEYS.TRAINERS, updated);
    return true;
  },

  setTopTrainer(trainerId) {
    const trainers = this.getTrainers();
    const updated = trainers.map((t) => ({
      ...t,
      isTopTrainer: t.id === trainerId,
    }));
    write(KEYS.TRAINERS, updated);
    return true;
  },

  // Classes & Scheduling with Collision Check
  getClasses() {
    return read(KEYS.CLASSES, defaultClasses);
  },

  getClassById(id) {
    const classes = this.getClasses();
    return classes.find((c) => c.id === id);
  },

  // Bookings with collision avoidance
  getBookings() {
    return read(KEYS.BOOKINGS, defaultBookings);
  },

  getMemberBookings(memberId) {
    const bookings = this.getBookings();
    return bookings.filter((b) => b.memberId === memberId);
  },

  getTrainerBookings(trainerId) {
    const bookings = this.getBookings();
    return bookings.filter((b) => b.trainerId === trainerId);
  },

  bookClass(memberId, memberName, classId) {
    const classes = this.getClasses();
    const cls = classes.find((c) => c.id === classId);
    if (!cls) {
      return { success: false, message: "کلاس یافت نشد." };
    }

    if (cls.reserved >= cls.capacity) {
      return { success: false, message: "ظرفیت این کلاس تکمیل است." };
    }

    const bookings = this.getBookings();

    // Check collision: user cannot book two classes at the same date and time
    const collision = bookings.find(
      (b) =>
        b.memberId === memberId &&
        b.date === cls.date &&
        b.time === cls.time &&
        b.status === "confirmed"
    );

    if (collision) {
      return {
        success: false,
        isCollision: true,
        message: `تداخل زمانی! شما در تاریخ ${cls.date} ساعت ${cls.time} کلاس «${collision.classTitle}» را رزرو کرده‌اید.`,
      };
    }

    // Check duplicate
    const alreadyBooked = bookings.find(
      (b) =>
        b.memberId === memberId &&
        b.classId === classId &&
        b.status === "confirmed"
    );
    if (alreadyBooked) {
      return { success: false, message: "شما قبلاً این کلاس را رزرو کرده‌اید." };
    }

    // Book it
    const newBooking = {
      id: `booking-${Date.now()}`,
      memberId,
      memberName,
      classId,
      classTitle: cls.title,
      classTitleEn: cls.titleEn || cls.title,
      trainerId: cls.trainerId,
      trainerName: cls.trainerName,
      trainerNameEn: cls.trainerNameEn || cls.trainerName,
      date: cls.date,
      time: cls.time,
      status: "confirmed",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    bookings.push(newBooking);
    write(KEYS.BOOKINGS, bookings);

    // Update class reservation count
    cls.reserved += 1;
    write(KEYS.CLASSES, classes);

    return { success: true, booking: newBooking };
  },

  cancelBooking(bookingId) {
    const bookings = this.getBookings();
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return { success: false, message: "رزرو پیدا نشد." };

    booking.status = "cancelled";
    write(KEYS.BOOKINGS, bookings);

    // Decrement class count
    const classes = this.getClasses();
    const cls = classes.find((c) => c.id === booking.classId);
    if (cls && cls.reserved > 0) {
      cls.reserved -= 1;
      write(KEYS.CLASSES, classes);
    }

    return { success: true };
  },

  // Products & Store
  getProducts() {
    return read(KEYS.PRODUCTS, defaultProducts);
  },

  getProductById(id) {
    const prods = this.getProducts();
    return prods.find((p) => p.id === id || String(p.id) === String(id));
  },

  updateProductStock(productId, delta) {
    const prods = this.getProducts();
    const p = prods.find(
      (item) => item.id === productId || String(item.id) === String(productId)
    );
    if (!p) return { success: false, message: "کالا یافت نشد." };
    if (p.stock + delta < 0) {
      return { success: false, message: "موجودی انبار کافی نیست." };
    }
    p.stock = Math.max(0, p.stock + delta);
    write(KEYS.PRODUCTS, prods);
    return { success: true, product: p };
  },

  // Persisted Store Cart
  getCart() {
    return read(KEYS.CART, []);
  },

  saveCart(items) {
    write(KEYS.CART, items);
    return items;
  },

  addToCart(productId, quantity = 1, lang = "fa") {
    const product = this.getProductById(productId);
    if (!product) {
      return {
        success: false,
        message: lang === "en" ? "Product not found." : "کالای موردنظر یافت نشد.",
      };
    }
    if (product.stock <= 0) {
      return {
        success: false,
        message:
          lang === "en"
            ? "This item is currently out of stock."
            : "موجودی این کالا در انبار به اتمام رسیده است.",
      };
    }

    const cart = this.getCart();
    const existing = cart.find((item) => item.id === product.id);
    const nextQty = (existing ? existing.quantity : 0) + quantity;

    if (nextQty > product.stock) {
      return {
        success: false,
        message:
          lang === "en"
            ? `Only ${product.stock} unit(s) available in stock.`
            : `حداکثر موجودی قابل سفارش برای این کالا ${product.stock} عدد است.`,
      };
    }

    const updatedCart = existing
      ? cart.map((item) =>
          item.id === product.id ? { ...item, quantity: nextQty } : item
        )
      : [
          ...cart,
          {
            id: product.id,
            name: product.name,
            nameEn: product.nameEn,
            price: product.price,
            image: product.image,
            quantity,
          },
        ];

    write(KEYS.CART, updatedCart);
    return { success: true, cart: updatedCart };
  },

  updateCartQuantity(productId, delta, lang = "fa") {
    const product = this.getProductById(productId);
    const cart = this.getCart();
    const existing = cart.find((item) => item.id === productId);
    if (!existing) return { success: false, cart };

    const nextQty = existing.quantity + delta;
    if (nextQty <= 0) {
      const filtered = cart.filter((item) => item.id !== productId);
      write(KEYS.CART, filtered);
      return { success: true, cart: filtered };
    }

    if (product && nextQty > product.stock) {
      return {
        success: false,
        cart,
        message:
          lang === "en"
            ? `Cannot exceed available stock (${product.stock}).`
            : `تعداد انتخابی نمی‌تواند بیشتر از موجودی انبار (${product.stock} عدد) باشد.`,
      };
    }

    const updated = cart.map((item) =>
      item.id === productId ? { ...item, quantity: nextQty } : item
    );
    write(KEYS.CART, updated);
    return { success: true, cart: updated };
  },

  removeFromCart(productId) {
    const updated = this.getCart().filter((item) => item.id !== productId);
    write(KEYS.CART, updated);
    return updated;
  },

  clearCart() {
    write(KEYS.CART, []);
    return [];
  },

  // Coupons & Discount Validation
  getAvailableCoupons() {
    return defaultCoupons;
  },

  validateCoupon(rawCode, subtotal, lang = "fa") {
    const code = String(rawCode || "").trim().toUpperCase();
    if (!code) {
      return {
        valid: false,
        message:
          lang === "en"
            ? "Please enter a coupon code."
            : "لطفاً کد تخفیف را وارد کنید.",
      };
    }
    const coupon = defaultCoupons.find((c) => c.code === code);
    if (!coupon) {
      return {
        valid: false,
        message:
          lang === "en"
            ? "Invalid coupon code. Try FITLAND10, WELCOME15, or YAZD20."
            : "کد تخفیف نامعتبر است. کدهای فعال: FITLAND10، WELCOME15 یا YAZD20.",
      };
    }
    if (subtotal < coupon.minAmount) {
      return {
        valid: false,
        message:
          lang === "en"
            ? `Minimum order amount for ${code} is ${coupon.minAmount.toLocaleString()} Toman.`
            : `حداقل مبلغ خرید برای کد ${code} برابر ${coupon.minAmount.toLocaleString("fa-IR")} تومان است.`,
      };
    }
    const discountAmount = Math.round((subtotal * coupon.percent) / 100);
    const finalAmount = Math.max(0, subtotal - discountAmount);
    return {
      valid: true,
      coupon,
      discountAmount,
      finalAmount,
      message: lang === "en" ? coupon.labelEn : coupon.labelFa,
    };
  },

  // Orders & Lifecycle Management
  getOrders() {
    return read(KEYS.ORDERS, defaultOrders);
  },

  getMemberOrders(memberId) {
    return this.getOrders().filter((ord) => ord.memberId === memberId);
  },

  hasActivePlanOrder(memberId, planId) {
    if (!memberId || !planId) return false;
    return this.getOrders().some(
      (ord) =>
        ord.memberId === memberId &&
        ord.orderType === "membership" &&
        ord.planId === planId &&
        ord.status !== "cancelled"
    );
  },

  updateOrderStatus(orderId, nextStatus, lang = "fa") {
    const allowed = ["pending", "processing", "completed", "cancelled"];
    if (!allowed.includes(nextStatus)) {
      return {
        success: false,
        message: lang === "en" ? "Invalid order status." : "وضعیت سفارش نامعتبر است.",
      };
    }
    const orders = this.getOrders();
    const order = orders.find((o) => o.id === orderId);
    if (!order) {
      return {
        success: false,
        message: lang === "en" ? "Order not found." : "سفارش موردنظر یافت نشد.",
      };
    }
    order.status = nextStatus;
    order.updatedAt = new Date().toISOString().slice(0, 10);
    if (!write(KEYS.ORDERS, orders)) {
      return {
        success: false,
        message:
          lang === "en"
            ? "Failed to save order status to storage."
            : "خطا در ذخیره‌سازی وضعیت سفارش.",
      };
    }
    return { success: true, order };
  },

  // Invoices, Mock Payments & Installment Engine
  getInvoices() {
    return read(KEYS.INVOICES, defaultInvoices);
  },

  getMemberInvoices(memberId) {
    const invoices = this.getInvoices();
    return invoices.filter((inv) => inv.memberId === memberId);
  },

  /**
   * Create an invoice with unique ID and mathematically exact installment schedule
   */
  createInvoice({
    memberId,
    memberName,
    title,
    titleEn,
    totalAmount,
    type = "full", // "full" | "installment"
    installmentsCount = 1,
    downPaymentPercent = 30,
    couponCode = null,
    discountAmount = 0,
    orderId = null,
  }) {
    const invoices = this.getInvoices();
    let invoiceId = `INV-${Date.now().toString().slice(-6)}-${Math.floor(
      10 + Math.random() * 89
    )}`;
    while (invoices.some((i) => i.id === invoiceId)) {
      invoiceId = `INV-${Date.now().toString().slice(-6)}-${Math.floor(
        10 + Math.random() * 89
      )}`;
    }
    const today = new Date();

    let downPayment = totalAmount;
    const installments = [];

    if (type === "installment" && installmentsCount > 1) {
      downPayment = Math.round((totalAmount * downPaymentPercent) / 100);
      const remainingAmount = Math.max(0, totalAmount - downPayment);
      const baseInstallment = Math.floor(remainingAmount / installmentsCount);
      const remainder = remainingAmount - baseInstallment * installmentsCount;

      for (let i = 1; i <= installmentsCount; i++) {
        const dueDate = new Date(today);
        dueDate.setMonth(today.getMonth() + i);
        const amount =
          i === installmentsCount ? baseInstallment + remainder : baseInstallment;
        installments.push({
          id: `inst-${invoiceId}-${i}`,
          number: i,
          amount,
          dueDate: dueDate.toISOString().slice(0, 10),
          status: "pending",
          paidAt: null,
          receiptId: null,
        });
      }
    }

    const newInvoice = {
      id: invoiceId,
      orderId,
      memberId,
      memberName,
      title,
      titleEn,
      totalAmount,
      couponCode,
      discountAmount,
      type,
      downPayment,
      downPaymentPaid: false,
      installmentsCount: type === "installment" ? installmentsCount : 0,
      installmentAmount:
        type === "installment" && installments.length > 0
          ? installments[0].amount
          : 0,
      status: "pending",
      paidTotal: 0,
      remainingDebt: totalAmount,
      createdAt: today.toISOString().slice(0, 10),
      installments,
    };

    invoices.unshift(newInvoice);
    write(KEYS.INVOICES, invoices);
    return newInvoice;
  },

  /**
   * Unified transactional checkout for Membership Plans and Store Cart Orders
   */
  processOrderCheckout({
    memberId = "member-1",
    memberName = "علی رضایی",
    orderType = "membership", // "membership" | "product"
    planId = null,
    items = [],
    title,
    titleEn,
    subtotal,
    couponCode = "",
    paymentMode = "full",
    installmentsCount = 3,
    downPaymentPercent = 30,
    forceSuccess = true,
    allowDuplicatePlan = false,
    lang = "fa",
  }) {
    const safeSubtotal = Number(subtotal || 0);
    if (!Number.isFinite(safeSubtotal) || safeSubtotal <= 0) {
      return {
        success: false,
        code: "INVALID_AMOUNT",
        message:
          lang === "en"
            ? "Invalid order amount. Please review your selection."
            : "مبلغ سفارش نامعتبر است. لطفاً انتخاب خود را بررسی کنید.",
      };
    }

    if (
      orderType === "membership" &&
      planId &&
      !allowDuplicatePlan &&
      this.hasActivePlanOrder(memberId, planId)
    ) {
      return {
        success: false,
        code: "DUPLICATE_PLAN",
        message:
          lang === "en"
            ? "You already have an active order for this membership plan. Select another tier or review My Orders."
            : "شما در حال حاضر سفارش فعالی برای این اشتراک دارید. می‌توانید وضعیت آن را در «سفارش‌های من» ببینید یا پلن دیگری انتخاب کنید.",
      };
    }

    // Stock verification for store purchases
    if (orderType === "product" && items.length > 0) {
      for (const item of items) {
        const prod = this.getProductById(item.id);
        if (!prod) {
          return {
            success: false,
            code: "NOT_FOUND",
            message:
              lang === "en"
                ? `Product "${item.nameEn || item.name}" was not found.`
                : `محصول «${item.name}» در انبار یافت نشد.`,
          };
        }
        if (prod.stock < item.quantity) {
          return {
            success: false,
            code: "INSUFFICIENT_STOCK",
            message:
              lang === "en"
                ? `Insufficient stock for "${prod.nameEn || prod.name}". Available: ${prod.stock}.`
                : `موجودی کالای «${prod.name}» کافی نیست (موجودی فعلی: ${prod.stock} عدد).`,
          };
        }
      }
    }

    // Coupon validation & discount
    let discountAmount = 0;
    let appliedCoupon = null;
    if (couponCode && couponCode.trim()) {
      const couponCheck = this.validateCoupon(couponCode, safeSubtotal, lang);
      if (!couponCheck.valid) {
        return {
          success: false,
          code: "INVALID_COUPON",
          message: couponCheck.message,
        };
      }
      discountAmount = couponCheck.discountAmount;
      appliedCoupon = couponCheck.coupon.code;
    }

    const finalAmount = Math.max(0, safeSubtotal - discountAmount);

    // Simulated payment decline (no stock or order mutation)
    if (!forceSuccess) {
      return {
        success: false,
        code: "PAYMENT_FAILED",
        message:
          lang === "en"
            ? "Simulated demo gateway declined the transaction (test failure mode). No order or stock change was recorded."
            : "تراکنش آزمایشی توسط شبیه‌ساز درگاه رد شد (حالت تست خطا). هیچ سفارش یا کسری موجودی ثبت نشد.",
      };
    }

    const orders = this.getOrders();
    let orderId = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(
      10 + Math.random() * 89
    )}`;
    while (orders.some((o) => o.id === orderId)) {
      orderId = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(
        10 + Math.random() * 89
      )}`;
    }

    const invoice = this.createInvoice({
      memberId,
      memberName,
      title,
      titleEn: titleEn || title,
      totalAmount: finalAmount,
      type: paymentMode,
      installmentsCount: paymentMode === "installment" ? installmentsCount : 0,
      downPaymentPercent,
      couponCode: appliedCoupon,
      discountAmount,
      orderId,
    });

    const payRes = this.payInvoiceDownPayment(invoice.id);
    if (!payRes.success) {
      return {
        success: false,
        code: "STORAGE_ERROR",
        message:
          lang === "en"
            ? "Failed to settle demo payment."
            : "خطا در ثبت پرداخت آزمایشی.",
      };
    }

    // Deduct store stock atomically after payment succeeds
    if (orderType === "product" && items.length > 0) {
      for (const item of items) {
        this.updateProductStock(item.id, -item.quantity);
      }
    }

    const newOrder = {
      id: orderId,
      memberId,
      memberName,
      orderType,
      planId,
      title,
      titleEn: titleEn || title,
      items:
        items.length > 0
          ? items.map((it) => ({
              id: it.id,
              name: it.name,
              nameEn: it.nameEn || it.name,
              quantity: it.quantity || 1,
              unitPrice: it.price || it.unitPrice || finalAmount,
            }))
          : [
              {
                id: planId || orderId,
                name: title,
                nameEn: titleEn || title,
                quantity: 1,
                unitPrice: safeSubtotal,
              },
            ],
      subtotal: safeSubtotal,
      couponCode: appliedCoupon,
      discountAmount,
      finalAmount,
      paymentMode,
      invoiceId: invoice.id,
      receiptId: payRes.invoice.receiptId,
      status: paymentMode === "full" ? "completed" : "processing",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    orders.unshift(newOrder);
    if (!write(KEYS.ORDERS, orders)) {
      return {
        success: false,
        code: "STORAGE_ERROR",
        message:
          lang === "en"
            ? "Storage error while saving order."
            : "خطای ذخیره‌سازی در ثبت سفارش.",
      };
    }

    return {
      success: true,
      order: newOrder,
      invoice: payRes.invoice,
    };
  },

  /**
   * Simulate mock payment for full invoice or down payment
   */
  payInvoiceDownPayment(invoiceId) {
    const invoices = this.getInvoices();
    const inv = invoices.find((i) => i.id === invoiceId);
    if (!inv) return { success: false, message: "فاکتور یافت نشد." };

    inv.downPaymentPaid = true;
    inv.paidTotal += inv.downPayment;
    inv.remainingDebt = Math.max(0, inv.totalAmount - inv.paidTotal);
    inv.status = inv.remainingDebt === 0 ? "completed" : "active";
    inv.paidAt = new Date().toISOString().slice(0, 10);
    inv.receiptId = `REC-${Math.floor(100000 + Math.random() * 900000)}`;

    write(KEYS.INVOICES, invoices);
    return { success: true, invoice: inv };
  },

  /**
   * Pay a single installment
   */
  payInstallment(invoiceId, installmentId) {
    const invoices = this.getInvoices();
    const inv = invoices.find((i) => i.id === invoiceId);
    if (!inv) return { success: false, message: "فاکتور یافت نشد." };

    const inst = inv.installments?.find((it) => it.id === installmentId);
    if (!inst) return { success: false, message: "قسط یافت نشد." };
    if (inst.status === "paid") {
      return { success: false, message: "این قسط قبلاً پرداخت شده است." };
    }

    inst.status = "paid";
    inst.paidAt = new Date().toISOString().slice(0, 10);
    inst.receiptId = `REC-${Math.floor(100000 + Math.random() * 900000)}`;

    inv.paidTotal += inst.amount;
    inv.remainingDebt = Math.max(0, inv.totalAmount - inv.paidTotal);
    if (inv.remainingDebt === 0) {
      inv.status = "completed";
      if (inv.orderId) {
        const orders = this.getOrders();
        const linked = orders.find((o) => o.id === inv.orderId);
        if (linked && linked.status === "processing") {
          linked.status = "completed";
          write(KEYS.ORDERS, orders);
        }
      }
    }

    write(KEYS.INVOICES, invoices);
    return { success: true, invoice: inv };
  },

  // Business Model Canvas (bilingual aware)
  getBMC(lang = "fa") {
    if (lang === "en") {
      return read(KEYS.BMC_EN, defaultBMCEn);
    }
    return read(KEYS.BMC, defaultBMC);
  },

  updateBMC(updatedBMC, lang = "fa") {
    const key = lang === "en" ? KEYS.BMC_EN : KEYS.BMC;
    write(key, updatedBMC);
    return updatedBMC;
  },

  resetBMC(lang = "fa") {
    if (lang === "en") {
      write(KEYS.BMC_EN, defaultBMCEn);
      return defaultBMCEn;
    }
    write(KEYS.BMC, defaultBMC);
    return defaultBMC;
  },

  // Reset demo data
  resetDemoData() {
    write(KEYS.USERS, defaultUsers);
    write(KEYS.TRAINERS, defaultTrainers);
    write(KEYS.CLASSES, defaultClasses);
    write(KEYS.BOOKINGS, defaultBookings);
    write(KEYS.PRODUCTS, defaultProducts);
    write(KEYS.ORDERS, defaultOrders);
    write(KEYS.CART, []);
    write(KEYS.INVOICES, defaultInvoices);
    write(KEYS.BMC, defaultBMC);
    write(KEYS.BMC_EN, defaultBMCEn);
  },
};

// Auto initialize once on load
dataService.init();
