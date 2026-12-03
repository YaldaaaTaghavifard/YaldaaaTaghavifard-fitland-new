# حریم خصوصی، امنیت و کنترل دسترسی (RBAC) در FitLand

## ۱. کنترل دسترسی مبتنی بر نقش (Role-Based Access Control)
دسترسی به تمامی مسیرهای پنل کاربری از طریق کامپوننت `ProtectedRoute` محافظت می‌شود:

| مسیر | عضو (`member`) | مربی (`trainer`) | مدیر (`admin`) | کاربر مهمان |
|:---|:---:|:---:|:---:|:---:|
| صفحات عمومی (`/`, `/plans`, `/store`, `/classes`, `/exercises`, `/exercises/:id`, `/business-case`) | مجاز | مجاز | مجاز | مجاز |
| پنل عضو (`/member`, `/member/training`, `/member/nutrition`, `/member/measurements`, `/member/bookings`, `/member/orders`, `/member/payments`) | مجاز (فقط داده‌های خود + ثبت عملکرد واقعی خود) | هدایت به `/unauthorized` | هدایت به `/unauthorized` | هدایت به `/login` |
| پنل مربی (`/trainer`, `/trainer/members`, `/trainer/calendar`, `/trainer/reports`) | هدایت به `/unauthorized` | مجاز (تدوین برنامه شاگردان از کاتالوگ حرکات + مشاهده لاگ عملکرد) | هدایت به `/unauthorized` | هدایت به `/login` |
| پنل مدیر (`/admin`, `/admin/users`, `/admin/memberships`, `/admin/products`, `/admin/exercises`) | هدایت به `/unauthorized` | هدایت به `/unauthorized` | مجاز (از جمله افزودن/ویرایش/آرشیو حرکات) | هدایت به `/login` |

---

## ۲. جداسازی داده‌های شخصی و مالی
- **سفارش‌ها و فاکتورها:** در `MemberOrders` و `MemberPayments` تنها رکوردهایی نمایش داده می‌شوند که `memberId` آن‌ها با شناسه کاربر واردشده (`useAuth().user.id`) منطبق باشد.
- **کنترل دسترسی در لایه سرویس (`RBAC`):** عملیات تغییر کاتالوگ حرکات (`addExercise`, `updateExercise`, `toggleArchiveExercise`) تنها برای نقش `admin` مجاز است و تغییر برنامه تمرینی (`updateTrainingPlan`) صرفاً برای `trainer` و `admin` انجام می‌شود.
- **پرداخت دمو (Mock Only):** هیچ اطلاعات کارت بانکی واقعی پردازش یا ذخیره نمی‌شود و در رابط پرداخت صریحاً هشدار داده شده است که کاربر از ورود اطلاعات کارت واقعی خودداری کند.
- **حفظ داده‌های موجود کاربر:** در راه‌اندازی سامانه، `dataService.init()` و `exerciseService` فقط کلیدهای مفقود را مقداردهی می‌کنند و داده‌های ذخیره‌شده قبلی در `LocalStorage` را به‌صورت ناخواسته پاک نمی‌کنند.

---

## ۳. محدودیت امنیتی نسخه Frontend MVP (توضیح صادقانه برای فاز ۳)
در نسخه دانشگاهی فعلی، داده‌ها در `LocalStorage` مرورگر نگهداری می‌شوند. در نسخه تجاری (فاز ۳)، احراز هویت و کنترل دسترسی باید به صورت کامل در سمت سرور (Backend API) با هش رمز عبور، نشست امن (HTTP-only Cookie / JWT) و پایگاه داده رابطه‌ای رمزنگاری‌شده اجرا گردد.
