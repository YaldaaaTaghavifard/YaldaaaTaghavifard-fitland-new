# مدل داده و یکپارچگی اطلاعات FitLand (فاز ۲)

## ۱. کلیدهای LocalStorage (حفظ کامل داده‌های قبلی)
مقداردهی اولیه (`dataService.init()`) به صورت **افزودنی (Additive)** است و هیچ کلید ذخیره‌شده قبلی کاربر را پاک نمی‌کند.

| کلید LocalStorage | ماهیت داده | قوانین یکپارچگی |
|:---|:---|:---|
| `fitland_users` | کاربران ثبت‌شده (`member` / `trainer` / `admin`) | ایمیل یکتا؛ رمز دمو فقط برای شبیه‌سازی |
| `fitland_trainers` | پروفایل مربیان، امتیاز وزنی، مربی برتر ماه | میانگین وزنی امتیاز با هر رأی بازمحاسبه می‌شود |
| `fitland_classes` | کلاس‌های گروهی با `capacity` و `reserved` | `0 <= reserved <= capacity` |
| `fitland_bookings` | رزروهای کلاس اعضا | جلوگیری از تداخل تاریخ+ساعت برای یک عضو |
| `fitland_products` | کاتالوگ محصولات فروشگاه با موجودی زنده `stock` | `stock >= 0`؛ کسر اتمیک پس از تسویه موفق |
| `fitland_cart` *(جدید فاز ۲)* | سبد خرید پایدار فروشگاه | تعداد هر کالا <= موجودی زنده انبار |
| `fitland_orders` *(جدید فاز ۲)* | سفارش‌های عضویت و فروشگاه (`ORD-...`) | متصل به `invoiceId`؛ وضعیت‌های مجاز: `pending`, `processing`, `completed`, `cancelled` |
| `fitland_invoices` | فاکتورهای نقدی و اقساطی (`INV-...`) | `paidTotal + remainingDebt === totalAmount`؛ مسدودسازی پرداخت تکراری قسط |
| `fitland_bmc` / `fitland_bmc_en` | بوم مدل کسب‌وکار دوزبانه قابل ویرایش | ذخیره فوری پس از افزودن/ویرایش/حذف؛ بازنشانی صرفاً پس از تأیید کاربر |
| `fitland_exercises` *(کتابخانه حرکات)* | کاتالوگ ۳۳+ حرکت دوزبانه با عضلات، وسایل، فرم اجرا و رسانه | ویرایش فقط با نقش `admin`؛ آرشیو غیرمخرب (`isActive: false`) با حفظ برنامه‌های قبلی |
| `fitland_exercise_performances` *(عملکرد ورزشکار)* | ثبت ست، تکرار، وزنه و یادداشت واقعی عضو روی هر تمرین | ثبت مستقل از برنامه مربی (`status: completed \| not_completed`) بدون تغییر تجویز مربی |

## ۱-ب. مدل‌های کتابخانه حرکات (`Exercise`, `WorkoutExercise`, `ExercisePerformance`)
- **`Exercise`:** شامل `id`, `nameFa`, `nameEn`, `primaryMuscles[]`, `secondaryMuscles[]`, `equipment[]`, `difficulty`, `bodyPart`, `sportDiscipline`, `exerciseType`, `motionPattern`, `animationUrl`, `thumbnailUrl`, `suggestedGifPath`, `tutorialUrl`, `startingPositionFa/En`, `instructionsFa/En[]`, `commonMistakesFa/En[]`, `safetyNotesFa/En`, `alternativeIds[]`, `isActive`.
- **`WorkoutExercise`:** شامل `id`, `exerciseId` (اتصال به کاتالوگ), `sets`, `reps`, `suggestedWeight`, `duration`, `restSeconds`, `weeklyFrequency`, `coachNote`, `order`.
- **`ExercisePerformance`:** شامل `id`, `memberId`, `workoutExerciseId`, `exerciseId`, `dayId`, `status`, `actualSets`, `actualReps`, `actualWeight`, `duration`, `note`, `completedAt`.

---

## ۲. ساختار موجودیت سفارش (`Order`)
```json
{
  "id": "ORD-123456-42",
  "memberId": "member-1",
  "memberName": "علی رضایی",
  "orderType": "membership | product",
  "planId": "plan-3month | null",
  "title": "عنوان فارسی سفارش",
  "titleEn": "English Order Title",
  "items": [{ "id": "prod-1", "name": "...", "quantity": 1, "unitPrice": 1850000 }],
  "subtotal": 1850000,
  "couponCode": "FITLAND10",
  "discountAmount": 185000,
  "finalAmount": 1665000,
  "paymentMode": "full | installment",
  "invoiceId": "INV-123456-77",
  "receiptId": "REC-482910",
  "status": "pending | processing | completed | cancelled",
  "createdAt": "2026-11-29"
}
```

## ۳. کدهای تخفیف آزمایشی (Coupons)
- `FITLAND10`: ۱۰٪ تخفیف (بدون حداقل مبلغ)
- `WELCOME15`: ۱۵٪ تخفیف (حداقل مبلغ سفارش ۳۰۰٬۰۰۰ تومان)
- `YAZD20`: ۲۰٪ تخفیف (حداقل مبلغ سفارش ۵۰۰٬۰۰۰ تومان)
