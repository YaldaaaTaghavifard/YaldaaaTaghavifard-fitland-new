# معماری نرم‌افزار FitLand (فاز ۱ و فاز ۲)

## ۱. پشته فناوری (حفظ‌شده بدون تغییر مخرب)
- **Frontend:** React 19 + React Router v7 + Vite 8
- **نمودارها و آیکون‌ها:** Recharts (برای نمودارهای پیشرفت بدنی و ماشین‌حساب منافع اقتصادی) + Lucide React
- **استایل‌دهی:** CSS ماژولار متمرکز در `src/App.css` با متغیرهای تم روشن/تاریک و پشتیبانی کامل RTL/LTR (بدون Bootstrap)
- **ذخیره‌سازی MVP:** لایه متمرکز LocalStorage با رویداد همگام‌سازی `fitland_data_change`

---

## ۲. ساختار لایه‌ها
1. **لایه ارائه (`src/pages` و `src/components`):**
   - صفحات عمومی: `HomePage`, `PlansPage` (دارای جدول مقایسه پلن‌ها), `ClassesPage`, `ExercisesPage` (کتابخانه حرکات ورزشی `/exercises` و `/exercises/:id`), `StorePage` (متصل به انبار و سبد پایدار), `ProductDetailsPage`, `BusinessCasePage` (۱۰ تب جامع تحلیلی + ۳ ابزار تعاملی)
   - کامپوننت‌های کتابخانه حرکات (`src/components/exercises/`):
     - `ExerciseMotionViewer.jsx` — نمایشگر ۴ سطحی حرکت (GIF -> MP4/WebM -> SVG بیومکانیکی متوالی با کنترل پخش/توقف -> تصویر جایگزین در خطا)
     - `ExerciseDetailsModal.jsx` — جزئیات کامل حرکت، وضعیت شروع، مراحل اجرا، خطاهای رایج، نکات ایمنی، حرکات جایگزین/مشابه و گارد نبود ویدئو
     - `ExercisePickerModal.jsx` — انتخابگر مربی با فیلتر زنده برای افزودن یا جایگزینی حرکت
     - `AdminExerciseManager.jsx` — مدیریت کاتالوگ حرکات، لینک رسانه و آرشیو غیرمخرب
   - کامپوننت‌های کسب‌وکار فاز ۲ (`src/components/business/`):
     - `EconomicBenefitsCalculator.jsx` — ماشین‌حساب منافع اقتصادی (سنتی در برابر دیجیتال) با Recharts
     - `InteractiveFlowDiagrams.jsx` — دیاگرام تعاملی جریان داده (Data Flow) و جریان نقدینگی (Cash Flow)
   - کامپوننت‌های تراکنشی و آزمون (`src/components/common/`):
     - `MockPaymentModal.jsx` — تسویه دمو برای عضویت و فروشگاه با کد تخفیف، اقساط و تولید سفارش/فاکتور
     - `ScenarioRunnerModal.jsx` — آزمونگر زنده ۲۲ سناریوی فاز ۱، فاز ۲ و کتابخانه حرکات
   - پنل‌های محافظت‌شده با `ProtectedRoute`:
     - عضو (`/member`, `/member/training`, `/member/nutrition`, `/member/measurements`, `/member/bookings`, `/member/orders`, `/member/payments`)
     - مربی (`/trainer`, `/trainer/members`, `/trainer/calendar`, `/trainer/reports`)
     - مدیر (`/admin`, `/admin/users`, `/admin/memberships`, `/admin/products`, `/admin/exercises`)
2. **لایه کانتکست (`src/context`):** `AuthContext`, `LanguageContext`, `ThemeContext`.
3. **لایه سرویس و قوانین کسب‌وکار (`src/services`):**
   - `dataService.js` — منبع واحد حقیقت (Single Source of Truth) برای کاربران، پلن‌ها، کلاس‌ها، رزروها، محصولات، سبد خرید، کدهای تخفیف، سفارش‌ها، فاکتورها، اقساط و بوم BMC.
   - `exerciseService.js` — مدیریت متمرکز کاتالوگ حرکات (`fitland_exercises`)، حل‌کننده حرکت در برنامه تمرینی (`resolveWorkoutExercise`) و لاگ عملکرد واقعی ورزشکار (`fitland_exercise_performances`).
   - `scenarioService.js` — ۲۲ آزمون عملیاتی قابل اجرا (`SCN-01` تا `SCN-22`).
   - `fitnessService.js`, `memberService.js`, `trainerService.js` — مدیریت یکپارچه و همگام برنامه تمرینی مربی و عضو، تغذیه و اندازه‌گیری‌ها.
4. **لایه داده‌های علمی (`src/data/phase2BusinessData.js` و `src/data/exerciseLibrarySeed.js`):** محتوای دوزبانه ساختاریافته پرونده تحلیلی فاز ۲ و ۳۳ حرکت ورزشی دوزبانه.

---

## ۳. جریان تراکنش یکپارچه (`processOrderCheckout`)
تمامی خریدهای عضویت و سبد فروشگاه از تابع متمرکز `dataService.processOrderCheckout()` عبور می‌کنند:
1. اعتبارسنجی مبلغ (> 0)
2. جلوگیری از خرید تکراری پلن فعال (برای عضویت) یا بررسی موجودی تک‌تک کالاها (برای فروشگاه)
3. اعتبارسنجی کد تخفیف و محاسبه دقیق تخفیف و مبلغ نهایی
4. مدیریت شبیه‌سازی شکست پرداخت بدون هیچ‌گونه تغییر در موجودی یا سفارش‌ها
5. تولید `Order ID` و `Invoice ID` یکتا، ثبت پیش‌پرداخت/پرداخت کامل و جدول اقساط
6. کسر اتمیک موجودی فروشگاه و انتشار رویداد `fitland_data_change` جهت به‌روزرسانی آنی پنل عضو و پنل مدیر
