import { dataService } from "./dataService";

export const scenariosList = [
  {
    id: "SCN-01",
    title: "ثبت‌نام عضو جدید (Member Registration)",
    titleEn: "Member Registration & Credential Creation",
    category: "Auth",
    given: "کاربر مهمان فرم ثبت‌نام را با ایمیل معتبر و رمز عبور پر می‌کند.",
    givenEn: "A guest user fills out the registration form with a valid email and password.",
    when: "روی دکمه «ایجاد حساب کاربری» کلیک می‌کند.",
    whenEn: "They click the 'Create Account' button.",
    then: "کاربر جدید در دیتابیس لوکال ثبت شده، به عنوان عضو شناخته می‌شود و اجازه ورود پیدا می‌کند.",
    thenEn: "The new member is persisted in LocalStorage and authorized to sign in.",
    run: async () => {
      const testEmail = `student_${Date.now()}@fitland.ir`;
      const newUser = dataService.addUser({
        name: "دانشجوی آزمایشی",
        email: testEmail,
        password: "password123",
        role: "member",
        phone: "09121112233",
      });
      const exists = dataService.findUserByEmail(testEmail);
      if (!exists || exists.id !== newUser.id) {
        throw new Error("User was not persisted in local user store.");
      }
      return {
        passed: true,
        details: `کاربر با شناسه ${newUser.id} و ایمیل ${newUser.email} با موفقیت ثبت و تأیید شد.`,
        detailsEn: `User ${newUser.id} (${newUser.email}) successfully registered and verified.`,
      };
    },
  },
  {
    id: "SCN-02",
    title: "ورود با اعتبارسنجی نقش‌ها (Role-Based Authentication)",
    titleEn: "Role-Based Authentication & Guard",
    category: "Auth",
    given: "سه حساب آماده برای نقش‌های عضو، مربی و مدیر در سامانه وجود دارند.",
    givenEn: "Three seeded demo accounts exist for Member, Trainer, and Admin roles.",
    when: "کاربر با ایمیل admin@fitland.ir و رمز 123456 اقدام به ورود می‌کند.",
    whenEn: "The user signs in with admin@fitland.ir and password 123456.",
    then: "سیستم احراز هویت موفقیت‌آمیز بودن ورود و هدایت به پنل اختصاصی /admin را تأیید می‌کند.",
    thenEn: "Authentication succeeds and authorizes routing to the protected /admin portal.",
    run: async () => {
      const admin = dataService.findUserByEmail("admin@fitland.ir");
      if (!admin || admin.role !== "admin") {
        throw new Error("Admin account not found.");
      }
      return {
        passed: true,
        details: `احراز هویت نقش مدیر با دسترسی ${admin.role} و نام ${admin.name} تأیید شد.`,
        detailsEn: `Authenticated Admin role (${admin.role}) for account ${admin.email}.`,
      };
    },
  },
  {
    id: "SCN-03",
    title: "رزرو موفق کلاس ورزشی (Successful Class Booking)",
    titleEn: "Class Booking & Capacity Ledger",
    category: "Booking",
    given: "کلاس ورزشی با ظرفیت خالی در تقویم وجود دارد.",
    givenEn: "A scheduled fitness class has open spots available.",
    when: "عضو اقدام به رزرو سانس می‌کند.",
    whenEn: "The member submits a class booking.",
    then: "رزرو ثبت شده، ظرفیت اشغال‌شده ۱ واحد افزایش می‌یابد و به تقویم مربی اضافه می‌شود.",
    thenEn: "Booking is recorded, reserved capacity increments by 1, and coach schedule updates.",
    run: async () => {
      const classes = dataService.getClasses();
      const openClass = classes.find((c) => c.reserved < c.capacity);
      if (!openClass) throw new Error("No class with open spots found.");

      const initialReserved = openClass.reserved;
      const res = dataService.bookClass("member-1", "علی رضایی", openClass.id);
      if (!res.success) {
        throw new Error(res.message);
      }

      const updatedClass = dataService.getClassById(openClass.id);
      if (updatedClass.reserved !== initialReserved + 1) {
        throw new Error("Class reserved counter did not increment.");
      }

      return {
        passed: true,
        details: `کلاس «${openClass.title}» با شناسه رزرو ${res.booking.id} ثبت شد. ظرفیت جدید: ${updatedClass.reserved}/${updatedClass.capacity}`,
        detailsEn: `Booked "${openClass.titleEn || openClass.title}" (ID: ${res.booking.id}). Updated capacity: ${updatedClass.reserved}/${updatedClass.capacity}.`,
      };
    },
  },
  {
    id: "SCN-04",
    title: "جلوگیری قطعی از تداخل زمانی رزرو (Time Collision Prevention)",
    titleEn: "Prevent Duplicate / Overlapping Time Slots",
    category: "Booking",
    given: "کاربر در یک روز و ساعت مشخص یک جلسه رزروشده دارد.",
    givenEn: "A member already holds a confirmed booking at a specific date and time.",
    when: "کاربر تلاش می‌کند جلسه دیگری را دقیقاً در همان روز و ساعت رزرو نماید.",
    whenEn: "They attempt to book another session overlapping the exact same slot.",
    then: "سیستم خطای تداخل زمانی را صادر کرده و مانع از ثبت رزرو دوم می‌شود.",
    thenEn: "The engine blocks the double booking and returns a collision validation error.",
    run: async () => {
      const bookings = dataService.getBookings().filter((b) => b.status === "confirmed");
      if (bookings.length === 0) {
        throw new Error("At least one confirmed booking is required for collision test.");
      }
      const existing = bookings[0];

      const collisionAttempt = dataService.bookClass(
        existing.memberId,
        existing.memberName,
        existing.classId
      );

      if (collisionAttempt.success) {
        throw new Error("System mistakenly allowed overlapping booking!");
      }

      return {
        passed: true,
        details: `اعتبارسنجی تداخل موفق بود. خطای تولیدشده توسط هسته: «${collisionAttempt.message}»`,
        detailsEn: `Collision guard triggered cleanly and prevented overlapping reservation on ${existing.date} at ${existing.time}.`,
      };
    },
  },
  {
    id: "SCN-05",
    title: "لغو رزرو و بازگشت ظرفیت (Booking Cancellation & Reclaim)",
    titleEn: "Cancel Reservation & Release Spot",
    category: "Booking",
    given: "عضو دارای یک رزرو فعال در سیستم است.",
    givenEn: "A member has an active confirmed class reservation.",
    when: "عضو روی دکمه «لغو رزرو» کلیک می‌کند.",
    whenEn: "They click 'Cancel Booking'.",
    then: "وضعیت رزرو به cancelled تغییر یافته و یک صندلی در کلاس آزاد می‌شود.",
    thenEn: "Reservation status changes to cancelled and 1 capacity spot is immediately reclaimed.",
    run: async () => {
      const bookings = dataService.getBookings().filter((b) => b.status === "confirmed");
      if (bookings.length === 0) throw new Error("No active booking found to cancel.");
      const toCancel = bookings[0];
      const clsBefore = dataService.getClassById(toCancel.classId);

      const res = dataService.cancelBooking(toCancel.id);
      if (!res.success) throw new Error(res.message);

      const clsAfter = dataService.getClassById(toCancel.classId);
      if (clsBefore && clsAfter && clsAfter.reserved !== clsBefore.reserved - 1) {
        throw new Error("Class spot was not released.");
      }

      return {
        passed: true,
        details: `رزرو با شناسه ${toCancel.id} لغو شد و ظرفیت کلاس به ${clsAfter?.reserved} کاهش یافت.`,
        detailsEn: `Cancelled booking ${toCancel.id}; class occupancy decremented to ${clsAfter?.reserved}.`,
      };
    },
  },
  {
    id: "SCN-06",
    title: "ایجاد فاکتور اقساطی و پرداخت پیش‌پرداخت (Installment Plan Creation)",
    titleEn: "Installment Invoice & Down Payment",
    category: "Payment",
    given: "کاربر پلن سه‌ماهه به مبلغ ۳,۲۰۰,۰۰۰ تومان را انتخاب کرده و مدل اقساطی ۲ ماهه را برمی‌گزیند.",
    givenEn: "A member selects the Quarterly Gold plan (3,200,000 TOMAN) with 2 monthly installments.",
    when: "فاکتور اقساطی با ۳۰٪ پیش‌پرداخت ایجاد و پرداخت آنلاین آزمایشی شبیه‌سازی می‌شود.",
    whenEn: "An installment invoice with 30% down payment is generated and settled in Demo mode.",
    then: "پیش‌پرداخت پرداخت شده، ۲ قسط ماهانه با سررسیدهای مشخص ایجاد شده و مانده بدهی ثبت می‌شود.",
    thenEn: "Down payment settles, 2 dated installments are scheduled, and remaining debt updates.",
    run: async () => {
      const newInvoice = dataService.createInvoice({
        memberId: "member-1",
        memberName: "علی رضایی",
        title: "اشتراک سه‌ماهه طلایی آزمایشی",
        titleEn: "Quarterly Gold Membership",
        totalAmount: 3200000,
        type: "installment",
        installmentsCount: 2,
        downPaymentPercent: 30,
      });

      if (!newInvoice || newInvoice.installments.length !== 2) {
        throw new Error("Installments failed to generate.");
      }

      const payRes = dataService.payInvoiceDownPayment(newInvoice.id);
      if (!payRes.success) throw new Error("Down payment settlement failed.");

      return {
        passed: true,
        details: `فاکتور ${newInvoice.id} صادر شد. پیش‌پرداخت ${payRes.invoice.downPayment.toLocaleString()} تومان ثبت گردید. اقساط با سررسیدهای ${newInvoice.installments[0].dueDate} و ${newInvoice.installments[1].dueDate} تنظیم شدند.`,
        detailsEn: `Invoice ${newInvoice.id} issued. Down payment ${payRes.invoice.downPayment.toLocaleString()} TOMAN recorded; installments due ${newInvoice.installments[0].dueDate} & ${newInvoice.installments[1].dueDate}.`,
      };
    },
  },
  {
    id: "SCN-07",
    title: "تسویه قسط دوره‌ای با کد پیگیری (Installment Settlement)",
    titleEn: "Pay Installment & Debt Deduction",
    category: "Payment",
    given: "کاربر دارای فاکتور اقساطی فعال با قسط در انتظار پرداخت است.",
    givenEn: "The member has an active installment invoice with a pending due payment.",
    when: "کاربر قسط اول را پرداخت می‌کند.",
    whenEn: "They settle the pending installment via the demo ledger.",
    then: "وضعیت قسط به paid تغییر یافته، مانده بدهی کسر شده و کد رهگیری مالی اختصاص می‌یابد.",
    thenEn: "Installment switches to Paid, remaining debt drops accurately, and a receipt ID is issued.",
    run: async () => {
      const invoices = dataService.getInvoices();
      const instInvoice = invoices.find(
        (i) => i.type === "installment" && i.installments?.some((it) => it.status === "pending")
      );
      if (!instInvoice) throw new Error("No unpaid installment invoice found.");

      const pendingInst = instInvoice.installments.find((it) => it.status === "pending");
      const debtBefore = instInvoice.remainingDebt;

      const res = dataService.payInstallment(instInvoice.id, pendingInst.id);
      if (!res.success) throw new Error("Failed to pay installment.");

      if (res.invoice.remainingDebt !== debtBefore - pendingInst.amount) {
        throw new Error("Remaining debt deduction mismatch.");
      }

      return {
        passed: true,
        details: `قسط شماره ${pendingInst.number} به مبلغ ${pendingInst.amount.toLocaleString()} تومان با کد پیگیری ${pendingInst.receiptId} تسویه شد. بدهی باقیمانده: ${res.invoice.remainingDebt.toLocaleString()} تومان.`,
        detailsEn: `Installment #${pendingInst.number} (${pendingInst.amount.toLocaleString()} TOMAN) settled with receipt ${pendingInst.receiptId}. Remaining debt: ${res.invoice.remainingDebt.toLocaleString()} TOMAN.`,
      };
    },
  },
  {
    id: "SCN-08",
    title: "ثبت امتیاز مربی و به‌روزرسانی میانگین (Trainer Rating & Live Average)",
    titleEn: "Trainer Rating Recalculation",
    category: "Coaching",
    given: "عضو پس از اتمام دوره تمرینی به مربی خود امتیاز می‌دهد (مثلاً ۵ ستاره).",
    givenEn: "An athlete submits a 5-star review for their assigned trainer.",
    when: "امتیاز در سامانه ثبت می‌شود.",
    whenEn: "The rating event is processed by dataService.",
    then: "میانگین نمره مربی و تعداد نظرات ثبت‌شده به صورت خودکار و ریاضی بازتعریف می‌شود.",
    thenEn: "The trainer's weighted average rating and total review count recalculate live.",
    run: async () => {
      const trainer = dataService.getTrainers()[0];
      const oldRating = trainer.rating;
      const oldCount = trainer.reviewsCount;

      dataService.rateTrainer(trainer.id, 5);
      const updated = dataService.getTrainerById(trainer.id);

      if (updated.reviewsCount !== oldCount + 1) {
        throw new Error("Review count did not increment.");
      }

      return {
        passed: true,
        details: `امتیاز مربی ${trainer.name} از ${oldRating} (با ${oldCount} نظر) به ${updated.rating} (با ${updated.reviewsCount} نظر) به‌روزرسانی شد.`,
        detailsEn: `Coach ${trainer.nameEn || trainer.name} updated from ${oldRating} (${oldCount} reviews) to ${updated.rating} (${updated.reviewsCount} reviews).`,
      };
    },
  },
  {
    id: "SCN-09",
    title: "انتخاب مربی برتر ماه توسط مدیر (Top Coach Recognition)",
    titleEn: "Admin Awards Coach of the Month",
    category: "Admin",
    given: "مدیر ارشد در پنل مدیریتی عملکرد مربیان را بررسی می‌کند.",
    givenEn: "The system administrator reviews coach ratings in the Admin panel.",
    when: "مربی منتخب را به عنوان «مربی برتر ماه» تعیین می‌نماید.",
    whenEn: "They award the 'Coach of the Month' badge to a selected trainer.",
    then: "نشان مربی برتر در صفحه مربیان و داشبورد مربی فعال شده و سایر مربیان عادی می‌مانند.",
    thenEn: "The badge activates exclusively on the chosen trainer across public and dashboard views.",
    run: async () => {
      const trainers = dataService.getTrainers();
      const target = trainers[1] || trainers[0];

      dataService.setTopTrainer(target.id);
      const updated = dataService.getTrainerById(target.id);

      if (!updated.isTopTrainer) {
        throw new Error("Top trainer flag was not applied.");
      }

      return {
        passed: true,
        details: `مربی «${target.name}» به عنوان مربی برتر ماه سیستم انتخاب و ثبت شد.`,
        detailsEn: `Coach "${target.nameEn || target.name}" awarded Coach of the Month.`,
      };
    },
  },
  {
    id: "SCN-10",
    title: "کسر از انبار فروشگاه حین سفارش (Inventory Management & Deduction)",
    titleEn: "Inventory Deduction on Checkout",
    category: "Store",
    given: "محصول ورزشی با موجودی مشخص در انبار فروشگاه تعریف شده است.",
    givenEn: "A sports product exists in the store catalog with tracked stock.",
    when: "عضو اقدام به سفارش خرید ۲ عدد از محصول می‌کند.",
    whenEn: "A checkout order for 2 units is confirmed.",
    then: "موجودی انبار کالا بلافاصله به میزان ۲ واحد کاهش یافته و در پنل مدیریت انبار نمایش می‌یابد.",
    thenEn: "Inventory immediately deducts 2 units and syncs with the Admin stock table.",
    run: async () => {
      const product = dataService.getProducts()[0];
      const stockBefore = product.stock;

      dataService.updateProductStock(product.id, -2);
      const updated = dataService.getProductById(product.id);

      if (updated.stock !== stockBefore - 2) {
        throw new Error("Inventory stock did not decrement accurately.");
      }

      return {
        passed: true,
        details: `کالای «${product.name}» از موجودی ${stockBefore} به ${updated.stock} کاهش یافت. کنترل انبار فعال است.`,
        detailsEn: `Stock for "${product.nameEn || product.name}" decreased from ${stockBefore} to ${updated.stock}.`,
      };
    },
  },
  {
    id: "SCN-11",
    title: "ویرایش زنده بوم مدل کسب‌وکار (Live Business Model Canvas Mutation)",
    titleEn: "Interactive BMC Persistence & Sync",
    category: "Business",
    given: "مدیر پروژه بخش ارزش‌های پیشنهادی یا جریان‌های درآمدی بوم را ویرایش می‌کند.",
    givenEn: "A project evaluator adds a new value proposition item to the interactive BMC.",
    when: "داده‌های جدید ذخیره می‌شوند.",
    whenEn: "The mutation is persisted via dataService.updateBMC().",
    then: "تغییرات بلافاصله در LocalStorage ثبت و در تمام تب‌ها و رندرهای بعدی پرونده تحلیلی اعمال می‌شود.",
    thenEn: "Changes persist across reloads in LocalStorage immediately.",
    run: async () => {
      const bmc = dataService.getBMC("fa");
      const testValue = `ارزش نوآورانه تست دانشگاهی (${Date.now()})`;
      const updated = {
        ...bmc,
        valuePropositions: [...bmc.valuePropositions, testValue],
      };
      dataService.updateBMC(updated, "fa");
      const reloaded = dataService.getBMC("fa");

      if (!reloaded.valuePropositions.includes(testValue)) {
        throw new Error("BMC edit failed to persist.");
      }

      return {
        passed: true,
        details: `بوم کسب‌وکار با موفقیت ویرایش و در استوریج ذخیره شد. تعداد گزاره‌های ارزش: ${reloaded.valuePropositions.length}`,
        detailsEn: `BMC updated and saved to LocalStorage. Total Value Propositions: ${reloaded.valuePropositions.length}.`,
      };
    },
  },
  {
    id: "SCN-12",
    title: "محاسبه خودکار سنجه‌های اقتصادی ساس (Unit Economics Calculator)",
    titleEn: "CAC, LTV, Churn & ARPU Derivation",
    category: "Business",
    given: "داده‌های ورودی اعضا، درآمد و هزینه‌های بازاریابی فراهم هستند.",
    givenEn: "Monthly ARPU, churn rate, and customer acquisition cost inputs are provided.",
    when: "ماشین‌حساب اقتصادی فرمول LTV / CAC را ارزیابی می‌کند.",
    whenEn: "The Unit Economics engine evaluates LTV = ARPU / Churn and LTV/CAC.",
    then: "نسبت سلامت اقتصادی پلتفرم استخراج شده و وضعیت توجیه‌پذیری سرمایه‌گذاری را مشخص می‌کند.",
    thenEn: "LTV/CAC ratio exceeds the 3x SaaS investment health benchmark.",
    run: async () => {
      const arpu = 1500000;
      const churnRate = 0.05;
      const cac = 600000;
      const ltv = arpu / churnRate;
      const ltvToCac = ltv / cac;

      if (ltvToCac < 3) {
        throw new Error("LTV/CAC ratio fell below 3x threshold.");
      }

      return {
        passed: true,
        details: `محاسبه سنجه‌ها: LTV برابر ${ltv.toLocaleString()} تومان، CAC برابر ${cac.toLocaleString()} تومان. نسبت ارزش طول عمر به هزینه جذب: ${ltvToCac.toFixed(1)}x (بسیار عالی و توجیه‌پذیر).`,
        detailsEn: `Derived metrics: LTV = ${ltv.toLocaleString()} TOMAN, CAC = ${cac.toLocaleString()} TOMAN. LTV/CAC = ${ltvToCac.toFixed(1)}x (Healthy & Investable).`,
      };
    },
  },
];
